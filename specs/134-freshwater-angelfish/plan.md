# Implementation Plan: Freshwater angelfish spinner

**Branch**: `134-freshwater-angelfish` | **Date**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one fish in SVG inside `SpinnerFrame`. Its upright axis is x = 0 of a group, so that a turn is a scale along x. Three
turns were compared in mono at 120 and 32 px: all at once (a coin that flips), head first through the front view, and on
round through the back. The second was taken: only it looks like a living fish.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-an-`. Animated:
`transform` and, to swap the layers of eye and fin, `opacity`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

x is counted from the axis, which stands at 50. From back to front:

| Part        | Position                | How it is drawn                                                                 |
| ----------- | ----------------------- | ------------------------------------------------------------------------------- |
| Leaf, eggs  | x 18 to 46, `tend-eggs` | Leaf with a rib, a line in mono; two dotted lines. The fish at 0.88 of its size |
| Thread, two | From the breast to y 96 | One piece four times, each hung on the last at 0.8 of it; `skewX`               |
| Tail fin    | On a root 18 behind     | A fan with three rays, bar 4                                                    |
| Core, mast  | On the axis             | From the front: body and edges of the sails; no width in side view              |
| Rear half   | x −33 to 1, y 4 to 94   | Body (y 22.5 to 61.5), crown, sails with rays, bar 3                            |
| Back layer  | Like the side           | Eye and pectoral fin of the far side                                            |
| Front half  | x 0 to 25               | Body with snout, crown, front of both sails; no bars, for the face              |
| Face        | y 22.5 to 43            | Crown and mouth between the eyes, slanted                                       |
| Side, two   | Eye y 40.6, fin y 47.6  | Eye bar, bar 2, patterns; eye, pectoral fin; the second one is mirrored         |

Patterns (`bar`, `vein`, `blot`, by the morph's class) lie in the group of each part. In color only: `mask` (bars of eye and
tail) would eat the eye and cut off the tail in mono, `dab` (streaks on the fins) the outline. Of the 13 color tokens
`leaf`, `rib` and `egg` belong to `tend-eggs`; `iris`, `glint` and `hem` are paper in mono. `color` replaces the body,
`secondaryColor` the bars, streaks or patches (gold has none).

## Motion design (at 1× speed)

Both cycles are 6 s. In brackets: times of the footage.

| Behavior    | Target            | Keyframes                           | Description                                                                              |
| ----------- | ----------------- | ----------------------------------- | ---------------------------------------------------------------------------------------- |
| `turn`      | Front half        | `rs-an-flip`                        | Scale 1 → −1 from 0.5 to 2.5 s, edge-on at 1.3 s; back 3 s later                         |
| `turn`      | Rear half         | `rs-an-flip`, `rs-an-ped`           | The same 0.28 s later, with the root of the tail                                         |
| `turn`      | Tail fin          | `rs-an-fold`                        | Hidden from 0.4 (0.5) to 1.0 s (1.3) after the front view, open at 1.6 (2.1)             |
| `turn`      | Core, mast, face  | `rs-an-core`, `-mast`, `-face`      | Open only around the front view                                                          |
| `turn`      | Sides             | `rs-an-side`, `-coat`               | In front for half of the cycle, then behind the head; swapped where both copies coincide |
| `turn`      | Eye, pectoral fin | `rs-an-eye`, `-oar`, `-fan`         | They go with the head; a fin folds only behind it. Beat 0.6 s                            |
| `turn`      | Threads           | `rs-an-root`, `rs-an-sway`          | Roots with the head, each further piece 0.17 s later                                     |
| `turn`      | Fish              | `rs-an-drift`                       | 6 units to where it looks, to stand in the middle                                        |
| `tend-eggs` | Fish              | `rs-an-tend`                        | At the eggs from 1.6 to 3.0 and, lower, from 3.8 to 5.2 s, sinking and nodding           |
| `tend-eggs` | Pectoral fin      | `rs-an-row`                         | One stroke of 130° about its root every 0.75 s                                           |
| `tend-eggs` | Tail fin, threads | `rs-an-wag`, `rs-an-hang`, `-trail` | One narrows every 1.5, the others swing every 3 s                                        |

## Project Structure

```text
src/fishes/freshwater-angelfish.tsx               # metadata, palette, CSS, artwork, component
src/fishes/freshwater-angelfish.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/freshwater-angelfish.ts  # the six further languages of the catalog
tests/fishes/freshwater-angelfish.test.tsx        # the requirements
```
