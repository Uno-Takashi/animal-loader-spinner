# Implementation Plan: King cobra spinner

**Branch**: `128-king-cobra` (the spec directory name) | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the snake in SVG inside `SpinnerFrame`: a chain of joints for the raised part, on an open loop (`hood`) or a coil on a mound of leaves
(`build-nest`). The hood is one shape hung on the chain.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-kc-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

| Part        | Position                                                                  | How it is drawn                                                                                                                             |
| ----------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Loop        | x 4 to 96, y 58 to 97; the neck rises at (56, 71)                         | Two lines 12 wide with dashes for the bands and their edges; the page is seen through                                                       |
| Tail        | From behind the neck to (4, 66); in `build-nest` it hangs over the leaves | A dark spindle with three pale rings                                                                                                        |
| Chain       | 12 joints, 9.6 long, each 2.5 % smaller than the one before               | Nested groups, a line each, with a wider one below as its edge. `hood` shows it from the fifth joint on                                     |
| Hood        | On the eighth joint, y 12 to 69                                           | The back, three chevrons (a dark shape under a pale one), the throat as its front edge with a bar across, a line on either side of its foot |
| Head        | On the last joint                                                         | Skull, chin, the juvenile's marks, two lines for the plates, mouth, eye with a glint; the tongue behind it                                  |
| Coil        | `build-nest`, everything at 72 %                                          | One line of two turns, painted four times (edge, body, bands). It begins under the chain, which lies over it and all leaves                 |
| Mound, pile | Below and to the right of the coil                                        | Ten leaves over a ground of the same color. Three leaves painted three times: on the flank, as the drawn ones, as the new ones              |

Tokens beyond the usual: `edge` (edges of the bands, tail), `seam` (between two turns and the mouth, paper in mono), `head`, `plate`, `chin`, `bar` (the
juvenile's marks, the color of the head in adults), `tongue`, `throat`, `eye` and `pupil`, `leaf`, `dry` and `vein`. `color` replaces the ground color,
`secondaryColor` the bands. For the juvenile, `build-nest` gets the palette without its colors.

The angles of `build-nest` were worked out from curves drawn for five poses, so that the chain keeps its length.

## Motion design (at 1× speed)

| Behavior     | Target        | keyframes                     | Period | Description                                                                                                |
| ------------ | ------------- | ----------------------------- | ------ | ---------------------------------------------------------------------------------------------------------- |
| `hood`       | Joints 5 to 7 | `rs-kc-h-a`, `-b`, `-c`       | 5 s    | To the left until 1.1 to 1.5 s, to the right until 3.3 to 3.7 s; each joint 0.2 s after the one before     |
| `hood`       | Head          | `rs-kc-h-d`                   | 5 s    | Turned back by as much, so that it stays level                                                             |
| `hood`       | Hood          | `rs-kc-h-w`                   | 2.5 s  | A tenth narrower and wide again, as in breathing                                                           |
| `hood`       | Tongue        | `rs-kc-h-t`                   | 5 s    | Out at 0.4 to 0.9 s and at 2.9 to 3.4 s, one flick up and down                                             |
| `build-nest` | Chain, head   | `rs-kc-n-j0` to `-j12`, `-hd` | 6 s    | Over the leaves at 1.1 s, past them at 1.9 s, hook closed at 2.6 s, drawn in at 3.7 s, up at 5.2 s         |
| `build-nest` | Pile          | `rs-kc-n-c`                   | 6 s    | Drawn with the bend from 2.6 to 3.7 s; back at 5.9 s, unseen, when the new leaves lie there                |
| `build-nest` | New leaves    | `rs-kc-n-g`                   | 6 s    | Each falls for 1.1 s, from 4.3, 4.55 and 4.8 s on; while the pile lies there, they go back above the frame |

The footage has no regular sway, and one pull takes 5 s or more. Of the nest, Oliver gives the order but no times.

## Project Structure

```text
src/reptiles/king-cobra.tsx              # metadata, palette, CSS, artwork, component
src/reptiles/king-cobra.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/king-cobra.ts   # the six further languages of the catalog
tests/reptiles/king-cobra.test.tsx       # the requirements that can be checked structurally
```
