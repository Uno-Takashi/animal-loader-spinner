# Implementation Plan: North American beaver spinner

**Branch**: `110-beaver` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the beaver in SVG inside `SpinnerFrame`, one artwork for both behaviors: `gnaw` hides the load, `carry` the tree and the teeth, and
lifts the animal by 10 so that the legs show. The notch must not heal when `gnaw` loops, so trunk and wood never change; chips come out from
behind the teeth and vanish behind the front chips of a heap that is always there.

## Technical Context

As the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-bv-`. Animated are `transform`, `opacity` and
`stroke-dashoffset`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: ground, far arm, tree (twig, trunk, wood), tail, far leg, far thigh, body, near leg, load, near arm, crumbs, chip, head, heap.

| Part  | Position                             | How it is drawn                                                                             |
| ----- | ------------------------------------ | ------------------------------------------------------------------------------------------- |
| Body  | x 21 to 68, y 35 to 91               | Slopes from the rump up to the shoulder. Turns at (47, 89)                                  |
| Head  | x 50 to 83, y 25 to 54               | Skull, nose, cheek, far ear behind the skull. Turns at (58, 43)                             |
| Face  | Eye (70, 38), ear (56, 39)           | A group that slides down the head: the roll                                                 |
| Teeth | From (80, 42) to (87, 48)            | One pair with a cleft, behind the skull                                                     |
| Tail  | x 2 to 37, y 72 to 92                | Flat oval with six crossed lines. Turns at (33, 84)                                         |
| Legs  | Soles at y 91                        | Shank and a foot with three toes and two web lines, drawn twice; the far one 5 to the right |
| Arms  | Near paw at (80, 61)                 | The paw under the end of the arm; the far arm ends behind the trunk                         |
| Trunk | x 74 to 97, y 91 up out of the frame | Bark with an hourglass notch from y 26 to 54, the wood laid over it; in mono a line         |
| Load  | x 58 to 99, y 31 to 75               | Three sticks, two leaves, a lump of earth over them, roots below                            |

Tokens beyond the usual six: `shade` (far limbs), `dark` (tail, feet, ears, nose), `scale` (edge of these and of the earth, net on the tail),
`tooth` and `rim`, `bark`, `grain` (its edge and marks, sticks), `wood`, `mud`, `leaf`, `glint` and `ground`. In mono `scale` and `line` part ink
from ink; trunk, wood and chips get heavier lines.

## Motion design (at 1× speed)

| Behavior | Target       | keyframes     | Period | Description                                                                           |
| -------- | ------------ | ------------- | ------ | ------------------------------------------------------------------------------------- |
| `gnaw`   | Head         | `rs-bv-bite`  | 4 s    | Double strokes at 0, 1 and 2 s, nose up, down, level; tear from 2.36 to 2.64 s, pause |
| `gnaw`   | Face         | `rs-bv-roll`  | 4 s    | Lowest at the second bite, highest after the tear                                     |
| `gnaw`   | Body         | `rs-bv-heave` | 4 s    | Leans in with the bites, back with the tear                                           |
| `gnaw`   | Twig         | `rs-bv-shake` | 4 s    | Trembles after them                                                                   |
| `gnaw`   | Three crumbs | `rs-bv-crumb` | 4 s    | One from each bite, by delays                                                         |
| `gnaw`   | Chip         | `rs-bv-chip`  | 4 s    | Rides with the head to 3.2 s (on film 1.4 s and more), then falls                     |
| `carry`  | Legs         | `rs-bv-step`  | 1.2 s  | On the ground for 0.72 s; the far one half a period later                             |
| `carry`  | Ground       | `rs-bv-pass`  | 2.4 s  | One length of its dashes, at the speed of the standing foot                           |
| `carry`  | Animal       | `rs-bv-bob`   | 0.6 s  | Up over the standing leg, down between the steps                                      |
| `carry`  | Body, head   | `rs-bv-sway`  | 1.2 s  | Rocks; arms and load ride on the bob                                                  |
| `carry`  | Head, tail   | `rs-bv-nod`   | 0.6 s  | Against the bob; `rs-bv-drag` keeps the tip of the tail on the ground                 |

## Project Structure

```text
src/mammals/beaver.tsx               # metadata, palette, CSS, artwork, component
src/mammals/beaver.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/beaver.ts   # the six further languages of the catalog
tests/mammals/beaver.test.tsx        # the requirements that can be checked structurally
```
