# Implementation Plan: Japanese five-lined skink spinner

**Branch**: `017-japanese-skink` (the spec directory name; the git branch is `feature/017-japanese-skink`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Japanese skink seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`). The
tail is a short stump on the body plus three nested segments that can come away from it. There are three
behaviors, and each is a seamless loop: dart for cover (the default; the figure runs round and round a circle
with its body and tail winding and its limbs in diagonal pairs), tail autotomy (one pass of the scene per
cycle: the figure waits in the frame, the three segments stay behind and thrash while it darts out through
the top, the still tail fades, and the figure runs in again from the bottom) and bask (the head turns, the
tail curls slowly). There are three "morphs", which are life stages and sexes (juvenile, adult female, adult
male), expressed only as palette differences.

**Revision (fix/japanese-skink-loop)**: the first version had "tail autotomy" as the default, ending with a
regrown tail and a fade of the whole figure, and "dart" as bursts in place with a freeze. The owner found a
spinner that does not loop unnatural. "Dart" became the default as a continuous lap, "tail autotomy" was
restaged as passes without a whole-figure fade, and the regrown tail was removed.

**Second revision (same branch, after a review of the captures)**: the lap went from 2 s with 5 strides to
3 s with 15 strides and the limb swing from ±20° to ±26°, so that the distance covered in one step (6.3) is
the sweep of a foot (6.4) and the lizard no longer glides. In "tail autotomy" the lizard stands for 1.26 s
instead of 0.6 s, the steps while it travels are 0.06 s, and the next pass enters at 81 % while the shed
tail is still fading (78–84 %), so the frame is never empty; the fade moved to its own group (`rs-js-fade`)
so that the shed tail's transform can step while its opacity interpolates.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity`. The prefix of class names and keyframes
names is `rs-js-`. The period of every motion is a divisor of the behavior's cycle (3, 6 and 6 seconds; the
breathing shared by all behaviors is 3 seconds), so that nothing jumps at the seam. The artwork without
animation is the rest pose (full size, in the middle of the frame, tail attached and gently curved, fully
opaque); the reduced size and the place on the circle or in the pass exist only inside the keyframes.

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | There is a per-species spec (017). Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | The quick dash, the shed tail that keeps moving, the blue tail of the young and the gloss become the motion and the look. No keels, toe pads, tongue, predator or wound. The shed tail never reattaches and no tail regrows in seconds. Running round a circle and the passes of the autotomy scene are stated as stylizations in the spec. Statements confirmed only for close relatives are marked in the spec | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (body, stripe, tail, side, eye, shine). In mono the body, the tail and the flank band are ink, and the lines, the eyes and the gloss are paper. The options are life stages, stated as such, not invented breeds | PASS |
| V. Accessibility | Handled by the frame. No flashing (the only fade is the shed tail, once per 6-second cycle, over 0.36 s) | PASS |
| VI. Small, Verifiable Changes | 1 species, 1 PR. Stills are captured at fixed times, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The whole figure is one group (`rs-js-all`, pivot at the middle of the frame), which carries the travel (the
lap, the pass). Inside it, a second group (`rs-js-bod`) carries the winding of the whole body.

