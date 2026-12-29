# Implementation Plan: House mouse spinner

**Branch**: `127-house-mouse` (the spec directory name) | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

One symmetrical drawing from the front, with two-jointed arms, serves both behaviors; the trunk is stretched to rear up.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-ms-`. Only `transform` and `opacity` are
animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates are from the middle of the body, x 38; left parts are mirrored. Drawing order: tail, feet and legs,
trunk, belly, haunches, upper arms, ears, whiskers, head, face, forearms, tongue.

| Part  | Position                          | How it is drawn                                                                                                          |
| ----- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Trunk | y 43 to 92, 54 wide               | One egg-shaped outline, round between the legs; a pale belly between the haunches                                        |
| Head  | y 21 to 62, 36 wide               | Broad at the ears, pointed at the nose; a line along the jaw keeps it off the trunk                                      |
| Ears  | Root (14, 30), 24 wide            | A dark rim, a pink inside; they fold by scaling toward the root                                                          |
| Arms  | Shoulder (13, 61), elbow (21, 71) | Upper arm behind the head, forearm before it, each with a line around it; four digits, parted by a wider line below them |
| Legs  | x 13 to 21 above the feet         | Short; the haunches hide them until it rears                                                                             |
| Tail  | From (18, 87) to (57, 86)         | One tapered outline that turns back on itself, 63 long; a dashed line for the rings                                      |

Eleven of the fifteen colors belong to parts of the body. `line`, `gap` (paper in mono in every morph) and `mark` serve
lines and patches; `edge` is the rim of the albino and the panda, drawn over the patches.

## Motion design (at 1× speed)

| Behavior | Target            | keyframes                                                            | Period | Description                                                                                                                  |
| -------- | ----------------- | -------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `wash`   | Elbows            | `rs-ms-ur`, `rs-ms-ul`                                               | 5 s    | Down for the circles, 0.5 s each (0–1.5 s); out and up for the right (1.5–2 s), the left (2–2.5 s) and both paws (2.5–4.1 s) |
| `wash`   | Forearms          | `rs-ms-er`, `rs-ms-el`                                               | 5 s    | Turned and foreshortened to keep the paw on its way; two large strokes of 0.8 s; at the mouth from 4.1 s                     |
| `wash`   | Head              | `rs-ms-hd`                                                           | 5 s    | Nods with the circles, tilts to the stroking paw, bows 11.5 units in each large stroke                                       |
| `wash`   | Shoulders, trunk  | `rs-ms-lift`, `rs-ms-give`                                           | 5 s    | The shoulders rise with the large strokes and the licks; the trunk sinks a little                                            |
| `wash`   | Ears              | `rs-ms-fold`                                                         | 5 s    | To 0.55 of their height under the paws, then past their full height and back                                                 |
| `wash`   | Eyes, tongue      | `rs-ms-shut`, `rs-ms-shutl`, `rs-ms-lid`, `rs-ms-lidl`, `rs-ms-lick` | 5 s    | Lid line for 0.24 s at a stroked eye, for 0.45 s in each large stroke; three licks                                           |
| `sniff`  | Trunk, arms, head | `rs-ms-up`, `rs-ms-arm`, `rs-ms-look`                                | 4 s    | Crouches (0.3 s), stands (0.8 to 3 s), leans to both sides, crouches (3.5 s), sits                                           |
| `sniff`  | Face              | `rs-ms-nose`                                                         | 4 s    | Moves up against the ears; the snout, nearer to the viewer, swings farther than the crown                                    |
| `sniff`  | Whiskers, nose    | `rs-ms-whisk`, `rs-ms-twitch`                                        | 0.4 s  | Quiver                                                                                                                       |

The keyframes of the forearms were solved every 0.025 s, to within 1 unit, from elbows, head, shoulders (without the
licks) and the way of the middle of the paw, drawn at 5.6,61.6, over the face:

- Small circle: x = 4.6 + a(1 − cos), y = 60.5 + b·sin; a,b is 3.1,5.8 for the farther paw, 2.1,3.6 for the other, 2,2.6
  for the partner of a stroking one.
- Strokes, as `percent:x,y`. One paw: `0:4.6,60.5 10:7.4,62.8 27:12.8,53.5 48:14,39 62:10,36.5 80:7.6,49`. Both:
  `0:4.6,60.5 7:7.4,62.6 20:13.5,53.5 36:20.5,37 50:21,27 62:15.5,22.5 75:10.5,33 87:7.6,49`.

Without motion `wash` holds the pose of 1.82 s and `sniff` that of 1.6 s, by static rules.

## Project Structure

```text
src/mammals/house-mouse.tsx              # metadata, palette, CSS, artwork, component
src/mammals/house-mouse.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/house-mouse.ts  # the six further languages of the catalog
tests/mammals/house-mouse.test.tsx       # the requirements that can be checked structurally
```
