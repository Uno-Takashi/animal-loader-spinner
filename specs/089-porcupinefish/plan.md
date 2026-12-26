# Implementation Plan: Long-spine porcupinefish spinner

**Branch**: `089-porcupinefish` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the ball from the side in SVG inside `SpinnerFrame`, its center at (0, 0). The slender fish is the same skin laid flat, so one drawing serves both
states and everything between them.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-pp-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates are those of the ball. Drawing order: ring of spines, tail, dorsal and anal fin, skin with its markings and spines, head, pectoral fin.

| Part                | Position                         | How it is drawn                                                                                                                                          |
| ------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Skin                | Circle of radius 29              | Tan with a pale lower part, stretched about the line at y = 5                                                                                            |
| Markings            | On the skin                      | Bar on the back of the head, blotches above the pectoral fin and at the root of the dorsal fin, five dots; clear of the spines, however these are turned |
| Ring of spines      | Every 13° around the circle      | Triangles, each turning at its root, stretched like the skin; the lower row is the upper one mirrored. None where the dorsal and the anal fin stand      |
| Spines on the skin  | About 20 from the center         | Three pale ones on the back, three brown ones on the belly                                                                                               |
| Head                | x 6 to 36                        | One shape over the front of the skin, in its colors; it is not stretched                                                                                 |
| Eye                 | (18, -2)                         | Dark bar from the top of the head to under the eye, golden iris, pupil, glint                                                                            |
| Mouth               | x 22 to 35, y 3 to 11            | Lower jaw turning at (22, 7) with a white beak, dark red behind                                                                                          |
| Pectoral fin        | Root (9, 9)                      | Fan with an edge and three rays, on the head                                                                                                             |
| Dorsal and anal fin | Root on the skin at (-19, ∓15.5) | One fan, mirrored for the anal fin; both ride on the skin and flutter about their roots                                                                  |
| Tail                | x -46 to -10                     | Stalk and fan behind the skin, which hides most of the stalk of the ball                                                                                 |
| Water, bottom       | In front of the mouth; y 91      | Dashes running along their line                                                                                                                          |

Twelve color tokens: skin, belly, blotch; fin, rays; two for the spines, as pale ones show on the back only; four for eye, beak and mouth; water.

## Motion design

| Behavior  | Target               | Keyframes                                            | Period   | Content                                                                            |
| --------- | -------------------- | ---------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- |
| `inflate` | Skin                 | `rs-pp-skin`                                         | 6 s      | From flat to the circle in six steps, each with a small loss; hold; flat again     |
| `inflate` | Spines               | `rs-pp-stand`                                        | 6 s      | From lying back to upright, faster toward the end                                  |
| `inflate` | Head, tail, two fins | `rs-pp-head`, `rs-pp-rear`, `rs-pp-up`, `rs-pp-down` | 6 s      | They follow the surface they stand on                                              |
| `inflate` | Jaw, water           | `rs-pp-gulp`, `rs-pp-in`, `rs-pp-out`                | 6 s      | Open before each step; dashes toward the open mouth each time, later away from it  |
| `inflate` | Whole fish           | `rs-pp-rock`                                         | 6 s      | Nose up a little while it swallows; the ball rolls to and fro                      |
| `swim`    | Whole fish, bottom   | `rs-pp-bob`, `rs-pp-pass`                            | 4 s      | Nose up, nose down; the bottom passes by one length of its pattern                 |
| Both      | Fins                 | `rs-pp-pec`, `rs-pp-fan`, `rs-pp-caudal`             | 0.5, 1 s | Flutter, dorsal and anal fin leaning back together; the tail fin at half the speed |

`swim` is laid flat by static rules with the values the keyframes of `inflate` begin with.

## Project Structure

```text
src/fishes/porcupinefish.tsx              # metadata, palette, CSS, artwork, component
src/fishes/porcupinefish.stories.tsx      # Playground, Mono, Showcase, Behaviors
src/stories/translations/porcupinefish.ts # the six further languages of the catalog
tests/fishes/porcupinefish.test.tsx       # the requirements that can be checked structurally
```
