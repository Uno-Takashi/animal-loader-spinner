# Implementation Plan: Axolotl spinner

**Branch**: `032-axolotl` (the spec directory name; the git branch is `feature/032-axolotl`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an axolotl from the front in SVG, inside the spinner core's frame (`SpinnerFrame`). The six gills are one drawing
placed six times behind the head; a flick turns them inward and shortens them, the lower ones more. In the second behavior the mouth opens
and the throat drops. This species also opens the group `amphibians`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ax-`. Only `transform` and `opacity` are animated. The artwork without animation is
the rest pose of both behaviors.

## Constitution Check

| Principle                         | Check                                                                                                        | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------ |
| I. Spec-First                     | There is a per-species spec (032)                                                                            | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species. What rests on one video or is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                         | PASS   |
| IV. Color and Mono                | The body and the gills are ink; the eyes, the mouth and the lines are paper                                  | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                            | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. The new group comes with its first species, as FR-042 of the core asks                      | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: gills, trunk, forelimbs, throat, head, speckles, eyes, lips, mouth.

| Part           | Position                                                                             | How it is drawn                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Gills          | Joined at (30, 45), (25, 51), (25, 58) and mirrored; turned 22°, 56° and 90° outward | A stalk of length 26 and four pairs of filaments, drawn upward from (0, 0). The lowest is drawn at 0.76                                 |
| Trunk          | (50, 73), 38 × 27                                                                    | An ellipse under the head                                                                                                               |
| Forelimbs      | From (35, 73) and (65, 73) to (25, 81) and (75, 81)                                  | Strokes of width 6.5, with four toes of width 2.6                                                                                       |
| Throat         | Down to y 75.5; fold x 36–64                                                         | A shape in the body color behind the head, and an open line on it that ends inside the trunk, so that the silhouette stays in one piece |
| Head           | x 20–80, y 34–73.5                                                                   | One broad shape                                                                                                                         |
| Speckles       | Six on the forehead                                                                  | In the body color unless the morph has them                                                                                             |
| Eyes           | (30, 53) and (70, 53)                                                                | A pupil of radius 2.7 with the iris as its stroke                                                                                       |
| Lips and mouth | x 34–66 at y 60, down to y 71.6                                                      | A curve; a rounded shape with the same corners, squashed flat (`scaleY(0)`) at rest                                                     |

## Motion design (at 1× speed)

| Behavior        | Target           | keyframes                            | Period | Description                                                                                                                                                |
| --------------- | ---------------- | ------------------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gill flick      | Gills, by height | `rs-ax-up`, `rs-ax-mid`, `rs-ax-low` | 5 s    | From 10 % to 15 % (0.25 s) turned inward 20°, 26° and 34° and shortened to 0.86, 0.5 and 0.3; back at 40 % (1.25 s). Again from 52 % to 57 %, back at 82 % |
| Suction feeding | Mouth            | `rs-ax-gape`                         | 3 s    | Opens from 30 % to 37 %, stays open to 46 %, closed at 56 %                                                                                                |
| Suction feeding | Lips             | `rs-ax-part`                         | 3 s    | Turned over (`scaleY` 1 to −0.95) in step with the mouth: the lip becomes its upper edge                                                                   |
| Suction feeding | Throat           | `rs-ax-drop`                         | 3 s    | Starts at 33 %, 5 down from 49 % to 54 %, after the mouth has started to close; back at 80 %                                                               |

## Morph design

Seven tokens, one more than usual: the iris shines in some morphs only, and the lips and the fold of the throat need an
edge against the body, so neither can share a token.

Differences in `Palette.morphs`; no morph rules in the CSS. The speckles are `var(--rs-body)` where there are none, and
the iris is `var(--rs-eye)` where it does not shine.

## Project Structure

```text
src/amphibians/axolotl.tsx          # metadata, palette, CSS, artwork, component
src/amphibians/axolotl.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/axolotl.ts # the six further languages of the catalog
tests/amphibians/axolotl.test.tsx   # the requirements that can be checked structurally
```

The group: `src/core/groups.ts`, `exports` in `package.json`, `storySort` in `.storybook/preview.tsx` and the group's name in
`src/stories/messages/`. The registry is committed with this branch, because the build needs `src/amphibians.ts`.

## Complexity Tracking

No violations.
