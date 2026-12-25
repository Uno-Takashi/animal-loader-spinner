# Feature Specification: Seven-spot ladybird spinner

**Feature Branch**: `064-seven-spot-ladybird` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are
major in the world, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| English name / Japanese name | Seven-spot ladybird (seven-spotted ladybug) / ナナホシテントウ                       |
| Scientific name              | _Coccinella septempunctata_                                                          |
| Classification               | Insecta, Coleoptera, Coccinellidae                                                   |
| Distribution                 | Europe, most of Asia and North Africa; introduced to North America and South Africa  |
| Why chosen                   | The ladybird of picture books on several continents, known by its red back and spots |

What makes this species distinctive:

- **Seven black spots on a red dome**: three on each wing case, and one that the two share behind the pronotum.
- **Black head and pronotum with white patches**, on six short black legs.
- **It climbs, and flies off from the top**, unlike the rhinoceros beetle
  ([034](../034-rhinoceros-beetle/spec.md)), which is seen in profile and does not fly.
- **Wings folded like paper**: the hindwings open in a moment, and are folded away under wing cases that closed first.

## Behavior options (`behavior`)

| ID         | Name     | Description                                                                                                                              | Default |
| ---------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `take-off` | Take off | Climbs toward the tip of a leaf, opens the wing cases, unfolds the hindwings, flies one round and lands; the wings are folded away again | ✔       |
| `walk`     | Walk     | Walks round on the leaf with closed wings, three legs at a time                                                                          |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                      | Default |
| -------- | ------ | --------------------------------------------------------------- | ------- |
| `normal` | Normal | Red wing cases with seven black spots; black and white in front | ✔       |

Only one: fused spots and dark forms are rare in this species.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a ladybird that takes off (Priority: P1)

1. **Given** the default spinner at 64 pixels, **When** one cycle is watched with the text covered, **Then** a person names
   a ladybird that opens its wings, flies a round and comes back.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

1. **Given** mono, **When** the wings are spread, **Then** wing cases, hindwings and abdomen can be told apart.

### User Story 3 - Choose a behavior (Priority: P3)

1. **Given** "walk", **When** one cycle is watched, **Then** the ladybird has gone once round the leaf, as calm as a
   spinner that is seen for long should be.

### Edge Cases

- At 16 pixels the veins, bands and white patches are lost. The red dome with its dark head on green, and the spread wings,
  must remain.
- With reduced motion both behaviors stop with closed wings and all feet on the leaf: "take-off" facing the tip, "walk" on
  the way round.
- The dark head and legs would vanish on a dark page: a gray rim surrounds the head, and the legs are seen on the leaf.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST show the animal from above, on a leaf.
- **FR-002**: Each wing case MUST carry three black spots, and a seventh spot MUST lie across the seam at its front end.
- **FR-003**: The pronotum MUST be dark with a white patch in each front corner. The head MUST be narrower than the
  pronotum, and this narrower than the back. The two antennae MUST be short.
- **FR-004**: There MUST be six short dark legs, three on each side.
- **FR-005**: In "take-off" it MUST climb toward the tip with closed wings, three legs standing while the other three
  step. A foot that stands MUST NOT slide.
- **FR-006**: The order MUST be: the wing cases open, the hindwings unfold, it leaves the leaf, it lands, the wing cases
  close, the hindwings are folded away. Between the last two the tips of the hindwings MUST stick out behind the wing cases.
- **FR-007**: In flight the hindwings MUST beat together, while the wing cases MUST be held open. It MUST fly one
  round to the right, head first, not spin on the spot, and MUST come nearer to the viewer than the leaf.
- **FR-008**: In "walk" it MUST go round the leaf head first, with closed wings and the gait of FR-005.
- **FR-009**: Feet that stand MUST be on the leaf. The animal MUST stay inside the frame.
- **FR-010**: The wing cases MUST be red, the spots near black, and the patches white. The legs MUST stand out from the leaf.
- **FR-011**: In mono the animal MUST be ink with the spots, patches and seams in paper, and the leaf MUST be an
  outline only, which fades while the wings are open. The antennae MUST be ink.
- **FR-012**: The following MUST NOT be drawn: spots on the pronotum, more or fewer than seven spots, the M-shaped mark of the
  harlequin ladybird, eight legs, hindwings that fold before the wing cases have closed, yellow blood from the legs, aphids being eaten.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed and close without a jump.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: The mono variant is recognizable on both a white and a black background.
- **SC-002**: The spinner core's success criteria are met for this species too.

## Assumptions

- The view draws back when the wings open. In flight the leaf gets smaller still, and moves to the left below the animal.
- The colors are representative colors chosen from photographs.

## Sources

- The opening "within 0.1 s"; after landing "the elytra are first closed before the hindwing folding commences", the
  hindwings "protrude out from the closed elytra", the abdomen lifts several times and pulls them in, "within 2.0 s": Saito, K. et al.
  (2017), _PNAS_ 114: 5624–5628, [doi:10.1073/pnas.1620612114](https://doi.org/10.1073/pnas.1620612114) (read; this species)
- Beetles set at the foot of a rod "almost always climbed to the paper disk immediately", and from one of the models most
  of them flew off: Frazer, B. D. & McGregor, R. R. (1994), _The Canadian Entomologist_ 126: 389–399, [doi:10.4039/ent126389-2](https://doi.org/10.4039/ent126389-2)
  (read; six species, 12 individuals of this one)
- Take-off from the top of a branch, and turning flight, mostly to the right, toward the light: Yang, L. et al. (2024), _Biomimetics_ 9: 720,
  [doi:10.3390/biomimetics9120720](https://doi.org/10.3390/biomimetics9120720) (read)
- Walking on smooth and on vertical surfaces: Mercer, C. & Hosoda, N. (2024), _Biomimetics_ 9: 184,
  [doi:10.3390/biomimetics9030184](https://doi.org/10.3390/biomimetics9030184) (read)
- Spots, white patches, black legs, distribution, rare dark forms:
  [Wikipedia, Coccinella septempunctata](https://en.wikipedia.org/wiki/Coccinella_septempunctata) (read)
- Wing cases swung forward and out, hindwings swept back, seen from behind and above on the tip of a stick; one case opens
  about half a second before the other: [video, 2010](https://www.youtube.com/watch?v=sZSIHwEXFyY) (footage, 1 animal)
- Four take-offs from the tops of plants in slow motion, both cases together:
  [video, 2021](https://www.youtube.com/watch?v=kgDRaHPr7Fk) (footage)
- Walking about on a leaf, turning several times: [video, 2014](https://www.youtube.com/watch?v=c5xIwNcibGs) (footage, 1 animal)
- The open animal from above, with an abdomen dark in the middle and orange at the sides:
  [iNaturalist 212700015](https://www.inaturalist.org/observations/212700015) (photograph)

What could not be confirmed:

- **The round and the landing place**: a flight that comes back to the leaf it began on closes the loop; it was not observed.
- **The walk in a circle** is a stylization of walking about on a leaf.
- **The gait** of three legs at a time is that of insects in general; it was not read about this species.
- **The beat** is slowed to about four strokes a second, and the opening of the wings to about 0.4 seconds, to stay calm.
- **The lifting of the abdomen** is out of sight from above; the drawing shows its end below the wing cases.
- **The movement of the antennae** and the number of dark bands on the abdomen are a stylization.
