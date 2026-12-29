# Implementation Plan: North Island brown kiwi spinner

**Branch**: `121-brown-kiwi` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one kiwi in SVG inside `SpinnerFrame`, from the side. Trunk, two parts of the neck and the head turn in one another; the legs
stand on the ground by themselves and end inside the trunk. Both behaviors move the same drawing.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-kw-`. Only `transform` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

| Part   | Position                               | How it is drawn                                                                                                           |
| ------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Trunk  | x 6 to 70, y 24 to 72; hip at (34, 60) | One egg with dark and light streaks; its breast meets the raised neck                                                     |
| Neck   | Joints at (48, 45) and (58.2, 48.6)    | Two cones turning by the same angle, to spread the bend; the second half gray, its end fully, as the head slides along it |
| Nape   | In the first cone                      | Rounds the corner between back and raised neck; hidden in `probe`                                                         |
| Head   | Joint at (68.5, 52)                    | Drawn level, turned 40°; eye with a glint, three bristles                                                                 |
| Bill   | 25 long, curved down                   | One tapering shape, a line for the nostril                                                                                |
| Legs   | Feet 12 behind and 12 before the hip   | Foot, tarsus (joint at the toes), feathered shank (joint at the heel) that ends in the trunk                              |
| Ground | y 90.9, repeats every 96               | Dashes with a gap for each hole, moved by `stroke-dashoffset`: Chromium drops a thin line moved by a transform            |
| Soil   | x 64 to 93, the hole at 80             | Two heaps with an edge, `paper` in mono; old ones behind the bird, new ones before it                                     |
| Clip   | y 90                                   | An inner `svg`                                                                                                            |

The bird is painted twice, first with a stroke in `rim`, so that the outline has no seams; the near leg again between
the two, so that no line parts its feathers from the trunk. The outline is wider for `white`, which needs it in mono at 16 px.

Tokens beyond the usual six, for parts of their own color: `light` (the second streak), `head`, `far` (far leg, claws), `glint`,
`rim` (outline, bristles, far shank), `soil`, `edge` (of the soil). `color` replaces the brown, `secondaryColor` the bill.

## Motion design (at 1× speed)

The poses were solved, not drawn: while the bill is in the soil, trunk, neck and head share their keyframes, and the bill passes
through the same point of the ground in each. The legs are solved from the hip to standing feet. The head slides up
to 7 along the neck.

| Behavior | Target             | keyframes                                         | Period | Description                                                                                                                                                        |
| -------- | ------------------ | ------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `probe`  | Ground, soil on it | `rs-kw-ground`, `rs-kw-hole`                      | 6 s    | 96 backward in 2.6 s, softly started and stopped                                                                                                                   |
| `probe`  | Feet, near and far | `rs-kw-foot`, `rs-kw-toes` and `far-`             | 6 s    | Two steps each, in turn, 0.54 s in the air; toes flat from landing to lifting                                                                                      |
| `probe`  | Heels, shanks      | `rs-kw-heel`, `rs-kw-shank` and `far-`            | 6 s    | Follow foot and hip                                                                                                                                                |
| `probe`  | Trunk, neck, head  | `rs-kw-probe-k`, `rs-kw-probe-n`, `rs-kw-probe-h` | 6 s    | Taps at 0.7 and 1.8 s; on the soil at 2.6 s, in, lever of 30°, drawn partly out at 3.8 s, in, second lever, face down for 0.36 s from 4.8 s, out, head up at 5.7 s |
| `probe`  | New soil           | `rs-kw-new`                                       | 6 s    | Rises as the bill goes in, and higher when the face does                                                                                                           |
| `sniff`  | Trunk, neck, head  | `rs-kw-sniff-k`, `rs-kw-sniff-n`, `rs-kw-sniff-h` | 4 s    | Five sniffs of 0.24 s up and 0.4 s down, the later ones higher; then the head sinks and comes back                                                                 |

In footage the face stays down for 0.3 to 1.6 s; here less, because it hides the bill.

## Project Structure

```text
src/birds/brown-kiwi.tsx               # metadata, palette, CSS, artwork, component
src/birds/brown-kiwi.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/brown-kiwi.ts # the six further languages of the catalog
tests/birds/brown-kiwi.test.tsx        # the requirements that can be checked structurally
```
