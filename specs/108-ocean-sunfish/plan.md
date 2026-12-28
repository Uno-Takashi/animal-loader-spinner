# Implementation Plan: Ocean sunfish spinner

**Branch**: `108-ocean-sunfish` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the fish in SVG inside `SpinnerFrame`, from the side, turned about 35 degrees toward the viewer and from a little above: exactly from the side
the fins would swing unseen, toward the viewer and away. `bask` is the same drawing, turned and flattened, in water seen from the side.

## Technical Context

As the [spinner core](../001-spinner-core/plan.md). The prefix is `rs-sf-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

| Part           | Pivot                                    | How it is drawn                                                                                                                                                       |
| -------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dorsal fin     | Root (40, 36), joints (36, 25), (36, 14) | Three nested pieces, cut along shared lines; the rear strips of the outer two can be narrowed                                                                         |
| Anal fin       |                                          | The dorsal fin, mirrored                                                                                                                                              |
| Clavus         | (34, 50)                                 | Behind the body, eight lobes; both cover the roots of the fins                                                                                                        |
| Body, belly    | (52, 50)                                 | One outline; a pale area with a wavy border, five spots; a groove in front of the clavus                                                                              |
| Mouth, eye     | Eye (66, 41)                             | Three ovals: lips, teeth, opening; a pale ring with a dark pupil and a glint                                                                                          |
| Pectoral fin   | Its front end (53, 50)                   | A round fan with three rays and a line along its rear edge; in front of it the gill opening, a dark oval                                                              |
| Water (`bask`) | Rings (34, 46)                           | Behind the fish an oval patch, two broken rings and a wavy line; in front a second patch below that line, and the line again, pale, over the body. No patches in mono |
| Sun (`bask`)   | (85, 15)                                 | A ring and eight rays                                                                                                                                                 |

Thirteen color tokens: water and sun need their own, and parts of one color differ in mono: groove and hem are paper but the rays and the gill opening
ink, the ring of the eye paper but the teeth ink. More paper would turn the fish gray at small sizes.

## Motion design

| Behavior | Target         | Period       | Content                                                                                               |
| -------- | -------------- | ------------ | ----------------------------------------------------------------------------------------------------- |
| `swim`   | Both fins      | 3.2 s        | A slant about the root (`skewX`), the same for both; their lengths (`scaleY`) change in opposite ways |
| both     | Outer pieces   | cycle        | A further slant, 0.3 to 0.4 s later for each piece, so the tip lags                                   |
| `swim`   | Rear strips    | 3.2 s        | Narrowed: broad on the way to the far side, slim on the way back                                      |
| `swim`   | Clavus, body   | 3.2 s        | The clavus steers a little; the body yaws after the fins                                              |
| both     | Pectoral fin   | 1.6 s, 2.5 s | From round to slim and back                                                                           |
| both     | Pupil          | cycle        | One glance back                                                                                       |
| `bask`   | Dorsal fin     | 5 s          | In the air for 3.7 s; goes under, pale and short, comes up. Film: 1.5 s in the air, 2 s under         |
| `bask`   | Anal fin       | 5 s          | Long and short with the dorsal fin, 0.4 s ahead                                                       |
| `bask`   | Body           | 5 s          | Turns by 13 degrees in the plane of the water and gets flatter; bobs and rolls                        |
| `bask`   | Rings          | 5 s          | One starts when the fin goes under, one when it comes out; both spread and fade                       |
| `bask`   | Waterline, sun | 5 s, 2.5 s   | The line drifts, the rays grow and shrink                                                             |

To bask, the fish is flattened to 0.8 and turned by 22 degrees, as the Boston film begins. Dropped: flatter, it is an ordinary fish; head
down, the anal fin is the tail of an orca; level, the fish seems upright. The fins have the slant and length of a flat blade that turns about its root.

`swim` rests and begins in mid-stroke, both blades at full length. A cycle of 3.2 s is 0.31 Hz, a rate measured in wild fish.

## Project Structure

```text
src/fishes/ocean-sunfish.tsx               # metadata, palette, CSS, artwork, component
src/fishes/ocean-sunfish.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/ocean-sunfish.ts  # the six further languages of the catalog
tests/fishes/ocean-sunfish.test.tsx        # the requirements that can be checked structurally
```
