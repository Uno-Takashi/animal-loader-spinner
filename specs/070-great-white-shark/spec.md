# Feature Specification: Great white shark spinner

**Feature Branch**: `070-great-white-shark` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                   |
| ---------------------------- | ----------------------------------------------------------------- |
| English name / Japanese name | Great white shark / ホホジロザメ                                  |
| Scientific name              | _Carcharodon carcharias_                                          |
| Classification               | Chondrichthyes, Lamniformes, Lamnidae                             |
| Distribution                 | Seas all over the world, mostly temperate ones                    |
| Why chosen                   | The shark that people everywhere think of when they hear the word |

What makes this species distinctive:

- **It swims up and glides down.** On the way down the tail is still; only the way back up costs work.
- **A cone of a snout, long gill slits, a tall dorsal fin and a crescent tail** with lobes of nearly the same length.
- **Gray above and white below**, with an abrupt border.

## Behavior options (`behavior`)

| ID           | Name                | Description                                                                                         | Default |
| ------------ | ------------------- | --------------------------------------------------------------------------------------------------- | ------- |
| `swim-glide` | Swim up, glide down | Three beats of the tail carry it up; then it tips over and glides down with the tail and body still | ✔       |
| `spy-hop`    | Spy-hop             | The body stands up steeply, the head comes out of the water, looks around and goes back under       |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                          | Default |
| -------- | ------ | ----------------------------------- | ------- |
| `normal` | Normal | The wild form, slate gray and white | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a great white shark that saves its strength (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a great white shark is recognized, and one sees that it
   works on the way up and rests on the way down.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the tail beats, **Then** the outline alone shows it.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `spy-hop`, **When** the shark is highest, **Then** eye, mouth and teeth are above the surface and the fins below it.

### Edge Cases

- **Small sizes (16–24 px)**: The outline with dorsal fin and tail, and the tilt up and down have to be left. Teeth, gill slits and specks
  may be lost.
- **Reduced motion**: `swim-glide` rests level with a straight body, `spy-hop` with the head out of the water.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shark MUST be seen from the side, facing right, with the near pectoral fin over the body. It MUST fill more than three
  quarters of the width of the frame.
- **FR-002**: The snout MUST narrow to a blunt cone. The eye MUST be above the mouth and in front of its corner, and the mouth MUST show teeth.
- **FR-003**: There MUST be five long gill slits, all in front of the pectoral fin.
- **FR-004**: The first dorsal fin MUST be tall and begin behind the base of the pectoral fin, over its inner margin. The pectoral fin MUST be long. The second dorsal and the anal fin MUST be
  minute, and the pelvic fins lie in front of the anal fin.
- **FR-005**: The tail fin MUST be an upright crescent whose upper lobe is only a little longer than the lower one, with a keel at its base.
- **FR-006**: The back MUST be gray and the belly nearly white, with one sharp, irregular border from the snout to the tail. The gray
  MUST be visible on light and dark pages.
- **FR-007**: In `swim-glide` the shark MUST rise with its nose up during three beats of the tail, and then sink with its nose down while tail and
  body are still. In color, specks in the water pass by and show the way it travels.
- **FR-008**: The tail MUST beat from side to side. Seen from here it gets narrow and wide, the fin stays upright, and each part of
  the body follows the one in front of it.
- **FR-009**: In `spy-hop` the shark MUST begin under the surface, rise until the body is steep and eye and mouth are out of the
  water, stay there for more than a second while the head looks to one side and the other, and sink back. Its fins MUST stay under water.
- **FR-010**: These MUST NOT be drawn: a tail that beats up and down, an eye that closes (it has no nictitating membrane), a leap out
  of the water, prey, blood and a bite.
- **FR-011**: In mono the animal MUST be ink, with eye, mouth, gill slits, keel and a line around the pectoral fin in paper. The specks and
  the body of water MUST be left out. The surface MUST pass behind the animal, with a gap on both sides.
- **FR-012**: One cycle MUST be 2–6 seconds, without a jump at the seam and without leaving the frame.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "great white shark", not "dolphin".

## Sources

Opened on 2026-12-26.

- [Watanabe et al. 2019](https://doi.org/10.1242/jeb.185603), "Swimming strategies and energetics of endothermic white sharks during
  foraging", _Journal of Experimental Biology_ (abstract only): loggers on eight sharks; all but one glided without power on
  descents, which made deep dives 29 % less costly than swimming at the surface.
- [Flinders University on the same study](https://news.flinders.edu.au/blog/2019/03/17/sink-or-swim-white-sharks-do-both/), with
  its last author: they "did not swim down, but instead sank", going back up costs energy, and this "yo-yo diving" is more efficient than
  swimming horizontally.
- [Del Raye et al. 2013](https://doi.org/10.1098/rspb.2013.0836), "Travelling light", _Proceedings of the Royal Society B_ (full
  text): passive descents without tail beats, confirmed with an accelerometer on one shark; the species has to swim all the time to breathe.
- [Gleiss et al. 2011](https://doi.org/10.1038/ncomms1350), "Convergent evolution in locomotory patterns of flying and swimming
  animals", _Nature Communications_ (abstract only): sharks and pinnipeds alternate gliding and powered swimming.
- [Save Our Seas Foundation](https://saveourseas.com/worldofsharks/species/white-shark): spy hopping to look at objects above the
  surface; curious, with good eyesight; dark gray above, white below; a symmetrical tail.
- [Azevedo et al. 2022](https://doi.org/10.3390/biology11121735), "Sex Differences in the Individual Behaviour of Bait-Attracted White
  Sharks", _Biology_ (full text): the spy hop is one of the surface behaviors recorded in South Africa.
- [Florida Museum](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/): conical snout, long gill slits, the
  dorsal fin over the inner margin of the pectoral fin, minute second dorsal and anal fins, crescent tail, one keel, abrupt border of the colors.
- [Wikipedia](https://en.wikipedia.org/wiki/Great_white_shark): no nictitating membrane.
- Footage: [a clip from a cage](https://commons.wikimedia.org/wiki/File:Great_white_shark_as_seen_from_a_cage.webm). At 2:06–2:18 and
  3:05–3:18 a shark passes from the side: the tail narrows to a line and widens while it beats, then the shark goes down nose first for
  several seconds with the tail still. The place is not given.
- Photographs from Guadalupe Island: [from the side](https://commons.wikimedia.org/wiki/File:White_shark_with_PSAT.jpg), five gill
  slits; [a spy hop from below the surface](https://commons.wikimedia.org/wiki/File:Great_white_shark_at_Guadalupe_Island.png), one shark, the
  body steep and the head out.

**What could not be confirmed**:

- The pace and the depth: a real dive takes minutes and goes down tens of meters. Three beats and two seconds of gliding stand for it.
- The angles, up to 19° up and 17° down: by eye, from the footage.
- How long a spy hop lasts, and that the tail keeps beating and the head turns during it.
- That the pectoral fins tilt a little between the way up and the way down.
- The mouth, open enough to show teeth, is common in photographs; no source says how often.
