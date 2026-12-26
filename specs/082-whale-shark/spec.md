# Feature Specification: Whale shark spinner

**Feature Branch**: `082-whale-shark` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                           |
| ---------------------------- | --------------------------------------------------------- |
| English name / Japanese name | Whale shark / ジンベエザメ                                |
| Scientific name              | _Rhincodon typus_                                         |
| Classification               | Chondrichthyes, Orectolobiformes, Rhincodontidae          |
| Distribution                 | Warm seas all over the world                              |
| Why chosen                   | The largest fish, and the star of aquariums in many lands |

What makes this species distinctive:

- **It feeds standing in the water.** Where food is dense it hangs head up in one place and gulps.
- **A broad, flat head with the mouth at its front**, not on the underside.
- **A checkerboard of pale spots and stripes** on a blue-gray back.

## Behavior options (`behavior`)

| ID                 | Name             | Description                                                                 | Default |
| ------------------ | ---------------- | --------------------------------------------------------------------------- | ------- |
| `vertical-feeding` | Vertical feeding | Hangs head up and gulps water with food                                     | ✔       |
| `swim`             | Swim             | Cruises with slow waves of the body and beats of the tail from side to side |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                               | Default |
| -------- | ------ | ---------------------------------------- | ------- |
| `normal` | Normal | The wild form, blue-gray with pale spots | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a whale shark that is feeding (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a whale shark is recognized, and one sees that water goes
   in at the mouth and comes out at the gills.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the mouth is open, **Then** the outline with its wide opening and the spots still name the animal.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `swim`, **When** one cycle is watched, **Then** the shark travels to the upper right with its mouth closed, and a wave runs
   to the tail.

### Edge Cases

- **Small sizes (16–24 px)**: The blunt head, the pectoral fins, the mouth that opens and the tail that beats have to be left. Spots, gill
  slits and food may be lost.
- **Reduced motion**: `vertical-feeding` rests with the mouth open and food in it, `swim` with the mouth closed and the body straight.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shark MUST be seen from its back, a little from the front and from one side, so that mouth, spots and fins show
  together. It MUST fill more than two thirds of the width of the frame.
- **FR-002**: The head MUST be broad and blunt, the widest part of the body. The mouth MUST be at its front edge and take nearly all of its
  width. A small eye MUST sit at each side of the head, close behind the mouth.
- **FR-003**: There MUST be five gill slits on each side, in front of the pectoral fin or over its base.
- **FR-004**: Behind two large pectoral fins there MUST be a first dorsal fin set back on the body, a much smaller second dorsal fin and a
  pair of small pelvic fins. The dorsal fins and the upper lobe of the tail MUST point to the same side.
- **FR-005**: The tail fin MUST have a longer upper and a shorter lower lobe. It MUST NOT be the level, even fluke of a whale.
- **FR-006**: The back MUST be blue-gray, visible on light and dark pages, with pale spots in rows, smaller on the head than behind it, and pale stripes
  between the rows. The upper side of the pectoral fins MUST be spotted too.
- **FR-007**: In `vertical-feeding` the shark MUST stay in one place with its head up. The mouth MUST open, food MUST go in while it is
  open, and only when it closes MUST the gills flare and water stream away from them on both sides.
- **FR-008**: In `swim` a wave MUST run from the head to the tail, from side to side, larger towards the tail, and reach the tip of
  the tail fin last, while the mouth stays closed and
  no food or stream is seen. In color, specks in the water pass by from front to back.
- **FR-009**: The inside of the mouth MUST NOT be black. A mouth on the underside, large teeth, prey fish, divers, boats, hand
  feeding and a tail that beats up and down MUST NOT be drawn.
- **FR-010**: In mono the animal MUST be ink, with spots, stripes, eyes, gill slits and the inside of the mouth in paper, and a paper line between the
  first dorsal fin and the body. The specks of `swim` MUST be left out.
- **FR-011**: One cycle MUST be 2–6 seconds, without a jump at the seam and without leaving the frame.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "whale shark", not "whale" or "shark".

## Sources

Opened on 2026-12-26.

- [Rohner et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4371762/), "Whale sharks target dense prey patches of sergestid shrimp
  off Tanzania", _Journal of Plankton Research_ (full text): vertical feeding is "gulping in water while stationary in a vertical
  position".
- [Clark & Nelson 1997](https://dc.etsu.edu/etsu-works/13252), "Young whale sharks, _Rhincodon typus_, feeding on a copepod bloom near La
  Paz, Mexico", _Environmental Biology of Fishes_ (abstract only): 7 to 28 gulps per minute, 17 on average, in time with the opening
  and closing of the gill slits. These sharks fed at the surface; the abstract does not say that they stood upright.
- [Tomita et al. 2021](https://doi.org/10.1016/j.zool.2021.125932), "Volume of the whale shark and their mechanism of vertical feeding",
  _Zoology_ (abstract only): the behavior is unique to this species among elasmobranchs, and the shark sometimes stays at the surface
  without moving its fins.
- [Whitehead et al. 2020](https://doi.org/10.22201/ib.20078706e.2020.91.3054), _Revista Mexicana de Biodiversidad_ (full text): suction or vertical feeding in a diagonal
  or almost vertical position, drawing in large volumes of water and prey.
- [Meekan et al. 2015](https://doi.org/10.3389/fmars.2015.00064),
  _Frontiers in Marine Science_ (full text): speeds of 0.58–0.81 m/s, very low for such large animals; median stroke frequency 0.35–0.65 Hz.
- [Robinson et al. 2013](https://doi.org/10.1371/journal.pone.0058255), _PLOS ONE_ (full text): the fifth gill slit lies above the
  pectoral fin.
- [Florida Museum](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/rhincodon-typus/): broad flattened head, terminal
  mouth, small eyes on its sides, first dorsal fin set rearward and much larger than the second, checkerboard of creamy spots and stripes on gray,
  bluish or brownish; the upper lobe of the tail
  is much longer only in small juveniles.
- [Wikipedia](https://en.wikipedia.org/wiki/Whale_shark): eyes at the front corners of the head, pelvic fins, larger upper lobe of the tail.
- Footage from the aquarium Kaiyukan, Osaka: [from the back](https://commons.wikimedia.org/wiki/File:R._typus2.ogv), one shark
  upright with its mouth at the surface, then clouds of water burst from the gills on both sides;
  [from the front](https://commons.wikimedia.org/wiki/File:R._typus1.ogv), one shark, the throat widens and narrows;
  [swimming past](https://commons.wikimedia.org/wiki/File:Whale_Sharks_-_Osaka_Aquarium.webm), two sharks, from the side and from behind above.
- Footage from [South Ari Atoll, the Maldives](https://commons.wikimedia.org/wiki/File:Whale_shark_in_the_Maldives-lLbhHx5bZf0.webm): one
  shark from the side, then from behind above, the body bending from side to side.

**What could not be confirmed**:

- The pace of a gulp while upright. One in 3.6 seconds is the average of Clark & Nelson's sharks.
- The length of each phase, and how far the gills stand out: by eye, exaggerated so that they are seen.
- The colored streams, the orange food (much larger than plankton) and the warm color of the mouth are signs, not observations.
- The body is shortened: head and fins are larger than from straight above, as if seen from the front.
- The size of the wave in `swim`: by eye. Its period of 3 seconds is the slow end of the measured strokes.
- How unequal the lobes of the tail are: the sources differ for adults, and seen aslant the lower one is shortened.
- A different color form: none was found, so there is only `normal`.
