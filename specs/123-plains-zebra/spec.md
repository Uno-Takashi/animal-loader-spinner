# Feature Specification: Plains zebra spinner

**Feature Branch**: `123-plains-zebra` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are
famous but take some care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                      |
| ---------------------------- | ---------------------------------------------------- |
| English name / Japanese name | Plains zebra / サバンナシマウマ                      |
| Scientific name              | _Equus quagga_                                       |
| Classification               | Mammalia, Perissodactyla, Equidae                    |
| Distribution                 | Grassland and savanna of eastern and southern Africa |
| Why chosen                   | The most widespread zebra, the one of the Serengeti  |

What makes this species distinctive:

- **Broad stripes, few of them**: upright on the trunk, bending toward level on the rump, rings on the legs.
- **A dark muzzle**, a stiff striped mane that stands up, a tail with a tuft at its end.
- **Chin resting**, head to tail with a partner, the tails swishing.

A horse has a falling mane, a tail of long hair from the root on, and no stripes. Grévy's zebra has narrow, close
stripes, a white belly and large rounded ears; the mountain zebra a dewlap and a plain belly.

## Behavior options (`behavior`)

| ID          | Name            | Description                                                                      | Default |
| ----------- | --------------- | -------------------------------------------------------------------------------- | ------- |
| `chin-rest` | Chin resting    | Head to tail, each with its chin on the other's back; the tails swing up in turn | ✔       |
| `groom`     | Mutual grooming | The same stance; both heads nod, the muzzles at the other's coat, the tails sway |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                     | Default |
| -------- | ------ | -------------------------------------------------------------- | ------- |
| `normal` | Normal | Black and white, striped down to the hooves, as in East Africa | ✔       |
| `golden` | Golden | Light brown stripes on cream, brown muzzle; a rare form        |         |

