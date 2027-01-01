---
description: "Task list for 134-freshwater-angelfish"
---

# Tasks: Freshwater angelfish spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: User Story 1 - Recognizable as an angelfish that turns (Priority: P1) 🎯 MVP

- [x] T001 [US1] Three rough turns, compared in mono at 120 and 32 px; one is chosen (`plan.md`, FR-004 to FR-006)
- [x] T002 [P] [US1] Tests of the fish and of `turn` in `tests/fishes/freshwater-angelfish.test.tsx` (FR-001 to FR-007, FR-011)
- [x] T003 [US1] Metadata, artwork and `turn` in `src/fishes/freshwater-angelfish.tsx` (FR-001 to FR-007, FR-011)
- [x] T004 [P] [US1] Stories in `src/fishes/freshwater-angelfish.stories.tsx`

## Phase 2: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] The mono palette and what mono leaves out in `src/fishes/freshwater-angelfish.tsx`, with tests (FR-010)

## Phase 3: User Story 3 - Choose a behavior and a morph (Priority: P3)

- [x] T006 [US3] `tend-eggs` with the leaf and the eggs, with tests (FR-008)
- [x] T007 [US3] The morphs `gold`, `black`, `marble` and `koi`, with tests (FR-009)
- [x] T008 [P] [US3] Translations in `src/stories/translations/freshwater-angelfish.ts`

## Phase 4: Polish

- [x] T009 Look at the frames of both behaviors, every morph, mono, reduced motion and small sizes
- [x] T010 Every check of the skill `add-species`, and `pnpm run registry`
- [x] T011 `CHANGELOG.md` and the species table of the core spec, by the integrator
