# Implementation Plan: Chimpanzee spinner

**Branch**: `107-chimpanzee` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the chimpanzee from the side, face to the viewer, in SVG inside `SpinnerFrame`. Head and limbs serve both behaviors; each has its
own trunk. The fishing arm is one chain of joints down to the tip of the stem.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-cp-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

From back to front. A limb hangs straight down from (0, 0) and is bent by its joints. The near ones are drawn twice, first as the edge around them.

| Part          | Position (fishing; walking)               | How it is drawn                                                                                                                                                      |
| ------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ground        | y 94.2, walking only                      | Dashes in a pattern of 42 units, one stride                                                                                                                          |
| Far limbs     | Hip (30, 77); (30, 45), shoulder (69, 35) | Darker. The far arm is hidden while it fishes                                                                                                                        |
| Trunk         | About (16, 90); about the hip             | One path for each behavior                                                                                                                                           |
| Near leg      | Hip (24, 78); (26, 45)                    | Thigh 24, shin 22.5, flat foot                                                                                                                                       |
| Tuft          | Rump                                      | White, sticking out behind, `infant` only                                                                                                                            |
| Near arm      | Shoulder (25, 46); (65, 35)               | Upper arm 26.5, forearm 24.5, fist with the fingertips turned back                                                                                                   |
| Head          | About the neck                            | Far ear, skull, near ear, face, muzzle, brow, eyes, mouth. In front of the arm, which would hide the near ear                                                        |
| Hand and stem | Wrist of the near arm                     | Three fingers, back of the hand, stem with three termites, index finger, in an inner `<svg>` that ends at the lips: a clip without an id. On top the mouth once more |
| Mound         | x 70 to 100, y 11 to 93                   | In front of the stem, to hide what is inside. The hole (84.6, 63), a dark ellipse behind it, where the outline dips in                                               |

Seventeen color tokens: stem, termites and mound have colors of their own, and three exist for mono only, where a part takes
the opposite of what it is in color: the ears (`ear`, `rim`) and the inside of the mound (`clay`).

In mono the paper ears with their ring of ink carry the species down to 24 px.

## Motion design

| Behavior       | Target                    | Period | Content                                                                                                                                |
| -------------- | ------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `termite-fish` | Arm, hand, stem           | 5 s    | To and fro twice to 1.6 s; out at 2 s; at the lips at 2.6 s, in the mouth at 3 s; through the lips to 3.75 s; at the hole at 4.3 s; in |
| `termite-fish` | Trunk, head               | 5 s    | Lean by 3 degrees each while the stem is in, by 1.8 with each move back, by 0 at the mouth                                             |
| `termite-fish` | Termites                  | 5 s    | Switched on in the hole, off in the mouth                                                                                              |
| `knuckle-walk` | Three joints of each limb | 2 s    | On the ground for 0.7 (hands) and 0.68 (feet) of the period. The ankle goes from 11 units before the hip to 14 behind it               |
| `knuckle-walk` | Trunk, head               | 1 s    | Rise and fall by 0.7 units, rock by 1 degree, the head a quarter of a period later                                                     |
| `knuckle-walk` | Ground                    | 2 s    | `stroke-dashoffset` runs over one pattern                                                                                              |

The angles come from the paths of stem, feet and hands (inverse kinematics), thinned out: what stands slips by under
0.9 units, and the stem stays within 0.5 units of the middle of the hole and 1 of that of the lips. It falls by 14 to 20 degrees to the hole,
rises by 54 to the lips and turns by 34 between the fingers: the wrist bends by under 40, the elbow by at most 128. Extra
keyframes round the turns of the arm at 2.3 and 4 s. The poses at rest are those at 0 s (`termite-fish`) and 0.24 s (`knuckle-walk`).

## Project Structure

```text
src/mammals/chimpanzee.tsx              # metadata, palette, CSS, artwork, component
src/mammals/chimpanzee.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/chimpanzee.ts  # the six further languages of the catalog
tests/mammals/chimpanzee.test.tsx       # the requirements that can be checked structurally
```
