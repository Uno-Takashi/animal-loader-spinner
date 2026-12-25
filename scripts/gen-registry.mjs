// Generates the species registry (the list, the lookup table for the generic component, and the
// public names) from the species files in src/spinners/.
//
//   node scripts/gen-registry.mjs          generate and write
//   node scripts/gen-registry.mjs --check  without writing, check that the output for the
//                                          registered species matches what is committed
//
// --check passes even when there are species files that are not registered yet (present in
// src/spinners/ but not listed in the generated files). This lets the PR that adds a species file
// be separate from the PR that registers and publishes it (the generated files do not collide
// even when species are added in parallel). It fails if a registered species has no file.
//
// A species file (src/spinners/<Species>.tsx) exports these two:
//   export const <SPECIES>_INFO = { id, nameJa, nameEn, scientificName, behaviors, morphs, spec } as const satisfies SpeciesInfo;
//   export function <Species>Spinner(props: ReptileSpinnerProps) { … }
//
// Relative specifiers in the generated files carry the `.js` extension, like every other file under
// src/: tsc copies them into the type declarations as written, and a consumer on moduleResolution
// node16 or nodenext cannot resolve them without it (specs/001-spinner-core/research.md §5).
//
// What it generates (do not edit by hand):
//   src/species.ts            SPECIES, SpeciesId
//   src/spinners/registry.ts  SPINNERS (species ID → component)
//   src/index.ts              every public name
//   README.md                 the "Species" table (between <!-- species:start --> and
//                             <!-- species:end -->)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { format } from "oxfmt";

const DIR = "src/spinners";
const HEADER =
  "// Generated file. Do not edit by hand. After adding a species file (src/spinners/), regenerate it with `pnpm run registry`.\n";

const all = readdirSync(DIR)
  .filter((file) => /^[A-Z]\w*\.tsx$/.test(file) && file !== "ReptileSpinner.tsx")
  .map((file) => {
    const name = file.replace(/\.tsx$/, "");
    const source = readFileSync(join(DIR, file), "utf8");
    const info = /export const ([A-Z][A-Z0-9_]*_INFO) = \{/.exec(source)?.[1];
    const id = /\bid: "([a-z]+(?:-[a-z]+)*)"/.exec(source)?.[1];
    const spec = /\bspec: "(\d{3}-[a-z]+(?:-[a-z]+)*)"/.exec(source)?.[1];
    const component = `${name}Spinner`;
    const problems = [];
    if (!info) problems.push("missing `export const <SPECIES>_INFO = {`");
    if (!id) problems.push('missing `id: "<kebab-case>"`');
    if (!spec) problems.push('missing `spec: "<NNN-id>"`');
    if (!source.includes(`export function ${component}(`)) {
      problems.push(`missing \`export function ${component}(\``);
    }
    for (const type of [`${name}Morph`, `${name}Behavior`]) {
      if (!source.includes(`export type ${type} =`))
        problems.push(`missing \`export type ${type} =\``);
    }
    if (id && spec && spec.slice(4) !== id)
      problems.push(`spec (${spec}) and id (${id}) do not match`);
    if (problems.length > 0) {
      console.error(`${join(DIR, file)}:\n  - ${problems.join("\n  - ")}`);
      process.exit(1);
    }
    // For the species table (README), read the Japanese name, the English name, the scientific
    // name, and the names of the behaviors and morphs (as text; nothing is evaluated).
    const text = (key) => new RegExp(`\\b${key}:\\s*"([^"]+)"`).exec(source)?.[1] ?? "";
    const names = (from, to) => {
      const start = source.indexOf(from);
      const end = source.indexOf(to, start);
      const block = start >= 0 && end > start ? source.slice(start, end) : "";
      return [
        ...block.matchAll(
          /\bid:\s*"([a-z-]+)",\s*nameJa:\s*"([^"]+)"(?:,\s*nameEn:\s*"([^"]+)")?/g,
        ),
      ].map((m) => ({ id: m[1], nameJa: m[2], nameEn: m[3] ?? "" }));
    };
    const behaviors = names("behaviors: [", "morphs: [");
    const morphs = names("morphs: [", "spec:");
    if (behaviors.length === 0) problems.push("`behaviors` has no behavior");
    if (morphs.length === 0) problems.push("`morphs` has no morph");
    for (const item of [...behaviors, ...morphs]) {
      if (!item.nameEn) problems.push(`\`${item.id}\` has no \`nameEn\` right after \`nameJa\``);
    }
    if (problems.length > 0) {
      console.error(`${join(DIR, file)}:\n  - ${problems.join("\n  - ")}`);
      process.exit(1);
    }
    return {
      name,
      info,
      id,
      spec,
      component,
      nameJa: text("nameJa"),
      nameEn: text("nameEn"),
      scientificName: text("scientificName"),
      behaviors,
      morphs,
    };
  })
  // Ordered by spec number.
  .sort((a, b) => a.spec.localeCompare(b.spec));

const duplicated = all.find((s, i) => all.findIndex((t) => t.id === s.id) !== i);
if (duplicated) {
  console.error(`Duplicate species ID: ${duplicated.id}`);
  process.exit(1);
}

const check = process.argv.includes("--check");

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
    [...current.matchAll(/from "\.\/spinners\/(\w+)\.js"/g)].map((match) => match[1]),
  );
  const missing = [...registered].filter((name) => !all.some((s) => s.name === name));
  if (missing.length > 0) {
    console.error(`Registered, but the species file is missing: ${missing.join(", ")}`);
    process.exit(1);
  }
  unregistered = all.filter((s) => !registered.has(s.name));
}
const species = check ? all.filter((s) => !unregistered.includes(s)) : all;

const files = {
  "src/species.ts": `${HEADER}
import type { SpeciesInfo } from "./core/types.js";
${species.map((s) => `import { ${s.info} } from "./spinners/${s.name}.js";`).join("\n")}

/** The available species, ordered by spec number. */
export const SPECIES = [${species.map((s) => s.info).join(", ")}] as const satisfies readonly SpeciesInfo[];

/** IDs of the available species. */
export type SpeciesId = (typeof SPECIES)[number]["id"];
`,
  "src/spinners/registry.ts": `${HEADER}
import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types.js";
import type { SpeciesId } from "../species.js";
${species.map((s) => `import { ${s.component} } from "./${s.name}.js";`).join("\n")}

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
// Every name reptiles-spinner exports.
export type {
  BehaviorInfo,
  MorphInfo,
  ReptileSpinnerProps,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
export { SPECIES } from "./species.js";
export type { SpeciesId } from "./species.js";
export { ReptileSpinner } from "./spinners/ReptileSpinner.js";
export type { ReptileSpinnerByNameProps } from "./spinners/ReptileSpinner.js";

// Per-species components (in spec number order).
${species.map((s) => `export { ${s.component} } from "./spinners/${s.name}.js";\nexport type { ${s.name}Behavior, ${s.name}Morph } from "./spinners/${s.name}.js";`).join("\n")}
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
const withTable =
  from >= 0 && to > from
    ? `${readme.slice(0, from + START.length)}\n${table}\n${readme.slice(to)}`
    : readme;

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
