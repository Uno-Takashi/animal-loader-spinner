# Implementation Plan: Red-eyed tree frog spinner

**Branch**: `080-red-eyed-tree-frog` (the spec directory name; the git branch follows GitHub Flow) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the frog awake on a twig in SVG, inside the spinner core's frame (`SpinnerFrame`). Hands and feet stay on the twig, and
every limb is built from there up to the shoulder or hip. The trunk is pressed flat for sleep, the head sinks, and lids grow
over the eyes from below.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-tf-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS. The sleeping posture and the shaking were read about in this species, and waking was seen on film (II).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: plant, far arm, trunk, foot, hind leg, arm, hand, head.

| Part     | Position                           | How it is drawn                                                                                       |
| -------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Plant    | y 82–87, up to a leaf at the right | A line; its end with the leaf is a group of its own                                                   |
| Trunk    | x 28–90, y 25–79                   | Pale chest, flank with four bars, and over both the green back with the line along its edge           |
| Hind leg | Toes at (72, 81)                   | Heel, shank and thigh as three nested lines, each over its own edge; the foot is five lines with pads |
| Arms     | Wrists at (42, 80), (23, 80)       | Two nested lines; the edge of the near one lies under both, so that the elbow has no seam             |
| Head     | x 12–59, y 12–54                   | Green skull, pale throat, mouth line; the near eye on a green bulge, the far eye behind the skull     |
| Lids     | On each eye                        | Green discs, scaled to nothing when open; the near one carries the golden membrane                    |

## Motion design (at 1× speed)

| Behavior | Target            | keyframes                              | Period  | Description                                                                     |
| -------- | ----------------- | -------------------------------------- | ------- | ------------------------------------------------------------------------------- |
| Both     | Throat            | `rs-tf-pump`                           | 1 s     | Swells a little, as in breathing                                                |
| Wake     | Lids, eyes        | `rs-tf-lid`, `-near`, `-other`         | 6 s     | Close as the body settles, open before it rises; closed eyes sink               |
| Wake     | Trunk, back, head | `rs-tf-w-trunk`, `-back`, `-w-head`    | 6 s     | Sit, flat, rise a little too high, sit. The back slides and tips over the flank |
| Wake     | Hands, foot       | `rs-tf-hand`, `-toes`                  | 6 s     | Draw in while the body settles, spread as it rises                              |
| Shake    | Trunk, head       | `rs-tf-s-trunk`, `-s-head`             | 4 s     | Stand up, eight strokes of the rump about the shoulder, stand, sit down         |
| Shake    | End of the twig   | `rs-tf-sprig`                          | 4 s     | Swings with each stroke                                                         |
| Each     | Limbs             | `rs-tf-w-…`, `-s-…` with `a`, `f`, `l` | as body | Near arm, far arm, hind leg: angles solved for each pose of the trunk           |

## Morph design

Sixteen tokens, more than usual: `far`, `chest` and `toe` are darker shades that set apart what lies behind, `edge` parts the
limbs from the body, `rim` draws the outline of the eyes in mono, and `lid` and `midrib` have colors of their own. A morph
changes `flank`, and orange also lightens `bar`.

## Project Structure

```text
src/amphibians/red-eyed-tree-frog.tsx           # metadata, palette, CSS, artwork, component
src/amphibians/red-eyed-tree-frog.stories.tsx   # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/red-eyed-tree-frog.ts  # the six further languages of the catalog
tests/amphibians/red-eyed-tree-frog.test.tsx    # the requirements that can be checked structurally
```
