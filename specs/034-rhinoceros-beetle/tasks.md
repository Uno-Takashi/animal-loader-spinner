---
description: "Task list for 034-rhinoceros-beetle"
---

# Tasks: Japanese rhinoceros beetle spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: Setup

- [x] T001 Open the group `insects`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`

## Phase 2: User Story 1 - Recognizable by its horn (Priority: P1) 🎯 MVP

- [x] T002 [P] [US1] Tests of the horns, the legs, the feet and the pry in `tests/insects/rhinoceros-beetle.test.tsx` (FR-002 to FR-006, FR-009)
- [x] T003 [US1] Metadata, artwork, jointed legs and the horn pry in `src/insects/rhinoceros-beetle.tsx` (FR-001 to FR-006, FR-009, FR-012, FR-013)
- [x] T004 [P] [US1] Stories in `src/insects/rhinoceros-beetle.stories.tsx`

## Phase 3: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] Palette in `src/insects/rhinoceros-beetle.tsx`, with a test of the mono assignment (FR-010, FR-014)

## Phase 4: User Story 3 - Behavior and morph (Priority: P3)

- [x] T006 [US3] Sap feeding in `src/insects/rhinoceros-beetle.tsx`, with tests (FR-007)
- [x] T007 [US3] Wing spread in `src/insects/rhinoceros-beetle.tsx`, with tests of its order (FR-008)
- [x] T008 [US3] Morphs in `src/insects/rhinoceros-beetle.tsx`, with tests (FR-011)
- [x] T009 [P] [US3] Translations in `src/stories/translations/rhinoceros-beetle.ts`

## Phase 5: Polish

- [x] T010 Look at the frames of all behaviors, the morphs, mono, reduced motion and small sizes
- [x] T011 `pnpm run registry` and every check of the skill `add-species`
- [x] T012 `CHANGELOG.md` and the species table of the core spec (done by the integrator)
