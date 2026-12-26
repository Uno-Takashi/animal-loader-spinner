# Implementation Plan: Cow (Holstein Friesian) spinner

**Branch**: `092-cow` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the lying cow in SVG inside `SpinnerFrame`: a trunk that only breathes, a tail in three links, and a head with a jaw behind it. The
jaw goes round because two nested groups, one for down and one for sideways, move on their own beats.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-cw-`. Only `transform`, `opacity` and
`stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: rim of trunk and head, trunk with patches, thigh line, forelegs, hoof, tail on its paper line, head. In the head: ears, paper
line, jaw, skull, eyes, muzzle, tongue on its paper line, upper lip, forelock.

| Part     | Position                | How it is drawn                                                                                                             |
| -------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Trunk    | x 14 to 92, y 41 to 92  | White, patches on shoulder and rump, a line for the thigh; the ground is its flat lower edge                                |
| Forelegs | x 12 to 32 and 45 to 74 | Two folded knees; the one on the right shows the shank, ending in the hoof                                                  |
| Tail     | From (85.5, 58)         | Three links, turning at (93.4, 66.5) and (94.4, 73), the last with the switch; a disc covers the root                       |
| Head     | x 24 to 56, y 7 to 70   | White skull; turns around (40, 44)                                                                                          |
| Side     | Eye at (50, 36.5)       | Patch, eye and lid of the right half, drawn once more mirrored; so are the ears                                             |
| Jaw      | Center (40, 67.6)       | White chin with a line around it and the mouth on it, behind the skull                                                      |
| Tongue   | From (42, 70)           | A line on a wider one, with a fold, drawn with an oval pen: broad at the cheek, slim at the nostril; its dash is pushed out |
| Lip      | Below the muzzle        | White strip and mouth line over the root of the tongue                                                                      |

Tokens beyond the usual six: `edge` is the rim of the whole animal, `hem` the line that parts head, tail and tongue from what lies behind them
(paper in mono); `nose`, `iris`, `mouth`, `tongue`, `hoof` and `tuft` (the switch) are the colors of their parts. `red-and-white` changes `body`,
`edge`, `hem` and `iris`.

## Motion design (at 1× speed)

The percentages are in the CSS.

| Behavior     | Target      | keyframes                   | Period   | Description                                                                                            |
| ------------ | ----------- | --------------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `chew-cud`   | Jaw         | `rs-cw-drop`, `rs-cw-slide` | 6 s      | Five rounds: down and a little right, across to the left while closing, back closed; pause             |
| `chew-cud`   | Muzzle      | `rs-cw-nudge`               | 6 s      | Follows the jaw by a hair                                                                              |
| `chew-cud`   | Head        | `rs-cw-gulp`                | 6 s      | Up for the swallow after the last chew; a dip as the next cud arrives, with a short parting of the jaw |
| `chew-cud`   | Lids, ears  | `rs-cw-shut`, `rs-cw-flick` | 6 s      | In the pause: the eyes close and open, then the ears flick                                             |
| `lick-nose`  | Jaw, tongue | `rs-cw-gape`, `rs-cw-reach` | 2 s      | The jaw opens first, the tongue comes out, rests on the nostril and goes back; the jaw closes last     |
| `lick-nose`  | Side, head  | `rs-cw-turn`, `rs-cw-tilt`  | 4 s      | The tongue is mirrored in one step while it is in the mouth; the head leans to the tongue              |
| `shoo-flies` | Head, ears  | `rs-cw-shake`, `rs-cw-beat` | 3 s      | Two swings to each side, further toward the flank, the ears a little ahead                             |
| `shoo-flies` | Lids        | `rs-cw-squeeze`             | 3 s      | Shut during the shake                                                                                  |
| `shoo-flies` | Tail        | `rs-cw-swish`, `rs-cw-whip` | 3 s      | Over the flank and back in the second half of the shake; both outer links lag, then run ahead          |
| Both calm    | Trunk       | `rs-cw-breathe`             | 3 s, 2 s | One breath from the ground up                                                                          |

## Project Structure

```text
src/mammals/cow.tsx               # metadata, palette, CSS, artwork, component
src/mammals/cow.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/cow.ts   # the six further languages of the catalog
tests/mammals/cow.test.tsx        # the requirements that can be checked structurally
```
