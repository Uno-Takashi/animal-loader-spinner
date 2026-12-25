# Feature Specification: Lion spinner

**Feature Branch**: `056-lion` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are
popular all over the world, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                         |
| ---------------------------- | ------------------------------------------------------- |
| English name / Japanese name | Lion / ライオン                                         |
| Scientific name              | _Panthera leo_                                          |
| Classification               | Mammalia, Carnivora, Felidae                            |
| Distribution                 | Africa south of the Sahara, and the Gir forest in India |
| Why chosen                   | One of the most widely known animals of all             |

What makes this species distinctive:

- **The mane** of the male. No other cat has one.
- **The roar**, a bout with an order of its own: moans, full roars, grunts.
- **The dark tuft** at the end of the tail, and round ears.

The closest spinner is the cat ([033](../033-cat/spec.md)), which faces the viewer, tail up, with pointed ears.

## Behavior options (`behavior`)

| ID     | Name | Description                                                                              | Default |
| ------ | ---- | ---------------------------------------------------------------------------------------- | ------- |
| `roar` | Roar | Standing: one moan, two full roars, three short grunts. The muzzle rises with every call | ✔       |
| `walk` | Walk | An easy walk with the head low. The view follows, and the ground passes below            |         |
| `yawn` | Yawn | One wide yawn with the head thrown back and the eyes closed                              |         |

## Morph options (`morph`)

These are forms that occur in nature, not breeds.

| ID          | Name              | Appearance                                                        | Default |
| ----------- | ----------------- | ----------------------------------------------------------------- | ------- |
| `male`      | Male              | Tawny, with a brown mane that is lighter around the face          | ✔       |
| `dark-mane` | Dark-maned male   | A blackish outer mane                                             |         |
| `female`    | Female            | No mane; neck and round ears are seen                             |         |
| `white`     | White lion (male) | Cream coat and pale mane. Nose, eyes and mouth keep their pigment |         |

The female has another outline, as core FR-027 allows for the sexes of the wild type.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a roaring lion (Priority: P1)

A person sees a lion in profile that lifts its muzzle, opens its mouth wide and roars twice, then grunts.

**Why this priority**: Everybody knows its mane and its roar.

**Independent Test**: Cover the label, watch one cycle and name the animal and what it does.

**Acceptance Scenarios**:

1. **Given** the default spinner at 24 pixels, **When** one cycle is watched, **Then** two long roars are seen in the outline.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the tufted mane, the open mouth and the tail tuft carry the silhouette.

**Why this priority**: The core requires both.

**Independent Test**: Put both side by side on a light and a dark page, at 96 and 24 pixels.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the lion roars, **Then** a gap opens in the outline of the head.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer picks a walking lioness or a yawning white lion.

**Why this priority**: The sexes differ more than in any other cat.

**Independent Test**: Switch behavior and morph in turn.

**Acceptance Scenarios**:

1. **Given** `female`, **When** any behavior runs, **Then** no part of a mane is seen and the outline has no gap.

---

### Edge Cases

- At 16 pixels the face blurs. The dark mass of the mane before the paler body, the tail and the red mouth must remain.
- With reduced motion the lion stands with its mouth closed, in every behavior.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The lion MUST be seen from the side, facing right: mane, opening mouth and tail tuft then stand in the
  outline.
- **FR-002**: Males MUST have a mane over head, neck, shoulders and chest; the female MUST NOT. All MUST have a dark tuft
  at the end of the tail and round ears.
- **FR-003**: A bout MUST be one moan, two full roars and three grunts, in this order. Full roars MUST be the widest and
  longest. The muzzle MUST rise with each call and sink between calls; in a full roar the eyes close and the belly is
  drawn in.
- **FR-004**: In `roar` and `yawn` all four feet MUST stay in place.
- **FR-005**: In `walk` the feet MUST land hind, fore, then hind and fore of the other side, each carrying weight for about two
  thirds of the stride and keeping its place on the ground. The head MUST be carried low.
