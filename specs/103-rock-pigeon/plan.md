# Implementation Plan: Rock pigeon spinner

**Branch**: `103-rock-pigeon` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the pigeon from the side in SVG inside `SpinnerFrame`. The head moves apart from the body, so that it can stand still over
the passing ground; the neck leans between the two, in two steps, so that throat and breast stay one line.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-pn-`. Only `transform` is animated, and
the `stroke-dashoffset` of the ground.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: ground, far leg, near leg, outline of the bird, tail, body, neck, wing, head.

| Part    | Position                                  | How it is drawn                                                                                                                                                  |
| ------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Body    | x 20 to 82, y 36 to 72                    | One outline, highest at the shoulder, deepest at the breast                                                                                                      |
| Tail    | From (31, 58) to x 6                      | Three copies of one bundle of feathers with a dark end, fanned by 10 and 20° in `bow-coo`                                                                        |
| Wing    | x 13 to 68, y 42 to 67                    | Pale, the rear third gray; two bars, checks as dashes, and the line around it over their ends                                                                    |
| Neck    | Root (66, 47.5)                           | Green, purple from y 45 down. In `walk` it leans by `skewX`, half from y 54, half from y 45; in `bow-coo` it turns and swells, with the breast below it (`crop`) |
| Head    | Around (73, 24)                           | A round skull, slender bill, cere, eye with a pupil and a glint                                                                                                  |
| Legs    | Knee (57, 61), ankle 16 and ball 27 below | Feathered part, red shank, four toes from one point. The far leg is darker, a little higher                                                                      |
| Outline | Around the whole bird                     | A copy of the bird behind it, with a line 2 wide (1.2 at the bill), half of it seen                                                                              |
| Ground  | y 87.4                                    | Dashes of 11 and gaps of 6.6                                                                                                                                     |

Tokens beyond the usual six, for parts with a color of their own: `wing`, `head`, `neck` and `gloss` (green and purple), `tail` and `band`, `line`
and `rim`, `shade` and `far` (the far leg), `cere`, `foot`, `ground`. A mark that a morph lacks points to the color around it.

## Motion design (at 1× speed)

The ground passes at 44 units a second.

| Behavior  | Target     | keyframes                                | Period | Description                                                                                                       |
| --------- | ---------- | ---------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------- |
| `walk`    | Head       | `rs-pn-bob`                              | 0.5 s  | Back by 13.6 units in 0.31 s, as fast as the ground: it stands still over it. Then the thrust, eased at both ends |
| `walk`    | Neck       | `rs-pn-lean`                             | 0.5 s  | Leans so that its upper end goes with the head                                                                    |
| `walk`    | Body, tail | `rs-pn-rise`                             | 0.5 s  | Up by 0.8 over the standing leg, with a turn of 0.8° to each side                                                 |
| `walk`    | Legs       | `rs-pn-knee`, `rs-pn-heel`, `rs-pn-toes` | 1 s    | Foot flat on the ground, rolling over the toes, swing. Far leg half a period later. Both down during the thrust   |
| `walk`    | Ground     | `rs-pn-pass`                             | 2 s    | Five dashes on                                                                                                    |
| `bow-coo` | Whole bird | `rs-pn-bow`                              | 3 s    | Turned up by 22° for a second; down to the pose of the walk, three units lower, for a second                      |
| `bow-coo` | Neck       | `rs-pn-swell`                            | 3 s    | A fifth thicker, a pulse while upright and one while low                                                          |
| `bow-coo` | Head       | `rs-pn-dip`, `rs-pn-tuck`                | 3 s    | Down before the breast, the bill pointed forward and down                                                         |
| `bow-coo` | Tail       | `rs-pn-drag`                             | 3 s    | Bent down in the bow, its end just above the ground                                                               |

The turns of the legs are worked out from the path of the foot (two pieces of 16 and 11 units), so that it keeps its place to within
0.3 units. `walk` starts with the head thrust forward and the legs apart, the pose of reduced motion.

## Project Structure

```text
src/birds/rock-pigeon.tsx              # metadata, palette, CSS, artwork, component
src/birds/rock-pigeon.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/rock-pigeon.ts # the six further languages of the catalog
tests/birds/rock-pigeon.test.tsx       # the requirements that can be checked structurally
```
