---
description: "Task list for 036-garden-eel"
---

# Tasks: Spotted garden eel spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: Setup

- [x] T001 Open the group `fishes`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`

## Phase 2: User Story 1 - Recognizable by the way they stand and vanish (Priority: P1) 🎯 MVP

- [x] T002 [P] [US1] Tests of the parts, the outline and the retreat in `tests/fishes/garden-eel.test.tsx` (FR-001 to FR-005, FR-009)
- [x] T003 [US1] Metadata, artwork and the retreat in `src/fishes/garden-eel.tsx` (FR-001 to FR-005, FR-009, FR-011)
- [x] T004 [P] [US1] Stories in `src/fishes/garden-eel.stories.tsx`

## Phase 3: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] Palette in `src/fishes/garden-eel.tsx`, with a test of the mono assignment (FR-008)

## Phase 4: User Story 3 - Behavior and life stage (Priority: P3)

- [x] T006 [US3] Feeding in `src/fishes/garden-eel.tsx`, with tests of the sway, the lunge and the plankton (FR-006)
- [x] T007 [US3] Leaning into the current in `src/fishes/garden-eel.tsx`, with a test (FR-007)
- [x] T008 [US3] The juvenile in `src/fishes/garden-eel.tsx`, with a test (FR-010)
- [x] T009 [P] [US3] Translations in `src/stories/translations/garden-eel.ts`

## Phase 5: Polish

- [x] T010 Look at the frames of every behavior, the morphs, mono, reduced motion and small sizes
- [x] T011 `pnpm run registry` and every check of the skill `add-species`
- [x] T012 `CHANGELOG.md` and the species table of the core spec (the integrator)
