# Implementation Plan: Giant panda spinner

**Branch**: `045-giant-panda` (the spec directory name; the git branch follows GitHub Flow) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a sitting panda in SVG, inside the spinner core's frame (`SpinnerFrame`), its body from the side and its face to the
viewer: the somersault can be read only from the side, and the face only from the front. Eating moves the jaw, the stem and
two jointed forelegs. The somersault turns the whole drawing, tucks the head and the hind legs in and sets the paws on the ground; its height and the
passing ground were calculated from the outline.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gp-`. Only `transform` and `stroke-dashoffset` are animated. The artwork without
animation, with the static rules of the behavior, is the rest pose.

## Constitution Check

| Principle                         | Check                                                                                                                                                          | Result |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (045)                                                                                                                              | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species. What rests on one video or is stylized is listed in the spec. The headstand is left out because of its meaning | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                                                           | PASS   |
| IV. Color and Mono                | Dark parts and outline are ink; light parts are paper                                                                                                          | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                                                              | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                                                                | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Everything is moved 3 to the right by one group. The drawing order is: ground; the rim (the whole outline once, with a
stroke of 2.2 in the color of the rim); far hind leg and foreleg, trunk, band, near hind leg, near upper arm; head with ears,
jaw and mouth; bamboo; muzzle, patches, eyes and nose; near forearm. The near forearm is drawn below the head as well; in the
somersault only that one is shown, so that it never covers the face.

| Part           | Position                                                               | How it is drawn                                                                                   |
| -------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Trunk          | x 34–84, y 38–91                                                       | One rounded shape that rests on the ground; its upper part is the nape, in one line with the back |
| Shoulder band  | From the chest under the chin over the shoulder to the back at y 52–62 | A shape that shares the outline of the trunk; about 20 high at the shoulder, 10 at the back       |
| Head           | (42, 30), 47 × 38.5                                                    | One wide, round shape                                                                             |
| Ears           | (24.6, 15.4) r 7 and (59.4, 15) r 7.4                                  | Circles behind the head, folded about their roots in the somersault                               |
| Eye patches    | (28, 29.6) and (48.6, 29.6)                                            | Ellipses turned 32° outward, each with an eye of radius 2.5 and a glint                           |
| Muzzle and jaw | (37, 37.4) and (37, 41.6)                                              | Two ellipses; the mouth lies between them, squashed flat (`scaleY(0)`) at rest                    |
| Forelegs       | Shoulders (57, 60) and (43, 60); paws (20.4, 54) and (12.5, 62)        | Two strokes of width 13.5 each, turned at the shoulder and the elbow                              |
| Hind legs      | Hips (62, 82) and (58, 81), forward to the feet at x 30.5 and 19.5     | Strokes of width 13.5 with upright ellipses for the feet; the near sole has pads                  |
| Bamboo         | From (34, 38.6), in the corner of the mouth, to (10.4, 65)             | A stroke of width 4.4 with one node and three leaves                                              |
| Ground         | y 93.4                                                                 | A dashed line; the dashes repeat four times in one roll                                           |

## Motion design (at 1× speed)

| Behavior      | Target     | keyframes                                          | Period | Description                                                                                                                                                                |
| ------------- | ---------- | -------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eating bamboo | Jaw, mouth | `rs-gp-jaw`, `rs-gp-gape`                          | 4.4 s  | Three chews of 0.7 s, one at 3.6 s with the stem out, one as it comes back                                                                                                 |
| Eating bamboo | Bamboo     | `rs-gp-stem`                                       | 4.4 s  | Two jerks down from 2.3 s to 3.0 s; pulled out from 3.4 s to 3.7 s; back at 4.1 s                                                                                          |
| Eating bamboo | Forelegs   | `rs-gp-na`, `rs-gp-nb`, `rs-gp-fa`, `rs-gp-fb`     | 4.4 s  | The angles at which each paw follows the stem, from the lengths of the two parts of the leg                                                                                |
| Eating bamboo | Head, eyes | `rs-gp-nod`, `rs-gp-wink`                          | 4.4 s  | A nod of 1° per chew, a turn of 7° away from the pull; two blinks                                                                                                          |
| Somersault    | Everything | `rs-gp-roll`                                       | 4 s    | 12° back at 1.1 s, then forward: crown on the ground at about 1.55 s, upside down at 2.2 s, nape and back at about 2.3 s, sitting at 3 s; 8° too far, and settled at 3.6 s |
| Somersault    | Head       | `rs-gp-chin`                                       | 4 s    | Tucks 45° to the chest until 1.55 s, up again from 2.5 s to 3 s                                                                                                            |
| Somersault    | Forelegs   | `rs-gp-ra1`, `rs-gp-ra2`, `rs-gp-rf1`, `rs-gp-rf2` | 4 s    | Reach out from 0.85 s, on the ground from 1.38 s to 1.56 s and moving with it, on the shins from 1.95 s to 2.45 s, back on the legs at 3.05 s                              |
| Somersault    | Ears       | `rs-gp-ea`, `rs-gp-eb`                             | 4 s    | Each folds toward the skull just as far as the ground asks for                                                                                                             |
| Somersault    | Hind legs  | `rs-gp-tuck`                                       | 4 s    | Drawn up from 0.7 s to 1.1 s, stretched again from 2.4 s to 3 s                                                                                                            |
| Somersault    | Ground     | `rs-gp-pass`                                       | 4 s    | Passes by the height of the center times the angle turned                                                                                                                  |
| Somersault    | Eyes       | `rs-gp-wink`                                       | 4 s    | Two blinks                                                                                                                                                                 |

The height of the body at each keyframe is the one at which the lowest point of trunk, skull and hind legs touches the
ground. The ears and the forepaws adapt to that height.

## Morph design

Fifteen tokens. The animal is made of light and dark parts, and each of them needs a neighbor that sets it apart: the far
legs, the edge between dark parts, and a rim around everything, because half of the panda is close to a light page and half
to a dark one. The bamboo, the ground, the mouth, the pads and the glint are not colors of the coat. The eye patches have their
own token because the white morph has none.

Differences in `Palette.morphs`; no morph rules in the CSS.

## Project Structure

```text
src/mammals/giant-panda.tsx             # metadata, palette, CSS, artwork, component
src/mammals/giant-panda.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/giant-panda.ts # the six further languages of the catalog
tests/mammals/giant-panda.test.tsx      # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
