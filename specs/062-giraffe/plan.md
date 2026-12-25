# Implementation Plan: Giraffe spinner

**Branch**: `062-giraffe` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

One SVG inside the spinner core's frame (`SpinnerFrame`), the neck a chain of three pieces and the head. "Drink" is the same
drawing in another stance, set by static rules.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-gc-`. Animated are `transform`, `opacity` and the `stroke-dashoffset` of the tongue.

## Constitution Check

Principles I to VI: PASS. What is stylized is listed in the spec.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: twig, water, ripple, drop, far legs, near legs, tail, neck, head, trunk.

| Part   | Position                                  | How it is drawn                                                                                                                   |
| ------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Trunk  | x 14–48, y 40–64                          | One shape over the base of the neck, high at the shoulders; nine patches                                                          |
| Legs   | Soles at y 95, x 15–47                    | One hind leg and one foreleg, each used twice; the far ones darker and without patches                                            |
| Neck   | From (38, 50), three pieces of 12.5       | Each narrower than the one before. At a joint the mane has the same width on both sides, and an arc of that radius fills the bend |
| Head   | At the end of the neck, scaled by .9      | Inside of the mouth, sprig, tongue, jaw, then skull and muzzle over them; ear, two ossicones, eye                                 |
| Tongue | From inside the muzzle, 9 beyond the lips | A stroke that is uncovered by its dash offset; its end is a hook around the stalk of the sprig                                    |
| Twig   | From (98, 3) to (85, 5)                   | A stroke, two leaves, and the sprig that is taken                                                                                 |
| Water  | Center (81, 94.6)                         | An ellipse, a ripple ring, a drop                                                                                                 |

## Motion design (at 1× speed; both behaviors 5 s)

| Behavior | Target                 | keyframes                    | Description                                                                                                                                |
| -------- | ---------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Browse   | Trunk, neck, head      | `k`, `n1`, `n2`, `h`         | Up from 12 % to 34 %, still until 45 %, back with the sprig, down at 72 % with a small overshoot                                           |
| Browse   | Tongue                 | `to`                         | Out from 28 % to 41 %, in at 58 %                                                                                                          |
| Browse   | Sprig                  | `s` (twig), `q` (head)       | Change places at 45 %, while everything stands still, in the same position. Drawn in with three chews, gone at 86 %; then the twig's grows |
| Browse   | Twig                   | `tw`                         | Pulled by 14°, back with a swing that dies away at 86 %                                                                                    |
| Browse   | Jaw                    | `j`                          | Open for the tongue; six chews from 60 % over the seam to 8 %. The pivot lies above the jaw, so it also shifts back                        |
| Drink    | Trunk, neck, head, jaw | `dk`, `d1`, `d2`, `dh`, `dj` | At the water until 52 % with four dips, up at 67 %, down from 80 % to 100 %; the trunk rises by 3° with the neck                           |
| Drink    | Ripple, drop           | `ri`, `dr`                   | A ripple at 0 %, 26 % and 80 %; the drop falls from 70 % to 82 %                                                                           |
| Both     | Tail, ear              | `ta` (2.5 s), `e`            | The tail swings, the ear flicks once                                                                                                       |

The stance of "drink": the trunk turns by 25° about the hips; the forelegs hang on the lowered shoulder, slanted apart by
`skewX` and shortened, so that the soles stay level, and do not move when the trunk rises. The hind legs lean back.

## Morph design

Seventeen tokens: the edge of the lips is paper in mono, so that tongue and sprig are parted from them. The far side, the lower legs and the scenery have colors of their own. The patches are the same shapes in
every coat; a wider edge narrows the lines between them (reticulated), a dashed one makes them jagged (Masai). Those of the
lower legs are hidden in the Nubian coat.

## Project Structure

`src/mammals/giraffe.tsx`, `src/mammals/giraffe.stories.tsx`, `src/stories/translations/giraffe.ts`,
`tests/mammals/giraffe.test.tsx`.
