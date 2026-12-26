# Implementation Plan: European mantis spinner

**Branch**: `075-praying-mantis` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

A mantis on a twig, face to the viewer and abdomen to the right, inside the spinner core's frame. One foreleg is drawn and
mirrored, one forewing is drawn twice. The upper body turns on the base of the prothorax.

The view differs from the first idea, a profile: peering goes from side to side, which a profile hides.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is
`rs-mn-`.

## Constitution Check

Principles I to VI: PASS. II: peering and display were read about in this species, and the stylizations are in the spec.

## Artwork design (`viewBox="0 0 100 100"`)

Drawing order: twig, far forewing, far legs, abdomen, hindwing, near forewing, wing base, near legs, prothorax, forelegs, head.

| Part      | How it is drawn                                                                                                  |
| --------- | ---------------------------------------------------------------------------------------------------------------- |
| Head      | A triangle on its tip; the eyes are ovals with a rim in the body color and part of the outline                   |
| Foreleg   | Coxa with spot, femur with three spines, claw, each turning in the one before. The femur covers most of the spot |
| Prothorax | Darker than the forelegs in front of it, slender, leaning back to the right                                      |
| Wing base | A small oval in the color of the prothorax. It stays still and covers the joint and the roots of the wings       |
| Wings     | A leaf shape 40 long. The hindwing is a fan with three veins, squeezed to a line behind the forewing when folded |
| Legs      | One bent line each, with a short foot along the twig. The far ones are darker                                    |
| Abdomen   | A pointed oval with three segment lines, which mono leaves out                                                   |

## Motion design (at 1× speed)

| Behavior | Target            | keyframes                                 | Period | Description                                                                                                                   |
| -------- | ----------------- | ----------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Peer     | Prothorax         | `rs-mn-sway`                              | 4 s    | A short rest, left, right, left, right by 13° each, then still. A small shift keeps the head level                            |
| Peer     | Head              | `rs-mn-level`                             | 4 s    | The same angles the other way                                                                                                 |
| Peer     | Antennae          | `rs-mn-trail`                             | 4 s    | Lag behind each sway and settle during the rest                                                                               |
| Threat   | Prothorax, head   | `rs-mn-rear`, `rs-mn-face`                | 4 s    | Rears up with the display and sways slightly while it is held                                                                 |
| Threat   | Coxa, femur, claw | `rs-mn-coxa`, `rs-mn-femur`, `rs-mn-claw` | 4 s    | Snap open in 0.4 s, go a little too far, settle, are held for about 1.8 s and fold slowly. The claw opens away from the femur |
| Threat   | Wings             | `rs-mn-near`, `rs-mn-back`, `rs-mn-open`  | 4 s    | Rise with the forelegs, foreshortened halfway, which also keeps them in the frame                                             |
| Threat   | Abdomen           | `rs-mn-rub`                               | 4 s    | Four strokes up against the wings while they are held                                                                         |
| Threat   | Paper lines       | `rs-mn-gone`                              | 4 s    | Those of the forelegs move with them; all go in one step when the wing has left the hind leg, not in a fade                   |

## Palette

Sixteen tokens, for claws, spots and the hindwing have colors of their own. `gap` is transparent in color and paper in mono;
`edge` follows `leg` in color.

## Project Structure

`src/insects/praying-mantis.tsx`, its `.stories.tsx`, `src/stories/translations/praying-mantis.ts` and
`tests/insects/praying-mantis.test.tsx`.
