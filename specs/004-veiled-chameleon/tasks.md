---
description: "Task list for 004-veiled-chameleon"
---

# Tasks: Veiled chameleon spinner

**Input**: Design documents from `/specs/004-veiled-chameleon/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks shared by every
species (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

- [x] T001 Verify the behaviors, the morphology and the morphs in the sources, and write the behavior and
      morph options, US3, the functional requirements and the sources into `specs/004-veiled-chameleon/spec.md`
      ("Pied" turned out to be another name for Translucent, so there are 2 morphs)

## Phase 3: User Story 1 - Recognizable as a chameleon by the motion of its eye and tail (Priority: P1) 🎯 MVP

**Goal**: The pupil going around, the tail loosening and coiling again, and the body rocking repeat without a
break

**Independent Test**: Freeze the Showcase story with `--at 0,1,2,3,4`, capture it, and confirm that the
direction of the pupil, how far the tail is uncoiled and the tilt of the body differ at each time, and that 0
seconds and 4 seconds are the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/reptiles/veiled-chameleon.test.tsx`, write tests that the feet are 2 bundles and
      are outside the rocking group (FR-003), that the tail is a spiral of nested segments that gets thinner
      toward the tip (FR-004), for the structure of the eye (FR-005), that only the pupil goes around with stops
      (FR-005), that the tail loosens once (FR-006), and that the body rocks around the height of the branch
      (FR-007)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/veiled-chameleon.tsx`, draw the artwork seen directly from the side (branch,
      feet, limbs, torso, head with casque, eye, mouth, 3-segment tail) (FR-001 to FR-004)
- [x] T004 [US1] In `src/reptiles/veiled-chameleon.tsx`, write the CSS for the "look around" behavior
      (`rs-vc-look`, `rs-vc-loosen`, `rs-vc-rock`) (FR-005 to FR-007, FR-011)
- [x] T005 [P] [US1] In `src/reptiles/veiled-chameleon.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Body color changes in color, and it reads as the same species in mono too (Priority: P2)

**Goal**: Color with yellow bands on green (the bands slowly shift toward blue-green and return), and mono
with cut-out bands on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T006 [P] [US2] In `tests/reptiles/veiled-chameleon.test.tsx`, write tests for the color palette (FR-008),
      that the color of the bands changes smoothly and only slightly (FR-008, FR-009), the mono assignment
      (FR-010), and that the background color is not used on the body (FR-009)
- [x] T007 [US2] Decide the palette (body, bands, bright bands, pupil, branch) and the motion of the band
      color (`rs-vc-tint`) in `src/reptiles/veiled-chameleon.tsx`, and confirm in Showcase that it is
      distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (look around / tongue strike / colour display) and 2 morphs (Normal / Translucent) can
be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T008 [P] [US3] In `tests/reptiles/veiled-chameleon.test.tsx`, write tests for the motion of each behavior
      (the speed and count of the tongue FR-013, leaning in FR-014, the bands only brightening and never darkening
      FR-015, the torso, the tail and the rocking FR-016), that the motions of other behaviors are not mixed in
      (FR-012, FR-014, FR-016), the patches and palette of the morphs (FR-017 to FR-019) and the handling of
      unknown names
- [x] T009 [US3] Write the behaviors and the morphs into the metadata in `src/reptiles/veiled-chameleon.tsx`,
      and put the motion rules under the behavior classes (`rs-vc-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/veiled-chameleon.tsx`, add the tongue (hidden by default) and the motion of
      the "tongue strike" behavior (`rs-vc-lean`, `rs-vc-shoot`, `rs-vc-tip`)
- [x] T011 [US3] In `src/reptiles/veiled-chameleon.tsx`, add the motion of the "colour display" behavior
      (`rs-vc-flare`, `rs-vc-flat`, `rs-vc-curl` and the fast `rs-vc-rock`)
- [x] T012 [US3] In `src/reptiles/veiled-chameleon.tsx`, add the patches that have lost their pigment (tip of
      the casque, jaw, lower limbs, feet) and the palette difference of the "Translucent" morph
- [x] T013 [P] [US3] In `src/reptiles/veiled-chameleon.stories.tsx`, add the behavior and morph controls and
      the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T014 Freeze Showcase, each behavior, `Behaviors` and `Morphs`, capture them, look at the images and fix
      (the width of the casque, the height of the torso and the coil of the tail in the display, the patches on
      the lower limbs of Translucent)
- [x] T015 Run `pnpm run registry` locally, and confirm with `pnpm run build && pnpm run check:size` that it
      is 5 kB or less after compression (spinner core SC-005). The generated files are not committed
- [x] T016 Capture the Showcase video and stills, the `Behaviors` video, the `Morphs` stills and a video with
      reduced motion (for the PR's artifacts)
- [ ] T017 The integrator commits the registration (the files generated by `pnpm run registry` and the species
      table in the README) after merging the species branch

## Dependencies & Execution Order

- T001 → everything else (the spec comes first)
- T003 → T004 → T007 → T009 to T012 (same file)
- T002, T006 and T008 are written before the corresponding implementation
- T014 → T015 → T016 come last. T017 is outside this species' branch
