# Implementation Plan: スピナーの共通基盤（PoC）

**Branch**: `001-spinner-core`（仕様のディレクトリ名。git のブランチは GitHub Flow で、タスクのまとまりごとに切る） | **Date**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

すべての種に共通する土台を作る: 共通の指定（`loading` · `size` · `variant` · `color` · `secondaryColor` ·
`speedMultiplier` · `label` · `morph` · `behavior`）を受けて枠を描く部品、種のメタデータ、種の名前で選ぶ汎用の部品、公開カタログ（Storybook）、
CI。スピナーはインラインの SVG と、その SVG の中の `<style>` に書いた CSS アニメーションで描く。実行時の依存は React だけで、
利用側は名前付き import だけで使える。種ごとの絵と動きは、種ごとの仕様（`specs/002-…` 以降）の計画で扱う。

## Technical Context

**Language/Version**: TypeScript 6（strict。typescript-eslint が対応している版）· React 18 以上（開発と検証は React 19）

**Primary Dependencies**: 実行時は React だけ（`peerDependencies`）。開発は Vite 8（ライブラリモード）· Storybook 11
（`@storybook/react-vite`）· ESLint 10 + typescript-eslint · Prettier 3

**Storage**: N/A

**Testing**: Vitest 5 + Testing Library（jsdom）。サーバー描画は `react-dom/server`。見た目は Storybook を Playwright
（ヘッドレスの Chromium）で撮って確かめる

**Target Platform**: 主要なブラウザの現行版（Chrome · Edge · Firefox · Safari）。サーバー描画（Node）でも壊れない

**Project Type**: library（単一パッケージ。pnpm）

**Performance Goals**: 動きは CSS の `transform` · `opacity` · `stroke-dashoffset` などの宣言的なアニメーションだけで進め、
JavaScript を毎フレーム動かさない。1 種だけ使うときに増える転送量は圧縮後 5 kB 以下（SC-005）

**Constraints**: 実行時の依存ゼロ（React を除く）· CSS の import なし · hooks を使わない（サーバー描画との不一致を
起こさないため）· tree-shaking できる（`sideEffects: false`）

**Scale/Scope**: PoC。スピナー約 30 種 × 2 通りの表示。公開する部品は種ごとに 1 つ + 汎用 1 つ + メタデータ

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 確認 | 結果 |
| --- | --- | --- |
| I. 仕様駆動 | 共通基盤の仕様（001）と種ごとの仕様（002〜007）がある。この計画は 001 の範囲だけを扱う | PASS |
| II. 生態の正確さ | 共通基盤は絵を持たない。種のメタデータに行動の説明を持たせ、種ごとの仕様と突き合わせるテストを置く | PASS |
| III. スピナーとしての標準性 | 名前付き import だけ · 依存は React だけ · props は react-spinners / react-loader-spinner に合わせる · hooks なしで SSR 安全 · `sideEffects: false` | PASS |
| IV. カラーと白黒 | `variant` と配色のトークン（CSS カスタムプロパティ）を枠が受け持つ。白黒の既定は `currentColor` | PASS |
| V. アクセシビリティ | `role="status"` と読み上げ用のラベル · `prefers-reduced-motion` を枠の CSS で一括して扱う | PASS |
| VI. 小さく、確かめられる変更 | タスクを PR の単位（土台 · 枠 · CI · カタログ · 公開）に分ける。撮影スクリプトで動画と静止画を PR に付ける | PASS |

設計後の再確認（Phase 1 の後）: 違反なし。Complexity Tracking は空。

## Project Structure

### Documentation (this feature)

```text
specs/001-spinner-core/
├── plan.md              # この文書
├── research.md          # 技術の選定と理由
├── data-model.md        # 指定 · 種 · 配色
├── quickstart.md        # 動かして確かめる手順
├── contracts/
│   └── public-api.md    # 公開する API と、描画される DOM の約束
└── tasks.md             # /speckit-tasks の出力
```

### Source Code (repository root)

```text
src/
├── index.ts                  # 公開する名前のすべて
├── core/
│   ├── types.ts              # ReptileSpinnerProps · Variant · Palette
│   ├── normalize.ts          # size · speedMultiplier の正規化
│   ├── baseCss.ts            # 全種共通の CSS（動きを減らす設定 · 明暗の変化）
│   └── SpinnerFrame.tsx      # 枠（span[role=status] > svg > style + 絵）。モルフと行動を SVG のクラスにする
├── species.ts                # 種の一覧（SPECIES · SpeciesId）。生成物
├── spinners/
│   ├── <Species>.tsx         # 種ごとの絵と動き（種ごとの仕様で足す）
│   ├── <Species>.stories.tsx # 種ごとの story（種ごとの仕様で足す）
│   ├── registry.ts           # 種の識別子 → 部品。生成物
│   └── ReptileSpinner.tsx    # 種の名前で選ぶ汎用の部品
└── stories/
    ├── Gallery.stories.tsx   # 全種の一覧
    └── Showcase.tsx          # PR 用の撮影にも使う、カラー · 白黒 × 明 · 暗の並び

tests/
├── frame.test.tsx            # 共通の指定（loading · size · variant · color · speed · label · 属性の受け渡し）
├── ssr.test.tsx              # サーバー描画とハイドレーション
└── species.test.ts           # メタデータの完全性 · 公開名との対応

scripts/
├── gen-registry.mjs          # 種のファイルから、種の一覧 · 対応表 · 公開名を生成する
├── capture.mjs               # Storybook の story を録画 · 撮影する（PR に付ける）
└── check-size.mjs            # 1 種だけ取り込んだときの圧縮後の大きさを測る（SC-005 · tree-shaking）

.storybook/                   # Storybook の設定
.github/workflows/
├── package-ci.yml            # Package / CI（format · lint · typecheck · test）
├── package-build.yml         # Package / Build（build · 大きさ · 公開物の検査 · Storybook）
└── storybook-deploy.yml      # Storybook / Deploy（GitHub Pages）
```

**Structure Decision**: 単一パッケージ。共通の土台は `src/core/`、種ごとの実装は `src/spinners/` に 1 種 1 ファイルで置き、
種ごとの仕様（`specs/00N-<種>/`）と 1 対 1 に対応させる。story は実装の隣に置く。

## Complexity Tracking

違反なし。
