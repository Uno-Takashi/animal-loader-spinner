# Implementation Plan: Lion spinner

**Branch**: `056-lion` (the spec directory name; the git branch is `build/056-lion`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

A lion from the side in SVG. A lower jaw turns under a fixed upper face. The legs are built from the paw upward, so that a paw
on the ground keeps exactly its speed.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies. The prefix is `rs-li-`.

## Constitution Check

All six principles hold. IV: the mouth opens in the outline, so the roar is seen in mono too. V: no flashing; the fastest
calls are 0.36 seconds apart.

## Artwork design (`viewBox="0 0 100 100"`, drawn at 0.9)

Drawing order: ground, tail, far legs, neck, trunk, near legs, mane, ruff, mouth, face, eye, ear.

| Part  | Class              | How it is drawn                                                                                           |
| ----- | ------------------ | --------------------------------------------------------------------------------------------------------- |
| Mane  | `mn`, `rf`         | Two shapes with an outline of hooked tufts: a dark outer one, and a lighter ruff that turns with the head |
| Mouth | `mo g`, `to`, `te` | One red part on the jaw, one (`g`) drawn out under the upper lip; tongue; a white canine above and below  |
| Eye   | `y`                | A dark almond with an amber iris; a lid in the body color with a dark lower edge comes down over it       |
| Legs  | `r m s h`, `p e a` | Hind: paw, metatarsus, shank, thigh. Fore: paw, forearm, upper arm. The far pair is the same, darker      |
| Thigh | `cr`               | Its crease is a line on the trunk, in the color of the far legs: not seen in mono                         |
| Tail  | `t0 t u`           | Seven short strokes, each turned at the end of the one before, and the tuft                               |
| Neck  | `c`                | Only shown in the female; the mane covers its place in the males                                          |

## Motion design (at 1× speed)

| Behavior | Target               | Period | Description                                                                                                                       |
| -------- | -------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Roar     | Jaw, head, neck, eye | 6 s    | Moan at 10–14 %; full roars at 25–37 % and 50–62 % with the jaw at 43–48° and the eyes closed; grunts at 72, 78 and 84 % with 22° |
| Roar     | Trunk, outer mane    | 6 s    | The belly fills before a roar and is drawn in during it; the mane follows the head a little later                                 |
| Walk     | Legs                 | 2 s    | Near hind lands at 0 %, near fore at 22 %, the far side half a stride later. A paw is on the ground for 66 % of the stride        |
| Walk     | Ground               | 2 s    | One length of the dash pattern (38) per stride, the speed of the paws                                                             |
| Walk     | Trunk, neck          | 1 s    | The body rises and sinks by 1, and the lowered head nods 3° with each forefoot                                                    |
| Yawn     | Jaw, head, eye       | 5 s    | The head goes back 31° and the jaw to 65° at 46–58 %, the eyes are closed from 40 to 70 %                                         |
| All      | Tail                 | cycle  | A slow sway from the root, and the tip curls                                                                                      |

## Morph design

Fourteen tokens, more than usual: two shades of mane, the four parts of the open mouth, and an edge that only mono uses. `female`
hides mane, ruff and strands, shows the neck and sets the ear lower.

## Project Structure

```text
src/mammals/lion.tsx             # metadata, palette, CSS, artwork, component
src/mammals/lion.stories.tsx     # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/lion.ts # the six further languages of the catalog
tests/mammals/lion.test.tsx      # the requirements that can be checked structurally
```

## Complexity Tracking

No violations.
