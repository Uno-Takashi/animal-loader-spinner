# Implementation Plan: Humboldt penguin spinner

**Branch**: `035-humboldt-penguin` (the spec directory name) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

One artwork in the spinner core's frame, seen from the side; the view follows the bird. The ground travels by keyframes with
linear segments, and a foot on the ground has keyframes at the same times, so both have the same speed whatever the view does.
Two hurdles, one travel apart, close the loop without moving anything back inside the frame.

**Constraints**: prefix `rs-hp-`; only `transform` is animated; no dependencies. Technical context:
[001-spinner-core/plan.md](../001-spinner-core/plan.md).

## Constitution Check

All six principles pass. II (biological accuracy): what is stylized or not confirmed is listed in the spec. IV (color and mono):
the scenery is left out in mono.

## Artwork design (`viewBox="0 0 100 100"`)

Everything is in a group with `translate(4 8) scale(.92)`, which leaves room for the jump; coordinates are inside it. The bird is
about 70 high and stands on y 90. The table is in drawing order, but for the parts of the head and the far flipper.

| Part          | Position                            | How it is drawn                                                                                                                                  |
| ------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Fence, path   | Rails y 62 and 73; path y 81.5–98.5 | Color only (`SCENERY`). Fence posts and the marks on the path repeat every 29                                                                    |
| Far post, bar | Post x 90; bar y 82–70              | The bar slants with the path; the bird crosses its middle, 14 above the ground                                                                   |
| Feet          | Ankles (40, 87)                     | Foot, toes and leg in one shape, before the body so that the leg ends in it. The far one is darker and set back                                  |
| Trunk         | Turns around (40, 76)               | Back with tail, white front, then over the neck: band, grey edge, five spots                                                                     |
| Neck          | Turns around (48, 41)               | Nape, throat and the edge in front of it. The band covers the joint                                                                              |
| Head          | Turns around (49.5, 27)             | Two groups that turn together: the back of the head behind the throat, the face in front, so that nothing dark parts the white C from the throat |
| Flippers      | Joined at (43.5, 49)                | One stiff shape twice, the far one behind the trunk; a pale edge parts the near one from the back                                                |
| Near post     | x 78                                | In front of the bird                                                                                                                             |

## Motion design (at 1× speed)

The timetable of "hurdle" (3.8 s). The ground travels 145, five strides of the walk; the view is slower than the bird in the air
and catches up afterwards. The numbers of feet, hip and ground were solved from it by a script, so they are not round.

| Time (s)  | Bird                                                                                                      | Travel |
| --------- | --------------------------------------------------------------------------------------------------------- | ------ |
| 0–2       | Steps of 14.5, 0.375 s each; a foot is down for 62 % of its stride. The body rises by 2 and rocks by 5°   | 77.3   |
| 2–2.3     | The near foot joins the far one; the bird looks down at the bar                                           | 85     |
| 2.3–2.74  | Leans by 34° and sinks by 3.4; the flippers settle until the landing                                      | 93.8   |
| 2.74–2.87 | The legs straighten, the feet turn on their toes and leave together                                       | 98.4   |
| 2.87–3.25 | A parabola 26 high, as two exact Bézier halves. The feet hang, then swing forward; the trunk rises to 20° | 126    |
| 3.25–3.6  | Lands on flat feet, gives way, straightens up                                                             | 138    |
| 3.6–3.8   | The near foot starts the next walk                                                                        | 145    |

| Behavior | keyframes (`rs-hp-…`)                                                                               | Period          | Description                                                                                         |
| -------- | --------------------------------------------------------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------- |
| Hurdle   | `h-g` ground, `h-n` `h-f` feet, `h-h` hop, `h-b` hip, `h-k` trunk, `h-d` neck, `h-l` `h-r` flippers | 3.8 s           | The timetable. The flippers follow the body by 0.07 s                                               |
| Waddle   | `w-g` ground, `w-n` feet; `w-b` hip, `w-k` trunk, `w-l` `w-r` flippers                              | 0.75 s; 0.375 s | The steps of "hurdle", the far foot half a stride later                                             |
| Bray     | `b-k` trunk, `b-n` neck, `b-d` head, `b-l` `b-r` flippers, `b-j` bill                               | 6 s             | Head up 8–25 %, down 82–97 %; flippers out 22–32 %, back 74–84 %; the bill opens at 35, 50 and 64 % |
| All      | `blink`                                                                                             | cycle           | Shut at 15 %                                                                                        |

## Morph design

Fifteen tokens: the scene has five colors of its own, and the juvenile changes band, border and throat but keeps the white front.
The band is `var(--rs-body)` in the adult and `var(--rs-belly)` in the juvenile.
