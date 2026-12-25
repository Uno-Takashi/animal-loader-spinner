# Implementation Plan: Blue-tongued skink spinner

**Branch**: `011-blue-tongued-skink` (the spec directory name; the git branch is `feature/011-blue-tongued-skink`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a blue-tongued skink seen directly from the side (head to the right), in SVG, inside the spinner core's
frame (`SpinnerFrame`). The head and the lower jaw rotate about separate hinges to open the mouth, which
reveals the mouth interior (pink) and the broad tongue (blue) that is hidden by default. There are three
behaviors (tongue display / tongue flick / belly walk), and one cycle is 4, 4 and 2 seconds. There are three
morphs, expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-bt-`. For each behavior, the period of every motion is a divisor of that behavior's cycle, so that nothing
jumps at the seam. The motion without a behavior class (breathing) lasts 2 seconds, a divisor of every
behavior's cycle. The artwork without animation is the rest pose (mouth closed, tongue retracted, all four
limbs on the ground).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                            | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| I. Spec-First                     | There is a per-species spec (011). Shared behavior is left to 001 and not repeated here                                                                                                                                                          | PASS   |
| II. Biological Accuracy           | The threat goes "open the mouth → push the tongue out → keep showing it → retract it → close the mouth". The tongue is broad and flat. Scent sampling and the threat are not mixed. No spines, frill or curled tail. The Albino's tongue is pink | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                  | PASS   |
| IV. Color and Mono                | Palette tokens (body, bands, edges, eye, mouth interior, tongue). In mono the body and the tongue are ink, and the bands, the edges, the eye and the mouth interior are paper. Only morphs that really exist                                     | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the tongue goes in and out as a change of size)                                                                                                                                                               | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                   | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, side-on, head to the right)

The soles of the feet are at about y 67.7 and the belly at y 64.5. With the tongue out, its tip reaches about
x 96.5 (inside the frame).

| Part                | Position                                                               | How it is drawn                                                                                                                                                                                                            |
| ------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail                | x 4–38. Height 16.5 at the base                                        | One shape, thick at the base and tapering to a tip that rests on the ground. Length 34 (shorter than the 51 of the head and trunk together). It never moves                                                                |
| Trunk               | x 31–71.5, y 43–64.5 (height 21.5)                                     | A thick cylinder with a slightly arched back and the belly 3 above the soles. Both ends slope down and are tucked inside the tail and the head, so that the trunk can grow taller without a step in the outline            |
| Bands               | 4 on the trunk, 4 on the tail                                          | Filled bands with a rounded lower end that run from the edge of the back down to the middle of the flank. They get narrower toward the tail tip. The tail bands are drawn after the trunk and stay fixed to the tail       |
| Limbs               | Shoulder (63.5, 58), hip (41, 58.5). The far limbs are offset a little | Short polylines of width 3.4 (height about 9, less than half the trunk's height). The two near limbs have a wider line (width 5) in the edge color underneath, to tell them apart from the trunk                           |
| Head                | x 64–89, y 40–62                                                       | A large head about as tall as the trunk, with a rounded snout. The upper head and the lower jaw are separate parts                                                                                                         |
| Eye, streak         | Eye (79.5, 45). The streak runs from behind the eye toward the ear     | A dark circle, and a short line in the band color                                                                                                                                                                          |
| Mouth interior      | Below the upper jaw and above the lower jaw                            | Two pink wedges, one fixed to the head and one to the jaw. While the mouth is closed, each is hidden behind the other part; at full gape together they fill the opening                                                    |
| Threat tongue       | From above the lower jaw to beyond the jaw tip                         | A broad shape (blue) with a rounded, slightly drooping tip, thickness about 4.5. It moves with the lower jaw and sits just above it, so a strip of the mouth interior separates the two. Hidden by default with `scale(0)` |
| Scenting tongue tip | At the snout (between the upper and the lower jaw)                     | A small ellipse (blue). It moves with the head. Hidden by default with `scaleX(0)`                                                                                                                                         |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-bt-b-<behavior>`. There is one artwork.

| Behavior                 | Motion                | Target                                  | keyframes       | Period | Description                                                                                                                                                                                                                |
| ------------------------ | --------------------- | --------------------------------------- | --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tongue display           | Raise the head        | Head (rotates about the neck)           | `rs-bt-rear`    | 4 s    | Rises 18° between 8 and 20 %, holds until 74 %, returns by 90 %                                                                                                                                                            |
| Tongue display           | Open the mouth        | Lower jaw (rotates about its hinge)     | `rs-bt-gape`    | 4 s    | Opens 38° between 8 and 20 %, holds until 76 %, closes by 88 %                                                                                                                                                             |
| Tongue display           | Push the tongue out   | Threat tongue                           | `rs-bt-show`    | 4 s    | Comes out after the mouth is fully open (20–30 %), is shown until 66 %, and is back in by 76 % (before the mouth starts to close)                                                                                          |
| Tongue display           | Inflate the body      | Trunk (stretched upward from the belly) | `rs-bt-puff`    | 4 s    | 7–10 % taller for as long as the tongue is out, with a slow pulse                                                                                                                                                          |
| Tongue flick             | Tongue tip in and out | Scenting tongue tip                     | `rs-bt-flick`   | 4 s    | At 18–30 % and 58–70 % it extends, pulls back a little, extends again and retracts                                                                                                                                         |
| Tongue flick             | Lower the head        | Head                                    | `rs-bt-sniff`   | 4 s    | While the tongue tip is out, the snout dips 4° toward the ground                                                                                                                                                           |
| Belly walk               | Limbs back and forth  | The 4 limbs (rotate about their roots)  | `rs-bt-step`    | 2 s    | From touchdown (forward, −22°) the foot moves back slowly on the ground (to +22° at 60 %), then is lifted 1.6 and brought forward. The diagonal pairs (near fore + far hind / far fore + near hind) are half a cycle apart |
| Belly walk               | Small head nod        | Head                                    | `rs-bt-nod`     | 1 s    | 3° per step                                                                                                                                                                                                                |
| Tongue flick, belly walk | Breathing             | Trunk                                   | `rs-bt-breathe` | 2 s    | The height grows by 3 % and returns (in the tongue display the inflating motion replaces it)                                                                                                                               |

The tail does not move in any behavior (FR-012).

## Morph design

The palette tokens are `body`, `spot` (bands, streak behind the eye), `shade` (edge of the near limbs, mouth
line), `eye`, `mouth` and `tongue`. Morphs are expressed as differences in `Palette.morphs`.

| Morph             | Body                    | Bands                | Edges     | Eye           | Mouth interior      | Tongue              | Mono                                               |
| ----------------- | ----------------------- | -------------------- | --------- | ------------- | ------------------- | ------------------- | -------------------------------------------------- |
| `normal`          | Grayish brown `#ab9a80` | Dark brown `#54443a` | `#84745e` | `#1f1712`     | Pink `#f09aa5`      | Blue `#3a66d6`      | The body and the tongue are ink; the rest is paper |
| `albino`          | Pale yellow `#f0dc9c`   | Lavender `#cdb4dc`   | `#d6bc78` | Red `#d8433f` | `#f7c1c7`           | Pink `#e3708c`      | Same                                               |
| `hypermelanistic` | Near black `#403c3a`    | `#2a2725`            | `#5a5451` | `#121110`     | Same as the default | Same as the default | Same                                               |

## Project Structure

```text
src/spinners/BlueTonguedSkink.tsx          # artwork, palette, CSS, component (BlueTonguedSkinkSpinner)
src/spinners/BlueTonguedSkink.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/blueTonguedSkink.test.tsx   # the spec requirements that can be checked structurally
```

The registration (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the table in the README) is
done by the integrator with `pnpm run registry`.

## Complexity Tracking

No violations.
