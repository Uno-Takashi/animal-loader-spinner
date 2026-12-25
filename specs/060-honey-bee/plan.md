# Implementation Plan: Western honey bee spinner

**Branch**: `060-honey-bee` (the spec directory name; the git branch is `feature/060-honey-bee`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

A group carries the bee along the figure of eight. The legs hang in it; the trunk swings above them. Each leg turns and stretches
about its hip so that its foot stays on the ground while the group moves on.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-hy-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors are documented in this species (II); waggle and wing beat are slowed, no flashing (V).

## Artwork design (`viewBox="0 0 100 100"`)

The bee is drawn head up with the middle of the thorax at (0, 0). Everything is enlarged by 1.08 about the center of the frame.

| Part    | Position                                               | How it is drawn                                                                                         |
| ------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Comb    | Ten cells, x 8–92, y 20–80                             | One line, about half opaque; a cell is as wide as the thorax, as in the animal                          |
| Flower  | Center (50, 54), radius 32                             | One outline of eight petals with their seams, filled at a quarter, and a disc; the group is 60 % opaque |
| Legs    | Hips at (−4.5, −4), (−6, 0), (−5, 4)                   | A bent line each; the hind tibia is thicker and carries the pollen. Mirrored                            |
| Abdomen | y 5–34.5, 18 wide                                      | A drop, its dark end, two rings, two lines of hair. No line reaches the outline                         |
| Head    | Center (0, −13)                                        | An ellipse, two large eyes with a glint, two elbowed antennae                                           |
| Thorax  | Radius 10                                              | A circle with a line of round dots as its edge, which gives the fur; a darker back                      |
| Wings   | Hinges at (±6, −2), 24° off the body, 7° on the flower | Forewing over hindwing, three quarters opaque, with an edge and veins                                   |

## Motion design (at 1× speed)

| Behavior     | Target         | keyframes                       | Period | Description                                                                                                                                                     |
| ------------ | -------------- | ------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Waggle dance | Bee            | `rs-hy-dance`                   | 6 s    | Run 0–20 %, round to the right 20–50 % by 360°, mirrored in the second half. A pose every 2.5 %, straight between                                               |
| Waggle dance | Legs           | `rs-hy-step-a`, `-b`, `-c`      | 6 s    | Three at a time, a step every 5 %. Turn and length are solved for each pose: a foot slips by less than 1 unit, a leg keeps 0.87 to 1.17 of its length           |
| Waggle dance | Trunk          | `rs-hy-waggle`                  | 6 s    | ±10° about a point behind the head, ten turning points a run                                                                                                    |
| Waggle dance | Abdomen, head  | `rs-hy-bend`, `-look`           | 6 s    | 9° along the curve on the way back                                                                                                                              |
| Waggle dance | Wings          | `rs-hy-buzz`                    | 3 s    | Two bursts in each run                                                                                                                                          |
| Flower visit | Bee            | `rs-hy-visit`                   | 5 s    | Hovers 10 % larger, down at 22 %, up from 78 %                                                                                                                  |
| Flower visit | Legs           | `rs-hy-reach`, `-hang`, `-land` | 5 s    | Drawn in while she flies, the forelegs under head and thorax. Hind legs out at 20 %, 17° wide, so that the loads stick out beside the wings; the others at 22 % |
| Flower visit | Wings          | `rs-hy-hover`                   | 5 s    | 58° to 98°, 5 beats a second, folded to 7° from 30 % to 70 %                                                                                                    |
| Flower visit | Trunk, abdomen | `rs-hy-work`, `-pump`           | 5 s    | Dips and rocks above the feet; the abdomen shortens by 6 %                                                                                                      |
| Both         | Antennae       | `rs-hy-feel`                    | 1 s    | ±6°                                                                                                                                                             |

The right legs play the keyframes of the left ones half a cycle later: the second half of the dance is the mirror image of the first.

## Morph design

Fifteen tokens, more than usual: comb, flower and pollen belong to one behavior each. A subspecies sets seven of them.

## Project Structure

```text
src/insects/honey-bee.tsx               # metadata, palette, CSS, artwork, component
src/insects/honey-bee.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/honey-bee.ts   # the six further languages of the catalog
tests/insects/honey-bee.test.tsx        # the requirements that can be checked structurally
```
