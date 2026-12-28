# Implementation Plan: American bullfrog spinner

**Branch**: `119-bullfrog` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

One frog from the side: large in a pool for `call`, cut off at the water line; smaller on the ground for `leap`, where the
view follows it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-bu-`. `transform`
is animated, and `opacity` for the lids and the fading rings.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates of the large frog. `call` moves it by (−1, −5); `leap` scales it to 0.56, the ground at y 86.

| Part      | Position                                          | How it is drawn                                                                                        |
| --------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Trunk     | x 4 to 76, y 31 to 79                             | One shape with the hump; blotches; the belly at the front                                              |
| Hind leg  | Hip (18, 62), knee (45, 60.5), ankle (4.8, 72.5)  | Thigh, shank with two bars and foot, nested; round at the joints                                       |
| Hind foot | Toes to (50, 82)                                  | Five toes over a web; `leap` only                                                                      |
| Arm       | Shoulder (60, 60), elbow (49, 72), wrist (61, 81) | Nested strokes, four toes; `leap` only. The far limbs: the same behind the trunk, 5 to the right, 2 up |
| Bag       | x 45 to 99, y 50 to 79                            | One shape behind the head; empty, scaled to 0.62 and moved up                                          |
| Head      | x 43 to 97, y 30 to 63                            | One wedge, the pale lip under the mouth, a nostril                                                     |
| Eyes      | (69, 33) and (85, 31)                             | Bumps with a heavy lid; a lid line when shut                                                           |
| Eardrum   | (52.5, 45.5), radius 7.8                          | Disk, rim, center in the color of the body; the fold round it                                          |
| Water     | Line at y 73; pool (51, 74), 49.5 by 14           | An inner `<svg>` clips the frog; the wave lies over the cut; three pairs of half rings                 |

Tokens beyond the usual six, for parts of their own color: `lip`, `belly`, `edge` (lines), `rim` (edge of the bag), `ear`,
`pupil`, `glint`, `water`, `ripple`, `ground`. `color` replaces the green, `secondaryColor` the yellow of the throat. The
far limbs share the token of the blotches.

## Motion design (at 1× speed)

| Behavior | Target                 | keyframes                                          | Period     | Description                                                                                         |
| -------- | ---------------------- | -------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------- |
| `call`   | Bag                    | `rs-bu-note`                                       | 6 s        | Three notes, one every 1.5 s: 0.5 s to fill, 0.4 full, 0.4 to sink, 0.3 empty; then the pause       |
| `call`   | Trunk, head            | `rs-bu-lung`, `rs-bu-nod`                          | 6 s        | In step with the bag: empty, the trunk is 9 % higher and the head a little lower                    |
| `call`   | Rings, wave            | `rs-bu-ring`, `rs-bu-sway`                         | 6, 3 s     | A pair a note, from the filling on, grows to twice its size and fades; the wave sways by 1          |
| `call`   | Eyes, lids             | `rs-bu-duck`, `rs-bu-blink`                        | 6 s        | Shut in the pause                                                                                   |
| `leap`   | Trunk, head            | `rs-bu-l-x`, `rs-bu-l-y`, `rs-bu-l-k`, `rs-bu-l-d` | 3.2 s      | Crouches 0.4 to 0.8 s, pitches up by 14° at 1.15 s, flies in a parabola, comes down by 14°, settles |
| `leap`   | Hip, knee, ankle       | `rs-bu-l-th`, `rs-bu-l-s`, `rs-bu-l-f`             | 3.2 s      | Solved backward from the foot: the toes hold their place to 1.6 s and from 2.4 s                    |
| `leap`   | Shoulder, elbow, wrist | `rs-bu-l-u`, `rs-bu-l-e`, `rs-bu-l-h`              | 3.2 s      | The same for the hands: off at 1.1 s, down at 2.05 s                                                |
| `leap`   | Ground                 | `rs-bu-l-g`                                        | 3.2 s      | Three lengths of the dashes backward, 1.24 to 2.6 s: the view follows                               |
| `leap`   | Eyes, lids, throat     | `rs-bu-l-o`, `rs-bu-l-b`, `rs-bu-gulp`             | 3.2, 0.8 s | Shut from 1.06 to 2.1 s; breathing                                                                  |

The limbs' keyframes are linear and close together, or they would stop at each one. Trunk and ground share quadratic
curves, so that against the ground the flight is even.

## Project Structure

```text
src/amphibians/bullfrog.tsx               # metadata, palette, CSS, artwork, component
src/amphibians/bullfrog.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/bullfrog.ts      # the six further languages of the catalog
tests/amphibians/bullfrog.test.tsx        # the requirements that can be checked structurally
```
