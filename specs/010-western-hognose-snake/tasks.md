---
description: "Task list for 010-western-hognose-snake"
---

# Tasks: Western hognose snake spinner

**Input**: Design documents from `/specs/010-western-hognose-snake/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks for the
conventions every species follows (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

None.

## Phase 3: User Story 1 - Recognizable as a hognose snake by playing dead on its back (Priority: P1) 🎯 MVP

**Goal**: It writhes, rolls belly-up from head to tail with the mouth agape and the tongue lolling, lies
still and rights itself, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the belly-down pose, the
belly appearing from head to tail, the open mouth and the tongue, the eye that stays open, and the seam of
the cycle (0 s and 6 s are the same picture)

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/western-hognose-snake.test.tsx`, write tests that the body, the dorsal
      blotches and the belly-side lines share one center line and the tail ends in a point (FR-002, FR-004), that
      the head has a pointed snout and two round eyes (FR-003), that "play dead" goes writhing → head → body →
      tail and back in the same order without a jump at the seam (FR-005), that the open mouth and the tongue
      exist only on the ventral side, which is hidden by default (FR-006), and that nothing closes the eyes
      (FR-007)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/western-hognose-snake.tsx`, draw the artwork seen from directly above (the S
      body, the tail, the dorsal blotches, the neck, the head with the pointed snout, the band and the eyes)
      (FR-001 to FR-004, FR-011)
- [x] T003 [US1] In `src/reptiles/western-hognose-snake.tsx`, add the belly-side lines, the belly side of the
      tail and the ventral side of the head (hidden by default), and write the CSS for writhing
      (`rs-wh-writhe`), the head turning over (`rs-wh-over`, `rs-wh-under`), the swap of back and belly
      (`rs-wh-roll`, `rs-wh-tail`) and the tongue (`rs-wh-loll`) (FR-005 to FR-007, FR-012, FR-015)
- [x] T004 [P] [US1] In `src/reptiles/western-hognose-snake.stories.tsx`, write the Playground, Mono and
      Showcase stories

**Checkpoint**: The motion repeats seamlessly every 6 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with dark brown blotches on tan and a near-black belly, and mono with cut-out blotches and a
cut-out belly band on a single-color body

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the
difference between back and belly are visible

- [x] T005 [P] [US2] In `tests/reptiles/western-hognose-snake.test.tsx`, write tests for the color palette and
      the mono assignment (the body and the tongue are ink; the blotches, the belly, the eyes and the inside of
      the mouth are paper) (FR-013, FR-014)
- [x] T006 [US2] Decide the palette (body, blotch, belly, eye, mouth, tongue) in
      `src/reptiles/western-hognose-snake.tsx`, and confirm in Showcase that it is distinguishable on both a white
      and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (play dead / hood bluff / dig with the snout) and 5 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/reptiles/western-hognose-snake.test.tsx`, write tests for the motion of each
      behavior (the neck spreading and the two closed-mouth lunges, FR-008; the sweeping head and the sand,
      FR-009), that the behaviors are not mixed (FR-010), the palette of each morph, the Albino colors (FR-016),
      the Anaconda blotches (FR-017), the Axanthic and Arctic colors (FR-018) and the handling of unknown names
- [x] T008 [US3] Write the behaviors and the morphs into the metadata in
      `src/reptiles/western-hognose-snake.tsx`, and put the motion rules under the behavior classes
      (`rs-wh-b-<behavior>`)
- [x] T009 [US3] In `src/reptiles/western-hognose-snake.tsx`, add the motion of "hood bluff" (`rs-wh-hood`,
      `rs-wh-flat`, `rs-wh-strike`) and of "dig with the snout" (`rs-wh-dig`, `rs-wh-sweep`, `rs-wh-toss`, with
      the sand grains hidden by default)
- [x] T010 [US3] Add the morph differences (Albino, Anaconda, Arctic, Axanthic) to the palette in
      `src/reptiles/western-hognose-snake.tsx`, and the thinned-out blotches of Anaconda under `rs-wh-m-anaconda`
