# Implementation Plan: Harbor seal spinner

**Branch**: `117-harbor-seal` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the seal from the side in SVG inside `SpinnerFrame`, in the held banana pose. The body is a chain of pieces cut from one outline, which
lies flat, curves up, hangs upright and humps along. On the rock it rolls on its round belly.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-hs-`. Animated are `transform`, `opacity` and,
for ground and rock, `stroke-dashoffset`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: water, rock, ground, seal, a half clear copy of the water, its surface with wave and drops in an inner `<svg>` that
cuts them off at its edges. The seal is placed at a scale of 0.86, upright 0.77.

| Part          | Turns about (as drawn)     | How it is drawn                                                                                   |
| ------------- | -------------------------- | ------------------------------------------------------------------------------------------------- |
| Trunk         | (50, 41.6)                 | The belly is an arc of about 37 around that point                                                 |
| Chest, neck   | (59.7, 65.5), (72.2, 59.4) | A back and a belly part each; the joints lie on the line between them                             |
| Loin, rump    | (41.1, 66), (28.5, 60.8)   | An arc of the piece below fills the wedge that opens in the back                                  |
| Hind flippers | (16.8, 49.4)               | A fan of five toes, twice                                                                         |
| Head          | (81.2, 47.4)               | An ellipse; the face is a group, raised in `bottling`; the open eyes cover the lids               |
| Foreflipper   | (62, 65)                   | One shape with five claws, darker than the body                                                   |
| Marks         | with their piece           | Eight on the back, three on the head (not in `bottling`): ellipses in a ring                      |
| Ground        |                            | A line above two rows of grains                                                                   |
| Rock          |                            | x 12 to 88, top at y 74.6; in mono two lines down from the middle, their dash ending at the water |
| Water         |                            | A slab, and a line of waves of 24 units                                                           |

Tokens beyond the usual six: `far` for foreflipper and far hind flipper; `ring`, which alone is paper in the dark morph; `muzzle`, `shine` and
`whisker` for the face; `rock`, `water` and `foam` for the scene.

## Motion design (at 1× speed)

Rolling: the trunk turns and moves by the arc it has turned over, 0.65 units a degree. All names begin with `rs-hs-`.

| Behavior      | Target                 | keyframes                          | Period | Description                                                    |
| ------------- | ---------------------- | ---------------------------------- | ------ | -------------------------------------------------------------- |
| `banana-pose` | Water, wave, drops     | `level`, `shore`, `crest`, `drops` | 6 s    | The wave breaks after 1.1 s; high until 3.7 s, low after 5.2 s |
| `banana-pose` | Eyes                   | `wake`                             | 6 s    | Open from the wave until the seal lies again                   |
| `banana-pose` | Head, neck, chest      | `head`, `neck`                     | 6 s    | Up in 0.6 s (filmed 0.5 s), down in 1.3 s (filmed 2 s)         |
| `banana-pose` | Loin, rump, ankle      | `rump`                             | 6 s    | 0.12 s behind the head; up in 0.7 s (filmed 0.8 s)             |
| `banana-pose` | Trunk, flippers        | `rock`, `spread`                   | 6 s    | Rolls 3° to and fro and dies down; the flippers open and close |
| `bottling`    | Seal, head, face, nose | `bob`, `tilt`, `face`, `sniff`     | 6 s    | Rises, lifts the face, opens the nostrils, sinks, settles      |
| `bottling`    | Hind end, flippers     | `hang`, `spread`, `paddle`         | 3 s    | Sways, 0.4 s from joint to joint; the foreflipper paddles      |
| both          | Surface                | `flow`                             | 2 s    | Moves on by one wave                                           |
| `crawl`       | Trunk, front, head     | `tip`, `dip`, `nod`                | 1 s    | The front rises, then rolls forward on the belly               |
| `crawl`       | Loin, ankle            | `hump`, `dip`                      | 1 s    | 0.2 s before the chest (filmed 0.15 s); the flippers stay up   |
| `crawl`       | Grains                 | `pass`                             | 2 s    | Pass 10 units while the front rises                            |

## Project Structure

```text
src/mammals/harbor-seal.tsx               # metadata, palette, CSS, artwork, component
src/mammals/harbor-seal.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/harbor-seal.ts   # the six further languages of the catalog
tests/mammals/harbor-seal.test.tsx        # the requirements that can be checked structurally
```
