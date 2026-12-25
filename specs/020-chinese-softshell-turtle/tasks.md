---
description: "Task list for 020-chinese-softshell-turtle"
---

# Tasks: Chinese softshell turtle spinner

**Input**: Design documents from `/specs/020-chinese-softshell-turtle/` (plan.md, spec.md) and the spinner
core `/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog, capture script and the checks shared by all species
(`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

Nothing to add.

## Phase 3: User Story 1 - Recognizable as a softshell turtle stretching its long neck to breathe through its snout (Priority: P1) 🎯 MVP

**Goal**: Neck drawn back → the neck stretches slowly → ripples spread from the snout tip → the neck draws
back slowly, repeating without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the drawn-back pose, the
middle of the stretch, the fully stretched pose with ripples, and the middle of the drawing back

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/chinese-softshell-turtle.test.tsx`, write tests that the neck stretches
      slowly, holds and draws back about as slowly (FR-007); that two ripples centered on the snout tip are
      visible only while the neck is fully stretched and fade (FR-008); that only the neck and the ripples move
      (FR-010); and that the neck moves front to back only and the head is never hidden completely (FR-009)
- [x] T002 [P] [US1] In `tests/reptiles/chinese-softshell-turtle.test.tsx`, write tests for the smooth shell
      without seams, rim ring, keel or teeth (FR-002); the tubular snout and the long neck (FR-003); the webbed
      paddles with exactly three claws (FR-004); the short tail (FR-005); that the shell lies on top, does not
      show through and does not stretch or shrink (FR-006); that the artwork without animation is the stretched
      pose without ripples (FR-019); and that nothing but the animal and the ripples is drawn (FR-020)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/chinese-softshell-turtle.tsx`, draw the artwork seen from directly above
      (ripple rings, tail, limbs with webbed three-clawed feet, head and neck with the tubular snout, the shell
      laid on top of them, blotches) (FR-001 to FR-006, FR-019, FR-020)
- [x] T004 [US1] In `src/reptiles/chinese-softshell-turtle.tsx`, write the CSS for the neck (`rs-st-rise`) and
      the ripples (`rs-st-ripple`, the second ring delayed) of the "snorkel" behavior (FR-007 to FR-010, FR-018)
- [x] T005 [P] [US1] In `src/reptiles/chinese-softshell-turtle.stories.tsx`, write the Playground, Mono and
      Showcase stories

**Checkpoint**: The motion repeats seamlessly every 6 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with an olive shell, darker blotches and lighter olive skin, and mono with paper (cut-out)
blotches and eyes on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the smooth shell, the thin
snout, the webbed feet and the motion are visible

- [x] T006 [P] [US2] In `tests/reptiles/chinese-softshell-turtle.test.tsx`, write tests for the color palette
      (FR-014) and the mono assignment (the shell, the skin and the ripples are ink; the blotches and the eyes
      are paper; FR-015)
- [x] T007 [US2] Decide the palette (shell, blotch, skin, eye, water) in
      `src/reptiles/chinese-softshell-turtle.tsx`, and confirm in Showcase that it is distinguishable on both a
      white and a dark background

## Phase 4b: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: Three behaviors (snorkel / swim / strike) and two morphs (Normal / Albino) can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be
chosen) and Showcase with `behavior:swim` and `behavior:strike`, check the differences in motion and colors

- [x] T008 [P] [US3] In `tests/reptiles/chinese-softshell-turtle.test.tsx`, write tests for the diagonal
      pairing of the limbs and the half-cycle offset between the pairs when swimming (FR-012); the webbing spread
      on the backward stroke and folded on the return, the neck staying forward and the absence of ripples
      (FR-013); the wait, the fast shot and the slow return of the strike, with still limbs and no ripples
      (FR-010, FR-011); the albino colors and its missing blotches (FR-016); that a morph changes colors only
      (FR-017); and the handling of unknown names
- [x] T009 [US3] Write the behaviors and the morphs into the metadata in
      `src/reptiles/chinese-softshell-turtle.tsx` (Japanese and English names and descriptions), and write the
      motion rules under the behavior classes (`rs-st-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/chinese-softshell-turtle.tsx`, add the motion of the "swim" behavior
      (`rs-st-row` and `rs-st-feather` with a per-limb delay, `rs-st-yaw`, `rs-st-reach`) (FR-012, FR-013)
- [x] T011 [US3] In `src/reptiles/chinese-softshell-turtle.tsx`, add the motion of the "strike" behavior
      (`rs-st-snap`, `rs-st-lunge`) (FR-011)
- [x] T012 [US3] Add the albino overrides to the palette in `src/reptiles/chinese-softshell-turtle.tsx`
      (FR-016, FR-017)
- [x] T013 [P] [US3] In `src/reptiles/chinese-softshell-turtle.stories.tsx`, add the behavior and morph
      controls and the `Behaviors` and `Morphs` stories

## Phase 5: Polish

- [x] T014 Capture Showcase frozen (`--at`) for each behavior, and the `Behaviors` and `Morphs` stories, and
      check by looking at the images whether it reads as the species, whether anything that must not be drawn is
      present, whether anything leaves the frame, whether it jumps at the seam of the cycle, and whether the
      behaviors and the morphs can be told apart. If something is off, fix it and capture again
- [x] T015 After `pnpm run registry` (locally only; do not commit), get
      `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` to pass, and
      confirm with `pnpm run check:size` that the component is 5 kB or less after compression (spinner core
      SC-005)
- [ ] T016 Capture a video and stills of Showcase, videos and stills of `Behaviors` and `Morphs`, and a video
      under reduced motion (for the PR artifacts; done by whoever integrates the branches)

## Dependencies & Execution Order

- T003 → T004 → T007 → T009 → T010 → T011 → T012 (same file)
- T001, T002, T006 and T008 are in the same test file. They can be written alongside the implementation
- T005 → T013 (same file)
- T014 → T015 → T016 (last)
- Registering the species (`src/species.ts` and so on) is not included in these tasks. Whoever integrates the
  branches does it after the species branches are merged into `main`
