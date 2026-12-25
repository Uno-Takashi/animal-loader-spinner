# Implementation Plan: Humboldt penguin spinner

**Branch**: `035-humboldt-penguin` (the spec directory name; the git branch is `feature/035-humboldt-penguin`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw a penguin from the front in SVG, inside the spinner core's frame (`SpinnerFrame`), with its head in profile. The body
hangs in two nested groups, one turning around each foot, so that the pivot changes from foot to foot while both turns are
zero. The feet are outside these groups and stay on the ground. This species also opens the group `birds`.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-hp-`. Only `transform` is animated. The artwork without animation is the rest pose of
every behavior.

## Constitution Check

| Principle                         | Check                                                                                                                                                                         | Result |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Spec-First                     | There is a per-species spec (035)                                                                                                                                             | PASS   |
| II. Biological Accuracy           | The display and the jump were read about in this species, the waddle in penguins as a family and seen in photographs of this one. What is not confirmed is listed in the spec | PASS   |
| III. A Standard Spinner (Drop-in) | The shared options work through the frame. No dependencies are added                                                                                                          | PASS   |
| IV. Color and Mono                | The dark parts are ink and close the outline; the white front, the border of the face and the bare skin are paper                                                             | PASS   |
| V. Accessibility                  | Handled by the frame. No flashing                                                                                                                                             | PASS   |
| VI. Small, Verifiable Changes     | 1 species, 1 PR. The new group comes with its first species, as FR-042 of the core asks                                                                                       | PASS   |

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: feet, flippers, dark body and neck, white front and neck, band, dots, head (lower bill, skull, border,
upper bill, bare skin, eye).

| Part          | Position                                       | How it is drawn                                                                                                                                                                                                                            |
| ------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Feet          | Under (41, 87) and (59, 87), down to y 94.5    | A short leg that reaches up behind the body, and three toes with webs between them, turned out                                                                                                                                             |
| Flippers      | Joined at (38.6, 54) and (61.4, 54), length 29 | One slim shape each, turned 26° outward at rest, behind the body, with the joint hidden by it                                                                                                                                              |
| Body          | x 31–69, y 43–87.5                             | A dark spindle, and the white front inset by about 2, so that a dark edge is left all around                                                                                                                                               |
| Neck          | y 31–54                                        | A dark shape that flares into the shoulders, with the white neck on it, down to behind the band                                                                                                                                            |
| Band and dots | y 48.6–81                                      | One shape like an upside-down U that thins out to two points; seven dots                                                                                                                                                                   |
| Head          | (50, 30), 21 × 22                              | A dark round skull. The white border is a line that starts at the front of the crown and ends just inside the edge, at the white of the neck                                                                                               |
| Bill          | To (74, 32)                                    | A stout upper bill with a hooked tip and a pale bar; a lower bill that turns around the gape, with the inside of the mouth behind the upper one. The front edge of the mouth is a hollow curve that thins out along both parts of the bill |
| Skin and eye  | Around (53, 28)                                | A pink shape from the ring of the eye to the gape; a pupil of radius 1.9 on it                                                                                                                                                             |

## Motion design (at 1× speed)

| Behavior | Target         | keyframes                           | Period | Description                                                                                                                                         |
| -------- | -------------- | ----------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Waddle   | Body           | `rs-hp-tip-r`, `rs-hp-tip-l`        | 1.25 s | Around the right foot from 0 to 9° and back in the first half, around the left foot in the second, on a sine curve: fast through the middle         |
| Waddle   | Feet           | `rs-hp-step-l`, `rs-hp-step-r`      | 1.25 s | Left from 6 % to 48 %, right from 56 % to 98 %: up by 6, turned with the body, 8 % larger                                                           |
| Waddle   | Head, flippers | `rs-hp-level`, `rs-hp-sway-l`, `-r` | 1.25 s | The head turns 5° against the body. The flippers swing between 22° and 33°, a little later than the body. Delays put the turning points in place    |
| Bray     | Neck, head     | `rs-hp-stretch`, `rs-hp-skyward`    | 6 s    | From 8 % to 27 % the neck lengthens and the head turns 92°; back from 80 % to 97 %                                                                  |
| Bray     | Flippers       | `rs-hp-spread-l`, `rs-hp-spread-r`  | 6 s    | From 23 % to 33 % out to 88°, down by 20° at each call, back at 84 %                                                                                |
| Bray     | Lower bill     | `rs-hp-call`                        | 6 s    | Opens 20° three times, at 37 %, 50 % and 63 %                                                                                                       |
| Bray     | Trunk          | `rs-hp-heave`                       | 6 s    | 3 % wider between the calls, 5 % narrower at each                                                                                                   |
| Jump     | Everything     | `rs-hp-fly`                         | 3 s    | From 49 % to 65 % (0.48 s) up by 14 and down on a parabola                                                                                          |
| Jump     | Body           | `rs-hp-crouch`                      | 3 s    | 4.5 down toward the feet before the jump; stretched by 2 while in the air; 4 down after landing. The easing lets the body leave and arrive at speed |
| Jump     | Head           | `rs-hp-look`                        | 3 s    | Turned down 12° before the jump                                                                                                                     |
| All      | Eye            | `rs-hp-blink`                       | cycle  | The pupil closes to a slit on the pink skin around 93 %                                                                                             |

## Morph design

Eight tokens. Two are more than usual: the juvenile loses the band but keeps the dots, and its neck is duller than its belly, so
neither can share a token with its neighbor. The band is `var(--rs-body)` in the adult and `var(--rs-belly)` in the
juvenile. The corner of the mouth (`gape`) has the color of the bare skin, but is
ink in mono: a bridge between the paper of the open mouth and the paper of the skin, which holds the lower bill to the head.
No morph rules in the CSS.

## Project Structure

```text
src/birds/humboldt-penguin.tsx                # metadata, palette, CSS, artwork, component
src/birds/humboldt-penguin.stories.tsx        # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/humboldt-penguin.ts  # the six further languages of the catalog
tests/birds/humboldt-penguin.test.tsx         # the requirements that can be checked structurally
```

The group: `src/core/groups.ts`, `exports` in `package.json`, `storySort` in `.storybook/preview.tsx` and the group's name in
`src/stories/messages/`. The registry is committed with this branch, because the build needs `src/birds.ts`.

## Complexity Tracking

No violations.
