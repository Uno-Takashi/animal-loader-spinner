# Implementation Plan: Saltwater crocodile spinner

**Branch**: `026-saltwater-crocodile` (the spec directory name; the git branch is `feature/026-saltwater-crocodile`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a saltwater crocodile seen from directly side-on, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The animal is built from five parts (head, torso, three nested tail segments), each drawn
straight along its own axis. Every part holds a "flip" group with the side-on outline, which is mirrored
about the axis (scaleY 1 → -1 → 1) to turn the part around its own long axis, plus a pale belly view and a
back view that swell in turn while the outline is edge-on. During the roll the five axes are one straight
line (y = 50); the bend of the head and the tail toward the viewer is a shortening along that line. There
are three behaviors (death roll, 4 seconds;
low float and mouth gaping, 6 seconds each) and one morph.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`, `opacity` and `stroke-dashoffset`. The prefix of class
names and keyframes names is `rs-sc-`. For each behavior the period of every motion is a divisor of that
behavior's cycle (4, 6 and 6 seconds), so that nothing jumps at the seam. No rule outside a behavior class is
animated. The artwork without animation is the rest pose in every behavior (on land, right side up, straight,
limbs out, mouth shut, no water).

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | There is a per-species spec (026). Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | The death roll (feeding), the low float (hiding or cooling) and mouth gaping (resting) are separate behaviors and are not mixed. The roll is a turn of each part around its own axis with the limbs pressed in, the trunk straight and the head and tail bent in the horizontal plane (toward the viewer of a side view, so drawn as a shortening and never as a bow up or down), as filmed in alligators; the upper jaw opens with the skull; both rows of teeth show with the mouth shut. No alligator or gharial snout, tall spines, tongue, prey or snapping jaws. What the sources do not confirm for this species is listed in the spec | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (body, belly, band, eye, water). In mono the body, the underside, the teeth and the water are ink, and the eye, the markings, the line of the mouth and the ridge of the snout are paper. Only the wild type | PASS |
| V. Accessibility | Handled by the frame. No flashing (the quickest motion is the roll, 1.25 turns per second) | PASS |
| VI. Small, Verifiable Changes | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, head on the right, axis of the body at y = 50)

| Part | Position | How it is drawn |
| --- | --- | --- |
| Torso | x 42–70, y 41–58.5 | One rounded shape. A low zig-zag of scutes on top (teeth up to 2 high) that slopes down toward the neck; a pale band along the bottom; eight dark dots on the side |
| Limbs | Hips at (47.5, 54) and (51.5, 54), shoulders at (62.5, 54.5) and (66, 54); feet at y 62–63 | Polylines with a knee or elbow (width 4.4 hind, 3.8 fore) and a short foot. The far-side pair is drawn behind the torso. All four are inside the torso's flip group |
| Neck and lower jaw | x 66–96, from the jaw joint (74, 50) down to y 58 | One shape with a pale band along the throat and chin. No scutes on the neck |
| Top of the head and upper jaw | x 72–97, y 41–53; pivots about (74, 50) | One piece: the flat top of the skull, the eye bump (top at y 41), the snout dipping to y 47 and the nostril bump (top at y 44.2). A thin dark ridge line in front of the eye, a dark line along the mouth, four teeth pointing down |
| Lower teeth | x 80–92, on the lower jaw, drawn on top of the upper jaw | Three teeth pointing up; the one nearest the snout tip (the fourth) is 4 tall, the others 2.5 |
| Eye | (78.9, 43.3), radius 1.8 | A yellow-green disc with a vertical slit pupil |
| Tail | Joints at (44, 50), (30, 50) and (17, 50); tip at x 4 | Three nested, tapering segments. Each has a saw-toothed crest on top (teeth up to 2.6 high on the first segment), dark vertical bands and (first two segments) a pale band along the bottom. At rest each segment is turned 5–6° tip-down so that the tail droops to the ground; in the death roll the segments are at 0°, on the axis of the torso |
| Core, belly view, back view | Along the axis of each of the five parts | Core: a body-colored shape about 60 % as high as the outline, invisible at rest (opacity 0). Belly view: a pale shape inside the core. Back view: dark bars across the axis (rows of scutes) and, on the head, an eye on each side. Both views are scaled to zero height at rest |
| Water surface | y 36.9, x 3–97, outside the animal's group | A dashed line (dashes 12, gaps 4), invisible at rest (opacity 0) |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-sc-b-<behavior>`. There is one artwork.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Death roll | Tuck | The four limbs | `rs-sc-tuck` | 4 s | From 5 % to 15 %: each limb turns back and shrinks to 0.15 about the near-side hip or shoulder (pressed against the body). Held until 81 %, out again by 92 % |
| Death roll | Line up and bend toward the viewer | Head; tail segments | `rs-sc-cant` | 4 s | From 5 % to 16 %: every tail segment turns from its drooping angle (`--rs-sc-r`) to 0°, onto the axis of the torso, and the head and the first tail segment (which carries the other two) are scaled along the axis to `--rs-sc-n` = 0.92 and 0.86 of their length (a bend of about 23° and 31° toward the viewer). The head is not rotated. Held until 80 %, back by 92 % |
| Death roll | Turn | The five flip groups | `rs-sc-roll` | 4 s | Three turns between 18 % and 78 %: scaleY 1 → -1 → 1 every 20 % (0.8 s per turn) |
| Death roll | Belly and back views | Belly views; back views | `rs-sc-show`, `rs-sc-back` | 4 s | The belly view is at full height at 23 %, 43 % and 63 % (halfway from back up to belly up); the back view at 33 %, 53 % and 73 % (halfway back). So every turn reads: back up → belly toward the viewer → belly up → back toward the viewer |
| Death roll | Core | The five cores | `rs-sc-solid` | 4 s | Visible from 17 % to 79 %, so that the body never vanishes while the outline is edge-on |
| Low float | Sink and rise | The whole animal (about the neck, (68, 50)) | `rs-sc-sink` | 6 s | Starts lifted 11.5 and tilted 12° tail-down (top of the head and front of the back above the surface); by 26 % it is lifted 8.6 and tilted 22° (only the eye and the nostril above the surface); held until 80 %; back by 100 % |
| Low float | Head level | Head (about the neck) | `rs-sc-level` | 6 s | Turns by the opposite angle (12° ↔ 22°) at the same times, so the head stays level |
| Low float | Tail hanging | Tail segments | `rs-sc-drift` | 3 s | Each segment sways between 2° up and 2° down (instead of drooping), the second and third 0.4 s and 0.8 s later |
| Low float | Water | Water surface | `rs-sc-ripple` | 3 s | Becomes visible; the dashes drift by one dash period |
| Mouth gaping | Gape | Top of the head and upper jaw (about the jaw joint) | `rs-sc-gape` | 6 s | Shut until 6 %, opens to 26° by 30 % (1.44 s), held until 74 % (2.64 s), shut again by 96 % (1.32 s) |
| Mouth gaping | Head lift | Head (about the neck) | `rs-sc-lift` | 6 s | Rises 6° with the same timing |
| Mouth gaping | Breathing | Torso outline | `rs-sc-breathe` | 3 s | The height grows by 5 % and returns |

In the death roll the animal as a whole (`rs-sc-all`) is not moved or turned: it spins where it lies, about
the line y = 50.

## Morph design

The palette tokens are `body`, `belly`, `band`, `eye` and `water`. There is one morph and no morph-specific
CSS.

| Morph | Body | Underside and teeth | Markings | Eye | Water | Mono |
| --- | --- | --- | --- | --- | --- | --- |
| `normal` | Greenish drab `#6a7a43` | Pale yellow `#d9c77f` | Dark `#35401f` | Yellow-green `#e6da55` | Blue `#3f9ccf` | The body, the underside, the teeth and the water are ink; the markings, the lines of the mouth and the ridge, and the eye are paper |

`primary` is `body` and `secondary` is `belly`.

## Project Structure

```text
src/spinners/SaltwaterCrocodile.tsx          # artwork, palette, CSS, component (SaltwaterCrocodileSpinner)
src/spinners/SaltwaterCrocodile.stories.tsx  # Playground, Mono, Showcase, Behaviors
tests/spinners/saltwaterCrocodile.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are rebuilt by the integrator with `pnpm run registry` and are not part of this change.

## Complexity Tracking

No violations.
