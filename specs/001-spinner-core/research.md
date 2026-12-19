# Research: スピナーの共通基盤（PoC）

## 1. 既存の標準的なスピナーのライブラリ

調べたもの（2026-12-19 時点の README とソース）:

| ライブラリ | 取り込み方 | 共通の指定 | 実装 | 支援技術 |
| --- | --- | --- | --- | --- |
| [react-spinners](https://github.com/davidhu2000/react-spinners) | `import { ClipLoader } from "react-spinners"`。CSS の import なし | `loading`（既定 `true`。偽なら `null`）· `color`（既定 `#000000`）· `size`（数値は px）· `speedMultiplier`（既定 `1`）· `cssOverride` · 残りの属性は要素へ渡す | `span` にインラインの style。keyframes はモジュール読み込み時に `document.head` へ `<style>` を足す（サーバーでは足されない） | `aria-*` · `data-*` を渡せる（既定の role は無い） |
| [react-loader-spinner](https://github.com/mhnpd/react-loader-spinner) | `import { Oval } from "react-loader-spinner"`。CSS の import なし | `visible`（既定 `true`）· `height` · `width` · `color` · `secondaryColor`（2 色のもの）· `ariaLabel` · `wrapperStyle` · `wrapperClass` | インラインの SVG。SMIL（`<animateTransform>`）で動かす | `ariaLabel` |

**Decision**: 指定の名前は react-spinners に合わせる（`loading` · `color` · `size` · `speedMultiplier`。残りの属性は
外側の要素へ渡す）。2 つ目の色は react-loader-spinner の `secondaryColor`。独自に足すのは `variant`（カラー / 白黒）と
`label` だけ。`cssOverride` は持たず、標準の `style` と `className` を受ける。

**Rationale**: react-spinners は最も広く使われており、`loading` と `speedMultiplier` の意味がそのまま仕様の要件と重なる。
置き換えるときに props を書き換えなくて済む。

**Alternatives considered**: `visible` / `height` / `width`（react-loader-spinner）— 正方形に収める仕様なので `size` 1 つで足りる。

## 2. 描画と動きの方式

**Decision**: インラインの SVG（`viewBox="0 0 100 100"`）と、その SVG の中の `<style>` に書いた CSS の `@keyframes`。
部品は hooks を使わない純粋な関数にする。

**Rationale**:

- サーバーで描画した HTML に絵と動きの両方が入るので、ハイドレーションを待たずに動き、不一致も起きない（FR-017）。
  react-spinners の「読み込み時に `<head>` へ足す」方式は、サーバー描画の直後は keyframes が無い。
- CSS の import が要らない（FR-002）。
- `prefers-reduced-motion` をメディアクエリで扱える（FR-016）。SMIL では扱えない。
- 速さは CSS カスタムプロパティ 1 つ（`--rs-speed`）で全体に効かせられる（`animation-duration: calc(4s / var(--rs-speed))`）。
- hooks が無いので、React Server Components からもそのまま使える。

**Alternatives considered**:

- SMIL（`<animate>`）: 形の変形（`d`）は得意だが、動きを減らす設定と速さの倍率を扱いにくい。
- JavaScript（`requestAnimationFrame` / Web Animations API）: effect が要り、サーバー描画では動かない。
- CSS ファイルを別に配る: import を要求することになり、憲章 III に反する。
- React 19 の `<style href precedence>`（重複の除去）: React 18 で使えない。同じ種を多数並べる用途は想定しないので、重複は許す。
- Lottie / 動画: 依存と大きさが増え、色を変えられない。

**注意**: SVG の中の `<style>` のクラス名と keyframes 名は文書全体で共有される。すべてに `rs-<種の略号>-` の接頭辞を付け、
同じ種を複数置いても同じ定義が重なるだけにする。CSS の文字列には `<` `>` `&` を書かない（HTML として解釈される位置にあるため）。

## 3. 色（カラーと白黒）

**Decision**: 種ごとに配色のトークン（体 · 斑紋 · 眼など）を定め、外側の要素に CSS カスタムプロパティ（`--rs-<トークン>`）として
渡す。絵は `fill: var(--rs-<トークン>)` で塗る。

- カラー: トークンに種の体色を入れる。`color` は主なトークン（体）を、`secondaryColor` は 2 つ目のトークン（斑紋など）を置き換える。
- 白黒: 各トークンを「インク」か「紙」に割り当てる。インクは `color`（既定 `currentColor`）、紙は `secondaryColor`
  （既定 `Canvas`。ページの `color-scheme` に従う背景色）。

**Rationale**: 既定の白黒は、周りの文字色 1 色のシルエットになる（FR-008）。細部（斑紋 · 眼）は紙の色で抜く。紙の色が
実際の背景と違っても、シルエットは見分けられる。背景を独自の色で塗っているページは、`secondaryColor` に背景色を渡すと
抜きがきれいに見える。

**Alternatives considered**: SVG の `mask` で細部を本当の透明にする — どんな背景でも正しく抜けるが、カラーと白黒で絵の構造が
変わり、種ごとの実装が倍になる。PoC では採らない。

## 4. 支援技術と、動きを減らす設定

**Decision**: 外側を `<span role="status">` とし、中に視覚的に隠したラベルの文字（既定 `Loading…`）を置く。SVG は
`aria-hidden="true"`。`@media (prefers-reduced-motion: reduce)` では、絵の各部のアニメーションを止め、SVG 全体のゆるやかな
明暗の変化（不透明度 1 → 0.55 → 1、2.4 秒）だけを残す。

**Rationale**: `role="status"` は暗黙に `aria-live="polite"` で、中の文字が読まれる（Bootstrap の spinner と同じ形）。
`aria-label` だけだと、読み上げない支援技術がある。止めたときの姿は「アニメーション無しの絵」になるので、種ごとの仕様が
定める「止まったときの姿勢」を、絵の基本の姿勢にする。

## 5. ビルドと配布

**Decision**: Vite 8 のライブラリモードで ESM を出し、型定義は `tsc` で出す。`package.json` は `"type": "module"` ·
`exports`（`.` だけ）· `"sideEffects": false` · `peerDependencies: react >=18`。

**Rationale**: Storybook（`@storybook/react-vite`）とテスト（Vitest）が Vite を使うので、道具が 1 つで済む。利用側の
バンドラーは、`sideEffects: false` の ESM から使わない種を落とせる（FR-019）。

**Alternatives considered**: tsdown / tsup — ライブラリ専用で設定は短いが、Vite と別の道具が増える。CJS も出す — 現行の
バンドラーと Node は ESM を読めるので、PoC では出さない。

**検証**: `scripts/check-size.mjs` が、ビルドした ESM から 1 種だけを取り込む入口を esbuild で束ね（React は外部）、
圧縮後の大きさが 5 kB 以下であること（SC-005）と、ほかの種の識別子が含まれないこと（FR-019）を確かめる。
公開物の `exports` と型は publint で確かめる。

## 6. テスト

**Decision**: Vitest + Testing Library（jsdom）で、共通の指定 · メタデータ · サーバー描画を確かめる。動き（CSS アニメーション）は
jsdom では動かないので、種ごとに「CSS に主題の動きの keyframes がある」「描いてはいけない要素が無い」を文字列と DOM で確かめ、
見た目は Storybook を Playwright で撮って人が確かめる（PR に付ける）。

**Rationale**: 見た目の正しさは自動では判定しきれない。自動で守れるもの（指定の意味 · 構造 · 禁止事項）と、
画像で確かめるものを分ける。

## 7. カタログ（Storybook）と公開

**Decision**: Storybook 11（`@storybook/react-vite`）。種ごとの story（指定を操作できる）と、全種の一覧（Gallery）。
`main` への push で GitHub Pages へ出す（`Storybook / Deploy`）。

**Rationale**: 依頼の要件。Storybook の静的ビルドは相対パスなので、Pages のサブパスでもそのまま動く。

## 8. 撮影（PR の画像と動画）

**Decision**: `scripts/capture.mjs` が、ビルドした Storybook を配信し、Playwright で story の iframe を開いて、動画（webm）と
静止画（png）を撮る。撮る対象は「カラー · 白黒 × 明るい背景 · 暗い背景」を並べた Showcase。

**Rationale**: 憲章 VI（すべての PR に画像か動画）。種ごとの PR で同じ構図の証跡を残せる。

## 9. lint と整形

**Decision**: ESLint 10（flat config）+ typescript-eslint + eslint-plugin-react-hooks + eslint-plugin-storybook、整形は Prettier 3。

**Rationale**: 最も広く使われている組み合わせで、同じ作者のほかのリポジトリ（d-party）とも揃う。

## 10. CI

**Decision**: d-party の命名（`<Scope> / <Kind>`）に合わせ、`Package / CI`（format · lint · typecheck · test）·
`Package / Build`（build · 大きさ · publint · Storybook のビルド）· `Storybook / Deploy`（Pages）を足す。`Repo / CI` の
CodeQL に `javascript-typescript` を足す。

**Rationale**: 依頼の要件（命名は d-party と同じ）。`CI` は lint · 型 · テスト、`Build` は出荷物が組み上がるか、の分担も同じ。

## 11. モルフと行動の選択

**Decision**: 指定は `morph` と `behavior`。枠（`SpinnerFrame`）が、選ばれた名前を外側の要素の `data-morph` · `data-behavior` と、
SVG のクラス `rs-<略号>-m-<モルフ>` · `rs-<略号>-b-<行動>` にする。

- **モルフ**は配色の差分（`Palette.morphs`）で表す。書いたトークンだけを置き換え、模様を消すモルフは斑のトークンを体と同じ色
  （白黒では `ink`）にする。模様の形まで変えたいときは、種の CSS が `rs-<略号>-m-<モルフ>` の下で要素を出し入れする。
- **行動**は、種の CSS が `rs-<略号>-b-<行動>` の下に動きのルールを書くことで切り替える。絵（SVG の要素）は行動に依らず 1 つ。
  アニメーション無しの絵が、どの行動でも「止まったときの姿勢」になる。
- 種ごとの部品は、`morph` と `behavior` の型をその種の名前に絞る。汎用の部品は文字列で受け、知らない名前は既定にする。

**Rationale**: どちらも CSS だけで切り替わるので、hooks が要らず、サーバー描画でそのまま動く。絵を行動ごとに持たないので、
選択肢を増やしても配布物があまり増えない。名前は、飼育者の言葉（morph）と、このライブラリの主題（behavior）から取った。

**Alternatives considered**: `animation` という名前 — CSS の用語と紛らわしい。行動ごとに別の部品（`LeopardGeckoTailWaveSpinner`）
— 公開名が増えすぎ、種の名前で選ぶ汎用の部品から切り替えにくい。モルフを `color` の値で表す — 模様の有無を表せない。
