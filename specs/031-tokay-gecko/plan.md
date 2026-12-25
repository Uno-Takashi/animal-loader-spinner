# Implementation Plan: Tokay gecko spinner

**Branch**: `031-tokay-gecko` (the spec directory name; the git branch is `feature/031-tokay-gecko`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a tokay gecko seen from the side, head to the right, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The upper head and the lower jaw are two parts that rotate in opposite directions around the
corner of the mouth; the inside of the mouth is a wedge behind them that is squashed flat until they open.
There are three behaviors: threat gape (4 seconds), wall walk (2 seconds; the same figure turned upright, the
four legs swinging in diagonal pairs while the wall marks slide past) and call (6 seconds; throat pulses, a
slightly open mouth and sound marks). There are four morphs, expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`, `opacity` and `stroke-dashoffset`. The prefix of class
names and keyframes names is `rs-tg-`. In each behavior the period of every motion is a divisor of that
behavior's cycle, so that nothing jumps at the seam. There are no rules without a behavior class that animate.
The artwork without animation is the rest pose (mouth closed, throat flat, no sound marks, no wall marks).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                             | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (031). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                           | PASS   |
| II. Biological Accuracy           | The gape with barks, the wall walk on adhesive toe pads and the two-phase call become the motion, each with sources. No eyelids and no blinking. The gape and the call are separate behaviors. What could not be confirmed (head movement at a bark, throat movement in a call, the color inside the mouth) is stated in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                   | PASS   |
| IV. Color and Mono                | Palette tokens (body, spots, eye, pupil, mouth, wall). In mono the body, the pupil and the wall are ink, and the spots, the eye and the mouth are paper. Only morphs described by two keeper sources                                                                                                                              | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the sound marks fade in and out, four times in 6 seconds)                                                                                                                                                                                                                                      | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                                                                                                                                               | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head on the right)

The drawing order is: wall marks, tail, far-side limbs, trunk, near-side limbs, head assembly.

| Part                | Position                                                                    | How it is drawn                                                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk               | x 25–68, y 35–64                                                            | One rounded shape, 25 thick at the middle, rising slightly toward the shoulders. Nine orange dots in three rows                                                                           |
| Tail                | x 3.5–32, from y 42.5–58 at the base down to the tip at (3.5, 71)           | One tapering shape that drops to the level of the feet. Three small dots. Thinner than the trunk at its base (15.5 against 25)                                                            |
| Limbs               | Hips (35, 58) and (28, 57.5), shoulders (59, 58) and (66, 57); feet at y 69 | Polylines of width 4.6 with one bend. The far-side pair is drawn behind the trunk, offset from the near-side pair                                                                         |
| Toes                | From each wrist and ankle, tips at y 69–72.2                                | Five strokes of width 2.3 with round ends that fan out from the joint (one relative path reused for all four feet)                                                                        |
| Upper head          | x 60–97, y 28.5–47.6                                                        | A deep rounded shape with a blunt snout; its lower edge is the mouth line (y 44.7). It includes the area behind the corner of the mouth, so that no gap opens at the neck when it tips up |
| Eye                 | (81, 34.5)                                                                  | A socket circle of radius 6 in the body color that rises above the outline of the head, an eye of radius 4.8, and a vertical ellipse (1.25 × 3.8) for the pupil. No eyelid elements       |
| Ear opening         | (66.5, 39.5)                                                                | A small dark ellipse behind the eye                                                                                                                                                       |
| Lower jaw           | x 62.5–96, y 44.6–53.4                                                      | A shallow shape with a rounded chin, and a thin lip line in the mouth color along its upper edge                                                                                          |
| Inside of the mouth | From the corner (67, 45) to (89, 33) and (89, 54)                           | A wedge with a concave front, behind both jaws. Squashed flat (`scaleY(0)`) by default                                                                                                    |
| Throat              | (72, 52.6), 18 × 6                                                          | A flat ellipse in the body color under the jaw. Stretched downward in the "call" behavior                                                                                                 |
| Sound marks         | Above the snout, x 85–97, y 23.5–34                                         | Three short strokes of width 2.2 in the body color. `opacity:0` by default                                                                                                                |
| Wall marks          | y 75, x 3–97                                                                | One dashed line (9 on, 7.5 off) of width 2.4 next to the toe tips. `opacity:0` by default                                                                                                 |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-tg-b-<behavior>`. There is one artwork. The two jaw
parts (`rs-tg-hinge`) share one keyframes rule per behavior; the angle and its direction come from the custom
property `--rs-tg-a` (upper head −24°, lower jaw 18°). The four legs share one keyframes rule in the same way
(near fore and far hind 20°, far fore and near hind −20°).

| Behavior    | Motion              | Target                | keyframes      | Period | Description                                                                                                                                   |
| ----------- | ------------------- | --------------------- | -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Threat gape | Jaws                | Upper head, lower jaw | `rs-tg-bite`   | 4 s    | Closed until 8 %, open (42° between the jaws) from 20 % to 80 %, closed again from 92 %. At 45 % and 65 % the angle grows to 1.2× (the barks) |
| Threat gape | Inside of the mouth | Wedge                 | `rs-tg-show`   | 4 s    | `scaleY` 0 → 0.82 → 1 at the barks, in step with the jaws                                                                                     |
| Threat gape | Raised front        | Head assembly         | `rs-tg-rear`   | 4 s    | Rotates −5° around the shoulder while the mouth is open, and moves 2 forward at each bark                                                     |
| Wall walk   | Placement           | Whole figure          | —              | —      | `rotate(-90deg)` around the center (not a motion): head at the top, feet toward the right                                                     |
| Wall walk   | Steps               | The four legs         | `rs-tg-step`   | 1 s    | Each leg swings ±20° around its hip or shoulder; diagonal legs share a phase                                                                  |
| Wall walk   | Wall marks          | Dashed line           | `rs-tg-scroll` | 1 s    | `stroke-dashoffset` 0 → 16.5 (one dash period per stride), linear. The marks move toward the tail                                             |
| Wall walk   | Tail                | Tail                  | `rs-tg-sway`   | 2 s    | ±3° around the base                                                                                                                           |
| Call        | Throat              | Throat ellipse        | `rs-tg-croak`  | 6 s    | Three quivers (×1.4 at 3, 7 and 11 %), then four cries starting at 22, 40, 58 and 76 %: ×1.7, ×1.4, ×1.7 and back                             |
| Call        | Jaws                | Upper head, lower jaw | `rs-tg-cry`    | 6 s    | A tenth of the gape at each quiver, a quarter of the gape during each cry                                                                     |
| Call        | Inside of the mouth | Wedge                 | `rs-tg-peep`   | 6 s    | `scaleY` 0.1 at each quiver, 0.25 during each cry                                                                                             |
| Call        | Sound marks         | Three strokes         | `rs-tg-ring`   | 6 s    | Fade in while growing from 0.6× to 1× at each cry, then fade out while growing to 1.15×                                                       |

## Morph design

The palette tokens are `body`, `spot`, `eye`, `pupil`, `mouth` and `wall`. Morphs are expressed as differences
in `Palette.morphs`; there are no morph rules in the CSS.

| Morph         | Body                  | Spots                             | Eye                 | Pupil                             | Mono                                                                                 |
| ------------- | --------------------- | --------------------------------- | ------------------- | --------------------------------- | ------------------------------------------------------------------------------------ |
| `normal`      | Blue-gray `#6c8cb0`   | Orange `#ec6a2c`                  | Yellowish `#d9c46a` | `#27242a`                         | The body, the pupil and the wall are ink; the spots, the eye and the mouth are paper |
| `powder-blue` | Powder blue `#9fc6e0` | Same as the body (they disappear) | Same as normal      | Same as normal                    | The spots are ink too (not cut out)                                                  |
| `granite`     | Gray `#8a9098`        | Near black `#30343a`              | Same as normal      | Same as normal                    | Same as normal                                                                       |
| `leucistic`   | Off-white `#d9d3ca`   | Same as the body (they disappear) | Dark `#2a2623`      | `#2a2623` (the eye is solid dark) | The spots are ink too (not cut out)                                                  |

"Same as the body" in the spots column is written as a reference to the body token (`var(--rs-body)`), not as
the body's hex again, so the spots of `powder-blue` and `leucistic` stay hidden when the `color` prop replaces
the body ([data-model.md](../001-spinner-core/data-model.md), Palette).

The mouth (`#e0647a`) and the wall (`#9b9489`) are the same in every morph.

## Project Structure

```text
src/spinners/TokayGecko.tsx          # metadata, palette, CSS, artwork, component (TokayGeckoSpinner)
src/spinners/TokayGecko.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/tokayGecko.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are regenerated by the integrator after the species branch is merged; this branch does not commit
them.

## Complexity Tracking

No violations.
