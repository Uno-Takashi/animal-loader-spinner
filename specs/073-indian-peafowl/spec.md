# Feature Specification: Indian peafowl spinner

**Feature Branch**: `073-indian-peafowl` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                         |
| ---------------------------- | ----------------------------------------------------------------------- |
| English name / Japanese name | Indian peafowl (peacock, blue peafowl) / インドクジャク                 |
| Scientific name              | _Pavo cristatus_                                                        |
| Classification               | Aves, Galliformes, Phasianidae                                          |
| Distribution                 | The Indian subcontinent; kept and introduced in many parts of the world |
| Why chosen                   | One of the best-known birds of the world                                |

What makes this species distinctive:

- **The train**: long upper tail coverts with eyespots, not the tail. The male raises it into a fan and rattles it.
- **A blue neck, white bare skin above and below the eye, and a crest** of bare shafts with tips.
- **Another face behind**: white shafts, short gray tail feathers that hold up the fan, and red-brown wings.

## Behavior options (`behavior`)

| ID        | Name                   | Description                                                                                           | Default |
| --------- | ---------------------- | ----------------------------------------------------------------------------------------------------- | ------- |
| `display` | Train display          | The train comes up behind the bird, opens to a fan, quivers, folds and sinks again                    | ✔       |
| `turn`    | Turn with the fan open | One whole turn on the spot, past the side and the back, where the wings shake, and round to the front |         |

## Morph options (`morph`)

| ID                 | Name             | Appearance                                                           | Default |
| ------------------ | ---------------- | -------------------------------------------------------------------- | ------- |
| `normal`           | Normal           | The wild colors                                                      | ✔       |
| `white`            | White            | White all over, the eyespots barely visible                          |         |
| `pied`             | Pied             | White feathers scattered in the train, a white belly                 |         |
| `black-shouldered` | Black-shouldered | Dark wings without bars. Shown by the wings, so mostly when it turns |         |

All but the first are color forms of birds that are kept.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a peacock (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a peacock that fans his train is recognized.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light and a dark page, **When** the fan is open, **Then** bird, feathers and eyespots can be
   told apart.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the "turn" behavior in any morph, **When** the bird has its back to the viewer, **Then** it is seen to be the back
   of a peacock.

---

### Edge Cases

- At 16 pixels the eyespots blur. The fan, the blue neck, and the opening and closing must remain.
- With reduced motion both behaviors stop facing the viewer with the fan open.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the male from the front on two legs, his fan behind him. Nothing may leave the frame.
- **FR-002**: The open fan MUST be more than a half circle of single feathers, with eyespots in rows: a dark center, blue-green
  around it, copper outside.
- **FR-003**: The neck MUST be blue. The head MUST have a crest of thin shafts with tips and a dark eye between two white stripes.
- **FR-004**: In "display" the train MUST fold and sink until it hangs behind the legs, then rise as a narrow bundle and only then
  spread. Hanging down, it MUST show its dull underside without eyespots.
- **FR-005**: While the fan is open its feathers MUST quiver, and the eyespots MUST stay in place.
- **FR-006**: The wings MUST hang down beside the body while the train is up.
- **FR-007**: In "turn" front, side, back and other side MUST follow each other. Only one face of the fan may be seen at a time. The
  head MUST look ahead at both sides and come round past a view from the front. Two wings, never a third, MUST be seen.
- **FR-008**: From behind, the fan MUST show white shafts and no colored eyespots, which may show through as dark blotches, and the red-brown wings MUST shake.
- **FR-009**: The bird MUST turn by steps: a foot keeps its place until it is lifted, one foot always stands, and the toes point
  ahead.
- **FR-010**: The morphs MUST look as in the table, all with a dark eye.
- **FR-011**: Mono MUST draw bird and train in the ink color, and eyespots, white stripes and wing bars in the paper color. Paper
  lines MUST part the breast from the fan and the open feathers from each other. The white feathers and belly of `pied` are paper.
- **FR-012**: The following MUST NOT be drawn: colored eyespots on the back or the underside of the train, a fan that grows from the neck or the wings, a train
  on a female, the upright tufted crest and green neck of _Pavo muticus_.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The bird is about twice as large against its fan as in life, and the fan has 15 broad feathers instead of a great many narrow ones.
  Two eyespots on each stand for two rows of feathers with one each.
- The head is drawn in profile, as displaying birds often hold it, and the crest spread at every angle. From the front it would be a line.
- The rattling, about 26 times a second, is slowed to five. The wings shake four times a second.

## Sources

- The male raises tail and train, train-rattling at 25.6 Hz, eyespots that hardly move, wing-shaking behind the erect train, "train-shivering to
  erect and spread" the feathers: Dakin, R. et al. (2016), _PLoS ONE_ 11: e0152759,
  [doi:10.1371/journal.pone.0152759](https://doi.org/10.1371/journal.pone.0152759) (read)
- Rotations, train rattling and wing shaking counted in 151 displays, with and without females present: Gokula, V. (2015),
  _Taprobanica_ 7: 8–13, [doi:10.4038/tapro.v7i1.7502](https://doi.org/10.4038/tapro.v7i1.7502) (read)
- Colors, the crest, the eyespots, wings half open and drooped, turning around to show the back, color mutations:
  [Wikipedia, Indian peafowl](https://en.wikipedia.org/wiki/Indian_peafowl) (read)
- White birds with barely visible eyespots, pied with random white feathers:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Pavo_cristatus/) (read)
- Black-shouldered: a wing in one color instead of bars: [Wikipedia, Peafowl](https://en.wikipedia.org/wiki/Peafowl) (read)
- Raising the train: folded on the ground, arched up from its root, a bundle, then open, in about 2.5 seconds; later a whole turn:
  [Male peacock tail display at Sofia Zoo](https://commons.wikimedia.org/wiki/File:Male_peacock_tail_display_at_Sofia_Zoo_20130420_HQ.ogv),
  44 s (footage, one bird, from the side, then all around)
- Turns past side and back, drooped red-brown wings, white shafts:
  [Peacock Courtship and Mating Ritual in the Wild](https://commons.wikimedia.org/wiki/File:Peacock_Courtship_and_Mating_Ritual_in_the_Wild.webm),
  71 s (footage, Pench National Park, one male among females);
  [Peacock displaying in Sri Lanka](https://commons.wikimedia.org/wiki/File:Peacock_displaying_in_Sri_Lanka.webm), 66 s (footage, Yala
  National Park, one bird). In the first the eyespots show through the back as dark blotches

What could not be confirmed:

- **How the head turns** from one profile to the other at the end of the turn was not seen on film.
- **Raising and folding from the front** were not seen on film; both are drawn from views of the side.
- **The end of the fold** was seen in one clip only
  ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Indian_peafowl_%28Pavo_cristatus%29_displaying.webm), 61 s), of a bird with a short
  train. Its order is that of the raising, backwards.
- **The eyes of white birds**: the sources disagree (brown, or blue-gray). They are drawn dark.
- **The turn in six seconds, with a rest at front and back,** is quicker and more even than on film, where half a turn takes about 7 to 12 seconds.
- **Which feathers are white in a pied bird** differs from bird to bird; the pattern is a choice.
