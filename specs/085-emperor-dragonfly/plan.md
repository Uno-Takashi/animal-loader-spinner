# Implementation Plan: Emperor dragonfly spinner

**Branch**: `085-emperor-dragonfly` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the insect from above in SVG inside `SpinnerFrame`, head up, the root of the wings at (0, 0). From above, turning around is a rotation, so the
patrol needs one drawing and no flip.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-df-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates are those of the insect. Drawing order: stem, middle and hind legs, wings, abdomen, head, forelegs, thorax. The left side is the
right one mirrored.

| Part     | Position                  | How it is drawn                                                                                                            |
| -------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Wings    | Roots (±3, -4), (±3, 2.5) | See-through blade with an outline, three veins, yellow front edge, dark mark; the hindwing is broader at the base          |
| Abdomen  | y 6 to 44                 | A chain of four pieces with round joints, the band on top, each piece starting on the one before, with teeth; two claspers |
| Thorax   | y -11 to 8                | One outline with two darker lines                                                                                          |
| Head     | y -22.6 to -9.4           | Green face, two eyes with a straight inner edge at x = 0, pupil and glint, turning at the neck (0, -9)                     |
| Forelegs | Hip (±4, -8)              | Thigh and shin, turning at hip and knee; above the head, to pass over the eye; the left one 1.5 lower                      |
| Stem     | Behind the thorax         | One line, out of the frame at both ends                                                                                    |

Twelve color tokens: the seven colors of the insect, the three of the wings, the lines on the thorax, and the stem.

## Motion design

| Behavior | Target            | Keyframes                      | Period   | Content                                                                                        |
| -------- | ----------------- | ------------------------------ | -------- | ---------------------------------------------------------------------------------------------- |
| `patrol` | Place             | `rs-df-go`                     | 4 s      | Hover, a little back, dart, settle, hover, an arc up and back in the turn; then mirrored       |
| `patrol` | Heading, lean     | `rs-df-yaw`, `rs-df-bank`      | 4, 2 s   | Half a turn past "up"; the wings look shorter in the middle of it                              |
| `patrol` | Abdomen           | `rs-df-lag`                    | 4 s      | Each piece bends against the turn, a little later than the one before, and swings past the end |
| `patrol` | Wings             | `rs-df-fore`, `rs-df-hind`     | 0.25 s   | The beat: they swing and get shorter toward one end; the hind pair half a beat later           |
| `patrol` | Wings, whole body | `rs-df-sweep`, `rs-df-bob`     | 2, 1 s   | Swept back in the dart, forward to brake; a small unrest while hovering                        |
| `groom`  | Forelegs          | `rs-df-arm`, `rs-df-shin`      | 5 s      | Lift, three strokes over the eye, back to the stem; the left one half a cycle later            |
| `groom`  | Head              | `rs-df-tilt`                   | 5 s      | To the right eye, back, to the left eye, back                                                  |
| `groom`  | Abdomen, wings    | `rs-df-breathe`, `rs-df-droop` | 2.5, 5 s | It gets a little shorter and longer; the wings sink a little                                   |

The angles of hip and knee put the foot on the back and the front of the outer half of the tilted eye, beside the pupil: in mono both are ink.

## Project Structure

```text
src/insects/emperor-dragonfly.tsx              # metadata, palette, CSS, artwork, component
src/insects/emperor-dragonfly.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/emperor-dragonfly.ts  # the six further languages of the catalog
tests/insects/emperor-dragonfly.test.tsx       # the requirements that can be checked structurally
```
