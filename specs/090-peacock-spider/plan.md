# Implementation Plan: Peacock spider spinner

**Branch**: `090-peacock-spider` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the male from the front in SVG inside `SpinnerFrame`, around the line x = 0. One side is drawn and mirrored; in the dance the mirrored side runs
half a cycle later, so that the way back is the mirror image of the way out.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-ps-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates are those of the spider, which is drawn at 94 %. Drawing order: hind legs, third legs, fan, second and first legs, palps, head.

| Part       | Position                               | How it is drawn                                                                                                                     |
| ---------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Head       | y 51.6 to 77, 29 wide                  | Rounded grey-blue outline, dark top, two red stripes, a paper line all round the top in mono                                        |
| Eyes       | (±6, 68), (±13.6, 64.6)                | Light ring, dark disc; the large ones with a glint, a green shine and, in mono, a pupil                                             |
| Palps      | y 74 to 87                             | Woolly outline with two curls each                                                                                                  |
| Fan        | y 23 to 58, 51 wide, foot (0, 56)      | Plate with green fields, two dots, three red bars and paper sides in mono; two flaps with fringe and two lines, a paper rim in mono |
| Third legs | Hip (±13, 68), knee 25 further out     | Two pieces with round ends, out 38° and then nearly up, round the fan; brush, white tip with an outline; 61 long                    |
| Other legs | Feet (±14.6, 92), (±27, 90), (±35, 83) | One bent line each, the first two with bands and a paper rim in mono; the hind one darker, since it stands behind                   |

Sixteen color tokens, because the species is told by its colors: six for the fan, four for the legs, four for head and palps, two only for mono.

## Motion design

| Behavior    | Target         | Keyframes                    | Period | Content                                                                                     |
| ----------- | -------------- | ---------------------------- | ------ | ------------------------------------------------------------------------------------------- |
| `fan-dance` | Body           | `rs-ps-side`                 | 2.8 s  | Four steps: right, right, left, left; it dips in the middle of each                         |
| `fan-dance` | Legs on ground | `rs-ps-step`, `rs-ps-step-b` | 2.8 s  | First and fourth of one side with the second of the other, then the other three             |
| `fan-dance` | Third legs     | `rs-ps-wave`, `rs-ps-flex`   | 2.8 s  | Two small waves while leading, two deep ones while trailing, with a bent knee on the way up |
| `fan-dance` | Fan            | `rs-ps-swing`                | 2.8 s  | A little toward the direction while the legs are low, away from it as the leg comes up      |
| `fan-raise` | Flaps          | `rs-ps-open`                 | 5 s    | Two flaps, fold; open with a small overshoot                                                |
| `fan-raise` | Abdomen        | `rs-ps-lift`                 | 5 s    | Down after the flaps have folded; up, folded, after the legs                                |
| `fan-raise` | Legs, body     | `rs-ps-arms`, `rs-ps-rise`   | 5 s    | Lowered to a V while the fan is down; upright just before it rises                          |
| `fan-raise` | Palps          | `rs-ps-flick`                | 5 s    | Two slow flicks while the fan is down                                                       |
| `jump`      | Body           | `rs-ps-leap`                 | 2.8 s  | Crouch, leap on a parabola, soft landing                                                    |
| `jump`      | Front legs     | `rs-ps-reach`                | 2.8 s  | Turned up at the hip during the crouch, down again before the landing                       |
| `jump`      | Hind legs      | `rs-ps-land`                 | 2.8 s  | They get lower with the body, on their feet, and hang in the air                            |
| `jump`      | Third legs     | `rs-ps-thigh`, `rs-ps-shin`  | 2.8 s  | Hip and knee, solved so that the foot stays on its place until it leaves last               |

A leg on the ground is drawn in the coordinates of the ground: its foot is the pivot of a skew (`fan-dance`) or a scale (`jump`), and its hip, which
the head hides, follows the body.

## Project Structure

```text
src/arachnids/peacock-spider.tsx            # metadata, palette, CSS, artwork, component
src/arachnids/peacock-spider.stories.tsx    # Playground, Mono, Showcase, Behaviors
src/stories/translations/peacock-spider.ts  # the six further languages of the catalog
tests/arachnids/peacock-spider.test.tsx     # the requirements that can be checked structurally
```
