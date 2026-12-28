# Implementation Plan: Dromedary camel spinner

**Branch**: `112-dromedary` (the spec directory name; the git branch is `build/112-dromedary`) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the camel from the side in SVG, inside the frame of the spinner core. One hind leg and one foreleg are drawn, each a chain of four
pieces, and used for both sides. The angles of the joints were worked out from where the feet have to be.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-dc-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: far legs, rim, tail, neck with head, trunk, hump, near legs, ground.

| Part     | Position                                               | How it is drawn                                                |
| -------- | ------------------------------------------------------ | -------------------------------------------------------------- |
| Trunk    | x 10–60, y 21–54                                       | High at the withers, deep at the chest, tucked at the flank    |
| Hump     | x 15–50, y 12–34                                       | With the darker crown; its base lies in the trunk              |
| Neck     | Joints at (53, 39.5) and (66, 41.5)                    | Two pieces, round at the second joint; dips to y 36            |
| Head     | x 72–96, y 9–29                                        | Ear, head with the hanging lip, mouth, nostril, eye, lids      |
| Hind leg | Joints (21, 35.5) (28, 52.5) (20.8, 70.8) (23, 84.5)   | Thigh with a line in front, shank, cannon as a stroke, pad     |
| Foreleg  | Joints (53, 33.5) (49.5, 51) (50.5, 68.6) (50.5, 84.5) | Upper arm with a line behind, forearm, cannon as a stroke, pad |
| Far legs | The same, 3.5 forward; 5 in "sit"                      | Darker                                                         |
| Rim      | The near legs once more, behind the trunk              | 1.3 wider; seen in mono only                                   |
| Tail     | Root at (12.6, 33.4)                                   | A stroke with a tuft                                           |
| Ground   | y 90                                                   | One dashed line that repeats after 52, the length of a stride  |

Two of the eight color tokens are there for mono: `line` (thigh, upper arm, mouth, nostril), otherwise the color of the far legs, and
`hem` (the rim), otherwise transparent.

## Motion design (at 1× speed)

| Behavior | Target             | keyframes                           | Period | Description                                                                                 |
| -------- | ------------------ | ----------------------------------- | ------ | ------------------------------------------------------------------------------------------- |
| Walk     | Hind legs          | `rs-dc-h1` to `-h4`                 | 2 s    | Down for 0.64 of the stride. The far one half a stride later                                |
| Walk     | Forelegs           | `rs-dc-f1` to `-f4`                 | 2 s    | Down for 0.68, 0.11 of a stride after the hind leg; the near one at 0 s, then a column      |
| Walk     | Ground, whole body | `rs-dc-pass`, `-bob`                | 2, 1 s | A stride to the left; lowest when a forefoot lands, 2 higher over the standing legs         |
| Walk     | Trunk, hump        | `rs-dc-roll`, `-sway`               | 2, 1 s | Rocks by 1.2°, leans by 4° either way                                                       |
| Walk     | Neck, head         | `rs-dc-push`, `-nod`                | 1 s    | Farthest forward 0.15 s after a forefoot lands; the head turns against the neck             |
| Walk     | Tail, eye          | `rs-dc-wag`, `-blink`               | 2, 4 s | Swings by 12°; gone for a moment, over a lid line                                           |
| Sit      | Whole body         | `rs-dc-sit`                         | 6 s    | Tilted up while the knees lift the chest, down when the rump is up; eased at both ends      |
| Sit      | Hind legs          | `rs-dc-g1` to `-g4`                 | 6 s    | The feet stay in place                                                                      |
| Sit      | Forelegs           | `rs-dc-i0` to `-i3`, `-j0` to `-j3` | 6 s    | The knees stay in place, then the near foot is set down, 0.5 s later the far one (`j`)      |
| Sit      | Neck, head, tail   | `rs-dc-k1` to `-k3`, `-tuck`        | 6 s    | Low until the forefeet stand, on the way down high at 4.9 s; the tail is tucked while lying |

"sit" begins with the animal lying. From 3 s on all but neck and head runs backward.

## Morph design

The morphs set `body`, `far` and `hair` (crown, lid, tail).

## Project Structure

```text
src/mammals/dromedary.tsx              # metadata, palette, CSS, artwork, component
src/mammals/dromedary.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/dromedary.ts  # the six further languages of the catalog
tests/mammals/dromedary.test.tsx       # the requirements that can be checked structurally
```
