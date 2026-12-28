# Feature Specification: North American beaver spinner

**Feature Branch**: `110-beaver` (the spec directory name)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------- |
| English name / Japanese name | North American beaver / アメリカビーバー                                              |
| Scientific name              | _Castor canadensis_                                                                   |
| Classification               | Mammalia, Rodentia, Castoridae                                                        |
| Distribution                 | North America                                                                         |
| Why chosen                   | The animal that fells trees and builds dams; its broad scaly tail is known everywhere |

What makes this species distinctive:

- **The tail**: broad, flat and scaly, a prop when the animal sits up, trailed as a support when it walks upright.
- **Orange incisors** that cut wood, with the head turned on its side.
- The Eurasian beaver (_C. fiber_) has a narrower tail and skull; at small sizes the two look alike.

## Behavior options (`behavior`)

| ID      | Name                             | Description                                                  | Default |
| ------- | -------------------------------- | ------------------------------------------------------------ | ------- |
| `gnaw`  | Gnaw a tree                      | Sits up at a trunk, bites three times, then tears out a chip | ✔       |
| `carry` | Carry material for dam and lodge | Walks upright, earth and sticks between forepaws and chin    |         |

The tail slap was left out: it is an alarm, and the sources disagree on the posture.

## Morph options (`morph`)

The natural range of the fur; tail, feet and teeth stay as they are.

