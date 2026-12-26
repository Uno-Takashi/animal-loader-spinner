# Implementation Plan: Whale shark spinner

**Branch**: `082-whale-shark` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the shark in SVG inside `SpinnerFrame`, from its back, with the head on top. The same artwork stands upright to feed and is turned to
the upper right to swim, where a view from above shows the wave of the body best.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-wk-`. Only `transform`, `opacity` and
`stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

x is counted from the midline of the body, y from the top of the frame. Drawing order: specks, pectoral fins, rear pieces from the front
to the tail, dorsal fin, streams, lower jaw with the mouth, food, head, gills, spots, eyes.

| Part            | Position      | How it is drawn                                                                                                                      |
| --------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Body            | y 18 to 88    | One curve, cut level into the head with the front of the trunk and four rear pieces; each runs on, narrower, under the next          |
| Mouth           | y 6 to 25     | The lip of the lower jaw with the opening inside it, behind the edge of the upper jaw; flattened, it is a closed mouth               |
| Gills           | y 31 to 50    | On each side a flap in the color of the body with five slits, hinged at its front end                                                |
| Spots, stripes  |               | Rows of dots made by round caps on dashes of length 0; thin lines between the rows on the trunk; two short rows on each pectoral fin |
| Pectoral fins   | y 43 to 68    | One shape and its mirror image, the far one a little smaller                                                                         |
| Dorsal fins     | y 54 and 74   | They lean to the left, because the shark is seen a little from its right; so does the upper lobe of the tail                         |
| Tail fin        | y 80 to 96    | A long upper and a short lower lobe                                                                                                  |
| Food, streams   | Above, beside | Five dots; lines of one dash each, which run towards the mouth and away from the gills and never touch the body                      |
| Specks (`swim`) | Four rows     | Dashes along the way it travels; color only                                                                                          |

Twelve tokens: body, spots, two darker tones for the fins under and over the body, lip, mouth, gill slits, eye and glint, food, water, and `edge`,
which is transparent in color and in mono parts the dorsal fin from the body. It is an open line that ends at the outline of the body, so
that nothing of it shows on the page.

## Motion design (at 1× speed)

The percentages are in the CSS. A rear piece is moved by `skewX` around the cut in front of it: the cuts stay level, so the outline has
neither gaps nor steps.

| Behavior           | Target         | keyframes                  | Period | Description                                                             |
| ------------------ | -------------- | -------------------------- | ------ | ----------------------------------------------------------------------- |
| `vertical-feeding` | Lower jaw      | `rs-wk-gape`               | 3.6 s  | Opens, stays open, closes, rests                                        |
| `vertical-feeding` | Food, streams  | `rs-wk-in`, `rs-wk-draw`   | 3.6 s  | Into the open mouth; two of the dots a little later                     |
| `vertical-feeding` | Gills, streams | `rs-wk-flare`, `rs-wk-out` | 3.6 s  | Pressed on while the mouth opens, out while it closes; then the streams |
| `vertical-feeding` | Body, rear     | `rs-wk-bob`, `rs-wk-hang`  | 3.6 s  | Rises a little with the gulp and sinks back; the rear sways             |
| `swim`             | Head           | `rs-wk-yaw`                | 3 s    | Swings a little                                                         |
| `swim`             | Rear, tail fin | `rs-wk-bend`, `rs-wk-beat` | 3 s    | One wave; each piece later than the one in front, the tail fin last     |
| `swim`             | Specks         | `rs-wk-pass`               | 3 s    | Pass from front to back                                                 |
| Both               | Pectoral fins  | `rs-wk-scull`              | cycle  | Up and down a little                                                    |

## Project Structure

```text
src/fishes/whale-shark.tsx         # metadata, palette, CSS, artwork, component
src/fishes/whale-shark.stories.tsx # Playground, Mono, Showcase, Behaviors
src/stories/translations/whale-shark.ts # the six further languages of the catalog
tests/fishes/whale-shark.test.tsx  # the requirements that can be checked structurally
```
