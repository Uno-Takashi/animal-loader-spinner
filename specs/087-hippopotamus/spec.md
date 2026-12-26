# Feature Specification: Hippopotamus spinner

**Feature Branch**: `087-hippopotamus` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are
popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                |
| ---------------------------- | ---------------------------------------------- |
| English name / Japanese name | Hippopotamus / カバ                            |
| Scientific name              | _Hippopotamus amphibius_                       |
| Classification               | Mammalia, Artiodactyla, Hippopotamidae         |
| Distribution                 | Rivers and lakes of Africa south of the Sahara |
| Why chosen                   | Known all over the world, has its own emoji    |

What makes this species distinctive:

- **The enormous gape**: the jaws are hinged far back, and a wall of cheek skin spans them.
- **Tusks**: long lower canines, lower incisors that lie nearly level, short upper teeth. They are weapons.
- **Eyes, ears and nostrils high, in one line**: they stay out while the rest is under water.
- **It clears its ears when it comes up**: a burst of breath, then hard wagging.
- **Massive head, broad muzzle, bare purplish grey skin**, brownish pink below and around the eyes.

The closest spinners are the capybara ([048](../048-capybara/spec.md)), which peeks out of the water with its mouth closed, and
the saltwater crocodile ([026](../026-saltwater-crocodile/spec.md)), whose gape is long and flat.

## Behavior options (`behavior`)

| ID        | Name              | Description                                                                                           | Default |
| --------- | ----------------- | ----------------------------------------------------------------------------------------------------- | ------- |
| `gape`    | Wide gape         | The jaws part, the head tilts back until the mouth stands wide open with its tusks, and it snaps shut | ✔       |
| `surface` | Coming up for air | Only eyes, ears and nostrils are out; it comes up, blows out its breath in a burst and wags its ears  |         |

## Morph options (`morph`)

Forms that occur in the wild, not breeds.

