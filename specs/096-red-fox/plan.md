# Implementation Plan: Red fox spinner

**Branch**: `096-red-fox` (the spec directory name) | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the fox from the side in SVG inside `SpinnerFrame`, as one jointed figure that an inner `svg` cuts off at the surface of the snow. A second drawing
shows it asleep.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). The prefix is `rs-fx-`.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Everything in the inner `svg` ends at y = 82; the line of the surface closes the cut. The figure is drawn twice: first in the color of the rim, then in
its own.

| Part      | Pivot                                                          | How it is drawn                                                                                                                |
| --------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Trunk     | (40, 60), (49, 60), (58, 60)                                   | Three pieces with round caps; the two joints bend alike. The band of the back lies on the first two, equally deep at the joint |
| Shoulders | (65, 63)                                                       | A patch over neck and trunk that meets the band, and the upper foreleg                                                         |
| Neck      | (67, 58)                                                       | Pale throat in front                                                                                                           |
| Head      | (73, 58)                                                       | Muzzle with a pale cheek, amber eye without a rim, the far ear from behind, the near one from the front                        |
| Brush     | (36, 57), (27, 57), (18, 57)                                   | Three pieces, the last with a jagged white tip                                                                                 |
| Legs      | Hip (40, 60), knee (40, 71); shoulder (65, 63), elbow (65, 71) | Two pieces each, the paw at a fixed, open angle that suits the leap. The far legs are moved forward by 8 and 6                 |
| Snow      |                                                                | An area (color only), the line, and flecks from the place of entry                                                             |
| Nap       |                                                                | Body, face from half a drawing and its mirror image, brush across the front                                                    |

The figure is enlarged by 1.05 as a group. In mono an outline of ink narrows the cheek, so that the head holds together at 32 px.

Thirteen color tokens, as cross and silver color back, brush, face with shoulders, and cheeks each differently: coat (body, saddle, brush,
face, white, tip, dark, far), eye, lines (line, edge) and snow (snow, crust).

## Motion design

| Behavior  | Target       | Period | Content                                                                                                                             |
| --------- | ------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `mousing` | Whole figure | 6 s    | Listens (1.75 s), crouches, rears, leaps (0.8 s), stands with its head in the snow (1.1 s), backs out, listens again                |
| `mousing` | Head, ears   | 6 s    | The head goes down, the near ear turns, the head comes up a little, the far ear turns 0.5 s after the near one; then both are still |
| `mousing` | Trunk        | 6 s    | Straight at the take-off, arched at the top and while the head is in the snow                                                       |
| `mousing` | Brush        | 6 s    | Trails behind at the take-off, whips up at the entry, falls and sweeps twice; its end follows its root                              |
| `mousing` | Forelegs     | 6 s    | Both alike: in the air they fold, then reach down                                                                                   |
| `mousing` | Hind legs    | 6 s    | Near and far have their own keyframes: they land apart and step back one after the other                                            |
| `mousing` | Flecks       | 6 s    | Fly up and fall, once at the entry and once as the head comes out                                                                   |
| `sleep`   | Body, head   | 3 s    | A breath: the body rises from the ground, the head a little with it                                                                 |
| `sleep`   | Ears         | 6 s    | One twitch each, 2.4 s apart                                                                                                        |

In the air the hip follows a parabola. The angles of a leg are solved for a paw that keeps its place while it stands. The poses between are interpolated without overshoot, and the keyframes are the fewest that stay within a few degrees. The
pose at 0 s is the pose at rest, so most keyframes leave out both ends.

The soles stand 3 below the surface, so no toes are drawn.

## Project Structure

```text
src/mammals/red-fox.tsx              # metadata, palette, CSS, artwork, component
src/mammals/red-fox.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/red-fox.ts  # the six further languages of the catalog
tests/mammals/red-fox.test.tsx       # the requirements that can be checked structurally
```
