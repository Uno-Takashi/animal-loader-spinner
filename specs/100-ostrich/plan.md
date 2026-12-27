# Implementation Plan: Common ostrich spinner

**Branch**: `100-ostrich` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw two figures in SVG inside `SpinnerFrame` and show one of them: the bird from the side for `run`, the male from the front for
`kantling`. A swinging neck and two wings that rise in turn cannot be shown in profile, nor a stride from the front.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-os-`. Only `transform` is animated, and
`stroke-dashoffset` for the ground.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order of the side figure: far leg, neck and head, tail, body, near leg, wing. Of the front figure: legs, trunk, wings, neck, breast. The
ground lies over both, so that no paper line cuts it.

| Part        | Position                                           | How it is drawn                                                                                            |
| ----------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Body        | x 22 to 85, y 35 to 62                             | One outline with a rim, up to the feathered foot of the neck; points without a rim cover the seam there    |
| Neck, head  | From (80, 36) up to y 4; the head 15 long          | A filled shape; one head for both figures, on which bill, gape and eyes shift as it turns                  |
| Leg         | Knee (55, 53.6), 19 to the ankle, 18.2 to the toes | Three nested groups, drawn hanging: drumstick, shank with the knob of the ankle, two toes and a nail       |
| Front wing  | Shoulder (60, 56), tip to (96, 93)                 | White plumes below black coverts; the left one is mirrored                                                 |
| Front neck  | From (54, 55), seven pieces of 6.6                 | Nested groups: the first points outward and each further one turns back up, so that the head stays upright |
| Paper lines | Below near shank and foot, front neck and wings    | A wider copy of the part in `seam`, transparent in color                                                   |

Tokens beyond the usual six, because each part has a color of its own: `plume`, `rim`, `skin`, `shade` (far leg, bill, nail), `seam`, `ground`. `color`
replaces the body, `secondaryColor` the plumes. For `kantling` the component leaves the morphs out of the palette: so he is the male with `female` too, and both
props reach him.

## Motion design (at 1× speed)

The legs were solved from the angles in Movie S1 (see the spec): on the ground the toes keep its pace, in the air the leg follows the film.
Three strides make a cycle.

| Behavior   | Target      | keyframes                                | Period | Description                                                                                                              |
| ---------- | ----------- | ---------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| `run`      | Legs        | `rs-os-leg`, `rs-os-hock`, `rs-os-foot`  | 0.8 s  | 15 stops, linear between them: each foot down for 40 %. The far leg is half a stride ahead                               |
| `run`      | Ground      | `rs-os-pass`                             | 2.4 s  | Dashes, a fifth of a stride apart                                                                                        |
| `run`      | Trunk, neck | `rs-os-bob`, `rs-os-hold`                | 0.4 s  | The trunk is highest in the air, lowest in mid-step; the neck gives way, so that the head stays level                    |
| `run`      | Wing, tail  | `rs-os-flap`, `rs-os-wag`                | 0.4 s  | They give by a few degrees                                                                                               |
| `kantling` | Neck        | `rs-os-root`, `rs-os-bend`, `rs-os-crop` | 2.4 s  | From side to side, with a short stop at each end; the pieces close up in the middle, where the neck is seen from its end |
| `kantling` | Head        | `rs-os-look`, `rs-os-peep`               | 2.4 s  | From one profile to the other; the far eye goes out of sight                                                             |
| `kantling` | Wings       | `rs-os-sweep`, `rs-os-wag`               | 2.4 s  | Low, up quickly, held, down more slowly; foreshortened on the way. The left one is half a cycle off                      |
| `kantling` | Trunk       | `rs-os-roll`                             | 2.4 s  | Leans a little with the head                                                                                             |

The legs hang from a fixed point and not from the trunk, so that its rise and fall does not move the feet.

## Project Structure

```text
src/birds/ostrich.tsx               # metadata, palette, CSS, artwork, component
src/birds/ostrich.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/ostrich.ts # the six further languages of the catalog
tests/birds/ostrich.test.tsx        # the requirements that can be checked structurally
```
