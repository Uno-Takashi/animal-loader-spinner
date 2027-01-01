# Implementation Plan: Reindeer spinner

**Branch**: `135-reindeer` (the spec directory name; the git branch is `build/135-reindeer`) | **Date**: 2027-01-02 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the reindeer from the side in SVG. The turns of the leg pieces are worked out from the place of the hoof.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)).

**Constraints**: The prefix is `rs-rd-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: snow line, line around the far parts, far parts, line around the near ones, near ones, flying snow, line around the near foreleg, near foreleg.

| Part    | How it is drawn                                                                                                                               |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk   | Rocks about the hip over the standing legs, which are not in its group                                                                        |
| Legs    | Upper piece, lower piece, pale pastern with the hoof, each in the one before; the far ones darker above the hoof                              |
| Neck    | On the shoulder, as pale; the mane hangs under it and turns back against it                                                                   |
| Head    | On the nape, the near antler over the ear. The far antler lies behind, on a copy of the same joints                                           |
| Antler  | One beam like a C, thinner tines: two on its back, one over the brow with a fork                                                              |
| Outline | Everything is drawn twice, first with a wide line in the color of the edge; the antlers have none, or they would close to a lump at 32 pixels |
| Snow    | One line with heap and hollow, open near both ends; in color a pale mass below it. For "trot" uneven dashes                                   |
| Lumps   | One six-cornered path, four sizes, in an inner `<svg>` that ends at the snow                                                                  |

More than six tokens: coat, neck, belly, legs, antlers and nose differ, legs and antlers have a far side, the snow a line and a mass.

## Motion design (at 1× speed)

| Behavior | Target              | keyframes                                    | Period   | Drawn (film or text)                                                                                                                                                                                                                                                 |
| -------- | ------------------- | -------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crater   | Near foreleg        | `rs-rd-c-u`, `-c-v`, `-c-w`                  | 6 s      | Off at 0.6 s; lands at 0.9, 1.5 and 2.1 s, 1.7 a second (1.5–2.0), farthest back 0.3 s later. In the air the forearm is 32–66° forward, the lower leg up to 34° back (15–40°). In the meal at the edge of the hollow from 2.7 to 3.7 s, back in its place from 4.1 s |
| Crater   | Trunk               | `rs-rd-c-k`                                  | 6 s      | The front sinks by 3° until 0.6 s, gives with each stroke, comes up with the head                                                                                                                                                                                    |
| Crater   | Neck, head          | `rs-rd-c-n`, `-c-h`                          | 6 s      | Over the hollow for the strokes, in it from 2.7 to 4.3 s, up by 4.9 s, after the foot (as on film)                                                                                                                                                                   |
| Crater   | Mane, jaw           | `rs-rd-c-m`, `-c-j`                          | 6 s      | The jaw opens in the hollow and with the head up                                                                                                                                                                                                                     |
| Crater   | Lumps               | `rs-rd-fly`, `-dig`                          | 0.6, 6 s | One flight a stroke, out of the snow 0.14 s after the landing, ahead of the hoof. `-dig` switches while they are under the snow                                                                                                                                      |
| Trot     | Forelegs, hind legs | `rs-rd-t-u`, `-v`, `-w`, `-hu`, `-hv`, `-hw` | 1 s      | The hoof is on the ground for 0.4 of a stride. Forelegs land 23° ahead (35–37°), hind legs reach 31° behind                                                                                                                                                          |
| Trot     | Trunk, neck, mane   | `rs-rd-t-k`, `-t-n`, `-t-m`                  | 0.5 s    | Lowest in the middle of a stance                                                                                                                                                                                                                                     |
| Trot     | Ground              | `rs-rd-run`                                  | 2 s      | 65 units a second, as fast as a standing hoof                                                                                                                                                                                                                        |

The strokes share their keyframes; before each turn the foot slows down. In "trot" the joints of a leg have linear timing and the same percentages: a standing hoof stays within 0.8 units.

## Morph design

A morph sets the coat, its far side, the antlers, nose and hooves, and the edge: darker than the coat in "white", lighter in "dark", where the legs take the color of the coat.

## Project Structure

```text
src/mammals/reindeer.tsx              # metadata, palette, CSS, artwork, component
src/mammals/reindeer.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/reindeer.ts  # the six further languages of the catalog
tests/mammals/reindeer.test.tsx       # the requirements that can be checked structurally
```
