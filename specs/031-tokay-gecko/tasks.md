---
description: "Task list for 031-tokay-gecko"
---

# Tasks: Tokay gecko spinner

**Input**: Design documents from `/specs/031-tokay-gecko/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared test helpers (`tests/spinners/helpers.ts`) of
the spinner core (001). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a tokay gecko by its wide gape (Priority: P1) 🎯 MVP

**Goal**: The mouth opens wide, stays open with two barks and closes again, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at 0,0.6,1.8,2.2,2.6,3.5,4`, capture it, and check the
closed mouth, the opening, the bark, the held gape and the seam

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/spinners/tokayGecko.test.tsx`, write tests that the upper head and the lower jaw
      rotate in opposite directions around the same hinge and open 40° or more (FR-005), that the mouth is open for
      more than half of the cycle and closed at the seam (FR-005), that the inside of the mouth is flat by default
      (FR-005), that the two barks widen the jaws and jerk the head forward (FR-006), that there are no eyelids and
      no blinking (FR-004), and that every foot has five wide toes (FR-003)

### Implementation for User Story 1

- [x] T002 [US1] In `src/spinners/TokayGecko.tsx`, write the metadata (`TOKAY_GECKO_INFO`) and draw the artwork
      seen from the side (trunk, tail, four limbs with fanned toes, upper head with the eye and the ear opening,
      lower jaw, inside of the mouth) (FR-001 to FR-004, FR-011)
- [x] T003 [US1] In `src/spinners/TokayGecko.tsx`, write the CSS for the gape (`rs-tg-bite`, `rs-tg-show`,
      `rs-tg-rear`) (FR-005, FR-006, FR-014)
- [x] T004 [P] [US1] In `src/spinners/TokayGecko.stories.tsx`, write the Playground, Mono and Showcase stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with orange spots on blue-gray, and mono with the spots, the eye and the open mouth cut out of
a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the opening
mouth are visible

- [x] T005 [P] [US2] In `tests/spinners/tokayGecko.test.tsx`, write tests for the color palette and the mono
      assignment (the body, the pupil and the wall are ink; the spots, the eye and the mouth are paper) (FR-012,
      FR-013)
- [x] T006 [US2] Decide the palette (body, spots, eye, pupil, mouth, wall) in `src/spinners/TokayGecko.tsx`,
      add the lip line so that the closed mouth reads in mono, and confirm in Showcase that it is distinguishable
      on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (threat gape / wall walk / call) and 4 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/spinners/tokayGecko.test.tsx`, write tests for the wall walk (upright
      placement, diagonal pairs, same-side limbs not together, wall marks only here and sliding toward the tail;
      FR-001, FR-007, FR-008), the call (three quivers then four two-note cries, a slightly open mouth, sound marks
      only at the cries; FR-009), the separation of the signals (FR-010), the palette of each morph (FR-015 to
      FR-018) and the handling of unknown names
- [x] T008 [US3] In `src/spinners/TokayGecko.tsx`, add the wall marks (hidden by default) and the motion of the
      "wall walk" behavior (`rs-tg-step`, `rs-tg-scroll`, `rs-tg-sway`, the upright placement)
- [x] T009 [US3] In `src/spinners/TokayGecko.tsx`, add the throat and the sound marks (hidden by default) and
      the motion of the "call" behavior (`rs-tg-croak`, `rs-tg-cry`, `rs-tg-peep`, `rs-tg-ring`)
- [x] T010 [US3] Add the morph differences (Powder Blue, Granite, Leucistic) to the palette in
      `src/spinners/TokayGecko.tsx`
- [x] T011 [P] [US3] In `src/spinners/TokayGecko.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Capture the Showcase stopped at several times for each behavior, the `Behaviors` and `Morphs`
      stories, a large and a small size and the reduced-motion rest pose; look at the images and fix the artwork
      (legs separated into a hind and a fore pair, a slimmer tail, a flatter throat so that it does not read as a
      vocal sac, a visible cackle)
- [x] T013 Confirm with `pnpm run registry && pnpm run format && pnpm run lint && pnpm run typecheck &&
  pnpm run test && pnpm run build && pnpm run check:size` that every check passes and that the component is
      5 kB or less after compression (spinner core SC-005); restore the generated files before committing
- [ ] T014 Register the species (`pnpm run registry`) and attach the Showcase videos and stills to the PR (done
      by the integrator after the species branch is merged)

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 → T010 (same file)
- T001, T005 and T007 use the shared checks in `tests/spinners/helpers.ts`
- T012 and T013 come after the implementation. T014 comes last
