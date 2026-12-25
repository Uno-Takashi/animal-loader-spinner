# Implementation Plan: Savannah monitor spinner

**Branch**: `024-savannah-monitor` (the spec directory name; the git branch is `feature/024-savannah-monitor`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a savannah monitor seen from directly above, in SVG, inside the spinner core's frame (`SpinnerFrame`). The
body is split at the middle of the trunk into a front half (chest, forelimbs, neck, head) and a rear half
(hips, hind limbs, tail), and both turn about the middle of the trunk. In the walk they turn in opposite
directions, so the body bends; the limbs swing about their roots in diagonal pairs; the forked tongue is
stretched out of the snout and pulled back. The tail is made of nested segments, so that a wave (walk, dig) or
a whip (tail lash) travels toward the tip. There are three behaviors (walk 4 s / tail lash 3 s / dig 2 s) and
one morph.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and `opacity`. The prefix of class names and keyframes
names is `rs-sm-`. For each behavior the period of every motion is a divisor of that behavior's cycle, so that
nothing jumps at the seam. The artwork without animation is the rest pose (body and tail straight, limbs in
the middle position, tongue in, no soil).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                            | Result |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (024). Shared behavior is left to 001 and not repeated here                                                                                                                          | PASS   |
| II. Biological Accuracy           | The tongue-flicking walk, the tail thrash and the digging become the motion. Inflation, which could not be confirmed, is not drawn. No crest, frill, dewlap or toe pads; the neck, snout and tail are kept short | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                  | PASS   |
| IV. Color and Mono                | Palette tokens (body, spots, eyes, tongue, soil). In mono the body, the tongue and the soil are ink, and the spots and the eyes are paper. Only the wild type                                                    | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the soil crumbs are small and fade while they move)                                                                                                                           | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                              | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head at the top)

