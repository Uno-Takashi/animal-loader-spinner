# Implementation Plan: Veiled chameleon spinner

**Branch**: `004-veiled-chameleon` (the spec directory name; the git branch is `feature/004-veiled-chameleon`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a veiled chameleon perched on a branch, seen directly from the side (head to the left), in SVG, inside
the spinner core's frame (`SpinnerFrame`). The body above the branch is one group, and skewing it around the
height of the branch rocks the body while the feet stay fixed on the branch. The tail is a spiral of nested
segments; rotating each segment a little loosens it or coils it tightly. There are three behaviors (look
around, 4 seconds / tongue strike, 3 seconds / colour display, 4 seconds). There are two morphs (Normal /
Translucent), expressed only by switching the color of the patches that have lost their pigment.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity` (no color keyframes). The prefix of class
names and keyframes names is `rs-vc-`. For each behavior, the period of every motion is a divisor of that
behavior's cycle (so that nothing jumps at the seam). No motion is placed outside a behavior class. The
artwork without animation is the rest pose (tail coiled, pupil forward, tongue inside the mouth, bright bands
invisible). The speed multiplier (`var(--rs-speed)`) is written directly in the CSS string (if a constant is
interpolated, the CSS stays in the bundle of a consumer that does not use this species, and `check:size`
reports "there are 2 kinds of species CSS").

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                 | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (004). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                               | PASS   |
| II. Biological Accuracy           | Looking around by rotating only the eye, the coiling tail, the rocking body, the firing tongue and the display that brightens the bands become the motion. A severed tail, toes spread out one by one, camouflage against the background and darkening in the display are not drawn. The only morph is the one that was verified (Translucent = Pied) | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                       | PASS   |
| IV. Color and Mono                | Palette tokens (body, bands, bright bands, pupil, branch, unpigmented areas). In mono the body, the branch and the tongue are ink, and the bands and the pupil are paper. Even in mono, where the change in body color cannot be seen, every behavior comes across through the motion of shapes (eye, tail, rocking, tongue, height of the torso)     | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the color of the bands changes smoothly over 4 seconds. The tongue is a small part going out and in once per cycle)                                                                                                                                                                                                | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                        | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head to the left)

| Part                                 | Position                                                    | How it is drawn                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Branch                               | x 5–95, y 80–86                                             | A wide rectangle with rounded corners. Outside the rocking group (it does not move)                                                                                                                                                                                                                                                |
| Feet                                 | Ankles at (39, 79) and (63, 79)                             | 2 lines of width 2.8 each, from the ankle to the lower edge of the branch (the 2 bundles straddle the branch). Outside the rocking group                                                                                                                                                                                           |
| Limbs                                | Shoulder (40, 63), hip (62, 64)                             | Lines of width 4.4. The forelimb bends the elbow backward and the hind limb bends the knee forward. The part below the elbow or knee (the lower limb) is a separate line and uses the patch color                                                                                                                                  |
| Torso                                | x 31–77, y 30–69                                            | A tall rounded shape (a laterally flattened body seen from the side). 3 vertical bands of width 3.6 (they do not reach the edge of the torso, so that the outline of the torso stays connected even in mono at small sizes). Bright bands (width 2.4; transparent by default) are overlaid on the same paths                       |
| Head                                 | x 20.5–49.5, y 12–62                                        | One continuous shape from the tip of the snout to the casque that rises high toward the back (apex at (42, 12)). The casque has 1 band too                                                                                                                                                                                         |
| Eye                                  | Center (31, 46.5)                                           | A circle in the band color (radius 7.4; it becomes a paper rim in mono) + a circle in the body color (radius 6.1; the eyelid) + the pupil (radius 2.1; 3.5 forward of the center)                                                                                                                                                  |
| Mouth                                | (21.5, 55.6)–(31.5, 57)                                     | A thin line in the pupil color (width 0.9)                                                                                                                                                                                                                                                                                         |
| Tail                                 | From the base (72, 46) toward the lower right               | An arc of width 6.5 goes down to (91.5, 60), and from there a 3-segment spiral of nested semicircles of radius 10, 6.5 and 3.5 (width 5, 3.8 and 2.8). Thinner toward the tip                                                                                                                                                      |
| Tongue                               | From the mouth (24, 55.5) to the left as far as (4.2, 55.5) | A line of width 2 (the stalk) and a circle at the tip (radius 2.8). By default it is hidden by squashing the stalk horizontally (`scaleX(0)`) and shifting the tip circle behind the head (`translateX(18px)`). It is extended only in the "tongue strike" behavior (the tip circle is not squashed; it moves while staying round) |
| Patches that have lost their pigment | Tip of the casque, jaw, lower limbs, feet                   | The color is the CSS variable `--rs-vc-p` (the body color if it is absent). Only under the Translucent class does it become the unpigmented color                                                                                                                                                                                  |

The width of the artwork is 91 % of the frame (x 3–95) when the tongue is extended, and the height is 74 % (y
12–86). Because room for the tongue is left on the left, the left side is empty in behaviors where the tongue
does not come out.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-vc-b-<behavior>`. There is one artwork.

| Behavior       | Motion                       | Target                              | keyframes                  | Period | Description                                                                                                                  |
| -------------- | ---------------------------- | ----------------------------------- | -------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Look around    | The pupil going around       | Pupil                               | `rs-vc-look`               | 4 s    | 0° → 75° → 180° → 265° → 360° around the center of the eye. It stops for 10 % of the cycle at each direction                 |
| Look around    | Loosening the tail           | The 3 tail segments                 | `rs-vc-loosen`             | 4 s    | Between 15 and 85 % of the cycle, each segment rotates −16° and returns (they are nested, so it uncoils more toward the tip) |
| Look around    | Rocking the body             | The body above the branch           | `rs-vc-rock`               | 2 s    | Skews ±2.5° (`skewX`) around the height of the branch (y 80). The feet and the branch do not move                            |
| Look around    | Band color                   | Bright bands                        | `rs-vc-tint`               | 4 s    | Opacity 0 → 0.3 → 0 (the bands shift slightly toward blue-green and return)                                                  |
| Tongue strike  | Leaning in                   | The body above the branch           | `rs-vc-lean`               | 3 s    | Stays tilted 3° forward between 34 and 60 % of the cycle. Returns by 82 %                                                    |
| Tongue strike  | Tongue                       | The tongue stalk and the tip circle | `rs-vc-shoot`, `rs-vc-tip` | 3 s    | Fully extends at 38 → 41 % (0.09 s), holds until 46 %, and returns by 58 % (over 0.36 s). Constant speed                     |
| Colour display | The bands brightening        | Bright bands                        | `rs-vc-flare`              | 4 s    | Opacity 0.1 → 1 (at 35–75 % of the cycle) → 0.1. There is no darkening motion                                                |
| Colour display | Making the torso look taller | Torso (with its bands)              | `rs-vc-flat`               | 4 s    | 1.2 times vertically and 1.02 times horizontally, centered on (54, 62) (at 35–75 % of the cycle)                             |
| Colour display | Coiling the tail tightly     | The 3 tail segments                 | `rs-vc-curl`               | 4 s    | Each segment +11° (at 35–75 % of the cycle)                                                                                  |
| Colour display | Fast rocking of the body     | The body above the branch           | `rs-vc-rock`               | 1 s    | The same rocking as "look around", at twice the speed                                                                        |

There is no motion outside a behavior class (no motion that applies in every behavior).

## Morph design

The palette tokens are `body`, `band`, `glow`, `eye`, `branch` and `flesh`. Morphs are expressed as
differences in `Palette.morphs` and a variable for the patch color.

| Morph         | Body            | Bands            | Bright bands         | Unpigmented areas (`flesh`)              | Patches                            | Mono                                                                                             |
| ------------- | --------------- | ---------------- | -------------------- | ---------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `normal`      | Green `#58a83c` | Yellow `#d9b534` | Blue-green `#5ff2e0` | Pink `#e88fa0` (tongue)                  | Same color as the body (invisible) | The body, the branch and the tongue are ink; the bands, the bright bands and the pupil are paper |
| `translucent` | Same            | Same             | Same                 | Pale pink `#eeaaa6` (tongue and patches) | The `flesh` color                  | Same (the patches are ink and are not distinguished from the body)                               |

Other colors: pupil and mouth `#22301a`, branch `#8a623e`.

## Project Structure

```text
src/spinners/VeiledChameleon.tsx          # metadata, palette, CSS, artwork, component (VeiledChameleonSpinner)
src/spinners/VeiledChameleon.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/veiledChameleon.test.tsx   # the spec requirements that can be checked structurally
```

The registration (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts` and the species table in the
README) consists of generated files and does not go into the species branch (the integrator runs
`pnpm run registry` after merging it).

## Complexity Tracking

No violations.
