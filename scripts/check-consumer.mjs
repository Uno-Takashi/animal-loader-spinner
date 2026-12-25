// Uses the packed package the way an app does (FR-037, FR-038): installs the tarball into
// throwaway projects outside this workspace and renders, type-checks, loads and bundles there.
//
//   node scripts/check-consumer.mjs                    pack with `pnpm pack`, then check
//   node scripts/check-consumer.mjs --tarball <file>   use a tarball that is already packed
//   node scripts/check-consumer.mjs --only floor       one project only
//   node scripts/check-consumer.mjs --keep             keep the projects, to look at a failure
//
// It needs a fresh build (`pnpm run build`) and the network: each project installs React,
// react-dom, @types/react and TypeScript from the registry (about 20 packages in all, 118 MB in
// pnpm's store, which keeps them between runs). The three projects run at the same time. Measured
// in the Dev Container: 2 seconds on 32 cores and 4 to 7 seconds on 4 cores with the packages in
// the store, 15 seconds on 4 cores with an empty store.
//
// In each project:
//   install              the tarball and the pinned versions; what was installed is compared
//                        with the pins
//   server render        every exported *Spinner, and AnimalSpinner for every species, morph
//                        and behavior, in color and mono (consumer/ssr.mjs); React must write
//                        no warning
//   types                tsc, strict, skipLibCheck false, under bundler, node16 and nodenext, on
//                        consumer/typed.tsx (every prop, and @ts-expect-error lines for props that
//                        must be rejected) and on every tsx block of the packed README
//   declarations         tsc with `declaration: true` on consumer/declared.tsx, which wraps a spinner
//                        imported from its own path; not on `floor`, see DECLARES
//   import and require   both give the same names, the ones the server render saw
//   import paths         a group's and a species' path give the same values as the package, by
//                        import and by require; a species' file loads no other species; no other
//                        path can be imported (consumer/paths.mjs)
//   bundle one species   esbuild (this repository's) from inside the project: exactly one
//                        species prefix in the output
// and once: the packed README names the oldest supported versions, the ones `floor` installs.
//
// Exit code: 0 when every check passes, 1 otherwise. Every failing check prints its command, the
// directory, and the output.
import { build } from "esbuild";
import { spawn } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import { gzipSync } from "node:zlib";
import { ROOT, bytes, pack, readTarball } from "./pack.mjs";
import { speciesPrefixes } from "./species-prefixes.mjs";

// The projects. Versions are exact, so that two runs check the same thing; ranges would move on
// their own. Dependabot does not see them: move them by hand (the maintenance run does), keeping
// to versions at least a day old, which pnpm enforces below.
//
// `floor` holds the oldest version of each that the package supports. The README states them and
// FR-038 in specs/001-spinner-core/spec.md requires them; raising one is a change for users.
//   - React 18.0.0: the peer range is `>=18`.
//   - @types/react 18.2.6: the first with `React.JSX`, which the type definitions name. 18.2.5
//     fails with 31 errors TS2694.
//   - TypeScript 5.0.2: the first release with `moduleResolution: bundler`.
//   - @types/scheduler 0.16.3: @types/react 18.2.6 depends on `@types/scheduler: *`, and today
//     that resolves to a version without the `scheduler/tracing` module it imports, which is an
//     error inside @types/react when library types are checked. 0.16.3 is what a lockfile written
//     when 18.2.6 was current holds.
const PROJECTS = [
  {
    name: "react-19",
    about: "what a new project gets today",
    versions: {
      react: "19.3.1",
      "react-dom": "19.3.1",
      "@types/react": "19.3.4",
      typescript: "7.1.2",
    },
  },
  {
    name: "react-18",
    about: "the last React 18, with the last TypeScript 6",
    versions: {
      react: "18.3.1",
      "react-dom": "18.3.1",
      "@types/react": "18.3.33",
      typescript: "6.0.3",
    },
  },
  {
    name: "floor",
    about: "the oldest supported versions, FR-038",
    versions: {
      react: "18.0.0",
      "react-dom": "18.0.0",
      "@types/react": "18.2.6",
      typescript: "5.0.2",
    },
    overrides: { "@types/scheduler": "0.16.3" },
  },
];
const FLOOR = PROJECTS.find((project) => project.name === "floor").versions;
// Pins that are meant to equal what this repository itself develops with. A difference is printed
// as a note, not as a failure: a Dependabot pull request must not fail on it.
const FOLLOWS = [
  ["react-19", "react"],
  ["react-19", "react-dom"],
  ["react-19", "@types/react"],
  ["react-19", "typescript"],
];

