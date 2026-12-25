// Generates the species registry (the list, the lookup table for the generic component, and the
// public names) from the species files in the folders of the groups (src/<group>/, src/core/groups.ts).
//
//   node scripts/gen-registry.mjs          generate and write
//   node scripts/gen-registry.mjs --check  without writing, check that the output for the
//                                          registered species matches what is committed
//
// Any other argument is an error, so that a mistyped --check does not write.
//
// --check passes even when there are species files that are not registered yet (present in
// src/<group>/ but not listed in the generated files). This lets the PR that adds a species file
// be separate from the PR that registers and publishes it (the generated files do not collide
// even when species are added in parallel). It fails if a registered species has no file.
//
// A species file (src/<group>/<id>.tsx), named after its id, exports these two:
//   export const <SPECIES>_INFO = { id, nameJa, nameEn, scientificName, behaviors, morphs, spec } as const satisfies SpeciesInfo;
//   export function <Species>Spinner(props: ReptileSpinnerProps) { … }
// The first is evaluated on its own, without the rest of the file, so it is a plain object literal: no
// reference to another constant.
//
// Relative specifiers in the generated files carry the `.js` extension, like every other file under
// src/: tsc copies them into the type declarations as written, and a consumer on moduleResolution
// node16 or nodenext cannot resolve them without it (specs/001-spinner-core/research.md §5).
//
// What it generates (do not edit by hand):
//   src/species.ts            SPECIES, SpeciesId
//   src/registry.ts           SPINNERS (species ID → component)
//   src/index.ts              every public name
//   README.md                 the "Species" table (between <!-- species:start --> and
//                             <!-- species:end -->)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { runInNewContext } from "node:vm";
import { format } from "oxfmt";
import { GROUPS } from "../src/core/groups.ts";

let check = false;
try {
  const { values } = parseArgs({
    // pnpm passes the `--` of `pnpm run registry -- --check` through as is.
    args: process.argv.slice(2).filter((arg, i) => !(i === 0 && arg === "--")),
    options: { check: { type: "boolean", default: false } },
  });
  check = values.check;
} catch (error) {
  console.error(`${error.message}
Usage: node scripts/gen-registry.mjs          generate and write
       node scripts/gen-registry.mjs --check  check without writing`);
  process.exit(2);
}

const HEADER =
  "// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.\n";

const KEBAB = /^[a-z]+(-[a-z]+)*$/;
const isText = (value) => typeof value === "string" && value.trim() !== "";
const pascal = (id) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

/** What is wrong with the metadata of one species, as lines for the error message. */
function infoProblems(data, stem) {
  const problems = [];
  const idOk = isText(data.id) && KEBAB.test(data.id);
  if (!idOk) problems.push('missing `id: "<kebab-case>"`');
  if (idOk && data.id !== stem) {
    problems.push(
      `the file name (${stem}) and the id (${data.id}) do not match: expected ${data.id}.tsx`,
    );
  }
  if (!isText(data.spec) || !/^\d{3}-/.test(data.spec) || !KEBAB.test(data.spec.slice(4))) {
    problems.push('missing `spec: "<NNN-id>"`');
  } else if (idOk && data.spec.slice(4) !== data.id) {
    problems.push(`spec (${data.spec}) and id (${data.id}) do not match`);
  }
  for (const key of ["nameJa", "nameEn", "scientificName"]) {
    if (!isText(data[key])) problems.push(`missing \`${key}\``);
  }
  for (const key of ["behaviors", "morphs"]) {
    const items = Array.isArray(data[key]) ? data[key] : [];
    if (items.length === 0) problems.push(`\`${key}\` is empty or not a list`);
    for (const [i, item] of items.entries()) {
      if (!isText(item?.id) || !KEBAB.test(item.id)) {
        problems.push(`\`${key}[${i}]\` has no kebab-case \`id\``);
      } else if (!isText(item.nameEn)) {
        problems.push(`\`${item.id}\` in \`${key}\` has no \`nameEn\``);
      }
    }
  }
  return problems;
}

