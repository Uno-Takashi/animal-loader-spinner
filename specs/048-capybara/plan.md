# Implementation Plan: Capybara spinner

**Branch**: `048-capybara` (the spec directory name; the git branch is `feature/048-capybara`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a capybara from the side in SVG, inside the spinner core's frame (`SpinnerFrame`), in a slab of water that is drawn
twice: behind the animal, and half transparent in front of it. Whatever is below the surface is dimmed by that alone, wherever
the animal moves. In the bath the slab is lower and the eyes close; in the swim the legs paddle; in the third behavior the whole
animal goes down and up.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-cb-`. Only `transform`, `opacity` and `stroke-dashoffset` are animated. The rest poses
differ per behavior and are static rules, so that they hold under reduced motion.

## Constitution Check

| Principle                         | Check                                                                                           | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (048)                                                               | PASS   |
| II. Biological Accuracy           | The three behaviors were read about in this species. What is stylized is listed in the spec     | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                            | PASS   |
| IV. Color and Mono                | The animal and the water are ink; the face, the surface and the edges under the water are paper | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                               | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                 | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: water, streaks in it, animal (far legs, near legs, edges, trunk, head), yuzu, half-transparent water,
surface, waves, ripples and steam.

| Part    | Position                                         | How it is drawn                                                                                                                                                                  |
| ------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Water   | x 3–97, y 32–96; in the bath squashed to y 58–96 | One slab with round lower corners, drawn behind the animal and again in front of it at an opacity of 0.5 (not in mono)                                                           |
| Surface | y 32 (58 in the bath)                            | A light line across the slab. In mono it parts the animal above from the water                                                                                                   |
| Trunk   | x 7–74, y 32–79                                  | One barrel that rises to the neck; five short dark hairs on the back                                                                                                             |
| Head    | x 50–88.6, y 28–58                               | A box with rounded corners, a dark front, the nostril in its upper corner, a short mouth                                                                                         |
| Eye     | (66, 36.6), radius 3.1                           | A dark circle with a glint. A lid in the body color with a rounded lower edge, above the eye at rest                                                                             |
| Ears    | Near (54, 23–34), far (62, 23–30)                | Rounded shapes at the back corner of the head                                                                                                                                    |
| Legs    | Shoulder (61, 70), hip (22, 68)                  | Thick strokes in chains of three joints; toes as thinner strokes, four in front and three behind. The far pair is the same drawing, moved by (6, −1), and shown in the swim only |
| Edges   | Around trunk, head, ears and legs                | Strokes under the parts themselves, transparent in color and paper in mono, so that no line runs through a joint                                                                 |
| Yuzu    | (26, 58) and (91.8, 57.7), radius 5.4 and 3.9    | Circles with a leaf, half in the water. In mono cut out of the ink, with an ink outline                                                                                          |

The trunk goes under the surface line from side to side in mono. That line is the water's surface and not a marking: the
head and the back above it, and the slab below it, each stay in one piece.

## Motion design (at 1× speed)

| Behavior | Target            | keyframes                                                   | Period                        | Description                                                                                                                                                                                                        |
| -------- | ----------------- | ----------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Soak     | Eye, glint, lid   | `rs-cb-wink`, `rs-cb-glint`, `rs-cb-lid`                    | 6 s                           | The eye narrows from 14 % to a slit at 33 %; from 30 % to 42 % the lid comes over the slit and leaves a thin curve of it, the closed eye. The same backward from 78 % to 95 %. The glint goes first and comes last |
| Soak     | Ear               | `rs-cb-ear`                                                 | 6 s                           | Turns back by 34° with the eyes; a short twitch at 94 %                                                                                                                                                            |
| Soak     | Head              | `rs-cb-sink`                                                | 6 s                           | Six units down from 16 % to 44 %, up again from 76 % to 96 %                                                                                                                                                       |
| Soak     | Ripples           | `rs-cb-ring`                                                | 6 s                           | Two streaks spread under the chin from 34 % on, when it has reached the water                                                                                                                                      |
| Soak     | Body, yuzu, steam | `rs-cb-breath`, `rs-cb-float`, `rs-cb-drift`, `rs-cb-steam` | 3 s; the yuzu at the chin 6 s | A rise of one unit; one yuzu bobs, the other rides on the ripples, up and down only; two wisps half a period apart                                                                                                 |
| Swim     | Foreleg           | `rs-cb-row`, `rs-cb-elbow`, `rs-cb-ankle`                   | 1.2 s                         | Sweeps back stretched for half the period, comes forward with the elbow folded                                                                                                                                     |
| Swim     | Hind leg          | `rs-cb-kick`, `rs-cb-knee`, `rs-cb-ankle`                   | 1.2 s                         | The same, with the knee folding backward. Near foreleg and far hind leg are half a period ahead of the other two                                                                                                   |
| Swim     | Whole animal      | `rs-cb-bob`                                                 | 2.4 s                         | Bobs by 1.8 units, tilted 3° nose up, the head 5° more                                                                                                                                                             |
| Swim     | Waves, streaks    | `rs-cb-wake`, `rs-cb-flow`                                  | 2.4 s                         | Two waves run from the shoulder backward along the surface, never over the face, streaks run backward in the water                                                                                                 |
| Peek     | Whole animal      | `rs-cb-rise`                                                | 5 s                           | Ten and a half units up from 6 % to 30 %, out until 76 %, down at 98 %. The ears are out all the time                                                                                                              |
| Peek     | Legs              | `rs-cb-reach`, `rs-cb-hang`                                 | 5 s                           | Tucked under the body while it is down, hanging and moving a little while it is up                                                                                                                                 |
| Peek     | Ear, waves        | `rs-cb-listen`, `rs-cb-left`, `rs-cb-right`                 | 5 s                           | The ear turns back once at 50–58 %; a wave runs backward from the neck, a small one stays in front of the muzzle                                                                                                   |

## Palette

Thirteen tokens, more than usual: the water, its surface, the yuzu, their leaves and the steam each belong to the scene and
not to the animal, the edge and the outline of the yuzu exist for mono only, and the glint has to be ink in mono where the eye is cut out.

## Project Structure

```text
src/mammals/capybara.tsx              # metadata, palette, CSS, artwork, component
src/mammals/capybara.stories.tsx      # Playground, Mono, Showcase, Behaviors
src/stories/translations/capybara.ts  # the six further languages of the catalog
tests/mammals/capybara.test.tsx       # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
