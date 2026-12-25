# Feature Specification: Hercules beetle spinner

**Feature Branch**: `049-hercules-beetle` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ヘラクレスオオカブトは追加してください。" (Do add the Hercules beetle.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Hercules beetle / ヘラクレスオオカブト                                                                                                                                      |
| Scientific name              | _Dynastes hercules_                                                                                                                                                         |
| Classification               | Insecta, Coleoptera, Scarabaeidae, Dynastinae                                                                                                                               |
| Distribution                 | Southern Mexico to Bolivia and the Lesser Antilles; the form best known in Japan comes from Guadeloupe and Dominica. Many local forms are named as subspecies or as species |
| Why chosen                   | The most famous foreign beetle in Japan, with two long horns that everybody recognizes                                                                                      |

What makes this species distinctive (what the motion and the shape take in):

- **Two horns that work as tongs**: the longer one grows out of the thorax and curves down, the shorter one stands on
  the head and curves up. Moving the head opens and shuts them.
- **The free part of the upper horn is almost as long as the rest of the body** in a major male. Thorax and upper horn
  together are longer than the rest (78 against 48 mm in Beebe's measurements).
- **Rusty fur on the underside of the upper horn.**
- **Olive wing cases with scattered black spots**, which turn black in humid air.
- **The victor rears up**: with a rival in its grip it stands almost vertically on the hind feet and the tip of the abdomen.

The closest spinner is the Japanese rhinoceros beetle ([034](../034-rhinoceros-beetle/spec.md)). That one flips up one
long forked horn on a sloping trunk; this one shuts two smooth, single-tipped horns on a level log, and has wing cases of
another color than its thorax.

## Behavior options (`behavior`)

| ID        | Name    | Description                                                                                                                                                                                      | Default |
| --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `pincer`  | Pincer  | The head tips down and the horns spread wide; the head swings up and they shut. They hold, open halfway and shut once more                                                                       | ✔       |
| `rear-up` | Rear up | The horns shut, the body dips and rises steeply onto the hind feet and the tip of the abdomen, the other four legs stretched out in the air. It stays up for two seconds, comes down and lets go |         |
| `bow`     | Bow     | The front legs bend and stretch, and the front of the body jigs up and down three times. Then a pause                                                                                            |         |

## Morph options (`morph`)

These are not breeds: they are two states of one and the same animal, which is olive in dry air and black in humid air.

| ID       | Name              | Appearance                                                                      | Default |
| -------- | ----------------- | ------------------------------------------------------------------------------- | ------- |
| `normal` | Olive (dry air)   | Olive-yellow wing cases with black spots; everything else black                 | ✔       |
| `dark`   | Black (humid air) | Blackish wing cases on which the spots can hardly be seen; the rest is the same |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a Hercules beetle by its horns (Priority: P1)

A person looking at the spinner sees a beetle from the side, with yellow-olive wing cases and two long black horns, one
above the other. The horns open and shut like tongs. The motion repeats without a break and conveys that something is
loading.

**Why this priority**: The two horns are what everybody knows the species by, and gripping is what they are for.

**Independent Test**: Show the spinner, watch one cycle, and confirm that only the lower horn moves against the body, that
the horns shut twice, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** the upper horn is longer than the lower one, and there is
   a clear gap between them.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the horns spread wide, shut faster than they
   opened, and do not cross.
3. **Given** a spinner on screen, **When** it is watched, **Then** no foot moves.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the beetle is one silhouette with the spots, the eye and the joint of the back cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and confirm
that the two horns and the gap between them can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant on a dark background, **When** it is viewed, **Then** the black horns and legs stand out by
   a lighter rim.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands out on
   both.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses one of three behaviors and one of two states of color. With nothing specified, it is the olive beetle
opening and shutting its horns.

**Why this priority**: The rise is the most spectacular thing this beetle does, and the black state is well known to keepers.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "rear up" behavior, **When** one cycle is watched, **Then** the horns shut first, the front feet leave the
   log before the middle feet, the hind feet stay, and the middle feet land before the front feet.
2. **Given** the "bow" behavior, **When** one cycle is watched, **Then** the front of the body goes down three times while
   all feet stay where they are.
3. **Given** the dark morph, **When** it is viewed, **Then** only the wing cases differ.

---

### Edge Cases

- At small sizes (around 16 pixels) the spots, the teeth, the claws and the fur blur together. The light wing cases, the
  dark front and the open tongs must remain.
- With reduced motion (prefers-reduced-motion) "pincer" and "bow" show it on all six feet with the horns half open.
  "Rear up" shows the raised pose: horns shut, on the hind feet and the tip of the abdomen. There the whole scene is a little
  smaller, because the motion needs the room above it.
- Pure black would disappear on a dark background: the black parts are a dark gray with a lighter rim.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw a major male in profile, head to the right, on a level log.
- **FR-002**: The upper horn MUST grow out of the thorax without a step, be the longer one, curve down to a single tip, have
  a tooth on its underside and rusty fur along it. It MUST NOT move against the thorax.
- **FR-003**: The lower horn MUST stand on the head, be shorter, curve up to its tip, and have one strong tooth in its rear
  half and a small one before the tip.
- **FR-004**: There MUST be six legs, with two claws on each foot.
- **FR-005**: No foot MUST slide while it carries weight. The hind feet MUST stay where they are in every behavior.
- **FR-006**: In "pincer" the horns MUST open wide by the head tipping down, shut faster than they opened, hold, open halfway
  and shut once more. They MUST NOT cross.
- **FR-007**: In "rear up" the horns MUST shut before the body rises and stay shut until it is down. The body MUST end up more
  than 65 degrees steep on the hind feet and the tip of the abdomen, and stay there for at least two seconds. The front feet MUST
  leave first and land last, and no foot MUST pass through the log.
- **FR-008**: In "bow" the front of the body MUST go down and up three times by the bending of the front legs, not faster than
  twice a second, and then pause. The horns MUST stay still.
- **FR-009**: The following MUST NOT be drawn: a rival or anything else in the grip, forked tips (the Japanese rhinoceros
  beetle), further horns on the thorax (_Dynastes neptunus_, _Chalcosoma_), regular rows of spots, a green thorax.
- **FR-010**: A thin lighter rim MUST follow the whole outline, with a contrast of at least 3:1 to white and to the dark
  background.
- **FR-011**: Mono MUST draw the whole animal and the log in the ink color, and the spots, the eye and the joint between thorax and
  wing cases in the paper color. The line of the joint MUST end inside the shape.
- **FR-012**: The dark morph MUST differ in the wing cases only.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Hercules beetle spinner**: one of the "spinners" of the spinner core. Its species ID is `hercules-beetle`, its group
  `insects`.
- **Palette**: wing cases, black parts, rim, shine of the black parts, shine of the wing cases, lines and spots, fur, log.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one wide opening and two closings of the horns.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The rival is left out. The source describes the grip and the rise with a rival (or a female) between the horns; the
  spinner shows the movement alone.
- The bow is slowed to about 1.6 per second; the source calls it "rapid" without a number.
- The body is drawn somewhat higher and shorter than in the animal, and the legs shorter, so that it reads in a square frame.
- Subspecies differ in the shape of the horns and are out of scope.

## Sources

- The fight: horns that "touch and click, spread wide and close" to get a grip; the "scissors grip of the two horns"; the rise "up
  and up to an unbelievably vertical stance" on "the tip of the abdomen and the tarsi of the hind legs, the remaining four legs
  outstretched in mid-air", held "from two to as many as eight seconds"; the "rapid jigging up and down of the anterior part of the
  insect, an extension and flexion of the fore legs", more often by the winner afterwards; the "rich rufous pile" under the
  upper horn, the median double tooth, the colors of the wing cases and their change between olive and black: Beebe, W. (1947),
  "Notes on the Hercules Beetle, _Dynastes hercules_ (Linn.), at Rancho Grande, Venezuela", _Zoologica_ 32, 109–116,
  [archive.org](https://archive.org/details/biostor-194274) (read). All fights were watched in captivity
- The lower horn on the head being the one that moves: [Wikipedia (ja)](https://ja.wikipedia.org/wiki/%E3%83%98%E3%83%A9%E3%82%AF%E3%83%AC%E3%82%B9%E3%82%AA%E3%82%AA%E3%82%AB%E3%83%96%E3%83%88)
  (read); the horns as a large claw: [Animal Diversity Web](https://animaldiversity.org/accounts/Dynastes_hercules/) (read)
- The gap between the horns changing as the head pitches, and the upper horn staying in line with the thorax: two videos of captive
  males carving bark, seen from the side, supplements to [doi:10.3897/zookeys.813.29236](https://doi.org/10.3897/zookeys.813.29236)
  (footage)
- Olive wing cases with scattered black spots, olive when dry and black when humid: "Hercules Beetle _Dynastes hercules_",
  University of Florida IFAS Extension, EENY659 (2016), [doi:10.32473/edis-in1142-2016](https://doi.org/10.32473/edis-in1142-2016) (read);
  also the distribution from southern Mexico to Bolivia and in the Lesser Antilles, and that the taxonomy is unsettled
- The proportions, the slope of the back, the teeth, the fringes of hair and the place of the eye: a photograph of one major male from the
  side, [iNaturalist observation 12668360](https://www.inaturalist.org/observations/12668360) (seen)

What could not be confirmed:

- **The angles and the speed of the horns.** No video of a fight was found. The order follows Beebe's words.
- **That the body rises a little while the horns open and leans into the grip**, that it dips before it rises, and the slow
  paddling of the legs in the air are stylizations.
- **The order in which the feet leave the log and land** follows from the geometry of the rise; no source describes it.
- **The number, the place and the size of the spots** are a stylization; they vary from animal to animal.
- **The proportions** come from a single photograph taken in Ecuador. iNaturalist now lists that animal as _Dynastes occidentalis_, which
  other authors treat as a form of _D. hercules_; the place of the tooth on the upper horn follows Beebe (about midway between the rear edge of
  the thorax and the tip). Horns also grow out of proportion with body size.
