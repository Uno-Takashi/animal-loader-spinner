# Implementation Plan: Western hognose snake spinner

**Branch**: `010-western-hognose-snake` (the spec directory name; the git branch is `feature/010-western-hognose-snake`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a western hognose snake seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The short, stout body is a thick line bent into an S; the row of dorsal blotches is a dashed
line on the same center line. To roll belly-up, a line in the body color (hiding the blotches) and a line in
the belly color are revealed along the center line from head to tail with `stroke-dashoffset`, while the head
flips between a dorsal side (seen from above, mouth closed) and a ventral side (a profile with the mouth
agape and the tongue lolling). There are three behaviors (play dead / hood bluff / dig with the snout) with
cycles of 6, 4 and 2 seconds. There are five morphs, expressed as palette differences; only Anaconda also
thins out the blotches.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Only the CSS properties `transform`, `opacity` and `stroke-dashoffset` are animated. The
prefix of class names and keyframes names is `rs-wh-`. In each behavior the period of every motion is a
divisor of that behavior's cycle, so that nothing jumps at the seam. There is no motion shared by every
behavior (it has no eyelids, so there is no blink). The artwork without animation is the rest pose (lying on
its belly, neck not spread, mouth closed, no sand).

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | There is a per-species spec (010). Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | Playing dead (belly-up, mouth agape, tongue lolling, eyes open), the hood bluff with closed-mouth lunges and digging with the upturned snout become the motion, each with sources. No blink, fangs, bite, rattle, slit pupils, spectacle marking or blood is drawn. Bluff, passive defense and digging are not mixed within one behavior | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (body, blotch, belly, eye, mouth, tongue). In mono the body and the tongue are ink, and the blotches, the belly, the eyes and the inside of the mouth are paper. Only morphs that really exist | PASS |
| V. Accessibility | Handled by the frame. No flashing (back and belly are swapped by a front that travels from head to tail; the sand grains are small and fade) | PASS |
| VI. Small, Verifiable Changes | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, from directly above, head at the upper right facing +x)

| Part | Position | How it is drawn |
| --- | --- | --- |
| Body | Center line `M58 18H36A16 16 0 0 0 36 50H62A16 16 0 0 1 62 82H44` (three bars at y 18, 50 and 82 joined by two half circles of radius 16) | A line of width 18 in the body color. `pathLength` normalizes its length to 100 |
| Tail | x 13–46, y 73–91 | A filled shape that continues the body and tapers to a fine point at (13, 84.5). No rattle, no segments |
| Dorsal blotches | The same center line, starting at x 37.5 (behind the neck) | A dashed line of width 10.5 (dash 6, gap 6.5): 12 squarish blotches. On the tail, 3 short crossbars (`M38.5 77V87.4M31 78.5V86.4M24 80.4V85.6`, width 3.4) |
| Neck (hood) | x 40–73, centered on y 18 | A teardrop 31 wide (widest toward the head) in the body color with 3 blotches (ellipses). By default it is squashed to the width of the body (`scaleY(.58)`) and it is spread only in "hood bluff" |
| Head (dorsal) | x 68–89.2, width 18.4 | About as wide as the neck. The snout is a small point (base x 85.3, tip at (89.2, 18)). A dark band across the top (x 74.6–77.2) and 2 round eyes at (80, 12.2) and (80, 23.8), radius 1.8 |
| Belly side of the body | The same center line | Two lines revealed from head to tail: body color, width 13 (hides the blotches), and belly color, width 8.5. On the tail, a copy of the tail with a belly band, shown while belly-up |
| Head (ventral) | x 47–93.4 | The belly band of the neck, and the head lying on its side in profile (back down): two jaws in the body color around a pink mouth opening, one eye at (80.6, 24.3), the upturned tip of the snout at (88.8, 28.2), and a forked tongue (a line of width 1.6) hanging out to x 93.4. By default it is squashed away (`scaleY(0)`) |
| Sand grains | Either side of the snout (around (89.5, 8) and mirrored about y 18) | 3 small circles per side in the body color. Hidden by default (`opacity:0`), thrown only in "dig with the snout" |

