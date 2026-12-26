# Feature Specification: Peacock spider spinner

**Feature Branch**: `090-peacock-spider` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                  |
| ---------------------------- | ------------------------------------------------ |
| English name / Japanese name | Peacock spider / ピーコックスパイダー            |
| Scientific name              | _Maratus volans_                                 |
| Classification               | Arachnida, Araneae, Salticidae (jumping spiders) |
| Distribution                 | Australia: Queensland, New South Wales, Victoria |
| Why chosen                   | Its dance is known worldwide from videos         |

What makes this species distinctive:

- **The male dances**: he swings a colorful fan, the flaps of his abdomen, and steps sideways.
- **He waves his third pair of legs**, the longest, with a black brush and a white tip.
- **Two huge eyes look at the viewer.**

## Behavior options (`behavior`)

| ID          | Name      | Description                                                                                            | Default |
| ----------- | --------- | ------------------------------------------------------------------------------------------------------ | ------- |
| `fan-dance` | Fan dance | Two steps to one side and two back; with every step the third legs wave and the open fan swings        | ✔       |
| `fan-raise` | Fan raise | The open fan flutters twice, folds and goes down; third legs, abdomen and flaps come up again in turn  |         |
| `jump`      | Jump      | The fan folded, he crouches, stretches his front legs ahead, leaps off his third legs and lands softly |         |

## Morph options (`morph`)

| ID       | Name          | Appearance                                       | Default |
| -------- | ------------- | ------------------------------------------------ | ------- |
| `normal` | Normal (male) | Yellow, blue-green and red fan, grey banded legs | ✔       |

The brown female has no fan, so she is not an option. No named color forms were found.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as the dancing peacock spider (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a dancing peacock spider is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the fan swings, **Then** fan, head with eyes, and waving legs are told apart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `fan-raise`, **When** the fan is down, **Then** a small jumping spider with raised legs is seen.

### Edge Cases

- **Small sizes (16–24 px)**: The bright fan between two raised legs has to be left.
- **Reduced motion**: `fan-dance` and `fan-raise` rest with fan and third legs up, `jump` on eight legs, fan folded.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spider MUST be seen from the front, both sides alike at rest.
- **FR-002**: The head MUST show four eyes in a row that curves up at the ends, the two in the middle far the largest, dark with a light ring and a
  glint; two red stripes above them; two pale, fluffy palps below.
- **FR-003**: It MUST have eight legs. The third pair MUST be the longest and end in a dark brush and a white tip; the legs in front are banded. Beside
  the open fan more than half of each raised third leg MUST be seen, also at 0 s and at rest.
- **FR-004**: The open fan MUST be wider than high and wider than the head: a blue-green plate with three red bars, a yellow flap on each side with two
  curved lines, and a light fringe.
- **FR-005**: In `fan-dance` the body MUST move two steps to one side and two back, one step to each wave. Every foot on the ground MUST keep its place
  until its own step; three or more stand at any time.
- **FR-006**: In `fan-dance` the third leg on the side it moves to MUST stay up while the other is lowered, bent at the knee and raised again. With every
  wave the fan MUST swing once: level or a little toward the direction while that leg is low, away from it when it is up again.
- **FR-007**: In `fan-raise` the flaps MUST close and open twice, then fold, and the abdomen MUST go down behind the head. While it is down, both palps
  flick up twice in unison. Then the third legs rise first, the folded abdomen next, and the flaps open last.
- **FR-008**: In `jump` the body MUST sink while the first two pairs of legs leave the ground and stretch ahead, until just before the landing. The
  fourth pair MUST leave the ground next and the third, stretched, last. The body sinks again on landing. Feet on the ground MUST NOT slide, and
  the fan MUST stay folded.
- **FR-009**: No leg MUST come off the body, and the third leg MUST stay in one piece at its knee.
- **FR-010**: In mono the large eyes MUST be paper with an ink pupil and a glint; the rings of the small eyes, the lines on the flaps and the white tips
  paper, the tips in an ink outline. Paper lines MUST part head and fan, plate and flaps, and flaps and front legs from the legs behind. The bars
  of the plate are left out: they look like a face.
- **FR-011**: These MUST NOT be drawn: flaps spread as wings in a jump (the "flying spider" is a myth), first legs raised in the dance (a defensive
  pose), eyelids, a web, a female.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner, a person says "peacock spider" within a second.

## Sources

Opened on 2026-12-26.

- [Girard, Kasumovic & Elias 2011](https://doi.org/10.1371/journal.pone.0025390), "Multi-Modal Courtship in the Peacock Spider, _Maratus volans_",
  _PLoS ONE_ 6: e25390. Third legs raised upright, lowered extended to a V, bent at the patella at the lowest point and raised again, 3.2 waves a
  second; with each wave one swing of the fan, 19–35°, and one side step at the lowest point, the leg ahead upright, the other
  waved more; fan flapping; palps flicker in unison. Video S1, one male from the front in real time: at 1–7 s legs, folded
  abdomen and flaps come up in that order and fold again; at 31–36 s he dances: moving right, his fan is level at 33.30 and 33.47 s, legs low,
  and leans left at 33.40 and 33.57 s, legs up.
- [Hill 2009](https://peckhamia.com/peckhamia/PECKHAMIA_74.1.pdf), "Euophryine jumping spiders that extend their third legs during courtship",
  _Peckhamia_ 74.1. The fan is wrapped around the abdomen outside the display. Fig. 14, males before a jump and at take-off: first legs, in some
  the second too, stretched ahead off the ground; thrust mainly from the third; fan folded. First legs raised in defense. First
  description (1874): two scarlet stripes on the head, front eyes dark shining green, the central two far the largest, third legs longest with
  black bristles, abdomen scarlet and green-blue, yellowish flaps with two curved lines and a fringe. Females brown.
- [Narendra et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11883279/), "Sexual dimorphism in jump kinematics and choreography in peacock
  spiders", _J. Exp. Biol._ 228: jeb249416. _Maratus splendens_, a relative, stretches its first two pairs of legs ahead before a jump;
  then the fourth pair leaves the ground, and last the third, which pushes.
- [World Spider Catalog](https://wsc.nmbe.ch/spec-data/37203): name, distribution.
- [iNaturalist](https://www.inaturalist.org/taxa/53605): photographs of males from the front, colors and proportions.
- Names, from Wikipedia: Chinese (also iNaturalist), Korean and Spanish for this species; German, French and Portuguese for the genus.

**What could not be confirmed**:

- The German, French, Portuguese and Japanese names are those of the genus. "Fliegende Spinne", German for the species, rests on the flight myth.
- No film of this species jumping was found: the order of the legs is its relative's; height, landing and the legs in the air are by eye. A jump
  straight up stands for one ahead.
- In Fig. 2 of Girard et al., a painted scheme, the fan leans while the legs are low. The film shows the reverse, and is followed.
- The order in which the feet step sideways is too small to see on film.
- Waves and palps are less than half as fast as in life; two steps each way stand for a longer row. Dancing, lowering
  and raising the fan are separate moments.
- Stylized: head and eyes larger, fan narrower and third legs shorter than in life, hind legs without bands, the folded abdomen always seen, on
  film only at some angles.
