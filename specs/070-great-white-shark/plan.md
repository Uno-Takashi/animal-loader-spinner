# Implementation Plan: Great white shark spinner

**Branch**: `070-great-white-shark` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the shark in SVG inside `SpinnerFrame`. The body is one smooth outline cut
across into five pieces. A shark beats its tail towards the viewer and away, so a piece is not turned but narrowed, and carries along what
is behind it.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is
`rs-ws-`. Only `transform` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Coordinates from a point in the trunk, the nose at x 42. Drawing order: specks, surface (mono), far pectoral fin, dorsal fin, rear pieces from the front to
the tail, trunk, head, near pectoral fin, water (color).

| Part             | Position            | How it is drawn                                                                                                                     |
| ---------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Body             | x −37 to 42         | Head, trunk and three rear pieces of one curve; each runs on, narrower, under the next, and all cuts are vertical                   |
| Belly            | Below a wavy border | One part on every piece, a little inside the gray, so that a gray rim holds it on a white page                                      |
| Head             | x 11 to 42          | Eye with a glint, mouth with three teeth, five gill slits                                                                           |
| Fins             |                     | The dorsal fin lies under the trunk and the first rear piece; pelvic, second dorsal and anal fins belong to the piece they stand on |
| Tail fin         | x −51 to −34        | A crescent with the keel over its base                                                                                              |
| Water, `spy-hop` | From y 36 down      | A wavy line, and a veil over the shark; mono has only the line, behind the shark, with a gap in paper that moves with the shark     |
| Specks           | Five rows           | Short dashes; color only: in mono they would look like bumps on the outline                                                         |

Eleven tokens: gray, white, two tones for the near and far fins, the lines, mouth, teeth, eye, glint and water, and `edge`, which is
transparent in color and in mono parts the near pectoral fin from the body, and the body from the surface.

## Motion design (at 1× speed)

The percentages are in the CSS. One piece is moved by `scaleX` and `skewY` around the cut in front of it: vertical lines stay vertical,
so the outline has neither gaps nor steps.

| Behavior     | Target         | keyframes                    | Period | Description                                                                            |
| ------------ | -------------- | ---------------------------- | ------ | -------------------------------------------------------------------------------------- |
| `swim-glide` | Animal         | `rs-ws-rise`, `rs-ws-pitch`  | 6 s    | Up with the nose up, over the top, down with the nose down                             |
| `swim-glide` | Head           | `rs-ws-yaw`                  | 6 s    | Swings a little with each beat                                                         |
| `swim-glide` | Rear, tail fin | `rs-ws-bend`, `rs-ws-tail`   | 6 s    | Three beats on the way up, then still; each piece a little later than the one in front |
| `swim-glide` | Pectoral fins  | `rs-ws-plane`                | 6 s    | Laid back a little on the way down                                                     |
| `swim-glide` | Specks         | `rs-ws-pass`, `rs-ws-sink`   | 6 s    | Pass to the left, down while the shark rises and up while it sinks                     |
| `spy-hop`    | Animal         | `rs-ws-peek`                 | 5 s    | From a slant under the surface to steep with the head out; bobs once; back             |
| `spy-hop`    | Head           | `rs-ws-look`                 | 5 s    | To one side and the other while it is out                                              |
| `spy-hop`    | Rear, tail fin | `rs-ws-tread`, `rs-ws-scull` | 2.5 s  | Slow beats that hold it up                                                             |
| `spy-hop`    | Pectoral fins  | `rs-ws-brace`                | 2.5 s  | Back and forth                                                                         |
| `spy-hop`    | Surface        | `rs-ws-sway`                 | 5 s    | To and fro                                                                             |

## Project Structure

```text
src/fishes/great-white-shark.tsx         # metadata, palette, CSS, artwork, component
src/fishes/great-white-shark.stories.tsx # Playground, Mono, Showcase, Behaviors
src/stories/translations/great-white-shark.ts # the six further languages of the catalog
tests/fishes/great-white-shark.test.tsx  # the requirements that can be checked structurally
```
