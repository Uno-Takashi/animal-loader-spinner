# Feature Specification: Koi spinner

**Feature Branch**: `126-koi`

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (Also famous animals that are hard to
tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md)

## Species profile

|                              |                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| English name / Japanese name | Koi / ニシキゴイ                                                                       |
| Scientific name              | _Cyprinus rubrofuscus_; in most papers and in the Japanese standard _Cyprinus carpio_  |
| Classification               | Actinopterygii, Cypriniformes, Cyprinidae                                              |
| Distribution                 | Bred for color in Niigata, Japan, since the early 19th century; now in ponds worldwide |
| Why chosen                   | The ornamental fish of garden ponds                                                    |

What makes this species distinctive:

- **Bursts**: a few tail beats, then a straight glide. It turns by bending into a C.
- **Seen from above**: a slim spindle, two round pectoral fins like fans, eyes at the sides of the head, two pairs of barbels.
- **Red patches on white**, and other varieties.

The goldfish here is a deep fish seen from the side, with a big forked tail and no barbels.

## Behavior options (`behavior`)

| ID           | Name            | Description                                                                                          | Default |
| ------------ | --------------- | ---------------------------------------------------------------------------------------------------- | ------- |
| `swim-round` | Swim in circles | Tail beats, a glide with the fins spread, a bend into a C, the flip of the tail; twice makes a round | ✔       |
| `hover`      | Hover           | It stays where it is; both pectoral fins open and turn edge-on together, and the tail sways          |         |

## Morph options (`morph`)

Varieties, bred by people, under their Japanese names.

