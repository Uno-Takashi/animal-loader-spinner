# Implementation Plan: Reef manta ray spinner

**Branch**: `077-reef-manta-ray` (the spec directory name; the git branch is `build/077-reef-manta-ray`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

The loop is a flat body that turns about the line from wing tip to wing tip. Seen from the front, every length along the body follows a
cosine and every height above it a sine, so that each part needs one wave and its phase.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-mr-`. Only `transform` and the `opacity` of the two faces are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about, the somersault in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

| Part      | Position                     | How it is drawn                                                                                        |
| --------- | ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| Wing      | x 60–96, axis at y 50        | Five pieces cut along vertical lines; a skew about each cut keeps the outline closed. The left mirrors |
| Edge      | Along y 50                   | A tapering bar under every piece, for edge-on                                                          |
| Trunk     | x 38–62, y 26–68             | One shape, and a thick bar for edge-on; there also the dorsal fin and the ringed root of the tail      |
| Belly     | Inside wing and trunk        | Paler, smaller shapes inside a dark rim; gill slits, blaze, spots                                      |
| Back      | On the trunk                 | Hooked shoulder patches, a line for the dorsal fin                                                     |
| Head fins | From the front corners, y 16 | Two lobes in front of everything; for "cruise" two solid horns                                         |
| Eyes      | (36, 32), (64, 32)           | Pale ring, dark pupil                                                                                  |
| Mouth     | At the front edge            | Wide oval, thin upper and pale lower jaw, gray inside, three gill plates a side; flat at rest          |
| Tail      | From y 66                    | One thin line                                                                                          |

## Motion design (at 1× speed)

| Behavior   | Target                | keyframes                    | Period | Description                                                                           |
| ---------- | --------------------- | ---------------------------- | ------ | ------------------------------------------------------------------------------------- |
| Somersault | Faces                 | `rs-mr-flip`                 | 4 s    | The height goes from 1 to -1 and back                                                 |
| Somersault | Belly, back           | `rs-mr-ven`, `rs-mr-dor`     | 4 s    | Change places each time the disc is edge-on                                           |
| Somersault | Head, eyes, tail base | `rs-mr-head`, `eyes`, `rear` | 4 s    | Keep to their place on the turning body                                               |
| Somersault | All                   | `rs-mr-rise`, `rs-mr-near`   | 4 s    | Highest a quarter after the start; nearest, and largest, at the belly                 |
| Somersault | Wing pieces           | `rs-mr-w1`, `rs-mr-w2`       | 4 s    | Tips hang down under the open mouth and point up when the tail end is seen            |
| Somersault | Head fins             | `rs-mr-lobe`                 | 4 s    | Up, leaning over the mouth, closing over it, hanging, hidden                          |
| Somersault | Mouth                 | `rs-mr-gape`                 | 4 s    | Widest with the head to the viewer, shut before the full belly                        |
| Somersault | Tail                  | `rs-mr-tl`                   | 4 s    | Shortest, a root only, when the tail end is seen                                      |
| Somersault | Eyes                  | `rs-mr-look`                 | 4 s    | Gone while the head is behind the body                                                |
| Cruise     | Wing pieces           | `rs-mr-b1`, `rs-mr-b2`       | 3 s    | Pause at the top; each piece follows the one before it, the tip 0.45 s after the base |
| Cruise     | All, tail             | `rs-mr-bob`, `rs-mr-sway`    | 3 s    | The body moves against the wings; the tail sways                                      |

The head fins are rolled up in "cruise" by a static rule, also under reduced motion. The second half of the loop turns faster through edge-on.

## Morph design

Nine tokens: gill slits, blaze and rims change between ink and paper with the morph while the belly does not follow them.

## Project Structure

```text
src/fishes/reef-manta-ray.tsx              # metadata, palette, CSS, artwork, component
src/fishes/reef-manta-ray.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/reef-manta-ray.ts # the six further languages of the catalog
tests/fishes/reef-manta-ray.test.tsx       # the requirements that can be checked structurally
```
