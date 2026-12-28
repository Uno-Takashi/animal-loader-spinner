# Feature Specification: Atlantic puffin spinner

**Feature Branch**: `111-atlantic-puffin` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                  |
| ---------------------------- | ---------------------------------------------------------------- |
| English name / Japanese name | Atlantic puffin / ニシツノメドリ                                 |
| Scientific name              | _Fratercula arctica_                                             |
| Classification               | Aves, Charadriiformes, Alcidae                                   |
| Distribution                 | North Atlantic; breeds on coasts and islands, winters out at sea |
| Why chosen                   | An icon of Iceland and the North Atlantic, known for its bill    |

What makes this species distinctive:

- **The bill**: a tall triangle, slate at the head, orange-red at the tip, a yellow ridge between.
- **The face**: a pale gray cheek in a black hood, an eye that looks triangular.
- **Black above, white below**; it stands upright, its orange legs in sight below the belly.
- **Billing**: two birds knock their bills together, side to side.

The horned puffin of the Pacific has a horn over the eye and no slate in its bill; the tufted puffin is black below too, with
golden plumes.

## Behavior options (`behavior`)

| ID        | Name            | Description                                                                                       | Default |
| --------- | --------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `billing` | Billing         | A pair face to face; the heads swing, the bills tap, first with one bill in front, then the other | ✔       |
| `flight`  | Whirring flight | One bird low over the sea, its short wings beating fast                                           |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                                             | Default |
| -------- | ------ | -------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal | The breeding dress; the sexes look alike                                               | ✔       |
| `white`  | White  | After the birds off New Brunswick: white plumage; bill, eye and feet keep their colors |         |

The winter dress (bill plates shed, face dark) is not offered: these birds are at sea then.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a pair of puffins (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** two puffins tap their bills, with a gap between the
   taps.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the bills cross, **Then** the one in front is told from the one behind.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes (16–24 px)**: two birds and the bills between them remain; eye and yellow lines are lost.
- **Reduced motion**: `billing` with the bills crossed, the left one in front; `flight` with the wings up in a V.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: `billing` MUST show two birds from the side, face to face, on their feet on one ground line, with two legs each
  in sight below the belly.
- **FR-002**: Back, crown and the collar round the neck MUST be black, belly white, cheek pale gray, feet orange. The dark
  skin round the red-rimmed eye MUST make a triangle with its point up, inside the cheek.
- **FR-003**: The bill MUST be a triangle, about as deep at its base as it is long and shorter than the rest of the head. From
  the head to the tip it MUST be slate, yellow and orange-red, with a yellow strip where it meets the face, a yellow rosette
  on the face at the gape, and a dark line from there to the tip.
- **FR-004**: The birds MUST swing their heads so that the bills cross and part again: three taps with the left bill in front,
  the last one held, then three with the right one in front. Between two taps a clear gap MUST be seen. The bill behind MUST
  NOT stick out below like a second jaw.
- **FR-005**: The two MUST NOT be mirror images: the left bird leans further forward with its head lower, and moves first; the
  right one answers a moment later.
- **FR-006**: The trunks MUST turn only a few degrees, and the feet MUST stay in place.
- **FR-007**: `flight` MUST show one bird from the side, nearly level, low over broken waves that pass backward, its white
  underside always in sight and its feet stretched back under the tail.
- **FR-008**: Both wings MUST grow out of the upper edge of the back and beat together, several times in a cycle: from a V
  over the back down to an inverted V below the belly, and up with the hand folded and trailing. They MUST slow down only at
  these two points.
- **FR-009**: In mono plumage and bill MUST be ink, belly and cheek paper; a paper line MUST part the front bill from what it
  crosses, and the near wing from the body.
- **FR-010**: An outline in a middle tone MUST hold every bird on white and on dark pages.
- **FR-011**: `white` MUST make the black plumage white, and leave bill, skin and feet as they are. In mono the bird is paper
  in an ink outline, with an ink bill.
- **FR-012**: These MUST NOT be drawn: a penguin's flippers or a belly on the feet; a horn over the eye or plumes; a bill as
  long as a toucan's or hooked like a parrot's; bills that grip each other, which is fighting.
- **FR-013**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "puffins" within a second.

## Sources

Opened on 2026-12-28.

- [Hinterland Who's Who](https://www.hww.ca/wildlife/birds/atlantic-puffin/) (Canadian Wildlife Federation): "A billing pair
  face each other and repeatedly tap their bills together by rapidly swinging their heads side to side"; sometimes neighbors;
  fights with locked bills; 300 to 400 wing beats a minute; the winter dress.
- [Liebig et al. 2018](https://lfs-resources.s3.amazonaws.com/j6/LFS_Journal_Vol_6_Part_7.pdf), _J. Lundy Field Soc._ 6:
  billing in courtship (after Johnsgard 1987), early in the season, up to six birds (after Conder 1950, confirmed).
- [Animal Diversity Web](https://animaldiversity.org/accounts/Fratercula_arctica/): billing only between mates, against
  Hinterland; 400 wing beats a minute.
- [PBS Nature](https://www.pbs.org/wnet/nature/blog/puffin-fact-sheet/): the horned and the tufted puffin.
- [Wikipedia](https://en.wikipedia.org/wiki/Atlantic_puffin), secondary: plumage, bill, yellow rosette, skin round the eye;
  flight "direct and low over the surface of the water"; at sea in winter.
- Footage of billing: [Audubon Seabird Institute](https://www.youtube.com/watch?v=EPab0oOcYtY), 12 s, and [University of New
  Brunswick](https://www.youtube.com/watch?v=JM_etvHWPrY), Machias Seal Island, 18 to 48 s: one bird low, one more upright;
  the bills lie side against side, one in front for about a second, then the other; now and then a bird rises, sinks or turns.
  [Lunga](https://www.youtube.com/watch?v=80HphAjBLQk), 3.6 to 4.1 s, the closest: a head shakes about 11 times a second, the
  bills in touch.
- Footage of flight: [Cornell Lab of Ornithology](https://www.youtube.com/watch?v=nz4kPuRjqOI): "up to 400 times a minute",
  "barely enough wing area to stay aloft", "basically in a straight line"; at 126 to 129 s, slowed, from the side: V, level,
  inverted V, up with folded wrist; the near wing as long as the bird, the flank in sight throughout.
- Photograph: ["Puffins Billing with
  onlooker!"](<https://commons.wikimedia.org/wiki/File:Puffins_Billing_with_onlooker!_(42458235572).jpg>), bill 0.5 of the
  rest of the head and about as deep as long; leg in sight 12 % of the height; one bill open.
- [Bond & Diamond 2016](https://doi.org/10.22621/cfn.v130i2.1837), _Can. Field-Nat._ 130: 140–145: white puffins off New
  Brunswick (2002 to 2009) and elsewhere; bill and feet unaffected.
- [Scottish Wildlife Trust](https://scottishwildlifetrust.org.uk/news/rare-white-puffin-spotted-on-handa-island/): one with a
  few black feathers and a largely orange bill.

**What could not be confirmed**:

- Which bird, or which sex, begins.
- Three taps to a side: the number varies in the footage.
- Two white birds together: the reports are of single ones.

**Stylized**: taps and wing beats come 2.5 times a second, slower than in life; the heads draw back further
than in the footage, and turn by a shorter bill and a narrower face; feet and trunks keep their place; the bills
stay closed, though a billing bird sometimes opens its own; the bill is 0.8 of the rest of the head and has no pale grooves in
the red; the near wing is 0.8 of the bird's length; `white` has no dark feathers left.
