# Data Model: スピナーの共通基盤（PoC）

保存するデータは無い。ここで定めるのは、部品が受ける指定と、ライブラリが持つ静的な定義。

## スピナーの指定（`ReptileSpinnerProps`）

| 項目 | 型 | 既定 | 意味 | 不正な値 |
| --- | --- | --- | --- | --- |
| `loading` | `boolean` | `true` | 偽なら何も描画しない（`null`） | — |
| `size` | `number \| string` | `64` | 正方形の 1 辺。数値は px。文字列は CSS の長さ（`2rem` · `48px` · `100%`） | 負 · 0 · 数でない · 単位の無い文字列 → 既定 |
| `variant` | `"color" \| "mono"` | `"color"` | カラーか白黒 | 型で防ぐ。実行時に来たら `"color"` |
| `morph` | 種ごとの名前 | その種の最初のモルフ | モルフ（品種の色と模様） | その種に無い名前 → 既定 |
| `behavior` | 種ごとの名前 | その種の最初の行動 | 行動（動きの種類） | その種に無い名前 → 既定 |
| `color` | `string` | — | 白黒: 描く色（既定 `currentColor`）。カラー: 主なトークンの色を置き換える | — |
| `secondaryColor` | `string` | — | 白黒: 抜きの色（既定 `Canvas`）。カラー: 2 つ目のトークンの色を置き換える | — |
| `speedMultiplier` | `number` | `1` | 動きの速さの倍率 | 0 以下 · 有限でない → `1` |
| `label` | `string` | `"Loading…"` | 支援技術が読むラベル | — |
| `className` · `style` · そのほかの属性 | `span` の属性 | — | 外側の要素へ渡す。`style` は部品の既定より優先する | — |

## 種（`SpeciesInfo`）

| 項目 | 型 | 意味 |
| --- | --- | --- |
| `id` | `SpeciesId` | 識別子（kebab-case）。種ごとの仕様の「種の識別子」と同じ |
| `nameJa` | `string` | 和名 |
| `nameEn` | `string` | 英名 |
| `scientificName` | `string` | 学名 |
| `behaviors` | `BehaviorInfo[]` | 選べる行動。1 つ以上。最初が既定 |
| `morphs` | `MorphInfo[]` | 選べるモルフ。1 つ以上。最初が既定（野生型か、最も一般的なもの） |
| `spec` | `string` | 種ごとの仕様のディレクトリ名（`002-leopard-gecko` など） |

- `SpeciesId` は、提供している種の識別子の合併型。種を足すたびに増える。
- `SPECIES` は `SpeciesInfo` の読み取り専用の配列で、並びは仕様の番号順。各種のファイル（`src/spinners/<Species>.tsx`）が持つ
  `<SPECIES>_INFO` から、`scripts/gen-registry.mjs` が生成する。
- 関係: 種 1 つに、スピナーの部品 1 つ（`<PascalCase の種名>Spinner`）と、配色 1 つ。

## 行動（`BehaviorInfo`）

| 項目 | 型 | 意味 |
| --- | --- | --- |
| `id` | `string` | 識別子（kebab-case）。`behavior` に渡す値。種の中で重複しない |
| `nameJa` · `nameEn` | `string` | 名前 |
| `descriptionJa` · `descriptionEn` | `string` | その種で観察される行動としての説明 |
| `cycleSeconds` | `number` | 1 周期の長さ（秒。等倍のとき）。2〜6。この行動のすべての動きの周期は、この約数 |

## モルフ（`MorphInfo`）

| 項目 | 型 | 意味 |
| --- | --- | --- |
| `id` | `string` | 識別子（kebab-case）。`morph` に渡す値。種の中で重複しない |
| `nameJa` · `nameEn` | `string` | 名前（流通名） |

## 配色（`Palette`）

| 項目 | 型 | 意味 |
| --- | --- | --- |
| `color` | `Record<トークン, string>` | カラーのときの各トークンの色 |
| `mono` | `Record<トークン, "ink" \| "paper">` | 白黒のときの各トークンの割り当て |
| `primary` | トークン | `color` の指定が置き換えるトークン（カラーのとき） |
| `secondary` | トークン | `secondaryColor` の指定が置き換えるトークン（カラーのとき） |
| `morphs` | `Record<モルフ, { color?, mono? }>` | 既定以外のモルフの、配色の差分（書いたトークンだけを置き換える。模様を消すモルフは、白黒の割り当ても `ink` に変える） |

- トークンの名前は種ごとに決める（`body` · `spot` · `eye` など）。`color` と `mono` は同じトークンをすべて持つ。
- 優先の順は、種の既定 → モルフの差分 → `color` · `secondaryColor` の指定。
- 外側の要素には `--rs-<トークン>` として渡す。白黒では `--rs-ink` と `--rs-paper` も渡し、各トークンはそのどちらかを指す。

## 状態

部品は状態を持たない（hooks を使わない）。表示の違いは、指定と、利用者の環境（文字色 · `color-scheme` ·
`prefers-reduced-motion`）だけで決まる。
