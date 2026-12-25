---
description: "Task list for 040-golden-hamster"
---

# Tasks: Golden hamster spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: User Story 1 - Recognizable in its wheel (Priority: P1) 🎯 MVP

- [x] T001 [P] [US1] Tests of the wheel, the contact of the feet and the gait in `tests/mammals/golden-hamster.test.tsx` (FR-002 to FR-005)
- [x] T002 [US1] Metadata, the drawing from the side and the wheel run in `src/mammals/golden-hamster.tsx` (FR-001 to FR-005, FR-008, FR-012, FR-013)
- [x] T003 [P] [US1] Stories in `src/mammals/golden-hamster.stories.tsx`

## Phase 2: User Story 2 - Color and mono (Priority: P2)

- [x] T004 [US2] Palette in `src/mammals/golden-hamster.tsx`, with a test of the mono assignment (FR-010)

## Phase 3: User Story 3 - Behavior and morph (Priority: P3)

- [x] T005 [US3] The drawing from the front and the pouches in `src/mammals/golden-hamster.tsx`, with tests of their order (FR-006, FR-007)
- [x] T006 [US3] Morphs in `src/mammals/golden-hamster.tsx`, with tests (FR-011)
- [x] T007 [P] [US3] Translations in `src/stories/translations/golden-hamster.ts`

## Phase 4: Polish

- [x] T008 The rest poses under reduced motion, with a test (FR-009)
- [x] T009 Look at the frames of both behaviors, the morphs, mono and small sizes
- [x] T010 Every check of the skill `add-species`, with the registry generated locally
- [x] T011 `pnpm run registry`, `CHANGELOG.md` and the species table of the core spec (the integrator, together with the other species)
