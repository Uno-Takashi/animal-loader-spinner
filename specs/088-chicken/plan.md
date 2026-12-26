# Implementation Plan: Chicken spinner

**Branch**: `088-chicken` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the rooster in SVG inside `SpinnerFrame` as a chain: trunk, neck, head, bill. The legs are outside the chain, each a chain of its own
from the hidden knee, so that a foot stands still while the body sways over it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-cn-`. Only `transform` and `opacity` are
animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`, drawn a little larger and scaled by .93)

Drawing order: ground, grains, tail, far leg, near leg, earth, trunk, neck, head. Tail, trunk and neck are drawn twice, first as the rim.

| Part   | Position                      | How it is drawn                                                                                                                                           |
| ------ | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk  | x 19 to 76, y 40 to 72        | One outline that turns at the hips (52, 64), with a round shoulder under the neck; saddle, wing                                                           |
| Tail   | From (28, 52)                 | One outline of three arching feathers                                                                                                                     |
| Neck   | From (61, 50) to (67, 26)     | One outline with a fringe of points that stays on the trunk in every pose. It grows along its axis, away from the fringe, and the head moves with its end |
| Head   | Center (67, 26)               | Comb (one path: a blade with five points), face, wattle, lobe, eye; the halves of the bill turn at the corner of the mouth (74.6, 27.6)                   |
| Mouth  | Lower half of the bill        | A wedge that is seen only when the bill opens                                                                                                             |
| Leg    | Knee, heel (44.5, 78.5), toes | Drumstick, shank and foot, nested. The far leg is the same drawing, moved and darker                                                                      |
| Ground | y 98.6                        | A line, two grains, four clods                                                                                                                            |

Tokens beyond the usual six: the brown rooster has another color in every part of the plumage (`body`, `hackle`, `wing`, `tail`). `rim`
holds the outline on the page. `far` is the darker yellow of the far leg and the lower half of the bill. `fold` parts comb and bill from
the face (the feathers in color, paper in mono), `crease` the wattle from the neck, in mono only.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior  | Target                 | keyframes                                                  | Period | Description                                                                                          |
| --------- | ---------------------- | ---------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------- |
| `scratch` | Legs                   | `rs-cn-hip`, `rs-cn-hock`, `rs-cn-toes`                    | 4.8 s  | Two strokes of 0.54 s; the far leg follows 0.55 s later. Angles worked out from the path of the foot |
| `scratch` | Trunk, neck, head      | `rs-cn-lean`, `rs-cn-reach`, `rs-cn-pull`, `rs-cn-look`    | 4.8 s  | Leans forward with the head level, sways with the strokes, then down, up a little, down, and upright |
| `scratch` | Tail, wattle           | `rs-cn-balance`, `rs-cn-dangle`                            | 4.8 s  | Against the trunk; the wattle turns back against the head, so that it hangs                          |
| `scratch` | Lower half of the bill | `rs-cn-nip`                                                | 4.8 s  | Opens before each peck and closes on the grain                                                       |
| `scratch` | Earth                  | `rs-cn-fling`                                              | 4.8 s  | Up and backward behind each stroke                                                                   |
| `scratch` | Grains                 | `rs-cn-g1`, `rs-cn-g2`                                     | 4.8 s  | Appear under the toes of the last stroke, go when the bill is there                                  |
| `crow`    | Trunk, neck, head      | `rs-cn-proud`, `rs-cn-stretch`, `rs-cn-grow`, `rs-cn-chin` | 4 s    | Forward and down, chest up, neck longer with every note and forward during the last, bill raised     |
| `crow`    | Halves of the bill     | `rs-cn-up`, `rs-cn-low`                                    | 4 s    | Open for each note, nearly closed between them                                                       |
| `crow`    | Tail, wattle           | `rs-cn-droop`, `rs-cn-sway`                                | 4 s    | Follow the body and the head                                                                         |

## Project Structure

```text
src/birds/chicken.tsx               # metadata, palette, CSS, artwork, component
src/birds/chicken.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/chicken.ts # the six further languages of the catalog
tests/birds/chicken.test.tsx        # the requirements that can be checked structurally
```
