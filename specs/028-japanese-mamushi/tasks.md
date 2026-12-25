---
description: "Task list for 028-japanese-mamushi"
---

# Tasks: Japanese mamushi spinner

**Input**: Design documents from `/specs/028-japanese-mamushi/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared test helpers of the spinner core (001). No
additional setup.

## Phase 2: Foundational

Nothing to add: `tests/helpers.ts` already checks the conventions every species follows.

## Phase 3: User Story 1 - Recognizable as a mamushi by its coil, its head and its vibrating tail (Priority: P1) 🎯 MVP

**Goal**: A stout coiled snake with a wedge-shaped head whose tail vibrates in bursts while the head and neck
rear, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tail at rest and in a
burst, the reared head, and the seam of the cycle

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/japanese-mamushi.test.tsx`, write tests that the body is one folded
      line with the neck under it and the head over it (FR-001), that the body is stout and the tail short, thin
      and pointed (FR-002), that the head is a wedge deeper than the neck (FR-003), that the pupil is a vertical
      slit in an eye nothing covers (FR-004), that there is one pit and a stripe behind the eye (FR-005), that the
      blotches have a rim, a middle and a center spot (FR-006), that the tail shakes in two bursts per cycle while
      the head and neck rear (FR-007, FR-008), and that nothing that must not be drawn is there (FR-011)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/japanese-mamushi.tsx`, write the metadata (`JAPANESE_MAMUSHI_INFO`) and draw
      the artwork seen from the side (tail, neck, coil with blotches, head with eye, pupil, pit and stripe)
      (FR-001 to FR-006, FR-011)
- [x] T003 [US1] In `src/reptiles/japanese-mamushi.tsx`, write the CSS for the tail vibration (`rs-jm-buzz`)
      and the rearing of the head and neck (`rs-jm-rear`) (FR-007, FR-008, FR-017)
- [x] T004 [P] [US1] In `src/reptiles/japanese-mamushi.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color in browns with dark-rimmed blotches, and mono with the rims, the stripe and the eye cut out of
a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline, the blotches and
the motion are visible

- [x] T005 [P] [US2] In `tests/reptiles/japanese-mamushi.test.tsx`, write tests for the color palette and the
      mono assignment (FR-012, FR-013)
- [x] T006 [US2] Decide the palette (body, blotch, core, eye, tongue, leaf) in
      `src/reptiles/japanese-mamushi.tsx`, and confirm in Showcase that it is distinguishable on both a white and a
      dark background

## Phase 5: User Story 3 - Choose a behavior and a color variation (Priority: P3)

**Goal**: 3 behaviors (vibrate the tail / tongue flick / ambush among fallen leaves) and 3 color variations
can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/reptiles/japanese-mamushi.test.tsx`, write tests for the motion of each
      behavior (tongue in and out and head tilt, FR-009; low head, leaves and breathing, FR-010), that the
      behaviors share no motion, the palette of each morph (FR-014, FR-015), that a morph changes only colors
      (FR-016) and the handling of unknown names
- [x] T008 [US3] In `src/reptiles/japanese-mamushi.tsx`, add the tongue (hidden by default) and the motion of
      the "tongue flick" behavior (`rs-jm-flick`, `rs-jm-nod`)
- [x] T009 [US3] In `src/reptiles/japanese-mamushi.tsx`, add the leaves and the line under the jaw (hidden by
      default) and the "ambush" behavior (static low head, `rs-jm-breathe`, `rs-jm-fall`)
- [x] T010 [US3] Add the color differences (Red, Melanistic) to the palette in
      `src/reptiles/japanese-mamushi.tsx`
- [x] T011 [P] [US3] In `src/reptiles/japanese-mamushi.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Capture the Showcase frozen at several times for each behavior, and the `Behaviors` and `Morphs`
      stories; look at the images and fix what does not read as the species
- [x] T013 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that the component is
      5 kB or less after compression (spinner core SC-005), then restore the generated files
- [ ] T014 Register the species (`pnpm run registry`) and attach the Showcase video and stills and a
      reduced-motion video to the PR (done by the integrator after the species branch is merged)

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 → T010 (same file)
- T001, T005, T007 can be written alongside (the test file)
- T012 and T013 come after the implementation; T014 comes last
