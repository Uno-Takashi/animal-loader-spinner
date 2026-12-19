---
description: "Task list for 001-spinner-core"
---

# Tasks: スピナーの共通基盤（PoC）

**Input**: Design documents from `/specs/001-spinner-core/`

**Prerequisites**: plan.md · spec.md · research.md · data-model.md · contracts/public-api.md · quickstart.md

**Tests**: 憲章 VI（振る舞いを足す PR はテストも足す）に従い、テストのタスクを含める。

**Organization**: タスクはユーザーストーリーごとにまとめる。あわせて、GitHub Flow の小さな PR の単位（下の「PR の単位」）を示す。
種ごとの絵と動きは、種ごとの仕様（`specs/002-…`〜`007-…`）のタスクで扱う。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並行してできる（別のファイルで、未完了のタスクに依存しない）
- **[Story]**: どのユーザーストーリーのタスクか（US1〜US5）

## PR の単位

| PR | 中身 | タスク |
| --- | --- | --- |
| A | パッケージの土台（pnpm · TypeScript · lint · ビルド · テストの設定） | T001〜T007 |
| B | パッケージの CI（`Package / CI` · `Package / Build`） | T008〜T012 |
| C | 枠（共通の指定 · カラーと白黒 · アクセシビリティ）とテスト | T013〜T030 |
| D | カタログ（Storybook）と撮影スクリプト | T031〜T036 |
| E | カタログの公開（`Storybook / Deploy`） | T037〜T039 |
| 002 の PR | 種のメタデータと汎用の部品（最初の種と一緒に入れる） | T040〜T044 |
| 準備 | 30 種に広げる準備（種の登録の生成 · skill `add-species`） | T048 · T049 |
| モルフと行動 | `morph` · `behavior` の指定と、メタデータ · カタログへの反映 | T050〜T058 |
| 最後 | README と仕上げ | T045〜T047 |

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: パッケージとして組み上がり、検査が回る状態にする（PR A）

- [X] T001 `package.json` を作る（`name: reptiles-spinner` · `type: module` · `exports` · `sideEffects: false` · `peerDependencies: react >=18` · `packageManager` · scripts: `build` `typecheck` `lint` `format` `format:check` `test`）と、`pnpm-workspace.yaml`（`minimumReleaseAge: 1440` · `allowBuilds`）
- [X] T002 [P] TypeScript の設定を作る: `tsconfig.json`（strict · 開発用）と `tsconfig.build.json`（`src/` の型定義だけを `dist/` へ出す。story とテストを除く）
- [X] T003 [P] ESLint と Prettier の設定を作る: `eslint.config.js`（typescript-eslint · react-hooks）· `.prettierrc.json` · `.prettierignore`
- [X] T004 [P] Vite のライブラリモードと Vitest の設定を作る: `vite.config.ts`（入口 `src/index.ts` · ESM · React を外部化 · jsdom）と `tests/setup.ts`
- [X] T005 入口の雛形 `src/index.ts` を作る（まだ何も公開しない）と、ビルドが通ることを確かめる煙テスト `tests/package.test.ts`
- [X] T006 [P] Dev Container と検査を合わせる: `.devcontainer/post-create.sh`（`package.json` の有無の分岐を外す）· `.claude/skills/open-pull-request/scripts/gates.sh`（package の区分）· `.gitignore`
- [X] T007 [P] `AGENTS.md` に pnpm の約束（依存の入れ方 · `minimumReleaseAge` · scripts の一覧）を書く

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: これ以降の PR を CI で守る（PR B）

**⚠️ CRITICAL**: ユーザーストーリーの実装は、この CI が入ってから始める

- [X] T008 `.github/workflows/package-ci.yml`（`Package / CI`: format:check · lint · typecheck · test）を作る
- [X] T009 `scripts/check-size.mjs` を作る（ビルドした `dist/index.js` から 1 つの公開名だけを取り込む入口を束ね、圧縮後の大きさと、ほかの種の識別子が含まれないことを確かめる。公開名が無い間は成功で終わる）と、`package.json` に `check:size` · `check:package`（publint）を足す
- [X] T010 `.github/workflows/package-build.yml`（`Package / Build`: build · check:size · check:package）を作る
- [X] T011 [P] `.github/workflows/repo-ci.yml` の CodeQL に `javascript-typescript` を足し、`.github/dependabot.yml` に npm を足す
- [X] T012 [P] `.github/AGENTS.md` の表にワークフローを足す

