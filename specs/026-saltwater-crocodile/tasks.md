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

**Goal**: The limbs tuck, the tail lines up with the body, the animal turns three times around one straight
long axis and settles again, without a break (the first version bent the body into a shallow C in the plane
of the picture; see Phase 7)

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the tucked limbs, the
belly-toward-viewer, belly-up and back-toward-viewer views and the seam of the cycle

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/spinners/saltwaterCrocodile.test.tsx`, write tests that the eye is on the top
      of the head with a ridge in front of it (FR-002), that upper and lower teeth both show and one lower tooth
      is the largest (FR-003), that the back has low scutes, the tail a taller crest and the neck none (FR-004),
      that the tail is 3 nested banded segments (FR-005), that there are four limbs with heavier hind limbs
      (FR-006), that the limbs are tucked and the head and tail bent before the first turn until the last has
      ended (FR-007), that all five parts flip together three times with the belly view and the back view in the
      right order (FR-008), and that the mouth stays shut with no water (FR-009)

### Implementation for User Story 1

- [x] T002 [US1] In `src/spinners/SaltwaterCrocodile.tsx`, draw the artwork seen from directly side-on (torso
      with scutes and limbs, neck and lower jaw, top of the head with the eye and the upper jaw, teeth, 3-segment
      tail with crest and bands) (FR-001 to FR-006, FR-015)
- [x] T003 [US1] In `src/spinners/SaltwaterCrocodile.tsx`, add the core, the belly view and the back view of
      each part, and write the CSS of the death roll (`rs-sc-tuck`, `rs-sc-arch`, `rs-sc-curl`, `rs-sc-roll`,
      `rs-sc-show`, `rs-sc-back`, `rs-sc-solid`, `rs-sc-dip`) (FR-007 to FR-009, FR-018)
- [x] T004 [P] [US1] In `src/spinners/SaltwaterCrocodile.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a greenish-drab body, a pale yellow underside and dark markings, and mono with the eye,
the lines of the mouth and the ridge, and the markings cut out of a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/spinners/saltwaterCrocodile.test.tsx`, write tests for the color palette and
      the mono assignment (the body, the underside and the water are ink; the eye and the markings are paper)
      (FR-016, FR-017) and for the single morph (FR-019)
- [x] T006 [US2] Decide the palette (body, belly, band, eye, water) in `src/spinners/SaltwaterCrocodile.tsx`,
      and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior (Priority: P3)

**Goal**: 3 behaviors (death roll / low float / mouth gaping) can be chosen

**Independent Test**: With the `Behaviors` story (which lays out everything that can be chosen), check the
differences in motion

- [x] T007 [P] [US3] In `tests/spinners/saltwaterCrocodile.test.tsx`, write tests for the low float (the water
      appears, the body hangs tail-down and the head is turned back by the same angle, it stays sunk for at least
      half of the cycle, nothing spins, opens or paddles: FR-010, FR-011), for mouth gaping (the upper jaw rises
      with the eye about the jaw joint, slow opening and closing, held longer than it takes to open, no spin and
      no water: FR-012 to FR-014), for what must not be drawn (FR-015), for the rest pose (FR-020) and for the
      handling of unknown names
- [x] T008 [US3] Write the behaviors into the metadata in `src/spinners/SaltwaterCrocodile.tsx`, and put the
      motion rules under the behavior classes (`rs-sc-b-<behavior>`)
- [x] T009 [US3] In `src/spinners/SaltwaterCrocodile.tsx`, add the water surface and the motion of the "low
      float" behavior (`rs-sc-sink`, `rs-sc-level`, `rs-sc-drift`, `rs-sc-ripple`) and of the "mouth gaping"
      behavior (`rs-sc-gape`, `rs-sc-lift`, `rs-sc-breathe`)
- [x] T010 [P] [US3] In `src/spinners/SaltwaterCrocodile.stories.tsx`, add the behavior control and the
      `Behaviors` story (no `Morphs` story: there is one morph)

## Phase 6: Polish

- [x] T011 Freeze the Showcase at several times for every behavior, look at the captures (color and mono,
      light and dark), and fix what does not read (the edge-on views of the roll, the tucked limbs, the back
      above the surface in the low float, the length of the snout, the size of the teeth)
- [x] T012 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [ ] T013 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
      with reduced motion for the PR's artifacts (done by the integrator)

## Phase 7: Fix - the body must not be bowed during the death roll (owner feedback, 2026-12-25)

**Goal**: The owner saw the body held in an upward arc through the three turns and found it unnatural. The
roll must read as the whole animal spinning around one straight long axis, and stay true to the source

**Independent Test**: Freeze the Showcase at 0.7, 0.92, 1.12, 1.32 and 2.5 seconds: the head, the torso and
the tail lie on one level line in every still

- [x] T014 Read the full text of Fish et al. (2007) for the plane of the bend, and update `spec.md` (the
      death roll in "What makes this species distinctive", the behavior table, User Story 1, FR-007, FR-008,
      SC-001, SC-004, Assumptions, Sources) and `plan.md` (motion table) before the code
- [x] T015 [US1] In `src/spinners/SaltwaterCrocodile.tsx`, replace `rs-sc-arch`, `rs-sc-curl` and `rs-sc-dip`
      (head 16° up, tail 10°/12°/12° up, whole animal 4 down) with `rs-sc-cant` (tail segments onto the axis, head
      and tail shortened to `--rs-sc-n`) (FR-007, FR-008)
- [x] T016 [P] [US1] In `tests/spinners/saltwaterCrocodile.test.tsx`, rewrite the FR-007 test (tucked, lined
      up, shortened before the first turn until the last has ended) and add a test that nothing but the folding
      limbs rotates in the plane of the picture and that the whole animal is not moved during the roll (FR-008)
- [x] T017 Capture the same times before and after, every other behavior, the `Behaviors` story, reduced
      motion and the seam (`--at 0,4`), and look at them
- [x] T018 Second look (review): capture the roll at other times (0.45, 0.82, 0.88, 1.02, 1.22, 1.3, 1.42,
      2.62, 3.16, 3.45 seconds) and the `Behaviors` story, and read the article page a second time; record in
      `spec.md` (Assumptions, Sources) the caption of Fig. 3, which says that the axes of the head, the body and
      the tail keep their orientation in the tank, so that the C keeps its place in space as drawn

## Dependencies & Execution Order

- T002 → T003 → T006 → T009 (same file)
- T001, T005, T007 use the shared checks in `tests/spinners/helpers.ts`
- T011 comes after T009 and T010. T012 and T013 come last
