# Implementation Plan: American lobster spinner

**Branch**: `131-american-lobster` (the spec directory name) | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one lobster from above in SVG inside `SpinnerFrame`, before the rock it lives under.

## Technical Context

As the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-lo-`. `transform` and, for the heap, `opacity` are
animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Parts in the order they are painted. The right side mirrors the left at x = 50, which gives `split` its second color.

| Part         | Position                                | How it is drawn                                                                  |
| ------------ | --------------------------------------- | -------------------------------------------------------------------------------- |
| Entrance     | (50, 88), 52 wide                       | A dark ellipse; none in mono                                                     |
| Sand, flat   | (50, 14), 32 × 11                       | The heap flattened, a quarter transparent, among eight grains                    |
| Heap         | (50, 17), 28 × 19                       | A shape with seven grains; in mono a ring of dots                                |
| Walking legs | Roots (44, 42–53), feet at x = 23 to 26 | Two groups a side, one and three, two and four; a second finger on the first two |
| Mouthparts   | (45, 26) and (55, 26)                   | Two short lines beside the snout                                                 |
| Fan          | From (50, 72), 32 wide                  | Two halves, four lines between the blades                                        |
| Tail         | (50, 52) to (50, 76)                    | Two halves, notched at every ring, five lines                                    |
| Arms         | From (45, 39) to (33, 31)               | One shape each, under the claw                                                   |
| Claws        | Hinged at (33, 31)                      | Palm and finger each, an orange line along the opening                           |
| Antennae     | From (45, 35) to (9, 52) or (28, 5)     | A curve each for `bulldoze` and `claw-spread`, two feelers                       |
| Shell        | (50, 27) to (50, 55)                    | Two halves, the groove, a short line behind it, two eyes                         |
| Rock         | (3, 97) over (50, 90) to (97, 97)       | Two crags with a low edge between them; in mono their upper line                 |

An inner `<svg>`, 2 units down, holds all but the rock and ends at its low edge.

Tokens beyond the usual ones: `half` (the right side, the color of the body but in `split`), `leg`, `fan`, `trim`, `feel`, `sand`, `grain`, `rock`, `hole`. `color` replaces the shell, `secondaryColor` the line inside the claws.

## Motion design (at 1× speed)

| Behavior      | Target          | keyframes                                 | Period | Description                                                                                             |
| ------------- | --------------- | ----------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| `bulldoze`    | Antennae        | `rs-lo-sweep`                             | 5 s    | A slow round of shears, the right one 1.7 s ahead                                                       |
| `claw-spread` | Antennae        | `rs-lo-point`                             | 5 s    | Turn out and in with the claws, the right one 0.3 s ahead                                               |
| Both          | Tail            | `rs-lo-sway`                              | 2.5 s  | 2.5° to either side                                                                                     |
| `bulldoze`    | Animal          | `rs-lo-go`                                | 5 s    | Out by 18 units in 2 s, stands 0.9 s, back in 1.5 s, stands 0.6 s under the rock                        |
| `bulldoze`    | Legs            | `rs-lo-s`, `rs-lo-t`                      | 5 s    | Two steps out, one back, a half at each end; the two groups in turn                                     |
| `bulldoze`    | Heap            | `rs-lo-pile`                              | 5 s    | From the rock to the head in 0.8 s, out with the animal; sinks onto the flat sand in 0.6 s, fades there |
| `bulldoze`    | Claws, fan      | `rs-lo-claw`, `rs-lo-fin`                 | 5 s    | Beside the heap; open 0.3 s before it sinks; tips together on the way back; the fan folds a little      |
| `claw-spread` | Arms, claws     | `rs-lo-raise`, `rs-lo-wide`               | 5 s    | Out to 57° off straight ahead within 0.8 s, held 1.5 s, in by 3.4 s                                     |
| `claw-spread` | Fingers         | `rs-lo-gape`                              | 5 s    | Open by 28°                                                                                             |
| `claw-spread` | Animal and legs | `rs-lo-rear`, `rs-lo-brace`, `rs-lo-hold` | 5 s    | 3 units ahead over standing feet                                                                        |

The legs are sheared along the way of the body, not turned: with the easing of the walk this keeps a standing foot in its place.

## Project Structure

```text
src/crustaceans/american-lobster.tsx            # metadata, palette, CSS, artwork, component
src/crustaceans/american-lobster.stories.tsx    # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/american-lobster.ts    # the six further languages of the catalog
tests/crustaceans/american-lobster.test.tsx     # the requirements that can be checked structurally
```
