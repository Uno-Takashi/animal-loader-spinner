---
description: "Task list for 019-japanese-pond-turtle"
---

# Tasks: Japanese pond turtle spinner

**Input**: Design documents from `/specs/019-japanese-pond-turtle/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species
(`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a waterside turtle basking with its neck and limbs stretched out (Priority: P1) 🎯 MVP

**Goal**: Drawn back → the neck stretches out → the limbs stretch out one at a time → the webbing spreads →
holds → slowly draws back, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the drawn-back pose, the
pose with only the neck out, the pose with some limbs out, the fully stretched pose, and the middle of the
drawing back

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/japanese-pond-turtle.test.tsx`, write tests that the neck stretches out
      first, the limbs follow one at a time, the webbing spreads after the limb is out, and the pose is held
      (FR-008); that the head and the feet are never hidden completely and drawing back takes at least half as
      long as stretching out (FR-009); that the neck moves by front-to-back translation only (FR-010); and that
      the time with everything drawn back is 10% of the cycle or less
- [x] T002 [P] [US1] In `tests/reptiles/japanese-pond-turtle.test.tsx`, write tests for the serrated rear edge
      with five teeth on each side and a notch above the tail (FR-002); the scute layout and the single keel
      (FR-003); the slender limbs and the feet webbed to the toe tips (FR-004); the thin, long tail (FR-005);
      that the head carries only the eyes (FR-006); that the shell lies on top, does not show through and does
      not stretch or shrink (FR-007); and that the artwork without animation is the fully stretched pose (FR-018)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/japanese-pond-turtle.tsx`, draw the artwork seen from directly above (tail,
      limbs with webbed feet and claws, head and neck, the shell laid on top of them, scute seams, keel) (FR-001
      to FR-007, FR-018)
- [x] T004 [US1] In `src/reptiles/japanese-pond-turtle.tsx`, write the CSS for the neck (`rs-jp-crane`), the
      limbs (`rs-jp-reach`, with a per-limb delay) and the webbing (`rs-jp-fan`) of the "bask" behavior (FR-008
      to FR-010, FR-016)
- [x] T005 [P] [US1] In `src/reptiles/japanese-pond-turtle.stories.tsx`, write the Playground, Mono and
      Showcase stories

**Checkpoint**: The motion repeats seamlessly every 6 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a yellowish-brown shell and head and darker brown limbs and tail, and mono with paper
(cut-out) seams, keel and eyes on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the serrated rear edge of the
shell, the webbed feet and the motion are visible

- [x] T006 [P] [US2] In `tests/reptiles/japanese-pond-turtle.test.tsx`, write tests for the color palette
      (FR-014) and the mono assignment (the shell, the head and the skin are ink; the seams, the keel and the
      eyes are paper; FR-015)
- [x] T007 [US2] Decide the palette (shell, seam, head, skin, eye) in `src/reptiles/japanese-pond-turtle.tsx`,
      and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: Two behaviors (bask / swim) can be chosen. There is one wild-type morph

**Independent Test**: With the `Behaviors` story (which lays out every behavior that can be chosen) and
Showcase with `behavior:swim`, check the difference in motion

- [x] T008 [P] [US3] In `tests/reptiles/japanese-pond-turtle.test.tsx`, write tests for the diagonal pairing of
      the limbs and the half-cycle offset between the pairs when swimming (FR-011); the webbing spread on the
      backward stroke and folded on the return (FR-012); that nothing is drawn back when swimming and that no
      swimming motion is mixed into basking (FR-013); that the wild type is the only morph (FR-017); and the
      handling of unknown names
- [x] T009 [US3] Write the behaviors and the morph into the metadata in
      `src/reptiles/japanese-pond-turtle.tsx`, and write the motion rules under the behavior classes
      (`rs-jp-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/japanese-pond-turtle.tsx`, add the motion of the "swim" behavior
      (`rs-jp-row` and `rs-jp-feather` with a per-limb delay, `rs-jp-yaw`, `rs-jp-sway`) (FR-011 to FR-013)
- [x] T011 [P] [US3] In `src/reptiles/japanese-pond-turtle.stories.tsx`, add the behavior control and the
      `Behaviors` story (no `Morphs` story, because there is only one morph)

## Phase 5: Polish

- [x] T012 Capture Showcase frozen (`--at`) for each behavior, and check by looking at the images whether it
      reads as the species, whether anything that must not be drawn is present, whether anything leaves the
      frame, whether it jumps at the seam of the cycle, and whether the behaviors can be told apart. If something
      is off, fix it and capture again
- [x] T013 After `pnpm run registry` (locally only; do not commit), get
      `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` to pass, and
      confirm with `pnpm run check:size` that the component is 5 kB or less after compression (spinner core
      SC-005)
- [ ] T014 Capture a video and stills of Showcase, a video and stills of `Behaviors`, and a video under
      reduced motion (for the PR artifacts; done by whoever integrates the branches)

## Dependencies & Execution Order

- T003 → T004 → T007 → T009 → T010 (same file)
- T001, T002, T006 and T008 are in the same test file. They can be written alongside the implementation
- T005 → T011 (same file)
- T012 → T013 → T014 (last)
- Registering the species (`src/species.ts` and so on) is not included in these tasks. Whoever integrates the
  branches does it after the species branches are merged into `main`
