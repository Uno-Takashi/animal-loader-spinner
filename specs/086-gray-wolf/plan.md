# Implementation Plan: Gray wolf spinner

**Branch**: `086-gray-wolf` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the wolf from the side in SVG inside `SpinnerFrame`, standing on y = 92. One artwork: neck, head, jaw and ears turn for the howl, the legs for the
trot.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-wo-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: far legs, near foreleg, tail, trunk, near hind leg, neck with head. The far legs, and then the rest, are drawn twice: first in the
color of the rim, then in their own.

| Part  | Pivot                  | How it is drawn                                                                                                                  |
| ----- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Trunk | (28, 55)               | One outline; dark saddle with a jagged edge; pale underside                                                                      |
| Tail  | (18, 51), (13.4, 63.6) | Two pieces, the end with a dark tip                                                                                              |
| Neck  | (60, 54)               | Thick, with tufts at the throat and a dark mane                                                                                  |
| Head  | (69, 34)               | Dark crown, pale cheek with two tufts behind the mouth, yellow eye, a line for the closed lid                                    |
| Jaw   | (76, 37)               | Behind the upper head, running into the throat; the red of the mouth in it lies under the rim; between them the line of the lips |
| Ears  | (62, 26), (70, 24)     | The far one behind the head                                                                                                      |
| Legs  | From the paw up        | Paw, metacarpus and forearm; paw, metatarsus, shank and thigh. Buff up to elbow and knee, which lie at the trunk                 |

Fifteen color tokens. More than usual: coat (body, saddle, light, face, leg, far, tip), face (dark, lid, eye, mouth), lines (line, rim, and the line
around the near legs, which is only for mono) and ground.

## Motion design

| Behavior | Target      | Period | Content                                                                                                                          |
| -------- | ----------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `howl`   | Neck, head  | 5 s    | Up at the start, rising a little; down to the level; a small dip while it breathes in; up again                                  |
| `howl`   | Jaw, ears   | 5 s    | The mouth closes a little and opens again within the howl, and shuts before the head is down; one ear flick                      |
| `howl`   | Eye, lips   | 5 s    | Lid line and open eye change places in one instant; the line of the lips is there only while they are close together             |
| `howl`   | Chest, tail | 5 s    | The chest fills before the howl and empties in it; the tail sways a little, its end later                                        |
| `trot`   | Paws        | 1 s    | On the ground for 42 %, back at the speed of the ground (72 a stride), then a low arc forward                                    |
| `trot`   | Leg joints  | 1 s    | Angles solved so that the leg ends at the elbow or the hip; the wrist folds in the swing; the other diagonal half a stride later |
| `trot`   | Trunk, neck | 0.5 s  | Lowest while a pair carries the weight                                                                                           |
| `trot`   | Tail        | 1 s    | Held a little away from the legs, swaying, its end later                                                                         |
| `trot`   | Ground      | 2 s    | Two strides                                                                                                                      |

A forepaw and the hind paw of its side stand 37 to 39 apart and half a stride is 36, so the hind paw lands close to the print.

In `trot` the figure is drawn at 86 %, so that nose and tail stay in the frame.

## Project Structure

```text
src/mammals/gray-wolf.tsx              # metadata, palette, CSS, artwork, component
src/mammals/gray-wolf.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/gray-wolf.ts  # the six further languages of the catalog
tests/mammals/gray-wolf.test.tsx       # the requirements that can be checked structurally
```
