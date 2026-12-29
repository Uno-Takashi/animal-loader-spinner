# Feature Specification: Mute swan spinner

**Feature Branch**: `124-mute-swan` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are famous but take
some care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| English name / Japanese name | Mute swan / コブハクチョウ                                                           |
| Scientific name              | _Cygnus olor_                                                                        |
| Classification               | Aves, Anseriformes, Anatidae                                                         |
| Distribution                 | Europe and Asia; introduced in North America, Japan, Australasia and southern Africa |
| Why chosen                   | The swan of parks and fairy tales; its heart of two necks is known worldwide         |

What makes this species distinctive:

- **The heart**: two birds breast to breast, heads together, bills hanging, necks arched outward.
- **A long neck in an S** over a white body.
- **An orange bill with a black knob** at its base, larger in the male, and black skin up to the eye.
- **Cygnets on the back**, between the wings of a parent.

Whooper and tundra swans have a straight neck and a level bill, black and yellow, without a knob.

## Behavior options (`behavior`)

| ID              | Name             | Description                                                                                             | Default |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------- | ------- |
| `courtship`     | Courtship        | A pair makes the heart; one after the other draws its neck up, bows to the water and comes back into it | ✔       |
| `carry-cygnets` | Carrying cygnets | One swan glides with two cygnets between its wings, which look out and duck, each in turn               |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                  | Default |
| -------- | ------ | ----------------------------------------------------------- | ------- |
| `normal` | Normal | The adult plumage, white; the sexes differ in size and knob | ✔       |

The "Polish swan", a white morph of the young, is not offered: the adult differs in its legs only, which are under water.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as courting swans (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** two swans bow and their necks make a heart, which
   opens again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** the heads are together, **Then** the gap between the two necks is a heart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes**: from 24 px the heart is seen; at 16 px two long-necked swans, heads together.
- **Reduced motion**: `courtship` stands still in the heart; `carry-cygnets` with both cygnets looking out.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: `courtship` MUST show two swans from the side, breast to breast on one waterline, each facing the other.
- **FR-002**: The birds MUST be white, the bill orange with a black tip, the skin from the bill to the eye black, with a black
  knob on the upper side of the bill's base.
- **FR-003**: Each bird MUST go from the heart to an upright neck with a nearly level bill, then bow until the bill touches the
  water, then rise with the bill hanging, back into the heart.
- **FR-004**: In the heart the bills MUST meet in the middle, below the tops of the necks; the gap between the necks MUST be
  widest in its upper half and close toward the breasts. The heart MUST be held for about a second and open again.
- **FR-005**: The two MUST NOT be mirror images: the left bird is larger, with a larger knob, and leads, so that one stands
  while the other bows. Their heads MUST NOT cross or touch on the way.
- **FR-006**: A neck MUST keep its length, bend along all of it without a kink or a gap, and move without a jolt.
- **FR-007**: A ring MUST spread on the water from where each bill touches it, and not before.
- **FR-008**: The wings MUST be raised a little over the back, in `courtship` moving a little; the neck MUST always reach above
  them.
- **FR-009**: `carry-cygnets` MUST show one swan from the side, its neck in an S, with the water passing backward.
- **FR-010**: Two gray cygnets with dark bills MUST look forward from between its wings, the front one higher; they duck in
  turn behind the near wing, and at least one MUST always be seen.
- **FR-011**: In color a lake MUST lie behind the birds and mirror them, so that white birds hold on any page. In mono only thin
  lines of ink stand for the water.
- **FR-012**: In mono the birds MUST be ink, and a paper line MUST part neck from wing, wing from trunk, one bird from the
  other, the bowed bill from the breast, and the cygnets from the wings and from each other.
- **FR-013**: These MUST NOT be drawn: feet; the neck pressed back between high arched wings, the threat called busking; a
  yellow or black bill; a heart as a sign of its own.
- **FR-014**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "swans" within a second.

## Sources

Opened on 2026-12-28 and 29.

- Boase, H. (1959), "Notes on the display, nesting and moult of the Mute Swan", _British Birds_ 52: 114–123
  ([scan](https://archive.org/details/britishbirds5219unse_0)). On 15 August 1953 two birds "facing each other with the bases of
  their necks touching, their actual necks very erect and their bills level. First one and then the other made as though to dip
  its bill, but then did not lower its head much more than half way. This was repeated five or six times" (p. 117); after a dip
  the neck is drawn up in a narrow S, bill hanging (p. 118); before a mating necks touching, bills hanging, then dips (p. 119).
- [RSPB](https://www.rspb.org.uk/birds-and-wildlife/mute-swan): each spring pairs display, "bowing to each other with
  wings held aloft, before entwining their necks, often forming a heart shape"; "Newly hatched cygnets often hitch a ride on
  their parents’ backs for warmth, protection and to save energy"; the knob, larger in males.
- [HANZAB, vol. 1](https://www.nzbirdsonline.org.nz/assets/95597/1691919632-013_mute-20swan.pdf): of swans and geese in general,
  mutual head-dipping before mating (p. 1174); "in all Cygnus small young also habitually carried on back" (p. 1175); of this
  species, females smaller, wings on the water often partly raised, legs black, colors of bill, face and downy young (p. 1176).
- [Animal Diversity Web](https://animaldiversity.org/accounts/Cygnus_olor/): the curved neck and the bill pointing down, unlike
  other swans.
- Wikipedia, secondary: [mute swan](https://en.wikipedia.org/wiki/Mute_swan) (range, busking, the Polish swan) and [whooper
  swan](https://en.wikipedia.org/wiki/Whooper_swan) (its bill).
- Footage: [two wild birds in Berlin](https://www.youtube.com/watch?v=X3ioGSAeIh8), March 2022, from the side, wings folded.
  8.7 to 17 s: three rounds of heart and bow, 3.3 to 3.8 s each; to 28 s bows in turn, few hearts. The second bird
  follows after 0.4 to more than 1 s, so that one often stands over the other; which one begins changes. Bills at the water or
  under it. Mating at 67 to 76 s, then face to face again.
- Footage: [a pair in Florida](https://www.youtube.com/watch?v=NcuA3Dd63VY), 12 to 23 s: heart, bow, heart, wings raised
  throughout.
- Footage: [Lyon](https://commons.wikimedia.org/wiki/File:Cygnus_Olor_in_Lyon_2015-04-26.webm), 9 to 24 s: after mating, face to
  face, bills hanging, necks in arches and hearts, wings folded.
- Footage: [cygnets on the back](https://www.youtube.com/watch?v=zmoUE5jEQ2w): they look forward from between the wings, one higher,
  and vanish there again. [Photograph](https://commons.wikimedia.org/wiki/File:SchwanHuckepack.JPG): a downy back
  and one gray head between the wings.

**What could not be confirmed**:

- Which sex begins.
- How often cygnets duck and look out.

**Stylized**: drawn is a round before mating; the level bills (August, half a bow) and the deep bow (film, March) are joined;
the larger bird always leads; a bird's round takes 4 s instead of 3.3 to 3.8; the bow ends at the surface, though the head often
goes under; short trunks, long necks, large heads; two cygnets, larger than real ones; the lake is a panel.
