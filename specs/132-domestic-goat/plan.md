# Implementation Plan: Domestic goat spinner

**Branch**: `132-domestic-goat` (the spec directory name; the git branch is `build/132-domestic-goat`) | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the goat from the side in SVG, built up from its hind hooves, which stay while everything above them rises.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ga-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: tree, branch, line around the far legs, far legs, line around the goat, goat, limb, ground.

| Part      | How it is drawn                                                                                                   |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| Hind legs | Hoof, pastern to hock, hock to hip, each in the one before; the far leg is a copy 10 to the right                 |
| Trunk     | Turns on the near hip; carries tail, neck and both forelegs                                                       |
| Forelegs  | Two pieces with a joint at the wrist                                                                              |
| Head      | On the nape: horn, jaw with the beard, skull, mark on face and muzzle, ear, eye                                   |
| Outline   | The goat is drawn twice, first with a wide line in the color of the edge: none is seen at the joints              |
| Branch    | A stem with two leaves on one node; mirrored for the tree                                                         |
| Held leaf | In an inner `<svg>` that clips it at the lips; only in the first of the two goats, under the line around the head |
| Tree      | One trunk with a twig and three leaves for both; "feed-in-tree" moves it behind the goat and adds the limb        |

More than six tokens: marks and stripe change with the breed; tree, leaf and vein have their own colors.

## Motion design (at 1× speed)

| Behavior     | Target                      | keyframes                               | Period | Drawn (film)                                                                                                                                                                                                   |
| ------------ | --------------------------- | --------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reach up     | Hocks, hip, shoulder, wrist | `rs-ga-r-a`, `-b`, `-c`, `-u`, `-v`     | 6 s    | Forefeet off at 1.25 and 1.35 s, haunches lowest at 1.7 s; on the trunk by 2.2 s (0.5–0.9 s); back at 55–58° (25–60°) until 4.5 s; down at 5.3 s (0.4–1 s) with the back at 10° (21°), withers lowest at 5.5 s |
| Reach up     | Neck, head                  | `rs-ga-r-n1`, `-hd`                     | 6 s    | Up from 0.6 s; bite at 3.1 s, pull until 3.4 s, then down with the body                                                                                                                                        |
| Both         | Branch and its leaf         | `rs-ga-r-bo`, `-r-lf`, `-t-bo`, `-t-lf` | 6, 5 s | 10° or 7° after the goat, back in dying swings                                                                                                                                                                 |
| Feed in tree | Neck, head                  | `rs-ga-t-n1`, `-hd`                     | 5 s    | Down from 1.4 s, bite at 2.6 s, pull until 2.9 s, up by 3.8 s                                                                                                                                                  |
| Feed in tree | Goat; goat and limb         | `rs-ga-t-k`; `-w`                       | 5 s    | 5° back; a sway of 1.6°, dying away                                                                                                                                                                            |
| Both         | Held leaf                   | `rs-ga-r-q`, `-t-q`, `-in`              | 6, 5 s | Swings down from the lips, goes in by three bites until 0.5 s of the next cycle                                                                                                                                |
| Both         | Jaw, ear, tail, beard, eye  | `rs-ga-j`, `-e`, `-ta`, `-be`, `-pu`    | 6, 5 s | The jaw opens for each bite; beard and pupil turn back against the head                                                                                                                                        |

At 52 % the leaf changes hands: the one in the mouth has the place and the turn of the one on the node, which turns behind its neighbor and comes out while the branch springs back.

The far forefoot leads by 0.1 s, with the same keyframes. The keyframes of all leg joints have the same percentages, and linear timing: the standing near forehoof stays within 0.8 units, the far one, which lands from the front, within 1.2. In the air the wrists are folded, so that the hooves are not drawn along the trunk.

## Morph design

A morph sets the coat and its far side, the marks (face, muzzle, ears, tail, lower legs), their far side and the stripe; what is not set takes the color of the coat. "toggenburg" has a darker edge, to be seen on its coat.

## Project Structure

```text
src/mammals/domestic-goat.tsx              # metadata, palette, CSS, artwork, component
src/mammals/domestic-goat.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/domestic-goat.ts  # the six further languages of the catalog
tests/mammals/domestic-goat.test.tsx       # the requirements that can be checked structurally
```