At rest the artwork spans x 10.4–89.2 and y 7.9–91.3. At the extremes of the motion it reaches y 1.7 (the
spread neck) and x 95.4 (the lunge), and stays inside the frame.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-wh-b-<behavior>`. There is one artwork.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Play dead | Writhing | The whole snake | `rs-wh-writhe` | 6 s | Rotates ±4.5° about the center three times, at 2–16 % of the cycle |
| Play dead | Head turning over | Dorsal and ventral side of the head | `rs-wh-over`, `rs-wh-under` | 6 s | The dorsal side is squashed away at 16–20 % and the ventral side unfolds at 20–24 %. They swap back at 66–74 % |
| Play dead | Back and belly swapping | The two belly-side lines | `rs-wh-roll` | 6 s | The dash offset goes 105 → 0 at 22–36 % (the belly appears from head to tail), holds until 70 %, and goes 0 → -105 at 70–84 % (the back returns from head to tail). The dash period is 210, so the start and the end are the same picture |
| Play dead | Tail turning over | The belly side of the tail | `rs-wh-tail` | 6 s | Shown at 36–83 %, when the front has reached the tail |
| Play dead | Tongue lolling | Tongue | `rs-wh-loll` | 6 s | Comes out at 26–32 %, stays out, goes back in at 62–66 %. It lies still at 36–62 % |
| Hood bluff | Neck spreading and rippling | Neck | `rs-wh-hood` | 4 s | Spreads at 4–14 %, ripples (narrows to 86 % and back) twice until 38 %, stays spread until 88 % and closes by 98 % |
| Hood bluff | Head flattening | Head | `rs-wh-flat` | 4 s | 14 % wider while the neck is spread |
| Hood bluff | Lunging | Head and neck | `rs-wh-strike` | 4 s | Twice (at 40–58 % and 60–78 %): pulls back 2.5, lunges 6 forward, returns. The mouth stays closed |
| Dig | Neck sweeping and pushing | Head and neck | `rs-wh-dig` | 2 s | Rotates ±5° about (50, 18) with a 1-second period while moving 3 forward and back once per cycle |
| Dig | Head sweeping | Head | `rs-wh-sweep` | 1 s | ±12° about (70, 18), in phase with the neck |
| Dig | Sand flying | Sand grains | `rs-wh-toss` | 1 s | Each side appears when the snout reaches that side, flies outward and fades. The lower side is delayed by half a period |

## Morph design

The palette tokens are `body`, `blotch`, `belly`, `eye`, `mouth` and `tongue`. Morphs are expressed as
differences in `Palette.morphs`.

| Morph | Body | Blotches | Belly | Eyes | Other |
| --- | --- | --- | --- | --- | --- |
| `normal` | Tan `#c9a063` | Dark brown `#5a4028` | Near black `#2d2622` | `#231a12` | Mouth `#eeb0ae`, tongue `#b13a52` |
| `albino` | Pale yellow-orange `#f0c284` | Orange `#e07f33` | Cream `#fff1dc` | Red `#d6455c` | Tongue `#e2708b` |
| `anaconda` | Same as Normal | Same as Normal | Same as Normal | Same as Normal | Under `rs-wh-m-anaconda` the dorsal dashes become 6 small blotches (width 6, dash 4, gap 21), the tail crossbars and 2 of the 3 neck blotches are hidden. The head band and 1 neck blotch remain |
| `arctic` | Pale gray-beige `#cdc8be` | Blackish brown `#3f3531` | `#262220` | `#1c1917` | |
| `axanthic` | Gray `#a3a19d` | Dark gray `#48474a` | `#232325` | `#19191b` | |

Mono is the same for every morph: the body and the tongue are ink; the blotches, the belly, the eyes and the
inside of the mouth are paper.

## Project Structure

```text
src/spinners/WesternHognoseSnake.tsx          # metadata, palette, CSS, artwork, component (WesternHognoseSnakeSpinner)
src/spinners/WesternHognoseSnake.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/westernHognoseSnake.test.tsx   # the spec requirements that can be checked structurally
```

The registry (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in the README)
consists of generated files; whoever integrates the species branches regenerates them.

## Complexity Tracking

No violations.
