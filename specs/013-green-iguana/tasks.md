---
description: "Task list for 013-green-iguana"
---

# Tasks: Green iguana spinner

**Input**: Design documents from `/specs/013-green-iguana/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared convention checks
(`tests/spinners/helpers.ts`) of the spinner core (001). No additional setup.

## Phase 2: Foundational

Nothing to add: the checks for the conventions every species follows already exist.

## Phase 3: User Story 1 - Recognizable as an iguana by its head bob and dewlap (Priority: P1) 🎯 MVP

**Goal**: The dewlap fans out, the head bobs (one large bob, then small ones) and both return, without a
break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the fanned dewlap, the
raised and lowered head and the seam of the cycle

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/spinners/greenIguana.test.tsx`, write tests that the crest has three parts with
      the longest spines on the neck (FR-002), that there is one dewlap inside the head group which hangs small at
      rest (FR-003), that there is one round cheek scale larger than the eye (FR-004), that the tail is 5 nested
      tapering segments with bands (FR-005), that the dewlap is spread before the first bob and that one large bob
      is followed by at least three small ones (FR-006), and that the head bob has no tail motion (FR-007)

### Implementation for User Story 1

- [x] T002 [US1] In `src/spinners/GreenIguana.tsx`, draw the artwork seen from directly side-on (branch,
      limbs, torso, neck and head, cheek scale, dewlap, crest, 5-segment tail) (FR-001 to FR-005, FR-011)
- [x] T003 [US1] In `src/spinners/GreenIguana.tsx`, write the CSS for the dewlap fan (`rs-gi-fan`), the head
      bob (`rs-gi-bob`) and the breathing (`rs-gi-breathe`) (FR-006, FR-007, FR-014)
- [x] T004 [P] [US1] In `src/spinners/GreenIguana.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a green body, a lighter dewlap and dark tail bands, and mono with the eye, the rim of the
cheek scale and the tail bands cut out of a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/spinners/greenIguana.test.tsx`, write tests for the color palette and the mono
      assignment (the body, the dewlap and the branch are ink; the eye, the cheek scale and the bands are paper)
      (FR-012, FR-013)
- [x] T006 [US2] Decide the palette (body, dewlap, band, shield, eye, branch) in
      `src/spinners/GreenIguana.tsx`, and confirm in Showcase that it is distinguishable on both a white and a
      dark background. Draw the cheek scale as a disc with a rim so that in mono it is a ring and is not mistaken
      for the eye

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (head bob / tail whip / basking) and 4 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/spinners/greenIguana.test.tsx`, write tests for the motion of each behavior
      (two tail lashes with more rest than motion, the delay toward the tip, the dewlap held and the torso raised
      with no head bob: FR-008, FR-009; the slow dewlap and the slow, deep breathing with no head or tail motion:
      FR-010), for what must not be drawn (FR-011), for the palette of each morph (FR-015, FR-016, FR-017) and for
      the handling of unknown names
- [x] T008 [US3] Write the behaviors and the morphs into the metadata in `src/spinners/GreenIguana.tsx`, and
      put the motion rules under the behavior classes (`rs-gi-b-<behavior>`)
- [x] T009 [US3] In `src/spinners/GreenIguana.tsx`, add the motion of the "tail whip" behavior (`rs-gi-lash`,
      `rs-gi-flick`, `rs-gi-hold`, `rs-gi-tall`) and of the "basking" behavior (`rs-gi-warm`, `rs-gi-deep`)
- [x] T010 [US3] Add the morph differences (Red, Blue, Albino) to the palette in
      `src/spinners/GreenIguana.tsx`
- [x] T011 [P] [US3] In `src/spinners/GreenIguana.stories.tsx`, add the behavior and morph controls and the
      `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Freeze the Showcase at several times for every behavior, look at the captures (color and mono,
      light and dark), and fix what does not read (head-bob amplitude, the curl of the tail tip, the cheek scale
      in mono, the Albino dewlap on white)
- [x] T013 Confirm with `pnpm run registry && pnpm run build && pnpm run check:size` that it is 5 kB or less
      after compression (spinner core SC-005), then restore the generated files
- [ ] T014 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
      with reduced motion for the PR's artifacts (done by the integrator)

## Dependencies & Execution Order

- T002 → T003 → T006 → T009 → T010 (same file)
- T001, T005, T007 use the shared checks in `tests/spinners/helpers.ts`
- T012 comes after T009 and T011. T013 and T014 come last
