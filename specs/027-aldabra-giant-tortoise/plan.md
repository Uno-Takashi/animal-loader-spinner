# Implementation Plan: Aldabra giant tortoise spinner

**Branch**: `027-aldabra-giant-tortoise` (the spec directory name; the git branch is `feature/027-aldabra-giant-tortoise`) | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Draw an Aldabra giant tortoise seen from the side (head on the right), in SVG, inside the spinner core's frame
(`SpinnerFrame`). The shell is one rigid shape drawn on top of the tail, the legs and the neck. Each leg is a
column that rotates about a hip hidden under the shell. The neck is a line that starts at the front opening
of the shell; it swings about the opening and is scaled along its own length, and the head slides with its
end. There are three behaviors (walk with the shell held high / stretch the neck up / withdraw the head) and
one morph (the wild type).

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional
dependencies.

**Constraints**: Motion uses only the CSS `transform`. The prefix of class names and keyframes names is
`rs-ag-`. The period of every motion is a divisor of that behavior's cycle (walk 4 seconds; neck stretch and
head withdrawal 6 seconds), so that nothing jumps at the seam. There is no rule without a behavior class that
moves anything. The artwork without animation is the rest pose (standing on four vertical legs, head out,
neck held forward and 30° above the horizontal). The only thing that is ever scaled is the neck line; nothing
is scaled on the shell, and `opacity` is not used anywhere (the shell is rigid and opaque).

## Constitution Check

| Principle                         | Check                                                                                                                                                                                                                                                                                                                                 | Result |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (027). Shared behavior is left to 001 and not repeated here                                                                                                                                                                                                                                               | PASS   |
| II. Biological Accuracy           | Walking with the carapace high on vertically extended legs, extending the neck fully to browse and withdrawing the head are behaviors recorded for this species (sources in the spec). The shell is plain and domed; no saddle shape, webbing, thigh spurs or props. The finch response, which could not be confirmed, is not offered | PASS   |
| III. A Standard Spinner (Drop-in) | Using the frame is enough for the shared options to work as they are. No dependencies are added                                                                                                                                                                                                                                       | PASS   |
| IV. Color and Mono                | Palette tokens (shell, seam, skin, far, gap, eye). In mono the shell and the skin are ink, and the seams, the eye, the toenails and the edge of the near legs are paper. Only the wild type                                                                                                                                           | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                                                                                                                                                                                                                                     | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. Color and mono stills are captured, and structural tests are added                                                                                                                                                                                                                                                   | PASS   |

## Artwork design (`viewBox="0 0 100 100"`, side view, head on the right)

Drawing order (bottom to top): tail → far legs → neck and head → near legs → shell → seams.

| Part  | Position                                                               | How it is drawn                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell | x 7–74.5, y 21–66                                                      | One closed path: a high dome (top at (40, 21)) with descending sides, a flat underside at y 66 (the plastron), and a front rim at (74.5, 52.5) that is not raised. The front lower corner is cut back from the rim to (66, 66): the front opening. Drawn on top of everything else                                                                                                                                                                                                                   |
| Seams | On the shell                                                           | Unfilled lines of width 1 in the seam color: the lower edge of the carapace, the inner edge of the marginal row with 10 seams (11 marginal scutes), an arc under the vertebral row with 4 seams (5 vertebral scutes), and 3 seams between them (4 costal scutes). No fills                                                                                                                                                                                                                           |
| Legs  | Hips at y 56 (hidden), feet at y 84                                    | Four rounded rectangles of width 10 (columns). Near fore x 66, near hind x 20; the far legs stand 8 inward of them (far fore x 58, far hind x 28) and show from behind the near legs. Far legs in the darker `far` color. Each near leg has a wider rectangle (12.4) underneath in the `gap` color (in color it refers to the skin token, so it is the skin color whatever that is; paper in mono). 3 short toenail marks at the front of each foot. The underside of the shell is 18 above the feet |
| Neck  | From the front opening (72.5, 58.5), 30° above the horizontal, 16 long | A line of width 8.5 with round caps, in the skin color, drawn in a coordinate system whose origin is the opening and whose +x runs along the neck (`M-3 0H16`)                                                                                                                                                                                                                                                                                                                                       |
| Head  | At the end of the neck; about 14 long and 11 high                      | A small rounded wedge pointing right (level in the rest pose), a round eye and a short mouth line                                                                                                                                                                                                                                                                                                                                                                                                    |
| Tail  | x 6–13, y 58–68                                                        | A short triangle; only its tip shows below the rear of the shell                                                                                                                                                                                                                                                                                                                                                                                                                                     |

