# Implementation Plan: Hermann's tortoise spinner

**Branch**: `006-hermann-tortoise` (the name of the spec directory; the git branch is `feature/006-hermann-tortoise`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Hermann's tortoise seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`).
The head, limbs and tail are drawn first, and the shell is laid on top of them (translating them under the
shell hides them; nothing shows through). There are two behaviors. "Retreat into the shell" (the default; a
6-second cycle) brings the head, limbs and tail out from under the shell in order and pulls them in in an
instant. "Walk" (a 3-second cycle) rotates the limbs back and forth at their bases and staggers the touchdown
time of each limb. There is only the one wild-type morph.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: Motion uses only the CSS `transform` property (`opacity` and `scale` are not used; the way
the CSS is written keeps the shell from showing through or stretching and shrinking). The prefix for class
names and keyframes names is `rs-ht-`. For each behavior, the period of every motion equals one cycle (6
seconds / 3 seconds), so nothing jumps at the cycle boundary. The artwork without animation is the rest pose
(the head, limbs and tail all out).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                                                                                   | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | A per-species spec (006) exists. Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                                                                                   | PASS   |
| II. Biological Accuracy           | Retreating into the shell (with the neck straight) and a walk in lateral sequence with the two diagonal limbs paired become the motion. The supracaudal scute is divided in two, and thigh spurs and webbing are not drawn. The shell does not show through and does not stretch or shrink. What could not be confirmed (the order and pace of coming out, the number of claws on the hind limbs) is written in the Sources of the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                                                                                         | PASS   |
| IV. Color and Mono                | Palette tokens (shell, marking, seam, skin, eye). In mono, the shell, the markings and the skin are ink, and the seams and the eyes are paper. Only the wild-type morph                                                                                                                                                                                                                                                                 | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the withdrawal is a translation under the shell)                                                                                                                                                                                                                                                                                                                                                     | PASS   |
| VI. Small, Verifiable Changes     | One species per PR. Videos and stills in color and mono are attached, and structural tests are added                                                                                                                                                                                                                                                                                                                                    | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The drawing order is tail → limbs → head and neck → shell (laid on top). Everything goes into a single `<g>`
(`rs-ht-all`).

| Part                        | Position                                                    | How it is drawn                                                                                                                                                                                                                                                                                           |
| --------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell                       | Center (50, 53). Width 54, height 66 (y 20–86)              | An ellipse. Laid on top of the head, limbs and tail. It does not move                                                                                                                                                                                                                                     |
| Rim ring                    | Inside the shell, a band of width 5.5                       | An elliptical line turned into dashes, giving seams (width 1) that divide the perimeter into 25 equal parts. The start of the dashes is offset so that a seam sits directly above the tail and the middle of a plate sits directly above the head. On the inner side of the band, an ellipse for the seam |
| Vertebral and costal scutes | 5 in the central column (width 11–18), 4 on each side of it | Polylines for the seams (width 1). The column boundaries zigzag so that the columns are made of hexagons                                                                                                                                                                                                  |
| Black markings              | One on each of the 13 scutes                                | Ellipses (radius 3–5)                                                                                                                                                                                                                                                                                     |
| Head and neck               | Head y 5.5–20 (width 12.4), neck y 20–34 (width 8)          | A single path. The head is round, and the neck runs straight back at the same width (to under the shell). The eyes are 2 circles of radius 1.3                                                                                                                                                            |
| Forelimbs                   | From the bases (39, 35) and (61, 35), diagonally forward    | A line of width 10.5 (round caps). At the end, 5 short claws of width 2                                                                                                                                                                                                                                   |
| Hind limbs                  | From the bases (39, 73) and (61, 73), diagonally backward   | A line of width 10.5 (round caps). At the end, 4 short claws of width 2                                                                                                                                                                                                                                   |
| Tail                        | y 83–93.5                                                   | A pointed triangle                                                                                                                                                                                                                                                                                        |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-ht-b-<behavior>`. There is one artwork. Rules without
a behavior class contain no motion.

| Behavior               | Motion                                             | Target                        | keyframes      | Period | What it does                                                                                                                                                                                                                                                                              |
| ---------------------- | -------------------------------------------------- | ----------------------------- | -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retreat into the shell | The neck moves in and out                          | Neck (together with the head) | `rs-ht-peek`   | 6 s    | 0–6% hidden (17 back) → 16–26% paused partway (7 back) → 38–92% fully out → withdrawn by 96%. Front-to-back translation only                                                                                                                                                              |
| Retreat into the shell | The limbs and tail move in and out                 | The 4 limbs, tail             | `rs-ht-tuck`   | 6 s    | 0–40% hidden (translated toward the center of the shell; the amount is a per-part variable) → 54–92% fully out → withdrawn by 96%                                                                                                                                                         |
| Retreat into the shell | Looking around                                     | Head                          | `rs-ht-look`   | 6 s    | Between 56% and 86%, it swings 16° to the left, 16° to the right, and back (only while the neck is fully out)                                                                                                                                                                             |
| Walk                   | The limbs swing back and forth                     | The 4 limbs                   | `rs-ht-step`   | 3 s    | About the base, it moves at a constant speed from forward (18–20°) to backward (18–20°) over 75% (on the ground), and returns forward over the remaining 25% (off the ground). The touchdown times are left fore 0, right hind 0.1, right fore 0.5, left hind 0.6 (taking the cycle as 1) |
| Walk                   | Body sway                                          | Everything                    | `rs-ht-yaw`    | 3 s    | ±3° about the center of the shell                                                                                                                                                                                                                                                         |
| Walk                   | Keeps the head pointing in the direction of travel | Head                          | `rs-ht-steady` | 3 s    | ±3° in the opposite direction to the body sway                                                                                                                                                                                                                                            |

Coming out takes 48%, from 6% (the head starts to come out) to 54% (the limbs and tail are fully out); the
withdrawal takes 4%, from 92% to 96% (one twelfth). Everything is hidden for 10% of the cycle.

## Morph design

The palette tokens are `shell`, `mark`, `seam`, `skin` and `eye`. There is only the wild-type morph, so there
are no overrides.

| Morph    | Shell            | Marking              | Seam            | Skin                           | Eye       | Mono                                                                                                               |
| -------- | ---------------- | -------------------- | --------------- | ------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------ |
| `normal` | Yellow `#e2b23a` | Dark brown `#33271b` | Ochre `#8f6a1f` | Grayish yellow-brown `#a8975c` | `#2a2116` | The shell, the markings and the skin are ink; the seams and the eyes are paper (the markings blend into the shell) |

## Project Structure

```text
src/spinners/HermannTortoise.tsx          # metadata, palette, CSS, artwork, component (HermannTortoiseSpinner)
src/spinners/HermannTortoise.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: there is only one morph)
tests/spinners/hermannTortoise.test.tsx   # the spec requirements that can be checked structurally
```

Registering the species (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
the README) is not part of this PR (because the work runs in parallel, whoever integrates the branches runs
`pnpm run registry` later).

## Complexity Tracking

No violations.
