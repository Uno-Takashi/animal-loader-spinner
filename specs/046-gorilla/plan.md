# Implementation Plan: Gorilla spinner

**Branch**: `046-gorilla` (the spec directory name; the git branch is `feature/046-gorilla`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a gorilla from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). One arm and one leg are drawn, and
each is placed twice, near and far. Every limb is a chain of three parts whose angles were computed from the place where
the hand or the foot has to be, so that nothing slides.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gr-`. Only `transform` is animated. The artwork without animation is the rest pose of both
behaviors: on all fours, on the knuckles.

## Constitution Check

| Principle                         | Check                                                                                                                               | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (046)                                                                                                   | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species. What is known from the mountain gorilla only, or is stylized, is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                                | PASS   |
| IV. Color and Mono                | The animal is ink; the features and the edges are paper                                                                             | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing: the beats are slowed to four a second                                                            | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                                     | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Everything is in one group, moved by (1.5, 5.6) and scaled to 0.955, so that the upright animal fits. The positions below are
inside it; the ground is at y 92. The drawing order is: ground marks, far leg, trunk, chest, far arm, side of the trunk, head,
near arm, near leg.

| Part         | Position                                                                                    | How it is drawn                                                                                                                                                                                                                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk        | x 15–73, y 34.5–73                                                                          | One shape, high at the shoulders and low at the rump. The saddle is a shape on it with the same outer edge. The front half is drawn once more over the far arm (`cv`): it hides the far shoulder on the ground and shrinks away as the animal turns. The chest, drawn as it is seen upright, is folded to a line (`scaleX(0)`) on the ground    |
| Head         | x 57–91, y 19–54                                                                            | A round skull and, on top of it, the crest of the male; the crown, a band with a tufted edge, on both; the face as a plate with the brow, two eyes, the nose and the mouth                                                                                                                                                                      |
| Arm          | Shoulder (60, 49), elbow (53.7, 68), wrist (60.5, 83)                                       | Upper arm and forearm as tapered shapes with round joints. The hand is a rounded palm, narrow at the wrist and covered there by the forearm, with four fingers as strokes, squashed to 0.42 while they are curled, and a thumb that is folded away on the ground. The far arm is the same, 7 farther forward and darker, with the hand mirrored |
| Leg          | Hip (29, 63), knee (38.4, 77.2), ankle (27.5, 86)                                           | Thigh and shank like the arm; a flat foot. The big toe is shown on the far foot only, 11 farther forward                                                                                                                                                                                                                                        |
| Lines        | Along the arms and below the chest muscles; the edges of the face, the hands and the saddle | They end inside the shape. The edges are transparent in color                                                                                                                                                                                                                                                                                   |
| Ground marks | y 95                                                                                        | Dashes that repeat every 34.85                                                                                                                                                                                                                                                                                                                  |

## Motion design (at 1× speed)

| Behavior        | Target               | keyframes                                  | Period     | Description                                                                                                                                                                                                             |
| --------------- | -------------------- | ------------------------------------------ | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chest beating   | Trunk                | `rs-gr-trunk`                              | 5 s        | Dips 2° until 18 %, rises 44° about the hip to 30 %, shakes 2° with every beat, comes down from 76 to 88 %, dips again and settles                                                                                      |
| Chest beating   | Hips and legs        | `rs-gr-root`, `rs-gr-b-th`, `-sk`, `-ft`   | 5 s        | The hips move 3 forward and 3.2 up; the legs follow so that the feet stay                                                                                                                                               |
| Chest beating   | Arms                 | `rs-gr-n-…` (near), `rs-gr-f-…` (far)      | 5 s        | On the ground to 18 %; from 30 % a beat every 5 % (0.25 s), near hand first; both at the chest from 70 to 76 %; down at 88 %. The shoulders are moved apart while it stands. The hand that is out is up at its own side |
| Chest beating   | Turn to the viewer   | `rs-gr-open`, `rs-gr-cover`                | 5 s        | From 19 to 29 % the chest and the thumbs unfold and the side of the trunk shrinks away; back from 77 to 86 %                                                                                                            |
| Chest beating   | Fingers, head, trunk | `rs-gr-fing`, `rs-gr-head`, `rs-gr-breath` | 5 s, 2.5 s | The fingers open while the hands rise. The head stays level. The trunk breathes                                                                                                                                         |
| Knuckle-walking | Limbs                | `rs-gr-w-…`                                | 2 s        | A hand or foot stands from 0 to 66 % of its own stride. The delays put the near hand at 0, the far foot at 97.5 %, the near foot at 47.5 % and the far hand at 50 %                                                     |
| Knuckle-walking | Body, trunk, head    | `rs-gr-w-root`, `-tr`, `-hd`               | 1 s        | Small bob, rock and nod, twice in a stride; bob and rock are two poses, shifted by a delay                                                                                                                              |
| Knuckle-walking | Ground marks         | `rs-gr-w-g`                                | 2 s        | One spacing to the left: 23 (the way of a standing foot) / 0.66                                                                                                                                                         |

The angles come from two-joint inverse kinematics on the lengths above (upper arm 20, forearm 16.5, thigh 17, shank 14), at 9
times of the stride and in the middle of the rise. The poses of the arms while it stands were set by the directions of the upper
arm, the forearm and the hand. The test carries a point through the same chain and checks that it stays.

## Morph design

Eleven tokens, more than usual: `far` and `farskin` set the far limbs off, `chest` is the plane the hands land on, `skin`, `line` and `eye` are needed for a face that is dark in one
morph and pink in another, `hem` is an edge for mono only, and `ground` is used by the walk only.

`female` points `silver` at the body color. Static rules under its class hide the crest and the edge of the saddle, press the crown down to
the lower head and scale the drawing to 0.92 (core FR-027, a sex of the wild type). They touch no part that is animated.

## Project Structure

```text
src/mammals/gorilla.tsx             # metadata, palette, CSS, artwork, component
src/mammals/gorilla.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/gorilla.ts # the six further languages of the catalog
tests/mammals/gorilla.test.tsx      # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
