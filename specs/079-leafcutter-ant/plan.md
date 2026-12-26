# Implementation Plan: Leafcutter ant spinner

**Branch**: `079-leafcutter-ant` | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one laden worker from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). The walk is the same in both behaviors and
stands in rules without a behavior class; `leaf-rider` adds the small worker on the rim and the fly.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-la-`. Only `transform` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species; the gait comes from a relative and is listed in the spec (II).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: ground, far legs, gaster and middle part, near legs, far antenna, leaf with the rider, jaws, head, near antenna, fly.

| Part   | Position                                      | How it is drawn                                                                                           |
| ------ | --------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Head   | x 59–76, y 55–74, turns on (60, 64)           | One rounded shape with an eye and a glint, over the jaws                                                  |
| Middle | x 30–62, y 54–70                              | One shape: middle part with three spines, and the two nodes                                               |
| Gaster | x 11–31, y 52–69                              | An egg shape that turns on the waist, higher than the thighs                                              |
| Legs   | Hips (43–55, 69), ankles (21, 42, 71), y 91.5 | Foot, shank and thigh as nested strokes. The far side is the same drawing, darker and moved by 3          |
| Leaf   | Grip (80, 71), up to y 13.5, back to x 24     | The rim is an arc around the point (50, 50) of its group. Bite at the back, midrib and four side veins    |
| Rider  | On the rim, 21 long, 25 with its antenna      | Placed by a turn around the center of the arc. Gaster and four legs stand; the front is a part of its own |
| Fly    | 16 wide, in the upper right corner            | Head with a large eye, body, three legs, and two outlined wings                                           |
| Ground | y 94.6                                        | A dashed line with a pattern of 32                                                                        |

Twelve color tokens: the far legs, the ground and the fly (body, wing, eye) need colors of their own, and `edge` is only for mono. It parts head and near antenna from the leaf, ends before the rim, so that nothing of it shows on the page, and is transparent in color.

## Motion design (at 1× speed)

| Behavior   | Target           | keyframes                        | Period   | Description                                                                                               |
| ---------- | ---------------- | -------------------------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| Both       | Foot             | `rs-la-step`                     | 1 s      | Back with the ground for 62 % of the time, then forward through the air. One group of three later by half |
| Both       | Shank, thigh     | `rs-la-ft`, `-ff`, `-mt` … `-hf` | 1 s      | Solved from the position of the foot; what is rounded ends at the hip, inside the body                    |
| Both       | Ground           | `rs-la-pass`                     | 2 s      | One pattern of 32, the speed of a standing foot                                                           |
| Both       | Body             | `rs-la-bob`                      | 0.5 s    | Down and up with every step                                                                               |
| Both       | Head, leaf       | `rs-la-rock`, `-nod`             | 2 s      | Head and leaf rock as one piece about the neck, more in `leaf-carry`                                      |
| Both       | Gaster, antennae | `rs-la-nod`, `-feel`             | 1 s      | Small turns; the far antenna is out of step                                                               |
| Leaf rider | Rider            | `rs-la-walk`, `-pat`, `-rear`    | 4 s      | Forward along the rim, front of the body and forelegs up with two lunges, down, back                      |
| Leaf rider | Fly, its wings   | `rs-la-fly`, `-flap`             | 4, 0.2 s | Dives past the rim toward the carrier, turns away when the rider rears up, hovers                         |

## Project Structure

```text
src/insects/leafcutter-ant.tsx              # metadata, palette, CSS, artwork, component
src/insects/leafcutter-ant.stories.tsx      # Playground, Mono, Showcase, Behaviors
src/stories/translations/leafcutter-ant.ts  # the six further languages of the catalog
tests/insects/leafcutter-ant.test.tsx       # the requirements that can be checked structurally
```
