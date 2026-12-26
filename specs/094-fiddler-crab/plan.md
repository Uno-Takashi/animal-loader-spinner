# Implementation Plan: Ring-legged fiddler crab spinner

**Branch**: `094-fiddler-crab` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the crab from the front in SVG inside `SpinnerFrame`: a body that rises and sinks, with the eyes and both claws on it, and legs that are
not part of it but stretch from the ground, so that the feet keep their places.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-fc-`. Only `transform` is animated, and
the `opacity` of the sand that is carried.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: ground, sand, legs, eyes, face, shell, small claw, giant claw.

| Part       | Position                                            | How it is drawn                                                                                                                                                                     |
| ---------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell      | x 22 to 74, y 45 to 66                              | One outline with a drawn-out corner on each side and a wavy front edge; two rows of dashes as stripes                                                                               |
| Face       | x 28 to 68, y 60 to 85                              | Below the shell, with the mouth parts as faint lines (two plates that meet in the middle)                                                                                           |
| Eyes       | On (48, 58), up to y 25                             | Two stalks close together at the shell, an oval eye with a yellow rim on each                                                                                                       |
| Legs       | Feet at y 92, x 4 to 92                             | Thigh and shin as thick lines with rings; the hindmost pair darker. On the right the thighs run high, clear of the claw's gap in `feed`. Stretched from y 92                        |
| Giant claw | Shoulder (62, 76), wrist 19 away                    | Drawn pointing left from the wrist: fixed finger with a tooth, movable finger over it, palm. In `feed` static rules raise the shoulder and turn the fingers down, a quarter shorter |
| Small claw | Shoulder (33, 75), in `wave` 3 lower; wrist 15 away | An arm and a slim pincer; the sand it carries lies between the tips                                                                                                                 |

Tokens beyond the usual six, because each part has a color of its own: `band`, `face` and `mouth`, `far` and `ring` of the legs, `arm`, `claw` and
`finger`, `stalk`, `glint`, `edge` (the line that parts overlapping parts: dark red, but paper in mono), `sand`. `mouth` is ink in mono: paper lines in the gap of the claw look like teeth. `secondaryColor` replaces the pink
of the palm; the fingers keep their pale pink.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior | Target      | keyframes                     | Period   | Description                                                                                                                                                                                |
| -------- | ----------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `wave`   | Giant claw  | `rs-fc-swing`, `rs-fc-wave`   | 2 s      | Held high for a moment, over and down in front, at rest across the front, turned toward the viewer on its way out to the side (down to six tenths of its length, a little wider), up again |
| `wave`   | Small claw  | `rs-fc-lift`, `rs-fc-open`    | 2 s      | Up on its side with the giant claw, down beside the mouth while that one rests                                                                                                             |
| `wave`   | Body, legs  | `rs-fc-rise`, `rs-fc-stretch` | 4 s      | Raised through both waves with a small dip before the second lift, lowered after the second wave, up with the next                                                                         |
| `feed`   | Small claw  | `rs-fc-reach`, `rs-fc-scoop`  | 1.5 s    | Down to the ground, a short stroke, up to the mouth, held there                                                                                                                            |
| `feed`   | Sand        | `rs-fc-food`                  | 1.5 s    | Appears between the tips at the ground and gets smaller at the mouth                                                                                                                       |
| `feed`   | Body, mouth | `rs-fc-dip`, `rs-fc-chew`     | 1.5 s    | The body leans toward the small claw as that reaches down; the mouth parts work when it is back                                                                                            |
| both     | Eyes        | `rs-fc-look`                  | 4 s, 3 s | The stalks lean a little to one side and the other                                                                                                                                         |

`wave` starts with the claw at its highest, so that it is what is seen first.

## Project Structure

```text
src/crustaceans/fiddler-crab.tsx         # metadata, palette, CSS, artwork, component
src/crustaceans/fiddler-crab.stories.tsx # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/fiddler-crab.ts # the six further languages of the catalog
tests/crustaceans/fiddler-crab.test.tsx  # the requirements that can be checked structurally
```
