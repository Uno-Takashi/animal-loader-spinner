# Implementation Plan: Aldabra giant tortoise spinner

**Branch**: `027-aldabra-giant-tortoise` (the spec directory name; the git branch is `feature/027-aldabra-giant-tortoise`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an Aldabra giant tortoise seen from the side (head on the right), in SVG, inside the spinner core's frame
(`SpinnerFrame`). The shell is one rigid shape drawn on top of the tail, the legs and the neck. Each leg is a
column that rotates about a hip hidden under the shell; the neck is three nested groups (swing at the base,
slide along its own length, tilt of the head). There are three behaviors (walk with the shell held high /
stretch the neck up / withdraw the head) and one morph (the wild type).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-ag-`. The period of every motion is a divisor of that behavior's cycle (walk 4 seconds; neck stretch and
head withdrawal 6 seconds), so that nothing jumps at the seam. There is no rule without a behavior class that
moves anything. The artwork without animation is the rest pose (standing on four vertical legs, head out,
neck held forward). No `scale` and no `opacity` anywhere (the shell is rigid and opaque).

## Constitution Check

| Principle | Check | Result |
| --- | --- | --- |
| I. Spec-First | There is a per-species spec (027). Shared behavior is left to 001 and not repeated here | PASS |
| II. Biological Accuracy | Walking with the carapace high on vertically extended legs, extending the neck fully to browse and withdrawing the head are behaviors recorded for this species (sources in the spec). The shell is plain and domed; no saddle shape, webbing, thigh spurs or props. The finch response, which could not be confirmed, is not offered | PASS |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added | PASS |
| IV. Color and Mono | Palette tokens (shell, seam, skin, far, gap, eye). In mono the shell and the skin are ink, and the seams, the eye, the toenails and the edge of the near legs are paper. Only the wild type | PASS |
| V. Accessibility | Handled by the frame. No flashing | PASS |
| VI. Small, Verifiable Changes | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added | PASS |

## Artwork design (`viewBox="0 0 100 100"`, side view, head on the right)

Drawing order (bottom to top): tail → far legs → neck and head → near legs → shell → seams.

| Part | Position | How it is drawn |
| --- | --- | --- |
| Shell | x 7–74.5, y 21–66 | One closed path: a high dome (top at y 21) with descending sides, a flat underside at y 66 (the plastron) and a front rim that is not raised. Drawn on top of everything else |
| Seams | On the shell | Lines of width 1 in the seam color: the lower edge of the carapace, the inner edge of the marginal row with 10 ticks (11 marginal scutes), an arc under the vertebral row with 4 ticks (5 vertebral scutes), and 3 lines between them (4 costal scutes). No fills |
| Legs | Hips at y 56 (hidden), feet at y 84 | Four rounded rectangles of width 10 (columns). Near fore x 66, near hind x 20, far fore x 56, far hind x 30. Far legs in the darker `far` color. Each near leg has a slightly wider rectangle underneath in the `gap` color (the skin color in color, paper in mono). 3 short toenail marks at the front of each foot. The underside of the shell is 18 above the feet |
| Neck | From (66, 57.4) under the shell to (88, 47.4) | A line of width 7.5 with round caps, in the skin color. About 20 of it shows in front of the shell |
| Head | x 84.5–97.5, y 39–50 | A small rounded wedge pointing right, a round eye and a short mouth line |
| Tail | x 6–13, y 58–68 | A short triangle; only its tip shows below the rear of the shell |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-ag-b-<behavior>`. There is one artwork.

| Behavior | Motion | Target | keyframes | Period | Description |
| --- | --- | --- | --- | --- | --- |
| Walk | Step | The 4 legs (`rs-ag-leg`) | `rs-ag-step` | 4 s | Rotates about the hip from −11° (foot forward) to +11° (foot back) at constant speed over 75 % of the cycle (on the ground), then lifts 3 and returns forward over 25 %. Touchdown phases: left (far) fore 0, right (near) hind 0.1, right (near) fore 0.5, left (far) hind 0.6, set with negative delays |
| Walk | Pitch | Shell, neck, head and tail (`rs-ag-body`) | `rs-ag-rock` | 4 s | Rotates ±1.2° about the middle of the shell |
| Neck stretch | Raise | Neck (`rs-ag-neck`) | `rs-ag-raise` | 6 s | Rotates about the base of the neck (70, 56) to −38° between 8 and 38 %, holds until 74 %, returns by 94 % |
| Neck stretch | Extend | Inner neck group (`rs-ag-reach`) | `rs-ag-extend` | 6 s | Slides 8 out along the neck over the same times (more neck comes out from under the shell) |
| Neck stretch | Reach | Head (`rs-ag-head`) | `rs-ag-tilt` | 6 s | The head levels off by 14° as the neck rises and tips up again twice during the hold |
| Withdraw | Pull | Inner neck group (`rs-ag-reach`) | `rs-ag-pull` | 6 s | Out until 6 %, fully in (29 back along the neck) by 11 %, hidden until 24 %, halfway out at 40–52 %, fully out from 72 % |

## Morph design

The palette tokens are `shell`, `seam`, `skin`, `far`, `gap` and `eye`. There is one morph, so `Palette.morphs`
is not used.

| Morph | Shell | Seams, toenails | Skin | Far legs | Edge of the near legs | Eye | Mono |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `normal` | Gray-brown `#7a6e60` | Dark brown `#4a4037` | Gray `#9a948a` | Darker gray `#7d776e` | Same as the skin `#9a948a` | `#211c17` | Shell, skin and far legs are ink; seams, edge and eye are paper |

## Project Structure

```text
src/spinners/AldabraGiantTortoise.tsx          # artwork, palette, CSS, component (AldabraGiantTortoiseSpinner)
src/spinners/AldabraGiantTortoise.stories.tsx  # Playground, Mono, Showcase, Behaviors
tests/spinners/aldabraGiantTortoise.test.tsx   # the spec requirements that can be checked structurally
```

The generated files (`src/species.ts`, `src/spinners/registry.ts`, `src/index.ts`, the species table in
`README.md`) are regenerated by the integrator after this branch is merged; they are not part of this change.

## Complexity Tracking

No violations.
