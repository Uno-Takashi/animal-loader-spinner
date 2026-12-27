# Feature Specification: Mallard spinner

**Feature Branch**: `098-mallard` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                              |
| ---------------------------- | ------------------------------------------------------------ |
| English name / Japanese name | Mallard / マガモ                                             |
| Scientific name              | _Anas platyrhynchos_                                         |
| Classification               | Aves, Anseriformes, Anatidae                                 |
| Distribution                 | North America, Europe, Asia and North Africa                 |
| Why chosen                   | The duck of ponds and parks, main ancestor of domestic ducks |

What makes this species distinctive:

- **It feeds standing on its head: only the rear, tail up, and the paddling orange feet are out of the water.**
- **The drake has a green head, a white neck ring, a brown breast, a black rear with a curled feather, and a white tail.**
- **The female is mottled brown, her orange bill marked with a dark saddle.**

The closest spinners are the American flamingo ([063](../063-american-flamingo/spec.md)), which feeds head down on long legs, and the
humpback whale ([091](../091-humpback-whale/spec.md)), of which only the flukes show: here the whole duck is seen.

## Behavior options (`behavior`)

| ID       | Name     | Description                                                                                                                | Default |
| -------- | -------- | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| `dabble` | Dabbling | Tips forward until the tail points up, feeds under water with paddling feet, comes back up, shakes its head, wags its tail | ✔       |
| `swim`   | Swimming | The webbed feet stroke in turn, seen through the water; now and then the tail wags                                         |         |

## Morph options (`morph`)

The two sexes in breeding dress, and the white of domestic ducks of the same species.

| ID       | Name             | Appearance                                                                             | Default |
| -------- | ---------------- | -------------------------------------------------------------------------------------- | ------- |
| `drake`  | Male             | Green head, white ring, brown breast, gray flanks, black rear with a curl, yellow bill | ✔       |
| `female` | Female           | Mottled brown, dark crown and line through the eye, orange bill with a dark saddle     |         |
| `white`  | White (domestic) | White, orange bill and feet, a drake's curl; the outline of the wild bird              |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable upside down (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a duck that stands on its head to feed is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 32 px beside the whale, the flamingo, the chicken and the penguin, **When** it is upside down, **Then** tail, rear and feet above the water tell it apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `swim` and `female` chosen together, **When** it is viewed, **Then** a mottled brown duck paddles past.

### Edge Cases

- **Small sizes (16–24 px)**: Outline, water line, tail and the turn upright have to be left; mottles and drops may be lost.
- **Reduced motion**: `dabble` rests upside down, `swim` afloat, both with the feet apart.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The duck MUST be seen from the side, facing right, over more than 75 % of the width of the frame, on a level line of water from edge to
  edge.
- **FR-002**: The water MUST cut the duck off in that one line. The part below it MUST be drawn too, in the same pose but paler, as seen through the
  water: without it the upright rear reads as a cone, and the swimming feet are lost.
- **FR-003**: It MUST have a long bill that is broad to its end, a round head on a slimmer neck, a trunk longer than deep, a short pointed tail, and
  webbed feet behind the middle of the trunk.
- **FR-004**: The drake MUST have a green head, a white ring at the foot of the neck, a brown breast, gray flanks, a black rear with a white patch in
  front of it, a white tail, a black curl that bends forward, a blue wing patch edged with white, a yellow bill and orange feet.
- **FR-005**: In `dabble` the head MUST go under before the trunk tips, and the trunk MUST then turn upright in less than half a second.
- **FR-006**: It MUST stay upright for more than 1 s and less than 2.7 s, as in the footage: tail at the top, about half of the trunk out, head and
  neck under water, the bill moving about. Tail and wing tips MUST stand apart in a V, the drake's curl on the side of the tail.
- **FR-007**: Meanwhile the feet MUST paddle in turn at the water line, on the side of the belly.
- **FR-008**: The trunk MUST be level again before the bill comes out, and the neck rises last.
- **FR-009**: Back upright it MUST shake its head, drops flying from it, and then wag its tail.
- **FR-010**: Once the bill is out, a drop MUST fall from its tip to the water. Waves MUST run off on both sides, highest as it tips over and as it comes back.
- **FR-011**: In `swim` the duck stays level, without nodding, and MUST move on a little with each stroke. Each foot MUST stroke once a second, in
  turn: the web open on the way back, folded on the way forward.
