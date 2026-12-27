# Implementation Plan: Platypus spinner

**Branch**: `097-platypus` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the platypus from above in SVG inside `SpinnerFrame`, once for both behaviors. Forefeet, head, rear and tail turn on their joints.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-py-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawn with the head up around (0, 0), then turned by 45 degrees and moved to the middle: the diagonal gives the animal a fifth more length. The right side
is the mirror image of the left. The pivots are those before that turn. In `chew` the animal is 5 % smaller and moved back, to
leave room for the rings.

| Part      | Pivot                             | How it is drawn                                                                                                           |
| --------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Water     | (0, -36) for rings                | Two dashed lines on each side; two broken rings around the bill                                                           |
| Feet      | wrist (±11, -20), ankle (±10, 28) | Forefoot: a fan with a scalloped edge beyond the toe lines. Hind foot: smaller, its claws beyond the web                  |
| Fur       | shoulder (±11, -9)                | Arms, chest, rear, tail, cheeks and head in one color. Drawn twice, first with a stroke as the rim, so joints stay hidden |
| Rear      | (0, 12)                           | Rump, tail and hind feet. Chest and rump share a circle around the pivot, where the trunk is widest                       |
| Tail      | (0, 31)                           | Crease at the root, ticks of hair, a ragged dark end                                                                      |
| Head      | (0, -17)                          | Bill, shield, seam, nostrils; on each side pale spot, furrow, eye                                                         |
| Lower jaw | (0, -30)                          | Narrower than the bill, under it and under the head: hidden until it moves sideways                                       |
| Hem       | none                              | A copy of the bill between bill and jaw, in the color of the seam, 1.8 units wide while the jaw is out                    |

Seventeen color tokens, because the leucistic animal changes most parts on its own. The patch on the bill (`blaze`) is always drawn, in the color of the
bill in the normal morph.

In mono the paper shield sets the bill off down to 24 px; the pale spot and the ticks of the trunk are left out. The leucistic animal turns this around: paper
fur in an ink rim, an ink shield behind a paper line.

## Motion design

| Behavior | Target          | Period | Content                                                                                                                         |
| -------- | --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `swim`   | Arm, paw        | 1.2 s  | Back for half of the time, the web spread; then in to the flank and forward, the web folded. The right side half a period later |
| `swim`   | Head            | 1.2 s  | 15 degrees to each side                                                                                                         |
| `swim`   | Body, rear      | 1.2 s  | The body turns by 2 degrees, the rear by 4 toward the side of the bill                                                          |
| `swim`   | Tail, hind feet | 2.4 s  | Steer by 6 and 5 degrees                                                                                                        |
| `swim`   | Water           | 1.2 s  | The dashes move back by one whole pattern (30 units)                                                                            |
| `chew`   | Lower jaw, hem  | 1 s    | From side to side; the jaw comes out by a quarter of the bill's width                                                           |
| `chew`   | Head            | 1 s    | Rocks by 4 degrees against the jaw                                                                                              |
| `chew`   | Eyes            | 4 s    | A blink of 0.2 s                                                                                                                |
| `chew`   | Forefeet        | 2 s    | Scull in turn between 68 and 92 degrees                                                                                         |
| `chew`   | Body, tail      | 4 s    | Drift by 2 and 6 degrees                                                                                                        |
| `chew`   | Rings           | 4 s    | Grow from 0.68 to full size and fade, the second 2 s after the first                                                            |

Stroke and sweep share a period, as in nature both run at two to three a second; both are slowed threefold.
The poses at rest are those at 0.3 s (`swim`, in the middle of a stroke) and at 0 s (`chew`).

## Project Structure

```text
src/mammals/platypus.tsx              # metadata, palette, CSS, artwork, component
src/mammals/platypus.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/platypus.ts  # the six further languages of the catalog
tests/mammals/platypus.test.tsx       # the requirements that can be checked structurally
```
