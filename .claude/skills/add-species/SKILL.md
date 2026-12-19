---
name: add-species
description: Use when adding a new reptile spinner to reptiles-spinner ("種を足す", "〇〇のスピナーを作って", "add a species"), or when changing an existing species' art or motion. Covers the per-species spec with sources, plan and tasks, the spinner file contract (INFO, cycle, CSS prefix), the art style guide, the visual check loop with scripts/capture.mjs, tests with tests/spinners/helpers.ts, the registry, and working in parallel in a git worktree.
---

# 種を足す（reptiles-spinner）

1 種 = 仕様 1 つ = 部品 1 つ = PR 1 本。手本は `specs/002-leopard-gecko/` と `src/spinners/LeopardGecko.tsx`。
共通の振る舞い（指定 · カラーと白黒 · アクセシビリティ）は `specs/001-spinner-core/` と `src/core/` が受け持つ。ここでは繰り返さない。

| § | 段階 | 出力 |
| --- | --- | --- |
| 0 | 作業場所 | worktree（並行のとき）· 依存の導入 |
| 1 | 仕様 | `specs/<NNN>-<id>/spec.md` · `checklists/requirements.md` |
| 2 | 計画とタスク | `specs/<NNN>-<id>/plan.md` · `tasks.md` |
| 3 | 実装 | `src/spinners/<Species>.tsx` |
| 4 | story | `src/spinners/<Species>.stories.tsx` |
| 5 | テスト | `tests/spinners/<species>.test.tsx` |
| 6 | 見て確かめる | Showcase を止めて撮り、画像を見て直す（何度でも） |
| 7 | 検査 | format · lint · typecheck · test · build · check:size |
| 8 | 登録 | `pnpm run registry`（並行作業のときは、まとめる人がやる） |
| 9 | PR | skill `open-pull-request`。カラーと白黒の動画と静止画を付ける |

名前の決まり: 識別子 `<id>` は英名の kebab-case（`bearded-dragon`）、ファイルと部品は PascalCase（`BeardedDragon.tsx` ·
`BeardedDragonSpinner`）、定数は UPPER_SNAKE（`BEARDED_DRAGON_INFO`）、型は `BeardedDragonMorph` · `BeardedDragonBehavior`、
CSS の接頭辞は `rs-<2〜3 文字の略号>-`（`rs-bd-`。ほかの種と重ならないこと。`grep -rhoE "rs-[a-z]+-" src/spinners | sort -u` で見る）。

## 0. 作業場所

道具は Dev Container の中にある。リポジトリは、ホストの `/home/…/reptiles-spinner` がコンテナの `/workspaces/reptiles-spinner` に載っている。

並行して作業するときは、種ごとに worktree を切る（リポジトリの中の `.claude/worktrees/` に置く。コンテナからも見える）。

```bash
# ホストで（git はホストで動かす。コンテナの中では worktree の .git が解決できない）
git fetch -q origin
git worktree add .claude/worktrees/<id> -b feature/<NNN>-<id> origin/main

# コンテナの中で（pnpm · node はコンテナで動かす）
devcontainer exec --workspace-folder <リポジトリのルート> bash -lc \
  'cd .claude/worktrees/<id> && pnpm install --frozen-lockfile'
```

- 以降の `pnpm …` はすべて `devcontainer exec --workspace-folder <ルート> bash -lc 'cd .claude/worktrees/<id> && …'` の形で動かす。
- `git` と `gh` はホストで、worktree のディレクトリで動かす。`gates.sh` は git を使うので、worktree ではコンテナの中で動かない
  （§7 のスクリプトを個別に回す）。
- 撮った画像は worktree の `.captures/` に置く（git は無視する。ホストからそのまま読める）。
- **並行作業のときは、共有のファイルに触らない**: `src/species.ts` · `src/spinners/registry.ts` · `src/index.ts`（生成物）·
  `specs/001-spinner-core/` · `AGENTS.md` · `package.json`。触るのは自分の種の 4 か所（`specs/<NNN>-<id>/` ·
  `src/spinners/<Species>.tsx` · `<Species>.stories.tsx` · `tests/spinners/<species>.test.tsx`）だけ。

## 1. 仕様（何を · なぜ）

