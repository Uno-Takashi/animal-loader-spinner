---
description: "Task list for 012-frilled-lizard"
---

# Tasks: Frilled lizard spinner

**Input**: Design documents from `/specs/012-frilled-lizard/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks for the
conventions shared by every species (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

- [x] T001 Research the behaviors, the morphology and whether morphs are traded, confirm that the source URLs
      open and that the bibliographic details of the papers match Crossref, and write them under "Sources" in
      `specs/012-frilled-lizard/spec.md` (also write what could not be verified: hiding against a tree trunk,
      captive-bred morphs)

## Phase 3: User Story 1 - Recognizable as a frilled lizard by its frill display (Priority: P1) 🎯 MVP

**Goal**: The mouth opens, the frill spreads around the head, the tail lashes, the frill folds and the mouth
closes. It repeats without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the closed rest pose, the
frill starting to grow with the mouth already open, the full ruff, and the frill gone with the mouth still
closing. The 2 frames from `--at 0,4` are the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/reptiles/frilled-lizard.test.tsx`, write tests that the tail is longer than the
      head and body together and that there are four slender limbs (FR-002), that the rest pose has the frill
      hidden and the mouth closed (FR-003), that the mouth opens once per cycle and the frill spreads only while
      it is open (FR-004, FR-009), that the erected frill is at least twice as tall as the head is long and has
      radiating ridges (FR-005), and that the tail lashes only while the frill is spread (FR-006)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/frilled-lizard.tsx`, draw the artwork seen from the side (tail, hind legs,
      forelimbs, torso, folded frill, spread frill with ridges, lower jaw with the inside of the mouth, head, eye)
      (FR-001 to FR-003, FR-005, FR-011)
- [x] T004 [US1] In `src/reptiles/frilled-lizard.tsx`, write the CSS for the gape (`rs-fl-gape`), the frill
      (`rs-fl-spread`), the tail lash (`rs-fl-lash`) and the breathing (`rs-fl-breathe`) (FR-004, FR-006, FR-009,
      FR-014)
- [x] T005 [P] [US1] In `src/reptiles/frilled-lizard.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a grey-brown body, an orange-red frill and a yellow mouth, and mono with cut-out ridges,
mouth and eye on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline, the erected frill
and the head in front of it are visible

- [x] T006 [P] [US2] In `tests/reptiles/frilled-lizard.test.tsx`, write tests for the color palette (FR-012)
      and the mono assignment (the body and the frill are ink; the ridges, the mouth, the eye and the separating
      edges are paper. FR-013)
- [x] T007 [US2] Decide the palette (body, ridges, frill, mouth, eye, separating edge) in
      `src/reptiles/frilled-lizard.tsx`, lay the separating edge under the head, the jaw and the spread frill, and
      confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior (Priority: P3)

**Goal**: 3 behaviors (frill display / bipedal run / freeze) can be chosen; there is one morph

**Independent Test**: With the `Behaviors` story (which lays out everything that can be chosen), check the
differences in motion

- [x] T008 [P] [US3] In `tests/reptiles/frilled-lizard.test.tsx`, write tests for the motion of each behavior
      (the front of the body raised for the whole run, the hanging forelimbs, the alternating stride; the crouch
      held for more than half of the freeze; FR-007, FR-008), that the frill and the gape belong only to the
      frill display (FR-009, FR-010), that only the lizard is drawn (FR-011), the single morph (FR-015) and the
      handling of unknown names
- [x] T009 [US3] Write the behaviors and the morph into the metadata in `src/reptiles/frilled-lizard.tsx`, and
      put the motion rules under the behavior classes (`rs-fl-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/frilled-lizard.tsx`, add the motion of the "bipedal run" behavior
      (`rs-fl-rear`, `rs-fl-dangle`, `rs-fl-stride`, `rs-fl-hold`) and of the "freeze" behavior (`rs-fl-crouch`)
- [x] T011 [P] [US3] In `src/reptiles/frilled-lizard.stories.tsx`, add the `Behaviors` story (no `Morphs`
      story: there is one morph)

## Phase 6: Polish

- [x] T012 Freeze Showcase and Behaviors, capture them, look at the images and fix (3 recaptures: r1 found the
      forelimbs sticking out stiffly in the run and a freeze that was hard to tell from the rest pose; r2 hung the
      forelimbs from the shoulder and deepened the crouch from 9° to 12°; r3 widened the stride so that the two
      hind legs separate, and checked the seam, the reduced-motion pose and the 24-pixel size)
- [x] T013 Regenerate the local registry with `pnpm run registry`, and run `format`, `lint`, `typecheck`,
      `test`, `build` and `check:size` (2.80 kB after compression, under the 5 kB limit. The generated files are
      not committed)
- [ ] T014 Capture the videos and stills of Showcase and Behaviors, and a video with reduced motion, and
      upload them to the PR's artifacts (done by whoever opens the PR)

## Dependencies & Execution Order

- T001 → T002 and later (write only the behaviors verified in the sources)
- T003 → T004 → T007 → T009 → T010 (same file)
- T002, T006 and T008 are in the same test file. T005 → T011 are in the same story file
- T012 to T014 come last. The species registration (committing the generated files) is done by the integrator
