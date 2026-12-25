# Implementation Plan: Common seahorse spinner

**Branch**: `065-seahorse` (the spec directory name; the git branch is `build/065-seahorse`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Everything that moves stands on the coil of the tail: tail pieces, trunk and head are nested from the seagrass upwards, so that the hold
cannot slip.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-sh-`. Only `transform` and the `opacity` of the prey are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

| Part       | Position                     | How it is drawn                                                                                  |
| ---------- | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| Seagrass   | Rooted at (51, 97)           | One wide blade and two thin ones                                                                 |
| Coil       | Around (60, 81)              | Two shapes that thin towards the tip: one under the blade, one over it, with short lines between |
| Tail       | From (44, 89) up to (28, 66) | Three pieces with round ends as wide as the tail; the ring marks lie over the next piece         |
| Trunk      | x 22–53, y 18–72             | One shape with a paler belly, six ring marks, and bumps along the back                           |
| Dorsal fin | Root at x 23, y 53–67        | Five overlapping ellipses                                                                        |
| Head       | Turns on (39, 27)            | One shape with coronet and snout; gill cover, pectoral fin, eye                                  |
| Prey       | From the right edge          | A copepod: a drop with two antennae, painted under the head so that it goes in at the mouth      |

## Motion design (at 1× speed)

| Behavior | Target             | keyframes                    | Period | Description                                                                   |
| -------- | ------------------ | ---------------------------- | ------ | ----------------------------------------------------------------------------- |
| Both     | Rays of the fin    | `rs-sh-wave`                 | 0.5 s  | Each 0.1 s behind the one above                                               |
| Both     | Pectoral fin       | `rs-sh-row`                  | 0.5 s  | Swings and narrows                                                            |
| Both     | Wide blade, animal | `rs-sh-sway`                 | 4 s    | The blade carries the animal                                                  |
| Both     | Thin blades        | `rs-sh-lean`                 | 4 s    | A little further                                                              |
| Hold     | Tail, trunk        | `rs-sh-h3`, `h2`, `h1`, `hk` | 4 s    | The tail straightens and bends, at most 11° at a joint; the trunk stays level |
| Hold     | Head               | `rs-sh-hh`                   | 4 s    | Nods 0.4 s after the body                                                     |
| Snick    | Tail, trunk        | `rs-sh-s3`, `s1`, `sk`       | 4 s    | Leans forward until 38 %, back with the flick                                 |
| Snick    | Head               | `rs-sh-snick`                | 4 s    | 14° down at 52 %, 20° up at 54.5 %, level again at 90 %                       |
| Snick    | Prey               | `rs-sh-prey`                 | 4 s    | Drifts in until 42 %, waits, and is in the mouth at 55.6 %                    |
| Both     | Pupil              | `rs-sh-look`, `aim`          | 4 s    | Looks about; in "snick" at the prey                                           |

## Morph design

Fourteen tokens, more than usual: seagrass and prey have colors of their own, and fins, seams and every second trunk ring (`groove`,
which would turn the trunk gray at 16 to 24 px) differ in mono. `spot` is transparent except in `spotted`.

## Project Structure

```text
src/fishes/seahorse.tsx              # metadata, palette, CSS, artwork, component
src/fishes/seahorse.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/seahorse.ts # the six further languages of the catalog
tests/fishes/seahorse.test.tsx       # the requirements that can be checked structurally
```
