# Implementation Plan: Shiba Inu spinner

**Branch**: `038-shiba-inu` (the spec directory name; the git branch is `build/038-shiba-inu`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Shiba from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). The trunk tips about the hips. Every
leg is a chain that starts at the paw, so that a paw on the ground cannot slide, and its angles are solved so that its
upper end stays in the shoulder or the hip.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-si-`. Only `transform`, `opacity` and `stroke-dashoffset` are animated. The artwork
without animation is the rest pose; "following a scent" lowers the neck with static rules.

## Constitution Check

| Principle                         | Check                                                                                                                                 | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (038)                                                                                                     | PASS   |
| II. Biological Accuracy           | The three behaviors were read about in dogs. That they were not read about in this breed, and what is stylized, is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                                  | PASS   |
| IV. Color and Mono                | The coat is ink; the pale parts, the eye and the lines are paper, inside a rim of ink                                                 | PASS   |
| V. Accessibility                  | Handled by the frame. The shake is slowed; no flashing                                                                                | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                                       | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The ground is at y 92. The drawing order is: footprints, drops, the whole dog once in the color of the rim, far legs, hem,
trunk (tail, pale underside, coat, neck, head), near legs.

| Part               | Position                                                                       | How it is drawn                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Trunk              | x 15–70, y 45–73; turns about the hips (26, 60)                                | The pale underside, and the coat over it. The border between them moves with the coat                                  |
| Neck, head         | Turn at (57, 57) and (66, 38)                                                  | Closed shapes that overlap round the joint. The pale cheek, the eye and the mouth are one group (`rs-si-face`)         |
| Ears               | Tips at (60, 12) and (76, 14)                                                  | Triangles with round tips; the far one behind the skull                                                                |
| Tail               | Root at (20, 52), curl 24 across                                               | A stroke of width 8.6 that curls in, with a pale crescent                                                              |
| Forelegs           | Ankles at (59.5, 87) and (65, 86); lower part 12, upper part 10.6              | From the paw up. The upper part has the color of the coat and no edge against the trunk                                |
| Hind legs          | Ankles at (23.5, 87) and (29.5, 86); lower part with the hock 17.6, thigh 11.6 | The same. The thigh is a wide shape with a contour in front. The far one is smaller, so that it stays behind the trunk |
| Rim (`rs-si-edge`) | 1.1 around everything                                                          | The same drawing with a stroke. Transparent in the coats that need none                                                |
| Hem (`rs-si-hem`)  | 1.7 around the near legs, under the trunk                                      | Parts near and far legs in mono                                                                                        |
| Black tips         | Rows on the tail, trunk, neck, head and thigh                                  | Dashed strokes                                                                                                         |
| Footprints         | y 93.6 and 96.6                                                                | Two dashed lines, heel and sole                                                                                        |
| Drops              | Eight, behind the dog                                                          | Circles of radius 1.9                                                                                                  |

## Motion design (at 1× speed)

| Behavior          | Target                             | keyframes                                                | Period  | Description                                                                                                                 |
| ----------------- | ---------------------------------- | -------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------- |
| Play bow          | Trunk                              | `rs-si-bow`                                              | 3 s     | Up 2° at 13 %, down to 33° at 31 %, two bounces of 3° until 62 %, up at 84 %                                                |
| Play bow          | Neck, tail                         | `rs-si-nape`, `rs-si-sway`                               | 3 s     | The neck gives back about 30°, so that the head stays level; the curl sways with the bounces                                |
| Play bow          | Forepaws                           | `rs-si-step`                                             | 3 s     | A hop of 8.5 ahead from 15 % to 24 %, back from 79 % to 88 %                                                                |
| Play bow          | Lower and upper foreleg            | `rs-si-fore`, `rs-si-arm`                                | 3 s     | Solved for the shoulder at each stop. The elbow is on the ground from 31 % to 62 %                                          |
| Shaking off       | Head; face and coat; ears and tail | `rs-si-roll`, `rs-si-skin`, `rs-si-flap`                 | 3.6 s   | Nine swings of 0.43 s a pair, from 14 % to 74 %. The ears start 0.06 s, the coat 0.15 s and the tail 0.4 s after the head   |
| Shaking off       | Eye, drops                         | `rs-si-squint`, `rs-si-fly`                              | 3.6 s   | The eye narrows. Five bursts from the head to the rump: the first with the head, the others 0.15, 0.4, 0.7 and 1 s after it |
| Following a scent | Paws                               | `rs-si-walk`                                             | 1.3 s   | On the ground for 66 % (14.4 back), then lifted and swung ahead. A quarter of the period between two legs                   |
| Following a scent | Legs                               | `rs-si-shin`, `rs-si-elbow`, `rs-si-hock`, `rs-si-thigh` | 1.3 s   | Solved for the shoulder and the hip                                                                                         |
| Following a scent | Footprints                         | `rs-si-ground`                                           | 2.6 s   | 43.64 in 2.6 s, the speed of a paw on the ground                                                                            |
| Following a scent | Head                               | `rs-si-sniff`                                            | 0.325 s | 3° up and down                                                                                                              |

## Morph design

Fourteen tokens, more than usual. The coats differ in which part is tan (`leg`, `tan`), the sesame needs its tips, the rim
is there for two coats only, and the eye and the nose are separate because mono cuts out one and not the other. `water` and
`trail` belong to one behavior each.

Differences in `Palette.morphs`; one morph rule in the CSS, a rim around the eye of the black and tan, which would
disappear otherwise.

## Project Structure

```text
src/mammals/shiba-inu.tsx             # metadata, palette, CSS, artwork, component
src/mammals/shiba-inu.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/shiba-inu.ts # the six further languages of the catalog
tests/mammals/shiba-inu.test.tsx      # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
