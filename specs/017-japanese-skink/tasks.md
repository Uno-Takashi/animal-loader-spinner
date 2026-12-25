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

- [x] T001 [P] [US1] In `tests/spinners/japaneseSkink.test.tsx`, write tests that the tail is a stump plus a
      shed group of 3 nested segments (FR-007), that the body and the shed tail move by the same distance in
      opposite directions at the same time (FR-007), that the segments thrash only after the separation, with a
      delay growing toward the tip, and die down (FR-008), that the regrown tail is hidden by default, grows only
      after the shed tail has faded, and is in the body color (FR-009), and that everything is put back only while
      the figure is invisible (FR-010)

### Implementation for User Story 1

- [x] T002 [US1] In `src/spinners/JapaneseSkink.tsx`, draw the artwork seen from directly above (head, eyes,
      trunk, 5 lines, limbs with thin toes, tail stump, 3 shed segments, hidden regrown tail, gloss) (FR-001 to
      FR-006, FR-014)
- [x] T003 [US1] In `src/spinners/JapaneseSkink.tsx`, write the CSS for the tail autotomy (`rs-js-flee`,
      `rs-js-shed`, `rs-js-thrash`, `rs-js-regrow`) and the breathing (`rs-js-breathe`) (FR-007 to FR-010, FR-013,
      FR-017)
- [x] T004 [P] [US1] In `src/spinners/JapaneseSkink.stories.tsx`, write the Playground, Mono and Showcase
      stories

**Checkpoint**: The motion repeats seamlessly every 6 seconds

## Phase 3: User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Goal**: Color with golden lines on dark brown-black and a blue tail, and mono with the lines cut out of a
single-color silhouette

**Independent Test**: In Showcase (color and mono × light and dark background), the outline and the separation
of the tail are visible

- [x] T005 [P] [US2] In `tests/spinners/japaneseSkink.test.tsx`, write tests for the color palette and the
      mono assignment (the body, the tail and the flank band are ink; the lines, the eyes and the gloss are paper)
      (FR-015, FR-016)
- [x] T006 [US2] Decide the palette (body, lines, tail, flank band, eyes, gloss) in
      `src/spinners/JapaneseSkink.tsx`, and confirm in Showcase that it is distinguishable on both a white and a
      dark background

## Phase 4: User Story 3 - Choose a behavior and a life stage (Priority: P3)

**Goal**: 3 behaviors (tail autotomy / bask / dart for cover) and 3 life stages can be chosen

**Independent Test**: With the `Behaviors` and `Morphs` stories (which lay out everything that can be chosen),
check the differences in motion and colors

- [x] T007 [P] [US3] In `tests/spinners/japaneseSkink.test.tsx`, write tests for the motion of each behavior
      (bask: head turn and slow curl, nothing shed, FR-011; dart: winding, diagonal limb pairs, a freeze, nothing
      shed, FR-012), the palette of each morph (FR-018, FR-019), what must not be drawn (FR-014) and the handling
      of unknown names
- [x] T008 [US3] In `src/spinners/JapaneseSkink.tsx`, add the motion of the "bask" behavior (`rs-js-look`,
      `rs-js-curl`) and the "dart for cover" behavior (`rs-js-wig`) under the behavior classes
- [x] T009 [US3] Add the morph differences (adult female, adult male) to the palette in
      `src/spinners/JapaneseSkink.tsx`
- [x] T010 [P] [US3] In `src/spinners/JapaneseSkink.stories.tsx`, add the `Behaviors` and `Morphs` stories

## Phase 5: Polish

- [x] T011 Capture the Showcase at fixed times for each behavior, and the `Behaviors` and `Morphs` stories;
      look at the stills and fix what does not read (outline on both backgrounds, staying inside the frame, the
      seam of the cycle)
- [x] T012 Confirm with `pnpm run registry && pnpm run format && pnpm run lint && pnpm run typecheck &&
  pnpm run test && pnpm run build && pnpm run check:size` that every check passes and that the component is
      5 kB or less after compression (spinner core SC-005); restore the generated files before committing
- [ ] T013 (Integrator, after the merge) Regenerate the registry, and capture the Showcase video and stills
      and a video with reduced motion for the PR

## Phase 6: Loop fix (branch `fix/japanese-skink-loop`)

