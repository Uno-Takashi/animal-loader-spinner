---
description: "Task list for 026-saltwater-crocodile"
---

# Tasks: Saltwater crocodile spinner

**Input**: Design documents from `/specs/026-saltwater-crocodile/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared convention checks
(`tests/spinners/helpers.ts`) of the spinner core (001). No additional setup.

## Phase 2: Foundational

Nothing to add: the checks for the conventions every species follows already exist.

## Phase 3: User Story 1 - Recognizable as a crocodile by its death roll (Priority: P1) 🎯 MVP

**Goal**: The limbs tuck, the body bends into a shallow C, turns three times around its own long axis and
straightens, without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tucked limbs, the
belly-toward-viewer, belly-up and back-toward-viewer views and the seam of the cycle

### Tests for User Story 1

- [X] T001 [P] [US1] In `tests/spinners/saltwaterCrocodile.test.tsx`, write tests that the eye is on the top
  of the head with a ridge in front of it (FR-002), that upper and lower teeth both show and one lower tooth
  is the largest (FR-003), that the back has low scutes, the tail a taller crest and the neck none (FR-004),
  that the tail is 3 nested banded segments (FR-005), that there are four limbs with heavier hind limbs
  (FR-006), that the limbs are tucked and the head and tail bent before the first turn until the last has
  ended (FR-007), that all five parts flip together three times with the belly view and the back view in the
  right order (FR-008), and that the mouth stays shut with no water (FR-009)

### Implementation for User Story 1

- [X] T002 [US1] In `src/spinners/SaltwaterCrocodile.tsx`, draw the artwork seen from directly side-on (torso
  with scutes and limbs, neck and lower jaw, top of the head with the eye and the upper jaw, teeth, 3-segment
  tail with crest and bands) (FR-001 to FR-006, FR-015)
- [X] T003 [US1] In `src/spinners/SaltwaterCrocodile.tsx`, add the core, the belly view and the back view of
  each part, and write the CSS of the death roll (`rs-sc-tuck`, `rs-sc-arch`, `rs-sc-curl`, `rs-sc-roll`,
  `rs-sc-show`, `rs-sc-back`, `rs-sc-solid`, `rs-sc-dip`) (FR-007 to FR-009, FR-018)
- [X] T004 [P] [US1] In `src/spinners/SaltwaterCrocodile.stories.tsx`, write the Playground, Mono and Showcase
  stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a greenish-drab body, a pale yellow underside and dark markings, and mono with the eye,
the lines of the mouth and the ridge, and the markings cut out of a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [X] T005 [P] [US2] In `tests/spinners/saltwaterCrocodile.test.tsx`, write tests for the color palette and
  the mono assignment (the body, the underside and the water are ink; the eye and the markings are paper)
  (FR-016, FR-017) and for the single morph (FR-019)
- [X] T006 [US2] Decide the palette (body, belly, band, eye, water) in `src/spinners/SaltwaterCrocodile.tsx`,
  and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior (Priority: P3)

**Goal**: 3 behaviors (death roll / low float / mouth gaping) can be chosen

**Independent Test**: With the `Behaviors` story (which lays out everything that can be chosen), check the
differences in motion

- [X] T007 [P] [US3] In `tests/spinners/saltwaterCrocodile.test.tsx`, write tests for the low float (the water
  appears, the body hangs tail-down and the head is turned back by the same angle, it stays sunk for at least
  half of the cycle, nothing spins, opens or paddles: FR-010, FR-011), for mouth gaping (the upper jaw rises
  with the eye about the jaw joint, slow opening and closing, held longer than it takes to open, no spin and
  no water: FR-012 to FR-014), for what must not be drawn (FR-015), for the rest pose (FR-020) and for the
  handling of unknown names
- [X] T008 [US3] Write the behaviors into the metadata in `src/spinners/SaltwaterCrocodile.tsx`, and put the
  motion rules under the behavior classes (`rs-sc-b-<behavior>`)
- [X] T009 [US3] In `src/spinners/SaltwaterCrocodile.tsx`, add the water surface and the motion of the "low
  float" behavior (`rs-sc-sink`, `rs-sc-level`, `rs-sc-drift`, `rs-sc-ripple`) and of the "mouth gaping"
  behavior (`rs-sc-gape`, `rs-sc-lift`, `rs-sc-breathe`)
- [X] T010 [P] [US3] In `src/spinners/SaltwaterCrocodile.stories.tsx`, add the behavior control and the
  `Behaviors` story (no `Morphs` story: there is one morph)

## Phase 6: Polish

- [X] T011 Freeze the Showcase at several times for every behavior, look at the captures (color and mono,
  light and dark), and fix what does not read (the edge-on views of the roll, the tucked limbs, the back
  above the surface in the low float, the length of the snout, the size of the teeth)
- [X] T012 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
  after compression (spinner core SC-005), then restore the generated files
- [ ] T013 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
  with reduced motion for the PR's artifacts (done by the integrator)

## Dependencies & Execution Order

- T002 → T003 → T006 → T009 (same file)
- T001, T005, T007 use the shared checks in `tests/spinners/helpers.ts`
- T011 comes after T009 and T010. T012 and T013 come last
