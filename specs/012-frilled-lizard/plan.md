# Implementation Plan: Frilled lizard spinner

**Branch**: `012-frilled-lizard` (the spec directory name; the git branch is `feature/012-frilled-lizard`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a frilled lizard seen from the side (head to the right), in SVG, inside the spinner core's frame
(`SpinnerFrame`). The front of the body (torso, folded frill, spread frill, lower jaw, head) is one group
that turns around the hips; the lower jaw is hinged inside it, and the spread frill is a separate part that is
hidden by default and grows out of the neck only while the jaw is open. The hind legs and the forelimbs are
groups of their own, so that the same artwork can stand on four legs, rear up and stride, or sink low. There
are three behaviors (frill display / bipedal run / freeze); one cycle is 4, 2 and 4 seconds. There is one
morph (the wild type).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-fl-`. In each behavior the period of every motion is a divisor of that behavior's cycle, so that nothing
jumps at the seam. The artwork without animation is the rest pose (four legs on the ground, the frill folded,
the mouth closed). The spread frill and the open mouth are written only under the frill display's class; the
display (conspicuous) and the freeze (cryptic) are never written under the same behavior class.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                       | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (012). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                     | PASS   |
| II. Biological Accuracy           | The frill spreads only while the mouth is open (it opens with the jaw). The frill display, the bipedal run and the freeze are separate behaviors, each confirmed in the sources. The frill stays folded in the run and the freeze. No tree, predator or prey is drawn. No morph is invented | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                             | PASS   |
| IV. Color and Mono                | Palette tokens (body, ridges and fold lines, frill, inside of the mouth, eye, separating edge). In mono the body and the frill are ink; the ridges, the mouth, the eye and the edges are paper                                                                                              | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the frill grows and shrinks over about half a second)                                                                                                                                                                                                    | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                              | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head to the right, ground at y 79)

The tail is longer than the head and body together (FR-002: 54.9 from the hips to the tail tip and 37.6 from
the hips to the tip of the snout, a ratio of 1.46), so the lizard is long and low: it spans x 3–95 and, at
rest, y 54–79. The erected frill reaches up to y 32.

| Part         | Position                                     | How it is drawn                                                                                                                                                                                                                               |
| ------------ | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail         | x 3–58, y 62–79; hips at (58, 66)            | One closed shape that sags from the hips to the ground and tapers to a thin tip turned slightly up. A circle of radius 4 rounds the hips                                                                                                      |
| Torso        | x 55–81, y 57–70                             | A rounded shape, deepest behind the shoulders, level with the ground                                                                                                                                                                          |
| Hind legs    | Hips (60, 67), feet at y 77.6                | Two lines of width 3.2 (thigh, shank, foot; the knee points forward). The far leg is drawn first, 3 to the left                                                                                                                               |
| Forelimbs    | Shoulders (80, 66), feet at y 77.6           | Two lines of width 3.2 (upper arm, forearm, hand), inside a group that follows the front of the body and a nested group that turns at the shoulder                                                                                            |
| Folded frill | x 68–82, y 55–69                             | A flap in the body color draped back from the head over the neck and shoulders, with two curved fold lines in the ridge color                                                                                                                 |
| Spread frill | Center (79.5, 55), about 31 wide and 45 tall | A scalloped disc (20 lobes) in the frill color with 10 ridges radiating from the neck (80, 57). Hidden by default (`scale(0)` around the neck at (80, 60)). It is drawn over the torso and under the jaw and the head, with a separating edge |
| Lower jaw    | Hinge (81, 62), tip (94, 60.5)               | A thin wedge in the body color. A yellow triangle (the inside of the mouth) turns with it; while the mouth is closed the head covers it                                                                                                       |
| Head         | x 79.5–95, y 54.5–62.6                       | A rounded wedge that narrows to the snout, with a separating edge. Eye: a circle of radius 1.3 at (88, 57.3)                                                                                                                                  |

The separating edge (`rim`) is a stroke of width 1.4 painted under the fill of the head, the jaw and the
spread frill. It is transparent in color and paper in mono, so that in mono the head stays distinct from the
frill and the frill from the body.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-fl-b-<behavior>`. There is one artwork.

| Behavior      | Motion         | Target                       | keyframes       | Period | Description                                                                                                                                               |
| ------------- | -------------- | ---------------------------- | --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frill display | Gape           | Lower jaw                    | `rs-fl-gape`    | 4 s    | Closed until 8 %, opens to 38° by 20 %, held until 72 %, closed again by 84 %                                                                             |
| Frill display | Frill spreads  | Spread frill                 | `rs-fl-spread`  | 4 s    | `scale(0)` until 12 % (the mouth is already opening), overshoots to 1.06 at 24 %, 1 from 28 % to 70 %, back to 0 by 80 % (the mouth is still open)        |
| Frill display | Tail lash      | Tail                         | `rs-fl-lash`    | 4 s    | Three lashes (6°, back to 1° in between) from 28 % to 64 %, only while the frill is fully spread                                                          |
| Bipedal run   | Rearing        | Front of the body, forelimbs | `rs-fl-rear`    | 2 s    | Turned 34–37° upward around the hips for the whole cycle (it bobs twice per cycle)                                                                        |
| Bipedal run   | Forelimbs hang | Forelimbs (nested group)     | `rs-fl-dangle`  | 0.5 s  | Turned 40–50° back at the shoulder, so that they hang under the chest and swing with each stride                                                          |
| Bipedal run   | Stride         | The two hind legs            | `rs-fl-stride`  | 0.5 s  | Each leg swings from −32° to 28° around the hip. The far leg is delayed by half a stride (0.25 s)                                                         |
| Bipedal run   | Tail held out  | Tail                         | `rs-fl-hold`    | 2 s    | Lifted 5–7° off the ground as a counterweight                                                                                                             |
| Freeze        | Crouch         | Front of the body            | `rs-fl-crouch`  | 4 s    | Sinks 12° around the hips by 14 %, stays still until 76 %, rises by 100 %. The forelimbs stay on the ground and the lowered torso covers their upper part |
| All           | Breathing      | Torso                        | `rs-fl-breathe` | 2 s    | The depth grows by 4 % and returns                                                                                                                        |

## Morph design

The palette tokens are `body`, `spot` (ridges and fold lines), `frill`, `mouth`, `eye` and `rim`. There is
one morph, so `Palette.morphs` is not used.

| Morph    | Body                 | Ridges               | Frill                | Mouth            | Eye       | Mono                                                                                   |
| -------- | -------------------- | -------------------- | -------------------- | ---------------- | --------- | -------------------------------------------------------------------------------------- |
| `normal` | Grey-brown `#8c7a64` | Dark brown `#4a3626` | Orange-red `#dd6a35` | Yellow `#f1c93f` | `#21170f` | The body and the frill are ink; the ridges, the mouth, the eye and the edges are paper |

## Project Structure

```text
src/spinners/FrilledLizard.tsx          # metadata, palette, CSS, artwork, component (FrilledLizardSpinner)
src/spinners/FrilledLizard.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: one morph)
tests/spinners/frilledLizard.test.tsx   # the spec requirements that can be checked structurally
```

The species registration (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts` and the species table
in the README) consists of generated files and is not committed during parallel work. The integrator
regenerates it with `pnpm run registry` after merging the branches.

## Complexity Tracking

No violations.
