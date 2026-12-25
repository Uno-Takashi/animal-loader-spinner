---
description: "Task list for 023-uromastyx"
---

# Tasks: Spiny-tailed lizard spinner

**Input**: Design documents from `/specs/023-uromastyx/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared test checks (`tests/spinners/helpers.ts`) of
the spinner core (001). No additional setup.

## Phase 2: Foundational

No tasks. Nothing shared is changed.

## Phase 3: User Story 1 - Recognizable as a spiny-tailed lizard by its spiny tail and the tail lash (Priority: P1) 🎯 MVP

**Goal**: A wide lizard with a saw-toothed tail lashes that tail in two bursts per cycle, without a break at
the seam

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tail to both sides, the
whip-like delay, the straight tail in the pauses and that the tail stays inside the frame

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/spinners/uromastyx.test.tsx`, write tests that the tail is ten six-cornered
      whorls with spines on both sides plus a tip (FR-002), that the four tail segments are nested and are delayed
      more toward the tip, that the lash keyframes hold two bursts to both sides and two pauses (FR-005), that
      there are two eyes (FR-003), that the limbs are stout lines and the toes thin lines (FR-004), and that
      nothing but the lizard is drawn (FR-011)

### Implementation for User Story 1

- [x] T002 [US1] In `src/spinners/Uromastyx.tsx`, draw the artwork seen from directly above (head, eyes,
      torso, spots, limbs, ten-whorl tail in four nested segments, tail seams, joint circles) (FR-001 to FR-004,
      FR-011)
- [x] T003 [US1] In `src/spinners/Uromastyx.tsx`, write the CSS for the tail lash (`rs-um-lash`, with the
      per-segment angles and delays) and the breathing (`rs-um-breathe`) (FR-005, FR-010, FR-016)
- [x] T004 [P] [US1] In `src/spinners/Uromastyx.stories.tsx`, write the Playground, Mono and Showcase stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds and the tail stays inside the frame

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with lighter spots on red-orange, and mono with cut-out spots, tail seams and eyes on a
single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/spinners/uromastyx.test.tsx`, write tests for the color palette (the spots
      lighter and the seams darker than the body) and the mono assignment (the body and the dull shade are ink;
      the spots, the seams and the eyes are paper) (FR-012, FR-013)
- [x] T006 [US2] Decide the palette (body, spots, tail seams, eyes, dull shade) in
      `src/spinners/Uromastyx.tsx`, and confirm in Showcase that it is distinguishable on both a white and a dark
      background

## Phase 5: User Story 3 - Choose a behavior and a color form (Priority: P3)

**Goal**: 2 behaviors (tail lash / basking) and 3 color forms (Red, Yellow, Tan) can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/spinners/uromastyx.test.tsx`, write tests for the basking keyframes (dull →
      bright → dull; the spots and the seams fading in; the tail not moving; FR-007 to FR-009), that the tail lash
      does not change colors (FR-006), the palette of each morph (FR-014, FR-015) and the handling of unknown
      names
- [x] T008 [US3] Write the behaviors and the morphs into the metadata (`UROMASTYX_INFO`) in
      `src/spinners/Uromastyx.tsx`, with Japanese and English names and descriptions
- [x] T009 [US3] In `src/spinners/Uromastyx.tsx`, add the motion of the "basking" behavior (`rs-um-warm`,
      `rs-um-warm-line`, `rs-um-vivid`) and the `cool` token
- [x] T010 [US3] Add the morph differences (Yellow, Tan) to the palette in `src/spinners/Uromastyx.tsx`
- [x] T011 [P] [US3] In `src/spinners/Uromastyx.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Capture the Showcase frozen at several times for each behavior, and the `Behaviors` and `Morphs`
      stories; look at the images and fix the artwork (wider torso, thicker tail with larger spines, shorter
      limbs, joint circles, thinner seams)
- [x] T013 Run `pnpm run registry` locally, then format, lint, typecheck, test, build and `check:size`, and
      confirm that the component is 5 kB or less after compression (spinner core SC-005). Restore the generated
      files before committing
- [ ] T014 Register the species (`pnpm run registry`) and attach the videos and stills to the PR (done by the
      integrator after the species branches are merged)

## Dependencies & Execution Order

- T002 → T003 → T006 → T009 → T010 (same file)
- T001, T005 and T007 use `tests/spinners/helpers.ts` of the spinner core
- T012 comes after T003 and T009. T013 comes last; T014 is the integrator's
