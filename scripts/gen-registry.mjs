// 種の登録（一覧 · 汎用の部品の対応表 · 公開名）を、src/spinners/ にある種のファイルから生成する。
//
//   node scripts/gen-registry.mjs          生成して書き出す
//   node scripts/gen-registry.mjs --check  書き出さずに、登録されている種について、コミットされているものと同じかを確かめる
//
// --check は、まだ登録していない種のファイル（src/spinners/ にあるが、生成物に載っていないもの）があっても通る。
// 種のファイルを足す PR と、それを登録して公開する PR を分けられるようにするため（並行して種を足しても、
// 生成物がぶつからない）。登録されているのにファイルが無い種があれば落ちる。
//
// 種のファイル（src/spinners/<Species>.tsx）は、次の 2 つを公開する。
//   export const <SPECIES>_INFO = { id, nameJa, nameEn, scientificName, behaviors, morphs, spec } as const satisfies SpeciesInfo;
//   export function <Species>Spinner(props: ReptileSpinnerProps) { … }
//
// 生成するもの（手で直さない）:
//   src/species.ts            SPECIES · SpeciesId
//   src/spinners/registry.ts  SPINNERS（種の識別子 → 部品）
//   src/index.ts              公開する名前のすべて
//   README.md                 「種」の表（<!-- species:start --> と <!-- species:end --> の間）
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import prettier from "prettier";

const DIR = "src/spinners";
const HEADER =
  "// 生成物。手で直さない。種のファイル（src/spinners/）を足したら `pnpm run registry` で作り直す。\n";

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
    if (!info) problems.push("`export const <SPECIES>_INFO = {` が無い");
    if (!id) problems.push('`id: "<kebab-case>"` が無い');
    if (!spec) problems.push('`spec: "<NNN-id>"` が無い');
    if (!source.includes(`export function ${component}(`)) {
      problems.push(`\`export function ${component}(\` が無い`);
    }
    for (const type of [`${name}Morph`, `${name}Behavior`]) {
      if (!source.includes(`export type ${type} =`))
        problems.push(`\`export type ${type} =\` が無い`);
    }
    if (id && spec && spec.slice(4) !== id)
      problems.push(`spec（${spec}）と id（${id}）が合わない`);
    if (problems.length > 0) {
      console.error(`${join(DIR, file)}:\n  - ${problems.join("\n  - ")}`);
      process.exit(1);
    }
    // 種の表（README）のために、和名 · 英名 · 学名 · 行動とモルフの名前を読む（文字列として。評価はしない）。
    const text = (key) => new RegExp(`\\b${key}:\\s*"([^"]+)"`).exec(source)?.[1] ?? "";
    const names = (from, to) => {
      const start = source.indexOf(from);
      const end = source.indexOf(to, start);
      const block = start >= 0 && end > start ? source.slice(start, end) : "";
      return [...block.matchAll(/\bid:\s*"([a-z-]+)",\s*nameJa:\s*"([^"]+)"/g)].map((m) => ({
        id: m[1],
        nameJa: m[2],
      }));
    };
    const behaviors = names("behaviors: [", "morphs: [");
    const morphs = names("morphs: [", "spec:");
    if (behaviors.length === 0) problems.push("`behaviors` に行動が 1 つも無い");
    if (morphs.length === 0) problems.push("`morphs` にモルフが 1 つも無い");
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
  // 並びは仕様の番号順。
  .sort((a, b) => a.spec.localeCompare(b.spec));

const duplicated = all.find((s, i) => all.findIndex((t) => t.id === s.id) !== i);
if (duplicated) {
  console.error(`種の識別子が重複している: ${duplicated.id}`);
  process.exit(1);
}

const check = process.argv.includes("--check");

// --check のときは、いま登録されている種（コミットされている src/species.ts が取り込んでいるもの）だけで作り直して比べる。
let unregistered = [];
if (check) {
  let current = "";
  try {
    current = readFileSync("src/species.ts", "utf8");
  } catch {
    // 無ければ、何も登録されていない扱い
  }
  const registered = new Set(
    [...current.matchAll(/from "\.\/spinners\/(\w+)"/g)].map((match) => match[1]),
  );
  const missing = [...registered].filter((name) => !all.some((s) => s.name === name));
  if (missing.length > 0) {
    console.error(`登録されているのに、種のファイルが無い: ${missing.join(", ")}`);
    process.exit(1);
  }
  unregistered = all.filter((s) => !registered.has(s.name));
}
const species = check ? all.filter((s) => !unregistered.includes(s)) : all;

