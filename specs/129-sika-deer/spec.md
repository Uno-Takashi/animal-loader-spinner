# Feature Specification: Sika deer spinner

**Feature Branch**: `129-sika-deer` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are
famous but take some care to be told apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                   |
| ---------------------------- | ----------------------------------------------------------------- |
| English name / Japanese name | Sika deer / ニホンジカ                                            |
| Scientific name              | _Cervus nippon_                                                   |
| Classification               | Mammalia, Artiodactyla, Cervidae                                  |
| Distribution                 | Japan, Taiwan and the mainland of East Asia; introduced elsewhere |
| Why chosen                   | The bowing deer of Nara Park, known worldwide                     |

What makes this species distinctive:

- **Rows of white spots** on a red-brown summer coat; the winter coat is plain.
- **A white rump** framed in dark hair, with a short tail.
- **Slender long legs**, large ears and, on males, slender antlers with up to four points.
- **It bows** to people who hold food, almost only in Nara Park.

## Behavior options (`behavior`)

| ID         | Name              | Description                                                                               | Default |
| ---------- | ----------------- | ----------------------------------------------------------------------------------------- | ------- |
| `bow`      | Bow               | Ears forward, the head goes down and up three times, and the deer waits                   | ✔       |
| `eat-leaf` | Eat a fallen leaf | A leaf falls; the deer takes it off the ground with its lips, raises its head and eats it |         |

## Morph options (`morph`)

| ID              | Name                 | Appearance                                                     | Default |
| --------------- | -------------------- | -------------------------------------------------------------- | ------- |
| `male-summer`   | Male (summer coat)   | Red-brown with white spots; full-grown antlers in brown velvet | ✔       |
| `female-summer` | Female (summer coat) | The same coat, no antlers                                      |         |
| `male-winter`   | Male (winter coat)   | Dark brown without spots; bare antlers, paler than the coat    |         |
| `female-winter` | Female (winter coat) | Gray-brown without spots, no antlers                           |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a deer that bows (Priority: P1)

**Acceptance Scenarios**:

1. **Given** no name, **When** one cycle is watched, **Then** a deer that bows is recognized.
2. **Given** a size of 32 pixels, **When** it bows, **Then** the head is seen to go down and come up three times.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 24 pixels, on a light or a dark background, **Then** the two antlers, the rump and the slender
   legs are told apart, and it is no horse, giraffe or goat.
2. **Given** mono at 16 pixels, **When** it stands upright, **Then** the antlers are still seen to be two.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "eat-leaf" in any morph, **When** one cycle is watched, **Then** a deer that picks up a leaf and eats it is recognized.

---

### Edge Cases

- With reduced motion, "bow" stops upright; "eat-leaf" with the muzzle just over the leaf on the ground.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The animal MUST be drawn from the side, facing right. Four separate, level hooves MUST stand on a line of ground and never
  move.
- **FR-002**: The legs MUST be slender, longer from the belly to the ground than the trunk is deep, the hind ones with a hock that stands
  out behind. The ears MUST be large. A white patch MUST reach the rear edge of the rump, in a dark border that is broader above. The
  short tail MUST stand off in "bow" and hang in "eat-leaf".
- **FR-003**: A male MUST have two slender antlers of three points each, on the head in every pose. They MUST be laid back from the brow
  and curve up, the near one 144–156° away from the line of the face, the far one less, with page between the two. A female MUST have none.
- **FR-004**: In summer both sexes MUST be red-brown with rows of white spots on the back and the flank, each about a pixel wide at 32
  pixels. In winter the coat MUST be plain, dark brown in the male and gray-brown in the female.
- **FR-005**: The antlers MUST be in brown velvet in summer, and bare and paler in winter. The leaf MUST be green in summer and red in
  winter.
- **FR-006**: "bow" MUST show three bows in a cycle and then a longer wait. In a bow the neck MUST go down to about level, the face
  vertical or tucked in, and come up until the face points 15–30° above level. Both ears MUST turn forward before the first bow is low, and
  back in the wait. The muzzle MUST stay well above the ground.
- **FR-007**: The neck MUST turn at its base in the shoulder and stay in one piece with the head. The shoulders MUST give a little with
  each bow. No turn may be hard.