**Checkpoint**: 土台と CI がそろい、ユーザーストーリーに入れる

---

## Phase 3: User Story 1 - 1 行でスピナーを置く (Priority: P1) 🎯 MVP

**Goal**: 部品を import して置くだけで動き、`loading` · `size` · `speedMultiplier` が効く（PR C）

**Independent Test**: 見本の絵（卵）を枠に入れた部品で、表示 · 非表示 · 大きさ · 速さ · 属性の受け渡し · サーバー描画を確かめる。
実際の種での確認は、[002-leopard-gecko](../002-leopard-gecko/spec.md) のタスクで行う

### Tests for User Story 1

- [X] T013 [P] [US1] `tests/frame.test.tsx` に、`loading`（偽なら何も描画しない）· `size`（`data-model.md` の `ReptileSpinnerProps.size`）· `speedMultiplier`（`data-model.md` の `ReptileSpinnerProps.speedMultiplier`）· `className` / `style` / `data-*` の受け渡しのテストを書く
- [X] T014 [P] [US1] `tests/ssr.test.tsx` に、`renderToString` がエラーにならないこと、`hydrateRoot` で不一致の警告が出ないことのテストを書く

### Implementation for User Story 1

- [X] T015 [P] [US1] `src/core/types.ts` に `ReptileSpinnerProps`（`contracts/public-api.md` の定義）を書く
- [X] T016 [P] [US1] `src/core/normalize.ts` に `normalizeSize`（`data-model.md` の `ReptileSpinnerProps.size` の不正な値の扱い）と `normalizeSpeed`（`ReptileSpinnerProps.speedMultiplier` の不正な値の扱い）を書く
- [X] T017 [US1] `src/core/SpinnerFrame.tsx` を書く（`loading` が偽なら `null`。`span.reptiles-spinner` に大きさと `--rs-speed` を渡し、`svg[viewBox="0 0 100 100"]` の中に `<style>` と絵を置く。hooks を使わない。`contracts/public-api.md`「描画される DOM」）
- [X] T018 [P] [US1] 見本の絵 `src/stories/fixtures/EggSpinner.tsx` を書く（公開しない。テストと「共通の指定」の story が使う）

**Checkpoint**: 枠が単体で動き、US1 のテストが通る

---

## Phase 4: User Story 2 - カラーと白黒を選ぶ (Priority: P2)

**Goal**: `variant` · `color` · `secondaryColor` が、配色のトークンを通して絵に効く（PR C）

**Independent Test**: 見本の絵で、カラー / 白黒の切り替えと、色の置き換えが、外側の要素の CSS カスタムプロパティに反映されることを確かめる

### Tests for User Story 2

- [X] T019 [P] [US2] `tests/frame.test.tsx` に、`variant`（既定は `color`。`data-variant`）· 白黒の既定（インクは `currentColor`、紙は `var(--reptiles-spinner-paper, Canvas)`）· `color` / `secondaryColor` の置き換え（カラーと白黒のそれぞれ。`data-model.md` の `Palette.primary` · `Palette.secondary`）のテストを書く

### Implementation for User Story 2

- [X] T020 [P] [US2] `src/core/types.ts` に `SpinnerVariant` と `Palette`（`data-model.md` の `Palette`）を足す
- [X] T021 [US2] `src/core/palette.ts` に、`Palette` と指定（`variant` · `color` · `secondaryColor`）から CSS カスタムプロパティ（`--rs-<トークン>` · `--rs-ink` · `--rs-paper`）を作る関数を書き、`src/core/SpinnerFrame.tsx` から使う

**Checkpoint**: US1 と US2 が、見本の絵で独立に確かめられる

---

## Phase 5: User Story 5 - 誰にでも「待っている」ことが伝わる (Priority: P3)

**Goal**: 支援技術に状態とラベルが伝わり、動きを減らす設定で絵の動きが止まる（PR C）

**Independent Test**: `getByRole("status")` でラベルが読めること、共通の CSS に動きを減らす設定の規則があることを確かめる

### Tests for User Story 5

