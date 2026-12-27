# Implementation Plan: Indian flying fox spinner

**Branch**: `099-indian-flying-fox` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the hanging bat from the front in SVG inside `SpinnerFrame`. One wing is drawn, in two panels, and mirrored.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-ff-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The bat is drawn around x = 0 and moved to x = 50. From back to front: arm panels, legs, body, collar, hand panels, the skin of `fan`, head, branch, toes.
The hands lie in front of the body, to fold over the belly.

| Part       | Pivot                                | How it is drawn                                                                                                                          |
| ---------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Whole bat  | (50, 9), the feet                    | All but branch and toes                                                                                                                  |
| Arm panel  | A line along the flank from (11, 60) | Skin from the ankle to the wrist and the tip of the fifth finger, with the bent arm. `scaleX` across that line narrows it                |
| Hand panel | The wrist, the fifth finger          | Skin over the fingers, the second with its claw on the edge. `scaleX`: 1 open, 0 edge-on, below 0 folded over the belly                  |
| Outer face | Hand panel                           | The same skin in a translucent gray, switched on while `scaleX` is below 0                                                               |
| Fan skin   | (7, 10), the ankle                   | Only in `fan`, in place of the arm panel: from the ankle to the wrist and over the upper belly; the hand slides out from under it        |
| Body       |                                      | With a rim; the scalloped collar is wider than the head                                                                                  |
| Head       | (50, 64), the neck                   | Drawn the right way up and turned by 180°. Eyes and muzzle slide to the side when it looks aside. The muzzle has a rim, behind the skull |
| Jaw        |                                      | Behind the muzzle, with a rim; it slides out for the yawn                                                                                |
| Toes       |                                      | Five strokes a foot, in the color of the rim, then in that of the wing                                                                   |

The hand is a group of its own that follows the wrist: its keyframes hold the place and angle of the wrist, worked out for each width of the arm.

Thirteen color tokens, because fur, wing, eye and mouth each need their own and mono splits what is alike in color: body, mantle, face, dark (ears, muzzle),
wing, back, line, eye, pupil, glint, nose, mouth, branch. `color` replaces the wing, `secondaryColor` the collar. The rim is a stroke under the fill
(`paint-order`), paper in mono like the bones and the collar. The ears have a rim in the color of the face, to hold on a dark page.

## Motion design

| Behavior      | Target          | Period | Content                                                                                                         |
| ------------- | --------------- | ------ | --------------------------------------------------------------------------------------------------------------- |
| `wing-spread` | Arms            | 5 s    | Two shallow beats, closed after the hands, opened before them                                                   |
| `wing-spread` | Hands           | 5 s    | The same beats; folded over the belly while the arms are still spread, opened last                              |
| `wing-spread` | Whole bat, head | 5 s    | The weight gives with every beat; the head draws in when wrapped                                                |
| `fan`         | Hand            | 1 s    | Turns about the wrist, up and down; as it rises, the fingers close up and the wrist lifts, the fan skin with it |
| `fan`         | Head            | 1 s    | Gives with the beat                                                                                             |
| `fan`, `rest` | Whole bat       | Cycle  | Swings about the feet                                                                                           |
| `rest`        | Head, face      | 6 s    | Aside and back, the muzzle further than the eyes                                                                |
| `rest`        | Ears            | 6 s    | A twitch while it looks aside, laid back in the yawn                                                            |
| `rest`        | Jaw             | 6 s    | One yawn of a good second, after the look aside                                                                 |
| All           | Eyelids         | Cycle  | Shut once: wrapped in `wing-spread`, during the yawn in `rest`                                                  |

The poses at rest are plain rules, one for each behavior.

## Project Structure

```text
src/mammals/indian-flying-fox.tsx              # metadata, palette, CSS, artwork, component
src/mammals/indian-flying-fox.stories.tsx      # Playground, Mono, Showcase, Behaviors
src/stories/translations/indian-flying-fox.ts  # the six further languages of the catalog
tests/mammals/indian-flying-fox.test.tsx       # the requirements that can be checked structurally
```
