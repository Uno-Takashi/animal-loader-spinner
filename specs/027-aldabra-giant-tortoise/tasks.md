---
description: "Task list for 027-aldabra-giant-tortoise"
---

# Tasks: Aldabra giant tortoise spinner

**Input**: Design documents from `/specs/027-aldabra-giant-tortoise/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
stills captured from the Showcase story.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared test helpers of the spinner core (001). No
additional setup.

## Phase 2: Foundational

None (the checks for the conventions every species follows are already in `tests/helpers.ts`).

## Phase 3: User Story 1 - Recognizable as a giant tortoise walking with its shell held high (Priority: P1) 🎯 MVP

**Goal**: The four columnar legs step in the tortoise's order, without a break, under a shell that stays clear
of the ground

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the leg positions at
several times and that the picture at 0 s equals the picture at 4 s

### Tests for User Story 1

- [x] T001 [P] [US1] In `tests/reptiles/aldabra-giant-tortoise.test.tsx`, write tests for the touchdown order
      and the pairing of diagonal legs (FR-006), the time on the ground being longer than the time in the air
      (FR-006), the head and neck not moving in the walk (FR-007), the legs being columns with clearance under
      the shell and no webbing or spurs (FR-004), and the shell being on top, rigid and opaque (FR-010)

### Implementation for User Story 1

- [x] T002 [US1] In `src/reptiles/aldabra-giant-tortoise.tsx`, write the metadata, the types and the artwork
      seen from the side (shell, seams, four legs, neck, head, tail) (FR-001 to FR-005, FR-010, FR-011, FR-016)
- [x] T003 [US1] In `src/reptiles/aldabra-giant-tortoise.tsx`, write the CSS for the step (`rs-ag-step`) with
      its delays and for the pitch of the body (`rs-ag-rock`) (FR-006, FR-007, FR-014)
- [x] T004 [P] [US1] In `src/reptiles/aldabra-giant-tortoise.stories.tsx`, write the Playground, Mono, Showcase
      and Behaviors stories

**Checkpoint**: The walk repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Looks like the same species in color and in mono (Priority: P2)

**Goal**: Color with a plain gray-brown shell and gray skin, and mono with a one-color silhouette and cut-out
seams

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the motion are
visible

- [x] T005 [P] [US2] In `tests/reptiles/aldabra-giant-tortoise.test.tsx`, write tests for the color palette
      (FR-012), the mono assignment (FR-013) and the shell carrying seams only, in the stated numbers (FR-002)
- [x] T006 [US2] Decide the palette (shell, seam, skin, far, gap, eye) in
      `src/reptiles/aldabra-giant-tortoise.tsx`, and confirm in Showcase that it is distinguishable on both a white
      and a dark background

## Phase 5: User Story 3 - Choose the behavior and the morph (Priority: P3)

**Goal**: 3 behaviors (walk / neck stretch / withdraw) can be chosen; the only morph is the wild type

**Independent Test**: With the `Behaviors` story (which lays out every behavior), check that the three motions
differ and the artwork does not

- [x] T007 [P] [US3] In `tests/reptiles/aldabra-giant-tortoise.test.tsx`, write tests for the order and timing
      of the neck stretch (FR-008) and of the head withdrawal (FR-009), that each behavior's motion is not mixed
      into the others, the single morph (FR-015), the rest pose (FR-016) and the handling of unknown names
- [x] T008 [US3] In `src/reptiles/aldabra-giant-tortoise.tsx`, add the motion of the "neck stretch" behavior
      (`rs-ag-raise`, `rs-ag-extend`, `rs-ag-slide`, `rs-ag-tilt`) (FR-008)
- [x] T009 [US3] In `src/reptiles/aldabra-giant-tortoise.tsx`, add the motion of the "withdraw" behavior
      (`rs-ag-duck`, `rs-ag-shrink`, `rs-ag-pull`, `rs-ag-level`) (FR-009)

## Phase 6: Polish

- [x] T010 Capture the Showcase stopped at several times for each behavior and the Behaviors story, look at
      the images, and fix what does not read as the species, leaves the frame or does not visibly move
- [x] T011 Confirm with `pnpm run registry && pnpm run format && pnpm run lint && pnpm run typecheck &&
  pnpm run test && pnpm run build && pnpm run check:size` that every check passes and the component is 5 kB
      or less after compression (spinner core SC-005); restore the generated files before committing
- [ ] T012 Register the species (`pnpm run registry`) and attach the videos and stills to the PR (done by the
      integrator after the species branches are merged)

## Phase 7: Fix - the edge of the near legs follows the skin color

**Goal**: With `secondaryColor` in color, no rim in the default gray shows around the recolored near legs
(FR-012)

**Independent Test**: Render the Playground story in color with `secondaryColor` set, and check that each near
leg is one color from side to side; without `secondaryColor`, the stills are the same as before

- [x] T013 In `tests/reptiles/aldabra-giant-tortoise.test.tsx`, require the `gap` token in color to refer to the
      skin token, with and without `secondaryColor`, and the edge and the leg to be painted with the `gap` and
      `skin` tokens (FR-012); the test fails before T014
- [x] T014 In `src/reptiles/aldabra-giant-tortoise.tsx`, make the color value of `gap` a reference to the skin
      token (`var(--rs-skin)`)
- [x] T015 Capture color and mono with and without `secondaryColor` before and after, and confirm that only
      color with `secondaryColor` changes

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 (same file)
- T001, T005 and T007 are in one test file and are written alongside the implementation
- T010 and T011 come last
- T013 → T014 → T015
