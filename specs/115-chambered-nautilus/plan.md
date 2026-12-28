# Implementation Plan: Chambered nautilus spinner

**Branch**: `115-chambered-nautilus` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw one animal in SVG inside `SpinnerFrame`. Its body turns around the middle of the coil behind the shell, which hides what is drawn in.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-nt-`. `transform` is animated,
`stroke-dashoffset` for the jet and `opacity` for the specks.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

The parts in the order they are painted, before the shell is turned by 9°:

| Part            | Position                                      | How it is drawn                                                                                            |
| --------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Specks          | Two lanes, above and below, sloping by 32°    | Four dots                                                                                                  |
| Coil in the gap | From the middle (38.5, 43) up to (54.6, 32.1) | Black with a sheen; seen when the hood is down                                                             |
| Jet             | From (81, 70), three lines spreading by 28°   | One dash runs along each; it turns with the body                                                           |
| Tentacles       | In a fan from -17° to 25°, 15 long            | One piece, nine times: a tapered line in three parts, and the sheath, which stays on the head; four darker |
| Funnel          | From (73, 64), 40° down                       | A thick line with a hem                                                                                    |
| Head            | Between hood and shell                        | One shape with four lines for the sheaths                                                                  |
| Eye             | (56.5, 53), radius 6                          | A disc, the hole, the groove                                                                               |
| Hood            | From (40.6, 44) to (80, 47)                   | One shape, a light seam above and below, eight warts                                                       |
| Shell           | 65 wide, 62 high                              | A logarithmic spiral; it covers the body                                                                   |
| Flames          | From 1 to 7 o'clock, against the clock        | Seven waves that taper toward the middle                                                                   |
| Fan             | Below the middle of the coil                  | Four rays from there                                                                                       |

Tokens beyond the usual ones: `flame`, `edge` (outline of the shell), `hood`, `wart` (and the seams), `arm`, `far` (the darker tentacles), `crease`,
`dark`, `water`. `color` replaces the cream of the shell, `secondaryColor` the flames.

## Motion design (at 1× speed)

| Behavior | Target                | keyframes                 | Period | Description                                                                                   |
| -------- | --------------------- | ------------------------- | ------ | --------------------------------------------------------------------------------------------- |
| `jet`    | Water                 | `rs-nt-jet`               | 2.4 s  | Out of the funnel from 0.3 s to 1.1 s                                                         |
| `jet`    | Whole animal          | `rs-nt-surge`             | 2.4 s  | To the upper left from 0.2 s to 1.2 s, by 13 units, fastest at 0.5 s; then it falls back      |
| `jet`    | Whole animal          | `rs-nt-rock`              | 2.4 s  | +10° at 0.8 s, -8° at 1.4 s, +3° at 2 s                                                       |
| `jet`    | Eye                   | `rs-nt-look`              | 2.4 s  | The same angles the other way                                                                 |
| `jet`    | Body                  | `rs-nt-pull`              | 2.4 s  | Turned 4.5° into the shell during the jet                                                     |
| `jet`    | Tentacles             | `rs-nt-arm`, `rs-nt-bend` | 2.4 s  | Straight before the water comes; from 0.9 s they sink, tips last                              |
| `jet`    | Specks                | `rs-nt-drift`             | 2.4 s  | Pass by, 0.6 s apart, faster than the animal falls back                                       |
| `hide`   | Tentacles, funnel     | `rs-nt-draw`              | 6 s    | In from 0.4 s to 1.3 s, half out at 4.3 s, all out from 4.9 s to 5.9 s                        |
| `hide`   | Ends of the tentacles | `rs-nt-feel`              | 3 s    | Two joints, each down 13° and up 9°; the darker ones 1 s ahead                                |
| `hide`   | Body                  | `rs-nt-shut`              | 6 s    | Down 34° at 1.7 s, shut until 3.4 s, half open around 4.4 s, open at 5.3 s                    |
| `hide`   | Whole animal          | `rs-nt-sink`              | 6 s    | Moves to the middle, tips forward and swings back as the body goes in, hangs lower while shut |

The jet is slower than in life: at 16 px it is seen as a push, not as a tremble. In mono the shell is `paper`: as `ink` it was one
dark lump with the closed hood.

## Project Structure

```text
src/mollusks/chambered-nautilus.tsx            # metadata, palette, CSS, artwork, component
src/mollusks/chambered-nautilus.stories.tsx    # Playground, Mono, Showcase, Behaviors
src/stories/translations/chambered-nautilus.ts # the six further languages of the catalog
tests/mollusks/chambered-nautilus.test.tsx     # the requirements that can be checked structurally
```
