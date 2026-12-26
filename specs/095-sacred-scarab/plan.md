# Implementation Plan: Sacred scarab spinner

**Branch**: `095-sacred-scarab` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

One scene in SVG inside `SpinnerFrame`: a ball that turns, a ground, and the beetle drawn twice, from the side for `roll` and level on top of the
ball for `turn`. Each behavior hides the other drawing.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-sb-`. Only `transform` is animated, and the
`stroke-dashoffset` of the ground.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order in `roll`: ground, far legs (`g`, `k`, `n`), ball, near legs (`h`, `m`, `f`), head, wing cases, pronotum. In `turn`: ground, ball, legs of
both sides, wing cases with their seam, head, pronotum.

| Part           | Position                                         | How it is drawn                                                                                                                                                                                                         |
| -------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ball           | Middle (69.5, 54.5), radius 27.5                 | A circle with a ring inside that radius, three dents (the big one carries the turning at small sizes) and four straws, in one group. `turn` moves the scene to the middle and turns the marks so that they form no face |
| Ground         | y 82.9, its upper edge at the bottom of the ball | A line, and two rows of grains below it that pass by                                                                                                                                                                    |
| Beetle, `roll` | Around (31, 51), tilted by 42°                   | Head with the crown, pronotum and wing cases, seen half from above; shapes with a grey rim                                                                                                                              |
| Legs, `roll`   | Hips under the lower edge of the body            | Thigh, shin and foot as lines over a wider line in the color of the rim. The shin of a foreleg is a shape with four teeth                                                                                               |
| Beetle, `turn` | On (69.5, 27), the top of the ball               | As if seen from 18° above: wing cases and pronotum as low domes, wide from the front and long from the side; the same head, flattened. The legs are placed by the foot and end behind the body                          |

Tokens beyond the usual: `limb` (darker than the body), `rim` (parts the shapes and holds the outline on a dark page), `shine`, `ring` (the
color of the ball in color, ink in mono), `dent`, `straw` and `sand`. `secondaryColor` replaces the brown of the ball.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior | Target                  | keyframes                                      | Period | Description                                                                                                                                                                                                                      |
| -------- | ----------------------- | ---------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `roll`   | Ball                    | `rs-sb-spin`                                   | 4.8 s  | One even turn clockwise                                                                                                                                                                                                          |
| `roll`   | Ground                  | `rs-sb-pass`                                   | 1.2 s  | The grains run to the left by a quarter of the ball's circumference                                                                                                                                                              |
| `roll`   | Legs                    | `rs-sb-h1` to `rs-sb-g2`, two each             | 0.6 s  | Hip and knee, solved for a foot that moves with the ball or the ground for 54 % of the step. `g`, `k` and `m` are half a step behind `f`, `h` and `n`                                                                            |
| `roll`   | Trunk, head             | `rs-sb-rock`, `rs-sb-nod`                      | 0.6 s  | The body rocks by 2°, the head gives by 7° with each step                                                                                                                                                                        |
| `turn`   | Cases, neck, head, seam | `rs-sb-te`, `rs-sb-tp`, `rs-sb-tc`, `rs-sb-ts` | 6 s    | Three headings (left, front, right): the domes slide over one another and get narrower or wider, the seam of the wing cases swings round                                                                                         |
| `turn`   | Legs                    | `rs-sb-la`, `rs-sb-lk`, `rs-sb-lb`, `rs-sb-ld` | 6 s    | Two sets of three legs step in turn, twice between two headings: a foot stands, lifts and is set down, or is folded up behind the body. `lk` is the thigh of the foreleg. The other side is the mirror image, half a cycle later |

Eight steps make a turn of the ball. At rest the joints of `roll` have the angles of the
middle of a stroke, those of `g`, `k` and `m` in the push and the others in the swing.

**Why the joints are solved, not guessed**: a foot that slides spoils the picture of rolling. The solved keyframes keep
the feet within one unit of their point; the tests measure it.

## Project Structure

```text
src/insects/sacred-scarab.tsx            # metadata, palette, CSS, artwork, component
src/insects/sacred-scarab.stories.tsx    # Playground, Mono, Showcase, Behaviors
src/stories/translations/sacred-scarab.ts # the six further languages of the catalog
tests/insects/sacred-scarab.test.tsx     # the requirements that can be checked structurally
```
