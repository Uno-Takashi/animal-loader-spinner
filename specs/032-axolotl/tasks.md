---
description: "Task list for 032-axolotl"
---

# Tasks: Axolotl spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: Setup

- [x] T001 Open the group `amphibians`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`

## Phase 2: User Story 1 - Recognizable by its gills (Priority: P1) 🎯 MVP

- [x] T002 [P] [US1] Tests of the gills, the toes and the flick in `tests/amphibians/axolotl.test.tsx` (FR-002, FR-004 to FR-006)
- [x] T003 [US1] Metadata, artwork and the gill flick in `src/amphibians/axolotl.tsx` (FR-001 to FR-006, FR-008, FR-011)
- [x] T004 [P] [US1] Stories in `src/amphibians/axolotl.stories.tsx`

## Phase 3: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] Palette in `src/amphibians/axolotl.tsx`, with a test of the mono assignment (FR-009)

## Phase 4: User Story 3 - Behavior and morph (Priority: P3)

- [x] T006 [US3] Suction feeding in `src/amphibians/axolotl.tsx`, with tests of its order (FR-007)
- [x] T007 [US3] Morphs in `src/amphibians/axolotl.tsx`, with tests (FR-010)
- [x] T008 [P] [US3] Translations in `src/stories/translations/axolotl.ts`

## Phase 5: Polish

- [x] T009 Look at the frames of both behaviors, the morphs, mono and small sizes
- [x] T010 `pnpm run registry`, `CHANGELOG.md`, the species table of the core spec, and every check of the skill `add-species`
