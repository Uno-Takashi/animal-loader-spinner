# Implementation Plan: Red runner cockroach spinner

**Branch**: `052-red-runner-roach` (the spec directory name; the git branch is `feature/052-red-runner-roach`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a cockroach from above in SVG, inside the spinner core's frame (`SpinnerFrame`). In "walking around" the whole
animal is carried round the center of the frame, and each foot on the ground is turned back about the same center at the
same speed, so that it stands still. In "antenna search" it stands at full size and the antennae sweep.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-rr-`. Only `transform` is animated. The artwork without animation is the rest pose of
both behaviors: full size, in the middle, head up.

## Constitution Check

| Principle                         | Check                                                                                                         | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (052)                                                                             | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species. What rests on a relative or is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                          | PASS   |
| IV. Color and Mono                | The animal is ink; the eyes, the stripes, the veins and the segments are paper                                | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing, no sudden dart                                                             | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                               | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Head up, the midline at x 50. The drawing order is: legs, antennae, head, wings or abdomen, wing stubs or plates of the
thorax, shield. The right legs and the right antenna are the left ones mirrored.

| Part                    | Position                                                                                   | How it is drawn                                                                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Legs                    | Joined under the thorax at y 47, 55 and 63; ankles at (27.8, 27.6), (21.4, 65), (26, 85.6) | Foot with two claws, shin with two or three spines, thigh: strokes of 1.9, 2.7 and 3.8. The thigh reaches 4 units further in than its joint, under the body |
| Antennae                | From (46.8, 38) to (25.6, 8)                                                               | Two curved strokes of 2.1 in one line; the outer one is nested in the inner one                                                                             |
| Head                    | x 44–56, y 36–46                                                                           | A narrow cap, 0.57 as wide as the shield, of which 4.8 show in front of it. The eyes are leaf-shaped, on the outer front corners, inside the outline        |
| Shield                  | y 40–54                                                                                    | A rounded trapezoid; 0.94 as wide on the male, with a pale line inside each side edge                                                                       |
| Wings (male)            | x 39–61, y 50–94                                                                           | One shape for both, with a seam, three veins and the two stripes                                                                                            |
| Abdomen (female, nymph) | x 36–64, y 54–92                                                                           | An oval with four segment lines and two cerci                                                                                                               |
| Wing stubs (female)     | y 50–65                                                                                    | Two lobes with the stripes                                                                                                                                  |
| Plates (nymph)          | y 49–67                                                                                    | Two plates in the color of the shield                                                                                                                       |

## Motion design (at 1× speed)

| Behavior       | Target              | keyframes                                   | Period | Description                                                                                                                                                                                                          |
| -------------- | ------------------- | ------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Walking around | The animal          | `rs-rr-round`                               | 6 s    | Drawn at 0.78; the point (50, 52) runs clockwise on a circle of radius 16, at an even speed. The larger the animal, the smaller the circle that fits: this is the balance between being seen at 16 px and travelling |
| Walking around | Feet                | `rs-rr-step`                                | 0.4 s  | To 55 %: turned from +6.6° to −6.6° about the center of the circle, which undoes the way of the body. Then forward through the air, about 2 units further out                                                        |
| Walking around | Shins, thighs       | `rs-rr-shin`, `rs-rr-thigh`                 | 0.4 s  | The angles that keep the upper end of the leg under the body, for four poses of the step                                                                                                                             |
| Walking around | Second set of three | delay                                       | 0.2 s  | Left middle, right front and right hind leg, half a step apart from the others                                                                                                                                       |
| Walking around | Body                | `rs-rr-sway`                                | 0.4 s  | ±1.3° with the two sets                                                                                                                                                                                              |
| Walking around | Antennae            | `rs-rr-feel`, `rs-rr-trail`                 | 1.2 s  | ±5°, the outer one bent 20° toward the inside of the curve; the outer half follows a little later                                                                                                                    |
| Antenna search | Antennae            | `rs-rr-search`, `rs-rr-whip`                | 3.6 s  | Three uneven sweeps, up to 16° outward and 13° inward; the right one 1.1 s after the left one, the outer half 0.1 s later                                                                                            |
| Antenna search | Head                | `rs-rr-look`                                | 3.6 s  | Turns up to 4° toward the antenna that reaches out                                                                                                                                                                   |
| Antenna search | Body and legs       | `rs-rr-lean`, `rs-rr-shin2`, `rs-rr-thigh2` | 3.6 s  | 2.6 forward over the feet from 58 % to 72 %, and back                                                                                                                                                                |

The angles of the legs are custom properties, one set for each of the six legs, because on a circle the outer legs take
longer strides than the inner ones. They were solved for the lengths of thigh and shin; between the poses the joint with the body
stays within 1.1 units of its place, out of sight under the body. The place of each foot was chosen so that
the legs of one side keep clear of each other: the outer front and hind feet stand a little in, the outer middle one further forward. A change of the radius, the scale, the share of the step
on the ground or the lean needs new angles.

## Morph design

Eight tokens, two more than usual: the pale stripe of the wings is what tells the female from another species, and the
rim keeps the dark morphs visible on a dark page.

The colors are in `Palette.morphs`. Which parts of the body are shown is set by static rules under `rs-rr-m-<morph>`
(core FR-027). No motion touches those parts; it is on the groups around them.

## Project Structure

```text
src/insects/red-runner-roach.tsx          # metadata, palette, CSS, artwork, component
src/insects/red-runner-roach.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/red-runner-roach.ts # the six further languages of the catalog
tests/insects/red-runner-roach.test.tsx   # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
