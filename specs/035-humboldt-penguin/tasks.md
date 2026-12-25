---
description: "Task list for 035-humboldt-penguin"
---

# Tasks: Humboldt penguin spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: Setup

- [x] T001 Open the group `birds`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`

## Phase 2: User Story 1 - Recognizable by its waddle (Priority: P1) 🎯 MVP

- [x] T002 [P] [US1] Tests of the parts and the waddle in `tests/birds/humboldt-penguin.test.tsx` (FR-001 to FR-006, FR-012)
- [x] T003 [US1] Metadata, artwork and the waddle in `src/birds/humboldt-penguin.tsx` (FR-001 to FR-006, FR-011, FR-012)
- [x] T004 [P] [US1] Stories in `src/birds/humboldt-penguin.stories.tsx`

## Phase 3: User Story 2 - Color and mono (Priority: P2)

- [x] T005 [US2] Palette in `src/birds/humboldt-penguin.tsx`, with a test of the mono assignment (FR-009)

## Phase 4: User Story 3 - Behavior and life stage (Priority: P3)

- [x] T006 [US3] Bray and jump in `src/birds/humboldt-penguin.tsx`, with tests of their order (FR-007, FR-008)
- [x] T007 [US3] Juvenile in `src/birds/humboldt-penguin.tsx`, with a test (FR-010)
- [x] T008 [P] [US3] Translations in `src/stories/translations/humboldt-penguin.ts`

## Phase 5: Polish

- [x] T009 Look at the frames of every behavior, the life stages, mono, reduced motion and small sizes
- [x] T010 `pnpm run registry` and every check of the skill `add-species`
- [x] T011 `CHANGELOG.md` and the species table of the core spec (by the integrator)
