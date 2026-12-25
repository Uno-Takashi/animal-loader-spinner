# Implementation Plan: Sea otter spinner

**Branch**: `043-sea-otter` (the spec directory name; the git branch is `build/043-sea-otter`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a sea otter on its back at the waterline in SVG, inside the spinner core's frame (`SpinnerFrame`). The arms are
chains of two joints that carry a shell. The roll moves what lies on the surface of the body across the visible side and
squashes it at the edges, as the projection of a turning cylinder does.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-so-`. Only `transform` and `stroke-dashoffset` are animated. The artwork without
animation has the paws folded on the chest; static rules raise the shell under `crack-shell` and hide shell and stone
under the other two. Under `back-paddle` a static rule rolls the far foot over.

## Constitution Check

| Principle                         | Check                                                                                                           | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (043)                                                                               | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. What rests on footage or is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                            | PASS   |
| IV. Color and Mono                | The animal and the water are ink; the face, the ripples and the edges of overlapping parts are paper            | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing; the strikes are slower than the real ones                                    | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                 | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: water, tail, hind feet, trunk, belly, throat, head, far arm, stone, shell, near arm, the water
again (half transparent), its edge and ripples.

| Part      | Position                                        | How it is drawn                                                                                                             |
| --------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Water     | x 2–98, y 65–82                                 | One shape with waves on top, behind the animal and again at 0.72 in front of it. In mono a third, solid one hides the depth |
| Tail      | x 74–95, y 61–71                                | An even bar with a blunt end                                                                                                |
| Hind feet | Joined at (75.4, 62) and (66, 60), tips at y 43 | One flipper with five scallops, the outer one the longest, placed twice; the far one mirrored                               |
| Trunk     | x 20–79, y 50–78                                | One long shape, the lower half under water, with a lighter belly                                                            |
| Head      | (22, 46), 31 × 29                               | A broad round shape over two small ears, with groups for the eyes and for the muzzle                                        |
| Arms      | Shoulders at (38, 58) and (43, 57.5)            | Two strokes of width 6.2 and a round paw each                                                                               |
| Stone     | x 47–64, y 47–54                                | A flat pebble                                                                                                               |
| Shell     | 13 × 10, carried by the near paw                | A closed clam with two lines                                                                                                |

## Motion design (at 1× speed)

| Behavior    | Target                | keyframes                                            | Period       | Description                                                                                                                                                                                                                                                                                                           |
| ----------- | --------------------- | ---------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crack shell | Arms and shell        | `rs-so-u1`, `-e1`, `-w1`, `-u2`, `-e2`               | 4.4 s        | Four strikes of 0.72 s: up 0.32 s, hold 0.1 s, down 0.14 s (ease-in), contact. The angles come from inverse kinematics, so that the shell stays level. At the mouth from 76 % to 90 %                                                                                                                                 |
| Crack shell | Head, whole animal    | `rs-so-bite`, `rs-so-dip`                            | 4.4 s        | Nods 2° and dips 1.3 just after each contact; bends 13° to the shell and gives way to 9° twice                                                                                                                                                                                                                        |
| Roll        | Head                  | `rs-so-lay`                                          | 5 s          | Laid back by 80° from 21 % to 35 %, raised again from 68 %                                                                                                                                                                                                                                                            |
| Roll        | Eyes, muzzle, ears    | `rs-so-mask`, `rs-so-muz`, `rs-so-ears`, `rs-so-ear` | 5 s          | Samples of one turn of the head: shift by the sine, width by the cosine. The muzzle stands out in profile. One ear crosses the head per half turn                                                                                                                                                                     |
| Roll        | Belly, arms, feet     | `rs-so-bel`, `rs-so-arms`, `rs-so-feet`              | 5 s          | The same turn, later than the head; the feet 0.12 s after the body. The feet pass through zero height and point down                                                                                                                                                                                                  |
| Roll        | Whole animal          | `rs-so-heave`                                        | 5 s          | Sinks while it turns, highest with the back up                                                                                                                                                                                                                                                                        |
| Back paddle | Hind feet             | `rs-so-kick`                                         | 1.6 s        | Around like a pedal: from upright (12°) down into the water (96°, 20 %), 6 toward the tail while spread (to 54 %), out and back above the water at a width of 0.6. The far foot does the same half a period apart; static rules move its ankle to (72, 61) and roll it over, so that its outer toe is the deepest too |
| Back paddle | Whole animal, ripples | `rs-so-surge`, `rs-so-drift`                         | 0.8 s, 3.2 s | A small surge toward the head with each push; the ripples move two dash lengths to the right                                                                                                                                                                                                                          |
| All         | Eyes; ripples         | `rs-so-blink`, `rs-so-sway`                          | cycle        | One blink at 20 %; the ripples sway where they do not drift                                                                                                                                                                                                                                                           |

## Morph design

Sixteen tokens, more than usual: the stone, the shell, its lines, the water, its edge and what hides the depth in mono
belong to the scene, and the head, muzzle, belly, far limbs and flippers each have their own natural color.

Differences in `Palette.morphs`; no morph rules in the CSS.

## Project Structure

```text
src/mammals/sea-otter.tsx            # metadata, palette, CSS, artwork, component
src/mammals/sea-otter.stories.tsx    # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/sea-otter.ts # the six further languages of the catalog
tests/mammals/sea-otter.test.tsx     # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
