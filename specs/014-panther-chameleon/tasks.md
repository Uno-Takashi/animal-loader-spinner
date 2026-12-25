---
description: "Task list for 014-panther-chameleon"
---

# Tasks: Panther chameleon spinner

**Input**: Design documents from `/specs/014-panther-chameleon/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks shared by every
species (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

- [x] T001 Verify the behaviors, the morphology and the locales in the sources, and write the behavior and
      morph options, the user stories, the functional requirements and the sources into
      `specs/014-panther-chameleon/spec.md` (the locales are localities, not breeds; darkening is left out)

## Phase 3: User Story 1 - Recognizable as a panther chameleon by its tongue strike and its low-crested head (Priority: P1) 🎯 MVP

**Goal**: The eye searches and locks forward, the body leans in, the tongue shoots out and is reeled back,
without a break

**Independent Test**: Freeze the Showcase story with `--at 0,1.2,2.6,2.9,4`, capture it, and confirm that the
pupil points elsewhere at 1.2 seconds, that the body leans and the tongue is out at 2.6 seconds, and that 0
seconds and 4 seconds are the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/reptiles/panther-chameleon.test.tsx`, write tests for the low crest and the
      snout ridge (FR-002), the bars and the side stripe (FR-003), the feet in 2 bundles outside the rocking group
      (FR-004), the connected, tapering tail (FR-005), the structure of the eye (FR-006), the pupil searching and
      then staying forward (FR-007), the lean and the speed and count of the tongue (FR-008), and that no color
      or inflation motion is mixed in (FR-009)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/panther-chameleon.tsx`, draw the artwork seen directly from the side (branch,
      feet, limbs, torso with bars, head with a low casque and a snout ridge, side stripe, eye, mouth, tail,
      hidden tongue) (FR-001 to FR-006)
- [x] T004 [US1] In `src/reptiles/panther-chameleon.tsx`, write the CSS for the "tongue strike" behavior
      (`rs-pc-seek`, `rs-pc-lean`, `rs-pc-shoot`, `rs-pc-tip`) (FR-007 to FR-009, FR-016)
- [x] T005 [P] [US1] In `src/reptiles/panther-chameleon.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with blue bars and a whitish stripe on red, and mono with cut-out bars, stripe and eye on a
single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T006 [P] [US2] In `tests/reptiles/panther-chameleon.test.tsx`, write tests for the default palette
      (FR-014), the mono assignment (FR-015), and that the background color is not used on the body (FR-013)
- [x] T007 [US2] Decide the palette (body, bars, stripe, excited body and bar colors, pupil, branch, tongue) in
      `src/reptiles/panther-chameleon.tsx`, and confirm in Showcase that it is distinguishable on both a white and
      a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (tongue strike / excited colours / sway and scan) and 5 locales can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T008 [P] [US3] In `tests/reptiles/panther-chameleon.test.tsx`, write tests for the color change (only
      toward lighter colors, FR-010, FR-014), the inflation and the absence of other motion (FR-011), the rocking
      and the scanning pupil (FR-012), the palettes of the locales and that morphs change nothing else (FR-017),
      and the handling of unknown names
- [x] T009 [US3] Write the behaviors and the morphs into the metadata in `src/reptiles/panther-chameleon.tsx`,
      and put the motion rules under the behavior classes (`rs-pc-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/panther-chameleon.tsx`, add the motion of the "excited colours" behavior
      (`rs-pc-fill`, `rs-pc-line`, `rs-pc-pale`, `rs-pc-puff`)
- [x] T011 [US3] In `src/reptiles/panther-chameleon.tsx`, add the motion of the "sway and scan" behavior
      (`rs-pc-rock`, `rs-pc-scan`)
- [x] T012 [US3] In `src/reptiles/panther-chameleon.tsx`, add the palette differences of the locales (Nosy Be,
      Ambanja, Sambava, Tamatave)
- [x] T013 [P] [US3] In `src/reptiles/panther-chameleon.stories.tsx`, add the behavior and morph controls and
      the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T014 Freeze Showcase, each behavior, `Behaviors` and `Morphs`, capture them, look at the images and fix
      (the bars stop short of the stripe so that mono does not read as a grid, a longer snout ridge with a notch,
      the torso inflates around its middle so that the back stays below the casque, a wider rocking angle)
- [x] T015 Run `pnpm run registry` locally, and confirm with `pnpm run build && pnpm run check:size` that it
      is 5 kB or less after compression (spinner core SC-005). The generated files are not committed
- [ ] T016 Capture the Showcase video and stills, the `Behaviors` video, the `Morphs` stills and a video with
      reduced motion (for the PR's artifacts; done by the integrator)
- [ ] T017 The integrator commits the registration (the files generated by `pnpm run registry` and the species
      table in the README) after merging the species branch

## Dependencies & Execution Order

- T001 → everything else (the spec comes first)
- T003 → T004 → T007 → T009 to T012 (same file)
- T002, T006 and T008 are written before the corresponding implementation
- T014 → T015 → T016 come last. T017 is outside this species' branch
