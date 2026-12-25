# Implementation Plan: Golden hamster spinner

**Branch**: `040-golden-hamster` (the spec directory name; the git branch is `feature/040-golden-hamster`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a golden hamster in SVG, inside the spinner core's frame (`SpinnerFrame`): once from the side in a wheel, once from the front behind
a dish. The behavior shows one of the two. The feet turn about the hub of the wheel, so that they move with it by construction.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gh-`. Only `transform` is animated. The artwork without animation is the rest pose: standing in the wheel, and
full cheeks. Because of the limit on the size, shapes are shared (the near and the far legs, the two sides of the head) and coordinates are
rounded to halves.

## Constitution Check

| Principle                         | Check                                                                                                                                 | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (040)                                                                                                     | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species. What rests on an abstract, an excerpt, one video or stylization is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                                  | PASS   |
| IV. Color and Mono                | The silhouettes are ink; the eyes, the stripe and the lines are paper and end inside them                                             | PASS   |
| V. Accessibility                  | Handled by the frame. The ribs move 1.5 degrees per frame at 60 Hz: no flicker                                                        | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                                       | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

### Wheel run

The drawing order is: stand, disc with the rim, ribs, hub, rim of the animal, far legs, tail, trunk, band, belly, near legs, thigh, cheek stripe, ear, face.

| Part    | Position                                        | How it is drawn                                                                                                                                          |
| ------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wheel   | Hub (50, 47); running surface at radius 39.2    | A disc with a stroke of 4.4, three lines through the hub (six ribs), a hub of radius 5.4. A closed disc keeps the hamster apart from a page of any color |
| Stand   | y 84–96.5                                       | A line behind the wheel; only its lower part shows                                                                                                       |
| Hamster | x 28–73, y 55.5–82, turned by −6° about the hub | One shape for trunk and head. Turned a little up the wheel in the direction it runs                                                                      |
| Legs    | Joints (59.5, 70) and (38, 69)                  | A tapered shape that hangs from the joint, and a foot drawn at the lowest point of the wheel. The far legs are the same, turned by −4° and darker        |
| Face    | Eye (65.5, 66.5), ear (57, 60), stripe x 57–60  | Circles, a rounded ear with a pink inside, a stroke                                                                                                      |

### Stuffing its cheeks

The drawing order is: rim of the animal, hind feet, trunk, band, belly, ears, pouches, skull, cheek stripes and chin lines, face, food, arms, food in the dish, dish.

| Part  | Position                                       | How it is drawn                                                                                                                                            |
| ----- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk | x 20–80, y 42–93                               | A pear shape in the darker shade, so that the head stands out                                                                                              |
| Head  | x 20–80, y 14–64                               | A rounded shape, wide below. What a side has (ear, eye, whiskers, stripe) is drawn once and mirrored                                                       |
| Pouch | x 7–47, y 28–78 when full                      | Behind the skull, in its color, scaled about the corner of the mouth (44, 52). At 0.66 only a round cheek shows. The stripe and the chin line move with it |
| Mouth | y 51–57                                        | An opening in the color of the skin, covered by the lower jaw, which moves down 4                                                                          |
| Arms  | Elbow (30, 76), paw 20 further                 | Strokes of width 10 with an edge, and four toes. Turned and stretched so that the paws go straight up and down                                             |
| Food  | (45, 53.5), 10 × 16, about a third of the head | A rounded bar; it gets shorter from below as it goes in                                                                                                    |
| Dish  | x 28–72, y 81.5–96.5                           | Drawn last: it hides the paws while they take up the food                                                                                                  |

## Motion design (at 1× speed)

| Behavior  | Target        | keyframes                    | Period | Description                                                                                                                                                  |
| --------- | ------------- | ---------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Wheel run | Ribs          | `rs-gh-turn`                 | 2 s    | 180° clockwise, linear: 90° per second                                                                                                                       |
| Wheel run | Feet          | `rs-gh-foot`                 | 0.5 s  | On the wheel from 0 to 40 % (0.2 s): 18°, the speed of the wheel. Then back, up to 8 % nearer to the hub. The hind feet are placed 34° further back          |
| Wheel run | Hind heels    | `rs-gh-heel`                 | 0.5 s  | The heel rises by 26° about the toes at the end of the stance                                                                                                |
| Wheel run | Legs          | `rs-gh-fore`, `rs-gh-hind`   | 0.5 s  | Turned about the joint and stretched so that the end meets the foot: computed from the poses of the foot                                                     |
| Wheel run | Pairs         | delay of 0.25 s              | 0.5 s  | Near hind and far fore together; near fore and far hind half a stride later                                                                                  |
| Wheel run | Trunk         | `rs-gh-bob`                  | 0.25 s | Up and down by about 1, twice per stride                                                                                                                     |
| Pouch     | Arms          | `rs-gh-reach`                | 6 s    | In the dish until 2 %, at the mouth at 10 %, following the food to 26 %, down at 37 %. The same again 37 % later, then at the mouth until 75 %, down at 84 % |
| Pouch     | Food          | `rs-gh-push`                 | 6 s    | With the paws; in by thirds at 16, 21 and 26 %. It returns to the dish at zero height                                                                        |
| Pouch     | Lower jaw     | `rs-gh-gape`                 | 6 s    | Open at 12, 18 and 23 %, closed at 27 %, once more half open at 29 %                                                                                         |
| Pouch     | Pouches       | `rs-gh-fill1`, `rs-gh-fill2` | 6 s    | 0.66 → 0.84 → 1 while the food goes in; both back from 79 % to 92 %                                                                                          |
| Pouch     | Head and face | `rs-gh-bow`                  | 6 s    | 1 lower while the paws are in the dish; 7 lower from 83 % to 91 %, the face 7 more, so that the head bows                                                    |

## Morph design

Sixteen tokens, more than usual: two drawings share them, the wheel, its disc and the food have no counterpart in the animal, and the band and the eye rings
exist in one morph each.

Differences in `Palette.morphs`; no morph rules in the CSS. Morphs without markings point the stripe and the forehead at the body color.
The sable has a belly and a muzzle hardly lighter than its coat: its only pale marks are the rings and the lines.
In mono the band is ink: cut out, it would part the front of the body from the back.

## Project Structure

```text
src/mammals/golden-hamster.tsx               # metadata, palette, CSS, artwork, component
src/mammals/golden-hamster.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/golden-hamster.ts   # the six further languages of the catalog
tests/mammals/golden-hamster.test.tsx        # the requirements that can be checked structurally
```

## Complexity Tracking

Two views, one for each behavior, where the other species have one. One view would leave either the run or the pouches unreadable (spec, "Two views").
