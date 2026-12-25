---
description: "Task list for 008-crested-gecko"
---

# Tasks: Crested gecko spinner

**Input**: Design documents from `/specs/008-crested-gecko/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks for the
conventions every species follows (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

- [x] T001 Verify the statements about behavior, morphology and morphs in `specs/008-crested-gecko/spec.md`
      against the sources (open the URLs; cross-check the papers' bibliographic details against Crossref). State
      what could not be confirmed in the Sources section

## Phase 3: User Story 1 - Recognizable as a crested gecko by its "eyelashes" and the tongue that licks its eye (Priority: P1) 🎯 MVP

**Goal**: A crested gecko on a branch whose tongue reaches its eye and retracts twice per cycle, without a
break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the crest, the tongue on
the eye and the retracted tongue; `--at 0,4` gives the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/reptiles/crested-gecko.test.tsx`, write tests that the outlines of the head
      and the torso carry the crest and the tail does not (FR-002), that there is no eyelid element and no blink
      (FR-003), that the toes are wide spread lines (FR-004), that the tail is one tapering chain whose tip ends
      under the branch (FR-005), that the tongue comes out twice per cycle for less than half of it, reaches the
      eye and is retracted at rest (FR-006), that no leaping motion is mixed in (FR-007), and that no prey, fruit
      or membrane is drawn (FR-011)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/crested-gecko.tsx`, draw the artwork seen from the side (branch, 3-segment
      tail, torso and head with the crest, 2 limbs with spread toes, eye, mouth, hidden tongue) (FR-001 to
      FR-005, FR-011)
- [x] T004 [US1] In `src/reptiles/crested-gecko.tsx`, write the CSS for the eye lick (`rs-cg-lick`,
      `rs-cg-tilt`) and the breathing (`rs-cg-breathe`) (FR-006, FR-007, FR-014)
- [x] T005 [P] [US1] In `src/reptiles/crested-gecko.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a tan body on a brown branch, and mono with the eye cut out of a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion of
the tongue are visible

- [x] T006 [P] [US2] In `tests/reptiles/crested-gecko.test.tsx`, write tests for the color palette and the
      mono assignment (the body, the branch and the tongue are ink; the eye is paper) (FR-012, FR-013)
- [x] T007 [US2] Decide the palette (body, pattern, eye, tongue, branch) in `src/reptiles/crested-gecko.tsx`,
      and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 2 behaviors (eye lick / leap) and 6 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be
chosen), check the differences in motion and colors

- [x] T008 [P] [US3] In `tests/reptiles/crested-gecko.test.tsx`, write tests for the order of the leap
      (crouch, tail let go, in the air, landing, tail hooked; FR-008), the branches changing places and the body
      never moving backward (FR-009), the tongue staying in during the leap (FR-010), the palette and the
      pattern of each morph (FR-015 to FR-019), a morph changing no shape (FR-020) and the handling of unknown
      names
- [x] T009 [US3] In `src/reptiles/crested-gecko.tsx`, add the second branch and the motion of the "leap"
      behavior (`rs-cg-jump`, `rs-cg-kick`, `rs-cg-free`, `rs-cg-go`, `rs-cg-come`), and keep it inside the frame
      at every moment
- [x] T010 [US3] In `src/reptiles/crested-gecko.tsx`, add the pattern elements (`rs-cg-dor`, `rs-cg-pin`,
      `rs-cg-har`, `rs-cg-dot`, `rs-cg-tig`), the rule that shows them per morph, and the morph differences in
      the palette (Tiger, Flame, Harlequin, Pinstripe, Dalmatian)
- [x] T011 [P] [US3] In `src/reptiles/crested-gecko.stories.tsx`, add the behavior and morph controls and the
      `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Capture the Showcase frozen at several times for each behavior, and the `Behaviors` and `Morphs`
      stories; look at the images and fix the artwork (crest holes, tail leaving the frame on landing, vertical
      placement)
- [x] T013 Run `pnpm run registry` locally and confirm with `pnpm run format && pnpm run lint &&
  pnpm run typecheck && pnpm run test && pnpm run build && pnpm run check:size` that everything passes and
      that the component is 5 kB or less after compression (spinner core SC-005). Restore the generated files
      before committing
- [ ] T014 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
      with reduced motion for the PR's artifacts (done by the integrator after the species branches are merged)

## Phase 7: Clinging to a trunk

The species was first drawn on a horizontal branch (T001–T014). The project's owner asked for an upright pose
and chose this one from drawn alternatives.

- [x] T015 Update `spec.md` and `plan.md`: the upright pose, the leap from trunk to trunk, and the source on
      landing on a vertical surface
- [x] T016 In `src/reptiles/crested-gecko.tsx`, stand the body up on a trunk and rewrite the leap
      (`rs-cg-jump`, `rs-cg-kick`, `rs-cg-free`, `rs-cg-go`, `rs-cg-come`)
- [x] T017 [P] In `tests/reptiles/crested-gecko.test.tsx`, test the pose (FR-001, FR-005) and the leap (FR-008,
      FR-009)
- [x] T018 Capture both behaviors over the whole cycle, the morphs, mono, small sizes and reduced motion, and
      look at them

## Dependencies & Execution Order

- T001 → T002, T003 (the spec comes first)
- T003 → T004 → T007 → T009 → T010 (same file)
- T012 comes after T009 and T010. T013 and T014 come last