- [X] T022 [P] [US5] `tests/frame.test.tsx` に、`role="status"` · ラベル（既定 `Loading…` と指定。`data-model.md` の `ReptileSpinnerProps.label`）· SVG の `aria-hidden` のテストを書く
- [X] T023 [P] [US5] `tests/baseCss.test.ts` に、共通の CSS が `prefers-reduced-motion: reduce` で絵の各部のアニメーションを止め、明暗の変化だけを残すことのテストを書く

### Implementation for User Story 5

- [X] T024 [P] [US5] `src/core/baseCss.ts` に全種共通の CSS を書く（`prefers-reduced-motion: reduce` の規則と、明暗の変化の keyframes。`research.md` §4）
- [X] T025 [US5] `src/core/SpinnerFrame.tsx` に、`role="status"` · 視覚的に隠したラベル · `aria-hidden` の SVG · 共通の CSS を足す

**Checkpoint**: 枠が、共通基盤の US1 · US2 · US5 を満たす

### PR C の仕上げ

- [X] T026 `src/index.ts` から型（`ReptileSpinnerProps` · `SpinnerVariant`）を公開する
- [X] T027 [P] `tests/frame.test.tsx` に、不正な値（`size` が負 · 単位なしの文字列、`speedMultiplier` が 0 以下 · `NaN`、実行時に来た知らない `variant`）のテストを足す
- [X] T028 [P] `tests/frame.test.tsx` に、同じ部品を 2 つ並べても互いの指定が混ざらないことのテストを足す
- [X] T029 `pnpm run build` と `pnpm run check:size` · `pnpm run check:package` が通ることを確かめる
- [X] T030 `.claude/skills/open-pull-request/scripts/gates.sh package` を回し、結果を PR の検証レポートにする

---

## Phase 6: User Story 4 - カタログで見比べる (Priority: P4)

**Goal**: Storybook で指定を操作して試せ、公開された URL で誰でも見られる（PR D · E）

**Independent Test**: Storybook をビルドして開き、「共通の指定」の story で `variant` · `size` · `speedMultiplier` · `color` · `secondaryColor` · `label` を変えられること。`main` への push の後、公開された URL が更新されること

### Implementation for User Story 4（PR D: カタログと撮影）

- [X] T031 [US4] Storybook を入れる: `.storybook/main.ts`（`@storybook/react-vite` · `src/**/*.stories.tsx` · docs）· `.storybook/preview.tsx`、`package.json` に `storybook` · `build-storybook`
- [X] T032 [P] [US4] `src/stories/Showcase.tsx` を書く（1 つのスピナーを、カラー · 白黒 × 明るい背景 · 暗い背景で並べる。種の story と撮影が使う）
- [X] T033 [P] [US4] `src/stories/argTypes.ts` に、共通の指定の操作（controls）の定義を書く
- [X] T034 [US4] `src/stories/Core.stories.tsx` に「共通の指定」の story（見本の絵で、すべての指定を操作できる）と Showcase の story を書く
- [X] T035 [US4] `scripts/capture.mjs` を書く（`storybook-static/` を配信し、Playwright で story の iframe を録画 · 撮影する。`--story` · `--out` · `--seconds` · `--reduced-motion`）と、`package.json` に `capture`、`.devcontainer/post-create.sh` に Chromium の導入
- [X] T036 [US4] `.github/workflows/package-build.yml` に Storybook のビルドを足し、`gates.sh` の package 区分に `build-storybook` を足す

### Implementation for User Story 4（PR E: 公開）

- [X] T037 [US4] `.github/workflows/storybook-deploy.yml`（`Storybook / Deploy`: `main` への push で Storybook をビルドし、GitHub Pages へ出す）を作る
- [X] T038 [US4] リポジトリの Pages のソースを GitHub Actions にする（`gh api -X POST repos/Uno-Takashi/reptiles-spinner/pages -f build_type=workflow`）と、その手順を `.github/AGENTS.md` に書く
- [X] T039 [US4] マージ後に `Storybook / Deploy` が成功し、<https://uno-takashi.github.io/reptiles-spinner/> が開けることを確かめる

**Checkpoint**: カタログが公開され、以降の種の PR はここに story を足す

---

## Phase 7: User Story 3 - 種を選ぶ (Priority: P3)

**Goal**: 種のメタデータの一覧と、種の名前で選ぶ汎用の部品（最初の種 002 の PR と一緒に入れ、種が増えるたびに行を足す）

