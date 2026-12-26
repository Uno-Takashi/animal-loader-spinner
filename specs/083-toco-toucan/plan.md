# Implementation Plan: Toco toucan spinner

**Branch**: `083-toco-toucan` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the bird in SVG inside `SpinnerFrame` as a chain: trunk, neck, head, and the two halves of the bill. The legs are outside the chain and stand
still. For the turn of the head, the bill is seen from the side and from the front at the same time, and each narrows as the other widens.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-tu-`. Only `transform` and `opacity` are
animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: twig, tail, legs, branch, trunk, neck, head. The head comes in three layers, so that the lower bill and the berry lie under the
cheek and the upper bill over it.

| Part        | Position                | How it is drawn                                                                      |
| ----------- | ----------------------- | ------------------------------------------------------------------------------------ |
| Trunk       | x 17 to 59, y 46 to 87  | One outline, turning at the hips (39, 80); wing edge, white rump, red under the tail |
| Neck        | (42, 60) to (48, 41)    | A thick round line, so that no gap opens at the joints; the throat lies on it        |
| Head        | Center (48, 41)         | Crown and cheek are circles; eye skin with ring, eye and lid, once for each side     |
| Bill, side  | 9 to 46 from the center | Two halves that turn at the corner of the mouth                                      |
| Bill, front | On the head             | An oval in a dark ring, and a spot for the tip that travels with the tip             |
| Tail        | From (23, 79)           | One feather block                                                                    |
| Twig        | Right end of the branch | Two berries. The near one is where the tip of the bill is at the lowest point        |

Tokens beyond the usual six: every colored part of this bird needs its own (bill, lower bill, tip, skin, ring, vent (red under the tail), leg).
`rim` holds the white throat, and `seam` is the color of the bill and in mono the paper line along its upper edge.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior     | Target              | keyframes                                               | Period | Description                                                                                                           |
| ------------ | ------------------- | ------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| `berry-toss` | Trunk, neck, head   | `rs-tu-lean`, `rs-tu-reach`, `rs-tu-toss`               | 4 s    | Down to the berry, up, a short dip, then back and up; the head goes farthest                                          |
| `berry-toss` | Tail                | `rs-tu-balance`                                         | 4 s    | Against the trunk                                                                                                     |
| `berry-toss` | Halves of the bill  | `rs-tu-up`, `rs-tu-down`                                | 4 s    | Open before the berry, hold it, wide open in the throw, closed when it is gone                                        |
| `berry-toss` | Berry               | `rs-tu-fly`, `rs-tu-grow`                               | 4 s    | Held one appears at the instant the one on the twig goes; flies to the throat; regrows                                |
| `berry-toss` | Throat              | `rs-tu-gulp`                                            | 4 s    | A swelling runs down after the berry is gone                                                                          |
| `sleep`      | Trunk, neck, head   | `rs-tu-crouch`, `rs-tu-sink`, `rs-tu-rest`              | 6 s    | The body tips forward until the back is nearly level; the head draws in and lays the bill along it                    |
| `sleep`      | Bill                | `rs-tu-turn`, `rs-tu-base`, `rs-tu-end`                 | 6 s    | Side view, base and tip follow the cosine and sine of the same half turn                                              |
| `sleep`      | Swaps of the bill   | `rs-tu-side`, `rs-tu-round`, `rs-tu-hem`                | 6 s    | Band against ring, and the paper lines, each in one step; edge-on, the side view of the bill is hidden (`rs-tu-turn`) |
| `sleep`      | Eyes, cheek, throat | `rs-tu-near`, `rs-tu-far`, `rs-tu-cheek`, `rs-tu-twist` | 6 s    | One eye goes behind the head as the other comes out                                                                   |
| `sleep`      | Lids, tail, body    | `rs-tu-shut`, `rs-tu-fold`, `rs-tu-breathe`             | 6 s    | The eyes close after the bill lies down, the tail folds up behind it and leans to the head; breaths while asleep      |

The way back is the way there, mirrored in time.

## Project Structure

```text
src/birds/toco-toucan.tsx              # metadata, palette, CSS, artwork, component
src/birds/toco-toucan.stories.tsx      # Playground, Mono, Showcase, Behaviors
src/stories/translations/toco-toucan.ts # the six further languages of the catalog
tests/birds/toco-toucan.test.tsx       # the requirements that can be checked structurally
```
