---
description: "Task list for 002-leopard-gecko"
---

# Tasks: ヒョウモントカゲモドキのスピナー

**Input**: Design documents from `/specs/002-leopard-gecko/`（plan.md · spec.md）と、共通基盤 `/specs/001-spinner-core/`

**Tests**: 憲章 VI に従い、テストのタスクを含める。見た目は PR に付ける動画と静止画で確かめる。

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

共通基盤（001）の枠 · カタログ · 撮影スクリプトを使う。追加の準備は無い。

## Phase 2: Foundational

- [X] T001 全種が守る書き方の検査を `tests/spinners/helpers.ts` に書く（接頭辞 · 速さの倍率 · 周期が 1 周期の約数 · 1 周期は 2〜6 秒）

## Phase 3: User Story 1 - 尾の動きとまばたきで「レオパ」だと分かる (Priority: P1) 🎯 MVP

**Goal**: 尾の波打ち · まばたき · 尾先の震えが、途切れずに繰り返される

**Independent Test**: Showcase の story を `--at` で止めて撮り、尾の波 · 閉じた眼 · 尾先の震えを確かめる

### Tests for User Story 1

- [X] T002 [P] [US1] `tests/spinners/leopardGecko.test.tsx` に、尾の節が入れ子で先ほど遅れること（FR-005）· まぶたが 2 つあり 1 周期に 1 回だけ閉じること（FR-006）· 尾先の震えが周期の終わり近くだけであること（FR-007）· 指が細い線だけであること（FR-004）のテストを書く

### Implementation for User Story 1

- [X] T003 [US1] `src/spinners/LeopardGecko.tsx` に、真上から見た絵（頭 · 眼 · 胴 · 四肢 · 5 節の尾 · 斑）を描く（FR-001〜FR-004 · FR-008）
- [X] T004 [US1] `src/spinners/LeopardGecko.tsx` に、尾の波打ち（`rs-lg-wag`）· 尾先の震え（`rs-lg-rattle`）· まばたき（`rs-lg-blink`）· 呼吸（`rs-lg-breathe`）の CSS を書く（FR-005〜FR-007 · FR-011）
- [X] T005 [P] [US1] `src/spinners/LeopardGecko.stories.tsx` に、Playground · Mono · Showcase の story を書く

**Checkpoint**: 動きが 4 秒で継ぎ目なく繰り返される

## Phase 4: User Story 2 - カラーでも白黒でも同じ種に見える (Priority: P2)

**Goal**: 黄色に暗色の斑のカラーと、1 色のシルエットに抜きの斑の白黒

**Independent Test**: Showcase（カラー · 白黒 × 明るい背景 · 暗い背景）で、輪郭と動きが見えること

- [X] T006 [P] [US2] `tests/spinners/leopardGecko.test.tsx` に、カラーの配色と、白黒の割り当て（体と尾がインク、斑と眼が抜き）のテストを書く（FR-009 · FR-010）
- [X] T007 [US2] `src/spinners/LeopardGecko.tsx` の配色（体 · 尾 · 斑 · 眼）を決め、白い背景と暗い背景の両方で見分けられることを Showcase で確かめる

## Phase 4b: User Story 3 - 行動とモルフを選ぶ (Priority: P3)

**Goal**: 行動 2 つ（尾を振る / 舌でにおいを確かめる）とモルフ 6 つを選べる

**Independent Test**: story の `Behaviors` と `Morphs`（選べるものをすべて並べる）で、動きと配色の違いを確かめる

- [X] T011 [P] [US3] `tests/spinners/leopardGecko.test.tsx` に、行動ごとの動き（舌の出し入れ · 尾の揺れ。FR-012 · FR-013）· モルフごとの配色 · ブリザードの模様（FR-014）· アルビノの色（FR-015）· 知らない名前の扱いのテストを書く
- [X] T012 [US3] `src/spinners/LeopardGecko.tsx` のメタデータに行動とモルフを書き、動きのルールを行動のクラス（`rs-lg-b-<行動>`）の下へ移す
- [X] T013 [US3] `src/spinners/LeopardGecko.tsx` に、舌（既定では隠す）と、行動「舌でにおいを確かめる」の動き（`rs-lg-flick` · `rs-lg-nod` · `rs-lg-sway`）を足す
- [X] T014 [US3] `src/spinners/LeopardGecko.tsx` の配色に、モルフの差分（アルビノ · マックスノー · ブリザード · タンジェリン · ブラックナイト）を足す
- [X] T015 [P] [US3] `src/spinners/LeopardGecko.stories.tsx` に、行動とモルフの操作と、`Behaviors` · `Morphs` の story を足す

## Phase 5: Polish

- [X] T008 `src/species.ts` に種のメタデータ、`src/spinners/ReptileSpinner.tsx` に対応表、`src/index.ts` に公開を足す（共通基盤 001 の T042〜T044 と一緒に）
- [X] T009 `pnpm run build && pnpm run check:size` で、圧縮後 5 kB 以下であることを確かめる（共通基盤 SC-005）
- [X] T010 Showcase の動画と静止画、動きを減らす設定での動画を撮り、PR のアーティファクトに上げる

## Dependencies & Execution Order

- T001 → T002 · T006（テストが検査を使う）
- T003 → T004 → T007（同じファイル）
- T008 は T003 の後。T009 · T010 は最後
