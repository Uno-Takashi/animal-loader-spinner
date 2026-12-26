# Feature Specification: Horse spinner

**Feature Branch**: `076-horse` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                   |
| ---------------------------- | ----------------------------------------------------------------- |
| English name / Japanese name | Horse / ウマ                                                      |
| Scientific name              | _Equus caballus_ (also written _Equus ferus caballus_)            |
| Classification               | Mammalia, Perissodactyla, Equidae                                 |
| Distribution                 | Domestic, worldwide; feral herds in several countries             |
| Why chosen                   | Known everywhere, a zodiac sign, and the most famous gait on film |

What makes this species distinctive:

- **It gallops**: hind feet, then forefeet, each on its own beat, then a moment with all four in the air.
- **One hoof on each long leg, a mane on the crest of the neck, a tail of long hair**, a long face with ears that stand up.
- **Many coat colors**, each with a name of its own.

## Behavior options (`behavior`)

| ID       | Name   | Description                                                                                                      | Default |
| -------- | ------ | ---------------------------------------------------------------------------------------------------------------- | ------- |
| `gallop` | Gallop | Runs on the spot while the ground passes; four feet in turn, then all in the air; mane and tail stream           | ✔       |
| `graze`  | Graze  | Stands with its muzzle in the grass and nibbles, lifts its head with blades in its mouth, chews, goes down again |         |

## Morph options (`morph`)

Coat colors, not breeds. The outline is that of a light riding horse for all of them.

