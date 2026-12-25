---
description: "Task list for 003-bearded-dragon"
---

# Tasks: Central bearded dragon spinner

**Input**: Design documents from `/specs/003-bearded-dragon/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with the
videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the checks for the
conventions shared by every species (`tests/helpers.ts`). No additional setup.

## Phase 2: Foundational

- [x] T001 Research the behaviors, the morphology and the morphs that are traded, confirm that the source URLs
      open and that the bibliographic details of the papers match Crossref, and write them under "Sources" in
      `specs/003-bearded-dragon/spec.md` (also write what could not be verified)

## Phase 3: User Story 1 - Recognizable as a bearded dragon by its arm wave (Priority: P1) 🎯 MVP

**Goal**: The near-side forelimb circles twice, is lowered, and then the head is slowly lowered once. It
repeats without a break

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the circling forelimb, the
3 limbs on the ground and the bow. The 2 frames from `--at 0,4` are the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/reptiles/bearded-dragon.test.tsx`, write tests that there are 4 limbs and only
      the near-side forelimb circles (FR-004), that the forelimb makes 2 turns per cycle and the elbow bends only
      while it circles (FR-003), that the head is lowered only once, after the forelimb is lowered (FR-005), and
      that the arm wave has no fast head bobbing and no black "beard" (FR-006)

### Implementation for User Story 1

- [x] T003 [US1] In `src/reptiles/bearded-dragon.tsx`, draw the artwork seen directly from the side (head,
      lower jaw, "beard", spines behind the lower jaw and on the flanks, torso, pattern on the back, tail, limbs)
      (FR-001, FR-002, FR-013)
- [x] T004 [US1] In `src/reptiles/bearded-dragon.tsx`, write the CSS for the forelimb rotation (`rs-bd-wave`),
      the elbow bend (`rs-bd-flex`), the bow (`rs-bd-bow`) and the breathing (`rs-bd-breathe`) (FR-003 to FR-006,
      FR-009)
- [x] T005 [P] [US1] In `src/reptiles/bearded-dragon.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with a sandy body, a darker pattern and a pale "beard", and mono with a cut-out pattern and
forelimb edge on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the forelimb
overlapping the torso are visible

- [x] T006 [P] [US2] In `tests/reptiles/bearded-dragon.test.tsx`, write tests for the color palette (FR-007)
      and the mono assignment (the body and the "beard" are ink; the pattern, the forelimb edge, the eye and the
      inside of the mouth are paper. FR-008)
- [x] T007 [US2] Decide the palette (body, pattern and edges, beard, black beard, eye, inside of the mouth) in
      `src/reptiles/bearded-dragon.tsx`, lay the edge lines under the near-side limbs, and confirm in Showcase that
      it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose a behavior and a morph (Priority: P3)

**Goal**: 3 behaviors (arm wave / head bob / gaping) and 5 morphs can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T008 [P] [US3] In `tests/reptiles/bearded-dragon.test.tsx`, write tests for the motion of each behavior
      (the number and speed of the head bobs, the "beard" staying black and inflated, the time the mouth stays
      open; FR-010, FR-011), that the motions of other behaviors are not mixed in, the pose with motion stopped
      (FR-012), the palette of each morph, the Zero pattern (FR-014), the brightness of Hypo (FR-015) and the
      handling of unknown names
- [x] T009 [US3] Write the behaviors and the morphs into the metadata in `src/reptiles/bearded-dragon.tsx`, and
      put the motion rules under the behavior classes (`rs-bd-b-<behavior>`)
- [x] T010 [US3] In `src/reptiles/bearded-dragon.tsx`, add the motion of the "head bob" behavior (`rs-bd-bob`,
      `rs-bd-flare`), the hinge of the lower jaw, the inside of the mouth (hidden while the mouth is closed) and
      the motion of the "gaping" behavior (`rs-bd-gape`)
- [x] T011 [US3] Add the morph differences (Hypo, Red, Citrus, Zero) and the rule that removes Zero's pattern
      on the back to the palette in `src/reptiles/bearded-dragon.tsx`
- [x] T012 [P] [US3] In `src/reptiles/bearded-dragon.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 6: Polish

- [x] T013 Freeze Showcase, capture it, look at the images and fix (7 recaptures: r5 looked at how the
      forelimb circles, r6 at the elbow bend and the color of the "beard", r7 at the finish)
- [x] T014 Regenerate the local registry with `pnpm run registry`, and run `format`, `lint`, `typecheck`,
      `test`, `build` and `check:size` (3.33 kB after compression, under the 5 kB limit. The generated files are
      not committed). The `check:size` check "one kind of species CSS" fails for either component once 2 species
      are registered (the consumer's bundler cannot drop the `${T}` interpolation inside the built `var CSS`. It
      is a problem with the convention shared by every species and cannot be fixed in this species' file. Reported
      as an issue for the spinner core)
- [x] T015 Capture the videos and stills of Showcase, Behaviors and Morphs, and a video with reduced motion
      (uploading them to the PR's artifacts is done by whoever opens the PR)
- [x] T016 Fix the short tail found by an independent review (about 0.56 times the head-and-torso length): add
      FR-017 to `specs/003-bearded-dragon/spec.md`, scale the head, the torso and the limbs in
      `src/reptiles/bearded-dragon.tsx` to 0.78 times and shift them right, and extend the tail to the left edge of
      the frame (about 0.94 times). Add a test for the ratio of tail length to head-and-torso length to
      `tests/reptiles/bearded-dragon.test.tsx`, then recapture and check

## Dependencies & Execution Order

- T001 → T002 and later (write only the behaviors and morphs verified in the sources)
- T003 → T004 → T007 → T009 → T010 → T011 (same file)
- T002, T006 and T008 are in the same test file. T005 → T012 are in the same story file
- T013 to T016 come last. The species registration (committing the generated files) is done by the integrator