- **FR-012**: In `swim` the water MUST pass backward, and the tail MUST wag for less than 1.2 s, once a cycle.
- **FR-013**: Above the water a rim MUST run around the whole duck and hold on a white and on a dark page in every morph.
- **FR-014**: In mono the water MUST be a line of ink without an area; neck ring, eye and tail MUST be paper, the tail with a rim of ink.
- **FR-015**: The female MUST be mottled, with a dark crown, line through the eye and saddle on an orange bill, and the blue patch, but without ring,
  curl or white flank patch. The white one MUST be white all over but for bill, eye and feet.
- **FR-016**: These MUST NOT be drawn: a dive with the whole body under, a duck that flies up, food or bait in the bill, a rim below the water.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "duck" within a second.

## Sources

Opened on 2026-12-27.

- [Missouri Department of Conservation](https://mdc.mo.gov/discover-nature/field-guide/mallard): it feeds by "tipping forward so the head is
  underwater and the tail points up"; colors of both sexes, among them the dark saddle marks on the hen's orange bill.
- [Audubon](https://www.audubon.org/field-guide/bird/mallard): "submerging head and neck, up-ending, rarely by diving"; yellow bill, white neck ring,
  blue patch with white borders.
- [Wikipedia](https://en.wikipedia.org/wiki/Mallard): a curled tail feather in males, straight in females; domestic ducks come in wild colors, white
  and others.
- [Zhou et al. 2018](https://doi.org/10.1038/s41467-018-04868-4), _Nature Communications_ 9: an insertion in _MITF_ makes Pekin ducks white.
- Stanford, [Duck Displays](https://web.stanford.edu/group/stanfordbirds/text/essays/Duck_Displays.html): swimming males shake heads and tails.
- Clip of [a hen up-ending in Lyon](https://commons.wikimedia.org/wiki/File:Madame_Colvert_enseigne_le_plongeon_aux_petits.webm): upright 0.3 to 0.5 s
  after the head goes in, for 2.7 s and 1.0 s, back in 0.3 to 0.5 s with the head out last; the feet stroke in turn, 3 to 4 times a second.
- Clips of [a hen whose bill drips](https://commons.wikimedia.org/wiki/File:20240409_mallard_hen_canoe_meadows.webm), of [a drake that shakes and wags
  its tail](https://commons.wikimedia.org/wiki/File:Sinisorsa_sukii_ja_ravistelee_h%C3%B6yheni%C3%A4%C3%A4n,_rapsuttaa_jalalla_itse%C3%A4%C3%A4n.webm)
  ashore, the tail getting short and long, and of [a drake paddling in clear
  water](https://commons.wikimedia.org/wiki/File:2022-09-12_LJUBLJANA_Prule_ANSERIFORMES_Anas_platyrhynchos_MLAKARICA.webm), about a stroke a second.
- Photographs from the side: [a hen up-ended in
  Christchurch](https://commons.wikimedia.org/wiki/File:Mallard_%28Anas_platyrhynchos%29_diving_for_food,_New_Zealand.jpg), [a drake in
  Paris](https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_upending_JdP.jpg), [a swimming
  drake](https://commons.wikimedia.org/wiki/File:Male_mallard_duck_3.jpg) and [a white
  duck](https://commons.wikimedia.org/wiki/File:White_wild_duck.jpg) of the same build.
- Names: iNaturalist and the Wikipedia article in each language.

**What is stylized or could not be confirmed**:

- Upside down the feet paddle twice a second, slower than filmed, so that they can be followed.
- The surge in `swim` is chosen.
- No clip shows a shake right after the up-ending. Head shake and tail wag are filmed on their own; their place in the cycle is chosen.
- Head and neck under water are not seen in the footage; their pose follows the line of the body.
- How far domestic white ducks differ in build was not looked into; the photographed one has the wild outline.