- [x] T011 [P] [US3] In `src/reptiles/western-hognose-snake.stories.tsx`, add the behavior and morph controls
      and the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Freeze the Showcase, capture it, look at the images and fix them (the row of blotches now starts
      behind the neck so that no blotch shows through beside the neck; the neck became a longer teardrop so that
      it reads as a flattened neck; the neck and the head both sweep when digging and there are more grains, so
      that digging is visible; the body became a little thicker)
- [x] T013 Confirm with `pnpm run build && pnpm run check:size` that it is 5 kB or less after compression
      (spinner core SC-005)
- [ ] T014 Capture the videos and stills of Showcase, Behaviors and Morphs and a video with reduced motion
      (for the PR's artifacts). Done by whoever integrates the species branches
- [ ] T015 Register (`pnpm run registry`). Done by whoever integrates the species branches

## Phase 7: Fix - the head seen from above and the turn onto the back (owner review, 2026-12-25)

**Goal**: The head reads as a hognose snake's head from above, and playing dead reads as the snake rolling
about its long axis instead of a face being flipped (spec: Clarifications, FR-001, FR-003–FR-007)

- [x] T016 Capture the Showcase before the change at the moments where it looks wrong (at rest, while the
      head flips, just after, belly-up) and write down what is wrong
- [x] T017 [US1] Update `spec.md` (FR-001, FR-003, FR-004, FR-005a, FR-006, FR-007, acceptance scenarios,
      assumptions, what could not be confirmed) and `plan.md` (artwork and motion tables)
- [x] T018 [US1] In `src/reptiles/western-hognose-snake.tsx`, redraw the head from above (one outline that
      continues the neck and narrows to the snout, eyes inside the outline, a band between the eyes and a stripe
      behind each eye) and the neck blotches (a long one on each side, one between them)
- [x] T019 [US1] In `src/reptiles/western-hognose-snake.tsx`, replace the profile head with the underside of
      the head (lining of the mouth, lower jaw, tongue) and turn the head by sliding the dorsal and the ventral
      side from edge to edge (`rs-wh-over`, `rs-wh-under`, `rs-wh-chin`, `rs-wh-side`, `rs-wh-eye1`,
      `rs-wh-eye2`)
- [x] T020 [US1] In `src/reptiles/western-hognose-snake.tsx`, add the narrow stretch that travels along the
      body with the front between back and belly (`rs-wh-co`, `rs-wh-pinch`, `rs-wh-thin`) and re-time
      `rs-wh-roll` and `rs-wh-tail` to it
- [x] T021 [P] [US1] Update `tests/reptiles/western-hognose-snake.test.tsx` (FR-003, FR-004, FR-005, FR-005a,
      FR-006, FR-007, SC-002, FR-017, and that the new motions stay out of "hood bluff" and "dig")
- [x] T022 Capture the same moments after the change, every other behavior, the `Behaviors` and `Morphs`
      stories, reduced motion and the seam of each cycle, and look at them; run the checks (format, lint,
      typecheck, test, build, check:size)

## Phase 8: Second look at the redrawn head (2026-12-25)

**Goal**: Nothing on the neck is taken for an eye, and the body keeps a smooth outline while it turns (spec:
Clarifications, second question)

- [x] T023 Capture the Showcase of every behavior at times of its own choosing, zoomed in on the head, and
      write down what still looks off (oval neck blotches read as eyes, most of all with the neck spread; a
      notch on the inside of the bends at the narrow stretch; a hairline outside the outline from the eye that
      passes around the edge)
- [x] T024 [US1] In `src/reptiles/western-hognose-snake.tsx`, draw the long neck blotches as streaks that
      taper toward the body, widen the core of the body to 15.5 (and the tail to 86 %), and keep the eye that
      passes around the edge inside the outline; update `spec.md`, `plan.md` and the tests to match
- [x] T025 Capture the same moments again, look at them, and run the checks

## Dependencies & Execution Order

- T002 → T003 → T006 → T008–T010 (same file)
- T001, T005 and T007 are in the same test file
- T012 and T013 come last. T014 and T015 come after merging into main
- T016 → T017 → T018–T020 (same file) → T022; T021 is in the test file
- T023 → T024 → T025
