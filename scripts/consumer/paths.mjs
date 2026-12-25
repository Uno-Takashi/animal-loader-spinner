// Loads the installed package at its three depths (the package, a group, a species) the way an app
// does. scripts/check-consumer.mjs copies this file into each throwaway project and runs it there. It
// prints one line of JSON; on a failure it lists what failed on stderr and exits with 1.
//
// For every species: the names of its own path are the same values at the group's path and at the
// package's (FR-043), `require` gives the same names as `import` (FR-031), and its file loads no file of
// another species (FR-045). For every group: it holds its own species only (FR-044). And what is not one
// of those paths cannot be loaded (FR-046).
import { createRequire, registerHooks } from "node:module";

const PACKAGE = "animal-loader-spinner";
const require = createRequire(import.meta.url);
const failures = [];

// Every import between the package's own files, as [from, to], both relative to dist/. The hook sees each
// one, also when the file is loaded already.
const edges = [];
const inDist = (url) => new RegExp(`/${PACKAGE}/dist/(.+)$`).exec(url ?? "")?.[1];
registerHooks({
  resolve(specifier, context, next) {
    const result = next(specifier, context);
    const [from, to] = [inDist(context.parentURL), inDist(result.url)];
    if (from && to) edges.push([from, to]);
    return result;
  },
});

const all = await import(PACKAGE);
const groups = [...new Set(all.SPECIES.map((species) => species.group))];
const names = (module) =>
  Object.keys(module)
    .filter((name) => name !== "default" && name !== "module.exports" && name !== "__esModule")
    .sort();

/** Loads a path both ways and compares it with the wider path, which must have the same values. */
async function load(path, wider, widerName) {
  const module = await import(path);
  for (const name of names(module)) {
    if (wider[name] !== module[name])
      failures.push(`${name} of ${path} is not the one of ${widerName}`);
  }
  const required = names(require(path));
  if (required.join() !== names(module).join()) {
    failures.push(
      `require("${path}") gives ${required.length} names, import ${names(module).length}`,
    );
  }
  return module;
}

for (const group of groups) {
  const path = `${PACKAGE}/${group}`;
  const module = await load(path, all, PACKAGE);
  const members = all.SPECIES.filter((species) => species.group === group).map(({ id }) => id);
  const list = module[group.toUpperCase().replaceAll("-", "_")];
  if (list?.map(({ id }) => id).join() !== members.join()) {
    failures.push(`${path} does not list the species whose group is ${group}`);
  }
  for (const id of members) {
    const own = await load(`${path}/${id}`, module, path);
    const count = names(own).length;
    if (count !== 2)
      failures.push(`${path}/${id} gives ${count} names; expected the component and its metadata`);
  }
}

// A species' file imports the shared files in core/ and nothing else, and those import only each other.
const outside = edges.filter(
  ([from, to]) =>
    (from.startsWith("core/") || from.includes("/")) &&
    !from.startsWith("registry/") &&
    !to.startsWith("core/"),
);
// A group's entry and its registry load the species of that group and of no other.
const ofGroup = (from) => /^(?:registry\/)?([^/]+)\.js$/.exec(from)?.[1];
outside.push(
  ...edges.filter(
    ([from, to]) =>
      groups.some((group) => group !== ofGroup(from) && to.startsWith(`${group}/`)) &&
      groups.includes(ofGroup(from)),
  ),
);
for (const [from, to] of outside) failures.push(`dist/${from} loads dist/${to}`);
if (!edges.some(([from]) => from.startsWith(`${groups[0]}/`))) {
  failures.push("no import of a species' file was seen, so what it loads was not checked");
}

const first = all.SPECIES[0];
for (const path of [
  "no-such-group",
  `${first.group}/no-such-species`,
  `${first.group}/${first.id}.js`,
  "core/SpinnerFrame",
  "registry/all",
  "dist/index.js",
]) {
  const loaded = await import(`${PACKAGE}/${path}`).then(
    () => true,
    (error) => {
      if (!["ERR_PACKAGE_PATH_NOT_EXPORTED", "ERR_MODULE_NOT_FOUND"].includes(error.code))
        throw error;
      return false;
    },
  );
  if (loaded) failures.push(`${PACKAGE}/${path} can be imported`);
}

process.stdout.write(`${JSON.stringify({ groups: groups.length, species: all.SPECIES.length })}\n`);
if (failures.length > 0) {
  process.stderr.write(`${failures.length} failure${failures.length === 1 ? "" : "s"}:\n`);
  for (const failure of failures.slice(0, 20)) process.stderr.write(`  - ${failure}\n`);
  process.exit(1);
}
