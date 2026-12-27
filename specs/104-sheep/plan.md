# Implementation Plan: Sheep (Suffolk) spinner

**Branch**: `104-sheep` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the lamb in SVG inside `SpinnerFrame`. The legs are built from the ground up (hoof, cannon, upper leg), so that a foot that stands has no
transform at all and cannot slide; the upper end of each leg is hidden in the trunk, which moves on its own.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-se-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: meadow, shadow, far legs, tail, near legs, trunk, neck, head (far ear, jaw, skull, face, tuft at the lips, near ear), grass. The animal
is shifted by 5 to the right.

| Part       | Position                     | How it is drawn                                                                                                |
| ---------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Trunk      | x 20 to 65, y 43 to 68       | A ring of arcs with four locks on it; turns around (43, 56)                                                    |
| Tail       | From (23, 51.4) to the hock  | Two slim links, the outer one turning at (17.8, 63), both open where they meet                                 |
| Neck       | From the withers to the head | Two shapes, one per behavior, open where they join the trunk                                                   |
| Head       | Poll at (68, 36.5)           | Bare skull, the jaw behind it; moved to the end of the neck in `graze`; no far ear in mono                     |
| Legs       | Hooves at x 60 and 30, y 88  | The wool of the upper leg over the cannon; drawn again for the far side a little higher, each moved 7.4 inward |
| Tall grass | x 65 to 85, `graze` only     | Five blades that turn at the ground; the three in the middle get shorter                                       |

Tokens beyond the usual six: `mark` (head, ears, lower legs), `edge` (line around the fleece), `rim` (line around the marks, and nostril and cleft; in
mono the paper line that parts ink from ink), `curl` (locks), `glint`, `meadow` (in mono only a line) and `grass` (with the shadow).

## Motion design (at 1× speed)

The percentages are in the CSS. The keyframes of trunk and legs were solved once from a table of poses: the trunk follows a parabola in the air,
the hooves their own path, and the angles of the two leg joints follow from both. The far legs run 0.04 s later than the near ones.

| Behavior | Target       | keyframes                               | Period | Description                                                                                               |
| -------- | ------------ | --------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| `spring` | Trunk        | `rs-se-body`                            | 2 s    | Crouch, front up, parabola, front down, legs give                                                         |
| `spring` | Forelegs     | `rs-se-f0`, `rs-se-f1`, `rs-se-f2`      | 2 s    | Off first, folded, hanging, first to land                                                                 |
| `spring` | Hind legs    | `rs-se-h0`, `rs-se-h1`, `rs-se-h2`      | 2 s    | Stretch on the toes, off last, trail, land last                                                           |
| `spring` | Neck, head   | `rs-se-toss`, `rs-se-nod`               | 2 s    | Thrown up in the push, bowed at the landing                                                               |
| `spring` | Pupil        | `rs-se-level`                           | 2 s    | Turned back against the tilt of the head                                                                  |
| `spring` | Ears, tail   | `rs-se-flap`, `rs-se-t1`, `rs-se-t2`    | 2 s    | Lag behind the trunk: down on the way up, thrown up or trailing on the way down                           |
| `spring` | Shadow       | `rs-se-shade`                           | 2 s    | Smallest at the top                                                                                       |
| `graze`  | Neck, head   | `rs-se-dip`, `rs-se-nip`                | 4 s    | Five bites, each a jerk forward and up; then a lift                                                       |
| `graze`  | Trunk        | `rs-se-lean`                            | 4 s    | Rocks with the lift                                                                                       |
| `graze`  | Jaw          | `rs-se-chew`                            | 4 s    | Opens before each bite, then three chews                                                                  |
| `graze`  | Tuft, blades | `rs-se-blade`, `rs-se-tug`, `rs-se-cut` | 4 s    | The tuft is there from the first bite and gets shorter; the blades bend, the middle ones are bitten short |
| `graze`  | Ears, tail   | `rs-se-ear`, `rs-se-wag`                | 4 s    | A flick each in the lift                                                                                  |

## Project Structure

```text
src/mammals/sheep.tsx               # metadata, palette, CSS, artwork, component
src/mammals/sheep.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/sheep.ts   # the six further languages of the catalog
tests/mammals/sheep.test.tsx        # the requirements that can be checked structurally
```
