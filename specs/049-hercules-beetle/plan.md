# Implementation Plan: Hercules beetle spinner

**Branch**: `049-hercules-beetle` (the spec directory name; the git branch is `feature/049-hercules-beetle`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a major male from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). The head turns under the fixed
horn of the thorax, so that the horns work as tongs. The whole body turns about the hip of the hind legs: a few degrees while it grips
and bows, 60 degrees when it rears up, which brings the tip of the abdomen down on the log.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-hb-`. Only `transform` is animated. The artwork without animation is the rest pose of "pincer" and "bow".
"Rear up" has static rules: they move and shrink the whole scene to make room above it, and hold the raised pose for reduced motion.

## Constitution Check

| Principle                         | Check                                                                                       | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (049)                                                           | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. What is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                        | PASS   |
| IV. Color and Mono                | The animal is ink; the spots, the eye and the joint of the back are paper                   | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing; the bow is slowed                                        | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                             | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The outline is drawn twice: first the rim (every part in the rim color, 1.3 wider), then the parts. The drawing order is: log, rim, far hind
leg, far legs, abdomen, near legs, wing cases, head, fur, pronotum with its horn, near hind leg. The body is drawn level and turned 6° up at the front, about (31, 58).

| Part            | Position                                         | How it is drawn                                                                                                                   |
| --------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Log             | y 80–88                                          | A rounded bar                                                                                                                     |
| Wing cases      | x 5–37, y 31–60                                  | One dome in the body color, five spots of uneven size, a line of shine                                                            |
| Abdomen         | Under them, down to y 63                         | A dark shape, with tufts of fur at the rear end and in front of the wing cases                                                    |
| Thorax and horn | x 35–96; the tip at (95.6, 51)                   | One shape without a step; the tooth at x 61; a line of shine                                                                      |
| Fur             | From (63, 37) to (92, 50)                        | A stroke of width 4 behind the horn, and one between thorax and head                                                              |
| Head and horn   | Joint at (50, 52); the tip at (88.4, 46) if shut | One shape, drawn shut and turned 11° down at rest; teeth at x 67 and x 85; the eye at (58.5, 53.6) with a ring in the shine color |
| Joint of thorax | (35.6, 37) to (34.6, 54.6)                       | A line that ends inside the shape                                                                                                 |
| Legs            | Hips x 29–49, feet x 8–78                        | Thigh 3.3, shin 2.2 with two spines on the near side, foot 1.4 with two claws                                                     |

## Motion design (at 1× speed)

| Behavior | Target | keyframes     | Period | Description                                                                                                                                                                                            |
| -------- | ------ | ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pincer   | Head   | `rs-hb-snap`  | 2.8 s  | 11° at rest, 27° (open) from 25 % to 33 %, 1.5° (shut) at 45 %, eases to 3° until 60 %, 16° at 71 %, shut again from 81 % to 86 %                                                                      |
| Pincer   | Body   | `rs-hb-lean`  | 2.8 s  | 4° up while the horns open, 3.6° down into the grip                                                                                                                                                    |
| Pincer   | Legs   | `rs-hb-brace` | 2.8 s  | The angles that keep the feet in place for that                                                                                                                                                        |
| Rear up  | Head   | `rs-hb-grip`  | 6 s    | Shut at 5 %, opens from 89 %                                                                                                                                                                           |
| Rear up  | Body   | `rs-hb-rear`  | 6 s    | Dips 4°, passes 4° up at 16 % (front feet leave) and 8° at 18 % (middle feet leave), 60° up from 36 % to 70 % with a slight sway, passes 8° at 83 % and 4° at 84 %, dips 4° at 89 %, at rest from 96 % |
| Rear up  | Legs   | `rs-hb-step`  | 6 s    | Planted, folded on the way up, stretched out at the top, a slow paddle, folded, planted                                                                                                                |
| Bow      | Body   | `rs-hb-dip`   | 2.4 s  | 9° down at 13 %, 39 % and 65 %, 4° up between, at rest from 78 %                                                                                                                                       |
| Bow      | Legs   | `rs-hb-flex`  | 2.4 s  | The angles that keep the feet in place for that                                                                                                                                                        |

The front and middle legs hang on the body and have three joints. The angles of each joint are custom properties, one per pose of the body, solved so that the ankle
stays where it is and the foot stays level. The keyframes of the legs have the times and the easing of those of the body, so the feet stay in place between the poses too (within 0.7 units; the test computes it).

## Morph design

Eight tokens. The rim and the two kinds of shine need colors of their own on black and on olive; the fur and the log are parts of their own. The dark state changes the wing cases and
their shine only.

## Project Structure

```text
src/insects/hercules-beetle.tsx           # metadata, palette, CSS, artwork, component
src/insects/hercules-beetle.stories.tsx   # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/hercules-beetle.ts # the six further languages of the catalog
tests/insects/hercules-beetle.test.tsx    # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
