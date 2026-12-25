---
description: "Task list for 007-japanese-gecko"
---

# Tasks: Japanese gecko spinner

**Input**: Design documents from `/specs/007-japanese-gecko/` (plan.md, spec.md) and the spinner core `/specs/001-spinner-core/`

**Tests**: Test tasks are included, following Constitution VI. The look is checked with the videos and stills attached to the PR.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the spinner core's (001) frame, catalog and capture script, and the authoring-rule checks that every species must pass (`tests/spinners/helpers.ts`). No additional setup.

## Phase 2: Foundational

- [x] T001 Verify the descriptions of behavior, morphology and morphs in `specs/007-japanese-gecko/spec.md` against the sources (open the URLs; cross-check the papers' bibliographic details against Crossref). State the points that could not be verified in the Sources section

## Phase 3: User Story 1 - Recognizable as a gecko that walks around in a circle on a wall (Priority: P1) 🎯 MVP

**Goal**: The gecko keeps going around the circle, stepping with its diagonal limbs together and bending its trunk and tail

**Independent Test**: Capture the Showcase story frozen with `--at`, and confirm that the position on the circle, the positions of the limbs and the bend of the tail differ from time to time, and that `--at 0,4` gives the same picture

### Tests for User Story 1

- [x] T002 [P] [US1] In `tests/spinners/japaneseGecko.test.tsx`, write tests that it goes once around the circle (FR-004); that the diagonal limbs move together and the limbs on the same side move in opposite directions (FR-005, FR-008); 4 steps per lap (SC-001); that the front half and the rear half swing in opposite directions, and the tail segments are nested and delayed more toward the tip (FR-006); that there is neither an eyelid element nor a blinking motion (FR-007); and that the toes are 5 wide lines with no discs (FR-002, FR-016)

### Implementation for User Story 1

- [x] T003 [US1] In `src/spinners/JapaneseGecko.tsx`, draw the artwork seen from the back (head, protruding eyes, front half, rear half, limbs, fan-shaped toes, a slender 3-segment tail, markings), curved along the circle (FR-001–FR-003, FR-016)
- [x] T004 [US1] In `src/spinners/JapaneseGecko.tsx`, write the CSS for going around the circle (`rs-jg-lap`) and for stepping (`rs-jg-step`; the per-segment amplitude and the tail delay) (FR-004–FR-006, FR-011)
- [x] T005 [P] [US1] In `src/spinners/JapaneseGecko.stories.tsx`, write the Playground, Mono and Showcase stories

**Checkpoint**: The motion repeats seamlessly every 4 seconds

## Phase 4: User Story 2 - Looks like the same species in color and in mono (Priority: P2)

**Goal**: Color with slightly darker markings on gray-brown, and mono with paper (cut-out) markings and eyes on a single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark backgrounds), the outline and the walking motion are visible

- [x] T006 [P] [US2] In `tests/spinners/japaneseGecko.test.tsx`, write tests for the color palette (no vivid colors) and the mono assignment (the body is ink, the markings and the eyes are paper) (FR-009, FR-010)
- [x] T007 [US2] Decide the palette in `src/spinners/JapaneseGecko.tsx` (body, marking, eye) and confirm in Showcase that it is distinguishable on both a white and a dark background

## Phase 5: User Story 3 - Choose the behavior and the morph (Priority: P3)

**Goal**: Three behaviors (Wall walk / Eye lick / Ambush) can be chosen. There is one wild-type morph

**Independent Test**: With the `Behaviors` story (which lines up every behavior that can be chosen) and Showcase with `--args "behavior:<behavior>"`, check the difference in motion

- [x] T008 [P] [US3] In `tests/spinners/japaneseGecko.test.tsx`, write tests for the motion of each behavior (the tongue licks the left and right eyes once each and does not stay out, FR-012 / it waits for 70% or more and lunges only once, and the moth disappears, FR-013 / it does not extend its tongue toward the prey, FR-014 / the parts of the other behaviors are not shown, FR-015); that there is only one morph (FR-017); and the handling of unknown names
- [x] T009 [US3] Write the behaviors and morphs into the metadata in `src/spinners/JapaneseGecko.tsx`, and put the motion rules under the behavior classes (`rs-jg-b-<behavior>`)
- [x] T010 [US3] In `src/spinners/JapaneseGecko.tsx`, add the tongue (hidden by default) and the motion of the behavior "Eye lick" (`rs-jg-lick`, `rs-jg-turn`)
- [x] T011 [US3] In `src/spinners/JapaneseGecko.tsx`, add the prey moth (hidden by default) and the motion of the behavior "Ambush" (`rs-jg-pounce`, `rs-jg-flit`, `rs-jg-flap`)
- [x] T012 [US3] In `src/spinners/JapaneseGecko.tsx`, add the per-behavior placement (`rs-jg-pose`, `rs-jg-stage`) and measure that nothing extends outside the frame at any moment of any behavior
- [x] T013 [P] [US3] In `src/spinners/JapaneseGecko.stories.tsx`, add the behavior control and the `Behaviors` story (no `Morphs` story, because there is only one morph)

