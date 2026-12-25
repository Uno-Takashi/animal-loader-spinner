// Measures how much a consumer's app grows when it imports just one public name.
//
//   node scripts/check-size.mjs
//
// For each component (`…Spinner`) exported by the built dist/index.js, bundles an entry that
// imports only that component with esbuild (React is external), and verifies that the compressed
// size is within the limit (SC-005) and that no other species gets mixed in (FR-019: tree-shaking).
// The generic component that imports every species (ReptileSpinner) is only measured.
//
// It needs a fresh build (`pnpm run build`) and says so when dist/ is missing or older than src/.
import { build } from "esbuild";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import { ROOT, staleDist } from "./pack.mjs";
import { speciesPrefixes } from "./species-prefixes.mjs";

const LIMIT_BYTES = 5 * 1024;
const GENERIC = "ReptileSpinner";

const stale = staleDist();
if (stale) {
  console.error(stale);
  process.exit(1);
}
const dist = resolve(ROOT, "dist/index.js");

const mod = await import(pathToFileURL(dist).href);
const spinners = Object.keys(mod).filter((name) => name.endsWith("Spinner"));

// One component per species, and the generic one. A build that lost exports would otherwise pass with
// fewer rows, or none.
const expected = (mod.SPECIES?.length ?? 0) + 1;
if (expected === 1 || spinners.length !== expected) {
  console.error(
    `dist/index.js exports ${spinners.length} components for ${expected - 1} species; expected one per species and ${GENERIC}.`,
  );
  process.exit(1);
}

async function bundle(name) {
  const result = await build({
    stdin: {
      contents: `export { ${name} } from ${JSON.stringify(dist)};`,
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
for (const name of spinners) {
  const { code, gzip } = await bundle(name);
  const notes = [];
  if (name !== GENERIC) {
    if (gzip > LIMIT_BYTES) {
      notes.push(`exceeds the limit of ${LIMIT_BYTES} B`);
      failed = true;
    }
    // Two or more species prefixes mean another species' CSS or artwork is mixed into the bundle
    // (tree-shaking is not working).
    const prefixes = speciesPrefixes(code);
    if (prefixes.length !== 1) {
      notes.push(`${prefixes.length} species prefixes found (${prefixes.join(", ")}); expected 1`);
      failed = true;
    }
  } else {
    notes.push("includes every species (not subject to the limit)");
  }
  rows.push({ name, gzip, notes: notes.join(" · ") });
}

const width = Math.max(...rows.map((r) => r.name.length));
console.log(`${"Component".padEnd(width)}  Gzipped     Notes`);
for (const r of rows) {
  const size = `${(r.gzip / 1024).toFixed(2)} kB`.padStart(8);
  console.log(`${r.name.padEnd(width)}  ${size}    ${r.notes}`);
}
console.log(
  `Limit: ${(LIMIT_BYTES / 1024).toFixed(2)} kB (one per-species component, excluding React · minify + gzip)`,
);

process.exit(failed ? 1 : 0);
