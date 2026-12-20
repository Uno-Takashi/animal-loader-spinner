# Implementation Plan: Leopard gecko spinner

**Branch**: `002-leopard-gecko` (the spec directory name; the git branch is `feature/002-leopard-gecko`) | **Date**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a leopard gecko seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`). The
tail is made of nested segments; the same swing is layered with a delay that grows from base to tip, so that
the wave travels toward the tip. The blink is the opening and closing of eyelids that cover the eyes. There
are two behaviors (tail wave / tongue flick), and one cycle is 4 seconds in both. There are six morphs,
expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-lg-`. The period of every motion is a divisor of one cycle (4 seconds), so that nothing jumps at the seam.
The artwork without animation is the rest pose (tail straight, eyes open).

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | There is a per-species spec (002). Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | The tail wave, the blink and the tail-tip rattle become the motion. The toes are drawn as thin lines, with no adhesive toe pads. Nothing depicts a wall surface | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (body, tail, spots, eyes, tongue). In mono the body and the tail are ink, and the spots and the eyes are paper. Only morphs that really exist | PASS |
| V. Accessibility | Handled by the frame. No flashing (the blink is a small part opening and closing) | PASS |
| VI. Small, Verifiable Changes | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

| Part | Position | How it is drawn |
| --- | --- | --- |
| Head | y 7–30. Width 22 | A rounded triangle that is wide at the back. Wider than the neck (width 12) |
| Eyes | (41.6, 19.5) and (58.4, 19.5) | A bulge that sticks out slightly from the outline of the head + a dark ellipse + an eyelid (an ellipse in the body color, and a line for when it is closed) |
| Torso | y 27–65. Width 24 at the widest point | Widens from the neck to the belly and narrows at the hips. The lower end is rounded |
| Limbs | Shoulders y 35, hips y 57 | Polylines of width 4.6 (elbows and knees pointing outward). The toes are 5 lines of width 1.5. The toe tips are not spread |
| Tail | y 59–97 | 5 nested segments. The 2nd segment is the thickest (width 15.6), and it tapers toward the tip. A dark band on each segment |
| Spots | Head 4, torso 9 | Circles of radius 1–2 |
| Tongue | Below the tip of the snout (y 1.6–9) | A pink ellipse. By default it is hidden by squashing it vertically (`scaleY(0)`), and it is extended only in the "tongue flick" behavior |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-lg-b-<behavior>`. There is one artwork.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Tail wave | Tail wave | The 5 tail segments | `rs-lg-wag` | 2 s | Each segment swings ±7–13°. Each segment further toward the tip is delayed by another 0.25 s (they are nested, so the angles add up toward the tip) |
| Tail wave | Tail-tip rattle | From the 4th segment to the tip | `rs-lg-rattle` | 4 s | ±7° seven times, only between 78 and 94 % of the cycle |
| Tongue flick | Tongue in and out | Tongue | `rs-lg-flick` | 4 s | At 18–30 % and 58–70 % of the cycle, it extends, pulls back a little, extends again and retracts |
| Tongue flick | Head forward and back | Head | `rs-lg-nod` | 4 s | While the tongue is out, the head moves forward by just 1 |
| Tongue flick | Gentle tail sway | The 5 tail segments | `rs-lg-sway` | 4 s | 40 % of the amplitude of the tail wave, with each segment delayed by another 0.4 s |
| Both | Blink | The eyelids of both eyes | `rs-lg-blink` | 4 s | Closes and opens at 43–52 % of the cycle (fully closed for 3 %) |
| Both | Breathing | Torso | `rs-lg-breathe` | 2 s | The width grows by 4 % and returns |

## Morph design

The palette tokens are `body`, `tail`, `spot`, `eye` and `tongue`. Morphs are expressed as differences in
`Palette.morphs`.

| Morph | Body | Tail | Spots | Eyes | Mono |
| --- | --- | --- | --- | --- | --- |
| `normal` | Yellow `#f0be3c` | Pale purplish white `#ddd0e3` | Dark brown `#3a2a1c` | `#2a1d12` | The body and the tail are ink; the spots and the eyes are paper |
| `albino` | Pale orange `#f5c98b` | `#efcdb8` | Brown `#b47c5c` | Reddish `#a8483f` | Same |
| `mack-snow` | Whitish gray `#d3cfcb` | `#e0dbe2` | Black `#2a2625` | `#1c1a19` | Same |
| `blizzard` | Grayish pale purple `#cbc7d6` | Same as the body | Same as the body (they disappear) | `#2a2433` | The spots are ink too (not cut out) |
| `tangerine` | Orange `#f08a2c` | Orange `#f3a04a` | Brown `#8a4a1c` | `#2a1d12` | Same |
| `black-night` | Near black `#3d3638` | `#474043` | `#1d191a` | `#0f0d0e` | Same |

## Project Structure

```text
src/spinners/LeopardGecko.tsx          # artwork, palette, CSS, component (LeopardGeckoSpinner)
src/spinners/LeopardGecko.stories.tsx  # Playground, Mono, Showcase
tests/spinners/leopardGecko.test.tsx   # the spec requirements that can be checked structurally
tests/spinners/helpers.ts              # checks for the conventions every species follows (added in this PR; later species use it)
src/species.ts                         # one line of species metadata
src/spinners/ReptileSpinner.tsx        # one line in the generic component's lookup table
src/index.ts                           # export
```

Because this is the first species, the spinner core's US3 (species list, generic component, Gallery; T040–T044
of 001) also goes into this PR.

## Complexity Tracking

No violations.