| Part                        | Position                                                                     | How it is drawn                                                                                                                                                                                                                                                          |
| --------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Head                        | y 8–28. Width 16.6                                                           | A wide shape with a short, blunt snout (11.6 wide just behind the tip); widest behind the eyes. Belongs to the front half and turns about the neck (50, 27)                                                                                                              |
| Eyes                        | (45.2, 17.6) and (54.8, 17.6)                                                | Dark circles near the sides of the head                                                                                                                                                                                                                                  |
| Tongue                      | Above the snout (y 1.9–9)                                                    | A stem that splits into two tips, drawn as a thin stroke (width 1.6). Squashed to nothing by default (`scaleY(0)` about the snout tip) and stretched out only in the walk                                                                                                |
| Neck and chest (front half) | y 23–48.6. Width 13.6 at the neck, 26 at the middle of the trunk             | One shape; the neck is only a little narrower than the head. Turns about (50, 43)                                                                                                                                                                                        |
| Hips (rear half)            | y 37.4–59.8. Width 26 at the middle of the trunk, 15 at the base of the tail | One shape that overlaps the front half around the pivot (50, 43), so that no gap opens when the two halves turn                                                                                                                                                          |
| Limbs                       | Shoulders (42, 34) and (58, 34); hips (43, 53.5) and (57, 53.5)              | Polylines of width 5.8 (elbows and knees pointing outward) with 4 short toes of width 1.7. Each limb is a group that turns about its root                                                                                                                                |
| Tail                        | y 57.5–97                                                                    | 5 nested segments, width 12.4 at the base. Each segment is a tapered shape that ends in a half circle around the next segment's pivot, so the outline stays smooth when the tail bends; the last one is a pointed tip. A pale ring on each segment, drawn over the joint |
| Spots                       | Neck 2, chest 11, hips 5                                                     | Rows of pale circles of radius 1.2–1.5 across the back                                                                                                                                                                                                                   |
| Soil                        | Beside and behind each forefoot                                              | 3 small circles per side. Invisible by default (`opacity:0`); they appear and fly back only in the dig                                                                                                                                                                   |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-sm-b-<behavior>`. There is one artwork. Every part
that swings carries its own angle in the custom property `--rs-sm-a` (for a limb, the direction that swings
it forward), and the keyframes multiply it.

A part that moves later than the others gets an `animation-delay`. The `animation` shorthand resets
`animation-delay`, so a delay is written in a rule of its own under the same behavior class as the rule that
starts the motion, and after that rule (`.rs-sm-b-walk .rs-sm-s2,.rs-sm-b-dig .rs-sm-s2{animation-delay:…}`
after `.rs-sm-b-walk .rs-sm-sw{animation:…}` and `.rs-sm-b-dig .rs-sm-seg{animation:…}`). A delay written in
the part's base rule (`.rs-sm-s2{…}`) loses to the behavior rule and never applies: every tail segment would
swing in step and no wave would travel.

| Behavior  | Motion       | Target                      | keyframes       | Period | Description                                                                                                                                                                                                           |
| --------- | ------------ | --------------------------- | --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Walk      | Body bend    | Front half, rear half, head | `rs-sm-sway`    | 2 s    | The front half turns ±4°, the rear half the opposite way, and the head turns back ±3° so that it keeps pointing forward                                                                                               |
| Walk      | Steps        | The 4 limbs                 | `rs-sm-sway`    | 2 s    | Each limb swings ±20° about its root. The right fore and left hind limbs are delayed by half a stride (1 s)                                                                                                           |
| Walk      | Tail wave    | The 5 tail segments         | `rs-sm-sway`    | 2 s    | ±5–7° (5°, 6°, 7°, 7°, 7° from the base), each segment further toward the tip delayed by another 0.25 s, so the wave takes 1 s from the base to the tip                                                               |
| Walk      | Tongue flick | Tongue                      | `rs-sm-flick`   | 4 s    | At 8–24 % and 58–74 % of the cycle it extends, pulls back a little, extends again and retracts                                                                                                                        |
| Tail lash | Tail whip    | The 5 tail segments         | `rs-sm-lash`    | 3 s    | Held to one side while slowly winding further (2 → 2.6 times the angle of the walk), whips across in 8 % of the cycle (0.24 s), is held on the other side, and whips back. Each segment is delayed by another 0.045 s |
| Tail lash | Head turn    | Head                        | `rs-sm-lash`    | 3 s    | The head turns 6–8° toward the side of the tail                                                                                                                                                                       |
| Dig       | Scraping     | The 2 forelimbs             | `rs-sm-scratch` | 0.5 s  | Reaches forward 30° and sweeps back 12°. The right forelimb is delayed by half a stroke (0.25 s)                                                                                                                      |
| Dig       | Soil         | The soil crumbs             | `rs-sm-fling`   | 0.5 s  | Appear as the forelimb sweeps back, fly backward and outward (6 sideways, 12 back), and fade. The right side is delayed by 0.25 s                                                                                     |
| Dig       | Chest rock   | Front half                  | `rs-sm-sway`    | 0.5 s  | ±2°, in time with the forelimbs                                                                                                                                                                                       |
| Dig       | Head bob     | Head                        | `rs-sm-nod`     | 1 s    | The head moves forward by 1 and back                                                                                                                                                                                  |
| Dig       | Tail sway    | The 5 tail segments         | `rs-sm-sway`    | 2 s    | The same gentle wave as in the walk (the same angles and the same 0.25 s delays)                                                                                                                                      |

## Morph design

The palette tokens are `body`, `spot`, `eye`, `tongue` and `soil`. There is only the default morph, so
`Palette.morphs` is not used.

| Morph    | Body                 | Spots and rings          | Eyes      | Tongue         | Soil                  | Mono                                                                        |
| -------- | -------------------- | ------------------------ | --------- | -------------- | --------------------- | --------------------------------------------------------------------------- |
| `normal` | Grey-brown `#8f8068` | Pale yellowish `#e6d49a` | `#1e1a14` | Blue `#4f7fd6` | Earth brown `#b98a58` | The body, the tongue and the soil are ink; the spots and the eyes are paper |

## Project Structure

```text
src/spinners/SavannahMonitor.tsx          # artwork, palette, CSS, component (SavannahMonitorSpinner)
src/spinners/SavannahMonitor.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: one morph)
tests/spinners/savannahMonitor.test.tsx   # the spec requirements that can be checked structurally
```

The registry files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are regenerated by the integrator after the merge.

## Complexity Tracking

No violations.
