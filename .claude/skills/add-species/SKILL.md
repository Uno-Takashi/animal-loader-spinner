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
`BeardedDragonSpinner`）、定数は UPPER_SNAKE（`BEARDED_DRAGON_INFO` · `BEARDED_DRAGON_CYCLE_SECONDS`）、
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
- **ユーザーストーリー**: P1 = 主題の行動で種が分かる、P2 = カラーでも白黒でも同じ種に見える。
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
  behaviorJa: "…（動きに取り込んだ行動。1〜2 文）", behaviorEn: "…",
  spec: "003-bearded-dragon",
} as const satisfies SpeciesInfo;

/** 1 周期の長さ（秒。等倍のとき）。 */
export const BEARDED_DRAGON_CYCLE_SECONDS = 4;

const PALETTE: Palette<"body" | "…"> = { color: {…}, mono: {…}, primary: "body", secondary: "…" };
const T = "var(--rs-speed)";
const CSS = `
.rs-bd-body{fill:var(--rs-body)}
…
`;
const ART = (<>…</>);

export function BeardedDragonSpinner(props: ReptileSpinnerProps) {
  return (
    // 識別子は文字列で書く（メタデータを参照すると、説明文まで利用側の配布物に入る）。
    <SpinnerFrame {...props} species="bearded-dragon" palette={PALETTE} css={CSS}>
      {ART}
    </SpinnerFrame>
  );
}
```

### 絵の決まり（全種でそろえる）

- 座標は `viewBox="0 0 100 100"`。絵は枠の 80〜90 % を使い、**動きのどの瞬間も枠からはみ出さない**（はみ出した分は切れる）。
- **塗りだけの平らな図案**。輪郭線 · グラデーション · 影 · フィルターを使わない。丸みのある単純な形で、細部は円 · 楕円 · 短い線。
- 配色のトークンは 3〜6 個（`body` · `spot` · `eye` など）。カラーは種の自然な体色で、**白（`#ffffff`）と暗い背景（`#0d1117`）の
  両方で輪郭が見える**色にする（白に近い色 · 黒に近い色を、輪郭を作る部位に使わない）。
- 白黒は、輪郭を作る部位を `ink`、細部（斑 · 眼 · 継ぎ目）を `paper` に割り当てる。重なる部位を見分けたいときは、
  間に `paper` の細い縁を置く。
- `primary` は体の主な色のトークン、`secondary` は斑紋などの 2 つ目のトークン。
- 16〜24 px でも、輪郭と「動いていること」が残る形にする（細部はつぶれてよい）。
- **アニメーション無しの絵が、仕様の「動きを減らす設定で止まる姿勢」になる**ように描く（動きを減らす設定では、
  全部のアニメーションが切れる）。

### CSS の決まり（`tests/spinners/helpers.ts` が確かめる）

- CSS は 1 つのテンプレートリテラルに書く（配列の `.join("")` にすると、使わない種の CSS が利用側の配布物に残る）。
- クラス名と keyframes 名は、すべて `rs-<略号>-` で始める（SVG の中の `<style>` は文書全体に効く）。
- `<` `>` `&` を書かない（HTML として解釈される位置に入る。子セレクタ `>` は使えない。子孫セレクタは使える）。
- 動きの長さは必ず `animation:<名前> calc(<秒>s / ${T}) …` の形（速さの倍率で割る）。遅れも `animation-delay:calc(-<秒>s / ${T})`。
  最初から動いているように、遅れは負の値にする。
- **すべての動きの周期を、1 周期（`…_CYCLE_SECONDS`）の約数にする**（4 秒なら 4 · 2 · 1 · 0.5 秒）。こうすると周期の継ぎ目で姿が飛ばない。
  いちばん長い周期が 1 周期と同じであること。1 周期は 2〜6 秒。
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
`Mono` · `Showcase` の 3 つ。説明は `speciesDocs(<SPECIES>_INFO)`。story の id は `spinners-<小文字の種名>--showcase`
（`BeardedDragon` → `spinners-beardeddragon--showcase`）。

## 5. テスト（`tests/spinners/<species>.test.tsx`）

`tests/spinners/leopardGecko.test.tsx` を手本に、仕様の機能要件のうち**構造で確かめられるもの**を書く。

- `expectSpinnerConventions(css, "<略号>", <SPECIES>_CYCLE_SECONDS)`（全種共通の決まり）。
- 主題の行動ごとに: その keyframes があること · 動く部位の要素があること · 順序や頻度（% の割り振り）。
- 描いてはいけないもの: その要素 · その動きが無いこと。
- 配色: カラーのトークンの値と、白黒の `ink` / `paper` の割り当て。
- `INFO` の `id` と `spec`。

見た目（輪郭 · 配色の印象 · 動きの自然さ）は自動では確かめられない。§6 で目で見る。

## 6. 見て確かめる（何度でも）

```bash
# コンテナの中で。<story> は spinners-<小文字の種名>--showcase
pnpm run build-storybook
pnpm run capture --story <story> --out .captures --name <id> --no-video --at 0,1,2,3
```

`.captures/<id>-t<秒>.png`（カラー · 白黒 × 明るい背景 · 暗い背景の 4 つが並ぶ）を**画像として開いて見る**。見るところ:

- 種に見えるか。仕様の「形態で守ること」が描けているか。**描いてはいけないものが無いか。**
- 主題の行動が、止めた時刻ごとに違う姿として写っているか（動いているか）。
- カラー: 白い背景と暗い背景の両方で、輪郭が背景に溶けていないか。
- 白黒: シルエットが見分けられるか。重なった部位がつぶれていないか。
- 枠（各マスの 240 px の正方形）から、どの時刻でもはみ出していないか。
- 周期の継ぎ目: `--at 0,<1 周期>` の 2 枚が同じ絵か。
- 小さい表示: `pnpm run capture --story gallery--small …` は登録の後でしか写らない。代わりに、絵を引いて見て輪郭が残るかを判断する。

おかしければ直して撮り直す。**1 回で終わらせない。** 見ないまま「できた」と言わない。

仕上がったら、PR 用に録画する。

```bash
pnpm run capture --story <story> --out .captures --name <id> --seconds <1 周期 × 2 + 1> --at <見せたい時刻>
pnpm run capture --story <story> --out .captures --name <id>-reduced --reduced-motion --seconds 4
```

## 7. 検査

```bash
pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test
pnpm run build && pnpm run check:size      # 種ごとの部品は圧縮後 5 kB 以下
```

`check:size` は公開されている部品だけを測る。登録の前（並行作業）は、`dist/` に自分の種が入らないので測れない。
目安として、`<Species>.tsx` が 9 kB を超えたら絵を単純にする（座標の桁を減らす · 部位を減らす）。

## 8. 登録

```bash
pnpm run registry        # src/species.ts · src/spinners/registry.ts · src/index.ts を作り直す
pnpm run test            # 種の一覧 · 汎用の部品 · Gallery のテストが新しい種でも通ること
```

並行作業のときは、ここはやらない（生成物がぶつかる）。まとめる人が、種のブランチを `main` に取り込んだ後でやる。

## 9. PR

skill `open-pull-request` の手順。スクリーンショットのアーティファクトに、Showcase の動画 · 静止画 · 止めた時刻の姿 ·
動きを減らす設定の動画を載せ、本文に静止画を 1 枚貼る。本文には、取り込んだ行動 · 描かなかったもの · 出典で確かめられなかった点を書く。