`specs/<NNN>-<id>/spec.md` を、既存の種の仕様（`specs/002-leopard-gecko/spec.md` など）と同じ構成で書く。

- **種のプロフィール**: 和名 / 英名 · 学名 · 分類 · 分布 · 選んだ理由。
- **この種らしさ**: 動きと姿に取り込む行動と形態。その種を、近い種から見分けるものを選ぶ。
- **行動（`behavior`）の選択肢**: 識別子 · 名前 · 中身 · 既定の表。**モルフ（`morph`）の選択肢**: 識別子 · 名前 · 見た目 · 既定の表。
- **ユーザーストーリー**: P1 = 主題の行動（既定の行動）で種が分かる、P2 = カラーでも白黒でも同じ種に見える、P3 = 行動とモルフを選ぶ。
- **機能要件**: 視点（真上 / 真横）· 形態で守ること · 主題の行動（動きの順序）· **描いてはいけないもの** · 配色 · 1 周期は 2〜6 秒。
- **Edge Cases**: 小さい表示で残るもの · 動きを減らす設定で止まる姿勢。
- **出典**: 行動と形態の記述ごとに、開ける URL か DOI を付ける。URL は実際に開いて確かめる（`curl -s -o /dev/null -w '%{http_code}'`）。
  論文は Crossref（`https://api.crossref.org/works/<DOI>`）で題名 · 誌名 · 著者を突き合わせる。**確かめられなかった記述は、
  そう明記する。** 出典を作らない。

憲章 II（生態の正確さ）が最優先。調べて、主題にしようとした行動がその種で確認できなかったら、確認できる行動に変える。
意味を取り違えやすい表現（例: フトアゴのアームウェービングと、逆の合図のヘッドボビング）は、描いてはいけないものに入れる。

`checklists/requirements.md` は既存の種のものを写し、種の名前だけ替える（全項目を確かめてから `[x]` にする）。

## 2. 計画とタスク（どう作るか）

`plan.md` と `tasks.md` を、`specs/002-leopard-gecko/` と同じ構成で書く。計画には「絵の設計」（部位 · 位置 · 描き方の表）と
「動きの設計」（動き · 対象 · keyframes · 周期 · 中身の表）を入れる。実装しながら変わったら、計画も直す。

## 3. 実装（`src/spinners/<Species>.tsx`）

ファイルが公開するもの（`scripts/gen-registry.mjs` がこの形を読む）:

```tsx
import { SpinnerFrame } from "../core/SpinnerFrame";
import type { Palette, ReptileSpinnerProps, SpeciesInfo } from "../core/types";

export const BEARDED_DRAGON_INFO = {
  id: "bearded-dragon",
  nameJa: "…", nameEn: "…", scientificName: "属名 種小名",
  // 選べる行動。1 つ以上。最初が既定。
  behaviors: [
    { id: "arm-wave", nameJa: "…", nameEn: "…", descriptionJa: "…（その種で観察される行動として。1〜2 文）", descriptionEn: "…", cycleSeconds: 4 },
    { id: "…", … },
  ],
  // 選べるモルフ。1 つ以上。最初が既定（野生型か、最も一般的なもの）。
  morphs: [{ id: "normal", nameJa: "ノーマル", nameEn: "Normal" }, { id: "…", … }],
  spec: "003-bearded-dragon",
} as const satisfies SpeciesInfo;

export type BeardedDragonMorph = (typeof BEARDED_DRAGON_INFO)["morphs"][number]["id"];
export type BeardedDragonBehavior = (typeof BEARDED_DRAGON_INFO)["behaviors"][number]["id"];

// 識別子だけを別に持つ（メタデータを部品から参照すると、説明文まで利用側の配布物に入る）。INFO と同じ順。
const MORPHS = ["normal", "…"] as const;
const BEHAVIORS = ["arm-wave", "…"] as const;

const PALETTE: Palette<"body" | "…"> = {
  color: {…}, mono: {…}, primary: "body", secondary: "…",
  morphs: { "…": { color: { body: "#…" } } },   // 既定以外のモルフの差分
};
const CSS = `
.rs-bd-body{fill:var(--rs-body)}
.rs-bd-b-arm-wave .rs-bd-arm{animation:rs-bd-wave calc(2s / var(--rs-speed)) ease-in-out infinite}
…
`;
const ART = (<>…</>);

export function BeardedDragonSpinner(
  props: ReptileSpinnerProps<BeardedDragonMorph, BeardedDragonBehavior>,
) {
  return (
    <SpinnerFrame {...props} species="bearded-dragon" prefix="bd" morphs={MORPHS} behaviors={BEHAVIORS} palette={PALETTE} css={CSS}>
      {ART}
    </SpinnerFrame>
  );
}
```

