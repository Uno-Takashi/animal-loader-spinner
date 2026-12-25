# Implementation Plan: Four-toed hedgehog spinner

**Branch**: `041-hedgehog` (the spec directory name; the git branch is `feature/041-hedgehog`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a hedgehog from the side in SVG, inside the spinner core's frame (`SpinnerFrame`). Its mantle is made of two half discs of
single spines and a crown. At rest one is stretched to the back and the other pressed flat along its lower edge; rolling up
turns both into halves of one disc. For self-anointing the head is a ball with a cone, which turns in depth.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-hh-`. Only `transform` is animated. The artwork without animation is the rest pose of every
behavior. The rows of spines come from a small component (`Row`), because their markup written out would exceed the size limit; it
builds each `transform` when it is rendered, so nothing is left in the bundle of another species.

## Constitution Check

| Principle                         | Check                                                                                                  | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ | ------ |
| I. Spec-First                     | There is a per-species spec (041)                                                                      | PASS   |
| II. Biological Accuracy           | All three behaviors were read about in this species. Timing, unrolling and gait are listed as stylized | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                   | PASS   |
| IV. Color and Mono                | The silhouette is ink with a jagged edge; eye, ear, lines and inner tips are paper and end inside it   | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                      | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                        | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The ground is at y 82. The drawing order is: tail, far feet, near feet, trunk, back, head, hem of the mantle, crown, froth, and the head with
its crown once more. The first head is shown in "rolling up" and "foraging", the second in "self-anointing", where it lies over the mantle.

| Part  | Position                               | How it is drawn                                                                                                                                                                                                                                                                           |
| ----- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spine | Root at the origin of its own group    | A dark band 4.6 long and a pale tip up to 8.8. It turns around its root: 58 degrees backward at rest, 0 when raised. Neighbors differ by up to 6 degrees                                                                                                                                  |
| Back  | Half disc of radius 25, drawn around 0 | Rows of 17, 12, 9 and 5 spines at radius 23, 17, 11 and 5; the first is under the disc, so that it makes the edge, the others over it. At rest `translate(60px,62px) skewX(-12deg) scale(1.3,1.25)`: long, and highest behind the middle                                                  |
| Hem   | The same, the other half, mirrored     | At rest `scale(.98,.13)`: the saw edge along the bottom of the back. The mirror image makes its spines lie backward too                                                                                                                                                                   |
| Crown | (34, 49)                               | A cap with 7 and 6 spines; its lower edge is the hairline above the eye and the ear                                                                                                                                                                                                       |
| Head  | Ball around (29, 59.5), nose at x 2.6  | An ellipse and a cone (snout) in fur with a rim; muzzle, nose, mouth, eye with a glint, ear. The rim of the cone is paper in mono, so that the snout stays visible in front of the back. A line behind the cheek parts the head from the trunk; it begins at the ear and ends at the chin |
| Trunk | x 24–92, y 51–77                       | One white shape with a rim                                                                                                                                                                                                                                                                |
| Feet  | Near ones at x 38–50 and 74–89         | Short; the trunk covers the legs. Four lines on the forefoot (five toes) and three on the hind foot (four toes)                                                                                                                                                                           |
| Froth | (76, 56), (79, 51), (73, 49)           | Three dots of radius 1.8 to 2.4 with a rim, scaled to 0 except after a stroke of the tongue                                                                                                                                                                                               |

## Motion design (at 1× speed)

| Behavior       | Target                                  | keyframes                                                        | Period | Description                                                                                                                                                                                        |
| -------------- | --------------------------------------- | ---------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rolling up     | Every spine                             | `rs-hh-up`                                                       | 4.8 s  | Raised from 14 % to 25 %, lying again at 97 %                                                                                                                                                      |
| Rolling up     | Back, hem, crown                        | `rs-hh-dome`, `rs-hh-skirt`, `rs-hh-brow`                        | 4.8 s  | Crouching at 22 %, a disc around (52, 51) from 36 % to 74 %, at rest at 94 %. The hem comes down in front first, over the face                                                                     |
| Rolling up     | Head                                    | `rs-hh-tuck`                                                     | 4.8 s  | Bends down by 16 degrees, then by 50 while it goes in and gets smaller. From 69 % to 76 % the nose looks out                                                                                       |
| Rolling up     | Trunk, feet, tail                       | `rs-hh-under`                                                    | 4.8 s  | Drawn together under the ball                                                                                                                                                                      |
| Rolling up     | Everything                              | `rs-hh-breathe`                                                  | 4.8 s  | Two breaths of the ball, 2.5 % larger                                                                                                                                                              |
| Self-anointing | Head with its crown                     | `rs-hh-turn`, `rs-hh-capa`                                       | 4 s    | Two nods until 18 %, moved back over the shoulder from 18 % to 38 %, three strokes, back at 94 %                                                                                                   |
| Self-anointing | Snout, muzzle, nose, eyes, ears, spines | `rs-hh-cone`, `-muz`, `-nose`, `-ye`, `-yf`, `-ae`, `-af`, `-xa` | 4 s    | Computed for a head that turns by 45, 90, 135 and 150 degrees: the cone is scaled by the cosine, every other part moves as on a ball and gets narrow at its edge. The way back uses the same poses |
| Self-anointing | Tongue                                  | `rs-hh-lick`                                                     | 4 s    | Out at 44, 56 and 68 %                                                                                                                                                                             |
| Self-anointing | Froth                                   | `rs-hh-fa`, `-fb`, `-fc`                                         | 4 s    | Each dot appears with its stroke and shrinks while the head turns back                                                                                                                             |
| Self-anointing | Back                                    | `rs-hh-bend`                                                     | 4 s    | A little shorter, and moved away from the neck                                                                                                                                                     |
| Foraging       | Head and crown                          | `rs-hh-sniff`                                                    | 2.4 s  | Sinks and rises                                                                                                                                                                                    |
| Foraging       | Nose                                    | `rs-hh-twitch`                                                   | 0.6 s  | Up and down by about half a unit                                                                                                                                                                   |
| Foraging       | Feet                                    | `rs-hh-step`                                                     | 0.8 s  | Linear: 60 % on the ground, moving back by 7.2; then lifted and swung forward. Diagonal feet together                                                                                              |

Keyframes leave out 0 % and 100 % where these are the rest pose, which the static rules hold already.

## Morph design

Twenty tokens, more than usual. An animal with two coats, seen from both sides of its head and with a tongue and froth, needs most of them; `fleck` and `hem`
repeat `tip` and `rim` in color and exist for mono, where the inner tips and the inner lines are cut out; `patch` and `patchb` are the
usual colors except in the pinto. There are no morph rules in the CSS.

## Project Structure

```text
src/mammals/hedgehog.tsx             # metadata, palette, CSS, artwork, component
src/mammals/hedgehog.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/hedgehog.ts # the six further languages of the catalog
tests/mammals/hedgehog.test.tsx      # the requirements that can be checked structurally
```

## Complexity Tracking

| Deviation                                                    | Why                                                                                                                                 |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| A component (`Row`) builds transforms from numbers at render | 99 spines written out exceed the limit of 5 kB. `check:size` shows that the species is still dropped from the bundles of the others |
