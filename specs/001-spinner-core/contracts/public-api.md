# Contract: 公開 API と、描画される DOM

利用側が頼ってよいもの。ここに無いもの（内部のクラス名 · keyframes 名 · SVG の中の構造）は、予告なく変わる。

## 取り込み

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

<LeopardGeckoSpinner />
```

- パッケージ名は `reptiles-spinner`。入口は `.` だけ。ESM。型定義を同梱。
- CSS の import · Provider · 初期化は要らない。
- `peerDependencies`: `react >=18`。ほかの実行時の依存は無い。

## 公開する名前

| 名前 | 種類 | 説明 |
| --- | --- | --- |
| `<Species>Spinner` | 部品 | 種ごとのスピナー。種ごとの仕様で足す（`LeopardGeckoSpinner` · `BeardedDragonSpinner` · `VeiledChameleonSpinner` · `CornSnakeSpinner` · `HermannTortoiseSpinner` · `JapaneseGeckoSpinner`） |
| `ReptileSpinner` | 部品 | `species` で種を選ぶ汎用の部品。全種を取り込むので、tree-shaking は効かない |
| `SPECIES` | 定数 | 種のメタデータの配列（[data-model.md](../data-model.md)） |
| `ReptileSpinnerProps` · `SpeciesId` · `SpeciesInfo` · `BehaviorInfo` · `MorphInfo` · `SpinnerVariant` | 型 | |
| `<Species>Morph` · `<Species>Behavior` | 型 | その種で選べるモルフ · 行動の名前（`LeopardGeckoMorph` など） |

## 指定

すべての `<Species>Spinner` が同じ指定を受ける。`morph` と `behavior` の型だけが種ごとに違う
（`LeopardGeckoSpinner` は `ReptileSpinnerProps<LeopardGeckoMorph, LeopardGeckoBehavior>`）。
`ReptileSpinner` は、これに `species: SpeciesId` を足したもので、`morph` と `behavior` は文字列で受ける
（その種に無い名前なら既定になる）。

```ts
interface ReptileSpinnerProps<Morph extends string = string, Behavior extends string = string>
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color" | "children"> {
  loading?: boolean; // 既定 true。false なら null を返す
  size?: number | string; // 既定 64。数値は px
  variant?: "color" | "mono"; // 既定 "color"
  morph?: Morph; // 既定は、その種の最初のモルフ
  behavior?: Behavior; // 既定は、その種の最初の行動
  color?: string;
  secondaryColor?: string;
  speedMultiplier?: number; // 既定 1
  label?: string; // 既定 "Loading…"
}
```

意味と不正な値の扱いは [data-model.md](../data-model.md)。`loading` · `color` · `size` · `speedMultiplier` は react-spinners と、
`secondaryColor` は react-loader-spinner と同じ名前 · 同じ意味。

## 描画される DOM

```html
<span
  class="reptiles-spinner （利用側の className）"
  role="status"
  data-species="leopard-gecko"
  data-variant="color"
  data-morph="normal"
  data-behavior="tail-wave"
  style="display:inline-block; width:64px; height:64px; line-height:0; position:relative; --rs-speed:1; --rs-…"
>
  <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" focusable="false">
    <style>…</style>
    …
  </svg>
  <span style="（視覚的に隠す）">Loading…</span>
</span>
```

頼ってよいもの:

- 外側は `span` で、`role="status"`。利用側の属性（`data-testid` · `id` · `aria-*` · イベントなど）は外側の `span` に付く。
- クラス `reptiles-spinner` と、`data-species`（種の識別子）· `data-variant`（`color` / `mono`）· `data-morph` · `data-behavior`
  （実際に使われたモルフ · 行動。知らない名前が渡されたら既定の名前になる）。
- 外側の大きさは `size` の正方形で、`display: inline-block`。利用側の `style` が優先する。
- ラベルは外側の `span` の中の、視覚的に隠した `span` の文字として存在する（Testing Library なら `getByText("Loading…")` で引ける）。
- `loading={false}` のときは何も描画しない。
- 部品は hooks を使わない。サーバー描画 · React Server Components から使える。

## 色の上書き（CSS）

`color` · `secondaryColor` のほかに、白黒の抜きの色の既定を CSS で変えられる。

```css
.dark-panel {
  --reptiles-spinner-paper: #111;
}
```

- `--reptiles-spinner-paper`: 白黒の抜きの色の既定（未指定なら `Canvas`）。`secondaryColor` を渡した場合はそちらが優先する。

## 利用者の環境への応答

| 環境 | 応答 |
| --- | --- |
| 文字色（`color`） | 白黒で `color` を渡さないとき、その色で描く |
| `prefers-reduced-motion: reduce` | 絵の各部の動きを止め、全体のゆるやかな明暗の変化だけを残す |

## 版の約束

PoC（`0.x`）の間は、ここに書いた約束も変わりうる。変えるときは、仕様とこの文書を同じ PR で直す。
