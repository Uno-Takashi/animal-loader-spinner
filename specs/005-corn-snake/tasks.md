---
description: "Task list for 005-corn-snake"
---

# Tasks: コーンスネークのスピナー

**Input**: Design documents from `/specs/005-corn-snake/`（plan.md · spec.md）と、共通基盤 `/specs/001-spinner-core/`

**Tests**: 憲章 VI に従い、テストのタスクを含める。見た目は PR に付ける動画と静止画で確かめる。

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

共通基盤（001）の枠 · カタログ · 撮影スクリプト · 全種が守る書き方の検査（`tests/spinners/helpers.ts`）を使う。追加の準備は無い。

## Phase 2: Foundational

無し。

## Phase 3: User Story 1 - 蛇行して回り続ける「ヘビ」だと分かる (Priority: P1) 🎯 MVP

**Goal**: 頭が、くねった輪を一定の速さで回り、体 · 尾 · 斑が同じ道筋をなぞる。二叉の舌が 1 周期に 2 回出入りする

**Independent Test**: Showcase の story を `--at` で止めて撮り、頭の位置 · 体が道筋の上にあること · 舌の出入り · 継ぎ目（0 秒と 4 秒が同じ絵）を確かめる

### Tests for User Story 1

- [X] T001 [P] [US1] `tests/spinners/cornSnake.test.tsx` に、体 · 斑 · 頭 · 尾の先が 1 つの道筋を共有すること（FR-004）· 体と斑が同じ keyframes で同じ速さで進むこと（FR-003 · FR-005）· 舌が二叉で 1 周期に 2 回だけ出ること（FR-006）· まぶた · まばたきが無いこと（FR-007）· 体が輪を閉じないこと（FR-008）のテストを書く

### Implementation for User Story 1

- [X] T002 [US1] `src/spinners/CornSnake.tsx` に、道筋（`TRACK`）と、その上の体（太さの違う線を重ねて尾を細くする）· 斑 · 頭 · 眼 · 頭の斑 · 尾の先を描く（FR-001 · FR-002 · FR-008 · FR-014 · FR-015）
- [X] T003 [US1] `src/spinners/CornSnake.tsx` に、体と斑が進む動き（`rs-cs-go`）· 頭と尾の先が進む動き（`rs-cs-lead`）· 舌の出し入れ（`rs-cs-flick`）の CSS を書く（FR-003〜FR-006 · FR-011）
- [X] T004 [P] [US1] `src/spinners/CornSnake.stories.tsx` に、Playground · Mono · Showcase の story を書く

**Checkpoint**: 動きが 4 秒で継ぎ目なく繰り返される

## Phase 4: User Story 2 - カラーでも白黒でも同じ種に見える (Priority: P2)

**Goal**: 橙に、黒く縁取った赤褐色の斑のカラーと、1 色の体に抜きの斑の白黒

**Independent Test**: Showcase（カラー · 白黒 × 明るい背景 · 暗い背景）で、輪郭と動きが見えること

- [X] T005 [P] [US2] `tests/spinners/cornSnake.test.tsx` に、カラーの配色と、白黒の割り当て（体と縁がインク、斑と眼が抜き）のテストを書く（FR-009 · FR-010）
- [X] T006 [US2] `src/spinners/CornSnake.tsx` の配色（体 · 斑 · 斑の縁 · 眼 · 舌）を決め、白い背景と暗い背景の両方で見分けられることを Showcase で確かめる

## Phase 5: User Story 3 - 行動とモルフを選ぶ (Priority: P3)

**Goal**: 行動 2 つ（蛇行して進む / 尾を震わせて威嚇する）とモルフ 5 つを選べる

**Independent Test**: story の `Behaviors` と `Morphs`（選べるものをすべて並べる）で、動きと配色の違いを確かめる

- [X] T007 [P] [US3] `tests/spinners/cornSnake.test.tsx` に、行動ごとの動き（尾の震え · 頭の突き出し。FR-012 · FR-013）· 尾の先にガラガラが無いこと（FR-014）· モルフごとの配色 · アメラニスティックの色（FR-016）· アネリスリスティックの色（FR-017）· 知らない名前の扱いのテストを書く
- [X] T008 [US3] `src/spinners/CornSnake.tsx` のメタデータに行動とモルフを書き、動きのルールを行動のクラス（`rs-cs-b-<行動>`）の下に置く
- [X] T009 [US3] `src/spinners/CornSnake.tsx` に、震わせる尾（既定では隠す）· 首の伸びる分と、行動「尾を震わせて威嚇する」の動き（`rs-cs-rattle` · `rs-cs-strike` · `rs-cs-reach`）を足す
- [X] T010 [US3] `src/spinners/CornSnake.tsx` の配色に、モルフの差分（アメラニスティック · アネリスリスティック · キャラメル · ラベンダー）を足す
- [X] T011 [P] [US3] `src/spinners/CornSnake.stories.tsx` に、行動とモルフの操作と、`Behaviors` · `Morphs` の story を足す

## Phase 6: Polish

- [X] T012 Showcase を止めて撮り、画像を見て直す（尾の細り方をなめらかにする · 舌を出す時刻を、頭が輪の内側へ向かう間に移す · 尾の震えを速く小さくする）
- [X] T013 `pnpm run build && pnpm run check:size` で、圧縮後 5 kB 以下であることを確かめる（共通基盤 SC-005）
- [X] T014 Showcase · Behaviors · Morphs の動画と静止画、動きを減らす設定での動画を撮る（PR のアーティファクト用）
- [ ] T015 登録（`pnpm run registry`）。種のブランチをまとめる人がやる

## Dependencies & Execution Order

- T002 → T003 → T006 → T008〜T010（同じファイル）
- T001 · T005 · T007 は同じテストのファイル
- T012〜T014 は最後。T015 は main に取り込んだ後
