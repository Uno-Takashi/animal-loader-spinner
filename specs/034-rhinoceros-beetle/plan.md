# Implementation Plan: Japanese rhinoceros beetle spinner

**Branch**: `034-rhinoceros-beetle` (the spec directory name; the git branch is `feature/034-rhinoceros-beetle`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a male in profile on a sloping trunk in SVG, inside the spinner core's frame (`SpinnerFrame`). The body moves as one
group; the legs are jointed and stand on fixed feet; the head turns in the body group. The wing cases and the hindwings
turn about the shoulder. This species also opens the group `insects`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-rb-`. Only `transform` and `opacity` are animated. The artwork without animation is the
rest pose of `horn-pry` and `wing-spread`; `sap-feed` has a static pose of its own.

## Constitution Check

| Principle                         | Check                                                                                       | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (034)                                                           | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. What is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                        | PASS   |
| IV. Color and Mono                | The beetle and the trunk are ink; the seam, the eye, the segments and the sap are paper     | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing: the wings fan once in 0.7 s                              | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. The new group comes with its first species, as FR-042 of the core asks     | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Drawn on level ground (the surface of the bark at y 75.5) and turned uphill by 28° in one outer group. The coordinates
below are the level ones. The drawing order is: trunk, wound, rim, far legs, far wing case, far hindwing, abdomen, near legs,
head, near hindwing, near wing case, pronotum with its horn, seam.

| Part          | Position                                                    | How it is drawn                                                                                                                                                               |
| ------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk         | x 4–101, y 75.5–86                                          | A rounded bar                                                                                                                                                                 |
| Wound         | x 54–81 on the trunk                                        | A dark patch with sap in it that spills over at the lower end. A drop swells there and runs down the trunk                                                                    |
| Rim           | Behind the whole animal                                     | The shapes of the outline a second time (the constants `FAR_LEGS` to `PRONOTUM`), 1.2 wider, in `edge`. They have the same classes and so move alike; `--rs-rb-r` widens them |
| Legs          | Near ankles at x 73, 33.5, 14; far ankles at x 60, 46, 25.5 | Thigh, shin and foot as strokes of 3.4, 2.4 and 1.4. The near feet stand on the face of the trunk, the far ones on its edge                                                   |
| Abdomen       | x 12–61, y 46–68                                            | A darker shape under the wing cases, with four short segment lines that show only when they are open                                                                          |
| Wing cases    | From the shoulder (49, 50) back to x 10                     | One dome, twice; the far one darker and slightly smaller at rest, so that it is hidden                                                                                        |
| Hindwings     | From the shoulder back to x 3, folded at x 24               | A base and a tip in a translucent amber with two veins each; the tip lies turned back over the rounded end of the base at rest, its veins hidden                              |
| Pronotum      | x 48–69, y 43–66                                            | A shape that runs out into the thoracic horn; two strokes make its fork                                                                                                       |
| Head and horn | Joint at (64, 61.5), tips at x 85–99                        | A small head and a tapering shaft in one path, two arms (3.1) and four tips (2) as strokes, an eye with a glint                                                               |

## Motion design (at 1× speed)

The legs are built from the foot up. For each pose of the body, the turn of the shin about the ankle and of the thigh about
the knee is solved so that the thigh meets the body, and stored as custom properties on the parts (`--rs-rb-d`, `-p`, `-u`,
`-f`). The keyframes of legs and body have the same times. A test computes the gap, between the keyframes too.

| Behavior    | Target            | keyframes                   | Period | Description                                                                                             |
| ----------- | ----------------- | --------------------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| Horn pry    | Body, legs        | `rs-rb-lean`, `rs-rb-leg`   | 3.2 s  | Leans 5° (4 → 21 %), slides 2.6 forward (→ 33 %), rises by 7° (→ 43 %), holds to 58 %, back at 86 %     |
| Horn pry    | Head              | `rs-rb-pry`                 | 3.2 s  | 27° down from 21 % to 33 %, 15° up at 43 % (0.32 s), settles at 49 %, back at 86 %                      |
| Sap feeding | Body, legs        | `rs-rb-press`, `rs-rb-bend` | 1.2 s  | Between the feeding pose (8.5° down) and two fifths of it                                               |
| Sap feeding | Head, brush       | `rs-rb-nod`, `rs-rb-lick`   | 1.2 s  | The head 17° to 6° down, the brush from full to half its length, swept 22° to each side on the way      |
| Sap feeding | Drop of sap       | `rs-rb-run`                 | 2.4 s  | Swells at the wound until 25 %, runs 42 down the trunk until 80 %, gone at 92 %                         |
| Sap feeding | Antenna           | `rs-rb-feel`                | 2.4 s  | Lifted once                                                                                             |
| Wing spread | Wing cases        | `rs-rb-case`, `rs-rb-far`   | 5 s    | 2 → 12 % up to 115° and 86°, seen shorter on the way because they open sideways; back from 46 % to 58 % |
| Wing spread | Hindwings         | `rs-rb-fan`, `rs-rb-fan2`   | 5 s    | Lift from 5 % to 15 %, fan by 14° until 43 %, lie on the back at 54 %; hidden once they are tucked in   |
| Wing spread | Tips of the wings | `rs-rb-unfold`              | 5 s    | Turn out from 9 % to 18 %; drawn in under the closed case from 60 % to 84 %                             |
| Wing spread | Veins of the tips | `rs-rb-veins`               | 5 s    | Appear from 14 % to 18 %, when the tip has turned out                                                   |
| Wing spread | Abdomen           | `rs-rb-pump`                | 5 s    | Three pumps between 60 % and 84 %                                                                       |
| Wing spread | Body, legs        | `rs-rb-rise`, `rs-rb-brace` | 5 s    | Rises by half of the pose of the pry while the wings are out                                            |

## Morph design

Nine tokens, more than usual: the rim keeps a dark animal visible on a dark page without making it pale, the sap and
the brush have to differ from each other and from everything else in "sap feeding", the wings are the only light part
of the animal, and the highlight makes the shell look hard.

Differences in `Palette.morphs`; no morph rules in the CSS.

## Project Structure

```text
src/insects/rhinoceros-beetle.tsx             # metadata, palette, CSS, artwork, component
src/insects/rhinoceros-beetle.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/rhinoceros-beetle.ts # the six further languages of the catalog
tests/insects/rhinoceros-beetle.test.tsx      # the requirements that can be checked structurally
```

The group: `src/core/groups.ts`, `exports` in `package.json`, `storySort` in `.storybook/preview.tsx` and the group's name in
`src/stories/messages/`. The registry is committed with this branch, because the build needs `src/insects.ts`.

## Complexity Tracking

No violations.