### 行動（`behavior`）の決まり

- **その種で観察される行動だけ**を、出典つきで仕様に書いてから足す。行動は 1 つ以上で、**できれば 2〜3 つ**
  （確かめられる行動が 1 つしか無ければ 1 つでよい。無理に作らない）。最初が既定で、その種をいちばんよく表すものにする。
- 意味が逆の行動（例: フトアゴのアームウェービング = 服従と、ヘッドボビング = 誇示）は、**別々の行動**にする。1 つの行動の中で混ぜない。
- 枠が、選ばれた行動を SVG のクラス `rs-<略号>-b-<行動>` にする。動きのルールは、その下に書く:
  `.rs-bd-b-arm-wave .rs-bd-arm{animation:…}`。行動のクラスの無いルールは、どの行動でも効く（まばたき · 呼吸など）。
- **絵（`ART`）は行動に依らず 1 つ。** ある行動でだけ見せる部位（舌 · 広げた襟など）は、既定では隠しておき
  （`transform:scale(0)` · `opacity:0`）、その行動の keyframes で出す。
- **アニメーション無しの絵が、どの行動でも「止まったときの姿勢」になる**ように描く（動きを減らす設定では、全部のアニメーションが切れる）。
- 1 周期（`cycleSeconds`）は行動ごとに決めてよい（2〜6 秒）。その行動で効くすべての動きの周期を、その約数にする。
  行動のクラスの無いルールの周期は、**すべての行動の 1 周期の約数**にする。

### モルフ（`morph`）の決まり

- **実在するモルフだけ**を、出典つきで仕様に書いてから足す。流通名として広く通っている単独のモルフを 3〜6 つ
  （組み合わせのモルフを網羅しない）。野生の種や、モルフが流通していない種は、**1 つだけ**（`normal`。野生型）でよい。
  地域個体群や自然の色彩変異（例: アオダイショウのアルビノ = 岩国のシロヘビ）がよく知られていれば、それを足してよい。
- 最初が既定で、野生型か、最も一般的なもの。識別子は流通名の kebab-case（`mack-snow`）。
- **モルフが変えるのは配色と模様だけ。** 形と動きは変えない。`Palette.morphs` に、既定との差分（変えるトークンだけ）を書く。
- 模様を消すモルフは、斑のトークンを体と同じ色にし、白黒の割り当ても `mono: { spot: "ink" }` にする。
- 模様の形を変えたいとき（縞 · 無地の切り替えなど）だけ、種の CSS で `rs-<略号>-m-<モルフ>` の下に要素の出し入れを書く。
- 黒に近い · 白に近いモルフは、どちらかの背景で輪郭が弱くなる。完全な黒 · 白にせず、少し寄せた色にする。

### 絵の決まり（全種でそろえる）

- 座標は `viewBox="0 0 100 100"`。絵は枠の 80〜90 % を使い、**動きのどの瞬間も枠からはみ出さない**（はみ出した分は切れる）。
- **塗りだけの平らな図案**。輪郭線 · グラデーション · 影 · フィルターを使わない。丸みのある単純な形で、細部は円 · 楕円 · 短い線。
- 配色のトークンは 3〜6 個（`body` · `spot` · `eye` など）。カラーは種の自然な体色で、**白（`#ffffff`）と暗い背景（`#0d1117`）の
  両方で輪郭が見える**色にする（白に近い色 · 黒に近い色を、輪郭を作る部位に使わない）。
- 白黒は、輪郭を作る部位を `ink`、細部（斑 · 眼 · 継ぎ目）を `paper` に割り当てる。重なる部位を見分けたいときは、
  間に `paper` の細い縁を置く。
