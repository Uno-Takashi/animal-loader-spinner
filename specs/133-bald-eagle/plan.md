# Implementation Plan: Bald eagle spinner

**Branch**: `133-bald-eagle` (the spec directory name) | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the eagle from the side in SVG inside `SpinnerFrame`: a trunk that carries tail, neck and head, over standing legs, between the far and the near
sticks of a nest. The angles of its joints follow from where the bill has to be.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-be-`. Animated are `transform` and the `opacity`
of the two copies of the stick.

## Constitution Check

Principles I to VI: PASS. The white stork only claps its bill on its nest, and the king cobra draws leaves together.

## Artwork design (`viewBox="0 0 100 100"`)

| Part          | Position                                           | How it is drawn                                                                                                                                             |
| ------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nest          | x 2 to 98, y 68 to 98                              | Single straight sticks: five behind the eagle, nine and eight in front (in mono over a line of paper); between them a dark mass and a ragged patch of straw |
| Legs          | x 34 to 55, y 53 to 78                             | One shape for the feathered thighs; toes as lines, closed feet as short, thick ones                                                                         |
| Eggs          | Around (56, 75) and (64, 75)                       | Only in `settle`                                                                                                                                            |
| Trunk         | Turns on a point at the legs, (42 to 53, 48 to 68) | Body, over it the wing with feather edges, the tail behind both                                                                                             |
| Neck and head | Joints 16 and 25 from the pivot of the trunk       | White shapes, the neck ends in points; drawn with a stroke and again over it                                                                                |
| Bill          | On the head                                        | Lower half and stick on the head; the upper half on joints of its own, above both sticks. In mono 1 unit of paper round both halves                         |
| Branch        | From (81, 80) to (87, 62)                          | Only in `settle`, for the bill to hold                                                                                                                      |

Tokens beyond the usual: `rim` (outline of the white feathers), `seam` (edge of the wing), `edge` (feather edges, gaps in mono), `jaw`, `iris`, `straw` and
`mass` (left out in mono), `stick` and `twig`. `color` replaces the body, `secondaryColor` head and tail. For `settle` the palette goes in without the
juvenile's colors.

In a first sketch the upright bird was read at once at 32 px, the bent one was not: the behavior that shows it upright is the default.

## Motion design (at 1× speed)

Both cycles last 6 s and begin upright. The neck and the head run up to 0.2 s ahead of the trunk, the tail as much behind it.

| Behavior         | Target                  | keyframes                                  | Description                                                                                                                                                                                |
| ---------------- | ----------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `arrange-sticks` | Trunk, tail, neck, head | `rs-be-a-trunk`, `-tail`, `-neck`, `-head` | Down from 0.7 s, on the rim at 1.5, 2.4 and 3.2 s, 19 units higher between; up and looking down from 3.7 to 4.5 s; back at 5 s; up at 5.7 s                                                |
| `arrange-sticks` | Jaw                     | `rs-be-a-jaw`                              | 9° round the stick, 24° at 3.3 and 4.8 s, shut in between                                                                                                                                  |
| `arrange-sticks` | Stick                   | `rs-be-a-held`, `rs-be-a-laid`             | Its copies on head and rim swap at 3.24 and 5.01 s                                                                                                                                         |
| `settle`         | Trunk, tail, neck, head | `rs-be-s-trunk`, `-tail`, `-neck`, `-head` | At the egg from 1.2 to 2.2 s, the tail up by 11°; breast down at 2.7 s, the tail up by 21°; three rocks to either side until 4.1 s, the tail down to 4°; sits from 4.5 to 5 s; up at 5.9 s |
| `settle`         | Egg                     | `rs-be-s-roll`                             | Drawn 1.5 units and turned by 30° twice; back in its place at 3.4 s, unseen                                                                                                                |
| `settle`         | Wing                    | `rs-be-s-wing`                             | Rolls against the body with every rock, by 4° at first                                                                                                                                     |
| `settle`         | Jaw                     | `rs-be-s-jaw`                              | Holds the branch from 2.7 to 4.1 s                                                                                                                                                         |

In the footage: a sway 0.55 s, thirteen in a row; back and tail up by about 30° at the landing; the bill 0.6 s on the stick before it lets go.

## Project Structure

```text
src/birds/bald-eagle.tsx              # metadata, palette, CSS, artwork, component
src/birds/bald-eagle.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/bald-eagle.ts # the six further languages of the catalog
tests/birds/bald-eagle.test.tsx       # the requirements that can be checked structurally
```
