# reptiles-spinner

爬虫類をモチーフにした、React 向けのスピナー（ローディング表示）。日本で人気のある種を選び、**その種に特徴的な行動**を
動きとして取り込んでいる。表示はカラーと白黒の 2 通りで、種ごとにモルフ（品種の色と模様）と行動（動きの種類）を選べる。

Reptile-themed loading spinners for React. Each spinner moves the way the species really behaves, comes in color and
monochrome, and lets you pick a morph and a behavior.

- カタログ（Storybook）: <https://uno-takashi.github.io/reptiles-spinner/>
- 状態: PoC（`0.x`）。npm にはまだ公開していない。

## 使い方

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```

CSS の import · Provider · 初期化は要らない。実行時の依存は React（18 以上）だけ。hooks を使っていないので、サーバーでの描画や
React Server Components からもそのまま使える。使わない種は、利用側のバンドラーが配布物から落とす。

```tsx
// 白黒（周りの文字色で描く）· 大きさ · 速さ
<LeopardGeckoSpinner variant="mono" size={32} speedMultiplier={1.5} />

// モルフと行動を選ぶ
<LeopardGeckoSpinner morph="albino" behavior="tongue-flick" />

// 読み込みが終わったら消す
<LeopardGeckoSpinner loading={isLoading} label="読み込み中" />

