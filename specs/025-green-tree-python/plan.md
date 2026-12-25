# Implementation Plan: Green tree python spinner

**Branch**: `025-green-tree-python` (the spec directory name; the git branch is `feature/025-green-tree-python`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a green tree python seen from the side, in SVG, inside the spinner core's frame (`SpinnerFrame`). A
horizontal branch crosses the frame; the body hangs from it in three nested loops (the saddle coil), the head
lies on top of the loops in the middle, and the thin tail hangs from the branch beside them. There are three
behaviors (rest in a saddle coil / lure with the tail tip / tongue flick), and one cycle is 4 seconds in all
of them. The tail is made of nested segments; in the lure the same kind of swing is layered with a lag that
grows toward the tip, so that the wave travels down the tail. There are two morphs (the green adult and the
yellow juvenile, which are life stages), expressed as palette differences plus one pattern switch
(the dark edge of the juvenile blotches).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-gt-`. The period of every motion is a divisor of one cycle (4 seconds), so that nothing jumps at the seam.
The artwork without animation is the rest pose (loops hanging, head in the middle, tail hanging, tongue in).
No rule without a behavior class animates anything, so that in the lure only the tail moves.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                             | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (025). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                           | PASS   |
| II. Biological Accuracy           | The saddle coil on a branch with the head in the middle is the pose; caudal luring moves only the tail. No eyelids, no blink, no fangs, no rattle, no prey, no white crossbars (emerald tree boa). The morph options are life stages and the spec says so; northern localities (_Morelia azurea_) are not offered | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                   | PASS   |
| IV. Color and Mono                | Palette tokens (body, seam, spot, branch, eye, tongue). In mono the branch and the body are ink; the seams, the flecks, the eyes and the tongue are paper                                                                                                                                                         | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the tongue is a small part going in and out)                                                                                                                                                                                                                                   | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                    | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, seen from the side)

| Part              | Position                                                                             | How it is drawn                                                                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Branch            | x 2–98, y 21.5–28.5                                                                  | A rounded bar of height 7, drawn first (behind the snake). A short twig (a line of width 3) rises from its right end to (96, 15.5)                                                                                                                |
| Loops             | Around x = 56; from the branch (y 23) down to a half circle around (56, 53)          | Three nested U-shaped lines of width 9 with round ends: radii 27, 18 and 9 (outermost first). Each is exactly one body width outside the next, so the body is one mass. The round ends stand slightly above the branch (the body passing over it) |
| Seams             | Under the middle and the inner loop                                                  | The same line in the seam color, width 11.4: it shows as a line 1.2 wide between neighboring loops                                                                                                                                                |
| Flecks            | On the center line of each loop                                                      | Zero-length dashes with round caps (dots). Adult: width 2.2, uneven gaps `0 9 0 3.6 0 17 0 12.4`. Each loop starts at a different offset. Never crossbars                                                                                         |
| Juvenile blotches | Same lines                                                                           | A row of dots of width 4.6 in the seam color (gaps `0 13 0 18`), hidden in the adult, under pale dots of width 2.5 with the same gaps: white blotches with a dark edge                                                                            |
| Neck              | x = 56, y 23–45                                                                      | A line of width 6.4 over a seam-colored line of width 8.8. It fills the space between the arms of the inner loop                                                                                                                                  |
| Head              | y 41–68, width 18.4 at y ≈ 50                                                        | One closed shape, widest at the back and narrowing to a blunt snout that points down; a seam-colored edge of width 1.4 separates it from the loops. Drawn last (on top)                                                                           |
| Eyes              | (50.9, 57.5) and (61.1, 57.5)                                                        | Circles of radius 1.6. Nothing covers them                                                                                                                                                                                                        |
| Tongue            | From the snout (56, 67) down to y ≈ 79                                               | One line of width 1.8 that forks in two. By default it is hidden by squashing it vertically (`scaleY(0)`), and it is extended only in the "tongue flick" behavior                                                                                 |
| Tail              | From the outer loop along the top of the branch to x = 12, then down to (15.6, 72.5) | A line of width 6.2 along the branch and across it, then four nested segments (joints at y 31, 42, 52, 61) that taper from width 6.2 to a point. Drawn before the loops (behind them)                                                             |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-gt-b-<behavior>`. There is one artwork.

| Behavior               | Motion            | Target                             | keyframes                               | Period | Description                                                                                                                                                                   |
| ---------------------- | ----------------- | ---------------------------------- | --------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rest in a saddle coil  | Breathing         | The three loops (one group)        | `rs-gt-breathe`                         | 2 s    | Grows by 4.5 % around the point where the loops meet the branch (56, 23) and returns                                                                                          |
| Rest in a saddle coil  | Head shift        | Neck and head                      | `rs-gt-look`                            | 4 s    | Rests until 18 %, turns 7° to one side (36–52 %), 4° to the other (70 %), and is back in the middle from 88 %                                                                 |
| Lure with the tail tip | Slow drift        | The whole hanging tail             | `rs-gt-dangle`                          | 4 s    | ±2° around the first joint                                                                                                                                                    |
| Lure with the tail tip | Wriggle           | The 2nd, 3rd and 4th tail segments | `rs-gt-sway`, `rs-gt-wrig`, `rs-gt-tip` | 1 s    | ±4°, ±18° and ±30°; each segment lags the one before by 0.25 s, so the wave travels toward the tip and the tip moves the most. The loops, the head and the tongue do not move |
| Tongue flick           | Tongue in and out | Tongue                             | `rs-gt-flick`                           | 4 s    | At 15–33 % and 55–73 % of the cycle, it extends, pulls back halfway, extends again and retracts                                                                               |
| Tongue flick           | Head dip          | Neck and head                      | `rs-gt-nod`                             | 4 s    | While the tongue is out, the head moves down by 1.6                                                                                                                           |
| Tongue flick           | Breathing         | The three loops                    | `rs-gt-breathe`                         | 2 s    | Same as in the rest behavior                                                                                                                                                  |

## Morph design

The palette tokens are `body`, `seam`, `spot`, `branch`, `eye` and `tongue`. Morphs are expressed as
differences in `Palette.morphs`; the juvenile blotches are switched on in the CSS under
`rs-gt-m-yellow-juvenile`. There is no red juvenile (spec FR-016: red hatchlings are _Morelia azurea_).

| Morph             | Body             | Seam                 | Spots                       | Tongue    | Pattern                                | Mono                                                                                      |
| ----------------- | ---------------- | -------------------- | --------------------------- | --------- | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| `normal`          | Green `#3fa63a`  | Dark green `#256b2b` | Pale yellow-white `#f4f1c6` | `#ffc9d3` | Small uneven flecks                    | The body and the branch are ink; the seams, the flecks, the eyes and the tongue are paper |
| `yellow-juvenile` | Yellow `#f0c52c` | Brown `#84502a`      | White `#fffaf0`             | `#c2506a` | A row of white blotches edged in brown | Same (the blotches are cut out at the size of their edge)                                 |

The branch (`#8b5e3c`) and the eyes (`#1c2616`) are the same in every morph.

## Project Structure

```text
src/spinners/GreenTreePython.tsx          # artwork, palette, CSS, component (GreenTreePythonSpinner)
src/spinners/GreenTreePython.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/greenTreePython.test.tsx   # the spec requirements that can be checked structurally
```

The registry (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in `README.md`)
is generated by the integrator after the species branches have been merged.

## Complexity Tracking

No violations.