| ID      | Name  | Appearance                 | Default |
| ------- | ----- | -------------------------- | ------- |
| `brown` | Brown | Reddish brown              | ✔       |
| `blond` | Blond | Light, yellowish brown     |         |
| `black` | Black | Blackish, rare in the wild |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a beaver at work (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a beaver gnaws at a trunk and chips fall.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** it is shown, **Then** a humped body, a round head and the flat tail are left, beside a trunk that is a line.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the morph `black`, **When** either behavior runs, **Then** the fur is blackish and everything moves as before.

### Edge Cases

- **Small sizes (16–24 px)**: Eyes, scales, fingers and the lines in the bark may be lost.
- **Reduced motion**: `gnaw` rests in the first bite, `carry` with both feet on the ground, the far one ahead.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The beaver MUST be seen from the side, facing right, stout and upright, the head higher than the back, and highest when it tears.
- **FR-002**: The head MUST be round and small, with a short, deep, blunt muzzle, small round ears and a dark nose. Narrow orange incisors, a
  pair, MUST come from below the nose, always seen in `gnaw`, hidden in `carry`.
- **FR-003**: The tail MUST be a broad flat oval behind the body, darker than the fur, without hair, covered with a net of scales.
- **FR-004**: The hind feet MUST be large, with toes and webs between them; the forepaws much smaller, with separate fingers.
- **FR-005**: In `gnaw` the hind feet and the tail MUST lie still on the ground, one forepaw on the bark and the other around the trunk.
- **FR-006**: In `gnaw` the head MUST be turned on its side: one eye, lower in the bites than in `carry`, the near ear low behind it, the far
  ear a bump on the upper edge. Eye and ear MUST sink and rise as the head rolls.
- **FR-007**: Three bites, one second apart and at three heights, MUST go into the wood of the notch, each a double stroke. Between them the
  teeth MUST NOT go farther back than they are long.
- **FR-008**: After the third bite the head MUST pull back and up, farther than between the bites, with a chip that MUST stay in the teeth
  through a pause, then fall straight to the foot of the trunk. A crumb MUST fall from the teeth after every bite.
- **FR-009**: The notch MUST NOT change: neither trunk nor wood moves or fades. Chips MUST always lie at its foot, and what falls MUST
  vanish behind them.
- **FR-010**: In `carry` the beaver MUST walk on its hind legs, one foot after the other. A foot on the ground MUST NOT slide; the other MUST
  be lifted clearly, heel first. The forepaws MUST NOT touch the ground.
- **FR-011**: The load, a lump of dull earth darker than the fur, with sticks, leaves and roots out of it on several sides, MUST touch
  chin and forepaw all the time. It MUST NOT be seen in `gnaw`, nor the trunk in `carry`.
- **FR-012**: In `carry` the tail MUST trail, its tip on the ground all the time, and rock with the steps.
- **FR-013**: `brown` MUST be a reddish brown, `blond` clearly lighter, of a yellower hue, and `black` nearly without hue. The fur MUST be
  told from a white and from a dark page.
- **FR-014**: In mono the animal and the earth MUST be ink, with eyes, teeth, scales and the lines between the parts in paper; trunk and
  chips MUST be outlines, the trunk's bold enough for 32 px.
- **FR-015**: These MUST NOT be drawn: a tail that plasters mud, a round or bushy tail, long ears, a trunk that heals or falls.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "beaver" within a second.

## Sources

Opened on 2026-12-27 and 2026-12-28.

- [Mills 1913](https://archive.org/details/inbeaverworld00milliala), _In Beaver World_: "sits upright with fore paws against the tree, or clasping it",
  the tail "as a prop"; "tilts his head from side to side and makes deep bites"; "will wedge, pry, or pull out the chip".
- [Dugmore 1914](https://archive.org/details/romanceofbeaverb00dugmiala), _The Romance of the Beaver_: the same posture; sod carried against the chin.
- [Morgan 1868](https://archive.org/details/americanbeaverhi68morg), _The American Beaver and His Works_: chips at the foot of the tree.
- [Warren 1927](https://archive.org/details/beaveritsworkits00warr), _The Beaver_: chips are cut at both ends, then pried out.
- [Hinterland Who's Who](https://hww.ca/wp-content/uploads/2024/11/beaver-en.pdf), Canadian Wildlife Service: the tail props the sitting animal and is a "counterbalance and
  support when the animal is walking on its hind legs while carrying building materials"; webbed hind feet.
- [Maine Inland Fisheries and Wildlife](https://www.maine.gov/IFW/fish-wildlife/wildlife/species-information/mammals/beaver.html): the same walk; the tail does not plaster mud.
- [Handbook of the Mammals of the World 6](https://doi.org/10.5281/zenodo.6584796), 2016: fur "light brown or blonde to darker reddish-brown to almost black", blackish rare;
  incisors reddish orange; tail flat, oval, scaly.
- [Smithsonian National Zoo](https://nationalzoo.si.edu/animals/beaver) and [Animal Diversity Web](https://animaldiversity.org/accounts/Castor_canadensis/): small rounded ears, orange incisors.
- [BBC Wildlife](https://www.discoverwildlife.com/animal-facts/north-american-eurasian-beaver-difference): tail and skull of the Eurasian beaver are narrower.
- The upright walk: [R. Armstrong](https://www.naturebob.com/beavers-putting-mud-on-their-lodge/) (Alaska), "mud, often mixed with small roots or branches"; [L. Rogers](https://bearstudy.org/updates/daily-updates/4014-a-beaver-secret-revealed-update-november-4-2019.html) (Minnesota), the load
  "against their jaws and cheeks"; a [photograph](https://www.superstock.com/asset/north-american-beaver-castor-canadensis-carrying-mud-branches-his-lodge/4413-28974380): head on top, stems out of the load, tail on the ground.
- Stock clips: North American beavers at lying logs ([1](https://www.istockphoto.com/video/x-gm1773557663-0), [2](https://www.istockphoto.com/video/x-gm2247301272-0)), the head rolling; a beaver at a standing trunk, in the
  Netherlands by its tags ([3](https://www.istockphoto.com/video/x-gm1356987556-0), [4](https://www.istockphoto.com/video/x-gm1356987765-0)): one eye in view, the muzzle on the wood, two to three strokes a second; every 5 to 8 s it tears off a
  strip, the head highest then, and keeps it in its teeth.

**Stylized**:

- The tail is turned toward the viewer; exactly from the side it is a thin wedge.
- The incisors are about twice as large as on photographs, and one pair is drawn. The strokes are slower than on film; a chip comes every 4 s.
- The notch goes all around, as Dugmore describes; Mills and Warren saw most trees cut from one side.
- `blond` and `black` follow the words of the sources; `black` is lighter than life, to show on a dark page.

**What could not be confirmed**:

- Pace and bob of the upright walk: the films could not be played.
- Gnawing at a standing trunk on film in this species: clips 3 and 4 probably show a Eurasian beaver. A photograph of the City of Winnipeg
  shows the same posture.
