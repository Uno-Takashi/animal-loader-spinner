---
description: "Task list for 016-japanese-grass-lizard"
---

# Tasks: Japanese grass lizard spinner

**Input**: Design documents from `/specs/016-japanese-grass-lizard/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks for the
conventions every species follows (`tests/helpers.ts`). No additional setup.

## Phase 2: User Story 1 - Recognizable as a Japanese grass lizard darting through the grass (Priority: P1) 🎯 MVP

**Goal**: A slender lizard with a very long tail along a circle dashes round it in two dashes with a pause
after each, without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the place on the circle and
the stepping limbs, and that the captures at 0 and 4 seconds are the same picture

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/japanese-grass-lizard.test.tsx`, write tests that the head, the torso
      and the tail lie along one circle (FR-001), that the tail is five nested segments, takes up two thirds or
      more of the length and tapers (FR-002), that there are two eyes (FR-003), keel rows and side bands (FR-004,
      FR-005), and four limbs with five thin toes each and no round toe tips (FR-006)
- [x] T002 [P] [US1] In `tests/reptiles/japanese-grass-lizard.test.tsx`, write tests for "Dash" (one lap in two
      dashes with pauses, head first, diagonal steps only while running, the tail swing delayed toward the tip;
      FR-008)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/japanese-grass-lizard.tsx`, draw the artwork seen from directly above (head,
      eyes, torso, bands, keel rows, limbs, five-segment tail) (FR-001 to FR-006, FR-010)
- [x] T004 [US1] In `src/reptiles/japanese-grass-lizard.tsx`, write the CSS for the lap (`rs-gl-lap`) and the
      steps (`rs-gl-step`) (FR-008, FR-013)
- [x] T005 [P] [US1] In `src/reptiles/japanese-grass-lizard.stories.tsx`, write the Playground, Mono and
      Showcase stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 3: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color in matte browns with dark side bands, and mono with cut-out keel rows and eyes on a
single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T006 [P] [US2] In `tests/reptiles/japanese-grass-lizard.test.tsx`, write tests for the color palette (all
      browns, no green) and the mono assignment (the body, the bands and the tongue are ink; the keels and the
      eyes are paper) (FR-011, FR-012)
- [x] T007 [US2] Decide the palette (body, band, keel, eye, tongue) in `src/reptiles/japanese-grass-lizard.tsx`,
      and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 4: User Story 3 - Choose a behavior (Priority: P3)

**Goal**: 3 behaviors (dash / bask / tongue flick) can be chosen; the one wild-type morph is accepted

**Independent Test**: With the `Behaviors` story (which lays out everything that can be chosen), check the
differences in motion

- [x] T008 [P] [US3] In `tests/reptiles/japanese-grass-lizard.test.tsx`, write tests for "Bask" (the body widens
      once per cycle, holds with two breaths and returns, the limbs spread, and nothing goes round, steps or
      shows the tongue; FR-007), "Tongue flick" (the head turns to each side, two flicks per side, never left out; FR-009), the
      single morph (FR-014) and the handling of unknown names
- [x] T009 [US3] Write the behaviors and the morph into the metadata in
      `src/reptiles/japanese-grass-lizard.tsx`, and put the motion rules under the behavior classes
      (`rs-gl-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/japanese-grass-lizard.tsx`, add the motion of "Bask" (`rs-gl-flat`,
      `rs-gl-splay`) and of "Tongue flick" (`rs-gl-look`, `rs-gl-flick`, `rs-gl-breathe`) and the tongue (hidden
      by default)
- [x] T011 [P] [US3] In `src/reptiles/japanese-grass-lizard.stories.tsx`, add the behavior control and the
      `Behaviors` story (no `Morphs` story: there is one morph)

## Phase 5: Polish

- [x] T012 Freeze and capture every behavior, look at the images, and fix what is off (the torso was slimmed,
      the tail and the limbs thickened for small sizes, the flattening and the tongue flick made easier to see)
- [x] T013 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [ ] T014 Regenerate the registry after the merge and capture the Showcase video and stills and a video with
      reduced motion for the PR (done by the integrator)

## Phase 6: Fix - a default that is seen to move

**Goal**: The owner said that the lizard does not seem to move in the gallery (120 px, the default behavior).
"Dash" becomes the default, and "Bask" is drawn more strongly

**Independent Test**: Show the gallery and see the lizard dash; show "Bask" at 120 px and see it move, calmly

- [x] T015 Make "Dash" the first behavior, and bring the spec, the plan and these tasks into line
- [x] T016 Write into the spec how much "Bask" has to move (FR-007), and write tests that fail for the former
      drawing (1.3 times as wide, feet moving by 3 %, 1.2 s without a change)
- [x] T017 In `src/reptiles/japanese-grass-lizard.tsx`, add the flanks (`rs-gl-rib`), turn the limbs further out,
      the forelimbs first, deepen the breaths, and shorten the stretches without a change
- [x] T018 Look at "Bask" at 480, 120 and 32 px in color and mono, and run the checks

## Dependencies & Execution Order

- T003 → T004 → T007 → T009 → T010 (same file)
- T001, T002, T006, T008 use the checks in `tests/helpers.ts`
- T012 comes after T010 and T011. T013 and T014 come last
- T015 → T016 → T017 → T018 (the fix, after everything else)