const all = GROUPS.flatMap((group) =>
  readdirSync(join("src", group))
    .filter((file) => file.endsWith(".tsx") && !file.endsWith(".stories.tsx"))
    .map((file) => `${group}/${file.replace(/\.tsx$/, "")}`),
)
  .map((path) => {
    const file = `src/${path}.tsx`;
    const stem = path.slice(path.indexOf("/") + 1);
    const name = pascal(stem);
    const source = readFileSync(file, "utf8");
    const component = `${name}Spinner`;
    const problems = [];
    let data = {};
    const [, info, literal] =
      /export const ([A-Z][A-Z0-9_]*_INFO) = (\{[\s\S]*?\n\}) as const satisfies SpeciesInfo;/.exec(
        source,
      ) ?? [];
    if (!literal) {
      problems.push(
        "missing `export const <SPECIES>_INFO = { … } as const satisfies SpeciesInfo;`",
      );
    } else {
      try {
        data = runInNewContext(`(${literal})`);
        problems.push(...infoProblems(data, stem));
      } catch (error) {
        problems.push(`\`${info}\` must be a plain object literal (${error.message})`);
      }
    }
    if (!source.includes(`export function ${component}(`)) {
      problems.push(`missing \`export function ${component}(\``);
    }
    for (const type of [`${name}Morph`, `${name}Behavior`]) {
      if (!source.includes(`export type ${type} =`))
        problems.push(`missing \`export type ${type} =\``);
    }
    if (problems.length > 0) {
      console.error(`${file}:\n  - ${problems.join("\n  - ")}`);
      process.exit(1);
    }
    return { ...data, path, name, info, component };
  })
  // Ordered by spec number.
  .sort((a, b) => a.spec.localeCompare(b.spec));

// Species are added in parallel, and two branches can pick the same spec number.
for (const [i, species] of all.entries()) {
  const previous = all[i - 1];
  if (previous?.spec.slice(0, 3) === species.spec.slice(0, 3)) {
    console.error(
      `Two species have the spec number ${species.spec.slice(0, 3)}: ` +
        `${previous.path}.tsx (${previous.spec}) and ${species.path}.tsx (${species.spec})`,
    );
    process.exit(1);
  }
}

// With --check, regenerate from only the species registered now (those imported by the committed
// src/species.ts) and compare.
let unregistered = [];
if (check) {
  let current = "";
  try {
    current = readFileSync("src/species.ts", "utf8");
  } catch {
    // If it does not exist, treat it as nothing registered
  }
  const registered = new Set(
    [...current.matchAll(/_INFO \} from "\.\/([^"]+)\.js"/g)].map((match) => match[1]),
  );
  const missing = [...registered].filter((path) => !all.some((s) => s.path === path));
  if (missing.length > 0) {
    console.error(`Registered, but the species file is missing: ${missing.join(", ")}`);
    process.exit(1);
  }
  unregistered = all.filter((s) => !registered.has(s.path));
}
const species = check ? all.filter((s) => !unregistered.includes(s)) : all;

const files = {
  "src/species.ts": `${HEADER}
import type { SpeciesInfo } from "./core/types.js";
${species.map((s) => `import { ${s.info} } from "./${s.path}.js";`).join("\n")}

/** The available species, ordered by spec number. */
export const SPECIES = [${species.map((s) => s.info).join(", ")}] as const satisfies readonly SpeciesInfo[];

/** IDs of the available species. */
export type SpeciesId = (typeof SPECIES)[number]["id"];
`,
  "src/registry.ts": `${HEADER}
import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "./core/types.js";
import type { SpeciesId } from "./species.js";
${species.map((s) => `import { ${s.component} } from "./${s.path}.js";`).join("\n")}

// Each per-species component narrows the morph and behavior names to those of its species. The
// generic component takes the names as strings, and the frame (SpinnerFrame) falls back to the
// default for unknown names.
type AnySpinner = ComponentType<ReptileSpinnerProps>;

/** Species ID → component. Used by the generic component (ReptileSpinner). */
export const SPINNERS: Record<SpeciesId, AnySpinner> = {
${species.map((s) => `  ${JSON.stringify(s.id)}: ${s.component} as AnySpinner,`).join("\n")}
};
`,
  "src/index.ts": `${HEADER}
// Every name animal-loader-spinner exports.
export type {
  BehaviorInfo,
  MorphInfo,
  ReptileSpinnerProps,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { SPECIES } from "./species.js";
export type { SpeciesId } from "./species.js";
export { ReptileSpinner } from "./ReptileSpinner.js";
export type { ReptileSpinnerByNameProps } from "./ReptileSpinner.js";

// Per-species components (in spec number order).
${species.map((s) => `export { ${s.component} } from "./${s.path}.js";\nexport type { ${s.name}Behavior, ${s.name}Morph } from "./${s.path}.js";`).join("\n")}
`,
};