**Independent Test**: `SPECIES` に提供している全種が載り、各種の `id` で `ReptileSpinner` がその種を描くこと

### Tests for User Story 3

- [X] T040 [P] [US3] `tests/species.test.ts` に、`SPECIES` の各行が `data-model.md` の `SpeciesInfo` の全項目（`SpeciesInfo.id` · `SpeciesInfo.nameJa` · `SpeciesInfo.nameEn` · `SpeciesInfo.scientificName` · `SpeciesInfo.behaviorJa` · `SpeciesInfo.behaviorEn` · `SpeciesInfo.spec`）を持ち、`spec` のディレクトリが `specs/` に実在し、`id` が重複しないことのテストを書く
- [X] T041 [P] [US3] `tests/reptileSpinner.test.tsx` に、`ReptileSpinner` が `SPECIES` の全 `id` を描けること（`data-species`）、知らない `id` では何も描画しないこと、種ごとの部品と同じ指定が同じように効くこと（FR-023）のテストを書く

### Implementation for User Story 3

- [X] T042 [US3] `src/species.ts` に `SpeciesInfo` · `SpeciesId` · `SPECIES` を書く（`data-model.md` の `SpeciesInfo`。行は種ごとの仕様のタスクで足す）
- [X] T043 [US3] `src/spinners/ReptileSpinner.tsx` に、`species` で種ごとの部品を選ぶ汎用の部品を書く
- [X] T044 [US3] `src/index.ts` から `ReptileSpinner` · `SPECIES` · `SpeciesId` · `SpeciesInfo` を公開し、`src/stories/Gallery.stories.tsx`（`SPECIES` の全種をカラー · 白黒で並べ、種の説明を添える）を書く

**Checkpoint**: 種を足すたびに、一覧 · 汎用の部品 · Gallery が自動で増える

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: 6 種がそろった後の仕上げ

- [X] T045 [P] `README.md` に、導入 · 使い方 · 指定の表 · 種の一覧 · カタログへのリンク · 開発の手順を書く（種の一覧は `scripts/gen-registry.mjs` が、登録と一緒に作り直す）
- [ ] T046 `quickstart.md` の手順を通しで実行し、提供しているすべての種で成功基準 SC-001〜SC-008 を確かめる
- [ ] T047 [P] `tests/species.test.ts` に、`specs/` にある種ごとの仕様のすべてが `SPECIES` に載っていることのテストを足す（FR-011）
- [X] T048 [P] 種を足す手順（仕様 → 計画 → タスク → 実装 → story → テスト → 撮影 → 登録）を skill `add-species` にまとめ、`AGENTS.md` から指す

- [X] T049 種の登録（`src/species.ts` · `src/spinners/registry.ts` · `src/index.ts`）を `scripts/gen-registry.mjs` で種のファイルから生成し、古くなっていないことを `tests/species.test.ts` で確かめる（種のメタデータは各種のファイルが `<SPECIES>_INFO` として持つ。まだ登録していない種のファイルがあっても、検査は通す）

---

## Phase 9: User Story 6 - モルフと行動を選ぶ (Priority: P3)

**Goal**: 種ごとに、モルフ（品種の色と模様）と行動（動きの種類）を選べる

**Independent Test**: 見本の絵（卵）と最初の種（002）で、モルフと行動を切り替え、既定 · 知らない名前の扱いを確かめる

### Tests for User Story 6

- [X] T050 [P] [US6] `tests/frame.test.tsx` に、既定のモルフ · 行動（`data-model.md` の `ReptileSpinnerProps.morph` · `ReptileSpinnerProps.behavior`）· SVG のクラス · モルフの配色の差分（`data-model.md` の `Palette.morphs`）· 模様を消すモルフの白黒 · `color` の優先 · 知らない名前の扱いのテストを書く
- [X] T051 [P] [US6] `tests/species.test.ts` に、各種が行動とモルフを 1 つ以上持ち、項目がそろっていること（`data-model.md` の `SpeciesInfo.behaviors` · `SpeciesInfo.morphs` · `BehaviorInfo.cycleSeconds`）のテストを、`tests/reptileSpinner.test.tsx` に、汎用の部品から名前で選べることのテストを書く
- [X] T052 [P] [US6] `tests/spinners/helpers.ts` の全種共通の検査を、行動ごとの 1 周期（`BehaviorInfo.cycleSeconds`）で確かめる形にする

