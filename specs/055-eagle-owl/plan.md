# Implementation Plan: Eurasian eagle-owl spinner

**Branch**: `055-eagle-owl` (the spec directory name; the git branch is `feature/055-eagle-owl`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an eagle-owl on a rock in SVG, inside the spinner core's frame (`SpinnerFrame`). The throat is one shape behind the
head that grows downwards. The head turn moves the parts of the face, the tufts and the nape over the outline of the head
as points on a cylinder would move; in profile the outline of the head bulges to the side of the face. The trunk is drawn
once, in the calling pose; the upright pose of the other two behaviors is the same trunk turned about the hips, with the tail
turned down and the head moved along, by static rules.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-eo-`. Only `transform` is animated, and the opacity of the nape at the edge of the head. No clipping: what has to be hidden lies under
another part, or is scaled to nothing.

## Constitution Check

| Principle                         | Check                                                                                       | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (055)                                                           | PASS   |
| II. Biological Accuracy           | The three behaviors were read about in this species. What is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                        | PASS   |
| IV. Color and Mono                | The bird is ink; the eyes, the bill, the throat and the markings are paper                  | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing: the white throat grows and shrinks, it is not switched   | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                             | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Everything is in a group moved 6 to the right; the coordinates below are inside it. The drawing order is: rock, legs, claws,
tail, body, streaks, wing, blotches, throat, skull, nape, disc, eyes, bill, tufts.

| Part   | Position                                           | How it is drawn                                                                                                                                           |
| ------ | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rock   | x 18–86, y 87–97.5                                 | A low angular shape                                                                                                                                       |
| Tail   | From (30, 60) to (3, 50)                           | A short broad shape that points up, with three bars, its upper edge running into the back in a curve. Turned about (28, 62)                               |
| Legs   | Down to y 90.6, at x 55 and 66                     | Feathered shapes that widen to the feet, with three short claws each on the rock                                                                          |
| Body   | x 20–82, y 34–79                                   | One leaning barrel, with six streaks on the chest                                                                                                         |
| Wing   | From the shoulder (63, 48) to the root of the tail | A folded wing in the darker color, with eight blotches                                                                                                    |
| Head   | Center (66, 31), 32 × 27, flat on top              | A group with its own origin. Skull in the body color, disc in the face color                                                                              |
| Throat | Below the skull, down to y 56                      | A bowl behind the skull. At rest squashed to 0.2 of its height, so that it is hidden. Narrower than the neck, so that the body shows on both sides        |
| Eyes   | 6.8 to each side of the center, radius 4.5         | Iris, pupil, glint, lid with its rim, and a ring in the face color on top, which hides what of the lid is outside the eye. The brow belongs to it         |
| Bill   | Center of the face, 5 × 9.4                        | A drop with its point down                                                                                                                                |
| Tufts  | 10.4 to each side, turned 20° outward, up to y 6   | A dark leaf that runs down on the forehead, on a larger one in the body color. Symmetric, because the two change sides in the head turn                   |
| Pose   | `rs-eo-trunk`, `-tail`, `-head`                    | Drawn for "hoot". At rest the trunk is turned back by 30° about the hips (56, 74), the tail down by 38°, and the head stands 10 further back and 3 higher |
| Nape   | The middle of the skull                            | Seven streaks, narrowed to nothing at the edge of the skull while the face is seen                                                                        |

## Motion design (at 1× speed)

| Behavior  | Target                               | keyframes                                                            | Period | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------- | ------------------------------------ | -------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hoot      | Throat                               | `rs-eo-swell`                                                        | 3.2 s  | Swells from 6 % to 23 %, dips to 0.84 at 34 %, full again until 46 %, away at 63 %                                                                                                                                                                                                                                                                                                                                                                                                      |
| Hoot      | Tail                                 | `rs-eo-lift`                                                         | 3.2 s  | Lifts by 12° from 9 % to 28 %, and goes down from 50 % to 68 %: after the throat                                                                                                                                                                                                                                                                                                                                                                                                        |
| Hoot      | Head, body                           | `rs-eo-bow`, `rs-eo-puff`                                            | 3.2 s  | The head goes 1.5 forward and 2 down, the body swells by 2 %                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Head turn | Skull, disc, eyes, bill, tufts, nape | `rs-eo-skull`, `-disc`, `-el`, `-er`, `-bill`, `-tl`, `-tr`, `-nape` | 5 s    | From 16 % to 38 % (1.1 s) through 0, 10, 30, 60, 90, 120, 150, 170 and 180 degrees, slow at both ends; back from 64 % to 86 % through the same values. A part at the angle φ is at x = R sin(φ + θ), narrowed by cos(φ + θ), until it is 0. The skull goes 1.5 to the side of the face and widens by 5 % in profile. The bill turns its point outwards, with its root on the disc, and shrinks into it behind the edge. The nape fades in while it is narrower than a line can be drawn |
| Blink     | Lid with its rim                     | `rs-eo-shut`                                                         | 4.8 s  | Down to 55 % at 30 % of the time, a little up, closed from 50 % to 66 %, open at 74 %; a quick blink around 84 %. The lid begins at half its width, as wide as the eye is at its top, and the rim is part of it                                                                                                                                                                                                                                                                         |
| Blink     | Body                                 | `rs-eo-breathe`                                                      | 4.8 s  | Swells by 2 % while the eyes are closed                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

Under reduced motion "head turn" and "blink" hold the upright pose, and "hoot" holds the calling pose: a static rule of the behavior sets the full throat and the lifted tail.

## Morph design

Fourteen tokens, more than usual: the face, the wing and the legs differ from the body in color but are ink in mono, and
the tufts have the color of the markings but are ink where the markings are paper. The edge of the bill is ink in mono, so that the bill does
not cut into the outline of the head in profile. The Siberian bird sets seven of them.

## Project Structure

```text
src/birds/eagle-owl.tsx               # metadata, palette, CSS, artwork, component
src/birds/eagle-owl.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/eagle-owl.ts # the six further languages of the catalog
tests/birds/eagle-owl.test.tsx        # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
