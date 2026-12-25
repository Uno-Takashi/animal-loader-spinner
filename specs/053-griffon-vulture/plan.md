# Implementation Plan: Griffon vulture spinner

**Branch**: `053-griffon-vulture` (the spec directory name; the git branch is `feature/053-griffon-vulture`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a griffon vulture from the front in SVG, inside the spinner core's frame (`SpinnerFrame`). One wing is drawn open, of
three nested parts that turn at the shoulder, the elbow and the wrist, with twelve feathers that turn at their roots; the
second wing is the same drawing mirrored. The fold is one rotation per joint and per feather.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gv-`. Only `transform` is animated. The wings are drawn open. Static
rules under the class of each behavior give the pose that it holds with reduced motion: standing tall with open wings, or
folded and tucked in.

## Constitution Check

| Principle                         | Check                                                                                   | Result |
| --------------------------------- | --------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (053)                                                       | PASS   |
| II. Biological Accuracy           | Both postures were read about in this species. What is stylized is listed in the spec   | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                    | PASS   |
| IV. Color and Mono                | The bird and the rock are ink; the eye, the lines and the tips of the coverts are paper | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing, no beating of the wings                              | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                         | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates before the whole drawing is placed: moved up by 4 in "spread wings"; in "tuck", which needs no room for the
wings, 1.36 times as large around the foot of the rock and moved down by 4. The drawing order is: tail, rock, legs, wings,
body, back of the ruff with its hollow, crop, neck, head, sides of the ruff, bill and eye.

| Part            | Position                                       | How it is drawn                                                                                                                                                                                |
| --------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rock            | x 22–78, y 80–90                               | One low shape                                                                                                                                                                                  |
| Tail            | x 43–57, y 66–79                               | One dark shape behind the rock and the legs; moves with the body                                                                                                                               |
| Legs            | (45.6, 80) and (54.4, 80)                      | Strokes of width 2.4 with three toes each, outside everything that moves                                                                                                                       |
| Upper arm       | Shoulder (57, 48) to elbow (67, 50.5)          | A covert shape, two inner feathers                                                                                                                                                             |
| Forearm         | Elbow to wrist (78, 42.5)                      | A covert shape, four feathers of width 4.6–5.6                                                                                                                                                 |
| Hand            | From the wrist                                 | A covert shape, six fingers of width 4 that fan out from 94° to 63°, up to x 97                                                                                                                |
| Tips of coverts | Along the lower edge of the three shapes       | A dotted stroke of round caps under the covert, which shows as a row of scallops. Folded, it slides under the covert, as the rows of feathers do                                               |
| Body            | x 38–62, y 43–77                               | One shape with two thighs, five streaks, and a line on each side that ends inside the shape                                                                                                    |
| Ruff            | x 36–64, y 31–60                               | One ragged shape behind the neck with a darker hollow in it, and one ragged side, mirrored, beside the neck; a line along the edge of the sides, open at the top, where they run into the back |
| Crop            | x 45–55, y 52–62                               | One dark brown shape under the end of the neck                                                                                                                                                 |
| Neck            | (50, 52) to (49.5, 36)                         | A stroke of width 8 with a round end, lengthened with `scaleY` from its base                                                                                                                   |
| Head and bill   | (50, 33.5), 14 wide; bill to x 37              | A flat crown, a deep hooked bill with a pale front half, a dark curve at its base, one eye of radius 2 with a pupil. The bill is in front of the ruff, the chin behind it                      |
| Edge of bill    | The front and lower edge of the bill, 2.4 wide | Mono only (transparent in color): it keeps the bill apart from the ruff. The hollow and the edge of the sides do the same for the head                                                         |

## Motion design (at 1× speed)

The static fold: upper arm 66°, forearm −116°, hand 45°, and one angle per feather in the custom property `--rs-gv-f`, so
that all feathers share one keyframes rule. Folded, a feather is also shortened to 0.86, since it points a little away from
the viewer.

| Behavior     | Target                   | keyframes                         | Period | Description                                                                                                                             |
| ------------ | ------------------------ | --------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Spread wings | Neck, head, body         | `rs-gv-long`, `-stretch`, `-rise` | 6 s    | Up from 6 % to 22 %: neck 1.56 times as long, body 2.5 up. Down from 82–84 %. The head tilts 7° up and 6° down while the wings are held |
| Spread wings | Upper arm, forearm, hand | `rs-gv-arm`, `-fore`, `-hand`     | 6 s    | Start at 17, 18 and 20 %, open at 36, 38 and 41 %, a small overshoot, one drift of 3°; fold from 80, 78 and 76 %                        |
| Spread wings | Feathers, tips           | `rs-gv-fan`, `-slide`             | 6 s    | Fan out and slide out with the forearm, a little later                                                                                  |
| Tuck         | Head and neck            | `rs-gv-sink`, `-short`            | 6 s    | Down 7 from 7 % to 30 %, up from 70 %                                                                                                   |
| Tuck         | Body                     | `rs-gv-settle`                    | 6 s    | Down 5 from 12 % to 32 %, two breaths (3 % wider), up from 73 %                                                                         |
| Tuck         | Wings, ruff              | `rs-gv-hunch`, `-puff`, `-close`  | 6 s    | The shoulders 3 up against the body, the back of the ruff 1.18 times as large, each side 3.6 inward                                     |
| Both         | Eye                      | `rs-gv-blink`                     | 6 s    | One blink                                                                                                                               |

## Morph design

One morph, so no differences and no `Morphs` story. Fourteen tokens, more than usual: the bird has five plumage colors of its
own, the two parts of the bill, the eye, its pupil and the rock differ from all of them, two shades keep the flight feathers
apart, and the hollow of the ruff, the edge of the bill and the tips have to be paper in mono while their neighbors are ink.

## Project Structure

```text
src/birds/griffon-vulture.tsx               # metadata, palette, CSS, artwork, component
src/birds/griffon-vulture.stories.tsx       # Playground, Mono, Showcase, Behaviors
src/stories/translations/griffon-vulture.ts # the six further languages of the catalog
tests/birds/griffon-vulture.test.tsx        # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
