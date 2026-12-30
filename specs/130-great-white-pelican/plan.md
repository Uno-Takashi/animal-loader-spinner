# Implementation Plan: Great white pelican spinner

**Branch**: `130-great-white-pelican` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one floating pelican in SVG inside `SpinnerFrame`. The neck is a chain of equal pieces with one motion, the pouch
and the inside of the mouth are shapes on the lower half of the bill.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-pl-`. `transform`
is animated, `opacity` for the drops and the streams, `stroke-dashoffset` for the streams.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The bird is drawn three times: a rim behind it, the bird cut off at the water line, and a paler one below it, with a
darker bill, in mono without its light edge. Two inner `svg` elements cut it.

| Part          | Position                            | How it is drawn                                                                                                                            |
| ------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Trunk         | x 4 to 61, a third of it below y 56 | Short square tail, black feathers at the end of the wing, a pale belly for the juvenile                                                    |
| Wing          | On the back                         | Folded, two feather lines                                                                                                                  |
| Neck          | From (52, 50) up                    | A base, then five round lines of 4.6, each on the end of the one before; the breast patch between them stays on the trunk                  |
| Head          | At the end of the neck              | Crest, crown with a pointed forehead, naked skin, eye                                                                                      |
| Bill          | 39 long                             | Upper half: lid, red edge, red hook. Lower half: a thin arm on a joint of its own, with the pouch below it                                 |
| Pouch, inside | On the arm                          | The pouch hangs by up to 20, with two folds; the inside arches up by up to 12, behind the lid, with red folds. Both grow away from the arm |
| Water         | From y 56, a pool to y 96 (color)   | A light line on top; in mono only the line                                                                                                 |
| Streams, ring | Near the tip of the bill, behind it | Three dashed lines, their tops covered by the bill                                                                                         |

Tokens beyond the usual: `edge` (rim), `lip` (red edge and hook), `skin`, `inside`, `pouch`, `fold`, `breast`, `belly`,
`far` (far foot), `wet` (bill under water), `foam`: every one is a color of its own in some morph. `color` replaces the
white, `secondaryColor` the yellow of the pouch.

## Motion design (at 1× speed)

One cycle is 5 s in both behaviors. Times in brackets are those of the footage.

| Behavior | Target            | Keyframes                          | Description                                                                                                                                                              |
| -------- | ----------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `scoop`  | Trunk, wing       | `rs-pl-q`, `rs-pl-f`               | Tips forward by 9° while the head is under, wing up; back by 5° while the water runs                                                                                     |
| `scoop`  | Neck, head        | `rs-pl-n1`, `rs-pl-n`, `rs-pl-h`   | Draws back, dives for 1 s, tip of the bill deep for about 1 s (0.8 s), up in 0.6 s, bill 55° down for 0.9 s (84 to 50°, 0.7 s), swallow 14° up 0.5 s later (0.3 s), back |
| `scoop`  | Lower half, pouch | `rs-pl-j`, `rs-pl-p`               | Opens by 34° on the way down (about 50°), closes while the pouch swells in 0.6 s (0.2 s); full until the head is up, then down to 0.4 in 1 s                             |
| `scoop`  | Drops, streams    | `rs-pl-dr`, `-dn`, `-st`, `-rg`    | Drops fly up beside the bill from 1 to 1.9 s; streams fall for 0.9 s, with rings of 1 s                                                                                  |
| `yawn`   | Neck, head        | `rs-pl-yq`, `y1`, `yn`, `yh`, `yc` | Head on the back for 0.7 s, bill 32 to 37° up (up to 45°); forward and up for the second opening                                                                         |
| `yawn`   | Lower half, pouch | `rs-pl-yj`, `rs-pl-yp`, `rs-pl-yi` | Drops by 56°, then swings up onto the breast while the inside rises and the pouch shrinks; the lid closes on it; the second time the pouch hangs                         |
| both     | Legs              | `rs-pl-k1`, `rs-pl-k2`             | Paddle once a second, the far one half a turn later; the foot folds on the way forward                                                                                   |

## Project Structure

```text
src/birds/great-white-pelican.tsx               # metadata, palette, CSS, artwork, component
src/birds/great-white-pelican.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/great-white-pelican.ts # the six further languages of the catalog
tests/birds/great-white-pelican.test.tsx        # the requirements that can be checked structurally
```
