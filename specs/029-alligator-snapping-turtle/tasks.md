---
description: "Task list for 029-alligator-snapping-turtle"
---

# Tasks: Alligator snapping turtle spinner

**Input**: Design documents from `/specs/029-alligator-snapping-turtle/` (plan.md, spec.md) and the spinner
core `/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species
(`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a turtle that fishes with its tongue and snaps (Priority: P1) 🎯 MVP

**Goal**: The turtle lies with its jaws agape and the lure in its mouth wriggling, shuts the jaws in an
instant, and slowly opens them again, without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the order agape, shut,
held, reopened, and that the capture one cycle later is the same picture

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/alligator-snapping-turtle.test.tsx`, write tests for the order and the
      timing of "snap" (agape, shut at least five times faster than reopened, shut for less than a quarter of the
      cycle; FR-009); that the lure is gone while the jaws are shut (FR-010); that the two ends of the lure
      wriggle half a period apart with each tip trailing its end (FR-008); and that the lure is a body with two
      ends, one toward the front and one toward the back, inside the open mouth and nowhere else (FR-007)
- [x] T002 [P] [US1] In `tests/reptiles/alligator-snapping-turtle.test.tsx`, write tests for the three rows of
      keels (FR-002); the large head, the hooked beak, the pointed lower jaw and the absence of teeth (FR-003);
      the single eye on the side of the head (FR-004); the long, thick tail with bumps (FR-005); the short, stout
      limbs with claws (FR-006); that nothing but the turtle is drawn (FR-013); that the shell lies on top, does
      not show through and does not stretch or shrink (FR-014); and that the artwork without animation has the
      jaws agape (FR-019)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/alligator-snapping-turtle.tsx`, draw the artwork seen from the side (limbs
      with claws, tail with bumps, neck, lower jaw with the inside of the mouth and the lure, skull with the
      hooked beak and the eye, far keels, shell, rim, near keels) (FR-001 to FR-007, FR-013, FR-014, FR-019)
- [x] T004 [US1] In `src/reptiles/alligator-snapping-turtle.tsx`, write the CSS for the lure of the "snap" and
      "lure" behaviors (`rs-as-wriggle` with a delay per end and per tip, `rs-as-sway`) (FR-008, FR-017)
- [x] T010 [US1] In `src/reptiles/alligator-snapping-turtle.tsx`, add the motion of the "snap" behavior
      (`rs-as-bite`, `rs-as-nod`, `rs-as-shut`, `rs-as-hide`) (FR-009, FR-010)
- [x] T005 [P] [US1] In `src/reptiles/alligator-snapping-turtle.stories.tsx`, write the Playground, Mono and
      Showcase stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a dark brown shell, lighter keels, yellowish-brown skin, a gray mouth and a pink lure,
and mono with paper (cut-out) keels, rim, mouth and eye on a single-color silhouette, the lure in ink

**Independent Test**: In Showcase (color and mono × light and dark background), the spiked back, the gaping
hooked beak, the lure and its motion are visible

- [x] T006 [P] [US2] In `tests/reptiles/alligator-snapping-turtle.test.tsx`, write tests for the color palette
      (FR-015) and the mono assignment (FR-016)
- [x] T007 [US2] Decide the palette (shell, shade, keel, skin, mouth, dark, lure) in
      `src/reptiles/alligator-snapping-turtle.tsx`, and confirm in Showcase that it is distinguishable on both a
      white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: Three behaviors (snap / lure / walk) can be chosen. There is one wild-type morph

**Independent Test**: With the `Behaviors` story (which lays out every behavior that can be chosen) and
Showcase with `behavior:lure` and `behavior:walk`, check the difference in motion

- [x] T008 [P] [US3] In `tests/reptiles/alligator-snapping-turtle.test.tsx`, write tests that nothing but the
      lure moves in "lure" (FR-008); for the closed-mouth pose, the diagonal pairing of the limbs and the
      half-cycle offset in "walk", with no luring and no snapping mixed in (FR-011); that the limbs swing like
      legs (FR-012); that the wild type is the only morph (FR-018); and for the handling of unknown names
- [x] T009 [US3] Write the behaviors and the morph into the metadata in
      `src/reptiles/alligator-snapping-turtle.tsx`, and write the motion rules under the behavior classes
      (`rs-as-b-<behavior>`)
