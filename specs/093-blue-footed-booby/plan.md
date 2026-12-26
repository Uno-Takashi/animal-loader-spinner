# Implementation Plan: Blue-footed booby spinner

**Branch**: `093-blue-footed-booby` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the bird from the front in SVG inside `SpinnerFrame`: a trunk that leans, with head, tail and wings on it, and two legs that are not
part of it, so that a foot that carries weight keeps its place.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-bf-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: tail, wings, legs, front, neck, head. The left leg and wing are the right ones mirrored.

| Part  | Position                            | How it is drawn                                                                                                                                  |
| ----- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Front | x 35 to 65, y 30 to 79              | One pear-shaped outline with a rim, a thigh above each leg and a shaded left side; turns at (50, 82)                                             |
| Neck  | Down to y 51                        | Brown, with a hem of points; a round top, on which the head turns without a corner                                                               |
| Head  | Center (50, 27)                     | A circle with streaks, the bare skin with a pale line against the head, eye, bill to x 78                                                        |
| Wing  | Shoulder (60, 49), wrist (60, 71.5) | Two pieces, arm and hand, drawn hanging, the arm with an edge. Folded, the arm is seen nearly edge-on and the hand is turned in behind the belly |
| Tail  | From (44, 74), 35 long              | Three pointed feathers, white with a brown edge, drawn pointing left; the root always out of sight                                               |
| Leg   | Ankle (58.5, 87)                    | Shank and foot turn around the ankle, and the ankle moves. The upper end of the shank is always out of sight behind the front                    |
| Foot  | 19 wide                             | One web with four corners and four ridges                                                                                                        |

Tokens beyond the usual six, because each part has a color of its own: `edge` (around the arm: dark brown, so that it is no pale hairline on a
dark page, but paper in mono), `tip` (flight feathers), `belly` and its `rim`, `streak`, `bill` and `skin`, `foot` and `toe`. `secondaryColor` replaces the blue of the feet.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior    | Target            | keyframes                                                             | Period | Description                                                                                                                                                 |
| ----------- | ----------------- | --------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dance`     | Trunk             | `rs-bf-sway`                                                          | 2.8 s  | Leans over the left foot, dips through the middle while both feet stand, leans over the right one                                                           |
| `dance`     | Legs              | `rs-bf-step`, `rs-bf-shank`, `rs-bf-foot`                             | 2.8 s  | Up and out, web turned to the side, held, down; the shank follows the trunk while the foot stands. The left leg is half a cycle behind                      |
| `dance`     | Head, tail, wings | `rs-bf-look`, `rs-bf-wag`, `rs-bf-balance`                            | 2.8 s  | The head keeps nearly level while the trunk leans; the tail goes up a little with the left foot, and the wing on the side of the raised foot opens a little |
| `sky-point` | Trunk, legs       | `rs-bf-lean`, `rs-bf-lift`, `rs-bf-knee`, `rs-bf-flare`, `rs-bf-stay` | 4 s    | One lift of the right foot between two displays; the trunk sinks and widens as the wings open, a little further while they are held                         |
| `sky-point` | Head, tail        | `rs-bf-point`, `rs-bf-cock`                                           | 4 s    | Bill up before the wings are open, down before they are folded; the tail swings from the hip up behind the wing                                             |
| `sky-point` | Wings             | `rs-bf-open`, `rs-bf-flick`                                           | 4 s    | The arm turns out, the hand swings from below over the side to the top and reaches its length last                                                          |

`sky-point` starts in the held pose, so that it is what is seen first.

## Project Structure

```text
src/birds/blue-footed-booby.tsx               # metadata, palette, CSS, artwork, component
src/birds/blue-footed-booby.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/blue-footed-booby.ts # the six further languages of the catalog
tests/birds/blue-footed-booby.test.tsx        # the requirements that can be checked structurally
```
