---
description: "Task list for 018-japanese-rat-snake"
---

# Tasks: Japanese rat snake spinner

**Input**: Design documents from `/specs/018-japanese-rat-snake/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog, the capture script and the shared test checks (`tests/helpers.ts`) of
the spinner core (001). No additional setup.

## Phase 2: Foundational

- [x] T001 Research the behaviors, the morphology and the color forms, open every source URL, confirm the
      papers with Crossref, and write `specs/018-japanese-rat-snake/spec.md` and `checklists/requirements.md`
      (tail vibration could not be confirmed for this species, so it is listed as not built)

## Phase 3: User Story 1 - Recognizable as a snake that climbs straight up a tree trunk (Priority: P1) 🎯 MVP

**Goal**: The snake keeps gliding up an upright trunk, its bends and the bark marks moving down together,
without a break

**Independent Test**: Freeze the Showcase story with `--at 0,1,2,3,4`, capture it, and check that the bends
and the bark marks have moved down together, that the snake stays on the face of the trunk, and that the
captures at 0 and 4 seconds are the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/reptiles/japanese-rat-snake.test.tsx`, write tests that the body, the pattern
      and the head share one open track of equal bend pairs (FR-005), that the body thins toward the tail in
      small steps and the head is wider than the neck (FR-002), that the lines advance one bend pair per cycle
      while the track scrolls back by its height and the bark marks move by the same amount (FR-003), that the
      trunk is drawn first with the whole snake after it and nothing clipped (FR-001, FR-004), and that there
      are no eyelids, no rattle, no vibration, no fangs (FR-006 to FR-008)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/japanese-rat-snake.tsx`, write the metadata, the track, and the artwork (the
      trunk with its edges and bark marks, the 16 body lines, the head with eyes and the streak behind them)
      (FR-001, FR-002, FR-004 to FR-008)
- [x] T004 [US1] In `src/reptiles/japanese-rat-snake.tsx`, write the CSS for the climb: the advance along the
      track (`rs-jr-go`), the head (`rs-jr-lead`), the scroll of the track (`rs-jr-scroll`) and the bark
      (`rs-jr-bark`) (FR-003, FR-011)
- [x] T005 [P] [US1] In `src/reptiles/japanese-rat-snake.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds and the artwork stays inside the frame

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with an olive green striped snake on a brown trunk, and mono with an ink snake that stays
distinct from a trunk drawn by its edges and marks

**Independent Test**: In Showcase (color and mono × light and dark background), the outline of the snake, the
trunk and the motion are visible

- [x] T006 [P] [US2] In `tests/reptiles/japanese-rat-snake.test.tsx`, write tests for the color palette (olive
      body, four stripe layers, brown trunk with darker edges) and the mono assignment (the snake, the trunk
      edges and the marks are ink; the stripes, the eyes and the trunk face are paper) (FR-009, FR-010)
- [x] T007 [US2] Decide the palette (body, stripe, eye, tongue, bark, rim) and add the four stripes in
      `src/reptiles/japanese-rat-snake.tsx`, and confirm in Showcase that the snake is distinguishable from the
      trunk and from both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 2 behaviors (climb a tree trunk / slither) and 3 morphs (Normal, Albino, Juvenile) can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion, scene and colors

- [x] T008 [P] [US3] In `tests/reptiles/japanese-rat-snake.test.tsx`, write tests for "Slither" (no tree, the
      quarter turn, the same motions at twice the speed, the tongue twice per cycle; FR-012, FR-013), for the
      tongue staying in during the climb (FR-013), for the Albino colors and missing pattern (FR-014), for the
      Juvenile crossbars (FR-015), that morphs have no rules for shape or motion (FR-016), and for the handling
      of unknown names
- [x] T009 [US3] In `src/reptiles/japanese-rat-snake.tsx`, add the "Slither" behavior: the quarter turn, the
      hidden trunk, the faster lap, and the forked tongue (hidden by default) with `rs-jr-flick`
- [x] T010 [US3] In `src/reptiles/japanese-rat-snake.tsx`, add the Albino and Juvenile palette differences and
      the crossbar lines shown only under `rs-jr-m-juvenile`
- [x] T011 [P] [US3] In `src/reptiles/japanese-rat-snake.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T012 Look at the captures and fix: extend the stripes into the taper so that the tail does not read as
      a separate part, draw the trunk edges as two bars so that no hairline shows around the trunk in mono,
      widen the body to 8 and thin the bark marks so that the snake survives at 24 px, and keep the tongue tip
      and the tail tip inside the frame (FR-017)
- [x] T013 Run `pnpm run registry` locally and confirm format, lint, typecheck, test, build and
      `pnpm run check:size` (5 kB or less after compression; spinner core SC-005), then restore the generated
      files (the integrator commits the registry)
- [ ] T014 Capture the Showcase, Behaviors and Morphs videos and stills and a video with reduced motion, and
      upload them to the PR's artifacts (done by the integrator when the PR is opened)

## Dependencies & Execution Order

- T001 → everything else (the spec comes first)
- T003 → T004 → T007 → T009 → T010 (same file)
- T002, T006 and T008 are in the same test file and follow the implementation they check
- T012 comes after T011. T013 and T014 come last
