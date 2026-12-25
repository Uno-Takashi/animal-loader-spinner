# Implementation Plan: Plumed basilisk spinner

**Branch**: `022-green-basilisk` (the spec directory name; the git branch is `feature/022-green-basilisk`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a plumed basilisk seen from directly side-on, in SVG, inside the spinner core's frame (`SpinnerFrame`).
The artwork is the rest pose: the lizard sits on a branch over the water on all four legs, with its tail
hanging. The "water run" behavior turns this one artwork into the run with transforms only: the front of the
body rotates up around the hips, the head is brought back level, the tail is lifted, the branch fades out, and
each hind leg (three nested joints: hip, knee, ankle) repeats slap, stroke, lift and recovery, the far leg
half a stride later. The "perching" behavior leaves the pose alone and adds breathing, a blink and a slow sway of the
tail tip. There are two behaviors (2 seconds and 6 seconds) and two `morph` options (the sexes), the female
being the male with the sails hidden and the head crest scaled down.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`, `opacity` and `stroke-dashoffset`. The prefix of class
names and keyframes names is `rs-gb-`. The period of every motion is a divisor of that behavior's cycle (2
seconds for the water run, 6 seconds for perching), so that nothing jumps at the seam. There is no motion
rule without a behavior class. The artwork without animation is the rest pose (on the branch, eyes open, no
splash).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                   | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (022). Shared behavior is left to 001 and not repeated here                                                                                                                                                 | PASS   |
| II. Biological Accuracy           | The bipedal run across water (slap, stroke, recovery; a longer reach behind the hip) and the motionless perch become the motion. Head bobbing, which could not be confirmed for this species, is not drawn. No dewlap, no row of spines | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                         | PASS   |
| IV. Color and Mono                | Palette tokens (body, line, spot, eye, branch, water). In mono the body, the branch and the water are ink, and the lines, the spots and the eye are paper. No invented color morph; the two options are the sexes                       | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the splashes grow, drift and fade; the blink is a small part opening and closing)                                                                                                                    | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                                                     | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head on the right, rest pose)

The coordinates below are those of the artwork. The whole scene is drawn 3 higher (one static
`translate(0 -3)` around it), so that the perch (y 18–88) and the run (y 20–93) are both centered.

| Part          | Position                                                      | How it is drawn                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Water         | y 90, x 4–96                                                  | A dashed line of width 2 (dashes 9, gaps 7), outside the lizard's group                                                                                                                 |
| Branch        | x 4–96, y 60–65                                               | A rounded bar. It fades out in the water run                                                                                                                                            |
| Torso         | From the hips (40, 55) to the chest (71, 49)                  | A tapered blob, slightly raised at the front. 5 pale spots on the flank, in front of the thigh                                                                                          |
| Back sail     | Along the back, x 46–65, 11 high                              | One continuous fin with 4 thin rays in the line color                                                                                                                                   |
| Head and neck | Neck base (67, 45), snout tip (92, 41)                        | A wedge with the neck in one path; a mouth line; a yellow eye with a dark pupil at (83, 37.2); an eyelid in the body color squashed flat (`scaleY(0)`)                                  |
| Head crest    | Behind the head, peak at (68, 21); a small lobe above the eye | Two rounded fins (the large one leans backward) with 2 rays. One group, scaled down for the female                                                                                      |
| Tail          | From (45, 56), hanging in front of the branch to (8, 86)      | 5 nested segments, each a tapering quadrilateral that starts with a round joint (radius 3.3 down to 1.3), so that the outline stays smooth at any angle                                 |
| Tail sail     | On the first tail segment, 6 high                             | A low fin with 2 rays; moves with the segment                                                                                                                                           |
| Hind legs     | Hip (45, 55), knee (53, 52), ankle (46, 60), toes to (56, 61) | 3 nested groups per leg (thigh, shank, foot) as strokes of width 5.4, 4 and 2.6; the foot ends in 3 long thin toes (width 1.6). The far leg is the same drawing shifted by (−2.5, −0.2) |
| Forelegs      | Shoulder (66, 50), hands on the branch at y 60                | Two short polylines behind the torso, in a group that rotates with the front of the body                                                                                                |
| Splashes      | At the footfall, around (61, 85) and (57, 85)                 | 3 drops each (radius 1.6–2.1), hidden by default (`scale(0)`)                                                                                                                           |

Groups: `all` (the whole lizard) › far leg, `front` (forelegs), tail, `front` (back sail, torso, head), near
leg. The pivot of `front` is the hip (44, 55); the head turns around the neck base (67, 45).

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-gb-b-<behavior>`. There is one artwork.

| Behavior  | Motion                       | Target                      | keyframes       | Period | Description                                                                                                                                     |
| --------- | ---------------------------- | --------------------------- | --------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Water run | Lower onto the water, bounce | The whole lizard            | `rs-gb-dash`    | 0.25 s | Held 9 right and 14 down (the hips 21 above the water); rises by 1 at each footfall                                                             |
| Water run | Rear up                      | Front of the body, forelegs | `rs-gb-rear`    | 2 s    | Held at −32° around the hips (the torso about 50° from the horizontal), pitching to −35° and back                                               |
| Water run | Head level                   | Head and neck               | `rs-gb-level`   | 2 s    | Held at +26° to +29° around the neck base, so that the head stays level                                                                         |
| Water run | Forelegs hang                | Forelegs                    | `rs-gb-tuck`    | 0.5 s  | Held at 14–26° around the shoulder (hanging at the chest, off the water)                                                                        |
| Water run | Stride: hip                  | Thigh                       | `rs-gb-hip`     | 0.5 s  | 56° (recovery) → 81° at 30 % (slap) → 139° at 60 % (end of the stroke) → 116° at 80 % (lift) → 56°                                              |
| Water run | Stride: knee                 | Shank                       | `rs-gb-knee`    | 0.5 s  | −22° (folded) → −117° (slap) → −135° (stretched) → −62° (lift) → −22°                                                                           |
| Water run | Stride: ankle                | Foot                        | `rs-gb-ankle`   | 0.5 s  | 113° (trailing) → 48° (flat on the water) → 103° (toes down) → 113° (trailing) → 113°                                                           |
| Water run | Far leg                      | The far leg's three joints  | (same)          | 0.5 s  | Delayed by 0.25 s: half a stride                                                                                                                |
| Water run | Tail held out                | 5 tail segments             | `rs-gb-trail`   | 1 s    | Each segment is held at its own angle (9°, 16°, 28°, 27°, 31°: level at the base, curving gently up to the tip) ± 3°, each segment 0.15 s later |
| Water run | Splash                       | 2 groups of drops           | `rs-gb-splash`  | 0.5 s  | Hidden until the slap (28 %), grows by 42 %, drifts 11 back and has faded by 90 %. The second group is 0.25 s later                             |
| Water run | Water streams back           | Water line                  | `rs-gb-flow`    | 0.5 s  | `stroke-dashoffset` 0 → 16 (one dash period)                                                                                                    |
| Water run | Branch gone                  | Branch                      | `rs-gb-gone`    | 2 s    | `opacity` held at 0                                                                                                                             |
| Perching  | Breathing                    | Torso                       | `rs-gb-breathe` | 3 s    | The height grows by 4 % and returns                                                                                                             |
| Perching  | Blink                        | Eyelid                      | `rs-gb-blink`   | 6 s    | Closes from 45 % to 47 % of the cycle, stays closed until 51 % and is open again by 53 %                                                        |
| Perching  | Tail tip sways               | Tail segments 3–5           | `rs-gb-hang`    | 6 s    | ±2.5°, each segment 0.6 s later                                                                                                                 |
| Perching  | Water drifts                 | Water line                  | `rs-gb-flow`    | 6 s    | `stroke-dashoffset` 0 → 16                                                                                                                      |

Where the ankle is in the stride (relative to the hip; x forward, y down; the water is 21 below the hip):
(+3, +18) at the slap, (−12, +15) at the end of the stroke with the toes 2 under the surface, (−11, +8) at
the lift, (−3, +8) in the recovery. The reach behind the hip is more than three times the reach in front of
it (FR-005).

The capture script's first `--at` time can be taken before the pause has been painted when the motion is
this fast; to compare the seam, put another time first (`--at 1,0,2`).

## Morph design

The palette tokens are `body`, `line`, `spot`, `eye`, `branch` and `water`. The two options share one
palette.

| Morph    | Colors                                                                                                                                                                   | Shape                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `normal` | Body `#35b053`, lines `#1d5a34`, spots `#bfe9ef`, eye `#f6c531`, branch `#8a623e`, water `#4a9bd6`. Mono: body, branch and water are ink; lines, spots and eye are paper | Head crest, back sail, tail sail                                                                                              |
| `female` | Same                                                                                                                                                                     | `.rs-gb-m-female .rs-gb-sail{display:none}` hides the two sails; `.rs-gb-m-female .rs-gb-plume` scales the head crest to 55 % |

## Project Structure

```text
src/spinners/GreenBasilisk.tsx          # metadata, palette, CSS, artwork, component (GreenBasiliskSpinner)
src/spinners/GreenBasilisk.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/greenBasilisk.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are regenerated by the integrator after the species branch is merged.

## Complexity Tracking

The female option changes the outline, which the shared rule for morphs does not allow for breeds. It is
written into the spec as a requirement (FR-016) because the options are the two sexes of the wild type; it is
done with two CSS rules under the morph class and no second artwork.
