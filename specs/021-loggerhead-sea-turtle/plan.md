# Implementation Plan: Loggerhead sea turtle spinner

**Branch**: `021-loggerhead-sea-turtle` (the spec directory name; the git branch is `feature/021-loggerhead-sea-turtle`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a loggerhead sea turtle seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The tail, the four flippers and the head are drawn first, and the shell is laid on top of
them. Each flipper rotates about its base, which is under the shell; nothing is ever translated toward the
shell. There are three behaviors. "Swim" (the default; a 2-second cycle) rotates the two fore flippers
together and shortens the blades at both ends of the beat. "Surface to breathe" (a 6-second cycle) is a
stroke, a lifted head with two ripples spreading from under it, and another stroke. "Crawl up the beach" (a
4-second cycle) rotates the fore flippers half a cycle apart, each with the opposite hind flipper, while the
body swings. There is only the one wild-type morph.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity` properties (`opacity` on the ripples
only). The prefix of class names and keyframes names is `rs-ls-`. For each behavior, the period of every
motion equals one cycle (2 seconds / 6 seconds / 4 seconds), so nothing jumps at the seam. The CSS is one
template literal with no embedded expressions. The artwork without animation is the rest pose (head out,
flippers spread in the middle of the beat, ripples hidden).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (021). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | PASS   |
| II. Biological Accuracy           | The synchronous wing-like beat of the fore flippers, surfacing to breathe and the alternating gait on the nesting beach become the motion. The head is large, the carapace is reddish brown and slightly heart-shaped with 5 vertebral and 5 pairs of costal scutes, and all four limbs are flippers. Nothing withdraws into the shell; feet, toes, webbing, claws, a four-costal shell, a long tail and bubbles are not drawn. What could not be confirmed (the beat in adults, the hind flippers while swimming, the diagonal pairing in the crawl, how the head is lifted) is written in the Sources of the spec | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | PASS   |
| IV. Color and Mono                | Palette tokens (shell, seam, skin, scale, eye, water). In mono the shell, the skin, the scales and the ripples are ink, and the seams and the eyes are paper. Only the wild-type morph                                                                                                                                                                                                                                                                                                                                                                                                                              | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the ripples fade in over 4 % of a 6-second cycle and fade out over 28 %)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

The drawing order is ripples → tail → hind flippers → fore flippers → head → shell (laid on top) → seams. The
animal goes into a single `<g>` (`rs-ls-all`); the two ripples are outside it. At rest the artwork spans
x 11–89 and y 7–90.

| Part                        | Position                                                                                       | How it is drawn                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell                       | x 28–72, y 27–83 (width 44, length 56)                                                         | One closed path of six curves: a shallow dip at the front center (behind the head), widest at y 45 (the front half), tapering to a blunt point at the rear. Laid on top of the head, the flippers and the tail. It does not move on its own                                                                                                                                                                                                                    |
| Rim ring                    | Inside the shell, a band about 3.3 wide                                                        | The outline of the shell scaled to 92.5 % × 94 %, as a dashed line of width 2.7: seams (width 0.9) that divide the path (length 146.4) into 25 equal parts. The start of the dashes is offset so that the middle of a scute (the nuchal) sits directly behind the head and a seam sits on the rear tip. The ticks stop short of the edge of the shell, so the outline stays smooth. On the inner side of the band, the outline scaled to 85 % × 88 % as a seam |
| Vertebral and costal scutes | 5 in the central column (width 7–15), 5 on each side of it                                     | One path of seams (width 1). The column boundaries zigzag so that the vertebrals are hexagons; 4 cross seams (y 40, 50, 60, 69) divide the column, and 4 seams on each side run from the corners of the first four vertebrals to the rim ring. The first costal is the small one at the front                                                                                                                                                                  |
| Head and neck               | Head y 7–25 (width 16.4, widest at y 19), neck y 25–32 (width 11.6)                            | A single path in the skin color: a blunt snout, widening to the back of the skull, then the neck running back under the shell. On top of it the same path scaled to 76 % in the scale color (the orange-brown top with a pale margin). The eyes are 2 circles of radius 1.3 near the edges of the head                                                                                                                                                         |
| Fore flippers               | Shoulders (36, 36) and (64, 36), under the shell. Length 33 (30 beyond the shoulder), width 12 | One outline (`BLADE`), drawn with the shoulder at the origin and the blade pointing left: a long blade with a curved leading edge and a tip that curves backward. Placed with a static transform (swept back by 22°; the right one mirrored). On top of it the same outline scaled to 80 % in the scale color                                                                                                                                                  |
| Hind flippers               | Hips (42, 74) and (58, 74), under the shell. Length 18, width 10                               | One outline (`PADDLE`): a short rounded paddle, pointing backward and outward (60° from the side). On top of it the same outline scaled to 74 % in the scale color                                                                                                                                                                                                                                                                                             |
| Tail                        | y 80–88.5 (5.5 beyond the rear tip of the shell). Width 4.4 at the base                        | A short triangle in the skin color                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Ripples                     | Center (50, 19), radius 17                                                                     | Two circles drawn as lines of width 2 in the water color, hidden (`opacity:0`) unless the "breathe" behavior shows them. At half size they are hidden under the head                                                                                                                                                                                                                                                                                           |

## Motion design (at 1× speed)

Behaviors are switched by rules under the SVG class `rs-ls-b-<behavior>`. There is one artwork. Rules without
a behavior class contain no motion. Angles are for the left side; the right side is mirrored. A positive
angle turns a flipper forward.

| Behavior | Motion                  | Target                             | keyframes      | Period | What it does                                                                                                                                                                                              |
| -------- | ----------------------- | ---------------------------------- | -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Swim     | The beat                | The 2 fore flippers                | `rs-ls-flap`   | 2 s    | About the shoulder: forward 36° at 0 % → back 18° at 50 % → forward again. One rule and no delay, so the two flippers move together                                                                       |
| Swim     | The blade shortens      | The blade inside each fore flipper | `rs-ls-bank`   | 2 s    | Scaled along its length: 80 % at 0 % (raised, forward), 100 % at 25 % and 75 % (level), 85 % at 50 % (lowered, back)                                                                                      |
| Swim     | The hind flippers trail | The 2 hind flippers                | `rs-ls-trail`  | 2 s    | About the hip: 0° → 9° outward at 50 % → 0°                                                                                                                                                               |
| Swim     | Surge                   | Everything                         | `rs-ls-surge`  | 2 s    | 1 back at 0 % → 1.5 forward at 50 % (the end of the downstroke) → back                                                                                                                                    |
| Breathe  | Rises and dives         | Everything                         | `rs-ls-rise`   | 6 s    | Uniform scale about the center of the shell: 90 % until 0 % → 100 % by 16 % → held until 82 % → 90 % by 94 %                                                                                              |
| Breathe  | Two strokes             | The 2 fore flippers                | `rs-ls-scull`  | 6 s    | Forward at 0 % → back at 14 % (the stroke up) → at rest from 26 % to 74 % → forward at 80 % → back at 90 % (the stroke down) → forward at 100 %                                                           |
| Breathe  | The head is lifted      | Head                               | `rs-ls-lift`   | 6 s    | At rest until 20 % → 1.5 forward and 110 % (about the base of the neck) from 28 % to 70 % → at rest by 78 %. It never moves backward                                                                      |
| Breathe  | Ripples                 | The 2 ripples                      | `rs-ls-ring`   | 6 s    | Hidden at 50 % size until 24 % → opaque at 28 % → 70 % opacity at 46 % → transparent at full size by 56 %. The second ripple is 0.96 s (16 %) later, so it ends at 72 %                                   |
| Crawl    | Steps                   | The 4 flippers                     | `rs-ls-step`   | 4 s    | About the base: forward (fore 26°, hind 24°) at 0 % → back (fore 24°, hind 12°) by 35 % → rest until 50 % → forward by 85 % → rest. The right fore and the left hind flipper are 2 s (half a cycle) later |
| Crawl    | The body swings         | Everything                         | `rs-ls-waddle` | 4 s    | About the center of the shell: 3° to the left at 0 % → 3° to the right by 35 % → rest until 50 % → back by 85 % → rest (toward the side whose fore flipper is reaching forward)                           |

Through all the motion the animal stays within x 5–95 and y 3–91, and the ripples reach y 1.

## Morph design

The palette tokens are `shell`, `seam`, `skin`, `scale`, `eye` and `water`. There is only the wild-type morph,
so there are no overrides. `primary` is `shell` and `secondary` is `skin`.

| Morph    | Shell                   | Seam                 | Skin (margins, tail)         | Scale (tops of the head and the flippers) | Eye       | Water (ripples) | Mono                                                                                      |
| -------- | ----------------------- | -------------------- | ---------------------------- | ----------------------------------------- | --------- | --------------- | ----------------------------------------------------------------------------------------- |
| `normal` | Reddish brown `#a34a2a` | Dark brown `#5e2413` | Pale yellowish tan `#cc9448` | Orange-brown `#bf6f3a`                    | `#2a1912` | Blue `#4d9fd6`  | The shell, the skin, the scales and the ripples are ink; the seams and the eyes are paper |

## Project Structure

```text
src/spinners/LoggerheadSeaTurtle.tsx          # metadata, palette, CSS, artwork, component (LoggerheadSeaTurtleSpinner)
src/spinners/LoggerheadSeaTurtle.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: there is only one morph)
tests/spinners/loggerheadSeaTurtle.test.tsx   # the spec requirements that can be checked structurally
```

Registering the species (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
the README) is not part of this PR (because the work runs in parallel, whoever integrates the branches runs
`pnpm run registry` later).

## Complexity Tracking

No violations.
