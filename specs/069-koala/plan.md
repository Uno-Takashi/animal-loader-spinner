# Implementation Plan: Koala spinner

**Branch**: `069-koala` (the spec directory name; the git branch is `build/069-koala`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the koala in the fork of a tree in SVG, inside the spinner core's frame (`SpinnerFrame`). The near arm is a chain of two pieces: around the stem in "sleep", with a twig at the mouth in "eat".

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ko-`. Only `transform` and `opacity` are animated.

## Constitution Check

Principles I to VI: PASS. Sleeping in the fork, the hug and the eating were read about in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

Every part has a line around it (`edge`), a darker fur color, paper in mono. It parts overlapping shapes and outlines the albino.

| Part     | How it is drawn                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------ |
| Tree     | A slender stem and a branch that rises behind the rump. Mono: only a thin outline, because filled it swallows the animal |
| Shoot    | Three sickle-shaped leaves on the end of the branch                                                                      |
| Far arm  | A thick line that ends behind the stem                                                                                   |
| Torso    | An egg with the pale chest and the spots of the rump                                                                     |
| Leg      | Thigh and shin in one shape, three toes on the stem                                                                      |
| Head     | Skull, two scalloped ears with a jagged fringe, nose, chin, open and shut eyes                                           |
| Near arm | Two thick lines; five fingers with claws, two of them pointing down                                                      |
| Twig     | Four leaves in the hand; the first touches the lips when the hand is up                                                  |
| Bite     | A twin of that first leaf, on the lips, in the jaw                                                                       |

## Motion design (at 1× speed)

"Sleep" has a cycle of 6 s, two breaths of 3 s in it; "eat" has one of 4.8 s.

| Target           | keyframes              | Description                                                             |
| ---------------- | ---------------------- | ----------------------------------------------------------------------- |
| Sleep: torso     | `rs-ko-breath`         | Swells from the rump, which stays in the fork                           |
| Sleep: head      | `rs-ko-doze`           | Sinks and tilts to the stem, settles, stays, rises                      |
| Sleep: near ear  | `rs-ko-twitch`         | Two flicks while the head is down                                       |
| Eat: arm         | `rs-ko-upper`, `-fore` | Down after the bite, up again when the leaf is eaten                    |
| Eat: head        | `rs-ko-reach`          | Lifts away with the leaf, comes back for the next                       |
| Eat: bite        | `rs-ko-eaten`          | Takes the place of the first leaf, shrinks to the lips in steps         |
| Eat: first leaf  | `rs-ko-next`           | Jumps under the fist in that moment, slides out once the mouth is empty |
| Eat: jaw         | `rs-ko-chew`           | Seven chews, to one side and the other                                  |
| Eat: chin, mouth | `rs-ko-drop`, `-gape`  | Opens below the upper lip as the twig arrives                           |
| Eat: eyes        | `rs-ko-look`, `-blink` | One blink                                                               |

## Morph design

Fourteen tokens, more than usual, because tree, leaves, nose, mouth and claws have colors of their own. The morphs change fur, edge and
fringe; the albino also nose, claws, eyes and lids. `chin` (chin, glint of
the eye) points at `fluff` in color and is ink in mono: the paper nose stands alone, and the glint is the pupil.

## Project Structure

```text
src/mammals/koala.tsx             # metadata, palette, CSS, artwork, component
src/mammals/koala.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/koala.ts # the six further languages of the catalog
tests/mammals/koala.test.tsx      # the requirements that can be checked structurally
```
