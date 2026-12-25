---
description: "Task list for 015-armadillo-lizard"
---

# Tasks: Armadillo girdled lizard spinner

**Input**: Design documents from `/specs/015-armadillo-lizard/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks in
`tests/spinners/helpers.ts`. No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as an armadillo girdled lizard by the tail-biting ring (Priority: P1) 🎯 MVP

**Goal**: The ring loosens, closes on the tail, is held still and loosens again, without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the loose pose, the open
mouth, the closed ring and the seam of the cycle

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/spinners/armadilloLizard.test.tsx`, write tests that it is seen side-on
      (FR-001), that the body is one nested chain rooted at the hips, that every part of the back carries spines
      and the belly none (FR-003, FR-004), that seams run across every segment (FR-005), that the tail is about
      half the ring (FR-006), and that the tail is drawn under the head and the jaw belongs to the head (FR-008)
- [x] T002 [P] [US1] In `tests/spinners/armadilloLizard.test.tsx`, write tests for the order of the motion
      (FR-007), the jaw (FR-008), the hold (FR-009), that nothing spins, rolls or travels (FR-010), that the tail
      is never shed (FR-011) and that the still artwork is the closed ring (FR-016)

### Implementation for User Story 1

- [x] T003 [US1] In `src/spinners/ArmadilloLizard.tsx`, draw the artwork: the ring of nested segments (head,
      trunk, hips, tail), spines, belly band, seams, limbs, jaw and eye (FR-001 to FR-006, FR-012)
- [x] T004 [US1] In `src/spinners/ArmadilloLizard.tsx`, write the CSS for the loosening and tightening
      (`rs-al-loose-h`, `rs-al-loose-t`), the jaw (`rs-al-gape`) and the centering shift (`rs-al-shift`) (FR-007
      to FR-011, FR-015)
- [x] T005 [P] [US1] In `src/spinners/ArmadilloLizard.stories.tsx`, write the Playground, Mono, Showcase and
      Behaviors stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds and the loosened ring stays inside the frame

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a straw-brown back and a yellow belly, and mono with cut-out seams on a single-color
silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the spiny ring, the gap of the
mouth and the motion are visible

- [x] T006 [P] [US2] In `tests/spinners/armadilloLizard.test.tsx`, write tests for the color palette and the
      mono assignment (the body and the belly are ink; the seams and the eye are paper) (FR-013, FR-014)
- [x] T007 [US2] Decide the palette (body, belly, scale, eye) in `src/spinners/ArmadilloLizard.tsx`, and
      confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: The one behavior (tail-biting ring) and the one morph (wild type) can be chosen by name

**Independent Test**: With the `Behaviors` story, check the behavior; pass unknown names and check the fallback

- [x] T008 [P] [US3] In `tests/spinners/armadilloLizard.test.tsx`, write tests for the defaults, the selection
      by name, the handling of unknown names and that there is only the wild type (FR-017)
- [x] T009 [US3] Write the behavior and the morph into the metadata in `src/spinners/ArmadilloLizard.tsx`
      (names and descriptions in Japanese and English), with the motion rules under `rs-al-b-tail-bite`

## Phase 5: Polish

- [x] T010 Stop the Showcase at 0, 0.5, 0.9, 1.5, 2.3, 3 and 4 seconds, look at the captures, and fix what does
      not look like the species, leaves the frame or melts into a background
- [x] T011 Confirm with `pnpm run build && pnpm run check:size` (after a local `pnpm run registry`) that it is
      5 kB or less after compression (spinner core SC-005)
- [ ] T012 Register the species (`pnpm run registry`) and capture the Showcase video and stills and a video
      with reduced motion for the PR (done by the integrator after the species branches are merged)

## Dependencies & Execution Order

- T001, T002, T006, T008 use `tests/spinners/helpers.ts` (already in place)
- T003 → T004 → T007 → T009 (same file)
- T010 comes after T005. T011 and T012 come last
