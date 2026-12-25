// Checks what would be published: the files in the packed archive, and the README as the
// registry's page will show it (FR-032, FR-034).
//
//   node scripts/check-pack.mjs                    pack with `pnpm pack`, then check
//   node scripts/check-pack.mjs --tarball <file>   check a tarball that is already packed (the
//                                                  release checks the very file it publishes)
//
// It needs a fresh build (`pnpm run build`) and says so when dist/ is missing or older than src/.
//
// The file list: only package.json, README.md, LICENSE and the JavaScript modules and type definitions in
// dist/ may be in the archive. Every module must have its type definitions, and every path in `exports`
// must lead to files that are there. Stories, sample artwork, tests, sources, source maps and dotfiles are
// named for what they are. Every file is printed with its size.
//
// The README: the registry's page shows the README of the published version and has none of the
// repository's other files, and it cannot be corrected without publishing a new version. So every
// link and picture must be an absolute URL, one that points into this repository must point at a
// file that exists, the install commands must be there, and the sentence that says the package is
// not on npm yet must be gone once the version is no longer the 0.0.0 placeholder.
//
// Exit code: 0 when everything is as intended, 1 otherwise.
import { existsSync, rmSync, statSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { ROOT, bytes, display, pack, readTarball } from "./pack.mjs";

const { values } = parseArgs({
  // pnpm passes the `--` of `pnpm run check:pack -- --tarball …` through as is.
  args: process.argv.slice(2).filter((arg, i) => !(i === 0 && arg === "--")),
  options: { tarball: { type: "string" } },
});

/** Files that are in every package. */
const REQUIRED = ["package.json", "README.md", "LICENSE", "dist/index.js", "dist/index.d.ts"];
/** The built modules and their type definitions, one of each per source file. */
const BUILT = /^dist\/.+\.(?:js|d\.ts)$/;
/** Kinds of file that must never ship, checked before the allow-list so the message can say why. */
const FORBIDDEN = [
  [/(^|\/)\.[^/]+/, "a dotfile"],
  [/(^|\/)node_modules\//, "an installed dependency"],
  [/\.map$/, "a source map (vite.config.ts turns it off: the JavaScript is not minified)"],
  [/\.stories\.|(^|\/)stories\//, "a story"],
  [/(^|\/)fixtures\//, "sample artwork (a fixture)"],
  [/\.test\.|(^|\/)(tests?|__tests__)\//, "a test"],
  [/(?<!\.d)\.[cm]?tsx?$/, "a source file (only the built JavaScript and .d.ts files ship)"],
];

/** Problems with the file list. `manifest` is the packed package.json. */
function checkFiles(paths, manifest) {
  const problems = [];
  for (const path of paths) {
    const forbidden = FORBIDDEN.find(([pattern]) => pattern.test(path));
    if (forbidden) problems.push(`must not ship, it is ${forbidden[1]}: ${path}`);
    else if (!REQUIRED.includes(path) && !BUILT.test(path)) {
      problems.push(
        `not in the allow-list: ${path} (if it is meant to ship, add it to scripts/check-pack.mjs and to FR-032 in specs/001-spinner-core/spec.md)`,
      );
    }
  }
  for (const path of REQUIRED) {
    if (!paths.includes(path)) problems.push(`missing: ${path}`);
  }
  for (const path of paths) {
    const types = path.replace(/\.js$/, ".d.ts");
    if (path.endsWith(".js") && !paths.includes(types)) {
      problems.push(`${path} has no type definitions (${types})`);
    }
  }
  for (const [entry, target] of Object.entries(manifest?.exports ?? {})) {
    for (const file of typeof target === "string" ? [target] : Object.values(target)) {
      const [before, after] = file.replace(/^\.\//, "").split("*");
      const found = paths.some((path) =>
        after === undefined ? path === before : path.startsWith(before) && path.endsWith(after),
      );
      if (!found) problems.push(`exports["${entry}"] points to ${file}, and no such file ships`);
    }
  }
  return problems;
}

/** Problems with the packed README. `manifest` is the packed package.json. */
function checkReadme(readme, manifest) {
  const problems = [];
  // https://github.com/<owner>/<repo>, from `repository.url` (git+https://….git).
  const repository = String(manifest.repository?.url ?? "")
    .replace(/^git\+/, "")
    .replace(/\.git$/, "");
  // URL prefixes that name a file of this repository, with the directory the rest is relative to.
  const inRepository = repository
    ? [
        [`${repository}/blob/main/`, ""],
        [`${repository}/tree/main/`, ""],
        [`${repository.replace("//github.com/", "//raw.githubusercontent.com/")}/main/`, ""],
        // A workflow's page and its badge (…/actions/workflows/<file>/badge.svg).
        [`${repository}/actions/workflows/`, ".github/workflows/"],
      ]
    : [];

  const targets = [];
  let relative = false;
  let fence = null;
  readme.split("\n").forEach((raw, index) => {
    const line = index + 1;
    const marker = /^\s*(`{3,}|~{3,})/.exec(raw)?.[1];
    if (marker) {
      if (!fence) fence = marker[0];
      else if (marker[0] === fence) fence = null;
      return;
    }
    if (fence) return;
    // Code spans hold examples, not links.
    const text = raw.replace(/`[^`]*`/g, "");
    // [text](target) and ![alt](target), also with a title or as (<target>). Matching from the
    // closing bracket finds both targets of a linked picture, [![alt](picture)](link).
    const pictures = new Set(
      [...text.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/g)].map((match) => match[1]),
    );
    for (const match of text.matchAll(/\]\(\s*<?([^)\s>]+)>?[^)]*\)/g)) {
      targets.push({ line, target: match[1], image: pictures.has(match[1]) });
    }
    // [id]: target
    const definition = /^\s{0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)/.exec(text);
    if (definition) targets.push({ line, target: definition[1], image: false });
    // <a href="…">, <img src="…">
    for (const match of text.matchAll(/\b(href|src)\s*=\s*["']([^"']+)["']/g)) {
      targets.push({ line, target: match[2], image: match[1] === "src" });
    }
    // <https://…>
    for (const match of text.matchAll(/<(https?:\/\/[^>\s]+)>/g)) {
      targets.push({ line, target: match[1], image: false });
    }
  });

  for (const { line, target } of targets) {
    if (target.startsWith("#")) continue;
    if (!target.startsWith("https://")) {
      problems.push(`README.md line ${line}: ${target} is not an absolute https URL`);
      relative = true;
      continue;
    }
    const base = inRepository.find(([prefix]) => target.startsWith(prefix));
    if (base) {
      const rest = target.slice(base[0].length).replace(/[?#].*$/, "");
      const path = base[1] + decodeURIComponent(rest).replace(/\/badge\.svg$/, "");
      if (!existsSync(join(ROOT, path))) {
        problems.push(
          `README.md line ${line}: ${target} points at ${path || "the repository root"}, which does not exist in this checkout`,
        );
      }
    }
  }

  if (relative) {
    problems.push(
      `(the registry's page has none of the repository's files next to it: write ${repository || "https://github.com/<owner>/<repo>"}/blob/main/<path>; the species table is written by scripts/gen-registry.mjs)`,
    );
  }

  const picture = targets.some(
    ({ target, image }) =>
      image &&
      target.startsWith("https://") &&
      new URL(target).hostname !== "img.shields.io" &&
      !/\/badge\.svg(\?|$)/.test(target),
  );
  if (!picture) {
    problems.push(
      "README.md has no picture of the spinners (an image with an absolute URL that is not a badge)",
    );
  }

  for (const command of [
    `npm install ${manifest.name}`,
    `pnpm add ${manifest.name}`,
    `yarn add ${manifest.name}`,
  ]) {
    if (!readme.includes(command)) problems.push(`README.md does not give \`${command}\``);
  }

  if (manifest.version !== "0.0.0" && readme.includes("<!-- unpublished:start -->")) {
    problems.push(
      `README.md still says the package is not on npm, and the version is ${manifest.version}: remove everything from <!-- unpublished:start --> to <!-- unpublished:end -->. The registry shows this README until the next version`,
    );
  }
  return { problems, links: targets.length };
}

let tarball;
let temporary = null;
try {
  if (values.tarball) {
    tarball = resolve(values.tarball);
    if (!existsSync(tarball)) throw new Error(`${values.tarball} does not exist`);
  } else {
    ({ tarball, dir: temporary } = pack());
  }

  const files = readTarball(tarball);
  const paths = files.map((file) => file.path);
  const unpacked = files.reduce((sum, file) => sum + file.size, 0);
  const packed = statSync(tarball).size;

  console.log(
    `${basename(tarball)} (${values.tarball ? display(tarball) : "packed by pnpm pack"})\n`,
  );
  const width = Math.max(...files.map((file) => bytes(file.size).length));
  for (const file of files) console.log(`  ${bytes(file.size).padStart(width)}  ${file.path}`);
  console.log(
    `\n  ${files.length} files · packed ${bytes(packed)} · unpacked ${bytes(unpacked)}\n`,
  );

  const text = (path) => files.find((file) => file.path === path)?.data.toString("utf8");
  const manifest = JSON.parse(text("package.json") ?? "null");
  const readme = text("README.md");
  const problems = checkFiles(paths, manifest);
  let links = 0;
  if (manifest && readme !== undefined) {
    const result = checkReadme(readme, manifest);
    problems.push(...result.problems);
    links = result.links;
  }

  if (problems.length > 0) {
    const count = problems.filter((problem) => !problem.startsWith("(")).length;
    console.error(`FAIL: ${count} problem${count === 1 ? "" : "s"}`);
    for (const problem of problems) {
      console.error(problem.startsWith("(") ? `    ${problem}` : `  - ${problem}`);
    }
    process.exitCode = 1;
  } else {
    console.log(
      `OK: the ${files.length} files are the ones meant to ship, and the ${links} links and pictures in the packed README are absolute URLs.`,
    );
  }
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (temporary) rmSync(temporary, { recursive: true, force: true });
}
