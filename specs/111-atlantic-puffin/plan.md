# Implementation Plan: Atlantic puffin spinner

**Branch**: `111-atlantic-puffin` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a pair for `billing` and a flying bird for `flight` in SVG inside `SpinnerFrame` and show one of them. All three share the head, the
two of the pair the whole body.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-pu-`. `transform` is animated, `opacity` for
which bill is in front.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Every figure is drawn twice: first with a stroke in `rim` (`rs-pu-hem`, wider in mono), then itself, so the outline has no seams.

| Part       | Position                                           | How it is drawn                                                                               |
| ---------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Left bird  | x 1 to 59, y 25 to 91                              | Leans 8° further than its drawing; the head low, the bill nearly level                        |
| Right bird | x 52 to 96, y 24 to 91                             | The same shapes mirrored, 8° more upright, the head turned down 16°                           |
| Trunk      | Hip at (22, 80) of the bird                        | Belly, back with the folded wing and its edge, short tail                                     |
| Legs       | Below the belly, down to the ground at y 90.6      | One shape twice, 13.6 apart: a web with three toes; the trunk turns above them                |
| Neck       | Joint at (29, 48)                                  | The black collar; it covers the joint                                                         |
| Head       | Joint at (33, 30)                                  | Black hood, gray cheek with a crease, the triangle round the eye, the yellow rosette          |
| Bill       | 16 long, 15 deep at the base                       | Orange-red, the inner half slate, two yellow lines, the dark line of the mouth                |
| Front head | Over the right bird                                | The left bird's head again, shown while its bill is in front                                  |
| Flyer      | x 21 to 83, y 40 to 68                             | A narrow black back over a white flank, the feet under the tail, the head with its gap        |
| Wings      | Shoulders at (53, 47) and (59, 50), 49 and 38 long | Arm and hand; the far one mirrored, behind the body. The back covers the near shoulder's seam |
| Ground     | y 90.6; the sea at y 88 and 94                     | A line with three blades of grass; two rows of short waves, repeating every 44                |

Tokens beyond the usual six, for parts of their own color: `slate`, `yellow` and `foot` (bill, skin and feet), `rim`, `gap` (transparent in color; in
mono the paper line round the front bill), `seam` (edge of the near wing), `ground`. `color` replaces the black, `secondaryColor` the
red of the bill. `white` changes body, cheek and seam only.

## Motion design (at 1× speed)

In `billing` the right bird runs the keyframes of the left one half a cycle and 0.08 s later: the answer.

| Behavior  | Target      | keyframes                              | Period       | Description                                                                                                   |
| --------- | ----------- | -------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------- |
| `billing` | Neck, head  | `rs-pu-n`, `rs-pu-h`                   | 4 s          | Taps at 0, 0.4 and 0.8 s, the third held for 0.4 s, apart, then the same at 2 s. Footage: about 0.1 s a swing |
| `billing` | Trunk       | `rs-pu-t`                              | 4 s          | Under 4°: toward the partner in the hold, then back                                                           |
| `billing` | Face, bill  | `rs-pu-f`, `rs-pu-k`                   | 4 s          | The bill shorter between taps, the face narrower while the bird is behind                                     |
| `billing` | Front head  | `rs-pu-top`                            | 4 s          | Shown for the left bird's three taps; changes in one step while the bills are apart                           |
| `flight`  | Arms, hands | `rs-pu-arm`, `rs-pu-far`, `rs-pu-hand` | 0.4 s        | One swing down, one up; the hand follows 0.1 s later. Footage: 0.4 s, slowed                                  |
| `flight`  | Body        | `rs-pu-bob`, `rs-pu-way`               | 0.4 s, 2.4 s | Up as the wings go down; a slow drift back and forth                                                          |
| `flight`  | Sea         | `rs-pu-sea`                            | 0.8 s        | 44 backward, one whole length                                                                                 |

## Project Structure

```text
src/birds/atlantic-puffin.tsx               # metadata, palette, CSS, artwork, component
src/birds/atlantic-puffin.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/atlantic-puffin.ts # the six further languages of the catalog
tests/birds/atlantic-puffin.test.tsx        # the requirements that can be checked structurally
```
