---
description: "Task list for 035-humboldt-penguin"
---

# Tasks: Humboldt penguin spinner

**Input**: `plan.md` and `spec.md` in this directory, and the spinner core `/specs/001-spinner-core/`

## Phase 1: First version, facing the viewer

- [x] T001 Open the group `birds`: `src/core/groups.ts`, `package.json` (`exports`), `.storybook/preview.tsx`, `src/stories/messages/`
- [x] T002 Artwork, behaviors, juvenile, stories, tests and translations, replaced by phase 2 but for the stories

## Phase 2: Side view and hurdle (owner's request)

- [x] T003 Correct the spec and the plan: side view, `hurdle` in place of `jump`
- [x] T004 [US1] Bird, hurdle, zoo and keyframes in `src/birds/humboldt-penguin.tsx` (FR-001 to FR-009, FR-012, FR-013)
- [x] T005 [US2] Mono without scenery (FR-010)
- [x] T006 [US3] Juvenile (FR-011)
- [x] T007 [P] [US3] Texts in `src/stories/translations/humboldt-penguin.ts`
- [x] T008 Tests on the poses in `tests/birds/humboldt-penguin.test.tsx`
- [x] T009 Look at every behavior, both life stages, mono, reduced motion, 16, 24 and 32 px
- [x] T010 `pnpm run registry`, the row in the core spec, and every check of the skill `add-species`
