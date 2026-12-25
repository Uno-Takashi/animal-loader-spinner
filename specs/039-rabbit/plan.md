# Implementation Plan: Rabbit spinner

**Branch**: `039-rabbit` (the spec directory name; the git branch is `feature/039-rabbit`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a rabbit in profile in SVG, inside the spinner core's frame (`SpinnerFrame`), as a jointed figure: trunk, head,
ears, forelegs, hind legs with hip, knee and heel, and tail. Both behaviors move the same joints from the same sitting
pose. The turn of the head is made by moving the face across the head and opening the far eye.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-rt-`. Only `transform` is animated. The artwork without animation is the rest pose of
both behaviors.

## Constitution Check

| Principle                         | Check                                                                                             | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (039)                                                                 | PASS   |
| II. Biological Accuracy           | Both behaviors were read about in this species. What is stylized is listed in the spec            | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                              | PASS   |
| IV. Color and Mono                | The body and the ground are ink; the eye, the inside of the ear, the nose and the lines are paper | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                 | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                   | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The figure is drawn on a ground at y 93 and placed with `translate(5.4 12) scale(.87)`, which leaves room for the jump
and for the ears of the standing rabbit. The positions below are those of the figure. The drawing order is: ground, far
ear and foreleg, tail, far hind leg, trunk, near hind leg, near foreleg, head. The whole is drawn once more underneath
with a stroke, as the rim of the black and white morphs.

| Part      | Position                                                     | How it is drawn                                                                                                    |
| --------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| Trunk     | x 30–84, y 50–90                                             | One shape. Its hind end is a circle around (66, 71.5), about which it turns, so that no joint opens                |
| Hind legs | Hip (66, 75), knee (57, 84), heel (75, 90), toes (52, 93)    | An oval thigh, a stroke as the shank, a foot 27 long with four toes. The shank is hidden behind the thigh at rest  |
| Forelegs  | Shoulder (41, 76), wrist (41, 84), paw to y 93               | Strokes with a paw. The upper end slides inside the chest                                                          |
| Head      | Around (33, 54), 31 wide                                     | A round head with a blunt muzzle, enlarged 1.15 times                                                              |
| Ears      | 30 long, joined on top of the head                           | One shape used twice, the far one turned forward                                                                   |
| Face      | Eye with a pale ring, nose, mouth, chin; far eye at the edge | The near eye, the muzzle and the nose are in groups that move sideways; the far eye is squeezed flat (`scaleX(0)`) |
| Tail      | Around (84, 76), 12 wide                                     | A pale ball with a cap in the body color                                                                           |
| Lines     | Cheek, front of the thigh, top of the hind foot              | Open lines that end inside the shape, so that the silhouette stays in one piece in mono                            |

## Motion design (at 1× speed)

The poses were set as positions of the trunk, the toes and the heels; the angles of hip, knee and heel follow from
them, so that a foot that carries weight stays where it is. They are written as keyframes 0.03 to 0.1 s apart where a foot leaves or meets the
ground, joined in straight lines (`linear`), and as turning points joined by `ease-in-out` for the rest.

| Behavior    | Target                        | keyframes                                                                | Period | Description                                                                                                                        |
| ----------- | ----------------------------- | ------------------------------------------------------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Binky       | Whole rabbit                  | `rs-rt-bj`                                                               | 3 s    | Sinks 3 by 0.8 s, leaves the ground at 1.02 s, 24 up at 1.3 s, sinks 3 again after landing                                         |
| Binky       | Trunk, head                   | `rs-rt-bt`, `rs-rt-bh`                                                   | 3 s    | Front up 20° at the push-off, down 14° at the landing; the head goes along less                                                    |
| Binky       | Hind legs, far leg            | `rs-rt-ba`, `rs-rt-bb`, `rs-rt-bc`, `rs-rt-bq`                           | 3 s    | Roll off the toes, stretched out behind at 1.3 s with the far leg 26° lower, swung forward clear of the ground, down at 1.68 s     |
| Binky       | Forelegs                      | `rs-rt-bf`, `rs-rt-bw`                                                   | 3 s    | Leave at 0.9 s, tucked in the air, stretched out for the landing at 1.56 s                                                         |
| Binky       | Face and nose, far eye        | `rs-rt-by`, `rs-rt-bo`                                                   | 3 s    | Turned to the viewer from 1.2 s to 1.4 s, by 5.5 and, for the nose, 11; the far eye 0.72 open                                      |
| Binky       | Ears, tail                    | `rs-rt-be`, `rs-rt-bg`, `rs-rt-bs`                                       | 3 s    | The ears lean back in the rise, part in the turn, fly up in the fall and settle by 2.3 s                                           |
| Standing up | Whole rabbit, trunk, head     | `rs-rt-uj`, `rs-rt-ut`, `rs-rt-uh`                                       | 3.6 s  | A short dip, 63° up by 1.4 s, held to 2.6 s, down at 3.1 s (the forepaws at 3.05 s). The head stays level, and tips by 5° at 2.1 s |
| Standing up | Hind legs, forelegs, two ears | `rs-rt-ua` to `rs-rt-uc`, `rs-rt-uf`, `rs-rt-uw`, `rs-rt-ue`, `rs-rt-ug` | 3.6 s  | The hind feet stay flat; the forepaws hang before the chest; the near ear turns by 21° between 1.6 s and 2.4 s                     |

## Morph design

Eleven tokens, more than usual: the far legs need a shade of their own to be told apart in the air, the black and the
white coats a rim, the Himalayan its points, the ruby-eyed white an iris that differs from the pupil, and the ground and
the glint of the eye are no part of the coat.

Differences in `Palette.morphs`. Where there is no pale belly or no points, the token is `var(--rs-body)`. One morph rule
in the CSS gives the far feet of the Himalayan the color of the points. The two white morphs share the body color.

## Project Structure

```text
src/mammals/rabbit.tsx              # metadata, palette, CSS, artwork, component
src/mammals/rabbit.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/rabbit.ts  # the six further languages of the catalog
tests/mammals/rabbit.test.tsx       # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
