# Feature Specification: Humpback whale spinner

**Feature Branch**: `091-humpback-whale` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                       |
| ---------------------------- | ----------------------------------------------------- |
| English name / Japanese name | Humpback whale / ザトウクジラ                         |
| Scientific name              | _Megaptera novaeangliae_                              |
| Classification               | Mammalia, Artiodactyla (Cetacea), Balaenopteridae     |
| Distribution                 | All oceans                                            |
| Why chosen                   | Its raised tail stands for "whale" all over the world |

What makes it distinctive: notched flukes that it lifts out of the water before a deep dive, with a pattern of its own under them, and
flippers a third as long as the body.

## Behavior options (`behavior`)

| ID           | Name         | Description                                                                             | Default |
| ------------ | ------------ | --------------------------------------------------------------------------------------- | ------- |
| `fluke-dive` | Fluking dive | Blows, arches its back, lifts its dripping flukes, stands them upright and slides under | ✔       |
| `breach`     | Breach       | Leaps out head first with its long flippers spread and falls back with a splash         |         |

## Morph options (`morph`)

Natural forms, not breeds.

| ID                | Name                             | Appearance                                                 | Default |
| ----------------- | -------------------------------- | ---------------------------------------------------------- | ------- |
| `black-and-white` | Black and white under the flukes | White outside, black in the middle; the most frequent rank | ✔       |
| `white-fluke`     | White under the flukes           | White up to the stock; most whales off Australia           |         |
| `black-fluke`     | Black under the flukes           | Black; almost half of the whales off Japan                 |         |
| `white`           | White                            | White all over, like the Australian whale called Migaloo   |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a humpback whale (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a broad notched tail rises dripping out of the
   sea, stands and slides under, and a blow marks its return.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono on a light and on a dark page, **When** the flukes stand, **Then** their outline is closed and the white
   underside can be told from the black middle.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors, **When** they are watched, **Then** one shows the tail, the other head and flippers.

### Edge Cases

- At 16 pixels the notched V on its stock, and the leaning body with a flipper, must remain.
- With reduced motion the flukes stand, or the whale is at the top of its leap.
- Only water moves for a quarter of a second between dive and back, and for half a second between fall and leap.
- In mono `white` looks like `white-fluke`: as a mere outline the whale faded at 24 pixels.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The dive MUST be seen from behind and the breach from the side. What is under water
  MUST NOT be drawn.
- **FR-002**: The flukes MUST be two equal halves with a notch between them, pointed tips and a serrated trailing edge, on a
  stock that widens toward the water. They MUST fill at least 70 % of the width.
- **FR-003**: In "fluke-dive" the order MUST be: back and blow, dorsal fin, flukes, dive.
- **FR-004**: The flukes MUST come up with the dark upper side to the viewer, the tips and the trailing edge hanging; turn over
  through the edge-on view, always with exactly one view shown; and then show the underside, the trailing edge on top.
- **FR-005**: Water MUST run off the trailing edge while the flukes rise, and have fallen when they stand.
- **FR-006**: The flukes MUST sink straight down, the tips last, with a small splash at each that is over before the blow.
- **FR-007**: The blow MUST be one bushy spray from the place where the back comes up, wider at the top and at least two thirds as high
  as the flukes are wide: drops in a mist that thins out upward, in mono the drops alone.
- **FR-008**: The dorsal fin MUST be a small wedge on the midline, as seen from behind, and go under before the flukes come up.
- **FR-009**: In "breach" the whale MUST leave the water head first and steeply, more than half out at the top, and lean over toward its
  back, bent so that the head is ahead. The head MUST go under first, with the splash there.
- **FR-010**: It MUST have a white flipper on each side behind the head, at least a third as long as the drawn body, with knobs on the
  front edge. They MUST leave the water spread, stay so in the leap and not move as one.
- **FR-011**: Knobs MUST sit on the upper and the lower jaw, and grooves MUST run from the chin along the throat and belly, in mono too.
- **FR-012**: The upper side MUST be dark in every morph but `white`. The underside of the flukes MUST be white outside and dark in the
  middle (`black-and-white`), white (`white-fluke`), or dark, with a dark belly (`black-fluke`). `white` MUST be pale all over, with an edge that parts
  it from a white page, and dark eyes.
- **FR-013**: Mono MUST draw the sea only as thin lines, one of which closes the body at the water.
- **FR-014**: A white upper side of the flukes (except in `white`), a blow parted in two, teeth and water from the mouth MUST NOT be drawn.
- **FR-015**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Without the name anyone says "whale" after one cycle, and one who knows whales "humpback".
- **SC-002**: When the spinner appears, the flukes are up, or the whale is at its highest.

## Sources

Opened on 2026-12-26.

- The tail raised upright "for a deeper dive", back and dorsal fin seen before; the pattern; a bushy blow; the breach, landing on back
  or side:
  [NOAA Stellwagen Bank, Whale Behaviors](https://stellwagen.noaa.gov/visit/whalewatching/whale-behaviors.html) (read)
- The arched back:
  [Australian Museum](https://australian.museum/learn/animals/mammals/humpback-whale/) (read)
- Serrated, pointed flukes, dark above: [NOAA Fisheries](https://www.fisheries.noaa.gov/species/humpback-whale) (read)
- Flippers a third of the body, knobs, dorsal fin, purpose of breaching "not well understood", all oceans: Clapham and Mead (1999), _Mammalian Species_ 604, 1–9,
  [archived copy of the society](https://web.archive.org/web/20160303221730/http://www.science.smith.edu/msi/pdf/i0076-3519-604-01-0001.pdf) (read)
- Underside of the flukes in five ranks: the middle one most frequent among 3,854 whales, the whitest 83 and 87 % off Australia, the
  blackest 48 % off Japan: Rosenbaum et al. (1995), _Marine Ecology Progress Series_ 124, 1–7,
  [doi:10.3354/meps124001](https://doi.org/10.3354/meps124001) (read, Table 1 and Fig. 2)
- Humpbacks leave the water at 14 to 82 degrees, adults often upside down, and may arch their back; in a full breach more than 40 % is out: Segre et al. (2020), _eLife_ 9, e51760, [doi:10.7554/eLife.51760](https://doi.org/10.7554/eLife.51760) (read; Video 1 is filmed from the back of one)
- Migaloo is an albino by its genes: Polanowski et al. (2012), _Journal of Heredity_ 103, 130–133,
  [doi:10.1093/jhered/esr108](https://doi.org/10.1093/jhered/esr108) (abstract); not surely, as its eyes are brown:
  [Smithsonian](https://www.smithsonianmag.com/science-nature/call-me-migaloo-the-story-behind-real-life-white-whales-8363979/) (read)
- One dive from behind, 1.85 s, 23 frames: dark side with a curtain of water, edge-on, underside, down, tips and their splashes last: [Eyjafjörður, Iceland, 2025](<https://commons.wikimedia.org/wiki/File:Humpback_whale_(Megaptera_novaeangliae)_Eyjafjordur_fluke_14_of_23.jpg>) (footage)
- One dive from the side, 2.2 s, 27 frames: arched back, fin under, dripping flukes, upright, down:
  [the same place](<https://commons.wikimedia.org/wiki/File:Humpback_whale_(Megaptera_novaeangliae)_Eyjafjordur_diving_14_of_27.jpg>) (footage)
- Breaches of one whale each, previews of iStock (footage): [918966466](https://www.istockphoto.com/video/whale-gm918966466-252764154),
  from the side, and 1069553980, California: the flipper comes out at a right angle, lying on the water; the trunk arches; the splash
  starts at the head, the hind back goes under last. [2112411007](https://www.istockphoto.com/video/whale-gm2112411007-567041705),
  Alaska: the flipper swings out.

### What could not be confirmed

- The sequence from behind begins with the flukes; what comes before is from the texts and the view from the side.
- A deep dive lasts minutes and several blows follow. Here one follows at once; the dive is up to twice as slow.
- Breach: the speed is by eye, as clips may be slowed; the body bends at one place and does not turn about its long axis.
- Splashes are round puffs, waves and rings regular; the eye is enlarged.
- Belly and flukes vary apart from each other; `black-fluke` has both dark by choice.
