---
description: "Task list for 003-bearded-dragon"
---

# Tasks: フトアゴヒゲトカゲのスピナー

**Input**: Design documents from `/specs/003-bearded-dragon/`（plan.md · spec.md）と、共通基盤 `/specs/001-spinner-core/`

**Tests**: 憲章 VI に従い、テストのタスクを含める。見た目は PR に付ける動画と静止画で確かめる。

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

共通基盤（001）の枠 · カタログ · 撮影スクリプト · 全種共通の書き方の検査（`tests/spinners/helpers.ts`）を使う。追加の準備は無い。

## Phase 2: Foundational

- [X] T001 行動と形態 · 流通しているモルフを調べ、出典の URL が開けること、論文の書誌が Crossref と合うことを確かめて、`specs/003-bearded-dragon/spec.md` の「出典」に書く（確かめられなかったことも書く）

## Phase 3: User Story 1 - アームウェービングで「フトアゴ」だと分かる (Priority: P1) 🎯 MVP

**Goal**: 手前の前肢が円を描いて 2 回まわり、下ろしてから頭をゆっくり 1 回下げる。途切れずに繰り返される

**Independent Test**: Showcase の story を `--at` で止めて撮り、回っている前肢 · 地面についた 3 本の肢 · 会釈を確かめる。`--at 0,4` の 2 枚が同じ絵であること

### Tests for User Story 1

- [X] T002 [P] [US1] `tests/spinners/beardedDragon.test.tsx` に、肢が 4 本で回すのは手前の前肢だけであること（FR-004）· 前肢が 1 周期に 2 回転し、ひじは回している間だけ曲がること（FR-003）· 前肢を下ろしてから頭を 1 回だけ下げること（FR-005）· アームウェービングに速いヘッドボビングと黒い「ひげ」が無いこと（FR-006）のテストを書く

### Implementation for User Story 1

- [X] T003 [US1] `src/spinners/BeardedDragon.tsx` に、真横から見た絵（頭 · 下あご · 「ひげ」· 下あごの後ろと体側のトゲ · 胴 · 背の模様 · 尾 · 四肢）を描く（FR-001 · FR-002 · FR-013）
- [X] T004 [US1] `src/spinners/BeardedDragon.tsx` に、前肢の回転（`rs-bd-wave`）· ひじの曲げ（`rs-bd-flex`）· 会釈（`rs-bd-bow`）· 呼吸（`rs-bd-breathe`）の CSS を書く（FR-003〜FR-006 · FR-009）
- [X] T005 [P] [US1] `src/spinners/BeardedDragon.stories.tsx` に、Playground · Mono · Showcase の story を書く

**Checkpoint**: 動きが 4 秒で継ぎ目なく繰り返される

## Phase 4: User Story 2 - カラーでも白黒でも同じ種に見える (Priority: P2)

**Goal**: 砂色の体に濃い色の模様と淡い色の「ひげ」のカラーと、1 色のシルエットに抜きの模様 · 前肢の縁の白黒

**Independent Test**: Showcase（カラー · 白黒 × 明るい背景 · 暗い背景）で、輪郭と、胴に重なった前肢が見えること

- [X] T006 [P] [US2] `tests/spinners/beardedDragon.test.tsx` に、カラーの配色（FR-007）と、白黒の割り当て（体と「ひげ」がインク、模様 · 前肢の縁 · 眼 · 口の中が抜き。FR-008）のテストを書く
- [X] T007 [US2] `src/spinners/BeardedDragon.tsx` の配色（体 · 模様と縁 · ひげ · 黒いひげ · 眼 · 口の中）を決め、手前の肢の下に縁の線を敷き、白い背景と暗い背景の両方で見分けられることを Showcase で確かめる

## Phase 5: User Story 3 - 行動とモルフを選ぶ (Priority: P3)

**Goal**: 行動 3 つ（アームウェービング / ヘッドボビング / 口を開けて体温調節）とモルフ 5 つを選べる

**Independent Test**: story の `Behaviors` と `Morphs`（選べるものをすべて並べる）で、動きと配色の違いを確かめる

- [X] T008 [P] [US3] `tests/spinners/beardedDragon.test.tsx` に、行動ごとの動き（頭を振る回数と速さ · 「ひげ」が黒く膨らんだままであること · 口を開けている時間。FR-010 · FR-011）· ほかの行動の動きが混ざらないこと · 動きを止めた姿（FR-012）· モルフごとの配色 · ゼロの模様（FR-014）· ハイポの明るさ（FR-015）· 知らない名前の扱いのテストを書く
- [X] T009 [US3] `src/spinners/BeardedDragon.tsx` のメタデータに行動とモルフを書き、動きのルールを行動のクラス（`rs-bd-b-<行動>`）の下に置く
- [X] T010 [US3] `src/spinners/BeardedDragon.tsx` に、行動「ヘッドボビング」の動き（`rs-bd-bob` · `rs-bd-flare`）と、下あごの蝶番 · 口の中（閉じているあいだは隠れる）· 行動「口を開けて体温調節」の動き（`rs-bd-gape`）を足す
- [X] T011 [US3] `src/spinners/BeardedDragon.tsx` の配色に、モルフの差分（ハイポ · レッド · シトラス · ゼロ）と、ゼロの背の模様を消すルールを足す
- [X] T012 [P] [US3] `src/spinners/BeardedDragon.stories.tsx` に、`Behaviors` · `Morphs` の story を足す

## Phase 6: Polish

- [X] T013 Showcase を止めて撮り、画像を見て直す（撮り直しは 7 回。r5 で前肢の回り方、r6 でひじの曲げと「ひげ」の色、r7 で仕上がりを見た）
- [X] T014 `pnpm run registry` で手元の登録を作り直し、`format` · `lint` · `typecheck` · `test` · `build` · `check:size` を回す（圧縮後 3.33 kB で、上限の 5 kB 以下。生成物はコミットしない）。`check:size` の「種の CSS が 1 種類」の検査は、2 種を登録すると、どちらの部品でも落ちる（ビルドした `var CSS` の中の `${T}` の埋め込みを、利用側のバンドラーが捨てられない。全種に共通の書き方の問題で、この種のファイルでは直せない。共通基盤の課題として報告した）
- [X] T015 Showcase · Behaviors · Morphs の動画と静止画、動きを減らす設定での動画を撮る（PR のアーティファクトに上げるのは、PR を出す人）
- [X] T016 別の目での検証で見つかった尾の短さ（頭胴長の約 0.56 倍）を直す: `specs/003-bearded-dragon/spec.md` に FR-017 を足し、`src/spinners/BeardedDragon.tsx` の頭 · 胴 · 肢を 0.78 倍にして右へ寄せ、尾を枠の左端まで伸ばす（約 0.94 倍）。`tests/spinners/beardedDragon.test.tsx` に尾と頭胴の長さの比のテストを足し、撮り直して確かめる

## Dependencies & Execution Order

- T001 → T002 以降（出典で確かめた行動とモルフだけを書く）
- T003 → T004 → T007 → T009 → T010 → T011（同じファイル）
- T002 · T006 · T008 は同じテストのファイル。T005 → T012 は同じ story のファイル
- T013 〜 T016 は最後。種の登録（生成物のコミット）は、まとめる人がやる
