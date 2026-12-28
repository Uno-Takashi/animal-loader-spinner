// Generates the species registry (the list, the lookup tables for the components that pick a
// species by name, and the entries) from the species files in the folders of the groups (src/<group>/, src/core/groups.ts).
//
//   node scripts/gen-registry.mjs          generate and write
//   node scripts/gen-registry.mjs --check  without writing, check that the output for the
//                                          registered species matches what is committed
//   node scripts/gen-registry.mjs --check --all
//                                          the same, and fail on a species that is not registered
//                                          (before a release: its file is in the package already)
//
// Any other argument is an error, so that a mistyped --check does not write.
//
// --check passes even when there are species files that are not registered yet (present in
// src/<group>/ but not listed in the generated files). This lets the PR that adds a species file
// be separate from the PR that registers and publishes it (the generated files do not collide
// even when species are added in parallel). It fails if a registered species has no file.
//
// A species file (src/<group>/<id>.tsx), named after its id, exports the type of the common props and these:
//   export const <SPECIES>_INFO = { id, group, nameJa, nameEn, scientificName, behaviors, morphs, spec } as const satisfies SpeciesInfo;
//   export function <Species>Spinner(props: AnimalSpinnerProps) { … }
// The first is evaluated on its own, without the rest of the file, so it is a plain object literal: no
// reference to another constant.
//
// Relative specifiers in the generated files carry the `.js` extension, like every other file under
// src/: tsc copies them into the type declarations as written, and a consumer on moduleResolution
// node16 or nodenext cannot resolve them without it (specs/001-spinner-core/research.md §5).
//
// What it generates (do not edit by hand):
//   src/index.ts              the package's entry: every public name
//   src/<group>.ts            the entry of a group: every public name of its species
//   src/registry/all.ts       SPECIES, SpeciesId and AnimalSpinner (every species by name)
//   src/registry/<group>.ts   the same for one group (REPTILES, ReptileId, ReptileSpinner)
//   src/stories/translations/index.ts
//                             the texts of the species in the languages of the catalog that are not in
//                             their metadata (it does not ship)
//   README.md                 the "Species" tables (between <!-- species:start --> and
//                             <!-- species:end -->)
//
// A species' own entry is its file: src/<group>/<id>.tsx is `animal-loader-spinner/<group>/<id>`. Each
// entry re-exports everything the narrower ones export, so a name means the same at every depth.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import { runInNewContext } from "node:vm";
import { format } from "oxfmt";
import { GROUPS, SINGULAR } from "../src/core/groups.ts";

let check = false;
let everySpecies = false;
try {
  const { values } = parseArgs({
    // pnpm passes the `--` of `pnpm run registry -- --check` through as is.
    args: process.argv.slice(2).filter((arg, i) => !(i === 0 && arg === "--")),
    options: {
      check: { type: "boolean", default: false },
      all: { type: "boolean", default: false },
    },
  });
  check = values.check;
  everySpecies = values.all;
  if (everySpecies && !check) throw new Error("--all goes with --check");
} catch (error) {
  console.error(`${error.message}
Usage: node scripts/gen-registry.mjs          generate and write
       node scripts/gen-registry.mjs --check  check without writing (--all: and that every species is registered)`);
  process.exit(2);
}

const HEADER =
  "// Generated file. Do not edit by hand. After adding a species file (src/<group>/), regenerate it with `pnpm run registry`.\n";

// oxlint-disable-next-line security/detect-unsafe-regex -- the hyphen keeps the two repeats apart, so it is linear
const KEBAB = /^[a-z]+(-[a-z]+)*$/;
const isText = (value) => typeof value === "string" && value.trim() !== "";
const pascal = (id) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

