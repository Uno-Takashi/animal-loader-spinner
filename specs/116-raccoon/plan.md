# Implementation Plan: Raccoon spinner

**Branch**: `116-raccoon` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the raccoon from the front in SVG inside `SpinnerFrame`. Both behaviors share the head, the tail and the hand; each has its own trunk, limbs
and scenery, and a static rule hides the other group.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-rc-`. `transform`, `opacity` and
`stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order in `feel`: pool, rings, tail, trunk, feet, left foreleg, find, right foreleg, head. In `descend`: tree, tail, hind legs, forelegs,
trunk, head. Limbs and ears are drawn once and mirrored.

| Part  | Position                                       | How it is drawn                                                       |
| ----- | ---------------------------------------------- | --------------------------------------------------------------------- |
| Head  | Around (44, 33); (50, 60) in `descend`         | Ears of three ellipses, skull, pale face, mask with stripe, muzzle    |
| Tail  | From (60, 68); from (48, 37), scaled by .76    | Six nested links, a full circle at each joint, bands over them, a tip |
| Arm   | Shoulder (33, 50), wrist (41, 79)              | One shape over the hand, a line of water at the wrist                 |
| Hand  | Fingers 9 to 12 long, scaled by 1.36 in `feel` | Five lines over wider ones as a rim, and a palm                       |
| Pool  | (47, 87), 88 × 24.8                            | Filled in color only; one ring for each wrist                         |
| Find  | (44, 92), lifted by 4 between the hands        | Lens with two growth lines                                            |
| Tree  | x 27 to 73                                     | Slab in color, two lines in mono; dashes of bark in color only        |
| Limbs | Paws at (31, 79) and (29, 28), and mirrored    | One shape each over the hand; the hind paw longer, turned by 180°     |

Tokens beyond the usual seven: `ear`, `ring` (paler than the mask, for dark pages), `band`, `paw`, `wet` (a hand under water), `rim` around it, `edge`
between limbs and trunk, and five for the scenery. In mono a static rule turns the skull and ears of `descend` to paper in a line of ink.

## Motion design (at 1× speed)

| Behavior  | Target      | keyframes                    | Period | Description                                                                |
| --------- | ----------- | ---------------------------- | ------ | -------------------------------------------------------------------------- |
| `feel`    | Forelegs    | `rs-rc-rub`                  | 4 s    | Three strokes of 0.4 s each way, then out, up and in; right 0.4 s behind   |
| `feel`    | Fingers     | `rs-rc-grip`                 | 4 s    | Drawn in for the rubs, spread while apart                                  |
| `feel`    | Find        | `rs-rc-roll`                 | 4 s    | Turns with the rubs, sinks when the hands part                             |
| `feel`    | Trunk       | `rs-rc-give`                 | 4 s    | Gives by 1.2° with every stroke                                            |
| `feel`    | Rings       | `rs-rc-ring`                 | 2 s    | From the left wrist at 0 and 2 s, from the right one at 1 and 3 s          |
| `descend` | Paws        | `rs-rc-step`                 | 2 s    | Up for 1.5 s, down for 0.5 s; right hind, right fore, left hind, left fore |
| `descend` | Legs        | `rs-rc-fore`, `-hind`        | 2 s    | Half the way of their paw, the rest by stretching and bending              |
| `descend` | Bark        | `rs-rc-pass`                 | 4 s    | At the speed of the paws that hold                                         |
| `descend` | Trunk, head | `rs-rc-rock`                 | 2 s    | Rocks by 2° toward the stepping forepaw                                    |
| `descend` | Back, tail  | `rs-rc-hunch`                | 1 s    | Bunched when a hind paw has stepped, stretched when a forepaw has          |
| Both      | Tail        | `rs-rc-sway`                 | 4 s    | Every link bends by 2° more and less                                       |
| Both      | Head        | `rs-rc-tilt`                 | 4 s    | From side to side, once                                                    |
| Both      | Eyes, ear   | `rs-rc-look`, `-lid`, `-ear` | 4 s    | Look left, blink, look right; one ear twitches                             |

In the clips a hind paw holds for 1 s and steps in 0.4 s; a stroke in the water takes 0.5 s.

## Project Structure

```text
src/mammals/raccoon.tsx               # metadata, palette, CSS, artwork, component
src/mammals/raccoon.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/raccoon.ts   # the six further languages of the catalog
tests/mammals/raccoon.test.tsx        # the requirements that can be checked structurally
```
