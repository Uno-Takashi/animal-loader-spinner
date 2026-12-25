# Implementation Plan: Japanese mamushi spinner

**Branch**: `028-japanese-mamushi` (the spec directory name; the git branch is `feature/028-japanese-mamushi`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Japanese mamushi seen from the side, in SVG, inside the spinner core's frame (`SpinnerFrame`). The
stout body is one thick line that runs along the ground, folds back at the right and returns on top of itself;
a tapering neck rises from the left end of the upper row and carries a wedge-shaped head that faces right. The
coin-shaped blotches are three dotted lines on the center line of the body. There are three behaviors: vibrate
the tail (the free part of the tail shakes in bursts while the head and neck turn up and back), tongue flick,
and ambush among fallen leaves (the head lies low on the coil and leaves drift down). There are three color
variations, expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity`. The prefix of class names and keyframes
names is `rs-jm-`. The period of every motion is a divisor of the cycle of its behavior (4, 4 and 6 seconds),
so that nothing jumps at the seam. The artwork without animation is the rest pose (coiled, head raised, tail
still, tongue in, no leaves); the low head and the lying leaves of "ambush" are static rules under the
behavior class, so they are also its rest pose under reduced motion.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                   | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (028). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                 | PASS   |
| II. Biological Accuracy           | The tail vibration with the neck raised, the tongue flick and the ambush are written with sources. Stout body, wedge-shaped head, vertical pupil, pit, stripe behind the eye, coin-shaped blotches, dark tongue. No rattle, hood, open mouth, fangs, eyelids or prey. What could not be confirmed is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                         | PASS   |
| IV. Color and Mono                | Palette tokens (body, blotch, core, eye, tongue, leaf). In mono the body is ink and the rims of the blotches, the stripe, the pit and the eye are paper. The color variations are natural ones that sources confirm, and the spec says they are not breeds                                                              | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the vibration only moves the small tail; leaves fade in and out slowly)                                                                                                                                                                                                              | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                                                                                                                                     | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, seen from the side, head facing right)

| Part                  | Position                          | How it is drawn                                                                                                                                                                                              |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Coil                  | x 23–90, y 55–91                  | One line of width 18 with round ends: along y = 82 from x = 32 to 72, a half turn of radius 9, back along y = 64 to x = 42. The fold makes one rounded right end 36 high                                     |
| Line between the rows | y = 73, x 33–72                   | A line of width 1.3 in the eye color (paper in mono, in every morph) along the underside of the upper row                                                                                                    |
| Blotches              | On the center line of the coil    | Three dotted lines (zero-length dashes with round caps, one every 15.3): rim (width 13, blotch color), middle (width 8.6, core color), center spot (width 2.8, blotch color). 7 blotches                     |
| Tail                  | x 3.6–30, y 73–91                 | Two overlapping filled shapes: a base that tapers out of the lower row, and the free part, which narrows to one point that curls up at (4.2, 73.5). No rattle                                                |
| Neck                  | From (33, 64) up to the head      | A filled shape that tapers from the width of the body (about 17) to about 10. Drawn before the coil, so the coil covers its lower end. Three small blotches (rim width 7, middle width 4) on its center line |
| Head                  | x 59.5–91, y 16.5–39              | A wedge: back edge 10 high (the neck), 17 deep at the jaw, 6.3 at the snout. One closed shape (mouth closed)                                                                                                 |
| Eye and pupil         | (77.5, 25.3)                      | A circle of radius 2.6 in the eye color, with a vertical ellipse (0.8 × 2.2) in the tongue color (dark; ink in mono)                                                                                         |
| Pit                   | (83.6, 27.5)                      | A circle of radius 1.1 in the blotch color, between the eye and the snout tip and lower than the eye                                                                                                         |
| Stripe                | From (74.6, 27.2) to (63.5, 32.3) | A line of width 3 in the blotch color, from behind the eye toward the corner of the jaw                                                                                                                      |
| Line under the jaw    | Along the lower edge of the head  | Width 1.3, eye color. Hidden by default; shown in "ambush", where the head lies on the coil                                                                                                                  |
| Tongue                | From the snout tip to x = 97      | One line of width 1.5 that splits in two at its tip. Hidden by default (`scaleX(0)`), extended only in "tongue flick"                                                                                        |
| Leaves                | 3 lying, 2 falling                | One pointed oval 15 long with a midrib, filled with the leaf color and edged (width 0.9) in the eye color. Hidden by default (`opacity:0`), shown only in "ambush"                                           |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-jm-b-<behavior>`. There is one artwork.

| Behavior         | Motion            | Target                                | keyframes       | Period | Description                                                                                                                                                                                                                                                 |
| ---------------- | ----------------- | ------------------------------------- | --------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vibrate the tail | Tail vibration    | The free part of the tail             | `rs-jm-buzz`    | 2 s    | Turns about (20, 84.5) between +12° and −8°, changing direction every 2 % (25 strokes between 14 % and 62 %); still at 0–12 % and 64–100 %. Two bursts per 4-second cycle                                                                                   |
| Vibrate the tail | Rearing           | Neck and head (two groups, same rule) | `rs-jm-rear`    | 4 s    | Turn about the base of the neck (40, 60): −5° from 9 % to 32 % (the first burst), easing to −3° at 46 %, −8° from 62 % to 82 % (the second burst), back to 0° by 94 %. The easing between the bursts keeps the snake from being frozen while the tail rests |
| Tongue flick     | Tongue in and out | Tongue                                | `rs-jm-flick`   | 4 s    | At 15–33 % and 55–73 %: out tilted up, half in tilted down, out again, in                                                                                                                                                                                   |
| Tongue flick     | Head tilt         | Head                                  | `rs-jm-nod`     | 4 s    | Turns about the back of the head (62, 29): −4° at 25 %, +3° at 65 %                                                                                                                                                                                         |
| Ambush           | Low head          | Neck and head                         | (static)        | —      | `translate(3px,22px)`, and the head turned 7° down. Not a motion                                                                                                                                                                                            |
| Ambush           | Breathing         | Coil                                  | `rs-jm-breathe` | 3 s    | Scales to 1.02 × 1.035 from the ground line and back                                                                                                                                                                                                        |
| Ambush           | Falling leaves    | 2 leaves                              | `rs-jm-fall`    | 6 s    | Fades in 64 above its resting place, sways down (−40 at 30 %, −16 at 55 %), lies from 75 % to 92 %, fades out. The second leaf is 3 s behind and comes down past the tip of the snout, to the right of the eye, so the eye is never covered                 |

## Morph design

The palette tokens are `body`, `blotch`, `core`, `eye`, `tongue` and `leaf`. Morphs are expressed as
differences in `Palette.morphs`. No CSS rule depends on the morph.

| Morph        | Body                      | Blotch (rim, stripe, pit) | Core (middle of a blotch) | Eye (and the thin lines between parts) | Tongue and pupil     | Leaf             | Mono                                                                          |
| ------------ | ------------------------- | ------------------------- | ------------------------- | -------------------------------------- | -------------------- | ---------------- | ----------------------------------------------------------------------------- |
| `normal`     | Yellowish brown `#b9915e` | Dark brown `#3d2b1f`      | Brown `#8a6542`           | `#e3c36a`                              | Dark brown `#6e4a3c` | Russet `#c8782c` | Body, core, tongue and leaf are ink; blotch and eye are paper                 |
| `red`        | Reddish brown `#b5573a`   | `#47221a`                 | `#8c4029`                 | `#e0aa5c`                              | Same                 | Same             | Same                                                                          |
| `melanistic` | Near black `#433e3c`      | `#2b2726`                 | Same as the body          | Dull tan `#9a8e78`                     | Same                 | Same             | Blotch is ink too (only the eye and the thin lines between parts are cut out) |

"Same as the body" is written as a reference to the body token (`var(--rs-body)`), not as the body's hex
again, so the middle of each blotch of `melanistic` stays the color of the body when the `color` prop replaces
it ([data-model.md](../001-spinner-core/data-model.md), Palette).

## Project Structure

```text
src/spinners/JapaneseMamushi.tsx          # metadata, palette, CSS, artwork, component (JapaneseMamushiSpinner)
src/spinners/JapaneseMamushi.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/japaneseMamushi.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are regenerated by the integrator after the species branch is merged; they are not part of this
change.

## Complexity Tracking

No violations. The palette has six tokens (the upper end of the 3–6 guideline); the pupil shares the tongue
token and the lines between overlapping parts share the eye token so that no seventh token is needed. The
lines use the eye token and not the blotch token because the blotch token turns to ink in the mono Melanistic
variation, where the two rows of the coil would otherwise merge into one shape.
