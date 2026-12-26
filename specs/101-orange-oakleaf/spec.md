# Feature Specification: Orange oakleaf spinner

**Feature Branch**: `101-orange-oakleaf` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User descriptions: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.) and "木の葉に擬態する蝶についても、作ってほしい" (Make the butterfly that mimics a leaf, too.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| English name / Japanese name | Orange oakleaf (also Indian oakleaf, dead leaf) / コノハチョウ                      |
| Scientific name              | _Kallima inachus_                                                                   |
| Classification               | Insecta, Lepidoptera, Nymphalidae                                                   |
| Distribution                 | Pakistan and India through Indochina and southern China to Taiwan and Okinawa [1,2] |
| Why chosen                   | Asked for by the owner; the textbook example of an animal that looks like a leaf    |

What makes this species distinctive:

- **The closed wings are a dead leaf**: the hooked tip of the forewing is the tip of the leaf, the tail of the hindwing its
  stalk, and a dark line from one to the other the midrib [1,3].
- **The upper side is the opposite**: blue, with a broad orange band before a dark wing tip and two small white spots [1].
- **It sits head down** on stems in the morning [3], and so do most of those on trunks in the pictures looked at.

## Behavior options (`behavior`)

| ID          | Name         | Description                                                                                                     | Default |
| ----------- | ------------ | --------------------------------------------------------------------------------------------------------------- | ------- |
| `wing-open` | Wing opening | The leaf opens, shows both blue wings with their orange bands for a while, and closes to the leaf again         | ✔       |
| `sap-feed`  | Sap feeding  | The proboscis in the sap on the twig. The wings stay closed while it drinks, then open halfway twice, in rhythm |         |

## Morph options (`morph`)

The underside varies from one butterfly to the next. A study of the species names two of the wild patterns, and both can occur in
one place [4].

| ID          | Name      | Appearance                                                                 | Default |
| ----------- | --------- | -------------------------------------------------------------------------- | ------- |
| `scrambled` | Scrambled | Reddish brown; dark midrib and side veins, with paler patches between them | ✔       |
| `plain`     | Plain     | Even grayish brown; only the midrib and a few dots                         |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - The leaf that is a butterfly (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** it is first seen, **Then** it is a dead leaf on a twig that has legs, an eye
   and feelers.
2. **Given** one cycle of `wing-open`, **When** the wings open, **Then** the leaf itself becomes a blue and orange butterfly.

### User Story 2 - Color and mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono on a white or a dark page, **When** the wings are closed, **Then** the veins make the shape a leaf; **When**
   they are open, **Then** the pale bands and the outline make it a butterfly.

### User Story 3 - Choosing a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `sap-feed`, **When** one cycle is watched, **Then** it is seen drinking, and the wings never turn over.
2. **Given** `plain`, **When** the wings are closed, **Then** the leaf has no side veins.

### Edge Cases

- At 16 to 24 px the legs and side veins are lost; the brown leaf, and the change to blue and orange, remain.
- Rest pose (reduced motion): `wing-open` holds the wings half open, so that both sides are seen. `sap-feed` is the closed leaf with
  the proboscis in the sap.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: It MUST be seen from the side and a little from behind the back, sitting head down on a twig.
- **FR-002**: The closed wings MUST be one brown leaf: the stalk close to the twig, the hooked tip away from it, a dark midrib along the whole
  length. Nothing of the upper side may show then.
- **FR-003**: The upper side MUST be blue, with an orange band across the forewing and a dark tip beyond it, and two white
  spots: one at the inner edge of the band, one in the tip.
- **FR-004**: Four walking legs MUST hold the twig, joined to the body; their feet never move. Six standing legs MUST NOT be drawn:
  the first pair of this family is reduced [5].
- **FR-005**: It MUST have two feelers, thicker at the end, and an eye with a pupil.
- **FR-006**: In `wing-open` the wings MUST open once, stay open for over a second and close again. They turn about the line of
  the body, and the near wing changes its face only when it is seen edge on.
- **FR-007**: In `sap-feed` the proboscis MUST reach from the head into the sap all the time. In `wing-open` neither is shown.
- **FR-008**: In `sap-feed` the wings MUST stay closed, and the body still, for about half of the cycle. Then the wings open halfway
  twice, so that the blue side is seen.
- **FR-009**: `scrambled` MUST have side veins and pale patches, `plain` neither, and a duller brown; both have the midrib and the same upper side.
- **FR-010**: In mono a paper line MUST part the near wing, the body and the drop of sap from what lies behind them, the near
  wing on all its sides.
- **FR-011**: The rest poses MUST be those of the Edge Cases.
- **FR-012**: It MUST NOT be drawn on flowers, which it seldom visits [2,6], or swaying like a leaf in the wind: no source for that was found.

## Success Criteria _(mandatory)_

- **SC-001**: Seen for one cycle without its name, the drawing is recognized as a butterfly that looks like a dead leaf.

## Sources

1. Wikipedia, "Kallima inachus", <https://en.wikipedia.org/wiki/Kallima_inachus> (with the description from Bingham 1905): both sides
   of the wings, the variable ground color, the dark band from the tip of the forewing to the tail, range, tree sap and over-ripe fruit.
2. Takakuwa M. (1995), "コノハチョウは木の葉に擬態しているのか?", _自然科学のとびら_ 1(2): 12–13, Kanagawa Prefectural Museum of Natural
   History, <https://nh.kanagawa-museum.jp/assets/icp/contents/1599811809895/simple/tobira02_all.pdf>: read in full. While it drinks
   sap without moving, the wings are closed, "like a dead leaf that is stuck there"; at sap it also spreads them, and closes and opens
   them rhythmically. On leaves it usually keeps them open.
3. Learn Butterflies, "Orange Oakleaf", <https://learnbutterflies.com/orange-oakleaf/>: in the morning it settles head downward on
   woody stems or low foliage; in weak sun it often basks with the wings fully outspread, later half open.
4. Khoo et al. (2026), _Current Research in Insect Science_, DOI 10.1016/j.cris.2026.100141 (text and figure 1): the plain and the
   scrambled morph. It counts 10 morphs after Wang et al. (2022), _Cell_, DOI 10.1016/j.cell.2022.06.042 (abstract only read).
5. Wikipedia, "Nymphalidae", <https://en.wikipedia.org/wiki/Nymphalidae>: the reduced forelegs. About the family.
6. Tang et al. (2013), _Journal of Insect Science_ 13: 58, DOI 10.1673/031.013.5801: adults take tree sap, decayed fruit and dung, and
   are reported to visit flowers only occasionally.
7. Clip <https://www.youtube.com/watch?v=6Hi05OjfT2k>, seen as one frame per second; the place is not given: one butterfly head down
   on a stem, from the side. The near wing narrows and folds over to a strip while the blue far wing stays wide; about five times in 14 s.
8. Clip <https://www.youtube.com/watch?v=XLyaMVvUn2E>, Okinawa Island, seen as single frames: one butterfly head down under a sloping
   trunk, wings closed, the tail touching the bark. It does not open them in the frames seen.
9. About 100 photographs on iNaturalist (taxon 67980) and Wikimedia Commons: outline, pose, legs and feelers.

### What could not be confirmed

- The time the wings stay open, and that they are closed for longer than open: the loop is set for reading. In clip [7] they move
  without a pause, faster than here.
- That it is head down while it drinks: seen in photographs on trunks, not read in a source that could be opened.
- How deep the half-open beats at the sap are.
- The dip of the body with each beat and the small movements of the feelers: a stylization.
- Two morphs stand for a range of patterns; their Japanese names (まだら型, 無地型) and those in the other languages are translations.
- A Portuguese name of this species alone: "borboleta-folha", which the [Portuguese Wikipedia](https://pt.wikipedia.org/wiki/Kallima_inachus)
  uses for it, is also said of other leaf-like butterflies. No field guide was found.
