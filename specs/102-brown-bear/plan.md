# Implementation Plan: Brown bear spinner

**Branch**: `102-brown-bear` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the bear from the side in SVG inside `SpinnerFrame`. One drawing of trunk, neck and head serves both behaviors: tipped upright against the tree,
or level above the waterfall. The hind legs of the rub are jointed under it with their soles fixed.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-bb-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The bear is drawn twice: first in the color of the rim with a stroke, then in its own colors. Limbs of the far side are the same drawings in a darker
color, moved to the right.

| Part           | Pivot                         | How it is drawn                                                                                                      |
| -------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Trunk of bear  | Hip (22, 52)                  | One outline with the hump; two strips of low, uneven tufts on the back, only in the rub                              |
| Neck, head     | (58, 42), (72, 42)            | Dished profile, pale muzzle, two round ears; an open eye in the river, the line of a closed lid in the rub           |
| Foreleg (rub)  | (57, 50), (57, 66)            | Upper arm in the coat, dark forearm over it, paw bent down with five claws                                           |
| Hind leg (rub) | Ankle (49, 87), knee (49, 75) | Foot on the ground, dark shank, thigh in the coat that ends in jagged fur; one line down its front, from hip to toes |
| Legs (river)   |                               | A thigh and an upper arm that end in jagged fur over dark legs, down to the surface                                  |
| Tree           |                               | Gray-brown, fill in color only; outline, bark and ground are one path of lines                                       |
| River          |                               | Area in color only; a line along surface and drop; dashes for the current                                            |
| Salmon, splash | Its middle; (92, 91)          | One shape with a dark eye; an inner `svg` cuts both off at the surface of the lower water                            |

The tree is paler and grayer than any coat. The line of the rim also draws the lines within the animal; mono has them in paper, twice as wide.

Fifteen color tokens: coat (body, leg, far, face, rim, edge), dark parts (dark, eye), claws, glint (in mono the pupil), tree (bark, line), river (water, foam) and salmon.

## Motion design

| Behavior | Target        | Period | Content                                                                                             |
| -------- | ------------- | ------ | --------------------------------------------------------------------------------------------------- |
| `rub`    | Trunk of bear | 5 s    | Two bobs of 1 s, a slide of 0.9 s, two rolls about still hips, a push up of 0.7 s, a short rest     |
| `rub`    | Shank, thigh  | 5 s    | Solved for each pose so that the thigh ends at the hip while the sole stands; the knee goes forward |
| `rub`    | Head          | 5 s    | The nose sinks at the bottom of each way and rises at the top                                       |
| `rub`    | Forelegs      | 5 s    | Shoulder and elbow swing with the bobs and the rolls; the far one runs half a second ahead          |
| `rub`    | Fur           | 5 s    | Leans about its roots, against the way of the trunk                                                 |
| `fish`   | Neck, head    | 5 s    | Stretched out and low with a slight sway; up after the salmon; down with it, at the same easing     |
| `fish`   | Eye           | 5 s    | Two blinks: the eye gives way to the lid in one step                                                |
| `fish`   | Salmon        | 5 s    | Up slowing down, down speeding up, in 1.4 s; it turns around the top; it goes back under water      |
| `fish`   | Splash        | 5 s    | Grows and shrinks once as the salmon leaves and once as it enters                                   |
| `fish`   | Current       | 1.25 s | Two dashes a period toward the drop, at an even pace                                                |

The pose at rest is a pose of the cycle: 0 s in `rub`, the top of the leap in `fish`.

## Project Structure

```text
src/mammals/brown-bear.tsx              # metadata, palette, CSS, artwork, component
src/mammals/brown-bear.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/brown-bear.ts  # the six further languages of the catalog
tests/mammals/brown-bear.test.tsx       # the requirements that can be checked structurally
```
