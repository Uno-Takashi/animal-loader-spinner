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

- [X] T001 Write the checks for the conventions every species follows in `tests/spinners/helpers.ts` (prefix,
  speed multiplier, periods are divisors of one cycle, one cycle is 2–6 seconds)

## Phase 3: User Story 1 - Recognizable as a leopard gecko by its tail motion and blink (Priority: P1) 🎯 MVP

**Goal**: The tail wave, the blink and the tail-tip rattle repeat without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tail wave, the closed
eyes and the tail-tip rattle

### Tests for User Story 1

- [X] T002 [P] [US1] In `tests/spinners/leopardGecko.test.tsx`, write tests that the tail segments are nested
  and are delayed more toward the tip (FR-005), that there are 2 eyelids and they close only once per cycle
  (FR-006), that the tail-tip rattle happens only near the end of the cycle (FR-007), and that the toes are
  thin lines only (FR-004)

### Implementation for User Story 1

- [X] T003 [US1] In `src/spinners/LeopardGecko.tsx`, draw the artwork seen from directly above (head, eyes,
  torso, limbs, 5-segment tail, spots) (FR-001 to FR-004, FR-008)
- [X] T004 [US1] In `src/spinners/LeopardGecko.tsx`, write the CSS for the tail wave (`rs-lg-wag`), the
  tail-tip rattle (`rs-lg-rattle`), the blink (`rs-lg-blink`) and the breathing (`rs-lg-breathe`) (FR-005 to
  FR-007, FR-011)
- [X] T005 [P] [US1] In `src/spinners/LeopardGecko.stories.tsx`, write the Playground, Mono and Showcase
  stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with dark spots on yellow, and mono with cut-out spots on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [X] T006 [P] [US2] In `tests/spinners/leopardGecko.test.tsx`, write tests for the color palette and the mono
  assignment (the body and the tail are ink; the spots and the eyes are paper) (FR-009, FR-010)
- [X] T007 [US2] Decide the palette (body, tail, spots, eyes) in `src/spinners/LeopardGecko.tsx`, and confirm
  in Showcase that it is distinguishable on both a white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 2 behaviors (tail wave / tongue flick) and 6 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [X] T011 [P] [US3] In `tests/spinners/leopardGecko.test.tsx`, write tests for the motion of each behavior
  (tongue in and out, tail sway; FR-012, FR-013), the palette of each morph, the Blizzard pattern (FR-014),
  the Albino colors (FR-015) and the handling of unknown names
- [X] T012 [US3] Write the behaviors and the morphs into the metadata in `src/spinners/LeopardGecko.tsx`, and
  move the motion rules under the behavior classes (`rs-lg-b-<behavior>`)
- [X] T013 [US3] In `src/spinners/LeopardGecko.tsx`, add the tongue (hidden by default) and the motion of the
  "tongue flick" behavior (`rs-lg-flick`, `rs-lg-nod`, `rs-lg-sway`)
- [X] T014 [US3] Add the morph differences (Albino, Mack Snow, Blizzard, Tangerine, Black Night) to the
  palette in `src/spinners/LeopardGecko.tsx`
- [X] T015 [P] [US3] In `src/spinners/LeopardGecko.stories.tsx`, add the behavior and morph controls and the
  `Behaviors` and `Morphs` stories

## Phase 5: Polish

- [X] T008 Add the species metadata to `src/species.ts`, the lookup table entry to
  `src/spinners/ReptileSpinner.tsx` and the export to `src/index.ts` (together with T042–T044 of the spinner
  core 001)
- [X] T009 Confirm with `pnpm run build && pnpm run check:size` that it is 5 kB or less after compression
  (spinner core SC-005)
- [X] T010 Capture the Showcase video and stills and a video with reduced motion, and upload them to the PR's
  artifacts

## Dependencies & Execution Order

- T001 → T002, T006 (the tests use the checks)
- T003 → T004 → T007 (same file)
- T008 comes after T003. T009 and T010 come last
