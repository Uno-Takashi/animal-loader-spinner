# Implementation Plan: Ruby-throated hummingbird spinner

**Branch**: `068-ruby-throated-hummingbird` (the spec directory name; the git branch is `build/068-ruby-throated-hummingbird`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

The head is the fixed point: the trunk turns about the neck below it. "perch" moves the bird onto a twig by static rules, folds the
wings and hides the flower.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is `rs-hu-`.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II).

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: twig, back of the flower, far wing, tail, body, near wing, head, tube of the flower, feet on the twig.

| Part        | Position                      | How it is drawn                                                                   |
| ----------- | ----------------------------- | --------------------------------------------------------------------------------- |
| Head        | (0, 0) of the bird, tilted 8° | The tongue lies hidden under the bill                                             |
| Trunk       | Neck at (-3.5, 5.5)           | Drawn level, then turned; the belly is a shape of its own, partly under his flank |
| Tail        | In the round end of the trunk | A fork for the male, a square-cut tail for the female                             |
| Open wings  | Shoulders at x -4 and -8      | One blade, with one or two pale copies; the far wing is fainter                   |
| Folded wing | Along the back to the tail    | A line along its lower edge, paper in mono, tapers to the tip                     |
| Flower      | Opening at (81, 32)           | Lobes and opening behind the bird, the tube in front                              |
| Twig, feet  | y 60–71                       | The feet are not part of the bird that leans                                      |

## Motion design (at 1× speed)

| Behavior | Target               | Keyframes         | Period | Description                                                            |
| -------- | -------------------- | ----------------- | ------ | ---------------------------------------------------------------------- |
| Hover    | Bird                 | `rs-hu-go`        | 4 s    | Waits, goes in, shifts a little, comes out faster and a little too far |
| Hover    | Trunk                | `rs-hu-lean`      | 4 s    | Flatter while drinking, steepest on the way back                       |
| Hover    | Tail                 | `rs-hu-flick`     | 4 s    | Trails, and stays behind when the body swings down                     |
| Hover    | Wings                | `rs-hu-flap`      | 0.25 s | Narrow at both ends of the stroke and mirrored there                   |
| Hover    | Tongue, flower       | `-lick`, `-nod`   | 4 s    | The tip of the tongue shows after the visit; the flower gives way      |
| Perch    | Bird, about its feet | `rs-hu-sway`      | 4.8 s  | Leans back to look up, forward to look down                            |
| Perch    | Head, throat         | `-look`, `-shine` | 4.8 s  | Up, then down with the throat dark                                     |
| Perch    | Folded wing, tail    | `-shrug`, `-wag`  | 4.8 s  | Two short lifts of the wing at the end                                 |

## Morph design

Sixteen tokens: flower and twig have colors of their own, the throat a lit and a dark one. `female` points the mask at the body, swaps
the tail and hides the flank.

## Project Structure

```text
src/birds/ruby-throated-hummingbird.tsx              # metadata, palette, CSS, artwork, component
src/birds/ruby-throated-hummingbird.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/ruby-throated-hummingbird.ts # the six further languages of the catalog
tests/birds/ruby-throated-hummingbird.test.tsx       # the requirements that can be checked structurally
```
