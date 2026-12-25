---
description: "Task list for 022-green-basilisk"
---

# Tasks: Plumed basilisk spinner

**Input**: Design documents from `/specs/022-green-basilisk/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared convention checks
(`tests/spinners/helpers.ts`) of the spinner core (001). No additional setup.

## Phase 2: Foundational

Nothing to add: the checks for the conventions every species follows already exist.

## Phase 3: User Story 1 - Recognizable as a plumed basilisk by its run across the water (Priority: P1) 🎯 MVP

**Goal**: The lizard rears up and its hind legs alternate slap, stroke and recovery on the water, without a
break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the raised body, the two
legs half a stride apart, the splashes and the seam of the cycle

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/spinners/greenBasilisk.test.tsx`, write tests that there are three crests drawn
      as fins (FR-002), that each hind leg is three nested joints ending in long thin toes and the tail is 5
      nested tapering segments (FR-003), that the front of the body is held raised and the forelegs are not part
      of the stride (FR-004), that the stride goes recovery → slap → stroke → lift with the foot reaching farther
      behind the hip than in front of it and the far leg half a stride later (FR-005, FR-006), and that the splashes are hidden at rest, the water streams and the branch is hidden
      (FR-007)

### Implementation for User Story 1

- [x] T002 [US1] In `src/spinners/GreenBasilisk.tsx`, draw the artwork seen from directly side-on in the rest
      pose (water, branch, torso, back sail, head and neck, head crest, eye and eyelid, 5-segment tail with its
      sail, hind legs, forelegs, splashes) (FR-001 to FR-003, FR-012)
- [x] T003 [US1] In `src/spinners/GreenBasilisk.tsx`, write the CSS of the "water run" behavior (`rs-gb-dash`,
      `rs-gb-rear`, `rs-gb-level`, `rs-gb-tuck`, `rs-gb-hip`, `rs-gb-knee`, `rs-gb-ankle`, `rs-gb-trail`,
      `rs-gb-splash`, `rs-gb-flow`, `rs-gb-gone`) (FR-004 to FR-007, FR-015)
- [x] T004 [P] [US1] In `src/spinners/GreenBasilisk.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 2 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a bright green body, pale bluish spots and a yellow eye, and mono with the spots, the eye
and the rays of the crests cut out of a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/spinners/greenBasilisk.test.tsx`, write tests for the color palette and the
      mono assignment (the body, the branch and the water are ink; the lines, the spots and the eye are paper)
      (FR-013, FR-014)
- [x] T006 [US2] Decide the palette (body, line, spot, eye, branch, water) in
      `src/spinners/GreenBasilisk.tsx`, and confirm in Showcase that it is distinguishable on both a white and a
      dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 2 behaviors (water run / perching) and 2 morph options (adult male / adult female) can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and in the crests

- [x] T007 [P] [US3] In `tests/spinners/greenBasilisk.test.tsx`, write tests for the "perching" behavior (only
      breathing, one short blink, the tail tip and the water move; no stride, no rearing, no splash: FR-008,
      FR-009), for what must not be drawn (no head motion while perching, no dewlap, no row of spines: FR-010 to
      FR-012), for the female option (FR-016) and for the handling of unknown names
- [x] T008 [US3] Write the behaviors and the morph options into the metadata in
      `src/spinners/GreenBasilisk.tsx`, and put the motion rules under the behavior classes
      (`rs-gb-b-<behavior>`)
- [x] T009 [US3] In `src/spinners/GreenBasilisk.tsx`, add the motion of the "perching" behavior
      (`rs-gb-breathe`, `rs-gb-blink`, `rs-gb-hang`, the slow `rs-gb-flow`)
- [x] T010 [US3] In `src/spinners/GreenBasilisk.tsx`, add the rules of the female option under
      `rs-gb-m-female` (the sails hidden, the head crest scaled down)
- [x] T011 [P] [US3] In `src/spinners/GreenBasilisk.stories.tsx`, add the behavior and morph controls and the
      `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Freeze the Showcase at several times for every behavior, look at the captures (color and mono,
      light and dark), and fix what does not read (thicker hind legs, a smooth tapering tail instead of
      round-capped strokes, a visible lift of the recovering foot, larger splashes, spots moved clear of the
      thigh, the scene centered)
- [x] T013 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [ ] T014 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
      with reduced motion for the PR's artifacts (done by the integrator)

## Dependencies & Execution Order

- T002 → T003 → T006 → T009 → T010 (same file)
- T001, T005, T007 use the shared checks in `tests/spinners/helpers.ts`
- T012 comes after T009 and T011. T013 and T014 come last
