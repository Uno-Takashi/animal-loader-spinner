# Implementation Plan: Japanese rat snake spinner

**Branch**: `018-japanese-rat-snake` (the spec directory name; the git branch is `feature/018-japanese-rat-snake`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Japanese rat snake seen from its back, in SVG, inside the spinner core's frame (`SpinnerFrame`). The
body is a "line" on an open path that winds gently left and right; the head rides on the same path. The camera
follows the snake: the group that holds the path scrolls back by one bend pair per lap while the line
advances along the path by the same amount, so every part of the body passes through the place where the head
passed, and the picture at the end of a lap equals the picture at the start. In the default behavior
("Climb a tree trunk") the path is upright on a tree trunk whose bark marks move down in step with the bends.
In "Slither" the same artwork is turned a quarter turn to head right, the tree is hidden, the lap is twice as
fast and the tongue flicks. One cycle is 4 seconds in both. There are three morphs (the adult, the albino and
the juvenile life stage), expressed as palette differences plus one swap of pattern elements.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only `transform`, `stroke-dashoffset` and `offset-distance`. The prefix of class
names and keyframes names is `rs-jr-`. The period of every motion is a divisor of one cycle (4 seconds), so
that nothing jumps at the seam. The artwork without animation is the rest pose (the snake lying in its bends,
tongue retracted). The CSS is one template literal with no embedded expressions, so the path is written twice
(once as the `d` of the lines, once as text in `offset-path`); a test checks that the two match.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                       | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (018). Shared behavior is left to 001 and not repeated here                                                                                                                                                                     | PASS   |
| II. Biological Accuracy           | Climbing straight up a trunk without coiling around it becomes the default motion. Tail vibration, a candidate behavior, could not be confirmed for this species and is not built. No eyelids, no rattle, no fangs. The juvenile is labeled as a life stage | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                             | PASS   |
| IV. Color and Mono                | Palette tokens (body, stripe, eye, tongue, bark, rim). In mono the snake is ink with the pattern and eyes in paper; the trunk is its ink edges and marks on a paper face, so the snake stays distinct from it                                               | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (everything moves continuously; the tongue is a small part)                                                                                                                                                               | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                                                                         | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top in the default behavior)

| Part                  | Position                                                               | How it is drawn                                                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trunk face            | x 25–75, y 4–96                                                        | A brown rectangle (`bark`). In mono it is paper                                                                                                                              |
| Trunk edges           | x 23–26 and 74–77, y 4–96                                              | Two bars 3 wide with rounded ends (`rim`), drawn over the sides of the face                                                                                                  |
| Bark marks            | x 30, 34, 66, 70; y 7–93                                               | Four upright dashed lines 1.1 wide (`rim`). The dash patterns have periods of 20 or 40                                                                                       |
| Track                 | Starts at (50, 104) and goes up to (50, −56)                           | Eight alternating bends (to x 62 and x 38 at the control points; the center line reaches about 41 and 59), each bend pair 40 high. `pathLength` 400, so one bend pair is 100 |
| Body                  | The 182 behind the head (at 210 on the track); on screen about y 20–93 | 16 lines layered on the track: 8 wide for the first 128, then thinning in steps of less than 0.5 to 1.1 at the tip. Round caps                                               |
| Stripes               | From 7.5 to 139 (outer pair) and to 163 (inner pair) behind the head   | Four dark stripes 0.45 wide, made by layering stripe / body / stripe / body lines 5.5 / 4.6 / 2.1 / 1.2 wide. Butt caps                                                      |
| Crossbars             | From 8.6 to 160.5 behind the head                                      | Juvenile only. Dashes 2.4 long every 6.5, in three lines 5.8 / 4.2 / 2.6 wide so that they narrow with the body. Hidden by default                                           |
| Head                  | Rides on the track at 52.5 %                                           | A rounded slender shape 18.2 long and 11.4 wide (wider than the 8-wide neck), with a blunt snout                                                                             |
| Eyes                  | (4.3, ±3.2) in head coordinates                                        | Two circles of radius 1.35. No eyelids                                                                                                                                       |
| Streak behind the eye | Behind each eye                                                        | Two short lines 1 wide in the stripe color                                                                                                                                   |
| Tongue                | In front of the snout                                                  | A forked line 1.2 wide. Hidden by default by squashing it (`scaleX(0)`); extended only in "Slither"                                                                          |

