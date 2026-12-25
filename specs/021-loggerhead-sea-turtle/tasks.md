---
description: "Task list for 021-loggerhead-sea-turtle"
---

# Tasks: Loggerhead sea turtle spinner

**Input**: Design documents from `/specs/021-loggerhead-sea-turtle/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species
(`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a sea turtle flying through the water on its fore flippers (Priority: P1) 🎯 MVP

**Goal**: The two fore flippers beat together, shortening at both ends of the beat, without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the forward end, the
middle and the backward end of the beat, and that the left and the right flipper mirror each other in every
shot

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/loggerhead-sea-turtle.test.tsx`, write tests that the two fore flippers
      share one timing and mirror each other (FR-009); that a flipper sweeps back and forward once per beat and
      shortens at both ends, and that the hind flippers only sway (FR-010)
- [x] T002 [P] [US1] In `tests/reptiles/loggerhead-sea-turtle.test.tsx`, write tests for the large head
      (FR-002); the heart-shaped carapace (FR-003); the 5 vertebral and 5 pairs of costal scutes and the 25
      scutes of the rim (FR-004); the four flippers without feet, toes, webbing or claws (FR-005); that nothing
      is drawn in under the shell (FR-006); that the shell lies on top and does not change shape on its own
      (FR-007); the short tail (FR-008); and that the artwork without animation is the rest pose (FR-019)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/loggerhead-sea-turtle.tsx`, draw the artwork seen from directly above (tail,
      hind flippers, fore flippers, head, the shell laid on top of them, the seams of the scutes) (FR-001 to
      FR-008, FR-019)
- [x] T004 [US1] In `src/reptiles/loggerhead-sea-turtle.tsx`, write the CSS for the beat (`rs-ls-flap`), the
      shortening of the blade (`rs-ls-bank`), the trailing hind flippers (`rs-ls-trail`) and the surge
      (`rs-ls-surge`) of the "swim" behavior (FR-009, FR-010, FR-017)
- [x] T005 [P] [US1] In `src/reptiles/loggerhead-sea-turtle.stories.tsx`, write the Playground, Mono and
      Showcase stories

**Checkpoint**: The motion repeats seamlessly every 2 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a reddish-brown shell and orange-brown, pale-margined head and flippers, and mono with
cut-out seams and eyes on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion
are visible

- [x] T006 [P] [US2] In `tests/reptiles/loggerhead-sea-turtle.test.tsx`, write tests for the color palette
      (reddish brown, no green) and the mono assignment (the shell, the skin, the scales and the ripples are ink;
      the seams and the eyes are paper) (FR-015, FR-016)
- [x] T007 [US2] Decide the palette (shell, seam, skin, scale, eye, water) in
      `src/reptiles/loggerhead-sea-turtle.tsx`, and confirm in Showcase that it is distinguishable on both a white
      and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (swim / surface to breathe / crawl up the beach) can be chosen; there is one morph

**Independent Test**: With the `Behaviors` story (which lays out everything that can be chosen) and Showcase
frozen for each behavior, check the differences in motion

- [x] T008 [P] [US3] In `tests/reptiles/loggerhead-sea-turtle.test.tsx`, write tests for the order of the
      stages of "surface to breathe" (FR-011); the ripples being hidden elsewhere and there being no bubbles
      (FR-012); the head only moving forward (FR-006); the alternating fore flippers and the diagonal pairing of
      "crawl up the beach" (FR-013); that the motions of the behaviors are not mixed (FR-014); the single morph
      (FR-018); and the handling of unknown names
- [x] T009 [US3] Write the behaviors and the morph into the metadata in
      `src/reptiles/loggerhead-sea-turtle.tsx`
- [x] T010 [US3] In `src/reptiles/loggerhead-sea-turtle.tsx`, add the ripples (hidden by default) and the
      motion of the "surface to breathe" behavior (`rs-ls-rise`, `rs-ls-scull`, `rs-ls-lift`, `rs-ls-ring`)
- [x] T011 [US3] In `src/reptiles/loggerhead-sea-turtle.tsx`, add the motion of the "crawl up the beach"
      behavior (`rs-ls-step` with a half-cycle delay for the right fore and the left hind flipper,
      `rs-ls-waddle`)
- [x] T012 [P] [US3] In `src/reptiles/loggerhead-sea-turtle.stories.tsx`, add the behavior control and the
      `Behaviors` story (no `Morphs` story: there is only one morph)

## Phase 5: Polish

- [x] T013 Capture Showcase frozen (`--at`) for each behavior, and check by looking at the images whether it
      looks like the species, whether the behaviors can be told apart, whether it stays inside the frame, and
      whether the outline survives on both backgrounds and in mono. Fix and repeat
- [x] T014 After `pnpm run registry` (locally only; do not commit), get
      `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build && pnpm run check:size`
      to pass (5 kB or less after compression; spinner core SC-005), then restore the generated files
- [ ] T015 Capture a video and stills of Showcase, a video and stills of `Behaviors`, and a video under
      reduced motion, and upload them to the PR's artifacts (done by whoever opens the PR)

## Dependencies & Execution Order

- T001, T002, T006, T008 use the checks in `tests/helpers.ts` (already there)
- T003 → T004 → T007 → T009 → T010 → T011 (same file)
- T005 → T012 (same file)
- T013 comes after T011 and T012. T014 and T015 come last
