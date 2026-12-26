# Implementation Plan: Garden snail spinner

**Branch**: `084-garden-snail` (the spec directory name; the git branch is `build/084-garden-snail`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the snail from its right side in SVG, inside the spinner core's frame (`SpinnerFrame`). The shell is one logarithmic spiral: its last
turn is the outline, the rest the line of the whorls, and the bands lie between two spirals of the same kind, so they narrow with the whorl. The
body lies behind the shell in two pieces, which shrink towards the opening when the snail hides, its skin marks faded out.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gs-`. Only `transform` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II); the order and timing that are stylized are listed in the spec.

## Artwork design (`viewBox="0 0 100 100"`, everything moved up by 6)

The drawing order is: slime and ground, tail, front (far tentacles, head and neck, near tentacles), shell.

| Part              | Position                            | How it is drawn                                                                                            |
| ----------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Tail              | x 3–54, y 70–88                     | A long wedge that ends flat on the ground                                                                  |
| Front             | x 36–92, y 60–88                    | Foot, neck and round head in one shape; it overlaps the tail under the shell                               |
| Eye tentacle, 2   | Roots at (80, 65) and (86, 65.5)    | A tapered stalk of 25 and a tip with the eye. The far one is darker                                        |
| Lower tentacle, 2 | Below the front of the head         | A stalk of 5 with a round tip                                                                              |
| Shell             | Middle at (38.5, 57), turned by -8° | A spiral that grows 2.3 times in a turn, cut off by the opening                                            |
| Bands, streaks    | On the last turn                    | Four filled bands; the innermost runs on into the spire. Zigzag lines in the color of the shell cross them |
| Rim, seam         | Along the opening                   | A pale line, and a dark one above it, which is the paper line in mono                                      |
| Grains, waves     | On the foot                         | Dotted lines; dashes of 9 in the same step on both pieces                                                  |

## Motion design (at 1× speed)

| Behavior | Target          | keyframes                                  | Period | Description                                                                                                                                  |
| -------- | --------------- | ------------------------------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Glide    | Waves           | `rs-gs-wave`                               | 1 s    | Forward by one dash                                                                                                                          |
| Glide    | Ground          | `rs-gs-pass`                               | 6 s    | Back by one repeat of the pattern (24)                                                                                                       |
| Glide    | Front, shell    | `rs-gs-lean`, `-carry`                     | 3 s    | The head leans forward about the sole, the shell lags a little                                                                               |
| Glide    | Eye tentacles   | `rs-gs-sway`, `-stalk`, `-tip`, `-eye`     | 6 s    | In quickly, a short stop, out slowly; the eye goes first and returns late. Stalk and tip share one timing. The far one is half a cycle later |
| Glide    | Lower tentacles | `rs-gs-feel`                               | 3 s    | Swing towards the ground                                                                                                                     |
| Hide     | Tentacles       | `rs-gs-hstalk`, `-htip`, `-heye`, `-hfeel` | 6 s    | First to go, last to return; the eye as in "glide"                                                                                           |
| Hide     | Front, tail     | `rs-gs-front`, `-tail`                     | 6 s    | Shrink along the ground towards the opening, both at the same time                                                                           |
| Hide     | Shell           | `rs-gs-sink`                               | 6 s    | Sinks with the body and turns until its opening is level, gives once, rises with the body                                                    |

## Morph design

Ten tokens: shell, bands, spiral, rim, body, its far side, skin, eye, glint and slime have colors of their own. `yellow`, `uniform` and `albino` change the
shell and the spiral and point the bands at the shell, in mono at ink. `albino` also has a whiter rim, to part it from
the pale shell. `white-body` changes the body, its far side and the skin.

## Project Structure

```text
src/mollusks/garden-snail.tsx              # metadata, palette, CSS, artwork, component
src/mollusks/garden-snail.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/garden-snail.ts   # the six further languages of the catalog
tests/mollusks/garden-snail.test.tsx       # the requirements that can be checked structurally
```