- `primary` は体の主な色のトークン、`secondary` は斑紋などの 2 つ目のトークン。
- 16〜24 px でも、輪郭と「動いていること」が残る形にする（細部はつぶれてよい）。
- 配色のトークンには、行動でだけ見せる部位の色（舌など）も含める。

### CSS の決まり（`tests/spinners/helpers.ts` が確かめる）

- CSS は 1 つのテンプレートリテラルに書き、**式を埋め込まない**（`${…}` を書かない。配列の `.join("")` もだめ）。式があると、利用側の
  バンドラーが「副作用があるかもしれない」と見て、使わない種の CSS を配布物から落とせない（`check:size` と `tests/species.test.ts` が見る）。
- クラス名と keyframes 名は、すべて `rs-<略号>-` で始める（SVG の中の `<style>` は文書全体に効く）。
- `<` `>` `&` を書かない（HTML として解釈される位置に入る。子セレクタ `>` は使えない。子孫セレクタは使える）。
- 動きの長さは必ず `animation:<名前> calc(<秒>s / var(--rs-speed)) …` の形（速さの倍率で割る）。遅れも
  `animation-delay:calc(-<秒>s / var(--rs-speed))`。
  最初から動いているように、遅れは負の値にする。
- **行動ごとに、すべての動きの周期を、その行動の 1 周期（`cycleSeconds`）の約数にする**（4 秒なら 4 · 2 · 1 · 0.5 秒）。こうすると
  周期の継ぎ目で姿が飛ばない。いちばん長い周期が 1 周期と同じであること。1 周期は 2〜6 秒。
- 動かすのは `transform` · `opacity` · `stroke-dashoffset` · `offset-distance` と、色（`fill` · `stroke`）。点滅させない。
- `transform-origin` は `50px 62px` のように、viewBox の座標をそのまま px で書く。

### 動きの作り方（よく使う形）

- **波が伝わる（尾 · 体のくねり）**: 節を入れ子の `<g>` にし、同じ keyframes を、先の節ほど遅らせる（`LeopardGecko.tsx` の尾）。
- **道筋をなぞる（ヘビ）**: 閉じた `path` に `stroke-dasharray` で体の長さの線を作り、`stroke-dashoffset` を動かす。
  模様は、同じ道筋に細かい破線を重ねる。頭は `offset-path` + `offset-rotate:auto` で同じ道筋を進める。
- **出し入れ（カメの頭 · 舌）**: `translate` か `scale` を、止まっている時間の長い keyframes で動かす。
- **回る（前肢 · 眼）**: 回す中心を `transform-origin` に置き、`rotate`。関節が 2 つあるなら `<g>` を入れ子にする。
- **順に起きる**: 1 周期の長さの keyframes の中で、% で時間を割り振る（`0%,40%{…}50%{…}`）。

## 4. story（`src/spinners/<Species>.stories.tsx`）

`src/spinners/LeopardGecko.stories.tsx` を写して名前を替える。`title` は `Spinners/<Species>`、story は `Playground` ·
`Mono` · `Showcase` · `Behaviors` · `Morphs` の 5 つ（モルフが 1 つだけなら `Morphs` は省く）。説明は `speciesDocs(<SPECIES>_INFO)`、
操作は `speciesArgTypes(<SPECIES>_INFO)`。story の id は `spinners-<小文字の種名>--showcase`
（`BeardedDragon` → `spinners-beardeddragon--showcase`）。

## 5. テスト（`tests/spinners/<species>.test.tsx`）

`tests/spinners/leopardGecko.test.tsx` を手本に、仕様の機能要件のうち**構造で確かめられるもの**を書く。

- `expectSpinnerConventions(css, "<略号>", <SPECIES>_INFO)`（全種共通の決まり。行動ごとの 1 周期も見る）。
- 既定の行動とモルフ · 各行動と各モルフを選べること · 知らない名前が既定になること。
- 行動ごとに: その行動のクラスの下に動きのルールがあること · 動く部位の要素があること · 順序や頻度（% の割り振り）·
  ほかの行動の動きが混ざらないこと。
- モルフごとに: 配色のトークンの値 · 模様の有無 · 実在のモルフの特徴（例: アルビノに黒が無い）。
- 描いてはいけないもの: その要素 · その動きが無いこと。
- 配色: カラーのトークンの値と、白黒の `ink` / `paper` の割り当て。
- `INFO` の `id` と `spec`。

