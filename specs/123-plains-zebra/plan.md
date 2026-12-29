# Implementation Plan: Plains zebra spinner

**Branch**: `123-plains-zebra` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one zebra in SVG and show it twice inside `SpinnerFrame`: the near one as drawn, the far one mirrored behind it.
Both behaviors
use the same artwork.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-zb-`.
`transform` is animated, `opacity` for
the open eye.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates are those of the one zebra, which faces right. The near one is scaled to .96, the far one mirrored and 1.6
higher.

| Part    | Position                      | How it is drawn                                                                                                                                                        |
| ------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Body    | x 10 to 55, y 44 to 85        | Trunk and the two near legs in one outline, so the shoulder has no seam; the hind leg steps back at the hock                                                           |
| Stripes | On the body                   | Two on the trunk, two on the rump that bend toward level, rings, hooves: one path                                                                                      |
| Tail    | Dock (12.6, 46.6), tuft below | A thin dock with one pale ring; the tuft, bent to one point, turns around its end                                                                                      |
| Neck    | Joint (46, 54)                | No outline toward the trunk, the throat runs out into the chest; three bands; the mane behind, pale blocks where the pale stripes reach it                             |
| Head    | Joint (65.6, 29.9)            | Drawn level, turned down 40°; a large dark muzzle and one band at the cheek, as more stripes hid the heads at 32 px; the lid under the open eye                        |
| Necks   | Around the joint of the neck  | Placed apart from the motion: near 4° up, or its chin never leaves the back; in `groom` near 7° and far 15° up, so that both muzzles are seen                          |
| Hems    | Back, neck, head, tuft        | Lines in `hem`, 5 wide, under the part they belong to, round the whole head; the tuft's lies under the dock too, or it cuts the tail; the far animal has only that one |

Tokens beyond the usual: `stripe`, `coat`, `shade` (the coat of the far animal and of the legs on the far side), `rim`
(outline), `hem`
(transparent in color, paper in mono), `glint`. `color` replaces the black, `secondaryColor` the near coat. `golden`
changes stripe,
coat, shade and rim.

## Motion design (at 1× speed)

In `chin-rest` the far animal runs everything 3 s later: that makes the tails take turns. Chromium draws an animated
part, and what lies over it, as a layer at full size and scales it down, which turned the stripes gray at 32 px and
below; `will-change: contents` on the svg prevents that. The main thread then paints every frame.

| Behavior    | Target     | keyframes                  | Period     | Description                                                                                                                                                                             |
| ----------- | ---------- | -------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `chin-rest` | Dock, tuft | `rs-zb-dock`, `-tuft`      | 6 s        | Two strokes in the first half: dock to level, tuft across the flank and up, both down, the tuft on the outer side and shorter, as it is curled there. 1.2 s each; footage 0.55 to 0.7 s |
| `chin-rest` | Neck, head | `rs-zb-neck`, `-head`      | 6 s        | Down while its own tail swings; lifted at 3.7 s, down again at 5 s. Footage: 0.6 s                                                                                                      |
| `chin-rest` | Eye, ears  | `rs-zb-doze`, `-ear`       | 6 s        | Shut from 1 to 2.8 s, a blink while the head is up; three flicks                                                                                                                        |
| `groom`     | Neck, head | `rs-zb-shift`, `rs-zb-nod` | 6 s, 0.5 s | Two nods a second (footage 1.2 to 2.5) while the neck moves the muzzle along the coat; not in step                                                                                      |
| `groom`     | Dock, tuft | `rs-zb-hang`               | 2 s        | A slow swing of 6° either way; the tuft follows                                                                                                                                         |

## Project Structure

```text
src/mammals/plains-zebra.tsx               # metadata, palette, CSS, artwork, component
src/mammals/plains-zebra.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/plains-zebra.ts   # the six further languages of the catalog
tests/mammals/plains-zebra.test.tsx        # the requirements that can be checked structurally
```
