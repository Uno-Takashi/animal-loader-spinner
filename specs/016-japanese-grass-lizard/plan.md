# Implementation Plan: Japanese grass lizard spinner

**Branch**: `016-japanese-grass-lizard` (the spec directory name; the git branch is `feature/016-japanese-grass-lizard`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Japanese grass lizard seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The head, the torso and the very long tail lie along one circle (center (50, 50), radius
32); the tail takes up about 70 % of the length along that circle. There are three behaviors: dash (the
default: the whole lizard goes round the center in two dashes with a pause after each, stepping in diagonal
pairs; 4 seconds), bask (the torso and the flanks are scaled across their width and the limbs turn outward;
6 seconds) and tongue flick (the head turns to each side and the tongue comes out twice; 4 seconds). There is
one morph, the wild type.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-gl-`. In each behavior the period of every motion is a divisor of that behavior's cycle, so that nothing
jumps at the seam. The artwork without animation is the rest pose (torso not flattened, limbs in place,
tongue in, on the circle at its starting place).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                              | Result |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (016). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                            | PASS   |
| II. Biological Accuracy           | Dashing and freezing, basking with the body flattened, and the tongue flick become the motion. The tail is two thirds or more of the length; the scales are matte with keel rows; the toes are thin lines. No gloss, no blue tail, no toe pads, no prey, no grass. Points not confirmed in the primary literature are listed in the spec's Sources | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                    | PASS   |
| IV. Color and Mono                | Palette tokens (body, band, keel, eye, tongue). In mono the body, the bands and the tongue are ink, and the keels and the eyes are paper. Only the wild type                                                                                                                                                                                       | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the tongue is a thin line that is out for 0.28 seconds at a time)                                                                                                                                                                                                                                               | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                     | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, along a circle of radius 32 round (50, 50))

Angles are measured round the center, 0° to the right and 90° downward (the SVG's y axis points down). The
lizard faces clockwise on screen.

| Part   | Position                                                                                                                | How it is drawn                                                                                                                                                                                                                                                                    |
| ------ | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head   | 165°–195° on the circle (snout at (19, 41.7))                                                                           | A filled shape with a pointed snout, widest (8.3) at the temples. A dark band along each side (two polylines) and two round eyes (radius 1.25), one outside and one inside the circle                                                                                              |
| Torso  | 110°–165°                                                                                                               | A filled, curved band about 11 wide, drawn at 88 % of that width at rest (a static transform across the body; the same transform is what the bask animates). A dark band along each side (stroke 1.3) and two keel rows between them (dashed stroke 0.9, dashes 1.4 with gaps 1.1) |
| Flanks | Under the torso, between the shoulders and the hips                                                                     | A leaf along the circle in the body color, drawn at 88 % like the torso: narrower than it, so nothing of it shows at rest. Only the bask shows it. Its ends taper to points, so the body widens in the middle and stays seated at the head and the tail                            |
| Limbs  | Shoulders at (16.7, 61.5) and (22.8, 59.4); hips at (35.5, 81.9) and (38, 76.4)                                         | Each a two-segment polyline of stroke 2.8 (elbow and knee pointing outward) with five toes of stroke 1 fanning from its end. No toe pads. The hind toes are longer                                                                                                                 |
| Tail   | From 109° (the tail base, (39.6, 80.2)) round to -100° (the tip), 209° of the circle against 86° for the head and torso | Five nested segments, each a filled band along the circle with round ends that overlap at the joints (66°, 26.7°, -12.6°, -53.8°). The width goes evenly from 6.6 at the base to 2.7 at the tip, which ends in a short point                                                       |
| Tongue | From the tip of the snout, 6.4 long                                                                                     | One pink line of stroke 1.5. By default it is hidden (`scale(0)` at the snout), and it is extended only in the "Tongue flick" behavior                                                                                                                                             |

In the behaviors that stay in place ("Bask", "Tongue flick") the whole artwork is moved by (5, -6) so that it
sits in the middle of the frame (a placement, not a motion). In "Dash" it is not moved: it goes round the
center, and the farthest point from the center (a hind toe, radius 47.3; under 49 at any moment of a step)
stays inside the frame.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-gl-b-<behavior>`. There is one artwork.

| Behavior     | Motion            | Target                                           | keyframes       | Period | Description                                                                                                                                                                                                                                                                                                                                                    |
| ------------ | ----------------- | ------------------------------------------------ | --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dash         | Go round          | Everything (`rs-gl-orbit`)                       | `rs-gl-lap`     | 4 s    | 0→180° in the first 30 % of the cycle, pause to 50 %, 180→360° to 80 %, pause to 100 %                                                                                                                                                                                                                                                                         |
| Dash         | Step              | The four limbs, the head, the five tail segments | `rs-gl-step`    | 2 s    | Five swings of ±18° (limbs), ±4° (head) and ±4–8° (tail segments, growing toward the tip) in the first 60 % of the period (= one dash), still for the last 40 % (= one pause). Both forelimbs turn one way and both hind limbs the other, so the outer forelimb and the inner hind limb reach forward together. Each tail segment is delayed by another 0.05 s |
| Bask         | Flatten           | Torso (`rs-gl-flat`) and flanks (`rs-gl-rib`)    | `rs-gl-flat`    | 6 s    | In the first 24 % of the cycle the width goes from 0.88 to 1.08 (torso) and 1.55 (flanks): the body becomes 1.56 times as wide. Two slow breaths of 1.44 s (down to 1.02 and 1.27 at 36 and 60 %), then back to 0.88 between 72 and 98 %. The torso widens little, because its ends would come off the head and the tail                                       |
| Bask         | Spread the limbs  | The four limbs (`rs-gl-limb`)                    | `rs-gl-splay`   | 6 s    | Each limb turns 32° outward and moves out a little with the flank, between 8 and 28 % and back between 74 and 98 %. The forelimbs are 0.5 s ahead of the hind limbs, so the two pairs move one after the other, and one part or another is always moving                                                                                                       |
| Tongue flick | Turn the head     | Head                                             | `rs-gl-look`    | 4 s    | +10° from 12 to 38 % of the cycle, -10° from 62 to 88 %                                                                                                                                                                                                                                                                                                        |
| Tongue flick | Tongue in and out | Tongue                                           | `rs-gl-flick`   | 2 s    | Out at 28–42 % and 52–66 % of the period (twice while the head is turned to each side), each time with a small dip in the middle                                                                                                                                                                                                                               |
| Tongue flick | Breathing         | Torso                                            | `rs-gl-breathe` | 2 s    | The width goes from 0.88 to 0.93 and back                                                                                                                                                                                                                                                                                                                      |

## Morph design

The palette tokens are `body`, `band`, `keel`, `eye` and `tongue`. There is one morph.

| Morph    | Body            | Bands                | Keels                  | Eyes      | Tongue         | Mono                                                                         |
| -------- | --------------- | -------------------- | ---------------------- | --------- | -------------- | ---------------------------------------------------------------------------- |
| `normal` | Brown `#9c7b52` | Dark brown `#5b4330` | Darker brown `#7d6040` | `#211810` | Pink `#d98a94` | The body, the bands and the tongue are ink; the keels and the eyes are paper |

## Project Structure

```text
src/reptiles/japanese-grass-lizard.tsx          # artwork, palette, CSS, component (JapaneseGrassLizardSpinner)
src/reptiles/japanese-grass-lizard.stories.tsx  # Playground, Mono, Showcase, Behaviors
tests/reptiles/japanese-grass-lizard.test.tsx   # the spec requirements that can be checked structurally
```

The registry (`src/index.ts`, `src/<group>.ts`, `src/registry/`, the species table in `README.md`)
is regenerated by the integrator after the branch is merged.

## Complexity Tracking

No violations.
