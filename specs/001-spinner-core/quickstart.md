# Quickstart: スピナーの共通基盤を動かして確かめる

コマンドは Dev Container の中で動かす（`devcontainer exec --workspace-folder . <コマンド>`）。

## 前提

```bash
devcontainer up --workspace-folder .
pnpm install --frozen-lockfile
```

## 1. 自動の検査（US1 · US2 · US3 · US5）

```bash
pnpm run format:check && pnpm run lint && pnpm run typecheck
pnpm run test
```

期待: すべて通る。`tests/frame.test.tsx` が共通の指定（[contracts/public-api.md](./contracts/public-api.md)）を、
`tests/ssr.test.tsx` がサーバー描画とハイドレーションを、`tests/species.test.ts` がメタデータを確かめる。

## 2. 出荷物（FR-019 · FR-020 · FR-022 · SC-005）

```bash
pnpm run build          # dist/ に ESM と型定義
pnpm run check:size     # 1 種だけ取り込んだときの圧縮後の大きさ（5 kB 以下）と tree-shaking
pnpm run check:package  # publint（exports と型）
```

期待: `dist/index.js` と `dist/index.d.ts` ができ、`check:size` が種ごとの大きさを表で出して成功する。

## 3. カタログ（US4）

```bash
pnpm run storybook        # http://localhost:6006
pnpm run build-storybook  # storybook-static/
```

期待: 「Gallery」で全種がカラー · 白黒で動いている。種ごとのページで、`variant` · `size` · `speedMultiplier` · `color` ·
`secondaryColor` · `label` を操作でき、種の説明（和名 · 学名 · 行動）が読める。

公開先: <https://uno-takashi.github.io/reptiles-spinner/>（`main` への push で `Storybook / Deploy` が更新する）。

## 4. 見た目の確認と、PR に付ける画像 · 動画

```bash
pnpm run build-storybook
pnpm run capture --story spinners-leopardgecko--showcase --out /tmp/shots   # webm と png
pnpm run capture --story core-common-props--showcase --out /tmp/shots        # 見本の絵（種が無い間）
```

期待: カラー · 白黒 × 明るい背景 · 暗い背景の 4 つが並んだ動画と静止画ができる。PR のアーティファクト「スクリーンショット」に上げる。

## 5. 動きを減らす設定（US5 · SC-007）

```bash
pnpm run capture --story spinners-leopardgecko--showcase --out /tmp/shots --name reduced --reduced-motion
```

期待: 絵の各部が止まり、全体の明暗だけがゆるやかに変わる動画になる。

## 6. 利用側としての確認（US1 · SC-001）

ビルドした `dist/` を別のアプリから取り込み、3 行以内で表示できることを確かめる。

```tsx
import { LeopardGeckoSpinner } from "reptiles-spinner";

export const Loading = () => <LeopardGeckoSpinner />;
```
