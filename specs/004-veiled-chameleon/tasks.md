---
description: "Task list for 004-veiled-chameleon"
---

# Tasks: エボシカメレオンのスピナー

**Input**: Design documents from `/specs/004-veiled-chameleon/`（plan.md · spec.md）と、共通基盤 `/specs/001-spinner-core/`

**Tests**: 憲章 VI に従い、テストのタスクを含める。見た目は PR に付ける動画と静止画で確かめる。

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

共通基盤（001）の枠 · カタログ · 撮影スクリプトと、全種共通の検査（`tests/spinners/helpers.ts`）を使う。追加の準備は無い。

## Phase 2: Foundational

- [X] T001 行動と形態 · モルフを出典で確かめ、`specs/004-veiled-chameleon/spec.md` に行動とモルフの選択肢 · US3 · 機能要件 · 出典を書く（「パイド」はトランスルーセントの別名と分かったので、モルフは 2 つにする）

## Phase 3: User Story 1 - 眼と尾の動きで「カメレオン」だと分かる (Priority: P1) 🎯 MVP

**Goal**: 瞳の一回り · 尾のゆるみと巻き直し · 体の揺れが、途切れずに繰り返される

**Independent Test**: Showcase の story を `--at 0,1,2,3,4` で止めて撮り、瞳の向き · 尾のほどけ方 · 体の傾きが時刻ごとに違うこと、0 秒と 4 秒が同じ絵であることを確かめる

### Tests for User Story 1

- [X] T002 [P] [US1] `tests/spinners/veiledChameleon.test.tsx` に、足が 2 つの束で揺れるグループの外にあること（FR-003）· 尾が入れ子の節の渦巻きで先ほど細いこと（FR-004）· 眼の構成（FR-005）· 瞳だけが止まりながら一回りすること（FR-005）· 尾が 1 回ゆるむこと（FR-006）· 体が枝の高さを軸に揺れること（FR-007）のテストを書く

### Implementation for User Story 1

- [X] T003 [US1] `src/spinners/VeiledChameleon.tsx` に、真横から見た絵（枝 · 足 · 四肢 · 胴 · 冠のある頭 · 眼 · 口 · 3 節の尾）を描く（FR-001〜FR-004）
- [X] T004 [US1] `src/spinners/VeiledChameleon.tsx` に、行動「見回す」の CSS（`rs-vc-look` · `rs-vc-loosen` · `rs-vc-rock`）を書く（FR-005〜FR-007 · FR-011）
- [X] T005 [P] [US1] `src/spinners/VeiledChameleon.stories.tsx` に、Playground · Mono · Showcase の story を書く

**Checkpoint**: 動きが 4 秒で継ぎ目なく繰り返される

## Phase 4: User Story 2 - カラーでは体色が変わり、白黒でも同じ種に見える (Priority: P2)

**Goal**: 緑に黄の帯のカラー（帯がゆっくり青緑に寄って戻る）と、1 色のシルエットに抜きの帯の白黒

**Independent Test**: Showcase（カラー · 白黒 × 明るい背景 · 暗い背景）で、輪郭と動きが見えること

- [X] T006 [P] [US2] `tests/spinners/veiledChameleon.test.tsx` に、カラーの配色（FR-008）· 帯の色がなめらかに少しだけ変わること（FR-008 · FR-009）· 白黒の割り当て（FR-010）· 背景の色を体に使わないこと（FR-009）のテストを書く
- [X] T007 [US2] `src/spinners/VeiledChameleon.tsx` の配色（体 · 帯 · 明るい帯 · 瞳 · 枝）と、帯の色の動き（`rs-vc-tint`）を決め、白い背景と暗い背景の両方で見分けられることを Showcase で確かめる

## Phase 5: User Story 3 - 行動とモルフを選ぶ (Priority: P3)

**Goal**: 行動 3 つ（見回す / 舌を撃ち出す / 体色で誇示する）とモルフ 2 つ（ノーマル / トランスルーセント）を選べる

**Independent Test**: story の `Behaviors` と `Morphs`（選べるものをすべて並べる）で、動きと配色の違いを確かめる

- [X] T008 [P] [US3] `tests/spinners/veiledChameleon.test.tsx` に、行動ごとの動き（舌の速さと回数 FR-013 · 身を乗り出すこと FR-014 · 帯が明るくなるだけで暗くならないこと FR-015 · 胴 · 尾 · 揺れ FR-016）· ほかの行動の動きが混ざらないこと（FR-012 · FR-014 · FR-016）· モルフの斑と配色（FR-017〜FR-019）· 知らない名前の扱いのテストを書く
- [X] T009 [US3] `src/spinners/VeiledChameleon.tsx` のメタデータに行動とモルフを書き、動きのルールを行動のクラス（`rs-vc-b-<行動>`）の下に置く
- [X] T010 [US3] `src/spinners/VeiledChameleon.tsx` に、舌（既定では隠す）と、行動「舌を撃ち出す」の動き（`rs-vc-lean` · `rs-vc-shoot` · `rs-vc-tip`）を足す
- [X] T011 [US3] `src/spinners/VeiledChameleon.tsx` に、行動「体色で誇示する」の動き（`rs-vc-flare` · `rs-vc-flat` · `rs-vc-curl` と、速い `rs-vc-rock`）を足す
- [X] T012 [US3] `src/spinners/VeiledChameleon.tsx` に、色素の抜けた斑（冠の先 · 顎 · 下肢 · 足）と、モルフ「トランスルーセント」の配色の差分を足す
- [X] T013 [P] [US3] `src/spinners/VeiledChameleon.stories.tsx` に、行動とモルフの操作と、`Behaviors` · `Morphs` の story を足す

## Phase 6: Polish

- [X] T014 Showcase · 行動ごと · `Behaviors` · `Morphs` を止めて撮り、画像を見て直す（冠の幅 · 誇示のときの胴の高さと尾の巻き · トランスルーセントの下肢の斑）
- [X] T015 手元で `pnpm run registry` を走らせ、`pnpm run build && pnpm run check:size` で、圧縮後 5 kB 以下であることを確かめる（共通基盤 SC-005）。生成物はコミットしない
- [X] T016 Showcase の動画と静止画、`Behaviors` の動画、`Morphs` の静止画、動きを減らす設定での動画を撮る（PR のアーティファクト用）
- [ ] T017 登録（`pnpm run registry` の生成物と README の種の表）を、まとめる人が種のブランチを取り込んだ後でコミットする

## Dependencies & Execution Order

- T001 → ほかのすべて（仕様が先）
- T003 → T004 → T007 → T009〜T012（同じファイル）
- T002 · T006 · T008 は、対応する実装の前に書く
- T014 → T015 → T016 は最後。T017 は、この種のブランチの外
