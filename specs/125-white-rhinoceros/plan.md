# Implementation Plan: White rhinoceros spinner

**Branch**: `125-white-rhinoceros` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the white rhinoceros from the side, facing right, in SVG inside `SpinnerFrame`. Both behaviors share the whole animal; a static rule hides
the stump in one and grass and bird in the other.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-rh-`. `transform` and `opacity` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: ground, stump with crumbs, grass, far legs, tail, trunk, neck with head, bird, near ear, near legs. The stump stands on the far side of
the head, so that the cheek lies on it and the head stays in full view. The near ear has a neck and head of its own, because
the bird stands behind it. The neck has no mud: it turns over the trunk, and the edge would break. The mud of the trunk ends under the near legs.

| Part  | Position                                            | How it is drawn                                                                       |
| ----- | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Trunk | x 4 to 64, y 26 to 73, hump at (50, 26)             | One shape, a band of mud over its lower half, two splashes above it                   |
| Legs  | Soles at y 86, near ones at x 14 and 50             | One shape each, three hooves on the near ones, a fold as a line                       |
| Neck  | Turns about (50, 46)                                | A shape over the trunk, with one fold                                                 |
| Head  | Turns about (61, 49), corner of the lip at (90, 78) | One shape, mud on the jaw, horns behind (rear) and over it (front)                    |
| Ears  | Turn about (59, 41) and (67, 41)                    | Tube, dark line along the rim, dark inside                                            |
| Stump | x 64 to 79 at the top, y 60 to 87                   | Bark, lines of grain, the paler top over them, outline; in mono only the lines, wider |
| Bird  | Origin at its feet, 23 wide, 17 high                | Body, pale belly, bill, folded wing; two open wings while it flies                    |

Tokens beyond body, horn and eye: `far` (tail, far ear, rim), `fold`, `mud`, `shade` (mud on the far legs), `nail`, `glint`, `bark`, `worn` (also the bird's belly, paper in mono), `line`,
`grass`, `bird`, `wing` and `bill`.

## Motion design (at 1× speed)

| Behavior   | Target             | keyframes                       | Period   | Description                                                                                                      |
| ---------- | ------------------ | ------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| `rub`      | Neck, head         | `rs-rh-n`, `-h`                 | 5 s      | Down at 0.7, 2.1 and 3.5 s, up in between, a rest from 4.2 s                                                     |
| Both       | Trunk, legs        | `rs-rh-t`, `-lg`                | 5, 6 s   | 2.6 forward three times, in `rub` 0.12 s after the head; legs skew                                               |
| `rub`      | Eye, near ear      | `rs-rh-open`, `-shut`, `-e`     | 5 s      | Shut from 0.3 to 4.1 s; laid back with the strokes, two flicks in the rest                                       |
| `rub`      | Crumbs             | `rs-rh-cr`                      | 5 s      | Three times, from the bottom of a stroke: fall for 0.45 s, lie, fade                                             |
| `oxpecker` | Head               | `rs-rh-graze`                   | 6 s      | Four nods of 6°, still while the bird pecks at the ear                                                           |
| `oxpecker` | Bird               | `rs-rh-bp`, `-bf`               | 6 s      | Three hops to the ear by 2.5 s; it turns in a hop, is back by 5 s, and turns in another                          |
| `oxpecker` | Bird's lean, wings | `rs-rh-pk`, `-op`, `-cl`, `-fl` | 6 s      | Two pecks at the back, three at the ear, level in flight; open while it flies, a beat of 0.25 s, from low to low |
| `oxpecker` | Near ear           | `rs-rh-turn`                    | 6 s      | Forward at 3.7 and 4.1 s, by 36°; the far one stands at 24°                                                      |
| Both       | Tail               | `rs-rh-ta`                      | 2.5, 2 s | Swings by 4° to each side                                                                                        |

In the clip of the black rhinoceros a stroke takes 1 to 1.5 s; here down and up take 1.4 s.

## Project Structure

```text
src/mammals/white-rhinoceros.tsx               # metadata, palette, CSS, artwork, component
src/mammals/white-rhinoceros.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/white-rhinoceros.ts   # the six further languages of the catalog
tests/mammals/white-rhinoceros.test.tsx        # the requirements that can be checked structurally
```
