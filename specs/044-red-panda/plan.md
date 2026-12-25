# Implementation Plan: Red panda spinner

**Branch**: `044-red-panda` (the spec directory name; the git branch is `build/044-red-panda`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a red panda from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). The trunk turns about the hips and
carries the tail, the forelegs and the head. The legs are chains of two bones and a paw; one drawing of a hind leg and one
of a foreleg serve both sides and all three behaviors.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-rp-`. Only `transform` and `stroke-dashoffset` are animated. The angles of the legs were
computed (inverse kinematics) for the poses in which a foot is on the ground. 5 kB compressed at most.

## Constitution Check

| Principle                         | Check                                                                                                                  | Result |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (044)                                                                                      | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. The timing and the order that are stylized are listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                   | PASS   |
| IV. Color and Mono                | One ink silhouette; the pale rings, the white of the face and short seams are paper                                    | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                      | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                        | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

Drawn on all fours, then scaled to 0.95. The drawing order is: tail, far hind leg, far foreleg, branch or ground, trunk with
the belly, near hind leg, near foreleg, head.

| Part          | Position                                | How it is drawn                                                                                                                                           |
| ------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail          | From (62, 62), about 38 long, 12 thick  | Twelve rings of 3.1, each hanging on the one before. The first two and the last two are tapered                                                           |
| Trunk         | x 24–66, y 56.5–79                      | One shape in the body color, with a dark strip along the belly that is scaled up from its lower edge while the animal stands                              |
| Hind legs     | Hips at (50.4, 70) and (57.4, 70)       | Two bones of 11 (strokes of 12 and 8) and a paw                                                                                                           |
| Forelegs      | Shoulders at (30, 66.5) and (35, 66.5)  | Two bones of 12 (strokes of 9 and 8) and the same paw. The shoulders move apart on the trunk while the animal stands                                      |
| Head          | Around (21, 54), 35 × 25                | A wide face with a point at each cheek. The ears, brows, cheeks, stripes and eyes are drawn once and mirrored; the cheeks and ears keep a rim of the face |
| Seams         | Top of the near legs, edge of the belly | Short lines, transparent in color. They end inside the trunk, so that the silhouette stays in one piece                                                   |
| Branch        | x 0–100, y 75–87                        | A shape with rounded ends. In mono it has a paper edge, and so have the near legs where they cross it                                                     |
| Ground (walk) | y 94.6                                  | A dashed line                                                                                                                                             |

## Motion design (at 1× speed)

| Behavior    | Target           | keyframes                            | Period | Description                                                                                                                                                 |
| ----------- | ---------------- | ------------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Standing up | Trunk            | `rs-rp-rise`                         | 4.2 s  | Ducks at 14 %, upright (86°) from 32 % to 70 % after overshooting by 2°, down at 89 %, settled at 96 %                                                      |
| Standing up | Head             | `rs-rp-level`                        | 4.2 s  | Turns back by the angle of the trunk; tilts 4° in the middle of the hold                                                                                    |
| Standing up | Hind legs        | `rs-rp-h`, `rs-rp-k`, `rs-rp-q`      | 4.2 s  | Hip, knee and foot follow the trunk so that the sole stays in place                                                                                         |
| Standing up | Forelegs         | `rs-rp-s1` to `rs-rp-w2`             | 4.2 s  | On the ground to 14 %; hang while the trunk rises; elbows out, forearms up at 35 %; at the ears from 43 % to 67 %; the same way back, on the ground at 89 % |
| Standing up | Belly, shoulders | `rs-rp-turn`, `rs-rp-p1`, `rs-rp-p2` | 4.2 s  | The front turns to the viewer from 11 % to 33 %, and back from 70 % to 90 %                                                                                 |
| Standing up | Tail             | `rs-rp-t0`, `rs-rp-tb`               | 4.2 s  | Root and joints turn so that the tail comes down with the trunk and rests on the ground                                                                     |
| Standing up | Eyes             | `rs-rp-blink`                        | 4.2 s  | One blink, at 48 %                                                                                                                                          |
| Rest        | Back             | `rs-rp-breath`                       | 2.5 s  | 7 % higher and back                                                                                                                                         |
| Rest        | Legs, tail       | `rs-rp-dangle`, `rs-rp-hang`         | 5 s    | Legs from −3° to 4°, the forelegs 0.6 s later; the tail by 1.6° in each of its joints                                                                       |
| Rest        | Right ear        | `rs-rp-twitch`                       | 5 s    | Once, from 62 % to 70 %                                                                                                                                     |
| Walking     | Legs             | `rs-rp-wh` to `rs-rp-ww`             | 1.4 s  | On the ground for 66 % of the stride. Near fore 0.17 of a stride after near hind, the far side half a stride later                                          |
| Walking     | Ground           | `rs-rp-ground`                       | 1.4 s  | One dash and one gap per stride, at the speed of a foot on the ground                                                                                       |
| Walking     | Head and trunk   | `rs-rp-waddle`                       | 1.4 s  | Rolls by 2° to each side and rises 1.5 twice per stride                                                                                                     |
| Walking     | Tail             | `rs-rp-sway`                         | 2.8 s  | 1° in each joint, once in two strides                                                                                                                       |

## Morph design

Differences in `Palette.morphs`: body, rings, face and stripes. No morph rules in the CSS.

Twelve tokens, more than usual: the far legs need an edge against the near ones, the face is paler than the body in one morph,
and the closed eye and the seams differ between color and mono.

## Project Structure

```text
src/mammals/red-panda.tsx             # metadata, palette, CSS, artwork, component
src/mammals/red-panda.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/red-panda.ts # the six further languages of the catalog
tests/mammals/red-panda.test.tsx      # the requirements that can be checked structurally
```

The registry and the line in `CHANGELOG.md` are added by the integrator.

## Complexity Tracking

No violations.
