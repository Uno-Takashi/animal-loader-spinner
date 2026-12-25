# Implementation Plan: Ocellaris clownfish spinner

**Branch**: `059-clownfish` (the spec directory name; the git branch is `build/059-clownfish`) | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

## Summary

Draw the fish between two rows of tentacles in SVG, inside the spinner core's frame (`SpinnerFrame`). A tentacle is one chain of
three pieces, used for all of them. The rear and the tail are narrowed about their joints: a sideways sweep seen from the side. "fan"
turns the fish head down by a static rule and swaps the anemone for its edge and the eggs.

## Technical Context

Same as the spinner core ([001-spinner-core/plan.md](../001-spinner-core/plan.md)). No additional dependencies.

**Constraints**: The prefix is `rs-cl-`. Only `transform` is animated.

## Constitution Check

Principles I to VI: PASS. Both behaviors were read about in this species (II); fish, anemone and rock are ink, the details paper (IV).

## Artwork design (`viewBox="0 0 100 100"`)

The drawing order is: tentacles behind, rock, eggs and edge of the anemone, fish, tentacles in front, column.

| Part          | Position                               | How it is drawn                                                                                                  |
| ------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Trunk         | x 53–89, y 28–57                       | One shape with the snout, over the rear                                                                          |
| Rear          | x 22–56                                | Soft dorsal fin, anal fin, body and the last bar; the fins end under the corners of that bar. In it the tail fin |
| Bars          | x 47–68, 71–79, 22–31                  | White with a thin black line. The middle one covers the joint of the body. The snowflake has its own two         |
| Pectoral      | Root at (68, 47)                       | A closed leaf with a pointed root, over the bars                                                                 |
| Parting lines | Fin bases, gill cover, pectoral, snout | `halo`: paper in mono, transparent in color. The one of the gill cover lies under the first bar                  |
| Tentacle      | 6 behind, 6 in front; 3 in "fan"       | Three pieces of 9 with a pale tip, each with its seam, painted from the tip down. The left ones are mirrored     |
| Column        | x 15–86, y 82–96                       | A folded disc with hanging lobes on a stem                                                                       |
| Rock          | x 3–97, y 88–99                        | One low rock along the bottom in both behaviors                                                                  |
| Eggs          | x 39–91, y 80–97; 11 in 2 rows         | A capsule with a dark line and a dot, the eye of the embryo                                                      |

## Motion design (at 1× speed)

| Behavior | Target              | keyframes                      | Period | Description                                                                                 |
| -------- | ------------------- | ------------------------------ | ------ | ------------------------------------------------------------------------------------------- |
| Both     | Rear, tail          | `rs-cl-hind`, `-tail`          | 1 s    | Narrowed to 0.88 and 0.6 in turn                                                            |
| Both     | Tentacles           | `rs-cl-lean`, `-sway`, `-curl` | 4 s    | A wave from the root to the tip, which curls the other way. Every second one is out of step |
| Nestle   | Pectoral            | `rs-cl-pec`                    | 0.5 s  | Swings from back to down, a little narrower as it turns                                     |
| Nestle   | Fish                | `rs-cl-dip`                    | 4 s    | Down until 41 % of the time, up again from 67 %; tilts by about 6° six times                |
| Nestle   | Front tentacles     | `rs-cl-left`, `-right`         | 4 s    | Skewed away from the middle while the fish is down                                          |
| Fan      | Pectoral            | `rs-cl-fan`                    | 0.5 s  | Enlarged by 1.4; swings from along the belly to straight down                               |
| Fan      | Pectoral, its group | `rs-cl-fold`                   | 4 s    | Lays the fin back while the mouth is at the eggs                                            |
| Fan      | Fish                | `rs-cl-nip`                    | 4 s    | Rocks slightly until 50 %, mouth on the eggs at 66 % and 84 %                               |
| Fan      | Rows of eggs        | `rs-cl-egg`                    | 0.5 s  | Skewed about their feet, just after the stroke                                              |

## Morph design

Fifteen tokens, more than usual: the anemone, the rock and the eggs have colors of their own. `black` changes body and iris;
`snowflake` shows its own two bars; `naked` hides the bars, and its bar token points at the body.

## Project Structure

```text
src/fishes/clownfish.tsx              # metadata, palette, CSS, artwork, component
src/fishes/clownfish.stories.tsx      # Playground, Mono, Showcase, Behaviors, Morphs
src/stories/translations/clownfish.ts # the six further languages of the catalog
tests/fishes/clownfish.test.tsx       # the requirements that can be checked structurally
```
