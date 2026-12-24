// Measures how much a consumer's app grows when it imports just one public name.
//
//   node scripts/check-size.mjs
//
// For each component (`…Spinner`) exported by the built dist/index.js, bundles an entry that
// imports only that component with esbuild (React is external), and verifies that the compressed
// size is within the limit (SC-005) and that no other species gets mixed in (FR-019: tree-shaking).
// The generic component that imports every species (ReptileSpinner) is only measured.
import { build } from "esbuild";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const LIMIT_BYTES = 5 * 1024;
const GENERIC = "ReptileSpinner";

const dist = resolve("dist/index.js");
if (!existsSync(dist)) {
  console.error("dist/index.js is missing. Run pnpm run build first.");
  process.exit(1);
}

const mod = await import(pathToFileURL(dist).href);
const spinners = Object.keys(mod).filter((name) => name.endsWith("Spinner"));

if (spinners.length === 0) {
  console.log("No components are exported yet. There is nothing to measure, so this succeeds.");
  process.exit(0);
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
    // Every class and keyframes name of a species carries its prefix (rs-<abbreviation>-), in the CSS
    // and in the artwork alike. Two or more prefixes mean another species' CSS or artwork is mixed into
    // the bundle (tree-shaking is not working). `rs-svg` and friends belong to the shared frame.
    const shared = new Set(["svg", "pulse", "speed", "ink", "paper"]);
    const prefixes = [
      ...new Set(
        [...code.matchAll(/\brs-([a-z]+)-/g)].map((m) => m[1]).filter((p) => !shared.has(p)),
      ),
    ];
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
