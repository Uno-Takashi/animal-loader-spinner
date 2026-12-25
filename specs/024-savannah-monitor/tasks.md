---
description: "Task list for 024-savannah-monitor"
---

# Tasks: Savannah monitor spinner

**Input**: Design documents from `/specs/024-savannah-monitor/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species
(`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a monitor walking with a flicking forked tongue (Priority: P1) 🎯 MVP

**Goal**: The body bends from side to side, the diagonal limbs step together and the forked tongue flicks
twice per cycle, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the body bent to each side,
the limbs in both halves of the stride, the tongue out and the tongue in

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/savannah-monitor.test.tsx`, write tests that the front and rear halves
      turn in opposite directions and the limbs form diagonal pairs half a stride apart (FR-005), that the tongue
      is a single forked shape that is retracted by default and comes out twice per cycle (FR-006), that the tail
      is nested segments delayed more toward the tip and does not use the lash in the walk (FR-007), and that the
      toes are thin lines only (FR-004)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/savannah-monitor.tsx`, write the metadata and draw the artwork seen from
      directly above (head, eyes, tongue, front half, rear half, limbs, 5-segment tail, spots, tail rings)
      (FR-001 to FR-004, FR-011)
- [x] T003 [US1] In `src/reptiles/savannah-monitor.tsx`, write the CSS for the walk: body bend, steps and tail
      wave (`rs-sm-sway`) and the tongue flick (`rs-sm-flick`) (FR-005 to FR-007, FR-014)
- [x] T004 [P] [US1] In `src/reptiles/savannah-monitor.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The walk repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with pale spots on grey-brown and a blue tongue, and mono with cut-out spots on a single-color
silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/reptiles/savannah-monitor.test.tsx`, write tests for the color palette and the
      mono assignment (the body, the tongue and the soil are ink; the spots and the eyes are paper) (FR-012,
      FR-013)
- [x] T006 [US2] Decide the palette (body, spots, eyes, tongue, soil) in `src/reptiles/savannah-monitor.tsx`,
      and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (walk / tail lash / dig) can be chosen; the only morph is Normal

**Independent Test**: With the `Behaviors` story (which lays out every behavior), check the differences in
motion

- [x] T007 [P] [US3] In `tests/reptiles/savannah-monitor.test.tsx`, write tests for the tail lash (the whip is
      short and the holds are long, the limbs do not step, the tongue stays in; FR-008), that nothing swells
      (FR-009), for the dig (the forelimbs are half a stroke apart, the soil is hidden by default and shown only
      in the dig, the hind limbs do not step; FR-010), that there is no crest, frill or dewlap element (FR-011),
      the single morph (FR-015) and the handling of unknown names
- [x] T008 [US3] In `src/reptiles/savannah-monitor.tsx`, add the motion of the "tail lash" behavior
      (`rs-sm-lash` on the tail segments and the head)
- [x] T009 [US3] In `src/reptiles/savannah-monitor.tsx`, add the soil crumbs (hidden by default) and the motion
      of the "dig" behavior (`rs-sm-scratch`, `rs-sm-fling`, `rs-sm-nod`, and `rs-sm-sway` on the chest and the
      tail)
- [x] T010 [P] [US3] In `src/reptiles/savannah-monitor.stories.tsx`, add the behavior control and the
      `Behaviors` story (no `Morphs` story: there is one morph)

## Phase 6: Polish

- [x] T011 Capture the Showcase frozen at several times for each behavior, and the `Behaviors` story; look at
      the stills and fix the artwork and the motion (skill `add-species` §6)
- [x] T012 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [ ] T013 Register the species (`pnpm run registry`) and capture the videos for the PR (done by the
      integrator after the species branches are merged)

## Phase 7: Fix - the wave must really travel down the tail (code review, 2026-12-25)

**Goal**: The code review found that in the walk and in the dig all five tail segments swing in step. The
delays of 0.25 s per segment were written in the base rules `.rs-sm-s2` to `.rs-sm-s5`, and the `animation`
shorthand of the behavior rules (`.rs-sm-b-walk .rs-sm-sw`, `.rs-sm-b-dig .rs-sm-seg`) reset them to 0 s, so
the tail swung as one arc, against FR-007. The delays must apply, so that a wave travels from the base to the
tip. The tail lash, whose delays already sit under its behavior class, must not change

**Independent Test**: In headless Chromium, the computed `animation-delay` of the tail segments is
0 / -1.75 / -1.5 / -1.25 / -1 s in the walk and in the dig (it was 0 s for all five). Freeze the Showcase at
0, 0.5, 1 and 1.5 seconds before and after: the tail is an S-shaped wave where it was one arc or a straight
line; the stills at 0 s and at the end of the cycle are equal; the stills of the tail lash are unchanged

- [x] T014 Update `spec.md` (FR-007: each part turns later than the part nearer the base; FR-010: the tail of
      the dig carries the same wave) and `plan.md` (where a delay is written so that it applies; the angles of
      the tail wave are ±5–7°, not ±4–7°) before the code
- [x] T015 [US1] In `src/reptiles/savannah-monitor.tsx`, take `animation-delay` out of the base rules
      `.rs-sm-s2` to `.rs-sm-s5` and write the four delays in rules under `rs-sm-b-walk` and `rs-sm-b-dig`, after
      both rules that start `rs-sm-sway` on the tail (FR-007, FR-010)
- [x] T016 [P] [US1] In `tests/reptiles/savannah-monitor.test.tsx`, make the FR-007 test resolve which
      declaration wins the cascade for each tail segment (the `animation` shorthand resets the delay) in the walk
      and in the dig, so that it fails when a delay is written where it cannot apply; check the tail lash
      (FR-008) the same way
- [x] T017 Check the computed delays in headless Chromium, capture the walk, the dig and the tail lash at the
      same times before and after (`--at`), the seam of each cycle and reduced motion, and look at the stills

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 (same file)
- T001, T005, T007 (same file) can be written alongside the implementation
- T011 comes after T003, T008 and T009. T012 comes last; T013 is left to the integrator
- T014 → T015; T016 can be written alongside T015 (it fails without it); T017 comes after both
