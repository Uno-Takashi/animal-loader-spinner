---
description: "Task list for 065-seahorse"
---

# Tasks: Common seahorse spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: User Story 1 - Recognizable as a seahorse that holds on (Priority: P1) 🎯 MVP

- [x] T001 [P] [US1] Tests of the parts, the hold, the rise and the fins in `tests/fishes/seahorse.test.tsx` (FR-001 to FR-007)
- [x] T002 [US1] Metadata, artwork and "hold" in `src/fishes/seahorse.tsx` (FR-001 to FR-007, FR-011, FR-012)
- [x] T003 [P] [US1] Stories in `src/fishes/seahorse.stories.tsx`

## Phase 2: User Story 2 - Color and mono (Priority: P2)

- [x] T004 [US2] Palette in `src/fishes/seahorse.tsx`, with a test of the mono assignment (FR-010)

## Phase 3: User Story 3 - Behavior and morph (Priority: P3)

- [x] T005 [US3] "snick" with the prey in `src/fishes/seahorse.tsx`, with tests (FR-008)
- [x] T006 [US3] The two further morphs in `src/fishes/seahorse.tsx`, with a test (FR-009)
- [x] T007 [P] [US3] Translations in `src/stories/translations/seahorse.ts`

## Phase 4: Polish

- [x] T008 Look at the frames of both behaviors, the morphs, mono, reduced motion and small sizes
- [x] T009 Every check of the skill `add-species`
- [x] T010 `pnpm run registry`, `CHANGELOG.md` and the species table of the core spec, by the integrator