見た目（輪郭 · 配色の印象 · 動きの自然さ）は自動では確かめられない。§6 で目で見る。

## 6. 見て確かめる（何度でも）

```bash
# コンテナの中で。<story> は spinners-<小文字の種名>--showcase
pnpm run build-storybook
pnpm run capture --story <story> --out .captures --name <id> --no-video --at 0,1,2,3
# 行動とモルフを変えて撮る（--args は Storybook の URL の args）
pnpm run capture --story <story> --args "behavior:<行動>" --out .captures --name <id>-<行動> --no-video --at 0,1,2,3
# 選べるものをすべて並べた story（spinners-<小文字の種名>--behaviors / --morphs）
pnpm run capture --story <…>--behaviors --out .captures --name <id>-behaviors --no-video --viewport 640x480 --at 0.5,1.5,2.5
pnpm run capture --story <…>--morphs --out .captures --name <id>-morphs --no-video --viewport 640x480
```

`.captures/<id>-t<秒>.png`（カラー · 白黒 × 明るい背景 · 暗い背景の 4 つが並ぶ）を**画像として開いて見る**。見るところ:

- 種に見えるか。仕様の「形態で守ること」が描けているか。**描いてはいけないものが無いか。**
- **行動ごとに**、その行動が、止めた時刻ごとに違う姿として写っているか（動いているか）。行動どうしが見分けられるか。
- **モルフごとに**、そのモルフの特徴が出ているか。白い背景で輪郭が溶けていないか。
- カラー: 白い背景と暗い背景の両方で、輪郭が背景に溶けていないか。
- 白黒: シルエットが見分けられるか。重なった部位がつぶれていないか。
- 枠（各マスの 240 px の正方形）から、どの時刻でもはみ出していないか。
- 周期の継ぎ目: `--at 0,<1 周期>` の 2 枚が同じ絵か。
- 小さい表示: `pnpm run capture --story gallery--small …` は登録の後でしか写らない。代わりに、絵を引いて見て輪郭が残るかを判断する。

おかしければ直して撮り直す。**1 回で終わらせない。** 見ないまま「できた」と言わない。

仕上がったら、PR 用に録画する。

```bash
pnpm run capture --story <story> --out .captures --name <id> --seconds <1 周期 × 2 + 1> --at <見せたい時刻>
pnpm run capture --story <…>--behaviors --out .captures --name <id>-behaviors --viewport 640x480 --seconds <1 周期 × 2 + 1>
pnpm run capture --story <…>--morphs --out .captures --name <id>-morphs --viewport 640x480 --seconds 5
pnpm run capture --story <story> --out .captures --name <id>-reduced --reduced-motion --seconds 4
```

## 7. 検査

```bash
pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test
pnpm run build && pnpm run check:size      # 種ごとの部品は圧縮後 5 kB 以下
```

`check:size` は公開されている（登録した）部品だけを測る。並行作業のときも、手元で `pnpm run registry` を走らせてから測り、
コミットの前に生成物を戻す。5 kB を超えたら絵を単純にする（座標の桁を減らす · 部位を減らす · 行動を減らす）。

## 8. 登録

```bash
pnpm run registry        # src/species.ts · src/spinners/registry.ts · src/index.ts と、README.md の種の表を作り直す
pnpm run test            # 種の一覧 · 汎用の部品 · Gallery のテストが新しい種でも通ること
```

並行作業のときは、登録をコミットしない（生成物がぶつかる）。確かめるために手元で `pnpm run registry` を走らせるのは構わないが、
コミットの前に `git checkout -- src/species.ts src/spinners/registry.ts src/index.ts README.md` で戻す。まとめる人が、種のブランチを
`main` に取り込んだ後で、登録の PR を出す。`registry:check`（とテスト）は、まだ登録していない種のファイルがあっても通る。

## 9. PR

skill `open-pull-request` の手順。スクリーンショットのアーティファクトに、Showcase の動画 · 静止画 · 止めた時刻の姿 ·
動きを減らす設定の動画を載せ、本文に静止画を 1 枚貼る。本文には、取り込んだ行動 · 描かなかったもの · 出典で確かめられなかった点を書く。