| ID       | Name                               | Appearance                                                                       | Default |
| -------- | ---------------------------------- | -------------------------------------------------------------------------------- | ------- |
| `kohaku` | Kohaku / 紅白                      | White with red patches                                                           | ✔       |
| `sanke`  | Sanke (Taisho Sanshoku) / 大正三色 | White with red patches and small black ones                                      |         |
| `showa`  | Showa (Showa Sanshoku) / 昭和三色  | Black with red and white patches, the bases of the pectoral fins black           |         |
| `tancho` | Tancho / 丹頂                      | White with one round red patch in the middle of the head, between the eyes       |         |
| `ogon`   | Ogon / 黄金                        | Gold all over, no patch; light edges of the scales stand for the shine           |         |
| `asagi`  | Asagi / 浅黄                       | A blue back with a light net, a pale head, red at the bases of the pectoral fins |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a koi in a pond (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a red and white fish seen from above glides, bends and comes back.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 16 px, **When** it is looked at, **Then** a slim fish with two round fins stands out and is seen to bend.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the six morphs in color at 32 px, **When** they are put side by side, **Then** no two look the same.

### Edge Cases

- **Small sizes (16–24 px)**: barbels and eyes are lost.
- **Reduced motion**: straight, both fins spread, in `swim-round` as at the start of the glide, without a ring.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The koi MUST be seen from straight above, over more than half of the frame: a spindle about four times as long as wide, widest in
  front of its middle.
- **FR-002**: It MUST have a round pectoral fin on each side behind the head, eyes at its sides, two pairs of barbels that stand out from
  the mouth forward and to the side, the dorsal fin as a thin pale line along the middle of the back, and a tail blade with a notch, narrower than the trunk.
- **FR-003**: In `swim-round` it MUST glide with its body straight and both pectoral fins spread.
- **FR-004**: To turn, it MUST bend to one side into a C: the head turns first, the bend runs back to the tail, and the tail flips back past the middle. The fins
  stay out.
- **FR-005**: Its tail MUST then beat to both sides, less and less, the wave running back to the tip.
- **FR-006**: Two such halves MUST make one round, always turning to the same side. The koi MUST always move the
  way its nose points, also in the bend, on a path without a corner.
- **FR-007**: A double ring on the water MAY spread and fade where the tail swept in the bend. It MUST NOT touch the koi.
- **FR-008**: In `hover` the koi MUST stay within a tenth of its length. Its two pectoral fins MUST beat together: broad while
  they sweep back, edge-on while they come forward. Its tail sways slowly.
- **FR-009**: Trunk and tail MUST be one unbroken outline in every bend; the pectoral fins MUST stay at their roots.
- **FR-010**: The colors MUST be those of the table above. Patches, disc, net and dorsal fin MUST lie on the koi and bend with it.
- **FR-011**: In mono the koi MUST be ink, with a paper ring around each eye, and stay a solid fish at 32 px: one short paper patch on the trunk, in
  `showa` a second one near the tail, in `tancho` the disc, in `asagi` the net. The `ogon` is all ink. Black patches and the dorsal fin are not drawn.
- **FR-012**: These MUST NOT be drawn: a fish from the side, veil fins, whiskers as long as a catfish's, a mouth that gapes at the surface.
- **FR-013**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "koi" within a second.

## Sources

Opened on 2026-12-29, papers compared with Crossref.

- [Yang, Wu, Yu & Tong 2010](https://doi.org/10.5226/jabmech.1.30), _J. Aero Aqua Bio-mech._ 1: 30–38, full text: "Burst-and-coast swimming happens
  very frequently in koi carp"; the front 0.4 of the body stays straight, the wave grows from there to the tail.
- [Wu, Yang & Zeng 2007a](https://doi.org/10.1242/jeb.001842), _J. Exp. Biol._ 210: 2181–2191, abstract: bursts of several beats or of half a beat, then a coast.
- [Wu, Yang & Zeng 2007b](https://doi.org/10.1242/jeb.009787), _J. Exp. Biol._ 210: 4379–4389, abstract: in a routine turn the koi bends into a C, which does most of
  the turning, then body and tail flip back.
- [Afridi et al. 2025](https://doi.org/10.1098/rspb.2025.0474), _Proc. R. Soc. B_ 292, full text, and [iNaturalist](https://www.inaturalist.org/taxa/187316): the
  koi as _C. rubrofuscus_.
- [JAS 0020:2022](https://www.maff.go.jp/j/jas/jas_kikaku/attach/pdf/kokujikaisei-50.pdf), the Japanese standard for nishikigoi: every variety of the table, with
  photographs from above: 0.21 to 0.28 as wide as long, the dorsal fin a pale line over red and black. The ogon stands under
  "hikari-muji": no pattern, shining all over.
- [All Japan Nishikigoi Promotion Association](https://jnpa.info/en/nishikigoi/varieties/type/tancho/): the disc of the tancho lies in the center of the head,
  between the eyes.
  [Zen Nippon Airinkai](https://zna.jp/koi/): the origin in Niigata.
- Footage, from above:
  - [One in a park](https://commons.wikimedia.org/wiki/File:Koi_carp_in_a_park.webm), a round to its left (13–25 s): a bend of 150° in 2.3 s, a glide
    of 1.9 s with the fins spread, a bend of 70° (the tail stays on the old line, then flips over), slow beats with a ring on the water, a third
    bend.
  - [Several](https://commons.wikimedia.org/wiki/File:Koiinapond-swimming-fall-2011.ogv), camera aslant: a yellow one turns 180° in a C (1.25–3.5 s), fins
    spread.
  - [A kohaku in a tub](https://www.youtube.com/watch?v=rLHg9p4Y4_M): calm beats between two bends (0–6 s), both fins out.
  - [Another](https://www.youtube.com/watch?v=EJfYDGyHHek), in open water, stays where it is: both pectoral fins go back broad (2.7–3.0 and
    3.5–3.8 s) and come forward narrow (3.1–3.4 and 3.9–4.2 s), together.
- Photographs from above: [sanke](https://commons.wikimedia.org/wiki/File:4_year_old_Sanke.jpg) (of its length: 0.19 wide at 0.3, pectoral fins from 0.27, 0.40 from tip
  to tip, dorsal fin from 0.4 to 0.7, tail blade 0.15), [kohaku](https://commons.wikimedia.org/wiki/File:Kohaku3.JPG),
  [showa](https://commons.wikimedia.org/wiki/File:6_year_old_Showa.jpg), [asagi](https://commons.wikimedia.org/wiki/File:Koi_asagi.jpg);
  [barbels](https://commons.wikimedia.org/wiki/File:Red_and_white_carp_in_the_river.jpg).

**What could not be confirmed**:

- How often koi hold their place like this: other clips show one fin beating or both held out.

**Stylized**: a round takes 6 s, not 11.5, and has two equal bends of 180°, always to the left; both are tighter than in the clips; a beat of the fins in `hover` takes
1.2 s, not 0.8; the eyes are larger; the tail, which stands on edge, shows its notch and is wider than in life; the patches are placed for small sizes.
