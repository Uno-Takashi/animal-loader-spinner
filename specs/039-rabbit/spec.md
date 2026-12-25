# Feature Specification: Rabbit spinner

**Feature Branch**: `039-rabbit` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ウサギは追加してください。" (Please add the rabbit.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Rabbit (domestic rabbit) / ウサギ (カイウサギ)                                                                                      |
| Scientific name              | _Oryctolagus cuniculus_, the European rabbit, from which the pets descend. The Japanese hare (_Lepus brachyurus_) is another animal |
| Classification               | Mammalia, Lagomorpha, Leporidae                                                                                                     |
| Distribution                 | Kept as a pet all over the world                                                                                                    |
| Why chosen                   | One of the most familiar pets in Japan, with an outline everybody knows and a jump of joy that its keepers have a name for          |

What makes this species distinctive (what the motion and the shape take in):

- **Long, upright ears** close together on a round head, a round back, big hind legs with long feet that lie flat on the
  ground at rest, thin forelegs, and a short tail that is white underneath.
- **The binky**: it jumps into the air and twists its head and its body in opposite directions before it falls back to
  the ground, flinging its hind legs. It is play, a sign of a rabbit that is well.
- **Standing up**: it rises on its hind legs, ears erect, to explore.

The body is that of the Netherland Dwarf: short and compact, with a round head and large eyes. The closest spinner in
outline is the cat ([033](../033-cat/spec.md)), which stands with its face to the viewer and moves its tail; the rabbit sits in profile
and leaves the ground.

## Behavior options (`behavior`)

| ID         | Name        | Description                                                                                                                                                                                                    | Default |
| ---------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `binky`    | Binky       | It sits, crouches, and jumps. In the air the head turns toward the viewer and the hindquarters the other way, both hind legs flung out behind. It lands on its forefeet, then on its hind feet, and sits again | ✔       |
| `stand-up` | Standing up | From sitting it raises its trunk until it stands on its hind legs, holds still while one ear turns and the head moves a little, and comes down again                                                           |         |

Hopping along is left out: the red kangaroo of the same group is the one that hops.

## Morph options (`morph`)

Six colors of the Netherland Dwarf. Only colors differ. Lop ears are another shape and are out of scope.

| ID                | Name            | Appearance                                                                          | Default |
| ----------------- | --------------- | ----------------------------------------------------------------------------------- | ------- |
| `chestnut`        | Chestnut agouti | The wild color: brown, with a cream belly, chin, eye ring and underside of the tail | ✔       |
| `orange`          | Orange          | Orange, with white in the same places                                               |         |
| `black`           | Black           | Black all over, brown eyes                                                          |         |
| `blue`            | Blue            | Slate gray all over, blue-gray eyes                                                 |         |
| `himalayan`       | Himalayan       | White with black-brown ears, nose, feet and tail, and pink eyes                     |         |
| `ruby-eyed-white` | Ruby-eyed white | White all over, eyes with a ruby pupil and a pink iris                              |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a rabbit that jumps for joy (Priority: P1)

A person looking at the spinner sees a sitting rabbit in profile. It crouches, jumps, twists in the air with its hind
legs flung out, lands and sits. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The ears and the round back say "rabbit" at once, and the binky is the movement that belongs to
it alone.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the rabbit leaves the ground, that its head
turns while its legs fly out behind, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** the rabbit sits with both ears up and its feet on the
   ground.
2. **Given** a spinner on screen, **When** it jumps, **Then** the forefeet leave first, both hind feet push off together,
   and there is a clear gap between the feet and the ground.
3. **Given** a spinner on screen, **When** it is at the top of the jump, **Then** the head is turned to the viewer and
   both hind legs are stretched out behind.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the ears, the head and the body are one silhouette with the eye, the inside of the ear, the nose and the lines
of the cheek, the thigh and the hind foot cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the ears and the body can be told apart in every pose.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands
   out on both and stays in one piece.
2. **Given** a black or a white morph, **When** it is viewed on either background, **Then** its outline is visible.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (binky / standing up) and one of six morphs. With nothing specified, it is the chestnut
rabbit doing a binky.

**Why this priority**: Keepers want to pick the color of their own animal.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "standing up" behavior, **When** one cycle is watched, **Then** the forepaws leave the ground, the hind
   feet stay where they are, and the rabbit stands still for more than a second before it comes down.
2. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the toes, the nose and the lines are lost. The two ears, the round back and the gap
  under the jumping rabbit must remain.
- With reduced motion (prefers-reduced-motion) it stops sitting on the ground with its ears up, in both behaviors.
- The black morph is a dark gray and the white ones are off-white, each with a rim in a tone between, so that none
  disappears on a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw one rabbit in profile, sitting on the ground, with a line for the ground that shows
  how high it jumps.
- **FR-002**: There MUST be two long, upright ears, and at rest every part MUST be in the pose in which both behaviors
  begin and end.
- **FR-003**: The hind feet MUST be long and lie flat at rest. The near feet MUST have four toes each.
- **FR-004**: The tail MUST be short and round.
- **FR-005**: In the binky the forefeet MUST leave the ground first, both hind feet MUST push off together, the forefeet
  MUST land first and both hind feet together after them. It MUST be one jump per cycle, on the spot.
