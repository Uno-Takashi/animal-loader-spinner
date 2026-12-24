# Implementation Plan: Japanese five-lined skink spinner

**Branch**: `017-japanese-skink` (the spec directory name; the git branch is `feature/017-japanese-skink`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a Japanese skink seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`). The
tail is a short stump on the body plus three nested segments that can come away from it. There are three
behaviors: tail autotomy (the default; the body darts forward, the three segments stay behind and thrash, fade
out, and a shorter tail in the body color grows from the stump; the cycle restarts with a fade), bask (the
head turns, the tail curls slowly) and dart for cover (a burst of winding and limb swings, then a freeze).
There are three "morphs", which are life stages and sexes (juvenile, adult female, adult male), expressed only
as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity`. The prefix of class names and keyframes
names is `rs-js-`. The period of every motion is a divisor of the behavior's cycle (6, 6 and 2 seconds; the
breathing shared by all behaviors is 2 seconds), so that nothing jumps at the seam. The artwork without
animation is the rest pose (tail attached and gently curved, regrown tail hidden, fully opaque).

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | There is a per-species spec (017). Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | The shed tail that keeps moving, the regrown tail that differs, the blue tail of the young and the gloss become the motion and the look. No keels, toe pads, tongue, predator or wound. The shed tail never reattaches. Statements confirmed only for close relatives are marked in the spec | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (body, stripe, tail, side, eye, shine). In mono the body, the tail and the flank band are ink, and the lines, the eyes and the gloss are paper. The options are life stages, stated as such, not invented breeds | PASS |
| V. Accessibility | Handled by the frame. No flashing (one short fade per 6-second cycle) | PASS |
| VI. Small, Verifiable Changes | 1 species, 1 PR. Stills are captured at fixed times, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The whole figure is one group (`rs-js-all`), so that it can be moved and faded as one.

| Part | Position | How it is drawn |
| --- | --- | --- |
| Head | y 10–24, width 13.6 | A rounded wedge, drawn under the front of the trunk so that it can turn without a gap. Not wider than the trunk (17) |
| Eyes | (45.2, 17.2) and (54.8, 17.2) | Dark circles of radius 1.2 near the edge of the head |
| Trunk | y 22–54, width 17 | A cylinder: parallel sides from y 30 to 46, rounded shoulders and hips |
| Flank bands | The outer 4 units of the trunk on each side | Two shapes in the `side` token over the trunk (the body color in the juvenile, dark brown in adults) |
| Lines | Trunk x 50, 50 ± 3.8, 50 ± 6.9; head x 50 ± 3 | Five round-capped lines of width 1.2 in the `stripe` token; the two next to the middle one continue onto the head |
| Limbs | Shoulders y 28, hips y 50 | Short polylines of width 3.4 (elbows and knees pointing outward). The toes are 5 lines of width 1.2. Each limb is a group that can swing about the shoulder or the hip |
| Tail stump | y 52–61 | The first tail segment (`rs-js-s1`), width 12.5 → 11.2. It stays on the body. Its lower end (where the tail separates) is a shallow rounded end |
| Shed tail | y 61–95 | A group (`rs-js-shed`) of 3 nested segments (`rs-js-seg`), width 11.2 → 8.8 → 5.8 → tip. Each segment is a tapered shape with round ends centered on the joints, so that it can bend without gaps. A plain group in front of each segment turns it by 5°, 9° and 12°, which gives the tail its resting curve; the segments swing about that curve |
| Regrown tail | y 61–77 | A short, straight, blunt cone in the body color under the shed tail, hidden by default (`scaleY(0)` from the stump end) |
| Gloss | Snout, and the left side of the first two shed segments | Short round-capped lines of width 1.2 in the `shine` token |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-js-b-<behavior>`. There is one artwork. Swings that
share keyframes take their amplitude from the custom property `--rs-js-a` set on each part.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Tail autotomy | Dart away and fade | The whole figure | `rs-js-flee` | 6 s | Moves 8 up at 12–15 %. Fades out at 90–93 %, moves back while invisible (93–95 %), fades in at 95–100 % |
| Tail autotomy | Stay behind, flip, fade | Shed tail | `rs-js-shed` | 6 s | Moves 8 down at 12–15 % (cancels the body's move, so it stays where it was). Rocks ±12–18° about its middle and shifts by up to 3 while it thrashes. Fades out at 58–66 % and is put back at 93–95 % |
| Tail autotomy | Thrash | The 3 shed segments | `rs-js-thrash` | 6 s | ±24°, ±38°, ±44° (base to tip), twelve swings of 0.18 s between 12 and 48 %, then three smaller ones dying down by 60 %. Each segment is delayed 0.03 s more toward the tip. Still before 12 % |
| Tail autotomy | Regrow | Regrown tail | `rs-js-regrow` | 6 s | Grows from the stump at 64–86 %, hidden again at 93–95 % |
| Bask | Look around | Head | `rs-js-look` | 6 s | Turns 14° to one side (30–45 %) and 12° to the other (60–72 %) |
| Bask | Slow curl | Stump and the 3 segments | `rs-js-curl` | 6 s | Swings between −0.35 and +0.2 of `--rs-js-a` (lopsided, because it is added to the resting curve: the tail straightens, then curls deeper), each part delayed 0.4 s more toward the tip |
| Dart for cover | Wind and stop | The whole figure, head, stump, the 3 segments, the 4 limbs | `rs-js-wig` | 2 s | Four swings of 0.3 s in the first 60 % of the cycle, then still. Half of `--rs-js-a`: head ±6° (it leads), figure ±4°, tail ±4–22°, each part 0.05 s later than the one before, fore limbs +20° and hind limbs −20° (so that diagonal pairs move together) |
| All | Breathing | Trunk | `rs-js-breathe` | 2 s | The width grows by 4 % and returns |

## Morph design

The palette tokens are `body`, `stripe`, `tail`, `side`, `eye` and `shine`. Morphs are expressed as
differences in `Palette.morphs`.

| Morph | Body | Lines | Tail | Flank band | Eyes | Gloss | Mono |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `juvenile` | Dark brown-black `#54433a` | Gold `#ecc65c` | Blue `#2c8fe8` | Same as the body | `#17110d` | `#f1f7fb` | The body, the tail and the band are ink; the lines, the eyes and the gloss are paper |
| `adult-female` | Brown `#a47650` | Pale tan `#e3c88f` | Grayish brown `#8a7566` | Dark brown `#5f4230` | `#1c130d` | `#f6ead6` | Same |
| `adult-male` | Brown `#a9774b` | Same as the body (they disappear) | Brown `#946a48` | Dark brown `#5f4230` | `#1c130d` | `#f6ead6` | The lines are ink too (not cut out) |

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
