---
description: "Task list for 025-green-tree-python"
---

# Tasks: Green tree python spinner

**Input**: Design documents from `/specs/025-green-tree-python/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the convention checks (`tests/helpers.ts`) of the
spinner core (001). No additional setup.

## Phase 2: Foundational

None (the shared conventions are already checked by `tests/helpers.ts`).

## Phase 3: User Story 1 - Recognizable as a green tree python by its saddle coil on a branch (Priority: P1) 🎯 MVP

**Goal**: A snake draped over a branch in hanging loops with its head in the middle; the loops breathe and the
head shifts once per cycle

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the branch, the three
loops, the head in the middle, the breathing and the head shift

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/green-tree-python.test.tsx`, write tests that the branch crosses the
      frame behind the snake (FR-001), that the body is three nested loops hanging from the branch, each one body
      width outside the next (FR-002), that the head is drawn last, in the middle, wider than the neck, with two
      eyes (FR-003), that the tail is four nested segments tapering to a point (FR-004), and that the loops
      breathe twice and the head shifts once per cycle (FR-005)
- [x] T002 [P] [US1] In `tests/reptiles/green-tree-python.test.tsx`, write tests for what must not be drawn: no
      eyelids or blink (FR-008), no fangs, mouth, prey, hood, limbs or rattle (FR-009), and pale markings that are
      separate dots, never crossbars (FR-010)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/green-tree-python.tsx`, draw the artwork seen from the side (branch and twig,
      tail, three loops with seams and flecks, neck, head, eyes) (FR-001 to FR-004, FR-008 to FR-010)
- [x] T004 [US1] In `src/reptiles/green-tree-python.tsx`, write the CSS for the breathing (`rs-gt-breathe`) and
      the head shift (`rs-gt-look`) under `rs-gt-b-perch` (FR-005, FR-013)
- [x] T005 [P] [US1] In `src/reptiles/green-tree-python.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a green body, pale flecks and a brown branch; mono with one silhouette of branch and
snake, and the seams, flecks and eyes cut out

**Independent Test**: In Showcase (color and mono × light and dark background), the outline, the loops and the
head are visible

- [x] T006 [P] [US2] In `tests/reptiles/green-tree-python.test.tsx`, write tests for the color palette (FR-011)
      and the mono assignment (the branch and the body are ink; the seams, the flecks, the eyes and the tongue are
      paper) (FR-012)
- [x] T007 [US2] Decide the palette (body, seam, spot, branch, eye, tongue) in
      `src/reptiles/green-tree-python.tsx`, and confirm in Showcase that it is distinguishable on both a white and a
      dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (rest in a saddle coil / lure with the tail tip / tongue flick) and 2 morphs (the green
adult and the yellow juvenile) can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T008 [P] [US3] In `tests/reptiles/green-tree-python.test.tsx`, write tests for the lure (only the tail
      moves, each segment lags the one before, the tip swings the most; FR-006), the tongue flick (hidden at rest,
      out twice per cycle, forked, the tail still; FR-007), the juvenile colors and blotches (FR-014), that a
      morph changes only colors and pattern (FR-015), and the handling of unknown names
- [x] T009 [US3] Write the behaviors and the morphs into the metadata in `src/reptiles/green-tree-python.tsx`
      (Japanese and English names and descriptions)
- [x] T010 [US3] In `src/reptiles/green-tree-python.tsx`, add the lure (`rs-gt-dangle`, `rs-gt-sway`,
      `rs-gt-wrig`, `rs-gt-tip`) and the tongue flick (the tongue, hidden by default; `rs-gt-flick`, `rs-gt-nod`)
- [x] T011 [US3] Add the morph difference (Yellow juvenile) to the palette in
      `src/reptiles/green-tree-python.tsx`, and switch on the dark edge of the blotches under the juvenile morph
      classes
- [x] T012 [P] [US3] In `src/reptiles/green-tree-python.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T013 Capture the Showcase stopped at several times for each behavior, the `Behaviors` and `Morphs`
      stories and the small size, look at them, and fix what is off (proportions of the loops, size of the head,
      taper and reach of the tail, density of the flecks, size of the tongue)
- [x] T014 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [x] T016 Review: remove the red juvenile morph from the spec, the plan, the component and the tests (red
      hatchlings are recorded only in _Morelia azurea_; spec FR-016), and capture the `Morphs` story again
- [ ] T015 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
      with reduced motion for the PR (done by the integrator after the species branches are merged)

## Dependencies & Execution Order

- T003 → T004 → T007 → T010 → T011 (same file)
- T001, T002, T006 and T008 are in the same test file and follow the implementation they check
- T013 and T014 come after everything else. T015 is done by the integrator
