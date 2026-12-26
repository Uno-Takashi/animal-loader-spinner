# Implementation Plan: Indian peafowl spinner

**Branch**: `073-indian-peafowl` (the spec directory name; git branches follow GitHub Flow) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the bird before its fan in SVG, inside the spinner core's frame (`SpinnerFrame`). Half a fan is a chain of seven feathers, each
turned against the one before, so that one motion opens all of them.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-pf-`. Only `transform` and `opacity` are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

The origin is the root of the train, at (50, 64). A front and a back layer change places when the fan is edge-on. Order: breast and head
(back); body, wings, underside, train (front); legs; breast and head (front); fan, body and wings from behind (back).

| Part            | Position               | How it is drawn                                                                           |
| --------------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| Feather         | 56 long, 15 in the fan | A wedge with a round end, a shaft and two eyespots, 14.4° apart                           |
| Eyespots        | On the feathers        | Three strokes with round caps                                                             |
| Neck, breast    | x 40–60, y 38–80       | One shape with a thin edge, the belly darker                                              |
| Head            | (50, 37)               | Skull, a side of the face for each profile, one bill; five crest shafts over a wider copy |
| Wings           | x 23–54, y 54–84       | One drawing from the side, barred above, red-brown below; narrowed for front and back     |
| Body            | x 40–60, y 58–80       | A dark ellipse behind the breast                                                          |
| Back, underside | The same fan           | Other colors by CSS; behind also a gray tail and white down                               |
| Legs            | x 45 and 55, y 72–94   | Toes drawn from above and flattened, so that they can turn                                |

## Motion design (at 1× speed)

| Behavior | Target           | keyframes                      | Period | Description                                                                            |
| -------- | ---------------- | ------------------------------ | ------ | -------------------------------------------------------------------------------------- |
| Display  | Feathers         | `rs-pf-open`                   | 5 s    | Open for a third of the time, closed, open again                                       |
| Display  | Train, underside | `rs-pf-raise`, `-hang`         | 5 s    | The train sinks to height 0; there the underside takes over, hangs down and comes back |
| Display  | Vanes            | `rs-pf-quiver`                 | 5 s    | Skewed to and fro while open, every second one out of step; dark edges when closed     |
| Display  | Head, wings      | `rs-pf-nod`, `-droop`          | 5 s    | The head dips before the train rises                                                   |
| Turn     | Fans             | `rs-pf-wide`                   | 6 s    | Width as the cosine of the turn                                                        |
| Turn     | Breast, body     | `rs-pf-chest`, `-hull`         | 6 s    | Shifted as its sine, against each other                                                |
| Turn     | Layers           | `rs-pf-on`, `-off`             | 6 s    | Change places at the sides                                                             |
| Turn     | Wings            | `rs-pf-near`, `-away`, `-late` | 6 s    | One spreads at the side, the other passes behind the breast and behind it              |
| Turn     | Face, bill       | `rs-pf-seen`, `-far`, `-bill`  | 6 s    | Change sides behind the fan; at the front they slide across the skull                  |
| Turn     | Legs, toes       | `rs-pf-l`, `-r`, `-lt`, `-rt`  | 6 s    | Four steps each, in turn                                                               |
| Turn     | Flight feathers  | `rs-pf-shake`                  | 0.25 s | Small beats about the shoulder                                                         |

## Morph design

19 color tokens: bird, train, eyespots, wing and back have colors of their own, and mono splits what could share one into ink and
paper. `white` changes nearly all; `pied` paints five feathers (two and three) in the color of its belly, without eyespots;
`black-shouldered` changes the wing and points its bars at it.

## Project Structure

```text
src/birds/indian-peafowl.tsx               # metadata, palette, CSS, artwork, component
src/birds/indian-peafowl.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/indian-peafowl.ts # the six further languages of the catalog
tests/birds/indian-peafowl.test.tsx        # the requirements that can be checked structurally
```
