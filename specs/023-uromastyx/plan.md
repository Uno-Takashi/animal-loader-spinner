# Implementation Plan: Spiny-tailed lizard spinner

**Branch**: `023-uromastyx` (the spec directory name; the git branch is `feature/023-uromastyx`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a spiny-tailed lizard (_Uromastyx geyri_) seen from directly above, in SVG, inside the spinner core's
frame (`SpinnerFrame`). The tail is ten whorls with a spine on both sides, grouped into four nested segments;
the same swing is layered with a delay that grows from base to tip, so that a lash runs down the tail like a
whip. There are two behaviors: tail lash (4-second cycle) and basking (6-second cycle), in which the fill goes
from a dull shade to the body color while the spots and the tail seams fade in. There are three morphs
(natural color forms), expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`, `opacity`, `fill` and `stroke`. The prefix of class
names and keyframes names is `rs-um-`. The period of every motion is a divisor of the behavior's cycle (4 or 6
seconds; the breathing shared by both is 2 seconds), so that nothing jumps at the seam. The artwork without
animation is the rest pose (tail straight, bright body, spots and seams visible).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                    | Result |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (023). Shared behavior is left to 001 and not repeated here                                                                                                                                                                  | PASS   |
| II. Biological Accuracy           | The tail lash and the color change while basking become the motion; the tail is drawn as whorls of spines. Burrow blocking and body flattening could not be confirmed and are not drawn. The sources are secondary and about the genus; the spec says so | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                          | PASS   |
| IV. Color and Mono                | Palette tokens (body, spots, tail seams, eyes, dull shade). In mono the body and the dull shade are ink, and the spots, the seams and the eyes are paper. Only color forms that really exist                                                             | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the color change takes 0.9 seconds or more)                                                                                                                                                                           | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                                                                      | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The artwork spans x 19.6–80.4 and y 6–95.7 (90 % of the frame's height).

| Part        | Position                                       | How it is drawn                                                                                                                                                                                                                                                                 |
| ----------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head        | y 6–24.5. Width 17.2 at the back               | A short, blunt shape that is widest at the back and narrows to a rounded snout. Smooth curves only                                                                                                                                                                              |
| Eyes        | (44.8, 14.2) and (55.2, 14.2)                  | Dark circles of radius 1.5, just inside the outline of the head                                                                                                                                                                                                                 |
| Torso       | y 21–61. Width 35 at the widest point (y 40.5) | A wide oval, twice as wide as the head, narrowing to the hips. Smooth curves only                                                                                                                                                                                               |
| Spots       | 20 on the torso                                | Dots of diameter 2.8 in six staggered rows across the back (one path of zero-length round-capped lines)                                                                                                                                                                         |
| Limbs       | Shoulders y 29.5, hips y 54                    | Polylines of width 6.2 (elbows and knees pointing outward). The toes are 5 lines of width 1.7. The toe tips are not spread                                                                                                                                                      |
| Tail        | y 56.5–95.7                                    | 10 whorls, 3.6 high each, half-width 10.4 at the base down to 4.1, plus a pointed tip. Each whorl is a six-cornered shape whose lower corners stick out 2.6 beyond its top edge on both sides (the spines), which makes both edges saw-toothed. The base is as wide as the hips |
| Tail seams  | Between the whorls                             | 9 thin lines (width 0.6) in the seam token. Each segment's seams are drawn after the next segment, so that its joint does not cover them                                                                                                                                        |
| Tail joints | (50, 67.3), (50, 74.5), (50, 85.3)             | A circle in the body color at the pivot of segments 2–4. It fills the gap that opens on the outside of a bend and is hidden while the tail is straight                                                                                                                          |

The whorls are grouped into four nested segments: whorls 1–3, 4–5, 6–8, and 9–10 with the tip.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-um-b-<behavior>`. There is one artwork.

| Behavior  | Motion             | Target                  | keyframes         | Period | Description                                                                                                                                                                                                                                                                                                                            |
| --------- | ------------------ | ----------------------- | ----------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail lash | Lash               | The 4 tail segments     | `rs-um-lash`      | 4 s    | Two bursts of four swings each (at 6–30 % and 56–80 % of the cycle; the second burst starts on the other side), with the tail straight at 38–50 % and 88–100 %. The segments swing ±20°, ±12°, ±10° and ±8°; they are nested, so the angles add up to 50° at the tip. Each segment further toward the tip is delayed by another 0.06 s |
| Basking   | Warming            | Every body-colored fill | `rs-um-warm`      | 6 s    | The fill goes from the dull shade (0 %) to the body color (45–82 %) and back (100 %)                                                                                                                                                                                                                                                   |
| Basking   | Warming (lines)    | Limbs and toes          | `rs-um-warm-line` | 6 s    | The same for the stroke of the limbs and toes                                                                                                                                                                                                                                                                                          |
| Basking   | Pattern coming out | Spots and tail seams    | `rs-um-vivid`     | 6 s    | Opacity 0.15 (0 %) → 1 (45–82 %) → 0.15 (100 %). This is what changes in mono, where the dull shade is ink too                                                                                                                                                                                                                         |
| Both      | Breathing          | Torso                   | `rs-um-breathe`   | 2 s    | The width grows by 4 % and returns                                                                                                                                                                                                                                                                                                     |

Staying inside the frame: with every segment at its full angle (50° at the tip, which the delays never
exceed), the tail spans x 25.7–74.3 and y 52.9–95.7.

## Morph design

The palette tokens are `body`, `spot`, `ring`, `eye` and `cool`. Morphs are expressed as differences in
`Palette.morphs`. They are natural color forms, not breeds.

| Morph    | Body                 | Spots                         | Tail seams     | Dull shade (basking) | Eyes      | Mono                                                                             |
| -------- | -------------------- | ----------------------------- | -------------- | -------------------- | --------- | -------------------------------------------------------------------------------- |
| `red`    | Red-orange `#e0652b` | Light yellow-orange `#f8cf7a` | Rust `#a5451f` | `#8e5840`            | `#2a1d12` | The body and the dull shade are ink; the spots, the seams and the eyes are paper |
| `yellow` | Yellow `#e8b923`     | Pale yellow `#fdf0a8`         | `#a67d18`      | `#8f7a3c`            | Same      | Same                                                                             |
| `tan`    | Tan `#cfab80`        | Brown freckles `#8f6c49`      | `#a2835e`      | `#8a7560`            | Same      | Same                                                                             |

## Project Structure

```text
src/spinners/Uromastyx.tsx          # artwork, palette, CSS, component (UromastyxSpinner), metadata (UROMASTYX_INFO)
src/spinners/Uromastyx.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/uromastyx.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are not part of this branch; the integrator regenerates them after the merge.

## Complexity Tracking

No violations.
