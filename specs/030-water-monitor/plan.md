# Implementation Plan: Asian water monitor spinner

**Branch**: `030-water-monitor` (the spec directory name; the git branch is `feature/030-water-monitor`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an Asian water monitor seen from directly above, in SVG, inside the spinner core's frame
(`SpinnerFrame`). The animal is drawn head-up along the vertical center line and the whole artwork is turned
45° by one static group, so that it lies along the diagonal of the frame; this is what gives a long, slender
animal enough room. The tail is made of 6 nested segments. In swimming the same swing is layered with a delay
that grows from base to tip, so that the wave travels toward the tip, while a tucked set of limbs replaces the
spread set. There are three behaviors (swimming, 2 seconds / tongue-flicking walk, 4 seconds / tail lash,
2 seconds) and two morphs, expressed only as palette differences.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` (the swap between the two limb sets is a static
`opacity` under the behavior class, not an animation, so it also holds under reduced motion). The prefix of
class names and keyframes names is `rs-wm-`. For each behavior the period of every motion is a divisor of that
behavior's cycle, so that nothing jumps at the seam. The artwork without animation is the rest pose (tail
straight, tongue in).

**Staying inside the frame**: after the 45° turn, a point at offset (dx, dy) from the center of the unturned
drawing is inside the frame while |dx| + |dy| ≤ 70.7. The tail tip rests at dy = 49 and the tongue tip
reaches dy = −61, so sideways room is short near both ends. The swing angles therefore grow toward the tail
tip (the tail curls instead of sweeping), and in the lash all segments move together (a delay between
segments would open the tail into a wide arc in mid-strike). A simulation of the nested rotations gave a
largest |dx| + |dy|, including half the tail's width, of about 62 for swimming and about 65 for the lash; the
captures confirm that nothing is clipped.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                        | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| I. Spec-First                     | There is a per-species spec (030). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                      | PASS   |
| II. Biological Accuracy           | Swimming is tail propulsion with the limbs held still against the body and a nearly rigid trunk. The tongue is forked. Smelling (tongue flick) and defense (tail lash) are separate behaviors. No webbing, fins or crest. The candidate "head above the water" is not offered because no source confirmed it | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                              | PASS   |
| IV. Color and Mono                | Palette tokens (body, spots, eyes, tongue). In mono the body and the tongue are ink, and the ocelli, the tail bands and the eyes are paper. The one extra morph is a natural melanistic population that really exists                                                                                        | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                                                                                                                                                                                                            | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                               | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The coordinates below are the unturned ones (head at the top, center line x = 50). One group,
`<g transform="rotate(45 50 50)">`, turns everything so that the head points to the top right.

| Part                                | Position                                                          | How it is drawn                                                                                                                                         |
| ----------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head                                | y −5 to 12.8. Width 11.6 at the back                              | A narrow, elongated outline that tapers to a rounded snout tip                                                                                          |
| Eyes                                | (46.7, 4.2) and (53.3, 4.2)                                       | Dark circles of radius 1.15 at the sides of the head. Behind each, a short yellow streak (the yellow edge of the dark band that runs back from the eye) |
| Neck and trunk                      | y 8 to 50.5. Neck width 7.4 to 9; trunk 14.8 at the widest (y 35) | One outline: a long neck that widens into a slender trunk and narrows at the hips                                                                       |
| Ocelli                              | 7 rows from y 14 to 44.5 (2, 2, 3, 4, 4, 4, 3 dots)               | Horizontal lines drawn as round dots (`stroke-dasharray: 0 3.2`, width 1.9)                                                                             |
| Tail                                | y 47 to 99 (half of the total length of 104)                      | 6 nested segments, each a round-capped line. Widths 9, 7.8, 6.6, 5.4, 4.4, 3.4 (the tip stays thick enough for small sizes)                             |
| Tail bands                          | On every tail segment                                             | A dashed line on top of the segment (dashes 1.1 long, every 4.25), about 2 narrower than the segment so that an edge of body color remains              |
| Limbs on land (`rs-wm-step`)        | Shoulders y 24.5, hips y 44                                       | 4 groups, each a bent line of width 3.8 (elbow or knee pointing outward) and 4 toes of width 1.3. The toes are separate lines                           |
| Limbs while swimming (`rs-wm-tuck`) | From the shoulders back to y 35.5; from the hips back to y 54     | 4 straight lines of width 3 swept back along the flanks and the tail base, each with 2 trailing toes. Hidden by default                                 |
| Tongue                              | Beyond the snout tip (y −4.5 to −11)                              | A slate-blue stem that splits into two tips, width 1.2. By default it is hidden by squashing it (`scaleY(0)`)                                           |

Drawing order: tail, then (inside the group that turns around the hips) tucked limbs, spread limbs, trunk,
ocelli, head.

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-wm-b-<behavior>`. There is one artwork. Each tail
segment carries its own swing angle in `--rs-wm-a`: 4°, 6°, 9°, 13°, 16°, 19° from base to tip.

| Behavior             | Motion            | Target                          | keyframes     | Period | Description                                                                                                                                                                                                       |
| -------------------- | ----------------- | ------------------------------- | ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Swimming             | Limb swap         | Both limb sets                  | (static)      | —      | The tucked set is shown and the spread set hidden. No limb moves                                                                                                                                                  |
| Swimming             | Tail wave         | The 6 tail segments             | `rs-wm-wag`   | 2 s    | Each segment swings ±1.3 × its angle. Each segment further toward the tip is delayed by another 0.25 s (they are nested, so the angles add up toward the tip)                                                     |
| Swimming             | Slight sway       | Everything in front of the hips | `rs-wm-bend`  | 2 s    | ±2° around the hips                                                                                                                                                                                               |
| Tongue-flicking walk | Stepping          | The 4 spread limbs              | `rs-wm-step`  | 2 s    | Each limb swings ±15° around its shoulder or hip. The hindlimbs are delayed by 1 s; because the same rotation moves a left limb forward and a right limb backward, each forelimb moves with the opposite hindlimb |
| Tongue-flicking walk | Body bend         | Everything in front of the hips | `rs-wm-bend`  | 2 s    | ±2° around the hips, in step with the limbs                                                                                                                                                                       |
| Tongue-flicking walk | Gentle tail sway  | The 6 tail segments             | `rs-wm-sway`  | 2 s    | 0.4 × the angle, with the same delays as the swimming wave                                                                                                                                                        |
| Tongue-flicking walk | Tongue in and out | Tongue                          | `rs-wm-flick` | 4 s    | At 18–30 % and 58–70 % of the cycle, it extends, pulls back a little, extends again and retracts                                                                                                                  |
| Tail lash            | Draw and strike   | The 6 tail segments, together   | `rs-wm-lash`  | 2 s    | 0–30 %: drawn to one side (−1.2 × the angle) and held until 36 %; 36–44 %: struck across (to +1.7 × the angle) and held until 50 %; 50–80 %: returns; then at rest                                                |
| Tail lash            | Bracing           | Everything in front of the hips | `rs-wm-brace` | 2 s    | Turns 1.5° with the draw and −2.5° with the strike (the body bends into the blow)                                                                                                                                 |

## Morph design

The palette tokens are `body`, `spot`, `eye` and `tongue`. Morphs are expressed as differences in
`Palette.morphs`.

| Morph          | Body                       | Spots (ocelli, bands, eye streak) | Eyes      | Tongue               | Mono                                                              |
| -------------- | -------------------------- | --------------------------------- | --------- | -------------------- | ----------------------------------------------------------------- |
| `normal`       | Dark olive-brown `#62604a` | Yellow `#e8c95a`                  | `#1b1912` | Slate blue `#6f83c4` | The body and the tongue are ink; the spots and the eyes are paper |
| `black-dragon` | Charcoal `#40424a`         | Same as the body (they disappear) | `#16171b` | Same                 | The spots are ink too (not cut out)                               |

"Same as the body" is written as a reference to the body token (`var(--rs-body)`), not as the body's hex
again, so the ocelli, the bands and the eye streak of `black-dragon` stay hidden when the `color` prop
replaces the body ([data-model.md](../001-spinner-core/data-model.md), Palette).

## Project Structure

```text
src/spinners/WaterMonitor.tsx          # artwork, palette, CSS, component (WaterMonitorSpinner)
src/spinners/WaterMonitor.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/waterMonitor.test.tsx   # the spec requirements that can be checked structurally
```

The registration (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) is generated by `pnpm run registry` and is done by the integrator after the species branch is
merged.

## Complexity Tracking

No violations.
