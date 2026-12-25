# Implementation Plan: Seven-spot ladybird spinner

**Branch**: `064-seven-spot-ladybird` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

A ladybird from above on a leaf, inside the spinner core's frame. One half of the wings is drawn and mirrored. One group (`go`)
carries place, heading and size; in it are the two sets of three legs, and the trunk.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is
`rs-ld-`.

## Constitution Check

All six principles pass. II: the order of the wings was read about in this species, and the stylizations are in the spec.
V: the wing beat is slow, and no color flashes.

## Artwork design (`viewBox="0 0 100 100"`)

The animal is drawn around (0, 0), head up. Drawing order: leaf, legs, abdomen, hindwings, wing cases, antennae, head, pronotum.

| Part      | Position                           | How it is drawn                                                              |
| --------- | ---------------------------------- | ---------------------------------------------------------------------------- |
| Leaf      | x 7–93, y 5–94, with a short stem  | Holds every foot of the walk. In mono only its outline, without veins        |
| Wing case | Half of a dome 33 wide and 30 long | Turns about its front inner corner. Three spots and half of the seventh      |
| Hindwing  | From (3, -7) to 34, folded at y 13 | Two pieces. The outer one is flipped over the fold (`scaleY(-1)`)            |
| Abdomen   | y -9 to 19.6                       | Orange with a dark middle and four bands                                     |
| Pronotum  | 22 wide, y -16.8 to -6.8           | Dark, with a rim and a white patch in each corner                            |
| Legs      | Feet at x 15, 21.6 and 16.4        | One bent line each. The leg moves as a whole, its root hidden under the dome |

## Motion design (at 1× speed)

| Behavior | Target      | keyframes                    | Period | Description                                                                                        |
| -------- | ----------- | ---------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| Take off | `go`        | `rs-ld-fly`                  | 6 s    | 0–20 % climbs by 18 at size 1.25; 38–74 % a round of about 26 across, along its heading; size 0.74 |
| Take off | Leaf        | `rs-ld-recede`, `rs-ld-fade` | 6 s    | 0.88 with the animal while the wings are open, 0.5 and 10 to the left in flight. The outline fades |
| Take off | Legs        | `rs-ld-stepa`, `rs-ld-stepb` | 6 s    | Four half steps, backwards as fast as the climb while standing. Drawn in during the flight         |
| Take off | Wing cases  | `rs-ld-open`                 | 6 s    | Open 23–31 %, close 74–80 %                                                                        |
| Take off | Hindwings   | `rs-ld-beat`                 | 6 s    | Out 25–34 %, ten strokes of 0.24 s, back with the cases                                            |
| Take off | Outer piece | `rs-ld-fold`                 | 6 s    | Unfolds 27–34 %. From 81 % it shrinks in three pulls toward the fold and flips back over           |
| Take off | Trunk       | `rs-ld-pump`, `rs-ld-settle` | 6 s    | The abdomen pushes with the pulls; a sway with the steps, a crouch before the start and on landing |
| Walk     | `go`        | `rs-ld-round`                | 6 s    | Once round, 14 from the center of the leaf, at size 1.22                                           |
| Walk     | Legs        | `rs-ld-pace`                 | 0.4 s  | Turn by 12° about the center of the walk, against the animal, so that the feet stand still         |
| Walk     | Trunk       | `rs-ld-sway`                 | 0.4 s  | Sways by 1.6°                                                                                      |
| Both     | Antennae    | `rs-ld-feel`                 | 1.2 s  | Turn a little                                                                                      |

## Palette

Twelve tokens, for the wings show parts that are hidden otherwise. `edge` and `seam` are the rims of the dark and of the red
parts, both paper in mono, where they part the pieces. `feeler` is the gray of `edge` in color, but ink in mono.

## Complexity Tracking

No violations.
