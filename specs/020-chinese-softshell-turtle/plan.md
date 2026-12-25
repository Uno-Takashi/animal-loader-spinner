# Implementation Plan: Chinese softshell turtle spinner

**Branch**: `020-chinese-softshell-turtle` (the spec directory name; the git branch is `feature/020-chinese-softshell-turtle`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Chinese softshell turtle seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The tail, the limbs, and the head and neck are drawn first, and the shell is laid on top of
them (translating the neck toward the tail slides it under the shell; nothing shows through). The artwork is
drawn with the neck fully stretched. There are three behaviors. "Snorkel" (the default; a 6-second cycle)
stretches the neck slowly until the snout tip reaches the surface, where two ripple rings spread from it and
fade, and then draws the neck back slowly. "Swim" (a 2-second cycle) rotates the limbs back and forth at
their bases with the two diagonal limbs paired, spreading the webbing on the backward stroke and folding it
on the return. "Strike" (a 3-second cycle) waits with the neck drawn back, shoots it out in 6% of the cycle
and draws it back slowly. There are two morphs, the wild type and the albino, which differ in colors only.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity` properties (`opacity` on the ripple rings
only; `scale` on the ripple rings and the feet only, never on the shell). The prefix of class names and
keyframes names is `rs-st-`. For each behavior, the period of every motion is a divisor of one cycle (6
seconds / 2 seconds / 3 seconds), so nothing jumps at the seam. The CSS is one template literal with no
embedded expressions. The artwork without animation is the rest pose (the neck stretched, the limbs out, the
webbing spread, the ripples invisible).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Result |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (020). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                                                                                                                                                                    | PASS   |
| II. Biological Accuracy           | Breathing through the snout like a snorkel, snatching at prey from the resting position and swimming with webbed feet become the motion. The shell is a smooth oval without scutes, the snout is a tube, and each foot has three claws. Seams, keels, a serrated rim, club-shaped limbs, flippers and a long tail are not drawn. What could not be confirmed (the albino's appearance from a page that opens, the limb pattern in swimming for softshells, the timing of the strike) is written in the Sources of the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                                                                                                                                                                            | PASS   |
| IV. Color and Mono                | Palette tokens (shell, blotch, skin, eye, water). In mono the shell, the skin and the ripples are ink, and the blotches and the eyes are paper. The albino overrides four colors and makes the blotches ink in mono                                                                                                                                                                                                                                                                                                        | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the ripples fade in and out over 0.2 s and 1.3 s; the strike is a movement, not a change of brightness)                                                                                                                                                                                                                                                                                                                                                                                 | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                                                                                                                                                                             | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The drawing order is ripple rings → tail → limbs → head and neck → shell → blotches. Everything except the
rings goes into a single `<g>` (`rs-st-all`). At rest the artwork spans x 12–88 and y 9.5–96.

| Part          | Position                                                                                                       | How it is drawn                                                                                                                                                                                                                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell         | Center (50, 67.5). Width 44, height 49 (y 43–92)                                                               | One ellipse (radii 22 × 24.5), a little longer than wide. No seams, no rim ring, no keel. Laid on top of the neck, the limbs and the tail. It does not move on its own                                                                                                                                      |
| Blotches      | Inside the shell                                                                                               | 7 filled circles (radius 1.6–2.3) in the blotch color, in one group drawn after the shell                                                                                                                                                                                                                   |
| Head and neck | Snout tip at y 9.5; tube to y 14.7 (width 3.2); head to y 30 (widest, 12.4, at y 23); neck to y 56 (width 8.8) | A single path in the skin color: a round-tipped tube, a narrow head, and a neck that runs straight back under the shell (the neck shows for 13 between the head and the shell; snout tip to shell is 33.5, two thirds of the shell length). The eyes are 2 circles of radius 1.15, close to the center line |
| Forelimbs     | From the bases (36, 55) and (64, 55), diagonally forward to the ankles (25.5, 47.5) and (74.5, 47.5)           | A line of width 8 (round caps), then a foot                                                                                                                                                                                                                                                                 |
| Hind limbs    | From the bases (36, 77) and (64, 77), sideways and a little backward to the ankles (25, 81) and (75, 81)       | A line of width 8 (round caps), then a foot 1.1 times the size of a forefoot                                                                                                                                                                                                                                |
| Foot          | At the ankle, pointing along the limb                                                                          | A filled paddle (width 6 at the ankle, 16 at the toes, length 11, rounded front) = the webbing. Three short claws (width 1.2, length about 2) on the leading side. Right feet are the mirror image of left feet                                                                                             |
| Tail          | y 89–96 (4 beyond the rear edge of the shell). Width 6 at the base                                             | A short pointed triangle in the skin color                                                                                                                                                                                                                                                                  |
| Ripple rings  | Center (50, 10), on the snout tip of the stretched neck                                                        | 2 circles of radius 8, drawn as lines of width 1.4 in the water color. Invisible (`opacity:0`) unless the snorkel behavior shows them. They are outside `rs-st-all` and do not move with the animal                                                                                                         |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-st-b-<behavior>`. There is one artwork. Rules without
a behavior class contain no motion.

| Behavior | Motion                            | Target                        | keyframes       | Period | What it does                                                                                                                                                                                                   |
| -------- | --------------------------------- | ----------------------------- | --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Snorkel  | The neck stretches and draws back | Neck (together with the head) | `rs-st-rise`    | 6 s    | 0–6% drawn back (19 back; the snout and the eyes still show in front of the shell) → fully out by 30% (1.44 s) → held until 74% → drawn back by 94% (1.2 s). Front-to-back translation only                    |
| Snorkel  | Ripples                           | The 2 rings                   | `rs-st-ripple`  | 6 s    | Invisible at 30% of full size until 32% → visible at 35% → grows to full size while fading → invisible at 56%. The second ring is 0.6 s (10%) later, so the rings are visible from 32% to 66%, inside the hold |
| Swim     | The limbs swing back and forth    | The 4 limbs                   | `rs-st-row`     | 2 s    | About the base, from forward (fore 16°, hind 28°) to backward (fore 30°, hind 12°) and back. Left fore and right hind have no delay; right fore and left hind are 1 s (half a cycle) later                     |
| Swim     | The webbing feathers              | The 4 feet                    | `rs-st-feather` | 2 s    | The width of the foot is 100% from 0 to 42% (the backward stroke), 45% from 54% to 90% (the forward return). Each foot has the same delay as its limb                                                          |
| Swim     | Body sway                         | Everything except the rings   | `rs-st-yaw`     | 2 s    | ±2.5° about the center of the shell                                                                                                                                                                            |
| Swim     | The neck stays forward            | Neck                          | `rs-st-reach`   | 1 s    | Between 9 and 6 back, once per stroke of a pair (never drawn back to the shell)                                                                                                                                |
| Strike   | The neck shoots out               | Neck                          | `rs-st-snap`    | 3 s    | 0–40% drawn back (19) → pulled 2 further by 47% → fully out by 53% (0.18 s) → held until 60% → drawn back by 86% (0.78 s)                                                                                      |
| Strike   | The body shifts                   | Everything except the rings   | `rs-st-lunge`   | 3 s    | Forward by 2.5 between 47% and 53%, back in place by 70%                                                                                                                                                       |

In "snorkel" the neck is drawn back and still for 12% of the cycle. In "strike" it is drawn back and still for
54% of the cycle. Through the swim motion the artwork stays within x 9–91 and y 9–97; the ripples reach y 1.3
at their largest; in the strike the snout tip reaches y 7.

## Morph design

The palette tokens are `shell`, `blotch`, `skin`, `eye` and `water`. `primary` is `shell` and `secondary` is
`skin`. A morph overrides tokens only; there are no morph rules in the CSS.

| Morph    | Shell                   | Blotches                        | Skin (head, neck, limbs, tail) | Eye           | Ripples   | Mono                                                                             |
| -------- | ----------------------- | ------------------------------- | ------------------------------ | ------------- | --------- | -------------------------------------------------------------------------------- |
| `normal` | Olive `#76853a`         | Dark olive `#465123`            | Lighter olive `#9c9e58`        | `#22260f`     | `#4a9cc2` | The shell, the skin and the ripples are ink; the blotches and the eyes are paper |
| `albino` | Golden yellow `#d99a2b` | Same as the shell (no blotches) | Pale gold `#e6b45c`            | Red `#c2413a` | (same)    | The blotches are ink too (not cut out)                                           |

"Same as the shell" is written as a reference to the shell token (`var(--rs-shell)`), not as the shell's hex
again, so `albino` stays without blotches when the `color` prop replaces the shell
([data-model.md](../001-spinner-core/data-model.md), Palette).

## Project Structure

```text
src/spinners/ChineseSoftshellTurtle.tsx          # metadata, palette, CSS, artwork, component (ChineseSoftshellTurtleSpinner)
src/spinners/ChineseSoftshellTurtle.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/chineseSoftshellTurtle.test.tsx   # the spec requirements that can be checked structurally
```

Registering the species (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
the README) is not part of this PR (because the work runs in parallel, whoever integrates the branches runs
`pnpm run registry` later).

## Complexity Tracking

No violations.
