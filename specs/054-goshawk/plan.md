# Implementation Plan: Goshawk spinner

**Branch**: `054-goshawk` (the spec directory name; the git branch is `build/054-goshawk`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the goshawk from below in SVG, inside the spinner core's frame (`SpinnerFrame`). One wing is drawn and used twice, the
second time mirrored, so that both always move alike. The wing has two joints. A beat is made of three motions: the arm
turns at the shoulder, the hand sweeps back and out at the wrist, and the feathers of the hand close and open like a fan.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gk-`. Only `transform` is animated. The artwork without animation is the rest pose of
every behavior.

## Constitution Check

| Principle                         | Check                                                                                            | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------ | ------ |
| I. Spec-First                     | There is a per-species spec (054)                                                                | PASS   |
| II. Biological Accuracy           | The three behaviors were read about in this species. What is not confirmed is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                             | PASS   |
| IV. Color and Mono                | The whole bird is ink; the pattern is cut out, and the edge of the body ends inside the shape    | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                  | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: tail, left wing, right wing, spread coverts, covert wedge, feet, body, bars, head. The body
is nearest to the viewer.

| Part             | Position                            | How it is drawn                                                                                                                                                                                                                                 |
| ---------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Arm of the wing  | Shoulder (53, 42), wrist (72, 35)   | One shape with a scalloped trailing edge, in the color of the flight feathers, below the hand; the pale lining, with two lines of bars, over both                                                                                               |
| Hand             | Fan around the wrist, tips to x 97  | Nine feathers, nested: each is turned 10.5° against the one before. The outer six are narrowed towards the tip, so that they stand apart as fingers. The pale lining goes on over the leading ones                                              |
| Bend of the wing | Disc of radius 2.4 around the wrist | Its edge lies under the feathers. It keeps the outline round in every pose of the joint                                                                                                                                                         |
| Tail             | y 52–78.6                           | One shape that widens to a rounded end, two feather lines, four curved bars that end inside its edges                                                                                                                                           |
| Coverts          | y 53–68                             | A white wedge that opens into the tail. The long feathers, four pointed tips on each side with lines between them, wait below it, folded to a fifth of their width. Spread, they reach y 68, so that the tail shows as a dark strip beyond them |
| Feet             | y 58–62.5                           | Two closed yellow fists                                                                                                                                                                                                                         |
| Body             | x 43.4–56.6, y 32–59                | A deep chest that tapers to the tail. Its edge is two lines, open at the tail                                                                                                                                                                   |
| Head             | Around (50, 31)                     | A profile, turned 42° up: pale head, dark crown and cheek, white line between, eye, small cere, hooked bill                                                                                                                                     |

## Motion design (at 1× speed)

| Behavior   | Target               | keyframes                                                                | Period | Description                                                                                                                                                              |
| ---------- | -------------------- | ------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Flap-glide | Arm                  | `rs-gk-stroke`                                                           | 3 s    | Turned 22° forward at the top of each upstroke, 2° back in the middle of the downstroke, 10° forward at the bottom. A foreshortening of at most a tenth. Still from 60 % |
| Flap-glide | Hand                 | `rs-gk-sweep`                                                            | 3 s    | Swept back 26° at the wrist at the top, open on the way down                                                                                                             |
| Flap-glide | Feathers of the hand | `rs-gk-fan`                                                              | 3 s    | Each feather 4° instead of 10.5° at the top (one blade), 11° on the way down                                                                                             |
| Flap-glide | Bird, tail, head     | `rs-gk-bob`, `rs-gk-rudder`, `rs-gk-look`                                | 3 s    | Rises with each downstroke; rolls 4° in the glide; the tail closes in the beats and opens in the glide; the head turns 10° and back                                      |
| Soar       | Bird                 | `rs-gk-circle`                                                           | 6 s    | 360° clockwise at an even speed, 10 to the left of the center, at 0.8 of its size, so that the wing tips stay in the frame                                               |
| Soar       | Wings                | `rs-gk-inner`, `rs-gk-tuck`, `rs-gk-outer`, `rs-gk-reach`, `rs-gk-splay` | 3 s    | The inner wing at 0.82–0.88 of its length, the hand drawn in 6–14°; the outer one at full length, its fingers opening by a further 14°                                   |
| Soar       | Tail, head           | `rs-gk-steer`, `rs-gk-look`                                              | 3 s    | The tail fanned, twisting 9° to one side and 11° to the other, twice per circle; the bird looks into the circle                                                          |
| Sky-dance  | Tail, coverts        | `rs-gk-close`, `rs-gk-show`                                              | 4 s    | The tail closes to a half by 12 %, the coverts are out by 14 %; both go back from 86–88 %                                                                                |
| Sky-dance  | Arm, hand, feathers  | `rs-gk-deep`, `rs-gk-row`, `rs-gk-fold`                                  | 4 s    | Two beats of 1 s: the arm 30° forward, the hand swept back 33°, the feathers 3.4° apart; then open, then 15° forward                                                     |
| Sky-dance  | Bird, head           | `rs-gk-sway`, `rs-gk-look`                                               | 4 s    | Sinks and rises more than in the ordinary flight                                                                                                                         |

Every scale has its turning points at the keyframes, so that `ease-in-out` never stops a wing in the middle of a stroke.

## Morph design

Fourteen tokens. They are more than usual because a white bird needs an edge, and because parts that look alike in color
differ in mono: the bars of the fingers stay ink (they would cut the fingers off), those of the tail are cut out; the
throat is ink, the stripe over the eye and the white coverts are cut out. The crossbars and the streaks are two paths, and the juvenile shows the
other one. No morph rule touches a motion. The white form has wider edges (1.2 instead of 0.6), so that
its outline holds on a white page at 16 pixels.

## Project Structure

```text
src/birds/goshawk.tsx                # metadata, palette, CSS, artwork, component
src/birds/goshawk.stories.tsx        # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/goshawk.ts  # the six further languages of the catalog
tests/birds/goshawk.test.tsx         # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
