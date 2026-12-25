# Implementation Plan: Tiger spinner

**Branch**: `067-tiger` (the spec directory name; the git branch is `build/067-tiger`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the tiger in SVG inside the spinner core's frame (`SpinnerFrame`). "stalk" has four jointed legs, built from the paw up. "swim" shares the head and replaces the rest by shapes cut off at the water line.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ti-`. Only `transform`, `opacity` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species.

## Artwork design (`viewBox="0 0 100 100"`)

Everything is moved by (1.4, −8). Order: far legs, far blade, tail, trunk, near blade, near legs, water shapes, head, waves.

| Part         | Position                       | How it is drawn                                                                                                                                     |
| ------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Leg          | Hind paw at x 32, fore at x 71 | Paw, (metatarsus,) lower leg, upper leg, nested in this order. One drawing for both sides                                                           |
| Blade        | Around (62, 54)                | A hump that sticks out over the back. The near one has a line along its edge                                                                        |
| Trunk        | x 17–75, y 44–70               | One shape, white belly, four stripes from the back and three from the belly, each a pointed leaf                                                    |
| Tail         | From (20, 49) to (5, 77)       | Three round-ended strokes, one in the other; the rings end inside, so mono keeps the tail whole; the dark tip lies on a wider one in the body color |
| Head         | Around (78, 59), 29 wide       | Features moved to the right of the middle: a face turned halfway. Ears: body color, dark, light, one in the other                                   |
| Water shapes | Back x 8–60, shoulders x 46–78 | Flat at the water line; the shoulder ends under the chin                                                                                            |
| Waves        | y 69.6, 80, 85.6               | One wavy line over the lower edge of the animal, two ripples at y 71–76, two rows of dashes                                                         |

## Motion design (at 1× speed)

| Behavior | Target          | keyframes                                            | Period   | Description                                                                                                                        |
| -------- | --------------- | ---------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Stalk    | Legs            | `rs-ti-fr`, `-fs`, `-fh`, `-br`, `-bm`, `-bs`, `-bh` | 4 s      | On the ground until 75 %, then one swing. Near hind 0 s, near fore 1 s, far hind 2 s, far fore 3 s                                 |
| Stalk    | Ground          | `rs-ti-pass`                                         | 2 s      | 6 units a second, eased like the paws                                                                                              |
| Stalk    | Blades          | `rs-ti-blade`                                        | 4 s      | With the foreleg of their side; highest at 36 %                                                                                    |
| Stalk    | Trunk           | `rs-ti-sway`                                         | 2 s      | Rocks by 0.7° each way                                                                                                             |
| Stalk    | Tail, tip       | `rs-ti-tail`, `-flick`                               | 4 s      | Sways by 3°; the tip flicks up at 40 % and 56 %                                                                                    |
| Swim     | Head            | `rs-ti-bob`                                          | 1.5 s    | Up and down by 0.6 each way, so that the chin stays under the wave, tilting by 1.2°                                                |
| Swim     | Shoulders, back | `rs-ti-roll`                                         | 1.5 s    | An ellipse: back, up, forward, down (`skewX` and `scaleY` from the water line). Far shoulder half a period later, back 0.4 s later |
| Swim     | Ripples         | `rs-ti-wake`                                         | 1.5 s    | From the chest to the rear, fading; two, half a period apart                                                                       |
| Swim     | Waves           | `rs-ti-drift`, `-flow`                               | 1.5, 3 s | Pass to the left                                                                                                                   |

The angles of the legs were solved from the place of the paw, the lengths of the bones and the place of hip and shoulder.

## Morph design

Ten tokens: `ground` and `water` are scenery, `dark` stays ink in mono where `stripe` is paper, and `iris` and `nose` give the face its color.

## Project Structure

```text
src/mammals/tiger.tsx              # metadata, palette, CSS, artwork, component
src/mammals/tiger.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/tiger.ts  # the six further languages of the catalog
tests/mammals/tiger.test.tsx       # the requirements that can be checked structurally
```
