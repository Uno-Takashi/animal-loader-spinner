# Implementation Plan: Goldfish spinner

**Branch**: `113-goldfish` | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one fish in SVG inside `SpinnerFrame`, level, and tilt it as a whole.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-go-`. Only `transform` is animated:
grains and flake shrink to nothing in the mouth.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The fish is drawn level, then turned around (54, 50) and scaled by 0.92.

| Part             | Position                     | How it is drawn                                                                                                  |
| ---------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Trunk, throat    | x 21 to 81, y 35 to 64       | One outline, and a bow on a fixed chord below the jaw; lines in `edge`, then filled: no line parts the two       |
| Belly            | Lower third                  | One shape in `belly`                                                                                             |
| Tail             | From (27, 45) to x 2         | One lobe with two rays and its mirror image, painted like the trunk                                              |
| Dorsal, anal     | x 28 to 54; x 25 to 37       | Behind the trunk                                                                                                 |
| Pelvic, pectoral | x 40 to 53; root at (62, 57) | Over the trunk, edged in `ray`: a wedge, and a rounded leaf behind the gill cover                                |
| Lips             | Tip at (85, 53)              | A short tube with a dark opening, behind the trunk: drawn back, its rim is left                                  |
| Head             | Eye at (72, 47)              | Ring, pupil and glint; curves for the gill cover and the corner of the mouth                                     |
| Pattern          | Flank                        | Seven arcs for scales; one patch and seven specks, shown by the class of the morph; the patch is smaller in mono |
| Gravel           | y 91 to 97.6                 | Six uneven pebbles in two tones, repeated after 34, four times                                                   |
| Grains           | Three groups of 5 or 6 dots  | Lines with round ends; each group has its own turn and distance in the cloud; level, they make a heap            |
| Water            | y 21                         | A wave line, 2 wide, that repeats after 16; flakes 16 apart                                                      |

Tokens beyond the usual six, for parts of their own color: `edge`, `ray`, `mark`, `speck`, `lip`, `mouth`, `glint`, and `stone`, `bed`, `water`
and `food` for the scenery. `color` replaces the orange, `secondaryColor` the belly.

## Motion design (at 1× speed)

| Behavior       | Target             | keyframes                          | Period | Description                                                                                                         |
| -------------- | ------------------ | ---------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------- |
| both           | Tail, lobes        | `rs-go-tail`, `rs-go-lobe`         | 1 s    | Shorter and longer; the fork opens and closes, the lower lobe 0.2 s later                                           |
| both           | Pectoral fin       | `rs-go-pec`                        | 1 s    | Fans around its root                                                                                                |
| `sift`         | Fish               | `rs-go-dive`                       | 5 s    | Down over the seam, at the gravel for 0.5 s (clips: 0.1 to 1 s), level for 1.2 s, a nod with the spit, a recoil     |
| `sift`         | Lips               | `rs-go-snout`                      | 5 s    | Out to suck (0.5 s) and to spit (0.2 s), shut in between                                                            |
| `sift`         | Throat, gill cover | `rs-go-throat`, `rs-go-lid`        | 5 s    | The bow deepens and the gill curve widens every 0.4 s while it chews, the latter also as it sucks                   |
| `sift`         | Grains             | `rs-go-ga`, `rs-go-gb`, `rs-go-gc` | 5 s    | One group after the other into the mouth, and out again, slowing down, for 0.4 s; then they sink, larger ones first |
| `sift`         | Gravel             | `rs-go-bed`                        | 5 s    | Half a repeat to the left while the fish chews, half at the end with the heap, to where the next dive goes          |
| `surface-feed` | Fish               | `rs-go-rise`                       | 4 s    | Up in 1.3 s (clip: about 1 s), the bite at 56°, down and level                                                      |
| `surface-feed` | Lips, throat       | `rs-go-peck`, `rs-go-gulp`         | 4 s    | Out for the bite, then small openings                                                                               |
| `surface-feed` | Water, flake       | `rs-go-drift`, `rs-go-bite`        | 4 s    | One wave to the left; the flake shrinks into the mouth, the next one takes its place                                |

## Project Structure

```text
src/fishes/goldfish.tsx               # metadata, palette, CSS, artwork, component
src/fishes/goldfish.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/goldfish.ts  # the six further languages of the catalog
tests/fishes/goldfish.test.tsx        # the requirements that can be checked structurally
```
