# Implementation Plan: Cat spinner

**Branch**: `033-cat` (the spec directory name; the git branch is `feature/033-cat`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a standing cat in SVG, inside the spinner core's frame (`SpinnerFrame`), its body from the side and its face to the viewer. The
tail is a chain of seventeen short pieces that unrolls from its root. The lids slide over the eyes. For kneading, the forelegs reach onto a
cushion and pump in turn. This species also opens the group `mammals`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ct-`. Only `transform` is animated. The artwork without animation is the rest pose; in
"kneading" static rules bring the forelegs forward, close the eyes and show the cushion.

## Constitution Check

| Principle                         | Check                                                                                                   | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (033)                                                                       | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. Timing and pose are listed as stylized in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                    | PASS   |
| IV. Color and Mono                | The silhouette is ink; the face, the stripes and the lines are paper and end inside it                  | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                       | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. The new group comes with its first species, as FR-042 of the core asks                 | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The ground is at y 91. The silhouette (tail, far legs, trunk, near foreleg, head) is drawn twice: first with a stroke in the color of
the rim, then filled. The drawing order is: rim, tail, far legs, trunk, patches, near foreleg, stripes, head (ears,
patches, eyes, lids, inside of the ears, blaze, muzzle, forehead, nose, mouth, whiskers, jaw), cushion. In "kneading" an edge around the
near foreleg comes between the far legs and the trunk; it is paper in mono and transparent in color.

| Part                    | Position                                                    | How it is drawn                                                                                                                                                                                                                                                                          |
| ----------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail                    | Root (69.9, 55), 39.6 long                                  | Seventeen nested strokes of width 6.6, scaled by 0.9. All are drawn from the origin and moved to the end of the one before by their transform; with joints 2.5 apart no corner shows. Five short bars as rings, which end inside it and are drawn after the pieces that would cover them |
| Trunk and near hind leg | x 25–77, y 49–91                                            | One shape, with the knee forward and the hock backward                                                                                                                                                                                                                                   |
| Near foreleg            | Shoulder (43.4, 61), elbow (43.4, 69.5), wrist (43.4, 84.4) | Two strokes of width 6.2 and a paw, nested, that turn at the three joints. The forearm ends flat above the paw and is drawn over it, which gives the tuxedo the edge of its white paw. Two bars on the forearm end inside it                                                             |
| Far legs                | 11 to 12 left of the near ones                              | The same shapes in a darker shade                                                                                                                                                                                                                                                        |
| Head                    | x 8–46, y 30–60.5                                           | A rounded shape; the ears reach up to y 19                                                                                                                                                                                                                                               |
| Eyes                    | (17.8, 45.6) and (36.2, 45.6)                               | An iris with a rim, an upright pupil, and a curve along the lower rim that is all that is left of the closed eye                                                                                                                                                                         |
| Lids                    | Above the eyes at rest                                      | In the color of the fur around the eye, 11 higher than when closed; hidden there because nothing but fur is under them                                                                                                                                                                   |
| Jaw                     | From the right cheek to under the chin                      | An open line that ends inside the silhouette, so that it stays in one piece in mono. It is drawn over the whiskers, which end before the first stripe                                                                                                                                    |
| Cushion                 | x 1–51, y 81.5–91.6                                         | A flat base and two humps, drawn over the paws, so that they sink in; hidden except in "kneading"                                                                                                                                                                                        |

## Motion design (at 1× speed)

| Behavior   | Target                                    | keyframes                               | Period | Description                                                                                                                                                                                                                                                                                                    |
| ---------- | ----------------------------------------- | --------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail up    | Root, next eight pieces, last eight       | `rs-ct-root`, `rs-ct-mid`, `rs-ct-tip`  | 4 s    | One timetable for all. Hanging until 8 %, up at 34 %, the tip bent over from 44 % to 58 %, down at 94 %. On the way the root leads and the tip hangs behind. The poses at 14, 20 and 26 % and at 68, 75 and 83 % were chosen by computing the path of the tail, so that it stays in the frame and moves evenly |
| Tail up    | Head                                      | `rs-ct-greet`                           | 4 s    | 1.6 up while the tail is up                                                                                                                                                                                                                                                                                    |
| Slow blink | Lids                                      | `rs-ct-blink`                           | 5 s    | Half down at 16 % and 34 %; closed from 58 % (0.7 s) to 76 %; open at 92 % (0.8 s)                                                                                                                                                                                                                             |
| Slow blink | Head                                      | `rs-ct-nod`                             | 5 s    | 3.6 down while the eyes are closed                                                                                                                                                                                                                                                                             |
| Slow blink | Last eight pieces of the tail             | `rs-ct-curl`                            | 5 s    | From 20 % the tip curls up, by 92 degrees in all, until 62 %; it uncurls from 74 % on. With the head it keeps the behavior visible at 16 pixels                                                                                                                                                                |
| Kneading   | Forelegs at the shoulder, elbow and wrist | `rs-ct-arm`, `rs-ct-elbow`, `rs-ct-paw` | 2 s    | Pressing, all three still, from 80 % to 30 %. At 55 % the upper leg is turned back by 58 degrees and the elbow bent by 114, so that the wrist is about 8 higher and the paw hangs with its toes down. The far leg runs half a cycle ahead                                                                      |
| Kneading   | Halves of the cushion                     | `rs-ct-dent`                            | 2 s    | Low under the paw that presses, high under the lifted one                                                                                                                                                                                                                                                      |
| Kneading   | Head                                      | `rs-ct-rock`                            | 2 s    | Rocks by 2.5 degrees to each side around the neck                                                                                                                                                                                                                                                              |

## Morph design

Fourteen tokens, more than usual, because six coats share one drawing: a calico has two patch colors besides its body; a tuxedo has
light parts; the coats close to black and white need a rim, a line color of their own and a shade for the far legs; and
the cushion belongs to one behavior. For the other coats these tokens are `var(--rs-body)` or `transparent`.

The only morph rules in the CSS paint the blaze, the chest and the forepaws of the tuxedo in the light color.

## Project Structure

```text
src/mammals/cat.tsx             # metadata, palette, CSS, artwork, component
src/mammals/cat.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/cat.ts # the six further languages of the catalog
tests/mammals/cat.test.tsx      # the requirements that can be checked structurally
```

The group: `src/core/groups.ts`, `exports` in `package.json`, `storySort` in `.storybook/preview.tsx` and the group's name in
`src/stories/messages/`. The registry is committed with this branch, because the build needs `src/mammals.ts`.

## Complexity Tracking

No violations.
