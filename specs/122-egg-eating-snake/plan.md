# Implementation Plan: Rhombic egg-eater spinner

**Branch**: `122-egg-eating-snake` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the snake in SVG inside `SpinnerFrame` as a stack of dashed lines on one path, with a separate head, and let it flow along that path. A
skin that starts on the neck and has the shape of the egg is uncovered from left to right as the jaws pass.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-ee-`. `transform` is animated,
and `stroke-dashoffset` for the body.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

| Part            | Position                                                 | How it is drawn                                                                           |
| --------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Body            | From x 81, y 70 over an arch (y 26) to the ground (y 82) | 15 lines from 9.6 to 1.9 wide, each longer than the one before; the pattern on top        |
| Egg             | x 39 to 77, y 44 to 76                                   | An oval with speckles                                                                     |
| Skin on the egg | From the neck (32, 45) to x 84, y 41 to 79               | A spindle with rows of scales and a strip of the back, clipped by an inner `svg` (no ids) |
| Rim             | At the edge of the skin                                  | Pale lip, black lining and a nape behind the head, scaled to the height of the skin       |
| Head            | Drawn at (0, 0), 24 long                                 | Upper half; lower jaw with the black corner of the mouth, and tongue, in a second group   |
| Shell           | From the mouth down to y 71                              | The colors of the egg, one edge jagged; painted before the body                           |

Tokens beyond the usual: `pale` and `bar` (gaps of the pattern, bars), `skin` and `band` (over the egg), `shell`, `lip`, `gum`. A morph without gaps
or bars points them at the token beside them. `color` replaces the ground color, `secondaryColor` the saddles.

The keyframes were worked out from the outlines: the lip of the upper jaw lies on the egg at each step, later a little over its edge, to keep
the head low; the end of the neck behind the head or under the skin. The bulge turns and scales about the place where it leaves the neck, so its
rear stays on the neck.

## Motion design (at 1× speed)

| Behavior    | Target     | keyframes                | Period | Description                                                                                                                            |
| ----------- | ---------- | ------------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `eat-egg`   | Tongue     | `rs-ee-e-t`              | 6 s    | One flick at the start                                                                                                                 |
| `eat-egg`   | Head, jaw  | `rs-ee-e-h`, `rs-ee-e-j` | 6 s    | Gape at 0.6 s, over the small end at 0.8 s, five steps to 2.7 s, closed at 2.9 s; gape from 4.5 to 4.9 s; up, then down to the new egg |
| `eat-egg`   | Body       | `rs-ee-e-b`              | 6 s    | Goes on with the lower jaw; pushes at 3.4 and 3.6 s; draws back from 3.9 to 4.5 s; back and out as the view moves                      |
| `eat-egg`   | Skin, rim  | `rs-ee-e-w`, `rs-ee-e-r` | 6 s    | The clip moves with the lower jaw; the same motion between two mirrors holds the skin still                                            |
| `eat-egg`   | Bulge      | `rs-ee-e-g`              | 6 s    | A little up the neck, squeezed, breaks at 3.6 s, flat at 3.9 s; then a lump behind the head until the shell is out                     |
| `eat-egg`   | Shell, egg | `rs-ee-e-p`, `rs-ee-e-e` | 6 s    | Out in 0.3 s, falls in 0.15 s; from 5.2 s both move 95 to the left                                                                     |
| `smell-egg` | Body, head | `rs-ee-s-b`, `rs-ee-s-h` | 5 s    | At the small end, a little higher, above the egg, back                                                                                 |
| `smell-egg` | Tongue     | `rs-ee-s-t`              | 5 s    | Two flicks at the egg, two above it                                                                                                    |

Held times in the footage and here: a step of the jaws 0.8 s (_D. gansi_), 0.36 s; the bulge getting flat about 40 s, 0.7 s; the open mouth 7 s, 0.4 s; the
shell on its way out 1.3 s, 0.3 s.

## Project Structure

```text
src/reptiles/egg-eating-snake.tsx              # metadata, palette, CSS, artwork, component
src/reptiles/egg-eating-snake.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/egg-eating-snake.ts   # the six further languages of the catalog
tests/reptiles/egg-eating-snake.test.tsx       # the requirements that can be checked structurally
```