// 種の名前で選ぶ（全種を取り込むので、配布物は大きくなる）
import { ReptileSpinner, SPECIES } from "reptiles-spinner";
<ReptileSpinner species="leopard-gecko" morph="blizzard" />
```

### 指定

`loading` · `color` · `size` · `speedMultiplier` は [react-spinners](https://github.com/davidhu2000/react-spinners) と、
`secondaryColor` は [react-loader-spinner](https://github.com/mhnpd/react-loader-spinner) と同じ名前 · 同じ意味。

| 指定 | 型 | 既定 | 意味 |
| --- | --- | --- | --- |
| `loading` | `boolean` | `true` | 偽なら何も描画しない |
| `size` | `number \| string` | `64` | 正方形の 1 辺。数値は px、文字列は CSS の長さ |
| `variant` | `"color" \| "mono"` | `"color"` | カラー（種の自然な体色）か、白黒（1 色のシルエットと抜き） |
| `morph` | 種ごとの名前 | その種の最初のモルフ | モルフ（品種の色と模様）。その種に無い名前なら既定 |
| `behavior` | 種ごとの名前 | その種の最初の行動 | 行動（動きの種類）。その種に無い名前なら既定 |
| `color` | `string` | — | 白黒: 描く色（既定は文字色）。カラー: 体の主な色を置き換える |
| `secondaryColor` | `string` | — | 白黒: 抜きの色（既定は `Canvas`）。カラー: 2 つ目の色（斑紋など）を置き換える |
| `speedMultiplier` | `number` | `1` | 動きの速さの倍率 |
| `label` | `string` | `"Loading…"` | 支援技術が読むラベル |
| そのほか | `span` の属性 | — | `className` · `style` · `data-*` · `aria-*` などは外側の `span` に渡る |

- **白黒**は、既定では周りの文字色 1 色で描く。斑や眼は「抜きの色」で描き、その既定は `Canvas`（ページの `color-scheme` に従う
  背景色）。背景を独自の色で塗っているなら、`secondaryColor` に背景色を渡すか、CSS で `--reptiles-spinner-paper` を指定する。
- **アクセシビリティ**: 外側は `role="status"` で、ラベルを視覚的に隠した文字として持つ。`prefers-reduced-motion: reduce` では、
  体の各部の動きを止め、ゆるやかな明暗の変化だけを残す。
- 種のメタデータ（和名 · 英名 · 学名 · 選べる行動とモルフ）は `SPECIES` から読める。

## 種

<!-- species:start -->
提供している種: 6。行動とモルフは、最初のものが既定。

| 種 | 学名 | 部品 | 行動（`behavior`） | モルフ（`morph`） |
| --- | --- | --- | --- | --- |
| [ヒョウモントカゲモドキ](specs/002-leopard-gecko/spec.md)<br>Leopard gecko | *Eublepharis macularius* | `LeopardGeckoSpinner`<br>`"leopard-gecko"` | `tail-wave`（尾を振る）<br>`tongue-flick`（舌でにおいを確かめる） | `normal`（ノーマル（ハイイエロー））<br>`albino`（アルビノ）<br>`mack-snow`（マックスノー）<br>`blizzard`（ブリザード）<br>`tangerine`（タンジェリン）<br>`black-night`（ブラックナイト） |
| [フトアゴヒゲトカゲ](specs/003-bearded-dragon/spec.md)<br>Central bearded dragon | *Pogona vitticeps* | `BeardedDragonSpinner`<br>`"bearded-dragon"` | `arm-wave`（アームウェービング）<br>`head-bob`（ヘッドボビング）<br>`gaping`（口を開けて体温調節） | `normal`（ノーマル）<br>`hypo`（ハイポ）<br>`red`（レッド）<br>`citrus`（シトラス）<br>`zero`（ゼロ） |
| [エボシカメレオン](specs/004-veiled-chameleon/spec.md)<br>Veiled chameleon | *Chamaeleo calyptratus* | `VeiledChameleonSpinner`<br>`"veiled-chameleon"` | `look-around`（見回す）<br>`tongue-strike`（舌を撃ち出す）<br>`display`（体色で誇示する） | `normal`（ノーマル）<br>`translucent`（トランスルーセント） |
| [コーンスネーク](specs/005-corn-snake/spec.md)<br>Corn snake | *Pantherophis guttatus* | `CornSnakeSpinner`<br>`"corn-snake"` | `slither`（蛇行して進む）<br>`tail-rattle`（尾を震わせて威嚇する） | `normal`（ノーマル）<br>`amelanistic`（アメラニスティック（アルビノ））<br>`anerythristic`（アネリスリスティック）<br>`caramel`（キャラメル）<br>`lavender`（ラベンダー） |
| [ヘルマンリクガメ](specs/006-hermann-tortoise/spec.md)<br>Hermann's tortoise | *Testudo hermanni* | `HermannTortoiseSpinner`<br>`"hermann-tortoise"` | `retreat`（甲羅に引き込む）<br>`walk`（歩く） | `normal`（ノーマル（野生型）） |
| [ニホンヤモリ](specs/007-japanese-gecko/spec.md)<br>Schlegel's Japanese gecko | *Gekko japonicus* | `JapaneseGeckoSpinner`<br>`"japanese-gecko"` | `wall-walk`（壁を歩く）<br>`eye-lick`（舌で眼を舐める）<br>`ambush`（虫を待ち伏せる） | `normal`（ノーマル（野生型）） |
<!-- species:end -->

どの種も、取り込んだ行動 · 形態で守ること · **描いてはいけないもの** · 出典を、種ごとの仕様（`specs/<番号>-<種>/spec.md`）に書いている。

## 開発

仕様駆動開発（[GitHub Spec Kit](https://github.com/github/spec-kit)）。憲章は [`.specify/memory/constitution.md`](.specify/memory/constitution.md)、
共通の仕様は [`specs/001-spinner-core/`](specs/001-spinner-core/)、種ごとの仕様は `specs/<番号>-<種>/`。手順と約束は [`AGENTS.md`](AGENTS.md)。

```bash
devcontainer up --workspace-folder .                # 道具は Dev Container の中にある
devcontainer exec --workspace-folder . pnpm install --frozen-lockfile
devcontainer exec --workspace-folder . pnpm run storybook        # カタログを :6006 で動かす
devcontainer exec --workspace-folder . pnpm run test
```

- 種を足す手順は skill [`add-species`](.claude/skills/add-species/SKILL.md)（仕様と出典 → 計画とタスク → 実装 → story → テスト → 見て確かめる → 登録 → PR）。
- PR は GitHub Flow で小さく分け、必ず画像か動画を付ける（skill [`open-pull-request`](.claude/skills/open-pull-request/SKILL.md)）。

## ライセンス

[MIT](LICENSE)
