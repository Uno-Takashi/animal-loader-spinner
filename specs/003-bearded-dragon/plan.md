# Implementation Plan: Central bearded dragon spinner

**Branch**: `003-bearded-dragon` (the spec directory name; the git branch is `feature/003-bearded-dragon`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a central bearded dragon seen directly from the side (head to the right), in SVG, inside the spinner
core's frame (`SpinnerFrame`). The near-side forelimb rotates as a whole around the shoulder; the part from
the elbow down is a nested segment that bends only while it passes over the top. The head, the lower jaw and
the "beard" are nested, so that the bow, the head bob, opening the mouth and inflating the "beard" are each
the motion of a separate segment. There are three behaviors (arm wave / head bob / gaping), and one cycle is 4
seconds in all of them. There are five morphs, expressed as palette differences plus one CSS rule (for Zero
alone, the rule paints the pattern on the back in the body's color so that it disappears).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform` and the color of the "beard" (`fill`). The prefix of
class names and keyframes names is `rs-bd-`. The period of every motion is a divisor of one cycle (4 seconds),
so that nothing jumps at the seam. The artwork without animation is the rest pose (the four limbs on the
ground, the head raised, the mouth closed, the "beard" pale and deflated). Signals with opposite meanings (arm
waving and head bobbing) are not written under the same behavior class.

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                      | Result |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (003). Shared behavior is left to 001 and not repeated here                                                                                                                                                                    | PASS   |
| II. Biological Accuracy           | Arm waving (submission), head bobbing (display, with a blackened, inflated "beard") and thermoregulation with the mouth open are separate behaviors. The "beard" is a pouch under the throat, not a frill. The "beard" is not inflated in thermoregulation | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                            | PASS   |
| IV. Color and Mono                | Palette tokens (body, pattern and edges, beard, black beard, eye, inside of the mouth). In mono the body and the "beard" are ink, and the pattern, the edges, the eye and the inside of the mouth are paper. Only morphs that are actually traded          | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing (the color of the "beard" stays black throughout the behavior)                                                                                                                                                           | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono videos and stills are attached, and structural tests are added                                                                                                                                                             | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, head to the right, ground at y 71)

The tail is about as long as the head and torso combined (FR-017: 48.5 from the hips to the tail tip and 51.6
from the hips to the tip of the snout, a ratio of 0.94). To fit the head, the torso and the tail into the
width of the frame (100), the head and the torso are placed in the right half of the frame and the tail uses
the left half. The artwork is wide and uses about 45 % of the height of the frame.

Drawing order (back to front): far-side limbs → tail → torso → near-side hind limb → head → near-side
forelimb.

| Part                        | Position                                                                                | How it is drawn                                                                                                                                                                   |
| --------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head (upper jaw)            | x 72.8–97, y 28.9–43.7                                                                  | A wedge that is high at the back and slopes down to the tip of the snout. Larger than the neck (the front end of the torso)                                                       |
| Eye                         | (85.3, 34.4)                                                                            | A dark circle of radius 1.8                                                                                                                                                       |
| Mouth line                  | (79.8, 43.2) → (94.6, 40.6)                                                             | A line of width 0.8 (same color as the pattern; paper in mono)                                                                                                                    |
| Lower jaw                   | Hinge at (76.3, 43.3). x 75.5–95.4, y 40–48                                             | A thin wedge in the body color. A nested segment (`rs-bd-jaw`) that carries the lower side of the inside of the mouth and the "beard" with it as it rotates                       |
| "Beard"                     | Below the lower jaw. x 74.8–92.3, y 42.9–53                                             | A zigzag of 7 downward spines. Pale by default. The center of inflation is (84.5, 44.1). It does not spread around the neck                                                       |
| Spines behind the lower jaw | x 69.7–75.9, y 34–43                                                                    | 3 backward spines                                                                                                                                                                 |
| Inside of the mouth         | In the shadow of the upper jaw and of the lower jaw                                     | 2 yellow triangles. While the mouth is closed they are hidden by the upper and lower jaws                                                                                         |
| Torso                       | A wedge rising from the hips (45.5, 58.1) to the neck (76.7, 41.8)                      | A posture with the front raised. Low, and tapering toward the back                                                                                                                |
| Flank spines                | x 50.2–72, y 60.9–70.3                                                                  | A zigzag of 7 downward spines along the lower edge of the torso                                                                                                                   |
| Pattern on the back         | 4 on the torso, 4 on the tail                                                           | Ellipses tilted along the line of the back (long radius 1.3–2.5)                                                                                                                  |
| Tail (`rs-bd-tail`)         | x 3.5–50.9, y 55.8–72.6                                                                 | A long wedge tapering toward the tip. About as long as the head and torso combined. The tip touches the ground                                                                    |
| Limbs                       | Polylines of width 4.4. The feet point forward by 4.3                                   | The 2 far-side limbs have no edge. The 2 near-side limbs have a line of width 6.1 (the pattern color; paper in mono) laid underneath as an edge                                   |
| Near-side forelimb          | Shoulder (69.7, 57.4), elbow (67.7, 64.4), wrist (69.7, 70.9), tip of the hand (74, 71) | 2 lines: the upper arm (inside `rs-bd-arm`) and the part from the elbow down (`rs-bd-fore`). The edges are drawn first and the limb afterward, so that no edge shows at the elbow |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-bd-b-<behavior>`. There is one artwork.

| Behavior | Motion                               | Target                                               | keyframes       | Period | Description                                                                                                                     |
| -------- | ------------------------------------ | ---------------------------------------------------- | --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Arm wave | Circling the forelimb                | Near-side forelimb (centered on the shoulder)        | `rs-bd-wave`    | 4 s    | 1 turn at 0–32 % and another turn at 32–64 % (in the direction back → up → forward → down). From 64 % on it stays on the ground |
| Arm wave | Bending the elbow                    | The part from the elbow down (centered on the elbow) | `rs-bd-flex`    | 4 s    | Bends 40° at the middle of each turn (16 % and 48 %) and straightens at the start and end of each turn (0, 32 and 64 %)         |
| Arm wave | Bow                                  | Head (centered on (75.9, 44.1))                      | `rs-bd-bow`     | 4 s    | Starts lowering at 68 %, stays lowered by 10° at 80–86 %, and returns at 100 % (1.28 s to lower and return)                     |
| Head bob | Bobbing the head                     | Head                                                 | `rs-bd-bob`     | 4 s    | 3 bobs each at 0–36 % and 50–86 %. Lowers by 9° and raises by 5° (one up-and-down takes 0.48 s)                                 |
| Head bob | Inflating and blackening the "beard" | "Beard"                                              | `rs-bd-flare`   | 2 s    | The color stays black. It pulses slightly at 1.15–1.2 times the width and 1.45–1.6 times the height                             |
| Gaping   | Opening the mouth                    | Lower jaw (centered on the hinge)                    | `rs-bd-gape`    | 4 s    | Opens by 27° at 8–24 %, stays open until 68 % (44 % of one cycle), and closes at 84 %                                           |
| All      | Breathing                            | Torso                                                | `rs-bd-breathe` | 2 s    | The height grows by 3 % and returns (the belly line does not move)                                                              |

- The direction of the circling is a stylization for the design that follows Animal Diversity Web's
  description that it looks as if the animal were swimming with one arm (the spec's Assumptions).
- The circling forelimb is drawn in front of the head (the limb at the side of the body is closer to the
  viewer). While it passes over the top, it overlaps the neck and the back of the lower jaw.

## Morph design

The palette tokens are `body`, `spot` (the pattern on the back, the edges of overlapping parts and the mouth
line), `beard` (the deflated "beard"), `flare` (the blackened "beard"), `eye` and `mouth` (the inside of the
mouth). Morphs are expressed as differences in `Palette.morphs`. `flare`, `eye` and `mouth` are the same in
every morph.

| Morph    | Body                   | Pattern and edges                                                                                             | Beard                | Mono                                                                                                       |
| -------- | ---------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------- |
| `normal` | Sandy `#c9a063`        | Brown `#8f6a3e`                                                                                               | Pale sandy `#dfc38c` | The body and the "beard" are ink; the pattern, the edges, the eye and the inside of the mouth are paper    |
| `hypo`   | Bright sandy `#e9c98a` | Pale brown `#c79d5e`                                                                                          | `#f2dca6`            | Same                                                                                                       |
| `red`    | Red-orange `#cf5a3a`   | Dark red `#96321f`                                                                                            | `#eab590`            | Same                                                                                                       |
| `citrus` | Yellow `#ecc531`       | Ochre `#bd8b1f`                                                                                               | `#f3df94`            | Same                                                                                                       |
| `zero`   | Silvery gray `#bdbbb8` | Gray `#8f8d8b` (edges only; the pattern on the back is made the same color as the body so that it disappears) | `#d3d1ce`            | The pattern on the back is ink too (not cut out). The edges, the eye and the inside of the mouth are paper |

Because Zero also uses the pattern token (`spot`) for the limb edges and the mouth line, the token is left
unchanged and only the pattern on the back is removed, with `.rs-bd-m-zero .rs-bd-pat{fill:var(--rs-body)}` in
the species CSS.

## Project Structure

```text
src/spinners/BeardedDragon.tsx          # metadata, palette, CSS, artwork, component (BeardedDragonSpinner)
src/spinners/BeardedDragon.stories.tsx  # Playground, Mono, Showcase, Behaviors, Morphs
tests/spinners/beardedDragon.test.tsx   # the spec requirements that can be checked structurally
```

The species registration (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts` and the species table
in the README) consists of generated files and is not committed during parallel work. The integrator
regenerates it with `pnpm run registry` after merging the branches.

## Complexity Tracking

No violations.
