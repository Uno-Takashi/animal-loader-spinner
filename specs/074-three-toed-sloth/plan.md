# Implementation Plan: Brown-throated sloth spinner

**Branch**: `074-three-toed-sloth` (the spec directory name; the git branch follows GitHub Flow) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the sloth under a branch in SVG, inside the spinner core's frame (`SpinnerFrame`). Every limb is built from the paw to the
shoulder or hip, so that a paw that holds moves exactly with the branch. Both arms share one motion, both legs another, half a
cycle apart. The face is flat and slides over the round head to turn it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-sl-`. `transform`, `opacity` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS. The gait and the head that stays upright were read about in this species or its genus (II).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: far limbs, trunk, near limbs, head, branch, claws.

| Part   | Position                      | How it is drawn                                                                                                                                 |
| ------ | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Branch | y 22–29, over the whole width | A thick line; knots and cracks are dashes that repeat every 30, the length of a stride                                                          |
| Trunk  | x 9–76, y 50–93               | One shape: belly up, a stub of a tail, tufts of fur that hang from the back                                                                     |
| Arm    | Shoulder at (59, 68)          | Paw, forearm and upper arm of 24.5 each. The near one is drawn twice, first as its edge: in color a line around the shoulder, in mono all of it |
| Leg    | Hip at (25, 61)               | The same with 20 each                                                                                                                           |
| Claws  | On each paw                   | Three hooks over the front of the branch, each with a rim. They move with the paw behind the branch                                             |
| Head   | Center (78, 65), 32 wide      | Brown crown; pale face; eye drawn once and mirrored; nose and mouth. A line parts it from the trunk                                             |
| Patch  | x 37–70, y 72–92              | Patch, and under it the stripe along the outline, whose tufts are short here; in the color of the body except in the male                       |

## Motion design (at 1× speed)

| Behavior | Target             | keyframes                 | Period | Description                                                                          |
| -------- | ------------------ | ------------------------- | ------ | ------------------------------------------------------------------------------------ |
| Travel   | Paws               | `rs-sl-arm-h`, `-leg-h`   | 6 s    | Back with the branch while holding, then up, forward and down                        |
| Travel   | Forearm, upper arm | `-arm-w`, `-e`, `-leg-…`  | 6 s    | Angles solved so that the limb ends at its joint in the trunk                        |
| Travel   | Limbs              | (delays)                  |        | Near leg, near arm 2.1 s later; the far pair half a cycle after the near one         |
| Travel   | Knots, cracks      | `rs-sl-pass`              | 6 s    | One stride                                                                           |
| Travel   | Trunk, head        | `rs-sl-body`, `rs-sl-nod` | 3 s    | Sways forward, up and around with every pair of steps; the head nods                 |
| Travel   | Face               | `rs-sl-heed`              | 6 s    | From half toward the viewer to ahead, and back                                       |
| Look     | Whole sloth        | `rs-sl-sway`              | 6 s    | Skewed a little about the branch                                                     |
| Look     | Head, face, nose   | `-neck`, `-turn`, `-nose` | 6 s    | The face slides and narrows, the nose further; the head leans back. A pause each end |
| Both     | Eyes, lids         | `rs-sl-open`, `-lid`      | 6 s    | One blink                                                                            |

## Morph design

Fifteen tokens, more than usual: branch and claws have colors of their own, `rim`, `line` and `edge` part what overlaps (`edge`
only in mono: in color the far limbs are darker), and the male's patch needs two (`patch` is paper in mono, `mark` stays ink
because it forms the outline).

## Project Structure

```text
src/mammals/three-toed-sloth.tsx              # metadata, palette, CSS, artwork, component
src/mammals/three-toed-sloth.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/three-toed-sloth.ts  # the six further languages of the catalog
tests/mammals/three-toed-sloth.test.tsx       # the requirements that can be checked structurally
```
