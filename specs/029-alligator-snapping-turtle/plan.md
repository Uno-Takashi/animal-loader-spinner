# Implementation Plan: Alligator snapping turtle spinner

**Branch**: `029-alligator-snapping-turtle` (the spec directory name; the git branch is `feature/029-alligator-snapping-turtle`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an alligator snapping turtle seen from the side (head to the left), in SVG, inside the spinner core's
frame (`SpinnerFrame`). The limbs, the tail, the neck and the head are drawn first, and the shell is laid on
top of them. The head is two parts that turn about the jaw joint: a skull drawn raised and a lower jaw drawn
dropped, with the inside of the mouth as a gray wedge between them and the lure standing on the lower jaw.
There are three behaviors. "Snap" (the default; a 4-second cycle) keeps the lure wriggling, then shuts the
jaws in 0.16 seconds, holds them shut, and opens them again over 2 seconds. "Lure" (a 2-second cycle) moves
only the lure: its two free ends bend up and down, out of step. "Walk" (a 3-second cycle) holds the mouth
shut and the head forward as a pose and swings the four limbs, the two diagonal limbs together. There is only
the one wild-type morph.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` property (`opacity` is not used; `scale` is applied
only to the inside of the mouth and to the lure, never to the shell). The prefix of class names and keyframes
names is `rs-as-`. For each behavior, the period of every motion divides that behavior's cycle, and the
longest equals it (4 s / 2 s / 3 s), so nothing jumps at the seam. No rule without a behavior class has
motion. The CSS is one template literal with no embedded expressions. The artwork without animation is the
rest pose (jaws agape, the lure standing in the mouth); the shut mouth of "walk" is a static transform under
the behavior class, so it holds under reduced motion.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| I. Spec-First                     | There is a per-species spec (029). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | PASS   |
| II. Biological Accuracy           | Shutting the jaws at great speed, luring with the appendage on the tongue while lying motionless, and walking on the bottom instead of swimming become the motion. Three rows of keels, a very large head with a hooked beak, an eye on the side of the head, and a long tail with bumps are drawn. Teeth, a tongue outside the mouth, flippers, swimming strokes and prey are not drawn. The inside of the mouth is the gray the sources give it, not black, and the lure is the only pink in it. What could not be confirmed for this species (the gait, the details of the lure's motion, how the jaws shut, the serrated rear edge, the pattern of the lining of the mouth) is written in the Sources of the spec. The legal status in Japan is written in the Assumptions | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | PASS   |
| IV. Color and Mono                | Palette tokens (shell, shade, keel, skin, mouth, dark, lure): seven, one more than the usual six, because the eye has to stay dark while the inside of the mouth must not be. In mono the shell, the far keels, the skin and the lure are ink, and the near keels, the rim, the inside of the mouth and the eye are paper. Only the wild-type morph                                                                                                                                                                                                                                                                                                                                                                                                                            | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the fastest change, the shutting of the jaws, happens once per 4-second cycle)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head to the left)

The drawing order is limbs → tail → neck → head (lower jaw, then skull) → far keels → shell → rim → near
keels. Everything sits in one `<g>` shifted up by 4 so that the animal is centered vertically; the
coordinates below are the ones written in the artwork (before that shift). At rest the artwork spans x
10–93.5 and y 37–73 (33–69 after the shift); in "walk" the beak reaches x 8.

| Part                | Position                                                                                                       | How it is drawn                                                                                                                                                                                                                                                                                                                                                    |
| ------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Shell               | x 33.5–74 (40.5 long), y 38–65.5                                                                               | One path in the shell color. The upper outline is 10 straight segments that go up and down between 6 valleys and 5 peaks (the middle row of keels; each peak stands toward the rear of its scute, 4.5 above the dome). The rear, the lower edge and the front are curves. Laid on top of the neck, the limbs and the base of the tail. It does not move on its own |
| Far row of keels    | Behind the shell, in the 4 inner valleys of the outline                                                        | One path of 4 triangles in the shade color, drawn before the shell. Each apex stands 1 to the rear of a valley and about 3.5 above it, lower than the tallest peak beside it                                                                                                                                                                                       |
| Near row of keels   | On the face of the shell, y 49.5–57                                                                            | One path of 4 triangles (6 wide, 5 high, apex toward the rear) in the keel color                                                                                                                                                                                                                                                                                   |
| Rim                 | Along the front and the lower edge of the shell                                                                | A line of width 1 in the keel color. In mono it is paper, and separates the shell from the neck and the limbs                                                                                                                                                                                                                                                      |
| Neck and throat     | A disc of radius 11 about the jaw joint (31, 56)                                                               | A circle in the skin color. The skull and the lower jaw turn on it without opening a gap; its right half is under the shell                                                                                                                                                                                                                                        |
| Skull               | Drawn level from the jaw joint (31, 56) to the beak tip (8.8, 60), 11 high, then turned up 30° about the joint | One path in the skin color: the jaw line, the beak hooked 4 below it, the rounded snout and the flat top. The eye is a circle of radius 1.3 in the dark color                                                                                                                                                                                                      |
| Lower jaw           | Drawn level from the joint to x 11, 6 deep, then turned down 14° about the joint                               | One path in the skin color; its tip rises 2 above the jaw line and sits behind the hook of the beak                                                                                                                                                                                                                                                                |
| Inside of the mouth | Between the jaws (44° at rest)                                                                                 | A triangle in the mouth color (one flat mid gray; no pattern, no darker throat) with its corner at the joint, drawn in the lower jaw's coordinates: along the jaw to x 12.5 and up to (17.3, 42.8), under the skull                                                                                                                                                |
| Lure                | On the lower jaw, at x 14.6–26.8                                                                               | A body (an ellipse 3.6 × 2.4 at (20.5, 55.5)) and two ends in the lure color, each two segments of width 1.9 with round caps: one toward the front and one toward the back, each curling up. Every point is inside the wedge of the mouth                                                                                                                          |
| Limbs               | Bases at y 62 under the shell (near fore x 41, far fore x 46, far hind x 61, near hind x 66)                   | A line of width 6.5 (round caps) and length 5.6–6.3 to the ankle, then 3 claws (width 1.3) pointing forward and down. The far pair shows between the near pair                                                                                                                                                                                                     |
| Tail                | x 69–93.5, 10 thick at the base                                                                                | One path in the skin color: a tapering shape that curves down to the tip, with 4 half-disc bumps (radius 1.6 to 1.1) along its upper side                                                                                                                                                                                                                          |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-as-b-<behavior>`. There is one artwork. Rules without
a behavior class contain no motion.

| Behavior   | Motion                         | Target                                                | keyframes           | Period | What it does                                                                                                                                                                                                                                            |
| ---------- | ------------------------------ | ----------------------------------------------------- | ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Snap, Lure | The ends of the lure bend      | The 2 ends and their 2 tips                           | `rs-as-wriggle`     | 1 s    | Each end turns about its base between −12° and +32° (the back end mirrored), rising toward the roof of the mouth. The back end is 0.5 s behind the front end, and each tip turns by the same angles 0.25 s behind its end, so a bend travels outward    |
| Snap, Lure | The lure rocks                 | The whole lure                                        | `rs-as-sway`        | 2 s    | ±4° about the point where it sits on the tongue                                                                                                                                                                                                         |
| Snap       | The lower jaw shuts            | Lower jaw (with the inside of the mouth and the lure) | `rs-as-bite`        | 4 s    | Open until 34% → up 41° by 38% (0.16 s) → held until 48% → open again by 98% (2 s)                                                                                                                                                                      |
| Snap       | The skull comes down           | Head (skull and lower jaw)                            | `rs-as-nod`         | 4 s    | Down 18° at the same stops, so the two jaws meet                                                                                                                                                                                                        |
| Snap       | The inside of the mouth closes | The wedge                                             | `rs-as-shut`        | 4 s    | Squeezed toward the lower jaw to 8% of its height at the same stops                                                                                                                                                                                     |
| Snap       | The lure disappears            | The lure                                              | `rs-as-hide`        | 4 s    | Full size until 34% → scaled to 0 by 37% → until 48% → full size by 54%                                                                                                                                                                                 |
| Walk       | Pose                           | Head, lower jaw, wedge, lure                          | (static transforms) | –      | Head down 24°, lower jaw up 41°, wedge at 8%, lure scaled to 0. No animation, so the pose holds under reduced motion                                                                                                                                    |
| Walk       | The limbs step                 | The 4 limbs                                           | `rs-as-step`        | 3 s    | About the base: from 16° forward back to 16° backward over 65% of the cycle (the foot on the bottom), then lifted 1.5 and brought forward over 35%. Linear. Near fore and far hind have no delay; far fore and near hind are 1.5 s (half a cycle) later |
| Walk       | The body rocks                 | Everything except the limbs                           | `rs-as-rock`        | 1.5 s  | ±1° about (52, 62), once per step of a pair                                                                                                                                                                                                             |
| Walk       | The tail sways                 | Tail                                                  | `rs-as-drag`        | 3 s    | ±3° about its base                                                                                                                                                                                                                                      |

The skull is 30° above and the lower jaw 14° below the level line, 44° apart. Shut, the lower jaw has turned
41° toward the skull, which leaves 3° between them: the wedge, squeezed to 8% (about 4°), fills that gap and
shows as a thin line of the mouth, and whatever is above the skull's jaw line is covered by the skull, which
is drawn later. While the jaws move, the wedge is always at least as tall as the gap. In "snap" the jaws are
agape for 36% of the cycle (1.44 s; only the lure moves then, which is hard to see at 120 px, so it is
short), shutting for 4%, shut for 10% and opening for 50%.

## Morph design

The palette tokens are `shell`, `shade`, `keel`, `skin`, `mouth`, `dark` and `lure`. There is only the
wild-type morph, so there are no overrides. `primary` is `shell` and `secondary` is `skin`.

| Morph    | Shell                | Shade (far keels)      | Keel (near keels, rim) | Skin (head, neck, limbs, tail) | Mouth (inside of the mouth) | Dark (eye)                | Lure           | Mono                                                                                            |
| -------- | -------------------- | ---------------------- | ---------------------- | ------------------------------ | --------------------------- | ------------------------- | -------------- | ----------------------------------------------------------------------------------------------- |
| `normal` | Dark brown `#6f5a45` | Darker brown `#57452f` | Light brown `#b39c74`  | Yellowish brown `#9b8560`      | Warm gray `#6c6663`         | Dark gray-brown `#3d302c` | Pink `#ea6f8b` | The shell, the shade, the skin and the lure are ink; the keel, the mouth and the dark are paper |

The mouth color (spec FR-020) was chosen by rendering candidates on both backgrounds. It is a gray whose
three channels are within 9 of each other, so it has almost no hue next to the yellowish-brown skin. Its
relative luminance (0.136) is between the shell (0.111) and the skin (0.246): darker than the jaws around
it, so it reads as the inside, and far from the eye (0.033). Contrast ratios: 3.3 against the dark background
`#0d1117` (the former near-black gave 1.5 and merged with the page), 5.6 against white, 1.6 against the
skin, and 1.9 against the lure, which is both lighter and the only saturated color in the mouth. Rejected
after looking at them: lighter grays (too close to the skin), a mauve gray (reads as flesh, but the sources
say gray), dark flecks for the camouflage (noise beside the lure at spinner sizes), and a darker throat
behind the lure (shading, which the flat style does not use). The eye keeps the `dark` token. The closed
mouth of "snap" and "walk" is the same wedge squeezed to a line, so it is now a gray line.

## Project Structure

```text
src/reptiles/alligator-snapping-turtle.tsx          # metadata, palette, CSS, artwork, component (AlligatorSnappingTurtleSpinner)
src/reptiles/alligator-snapping-turtle.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: there is only one morph)
tests/reptiles/alligator-snapping-turtle.test.tsx   # the spec requirements that can be checked structurally
```

Registering the species (`src/index.ts`, `src/<group>.ts`, `src/registry/`, the species table in
the README) is not part of this PR (because the work runs in parallel, whoever integrates the branches runs
`pnpm run registry` later).

## Complexity Tracking

No violations.
