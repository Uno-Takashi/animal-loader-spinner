# Implementation Plan: Earth tiger spinner

**Branch**: `037-earth-tiger` (the spec directory name; the git branch is `feature/037-earth-tiger`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the tarantula from above in SVG, inside the spinner core's frame (`SpinnerFrame`). Each leg is one drawing along the
x axis from its hip to its foot, and is turned and stretched to where the foot is. The keyframes of the legs are worked out
from the path of the body, so that feet on the ground keep their place. This species also opens the group `arachnids`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-et-`. Only `transform` is animated. The limit of 5 kB is close (eight legs, three
behaviors): the way back in `emerge` and `dig` uses the keyframes of the way out a second time, mirrored in time. The cycle begins in the
middle of the stay outside, so that a loader shown for a moment, and every still, shows the animal.

## Constitution Check

| Principle                         | Check                                                                                                                 | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (037)                                                                                     | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. What rests on other species or is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                  | PASS   |
| IV. Color and Mono                | The animal, the silk and the soil are ink; the hole, the eyes and the mark are paper                                  | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                     | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. The new group comes with its first species                                                           | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: threads, rim, hole, older balls, crumbs, then inside a nested `svg` that cuts everything off above
y 17: ball, animal; and the hood of silk over the cut.

| Part       | Position                                                                               | How it is drawn                                                                                                                                              |
| ---------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Burrow     | Hole (50, 30), 40 × 31; rim 48 × 38                                                    | An ellipse on a filled shape, with six threads. The edge of the ellipse has the token `lip`: silk in color, paper in mono, where the rim becomes a thin ring |
| Hood       | y 11–27                                                                                | A crescent over the rear edge. It covers the line at which the animal is cut off                                                                             |
| Carapace   | (50, 49), 20 × 23                                                                      | One shape, with fine grooves and two dots for the group of eyes                                                                                              |
| Abdomen    | (50, 27), 18 × 27                                                                      | An oval with a short waist and a dark mark that ends inside it                                                                                               |
| Chelicerae | (47.5, 64), (52.5, 64)                                                                 | Two thick strokes, partly under the carapace                                                                                                                 |
| Legs       | Feet of the rest pose: I (31, 91), II (9, 72), III (12, 48), IV (17, 22), and mirrored | A thigh of width 5, a shin of width 4.4 bent at the knee and the ankle, two pale rings. The right side is the left one mirrored                              |
| Palps      | Tips at (42, 76), (58, 76)                                                             | Like the legs, with one ring                                                                                                                                 |
| Soil       | Ball at (50, 77), older ones at (20, 85), (81, 83); crumbs at x 5 and 95               | The ball is six overlapping lumps                                                                                                                            |

## Motion design (at 1× speed)

| Behavior | Target         | keyframes                            | Period | Description                                                                                                                                                                                                             |
| -------- | -------------- | ------------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Emerge   | Body           | `rs-et-out`                          | 6 s    | Out until 10 %; back until 46 %; 31 up and at 0.9 of its size until 54 %; out at 90 %                                                                                                                                   |
| Emerge   | Legs           | `rs-et-o1l` … `rs-et-o4r`            | 6 s    | Way out: I takes three steps, II and III two each. IV lies back along the abdomen, slides along under the hood and steps out over the rim last. The right 0.09 s after the left                                         |
| Emerge   | Palps          | `rs-et-op`                           | 6 s    | Drawn in in the burrow; one tap each before and one after the middle of the stay, the right 0.24 s after the left                                                                                                       |
| Dig      | Body           | `rs-et-up`                           | 5 s    | 15 up until 18 %; back until 40 %; 31 up until 60 %; out at 82 %                                                                                                                                                        |
| Dig      | Legs           | `rs-et-d1l`, `d1r`, `d2`, `d3`, `d4` | 5 s    | I to III take one step from the rim outwards; IV stays in the hole                                                                                                                                                      |
| Dig      | Palps          | `rs-et-dp`                           | 5 s    | Three strokes while the ball is gathered; stretched for the push from 84 % to 100 %                                                                                                                                     |
| Dig      | Ball, lumps    | `rs-et-roll`, `rs-et-lump`           | 5 s    | From 84 % to 8 % it rolls 19.5 on. From 14 % to 34 % the lumps move apart and shrink; with nothing left of it the ball moves to the burrow, where the lumps come together from 37 % to 56 %; then it goes with the body |
| Walk     | Legs           | `rs-et-w1` … `w4`                    | 1.6 s  | On the ground for 60 %, 12 up at constant speed. The two sets are 0.8 s apart; within a set the legs start 0.05 s apart, from the back to the front                                                                     |
| Walk     | Palps, abdomen | `rs-et-wp`, `rs-et-wag`              | 1.6 s  | Taps in turn; sways 2.5°                                                                                                                                                                                                |
| Walk     | Crumbs         | `rs-et-in`, `rs-et-away`             | 3.2 s  | 40 up at the speed of the feet. The second crumb takes over where the first ends; they grow and shrink at the edges of the frame                                                                                        |

How the keyframes of a leg are worked out: at each moment the hip follows from the keyframes of the body and the foot from the
list of steps; the leg gets the angle and the length between them. Of these, only the stops needed to keep a foot on
the ground within half a unit are written. When the path of the body changes, the legs have to be worked out again; the
tests of FR-006 and FR-008 play both together and fail otherwise.

The length of a leg changes only by what the hip moves over a planted foot (0.7 to 1.13 of its drawing in the burrow). A
swing changes angle and length evenly as seen from the hip, so that no leg passes close by its own hip and collapses. The
third leg bends slightly backwards at the knee and the second forwards, which keeps a gap between them.

## Morph design

Eleven tokens, more than usual: the burrow and the soil are not part of the animal, the legs have two colors, and `lip` and
`thread` are the parts of the silk that mono leaves out, because there the animal walks over silk of its own color.

`mature-male` changes six colors in `Palette.morphs`; there are no morph rules in the CSS.

## Project Structure

```text
src/arachnids/earth-tiger.tsx          # metadata, palette, CSS, artwork, component
src/arachnids/earth-tiger.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/earth-tiger.ts # the six further languages of the catalog
tests/arachnids/earth-tiger.test.tsx   # the requirements that can be checked structurally
```

The registry is committed with this branch, because the build needs `src/arachnids.ts`.

## Complexity Tracking

No violations.