## Motion design (at 1× speed)

The behavior is switched by rules under the SVG class `rs-ag-b-<behavior>`. There is one artwork.

| Behavior     | Motion | Target                                    | keyframes      | Period | Description                                                                                                                                                                                                                                                                                               |
| ------------ | ------ | ----------------------------------------- | -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Walk         | Step   | The 4 legs (`rs-ag-leg`)                  | `rs-ag-step`   | 4 s    | Rotates about the hip from −13° (foot forward) to +13° (foot back) at constant speed over 75 % of the cycle (on the ground), then lifts 3 and returns forward over 25 %. Touchdown phases: left (far) fore 0, right (near) hind 0.1, right (near) fore 0.5, left (far) hind 0.6, set with negative delays |
| Walk         | Pitch  | Shell, neck, head and tail (`rs-ag-body`) | `rs-ag-rock`   | 4 s    | Rotates ±1.2° about the middle of the shell. The feet stay where they are                                                                                                                                                                                                                                 |
| Neck stretch | Raise  | Neck (`rs-ag-neck`)                       | `rs-ag-raise`  | 6 s    | Rotates about the front opening to −35° (65° above the horizontal) between 8 and 38 %, holds until 74 %, returns by 94 %                                                                                                                                                                                  |
| Neck stretch | Extend | Neck line (`rs-ag-line`)                  | `rs-ag-extend` | 6 s    | Scales along the neck to 2.1× over the same times, and to 2.25× at 47 % and 65 % (the two further reaches)                                                                                                                                                                                                |
| Neck stretch | Slide  | Head (`rs-ag-reach`)                      | `rs-ag-slide`  | 6 s    | Moves the head along the neck by what the line gains (17.6, and 20 at the two reaches), so that it stays on the end of the neck                                                                                                                                                                           |
| Neck stretch | Tilt   | Head (`rs-ag-head`)                       | `rs-ag-tilt`   | 6 s    | The head levels off by 14° as the neck rises and tips up again at the two reaches                                                                                                                                                                                                                         |
| Withdraw     | Duck   | Neck (`rs-ag-neck`)                       | `rs-ag-duck`   | 6 s    | Drops the neck to level with the opening (+30°) between 6 and 8.5 %, keeps it level until 52 %, raises it again by 72 %                                                                                                                                                                                   |
| Withdraw     | Shrink | Neck line (`rs-ag-line`)                  | `rs-ag-shrink` | 6 s    | Scales the line to 0.25× at 8.5 % and to nothing from 11 to 52 %, back to full length by 72 %                                                                                                                                                                                                             |
| Withdraw     | Pull   | Head (`rs-ag-reach`)                      | `rs-ag-pull`   | 6 s    | Slides the head back along the neck: 12 at 8.5 %, 30 (fully under the shell) from 11 to 24 %, 17 (snout and eye out) from 40 to 52 %, 0 from 72 %                                                                                                                                                         |
| Withdraw     | Level  | Head (`rs-ag-head`)                       | `rs-ag-level`  | 6 s    | Counter-rotates the head (−30°) while the neck is level, so that the head stays level                                                                                                                                                                                                                     |

Going in takes 5 % of the cycle (0.3 s) and coming out 48 % (2.9 s); the head is fully hidden for 13 %.

## Morph design

The palette tokens are `shell`, `seam`, `skin`, `far`, `gap` and `eye`. There is one morph, so `Palette.morphs`
is not used.

`color` replaces `shell` (the primary token) and `secondaryColor` replaces `skin` (the secondary token). In
color, the value of `gap` is not a color of its own but a reference to the skin token (`var(--rs-skin)`; both
custom properties are set on the same outer element, so the reference resolves there). The edge of the near
legs therefore follows a skin color given through `secondaryColor`, and no rim in the default gray is left
around the recolored legs (FR-012). `far` stays a color of its own and does not follow `secondaryColor`.

| Morph    | Shell                | Seams, toenails      | Skin           | Far legs              | Edge of the near legs             | Eye       | Mono                                                            |
| -------- | -------------------- | -------------------- | -------------- | --------------------- | --------------------------------- | --------- | --------------------------------------------------------------- |
| `normal` | Gray-brown `#7a6e60` | Dark brown `#55493f` | Gray `#8f897f` | Darker gray `#736d64` | The skin token (`var(--rs-skin)`) | `#211c17` | Shell, skin and far legs are ink; seams, edge and eye are paper |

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
