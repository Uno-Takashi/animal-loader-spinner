# Implementation Plan: Spotted garden eel spinner

**Branch**: `036-garden-eel` (the spec directory name; the git branch is `feature/036-garden-eel`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw three garden eels from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). A body is a chain of short
pieces, each standing on the one below, so that it can bend anywhere and slide down as a whole behind the front edge of
its hole. The three eels share one chain; the taller ones stand on more pieces. This species also opens the group `fishes`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ge-`. Only `transform` and `opacity` are animated. The artwork without animation is
the rest pose of all three behaviors.

## Constitution Check

| Principle                         | Check                                                                                       | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (036)                                                           | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. What is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                        | PASS   |
| IV. Color and Mono                | The bodies and the sand are ink; the spots, the eye ring, the mouth and the holes are paper | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                           | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. The new group comes with its first species, as FR-042 of the core asks     | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: back of the sand, holes, eels (cut off at y 88 by an inner `svg`), plankton, front of the sand, grains.

| Part             | Position                                                                                       | How it is drawn                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Sand             | x 2–98, y 78.5–94                                                                              | A flat ellipse in two parts. The front one has the front half of each hole cut out of its upper edge and covers what is in the sand |
| Holes            | (29, 83.5), (57.5, 83.5), (87, 83.5)                                                           | Ellipses                                                                                                                            |
| Eels             | Bases at x 29, 57.5 and 87; scale 0.92, 0.92 and 0.85                                          | Chains of 11, 15 and 9 pieces, each a stroke of width 11 and length 5.5 with round ends                                             |
| Groups of pieces | From the sand up: `k1` (0, 2 or 6 pieces), `k2` (3), `k3` (3), `k4` (2), `k5` (1 and the head) | Turned 0.3°, 1°, 4°, 12° and 11° to the left per piece at rest: 60° at the head                                                     |
| Head             | On the last piece                                                                              | A rounded end; the jaw is a part of its own over the inside of the mouth, with the line of the mouth on its edge                    |
| Eye              | Behind the mouth                                                                               | A pupil on a gold ring                                                                                                              |
| Small dots       | Three rows on each piece                                                                       | Strokes with dashes of length 0 and round ends. Beside a big spot some are left out                                                 |
| Big spots        | On the upper `k4` and the upper `k2` piece                                                     | Ellipses that do not reach the edges                                                                                                |
| Plankton         | Hidden at rest                                                                                 | Three circles in front of the eels, and one in each head between the inside of the mouth and the jaw, used in the tallest           |

A piece is painted, then the pieces above it, then its own pattern: otherwise the round end of the next piece would cover
the pattern.

## Motion design (at 1× speed)

| Behavior | Target                                | keyframes                              | Period | Description                                                                                                                                                                                                                                                         |
| -------- | ------------------------------------- | -------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retreat  | Each eel                              | `rs-ge-down1` to `rs-ge-down3`         | 6 s    | One timeline for all, 1.1 s later for the tallest and 2.1 s later for the shortest (negative delays), so that one always stands out of the sand. Down in 6 % (0.36 s) from 6 %. Up from 22 % in two steps: the head (6.5 %), a stop (6.5 %), the rest (22 %, 1.3 s) |
| Retreat  | Groups of pieces                      | `rs-ge-r1` to `rs-ge-r5`               | 6 s    | With the delay of their eel. A slight sway while it stands; straight before they reach the hole; the head nods while it looks out; the bend comes back from the tip down as the body leaves the hole                                                                |
| Feed     | Groups of pieces                      | `rs-ge-f1` to `rs-ge-f5`               | 6 s    | One sine each, later the higher the group (up to 1.8 s), so that the bend travels up. The middle eel leads by 0.4 s, the shortest follows by 0.2 s                                                                                                                  |
| Feed     | Further joints and jaw of the tallest | `rs-ge-j1`, `rs-ge-j2`, `rs-ge-snap`   | 6 s    | Lunges at 30 % and 70 %: three joints lean 5.5° forward and two raise the head by 6.5° in 0.18 s; back in 0.42 s. The jaw opens 40° in 0.15 s, stays open for 0.12 s and closes in 0.15 s                                                                           |
| Feed     | Plankton                              | `rs-ge-p1` to `rs-ge-p3`, `rs-ge-bite` | 6 s    | Two drift into the open mouth, one passes above. At the height of the lunge a grain in the head, under the jaw, takes the place of the drifting one at the same point; it slides toward the hinge as the jaw closes, and is taken away behind the closed jaw        |
| Brace    | Each eel                              | `rs-ge-sink1` to `rs-ge-sink3`         | 6 s    | Down to about 60 % of the height from 8 % to 38 %, hold to 60 %, up at 96 %                                                                                                                                                                                         |
| Brace    | Groups of pieces                      | `rs-ge-b1` to `rs-ge-b5`               | 6 s    | The bend grows from 60° to about 82°, trembles once while it holds, and goes back                                                                                                                                                                                   |
| Brace    | Plankton                              | `rs-ge-c1` to `rs-ge-c3`               | 6 s    | Rushes past above the eels, four times as fast as in "feed"                                                                                                                                                                                                         |

## Morph design

Nine tokens, more than usual: the sand, the holes and the plankton are not parts of the animal, and the juvenile keeps the
line of the mouth although its spots take the color of the body.

`juvenile` is a difference in `Palette.morphs`: a dark body and `spot: var(--rs-body)`; no morph rules in the CSS.

## Project Structure

```text
src/fishes/garden-eel.tsx              # metadata, palette, CSS, artwork, component
src/fishes/garden-eel.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/garden-eel.ts # the six further languages of the catalog
tests/fishes/garden-eel.test.tsx       # the requirements that can be checked from the structure and the poses
```

The group: `src/core/groups.ts`, `exports` in `package.json`, `storySort` in `.storybook/preview.tsx` and the group's name in
`src/stories/messages/`. The registry is committed with this branch, because the build needs `src/fishes.ts`.

## Complexity Tracking

No violations.
