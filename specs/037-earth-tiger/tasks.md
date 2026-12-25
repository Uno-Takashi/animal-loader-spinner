---
description: "Task list for 037-earth-tiger"
---

# Tasks: Earth tiger spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: Setup

- [x] T001 Open the group `arachnids`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`

## Phase 2: User Story 1 - Comes out of its burrow (Priority: P1) 🎯 MVP

- [x] T002 [P] [US1] Tests of the limbs, the burrow and the feet in `tests/arachnids/earth-tiger.test.tsx` (FR-002 to FR-006, FR-009, FR-010)
- [x] T003 [US1] Metadata, artwork and `emerge` in `src/arachnids/earth-tiger.tsx` (FR-001 to FR-006, FR-009, FR-010)
- [x] T004 [P] [US1] Stories in `src/arachnids/earth-tiger.stories.tsx`

## Phase 3: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] Palette and the edge for mono in `src/arachnids/earth-tiger.tsx`, with a test of the assignment (FR-011)

## Phase 4: User Story 3 - Behavior and morph (Priority: P3)

- [x] T006 [US3] `dig` in `src/arachnids/earth-tiger.tsx`, with tests of the ball (FR-007)
- [x] T007 [US3] `walk` in `src/arachnids/earth-tiger.tsx`, with tests of the gait (FR-008)
- [x] T008 [US3] The mature male in `src/arachnids/earth-tiger.tsx`, with tests (FR-012)
- [x] T009 [P] [US3] Translations in `src/stories/translations/earth-tiger.ts`

## Phase 5: Polish

- [x] T010 Look at the frames of every behavior, the morphs, mono, reduced motion and small sizes
- [x] T011 `pnpm run registry` and every check of the skill `add-species`
- [x] T012 `CHANGELOG.md` and the species table of the core spec (by the integrator)
