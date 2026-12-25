# Implementation Plan: Common octopus spinner

**Branch**: `061-common-octopus` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one octopus in SVG inside the spinner core's frame (`SpinnerFrame`), around the place where the arms meet the head. The
two behaviors tilt it differently and give the arms other angles. An arm is a chain of ten equal pieces, each smaller than
the one before; all eight arms share the same keyframes, and custom properties hold the angles of each.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is
`rs-oc-`.

## Constitution Check

| Principle                         | Check                                                                           | Result |
| --------------------------------- | ------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (061)                                               | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species; the spec lists what is stylized | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added            | PASS   |
| IV. Color and Mono                | The animal is ink; the eye, the suckers and the marks of the mantle are paper   | PASS   |
| V. Accessibility                  | Handled by the frame. The color changes over a second and stays: no flashing    | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR, which also opens the group `mollusks`                          | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates inside the animal: the mantle towards +x, the arms towards -x. Drawing order: far eye and far arms, web, funnel,
mantle, near arms, head, eye.

| Part    | How it is drawn                                                                                                                                                |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Arms    | Roots within 4 of the origin. Pieces 8.5 long and 10 wide, × 0.888 each, with two suckers and a dark bar. Upper arms mirrored                                  |
| Mantle  | An egg, x 5–44, with four pale spots; six dark patches, four of them in the places of the spots, have no size until it hides                                   |
| Points  | A ragged outline behind mantle and head, shrunk to 0.6 so that it is covered                                                                                   |
| Head    | A bump that carries the eye, radius 5.6, with a level bar as pupil. The other eye bulges behind it                                                             |
| Funnel  | A tapering tube in the darker tone, only in `jet`; its root lies under the mantle, its opening is dark, and one dash of water leaves it                        |
| Scenery | `jet`: three lines of current. `camouflage`: a low mound with two stones in the color the skin takes; in mono only a thin line, or it would fuse with the arms |

More tokens than usual: the skin has two sets of colors (`body`, `far` and `camo`, `dusk`), and the patches of the mantle are
paper in mono while the bars of the arms are not (`shade`, `bar`), so that the arms stay whole.

## Motion design (at 1× speed)

| Behavior   | Target       | keyframes                   | Period | Description                                                                                                                                         |
| ---------- | ------------ | --------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jet        | Mantle       | `rs-oc-squeeze`             | 3 s    | 1.1 thick at 0 %, 0.8 at 20 %, full again at 100 %                                                                                                  |
| Jet        | Body         | `rs-oc-go`                  | 3 s    | A little back, 8 forward by 26 %, drifts back from 52 %                                                                                             |
| Jet        | Arms         | `rs-oc-arm`, `rs-oc-seg`    | 3 s    | Open at 0 %, streaming from 20 % to 38 %, when a wave (`w`, of its own in each arm) runs down them. Each piece runs a little later, the last 0.22 s |
| Jet        | Web          | `rs-oc-web`                 | 3 s    | Folds with the arms                                                                                                                                 |
| Jet        | Water        | `rs-oc-spout`, `rs-oc-flow` | 3 s    | The dash leaves the funnel from 4 % to 22 %; the current runs fastest from 14 % to 40 %                                                             |
| Camouflage | Skin         | `rs-oc-hue`, `rs-oc-huf`    | 6 s    | Own color until 18 %, that of the ground from 34 % to 72 %, own color from 88 %                                                                     |
| Camouflage | Marks        | `rs-oc-dot`, `rs-oc-mottle` | 6 s    | The spots shrink away from 14 % to 24 %, then the patches grow until 38 %; the reverse from 70 % to 94 %                                            |
| Camouflage | Papillae     | `rs-oc-rise`                | 6 s    | Grow over the outline with the patches                                                                                                              |
| Camouflage | Pupil        | `rs-oc-pupil`               | 6 s    | Narrows to half with the skin                                                                                                                       |
| Camouflage | Head, mantle | `rs-oc-sink`, `rs-oc-lean`  | 6 s    | Sink by 3 from 10 % to 36 %, the mantle leaning back by 12°, and rise again until 94 %                                                              |
| Camouflage | Arm tips     | `rs-oc-curl`                | 6 s    | The last three pieces of three arms curl in while it hides                                                                                          |
| Camouflage | Mantle       | `rs-oc-breathe`             | 2 s    | Swells by 8 %                                                                                                                                       |