- **FR-008**: In "eat-leaf" the leaf MUST fall first, evenly and swinging. The head MUST then come down, and the lips take the leaf by its
  stalk where it lies, clear of the nose. It MUST hang from them, be drawn in bite by bite while the jaw works, and be gone before the
  next one falls. Without a leaf the jaw MUST rest.
- **FR-009**: The poses at rest MUST be those of the edge cases.
- **FR-010**: Coat, far legs, hooves and antlers MUST stand out from a white and from a dark page, and the far legs from the near ones.
- **FR-011**: Mono MUST draw the animal, the leaf and the ground in ink, and the rump patch, the inner ear, the eye, the vein
  of the leaf and, in summer, the spots in paper.
- **FR-012**: The following MUST NOT be drawn: palmed antlers, a beard or a mane, a person, a hand or a deer
  cracker.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: The spinner core's success criteria are met for this species too.

## Assumptions

- For small sizes the head is drawn about 1.4 times and the ears about twice their natural size, the spots are fewer and larger, and the
  far antler is spread forward from the near one.
- The antlers have the three points of a three-year-old; older males have up to four.
- Male and female share one outline, although males are larger.

## Sources

- The bow, where it is seen and its origin; the food in Nara Park: Uehara, H. et al. (2023), _PLOS ONE_ 18: e0285893,
  [doi:10.1371/journal.pone.0285893](https://doi.org/10.1371/journal.pone.0285893) (read; four photographs, a video of one female)
- Deer in Nara Park bow more than those on Miyajima, females more than males: Akita, S. et al. (2016), _Journal of Ethology_ 34: 89–96,
  [doi:10.1007/s10164-015-0451-7](https://doi.org/10.1007/s10164-015-0451-7) (abstract)
- Bows (footage, public previews of iStock): [2233852984](https://www.istockphoto.com/video/gm2233852984-649317814) (from the front
  quarter: a spotted female bows three times and waits, a spotted male in velvet bows four times),
  [2254742935](https://www.istockphoto.com/video/gm2254742935-668041785) (from the side: a male with short velvet antlers, one bow),
  [2264855645](https://www.istockphoto.com/video/gm2264855645-677565554) (two females in winter coat, one bow),
  [2281597417](https://www.istockphoto.com/video/gm2281597417-693472757) (a young deer, two slow bows)
- Coats, molt and the year of the antlers: Miura, S. (1984), _Journal of the Mammalogical Society of Japan_ 10: 1–7,
  [doi:10.11238/jmammsocjapan1952.10.1](https://doi.org/10.11238/jmammsocjapan1952.10.1) (read)
- Legs, spots, winter coats, points of the antlers: [Nara Deer Preservation
  Foundation](https://naradeer.com/learning/ecology.html) (read)
- Antlers against the face: iNaturalist observations [388406986](https://www.inaturalist.org/observations/388406986),
  [388560350](https://www.inaturalist.org/observations/388560350), [326222656](https://www.inaturalist.org/observations/326222656); hock,
  head and ears: [195439922](https://www.inaturalist.org/observations/195439922) (photographs)
- Winter males with bare antlers in Nara Park, where many are [sawn off in autumn](https://naradeer.com/event/tsunokiri.html):
  [171584662](https://www.inaturalist.org/observations/171584662), [259138190](https://www.inaturalist.org/observations/259138190),
  [385911096](https://www.inaturalist.org/observations/385911096) (photographs)
- Distribution, rump, dark back: [Animal Diversity Web](https://animaldiversity.org/accounts/Cervus_nippon/) (read)
- Fallen leaves as the main food in summer on an island in Hokkaido: Miyaki, M. & Kaji, K. (2004), _Ecological Research_ 19: 405–409,
  [doi:10.1111/j.1440-1703.2004.00651.x](https://doi.org/10.1111/j.1440-1703.2004.00651.x) (abstract)
- Feeding off the ground in Nara Park (as above): [2211585083](https://www.istockphoto.com/video/gm2211585083-628566346) (a deer in
  winter coat raises its head), [2220049510](https://www.istockphoto.com/video/gm2220049510-636507070) (a male in velvet over fallen
  leaves); neither shows what is taken

What could not be confirmed:

- **The even rhythm.** On film the bows take 1 to 3.5 seconds.
- **The bite itself**: how the lips take a leaf, how long it is chewed.
- **How far the ears turn**, and the shades: both by eye.

Left out: the dark line along nape and back, the pale tuft at the hock, the mane of the rutting male and the
faint winter spots of some deer.