const MODES = [
  { resolution: "bundler", module: "esnext" },
  { resolution: "node16", module: "node16" },
  { resolution: "nodenext", module: "nodenext" },
];
// TypeScript 5.0 does not find a name for the type through the pattern in `exports`, whatever the package
// exports (the README says so); from the package's or the group's path it does.
const DECLARES = (project) => project.name !== "floor";
const INSTALL_TIMEOUT = 5 * 60_000;
const STEP_TIMEOUT = 2 * 60_000;

const { values } = parseArgs({
  // pnpm passes the `--` of `pnpm run check:consumer -- --keep` through as is.
  args: process.argv.slice(2).filter((arg, i) => !(i === 0 && arg === "--")),
  options: {
    tarball: { type: "string" },
    only: { type: "string" },
    keep: { type: "boolean", default: false },
  },
});

const seconds = (ms) => `${(ms / 1000).toFixed(1)}s`;
const json = (file) => JSON.parse(readFileSync(file, "utf8"));

/**
 * Runs a command and collects what it wrote.
 * `output` is everything it wrote, in the order it was written.
 * @returns {Promise<{ code: number | null, stdout: string, stderr: string, output: string, ms: number, command: string, cwd: string }>}
 */
function run(command, args, { cwd, timeout = STEP_TIMEOUT }) {
  // `pnpm run` describes the package it was started from in these variables. A pnpm or node started
  // in another project must not take them as its own. Configuration (npm_config_*, a registry mirror
  // or a proxy) is left as it is: the installs must go where the repository's own install goes.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) => !/^(npm_package_|npm_lifecycle_|PNPM_PACKAGE_NAME$|INIT_CWD$)/.test(key),
    ),
  );
  const shown = [command === process.execPath ? "node" : command, ...args]
    .map((arg) => (/^[\w@%+=:,./-]+$/.test(arg) ? arg : `'${arg.replaceAll("'", "'\\''")}'`))
    .join(" ");
  const start = Date.now();
  return new Promise((done) => {
    const child = spawn(command, args, { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    let output = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
      output += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
      output += chunk;
    });
    const timer = setTimeout(() => {
      output += `\n(stopped after ${seconds(timeout)}: no answer)\n`;
      child.kill("SIGKILL");
    }, timeout);
    const finish = (code) => {
      clearTimeout(timer);
      done({ code, stdout, stderr, output, ms: Date.now() - start, command: shown, cwd });
    };
    child.on("error", (error) => {
      output += `${error.message}\n`;
      finish(null);
    });
    child.on("close", finish);
  });
}

