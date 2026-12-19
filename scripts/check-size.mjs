// 1 つの公開名だけを取り込んだときに、利用側のアプリへ増える大きさを測る。
//
//   node scripts/check-size.mjs
//
// ビルドした dist/index.js が公開する部品（`…Spinner`）ごとに、それだけを取り込む入口を esbuild で束ね
// （React は外部）、圧縮後の大きさが上限以下であること（SC-005）と、ほかの種が混ざらないこと
// （FR-019: tree-shaking）を確かめる。全種を取り込む汎用の部品（ReptileSpinner）は測るだけにする。
import { build } from "esbuild";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const LIMIT_BYTES = 5 * 1024;
const GENERIC = "ReptileSpinner";

const dist = resolve("dist/index.js");
if (!existsSync(dist)) {
  console.error("dist/index.js が無い。先に pnpm run build を実行する。");
  process.exit(1);
}

const mod = await import(pathToFileURL(dist).href);
const spinners = Object.keys(mod).filter((name) => name.endsWith("Spinner"));
// 種ごとの部品が外側の要素に付ける data-species の値。ほかの種の値が束に入っていたら、tree-shaking が効いていない。
const speciesIds = (mod.SPECIES ?? []).map((s) => s.id);

if (spinners.length === 0) {
  console.log("公開している部品がまだ無い。測るものが無いので成功とする。");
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
      notes.push(`上限 ${LIMIT_BYTES} B を超えている`);
      failed = true;
    }
    const own = code.match(/"data-species":\s*"([a-z-]+)"|species:\s*"([a-z-]+)"/);
    const ownId = own?.[1] ?? own?.[2];
    const leaked = speciesIds.filter((id) => id !== ownId && code.includes(`"${id}"`));
    if (leaked.length > 0) {
      notes.push(`ほかの種が混ざっている: ${leaked.join(", ")}`);
      failed = true;
    }
  } else {
    notes.push("全種を含む（上限の対象外）");
  }
  rows.push({ name, gzip, notes: notes.join(" · ") });
}

const width = Math.max(...rows.map((r) => r.name.length));
console.log(`${"部品".padEnd(width)}  圧縮後      備考`);
for (const r of rows) {
  const size = `${(r.gzip / 1024).toFixed(2)} kB`.padStart(8);
  console.log(`${r.name.padEnd(width)}  ${size}    ${r.notes}`);
}
console.log(
  `上限: ${(LIMIT_BYTES / 1024).toFixed(2)} kB（種ごとの部品 1 つ。React を除く · minify + gzip）`,
);

process.exit(failed ? 1 : 0);