- **FR-006**: No limb may come loose from the body or stand out above the back.
- **FR-007**: The yawn MUST be a single opening, wider and with the head further back than in a roar, with closed eyes.
- **FR-008**: The inside of the mouth MUST be dark red with a tongue and canines, and MUST NOT show while the mouth is closed.
- **FR-009**: The white lion MUST keep dark nose, amber eyes and red mouth.
- **FR-010**: Mono MUST draw the outline in the ink color and the eye, the open mouth and the lines in the paper color.
  Lines that part mane, ruff, face and nose MUST end inside the shape.
- **FR-011**: The following MUST NOT be drawn: sound waves, prey or blood, a snarl with bared teeth and flattened ears,
  a tail lashed up and down (a threat), claws, a white lion with pink eyes, stripes or spots.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Lion spinner**: one of the "spinners" of the spinner core. Its species ID is `lion`, its group `mammals`.
- **Palette**: body, mane, ruff, far legs, light parts, lines, strands, dark parts, eye, mouth, tongue, teeth, edge, ground.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: People name the animal within a second, in color and in mono.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The spinner core's success criteria (size, reduced motion, transfer size) are met.
- **SC-004**: No part leaves the frame.

## Assumptions

- A bout is shortened: 4 to 18 full roars and more grunts are usual.
- The walk is slowed: one stride takes 2 seconds, and about 1.3 in the footage.
- The colors are representative colors for the design.

## Sources

- The bout (moans, 4–18 roars, grunts), roaring mostly while standing, why lions roar, males patrolling, the tail
  whipped up and down as a threat: San Diego Zoo Wildlife Alliance Library,
  [Lion: Behavior & Ecology](https://ielc.libguides.com/sdzg/factsheets/lions/behavior) (read)
- Coat, mane and its colors, tail tuft, white lions being leucistic: the same,
  [Lion: Physical Characteristics](https://ielc.libguides.com/sdzg/factsheets/lions/characteristics) (read)
- The parts of a bout and its purpose: Growcott et
  al. (2025), "Roar Data: Redefining a Lion's Roar Using Machine Learning", _Ecology and Evolution_ 15, e72474,
  [doi:10.1002/ece3.72474](https://doi.org/10.1002/ece3.72474) (read)
- Roaring while standing or crouching, in both sexes: [Animal Diversity Web](https://animaldiversity.org/accounts/Panthera_leo/)
  (read)
- The motion of a roar, in real time: a standing male from the side,
  [Ishikawa Zoo](https://commons.wikimedia.org/wiki/File:Ishikawa_Zoo_-_Animals_-_36_-_2016-04-22.webm), and one from the
  front, [Franklin Park Zoo](<https://commons.wikimedia.org/wiki/File:Christopher_the_Lion_at_Franklin_Park_Zoo_(January_Edition).webm>)
  (footage)
- The walk: a lioness from the side,
  [Bourbansais](https://commons.wikimedia.org/wiki/File:Lion_au_zoo_de_la_Bourbansais.webm) (footage). Lions and small cats
  hold their limbs alike while walking: Day & Jayne (2007), _Journal of Experimental Biology_ 210, 642–654,
  [doi:10.1242/jeb.02703](https://doi.org/10.1242/jeb.02703) (abstract)
- Yawning most when relaxed, and catching it from each other: Casetta, Nolfo & Palagi (2021), _Animal Behaviour_ 174,
  149–159, [doi:10.1016/j.anbehav.2021.02.010](https://doi.org/10.1016/j.anbehav.2021.02.010) (abstract)
- The gene behind white lions: Cho et al. (2013), _Nature Communications_ 4, 2433,
  [doi:10.1038/ncomms3433](https://doi.org/10.1038/ncomms3433) (read)

What could not be confirmed:

- **The order of the feet** is that of cats in general; the footage does not contradict it.
- **A yawn while standing**: lions yawn mostly lying down. Its course is known from photographs only.
- **The timing of the calls**, how far the belly is drawn in, and the sway of tail and mane are stylizations.