/** What is wrong with the metadata of one species, as lines for the error message. */
function infoProblems(data, group, stem) {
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
  if (data.group !== group) {
    problems.push(`the group (${data.group}) and the folder (${group}) do not match`);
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
    const [group, stem] = path.split("/");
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
        problems.push(...infoProblems(data, group, stem));
      } catch (error) {
        problems.push(`\`${info}\` must be a plain object literal (${error.message})`);
      }
    }
    if (!source.includes(`export function ${component}(`)) {
      problems.push(`missing \`export function ${component}(\``);
    }
    // Without it, an app that imports the species' path and emits declarations cannot name the props.
    if (!source.includes('export type { AnimalSpinnerProps } from "../core/types.js";')) {
      problems.push('missing `export type { AnimalSpinnerProps } from "../core/types.js";`');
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
  // Ordered by spec number: two species with the same number are next to each other.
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

// The order of everything that is generated: by group, and by spec number within a group (the sort is stable).
all.sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group));

// With --check, regenerate from only the species registered now (those imported by the committed
// src/registry/all.ts) and compare.
let unregistered = [];
if (check) {
  let current = "";
  try {
    current = readFileSync("src/registry/all.ts", "utf8");
  } catch {
    // If it does not exist, treat it as nothing registered
  }
  const registered = new Set(
    [...current.matchAll(/from "\.\.\/(?!core\/)([^"]+)\.js"/g)].map((match) => match[1]),
  );
  const missing = [...registered].filter((path) => !all.some((s) => s.path === path));
  if (missing.length > 0) {
    console.error(`Registered, but the species file is missing: ${missing.join(", ")}`);
    process.exit(1);
  }
  unregistered = all.filter((s) => !registered.has(s.path));
}
const species = check ? all.filter((s) => !unregistered.includes(s)) : all;

/** The groups that have a registered species, in the order of GROUPS. */
const groups = GROUPS.map((group) => ({
  group,
  species: species.filter((s) => s.group === group),
})).filter((g) => g.species.length > 0);

const CORE_TYPES = `export type { AnimalGroup } from "./core/groups.js";
export type {
  AnimalSpinnerProps,
  BehaviorInfo,
  MorphInfo,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types.js";
`;

/** The names of what the registry of a group exports. */
function namesOf(group) {
  const one = SINGULAR[group];
  return {
    list: group.toUpperCase().replaceAll("-", "_"),
    id: `${one}Id`,
    component: `${one}Spinner`,
  };
}

/** A list of species, their ids and the component that picks one of them by name. */
function registryFile({ list, id, component }, members, what, order) {
  return `${HEADER}
import { spinnerByName } from "../core/byName.js";
import type { AnySpinner, SpinnerByNameProps } from "../core/byName.js";
import type { SpeciesInfo } from "../core/types.js";
${members.map((s) => `import { ${s.info}, ${s.component} } from "../${s.path}.js";`).join("\n")}

/** The metadata of ${what}, ordered by ${order}. */
export const ${list} = [${members.map((s) => s.info).join(", ")}] as const satisfies readonly SpeciesInfo[];

/** IDs of ${what}. */
export type ${id} = (typeof ${list})[number]["id"];

/** Props of \`${component}\`. */
export type ${component}ByNameProps = SpinnerByNameProps<${id}>;

const SPINNERS: Record<${id}, AnySpinner> = {
${members.map((s) => `  ${JSON.stringify(s.id)}: ${s.component} as AnySpinner,`).join("\n")}
};

/**
 * Picks one of ${what} by name.
 *
 * It imports all of them, so if you know which species you use, importing the per-species component
 * (such as \`${members[0].component}\`) makes the bundle smaller.
 */
export function ${component}(props: ${component}ByNameProps) {
  return spinnerByName(SPINNERS, props);
}
`;
}

/** The lines that re-export a registry. */
const reexport = ({ list, id, component }, path) =>
  `export { ${list}, ${component} } from "${path}";\nexport type { ${id}, ${component}ByNameProps } from "${path}";`;