| ID         | Name     | Appearance                                                                                                 | Default |
| ---------- | -------- | ---------------------------------------------------------------------------------------------------------- | ------- |
| `bay`      | Bay      | Brown; mane, tail and lower legs blackish                                                                  | ✔       |
| `chestnut` | Chestnut | Red all over, mane and tail in a similar shade                                                             |         |
| `black`    | Black    | Black all over, drawn as a dark blue-grey                                                                  |         |
| `grey`     | Grey     | Light grey, with mane, tail and legs still darker: a horse that is turning white                           |         |
| `palomino` | Palomino | Golden, with a cream mane and tail                                                                         |         |
| `pinto`    | Pinto    | Tobiano: large white patches with smooth borders, one of them across the back, white lower legs, dark head |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a galloping horse (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one stride is watched, **Then** a galloping horse is recognized.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light and on a dark page, **When** it gallops, **Then** legs, mane and tail can be told apart by the
   outline alone.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "graze" in any morph, **When** the text is covered, **Then** a horse that eats grass is recognized.

---

### Edge Cases

- At 16 pixels eye and hooves blur. The stretched and the gathered legs, the mane and the tail must remain.
- With reduced motion, "gallop" shows the horse standing on four feet that can be told apart, and "graze" the horse with its muzzle in the grass.
- Black is a dark blue-grey that holds on a dark page, and white patches are a cream that holds on a white one.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The horse MUST be seen from the side, facing right. Only the ground may leave the frame, and it MUST pass to the left.
- **FR-002**: It MUST have four legs with one hoof each, longer from the elbow down than the trunk is deep, a mane along the crest, two
  upright ears, and a tail of long hair that reaches the hock.
- **FR-003**: In "gallop" the feet MUST land one after another in the order far hind, near hind, far fore, near fore. After the near
  forefoot has left, all four MUST be in the air once per stride, gathered under the body.
- **FR-004**: A hoof that carries weight MUST NOT slide, and no hoof may go below the ground.
- **FR-005**: Knees MUST fold to the rear and hocks point to the rear. No joint may come apart.
- **FR-006**: The trunk MUST rock, forehand up over the hind feet and down over the forefeet, with neck and head following.
- **FR-007**: In "gallop" mane and tail MUST stream to the rear, with a wave that runs from the root to the tip.
- **FR-008**: In "graze" the muzzle MUST be in the grass for more than half of the cycle, and then come up with blades that are gone before
  it goes down again. What it bites off MUST be missing from the ground. The feet MUST stand still, one forefoot in front of the other, and the tail MUST swish.
- **FR-009**: The morphs MUST look as in the table.
- **FR-010**: Mono MUST draw horse, ground and grass in the ink color and the eye in the paper color. White patches MUST be paper only where
  they lie inside the outline; the one across the back stays ink.
- **FR-011**: The following MUST NOT be drawn: a rider, saddle or bridle; more than one toe; the pose with all four legs stretched out in the
  air; blue or pink eyes.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Sources

- Order of the feet (trailing hind, leading hind, trailing fore, leading fore), four beats, stance and suspension: Cully, P. et al. (2018),
  _PLOS ONE_ 13: e0198545, [doi:10.1371/journal.pone.0198545](https://doi.org/10.1371/journal.pone.0198545) (read)
- One flight phase per stride, after the forelegs: Yamada, T. et al. (2022), _Frontiers in Bioengineering and Biotechnology_ 10: 825157,
  [doi:10.3389/fbioe.2022.825157](https://doi.org/10.3389/fbioe.2022.825157) (read)
- The fastest gait: [Wikipedia, Canter and gallop](https://en.wikipedia.org/wiki/Canter_and_gallop) (read)
- Eleven photographs of one ridden mare in one stride, from the side, about 1/25 s apart: Muybridge (1878),
  [The Horse in Motion](https://commons.wikimedia.org/wiki/File:The_Horse_in_Motion.jpg). Legs folded under the belly in the air; tail level
  behind; two or three frames of 11 without a foot on the ground (footage)
- A chestnut in a ring, cantering and trotting, mane and tail streaming:
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jeune_%C3%A9talon.WebM) (footage)
- Grazing horses spend 50.8–66.6 % of the day feeding: Auer, U. et al. (2021), _Animals_ 11: 850,
  [doi:10.3390/ani11030850](https://doi.org/10.3390/ani11030850) (read)
- One chestnut from the side, 17 s: muzzle in the grass, one foreleg back, tail swishing, then the head comes up:
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Indi_broute.ogv); one draft horse, 37 s, head down throughout:
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_grazing_horse_at_the_%C3%89comus%C3%A9e_de_la_Bintinais.webm) (footage)
- Black, bay (black points) and chestnut (no black points) as basic colors: Liu, X. et al. (2024), _Animals_ 14: 1802,
  [doi:10.3390/ani14121802](https://doi.org/10.3390/ani14121802) (read); mane of the
  [chestnut](<https://en.wikipedia.org/wiki/Chestnut_(horse_color)>) and the [palomino](https://en.wikipedia.org/wiki/Palomino) (read)
- Palomino, a diluted chestnut: Mariat, D. et al. (2003), _Genetics Selection Evolution_ 35: 119,
  [doi:10.1186/1297-9686-35-1-119](https://doi.org/10.1186/1297-9686-35-1-119) (read)
- Grey horses are born dark and turn white with age: Rubin, C.-J. et al. (2024), _Nature Communications_ 15: 7510,
  [doi:10.1038/s41467-024-51898-2](https://doi.org/10.1038/s41467-024-51898-2) (read)
- Tobiano: smooth borders, across the back, four white legs: McFadden, A. et al. (2024), _Animals_ 14: 451,
  [doi:10.3390/ani14030451](https://doi.org/10.3390/ani14030451) (read)

What could not be confirmed:

- **The time in the air** and **when each foot is down** were counted in Muybridge's frames, not measured. The stride is about half as fast as the real one.
- **The rocking of the trunk** is larger than in the photographs, where it can hardly be seen.
- **The blades at the mouth**, the grass that grows back within the cycle, and the rhythm of nibbling and lifting the head, are stylized. The horse in the clip raises its head higher.
- **Darker mane and legs of the grey** are one stage of turning white; no source for the order was read.
- **Proportions**: trunk shorter, head and eye larger than in the animal.