Not offered: the southern form with shadow stripes (lost at small size), spotted foals, the extinct quagga.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a pair of zebras (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** it is seen for the first time, **Then** it is two zebras, not one animal
   with two heads.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 32 px on a light and on a dark page, **When** the necks cross, **Then** the near
   animal is told from the far one.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart.

### Edge Cases

- **Small sizes (16–24 px)**: two heads with dark muzzles, crossed necks, broad stripes and tails remain; ear tips and
  leg rings are lost. At 16 px on a screen of single density the stripes are only a coarse pattern.
- **Reduced motion**: `chin-rest` with both chins down, eyes open and tails hanging; `groom` with both heads turned
  down to the coat.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Two zebras MUST stand side by side, seen from the side and facing opposite ways: necks crossed in the
  middle, rumps and tails at the outer ends, each with a head, a trunk, four legs and a tail of its own.
- **FR-002**: The near animal MUST cover the far one, whose coat MUST be a shade darker and which stands a little
  higher in the picture.
- **FR-003**: In `chin-rest` the head of each MUST lie over the other's trunk, its chin at the line of the back.
- **FR-004**: All eight hooves and both trunks MUST stay in place in both behaviors.
- **FR-005**: Stripes MUST be few and broad, to be seen at 32 px: two on the trunk, near upright; on the rump nearer
  to level; three across the neck; rings on the legs. They MUST NOT move against the skin.
- **FR-006**: Muzzle, hooves and tuft MUST be dark. The mane MUST stand up along the whole neck, dark with pale
  blocks. The tail MUST be a thin dock with a tuft at its end.
- **FR-007**: In `chin-rest` each tail MUST swing twice in a cycle: the dock lifts to about level, never above; the
  tuft whips across the flank, up over the croup and, on in the same direction, down behind the animal, a full circle.
  The two MUST never be up at the same time.
- **FR-008**: In `chin-rest` each animal MUST once lift its head clear of the partner's back and lay it down again,
  not both at the same time. It dozes, eyes closed, with its chin down; ears flick.
- **FR-009**: In `groom` both heads MUST be turned further down than in `chin-rest`, both muzzles in sight at the
  other's coat, nod about twice a second, not in step, and shift slowly along the coat; the tails only sway.
- **FR-010**: In mono, stripes and outline MUST be ink and the coat paper; a paper line MUST part the near animal's
  back and neck, its whole head and every tuft from the stripes behind, without cutting the tail.
- **FR-011**: An outline in a middle tone MUST hold the animals on white and on dark pages.
- **FR-012**: `golden` MUST turn everything black but the eyes to light brown, and the coat to cream.
- **FR-013**: These MUST NOT be drawn: a falling mane, a tail of long hair from the root, a dewlap, a net of thin
  lines, a bite into the neck, which is fighting.
- **FR-014**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "two zebras" within a second.

## Sources

Opened on 2026-12-28.

- [Kimura 2000](https://doi.org/10.1294/jes.11.91), _J. Equine Sci._ 11: 91–98: in Grant's zebra, "in a similar
  position as mutual grooming", an animal rests its chin on the other's back or hip instead of scraping with the
  incisors; there, in a dry area with few parasites, more often than grooming.
- [San Diego Zoo Wildlife Alliance Library](https://ielc.libguides.com/sdzg/factsheets/plains_zebra/behavior), fact
  sheet: a pair head to tail, the head on the partner's back, the tails swishing flies from the partner; grooming with
  the teeth at neck, shoulders, back and sides.
- [Larison et al. 2015](https://doi.org/10.1098/rsos.140452), _R. Soc. Open Sci._ 2: how striping varies, from the
  whole body to few or no stripes on the legs.
- National Geographic,
  [2019](https://www.nationalgeographic.com/animals/article/rare-partially-albino-zebra-spotted-in-serengeti) and
  [2021](https://www.nationalgeographic.com/animals/article/spotted-oddly-striped-zebras-may-be-warning-for-future): a
  wild golden zebra in the Serengeti, dozens on a reserve at Mount Kenya; photographs.
- Wikipedia, secondary: [plains zebra](https://en.wikipedia.org/wiki/Plains_zebra) (range, erect mane, tuft, fights
  with bites), [Grévy's](https://en.wikipedia.org/wiki/Gr%C3%A9vy%27s_zebra) and the [mountain
  zebra](https://en.wikipedia.org/wiki/Mountain_zebra).
- Footage of chin resting: [iStock 1436895321](https://www.istockphoto.com/video/x-gm1436895321-477822330), 27 s from
  the side: a stroke of the tail takes 0.55 to 0.7 s, one every 1 to 1.5 s, not in step. A tuft that rises above the
  croup comes down behind the animal, curled at first (3.7, 5.2, 9.5 s); a lower one returns across the flank (6.4 s).
  The near head is lifted from 3.2 to 3.8 s. The near one's feet stay; the far one steps at 7.4 s. [iStock
  1818681766](https://www.istockphoto.com/video/x-gm1818681766-549847589), Tanzania, slow motion, the form drawn here:
  the same circle of the tuft; feet and heads keep still.
- Footage of grooming: [iStock 1654916576](https://www.istockphoto.com/video/x-gm1654916576-534411958), the same
  stance, about 1.2 nods a second, one tail lashing; [iStock
  473145529](https://www.istockphoto.com/video/x-gm473145529-23141412), Etosha, about 2.5; [iStock
  2269288533](https://www.istockphoto.com/video/x-gm2269288533-681843740), Nairobi National Park.
- Photographs: ["Zebras hugging"](https://commons.wikimedia.org/wiki/File:Zebras_hugging.jpg), Maasai Mara, and
  ["Hugging zebras"](<https://commons.wikimedia.org/wiki/File:Hugging_zebras_(29639506957).jpg>), Lake Nakuru: one
  head over the near side, the other from behind.

**What could not be confirmed**:

- Where iStock 1436895321 was filmed; its caption says "African savanna".
- The cause of the golden coloring: "likely" partial albinism.
- That the tails take turns: in the footage they are only out of step.
- Whether the eyes close in this pose; the footage is too small.

**Stylized**: bodies shorter and taller than in life (the pair is 1.2 times as wide as high, in the footage 1.7 to
1.9), heads, eyes and dark muzzles larger, far fewer stripes, on the face only one; a stroke of the tail takes 1.2 s;
dozing and ear flicks are timed freely; in `groom` the near head hangs steeper, no teeth are drawn, and the tails keep
quiet, to tell it from `chin-rest`; the golden form has dark eyes, in the photographs olive to amber.
