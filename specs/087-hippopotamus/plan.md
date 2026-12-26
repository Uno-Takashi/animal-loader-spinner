# Implementation Plan: Hippopotamus spinner

**Branch**: `087-hippopotamus` (the spec directory name; the git branch follows GitHub Flow) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw head and back in SVG inside the spinner core's frame (`SpinnerFrame`), cut off at the water by an inner `svg`. The two jaws turn
around one joint for "gape", and a fan of cheek skin opens between them; the whole animal moves down and up behind the cut for
"surface".

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is `rs-hi-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

In drawing order. Everything but the water lies in the inner `svg`, which ends at y 78.

| Part                | Position              | How it is drawn                                                                              |
| ------------------- | --------------------- | -------------------------------------------------------------------------------------------- |
| Pool                | Around (50, 79)       | A flat ellipse, in color only                                                                |
| Back and chest      | x 4–89, from y 46     | One shape that runs on below the water; folds, freckles                                      |
| Far ear and brow    | Around (49, 27)       | Darker, behind the head                                                                      |
| Cheek fan           | From the joint        | Pink far cheek, darker throat, near skin; the upper half of the skin again over the lip line |
| Lower gum, teeth    | Above the lower lip   | Near tusk, smaller far tusk, incisor leaning forward. The closed head covers them            |
| Lower jaw           | x 44–97, y 54–80      | Pinker than the body; the chin dips into the water                                           |
| Lip line            | Edge of the upper lip | Behind the head, so that only its outer half shows                                           |
| Palate, upper teeth | Below the upper lip   | Skin with a straight edge, a pink band, two pegs; closed, behind the muzzle                  |
| Bridge of the nose  | x 49–78, y 28–46      | Skin that fills the dip when the mouth is open                                               |
| Head                | x 31–97, y 26–72      | Cheek as a disc around the joint (46, 58), brow, dip, muzzle; ear, eye, nostril, freckles    |
| Breath              | From (86, 34)         | Two strokes leaning forward from the nostril, and drops                                      |
| Water               | y 78–87               | One line at the cut, three short ones below                                                  |

## Motion design (at 1× speed)

| Behavior | Target                  | keyframes                        | Period | Description                                            |
| -------- | ----------------------- | -------------------------------- | ------ | ------------------------------------------------------ |
| Gape     | Upper jaw with the head | `rs-hi-up`                       | 5 s    | Parts, tilts far back, stretches on slowly, snaps shut |
| Gape     | Lower jaw, fan          | `rs-hi-down`, `-fan`             | 5 s    | Drops with the first step; the fan follows both jaws   |
| Gape     | Palate, bridge          | `rs-hi-slide`, `-fill`           | 5 s    | Come out from behind the head as it tilts              |
| Gape     | Head, back, ears        | `rs-hi-lift`, `-heave`, `-prick` | 5 s    | The head rises, the back sinks, the ears stay up       |
| Surface  | Animal                  | `rs-hi-sink`                     | 6 s    | Down, a stay, a dip, up                                |
| Surface  | Head                    | `rs-hi-nod`                      | 6 s    | The muzzle leads on the way up                         |
| Surface  | Ears                    | `rs-hi-wag`                      | 6 s    | One flick during the stay, four wags after coming up   |
| Surface  | Breath                  | `rs-hi-puff`                     | 6 s    | Grows from the nostril, fades                          |
| Gape     | Animal                  | `rs-hi-breath`                   | 2.5 s  | Breathing                                              |
| Both     | Lid, water lines        | `rs-hi-blink`, `-wink`, `-ring`  | Cycle  | A blink; the lines draw in and widen                   |

## Morph design

Twelve tokens: `mouth`, `throat` and `tusk` show only in the open mouth, and `spot` is the body color in "normal" and
grey in "pink". "Pink" replaces the skin, the lines and the inside of the mouth, which has to stay darker than the skin.
Mono, by a rule on the variant, has an ink palate and no upper teeth: on the raised jaw they look like a beak.

## Project Structure

```text
src/mammals/hippopotamus.tsx              # metadata, palette, CSS, artwork, component
src/mammals/hippopotamus.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/hippopotamus.ts  # the six further languages of the catalog
tests/mammals/hippopotamus.test.tsx       # the requirements that can be checked structurally
```