| ID       | Name               | Appearance                                             | Default |
| -------- | ------------------ | ------------------------------------------------------ | ------- |
| `normal` | Normal (wild type) | Purplish grey, brownish pink below and around the eyes | ✔       |
| `pink`   | Pink (leucistic)   | Pink with many small grey freckles on head and back    |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a gaping hippopotamus (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** a hippopotamus in the water opens its mouth enormously
   wide, shows its tusks and snaps it shut.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** the mouth is open, **Then** a heavy muzzle and a lower jaw with
   tusks stand apart in the silhouette.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "surface" and "pink", **When** one cycle is watched, **Then** a pink head comes up and shakes its ears.

---

### Edge Cases

- At about 16 pixels the two jaws, or the head above the water, must remain.
- With reduced motion `gape` stops with the mouth wide open, `surface` with the whole head out and the mouth closed.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw head and back from the side, facing right, wider than half of the frame. What is under the
  surface MUST be cut off at a line of water, which is there in mono too.
- **FR-002**: It MUST have two small rounded ears behind the eye, and eye and nostril high on the head, with a dip between them. The
  muzzle MUST be deeper than the head is at the dip.
- **FR-003**: In "gape" the jaws MUST open by 80 to 100 degrees, most of it by the upper jaw: first they part, then the head
  tilts back and rises. The mouth MUST stay wide open for at least a fifth of the cycle, and close at least twice as fast as it opened.
- **FR-004**: Open, the mouth MUST show pink gums, a darker throat, and ivory teeth: in the lower jaw a tusk longer than any
  tooth of the upper jaw, in front of it the smaller tusk of the far side and an incisor that leans forward, behind it none.
  Closed, no tooth may show.
- **FR-005**: In "surface" the head MUST sink until eye, ears and nostril are out of the water and the mouth is under it, stay so for
  at least a fifth of the cycle, and come up again.
- **FR-006**: In "surface" the nostril MUST go under before the head comes up. The breath MUST burst from it only when it is out again.
- **FR-007**: In "surface" both ears MUST wag at least three times after that. They MUST NOT wag in "gape".
- **FR-008**: The eye MUST blink, for less than 0.6 seconds, with a line for the closed lid.
- **FR-009**: The jaws MUST NOT come apart at their joint, and cheek skin MUST span them. Open, the upper jaw MUST be one massive
  block: at its root at least four fifths as deep as at the muzzle, its back with only a shallow dip, its inner side nearly straight,
  the palate a band inside this outline.
- **FR-010**: The skin MUST be a purplish grey, the lower jaw and the skin around the eye pinker. "Pink" MUST be pink with
  at least ten small grey freckles on head and back, and its eye dark.
- **FR-011**: Mono MUST draw skin, palate, lower teeth and water in ink, and the lip, the folds, the nostril, the eye and the
  freckles in paper, and leave out the upper teeth. The water MUST be thin lines.
- **FR-012**: The following MUST NOT be drawn: a black inside of the mouth, prey, blood or an opponent.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: The mono variant is recognizable as a silhouette on a white and a black background.

## What could not be confirmed

- The angle of the gape: 100 to 110°, nearly 150° and 180° are published. About 85° are drawn: tilted further, the head looks like
  a neck in the silhouette.
- How long a gape lasts: one was timed (4 seconds to open, 2 open, under 1 to close). Drawn faster.
- What a single gape means: a threat between males, or a yawn before leaving the water. The texts say "also" a threat.
- The burst of breath was read, not seen in a clip. The dip before surfacing and the number of wags are stylized.
- Simplified: the sizes of the teeth; the palate slides into view and the dip behind the nostril fills.

## Sources

- Males compete with gaping and tusks; eyes, ears and nostrils in one line on top of the head; 150° gape; brownish pink below
  and around eyes and ears:
  San Diego Zoo Wildlife Alliance, [Behavior](https://ielc.libguides.com/sdzg/factsheets/hippopotamus/behavior),
  [Characteristics](https://ielc.libguides.com/sdzg/factsheets/hippopotamus/characteristics) (read)
- Yawning as a threat: [San Diego Zoo](https://animals.sandiegozoo.org/animals/hippo) (read)
- Tusks for ritualized fights; nearly 150°; lower incisors nearly horizontal, a gap behind the front teeth:
  Avedik, A. and Clauss, M. (2023), Chewing, dentition and tooth wear in Hippopotamidae, _PLOS ONE_ 18,
  [doi:10.1371/journal.pone.0291825](https://doi.org/10.1371/journal.pone.0291825) (read)
- "Expelled in an explosive burst on surfacing, and the ears are wagged furiously to clear them of water"; 180°: Toronto Zoo,
  [River hippopotamus](https://web.archive.org/web/20260618082137/https://www.torontozoo.com/animals/River%20hippopotamus) (read, archived)
- Wiggles its ears hard on surfacing:
  [Ranger Rick Zoobooks](https://web.archive.org/web/20260418161719/https://rangerrick.org/zoobooks/everything-about-the-common-hippo-is-heavy/) (read, archived)
- Yawns before leaving the water: Hart, B. L. and Hart, L. A. (2026), preprint,
  [doi:10.20944/preprints202609.2215.v1](https://doi.org/10.20944/preprints202609.2215.v1) (abstract)
- Gape of 100 to 110°: [Wikipedia](https://en.wikipedia.org/wiki/Hippopotamus) (excerpt)
- Pink hippopotamus of the Mara River, 2010, leucism; the photograph shows dark eyes and dense freckles:
  [National Geographic](https://www.nationalgeographic.com/animals/article/100929-pink-hippo-hippopotamus-leucism-leucistic-science-kenya-pictures) (excerpt);
  "blotchy, with many freckle-like spots": [The Weather Channel](https://weather.com/science/nature/news/rare-pink-hippo-discovered) (read);
  one in Uganda, back grey: [photograph](https://commons.wikimedia.org/wiki/File:Leucistic_Hippo.jpg)
- Photographs of the open mouth, 2 half from the front, the others from the side; in 4 and 5 the upper jaw is a blunt block:
  [1](<https://commons.wikimedia.org/wiki/File:Hippopotamus_Who_Yawns_(223394487).jpeg>),
  [2](<https://commons.wikimedia.org/wiki/File:Hippopotamus_(27996629982).jpg>),
  [3](https://commons.wikimedia.org/wiki/File:Hippo_yawning.JPG),
  [4](<https://commons.wikimedia.org/wiki/File:Grey_Heron_(Ardea_cinerea)_standing_on_yawning_Hippo_(Hippopotamus_amphibius)_..._(52495597195).jpg>),
  [5](<https://commons.wikimedia.org/wiki/File:Yawning_Ritual_(57244228).jpeg>)
- Clip of a whole gape: [preview](https://www.storyblocks.com/video/stock/the-african-hippopotamus-is-in-the-hippopotamus-pond-yawning-rare-wildlife-footage-captured-during-a-scientific-expedition-in-tanzania-professional-cinema-equipment-leica-optics-downscale-6k-sncac9p7yktudeknl),
  one animal, half from the front: the jaws part, the head rears until the upper jaw is vertical, it snaps shut
- Clip of surfacing: [preview](https://www.storyblocks.com/video/stock/hippo-flicking-ears-in-the-water-347497867), one animal in an
  enclosure, from the side: crown first, ears folded, eye shut, then both ears unfold and flick; the nostrils stay under
