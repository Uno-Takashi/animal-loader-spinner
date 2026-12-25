// Measures how much a consumer's app grows when it imports just one public name.
//
//   node scripts/check-size.mjs
//
// For each species in the built dist/, bundles an entry that imports only its component with esbuild
// (React is external), once from the package, once from its group and once from its own path, and verifies
// that the compressed size is within the limit (SC-005) and that no other species gets mixed in (FR-019:
// tree-shaking). The components that pick a species by name import every species they know and are only
// measured.
//
// It needs a fresh build (`pnpm run build`) and says so when dist/ is missing or older than src/.
import { build } from "esbuild";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import { ROOT, staleDist } from "./pack.mjs";
import { speciesPrefixes } from "./species-prefixes.mjs";

const LIMIT_BYTES = 5 * 1024;

const stale = staleDist();
if (stale) {
  console.error(stale);
  process.exit(1);
}
const file = (path) => resolve(ROOT, "dist", path);

const mod = await import(pathToFileURL(file("index.js")).href);
const pascal = (id) =>
  id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
const species = (mod.SPECIES ?? []).map(({ id, group }) => ({
  name: `${pascal(id)}Spinner`,
  from: ["index.js", `${group}.js`, `${group}/${id}.js`],
}));
const generic = Object.keys(mod).filter(
  (name) => name.endsWith("Spinner") && !species.some((s) => s.name === name),
);

// A build that lost exports would otherwise pass with fewer rows, or none.
const lost = species.filter(({ name }) => typeof mod[name] !== "function").map(({ name }) => name);
if (species.length === 0 || lost.length > 0) {
  console.error(
    `dist/index.js lists ${species.length} species in SPECIES and does not export ${lost.join(", ") || "any"}.`,
  );
  process.exit(1);
}

async function bundle(name, from) {
  const result = await build({
    stdin: {
      contents: `export { ${name} } from ${JSON.stringify(file(from))};`,
      resolveDir: process.cwd(),
      loader: "js",
    },
    bundle: true,
    minify: true,
    format: "esm",
    write: false,
    external: ["react", "react/jsx-runtime"],
    logLevel: "silent",
  });
  const code = result.outputFiles[0].text;
  return { code, gzip: gzipSync(code).length };
}

let failed = false;
const rows = [];
for (const { name, from } of species) {
  // The three depths at once; the largest is the one reported.
  const bundles = await Promise.all(
    from.map(async (path) => ({ path, ...(await bundle(name, path)) })),
  );
  const gzip = Math.max(...bundles.map((b) => b.gzip));
  const notes = [];
  if (gzip > LIMIT_BYTES) {
    notes.push(`exceeds the limit of ${LIMIT_BYTES} B`);
    failed = true;
  }
  // Two or more species prefixes mean another species' CSS or artwork is mixed into the bundle
  // (tree-shaking is not working).
  for (const { path, code } of bundles) {
    const prefixes = speciesPrefixes(code);
    if (prefixes.length !== 1) {
      notes.push(
        `${prefixes.length} species prefixes found from dist/${path} (${prefixes.join(", ")}); expected 1`,
      );
      failed = true;
    }
  }
  rows.push({ name, gzip, notes: notes.join(" · ") });
}
for (const name of generic) {
  const { code, gzip } = await bundle(name, "index.js");
  rows.push({
    name,
    gzip,
    notes: `includes ${speciesPrefixes(code).length} species (not subject to the limit)`,
  });
}

const width = Math.max(...rows.map((r) => r.name.length));
console.log(`${"Component".padEnd(width)}  Gzipped     Notes`);
for (const r of rows) {
  const size = `${(r.gzip / 1024).toFixed(2)} kB`.padStart(8);
  console.log(`${r.name.padEnd(width)}  ${size}    ${r.notes}`);
}
console.log(
  `Limit: ${(LIMIT_BYTES / 1024).toFixed(2)} kB (one per-species component from any of its three import paths, excluding React · minify + gzip)`,
);

process.exit(failed ? 1 : 0);
