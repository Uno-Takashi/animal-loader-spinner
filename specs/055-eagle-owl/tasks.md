---
description: "Task list for 055-eagle-owl"
---

# Tasks: Eurasian eagle-owl spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: User Story 1 - Recognizable as an eagle-owl that calls (Priority: P1) 🎯 MVP

- [x] T001 [P] [US1] Tests of the parts, the feet and the call in `tests/birds/eagle-owl.test.tsx` (FR-002 to FR-008)
- [x] T002 [US1] Metadata, artwork and the call in `src/birds/eagle-owl.tsx` (FR-001 to FR-008, FR-013, FR-014)
- [x] T003 [P] [US1] Stories in `src/birds/eagle-owl.stories.tsx`

## Phase 2: User Story 2 - Color and mono (Priority: P2)

- [x] T004 [US2] Palette in `src/birds/eagle-owl.tsx`, with a test of the mono assignment (FR-012)

## Phase 3: User Story 3 - Behavior and morph (Priority: P3)

- [x] T005 [US3] Head turn in `src/birds/eagle-owl.tsx`, with tests of its path (FR-009)
- [x] T006 [US3] Blink in `src/birds/eagle-owl.tsx`, with tests (FR-010)
- [x] T007 [US3] The Siberian bird in `src/birds/eagle-owl.tsx`, with a test (FR-011)
- [x] T008 [P] [US3] Translations in `src/stories/translations/eagle-owl.ts`

## Phase 4: Polish

- [x] T009 Look at the frames of the three behaviors, the morphs, mono, reduced motion and small sizes
- [x] T010 Every check of the skill `add-species`
- [x] T011 `pnpm run registry`, `CHANGELOG.md` and the species table of the core spec, by the integrator