const ALL = { list: "SPECIES", id: "SpeciesId", component: "AnimalSpinner" };
const files = {
  "src/registry/all.ts": registryFile(ALL, species, "every species", "group, then by spec number"),
  "src/index.ts": `${HEADER}
// Every name of the package.
${CORE_TYPES}${reexport(ALL, "./registry/all.js")}
${groups.map(({ group }) => `export * from "./${group}.js";`).join("\n")}
`,
};
for (const { group, species: members } of groups) {
  const names = namesOf(group);
  files[`src/registry/${group}.ts`] = registryFile(names, members, `the ${group}`, "spec number");
  files[`src/${group}.ts`] = `${HEADER}
// Every name of the ${group}.
${CORE_TYPES}${reexport(names, `./registry/${group}.js`)}

// The species, in spec number order.
${members.map((s) => `export * from "./${s.path}.js";`).join("\n")}
`;
}

// The catalog's translations, one file per species. The catalog is not in every copy of the sources that
// this script runs on (tests/registry.test.ts), so without its folder there is nothing to list.
const TRANSLATIONS = "src/stories/translations";
if (existsSync(TRANSLATIONS)) {
  const untranslated = species.filter((s) => !existsSync(`${TRANSLATIONS}/${s.id}.ts`));
  if (untranslated.length > 0) {
    console.error(
      `Species without the catalog's translations: ${untranslated.map((s) => `${TRANSLATIONS}/${s.id}.ts`).join(", ")}`,
    );
    process.exit(1);
  }
  const constant = (id) => id.replace(/-(.)/g, (_, letter) => letter.toUpperCase());
  files[`${TRANSLATIONS}/index.ts`] = `${HEADER}
import type { SpeciesTranslations } from "../speciesTexts.js";
${species.map((s) => `import { ${constant(s.id)} } from "./${s.id}.js";`).join("\n")}

/** The translations of every registered species, by its id. */
export const TRANSLATIONS: ReadonlyMap<string, SpeciesTranslations> = new Map<string, SpeciesTranslations>([
${species.map((s) => `  [${JSON.stringify(s.id)}, ${constant(s.id)}],`).join("\n")}
]);
`;
}

// The "Species" table in the README. Only the part between the markers is replaced.
// The README is also the package's page on the npm registry, where the repository's files are not
// next to it, so the links to the per-species specs are absolute URLs (scripts/check-pack.mjs
// fails on a relative one). The base comes from `repository.url` in package.json.
const PACKAGE = JSON.parse(readFileSync("package.json", "utf8"));
const SPECS_URL = `${PACKAGE.repository.url.replace(/^git\+/, "").replace(/\.git$/, "")}/blob/main/specs`;
const README = "README.md";
const START = "<!-- species:start -->";
const END = "<!-- species:end -->";
const list = (items) => items.map((item) => `\`${item.id}\` (${item.nameEn})`).join("<br>");
const title = (group) => group.charAt(0).toUpperCase() + group.slice(1).replaceAll("-", " ");
const table = [
  `Species available: ${species.length}. For behaviors and morphs, the first one is the default.`,
  ...groups.flatMap(({ group, species: members }) => [
    "",
    `### ${title(group)}`,
    "",
    `Import path: \`${PACKAGE.name}/${group}\`, or \`${PACKAGE.name}/${group}/<id>\` for one species.`,
    "",
    "| Species | Scientific name | Component and id | Behaviors (`behavior`) | Morphs (`morph`) |",
    "| --- | --- | --- | --- | --- |",
    ...members.map(
      (s) =>
        `| [${s.nameEn}](${SPECS_URL}/${s.spec}/spec.md)<br>${s.nameJa} | *${s.scientificName}* | \`${s.component}\`<br>\`"${s.id}"\` | ${list(s.behaviors)} | ${list(s.morphs)} |`,
    ),
  ]),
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
    mkdirSync(dirname(path), { recursive: true });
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
  if (everySpecies) process.exit(1);
}
