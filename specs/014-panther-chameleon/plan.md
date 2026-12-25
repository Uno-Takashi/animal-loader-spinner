# Implementation Plan: Panther chameleon spinner

**Branch**: `014-panther-chameleon` (the spec directory name; the git branch is `feature/014-panther-chameleon`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an adult male panther chameleon perched on a branch, seen directly from the side (head to the right), in
SVG, inside the spinner core's frame (`SpinnerFrame`). The body above the branch is one group, and skewing it
around the height of the branch leans or rocks the body while the feet stay fixed on the branch. The tongue is
hidden inside the head and comes out only in the tongue strike. The excited colors are color keyframes: the
fills and strokes in the body color go to a lighter excited color, and the bars go to their excited color (the
whitish of the side stripe for blue or purple bars, a brighter red for red bars). There are three behaviors (tongue strike / excited colours / sway and scan; 4 seconds each).
There are five morphs, the locales, expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and the colors `fill` and `stroke`. The prefix of class
names and keyframes names is `rs-pc-`. For each behavior, the period of every motion is a divisor of that
behavior's cycle (so that nothing jumps at the seam). No motion is placed outside a behavior class. The
artwork without animation is the rest pose (pupil forward, tongue inside the mouth, body upright, resting
colors). The speed multiplier (`var(--rs-speed)`) is written directly in the CSS string (no interpolation, so
that a consumer's bundler can drop the CSS of unused species).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                         | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (014). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                       | PASS   |
| II. Biological Accuracy           | The ballistic tongue, the excited brightening of adult males (with the body inflating) and the eye that moves without the head become the motion. A tall casque, horns, a severed tail, toes spread out one by one, darkening and camouflage against the background are not drawn. The morphs are locales that exist in the trade and are presented as localities, not breeds | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                               | PASS   |
| IV. Color and Mono                | Palette tokens (body, bars, stripe, excited body color, excited bar color, pupil, branch, tongue). In mono the body, the excited body color, the branch and the tongue are ink, and the bars, their excited color, the stripe and the pupil are paper, so the color keyframes change nothing; "excited colours" comes across through the torso growing taller                 | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the colors change once per 4 seconds, eased. The tongue is a small part going out and in once per cycle)                                                                                                                                                                                                                                   | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                                | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head to the right)

The veiled chameleon (004) faces left and has a casque that reaches y 12. This species faces right, and its
head stays below y 28.

| Part        | Position                                                      | How it is drawn                                                                                                                                                                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Branch      | x 5–95, y 80–86                                               | A wide rectangle with rounded corners. Outside the rocking group (it does not move)                                                                                                                                                                                                                                                 |
| Feet        | Ankles at (61, 79) and (37, 79)                               | 2 lines of width 2.8 each, from the ankle to the lower edge of the branch (the 2 bundles straddle the branch). Outside the rocking group                                                                                                                                                                                            |
| Limbs       | Shoulder (60, 63), hip (38, 64)                               | One polyline each, width 4.4. The forelimb bends the elbow backward and the hind limb bends the knee forward                                                                                                                                                                                                                        |
| Torso       | x 23–69, y 33.5–69                                            | A tall rounded shape (a laterally flattened body seen from the side). 3 vertical bars of width 3.6 above the stripe and 2 short pieces below it (the bars do not reach the edge of the torso, and stop short of the stripe so that mono does not turn them into a grid)                                                             |
| Head        | x 51–85, y 28.5–62                                            | One continuous shape. The casque is a low blunt point at (55, 28.5), 5 above the back. The ridge runs straight from it over the eye to the tip of the snout ridge at (85, 49.4), which juts out past a notch above the mouth; the lower jaw ends at x 79.8                                                                          |
| Eye         | Center (67.5, 46.5)                                           | A rim in the bar color (a circle of radius 5.6 with a line of width 1.3; paper in mono) + the eyelid in the body color (radius 5) + the pupil (radius 1.9; 3.1 forward of the center)                                                                                                                                               |
| Mouth       | (79.4, 55.4)–(69.5, 57)                                       | A thin line in the pupil color (width 0.9)                                                                                                                                                                                                                                                                                          |
| Side stripe | (27.5, 54)–(63.5, 59.6)                                       | One curved line of width 2.6 in the stripe color, drawn over the torso and the jaw. It is outside the torso group (it does not grow when the torso inflates)                                                                                                                                                                        |
| Tail        | From the base (27, 46) toward the lower left                  | An arc of width 6.5 goes down to (7.5, 60), and from there a spiral of semicircles of radius 10, 6.5 and 3.5 (width 5, 3.8 and 2.8). Thinner toward the tip. It does not move on its own                                                                                                                                            |
| Tongue      | From the mouth (77, 55.4) to the right as far as (96.2, 55.4) | A line of width 2 (the stalk) and a circle at the tip (radius 2.7). By default it is hidden by squashing the stalk horizontally (`scaleX(0)`) and shifting the tip circle behind the head (`translateX(-19px)`). It is extended only in the "tongue strike" behavior (the tip circle is not squashed; it moves while staying round) |

