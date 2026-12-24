# Implementation Plan: Western hognose snake spinner

**Branch**: `010-western-hognose-snake` (the spec directory name; the git branch is `feature/010-western-hognose-snake`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a western hognose snake seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The short, stout body is a thick line bent into an S; the row of dorsal blotches is a dashed
line on the same center line. Rolling belly-up is drawn as a turn about the long axis that travels from head
to tail. The head keeps one outline: its dorsal markings slide to one edge and are squashed away there while
its ventral side (seen from below: the mouth agape, the lower jaw, the tongue lolling) slides in from the
other edge, and one eye crosses the head. Along the body, a gap travels along the full-width line and leaves
a narrower core (the stretch that is on its side); behind it a line in the body color (hiding the blotches)
and a line in the belly color are revealed with `stroke-dashoffset`. There are three behaviors (play dead / hood bluff / dig with the snout) with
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
| Body | Center line `M58 18H36A16 16 0 0 0 36 50H62A16 16 0 0 1 62 82H44` (three bars at y 18, 50 and 82 joined by two half circles of radius 16) | Two lines in the body color on the same center line: a core of width 15.5 (86 % of the body, the same proportion the head narrows to), and over it a line of width 18 with round ends whose `pathLength` is normalized to 100. The wide line is one dash of 100 followed by a gap of 16; by default the gap lies beyond the end of the line |
| Tail | x 13–46, y 73–91 | A filled shape that continues the body and tapers to a fine point at (13, 84.5). No rattle, no segments |
| Dorsal blotches | The same center line, starting at x 37.5 (behind the neck) | A dashed line of width 10.5 (dash 6, gap 6.5): 12 squarish blotches. On the tail, 3 short crossbars (`M38.5 77V87.4M31 78.5V86.4M24 80.4V85.6`, width 3.4) |
| Neck | x 41–72.5, y 9–27 | A bar in the body color that joins the body and the head (it hides the start of the center line when the head and neck move). Its rear end is a half circle of radius 9, like the ends of the full-width line, so that the narrow stretch leaves it with a round shoulder |
| Neck (hood) | x 40–73, centered on y 18 | A teardrop 31 wide (widest toward the head) in the body color with 3 blotches: a long streak on each side of the axis (x 49–66.6, at y 6–12 and 24–30 before squashing; blunt behind the head and tapering to a point toward the body, so that it reads as a marking and not as an eye or an eye spot when the neck is spread) and a shorter blotch between them, further back. By default it is squashed to the width of the body (`scaleY(.58)`) and it is spread only in "hood bluff" |
| Head (outline) | x 66–90, widest at x 74.5 (y 7.7–28.3, width 20.6) | One shape in the body color, used from above and from below. It leaves the neck at a shallow angle, is 14 % wider than the neck at the jaws, and narrows in a convex curve that turns slightly concave before the pointed snout at (90, 18) |
| Head (dorsal) | On the head | A dark band across the top between the eyes (x 77.4–82.6, bowed forward) and a short dark stripe behind each eye, slanting outward toward the back |
| Eyes | (80, 11.5) and (80, 24.5), radius 1.5 | Two circles on the sides of the head, 0.9 inside the outline. They belong to neither the dorsal nor the ventral side |
| Belly side of the body | The same center line | Two lines revealed from head to tail: body color, width 12 (hides the blotches), and belly color, width 8.5. On the tail, a copy of the tail with a belly band, shown while belly-up |
| Head (ventral) | x 40–91.8 | Seen from below. On the neck, the end of the belly band (x 40–71.5, rounded at the throat). On the head, the lining of the mouth (a rounded wedge, x 72–87.6), on it the lower jaw in the body color (x 71.8–79.6, narrower and shorter than the upper jaw), and a forked tongue (a line of width 1.6) that starts at the tip of the lower jaw and hangs out over the lip to (91, 12.6). By default the ventral side is squashed away against the edge (`translateY(-9px) scaleY(0)` on the neck, `skewY(26.6deg) scaleY(0)` about the tip of the snout on the head) and transparent (`opacity:0`), so that it leaves no hairline when another behavior turns or widens the head |
| Sand grains | Either side of the snout (around (89.5, 8) and mirrored about y 18) | 3 small circles per side in the body color. Hidden by default (`opacity:0`), thrown only in "dig with the snout" |

At rest the artwork spans x 10.4–90 and y 7.7–91.3. At the extremes of the motion it reaches y 1.7 (the
spread neck) and x 96 (the lunge), and stays inside the frame.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-wh-b-<behavior>`. There is one artwork.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Play dead | Writhing | The whole snake | `rs-wh-writhe` | 6 s | Rotates ±4.5° about the center three times, at 2–16 % of the cycle |
| Play dead | Head and neck turning over | Dorsal and ventral side of the head and of the neck | `rs-wh-over`, `rs-wh-under` | 6 s | At 16–24 % the dorsal side is squashed against the +y edge (`translateY(9px) scaleY(0)`) while the ventral side grows from the -y edge; the two always add up to the full width. The ventral side is opaque from 17 % to 73 %. At 66–74 % the ventral side leaves by the +y edge and the dorsal side returns from the -y edge (the turn goes on in the same direction) |
| Play dead | Underside of the head turning in | Ventral side of the head | `rs-wh-chin` | 6 s | Over the same times as `rs-wh-under`, but sheared about the tip of the snout at (90, 18) instead of shifted (`skewY(26.6deg) scaleY(0)` → `skewY(0deg) scaleY(1)` → `skewY(-26.6deg) scaleY(0)`): the head narrows to a point, and a shift would carry the mouth and the tongue outside the outline near the snout |
| Play dead | Head seen from its side | Head | `rs-wh-side` | 6 s | Narrows to 86 % halfway through each turn (20 % and 70 %) |
| Play dead | Eyes following the turn | The two eyes | `rs-wh-eye1`, `rs-wh-eye2` | 6 s | In each turn one eye crosses the head by 13 in +y, and the other passes around the +y edge (squashed away within the first 2.5 %, just inside the outline) and comes back at the -y edge (in the last 2.5 %). They swap roles in the second turn, so each ends where it started |
| Play dead | Narrow stretch travelling | The full-width line of the body | `rs-wh-pinch` | 6 s | The dash offset goes 116 → 0 at 22–36 % and 0 → -116 at 70–84 %: the gap of 16 travels from head to tail, leaving the core. The dash period is 116, so every stop is the same picture |
| Play dead | Back and belly swapping | The two belly-side lines | `rs-wh-roll` | 6 s | Dash 108, gap 116. The dash offset goes 116 → 0 at 22–36 % (the belly appears from head to tail; its front is the middle of the narrow stretch), drifts 0 → 8 while it lies still (nothing changes on screen), and goes 8 → -108 at 70–84 % (the back returns from head to tail, again at the middle of the narrow stretch). The dash period is 224, so the start and the end are the same picture |
| Play dead | Tail turning over | The tail (both sides), and its belly side | `rs-wh-thin`, `rs-wh-tail` | 6 s | The tail narrows to 86 % (the proportion of the core) at 34.8 % and 82.8 %, when the narrow stretch reaches it; its belly side is shown at 35.3–82.3 % |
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
| `anaconda` | Same as Normal | Same as Normal | Same as Normal | Same as Normal | Under `rs-wh-m-anaconda` the dorsal dashes become 6 small blotches (width 6, dash 4, gap 21), the tail crossbars and the middle neck blotch are hidden. The head markings and the pair of long neck blotches remain |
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
