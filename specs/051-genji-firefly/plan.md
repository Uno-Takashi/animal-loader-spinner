# Implementation Plan: Genji firefly spinner

**Branch**: `051-genji-firefly` (the spec directory name; the git branch is `feature/051-genji-firefly`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a firefly from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). It is drawn lying level; one group
turns it steeply for the flight or lays it on a leaf, and the wing cases turn about their hinge. The light is a set of three
discs that grow and appear with one curve, while the lantern changes color with the same curve.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gf-`. Only `transform`, `opacity` and `fill` are animated. The poses of the three behaviors are
static rules, so that they hold under reduced motion.

## Constitution Check

| Principle                         | Check                                                                                         | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (051)                                                             | PASS   |
| II. Biological Accuracy           | All behaviors were read about in this species. What is stylized is listed in the spec         | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                          | PASS   |
| IV. Color and Mono                | The light is a growing shape, so it can be seen in mono too                                   | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing: one swell in 4 seconds, 0.88 seconds to come and 1.4 to go | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                               | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The insect is drawn level, head to the right, and placed by `rs-gf-bug`: turned −55° and drawn at 0.92 in flight, turned 8°
and drawn at 0.9 on the leaf. The drawing order is: leaf, light, rim, far wing, far wing case, legs, antennae, abdomen,
breast, head, thorax, lantern, pink, eye, near wing, near wing case. Positions are those of the level drawing.

| Part            | Position                       | How it is drawn                                                                                                                                                                                  |
| --------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Rim             | Behind everything              | The legs, antennae, body and wing cases once more in a lighter gray, 1.4 wider                                                                                                                   |
| Abdomen         | x 13.5–50                      | Two shapes. The last one turns a further 8° in flight, so that the lantern hangs flatter, and 8° the other way on the leaf (the whole abdomen another 4°), so that it shows below the wing cases |
| Lantern         | x 14.8–29, below y 49          | Two plates with a gap between them, and the dark back above them. The female has one of her own, longer and lower, which shows below the closed wing cases                                       |
| Thorax          | (69, 48)                       | A dark shape with a pink one inside; the line of the back enters the pink from above and widens                                                                                                  |
| Head            | (78, 49)                       | Partly under the thorax, with a round eye of radius 3.1                                                                                                                                          |
| Antennae        | From (81, 47), about 18 long   | Curved strokes                                                                                                                                                                                   |
| Wing cases      | Hinge (61, 45), 52 long        | One shape. Turned 100° and 116° in flight                                                                                                                                                        |
| Hindwings       | Hinge (57, 46), 56 long        | A broad translucent shape with three veins and a thin edge in the color of the lines, which keeps it visible over the black body and in mono                                                     |
| Legs            | Under the breast               | Two sets of strokes: three bent ones in flight, six on the leaf                                                                                                                                  |
| Light           | (21, 53), radius 23, 17 and 11 | Three discs, the inner one the strongest. On the leaf 8 lower and at 0.85, so that they lie under the belly, with a lit patch (`rs-gf-lit`) on the leaf                                          |
| Leaf            | y 66–92                        | One shape with a stem and veins that end inside it                                                                                                                                               |
| The other males | Four, at 0.24–0.36             | The same parts without legs, antennae and eye, in the lighter gray of the rim                                                                                                                    |

## Motion design (at 1× speed)

| Behavior       | Target          | keyframes                   | Period | Description                                                                                                                                                                                                                 |
| -------------- | --------------- | --------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Glow, together | Light           | `rs-gf-swell`               | 4 s    | From 0.3 to full size and from clear to visible between 20 % and 42 %; back between 50 % and 85 %                                                                                                                           |
| Glow, together | Lantern         | `rs-gf-lamp`                | 4 s    | From ivory to yellow-green at the same times                                                                                                                                                                                |
| Glow, together | Whole animal    | `rs-gf-hover`               | 4 s    | Drifts up 3 and to the side 1, and back                                                                                                                                                                                     |
| Glow, together | Hindwings       | `rs-gf-beat`, `rs-gf-beat2` | 1 s    | One sweep of about 175° about the hinge: up behind the wing cases, past the abdomen at half the width and 0.7 of the length, down below the breast, and back. Eased only at the two ends, so that it does not stop half way |
| Together       | The other males | the same, delayed           |        | The light and the lantern by 0.03 to 0.1 s, the wings by 0.15 to 0.8 s                                                                                                                                                      |
| On a leaf      | Light, lantern  | `rs-gf-pulse`, `rs-gf-dim`  | 6 s    | Comes between 25 % and 40 %, goes between 46 % and 70 %                                                                                                                                                                     |
| On a leaf      | Antennae        | `rs-gf-feel`, `rs-gf-feel2` | 6 s    | One turns 20° between 4 % and 24 %, the other −22° between 72 % and 94 %                                                                                                                                                    |

## Morph design

One morph. Eleven tokens, more than usual: the light, the lit and the dark lantern are three states of one part; the rim is
needed because the animal is black; the leaf and its veins belong to one behavior.

## Project Structure

```text
src/insects/genji-firefly.tsx             # metadata, palette, CSS, artwork, component
src/insects/genji-firefly.stories.tsx     # Playground, Mono, Showcase, Behaviors
src/stories/translations/genji-firefly.ts # the six further languages of the catalog
tests/insects/genji-firefly.test.tsx      # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
