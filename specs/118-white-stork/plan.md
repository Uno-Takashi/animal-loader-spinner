# Implementation Plan: White stork spinner

**Branch**: `118-white-stork` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

One bird from the side. The neck is a chain of short pieces that each turn a little, so it can lie on the back, stand up or hang down in front.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-wt-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

| Part       | Position                                         | How it is drawn                                                                                                            |
| ---------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Trunk      | x 7 to 61, y 39 to 66, turns on the hip (40, 57) | One white shape, round in front, its outline painted first                                                                 |
| Neck       | From inside the breast, 13 pieces of 2.2         | From 8 wide in front and 11 behind the axis down to 3.4, a curve from breast to head; drawn twice: in `rim`, then in white |
| Head, face | At the end of the chain                          | As wide as the neck where it begins, tapering to the bill; black skin with a glint                                         |
| Bill       | 19 long, the hinge inside the head               | Two halves behind the face, the lower one (`jaw`) darker, and a wedge in the corner of the mouth                           |
| Wing       | Rear half and lower edge of the trunk            | One shape with a scalloped front edge and two lines                                                                        |
| Legs       | Hips (36, 57), in `walk` (39, 57), and (43, 57)  | Two links of 20.7, and the toes; the far one darker; in the nest the lower end is left out                                 |
| Nest       | x 2 to 98, y 81 to 98                            | Dark sticks, lighter twigs across them and out over the rim                                                                |
| Meadow     | y 97.6                                           | A dashed line with tufts, repeating every 36                                                                               |

Outline: 4.4 wide in color, 5 in mono, half of it under the white; sticks 2 and 1.3. In `clatter` the bird is
drawn at 96 %, so that the raised bill fits.

More tokens, for parts of their own color: `rim` (outline), `jaw`, `far`, `stick`, `twig`, `grass`. `color` replaces the white, `secondaryColor`
the black of the wing. In mono `body` and `glint` are paper: an ink body would lose the wing and look like the flamingo.

## Motion design (at 1× speed)

| Behavior  | Target             | keyframes                             | Period | Description                                                                             |
| --------- | ------------------ | ------------------------------------- | ------ | --------------------------------------------------------------------------------------- |
| `clatter` | Trunk              | `rs-wt-tilt`                          | 4 s    | Breast up while the head is back, down while it is low                                  |
| `clatter` | Neck, head         | `rs-wt-k`, `-l`, `-u`, `-v`           | 4 s    | Rising at 0 s, low from 0.6 to 1.4 s, thrown back until 1.9 s, on the back until 3.55 s |
| `clatter` | Halves of the bill | `rs-wt-up`, `rs-wt-lo`                | 0.25 s | Upper 8°, lower 18°                                                                     |
| `walk`    | Legs, toes         | `rs-wt-tib`, `rs-wt-sha`, `rs-wt-toe` | 2.4 s  | On the ground for 60 %, then lifted 14.5; the far leg half a period off                 |
| `walk`    | Bird               | `rs-wt-bob`                           | 1.2 s  | Up by 1.5 while a leg passes under it                                                   |
| `walk`    | Trunk, neck, head  | `rs-wt-wt`, `rs-wt-wk`, `rs-wt-wv`    | 1.2 s  | A sway of 2 to 8° with each step                                                        |
| `walk`    | Meadow             | `rs-wt-pass`                          | 2.4 s  | One length of the pattern a stride                                                      |

| Held or moved  | Footage                       | Drawn         |
| -------------- | ----------------------------- | ------------- |
| Throw          | 0.3 s                         | 0.5 s         |
| On the back    | 1.2 to 3.5 s                  | 1.7 s         |
| Claps          | 7 to 11 a s                   | 4 a s         |
| Step           | about 1.3 s                   | 1.2 s         |
| Standing ankle | nearly straight               | bent 7 to 23° |
| Lifted foot    | up to half of the visible leg | almost half   |

The upper half of the neck leads on the way forward, which makes the S; its last three joints share the turn of the head. One negative delay starts the
cycle with the head rising, the pose at rest. The legs were solved for a sole that moves with the meadow.

## Files

`src/birds/white-stork.tsx`, its `.stories.tsx`, `src/stories/translations/white-stork.ts` and `tests/birds/white-stork.test.tsx`.
