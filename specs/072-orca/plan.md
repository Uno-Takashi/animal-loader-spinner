# Implementation Plan: Orca spinner

**Branch**: `072-orca` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the orca at the surface of the sea in SVG, inside the spinner core's frame (`SpinnerFrame`). There are two figures, one for each
behavior, because one body cannot be seen upright and level at once; a static rule shows one of them. Both are cut off at the
surface by an inner `svg`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-or-`. Only `transform` and `opacity` are animated.

## Constitution Check

Principles I to VI: PASS. The spy-hop was read about in this species (II); the body is ink, its white marks paper (IV).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: sea, back halves of the rings, orca, front of the sea, waterline, front halves of the rings, wave, blow.

| Part          | Position                          | How it is drawn                                                                                                                              |
| ------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Upright body  | x 25–75, from y 11 to the surface | A blunt cone, the same from every side, with its edge painted over the markings                                                              |
| Chin          | On its front                      | One white shape, drawn from the front                                                                                                        |
| Eye and patch | 78° to each side of the front     | Two groups, mirrored                                                                                                                         |
| Flippers      | 75° to each side of the front     | Behind the body, and a second time over it, on a wider line. Each near copy shows while its flipper is on the near side; from the front both |
| Level body    | x 6–93, over y 84                 | Fin, back, head and a piece without an edge (`core`) that covers where they meet                                                             |
| Surface       | y 84                              | Color: a disc of sea, whose front half hides the cut in a curve. Mono: a curved waterline over the cut, and the rings; or the wave           |
| Blow          | Over the head                     | Ten circles that overlap in a cloud; in mono each is a small drop                                                                            |

## Motion design (at 1× speed)

| Behavior | Target               | keyframes                           | Period | Description                                                                          |
| -------- | -------------------- | ----------------------------------- | ------ | ------------------------------------------------------------------------------------ |
| Spy-hop  | Body                 | `rs-or-rise`                        | 5 s    | Quick up, a long stay with a slight bob, down; leans toward the chin                 |
| Spy-hop  | Chin, eyes, flippers | `-throat`, `-el` `-er`, `-fl` `-fr` | 5 s    | The turn: moved, slanted and narrowed as marks on a round body are. Back under water |
| Spy-hop  | Near flippers        | `-nl`, `-nr`                        | 5 s    | One hides and the other shows when they pass the edge of the body                    |
| Spy-hop  | Rings                | `-ring`                             | 5 s    | Three, at the rise, during the stay and at the sinking                               |
| Spy-hop  | Waterline            | `-line`                             | 5 s    | Mono only; there while any of the body is out                                        |
| Surface  | Level body           | `-roll`                             | 5 s    | Fin first, snout up, level, snout down, fin last                                     |
| Surface  | Head                 | `-nod`                              | 5 s    | Bends the same way a little more                                                     |
| Surface  | Wave                 | `-flow`                             | 2.5 s  | The water passes backward                                                            |
| Surface  | Blow, its circles    | `-puff`, `-drop`                    | 5 s    | Bursts out, widens and drifts back; the circles shrink from below upward             |

Both behaviors start with the head up: every motion of the spy-hop is a second ahead, and the keyframes of the surfacing
begin there.

## Morph design

Ten tokens: the line of the near flipper (`seam`) is paper in mono where the edge is ink, and the sea, its lines and the blow have colors of their
own. `white` changes body, belly, saddle, edge, seam and eye.

## Project Structure

```text
src/mammals/orca.tsx              # metadata, palette, CSS, artwork, component
src/mammals/orca.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/orca.ts  # the six further languages of the catalog
tests/mammals/orca.test.tsx       # the requirements that can be checked structurally
```
