# Implementation Plan: Japanese pond turtle spinner

**Branch**: `019-japanese-pond-turtle` (the spec directory name; the git branch is `feature/019-japanese-pond-turtle`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Japanese pond turtle seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The tail, the limbs, and the head and neck are drawn first, and the shell is laid on top of
them (translating a part toward the shell tucks it under the shell; nothing shows through). There are two
behaviors. "Bask" (the default; a 6-second cycle) stretches out the neck, then the four limbs one at a time,
spreads the webbing of each foot, holds the pose, and slowly draws everything back without ever hiding it
completely. "Swim" (a 2-second cycle) rotates the limbs back and forth at their bases with the two diagonal
limbs paired, spreading the webbing on the backward stroke and folding it on the return. There is only the
one wild-type morph.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` property (`opacity` is not used; `scale` is applied to
the feet only, never to the shell). The prefix of class names and keyframes names is `rs-jp-`. For each
behavior, the period of every motion equals one cycle (6 seconds / 2 seconds), so nothing jumps at the seam.
The CSS is one template literal with no embedded expressions. The artwork without animation is the rest pose
(the neck and the limbs stretched out, the webbing spread).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Result |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (019). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | PASS   |
| II. Biological Accuracy           | Basking with the neck and the limbs stretched out, and paddling with the diagonal limbs paired, become the motion. The rear edge of the shell is serrated with a notch above the tail, there is one keel, and the feet are webbed to the toe tips. Club-shaped limbs, flippers, three keels and head markings of other species are not drawn. The shell does not show through and does not stretch or shrink. What could not be confirmed for this species itself (the basking pose, the paddling pattern, the feathering of the webbing, the number of claws) is written in the Sources of the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | PASS   |
| IV. Color and Mono                | Palette tokens (shell, seam, head, skin, eye). In mono the shell, the head and the skin are ink, and the seams, the keel and the eyes are paper. Only the wild-type morph                                                                                                                                                                                                                                                                                                                                                                                                                            | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (everything is a slow translation, rotation or widening of a foot)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The drawing order is tail → limbs → head and neck → shell (laid on top). Everything goes into a single `<g>`
(`rs-jp-all`). At rest the artwork spans x 14–86 and y 5–95.

| Part                        | Position                                                                                              | How it is drawn                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell                       | Center (50, 52). Width 48, height 58 (y 23–81), teeth down to y 84                                    | One path: an arc of the ellipse (radii 24 × 29) for the front and the sides, and straight segments for the rear edge, which alternate between 10 teeth outside the ellipse (5 on each side) and points on it. The middle point (50, 81), between the two rearmost teeth, is the notch. Laid on top of the head, the limbs and the tail. It does not move                           |
| Rim ring                    | Inside the shell, a band of width 5                                                                   | An elliptical line (radii 21.5 × 26.5) turned into dashes, giving seams (width 1) that divide the perimeter into 25 equal parts. The start of the dashes is offset so that a seam sits directly above the tail (it leads to the notch) and the middle of a scute (the nuchal) sits directly above the head. On the inner side of the band, an ellipse (radii 19 × 24) for the seam |
| Vertebral and costal scutes | 5 in the central column (width 12–20), 4 on each side of it                                           | One path of seams (width 1). The column boundaries zigzag so that the vertebrals are broad hexagons; 4 cross seams divide the column and 3 seams on each side divide the costals                                                                                                                                                                                                   |
| Keel                        | The center line, y 31–73                                                                              | 5 short vertical lines (width 2.2, round caps) in the seam color, one on each vertebral scute: a single, broken ridge                                                                                                                                                                                                                                                              |
| Head and neck               | Head y 5–17.5 (width 10.6), neck y 17.5–31 (width 6.6)                                                | A single path in the head color. The head is a small rounded shape, and the neck runs straight back (to under the shell). The eyes are 2 circles of radius 1.2                                                                                                                                                                                                                     |
| Forelimbs                   | From the bases (36, 34) and (64, 34), diagonally forward to the ankles (23.7, 23.7) and (76.3, 23.7)  | A line of width 6.5 (round caps), then a foot                                                                                                                                                                                                                                                                                                                                      |
| Hind limbs                  | From the bases (38, 70) and (62, 70), diagonally backward to the ankles (28.8, 83.1) and (71.2, 83.1) | A line of width 6.5 (round caps), then a foot 1.15 times the size of a forefoot                                                                                                                                                                                                                                                                                                    |
| Foot                        | At the ankle, pointing along the limb                                                                 | A filled fan (width 4.8 at the ankle, 12 at the toes, length 8.6) whose outer vertices are the five toe tips joined by straight lines = the webbing. Short claws (width 1.3, length 1.9) start at the toe tips: 5 on a forefoot, 4 on a hind foot                                                                                                                                  |
| Tail                        | y 80–95 (11 beyond the rearmost teeth). Width 4.8 at the base                                         | A pointed triangle in the skin color                                                                                                                                                                                                                                                                                                                                               |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-jp-b-<behavior>`. There is one artwork. Rules without
a behavior class contain no motion.

| Behavior | Motion                                | Target                        | keyframes       | Period | What it does                                                                                                                                                                                                                                                                                      |
| -------- | ------------------------------------- | ----------------------------- | --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bask     | The neck stretches out and draws back | Neck (together with the head) | `rs-jp-crane`   | 6 s    | 0–2% drawn back (9 back; the head still shows in front of the shell) → fully out by 16% → held until 84% → drawn back by 96%. Front-to-back translation only                                                                                                                                      |
| Bask     | The limbs stretch out and draw back   | The 4 limbs                   | `rs-jp-reach`   | 6 s    | 0–6% drawn back (translated toward the base; the amount is a per-limb variable, and the ankle stays outside the shell) → fully out by 20% → held until 70% → drawn back by 80%. The limbs follow in the order right fore, right hind, left hind, left fore, each 0.36 s (6%) after the one before |
| Bask     | The webbing spreads and folds         | The 4 feet                    | `rs-jp-fan`     | 6 s    | The width of the foot is 50% until the limb is out (20%), 100% from 30% to 62%, and 50% again by 70%. Each foot has the same delay as its limb                                                                                                                                                    |
| Swim     | The limbs swing back and forth        | The 4 limbs                   | `rs-jp-row`     | 2 s    | About the base, from forward (fore 25°, hind 35°) to backward (fore 35°, hind 16°) and back. Left fore and right hind have no delay; right fore and left hind are 1 s (half a cycle) later                                                                                                        |
| Swim     | The webbing feathers                  | The 4 feet                    | `rs-jp-feather` | 2 s    | The width of the foot is 100% from 0 to 42% (the backward stroke), 45% from 54% to 90% (the forward return). Each foot has the same delay as its limb                                                                                                                                             |
| Swim     | Body sway                             | Everything                    | `rs-jp-yaw`     | 2 s    | ±2° about the center of the shell                                                                                                                                                                                                                                                                 |
| Swim     | Tail sway                             | Tail                          | `rs-jp-sway`    | 2 s    | ±9° about its base, opposite to the body sway                                                                                                                                                                                                                                                     |

In "bask", stretching out takes 14% for the neck (2–16%) and 14% for a limb (6–20%); drawing back takes 12%
(84–96%) and 10% (70–80%), more than half of each. With the delays, the last limb is drawn back at 98% and
the neck starts again at 2% of the next cycle, so everything is drawn back for 4% of the cycle. Every foot is
spread from 48% to 62%. Through the swim motion the artwork stays within x 9–91 and y 5–97.

## Morph design

The palette tokens are `shell`, `seam`, `head`, `skin` and `eye`. There is only the wild-type morph, so there
are no overrides. `primary` is `shell` and `secondary` is `skin`.

| Morph    | Shell                     | Seam and keel        | Head                           | Skin (limbs, tail)           | Eye       | Mono                                                                                 |
| -------- | ------------------------- | -------------------- | ------------------------------ | ---------------------------- | --------- | ------------------------------------------------------------------------------------ |
| `normal` | Yellowish brown `#c8922e` | Dark brown `#74501a` | Grayish yellow-brown `#b39b5c` | Dark grayish brown `#7b6646` | `#2a2116` | The shell, the head and the skin are ink; the seams, the keel and the eyes are paper |

## Project Structure

```text
src/spinners/JapanesePondTurtle.tsx          # metadata, palette, CSS, artwork, component (JapanesePondTurtleSpinner)
src/spinners/JapanesePondTurtle.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: there is only one morph)
tests/spinners/japanesePondTurtle.test.tsx   # the spec requirements that can be checked structurally
```

Registering the species (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
the README) is not part of this PR (because the work runs in parallel, whoever integrates the branches runs
`pnpm run registry` later).

## Complexity Tracking

No violations.
