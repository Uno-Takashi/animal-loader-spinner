# Implementation Plan: Horse spinner

**Branch**: `076-horse` (the spec directory name; the git branch is `build/076-horse`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the horse in SVG inside the spinner core's frame (`SpinnerFrame`), standing, with four jointed legs.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-hr-`. Only `transform` and `stroke-dashoffset` are animated.

## Constitution Check

Principles I to VI: PASS.

## Artwork design (`viewBox="0 0 100 100"`)

Order: ground, far legs, tail, trunk, near legs, rump patches, neck, shoulder patch, mane, head, grass.

| Part  | Position                        | How it is drawn                                                                                                                                                          |
| ----- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Legs  | Hip (34, 42), shoulder (60, 40) | Thigh and gaskin, or upper arm and forearm, as tapered shapes; the leg color starts above hock and knee; cannon and pastern as strokes; hoof. One drawing for both sides |
| Trunk | x 25–69, y 31–53                | One shape; hip and shoulder lie inside it: the legs do not rock with it                                                                                                  |
| Neck  | From (60, 40), 24 long          | Its base is an arc around the pivot: it can turn by 107° without a gap                                                                                                   |
| Mane  | Along the crest                 | Four locks, which hang when it stands and stream in the gallop, and a band over their roots                                                                              |
| Head  | From (74, 20), 25 long          | Drawn level, turned by 38°. Eye with a glint, nostril, mouth, forelock, blades of grass                                                                                  |
| Tail  | From (27, 37), 28 long          | Three pieces, each with a round end as wide as the next                                                                                                                  |

## Motion design (at 1× speed)

One stride takes 0.8 s, three make a cycle. The ground passes 128 units per stride.

| Behavior | Target      | keyframes                     | Period | Description                                                                                             |
| -------- | ----------- | ----------------------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| Gallop   | Hind legs   | `rs-hr-h1` to `-h4`           | 0.8 s  | On the ground for 22 %. The far one first, the near one 17 % later                                      |
| Gallop   | Forelegs    | `rs-hr-f1` to `-f4`           | 0.8 s  | On the ground for 20 %. The far one at 30 %, the near one at 49 %; from 69 % on all feet are in the air |
| Gallop   | Trunk, neck | `rs-hr-rock`, `-neck`         | 0.8 s  | 3° up over the hind feet, 3° down over the forefeet; highest in the air                                 |
| Gallop   | Tail, mane  | `rs-hr-fly`, `-wave`, `-mane` | 0.8 s  | Each piece, and each lock, later than the one before                                                    |
| Gallop   | Ground      | `rs-hr-pass`                  | 2.4 s  | At a constant speed                                                                                     |
| Graze    | Neck, head  | `rs-hr-dip`, `-nip`           | 6 s    | Six nibbles, up, three chews, down                                                                      |
| Graze    | Blades, ear | `rs-hr-bite`, `-ear`          | 6 s    | Blades appear at the mouth in the grass and shrink while it chews                                       |
| Graze    | Tuft        | `rs-hr-crop`                  | 6 s    | Shortens as the blades appear, grows back                                                               |
| Graze    | Tail        | `rs-hr-swish`, `-lash`        | 3 s    | One swish, then it hangs                                                                                |

The angles of the legs were solved from the timetable: place of the hoof, length of the bones, and a thigh and cannon that keep their angle
to each other.

Without motion the near legs stand further back than the far ones. The gallop runs 2.5 lower (`rs-hr-sink`).

## Morph design

`leg` and `shin` are the lower legs of the near and the far side: dark in the bay, white in the pinto, the body's own color in chestnut and
palomino. `patch` and `saddle` are transparent except in the pinto; there are two because mono treats them differently. The shoulder patch
stays on the trunk. Hoof, muzzle (`nose`), glint, ground and grass each have a color that no coat gives.

## Project Structure

```text
src/mammals/horse.tsx              # metadata, palette, CSS, artwork, component
src/mammals/horse.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/horse.ts  # the six further languages of the catalog
tests/mammals/horse.test.tsx       # the requirements that can be checked structurally
```