**Why**: The owner looked at the published catalog and found that the default animation is not a loop, which
is unnatural for a spinner (the "tail autotomy" cycle ended with the whole figure fading out and the scene
starting again). This phase replaces the staging described in Phases 2 and 4: the user stories, FR-007 to
FR-012, FR-014, FR-021, SC-001 and SC-007 in the spec are the current ones, and where a task above says
otherwise (the regrown tail, the fade of the whole figure, the burst and freeze of "dart"), this phase wins.

**Goal**: Every behavior is a seamless loop. The default is "dart for cover" as an endless lap round a circle
with the blue tail trailing; "tail autotomy" stays selectable as a scene that passes through the frame again
and again, with no fade of the whole figure, no regrown tail and no reattaching tail

**Independent Test**: Capture the Showcase with `--at 0,<cycle>` for each behavior and confirm that the two
stills are the same file; capture "tail autotomy" at 4.8, 4.92, 5.01 and 5.13 seconds and confirm that only
the shed tail fades, that the next lizard is already in the frame before it has gone, and that no still is
blank

- [x] T014 Capture the state before the fix at 0, 0.9, 4.5, 5.55 and 5.7 seconds (the whole figure is faded
      at 5.55 seconds and the frame is blank at 5.7 seconds)
- [x] T015 Update `spec.md` (behavior table and default, user stories 1 and 3, edge cases, FR-007 to FR-012,
      FR-014, FR-021, SC-001, SC-007, assumptions) and `plan.md` (artwork and motion tables) for the new staging
- [x] T016 [P] In `tests/spinners/japaneseSkink.test.tsx`, write tests for the new default and order of the
      behaviors, the lap (`rs-js-lap`: one full turn, linear, no pause), the winding and its delays, the pass
      (`rs-js-pass`: stand, dart out, a step below the frame, run in), the shed tail staying where it was
      (72 × 0.75 = 54), the thrash with its last twitch, that only `rs-js-shed` changes opacity (FR-021), that the
      shed tail is put back only while invisible and below the frame (FR-010), and that no regrown tail exists
      (FR-009, FR-014)
- [x] T017 In `src/spinners/JapaneseSkink.tsx`, make "dart" the first behavior and rewrite it as a lap
      (`rs-js-lap`, `rs-js-wig`, `rs-js-sway`); add the body group `rs-js-bod` inside `rs-js-all`; restage "tail
      autotomy" (`rs-js-pass`, `rs-js-scurry`, `rs-js-shed`, `rs-js-thrash`); remove the regrown tail and
      `rs-js-flee` / `rs-js-regrow`; update the behavior descriptions
- [x] T018 Capture the same moments after the fix, every behavior (including the seam with `--at 0,<cycle>`),
      the `Behaviors` and `Morphs` stories and reduced motion; look at the stills (nothing leaves the frame except
      the lizard entering and leaving in "tail autotomy"; the seams are identical; reduced motion shows the intact
      lizard at full size)
- [x] T019 Run every check of T012 again (the component stays under 5 kB) and restore the generated files
- [x] T020 Review the captures of T018 with fresh eyes: in "tail autotomy" the stills at 5.22 and 5.3 seconds
      are all but blank (a faded tail, then only the tip of a snout), and in "dart" the lizard covers 37.7 per
      stride with feet that sweep 5, so it glides. Update `spec.md` (FR-010, FR-012, SC-007, user stories 1
      and 3, edge cases, assumptions) and `plan.md` (motion table)
- [x] T021 In `src/spinners/JapaneseSkink.tsx`: "dart" laps in 3 s with a 0.2 s stride and limbs of ±26°
      (breathing 3 s); "tail autotomy" stands for 1.26 s, steps every 0.06 s while it travels, and the next pass
      enters at 81 % while the shed tail fades at 78–84 % on its own group (`rs-js-fade`), the shed tail holding
      its place on screen while the figure comes up (−125.33 → −94). Update the tests to match, with new tests
      for the stride matching the travel and for the frame never being empty
- [x] T022 Capture again ("dart" over one stride and round the lap, "tail autotomy" every few hundredths of a
      second round the fade, the seams at 0 and one cycle, `Behaviors` and `Morphs`), look at every still, and
      run every check of T012 again

## Dependencies & Execution Order

- T002 → T003 → T006 → T008 → T009 (same file)
- T001, T005, T007 use `tests/spinners/helpers.ts` (already present)
- T011 comes after T002–T010. T012 comes last. T013 is outside this branch
- T014 → T015 → T016 and T017 → T018 → T019 → T020 → T021 → T022 (Phase 6, after everything above)
