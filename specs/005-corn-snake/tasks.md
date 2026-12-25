---
description: "Task list for 005-corn-snake"
---

# Tasks: Corn snake spinner

**Input**: Design documents from `/specs/005-corn-snake/` (plan.md, spec.md) and the spinner core `/specs/001-spinner-core/`

**Tests**: Test tasks are included, following Constitution VI. The look is checked with the videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the authoring-rule checks that every species must pass (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

None.

## Phase 3: User Story 1 - Recognizable as a snake that keeps slithering around a loop (Priority: P1) 🎯 MVP

**Goal**: The head circles the winding loop at a constant speed, and the body, tail and blotches follow the same track. The forked tongue flicks in and out twice per cycle

**Independent Test**: Capture the Showcase story frozen with `--at`, and check the head position, that the body is on the track, the tongue flicking in and out, and the cycle boundary (0 s and 4 s are the same picture)

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/corn-snake.test.tsx`, write tests that the body, blotches, head and tail tip share a single track (FR-004); that the body and blotches advance at the same speed with the same keyframes (FR-003, FR-005); that the tongue is forked and comes out only twice per cycle (FR-006); that there are no eyelids and no blinking (FR-007); and that the body does not close the loop (FR-008)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/corn-snake.tsx`, draw the track (`TRACK`) and, on it, the body (lines of different widths are stacked to narrow the tail), blotches, head, eyes, head mark and tail tip (FR-001, FR-002, FR-008, FR-014, FR-015)
- [x] T003 [US1] In `src/reptiles/corn-snake.tsx`, write the CSS for the body and blotches advancing (`rs-cs-go`), the head and tail tip advancing (`rs-cs-lead`) and the tongue flick (`rs-cs-flick`) (FR-003–FR-006, FR-011)
- [x] T004 [P] [US1] In `src/reptiles/corn-snake.stories.tsx`, write the Playground, Mono and Showcase stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Looks like the same species in color and in mono (Priority: P2)

**Goal**: Color with reddish-brown blotches outlined in black on orange, and mono with paper (cut-out) blotches on a single-color body

**Independent Test**: In Showcase (color and mono × light and dark backgrounds), the outline and the motion are visible

- [x] T005 [P] [US2] In `tests/reptiles/corn-snake.test.tsx`, write tests for the color palette and the mono assignment (the body and the border are ink, the blotches and the eyes are paper) (FR-009, FR-010)
- [x] T006 [US2] Decide the palette in `src/reptiles/corn-snake.tsx` (body, blotch, blotch border, eye, tongue) and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose the behavior and the morph (Priority: P3)

**Goal**: Two behaviors (Slither / Tail rattle) and five morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which line up everything that can be chosen), check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/reptiles/corn-snake.test.tsx`, write tests for the motion of each behavior (tail vibration, head strike; FR-012, FR-013); that there is no rattle at the tail tip (FR-014); the palette of each morph; the Amelanistic colors (FR-016); the Anerythristic colors (FR-017); and the handling of unknown names
- [x] T008 [US3] Write the behaviors and morphs into the metadata in `src/reptiles/corn-snake.tsx`, and put the motion rules under the behavior classes (`rs-cs-b-<behavior>`)
- [x] T009 [US3] In `src/reptiles/corn-snake.tsx`, add the vibrating tail (hidden by default), the part of the neck that extends, and the motion of the behavior "Tail rattle" (`rs-cs-rattle`, `rs-cs-strike`, `rs-cs-reach`)
- [x] T010 [US3] Add the morph overrides (Amelanistic, Anerythristic, Caramel, Lavender) to the palette in `src/reptiles/corn-snake.tsx`
- [x] T011 [P] [US3] In `src/reptiles/corn-snake.stories.tsx`, add the behavior and morph controls and the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Capture Showcase frozen, look at the images and fix them (make the tail taper smoothly; move the times the tongue comes out to while the head is heading toward the inside of the loop; make the tail vibration faster and smaller)
- [x] T013 Confirm with `pnpm run build && pnpm run check:size` that it is 5 kB or less after compression (spinner core SC-005)
- [x] T014 Capture videos and stills of Showcase, Behaviors and Morphs, and a video under reduced motion (for the PR artifacts)
- [ ] T015 Register (`pnpm run registry`). Done by whoever integrates the species branches

## Dependencies & Execution Order

- T002 → T003 → T006 → T008–T010 (same file)
- T001, T005 and T007 are in the same test file
- T012–T014 come last. T015 comes after merging into main