- **FR-006**: In the air the head MUST turn toward the viewer, by way of real in-between poses, so that the second eye
  comes into view, and both hind legs MUST be stretched out behind, one apart from the other. Both MUST be over before the hind
  feet carry weight.
- **FR-007**: It MUST NOT turn a somersault or roll over its back: the back stays up.
- **FR-008**: In "standing up" the trunk MUST rise steeply on both hind feet, be held for more than a second with the
  forepaws off the ground, and come down. One ear MUST turn by itself while it stands.
- **FR-009**: The following MUST NOT be drawn: pads on the soles, a long tail, claws, big front teeth, an open mouth,
  food, eyes that close in the air.
- **FR-010**: A foot that carries weight MUST NOT slide, no foot may sink into the ground, and the hind feet MUST swing
  clear of the ground on their way back and forward.
- **FR-011**: Only the Himalayan MUST have dark ears, nose, feet and tail. Only the Himalayan and the ruby-eyed white
  MUST have pink eyes. Only the chestnut and the orange MUST have a pale belly.
- **FR-012**: Mono MUST draw the body and the ground in the ink color, and the eye, the inside of the ear, the nose and
  the lines in the paper color. No such line may cut the silhouette in two.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Rabbit spinner**: one of the "spinners" of the spinner core. Its species ID is `rabbit`, its group `mammals`.
- **Palette**: body, far side, rim, light parts, points, inside of the ear, lines, eye, iris, glint, ground.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one jump and more than one second of rest.
- **SC-002**: Every part is in the same position at the start and the end of the cycle, and stays inside the frame.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- A binky every three seconds is far more often than a real rabbit does one.
- The ears are drawn as long as the head. Those of the Netherland Dwarf are notably short, and would make it a hamster
  at the size of an icon.
- The colors are representative colors for the design. The dark ticking of the chestnut coat is not drawn. Broken
  patterns and lop-eared breeds are out of scope.

## Sources

- The binky: "jumping rapidly whilst shaking head and flinging hindlimbs to the side", listed as a positive indicator,
  and rearing ("peri-scoping") as another: Cohen & Ho (2023), "Review of Rat (_Rattus norvegicus_), Mouse (_Mus
  musculus_), Guinea pig (_Cavia porcellus_), and Rabbit (_Oryctolagus cuniculus_) Indicators for Welfare Assessment",
  _Animals_, [doi:10.3390/ani13132167](https://doi.org/10.3390/ani13132167) (read)
- "Running and hopping or twisting in the air" as playful behavior, in pet rabbits: Rooney et al. (2014), "The current state of welfare,
  housing and husbandry of the English pet rabbit population", _BMC Research Notes_ 7, 942,
  [doi:10.1186/1756-0500-7-942](https://doi.org/10.1186/1756-0500-7-942) (read)
- That it "jumps into the air and twists its head and body in opposite directions (sometimes twice) before falling back
  to the ground", standing in one place or running:
  [The Language of Lagomorphs](https://languageoflagomorphs.com/did-you-say-binky) (read; a keepers' page)
- "Standing up on hind legs with erect ears": Dal Bosco et al. (2019), "Housing Rabbit Does in a Combi System with
  Removable Walls: Effect on Behaviour and Reproductive Performance", _Animals_ 9, 528,
  [doi:10.3390/ani9080528](https://doi.org/10.3390/ani9080528) (read); rearing in young domestic rabbits: Kaźmierczak
  et al. (2019), "Behaviour of domestic rabbits during 2 weeks after weaning", _Archives Animal Breeding_ 62, 49,
  [doi:10.5194/aab-62-49-2019](https://doi.org/10.5194/aab-62-49-2019) (read)
- Four toes on each hind foot, four and a dewclaw on each forefoot; the whole foot on the ground at rest; hair instead
  of pads: [Wikipedia, Rabbit](https://en.wikipedia.org/wiki/Rabbit) (read)
- The coat of the wild form with black and brown, paler below; the tail white underneath:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Oryctolagus_cuniculus/) (read)
- The short, compact body, round head, large eyes and short upright ears of the breed:
  [Wikipedia, Netherland Dwarf rabbit](https://en.wikipedia.org/wiki/Netherland_Dwarf_rabbit) (read)
- All six colors as varieties of the breed, and the eyes of the black (brown), the blue (blue-gray) and the ruby-eyed
  white (ruby pupil, pink iris): [a Japanese page on the breed](http://www.asahi-net.or.jp/~ns4h-nkym/nether) (read)
- Dark ears, nose, feet and tail and pink irises of the Himalayan:
  [Wikipedia, Himalayan rabbit](https://en.wikipedia.org/wiki/Himalayan_rabbit) (read)

What could not be confirmed:

- **How a binky runs in detail**: no video could be looked at. That the forefeet leave and land first, the height, the
  duration, the direction of the twist, the legs stretched out behind rather than to one side, and the ears that trail are a stylization. That head and body twist in
  opposite directions comes from the keepers' page alone.
- **How long a rabbit stands**, and that one ear turns meanwhile. Both studies of rearing are about rabbits on farms.
- The white belly of the orange coat and the eyes of the chestnut and the orange are general knowledge.
