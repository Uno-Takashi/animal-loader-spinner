---
description: "Task list for 011-blue-tongued-skink"
---

# Tasks: Blue-tongued skink spinner

**Input**: Design documents from `/specs/011-blue-tongued-skink/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the checks shared by all species
(`tests/helpers.ts`) of the spinner core (001). No additional setup.

## Phase 2: Foundational

No additional foundation.

## Phase 3: User Story 1 - Recognizable as a blue-tongued skink by its blue-tongue threat display (Priority: P1) 🎯 MVP

**Goal**: Opening the mouth, pushing the tongue out, showing it, retracting it and closing the mouth repeat
without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the closed mouth, the open
mouth with the tongue, and the inflated trunk

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/blue-tongued-skink.test.tsx`, write tests for the shape (four short
      limbs, a tail shorter than the head and trunk, no parts for spines or a frill; FR-002 to FR-004), the bands
      and the streak behind the eye (FR-005), the order of the threat (the tongue comes out after the mouth has
      opened, the mouth closes after the tongue is back in, the tongue stays out for at least 30 %; FR-006), the
      broad tongue (FR-007), the inflated trunk (FR-008) and that the mouth never gapes without the tongue
      (FR-009)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/blue-tongued-skink.tsx`, draw the artwork seen from the side (tail, trunk,
      bands, four limbs, head, lower jaw, eye, mouth interior, threat tongue) (FR-001 to FR-005, FR-007)
- [x] T003 [US1] In `src/reptiles/blue-tongued-skink.tsx`, write the CSS for the threat (`rs-bt-rear`,
      `rs-bt-gape`, `rs-bt-show`, `rs-bt-puff`) (FR-006, FR-008, FR-009, FR-015)
- [x] T004 [P] [US1] In `src/reptiles/blue-tongued-skink.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with dark bands on brown, a pink mouth and a blue tongue, and mono with cut-out bands and
mouth on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline, the open mouth
and the tongue are visible

- [x] T005 [P] [US2] In `tests/reptiles/blue-tongued-skink.test.tsx`, write tests for the color palette (the
      tongue is blue and the mouth interior pink; FR-013) and the mono assignment (the body and the tongue are
      ink; the bands, the edges, the eye and the mouth interior are paper; FR-014)
- [x] T006 [US2] Decide the palette (body, bands, edges, eye, mouth interior, tongue) in
      `src/reptiles/blue-tongued-skink.tsx`, and confirm in Showcase that it is distinguishable on both a white and
      a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (tongue display / tongue flick / belly walk) and 3 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/reptiles/blue-tongued-skink.test.tsx`, write tests for the motion of each
      behavior (the tongue flick has two flicks and no gape; the belly walk has diagonal limbs half a cycle apart
      and no gape; FR-010, FR-011), the motionless tail (FR-012), the palette of each morph (the Albino has no
      black and no blue; the Hypermelanistic is close to black; FR-016, FR-017) and the handling of unknown names
- [x] T008 [US3] In `src/reptiles/blue-tongued-skink.tsx`, add the scenting tongue tip (hidden by default) and
      its motion (`rs-bt-flick`, `rs-bt-sniff`)
- [x] T009 [US3] In `src/reptiles/blue-tongued-skink.tsx`, add the walking motion (`rs-bt-step`, `rs-bt-nod`)
- [x] T010 [US3] Add the morph differences (Albino, Hypermelanistic) to the palette in
      `src/reptiles/blue-tongued-skink.tsx`
- [x] T011 [P] [US3] In `src/reptiles/blue-tongued-skink.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Freeze the Showcase with `--at`, capture it, look at the images and fix (does it read as the
      species, the outline, staying inside the frame, telling the behaviors apart, the seam of the cycle). Three
      times or more
- [x] T013 Pass `pnpm run registry && pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test
  && pnpm run build && pnpm run check:size`, and confirm that it is 5 kB or less after compression (spinner
      core SC-005). The generated files are not committed
- [ ] T014 Capture the videos and stills of Showcase, Behaviors and Morphs, and a video with reduced motion
      (done by the integrator when opening the PR)
- [ ] T015 The registration (committing what `pnpm run registry` generates) and the PR are done by the
      integrator of the species branches

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 → T010 (same file)
- T001, T005 and T007 are in the same file (tests). They can be written in parallel with the implementation
- T012 comes after T002–T011. T013 and T014 come last
