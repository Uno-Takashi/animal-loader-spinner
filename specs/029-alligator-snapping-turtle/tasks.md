---
description: "Task list for 029-alligator-snapping-turtle"
---

# Tasks: Alligator snapping turtle spinner

**Input**: Design documents from `/specs/029-alligator-snapping-turtle/` (plan.md, spec.md) and the spinner
core `/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species
(`tests/spinners/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a turtle fishing with the lure on its tongue (Priority: P1) 🎯 MVP

**Goal**: The turtle lies still with its jaws agape, and only the lure in its mouth keeps wriggling, without
a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check that the lure takes a
different pose at each time, that nothing else changes, and that the capture one cycle later is the same
picture

### Tests for User Story 1

- [X] T001 [P] [US1] In `tests/spinners/alligatorSnappingTurtle.test.tsx`, write tests that the two ends of
  the lure wriggle half a period apart with each tip trailing its end, and that nothing but the lure moves
  (FR-008); and that the lure is a body with two ends, one toward the front and one toward the back, inside
  the open mouth and nowhere else (FR-007)
- [X] T002 [P] [US1] In `tests/spinners/alligatorSnappingTurtle.test.tsx`, write tests for the three rows of
  keels (FR-002); the large head, the hooked beak, the pointed lower jaw and the absence of teeth (FR-003);
  the single eye on the side of the head (FR-004); the long, thick tail with bumps (FR-005); the short, stout
  limbs with claws (FR-006); that nothing but the turtle is drawn (FR-013); that the shell lies on top, does
  not show through and does not stretch or shrink (FR-014); and that the artwork without animation has the
  jaws agape (FR-019)

### Implementation for User Story 1

- [X] T003 [US1] In `src/spinners/AlligatorSnappingTurtle.tsx`, draw the artwork seen from the side (limbs
  with claws, tail with bumps, neck, lower jaw with the inside of the mouth and the lure, skull with the
  hooked beak and the eye, far keels, shell, rim, near keels) (FR-001 to FR-007, FR-013, FR-014, FR-019)
- [X] T004 [US1] In `src/spinners/AlligatorSnappingTurtle.tsx`, write the CSS for the lure of the "lure"
  behavior (`rs-as-wriggle` with a delay per end and per tip, `rs-as-sway`) (FR-008, FR-017)
- [X] T005 [P] [US1] In `src/spinners/AlligatorSnappingTurtle.stories.tsx`, write the Playground, Mono and
  Showcase stories

**Checkpoint**: The motion repeats seamlessly every 2 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a dark brown shell, lighter keels, yellowish-brown skin, a dark mouth and a pink lure,
and mono with paper (cut-out) keels, rim, mouth and eye on a single-color silhouette, the lure in ink

**Independent Test**: In Showcase (color and mono × light and dark background), the spiked back, the gaping
hooked beak, the lure and its motion are visible

- [X] T006 [P] [US2] In `tests/spinners/alligatorSnappingTurtle.test.tsx`, write tests for the color palette
  (FR-015) and the mono assignment (FR-016)
- [X] T007 [US2] Decide the palette (shell, shade, keel, skin, dark, lure) in
  `src/spinners/AlligatorSnappingTurtle.tsx`, and confirm in Showcase that it is distinguishable on both a
  white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: Three behaviors (lure / snap / walk) can be chosen. There is one wild-type morph

**Independent Test**: With the `Behaviors` story (which lays out every behavior that can be chosen) and
Showcase with `behavior:snap` and `behavior:walk`, check the difference in motion

- [X] T008 [P] [US3] In `tests/spinners/alligatorSnappingTurtle.test.tsx`, write tests for the order and the
  timing of "snap" (agape, shut at least five times faster than reopened, shut for less than a quarter of the
  cycle; FR-009); that the lure is gone while the jaws are shut (FR-010); the closed-mouth pose, the diagonal
  pairing of the limbs and the half-cycle offset in "walk", with no luring and no snapping mixed in (FR-011);
  that the limbs swing like legs (FR-012); that the wild type is the only morph (FR-018); and the handling of
  unknown names
- [X] T009 [US3] Write the behaviors and the morph into the metadata in
  `src/spinners/AlligatorSnappingTurtle.tsx`, and write the motion rules under the behavior classes
  (`rs-as-b-<behavior>`)
- [X] T010 [US3] In `src/spinners/AlligatorSnappingTurtle.tsx`, add the motion of the "snap" behavior
  (`rs-as-bite`, `rs-as-nod`, `rs-as-shut`, `rs-as-hide`) (FR-009, FR-010)
- [X] T011 [US3] In `src/spinners/AlligatorSnappingTurtle.tsx`, add the pose and the motion of the "walk"
  behavior (static transforms for the head, the lower jaw, the inside of the mouth and the lure; `rs-as-step`
  with a delay per diagonal pair, `rs-as-rock`, `rs-as-drag`) (FR-010 to FR-012, FR-019)
- [X] T012 [P] [US3] In `src/spinners/AlligatorSnappingTurtle.stories.tsx`, add the behavior control and the
  `Behaviors` story (no `Morphs` story, because there is only one morph)

## Phase 5: Polish

- [X] T013 Capture Showcase frozen (`--at`) for each behavior, the `Behaviors` story, the reduced-motion pose
  and the small sizes (16–32 px), and check by looking at the images whether it reads as the species, whether
  anything that must not be drawn is present, whether anything leaves the frame, whether it jumps at the seam
  of the cycle, and whether the behaviors can be told apart. If something is off, fix it and capture again
- [X] T014 After `pnpm run registry` (locally only; do not commit), get
  `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` to pass, and
  confirm with `pnpm run check:size` that the component is 5 kB or less after compression (spinner core
  SC-005)
- [ ] T015 Capture a video and stills of Showcase, a video and stills of `Behaviors`, and a video under
  reduced motion (for the PR artifacts; done by whoever integrates the branches)

## Dependencies & Execution Order

- T003 → T004 → T007 → T009 → T010 → T011 (same file)
- T001, T002, T006 and T008 are in the same test file. They can be written alongside the implementation
- T005 → T012 (same file)
- T013 → T014 → T015 (last)
- Registering the species (`src/species.ts` and so on) is not included in these tasks. Whoever integrates the
  branches does it after the species branches are merged into `main`
