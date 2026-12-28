# Implementation Plan: Eurasian red squirrel spinner

**Branch**: `109-red-squirrel` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

One jointed drawing from the side serves both behaviors: the trunk turns about the hip and carries tail, arms, head and cone, while feet
and thigh stay on the ground.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-sq-`. Only `transform`, `opacity` and
the `stroke-dashoffset` of the scales are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: heap of scales, flying soil, far foot, far arm, tail, trunk, belly, cone, far ear, nut, head, near ear, near arm, near leg,
thigh, ground, falling scale, mound.

| Part  | Position                                      | How it is drawn                                                                                                                     |
| ----- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Trunk | Hip (50, 80)                                  | One outline, turned forward by 57 to 70° in `bury`. The belly is one path a little past its front                                   |
| Tail  | From (48, 88) up to y 6                       | Three pieces, joined at (27, 58) and (33, 29), where it is 25 wide; tufts of hair on the outer edge, a frayed tip                   |
| Head  | Neck (62, 43)                                 | One outline, light chin, dark eye in a pale ring; the darker tufts, three hairs each, stand behind the ears, the nut behind the lip |
| Arms  | Shoulder (60, 54), elbow (71, 63)             | One drawing for both, with four fingers; the far one is darker, turned 17° lower on the cone                                        |
| Cone  | Gnawed end (81, 41), its axis 57° below level | A bare core, a jagged outline, three rows of dashes for the edges of the scales                                                     |
| Mound | x 60 to 92 on the ground                      | Over paws, snout and nut: they go into it                                                                                           |

In mono, lines of paper (`hem`) keep the back off the tail, the head off cone and nut, the paws off what they hold.

## Motion design (at 1× speed)

Both cycles last 5 s.

| Behavior     | Target      | keyframes                          | Description                                                                                                                                              |
| ------------ | ----------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `strip-cone` | Head, trunk | `rs-sq-bite`, `rs-sq-give`         | Three bites of 1.25 s: gnaws twice (to 0.45 s), pulls up by 13° (0.65 s), comes down. Then a pause with two chewing moves. The trunk gives               |
| `strip-cone` | Cone        | `rs-sq-tug`, `rs-sq-roll`          | A small pull with the head; then (0.65 to 1.05 s) the rows move on by two scales                                                                         |
| `strip-cone` | Arms        | `rs-sq-grip-u`, `rs-sq-grip-e`     | Up by 11° and back while the cone turns, the far arm 0.08 s later                                                                                        |
| `strip-cone` | Scale       | `rs-sq-fall`                       | Seen from 0.45 s at the lip, goes up with it, falls in an arc from 0.65 to 1.15 s onto one of the same shape in the heap                                 |
| both         | Tail        | `rs-sq-sway`, `rs-sq-lean`         | A slow sway by 4°, each piece 0.4 s later than the one below; in `bury` the root leans back with the thrusts                                             |
| `bury`       | Arms        | `rs-sq-bury-u`, `-e`, `-fu`, `-fe` | 0–2 s four strokes of 0.5 s, far arm half a stroke later; 2.2–3 s planted; 3.25–4 s two pushes each, in turn; 4.25 and 4.55 s two presses                |
| `bury`       | Trunk, head | `rs-sq-bury-k`, `rs-sq-bury-n`     | Gives with each stroke; down for three thrusts 0.4 s apart, up for pushing and pressing, down once more at 4.78 s                                        |
| `bury`       | Nut         | `rs-sq-nut`                        | Gone from 2.1 to 4.89 s, both changes behind mound and muzzle                                                                                            |
| `bury`       | Soil        | `rs-sq-fling`, `rs-sq-soil`        | Grains fly back with near strokes; the mound rises from 2 to 4 units while digging, to 8 with the first thrust, to 11 while pushing, and is pressed to 5 |

The angles of the arms while burying were solved from the places of the paws and the trunk. The paws push low
along the slope and come back through the air. On film the bites are 0.5 to 1.2 s apart.

Without motion each behavior holds the pose at the start of its cycle.

## Project Structure

```text
src/mammals/red-squirrel.tsx              # metadata, palette, CSS, artwork, component
src/mammals/red-squirrel.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/red-squirrel.ts  # the six further languages of the catalog
tests/mammals/red-squirrel.test.tsx       # the requirements that can be checked structurally
```
