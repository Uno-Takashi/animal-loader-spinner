# Feature Specification: Great white pelican spinner

**Feature Branch**: `130-great-white-pelican` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are famous but take
some care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                  |
| ---------------------------- | ---------------------------------------------------------------- |
| English name / Japanese name | Great white pelican / モモイロペリカン                           |
| Scientific name              | _Pelecanus onocrotalus_                                          |
| Classification               | Aves, Pelecaniformes, Pelecanidae                                |
| Distribution                 | Southeastern Europe to western India, Africa south of the Sahara |
| Why chosen                   | The big white bird with a bag under its bill is known everywhere |

What makes this species distinctive:

- **The bill**, half to two thirds as long as the body afloat, with a small red hook, and **the pouch** under all of its
  lower half, which bows out under water and fills like a landing net.
- **Naked skin round a dark eye**, and a short shaggy crest on the nape.
- **White**, with black flight feathers that the folded wing nearly hides.

The brown pelican dives from the air; this species fishes while it swims.

## Behavior options (`behavior`)

| ID      | Name     | Description                                                                                       | Default |
| ------- | -------- | ------------------------------------------------------------------------------------------------- | ------- |
| `scoop` | Scooping | The bill dips and opens, the pouch swells; out of the water it drains, then the bill tips up      | ✔       |
| `yawn`  | Yawn     | The head sinks back, the bill opens, the pouch inside out; then once more with the neck stretched |         |

## Morph options (`morph`)

Natural forms, not breeds. An option also changes the length of the crest (core FR-027).

| ID         | Name           | Appearance                                                                                      | Default |
| ---------- | -------------- | ----------------------------------------------------------------------------------------------- | ------- |
| `adult`    | Adult          | White, pink skin round the eye, yellow pouch, as outside the breeding season                    | ✔       |
| `breeding` | Breeding adult | Rosy, a yellow patch on the breast, a longer crest, a stronger yellow; the female's orange skin |         |
| `juvenile` | Juvenile       | Brown, darker on the wings, breast and belly pale; bill, pouch, skin and feet gray              |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a fishing pelican (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a white bird dips a long bill,
   and a yellow bag swells under it and empties.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** it stands next to the mallard, **Then** the bill with its
   light bag tells them apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes**: at 16 px body, bill and pouch are left.
- **Reduced motion**: `scoop` stands with the bill hanging, the pouch swollen, water running out; `yawn` with the head
  on the back, the bill wide open, the pouch turned up.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST float in side view, facing right, high on the water, and paddle with one webbed foot after
  the other under it.
- **FR-002**: The bill MUST be 0.6 to 0.8 times as long as the body with the tail, its upper half a flat lid with a red
  hook at the end. The pouch MUST hang from the whole lower half of the bill, below it, at every time.
- **FR-003**: The adult MUST be white within a gray-brown edge, with a slightly darker folded wing, at whose end black
  feathers show, a bluish gray bill, a yellow pouch, pink skin round a dark eye, and a crest at the nape, clear of
  throat and wing.
- **FR-004**: `scoop` MUST show in this order: the neck reaches forward and down, the rump rises, the bill opens on the
  way down by 28 to 45°; under water it closes and the pouch swells; the head comes up with a full pouch; the bill hangs
  by 45 to 65°, its tip just above the water, while the pouch shrinks to less than half; it swings above level; it sinks
  until its tip is at the water.
- **FR-005**: While the pouch shrinks, water MUST run from the edge of the bill near its tip, down to a ring on the
  water, and at no other time. Where the bill goes in, drops MUST fly up from the water and fall back.
- **FR-006**: `yawn` MUST show in this order: the head sinks onto the back, the upper half of the bill rises to 25 to
  45° above level, the lower half swings to about level and rests on the breast, and the pink inside of the pouch arches
  up between them, short of the tip, with hardly any bag left below; the bill closes; the neck stretches; the bill opens
  again, now with the pouch hanging and no pink.
- **FR-007**: The neck MUST keep its length, bend along all of it, stay joined to trunk and head, and move without a
  jolt.
- **FR-008**: The morphs MUST differ as the table above says.
- **FR-009**: Below the water line the same bird MUST be seen, paler, its bill dark. The water is a blue pool in color
  and only a thin line in mono.
- **FR-010**: In mono the bird MUST be ink, the pouch and the inside of the mouth paper within an outline of ink.
- **FR-011**: These MUST NOT be drawn: a fish or blood; a pouch on the upper half of the bill; a dive from the air; open
  wings.
- **FR-012**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "pelican" within a second.

## Sources

Opened on 2026-12-29 and 30.

- Wikipedia, [great white pelican](https://en.wikipedia.org/wiki/Great_white_pelican), after the _Handbook of the Birds
  of the World_: "the lower bill bows out, creating a large pouch which fills with water and fish. As it lifts its head,
  the pouch contracts, forcing out the water but retaining the fish"; the colors of every morph.
- Wikipedia, [Rosapelikan](https://de.wikipedia.org/wiki/Rosapelikan) (German), after the same handbook: crest up to 14
  cm at the start of the breeding season, shorter in the female, her orange skin, the juvenile's brown and gray.
- Wikipedia, [pelican](https://en.wikipedia.org/wiki/Pelican), of the genus: they float high; the bill is often pressed
  on the breast to empty the pouch; the brown pelican's dive.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Pelecanus_onocrotalus/): this pelican "will let the water
  drain, and then is able to swallow the fish". [San Diego Zoo](https://animals.sandiegozoo.org/animals/pelican), of the
  genus: they "throw back their head and swallow".
- Footage: [Adventure World, Japan](https://www.youtube.com/watch?v=SNIHrA3Sqis): neck arched forward, head under for
  about 0.8 s, rump up, wings lifted.
- Footage: [a flock](https://www.youtube.com/watch?v=m3zbsSccOmA) on open water, 106 to 109 s, one bird from the side:
  head out, the bill 84 to 50° down, tip in the water, while the bag slims for 0.7 s; level to swallow 0.3 s later.
- Footage: [Sunshine Aquarium, Tokyo](https://www.youtube.com/watch?v=UCB6tm_40GI), 102 to 107 s: under water the bill
  opens to about 50°, the pouch is full when the lid closes on it 0.2 s later, then shrinks, at half its width still
  under water.
- Footage: N. Kimura, [pelican yawns](https://www.youtube.com/watch?v=r_0kLMkivzk) at Tama Zoological Park, 143 to 151
  s, one bird from the side, on land: both openings of `yawn` in one run, 2.9 and 2.8 s, the first labeled "gular pouch
  invert": chin on the back, lower half on the breast.
- Photographs: Commons, [adult
  afloat](https://commons.wikimedia.org/wiki/File:Pelecanus_onocrotalus_-_Great_White_Pelican_05.jpg): bill 0.48 of the
  body; iNaturalist [92821864](https://www.inaturalist.org/observations/92821864), a young bird: 0.72;
  [316950052](https://www.inaturalist.org/observations/316950052), a brown juvenile.

**What could not be confirmed**:

- Where along the bill the water runs out.
- When the rosy tinge is strongest: English sources say in the breeding season, the German one in fresh plumage in
  October.
- A yawn afloat.

**Stylized**: bill, head and neck are enlarged to read at 16 px; the pouch comes up full and empties with the tip above
the water, so that the streams are seen; the wings stay folded; the head goes under only to the eye; the yawn is put on
the water, the crest lifted; no knob on the breeding bird's forehead; the pool is a panel.