## Phase 6: Polish

- [x] T014 Capture Showcase frozen, look at the images, and fix the artwork and the motion (make the body larger in Wall walk; make the moth larger and bring it within reach of the snout; make the use of the frame consistent)
- [x] T015 Get `pnpm run format && pnpm run lint && pnpm run typecheck && pnpm run test && pnpm run build` to pass, and confirm with `pnpm run check:size` that it is 5 kB or less after compression (spinner core SC-005; 4.16 kB)
- [x] T016 Capture videos and stills of Showcase and Behaviors, and a video under reduced motion (they are uploaded to the PR artifacts when the PR is opened)
- [x] T019 Review: in the behavior "Eye lick", the whole front half was being rotated, so the front feet slid on the wall (FR-012). Turn only from the neck forward, and add a test to `tests/spinners/japaneseGecko.test.tsx` that only the tongue and the head move
- [x] T020 Owner review: in the behavior "Wall walk" the gecko looked as if it were sliding (the whole body was carried around the circle at a constant speed while the limbs only swung ±15° in place, so no foot was ever planted), and in the behavior "Ambush" the whole animal, feet included, was turned 22°. Write the planted feet into `spec.md` (FR-018, FR-019, SC-007, acceptance scenarios, what must not be drawn, assumptions, the source for attaching and detaching the toe pads) and the limb design into `plan.md`
- [x] T021 [US1] In `src/spinners/JapaneseGecko.tsx`, take the limbs out of the swinging halves of the trunk and draw each as a foot with its toes plus two segments (`rs-jg-st`, `rs-jg-ik`); keep a planted foot in place by turning its group against the lap (`rs-jg-plant`), step 8 times per lap with the diagonal pairs half a stride apart, and bend the limbs between foot and shoulder or hip (`rs-jg-reach`; the angles solved for the body 13.5° past and 13.5° short of the drawn pose). Move the forefeet level with their shoulders and lengthen the limb segments so that the limbs can reach (FR-018)
- [x] T022 [US3] In `src/spinners/JapaneseGecko.tsx`, make the pounce move only the trunk, head and tail (`rs-jg-bod`, 10°) with the feet left in place and the limbs following (`rs-jg-lunge`), and bring the moth to where the snout now reaches (FR-019)
- [x] T023 [P] In `tests/spinners/japaneseGecko.test.tsx`, test the limb structure and the pairs (FR-005), that the planted phase cancels the lap and that the feet turn about the center of the circle (FR-018), 8 strides per lap (SC-001), and that nothing moves the feet in the pounce (FR-019)
- [x] T024 Freeze Showcase every 0.05 s through one stride and through the pounce, measure where each foot is in the frame, and look at the stills (SC-007: every planted foot stays at the same coordinates to 0.1 of the 100-unit frame; the seam `--at 0,4` matches in all three behaviors). Checks pass; 3.88 kB after compression
- [ ] T018 With two species registered, `pnpm run check:size` fails because there are two kinds of species CSS (lg, jg) (the distributable is a single file, and the CSS template literals of the species that are not used remain in the bundle; this cannot be fixed in this species' file). Fix it on the spinner core side
- [ ] T017 Registering the species (`pnpm run registry`; `src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in the README) is done in the registry PR after the species branches are merged into `main`

## Dependencies & Execution Order

- T001 → T003 (draw only the morphology and behavior that were verified)
- T003 → T004 → T007 → T009–T012 (same file)
- T002, T006 and T008 are in the same test file. T005 → T013 are in the same story file
- T014 comes after T012 and T013. T015 and T016 come last
- T020 → T021 → T022 (same file) → T024. T023 is in the test file