The width of the artwork is 92 % of the frame (x 6–98) when the tongue is extended with the body leaning (at
rest it is x 4–85, and the rocking reaches x 3 on the tail side), and the height is 58 % (y 28–86): the
species is low and long, and the room on the right is kept for the tongue.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-pc-b-<behavior>`. There is one artwork.

| Behavior        | Motion                                                | Target                                             | keyframes                  | Period | Description                                                                                                                                |
| --------------- | ----------------------------------------------------- | -------------------------------------------------- | -------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Tongue strike   | Searching, then locking                               | Pupil                                              | `rs-pc-seek`               | 4 s    | Around the center of the eye: forward until 6 %, −100° (up and back) at 13–22 %, 75° (down) at 30–37 %, forward again from 44 % to the end |
| Tongue strike   | Leaning in                                            | The body above the branch                          | `rs-pc-lean`               | 4 s    | Upright until 46 %, tilted 4° toward the head (`skewX(-4deg)` around y 80) at 56–84 %, upright by 96 %                                     |
| Tongue strike   | Tongue                                                | The tongue stalk and the tip circle                | `rs-pc-shoot`, `rs-pc-tip` | 4 s    | Fully extends at 62 → 64.5 % (0.1 s), holds until 69 %, and returns by 82 % (over 0.52 s). Constant speed                                  |
| Excited colours | Body color                                            | Every fill in the body color (torso, head, eyelid) | `rs-pc-fill`               | 4 s    | `fill` from the body color to the excited color at 35–70 % and back                                                                        |
| Excited colours | Body color                                            | Every line in the body color (tail, limbs, feet)   | `rs-pc-line`               | 4 s    | The same for `stroke`                                                                                                                      |
| Excited colours | Bars turning whitish (blue, purple) or brighter (red) | Bars and the rim of the eye                        | `rs-pc-pale`               | 4 s    | `stroke` from the bar color to the excited bar color (`shine`) at 35–70 % and back                                                         |
| Excited colours | Inflating                                             | Torso (with its bars)                              | `rs-pc-puff`               | 4 s    | 1.16 times vertically and 1.03 times horizontally, centered on (46, 51), at 35–70 % (the back stays below the casque)                      |
| Sway and scan   | Rocking                                               | The body above the branch                          | `rs-pc-rock`               | 2 s    | Skews ±4° around the height of the branch. The feet and the branch do not move                                                             |
| Sway and scan   | Scanning                                              | Pupil                                              | `rs-pc-scan`               | 4 s    | Forward until 12 %, −110° at 18–34 %, 80° at 40–58 %, −45° at 64–82 %, forward from 90 %. Each move takes 6–8 % of the cycle               |

There is no motion outside a behavior class (no motion that applies in every behavior). The color keyframes
only ever go between a resting color and a lighter color; there is no darkening.

## Morph design

The palette tokens are `body`, `bar`, `stripe`, `glow`, `shine`, `eye`, `branch` and `flesh` (8; two more than
the 3–6 the style guide suggests, because the excited colors of the body and of the bars each need a token of
their own and the species cannot do without the stripe, the branch or the tongue). Morphs are expressed as differences in `Palette.morphs`; there
are no rules under a morph class.

| Morph (locale) | Body                     | Bars                    | Excited body (`glow`)       | Excited bars (`shine`) |
| -------------- | ------------------------ | ----------------------- | --------------------------- | ---------------------- |
| `ambilobe`     | Red `#cf4630`            | Blue `#2f7ec6`          | Bright orange-red `#f5713f` | Whitish `#eef0e4`      |
| `nosy-be`      | Turquoise blue `#2c9fb4` | Deeper blue `#2a62ad`   | Pale turquoise `#6fd6cb`    | Whitish `#eef0e4`      |
| `ambanja`      | Bluish green `#35a57e`   | Bluish purple `#6b55b9` | Yellow-green `#a9d44c`      | Whitish `#eef0e4`      |
| `sambava`      | Green `#4c9b3c`          | Red `#c9452f`           | Bright yellow `#e6c530`     | Brighter red `#ec5f40` |
| `tamatave`     | Deep red `#b3302b`       | Darker red `#7c1d26`    | Bright red `#e5503a`        | Brighter red `#a8262f` |

Blue and purple bars turn as whitish as the stripe; red bars stay red and only brighten (FR-010). Shared by
every locale: stripe `#eef0e4`, pupil and mouth `#2a1f1c`, branch `#8a623e`, tongue `#ec93a6`. Mono: `body`,
`glow`, `branch` and `flesh` are ink; `bar`, `shine`, `stripe` and `eye` are paper.

## Project Structure

```text
src/spinners/PantherChameleon.tsx          # metadata, palette, CSS, artwork, component (PantherChameleonSpinner)
src/spinners/PantherChameleon.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/pantherChameleon.test.tsx   # the spec requirements that can be checked structurally
```

The registration (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts` and the species table in the
README) consists of generated files and does not go into the species branch (the integrator runs
`pnpm run registry` after merging it).

## Complexity Tracking

| Deviation                                       | Why                                                                                                                                                                                                                                                 | Simpler alternative rejected because                                                                                                                                     |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 8 palette tokens (the style guide suggests 3–6) | The excited body color differs per locale and must be ink in mono, so it needs its own token. The excited bar color differs between blue-barred locales (whitish) and red-barred ones (brighter red) and must be paper in mono, so it needs one too | Layering a second copy of the body in the excited color would double the artwork; reusing another token would give a wrong color for the tongue, the branch or the pupil |
