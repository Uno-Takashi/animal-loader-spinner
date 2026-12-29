# Implementation Plan: Sika deer spinner

**Branch**: `129-sika-deer` (the spec directory name; the git branch is `build/129-sika-deer`) | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the deer from the side in SVG, inside the frame of the spinner core. The legs stand still; trunk, neck and head hang in one another.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-sk-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: ground, falling leaf, far legs, tail, neck and head, trunk, near legs, rump patch, spots.

| Part    | Position                             | How it is drawn                                                                           |
| ------- | ------------------------------------ | ----------------------------------------------------------------------------------------- |
| Trunk   | Turns at (20, 54), over the hind leg | One path, with a light belly                                                              |
| Legs    | Hooves on y 92.4, the far ones on 92 | One hind leg with a hock and one foreleg, used twice; the far ones darker                 |
| Neck    | Joints at (49.5, 53.6) and 13 above  | Two pieces that overlap, deep at the throat, so that a slope to the chest is always there |
| Head    | Joint at the nape, 12 further        | Skull, jaw, nose, mouth, eye with a glint                                                 |
| Ears    | On the back of the head              | Two leaf shapes in a V; the near one with a light inside                                  |
| Antlers | On the crown, 150° and 129° back     | A beam and two tines in one stroke; 15 between the tips, for a gap at 16 px               |
| Rump    | Over the thigh, up to the rear edge  | A light patch on a larger dark one; the short light tail has a rim                        |
| Spots   | Three rows                           | Dashes of no length with round ends, 3.2 wide                                             |
| Leaf    | On the ground at x 54–69             | Used twice: one falls and lies, the other hangs from the lips                             |

More than six tokens, because far limbs, each antler, dark parts, leaf and ground have colors of their own. `light` and `white`
look alike but differ in mono: rump and ear are paper, tail and jaw belong to the outline.

## Motion design (at 1× speed)

In a bow the neck is 2° above level at its lowest (film 0–30°), 71° at its highest (65–75°); the face points 94° down (85–150°) and 17° up
(15–30°).

| Behavior | Target                  | keyframes                                 | Period | Description                                                                                    |
| -------- | ----------------------- | ----------------------------------------- | ------ | ---------------------------------------------------------------------------------------------- |
| Bow      | Base of neck            | `rs-sk-dip`                               | 5 s    | Down in 0.5–0.55 s (film 0.45–0.6), low for 0.15 (0.2–0.3), up in 0.55 (0.45–0.7); three times |
| Bow      | Upper neck, head, trunk | `rs-sk-bend`, `-nod`, `-give`             | 5 s    | One after the other; the trunk goes 1.4° down                                                  |
| Bow      | Both ears               | `rs-sk-ear`                               | 5 s    | 28° forward from 0.4 s to 4 s, then back past their place                                      |
| Eat      | Falling leaf            | `rs-sk-fall`, `-sway`                     | 6 s    | Down at an even pace from 1.1 s to 2.8 s; an inner element swings it; lies until 4 s           |
| Eat      | Trunk, neck, head       | `rs-sk-lean`, `-reach`, `-curve`, `-pick` | 6 s    | Down by 3.6 s, a nibble, up from 4.1 s to 5 s (film 0.7 s)                                     |
| Eat      | Leaf in mouth           | `rs-sk-hang`, `-bite`                     | 6 s    | From 4 s; swings down until it hangs; drawn in by three bites until 1 s of the next cycle      |
| Eat      | Jaw                     | `rs-sk-chew`                              | 6 s    | Opens by 7° for the grip and then four times, until the leaf is gone                           |

The leaf changes hands at 66 %: both leaves have the same place, turn and size there. The blade lies on the side of the chin, so that it
never passes the nose.

## Morph design

The winter morphs set the coat, its far shade and the leaf, and give the spots the color of the coat (in mono: ink). `male-winter` also
sets the antlers. A rule hides the antlers of the females.

## Project Structure

```text
src/mammals/sika-deer.tsx              # metadata, palette, CSS, artwork, component
src/mammals/sika-deer.stories.tsx      # Playground, Mono, Showcase, Behaviors, NaturalForms
src/stories/translations/sika-deer.ts  # the six further languages of the catalog
tests/mammals/sika-deer.test.tsx       # the requirements that can be checked structurally
```
