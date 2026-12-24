# Implementation Plan: Japanese gecko spinner

**Branch**: `007-japanese-gecko` (the name of the spec directory; the git branch is `feature/007-japanese-gecko`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the Japanese gecko clinging to a wall, seen from its back, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The body is drawn curved along a circle around the center of the frame, and in the behavior
"Wall walk" it goes once around that circle at a steady speed, in 8 strides. A foot that is on the wall stays
at one place in the frame: each limb sits in a group that turns backward about the center of the circle
exactly as fast as the body goes forward, and swings forward to the next foothold in the rest of the stride.
Each limb is two segments that turn about the foot and about the elbow or knee, so that the limb bends and
stretches between the planted foot and the shoulder or hip that moves on. The two diagonal pairs are half a
stride apart. The front half and the rear half of the body swing in opposite directions once per stride, so
the trunk bends from side to side. The tail is made of nested segments, each delayed more toward the tip.
There are three behaviors (Wall walk / Eye lick / Ambush), each with a 4-second cycle. There is only the one
wild-type morph. It has neither an eyelid element nor a blinking motion.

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
| II. Biological Accuracy | The wide toes with adhesive toe pads (lamellae), the slender tail and the eyes without eyelids are drawn. Stepping with the diagonal limbs while the attached feet hold their place, licking the eyes, and waiting in ambush and lunging become the motion. No eyelids, blinking, sucker-like toe tips, tongue extending toward the prey or feet sliding over the wall are drawn. Points that could not be confirmed for this species in primary literature are stated in the Sources of the spec | PASS |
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
| Front half | From the shoulders to the middle of the trunk. Width 13.5 | A filled shape. One segment together with the head (`rs-jg-front`). It does not carry the forelimbs |
| Rear half | From the middle of the trunk to the hips | A filled shape. One segment together with the tail (`rs-jg-rear`). It does not carry the hind limbs. It rotates about the same point as the front half (23.9, 60.1) |
| Trunk group | Front half + rear half | `rs-jg-bod`. The part that lunges in the behavior "Ambush". Drawn over the limbs, so it hides where they join it |
| Limbs | Shoulders (17.8, 50.4), (26.2, 50.3); hips (27, 72), (32.5, 66.7). Elbows (12.7, 54.3), (29.9, 55.5) pointing backward and outward; knees (20, 73.2), (34, 59.8) pointing forward and outward | Per limb, a group `rs-jg-st` (in document order: left fore, right fore, left hind, right hind; the right fore and the left hind also carry `rs-jg-p2`) holding a lower segment (`rs-jg-fl1`, `fr1`, `hl1`, `hr1`; from the foot to the elbow or knee) with the upper segment nested in it (`rs-jg-fl2`, …; from the elbow or knee to 1.5 past the shoulder or hip, under the trunk) and the toes. Lines of width 3.1 with round ends. Segment length 6.4 in the forelimbs and 7.1 in the hind limbs |
| Feet | (9.1, 49), (34.4, 51), (21.8, 80.1), (40.8, 61.8): the foothold in the middle of the planted phase. The forefeet are level with their shoulders along the circle (1° and 3° ahead) | The end of the lower segment. The pivot of the lower segment |
| Toes | At each foot, outside the limb segments | 5 short lines of width 2.2, spread like a fan (the wide toes with adhesive toe pads). No discs. They do not turn with the limb segments: a planted foot keeps its direction |
| Tail | From the hips to (66, 73) | 3 nested segments (`rs-jg-t1`–`t3`). From a width of about 7 at the base, it narrows toward the tip and ends in a point. A thin dark ring on each segment |
| Markings | 1 on the head, 5 on the trunk, 5 on the tail | Chevron-shaped bands on the trunk (width 1.9) and short rings on the tail (width 1.5). Slightly darker than the body |
| Tongue | From the tip of the mouth to over the left and right eyes | 2 pink curves (width 2.3). Hidden by default with `scale(0)`; shown only in the behavior "Eye lick" |
| Prey (moth) | Just beyond the snout (33.5, 23) | 2 triangular wings and a thin body. Hidden by default with `opacity:0`; shown only in the behavior "Ambush" |

Placement (not motion; a `transform` under the behavior class):

| Behavior | Target | What it does | Use of the frame (measured values) |
| --- | --- | --- | --- |
| Wall walk | `rs-jg-pose` | Scales the body and the limbs to 1.15× and moves them toward the inside of the circle (so that the outline survives at small sizes). In the coordinates of the artwork the center of the circle is then at (42.7, 52.61) | Over one lap, both x and y span 4.4–95.6 (91%; the toe tips of the left hind foot, at radius 45.6 with the line width) |
| Eye lick | `rs-jg-stage` | Scales the body to 1.35× and moves it to the center of the frame | x 9.4–91.7, y 15.8–84.7 |
| Ambush | `rs-jg-stage` | Scales the body to 1.3× and moves it down by the room the moth needs | x 10.4–89.7, y 5.1–91.2 (the body alone: y 18.6–91.2) |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-jg-b-<behavior>`. There is no motion without a
behavior class (because it does not blink).

Walking without sliding: the distance the body travels in one stride (45° of the lap) equals the step of
every foot (45° about the same center), and while a foot is planted its group turns backward at the speed of
the lap. Both motions are linear in time, so they cancel at every moment, not only at the keyframes. The
drawn pose (no animation) is the middle of the planted phase of all four limbs.

| Behavior | Motion | Target | keyframes | Period | What it does |
| --- | --- | --- | --- | --- | --- |
| Wall walk | Going around the circle | The whole body (`rs-jg-orbit`) | `rs-jg-lap` | 4 s | Rotates 360° around the center of the frame at a constant speed (90° per second) |
| Wall walk | Planting and stepping | The 4 limb groups (`rs-jg-st`) | `rs-jg-plant` | 0.5 s | Turns about the center of the circle. From 70% of the stride through 0% to 30% (the planted phase, 60%) it turns from +13.5° to −13.5° linearly: 27° in 0.3 s = 90° per second backward, which cancels the lap exactly, so the foot and its toes stay at one place in the frame. From 30% to 70% (the swing, 0.2 s) it eases from −13.5° to +13.5°: with the lap, the foot moves 45° (one eighth of the lap) ahead to the next foothold. The right fore and the left hind (`rs-jg-p2`) are delayed by 0.25 s, so the two diagonal pairs step in turn, and for 0.05 s at each change all four feet are on the wall |
| Wall walk | Bending and stretching the limbs | The 8 limb segments (`rs-jg-ik`) | `rs-jg-reach` | 0.5 s | Each segment turns about its pivot (the lower one about the foot, the upper one about the elbow or knee) from 0° at 0% to `--rs-jg-a` at 30% (about to lift) and `--rs-jg-b` at 70% (just put down), linearly while planted and eased in the swing. The angles are the two-segment solution that keeps the far end of the limb at the shoulder or hip when the body is 13.5° past (a) or 13.5° short of (b) the drawn pose, with the swing of the trunk at that moment included. Between those poses the far end is at most 0.8 away from the shoulder or hip while planted and 2.2 in the swing, under the trunk. Same delay as the limb's group |
| Wall walk | Bending the trunk | Front half, rear half, head, the 3 tail segments (`rs-jg-sw`) | `rs-jg-step` | 0.5 s | Swings back and forth with a per-segment amplitude (`--rs-jg-a`). Front half +3° and rear half −3° (the bend of the trunk); head −2°; tail −5°, −7°, −8°. Delayed by 0.375 s, so the trunk is straight in the middle of each pair's planted phase and bent most just after a pair is put down (the front half turned toward the side of the forefoot that is behind) |
| Wall walk | Tail wave | The 3 tail segments | (delay of `rs-jg-step`) | 0.5 s | Each segment toward the tip is delayed by a further 0.075 s (delays 0.3, 0.225 and 0.15 s) |
| Eye lick | Wiping with the tongue | The 2 tongues | `rs-jg-lick` | 4 s | It comes out only for 12–34% of the cycle, sweeps back and forth ±8° over the eye to wipe it, and retracts. The left tongue is delayed by 2 s (once each, in the order right eye → left eye). Every frame, the hidden ones included, writes both functions (`scale(0) rotate(0deg)` while hidden), so the tongue grows and shrinks between two transform lists of the same shape |
| Eye lick | Turning the head | Head (from the neck forward only) | `rs-jg-turn` | 4 s | While licking, it turns 6° toward the side of the eye being licked. The front half and the rear half, which carry the limbs, do not rotate (so that the feet do not slide on the wall; FR-012) |
| Ambush | Lunging | Trunk, head and tail (`rs-jg-bod`) | `rs-jg-pounce` | 4 s | It does not move for 0–72% of the cycle. At 72–76% it moves 10° forward along the circle. It holds until 80% and returns by 96%. The limb groups are not moved, so all four feet stay where they are (10° is what the left hind limb can reach without straightening: it uses 88% of its length) |
| Ambush | The limbs follow the lunge | The 8 limb segments (`rs-jg-ik`) | `rs-jg-lunge` | 4 s | The same times as `rs-jg-pounce`. Each segment turns to its `--rs-jg-a` pose (the body gone forward past the foot), which leaves the far end of the limb at most 1.3 away from the shoulder or hip, under the trunk |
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