const files = {
  "src/species.ts": `${HEADER}
import type { SpeciesInfo } from "./core/types";
${species.map((s) => `import { ${s.info} } from "./spinners/${s.name}";`).join("\n")}

/** 提供している種。並びは仕様の番号順。 */
export const SPECIES = [${species.map((s) => s.info).join(", ")}] as const satisfies readonly SpeciesInfo[];

/** 提供している種の識別子。 */
export type SpeciesId = (typeof SPECIES)[number]["id"];
`,
  "src/spinners/registry.ts": `${HEADER}
import type { ComponentType } from "react";
import type { ReptileSpinnerProps } from "../core/types";
import type { SpeciesId } from "../species";
${species.map((s) => `import { ${s.component} } from "./${s.name}";`).join("\n")}

// 種ごとの部品は、モルフと行動の名前をその種のものに絞っている。汎用の部品は名前を文字列で受け、
// 知らない名前は枠（SpinnerFrame）が既定に落とす。
type AnySpinner = ComponentType<ReptileSpinnerProps>;

/** 種の識別子 → 部品。汎用の部品（ReptileSpinner）が使う。 */
export const SPINNERS: Record<SpeciesId, AnySpinner> = {
${species.map((s) => `  ${JSON.stringify(s.id)}: ${s.component} as AnySpinner,`).join("\n")}
};
`,
  "src/index.ts": `${HEADER}
// reptiles-spinner が公開する名前のすべて。
export type {
  BehaviorInfo,
  MorphInfo,
  ReptileSpinnerProps,
  SpeciesInfo,
  SpinnerVariant,
} from "./core/types";
export { SPECIES } from "./species";
export type { SpeciesId } from "./species";
export { ReptileSpinner } from "./spinners/ReptileSpinner";
export type { ReptileSpinnerByNameProps } from "./spinners/ReptileSpinner";

// 種ごとの部品（仕様の番号順）。
${species.map((s) => `export { ${s.component} } from "./spinners/${s.name}";\nexport type { ${s.name}Behavior, ${s.name}Morph } from "./spinners/${s.name}";`).join("\n")}
`,
};

// README の「種」の表。目印の間だけを差し替える。
const README = "README.md";
const START = "<!-- species:start -->";
const END = "<!-- species:end -->";
const list = (items) => items.map((item) => `\`${item.id}\`（${item.nameJa}）`).join("<br>");
const table = [
  `提供している種: ${species.length}。行動とモルフは、最初のものが既定。`,
  "",
  "| 種 | 学名 | 部品 | 行動（`behavior`） | モルフ（`morph`） |",
  "| --- | --- | --- | --- | --- |",
  ...species.map(
    (s) =>
      `| [${s.nameJa}](specs/${s.spec}/spec.md)<br>${s.nameEn} | *${s.scientificName}* | \`${s.component}\`<br>\`"${s.id}"\` | ${list(s.behaviors)} | ${list(s.morphs)} |`,
  ),
].join("\n");
let readme = "";
try {
  readme = readFileSync(README, "utf8");
} catch {
  // README が無ければ、表は作らない
}
const from = readme.indexOf(START);
const to = readme.indexOf(END);
const nextReadme =
  from >= 0 && to > from
    ? `${readme.slice(0, from + START.length)}\n${table}\n${readme.slice(to)}`
    : readme;

let stale = false;
if (nextReadme !== readme) {
  if (check) {
    console.error(`${README} の種の表が古い。pnpm run registry で作り直す。`);
    stale = true;
  } else {
    writeFileSync(README, nextReadme);
  }
}
for (const [path, raw] of Object.entries(files)) {
  const config = await prettier.resolveConfig(path);
  const content = await prettier.format(raw, { ...config, filepath: path });
  if (check) {
    let current = "";
    try {
      current = readFileSync(path, "utf8");
    } catch {
      // 無ければ古い扱い
    }
    if (current !== content) {
      console.error(`${path} が古い。pnpm run registry で作り直す。`);
      stale = true;
    }
  } else {
    writeFileSync(path, content);
  }
}

if (stale) process.exit(1);
console.log(
  `${check ? "確認" : "生成"}: ${species.length} 種（${species.map((s) => s.id).join(" · ")}）`,
);
if (unregistered.length > 0) {
  console.log(
    `まだ登録していない種: ${unregistered.map((s) => s.id).join(" · ")}（pnpm run registry で登録する）`,
  );
}
