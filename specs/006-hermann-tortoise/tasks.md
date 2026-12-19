---
description: "Task list for 006-hermann-tortoise"
---

# Tasks: ヘルマンリクガメのスピナー

**Input**: Design documents from `/specs/006-hermann-tortoise/`（plan.md · spec.md）と、共通基盤 `/specs/001-spinner-core/`

**Tests**: 憲章 VI に従い、テストのタスクを含める。見た目は PR に付ける動画と静止画で確かめる。

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

共通基盤（001）の枠 · カタログ · 撮影スクリプト · 全種共通の検査（`tests/spinners/helpers.ts`）を使う。追加の準備は無い。

## Phase 2: Foundational

追加は無い。

## Phase 3: User Story 1 - 引き込んで、おそるおそる出す「カメ」だと分かる (Priority: P1) 🎯 MVP

**Goal**: 隠れる → 頭を出す → 四肢と尾を出す → うかがう → 一瞬で引き込む、が途切れずに繰り返される

**Independent Test**: Showcase の story を `--at` で止めて撮り、隠れた姿 · 頭だけ途中まで出た姿 · すべて出た姿 · 引き込む途中を確かめる

### Tests for User Story 1

- [X] T001 [P] [US1] `tests/spinners/hermannTortoise.test.tsx` に、頭が先に途中で止まりながら出て、その後で四肢と尾が出ること（FR-003 · FR-004）· 引き込みが同時で、出す時間の 4 分の 1 以下であること（FR-005）· 首の出入りが前後の平行移動だけで、首を振るのは出しきっている間だけであること（FR-006）· 隠れきっている時間が周期の 15 % 以下であることのテストを書く
- [X] T002 [P] [US1] `tests/spinners/hermannTortoise.test.tsx` に、甲板の並び（椎甲板 5 · 肋甲板 4 対 · 縁 25 枚で、尾の真上に継ぎ目があり頭の真上に無い。FR-002）· 肢が線と爪だけで、前肢の爪が 5 本であること（FR-007）· 甲羅が上に重なり、透けず、伸び縮みしないこと（FR-008）· アニメーション無しの絵がすべて出した姿勢であること（FR-016）のテストを書く

### Implementation for User Story 1

- [X] T003 [US1] `src/spinners/HermannTortoise.tsx` に、真上から見た絵（尾 · 四肢 · 頭と首 · その上に重ねる甲羅 · 甲板の継ぎ目 · 黒い模様）を描く（FR-001 · FR-002 · FR-007 · FR-008 · FR-016）
- [X] T004 [US1] `src/spinners/HermannTortoise.tsx` に、首の出入り（`rs-ht-peek`）· 四肢と尾の出入り（`rs-ht-tuck`）· 辺りをうかがう（`rs-ht-look`）の CSS を書く（FR-003〜FR-006 · FR-011）
- [X] T005 [P] [US1] `src/spinners/HermannTortoise.stories.tsx` に、Playground · Mono · Showcase の story を書く

**Checkpoint**: 動きが 6 秒で継ぎ目なく繰り返される

## Phase 4: User Story 2 - カラーでも白黒でも同じ種に見える (Priority: P2)

**Goal**: 黄色の甲羅に黒い模様のカラーと、1 色の甲羅に抜きの継ぎ目の白黒

**Independent Test**: Showcase（カラー · 白黒 × 明るい背景 · 暗い背景）で、甲羅の輪郭 · 甲板の並び · 出入りが見えること

- [X] T006 [P] [US2] `tests/spinners/hermannTortoise.test.tsx` に、カラーの配色（FR-009）と、白黒の割り当て（甲羅 · 模様 · 肌がインク、継ぎ目と眼が抜き。FR-010）のテストを書く
- [X] T007 [US2] `src/spinners/HermannTortoise.tsx` の配色（甲羅 · 模様 · 継ぎ目 · 肌 · 眼）を決め、白い背景と暗い背景の両方で見分けられることを Showcase で確かめる

## Phase 4b: User Story 3 - 行動とモルフを選ぶ (Priority: P3)

**Goal**: 行動 2 つ（甲羅に引き込む / 歩く）を選べる。モルフは野生型の 1 つ

**Independent Test**: story の `Behaviors`（選べる行動をすべて並べる）と、Showcase の `behavior:walk` で、動きの違いを確かめる

- [X] T008 [P] [US3] `tests/spinners/hermannTortoise.test.tsx` に、歩くときの肢が着く順と対角の組 · 着いている時間が長いこと（FR-012）· 歩くときに引き込まないこと（FR-013）· 引き込むときに歩く動きを混ぜないこと（FR-014）· モルフが野生型だけであること（FR-015）· 知らない名前の扱いのテストを書く
- [X] T009 [US3] `src/spinners/HermannTortoise.tsx` のメタデータに行動とモルフを書き、動きのルールを行動のクラス（`rs-ht-b-<行動>`）の下に書く
- [X] T010 [US3] `src/spinners/HermannTortoise.tsx` に、行動「歩く」の動き（`rs-ht-step` と肢ごとの遅れ · `rs-ht-yaw` · `rs-ht-steady`）を足す（FR-012 · FR-013）
- [X] T011 [P] [US3] `src/spinners/HermannTortoise.stories.tsx` に、行動の操作と、`Behaviors` の story を足す（モルフが 1 つなので `Morphs` は作らない）

## Phase 5: Polish

- [X] T012 Showcase を行動ごとに止めて撮り（`--at`）、種に見えるか · 描いてはいけないものが無いか · はみ出さないか · 継ぎ目で飛ばないか · 行動どうしが見分けられるかを、画像を見て確かめる。おかしければ直して撮り直す（3 回以上）
- [X] T013 `pnpm run registry`（手元だけ。コミットしない）の後、`pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` を通し、`pnpm run check:size` で圧縮後 5 kB 以下であることを確かめる（共通基盤 SC-005。3.27 kB）
- [ ] T015 `pnpm run check:size` が通ること（共通基盤 FR-019: ほかの種が混ざらない）。いまは、この種だけを取り込んだ束に `LeopardGecko.tsx` の CSS が残るので落ちる（CSS のテンプレートリテラルに `${T}` を差し込んでいると、esbuild が使わない CSS を消せない。この種のファイルは、速さの倍率を CSS に直接書いて避けた）。`LeopardGecko.tsx` は共有の手本なので、ここでは直さない。まとめる人が直した後で確かめる
- [X] T014 Showcase の動画と静止画 · `Behaviors` の動画と静止画 · 動きを減らす設定での動画を撮る（PR のアーティファクト用）

## Dependencies & Execution Order

- T003 → T004 → T007 → T009 → T010（同じファイル）
- T001 · T002 · T006 · T008 は同じテストのファイル。実装と並べて書ける
- T005 → T011（同じファイル）
- T012 → T013 → T014（最後）
- T015 は、共有のファイル（`src/spinners/LeopardGecko.tsx` と、skill add-species の「CSS の決まり」）を直した後
- 種の登録（`src/species.ts` など）は、このタスクに含めない。種のブランチを `main` に取り込んだ後で、まとめる人がやる