/** The `tsx` and `ts` blocks of a README, each with the line its code starts on. */
function readmeExamples(readme) {
  const examples = [];
  let open = null;
  readme.split("\n").forEach((line, index) => {
    const fence = /^\s*```\s*(\w*)\s*$/.exec(line);
    if (!open) {
      if (fence) open = { language: fence[1], line: index + 2, code: [] };
    } else if (fence) {
      if (open.language === "tsx" || open.language === "ts") {
        examples.push({ line: open.line, language: open.language, code: open.code.join("\n") });
      }
      open = null;
    } else {
      open.code.push(line);
    }
  });
  return examples;
}

/**
 * One project: install, then every check. Returns its rows.
 * @returns {Promise<{ step: string, ok: boolean, ms: number, detail: string, failure?: string }[]>}
 */
async function checkProject(project, { work, tarballName, manifest, examples, releaseAge }) {
  const dir = join(work, project.name);
  const order = [
    "install",
    "server render",
    ...MODES.map((mode) => `types: ${mode.resolution}`),
    ...(DECLARES(project) ? ["declarations"] : []),
    "import and require",
    "import paths",
    "bundle one species",
  ];
  const rows = [];
  const pass = (step, ms, detail = "") => rows.push({ step, ok: true, ms, detail });
  /** `result` is what run() returned, or null when there is no command to show. */
  const fail = (step, ms, result, extra = "") => {
    const lines = [];
    if (result) {
      const exit = result.code === null ? "did not finish" : `exit ${result.code}`;
      lines.push(`$ ${result.command}    (in ${result.cwd}, ${exit})`);
      const output = result.output.trimEnd().split("\n");
      lines.push(...output.slice(0, 40).map((line) => `| ${line}`));
      if (output.length > 40) lines.push(`| … ${output.length - 40} more lines`);
    }
    if (extra) lines.push(extra);
    rows.push({ step, ok: false, ms, detail: "", failure: lines.join("\n") });
  };

  // --- The project's files -------------------------------------------------------------------
  mkdirSync(join(dir, "src"), { recursive: true });
  writeFileSync(
    join(dir, "package.json"),
    `${JSON.stringify(
      {
        name: `consumer-${project.name}`,
        private: true,
        type: "module",
        // The pnpm this repository pins, so that the install does not depend on what is on the PATH.
        packageManager: json(join(ROOT, "package.json")).packageManager,
        dependencies: {
          react: project.versions.react,
          "react-dom": project.versions["react-dom"],
          [manifest.name]: `file:../${tarballName}`,
        },
        devDependencies: {
          "@types/react": project.versions["@types/react"],
          typescript: project.versions.typescript,
        },
      },
      null,
      2,
    )}\n`,
  );
  // Its own pnpm-workspace.yaml makes the project a root of its own, and carries the repository's
  // release-age rule: a pin, or a dependency of a pin, younger than that is refused.
  writeFileSync(
    join(dir, "pnpm-workspace.yaml"),
    [
      `minimumReleaseAge: ${releaseAge}`,
      ...(project.overrides
        ? [
            "overrides:",
            ...Object.entries(project.overrides).map(([name, v]) => `  "${name}": "${v}"`),
          ]
        : []),
      "",
    ].join("\n"),
  );
  for (const { resolution, module } of MODES) {
    writeFileSync(
      join(dir, `tsconfig.${resolution}.json`),
      `${JSON.stringify(
        {
          compilerOptions: {
            target: "es2022",
            lib: ["es2022", "dom"],
            module,
            moduleResolution: resolution,
            jsx: "react-jsx",
            strict: true,
            skipLibCheck: false,
            noEmit: true,
            types: [],
          },
          include: ["src"],
        },
        null,
        2,
      )}\n`,
    );
  }
  copyFileSync(join(ROOT, "scripts/consumer/typed.tsx"), join(dir, "src/typed.tsx"));
  for (const script of ["ssr.mjs", "paths.mjs"]) {
    copyFileSync(join(ROOT, "scripts/consumer", script), join(dir, script));
  }
  examples.forEach((example, index) => {
    writeFileSync(join(dir, `src/readme-${index + 1}.${example.language}`), `${example.code}\n`);
  });

  // --- install -------------------------------------------------------------------------------
  // --no-frozen-lockfile: there is no lockfile, and in CI pnpm would otherwise demand one.
  // --ignore-scripts: nothing these packages need runs at install time.
  const install = await run("pnpm", ["install", "--no-frozen-lockfile", "--ignore-scripts"], {
    cwd: dir,
    timeout: INSTALL_TIMEOUT,
  });
  if (install.code !== 0) {
    fail(
      "install",
      install.ms,
      install,
      "The versions are pinned in PROJECTS in scripts/check-consumer.mjs. This step needs the registry.",
    );
    return rows;
  }
  const installed = (name) => json(join(dir, "node_modules", name, "package.json")).version;
  const wrong = Object.entries({ ...project.versions, [manifest.name]: manifest.version }).filter(
    ([name, version]) => installed(name) !== version,
  );
  if (wrong.length > 0) {
    fail(
      "install",
      install.ms,
      null,
      wrong.map(([name, v]) => `${name}: pinned ${v}, installed ${installed(name)}`).join("\n"),
    );
    return rows;
  }
  // Everything pnpm resolved, to show what the ranges inside the pins became.
  const others = readdirSync(join(dir, "node_modules/.pnpm"))
    .map((entry) => /^(@?[^@]+)@(\d[^_]*)/.exec(entry.replaceAll("+", "/")))
    .filter((match) => match && !(match[1] in project.versions) && match[1] !== manifest.name)
    .map((match) => `${match[1]} ${match[2]}`);
  pass("install", install.ms, others.length > 0 ? `with ${others.join(", ")}` : "");

  // --- server render -------------------------------------------------------------------------
  const ssr = await run(process.execPath, ["ssr.mjs"], { cwd: dir });
  let rendered = null;
  try {
    rendered = JSON.parse(ssr.stdout.trim().split("\n").at(-1));
  } catch {
    // Reported below: the script did not get as far as its summary.
  }
  if (ssr.code !== 0 || !rendered) {
    // With a summary, the list of failures on stderr is the part to read.
    fail("server render", ssr.ms, rendered ? { ...ssr, output: ssr.stderr } : ssr);
  } else if (
    // React 18.0.0 calls itself "18.0.0-fc46dba67-20220329".
    rendered.react !== project.versions.react &&
    !rendered.react.startsWith(`${project.versions.react}-`)
  ) {
    fail("server render", ssr.ms, null, `rendered with React ${rendered.react}`);
  } else {
    pass(
      "server render",
      ssr.ms,
      `${rendered.components} species components and those that pick one by name, ${rendered.renders} renders in color and mono, no warning`,
    );
  }

  // --- the rest, at the same time ------------------------------------------------------------
  const tsc = join(
    dir,
    "node_modules/typescript",
    json(join(dir, "node_modules/typescript/package.json")).bin.tsc,
  );
  const types = MODES.map(async ({ resolution }) => {
    const result = await run(process.execPath, [tsc, "-p", `tsconfig.${resolution}.json`], {
      cwd: dir,
    });
    const step = `types: ${resolution}`;
    if (result.code === 0) {
      return pass(step, result.ms, `typed.tsx and ${examples.length} README examples`);
    }
    // Only what the output mentions.
    const legend = [
      ["src/typed.tsx", "src/typed.tsx is scripts/consumer/typed.tsx."],
      ...examples.map((example, index) => {
        const file = `src/readme-${index + 1}.${example.language}`;
        return [file, `${file} is the block that starts at README.md line ${example.line}.`];
      }),
      [
        "TS2578",
        "An unused '@ts-expect-error' (TS2578) means a wrong prop was accepted: the package's types did not resolve, or no longer reject it.",
      ],
      [
        `node_modules/${manifest.name}/`,
        "An error inside the package's own .d.ts files is what a consumer with skipLibCheck: false gets (FR-030).",
      ],
    ]
      .filter(([mark]) => result.output.includes(mark))
      .map(([, line]) => line);
    return fail(step, result.ms, result, legend.join("\n"));
  });

  const declarations = (async () => {
    if (!DECLARES(project)) return;
    mkdirSync(join(dir, "declared"));
    copyFileSync(join(ROOT, "scripts/consumer/declared.tsx"), join(dir, "declared/declared.tsx"));
    writeFileSync(
      join(dir, "tsconfig.declared.json"),
      JSON.stringify({
        extends: "./tsconfig.nodenext.json",
        compilerOptions: {
          noEmit: false,
          declaration: true,
          emitDeclarationOnly: true,
          rootDir: "declared",
          outDir: "declared/out",
        },
        include: ["declared/*.tsx"],
      }),
    );
    const result = await run(process.execPath, [tsc, "-p", "tsconfig.declared.json"], { cwd: dir });
    if (result.code === 0) return pass("declarations", result.ms, "a wrapped and a lazy spinner");
    return fail(
      "declarations",
      result.ms,
      result,
      "declared/declared.tsx is scripts/consumer/declared.tsx. A species' path must export every type its component's type names.",
    );
  })();

  const load = (async () => {
    const start = Date.now();
    const step = "import and require";
    const print = 'console.log("names:" + JSON.stringify(Object.keys(m).sort()))';
    /** The names a run printed, and whatever else reached its standard output. */
    const read = (result) => {
      const lines = result.stdout.split("\n").filter((line) => line !== "");
      const names = lines.find((line) => line.startsWith("names:"));
      return {
        names: names ? JSON.parse(names.slice("names:".length)) : null,
        other: lines.filter((line) => !line.startsWith("names:")),
      };
    };
    const imported = await run(
      process.execPath,
      ["--input-type=module", "-e", `const m = await import("${manifest.name}"); ${print}`],
      { cwd: dir },
    );
    if (imported.code !== 0) return fail(step, Date.now() - start, imported);
    // A gate that quietly checked half would be worse than one that stops.
    if (process.features.require_module !== true) {
      return fail(
        step,
        Date.now() - start,
        null,
        `Node ${process.version} cannot require an ES module (process.features.require_module is not true), so require() cannot be checked. Run this on the Node of the Dev Container.`,
      );
    }
    const required = await run(
      process.execPath,
      ["--input-type=commonjs", "-e", `const m = require("${manifest.name}"); ${print}`],
      { cwd: dir },
    );
    if (required.code !== 0) {
      return fail(
        step,
        Date.now() - start,
        required,
        'require() needs the entry in package.json to be `exports["."].default`; an `import` condition is not matched by require (FR-031).',
      );
    }
    const loaded = { import: read(imported), require: read(required) };
    for (const [how, result] of [
      ["import", imported],
      ["require", required],
    ]) {
      if (!loaded[how].names || loaded[how].other.length > 0) {
        return fail(
          step,
          Date.now() - start,
          result,
          "Loading the package wrote to standard output. A module that does something when it is loaded writes into the output of whatever loads it, and a bundler cannot drop it.",
        );
      }
    }
    const names = { import: loaded.import.names, require: loaded.require.names };
    const expected = rendered?.names ?? names.import;
    for (const [how, got] of Object.entries(names)) {
      const missing = expected.filter((name) => !got.includes(name));
      const extra = got.filter((name) => !expected.includes(name));
      if (missing.length > 0 || extra.length > 0) {
        return fail(
          step,
          Date.now() - start,
          null,
          `${how}() gives ${got.length} names; missing: ${missing.join(", ") || "none"}; unexpected: ${extra.join(", ") || "none"}`,
        );
      }
    }
    return pass(step, Date.now() - start, `${names.import.length} names each way`);
  })();

  const paths = (async () => {
    const step = "import paths";
    const result = await run(process.execPath, ["paths.mjs"], { cwd: dir });
    if (result.code !== 0) return fail(step, result.ms, { ...result, output: result.stderr });
    const { groups, species } = JSON.parse(result.stdout);
    return pass(
      step,
      result.ms,
      `${groups} group${groups === 1 ? "" : "s"} and ${species} species, each by import and by require`,
    );
  })();

  const bundle = (async () => {
    const start = Date.now();
    const step = "bundle one species";
    const name = rendered?.first;
    if (!name) return fail(step, 0, null, "no species component to bundle (see server render)");
    try {
      const result = await build({
        stdin: {
          contents: `export { ${name} } from "${manifest.name}";`,
          resolveDir: dir,
          loader: "js",
        },
        absWorkingDir: dir,
        bundle: true,
        minify: true,
        format: "esm",
        write: false,
        metafile: true,
        external: ["react", "react/jsx-runtime"],
        logLevel: "silent",
      });
      const code = result.outputFiles[0].text;
      const from = Object.keys(result.metafile.inputs).filter((input) => input !== "<stdin>");
      const entry = `node_modules/${manifest.name}/dist/index.js`;
      if (!from.some((input) => input.endsWith(entry) && !input.startsWith(".."))) {
        return fail(
          step,
          Date.now() - start,
          null,
          `the bundle was not built from the installed package: ${from.join(", ")}`,
        );
      }
      const prefixes = speciesPrefixes(code);
      if (prefixes.length !== 1) {
        return fail(
          step,
          Date.now() - start,
          null,
          `importing only ${name} gave ${prefixes.length} species prefixes (${prefixes.join(", ")}); expected 1. Another species is in the bundle: see "Rules for CSS" in .claude/skills/add-species/SKILL.md and \`sideEffects\` in package.json.`,
        );
      }
      return pass(
        step,
        Date.now() - start,
        `${name}: ${bytes(gzipSync(code).length)} gzipped, 1 species prefix (rs-${prefixes[0]}-)`,
      );
    } catch (error) {
      return fail(step, Date.now() - start, null, `esbuild: ${error.message}`);
    }
  })();

  await Promise.all([declarations, ...types, load, paths, bundle]);
  // The order they are listed in, not the order they finished in.
  return rows.sort((a, b) => order.indexOf(a.step) - order.indexOf(b.step));
}

