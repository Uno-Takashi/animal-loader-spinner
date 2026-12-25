# Implementation Plan: Green iguana spinner

**Branch**: `013-green-iguana` (the spec directory name; the git branch is `feature/013-green-iguana`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a green iguana on a branch, seen from directly side-on, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The neck and head are one group that rotates around the base of the neck (the head bob);
the dewlap is a single shape inside that group that hangs small by default and is scaled up from the throat.
The tail is made of nested segments that hang off the end of the branch; for the lash the base lifts it and
each segment further out straightens a little later. There are three behaviors (head bob and tail whip, 4
seconds each; basking, 6 seconds) and four morphs, expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-gi-`. For each behavior the period of every motion is a divisor of that behavior's cycle (4, 4 and 6
seconds), and the breathing that applies when a behavior does not replace it (2 seconds) is a divisor of
every cycle, so that nothing jumps at the seam. The artwork without animation is the rest pose in every
behavior (head up, dewlap hanging small, tail hanging off the branch).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                                                     | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (013). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                                                   | PASS   |
| II. Biological Accuracy           | Head bobbing with the dewlap fanned (display), the tail lash with the dewlap extended and the body raised (defense) and basking with the dewlap slowly extended are separate behaviors and are not mixed. The crest, the dewlap, the cheek scale and the banded tail are drawn; no snout horn, frill, beard, coiled tail, toe pads or color change. What the sources do not confirm is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                                                           | PASS   |
| IV. Color and Mono                | Palette tokens (body, dewlap, band, shield, eye, branch). In mono the body, the dewlap and the branch are ink, and the eye, the rim of the cheek scale and the tail bands are paper. Only morphs that really exist                                                                                                                                                                                        | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the quickest motion is the tail lash, twice per 4 seconds)                                                                                                                                                                                                                                                                                                             | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                                                            | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head on the right)

| Part          | Position                                                                                          | How it is drawn                                                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Branch        | x 4–96, y 65–70.5                                                                                 | A rounded bar                                                                                                                                                                                     |
| Torso         | From the hips (46, 55) up to the shoulders (75, 41)                                               | One rounded shape that rises toward the front (the chest is propped up on the forelimbs)                                                                                                          |
| Neck and head | Neck from (66–76, 44–48) up to the head at x 73–94.5, y 20–34                                     | One shape: a blunt snout on the right, a rounded crown. A line for the mouth, a dark eye (86.5, 25.3)                                                                                             |
| Cheek scale   | (80.5, 30.8), radius 2.3                                                                          | A disc in the dewlap color with a pale rim. In mono it becomes a ring, so the eye stays the only hole in the head                                                                                 |
| Dewlap        | Hangs from the chin (79–89, 33) down to y 52.5                                                    | One rounded fold, lighter than the body. Scaled to 0.62 from the throat by default (hanging); the behaviors scale it to 1 (spread)                                                                |
| Dorsal crest  | Neck (in the head group), back (in the torso group), base of the tail (in the first tail segment) | Three zig-zag shapes. The longest spine is 9.9 on the neck, 6.9 on the back and 4 on the tail base                                                                                                |
| Limbs         | Far side behind the body, near side in front                                                      | Polylines of width 4.2 with elbows and knees; toes are lines of width 1.6 lying on the branch. The toe tips are not spread                                                                        |
| Tail          | From (50, 56) along the branch to (12.5, 68), then hanging down to (7, 93)                        | 5 nested segments, widths 7.5 → 3 (the tip is kept thick enough to survive at 16–24 px). Dark bands are a dashed stroke on top of each segment. It hangs in front of the branch and is not coiled |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-gi-b-<behavior>`. There is one artwork.

| Behavior                                             | Motion            | Target                                              | keyframes       | Period | Description                                                                                                                                                                        |
| ---------------------------------------------------- | ----------------- | --------------------------------------------------- | --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head bob                                             | Dewlap fan        | Dewlap                                              | `rs-gi-fan`     | 4 s    | Spreads (0.62 → 1) by 8 % of the cycle, stays spread until 80 % and folds back by 92 %                                                                                             |
| Head bob                                             | Head bob          | Neck and head (with the neck spines and the dewlap) | `rs-gi-bob`     | 4 s    | From 6 %: one large bob (up 16°, down 4° past level), then four small ones (between 13° and 3° up), held up at 70–76 % and level again by 88 %                                     |
| Tail whip                                            | Tail lash         | First tail segment                                  | `rs-gi-lash`    | 4 s    | Twice per cycle (10–32 % and 50–72 %): lifts 16° and shortens to 0.55 (a tail swung toward the viewer), eases to 8° and 0.62, and drops back. At rest for 56 % of the cycle        |
| Tail whip                                            | Straightening     | Tail segments 2–5                                   | `rs-gi-flick`   | 4 s    | Each segment unbends by its own angle (6°, 20°, 36°, 28°) so that the hanging part swings up; segments 3–5 are delayed by 0.05 s, 0.1 s and 0.15 s, so the lash travels to the tip |
| Tail whip                                            | Dewlap held       | Dewlap                                              | `rs-gi-hold`    | 2 s    | Stays spread (1 ↔ 0.94)                                                                                                                                                            |
| Tail whip                                            | Raised body       | Torso                                               | `rs-gi-tall`    | 2 s    | 10–14 % taller than at rest (it replaces the breathing)                                                                                                                            |
| Basking                                              | Dewlap to the sun | Dewlap                                              | `rs-gi-warm`    | 6 s    | Opens slowly (0–32 %), is held open (32–66 %) and folds back slowly (66–100 %)                                                                                                     |
| Basking                                              | Deep breathing    | Torso                                               | `rs-gi-deep`    | 3 s    | The height grows by 7 % and returns (it replaces the breathing)                                                                                                                    |
| Head bob (and any behavior that does not replace it) | Breathing         | Torso                                               | `rs-gi-breathe` | 2 s    | The height grows by 3 % and returns                                                                                                                                                |

## Morph design

The palette tokens are `body`, `dewlap`, `band`, `shield`, `eye` and `branch`. Morphs are expressed as
differences in `Palette.morphs`; the branch never changes. There is no morph-specific CSS.

| Morph    | Body                 | Dewlap                 | Tail bands                       | Cheek scale rim | Eye               | Mono                                                                                  |
| -------- | -------------------- | ---------------------- | -------------------------------- | --------------- | ----------------- | ------------------------------------------------------------------------------------- |
| `normal` | Green `#4f9f45`      | Yellow-green `#93c456` | Dark green `#27472b`             | `#d9e8bd`       | `#2a1d12`         | The body, the dewlap and the branch are ink; the bands, the rim and the eye are paper |
| `red`    | Red-orange `#cb4a2f` | `#e88d55`              | Dark red `#6e2318`               | `#f1cfb4`       | Same as Normal    | Same                                                                                  |
| `blue`   | Blue `#3a97c7`       | `#7cc3e2`              | Dark blue `#1d4a6b`              | `#d3e8f1`       | Same as Normal    | Same                                                                                  |
| `albino` | Yellow `#edc548`     | `#f6d877`              | Pink-orange `#f0a58c` (not dark) | `#fbf1cd`       | Reddish `#c2504a` | Same                                                                                  |

## Project Structure

```text
src/spinners/GreenIguana.tsx          # artwork, palette, CSS, component (GreenIguanaSpinner)
src/spinners/GreenIguana.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/greenIguana.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are rebuilt by the integrator with `pnpm run registry` and are not part of this change.

## Complexity Tracking

No violations.
