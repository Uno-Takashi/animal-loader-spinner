# Implementation Plan: Polar bear spinner

**Branch**: `081-polar-bear` (the spec directory name; the git branch follows GitHub Flow) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one bear in SVG, level and with legs that hang down, inside the spinner core's frame (`SpinnerFrame`), and pose it with
transforms: stretched out in the water for "swim", turned up on its rump for "wait". Each behavior has its own scenery.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-pb-`. `transform`, `opacity` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: scenery, rim of trunk and head, far legs, trunk, head, near hind leg, near foreleg. The positions are those
of the bear before it is posed.

| Part           | Position             | How it is drawn                                                                                                              |
| -------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Trunk and tail | x 10–74, y 34–64     | One shape                                                                                                                    |
| Neck           | Around (62, 47)      | Tapers to the head; its base is a circle around the pivot, so that it can bend far                                           |
| Head           | x 75–106, y 27–49    | Long muzzle, two round ears, nose, eye with a glint, mouth                                                                   |
| Foreleg        | Shoulder at (60, 52) | Upper arm, forearm (12 wide), paw (17 wide) with four claws                                                                  |
| Hind leg       | Hip at (27, 50)      | Thigh, shank, long foot with three claws                                                                                     |
| Edges          | Around each part     | The same shapes with a stroke, drawn before the fills. A disc over hip and shoulder hides the upper end of a line            |
| Sea            | x 2–98, y 7–97       | Blue water; the floes, a thick dashed line, lie almost wholly in it; marks as thin dashes; in mono the floes are a thin line |
| Floe           | x 2–98, y 82–98      | Ice with a hole at x 70–87, full of water almost to the top, a ripple; in mono the outline of the ice                        |

## Motion design (at 1× speed)

| Behavior | Target                  | keyframes                       | Period | Description                                                      |
| -------- | ----------------------- | ------------------------------- | ------ | ---------------------------------------------------------------- |
| Swim     | Upper arm, forearm, paw | `rs-pb-row`, `-elbow`, `-wrist` | 2.4 s  | Long pull, then the elbow folds; the far side half a cycle later |
| Swim     | Hind legs               | `rs-pb-steer`, `-fin`           | 2.4 s  | A small sway, near and far in turn                               |
| Swim     | Bear, neck              | `rs-pb-bob`, `-nod`             | 1.2 s  | Rises and moves forward with each pull                           |
| Swim     | Floes, marks            | `rs-pb-pass`                    | 2.4 s  | One length of the pattern to the left                            |
| Wait     | Neck, head              | `rs-pb-stoop`, `-peer`          | 6 s    | The nose down over the hole, a long stay, up                     |
| Wait     | Ear, eye, lid           | `rs-pb-ear`, `-open`, `-lid`    | 6 s    | One turn and one blink during the stay                           |
| Wait     | Ripple                  | `rs-pb-ripple`                  | 3 s    | Widens in the hole and fades                                     |

The sitting pose (the elbows bent back, which brings the shoulders low enough for the nose to reach the hole) is static, so it holds under reduced motion.

## Morph design

Eleven tokens, more than usual: `rim` and `edge` differ only in mono, `nose` is ink there because it is part of the outline, and
water, ice and foam have colors of their own. "Yellowish" replaces the coat, the far legs, the rim, the mouth and the ear.

## Project Structure

```text
src/mammals/polar-bear.tsx              # metadata, palette, CSS, artwork, component
src/mammals/polar-bear.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/polar-bear.ts  # the six further languages of the catalog
tests/mammals/polar-bear.test.tsx       # the requirements that can be checked structurally
```
