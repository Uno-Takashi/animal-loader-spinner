# Feature Specification: Emperor penguin spinner

**Feature Branch**: `106-emperor-penguin` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                               |
| ---------------------------- | ------------------------------------------------------------- |
| English name / Japanese name | Emperor penguin / コウテイペンギン                            |
| Scientific name              | _Aptenodytes forsteri_                                        |
| Classification               | Aves, Sphenisciformes, Spheniscidae                           |
| Distribution                 | Antarctica; colonies along the coast, from about 64° to 78° S |
| Why chosen                   | The largest living penguin, known everywhere from films       |

What makes this species distinctive:

- **The chick on the feet**, without a nest, under a fold of belly skin.
- **A heavy, tall body** (101 to 132 cm, 25 to 45 kg) on heels and tail.
- **A black head with a patch behind the ear**, orange along the black, that fades through yellow into the white breast.
- **A chick in gray down with a white face under a black cap.**

The king penguin, the other species of the genus, is smaller, with a closed, evenly orange patch, a longer bill and a dark brown chick.
The Humboldt penguin has a black band across the breast.

## Behavior options (`behavior`)

| ID           | Name                          | Description                                                                               | Default |
| ------------ | ----------------------------- | ----------------------------------------------------------------------------------------- | ------- |
| `feed-chick` | Feeding the chick on its feet | The chick begs, the parent bends over and opens its bill, and the chick reaches in        | ✔       |
| `toboggan`   | Tobogganing                   | Flat on the belly, pushed by one foot after the other, the flippers sweeping back in turn |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                             | Default |
| -------- | ------ | ------------------------------------------------------ | ------- |
| `normal` | Normal | The adult; the sexes look alike. The chick is no morph | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an emperor penguin with its chick (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a tall penguin bows down to a small one on its feet.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the bills meet, **Then** parent, flipper and chick are told apart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes (16–24 px)**: the bow and the chick's head are still seen, and the long low bird that slides.
- **Reduced motion**: `feed-chick` with the parent bent over the chick, both bills open; `toboggan` with the near foot in front, the far
  one and the flipper stretched back.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST be seen from the side, facing right, from the bill to the tail. The parent MUST stand on its feet and on
  the tail, which touches the ground behind the heels, and be about twice as high as its trunk is wide.
- **FR-002**: The head MUST be black. The patch behind it MUST be orange along the black and yellow toward the shoulder, the front of the
  neck yellow and the belly white. The bill MUST be slender (less than 0.55 as deep as long), over two thirds as long as the rest
  of the head, curved down at the tip, with an orange-pink stripe on the lower half only.
- **FR-003**: The chick MUST sit with its body on the parent's feet, facing right, the fold of the belly over its back and below its head. It
  MUST have gray down, a white face, and a black cap and bill, and MUST stay less than half as high as the upright parent.
- **FR-004**: In `feed-chick` the chick MUST begin to wave its head up and down, with open bill. The parent MUST glance down, then bend trunk and
  neck until the head hangs over the chick, and only then open its bill. Twice the chick MUST stretch up between the parent's
  mandibles while the parent dips its head, and draw back between. Feet, tail and the chick's seat MUST stay in place.
- **FR-005**: In `toboggan` the bird MUST lie on its belly, over twice as long as high, the head raised, the bill closed and level.
  The belly MUST stay on the snow.
- **FR-006**: In `toboggan` a foot that pushes MUST lie on the snow and move back with it without sliding; then it trails behind on the snow
  and comes forward low. The far foot MUST follow half a stride later.
- **FR-007**: In `toboggan` the near flipper MUST come down about half a stride after the foot of its side, when that foot is stretched back. It
  MUST be upright then, sweep back to about 60° while the foot comes forward, and stay fixed at the shoulder, its tip never below the
  surface.
- **FR-008**: Snow MUST fly up at the toes of the near foot as its push ends, and stay behind with the ground.
- **FR-009**: The eye MUST blink: for a moment a line, the closed lid, takes its place.
- **FR-010**: In mono back, head, bills and feet MUST be ink; belly, patch and the chick's down and face are paper inside an ink outline. Paper
  lines part the flipper from the back, the chick's bill from the parent's, and the near foot from the far one.
- **FR-011**: These MUST NOT be drawn: a band across the breast, a nest, a chick that lies on the ground, a bow in which the bill stays
  closed (the display to the partner), a bird that lifts off the snow.
- **FR-012**: An outline in a middle tone MUST hold the dark back and the white belly on white and on dark pages, and part the fold from the chick.
- **FR-013**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "emperor penguin" within a second.

## Sources

Opened on 2026-12-28.

- [Stonehouse 1953](https://nora.nerc.ac.uk/id/eprint/511132/), _FIDS Scientific Reports_ 6: chicks sit with their feet "squarely placed on those of
  their guardian, facing forward" under the fold; the head waves "up and down in almost incessant supplication"; the chick
  "reached upward into the gaping beak"; males feed first, later both parents; "grey down merging into the black and white head
  pattern"; the display to the partner.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Aptenodytes_forsteri/): size, range, colors, rest on heels and tail; and on the
  [king penguin](https://animaldiversity.org/accounts/Aptenodytes_patagonicus/).
- [Australian Antarctic Program](https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/breeding-cycle/): the skin fold; both parents take turns.
- [Davenport & Bels 2023](https://doi.org/10.1080/00222933.2023.2282623), _J. Nat. Hist._ 57: 1972–1983, abstract, and
  [Fig. 2](https://zenodo.org/records/10478751): 13 public videos of tobogganing; the flippers push too. In 12 strides of 0.8 to 1.25 s
  the flipper lands 0.5 to 0.7 of a stride after the foot of its side.
- [Bels et al. 2026](https://doi.org/10.3390/biology15201890), _Biology_ 15: 1890: emperors among others push with "alternate action of their feet".
- [Watanabe et al. 2012](https://doi.org/10.1371/journal.pone.0050357), _PLoS ONE_ 7: e50357: on the ice about 10 % of the traveling time is tobogganing.
- Footage: [two birds pass on their bellies](https://commons.wikimedia.org/wiki/File:Emperor_penguins_%E2%80%93_the_biggest_of_all.webm), from the side: stride
  about 0.8 s; the flipper lands upright when the foot of its side trails on the snow, and goes 60° back; thrown snow stays behind.
- Footage: [a parent bent double](https://www.gettyimages.com/detail/video/521571058), 5 s, close: the chick's head in the open bill.
- Photographs: [brooding birds from the side](https://www.inaturalist.org/observations/102254057), height to width 2.07, tail on the snow;
  [head and patch](https://www.inaturalist.org/observations/163456), bill 0.36 as deep as long.
- [Todd et al. 2004](https://doi.org/10.5038/2074-1235.32.2.625), _Mar. Ornithol._ 32: the colony at 64°31′ S.

**What could not be confirmed**:

- Whether the parent is the male or the female: both feed.
- How long begging and feeding take.
- Color varieties: no source for a morph was found.

**Stylized**: the chick's head is about 1.7 times as large as in life; one feeding takes 6 s and shows no food, and only the bills
meet; the bill is deeper than in life; the yellow ends in two steps; the soles lie flat; the sliding bird is shorter than in life, its
far flipper not drawn: the body hides it; the back is slate, not black; the eye has a white ring.