- [x] T011 [US3] In `src/reptiles/alligator-snapping-turtle.tsx`, add the pose and the motion of the "walk"
      behavior (static transforms for the head, the lower jaw, the inside of the mouth and the lure; `rs-as-step`
      with a delay per diagonal pair, `rs-as-rock`, `rs-as-drag`) (FR-010 to FR-012, FR-019)
- [x] T012 [P] [US3] In `src/reptiles/alligator-snapping-turtle.stories.tsx`, add the behavior control and the
      `Behaviors` story (no `Morphs` story, because there is only one morph)

## Phase 5: Polish

- [x] T013 Capture Showcase frozen (`--at`) for each behavior, the `Behaviors` story, the reduced-motion pose
      and the small sizes (16–32 px), and check by looking at the images whether it reads as the species, whether
      anything that must not be drawn is present, whether anything leaves the frame, whether it jumps at the seam
      of the cycle, and whether the behaviors can be told apart. If something is off, fix it and capture again
- [x] T014 After `pnpm run registry` (locally only; do not commit), get
      `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` to pass, and
      confirm with `pnpm run check:size` that the component is 5 kB or less after compression (spinner core
      SC-005)
- [ ] T015 Capture a video and stills of Showcase, a video and stills of `Behaviors`, and a video under
      reduced motion (for the PR artifacts; done by whoever integrates the branches)

## Phase 6: Fix - the inside of the mouth is not black

**Goal**: In color, the inside of the open mouth is the gray the sources describe instead of the near-black
it shared with the eye (the owner found the black mouth unnatural; on the dark background it merged with the
page). Mono is unchanged

**Independent Test**: In Showcase, on the light and on the dark background, the inside of the mouth is a
gray that is darker than the jaws and lighter than the eye, the pink lure stands out in it, and the mono
panels are the same as before

- [x] T016 Capture Showcase before the change ("lure" at 0 and 0.5 s, "snap" at 1, 2 and 3.2 s, "walk" at
      1 s) and write down what looks wrong
- [x] T017 Check what the sources say about the inside of the mouth (gray; camouflaged) and write the
      requirement (FR-020), the acceptance scenario, SC-009, the assumptions and what could not be confirmed
      into `spec.md`; write the token, the chosen color and the rejected candidates into `plan.md`
- [x] T018 [P] In `tests/reptiles/alligator-snapping-turtle.test.tsx`, write tests that the inside of the mouth
      has its own token, is a gray darker than the skin and the lure and no darker than the shell, stands off
      both backgrounds, and does not share the eye's color (FR-015, FR-020); and that it is paper in mono
      (FR-016)
- [x] T019 In `src/reptiles/alligator-snapping-turtle.tsx`, add the `mouth` token (`#6c6663`, paper in mono)
      and fill the wedge with it; the eye keeps `dark`
- [x] T020 Capture the same moments after the change, every behavior, the `Behaviors` story, the seam of each
      cycle and reduced motion, and compare with the captures of T016 by looking at them
- [x] T021 Run the checks of T014 again

## Phase 7: Fix - a default that is seen to move

**Goal**: At 120 px, the size of the gallery, the former default "lure" moves less than the default of any
other species. "Snap" becomes the default

**Independent Test**: Show the gallery and see the jaws shut and open again

- [x] T022 Make "snap" the first behavior, and bring the spec, the plan and these tasks into line
- [x] T023 Shorten the wait with the jaws agape from 2.16 to 1.44 seconds, for a slower opening (FR-009), with
      a test for the limit of 1.5 seconds
- [x] T024 Look at "snap" at 120 px over the cycle, and run the checks of T014 again

## Dependencies & Execution Order

- T003 → T004 → T010 → T007 → T009 → T011 (same file)
- T001, T002, T006 and T008 are in the same test file. They can be written alongside the implementation
- T005 → T012 (same file)
- T013 → T014 → T015 (last)
- T016 → T017 → T018 → T019 → T020 → T021 (the mouth, after everything else)
- T022 → T023 → T024 (the default, after that)
- Registering the species (`pnpm run registry`) is not included in these tasks. Whoever integrates the
  branches does it after the species branches are merged into `main`
