# Implementation Plan: Orange oakleaf spinner

**Branch**: `101-orange-oakleaf` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

One wing outline is used three times: the underside (the leaf) of the near wings, and the upper side of the far and of the near wings.
All turn about the line of the body by a change of width, as seen from the side and somewhat from behind the back. Inside the spinner
core's frame (`SpinnerFrame`).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-kl-`. Only `transform` and `opacity` are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: twig, far legs, far wings, near legs, sap, upper side of the near wings, body, underside of the near wings. The
near wings are in the drawing twice, below the body for the open pose and above it for the closed one; only one is ever visible.

| Part       | Position                    | How it is drawn                                                                                               |
| ---------- | --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Twig       | x 31–43, y 1–99             | One curved stroke that leans to the stalk of the leaf                                                         |
| Underside  | x 40–94, y 6–82             | Leaf with a darker half, midrib, eight side veins, three pale patches, three dots                             |
| Upper side | x 45–94, y 8–82             | Blue; a dark forewing tip that also frames the band; orange band with a scalloped inner edge; two white spots |
| Body       | x 40–50, y 34–73            | Abdomen and thorax in one, head with pointed palps, the near eye and the bulge of the far one with a glint    |
| Legs       | From the thorax to the twig | Two near, two far, each with one knee; outside the moving group                                               |
| Feelers    | From the head to y 90       | Two lines with a thicker end                                                                                  |
| Sap        | x 31–37, y 72–89            | A drop on the edge of the twig. The proboscis ends in it                                                      |

`edge` is a thin rim of each wing, the body and the drop: brown in color, paper in mono. A stroke narrows with its wing, so the inner side of the
underside, which lies over the body, has a second, wider one behind the leaf.

## Motion design (at 1× speed)

| Behavior    | Target                 | keyframes                  | Period | Description                                                                                               |
| ----------- | ---------------------- | -------------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| `wing-open` | Underside, near wings  | `rs-kl-shut`               | 5 s    | Full width, narrows with rising speed to a line, gone while open, and back                                |
| `wing-open` | Upper side, near wings | `rs-kl-show`               | 5 s    | Takes over at the line, on the other side of the body, and slows down to 0.8 of its width; gives a little |
| `wing-open` | Far wings              | `rs-kl-far`                | 5 s    | Hidden behind the leaf; widest while the near ones are a line, then a little narrower                     |
| `wing-open` | Body and wings         | `rs-kl-press`              | 5 s    | Pressed slightly to the twig while the wings are down                                                     |
| `sap-feed`  | Underside, far wings   | `rs-kl-beat`, `rs-kl-lift` | 6 s    | Closed for about half of the time, then two beats, the second shallower                                   |
| `sap-feed`  | Body and wings         | `rs-kl-dab`                | 6 s    | Still while the wings are closed; sinks a little with each beat                                           |
| Both        | Feelers                | `rs-kl-feel`               | half   | Swing by a few degrees                                                                                    |

## Morph design

`plain` has its own leaf colors, and its side veins and patches are hidden by a static rule. Thirteen tokens, more than usual: the two
sides of the wings share no color, and twig and sap have their own.

## Project Structure

```text
src/insects/orange-oakleaf.tsx              # metadata, palette, CSS, artwork, component
src/insects/orange-oakleaf.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/orange-oakleaf.ts  # the six further languages of the catalog
tests/insects/orange-oakleaf.test.tsx       # the requirements that can be checked structurally
```
