# Implementation Plan: Red kangaroo spinner

**Branch**: `047-red-kangaroo` (the spec directory name; the git branch is `feature/047-red-kangaroo`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a red kangaroo from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). One jointed figure stands on its feet and tail
and is posed by three sets of keyframes: hop, tail walk and forearm lick. The poses were solved so that what is on the ground stays on it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-rk-`. Only `transform` and `stroke-dashoffset` are animated. The artwork without animation is the rest
pose of every behavior. The limit is 5 kB compressed; the keyframes take about half of it.

## Constitution Check

| Principle                         | Check                                                                                                            | Result |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (047)                                                                                | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. What rests on pictures or is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                             | PASS   |
| IV. Color and Mono                | The body is ink; the stripe, the eye, the ear, the edge of the thigh and the line under the foot are paper       | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                  | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The figure is drawn standing, in a group scaled to 0.89. The ground is in the same group, so that its speed and the speed of a foot are the
same number. The drawing order is: ground, far leg, far arm, tail, trunk, neck, head, near arm, near leg. Coordinates are those before the scaling.

| Part          | Position                                                                       | How it is drawn                                                                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk         | Hip (43, 62), shoulder (57, 38)                                                | One pear shape, with the pale underside on it                                                                                                                                                                                                       |
| Neck and head | Joints at (57, 38) and (63, 26); muzzle to x 84                                | Two shapes that overlap at the joints. White stripe from (73, 29) up to (60, 21), 1.8 clear of the eye                                                                                                                                              |
| Ears          | From (60, 20) and (66, 19) up to y 4                                           | The near one turns by itself                                                                                                                                                                                                                        |
| Tail          | Root at (39, 69)                                                               | One tapered piece, eight times, each 0.86 of the one before, turned at every joint                                                                                                                                                                  |
| Arms          | Shoulder (60, 43), elbow (57.5, 52), wrist (65, 60)                            | Two tapered pieces and a paw with five fingers. The far arm is the same drawing                                                                                                                                                                     |
| Hind legs     | Ball of the foot (56, 91), ankle (42.5, 86.4), knee (54.5, 71.7), hip (43, 62) | Nested from the ground up: toes, foot, shank, thigh. Foot and shank are whitish, the thigh lies over the knee. In mono a line under the near foot, shorter than the foot, parts it from the tail. The far leg is the same drawing, 4.4 to the right |
| Ground        | y 94.3                                                                         | A dashed line with a pattern of 38                                                                                                                                                                                                                  |

## Motion design (at 1× speed)

A leg is posed from the toes up, so that a planted foot has exactly the speed of the ground, and what is rounded in the angles ends at the
hip, hidden in the trunk. The angles of the joints follow from the position of the hip and of the foot; each joint is solved from the rounded values of the one before it.

| Behavior     | Target            | Period | Description                                                                                                                                                                                                                  |
| ------------ | ----------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hop          | Ground            | 2.2 s  | Two hops of 76                                                                                                                                                                                                               |
| Hop          | Body, up and down | 1.1 s  | On the ground until 30 %: down 7.6 and up again, lowest at 15 %. In the air: up 14 until 65 %, then down                                                                                                                     |
| Hop          | Hind legs         | 1.1 s  | Planted until 20 %, then the heel, the ball and last the toes leave (30 %). The foot turns over from 26 % to 45 %; farthest behind at 48 %, with the ankle bent by 20° to 75°; ahead of the hip from 69 %, set down at 100 % |
| Hop          | Trunk, neck, arms | 1.1 s  | Trunk 33° forward of the rest pose, 4° more on landing; the neck against it. The arms swing 22°                                                                                                                              |
| Hop          | Tail              | 1.1 s  | Lowest at 12 %, highest at 60 %; the outer joints follow 0.07 s and 0.13 s later                                                                                                                                             |
| Tail walk    | Ground            | 2 s    | One stride of 38                                                                                                                                                                                                             |
| Tail walk    | Arms              | 2 s    | On the ground from 0 % to 62 %, then lifted and swung forward                                                                                                                                                                |
| Tail walk    | Tail              | 2 s    | Bent into a J, with the bend on the ground from 27 % to 70 %                                                                                                                                                                 |
| Tail walk    | Hind legs         | 2 s    | In the air from 27 % to 55 %, on the ground until 127 %                                                                                                                                                                      |
| Tail walk    | Trunk, head       | 2 s    | Trunk nearly level, highest while the legs swing; the head low                                                                                                                                                               |
| Forearm lick | Near ear          | 5 s    | Turned back at 8–11 %                                                                                                                                                                                                        |
| Forearm lick | Near arm          | 5 s    | Lifted from 14 % to 30 %, held until 72 %, back at 90 %                                                                                                                                                                      |
| Forearm lick | Neck and head     | 5 s    | Down to the elbow at 30 %, then along the forearm to the wrist and back, three times, until 72 %                                                                                                                             |
| Forearm lick | Tongue            | 5 s    | Out from 33 % to 70 %                                                                                                                                                                                                        |

## Morph design

Thirteen tokens, more than usual: the parts of the face that identify the species (stripe, dark nose) cannot share a color with the body or the
underside, the whitish lower legs have to be darker than the underside to hold on a white page, the far limbs need colors of their own to be told apart from the near ones, the line under the foot is transparent in color and paper in mono, and tongue and ground are not parts of the coat.

The difference of `blue-grey` is in `Palette.morphs`; no morph rules in the CSS.

## Project Structure

```text
src/mammals/red-kangaroo.tsx              # metadata, palette, CSS, artwork, component
src/mammals/red-kangaroo.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/red-kangaroo.ts  # the six further languages of the catalog
tests/mammals/red-kangaroo.test.tsx       # the requirements that can be checked structurally
```

The tests work out the pose at any time from the artwork and the CSS, and check that planted feet move with the ground.

## Complexity Tracking

No violations.