// --- main ------------------------------------------------------------------------------------

const started = Date.now();
let work = null;
let failed = true;
try {
  const projects = values.only
    ? PROJECTS.filter((project) => project.name === values.only)
    : PROJECTS;
  if (projects.length === 0) {
    throw new Error(
      `--only ${values.only}: no such project (${PROJECTS.map((p) => p.name).join(", ")})`,
    );
  }
  const releaseAge = /^minimumReleaseAge:\s*(\d+)\s*$/m.exec(
    readFileSync(join(ROOT, "pnpm-workspace.yaml"), "utf8"),
  )?.[1];
  if (!releaseAge) {
    throw new Error(
      "pnpm-workspace.yaml has no minimumReleaseAge. The projects install from the registry under the same rule as the repository; without it this check does not install anything.",
    );
  }

  // A directory outside the workspace: inside it, the projects would find the repository's
  // node_modules and would not go through the packed package.json.
  work = mkdtempSync(join(tmpdir(), "animal-loader-spinner-consumer-"));
  if (resolve(work).startsWith(ROOT + sep)) {
    throw new Error(`the temporary directory ${work} is inside the repository; set TMPDIR`);
  }
  let source;
  let packed = null;
  if (values.tarball) {
    source = resolve(values.tarball);
    if (!existsSync(source)) throw new Error(`${values.tarball} does not exist`);
  } else {
    ({ tarball: source, dir: packed } = pack());
  }
  const tarballName = basename(source);
  copyFileSync(source, join(work, tarballName));
  if (packed) rmSync(packed, { recursive: true, force: true });

  const files = readTarball(join(work, tarballName));
  const manifest = JSON.parse(files.find((f) => f.path === "package.json").data.toString("utf8"));
  const readme = files.find((f) => f.path === "README.md")?.data.toString("utf8") ?? "";
  const examples = readmeExamples(readme);

  console.log(
    `${tarballName} (${bytes(statSync(join(work, tarballName)).size)}) · Node ${process.version} · ${json(join(ROOT, "package.json")).packageManager} · release-age rule ${releaseAge} minutes`,
  );
  console.log(
    `Projects in ${work} (${values.keep ? "kept" : "removed afterwards; --keep keeps them"})\n`,
  );
  for (const [name, dependency] of FOLLOWS) {
    const pin = PROJECTS.find((project) => project.name === name).versions[dependency];
    const here = join(ROOT, "node_modules", dependency, "package.json");
    if (existsSync(here) && json(here).version !== pin) {
      console.log(
        `note: this repository has ${dependency} ${json(here).version}; the ${name} project pins ${pin} (PROJECTS in scripts/check-consumer.mjs)`,
      );
    }
  }

  // The README's statement of what is supported, against what `floor` installs.
  const readmeRows = [];
  const [reactMajor] = FLOOR.react.split(".");
  const [tsMajor, tsMinor] = FLOOR.typescript.split(".");
  const stated = [
    [`React ${reactMajor}`, new RegExp(`\\bReact ${reactMajor}\\b`)],
    [`TypeScript ${tsMajor}.${tsMinor}`, new RegExp(`\\bTypeScript ${tsMajor}\\.${tsMinor}\\b`)],
    [
      `@types/react ${FLOOR["@types/react"]}`,
      new RegExp(`@types/react\`?\\s+${FLOOR["@types/react"].replaceAll(".", "\\.")}(?!\\d)`),
    ],
  ];
  const unstated = stated.filter(([, pattern]) => !pattern.test(readme)).map(([text]) => text);
  if (examples.length === 0) {
    readmeRows.push({
      step: "usage examples",
      ok: false,
      ms: 0,
      detail: "",
      failure:
        "The packed README has no ```tsx block. Its usage examples are compiled against the package; without one, nothing is.",
    });
  } else {
    readmeRows.push({
      step: "usage examples",
      ok: true,
      ms: 0,
      detail: `${examples.length} tsx blocks (README.md lines ${examples.map((e) => e.line).join(", ")}), compiled in every project below`,
    });
  }
  readmeRows.push(
    unstated.length === 0
      ? {
          step: "requirements",
          ok: true,
          ms: 0,
          detail: `names ${stated.map(([text]) => text).join(", ")}: what the floor project installs`,
        }
      : {
          step: "requirements",
          ok: false,
          ms: 0,
          detail: "",
          failure: `The packed README does not name ${unstated.join(", ")}. The floor project installs React ${FLOOR.react}, @types/react ${FLOOR["@types/react"]} and TypeScript ${FLOOR.typescript}; the README's requirements have to say the same (FR-038).`,
        },
  );

  const results = await Promise.all(
    projects.map((project) =>
      checkProject(project, { work, tarballName, manifest, examples, releaseAge }).catch(
        // A bug in this script, or a project that could not be written: say where, and fail.
        (error) => [
          {
            step: "this check",
            ok: false,
            ms: 0,
            detail: "",
            failure: `scripts/check-consumer.mjs stopped in the ${project.name} project:\n${error.stack}`,
          },
        ],
      ),
    ),
  );

  const sections = [
    { title: "README.md, as packed", rows: readmeRows },
    ...projects.map((project, index) => ({
      title: `${project.name}: ${Object.entries(project.versions)
        .map(([name, version]) => `${name} ${version}`)
        .join(" · ")} (${project.about})`,
      rows: results[index],
    })),
  ];
  const width = Math.max(...sections.flatMap((s) => s.rows.map((row) => row.step.length)));
  const failures = [];
  let count = 0;
  for (const section of sections) {
    console.log(section.title);
    for (const row of section.rows) {
      count++;
      const time = row.ms > 0 ? seconds(row.ms).padStart(6) : "      ";
      console.log(
        `  ${row.ok ? "PASS" : "FAIL"}  ${row.step.padEnd(width)}  ${time}  ${row.detail}`.trimEnd(),
      );
      if (!row.ok) {
        failures.push(`${section.title.split(":")[0]}: ${row.step}`);
        for (const line of row.failure.split("\n")) console.log(`        ${line}`);
      }
    }
    // An install that failed leaves the project's other checks unrun.
    if (section.rows.length === 1 && section.rows[0].step === "install" && !section.rows[0].ok) {
      console.log("  SKIP  the other checks of this project (nothing was installed)");
    }
    console.log("");
  }

  failed = failures.length > 0;
  const total = seconds(Date.now() - started);
  if (failed) {
    console.error(`FAIL: ${failures.length} of ${count} checks (${failures.join("; ")}), ${total}`);
    if (!values.keep) {
      console.error(
        "To look at the projects, run it again with --keep: pnpm run check:consumer --keep",
      );
    }
  } else {
    console.log(
      `OK: ${count} checks in ${projects.length} project${projects.length === 1 ? "" : "s"}, ${total}`,
    );
  }
} catch (error) {
  console.error(`FAIL: ${error.message}`);
} finally {
  if (work && !values.keep) rmSync(work, { recursive: true, force: true });
  process.exitCode = failed ? 1 : 0;
}
