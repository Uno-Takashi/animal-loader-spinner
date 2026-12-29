# Implementation Plan: Mute swan spinner

**Branch**: `124-mute-swan` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one swan in SVG inside `SpinnerFrame`, twice for the pair of `courtship` (the second mirrored and 5 % smaller) and once,
larger, for `carry-cygnets`. The neck is a chain of links, so that five angles give every pose.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-sn-`. `transform` is
animated, `stroke-dashoffset` for the water and `opacity` for the rings.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Every part is drawn twice: first with a stroke in `rim` (`rs-sn-hem`), then itself, so that the outline has no seams.

| Part       | Position                                         | How it is drawn                                                                                                                                               |
| ---------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pair       | Breasts near x 50 on the waterline, y 74         | The left bird, and over it the mate, `scale(-.95 .95)`                                                                                                        |
| Trunk      | 40 long, tail cocked                             | One outline, round where it meets the water; far wing behind, near wing over it with two feather lines                                                        |
| Neck       | Root 5.5 behind the breast, 7.5 above water      | 16 links of 4.1, each .978 of the one before, round at the joints; after the root, groups of 4, 5 and 6 bend alike; the links of the crown have rounder backs |
| Breast     | Over the rim of the neck                         | The front of the trunk once more: the neck grows out of it. The single swan has a higher one                                                                  |
| Head       | At the end of the chain                          | Bill, half as deep as long, black tip, crown, black face, knob, eye. The bill has a rim of its own, for the bow over the breast                               |
| Single one | Breast at (68.5, 78), 1.22 times as large        | The same parts, the trunk 1.3 times as long, the wing further forward, under the neck                                                                         |
| Cygnets    | Between far and near wing                        | Head and neck, looking forward, the front one higher and over the rear one, each with its own rim                                                             |
| Water      | Dashes at y 82 and 89, 3.4 higher under the pair | The lake is a rounded panel; the mirror image is the bird again, flat, upside down and dim, cut by two level lines as by ripples                              |

Tokens beyond the usual: `rim`, `mask` (face, knob, tip of the bill), `glint`, `cygnet`, `water`, `foam`. `color` replaces the white,
`secondaryColor` the orange of the bill.

## Motion design (at 1× speed)

The mate runs the keyframes of the left bird 1.2 s later (footage: 0.4 to more than 1 s): one stands while the other bows,
and their heads pass with room between them.

| Behavior        | Target           | keyframes                       | Period     | Description                                                                                                                                                                                            |
| --------------- | ---------------- | ------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `courtship`     | Root, neck, head | `rs-sn-r`, `a`, `b`, `c`, `h`   | 6 s        | Heart, held 1 s by both (footage: about 1 s); upright at 1.1 s; the root draws back first, then neck and head roll over to the water at 2.5 s; on the way up the root comes last; heart again at 4.5 s |
| `courtship`     | Whole bird       | `rs-sn-s`                       | 6 s        | Swims 6.7 back for the bow and tips forward by 1.5°, and together again                                                                                                                                |
| `courtship`     | Wings            | `rs-sn-w`                       | 6 s        | 5° up in the heart, 5° down in the bow, never still                                                                                                                                                    |
| `courtship`     | Ring             | `rs-sn-p`                       | 6 s        | Appears when the bill is at the water, spreads for 1.4 s and fades                                                                                                                                     |
| `carry-cygnets` | Neck, head, bird | `rs-sn-g`, `rs-sn-n`, `rs-sn-o` | 5 s        | A slow nod, the head a little behind the neck; a drift of 3 and a pitch of 1.4°                                                                                                                        |
| `carry-cygnets` | Cygnets          | `rs-sn-k`                       | 5 s        | Look around, duck behind the near wing, come up; the rear one 1.6 s later                                                                                                                              |
| both            | Water            | `rs-sn-v`                       | 6 s, 2.5 s | One length of the dashes                                                                                                                                                                               |

## Project Structure

```text
src/birds/mute-swan.tsx               # metadata, palette, CSS, artwork, component
src/birds/mute-swan.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/mute-swan.ts # the six further languages of the catalog
tests/birds/mute-swan.test.tsx        # the requirements that can be checked structurally
```
