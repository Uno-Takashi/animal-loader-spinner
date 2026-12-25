---
description: "Task list for 051-genji-firefly"
---

# Tasks: Genji firefly spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: User Story 1 - Recognizable by its light (Priority: P1) 🎯 MVP

- [x] T001 [P] [US1] Tests of the posture, the wings, the lantern and the light curve in `tests/insects/genji-firefly.test.tsx` (FR-002 to FR-006, FR-012)
- [x] T002 [US1] Metadata, artwork, light, wing beat and drift in `src/insects/genji-firefly.tsx` (FR-001 to FR-006, FR-009, FR-010, FR-012 to FR-014)
- [x] T003 [P] [US1] Stories in `src/insects/genji-firefly.stories.tsx`

## Phase 2: User Story 2 - Color and mono (Priority: P2)

- [x] T004 [US2] Palette and rim in `src/insects/genji-firefly.tsx`, with a test of the colors and the mono assignment (FR-010, FR-011)

## Phase 3: User Story 3 - Behaviors (Priority: P3)

- [x] T005 [US3] The other males in `src/insects/genji-firefly.tsx`, with a test of their timing (FR-007)
- [x] T006 [US3] The female on the leaf in `src/insects/genji-firefly.tsx`, with tests of what moves and of the legs (FR-008, FR-009)
- [x] T007 [P] [US3] Translations in `src/stories/translations/genji-firefly.ts`

## Phase 4: Polish

- [x] T008 Look at the frames of all behaviors, mono, reduced motion and small sizes
- [x] T009 Every check of the skill `add-species`
- [x] T010 `pnpm run registry`, `CHANGELOG.md` and the species table of the core spec (by the integrator)
