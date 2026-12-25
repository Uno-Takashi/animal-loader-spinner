---
description: "Task list for 002-leopard-gecko"
---

# Tasks: Leopard gecko spinner

**Input**: Design documents from `/specs/002-leopard-gecko/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001). No additional setup.

## Phase 2: Foundational

- [x] T001 Write the checks for the conventions every species follows in `tests/spinners/helpers.ts` (prefix,
      speed multiplier, periods are divisors of one cycle, one cycle is 2–6 seconds)

## Phase 3: User Story 1 - Recognizable as a leopard gecko by its tail motion and blink (Priority: P1) 🎯 MVP

**Goal**: The tail wave, the blink and the tail-tip rattle repeat without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tail wave, the closed
eyes and the tail-tip rattle

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/spinners/leopardGecko.test.tsx`, write tests that the tail segments are nested
      and are delayed more toward the tip (FR-005), that there are 2 eyelids and they close only once per cycle
      (FR-006), that the tail-tip rattle happens only near the end of the cycle (FR-007), and that the toes are
      thin lines only (FR-004)

### Implementation for User Story 1

- [x] T003 [US1] In `src/spinners/LeopardGecko.tsx`, draw the artwork seen from directly above (head, eyes,
      torso, limbs, 5-segment tail, spots) (FR-001 to FR-004, FR-008)
- [x] T004 [US1] In `src/spinners/LeopardGecko.tsx`, write the CSS for the tail wave (`rs-lg-wag`), the
      tail-tip rattle (`rs-lg-rattle`), the blink (`rs-lg-blink`) and the breathing (`rs-lg-breathe`) (FR-005 to
      FR-007, FR-011)
- [x] T005 [P] [US1] In `src/spinners/LeopardGecko.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with dark spots on yellow, and mono with cut-out spots on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T006 [P] [US2] In `tests/spinners/leopardGecko.test.tsx`, write tests for the color palette and the mono
      assignment (the body and the tail are ink; the spots and the eyes are paper) (FR-009, FR-010)
- [x] T007 [US2] Decide the palette (body, tail, spots, eyes) in `src/spinners/LeopardGecko.tsx`, and confirm
      in Showcase that it is distinguishable on both a white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 2 behaviors (tail wave / tongue flick) and 6 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T011 [P] [US3] In `tests/spinners/leopardGecko.test.tsx`, write tests for the motion of each behavior
      (tongue in and out, tail sway; FR-012, FR-013), the palette of each morph, the Blizzard pattern (FR-014),
      the Albino colors (FR-015) and the handling of unknown names
- [x] T012 [US3] Write the behaviors and the morphs into the metadata in `src/spinners/LeopardGecko.tsx`, and
      move the motion rules under the behavior classes (`rs-lg-b-<behavior>`)
- [x] T013 [US3] In `src/spinners/LeopardGecko.tsx`, add the tongue (hidden by default) and the motion of the
      "tongue flick" behavior (`rs-lg-flick`, `rs-lg-nod`, `rs-lg-sway`)
- [x] T014 [US3] Add the morph differences (Albino, Mack Snow, Blizzard, Tangerine, Black Night) to the
      palette in `src/spinners/LeopardGecko.tsx`
- [x] T015 [P] [US3] In `src/spinners/LeopardGecko.stories.tsx`, add the behavior and morph controls and the
      `Behaviors` and `Morphs` stories

## Phase 5: Polish

- [x] T008 Add the species metadata to `src/species.ts`, the lookup table entry to
      `src/spinners/ReptileSpinner.tsx` and the export to `src/index.ts` (together with T042–T044 of the spinner
      core 001)
- [x] T009 Confirm with `pnpm run build && pnpm run check:size` that it is 5 kB or less after compression
      (spinner core SC-005)
- [x] T010 Capture the Showcase video and stills and a video with reduced motion, and upload them to the PR's
      artifacts

## Phase 6: Fix - the blink leaves nothing dark around a closed eye (owner feedback on the published catalog)

**Goal**: The blink reads as eyelids closing over the eye and opening again; while the eyes are closed nothing
in the eye's color is visible and the closed line is not black (FR-006, FR-017, FR-018)

**Independent Test**: Freeze the Showcase with `--at 1.78,1.9,2.02` (just before, at and just after the closed
moment), also enlarged, in both behaviors and in the Albino, Blizzard and Black Night morphs

- [x] T016 [US1] Capture the blink as published and write down what is wrong: the eyelid was a body-colored
      ellipse that grew from the middle of the eye, so the dark eye showed as two crescents either side of it; the
      closed line used the spot color (near black); and at the display size a faint dark ring stayed around the
      closed lid
- [x] T017 [US1] In `specs/002-leopard-gecko/`, write the new requirements (FR-006 amended, FR-017, FR-018,
      SC-007, the acceptance scenarios and the assumptions) and the artwork, motion and morph tables of the plan
- [x] T018 [US1] In `src/spinners/LeopardGecko.tsx`, remove the eyelid cover; animate the eye ellipses
      themselves with `rs-lg-blink` (`scaleX` 1 → 0 → 1 about each eye's center); draw the lid line under each eye
      in a new `lid` palette token (a shade of each morph's body; ink in mono)
- [x] T019 [P] [US1] In `tests/spinners/leopardGecko.test.tsx`, rewrite the FR-006 test for the new blink and
      add tests for FR-017 (nothing is drawn over the eyes; the eye color is used by the two eyes only) and FR-018
      (the lid line's color per morph is not near black and is neither the spot nor the eye color; ink in mono)
- [x] T020 Capture the same moments again, the other behavior, the `Behaviors` and `Morphs` stories, reduced
      motion and the seam of the cycle, and compare with the captures of T016

## Dependencies & Execution Order

- T001 → T002, T006 (the tests use the checks)
- T003 → T004 → T007 (same file)
- T008 comes after T003. T009 and T010 come last
- T016 → T017 → T018 → T019 → T020 (the fix; spec first)
