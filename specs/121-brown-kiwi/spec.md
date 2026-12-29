# Feature Specification: North Island brown kiwi spinner

**Feature Branch**: `121-brown-kiwi` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                         |
| ---------------------------- | ----------------------------------------------------------------------- |
| English name / Japanese name | North Island brown kiwi / キタキーウィ                                  |
| Scientific name              | _Apteryx mantelli_ (in older works _A. australis mantelli_)             |
| Classification               | Aves, Apterygiformes, Apterygidae                                       |
| Distribution                 | North Island of New Zealand and islands off it: forest, scrub, farmland |
| Why chosen                   | Known everywhere as a ball of feathers with a long bill                 |

What makes this species distinctive:

- **The outline**: a pear-shaped body without tail or visible wings, a small head, a long bill, strong legs.
- **The plumage**: shaggy, hairlike, streaked.
- **The bill as a cane**: it taps the ground ahead, then goes into the soil, at times up to the face. Unlike the chicken the kiwi
  feels and smells its way and never pecks.

## Behavior options (`behavior`)

| ID      | Name           | Description                                                                                     | Default |
| ------- | -------------- | ----------------------------------------------------------------------------------------------- | ------- |
| `probe` | Probe the soil | Walks four steps, tapping; the bill goes into the soil, is levered and pushed in up to the face | ✔       |
| `sniff` | Sniff          | Stands upright and draws the raised head and bill up and back, again and again                  |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                                                     | Default |
| -------- | ------ | ---------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal | Brown, streaked; the sexes look alike                                                          | ✔       |
| `white`  | White  | The rare white form, known from the bird Manukura: white plumage, pink bill and legs, dark eye |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a kiwi at work (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a kiwi walks, taps, buries its bill and draws it out.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 16 px, **When** it is seen as a still, **Then** ball, legs and long bill are left.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart: bill down, bill up.

### Edge Cases

- **Small sizes (16–24 px)**: streaks, bristles and toes are lost; the ball with its bill remains.
- **Reduced motion**: `probe` stands on both feet with the tip of its bill on the soil; `sniff` holds the head raised.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The kiwi MUST be seen from the side: an egg-shaped trunk with a high round back, a small head on a neck that
  runs into the trunk in a curve in every pose, at nape and breast, and no tail and no wing.
- **FR-002**: The bill MUST be long (about half as long as the trunk), slender and tapering, slightly curved down and pale, with a
  nostril at its tip and bristles at its base that point forward along it.
- **FR-003**: Two strong legs MUST reach the ground, the far one darker. Each foot MUST have three toes in front and a small one behind,
  above the ground. The heel joint MUST point backward.
- **FR-004**: The plumage MUST be brown with darker and lighter streaks running from neck to rump, the head grayer
  than the trunk, up to its front in every pose. The eye MUST be small and dark.
- **FR-005**: `probe` MUST begin with four steps, near and far foot in turn. A foot that carries weight MUST stand flat on its
  toes and move exactly with the ground.
- **FR-006**: On the way the tip of the bill MUST touch the ground twice and lift again.
- **FR-007**: Then the bird MUST stand, set the tip on the soil and push the bill in. The bill MUST be levered back and forth, drawn
  partly out, levered once more, pushed in up to the face, and drawn out. It MUST stay in one hole, a gap in the ground, and nothing
  of it may be seen below. The trunk MUST rock with the levers and tip forward.
- **FR-008**: Soil MUST rise on both sides of the hole, and before and beside the face at the deepest moment, in a color that parts
  from the bird. It MUST pass backward with the ground when the bird walks on.
- **FR-009**: Before the next steps the head MUST be raised.
- **FR-010**: `sniff` MUST hold the trunk upright and the head raised, above the back at the top of each sniff, and draw head and
  bill up and back at least four times, each time faster up than down; the feet stay where they are.
- **FR-011**: `white` MUST have white plumage with an outline that holds on a white page, pink bill and legs and a dark eye, not
  the red one of an albino.
- **FR-012**: In mono the bird MUST be ink with paper streaks and a paper eye with an ink pupil; `white` the reverse, in an ink
  outline. A paper line MUST part the soil from the head in it.
- **FR-013**: These MUST NOT be drawn: pecking at something seen; a worm being killed; a sun (the bird is nocturnal).
- **FR-014**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "kiwi" within a second.

## Sources

Opened on 2026-12-28.

- [Cunningham & Castro 2011](https://newzealandecology.org/nzje/2993/pdf), _N. Z. J. Ecol._ 35: 209–219, wild brown kiwi filmed
  at night: tap, "bill-tip sensory pad pressed briefly to the ground ahead"; probe, "from bill-tip only, to entire bill and part of
  face", with partial withdrawal and rocking of the whole body; conical holes; bristles held forward; "sniffing": "upright body
  posture, head and bill repeatedly drawn upwards and backwards in a series of audible 'sniffs'", toward observers and other kiwi.
- [Marchant & Higgins 1990](https://www.nzbirdsonline.org.nz/assets/95597/1725848672-002_north-20island-20brown-20kiwi.pdf)
  (HANZAB 1): "bill forced into ground with back-and-forth levering motion of head and neck"; rests with the bill on the ground,
  "forming tripod"; body, streaks, toes, colors of eye, bill and legs; bill straight in males, usually slightly curved in females.
- [NZ Birds Online](https://www.nzbirdsonline.org.nz/species/north-island-brown-kiwi): range; nocturnal; "dark brown, streaked"; walks slowly, tapping.
- [Martin et al. 2007](https://doi.org/10.1371/journal.pone.0000198), _PLoS ONE_ 2: e198: nostrils at the tip of the bill, small eyes.
- [Johnston & Mitchell 2021](https://doi.org/10.3390/d13110538), _Diversity_ 13: 538: "olfactory search with a raised bill", arcing
  sideways, which is not shown.
- [Yamasaki & Kameya 2022](https://doi.org/10.3312/jyio.54.215), _J. Yamashina Inst. Ornithol._ 54: 215–218: the Japanese name.
- [Pūkaha Mount Bruce 2011](https://www.scoop.co.nz/stories/SC1112/S00049/second-white-kiwi-brings-white-christmas-to-pukaha.htm):
  "a recessive white gene"; Manukura "is not an albino". [Color photographs of her](https://pukaha.org.nz/manukura/): pink bill,
  legs and toes, dark eye.
- Photographs: [a brown bird from the side](https://commons.wikimedia.org/wiki/File:Apteryx_mantelli_-Rotorua,_North_Island,_New_Zealand-8a.jpg),
  [a white one walking](https://commons.wikimedia.org/wiki/File:White_kiwi,_Mount_Bruce_National_Wildlife_Centre,_New_Zealand_05.JPG).
- Footage: [close, by torchlight](https://www.istockphoto.com/video/x-gm2258816456-0), New Zealand, kind not named: the face is at
  the ground for 0.3, 1.3 and 0.8 s; between, the bill comes about half out for 0.1 and 0.2 s; then the head is thrown up.
  [A brown kiwi on grass](https://www.istockphoto.com/video/x-gm2300652493-0), from the front: head raised for 3 s, later probing.
- Footage of a relative, _A. australis_ of Stewart Island: [by day from the side](https://commons.wikimedia.org/wiki/File:Kiwi_feeding_mason_bay_nz.ogv),
  a step every 0.45 s, the feet up to 0.8 of the trunk apart; [at night from the side](https://www.istockphoto.com/video/x-gm1425932059-0),
  the trunk tipped about 50° and the face down for 0.6 and 1.6 s, the bill half out between.

**What could not be confirmed**:

- How far head and bill move in one sniff, and how fast: no footage of sniffing from the side was found.

**Stylized**: steps take 0.6 s and are about half as long as in the footage; a tap follows every second step, more than the 12 to
35 a minute of walking birds; the levers come before the deep thrust, and the face stays down for only 0.36 s, because it hides the
bill; the soil lies in two heaps; a sniff goes up faster than down; the head is larger and the neck shorter than in life, the bill
thicker, its curve between the male's and the female's; the holes are equally far apart; the ground is a line.
