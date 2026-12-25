# Implementation Plan: Ball python spinner

**Branch**: `009-ball-python` (the spec directory name; the git branch is `feature/009-ball-python`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a coiled ball python seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`).
The short, thick body is one thick line along a spiral; the pattern (dark ground, round pale blotches, a dark
stripe along the back) is more lines on the same center line. The head and neck are drawn before the coil, in
a coordinate system whose origin is the center of the coil, so that sliding them along their own axis hides
the head under the coil at its center while the coil shrinks and turns a little (the ball). There are two
behaviors (curl into a ball / tongue flick) with cycles of 5 and 4 seconds. There are six morphs, expressed as
palette differences; only Piebald also shows patternless milk-white stretches of the body.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Only the CSS property `transform` is animated. The prefix of class names and keyframes names
is `rs-bp-`. In each behavior the period of every motion is a divisor of that behavior's cycle, so that
nothing jumps at the seam. There is no motion shared by every behavior (it has no eyelids, so there is no
blink). The artwork without animation is the rest pose (coiled, head out, tongue in).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                        | Result |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (009). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                      | PASS   |
| II. Biological Accuracy           | Balling (head and neck hidden in the middle of a tight coil, instead of biting) and tongue-flicking become the motion, each with sources. No blink, limbs, rattle, hood, fangs, open mouth or prey is drawn. Defense and exploring are not mixed within one behavior. The candidate behavior "raising the head to look around" was dropped because it could not be confirmed | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                              | PASS   |
| IV. Color and Mono                | Palette tokens (body, back, blotch, eye, tongue, pied). In mono the edge, the dark ground, the tongue and the milk-white stretches are ink, and the blotches, the line between the turns and the eyes are paper. Only morphs that really exist                                                                                                                               | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (everything moves by sliding, turning or scaling)                                                                                                                                                                                                                                                                                          | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                               | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, from directly above, head at the upper right)

The center of the coil is (45, 52). The head and neck are drawn inside
`<g transform="translate(45 52) rotate(-45)">`: their x axis runs from the center of the coil out through the
head ("head coordinates" below).

| Part                 | Position                                                                                                                                                                                                                           | How it is drawn                                                                                                                                                                                                                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Body                 | Center line: an Archimedean spiral around (45, 52) whose radius grows by 15 (one body width) per turn, from radius 0.8 to radius 33.5 (1.7 turns after the first half turn that fills the center), ending at the bottom (39.2, 85) | Four lines on the same center line with round ends: the edge color (width 15), the dark ground (width 12), the pale blotches (zero-length dashes of width 12 = round dots, `stroke-dasharray:0 14 0 18`, so they come in pairs) and a dark stripe along the back (width 5) that splits each dot into a blotch on either side |
| Tail                 | From the end of the body at the bottom to its tip at (18.7, 62.8), about a sixth of a turn                                                                                                                                         | A filled shape in the edge color that lies against the turn inside it and tapers to a point, with a smaller tapering shape in the dark ground color on top. No rattle                                                                                                                                                        |
| Line between turns   | The outer edge of the inner turn, from the center out to the tip of the tail                                                                                                                                                       | A line of width 1.2 painted with the blotch token: invisible between the two edges in color, cut out in mono                                                                                                                                                                                                                 |
| Milk-white stretches | The same center line                                                                                                                                                                                                               | A line of width 15 with `stroke-dasharray:17 79 33 300` (two stretches, 32 and 48 long including the round ends), drawn over the pattern and under the line between the turns. Hidden (`opacity:0`) except in Piebald                                                                                                        |
| Neck                 | Head coordinates x 15–39                                                                                                                                                                                                           | A line of width 9.5 in the edge color with a dark line of width 4 on top. Only the part beyond the edge of the coil (radius 35 on this axis) shows                                                                                                                                                                           |
| Head                 | Head coordinates x 37–56.7, width 13.3                                                                                                                                                                                             | A rounded shape, widest behind the eyes, with a blunt snout. Wider than the neck (9.5) and narrower than the body (15). A dark shape on top of the head. The mouth is closed                                                                                                                                                 |
| Eyes                 | Head coordinates (49.8, ±4.5), radius 1.4                                                                                                                                                                                          | 2 round circles at the edges of the head. Nothing covers them                                                                                                                                                                                                                                                                |
| Tongue               | Head coordinates x 56–62.8                                                                                                                                                                                                         | A line of width 1.2 that forks in two at its tip, drawn under the head. By default it is squashed away (`scaleX(0)` about the tip of the snout) and it is extended only in "tongue flick"                                                                                                                                    |

Drawing order: head and neck first, then the coil, so the coil covers whatever is under it.

At rest the artwork spans x 15.6–85.3 and y 11.7–92.7. At the extremes of the motion it reaches about x 93 and
y 3 (the tongue, with the head turned) and y 93.5 (breathing), and stays inside the frame.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-bp-b-<behavior>`. There is one artwork.

| Behavior         | Motion                | Target        | keyframes       | Period | Description                                                                                                                                                                                              |
| ---------------- | --------------------- | ------------- | --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Curl into a ball | Head drawn in and out | Head and neck | `rs-bp-tuck`    | 5 s    | Slides 36 toward the center of the coil at 6–28 % of the cycle (the snout ends 21 from the center, under the coil), stays there until 66 %, and slides back out at 66–94 % (more slowly than it went in) |
| Curl into a ball | Tightening            | Coil          | `rs-bp-ball`    | 5 s    | About (45, 52): at 12–32 % it turns -16° and shrinks to 0.92, at 48 % it squeezes a little more (-21°, 0.89), at 66 % it is back at -16° and 0.92, and at 66–94 % it loosens to the rest pose            |
| Tongue flick     | Tongue in and out     | Tongue        | `rs-bp-flick`   | 4 s    | Twice (15–33 % and 55–73 %): out, half back, out again, in                                                                                                                                               |
| Tongue flick     | Head turning          | Head and neck | `rs-bp-scan`    | 4 s    | About the point where the neck leaves the coil (head coordinates (33, 0)): turns to -6° by 25 % and to +6° by 65 %, 1 forward while turned                                                               |
| Tongue flick     | Breathing             | Coil          | `rs-bp-breathe` | 2 s    | Swells to 1.02 and returns                                                                                                                                                                               |

## Morph design

The palette tokens are `body` (the edge of the body, the head and the tail), `back` (the dark ground and
stripe), `blotch` (the pale blotches and the line between the turns), `eye`, `tongue` and `pied`. Morphs are
expressed as differences in `Palette.morphs`.

| Morph     | Edge (`body`)           | Ground (`back`)        | Blotches                  | Eyes                 | Other                                                                        |
| --------- | ----------------------- | ---------------------- | ------------------------- | -------------------- | ---------------------------------------------------------------------------- |
| `normal`  | Light brown `#c69453`   | Dark brown `#3b281b`   | `#c69453`                 | `#1f150e`            | Tongue `#a25468`, pied `#eadfc8`                                             |
| `albino`  | Pale yellow `#f2cf7a`   | Yellow-gold `#efa62c`  | Near white `#fff6e6`      | Red `#d8475a`        | Tongue `#e87f98`                                                             |
| `pastel`  | Yellow `#e3b84c`        | Dark brown `#46301f`   | Bright yellow `#edc94f`   | Pale olive `#7d8a52` |                                                                              |
| `piebald` | Same as Normal          | Same                   | Same                      | Same                 | The milk-white stretches are shown (`.rs-bp-m-piebald .rs-bp-pd{opacity:1}`) |
| `banana`  | Yellow-orange `#f0b548` | Lavender-tan `#b497a6` | Yellow `#f4c04e`          | `#3a2a2a`            | Tongue `#d9788f`                                                             |
| `mojave`  | Cream `#dcc388`         | Deep brown `#2f2019`   | Yellowish brown `#c9a044` | Same as Normal       |                                                                              |

In mono every morph has the same assignment: `body`, `back`, `tongue` and `pied` are ink; `blotch` and `eye`
are paper. A milk-white stretch is therefore solid ink with no blotches cut out.

## Project Structure

```text
src/spinners/BallPython.tsx          # artwork, palette, CSS, component (BallPythonSpinner), BALL_PYTHON_INFO
src/spinners/BallPython.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/ballPython.test.tsx   # the spec requirements that can be checked structurally
```

The generated registry files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table
in `README.md`) are not part of this branch; the integrator regenerates them after the merge.

## Complexity Tracking

No violations.
