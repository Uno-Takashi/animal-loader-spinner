---
description: "Task list for 006-hermann-tortoise"
---

# Tasks: Hermann's tortoise spinner

**Input**: Design documents from `/specs/006-hermann-tortoise/` (plan.md, spec.md) and the spinner core `/specs/001-spinner-core/`

**Tests**: Test tasks are included, following Constitution VI. The look is checked with the videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a tortoise that withdraws and cautiously comes out (Priority: P1) 🎯 MVP

**Goal**: Hides → brings out the head → brings out the limbs and tail → looks around → withdraws in an instant, repeating without a break

**Independent Test**: Capture the Showcase story frozen with `--at`, and check the hidden pose, the pose with only the head partway out, the pose with everything out, and the middle of the withdrawal

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/hermann-tortoise.test.tsx`, write tests that the head comes out first, pausing partway, and the limbs and tail come out after it (FR-003, FR-004); that the withdrawal is simultaneous and takes no more than a quarter of the time it takes to come out (FR-005); that the neck moves in and out by front-to-back translation only, and the head swings only while the neck is fully out (FR-006); and that the time it is fully hidden is 15% of the cycle or less
- [x] T002 [P] [US1] In `tests/reptiles/hermann-tortoise.test.tsx`, write tests for the scute layout (5 vertebral scutes, 4 pairs of costal scutes and 25 plates on the rim, with a seam directly above the tail and none directly above the head; FR-002); that the limbs are only lines and claws, with 5 claws on each forelimb (FR-007); that the shell lies on top, does not show through and does not stretch or shrink (FR-008); and that the artwork without animation is the pose with everything out (FR-016)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/hermann-tortoise.tsx`, draw the artwork seen from directly above (tail, limbs, head and neck, the shell laid on top of them, scute seams, black markings) (FR-001, FR-002, FR-007, FR-008, FR-016)
- [x] T004 [US1] In `src/reptiles/hermann-tortoise.tsx`, write the CSS for the neck moving in and out (`rs-ht-peek`), the limbs and tail moving in and out (`rs-ht-tuck`) and looking around (`rs-ht-look`) (FR-003–FR-006, FR-011)
- [x] T005 [P] [US1] In `src/reptiles/hermann-tortoise.stories.tsx`, write the Playground, Mono and Showcase stories

**Checkpoint**: The motion repeats seamlessly every 6 seconds

## Phase 4: User Story 2 - Looks like the same species in color and in mono (Priority: P2)

**Goal**: Color with black markings on a yellow shell, and mono with paper (cut-out) seams on a single-color shell

**Independent Test**: In Showcase (color and mono × light and dark backgrounds), the shell outline, the scute layout and the in-and-out motion are visible

- [x] T006 [P] [US2] In `tests/reptiles/hermann-tortoise.test.tsx`, write tests for the color palette (FR-009) and the mono assignment (the shell, the markings and the skin are ink, the seams and the eyes are paper; FR-010)
- [x] T007 [US2] Decide the palette in `src/reptiles/hermann-tortoise.tsx` (shell, marking, seam, skin, eye) and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 4b: User Story 3 - Choose the behavior and the morph (Priority: P3)

**Goal**: Two behaviors (Retreat into the shell / Walk) can be chosen. There is one wild-type morph

**Independent Test**: With the `Behaviors` story (which lines up every behavior that can be chosen) and Showcase with `behavior:walk`, check the difference in motion

- [x] T008 [P] [US3] In `tests/reptiles/hermann-tortoise.test.tsx`, write tests for the touchdown order of the limbs and the diagonal pairs when walking, and the longer time on the ground (FR-012); that it does not withdraw when walking (FR-013); that walking motion is not mixed in when retreating (FR-014); that the wild type is the only morph (FR-015); and the handling of unknown names
- [x] T009 [US3] Write the behaviors and morphs into the metadata in `src/reptiles/hermann-tortoise.tsx`, and write the motion rules under the behavior classes (`rs-ht-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/hermann-tortoise.tsx`, add the motion of the behavior "Walk" (`rs-ht-step` with a per-limb delay, `rs-ht-yaw`, `rs-ht-steady`) (FR-012, FR-013)
- [x] T011 [P] [US3] In `src/reptiles/hermann-tortoise.stories.tsx`, add the behavior control and the `Behaviors` story (no `Morphs` story, because there is only one morph)

## Phase 5: Polish

- [x] T012 Capture Showcase frozen (`--at`) for each behavior, and check by looking at the images whether it reads as the species, whether anything that must not be drawn is present, whether anything overflows, whether it jumps at the cycle boundary, and whether the behaviors can be told apart. If something is off, fix it and capture again (3 times or more)
- [x] T013 After `pnpm run registry` (locally only; do not commit), get `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` to pass, and confirm with `pnpm run check:size` that it is 5 kB or less after compression (spinner core SC-005; 3.27 kB)
- [ ] T015 `pnpm run check:size` passes (spinner core FR-019: no other species mixed in). For now it fails, because the CSS of `leopard-gecko.tsx` remains in the bundle that imports only this species (when `${T}` is interpolated into a CSS template literal, esbuild cannot remove the unused CSS; this species' file avoids that by writing the speed multiplier directly in the CSS). `leopard-gecko.tsx` is the shared reference example, so it is not fixed here. Check after whoever integrates the branches has fixed it
- [x] T014 Capture a video and stills of Showcase, a video and stills of `Behaviors`, and a video under reduced motion (for the PR artifacts)

## Dependencies & Execution Order

- T003 → T004 → T007 → T009 → T010 (same file)
- T001, T002, T006 and T008 are in the same test file. They can be written alongside the implementation
- T005 → T011 (same file)
- T012 → T013 → T014 (last)
- T015 comes after the shared files (`src/reptiles/leopard-gecko.tsx` and the "CSS rules" in the add-species skill) have been fixed
- Registering the species (`src/species.ts` and so on) is not included in these tasks. Whoever integrates the branches does it after the species branches are merged into `main`
