# Implementation Plan: Bottlenose dolphin spinner

**Branch**: `058-bottlenose-dolphin` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

A dolphin from the side, as a chain of short pieces with the same motion, each a little later than the one before: a bend
runs from the chest to the flukes.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-dl-`. Only `transform` and `stroke-dashoffset` are animated. Nine color tokens: the sea
and its foam need two, and the edge of the flipper is for mono only.

## Constitution Check

| Principle                         | Check                                                             | Result |
| --------------------------------- | ----------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (058)                                 | PASS   |
| II. Biological Accuracy           | Sources and what is stylized are in the spec                      | PASS   |
| III. A Standard Spinner (Drop-in) | Through the frame; no dependencies added                          | PASS   |
| IV. Color and Mono                | The body is ink; mouth, eye and the edge of the flipper are paper | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                 | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                   | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The dolphin is drawn around its chest at (0, 0), head to the right, and scaled by 0.88 (0.8 in `spy-hop`, so that the tail
stays in the sea). Drawing order: sea, dolphin, the sea again at 18 %, surface, splashes.

| Part   | Position              | How it is drawn                                                                                           |
| ------ | --------------------- | --------------------------------------------------------------------------------------------------------- |
| Body   | x 5 to −43            | Seven pieces with joints on the border of grey and white; the rear end of each is a fan around the joint  |
| Belly  | Under the border      | A pale piece on each of the first six, 0.5 inside the outline                                             |
| Head   | x 5 to 30             | Melon and beak in one shape, the pale lower jaw, the mouth line, the eye                                  |
| Fins   | Back, chest           | Dorsal fin in a chain of its own under the body; near flipper on top                                      |
| Flukes | Last joint            | Two swept lobes, 30° apart as seen from the joint                                                         |
| Sea    | y 62.5 to 96.5        | A slab, taller in `spy-hop`; none in `swim`. The surface is a wave cut off at the sides by an inner `svg` |
| Splash | At the surface, twice | A crown and four drops; in mono two arcs on the side of the back                                          |

## Motion design (at 1× speed)

The angles of the leap come from a path: a parabola in the air (46 % of the cycle), a flat curve under water. The chest
follows it, and a joint turns by the difference between the direction of the path now and 0.085 s earlier. In the air the
bend is exaggerated by 1.65, to the arch seen in the footage.

| Behavior   | Target                       | Keyframes                                              | Period       | Description                                              |
| ---------- | ---------------------------- | ------------------------------------------------------ | ------------ | -------------------------------------------------------- |
| Leap       | Chest                        | `rs-dl-leap`                                           | 3.2 s        | Starts at the top of the arc; lowest point at 50 %       |
| Leap       | Joints; head                 | `rs-dl-bend`; `rs-dl-nod`                              | 3.2 s        | 0.085 s later per joint                                  |
| Leap       | Splashes                     | `rs-dl-splash`, `rs-dl-drops`                          | 3.2 s        | From 16 % (in) and 70 % (out), at the speed of the water |
| Swim       | Chest; head                  | `rs-dl-heave`; `rs-dl-look`                            | 1.6 s        | A small pitch; the head turns against it                 |
| Swim       | Joints 1–3; 4–7              | `rs-dl-beat`; `rs-dl-kick`                             | 1.6 s        | 4° and 8.5°, 0.07 s later per joint                      |
| Spy-hop    | Chest; joints; head; surface | `rs-dl-rise`; `rs-dl-hang`; `rs-dl-peek`; `rs-dl-sway` | 4 s          | Up by 34 %, two slow bobs, down from 68 %                |
| Leap, swim | Lines of the water; surface  | `rs-dl-pass`; `rs-dl-flow`                             | 3.2 s; 0.4 s | 60 units a second: four dash patterns; one wave          |
| All        | Flippers; eye                | `rs-dl-steer`, `rs-dl-tread`; `rs-dl-blink`            | One cycle    |                                                          |
