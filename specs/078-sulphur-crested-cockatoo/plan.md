# Implementation Plan: Sulphur-crested cockatoo spinner

**Branch**: `078-sulphur-crested-cockatoo` (the spec directory name; the git branch is `build/078-sulphur-crested-cockatoo`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

The trunk turns about the hip above the feet, the head turns back against it, and the near leg folds at hip and ankle. The crest is
a chain of feathers: one angle turns it, one angle, repeated from feather to feather, spreads it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is `rs-ck-`.

## Constitution Check

Principles I to VI: PASS. "dance" is shown by the supplementary film of a paper and named as behavior of captive birds (II).

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: branch, far leg, crest, rim of the head, body with its rim, head and face, near leg, wing.

| Part       | Position                     | How it is drawn                                                                             |
| ---------- | ---------------------------- | ------------------------------------------------------------------------------------------- |
| Body, tail | Breast at x 31, tail at x 89 | One shape, drawn first as a rim and then in white; the head likewise, so that no seam shows |
| Head       | (42, 38), with the neck      | Turns about (43, 44); the foot of the neck lies inside the body                             |
| Crest      | From (42, 34)                | Six yellow feathers, shorter toward the back, and the white one of the forehead before them |
| Bill       | x 24–36                      | Two shapes; the line to the face is a stroke of its own that ends inside the outline        |
| Wing       | Shoulder at (52, 54)         | In front of the thigh, with two lines                                                       |
| Near leg   | Hip (66, 69), ankle (67, 72) | A white thigh, a gray shank, four toes                                                      |
| Far leg    | x 39–56                      | Outside every moving group                                                                  |

## Motion design (at 1× speed)

| Behavior | Target            | Keyframes                | Period | Description                                                                           |
| -------- | ----------------- | ------------------------ | ------ | ------------------------------------------------------------------------------------- |
| Dance    | Trunk, head       | `rs-ck-bow`, `-nod`      | 0.8 s  | Tall at the beat, lowest half a beat later; the head draws in and stays level         |
| Dance    | Whole bird        | `rs-ck-hop`              | 0.8 s  | Stretches a little while the near foot is in the air                                  |
| Dance    | Thigh, shank      | `-thigh`, `-shank`       | 0.8 s  | Lifted at the beat; drawn in on its way back past the far leg, then set straight down |
| Dance    | Edge of the thigh | `rs-ck-part`             | 0.8 s  | The line that parts it from the belly, switched in one step under the wing            |
| Dance    | Fan               | `rs-ck-flare`            | 0.8 s  | Opens wider just after the lowest point                                               |
| Dance    | Head              | `rs-ck-tilt`             | 3.2 s  | Turns slowly over four beats                                                          |
| Crest    | Crest, fan        | `rs-ck-raise`, `-spread` | 4.8 s  | Folded, thrown up a little too far, held, laid back slowly                            |
| Crest    | Trunk             | `rs-ck-stretch`          | 4.8 s  | Sinks, stretches as the crest goes up, settles again                                  |
| Crest    | Head              | `rs-ck-look`             | 4.8 s  | Turns with the trunk, looks down and back                                             |

"crest" puts the near foot on the branch by static rules, so that it stands there with reduced motion too.

## Morph design

Only `normal`. Eleven tokens: `edge` is the rim (ink in mono), `line` what parts two shapes of the bird (paper).

## Project Structure

```text
src/birds/sulphur-crested-cockatoo.tsx                # metadata, palette, CSS, artwork, component
src/birds/sulphur-crested-cockatoo.stories.tsx        # Playground, Mono, Showcase, Behaviors
src/stories/translations/sulphur-crested-cockatoo.ts  # the six further languages of the catalog
tests/birds/sulphur-crested-cockatoo.test.tsx         # the requirements that can be checked structurally
```
