# Implementation Plan: American flamingo spinner

**Branch**: `063-american-flamingo` (the spec directory name; the git branch is `build/063-american-flamingo`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

The neck is a chain of nested pieces that bend by the same angle within a third of its length: four angles describe a
pose. The legs are worked out from the place of the foot, so that a foot on the ground does not slide.

## Technical Context

As the spinner core ([plan](../001-spinner-core/plan.md)). Prefix `rs-fg-`. Only `transform` and `opacity` are animated.

## Constitution Check

PASS on all six principles. What is stylized is listed in the spec; in mono the water is a line only.

## Artwork design (`viewBox="0 0 100 100"`)

| Part  | Position                                    | How it is drawn                                                                                                 |
| ----- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Water | y 90.5–98                                   | A translucent slab in color only, and dashes along the surface over the legs                                    |
| Legs  | Hips (42, 50) and (46, 50), soles at y 95   | Two bones of 22.6 each, a round ankle and a webbed foot, nested. The far leg is darker                          |
| Trunk | x 21–56, y 34–56, turned about (43, 50)     | A drop with the tail behind; on it the wing with two lines, under it the black feathers                         |
| Neck  | From (51.2, 43.4)                           | 28 nested strokes of 1.65 with round ends, from 9.6 down to 4.2 wide, short enough that no facet shows          |
| Head  | At the end of the neck, with its own origin | Skull, bill in three colors, eye, closed lid under the eye. For the turn a bill from the front and a second eye |

## Motion design (at 1× speed)

| Behavior    | Target             | keyframes                                   | Period | Description                                                                                                                                                                      |
| ----------- | ------------------ | ------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| filter-feed | Neck               | `rs-fg-a0`–`a3`                             | 4 s    | Bill out at 16 % and 52 %, in at 34 %, up and out of the water at 76–82 %                                                                                                        |
| filter-feed | Legs               | `rs-fg-pt`, `ps`, `pf`                      | 1 s    | Planted for 58 %, then lifted by 9.5. The far leg runs half a period later                                                                                                       |
| filter-feed | Trunk, mud, ripple | `rs-fg-rock`, `puff`, `ring`                | 1, 4 s | A dip with every step; a puff where a foot lands; a ring around the bill that goes with it (4 s)                                                                                 |
| head-flag   | Head               | `rs-fg-flip`, `front`, `ea`, `eb`           | 4 s    | Turns from 30 % to 50 % and back from 80 %. The bill narrows like a turned disc; at 38 % the bill from the front takes its place, at 42 % the other side; the eyes change places |
| head-flag   | Neck, trunk        | `rs-fg-b0`–`b3`, `lean`                     | 4 s    | A light sway with each turn                                                                                                                                                      |
| one-leg     | Legs               | `rs-fg-kt`, `ks`, `kf`, `qt`, `qf`          | 5 s    | Weight over by 12 %, folded from 31 % to 74 %, back on the ground at 92 %                                                                                                        |
| one-leg     | Rest of the bird   | `rs-fg-shift`, `c0`–`c3`, `breathe`, `shut` | 5 s    | The body moves 2 over the standing leg; the neck sinks; the eye is closed from 45 % to 67 %                                                                                      |

## Morph design

The juvenile sets eight of the fifteen tokens. There are more than usual because the parts of leg and bill
differ in color but are all ink in mono, and lid and seams are a paper line in mono only.

## Files

`src/birds/american-flamingo.tsx`, its `.stories.tsx`, `src/stories/translations/american-flamingo.ts` and
`tests/birds/american-flamingo.test.tsx`.
