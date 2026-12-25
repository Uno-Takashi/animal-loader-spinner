# Implementation Plan: Corn snake spinner

**Branch**: `005-corn-snake` (the name of the spec directory; the git branch is `feature/005-corn-snake`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a corn snake seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`). The body
is drawn as a "line" on a closed track that winds left and right (`stroke-dasharray` makes a line the length
of the body). Lines of different widths are stacked so that it narrows toward the tail. The blotches are short
dashes laid over the same track. The head and the tail tip ride the same track with `offset-path`. There are
two behaviors (Slither / Tail rattle), each with a 4-second cycle. There are five morphs, expressed only as
palette overrides.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: Only the CSS properties `stroke-dashoffset`, `offset-distance` and `transform` are animated.
The prefix for class names and keyframes names is `rs-cs-`. The period of every motion is a divisor of one
cycle (4 seconds), so nothing jumps at the cycle boundary. The artwork without animation is the rest pose
(stopped on the loop, tongue retracted, tail along the track).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                       | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | A per-species spec (005) exists. Shared behavior is left to 001 and not repeated here                                                                                                                                                                       | PASS   |
| II. Biological Accuracy           | Lateral undulation (the body follows the head's path), the forked tongue and the tail-vibrating threat display become the motion. No blinking, rattle, vertical slit pupils or fangs are drawn. Locomotion and threat display are not mixed in one behavior | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                             | PASS   |
| IV. Color and Mono                | Palette tokens (body, blotch, blotch border, eye, tongue). In mono, the body and the border are ink, and the blotches and the eyes are paper. Only real morphs that stand on their own                                                                      | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (only the thin tail tip vibrates; the brightness does not change)                                                                                                                                                         | PASS   |
| VI. Small, Verifiable Changes     | One species per PR. Videos and stills in color and mono are attached, and structural tests are added                                                                                                                                                        | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, from directly above)

The track (`TRACK`) is a closed loop with four lobes that winds left and right (clockwise; both x and y span
11.4–88.6; the total length is about 234). `pathLength={100}` normalizes the length to 100. With the center of
the head at 0, the body extends back to 62.

| Part                         | Position                                                              | How it is drawn                                                                                                                                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Body                         | On the track. 0–43 behind the head                                    | A line of width 8.4 (round caps). It occupies a little over 60% of the track's length and does not close the loop                                                                                                                                |
| Tail                         | 43–62 behind the head                                                 | 15 stacked lines of width 7.8 → 1.4, the thinner ones reaching further toward the tip, so that it narrows in small steps (a width difference of 0.6 or less). The tip is a small triangle (length 4) riding the track. No rattle and no segments |
| Blotches                     | 4.5–42.5 behind the head (10 of them), and 3 on the tail              | Short dashes laid over the same track (butt caps). A reddish-brown blotch (width 5.2, length 1.3) on top of a dark border (width 6.8, length 2). The 3 on the tail are small and have no border                                                  |
| Head                         | On the track (the direction of travel is +x). Length 17.5, width 11.4 | An egg shape slightly wider at the back. It is only slightly wider than the neck (body width 8.4) and does not flare into a triangle                                                                                                             |
| Head mark                    | On top of the head                                                    | A spearhead shape (an arrowhead pointing forward)                                                                                                                                                                                                |
| Eyes                         | On both sides of the head, toward the front                           | Dark circles of radius 1.3 (round pupils; no eyelids are drawn)                                                                                                                                                                                  |
| Tongue                       | 8.3 forward from the snout                                            | A line of width 1.3 that splits in two at the tip. Hidden by default by collapsing it horizontally (`scaleX(0)`); extended only in the behavior "Slither"                                                                                        |
| Neck (the part that extends) | Just behind the head, under the body                                  | A line of width 8.4 and length 6. Normally it overlaps the body and cannot be seen. Only when the head strikes does it fill the gap between the head and the body                                                                                |
| Vibrating tail               | From 55 behind the head onward                                        | A single filled shape at the same position and with the same shape as the tail drawn with lines. Hidden by default (`opacity:0`); only in the behavior "Tail rattle" does it replace the line tail (the 7 thin lines and the tip)                |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-cs-b-<behavior>`. There is one artwork. No motion is
independent of the behavior (neither blinking nor breathing is drawn).

| Behavior    | Motion                        | Target                       | keyframes      | Period | What it does                                                                                                                                                                                                                  |
| ----------- | ----------------------------- | ---------------------------- | -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Slither     | The body and blotches advance | Every line on the track      | `rs-cs-go`     | 4 s    | Advances `stroke-dashoffset` by 100 (one lap of the track) at a constant speed                                                                                                                                                |
| Slither     | The head and tail tip advance | Head, tail tip               | `rs-cs-lead`   | 4 s    | `offset-distance` from 0 → 100%. The tail tip is delayed by 1.52 s (the position 62 behind the head)                                                                                                                          |
| Slither     | Tongue flick                  | Tongue                       | `rs-cs-flick`  | 4 s    | At 27–39% and 77–89% of the cycle, it extends, pulls back a little, extends again and retracts. Both happen while the head is heading toward the inside of the loop (the tongue tip does not come near the edge of the frame) |
| Tail rattle | Tail vibration                | Vibrating tail               | `rs-cs-rattle` | 0.16 s | ±11° about the base of the tail                                                                                                                                                                                               |
| Tail rattle | Head strike                   | Head                         | `rs-cs-strike` | 4 s    | Moves 4.5% forward along the track at 50–56% of the cycle and slowly returns by 82%                                                                                                                                           |
| Tail rattle | The neck extends              | Neck (the part that extends) | `rs-cs-reach`  | 4 s    | Shifts the line forward by 4.5 with the same timing as the head strike                                                                                                                                                        |

## Morph design

The palette tokens are `body`, `blotch`, `edge`, `eye` and `tongue`. Morphs are expressed as overrides in
`Palette.morphs`. The blotch layout does not change. In mono, for every morph, the body, the border and the
tongue are ink, and the blotches and the eyes are paper.

| Morph           | Body                    | Blotch                    | Blotch border         | Eye               | Tongue    |
| --------------- | ----------------------- | ------------------------- | --------------------- | ----------------- | --------- |
| `normal`        | Orange `#e8872b`        | Reddish brown `#b3361c`   | Dark brown `#3a1c14`  | `#2a1610`         | `#b5304a` |
| `amelanistic`   | Bright orange `#f5a65b` | Red `#e04a26`             | Whitish `#fff1e2`     | Reddish `#d6455c` | `#e2708b` |
| `anerythristic` | Gray `#aaa49d`          | Dark gray-brown `#5c5550` | Near black `#27211f`  | `#1d1a19`         | `#6b5a5e` |
| `caramel`       | Yellow-brown `#dcb264`  | Caramel `#a36b31`         | Brown `#5a3a1e`       | `#2a1d12`         | `#a2524c` |
| `lavender`      | Pale pink `#e0b2be`     | Purplish gray `#9c88a6`   | Gray-purple `#77648a` | Ruby `#7a2238`    | `#b0607a` |

## Project Structure

```text
src/spinners/CornSnake.tsx          # metadata, palette, CSS, artwork, component (CornSnakeSpinner)
src/spinners/CornSnake.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/cornSnake.test.tsx   # the spec requirements that can be checked structurally
```

The registry (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in the README)
consists of generated files; whoever integrates the species branches regenerates them.

## Complexity Tracking

No violations.
