# Implementation Plan: African elephant spinner

**Branch**: `057-african-elephant` (the spec directory name; the git branch is `build/057-african-elephant`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an elephant from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). How the trunk, the legs and the
flight of the dust are put together is described above the CSS in `src/mammals/african-elephant.tsx`.

## Technical Context

As in [001-spinner-core/plan.md](../001-spinner-core/plan.md). The prefix is `rs-ae-`.

## Constitution Check

Checked against the six principles: PASS. The behaviors are sourced and the stylizations are in the spec (II), the paper
lines end inside one silhouette (IV), and nothing flashes (V).

## Artwork design (`viewBox="0 0 100 100"`)

From back to front, in the coordinates of a group scaled by 0.955.

| Part      | Position                             | How it is drawn                                                                |
| --------- | ------------------------------------ | ------------------------------------------------------------------------------ |
| Ground    | y 95.6; heap at x 60–87              | A dashed line, its pattern as long as one stride                               |
| Far legs  | The near legs moved by (6.5, −1.4)   | Darker, without nails                                                          |
| Tail      | From (9, 46) to y 76                 | A line with a tuft                                                             |
| Body      | x 7–60, y 37–75                      | The back lies low between withers and rump                                     |
| Near legs | Fore at x 51, hind at x 17           | Foot, shank and thigh, round at (51, 88) and (51, 76)                          |
| Coat      | On the back, x 7–39                  | Four patches                                                                   |
| Head      | x 49–76, y 28–69                     | High crown, sloping forehead, lower lip                                        |
| Trunk     | From (69.4, 52.4) down to the ground | Eleven pieces, each 0.932 of the one before; a ridge where it crosses the face |
| Tusk, eye | (64, 57) to (89, 56.6); (63.8, 43.4) | A crescent over the trunk; a dark eye with a glint                             |
| Ear       | x 31–60, y 31–72                     | Hinged at x 58, with a lighter back edge behind it and two veins               |
| Dust      | From the tip of the raised trunk     | Ten puffs in two tones, each with five grains                                  |

## Motion design (at 1× speed)

| Behavior  | Target      | keyframes                       | Period | Description                                                                 |
| --------- | ----------- | ------------------------------- | ------ | --------------------------------------------------------------------------- |
| Dust bath | Trunk       | `rs-ae-dt`, `-da`, `-db`, `-dc` | 4 s    | Dips until 10 %, over the head from 42 % to 63 %, down in front             |
| Dust bath | Head, ear   | `rs-ae-dn`, `-dw`, `-shut`      | 4 s    | The head lifts by 10°, the eye closes; the ear flicks when the coat slides  |
| Dust bath | Ridge       | `rs-ae-ridge`                   | 4 s    | Shown while the trunk lies over the face                                    |
| Dust bath | Clod, puffs | `rs-ae-hold`, `-puff`           | 4 s    | One second of flight from 42.5 %, a puff every 0.06 s                       |
| Dust bath | Coat        | `rs-ae-coat`                    | 4 s    | Grows from 67 %, slides down the flank from 85 %                            |
| Ear flap  | Ear         | `rs-ae-flap`, `-rim`, `-lag`    | 1.6 s  | Narrows to 0.58 and rises by 11°; the back edge widens, the lower tip lags  |
| Walk      | Legs        | `rs-ae-fore-*`, `rs-ae-hind-*`  | 3.2 s  | Near fore 0.2 of a stride after near hind, the far side half a stride later |
| Walk      | Body, head  | `rs-ae-bob`, `-wn`, `-ww`       | 1.6 s  | Rises over the standing leg; the head nods, slower in the ear flap too      |
| Walk      | Trunk       | `rs-ae-wt`, `-wa`               | 3.2 s  | Swings; in the ear flap `-wt` and `-ec`                                     |
| All       | Tail, eye   | `rs-ae-sway`, `-blink`          | cycle  | The tail swings twice; one blink                                            |

The trunk's poses were searched for the slowest tip that stays inside the frame, those of the legs solved with two-link
kinematics.

## Morph design

Eleven tokens, more than usual: the soil has a color of its own in each morph, in two tones so that dust shows on dust, and
the back edge of the ear has to be lighter than the skin it swings over.

## Project Structure

```text
src/mammals/african-elephant.tsx
src/mammals/african-elephant.stories.tsx
src/stories/translations/african-elephant.ts
tests/mammals/african-elephant.test.tsx
```

## Complexity Tracking

No violations.