// The "Species" table in the README. Only the part between the markers is replaced.
// The README is also the package's page on the npm registry, where the repository's files are not
// next to it, so the links to the per-species specs are absolute URLs (scripts/check-pack.mjs
// fails on a relative one). The base comes from `repository.url` in package.json.
const SPECS_URL = `${JSON.parse(readFileSync("package.json", "utf8"))
  .repository.url.replace(/^git\+/, "")
  .replace(/\.git$/, "")}/blob/main/specs`;
const README = "README.md";
const START = "<!-- species:start -->";
const END = "<!-- species:end -->";
const list = (items) => items.map((item) => `\`${item.id}\` (${item.nameEn})`).join("<br>");
const table = [
  `Species available: ${species.length}. For behaviors and morphs, the first one is the default.`,
  "",
  "| Species | Scientific name | Component | Behaviors (`behavior`) | Morphs (`morph`) |",
  "| --- | --- | --- | --- | --- |",
  ...species.map(
    (s) =>
      `| [${s.nameEn}](${SPECS_URL}/${s.spec}/spec.md)<br>${s.nameJa} | *${s.scientificName}* | \`${s.component}\`<br>\`"${s.id}"\` | ${list(s.behaviors)} | ${list(s.morphs)} |`,
  ),
].join("\n");
let readme = "";
try {
  readme = readFileSync(README, "utf8");
} catch {
  // Without a README, no table is generated
}
const from = readme.indexOf(START);
const to = readme.indexOf(END);
if (readme && (from < 0 || to < from)) {
  console.error(`${README}: the markers ${START} and ${END} are missing or out of order`);
  process.exit(1);
}
const withTable =
  readme && `${readme.slice(0, from + START.length)}\n${table}\n${readme.slice(to)}`;

/** The content as oxfmt writes it with its defaults, which is what .oxfmtrc.json uses. */
async function formatted(path, raw) {
  const { code, errors } = await format(path, raw);
  if (errors.length > 0) throw new Error(`${path}: ${errors[0].message}`);
  return code;
}

const nextReadme = withTable && (await formatted(README, withTable));

let stale = false;
if (nextReadme !== readme) {
  if (check) {
    console.error(`The species table in ${README} is stale. Regenerate it with pnpm run registry.`);
    stale = true;
  } else {
    writeFileSync(README, nextReadme);
  }
}
for (const [path, raw] of Object.entries(files)) {
  const content = await formatted(path, raw);
  if (check) {
    let current = "";
    try {
      current = readFileSync(path, "utf8");
    } catch {
      // If it does not exist, treat it as stale
    }
    if (current !== content) {
      console.error(`${path} is stale. Regenerate it with pnpm run registry.`);
      stale = true;
    }
  } else {
    writeFileSync(path, content);
  }
}

if (stale) process.exit(1);
console.log(
  `${check ? "Checked" : "Generated"}: ${species.length} species (${species.map((s) => s.id).join(", ")})`,
);
if (unregistered.length > 0) {
  console.log(
    `Species not registered yet: ${unregistered.map((s) => s.id).join(", ")} (register them with pnpm run registry)`,
  );
}
