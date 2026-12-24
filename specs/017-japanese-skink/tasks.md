---
description: "Task list for 017-japanese-skink"
---

# Tasks: Japanese five-lined skink spinner

**Input**: Design documents from `/specs/017-japanese-skink/` (plan.md, spec.md) and the spinner core
`/specs/001-spinner-core/`

**Tests**: Following constitution principle VI, test tasks are included. The appearance is verified with
stills captured at fixed times (and with the videos and stills attached to the PR).

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

Uses the frame, the catalog and the capture script of the spinner core (001), and the convention checks in
`tests/spinners/helpers.ts`. No additional setup.

## Phase 2: User Story 1 - Recognizable as a Japanese skink by the blue tail that is shed and keeps thrashing (Priority: P1) 🎯 MVP

**Goal**: The tail separates, the lizard darts away, the shed tail thrashes and disappears, a shorter tail
grows, and the scene fades and repeats

**Independent Test**: Freeze the Showcase story with `--at`, capture it, and check the gap between the stump
and the shed tail, the bent shed tail, the regrown tail, and that the pictures at 0 and 6 seconds are the same

### Tests for User Story 1

- [ ] T001 [P] [US1] In `tests/spinners/japaneseSkink.test.tsx`, write tests that the tail is a stump plus a
  shed group of 3 nested segments (FR-007), that the body and the shed tail move by the same distance in
  opposite directions at the same time (FR-007), that the segments thrash only after the separation, with a
  delay growing toward the tip, and die down (FR-008), that the regrown tail is hidden by default, grows only
  after the shed tail has faded, and is in the body color (FR-009), and that everything is put back only while
  the figure is invisible (FR-010)

### Implementation for User Story 1

- [ ] T002 [US1] In `src/spinners/JapaneseSkink.tsx`, draw the artwork seen from directly above (head, eyes,
  trunk, 5 lines, limbs with thin toes, tail stump, 3 shed segments, hidden regrown tail, gloss) (FR-001 to
  FR-006, FR-014)
- [ ] T003 [US1] In `src/spinners/JapaneseSkink.tsx`, write the CSS for the tail autotomy (`rs-js-flee`,
  `rs-js-shed`, `rs-js-thrash`, `rs-js-regrow`) and the breathing (`rs-js-breathe`) (FR-007 to FR-010, FR-013,
  FR-017)
- [ ] T004 [P] [US1] In `src/spinners/JapaneseSkink.stories.tsx`, write the Playground, Mono and Showcase
  stories

**Checkpoint**: The motion repeats seamlessly every 6 seconds

## Phase 3: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with golden lines on dark brown-black and a blue tail, and mono with the lines cut out of a
single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the separation
of the tail are visible

- [ ] T005 [P] [US2] In `tests/spinners/japaneseSkink.test.tsx`, write tests for the color palette and the
  mono assignment (the body, the tail and the flank band are ink; the lines, the eyes and the gloss are paper)
  (FR-015, FR-016)
- [ ] T006 [US2] Decide the palette (body, lines, tail, flank band, eyes, gloss) in
  `src/spinners/JapaneseSkink.tsx`, and confirm in Showcase that it is distinguishable on both a white and a
  dark background

## Phase 4: User Story 3 - Choose a behavior and a life stage (Priority: P3)

**Goal**: 3 behaviors (tail autotomy / bask / dart for cover) and 3 life stages can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [ ] T007 [P] [US3] In `tests/spinners/japaneseSkink.test.tsx`, write tests for the motion of each behavior
  (bask: head turn and slow curl, nothing shed, FR-011; dart: winding, diagonal limb pairs, a freeze, nothing
  shed, FR-012), the palette of each morph (FR-018, FR-019), what must not be drawn (FR-014) and the handling
  of unknown names
- [ ] T008 [US3] In `src/spinners/JapaneseSkink.tsx`, add the motion of the "bask" behavior (`rs-js-look`,
  `rs-js-curl`) and the "dart for cover" behavior (`rs-js-wig`) under the behavior classes
- [ ] T009 [US3] Add the morph differences (adult female, adult male) to the palette in
  `src/spinners/JapaneseSkink.tsx`
- [ ] T010 [P] [US3] In `src/spinners/JapaneseSkink.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 5: Polish

- [ ] T011 Capture the Showcase at fixed times for each behavior, and the `Behaviors` and `Morphs` stories;
  look at the stills and fix what does not read (outline on both backgrounds, staying inside the frame, the
  seam of the cycle)
- [ ] T012 Confirm with `pnpm run registry && pnpm run format && pnpm run lint && pnpm run typecheck &&
  pnpm run test && pnpm run build && pnpm run check:size` that every check passes and that the component is
  5 kB or less after compression (spinner core SC-005); restore the generated files before committing
- [ ] T013 (Integrator, after the merge) Regenerate the registry, and capture the Showcase video and stills
  and a video with reduced motion for the PR

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 (same file)
- T001, T005, T007 use `tests/spinners/helpers.ts` (already present)
- T011 comes after T002–T010. T012 comes last. T013 is outside this branch
