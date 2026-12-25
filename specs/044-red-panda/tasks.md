---
description: "Task list for 044-red-panda"
---

# Tasks: Red panda spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: User Story 1 - Recognizable standing up (Priority: P1) 🎯 MVP

- [x] T001 [P] [US1] Tests of the tail, the legs, the face and standing up in `tests/mammals/red-panda.test.tsx` (FR-001 to FR-006, FR-009)
- [x] T002 [US1] Metadata, artwork and standing up in `src/mammals/red-panda.tsx` (FR-001 to FR-006, FR-009, FR-012)
- [x] T003 [P] [US1] Stories in `src/mammals/red-panda.stories.tsx`

## Phase 2: User Story 2 - Color and mono (Priority: P2)

- [x] T004 [US2] Palette and seams in `src/mammals/red-panda.tsx`, with a test of the mono assignment (FR-010)

## Phase 3: User Story 3 - Behavior and morph (Priority: P3)

- [x] T005 [US3] Resting on a branch in `src/mammals/red-panda.tsx`, with tests (FR-007)
- [x] T006 [US3] Walking in `src/mammals/red-panda.tsx`, with tests of the order of the feet and of the ground (FR-008)
- [x] T007 [US3] The Himalayan form in `src/mammals/red-panda.tsx`, with a test (FR-011)
- [x] T008 [P] [US3] Translations in `src/stories/translations/red-panda.ts`

## Phase 4: Polish

- [x] T009 Tests of the pose at which each behavior stops under reduced motion (edge case of the spec)
- [x] T010 Look at the frames of the three behaviors, the morphs, mono, reduced motion and small sizes
- [x] T011 Every check of the skill `add-species`, with the registry generated locally
- [x] T012 `pnpm run registry`, `CHANGELOG.md` and the species table of the core spec (the integrator)
