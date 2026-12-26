# Implementation Plan: Caribbean hermit crab spinner

**Branch**: `071-hermit-crab` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the crab in SVG inside the spinner core's frame (`SpinnerFrame`), standing before the opening of its shell. The opening faces the viewer, so
nothing is clipped: what goes in moves over the dark opening, and the claw ends up in front of it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is
`rs-hc-`. `transform` and, for the ground, `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS. That the crab hides and shuts the shell with its claw was read about in this species (II). The PR also opens the group
`crustaceans` (VI).

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order as in the table.

| Part      | Position                  | How it is drawn                                                                                            |
| --------- | ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Ground    | y 92.5                    | A thin line of dashes and dots                                                                             |
| Shell     | Around (57, 50), 44° over | Four whorls in one outline, the tip up; seams that rise to the right, as in a right-handed shell; blotches |
| Opening   | Around (41, 61)           | A rim and a dark hole, tilted                                                                              |
| Far legs  | Feet at x 8 and 40        | Darker; one to the left, one between the claw and the near legs                                            |
| Near legs | Feet at x 55 and 72       | Arches with a dark tip and a row of dots                                                                   |
| Head      | x 17 to 48, y 28 to 69    | Shield, two stalks with eyes behind its edge, antennae                                                     |
| Claws     | Tips at y 90              | The left one with a movable finger; the right one smaller, in one outline                                  |

Twelve tokens: `face`, `far` and `edge` tell overlapping limbs apart, the shell needs four of its own, and `claw` is the
mark of the species. `gap` is seen in mono alone: a paper line around the antennae, which would vanish before the shell. `secondaryColor` replaces the claw.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior | Target      | keyframes                              | Period | Description                                                                                                                                                           |
| -------- | ----------- | -------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hide     | Antennae    | `rs-hc-feel`                           | 5 s    | First to go in, first to come out                                                                                                                                     |
| Hide     | Head, eyes  | `rs-hc-head`, `rs-hc-look`             | 5 s    | The stalks slide down behind the shield; back up for a look to both sides                                                                                             |
| Hide     | Legs        | `rs-hc-l2`, `-l3`, `-r1`, `-r2`, `-r3` | 5 s    | Bend with their feet in place as the shell sinks; then the near ones turn in along the edge of the opening, the others go behind the claw. The way out is the reverse |
| Hide     | Everything  | `rs-hc-sink`                           | 5 s    | Down and up in step with the bending legs                                                                                                                             |
| Hide     | Large claw  | `rs-hc-door`, `rs-hc-pinch`            | 5 s    | Stays in place as the shell sinks, then turns into the opening and shuts its fingers; lowered for the look                                                            |
| Walk     | Six limbs   | `rs-hc-step`                           | 1.2 s  | Each slants around a level line at its root, so that the foot moves straight and level; then it is lifted forward. One set of three runs half a period ahead          |
| Walk     | Ground      | `rs-hc-pass`                           | 1.2 s  | One repetition of the pattern, as fast as a carrying foot                                                                                                             |
| Walk     | Shell, head | `rs-hc-haul`, `rs-hc-nod`              | 1.2 s  | Rises twice a period and leans to one side, then the other                                                                                                            |
| Walk     | Antennae    | `rs-hc-sway`                           | 2.4 s  | A slow sweep                                                                                                                                                          |

## Project Structure

```text
src/crustaceans/hermit-crab.tsx         # metadata, palette, CSS, artwork, component
src/crustaceans/hermit-crab.stories.tsx # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/hermit-crab.ts # the six further languages of the catalog
tests/crustaceans/hermit-crab.test.tsx  # the requirements that can be checked structurally
```
