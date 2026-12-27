# Implementation Plan: Emperor penguin spinner

**Branch**: `106-emperor-penguin` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw two figures in SVG inside `SpinnerFrame` and show one of them: the parent with its chick for `feed-chick`, the bird on its belly for
`toboggan`. Both share the head.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-ep-`. `transform` is animated, `opacity` for
the blink and the thrown snow, `stroke-dashoffset` for the ground.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Every figure is drawn twice: first with a wide stroke in `rim` (`rs-ep-hem`), then itself, so the outline has no seams at the joints. The
strokes of the chick's bill and the near leg are `gap`: paper in mono, where they move over the same ink.

| Part            | Position                                             | How it is drawn                                                                                          |
| --------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Trunk           | x 22 to 67, the hip a circle of 18.6 around (41, 58) | The lower part stands still, the upper one turns on the circle                                           |
| Neck, head      | Joints at (46, 28) and (50, 15); the head 30 long    | A circle of 13.5 around the first joint joins back and nape without a corner; the head is reused at 0.72 |
| Breast          | In front of the trunk                                | Pressed flat as the trunk bends, clear of the bills                                                      |
| Feet            | Down to y 93.6, just above y 95                      | Two, one a little ahead                                                                                  |
| Chick           | x 54 to 74, y 63 to 90, on the feet                  | One shape for body and neck, and a head that turns                                                       |
| Fold            | From the breast down to the feet, x 53 to 64         | White with a line at its edge, over the chick's body, under its head                                     |
| Sliding bird    | x 3 to 97, y 30 to 66                                | Belly, dark back with the shoulder band, patch, the raised head                                          |
| Leg             | Hip (16, 54), 12.6 long                              | One shape with three toes; the far one lies behind the belly                                             |
| Sliding flipper | Shoulder (62, 51)                                    | A blade, shorter when it points down: it is then held out to the side                                    |
| Ground          | y 95; y 66                                           | A line; dashes with lumps for the snow that passes                                                       |

Tokens beyond the usual six, for parts of their own color: `head`, `patch`, `fade` (yellow of the neck), `stripe`, `down`
(chick), `edge` (hind edge of the flipper), `rim`, `gap`, `snow`. `color` replaces the slate of the back, `secondaryColor` the white.

## Motion design (at 1× speed)

| Behavior     | Target              | keyframes                                  | Period | Description                                                                        |
| ------------ | ------------------- | ------------------------------------------ | ------ | ---------------------------------------------------------------------------------- |
| both         | Eye                 | `rs-ep-eye`                                | 3 s    | Closed for a moment                                                                |
| `feed-chick` | Trunk, neck, head   | `rs-ep-u`, `rs-ep-n`, `rs-ep-h`            | 6 s    | A glance, the bow, two dips toward the chick, upright again                        |
| `feed-chick` | Breast              | `rs-ep-b`                                  | 6 s    | Flat while the trunk is bent                                                       |
| `feed-chick` | Lower bill, flipper | `rs-ep-j`, `rs-ep-f`                       | 6 s    | Open while the chick reaches; the flipper hangs down                               |
| `feed-chick` | Chick               | `rs-ep-c`, `rs-ep-d`, `rs-ep-q`, `rs-ep-k` | 6 s    | Three waves of the head, then up into the bill with each dip                       |
| `toboggan`   | Feet                | `rs-ep-t`                                  | 1 s    | A push of 0.28 s, a trail on the snow, forward low; the far foot half a period off |
| `toboggan`   | Flipper             | `rs-ep-w`                                  | 1 s    | Lands while its foot trails, farthest back as that is set down                     |
| `toboggan`   | Trunk, head         | `rs-ep-surge`, `rs-ep-g`                   | 0.5 s  | Forward and up with each push, back between                                        |
| `toboggan`   | Snow                | `rs-ep-run`, `rs-ep-kick`                  | 1 s    | One length of the dashes a stride; the drops move back with them                   |

The first five keyframes of the foot were solved for toes that lie on the snow and move back with it, 60 a second, whatever the trunk does.

## Project Structure

```text
src/birds/emperor-penguin.tsx               # metadata, palette, CSS, artwork, component
src/birds/emperor-penguin.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/emperor-penguin.ts # the six further languages of the catalog
tests/birds/emperor-penguin.test.tsx        # the requirements that can be checked structurally
```
