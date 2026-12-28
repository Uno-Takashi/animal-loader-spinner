# Implementation Plan: Pacific cleaner shrimp spinner

**Branch**: `120-cleaner-shrimp` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one shrimp in SVG inside `SpinnerFrame`. `clean` moves the same drawing, smaller, onto the back of a moray eel, which takes the place of
the rock.

## Technical Context

As the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-lp-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Parts in the order they are painted; the shrimp in its own coordinates, its feet at 88, before it is scaled by 0.95, in `clean` by 0.74:

| Part           | Position                                     | How it is drawn                                                                                                     |
| -------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Rock           | (3, 96) over (12–71, 89) to (90, 96)         | A line and three short ones; hidden in `clean`                                                                      |
| Moray eel      | (5, 73) over (50, 67) to the snout (96, 80)  | Fin, mouth, jaw hinged at (62, 87), head, spots, gill, eye; its body ends behind a line of rock; hidden in `signal` |
| Far legs, claw | Hips (41, 66) to (50, 65)                    | Three thin lines in a darker amber; the arm is the near one, shifted                                                |
| Whiskers       | Roots (57, 44), (68, 40) and (64, 48)        | One piece, six times: four equal lines hinged end to end, on one curve; a rim with a white core                     |
| Far eye        | (54, 41)                                     | A disc with a rim, over the root of a whisker                                                                       |
| Tail fan       | (14, 71)                                     | One blade, three times, 33° apart, with its white marks                                                             |
| Body           | From the tail (14, 71) to the snout (72, 38) | One red shape, the amber belly over it, four seams, the stripe and its crossbar                                     |
| Near legs      | Hips (40, 67) to (53, 64)                    | Three standing lines with one knee, a fourth folded in the air                                                      |
| Mouthparts     | (55, 60) and (57, 57)                        | Rim, over it the amber base to the bend, then the white core                                                        |
| Near claw      | Elbow (65, 71)                               | Over the mouthparts; two short fingers                                                                              |
| Near eye       | (57, 51), radius 3.1                         | A disc with a glint, clear of the stripe                                                                            |

Tokens beyond the usual ones: `belly`, `leg` and `far`, `white` with its `rim`, `seam` (also the mouth of the fish), `rock`, and for the fish
`eel`, `edge`, `spot` and `iris`. `color` replaces the red, `secondaryColor` the white of stripe and tail.

## Motion design (at 1× speed)

| Behavior | Target          | keyframes                 | Period | Description                                                                                        |
| -------- | --------------- | ------------------------- | ------ | -------------------------------------------------------------------------------------------------- |
| Both     | Whiskers        | `rs-lp-wave`              | 4 s    | Turn by 10° to either side of rest, each about 0.65 s after the one in front of it                 |
| Both     | Outer pieces    | `rs-lp-lag`               | 4 s    | Each joint gives way by 4° against the swing, so the tip follows the root                          |
| `signal` | Whole shrimp    | `rs-lp-sway`              | 2 s    | A shear of 5° to either side along the line of the feet                                            |
| `signal` | Mouthparts      | `rs-lp-rock`              | 1 s    | 8° back, 14° forward                                                                               |
| `clean`  | Whole shrimp    | `rs-lp-dip`               | 1 s    | A shear of 3° forward when a claw picks, 2° back between                                           |
| `clean`  | Arm and forearm | `rs-lp-arm`, `rs-lp-fore` | 2 s    | Down, up a little, down again until 0.4 s; at the mouth from 0.9 s to 1.2 s; the far arm 1 s later |
| `clean`  | Jaw of the fish | `rs-lp-jaw`               | 4 s    | Opens by 7° and closes                                                                             |

A shear along the ground, not a turn, moves the body and leaves every foot in its place. In life a whisker whips round in under a second and
rests; here all swing slowly, for a calm spinner. In mono the fish is `paper` with an ink outline (as `ink` it was one lump with the legs), its
small spots left out; mouthparts and near claw get a `paper` hem under the piece they hinge on.

## Project Structure

```text
src/crustaceans/cleaner-shrimp.tsx            # metadata, palette, CSS, artwork, component
src/crustaceans/cleaner-shrimp.stories.tsx    # Playground, Mono, Showcase, Behaviors
src/stories/translations/cleaner-shrimp.ts    # the six further languages of the catalog
tests/crustaceans/cleaner-shrimp.test.tsx     # the requirements that can be checked structurally
```
