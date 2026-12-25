# Implementation Plan: Armadillo girdled lizard spinner

**Branch**: `015-armadillo-lizard` (the spec directory name; the git branch is `feature/015-armadillo-lizard`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an armadillo girdled lizard side-on, curled into a ring with its tail in its mouth, in SVG, inside the
spinner core's frame (`SpinnerFrame`). The body is a chain of nested segments laid on a circle and rooted at
the hips. Turning every joint by the same small angle uncurls the ring evenly and opens a gap between the
snout and the tail tip; turning them back closes it. The lower jaw drops before the bite and before the
release. There is one behavior (tail-biting ring) with a 4-second cycle, and one morph (the wild type).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-al-`. The period of every motion is one cycle (4 seconds), so that nothing jumps at the seam. The artwork
without animation is the rest pose (the closed ring with the tail in the mouth). The loosened ring is the
largest pose; it must stay inside the frame.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                           | Result |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (015). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                         | PASS   |
| II. Biological Accuracy           | The tail-biting ring becomes the motion: back and spines outside, belly inside, tail between the jaws, held still. The ring does not spin, roll or travel. The tail is not shed. Basking and group living are confirmed but not drawn, and the spec says why. No morph is invented for a protected wild species | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                 | PASS   |
| IV. Color and Mono                | Palette tokens (body, belly, scale, eye). In mono the body and the belly are ink, and the seams and the eye are paper. Only the wild type                                                                                                                                                                       | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the motion is a slow loosening and tightening)                                                                                                                                                                                                                               | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                                                                                  | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, ring centered on 48 50)

Positions are given as an angle clockwise from the top of the ring. The midline of the body is a circle of
radius 27. The lizard faces counterclockwise: the snout is at 341° and the tail tip at 350°, so the two
overlap at the top left.

| Part                 | Position                                                                                                                                                                                  | How it is drawn                                                                                                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head                 | 341°–25°                                                                                                                                                                                  | A rigid wedge: a blunt snout, deepest at the back of the head (half thickness 7.5). Two spines on the back of the head. A dark line for the upper lip                                                     |
| Lower jaw and throat | 341°–25°, inside the midline                                                                                                                                                              | In the belly color. The lower jaw is a separate piece hinged below the eye (52.8, 25.1). Between it and the upper jaw there is a gap about 2 units high at the snout that narrows to nothing at the hinge |
| Eye                  | 9°, 4 units outside the midline                                                                                                                                                           | A dark circle of radius 1.7                                                                                                                                                                               |
| Trunk                | 25°–165°                                                                                                                                                                                  | 4 segments of 35° each (the last one, the hips, is the root of the chain). Half thickness 7.5 → 9.6 → 7.8                                                                                                 |
| Tail                 | 165°–350°                                                                                                                                                                                 | 6 segments of about 31° each. Half thickness 7.8 at the base, tapering to a point at the tip. The tip lies under the head and shows through the gap of the mouth                                          |
| Belly                | The inner 36 % of the thickness on the trunk, 30 % on the tail                                                                                                                            | A smooth band in the belly color, with no spines                                                                                                                                                          |
| Spines               | The outer edge of every segment                                                                                                                                                           | Triangles in the body color, swept back toward the tail: 2 per segment (1 on the tail tip), 3.3–3.4 units high on the trunk and 3.8 → 2.2 on the tail                                                     |
| Seams                | At every joint and in the middle of every segment                                                                                                                                         | Lines of width 0.9 in the `scale` color, from the outer edge to the edge of the belly band                                                                                                                |
| Limbs                | Forelimb at 45°, hind limb at 163° (at the base of the tail, so that the tail measured from the hind limb is 182° against 178° for the head and trunk; FR-006), on the inside of the ring | Polylines of width 4 in the body color with 3 toes of width 1.4. They move with the segment they belong to                                                                                                |

Each segment runs on 5° under the next one (further from the root), so that no slit opens at a joint when the
ring loosens. Drawing order: hips, tail, trunk, head. The tail tip is therefore painted under the head.

The closed ring occupies about 13–88 in both directions (75 % of the frame). The loosened ring occupies about
6–94 horizontally and 9–91 vertically (88 %).

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-al-b-tail-bite`. There is one artwork.

| Behavior         | Motion                        | Target                                             | keyframes       | Period | Description                                                                                                                                 |
| ---------------- | ----------------------------- | -------------------------------------------------- | --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Tail-biting ring | Loosen and tighten, head side | The 4 joints toward the head (`rs-al-h1`–`h4`)     | `rs-al-loose-h` | 4 s    | +6.5° per joint at 0–4 % and 92–100 % (loose); 0° at 22–56 % (closed). Closing takes 4–22 %, loosening 56–92 %                              |
| Tail-biting ring | Loosen and tighten, tail side | The 6 joints toward the tail tip (`rs-al-t1`–`t6`) | `rs-al-loose-t` | 4 s    | The same, with −6.5° per joint. Together the ring uncurls by 65°                                                                            |
| Tail-biting ring | Jaw                           | Lower jaw (`rs-al-jaw`)                            | `rs-al-gape`    | 4 s    | Drops 22° at 13 % (before the bite) and at 57 % (letting go). Shut at 0–4 %, 22–50 % and 74–100 %                                           |
| Tail-biting ring | Keep centered                 | Root (`rs-al-ring`)                                | `rs-al-shift`   | 4 s    | Moves by (3.5, 1.5) while loose, because the loosened ring is larger and off-center. Translation only: the ring is never rotated as a whole |

Between 22 % and 50 % of the cycle nothing moves: the closed ring is held still (FR-009).

## Morph design

The palette tokens are `body`, `belly`, `scale` and `eye`. There is only the wild type.

| Morph    | Body                  | Belly            | Scale (seams, lip)     | Eye       | Mono                                                            |
| -------- | --------------------- | ---------------- | ---------------------- | --------- | --------------------------------------------------------------- |
| `normal` | Straw brown `#b9894b` | Yellow `#e6c86e` | Darker brown `#7a5730` | `#2b1d12` | The body and the belly are ink; the seams and the eye are paper |

`primary` is `body` and `secondary` is `scale`.

## Project Structure

```text
src/spinners/ArmadilloLizard.tsx          # artwork, palette, CSS, component (ArmadilloLizardSpinner)
src/spinners/ArmadilloLizard.stories.tsx  # Playground, Mono, Showcase, Behaviors (no Morphs: one morph)
tests/spinners/armadilloLizard.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are not part of this branch; the integrator regenerates them after the species branches are
merged.

## Complexity Tracking

No violations.