The snake group is drawn after the trunk group and nothing is clipped or masked: the whole snake lies on the
face of the trunk.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-jr-b-<behavior>`. There is one artwork.

| Behavior | Motion                  | Target                                                 | keyframes                                | Period | Description                                                                                              |
| -------- | ----------------------- | ------------------------------------------------------ | ---------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------- |
| Climb    | Advance along the track | All 23 lines on the track (body, stripes, crossbars)   | `rs-jr-go`                               | 4 s    | `stroke-dashoffset` moves by 100 (one bend pair), linear                                                 |
| Climb    | Head along the track    | Head                                                   | `rs-jr-lead`                             | 4 s    | `offset-distance` 52.5 % → 77.5 % (the same 100 of 400), linear                                          |
| Climb    | Track scrolls back      | The group holding the lines and the head (`rs-jr-run`) | `rs-jr-scroll`                           | 4 s    | `translateY` 0 → 40 (the height of one bend pair), linear. The snake stays in place; its bends move down |
| Climb    | Bark slides down        | The four bark-mark lines                               | `rs-jr-bark`                             | 4 s    | `stroke-dashoffset` moves by 40, linear: the marks move down at the same speed as the bends              |
| Slither  | Quarter turn (static)   | The whole artwork (`rs-jr-all`)                        | —                                        | —      | `rotate(90deg)` about (50, 50): the snake heads right. The trunk group has `opacity:0`                   |
| Slither  | Advance, head, scroll   | Same targets as in the climb                           | `rs-jr-go`, `rs-jr-lead`, `rs-jr-scroll` | 2 s    | The same motions at twice the speed                                                                      |
| Slither  | Tongue in and out       | Tongue                                                 | `rs-jr-flick`                            | 4 s    | At 22–34 % and 72–84 % of the cycle it extends, pulls back a little, extends again and retracts          |

The head rides up and down by about ±0.8 during a lap, because the track is not equally steep everywhere. With
the head at 210 on the track, the snout never rises above y 9 and the tail tip never drops below y 94.2 in
the climb, and in "Slither" (where up becomes right) the tongue tip never passes x 96.4.

## Morph design

The palette tokens are `body`, `stripe`, `eye`, `tongue`, `bark` and `rim`. Morphs are expressed as
differences in `Palette.morphs`; the trunk tokens are the same in every morph.

| Morph      | Body                  | Stripe                            | Eyes           | Tongue         | Pattern                                              | Mono                                                                |
| ---------- | --------------------- | --------------------------------- | -------------- | -------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| `normal`   | Olive green `#98a550` | Dark olive `#4f5c2a`              | `#2a2414`      | `#c2475e`      | Four stripes                                         | The body and the tongue are ink; the stripes and the eyes are paper |
| `albino`   | Off-white `#e4dac2`   | Same as the body (they disappear) | Red `#cc3348`  | Pink `#e58a9b` | None                                                 | The stripes are ink too (not cut out)                               |
| `juvenile` | Gray `#aaa89d`        | Brown `#6f5238`                   | Same as Normal | Same as Normal | Crossbars shown, stripes hidden (`rs-jr-m-juvenile`) | Same as Normal (the crossbars are cut out)                          |

"Same as the body" is written as a reference to the body token (`var(--rs-body)`), not as the body's hex
again, so the stripes and the eye streak of `albino` stay hidden when the `color` prop replaces the body
([data-model.md](../001-spinner-core/data-model.md), Palette).

Trunk: face `#7a5740`, edges and marks `#4e3728`; in mono the face is paper and the edges and marks are ink.

## Project Structure

```text
src/spinners/JapaneseRatSnake.tsx          # artwork, palette, CSS, component (JapaneseRatSnakeSpinner)
src/spinners/JapaneseRatSnake.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/japaneseRatSnake.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are regenerated by the integrator after the species branches are merged; this branch does not
commit them.

## Complexity Tracking

No violations.
