# Implementation Plan: Japanese gecko spinner

**Branch**: `007-japanese-gecko` (the name of the spec directory; the git branch is `feature/007-japanese-gecko`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the Japanese gecko clinging to a wall, seen from its back, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The body is drawn curved along a circle around the center of the frame, and in the behavior
"Wall walk" it goes once around that circle. Swinging the front half and the rear half of the body in opposite
directions makes the diagonal limbs move back and forth together and the trunk bend from side to side. The
tail is made of nested segments, each delayed more toward the tip. There are three behaviors (Wall walk / Eye
lick / Ambush), each with a 4-second cycle. There is only the one wild-type morph. It has neither an eyelid
element nor a blinking motion.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity` properties. The prefix for class names and
keyframes names is `rs-jg-`. The period of every motion is a divisor of one cycle (4 seconds), so nothing
jumps at the cycle boundary. The artwork without animation is the rest pose (clinging with the limbs spread,
the tongue retracted, no moth). The artwork does not extend outside the frame (0–100) at any moment of any
behavior.

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | A per-species spec (007) exists. Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | The wide toes with adhesive toe pads (lamellae), the slender tail and the eyes without eyelids are drawn. Stepping with the diagonal limbs, licking the eyes, and waiting in ambush and lunging become the motion. No eyelids, blinking, sucker-like toe tips or tongue extending toward the prey are drawn. Points that could not be confirmed for this species in primary literature are stated in the Sources of the spec | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (body, marking, eye, tongue, prey). In mono, the body is ink, and the markings and the eyes are paper. Only the wild-type morph | PASS |
| V. Accessibility | Handled by the frame. No flashing (the moth only disappears once per cycle, when it is caught) | PASS |
| VI. Small, Verifiable Changes | One species per PR. Videos and stills in color and mono are attached, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, from the back)

The body is drawn curved along a circle with center (50, 50) and radius 28 (the head at the upper left, the
tail tip at the lower right; heading clockwise). There is one artwork regardless of behavior.

| Part | Position | How it is drawn |
| --- | --- | --- |
| Head | (17–29, 34–49). Width 12 | A rounded egg shape. Wider than the neck (width about 8). A segment that can move (`rs-jg-head`) |
| Eyes | (19.2, 38.5), (28.4, 41.9) | A bulge protruding from the outline of the head (body color; radius 2.7) + a dark circle (radius 1.9). **There is no eyelid element** |
| Front half | From the shoulders to the middle of the trunk. Width 13.5 | A filled shape. One segment together with the forelimbs and the head (`rs-jg-front`) |
| Rear half | From the middle of the trunk to the hips | A filled shape. One segment together with the hind limbs and the tail (`rs-jg-rear`). It rotates about the same point as the front half (23.9, 60.1) |
| Limbs | Shoulders (17.8, 50.4), (26.2, 50.3); hips (27, 72), (32.5, 66.7) | Polylines of width 3.1 (elbows and knees pointing outward). One segment per limb (`rs-jg-fl`, `fr`, `hl`, `hr`) |
| Toes | At the end of each limb | 5 short lines of width 2.2, spread like a fan (the wide toes with adhesive toe pads). No discs |
| Tail | From the hips to (66, 73) | 3 nested segments (`rs-jg-t1`–`t3`). From a width of about 7 at the base, it narrows toward the tip and ends in a point. A thin dark ring on each segment |
| Markings | 1 on the head, 5 on the trunk, 5 on the tail | Chevron-shaped bands on the trunk (width 1.9) and short rings on the tail (width 1.5). Slightly darker than the body |
| Tongue | From the tip of the mouth to over the left and right eyes | 2 pink curves (width 2.3). Hidden by default with `scale(0)`; shown only in the behavior "Eye lick" |
| Prey (moth) | Just beyond the snout (33.5, 23) | 2 triangular wings and a thin body. Hidden by default with `opacity:0`; shown only in the behavior "Ambush" |

Placement (not motion; a `transform` under the behavior class):

| Behavior | Target | What it does | Use of the frame (measured values) |
| --- | --- | --- | --- |
| Wall walk | `rs-jg-pose` | Scales the body to 1.15× and moves it toward the inside of the circle (so that the outline survives at small sizes) | Over one lap, both x and y span 4.6–95.4 (91%) |
| Eye lick | `rs-jg-stage` | Scales the body to 1.35× and moves it to the center of the frame | x 8.2–91.7, y 15.2–84.7 |
| Ambush | `rs-jg-stage` | Scales the body to 1.3× and moves it down by the room the moth needs | x 10.8–89.7, y 5.1–91.2 |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-jg-b-<behavior>`. There is no motion without a
behavior class (because it does not blink).

| Behavior | Motion | Target | keyframes | Period | What it does |
| --- | --- | --- | --- | --- | --- |
| Wall walk | Going around the circle | The whole body (`rs-jg-orbit`) | `rs-jg-lap` | 4 s | Rotates 360° around the center of the frame at a constant speed |
| Wall walk | Stepping | Front half, rear half, head, limbs, the 3 tail segments (`rs-jg-sw`) | `rs-jg-step` | 1 s | Swings back and forth with a per-segment amplitude (`--rs-jg-a`). Front half +3° and rear half −3° (the bend of the trunk); forelimbs +15° and hind limbs −15° (the left and right limbs rotate in the same direction, so left fore and right hind, and right fore and left hind, move together); head −2°; tail −5°, −7°, −8° |
| Wall walk | Tail wave | The 3 tail segments | (delay of `rs-jg-step`) | 1 s | Each segment toward the tip is delayed by a further 0.15 s |
| Eye lick | Wiping with the tongue | The 2 tongues | `rs-jg-lick` | 4 s | It comes out only for 12–34% of the cycle, sweeps back and forth ±8° over the eye to wipe it, and retracts. The left tongue is delayed by 2 s (once each, in the order right eye → left eye) |
| Eye lick | Turning the head | Head (from the neck forward only) | `rs-jg-turn` | 4 s | While licking, it turns 6° toward the side of the eye being licked. The front half and the rear half, which carry the limbs, do not rotate (so that the feet do not slide on the wall; FR-012) |
| Ambush | Lunging | The whole body (`rs-jg-orbit`) | `rs-jg-pounce` | 4 s | It does not move for 0–72% of the cycle. At 72–76% it moves 22° forward along the circle. It holds until 80% and returns by 96% |
| Ambush | The moth flies | Moth | `rs-jg-flit` | 4 s | It moves about in small steps just beyond the snout, comes within reach of the snout at 74% and disappears at 76%. From 90% it reappears at its original position |
| Ambush | Wingbeat | The moth's wings | `rs-jg-flap` | 0.25 s | The width shrinks to 60% and returns |

## Morph design

The palette tokens are `body`, `spot`, `eye`, `tongue` and `prey`. There is only the wild-type morph, so there
is no `Palette.morphs`.

| Morph | Body | Marking | Eye | Tongue | Prey | Mono |
| --- | --- | --- | --- | --- | --- | --- |
| `normal` | Gray-brown `#a09382` | Slightly darker gray-brown `#7d7162` | `#2a2622` | Pink `#e58a9b` | Dull yellow-brown `#b59a63` | The body, the tongue and the prey are ink; the markings and the eyes are paper |

## Project Structure

```text
src/spinners/JapaneseGecko.tsx          # artwork, palette, CSS, component (JapaneseGeckoSpinner)
src/spinners/JapaneseGecko.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: there is only one morph)
tests/spinners/japaneseGecko.test.tsx   # the spec requirements that can be checked structurally
```

The species list, the generic component and the public exports (`src/species.ts`, `src/spinners/registry.ts`,
`src/index.ts`) are generated files and are regenerated in the registry PR. They are not committed on this
branch.

## Complexity Tracking

No violations.
