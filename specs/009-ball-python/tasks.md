---
description: "Task list for 009-ball-python"
---

# Tasks: Ball python spinner

**Input**: Design documents from `/specs/009-ball-python/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks for the
conventions every species follows (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

None.

## Phase 3: User Story 1 - Recognizable as a ball python that tucks its head in and rolls into a ball (Priority: P1) 🎯 MVP

**Goal**: The head is drawn in under the coil to its center, the coil tightens into a ball with no head in
sight, stays that way, and the head slowly comes back out, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the head out of the coil,
the head hidden while the coil is tightened, the head coming back out, and the seam of the cycle (0 s and 5 s
are the same picture)

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/ball-python.test.tsx`, write tests that the body is one continuous
      spiral winding outward from the center (FR-001), that the body is thick and the tail is short and pointed
      (FR-002), that the head is wider than the neck, narrower than the body and has two round eyes (FR-003),
      that the pale blotches lie on either side of a dark stripe along the back (FR-004), that "curl into a ball"
      draws the head in toward the center, holds and brings it out (FR-005), that the drawn-in head is under the
      coil at its center (FR-006), that the coil tightens and the ball lasts at least a third of the cycle
      (FR-007), that the tongue stays in and the head never moves forward (FR-008), and that there are no
      eyelids, limbs, rattle, hood, fangs or prey (FR-010)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/ball-python.tsx`, draw the artwork seen from directly above (the spiral
      body with its pattern lines, the tail, the line between the turns, and the neck, head and eyes drawn before
      the coil in coordinates centered on the coil) (FR-001 to FR-004, FR-010)
- [x] T003 [US1] In `src/reptiles/ball-python.tsx`, write the CSS for the head being drawn in and out
      (`rs-bp-tuck`) and the coil tightening (`rs-bp-ball`) (FR-005 to FR-008, FR-013)
- [x] T004 [P] [US1] In `src/reptiles/ball-python.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 5 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with light brown blotches and edge on a dark brown ground, and mono with the blotches, the
line between the turns and the eyes cut out of a single-color body

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and whether the
head is out or hidden are visible

- [x] T005 [P] [US2] In `tests/reptiles/ball-python.test.tsx`, write tests for the color palette and the mono
      assignment (the edge, the dark ground and the tongue are ink; the blotches, the line between the turns and
      the eyes are paper) (FR-011, FR-012)
- [x] T006 [US2] Decide the palette (body, back, blotch, eye, tongue, pied) in `src/reptiles/ball-python.tsx`,
      and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 2 behaviors (curl into a ball / tongue flick) and 6 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/reptiles/ball-python.test.tsx`, write tests for the motion of "tongue flick"
      (two brief flicks of a forked tongue, the head staying out, the coil only breathing; FR-009), that the two
      behaviors share no motion, the palette of each morph, the Albino colors (FR-014), the Piebald stretches
      (FR-015), the Banana and Pastel colors (FR-016), the Mojave colors (FR-017), that a morph changes neither
      the artwork nor the motion (FR-018) and the handling of unknown names
- [x] T008 [US3] Write the behaviors and the morphs into the metadata in `src/reptiles/ball-python.tsx`, and
      put the motion rules under the behavior classes (`rs-bp-b-<behavior>`)
- [x] T009 [US3] In `src/reptiles/ball-python.tsx`, add the tongue (hidden by default) and the motion of
      "tongue flick" (`rs-bp-flick`, `rs-bp-scan`, `rs-bp-breathe`)
- [x] T010 [US3] Add the morph differences (Albino, Pastel, Banana, Mojave) to the palette in
      `src/reptiles/ball-python.tsx`, and the milk-white stretches of Piebald (hidden by default, shown under
      `rs-bp-m-piebald`)
- [x] T011 [P] [US3] In `src/reptiles/ball-python.stories.tsx`, add the behavior and morph controls and the
      `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Freeze the Showcase, capture it, look at the images and fix them (the spiral now winds on into the
      center so that no hole shows in the middle of the coil; the head became larger and more of the neck shows;
      the blotches come in pairs instead of at even intervals; the tail became short and its dark ground tapers
      with it; the milk-white of Piebald and the cream of Mojave were darkened to stay visible on white; the head
      is drawn in a little more slowly)
- [x] T013 Confirm with `pnpm run build && pnpm run check:size` that it is 5 kB or less after compression
      (spinner core SC-005)
- [ ] T014 Capture the videos and stills of Showcase, Behaviors and Morphs and a video with reduced motion
      (for the PR's artifacts). Done by whoever integrates the species branches
- [ ] T015 Register (`pnpm run registry`). Done by whoever integrates the species branches

## Dependencies & Execution Order

- T002 → T003 → T006 → T008–T010 (same file)
- T001, T005 and T007 are in the same test file
- T012 and T013 come last. T014 and T015 come after merging into main
