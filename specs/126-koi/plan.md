# Implementation Plan: Koi spinner

**Branch**: `126-koi` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one koi from above in SVG inside `SpinnerFrame`, head up, as a chain that bends, and carry it round the diagonal of the frame.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-ki-`. Only `transform` is animated, and the
`opacity` of the ring.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The koi is drawn head up, then turned around (50, 50): by 45° and scaled by 0.925 in `swim-round`, by −42° and 1.05 in `hover`.

| Part               | Position                       | How it is drawn                                                                                                   |
| ------------------ | ------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Trunk and tail     | x 41 to 59, y 20 to 99         | Nine pieces nested in eight groups, a full circle at each joint; painted twice, with the edge and without it      |
| Pectoral fins      | Roots at (43, 42) and (57, 42) | One rounded fan with two rays and its mirror image, behind the trunk; the base in a color of its own              |
| Head               | Eyes at (45, 28) and (55, 28)  | Ring and pupil; four short curves for the barbels, forward and outward                                            |
| Dorsal fin         | x 50, y 50 to 70               | A line in four pieces that bends with the trunk, in the color of the fins; not in mono                            |
| Red patches        | Head; y 50 to 66; y 73 to 81   | Shapes cut at the joints, with a round end over each joint; in mono one spot of their own instead, two in `showa` |
| Other patterns     | Trunk                          | Black and white patches, a disc, a net of arcs, a pale head: hidden, and shown by the class of the morph          |
| Rings on the water | (80, 79) and (20, 21)          | Two thin circles where the tail swept in the bend                                                                 |

Tokens beyond the usual six: `mark` (the black of `sanke`, the white of `showa`, the net of `asagi`) and `water`. `color` replaces the ground,
`secondaryColor` the red.

## Motion design (at 1× speed)

`swim-round` was fitted to a simulation of a fish that has no sideways slip. In each half of 3 s: glide until 0.5 s, turn until 1.9 s, flip until 2.2 s,
beats until 2.9 s.

| Behavior     | Target                  | keyframes                  | Period | Description                                                                                                                       |
| ------------ | ----------------------- | -------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `swim-round` | Koi, along the diagonal | `rs-ki-along`              | 6 s    | There and back; slowest in the middle of the bend, fastest in the last beats                                                      |
| `swim-round` | Koi, across             | `rs-ki-across`             | 6 s    | 2.7 to each side while it turns: a round, not a line                                                                              |
| `swim-round` | Heading                 | `rs-ki-turn`               | 6 s    | −180° twice, each in 1.4 s (clips: 150° in 2.3 s, 180° in 2.2 s), about a point behind the pectoral fins                          |
| `swim-round` | Joints 1 to 4, 5 to 8   | `rs-ki-bend`, `rs-ki-whip` | 3 s    | The C runs from the first joint (1.3 s) to the last (1.7 s), then smaller beats to both sides; 0.05 to 0.07 s from joint to joint |
| `swim-round` | Pectoral fins           | `rs-ki-pec`                | 3 s    | Always spread; 8° back at the start of the bend                                                                                   |
| `swim-round` | Tail blade              | `rs-ki-fan`                | 3 s    | Wider in the middle of a beat                                                                                                     |
| `swim-round` | Rings                   | `rs-ki-ring`               | 6 s    | Spread from 1.4 s to 3.5 s, clear until 2.5 s, then fade; the other 3 s later                                                     |
| `hover`      | Koi                     | `rs-ki-drift`              | 4.8 s  | 1.5 forward and back                                                                                                              |
| `hover`      | Heading, joints         | `rs-ki-yaw`, `rs-ki-sway`  | 2.4 s  | 2.5° and 4° to each side, 0.15 s later from joint to joint                                                                        |
| `hover`      | Pectoral fins           | `rs-ki-scull`              | 1.2 s  | Both together: back while broad, forward edge-on (clip: 0.8 s)                                                                    |

## Project Structure

```text
src/fishes/koi.tsx               # metadata, palette, CSS, artwork, component
src/fishes/koi.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/koi.ts  # the six further languages of the catalog
tests/fishes/koi.test.tsx        # the requirements that can be checked structurally
```
