---
description: "Task list for 030-water-monitor"
---

# Tasks: Asian water monitor spinner

**Input**: Design documents from `/specs/030-water-monitor/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared convention checks
(`tests/helpers.ts`) of the spinner core (001). No additional setup.

## Phase 2: Foundational

Nothing to add: the checks for the conventions every species follows already exist.

## Phase 3: User Story 1 - Recognizable as a water monitor by the way it swims (Priority: P1) 🎯 MVP

**Goal**: The tail wave repeats without a break while the limbs stay tucked against the body

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tail wave, the tucked
limbs and the seam of the cycle

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/water-monitor.test.tsx`, write tests that the whole artwork is turned
      45° by one group (FR-001), that the tail is 6 nested, tapering segments that take up at least half of the
      length (FR-002), that the toes are thin lines only and nothing else is filled but the trunk, the head and
      the eyes (FR-004), that the tail segments are delayed more toward the tip (FR-005), that the tucked limbs
      replace the spread ones and no limb is animated (FR-006), that the head and trunk sway by 2° at most
      (FR-007), and that the tongue has no motion in this behavior (FR-010)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/water-monitor.tsx`, draw the artwork seen from directly above and turned onto
      the diagonal (head, eyes, neck and trunk, ocelli, 6-segment tail with bands, the tucked limbs) (FR-001 to
      FR-004)
- [x] T003 [US1] In `src/reptiles/water-monitor.tsx`, write the CSS for the tail wave (`rs-wm-wag`), the slight
      sway of the head and trunk (`rs-wm-bend`) and the static swap of the limb sets (FR-005 to FR-007, FR-015)
- [x] T004 [P] [US1] In `src/reptiles/water-monitor.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 2 seconds and stays inside the frame

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with yellow ocelli and tail bands on dark olive-brown, and mono with the same marks cut out of
a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/reptiles/water-monitor.test.tsx`, write tests for the color palette, the rows of
      ocelli and the tail bands (FR-012), and the mono assignment (the body and the tongue are ink; the spots and
      the eyes are paper) (FR-013)
- [x] T006 [US2] Decide the palette (body, spots, eyes, tongue) in `src/reptiles/water-monitor.tsx`, and
      confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (swimming / tongue-flicking walk / tail lash) and 2 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/reptiles/water-monitor.test.tsx`, write tests for the stepping in diagonal pairs
      and the gentle tail sway (FR-008), the forked tongue and its two flicks (FR-009), the draw, the quick strike
      and the return of the tail lash with planted limbs and no tongue (FR-010, FR-011), the Black Dragon palette
      (FR-014), that morphs add no CSS rules (FR-016) and the handling of unknown names
- [x] T008 [US3] Write the behaviors and the morphs into the metadata in `src/reptiles/water-monitor.tsx`, with
      Japanese and English names and descriptions
- [x] T009 [US3] In `src/reptiles/water-monitor.tsx`, add the spread limbs, the forked tongue (hidden by
      default) and the motion of the "tongue-flicking walk" behavior (`rs-wm-step`, `rs-wm-sway`, `rs-wm-flick`)
- [x] T010 [US3] In `src/reptiles/water-monitor.tsx`, add the motion of the "tail lash" behavior
      (`rs-wm-lash`, `rs-wm-brace`), with angles that keep the tail inside the frame (FR-017)
- [x] T011 [US3] Add the Black Dragon palette difference in `src/reptiles/water-monitor.tsx`
- [x] T012 [P] [US3] In `src/reptiles/water-monitor.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T013 Capture the Showcase frozen at several times for each behavior, the `Behaviors` and `Morphs`
      stories, small sizes and reduced motion; look at the images and fix the artwork (the tucked limbs, the
      width of the tail bands, the swing angles) (FR-017, SC-002, SC-004)
- [x] T014 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [ ] T015 Register the species (`pnpm run registry`) and upload the Showcase video and stills and a video
      with reduced motion to the PR's artifacts (done by the integrator after the merge)

## Dependencies & Execution Order

- T002 → T003 → T006 (same file)
- T008 → T009 → T010 → T011 (same file)
- T001, T005 and T007 can be written in parallel with the implementation (a different file)
- T013 comes after T012. T014 and T015 come last
