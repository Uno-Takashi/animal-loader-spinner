# Implementation Plan: Crested gecko spinner

**Branch**: `008-crested-gecko` (the spec directory name; the git branch is `feature/008-crested-gecko`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a crested gecko clinging upright to a trunk, head up, seen directly from the side, in SVG, inside the
spinner core's frame (`SpinnerFrame`). The crest is part of the outline of the head and the torso. The tongue
is one curved line that is hidden by scaling it to nothing at the tip of the mouth; in the "eye lick" behavior
it grows out and its tip sweeps across the eye. In the "leap" behavior the body stays in the middle, turns and
leans, while two trunks slide past it, so that the view appears to follow the animal. There
are two behaviors (eye lick / leap), and one cycle is 4 seconds in both. There are six morphs, expressed as
palette differences plus pattern elements that are hidden by default and shown under the morph's class.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-cg-`. The period of every motion is a divisor of one cycle (4 seconds), so that nothing jumps at the
seam. The artwork without animation is the rest pose (limbs on the trunk, tail tip hooked around the trunk,
tongue retracted, the second trunk outside the frame). No expression is interpolated into the CSS string.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                             | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (008). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                           | PASS   |
| II. Biological Accuracy           | Licking the lidless eye and leaping through the trees become the motion; the crest, the wide toes and the tail tip that holds on become the shape. No eyelids, no blink, no prey or fruit, no gliding membrane and no regrown tail are drawn. The unsourced order of the tail letting go and hooking again is stated in the spec as a stylization | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                   | PASS   |
| IV. Color and Mono                | Palette tokens (body, pattern, eye, tongue, trunk). In mono the body, the trunk and the tongue are ink, and the eye and a morph's pattern are paper. Both behaviors come across through the motion of shapes (the tongue loop in front of the snout covering the eye; the body flying from one trunk to the other). Only morphs that really exist | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the tongue is a small part going out and in; the trunks slide past)                                                                                                                                                                                                                                            | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                    | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The body is drawn lying down, head to the right, and one group stands it up with
`rotate(-90 47.5 52.5)`: (x, y) goes to (y − 5, 100 − x), so the head is up and the belly faces the trunk on the
right. The table gives the lying coordinates, except for the trunks.

| Part     | Position                                                        | How it is drawn                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunks   | x 63–69 and x 31–37, y 3–97 (in the frame)                      | Two identical upright rectangles with rounded ends, outside the body's group. The second one is outside the frame at rest (60 to the left)                                                                                                                                                                                                                                                                                      |
| Tail     | From the base (36, 52) to the left and down                     | 3 nested segments drawn as lines of width 7.4, 5.4 and 3.6: an arc to (15.5, 59), down across the trunk to (12.6, 73), and a hook that ends beyond the trunk at (21.6, 75.6). No crest                                                                                                                                                                                                                                          |
| Torso    | x 34–69, y 41–62                                                | A rounded shape, slightly arched. The crest is a second subpath of the same outline (wound the same way, so that it cannot leave a hole): 5 points along the back, 3 units high at the neck and fading to 1 unit toward the hips                                                                                                                                                                                                |
| Limbs    | Hip (38.5, 55), shoulder (61, 55.5)                             | The two limbs on the near side, as polylines of width 4.8 (knee forward, elbow backward) that end on the near edge of the trunk. 4 toes per foot as lines of width 2.5 that fan out over the trunk                                                                                                                                                                                                                              |
| Head     | x 64–93, y 37.5–57                                              | A large wedge with a flat top that slopes down to the snout. The crest is a second subpath: 7 points from the nape to just in front of the eye, tallest (6 units) above the eye (apex at (79.4, 31.4))                                                                                                                                                                                                                          |
| Eye      | Center (79.5, 43.2)                                             | One circle of radius 3.6, close under the crest. No eyelid element                                                                                                                                                                                                                                                                                                                                                              |
| Mouth    | (91.6, 51.6)–(77.6, 52)                                         | A thin curved line in the eye color (width 0.9)                                                                                                                                                                                                                                                                                                                                                                                 |
| Tongue   | From the tip of the mouth (91, 52.4) to (82.2, 41.6) on the eye | One curved line of width 2.6 that loops out in front of the snout (as far as x 95) and back to the eye. By default it is hidden by scaling it to nothing at the tip of the mouth (`scale(0)`); it is extended only in the "eye lick" behavior                                                                                                                                                                                   |
| Patterns | On the head, the torso, the limbs and the first tail segment    | Hidden by default (`opacity:0`), all in the pattern color: `rs-cg-dor` (a filled band on the back with a ragged lower edge, and a patch on top of the head), `rs-cg-pin` (a line of width 1.5 along the edge of the back and of the head), `rs-cg-har` (short dashes of width 2.8 on the flank, the knee, the elbow and the tail), `rs-cg-dot` (dots of width 2.1), `rs-cg-tig` (lines of width 1.8 running down from the back) |

The body is drawn after the trunks, so the toes and the tail lie over the trunk.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-cg-b-<behavior>`. There is one artwork.

| Behavior | Motion                          | Target                 | keyframes                | Period | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------- | ------------------------------- | ---------------------- | ------------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eye lick | Tongue out and in               | Tongue                 | `rs-cg-lick`             | 4 s    | Twice per cycle (12–34 % and 58–80 %): it grows out of the tip of the mouth in 5 %, its tip sweeps over the eye and back (the line turns from +8° to −8° and back to +8° around the tip of the mouth), and it shrinks back in 5 %. Out for 44 % of the cycle. Every frame, the hidden ones included, writes both functions (`scale(0) rotate(0deg)` while hidden), so the tongue grows and shrinks between two transform lists of the same shape                                                                    |
| Eye lick | Lifting the head                | Head (with the tongue) | `rs-cg-tilt`             | 4 s    | While the tongue is out, the head turns 4° upward around the neck (66, 49)                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Leap     | Push-off, turn, flight, landing | The whole body         | `rs-cg-jump`             | 4 s    | Rest until 13 %; pressed toward the trunk at 17 %; the turn between 17 and 24 % (the width goes to 0.4, changes sign in one step of 0.01 % and widens again, so it never becomes a line) while the body leans 55° toward the next trunk, which puts the snout about 35° above the horizontal; the lean is held in the air until 31 %, when the snout meets the trunk; the body swings upright against it by 35 %; rest from 39 to 63 %. The way back is the mirror image, 50 % later. At rest for 48 % of the cycle |
| Leap     | Stretching the limbs            | The 2 limbs            | `rs-cg-kick`             | 2 s    | Once per leap: between 23 and 31 % of the cycle the forelimb is turned 46° forward and the hind limb 46° backward around the shoulder and the hip (the angle comes from `--rs-cg-a`)                                                                                                                                                                                                                                                                                                                                |
| Leap     | Letting go and hooking again    | The 3 tail segments    | `rs-cg-free`             | 2 s    | Once per leap: between 10 and 17 % of the cycle each segment turns by its own angle (+34°, −10°, −10°), which swings the tail clear of the trunk before the feet leave it; it holds until 32 % and hooks again by 41 %                                                                                                                                                                                                                                                                                              |
| Leap     | Trunks passing                  | The 2 trunks           | `rs-cg-go`, `rs-cg-come` | 4 s    | The trunk it leaves slides 60 to the right, out of the frame, between 19 and 31 %; the next one slides in from the left between 24 and 35 %. On the way back they do the reverse                                                                                                                                                                                                                                                                                                                                    |
| Both     | Breathing                       | Torso                  | `rs-cg-breathe`          | 2 s    | The height grows by 3.5 % and returns                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

The eye has no motion in either behavior (no blink).

## Morph design

The palette tokens are `body`, `spot`, `eye`, `tongue` and `trunk`. Morphs are expressed as differences in
`Palette.morphs`, and as which pattern elements are shown under `rs-cg-m-<morph>`.

| Morph       | Body                         | Pattern (`spot`)     | Pattern elements shown   | Mono                                                                                                            |
| ----------- | ---------------------------- | -------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `normal`    | Tan `#cf9552`                | (not shown)          | None                     | The body, the trunk and the tongue are ink; the eye is paper. The pattern token is ink too (nothing is cut out) |
| `tiger`     | Pale yellowish tan `#d6b35c` | Brown `#96602f`      | `rs-cg-tig`              | The pattern is paper                                                                                            |
| `flame`     | Orange `#d9783a`             | Cream `#f5e3b5`      | `rs-cg-dor`              | Same                                                                                                            |
| `harlequin` | Dark reddish brown `#99402e` | Cream `#f5e3b5`      | `rs-cg-dor`, `rs-cg-har` | Same                                                                                                            |
| `pinstripe` | Grayish brown `#9c8466`      | Cream `#f3e6c4`      | `rs-cg-pin`              | Same                                                                                                            |
| `dalmatian` | Pale orange `#e8a878`        | Near black `#2e221b` | `rs-cg-dot`              | Same                                                                                                            |

Other colors: eye and mouth `#3b2516`, tongue `#e58a9b`, trunk `#7d5a3c`.

## Project Structure

```text
src/reptiles/crested-gecko.tsx          # artwork, palette, CSS, component (CrestedGeckoSpinner)
src/reptiles/crested-gecko.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/reptiles/crested-gecko.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/index.ts`, `src/<group>.ts`, `src/registry/`, the species table in
`README.md`) are rebuilt by the integrator with `pnpm run registry` after this branch is merged.

## Complexity Tracking

No violations.
