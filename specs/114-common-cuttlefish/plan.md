# Implementation Plan: Common cuttlefish spinner

**Branch**: `114-common-cuttlefish` (the spec directory name) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the cuttlefish from the side in SVG inside `SpinnerFrame`: a dark mantle on two pale fins. Lobes that turn around the center of the arc the edge
follows are the troughs of the wave; bumps on the mantle are its crests. No path changes its shape.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-cu-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Everything is drawn around (42.4, 48) at 0.88 and tilted, the head up. Drawing order: hem, fins, mantle, pattern, bands, edge of the fins with the crests, head
with its bands, eye.

| Part         | Position (before the tilt)     | How it is drawn                                                                                                                         |
| ------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Mantle       | x -33 to 27, y -19 to 15       | Two arcs of radius 46 that meet in a blunt tail                                                                                         |
| Fins         | 3.5 wide along the mantle      | A rim with two flaps at the tail and a notch between them, and three lobes for each fin; drawn twice, first with a wide stroke, the hem |
| Crests       | On the lower edge of the back  | Three bumps of the fin's color without an edge; the rim, painted again, covers their feet                                               |
| Head         | x 20 to 46, y -25 to 9         | One shape over the front of the mantle, a line between them; an eye 17.6 across, cut at the top by the lid, the pupil turned upright    |
| Arms         | From the head to (57, 36)      | One shape with three tips, notched for half its length; the raised pair behind it, each a broad base and a hooked tip                   |
| Bands        | 8 wide, from edge to edge      | Three slits, each an inner `svg` that shows a dark copy of back, head or arms; the copy moves against the slit and so stays in place    |
| Skin pattern | Upper two thirds of the mantle | A path each: three bands, eight blotches, or one square that the rim cuts off at the top                                                |

Tokens beyond the usual six: `skin` and `line` for head and arms, `fin` and `hem`, `cloud` for a band on the back (paper in mono), `dusk` on head and arms (ink in mono), and `pattern` for the skin pattern in `passing-cloud` (ink in mono, where it would hide the bands). The fins are at least 2.3:1 on white, `dusk` 2.5:1 on `#0d1117`.

## Motion design (at 1× speed)

| Behavior        | Target            | keyframes                                  | Period       | Description                                                                                                                           |
| --------------- | ----------------- | ------------------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `hover`         | Troughs           | `rs-cu-run`, `rs-cu-swell`                 | 4.8 s        | 90 degrees around the arc, tail to head; three, 1.6 s apart (0.8 to 1.7 s in the footage); each grows out of the rim and back into it |
| `passing-cloud` | Troughs           | `rs-cu-back`, `rs-cu-swell`                | 4.8 s        | The same from head to tail                                                                                                            |
| Both            | Crests, far fin   | as above, `rs-cu-arch`                     | 4.8 s        | The same turn, 15 degrees (half a wave) behind the troughs of the near fin                                                            |
| Both            | Trunk, head, arms | `rs-cu-breathe`, `rs-cu-nod`, `rs-cu-sway` | 2.4 s, 4.8 s | The mantle swells by 3 %; head and arms turn by a few degrees                                                                         |
| `hover`         | Whole animal      | `rs-cu-rise`                               | 4.8 s        | Up by 5.5 units and down again                                                                                                        |
| `passing-cloud` | Whole animal      | `rs-cu-stalk`                              | 4.8 s        | Lower in the frame, 4 units forward and back                                                                                          |
| `passing-cloud` | Slits, copies     | `rs-cu-pass`, `rs-cu-stay`                 | 4.8 s        | From behind the tail past the arms in 2.1 s, 1 s apart; then a pause                                                                  |
| `passing-cloud` | Raised arms       | `rs-cu-reach`                              | 2.4 s        | Sway from the root, the tip after it, the two arms out of step                                                                        |

## Project Structure

```text
src/mollusks/common-cuttlefish.tsx               # metadata, palette, CSS, artwork, component
src/mollusks/common-cuttlefish.stories.tsx       # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/common-cuttlefish.ts    # the six further languages of the catalog
tests/mollusks/common-cuttlefish.test.tsx        # the requirements that can be checked structurally
```