| Part | Position | How it is drawn |
| --- | --- | --- |
| Head | y 10–24, width 13.6 | A rounded wedge, drawn under the front of the trunk so that it can turn without a gap. Not wider than the trunk (17) |
| Eyes | (45.2, 17.2) and (54.8, 17.2) | Dark circles of radius 1.2 near the edge of the head |
| Trunk | y 22–54, width 17 | A cylinder: parallel sides from y 30 to 46, rounded shoulders and hips |
| Flank bands | The outer 4 units of the trunk on each side | Two shapes in the `side` token over the trunk (the body color in the juvenile, dark brown in adults) |
| Lines | Trunk x 50, 50 ± 3.8, 50 ± 6.9; head x 50 ± 3 | Five round-capped lines of width 1.2 in the `stripe` token; the two next to the middle one continue onto the head |
| Limbs | Shoulders y 28, hips y 50 | Short polylines of width 3.4 (elbows and knees pointing outward). The toes are 5 lines of width 1.2. Each limb is a group that can swing about the shoulder or the hip |
| Tail stump | y 52–61 | The first tail segment (`rs-js-s1`), width 12.5 → 11.2. It stays on the body. Its lower end (where the tail separates) is a shallow rounded end |
| Shed tail | y 61–95 | A group (`rs-js-shed`) of 3 nested segments (`rs-js-seg`), width 11.2 → 8.8 → 5.8 → tip. Each segment is a tapered shape with round ends centered on the joints, so that it can bend without gaps. A plain group in front of each segment turns it by 5°, 9° and 12°, which gives the tail its resting curve; the segments swing about that curve. The first of those plain groups carries the class `rs-js-fade`, the only element whose opacity ever changes |
| Gloss | Snout, and the left side of the first two shed segments | Short round-capped lines of width 1.2 in the `shine` token |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-js-b-<behavior>`. There is one artwork. Swings that
share keyframes take their amplitude from the custom property `--rs-js-a` set on each part.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Dart for cover | Lap | The whole figure | `rs-js-lap` | 3 s | `rotate(0 → 360deg) translateX(-30px) rotate(10deg) scale(-.66,.66)`, linear: at two thirds of its size, 30 to the left of the middle, head up, it goes clockwise once round the middle of the frame. The mirror (`-.66`) makes the resting curve of the tail bend toward the inside of the circle; the fixed 10° turns the head slightly inward so that the head, the trunk and the tail all lie near the circle (30–37 from the middle) |
| Dart for cover | Wind | Head, body group, the 4 limbs | `rs-js-wig` | 0.2 s | Swings between +0.5 and −0.5 of `--rs-js-a`, ease-in-out: head ±6° (it leads), body ±4° 0.025 s later, fore limbs ±26° and hind limbs ∓26° (so that diagonal pairs move together). Fifteen strides per lap: a lap is 2π × 30 = 188, so one step (half a stride) covers 6.3, and a foot (11 from the shoulder, at 0.66) sweeps 2 × 7.26 × sin 26° = 6.4, so the feet do not slide |
| Dart for cover | Trail and wind | Stump and the 3 segments | `rs-js-sway` | 0.2 s | Swings between +0.4 and 0 of `--rs-js-a` (a smaller swing than `rs-js-wig`, about a center shifted by 0.2 so that the tail curls further toward the inside of the circle and trails steadily): stump ±1.6°, segments ±5°, ±8° and ±9°, each 0.025 s later than the part before |
| Tail autotomy | Pass | The whole figure | `rs-js-pass` | 6 s | At three quarters of its size. Stands at `translateY(-12px)` from 93 % through 14 % (1.26 s). Darts out through the top to `translateY(-66px)` at 14–20 %. That keyframe holds with `steps(1)` until 81 %, where the figure jumps below the frame (`translateY(82px)`) without passing through it. Runs in at 81–93 % |
| Tail autotomy | Scurry | Head, the 4 limbs | `rs-js-scurry` | 6 s | Swings of ±0.5 of `--rs-js-a` (limbs ±26°, head ±6°) with a period of 0.12 s, only while the figure travels (14–20 % and 81–93 %); still otherwise. One step covers 9 going out and 7.8 coming in, against a foot sweep of 7.2 |
| Tail autotomy | Stay behind, flip | Shed tail | `rs-js-shed` | 6 s | Moves 72 down in the figure's coordinates at 14–20 % (= 54 on screen, which cancels the figure's move, so it stays where it was). Rocks ±12–18° about its middle and shifts by up to 4 while it thrashes, and comes to rest by 60 %. That keyframe holds with `steps(1)` until 81 %, where it jumps to −125.33 (= 72 − (66 + 82) / 0.75) as the figure jumps below the frame, and then follows the figure's climb to −94 at 84 %, so that on screen it never moves. At 84.5 %, invisible, it is put back on the stump in one step; the tail of the incoming figure crosses the edge of the frame only after 85.9 % |
| Tail autotomy | Fade | The group inside the shed tail | `rs-js-fade` | 6 s | Opacity 1 → 0 at 78–84 % (0.36 s), held at 0 with `steps(1)` until 85 %, then 1. The head of the next pass crosses the bottom edge at 81 %, when the shed tail is still at half strength, so the frame is never empty |
| Tail autotomy | Thrash | The 3 shed segments | `rs-js-thrash` | 6 s | ±24°, ±38°, ±44° (base to tip), twelve swings of 0.18 s between 14 and 50 %, then three smaller ones dying down by 62 %, and one last twitch of 0.3 of the amplitude at 66–72 %. Each segment is delayed 0.03 s more toward the tip. While the figure runs in (85–93 %) the attached tail winds by ±0.15 of the amplitude. Still at 93–14 % |
| Bask | Look around | Head | `rs-js-look` | 6 s | Turns 14° to one side (30–45 %) and 12° to the other (60–72 %) |
| Bask | Slow curl | Stump and the 3 segments | `rs-js-curl` | 6 s | Swings between −0.35 and +0.2 of `--rs-js-a` (lopsided, because it is added to the resting curve: the tail straightens, then curls deeper), each part delayed 0.4 s more toward the tip |
| All | Breathing | Trunk | `rs-js-breathe` | 3 s | The width grows by 4 % and returns |

## Morph design

The palette tokens are `body`, `stripe`, `tail`, `side`, `eye` and `shine`. Morphs are expressed as
differences in `Palette.morphs`.

| Morph | Body | Lines | Tail | Flank band | Eyes | Gloss | Mono |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `juvenile` | Dark brown-black `#54433a` | Gold `#ecc65c` | Blue `#2c8fe8` | Same as the body | `#17110d` | `#f1f7fb` | The body, the tail and the band are ink; the lines, the eyes and the gloss are paper |
| `adult-female` | Brown `#a47650` | Pale tan `#e3c88f` | Grayish brown `#8a7566` | Dark brown `#5f4230` | `#1c130d` | `#f6ead6` | Same |
| `adult-male` | Brown `#a9774b` | Same as the body (they disappear) | Brown `#946a48` | Dark brown `#5f4230` | `#1c130d` | `#f6ead6` | The lines are ink too (not cut out) |

"Same as the body" is written as a reference to the body token (`var(--rs-body)`), not as the body's hex
again, so the flank band of the juvenile and the lines of the adult male stay hidden when the `color` prop
replaces the body ([data-model.md](../001-spinner-core/data-model.md), Palette).

## Project Structure

```text
src/spinners/JapaneseSkink.tsx          # artwork, palette, CSS, component (JapaneseSkinkSpinner)
src/spinners/JapaneseSkink.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/japaneseSkink.test.tsx   # the spec requirements that can be checked structurally
```

The generated registry files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table
in `README.md`) are not part of this branch; the integrator regenerates them after the merge.

## Complexity Tracking

No violations.
