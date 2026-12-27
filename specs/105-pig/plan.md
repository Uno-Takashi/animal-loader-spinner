# Implementation Plan: Pig (Large White) spinner

**Branch**: `105-pig` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the pig from the side in SVG inside `SpinnerFrame`: one trunk that turns and sinks, with the head, the tail and four legs of two links on it.
What goes below the mud is cut off behind a lip of mud, so lying down needs no second drawing.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-pg-`. Only `transform` and `opacity` are
animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: pool (color only); inside a clip that ends at y 84.4: falling drops, trunk group (far legs, near legs, tail, trunk, mud, thigh line,
head), clods; last the lip of mud, which covers the clip.

| Part  | Position                                                    | How it is drawn                                                                                                                |
| ----- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Trunk | x 26 to 86, y 27 to 69                                      | Turns around (72, 52); mud with an uneven edge along belly and breast                                                          |
| Legs  | Hip (74, 56), hock (74, 70); elbow (40, 60), wrist (40, 76) | Two muddy links of equal width, two hooves and a dewclaw; the far ones are moved copies                                        |
| Head  | x 4 to 46, y 17 to 67                                       | Turns around (36, 48) and covers the shoulder; upright ears; mud along the chin; the shut eye is skin with the line of the lid |
| Snout | (9, 55.6)                                                   | Disc, 10 × 15.2, with two upright nostrils and a line behind it                                                                |
| Tail  | From (84, 41)                                               | Two paths: a curl for `wallow`, a hanging one for `root`                                                                       |
| Clods | From y 79                                                   | Three lumps at each end, below the clip until pushed up                                                                        |
| Lip   | x 1 to 99, y 80 to 88.5                                     | One lumpy shape in front of the pig; half as high in `root`                                                                    |

Tokens beyond the usual six: `far` for the far ear, `mud` for what sticks to the pig and the clods, `mire` for the ground, `glint` and `hoof`. In mono
the disc is ink with its edge and the nostrils in paper, the inside of the ear a slit.

## Motion design (at 1× speed)

The angles of the legs are solved for feet that stay in place (two links per leg), for each turning point. A mid keyframe with ease-in before and
ease-out after it carries trunk and legs through without a stop.

| Behavior | Target          | keyframes                                                                          | Period | Description                                                                                                                                                               |
| -------- | --------------- | ---------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wallow` | Trunk           | `rs-pg-roll`                                                                       | 6 s    | Back at 0, 15, 31 %, forward at 8, 23 %; sits 39 to 52 %; rump up 62 to 64 %; stands 72 to 75 %; nose down 79 to 82 %; kneels, rump high for 0.6 s, 88 to 94 %; down 99 % |
| `wallow` | Legs            | `rs-pg-arm`, `rs-pg-shin`, `rs-pg-arm2`, `rs-pg-shin2`, `rs-pg-ham`, `rs-pg-shank` | 6 s    | The same times; `2` is the far foreleg, which kneels 0.2 s later                                                                                                          |
| `wallow` | Head, ears, eye | `rs-pg-nod`, `rs-pg-flop`, `rs-pg-shut`                                            | 6 s    | Three shakes of 0.24 s, the far ear half a shake behind; shut while it wriggles and shakes                                                                                |
| `wallow` | Lip, clods      | `rs-pg-slosh`, `rs-pg-swell`                                                       | 6 s    | Leans against the stroke; rear clods 0.48 s behind                                                                                                                        |
| `wallow` | Drops           | `rs-pg-fleck`, `rs-pg-drip`, `rs-pg-splash`                                        | 6 s    | From chin and belly, beside the end that lands                                                                                                                            |
| `root`   | Head, ears      | `rs-pg-dig`, `rs-pg-prick`                                                         | 3 s    | Press, push at 18 %, back, press at 50 %, heave at 72 %                                                                                                                   |
| `root`   | Trunk, legs     | `rs-pg-lean`, `rs-pg-arm3`, `rs-pg-shin3`, `rs-pg-ham3`, `rs-pg-shank3`            | 3 s    | Leans into both pushes over planted feet                                                                                                                                  |
| `root`   | Clods, drops    | `rs-pg-heap`, `rs-pg-toss`                                                         | 3 s    | Pushed up in two steps, then sink in place                                                                                                                                |
| Both     | Tail            | `rs-pg-flick`, `rs-pg-swing`                                                       | 1.5 s  | The curl flicks, the hanging tail swings from its root                                                                                                                    |

## Project Structure

```text
src/mammals/pig.tsx               # metadata, palette, CSS, artwork, component
src/mammals/pig.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/pig.ts   # the six further languages of the catalog
tests/mammals/pig.test.tsx        # the requirements that can be checked structurally
```
