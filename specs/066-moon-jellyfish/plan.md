# Implementation Plan: Moon jellyfish spinner

**Branch**: `066-moon-jellyfish` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the jellyfish in SVG inside the spinner core's frame (`SpinnerFrame`), around the center of the opening of its bell. The bell
is two halves, one the mirror image of the other, each with a crown and a margin that are narrowed towards the axis on their own.
Alike they make a pulse; half a cycle apart, a turn.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is
`rs-mj-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II). The PR also opens the group `jellyfishes` (VI).

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates from the center of the opening. Drawing order: arms (the two far ones first), fringe, margin, crown, inner dome, canals, rings.

| Part   | Position           | How it is drawn                                                                                                       |
| ------ | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Crown  | x ±39, y −31 to 9  | Half a dome, over the margin                                                                                          |
| Margin | x ±44, y −12 to 15 | A brim with lobes and a line along the edge, paper in mono                                                            |
| Fringe | Along the margin   | 11 strokes on each side, their roots under the margin                                                                 |
| Inside | x ±31, y −27 to 5  | A lighter dome with canals in the color of the crown                                                                  |
| Rings  | Around (0, −11)    | One open ring drawn four times in a flattened group, so that they lie on the bell; the far two are smaller            |
| Arms   | Roots at y 4 to 5  | A chain of five equal pieces, each smaller than the one before, with a bulge on the left and a lower one on the right |

Nine tokens: the bell takes three tones to look transparent without opacity, the arms two, and the fringe and the inside of the
rings one each. `rim` repeats the lightest tone in color; in mono it is paper like the rings, and shows which side contracts.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior | Target        | keyframes                  | Period | Description                                                                                                        |
| -------- | ------------- | -------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------ |
| Pulse    | Crown         | `rs-mj-bell`               | 3 s    | Contracts, opens at about half the speed, then the pause                                                           |
| Pulse    | Margin        | `rs-mj-tuck`               | 3 s    | Still wide while the crown comes in, then just as narrow; opens last                                               |
| Pulse    | Body          | `rs-mj-rise`               | 3 s    | Up with the contraction, then sinks                                                                                |
| Turn     | Crown, margin | `rs-mj-side`, `rs-mj-lead` | 6 s    | First half: inside of the turn. Second half: outside, later and shorter. The right half of the bell runs 3 s ahead |
| Turn     | Body          | `rs-mj-steer`              | 6 s    | Tips back, then swings from 24° to −24° along the first heading; the mirror image after 50 %                       |
| Turn     | Arms          | `rs-mj-trail`              | 6 s    | Stay behind the turn                                                                                               |
| Both     | Bell          | `rs-mj-tall`               | 3 s    | Higher while it is narrow                                                                                          |
| Both     | Fringe        | `rs-mj-sweep`              | 3 s    | Trails outward while the margin comes in, inward while it opens                                                    |
| Both     | Arms          | `rs-mj-arm`, `rs-mj-wave`  | 3 s    | Drawn together, then spread; the wave runs later in each piece                                                     |

## Project Structure

```text
src/jellyfishes/moon-jellyfish.tsx         # metadata, palette, CSS, artwork, component
src/jellyfishes/moon-jellyfish.stories.tsx # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/moon-jellyfish.ts # the six further languages of the catalog
tests/jellyfishes/moon-jellyfish.test.tsx  # the requirements that can be checked structurally
```
