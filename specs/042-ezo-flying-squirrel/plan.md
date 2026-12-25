# Implementation Plan: Ezo flying squirrel spinner

**Branch**: `042-ezo-flying-squirrel` (the spec directory name; the git branch is `feature/042-ezo-flying-squirrel`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the animal from the front in SVG, inside the spinner core's frame (`SpinnerFrame`), in three pictures: spread in flight, on a branch, and
in the hole of a trunk. The head is one drawing, used in all three. A static rule per behavior shows one picture.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-ef-`. Only `transform` and `opacity` are animated; no part of the animal fades. The artwork without animation is
the rest pose of each behavior.

## Constitution Check

| Principle                         | Check                                                                                                                | Result |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (042)                                                                                    | PASS   |
| II. Biological Accuracy           | The glide was read about in papers on this subspecies. What sources disagree on or is stylized is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                 | PASS   |
| IV. Color and Mono                | The body, the membrane and the limbs are ink; the eyes, the lines and the hole are paper                             | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                    | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR                                                                                                      | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

White fur gets its outline from the color of the back: the membrane is a white shape with a thick stroke, and the light part of the face lies
inside a larger head.

| Part                | Position                                                          | How it is drawn                                                                                                                                                                                                                                                                                                |
| ------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Head                | (50, 28), 38 × 31                                                 | Two round ears, the head, the light lower face, eyes of 10 × 11 with a glint, whiskers, nose, mouth with the open mouth under it. Placed by a group in each picture                                                                                                                                            |
| Flight: membrane    | Hands at y 26, corner at x 5, feet at (20, 68), base of tail y 76 | One half with a stroke of 3, mirrored. The stroke is open at the middle line                                                                                                                                                                                                                                   |
| Flight: limbs       | From (42, 40) to (20, 31), from (44, 64) to (23, 66)              | Strokes in the color of the belly on the darker membrane, over the digits: 4 in front, 5 behind                                                                                                                                                                                                                |
| Flight: torso, tail | (50, 53), 28 × 42; tail to y 99                                   | An ellipse over the seam of the halves; a flat shape with a rib. The picture is drawn at 0.95 so that the sway stays in the frame                                                                                                                                                                              |
| Branch: body        | (50, 63), 56 × 50, on a branch at y 84–93                         | A ball with a light belly, a fold along each flank (the folded membrane), five toes on the branch, the tail up along the back                                                                                                                                                                                  |
| Branch: arms, food  | From the shoulders to (42, 55) and (58, 55); catkin y 40–66       | Strokes with an elbow; four fingers on each side of the catkin                                                                                                                                                                                                                                                 |
| Hole                | (50, 47), radius 29, in a trunk x 10–90                           | Dark disc, the body, the hands, the head, the trunk with the hole cut out over them, a ring, and the same hands once more over the trunk. The edge below the hands is for mono. The two pairs always lie exactly on each other, and the one in front is hidden only while the hands are wholly inside the hole |

## Motion design (at 1× speed)

| Behavior | Target             | keyframes                    | Period | Description                                                                                                                                                                                                                                       |
| -------- | ------------------ | ---------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Glide    | Whole animal       | `rs-ef-sway`, `rs-ef-bob`    | 4, 2 s | 9° and 3.5 to each side, starting level (delay −1 s); lowest in the middle of the swing                                                                                                                                                           |
| Glide    | Halves of membrane | `rs-ef-trim`                 | 4 s    | 1.03 wide when level, 0.93 on the side that is down; the right half runs half a cycle apart                                                                                                                                                       |
| Glide    | Head, tail         | `rs-ef-level`, `rs-ef-steer` | 4 s    | The head turns back 6°; the tail turns 11° against the body, 0.3 s later                                                                                                                                                                          |
| Nibble   | Arms and catkin    | `rs-ef-bite`, `rs-ef-turn`   | 3 s    | Five bites in the first half, each from 2.4 below up to the mouth, then 5 down from 58 % to 88 %; the catkin tips from −8° to 10° and back, about a point near its tip, so that the tip stays at the mouth                                        |
| Nibble   | Mouth              | `rs-ef-chew`                 | 3 s    | Opens just before the catkin arrives and closes as it leaves, five times; three small openings in the pause. Closed (scale 0) at rest and in the other behaviors                                                                                  |
| Nibble   | Head               | `rs-ef-nod`                  | 3 s    | Meets every bite by 1, and tilts by 5° in the pause                                                                                                                                                                                               |
| Peek out | Face               | `rs-ef-look`, `rs-ef-tilt`   | 5 s    | The face shifts 2.6 on the head, and the head turns 5°: one side 17–28 %, the other 37–48 %                                                                                                                                                       |
| Peek out | Head, body         | `rs-ef-out`, `rs-ef-tuck`    | 5 s    | From 62 % to 70 % the head sinks by 33 at 0.9 of its size, until only the ears and the crown are over the rim; from 80 % to 85 % the eyes and the nose look over it; up at 91 %. The body sinks by 18 only, so that nothing shows below the trunk |
| Peek out | Hands              | `rs-ef-grip`, `rs-ef-over`   | 5 s    | From 57 % to 62 % they are lifted off the rim into the hole, the fingers drawn in, then go down behind the rim by 68 %; back the same way from 88 %, on the rim at 99 %. `over` hides the copy in front of the trunk from 62 % to 94 %            |
| All      | Eyes               | `rs-ef-blink`, `rs-ef-glint` | cycle  | Closed at 60 % for a moment; the glint is gone before the eye is flat                                                                                                                                                                             |

## Morph design

More tokens than usual, because the branch, the trunk, the hole and the food need colors of their own, and because the belly of the
sitting animal is cut out in mono while that of the gliding one is not. The summer coat sets six of them; no morph rules in the CSS.

## Project Structure

```text
src/mammals/ezo-flying-squirrel.tsx              # metadata, palette, CSS, artwork, component
src/mammals/ezo-flying-squirrel.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/ezo-flying-squirrel.ts  # the six further languages of the catalog
tests/mammals/ezo-flying-squirrel.test.tsx       # the requirements that can be checked structurally
```

The registry and the changelog are written by the integrator.

## Complexity Tracking

No violations.
