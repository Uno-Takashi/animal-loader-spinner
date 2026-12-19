---
description: "Task list for 007-japanese-gecko"
---

# Tasks: ニホンヤモリのスピナー

**Input**: Design documents from `/specs/007-japanese-gecko/`（plan.md · spec.md）と、共通基盤 `/specs/001-spinner-core/`

**Tests**: 憲章 VI に従い、テストのタスクを含める。見た目は PR に付ける動画と静止画で確かめる。

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

共通基盤（001）の枠 · カタログ · 撮影スクリプトと、全種が守る書き方の検査（`tests/spinners/helpers.ts`）を使う。追加の準備は無い。

## Phase 2: Foundational

- [X] T001 `specs/007-japanese-gecko/spec.md` の行動 · 形態 · モルフの記述を、出典で確かめる（URL を開く · 論文の書誌を Crossref で突き合わせる）。確かめられなかった点は、出典の節に明記する

## Phase 3: User Story 1 - 壁をぐるりと歩く「ヤモリ」だと分かる (Priority: P1) 🎯 MVP

**Goal**: ヤモリが、対角の肢をそろえて出し、胴と尾をくねらせながら、円を 1 周し続ける

**Independent Test**: Showcase の story を `--at` で止めて撮り、円の上の位置 · 肢の位置 · 尾の曲がりが時刻ごとに違うこと、`--at 0,4` が同じ絵であることを確かめる

### Tests for User Story 1

- [X] T002 [P] [US1] `tests/spinners/japaneseGecko.test.tsx` に、円を 1 周すること（FR-004）· 対角の肢がそろい、同じ側の肢が逆に動くこと（FR-005 · FR-008）· 1 周に 4 歩（SC-001）· 前半身と後半身を逆に振り、尾の節が入れ子で先ほど遅れること（FR-006）· まぶたの要素も、まばたきの動きも無いこと（FR-007）· 指が広い線 5 本で、円盤が無いこと（FR-002 · FR-016）のテストを書く

### Implementation for User Story 1

- [X] T003 [US1] `src/spinners/JapaneseGecko.tsx` に、背中側から見た絵（頭 · 張り出した眼 · 前半身 · 後半身 · 四肢 · 扇形の指 · 3 節の細い尾 · 模様）を、円に沿って曲げて描く（FR-001〜FR-003 · FR-016）
- [X] T004 [US1] `src/spinners/JapaneseGecko.tsx` に、円を回る動き（`rs-jg-lap`）と、歩み（`rs-jg-step`。節ごとの振れ幅と、尾の遅れ）の CSS を書く（FR-004〜FR-006 · FR-011）
- [X] T005 [P] [US1] `src/spinners/JapaneseGecko.stories.tsx` に、Playground · Mono · Showcase の story を書く

**Checkpoint**: 動きが 4 秒で継ぎ目なく繰り返される

## Phase 4: User Story 2 - カラーでも白黒でも同じ種に見える (Priority: P2)

**Goal**: 灰褐色にやや濃い模様のカラーと、1 色のシルエットに抜きの模様と眼の白黒

**Independent Test**: Showcase（カラー · 白黒 × 明るい背景 · 暗い背景）で、輪郭と歩く動きが見えること

- [X] T006 [P] [US2] `tests/spinners/japaneseGecko.test.tsx` に、カラーの配色（鮮やかな色を使わない）と、白黒の割り当て（体がインク、模様と眼が抜き）のテストを書く（FR-009 · FR-010）
- [X] T007 [US2] `src/spinners/JapaneseGecko.tsx` の配色（体 · 模様 · 眼）を決め、白い背景と暗い背景の両方で見分けられることを Showcase で確かめる

## Phase 5: User Story 3 - 行動とモルフを選ぶ (Priority: P3)

**Goal**: 行動 3 つ（壁を歩く / 舌で眼を舐める / 虫を待ち伏せる）を選べる。モルフは野生型の 1 つ

**Independent Test**: story の `Behaviors`（選べる行動をすべて並べる）と、`--args "behavior:<行動>"` の Showcase で、動きの違いを確かめる

- [X] T008 [P] [US3] `tests/spinners/japaneseGecko.test.tsx` に、行動ごとの動き（舌で左右の眼を 1 回ずつ · 出したままにしない。FR-012 / 7 割以上を待って 1 回だけ飛びつく · ガが消える。FR-013 / 獲物へ舌を伸ばさない。FR-014 / ほかの行動の部位を見せない。FR-015）· モルフが 1 つだけであること（FR-017）· 知らない名前の扱いのテストを書く
- [X] T009 [US3] `src/spinners/JapaneseGecko.tsx` のメタデータに行動とモルフを書き、動きのルールを行動のクラス（`rs-jg-b-<行動>`）の下に置く
- [X] T010 [US3] `src/spinners/JapaneseGecko.tsx` に、舌（既定では隠す）と、行動「舌で眼を舐める」の動き（`rs-jg-lick` · `rs-jg-turn`）を足す
- [X] T011 [US3] `src/spinners/JapaneseGecko.tsx` に、獲物のガ（既定では隠す）と、行動「虫を待ち伏せる」の動き（`rs-jg-pounce` · `rs-jg-flit` · `rs-jg-flap`）を足す
- [X] T012 [US3] `src/spinners/JapaneseGecko.tsx` に、行動ごとの置き場所（`rs-jg-pose` · `rs-jg-stage`）を足し、どの行動のどの瞬間も枠からはみ出さないことを測る
- [X] T013 [P] [US3] `src/spinners/JapaneseGecko.stories.tsx` に、行動の操作と、`Behaviors` の story を足す（モルフが 1 つなので、`Morphs` は作らない）

## Phase 6: Polish

- [X] T014 Showcase を止めて撮り、画像を見て、絵と動きを直す（壁を歩く体を大きくする · ガを大きくして鼻先の届く所へ寄せる · 枠の使い方をそろえる）
- [X] T015 `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` を通し、`pnpm run check:size` で圧縮後 5 kB 以下であることを確かめる（共通基盤 SC-005。4.16 kB）
- [X] T016 Showcase · Behaviors の動画と静止画、動きを減らす設定での動画を撮る（PR のアーティファクトに上げるのは、PR を出すとき）
- [X] T019 見直し: 行動「舌で眼を舐める」で前半身ごと回していたため、前足が壁の上を滑っていた（FR-012）。向けるのを首から先だけにし、`tests/spinners/japaneseGecko.test.tsx` に、動かすのが舌と頭だけであることのテストを足す
- [ ] T018 2 種を登録した状態では、`pnpm run check:size` が「種の CSS が 2 種類ある（lg, jg）」で失敗する（配布物が 1 つのファイルで、使わない種の CSS のテンプレートリテラルが束に残る。この種のファイルでは直せない）。共通基盤の側で直す
- [ ] T017 種の登録（`pnpm run registry`。`src/species.ts` · `src/spinners/registry.ts` · `src/index.ts` · README の種の表）は、種のブランチを `main` に取り込んだ後の登録の PR でやる

## Dependencies & Execution Order

- T001 → T003（確かめた形態と行動だけを描く）
- T003 → T004 → T007 → T009〜T012（同じファイル）
- T002 · T006 · T008 は同じテストのファイル。T005 → T013 は同じ story のファイル
- T014 は T012 · T013 の後。T015 · T016 は最後
