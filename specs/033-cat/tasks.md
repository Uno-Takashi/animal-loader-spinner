---
description: "Task list for 033-cat"
---

# Tasks: Cat spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: Setup

- [x] T001 Open the group `mammals`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`

## Phase 2: User Story 1 - Recognizable by its ears and its raised tail (Priority: P1) 🎯 MVP

- [x] T002 [P] [US1] Tests of the parts, the pupils, the toes and the path of the tail in `tests/mammals/cat.test.tsx` (FR-001 to FR-006)
- [x] T003 [US1] Metadata, artwork and the raising of the tail in `src/mammals/cat.tsx` (FR-001 to FR-006, FR-009, FR-012)
- [x] T004 [P] [US1] Stories in `src/mammals/cat.stories.tsx`

## Phase 3: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] Palette in `src/mammals/cat.tsx`, with tests of the mono assignment and of the lines that end inside the silhouette (FR-010)

## Phase 4: User Story 3 - Behavior and morph (Priority: P3)

- [x] T006 [US3] Slow blink in `src/mammals/cat.tsx`, with tests of its order and of the lids (FR-007)
- [x] T007 [US3] Kneading in `src/mammals/cat.tsx`, with tests of the contacts and the cushion (FR-008)
- [x] T008 [US3] Morphs in `src/mammals/cat.tsx`, with tests (FR-011)
- [x] T009 [P] [US3] Translations in `src/stories/translations/cat.ts`

## Phase 5: Polish

- [x] T010 Look at the frames of all behaviors, the morphs, mono, reduced motion and small sizes
- [x] T011 `pnpm run registry` and every check of the skill `add-species`
- [x] T012 `CHANGELOG.md` and the species table of the core spec (the integrator does both)