### Implementation for User Story 6

- [X] T053 [US6] `src/core/types.ts` に `morph` · `behavior` の指定、`BehaviorInfo` · `MorphInfo`、`Palette.morphs` を足し、`SpeciesInfo` の行動の説明を `behaviors` · `morphs` に置き換える
- [X] T054 [US6] `src/core/palette.ts` でモルフの配色の差分を重ね、`src/core/SpinnerFrame.tsx` でモルフと行動を `data-morph` · `data-behavior` と SVG のクラスにする（知らない名前は既定）
- [X] T055 [US6] `scripts/gen-registry.mjs` で、種ごとの `<Species>Morph` · `<Species>Behavior` の型を公開し、汎用の部品（`src/spinners/ReptileSpinner.tsx`）が名前を文字列で受けるようにする
- [X] T056 [P] [US6] `src/stories/Variations.tsx`（選べる行動 · モルフをすべて並べる）と、`src/stories/speciesDocs.ts` の操作と説明（行動とモルフの一覧）を書く
- [X] T057 [P] [US6] `scripts/capture.mjs` に `--args`（story の指定。行動とモルフを変えて撮る）を足す
- [X] T058 [US6] skill `add-species` と `AGENTS.md` に、モルフと行動の決まり（実在するものだけ · 最初が既定 · 行動ごとの 1 周期）を書く

**Checkpoint**: 以降の種は、行動を 1 つ以上、モルフを 1 つ以上持つ形で足す

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup（Phase 1）**: 依存なし
- **Foundational（Phase 2）**: Setup の後。以降の PR を CI で守る
- **US1（Phase 3）→ US2（Phase 4）→ US5（Phase 5）**: 同じ部品（`SpinnerFrame`）を育てるので、この順に 1 本の PR（C）で入れる
- **US4（Phase 6）**: 枠（PR C）の後。見本の絵を story に載せる
- **US3（Phase 7）**: 最初の種（[002-leopard-gecko](../002-leopard-gecko/spec.md)）の実装と一緒に入れる
- **Polish（Phase 8）**: 6 種（002〜007）がそろった後

### User Story Dependencies

- **US1（P1）**: Foundational の後。ほかのストーリーに依存しない
- **US2（P2）**: US1 の枠に配色を足す
- **US5（P3）**: US1 の枠にラベルと共通の CSS を足す。US2 と独立
- **US4（P4）**: US1 · US2 · US5 の枠を載せる
- **US3（P3）**: 種が 1 つ以上要る。種ごとの仕様のタスクと一緒に進む

### Within Each User Story

- テストを先に書き、落ちることを確かめてから実装する
- 型 → 関数 → 部品 → 公開、の順

### Parallel Opportunities

- Phase 1 の T002 · T003 · T004 · T006 · T007 は別のファイルで、並行してできる
- US1 の T015 · T016 · T018、US2 の T020、US5 の T024 は別のファイルで、並行してできる
- US4 の T032 · T033 は並行してできる
- 種ごとの仕様（002〜007）の実装は、PR E の後なら互いに独立で、並行してできる

---

## Parallel Example: User Story 1

```bash
# US1 のテストを先に並行して書く:
Task: "tests/frame.test.tsx に loading · size · speedMultiplier · 属性の受け渡しのテストを書く"
Task: "tests/ssr.test.tsx に renderToString と hydrateRoot のテストを書く"

# 型 · 正規化 · 見本の絵を並行して書く:
Task: "src/core/types.ts に ReptileSpinnerProps を書く"
Task: "src/core/normalize.ts に normalizeSize と normalizeSpeed を書く"
Task: "src/stories/fixtures/EggSpinner.tsx を書く"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1（PR A）と Phase 2（PR B）で土台と CI を入れる
2. Phase 3（US1）で枠を動かす
3. **確かめる**: 見本の絵で US1 のテストが通る
4. 最初の種（002）を載せて、実物で US1 を確かめる

### Incremental Delivery

1. PR A · B → 土台と CI
2. PR C → 枠（US1 · US2 · US5）
3. PR D · E → カタログと公開（US4）
4. 002 の PR → 最初の種 + 種の一覧と汎用の部品（US3）→ ここで PoC の最小形
5. 003〜007 の PR → 種を 1 つずつ足す
6. 最後の PR → README と仕上げ
