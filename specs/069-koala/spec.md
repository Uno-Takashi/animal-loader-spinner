# Feature Specification: Koala spinner

**Feature Branch**: `069-koala` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                        |
| ---------------------------- | ---------------------------------------------------------------------- |
| English name / Japanese name | Koala / コアラ                                                         |
| Scientific name              | _Phascolarctos cinereus_                                               |
| Classification               | Mammalia, Diprotodontia, Phascolarctidae (a marsupial, not a bear)     |
| Distribution                 | Eucalypt forests of eastern and southeastern Australia                 |
| Why chosen                   | Known all over the world as the animal of Australia, next to kangaroos |

What makes this species distinctive:

- **It hugs the trunk from the fork of a tree**, and sleeps or sits there for most of the day.
- **Fringed ears, a large bare nose**, no tail to be seen.

## Behavior options (`behavior`)

| ID      | Name              | Description                                                                                                      | Default |
| ------- | ----------------- | ---------------------------------------------------------------------------------------------------------------- | ------- |
| `sleep` | Sleeping          | It hugs the trunk with its eyes shut; the head sinks onto the forearm, an ear twitches, and the head rises again | ✔       |
| `eat`   | Eating eucalyptus | It brings a twig to its mouth, bites off a leaf and chews it up                                                  |         |

## Morph options (`morph`)

These forms occur in nature and are not breeds. North and south differ gradually and are no longer held to be subspecies.

| ID         | Name             | Appearance                                               | Default |
| ---------- | ---------------- | -------------------------------------------------------- | ------- |
| `northern` | Northern (gray)  | Light silvery gray, as in Queensland and New South Wales | ✔       |
| `southern` | Southern (brown) | Darker and brown, as in Victoria and South Australia     |         |
| `albino`   | Albino           | White, with a pink nose; very rare                       |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a sleeping koala (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a koala asleep in its tree is recognized.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light and on a dark page, **When** it is asleep, **Then** ears, nose, arm and trunk can be told apart.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "eat" in any morph, **When** the text is covered, **Then** a koala that eats leaves is recognized.

---

### Edge Cases

- At 16 pixels claws, spots and lips blur. The ears, the nose, the hug and the nodding head must remain.
- With reduced motion, "sleep" stops with the chin on the forearm, "eat" with the twig at the mouth.
- The albino is close to the color of a light page; the darker line around every part carries its outline.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST show the koala from the side, facing left, with the face turned to the viewer. Nothing may leave the frame.
- **FR-002**: The head MUST be large and round, with a large ear on each side that has a pale fringe.
- **FR-003**: The nose MUST be large, taller than wide and darker than the fur, between two small eyes.
- **FR-004**: The rump MUST sit in the fork of a tree. The near hand (in "sleep"), the near foot and the far arm, which goes behind the stem, MUST
  hold the upright stem and MUST NOT slip on it.
- **FR-005**: The forepaw MUST have five digits with claws, two of them set against the other three.
- **FR-006**: Chest, chin and spots on the rump MUST be pale.
- **FR-007**: In "sleep" the eyes MUST stay shut. The head MUST sink once per cycle until the chin lies behind the forearm, stay there for at
  least a quarter of the cycle, and rise again. An ear MUST twitch while it is down. The back MUST swell with two slow breaths.
- **FR-008**: In "eat" the hand MUST bring a twig to the mouth, which opens for it. The leaf that is bitten off MUST go from the twig, stay
  in the mouth when the hand goes down, and get shorter until it is gone, with at least six chews that go to one side and the other. Then
  the next leaf MUST come up from under the fist. The eyes MUST be open, but for one blink. The twig MUST be held in "eat" only.
- **FR-009**: The morphs MUST look as in the table.
- **FR-010**: Mono MUST draw animal, leaves and pupils in the ink color, the tree only as a thin outline in it, and the nose, the eyes, the
  fringe of the ears, the chest, the spots and a line around every part of the animal in the paper color.
- **FR-011**: The following MUST NOT be drawn: a tail, a bear's snout, rings around the eyes, a koala that looks drunk, a joey, bamboo.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head and the eyes are a little larger than in the animal, and the leaves shorter.
- The next leaf of the twig is pushed up by the fingers, which are not seen to move.

## Sources

- 19 to 20 hours a day of sitting and sleeping, wedged between branch and trunk; white-fringed ears, spotted rump, vestigial
  tail, two fingers opposed to three, claws: San Diego Zoo Wildlife Alliance,
  [behavior](https://ielc.libguides.com/sdzg/factsheets/koala/behavior) and
  [characteristics](https://ielc.libguides.com/sdzg/factsheets/koala/characteristics) (read)
- Hugging the trunk with the belly against it, to lose heat on hot days: Briscoe, N. J. (2015), _Temperature_ 2: 33–35,
  [doi:10.4161/23328940.2014.954420](https://doi.org/10.4161/23328940.2014.954420) (read)
- The large round head, the nose, the pale chest and rump:
  [Queensland Government](https://www.qld.gov.au/environment/plants-animals/animals/living-with/koalas/koala-information/koala-facts) (read)
- The leaf is bitten with the incisors and chewed with the molars; the small eyes; no support for subspecies:
  [Wikipedia, Koala](https://en.wikipedia.org/wiki/Koala) (read)
- Short bursts of reaching for leaves, with periods of chewing between them: Ryan, M. A. et al. (2013), _PLoS ONE_ 8: e80366,
  [doi:10.1371/journal.pone.0080366](https://doi.org/10.1371/journal.pone.0080366) (read)
- Silvery gray in the north, darker and reddish brown in the south:
  [Department for Environment and Water, South Australia](https://environment.sa.gov.au/goodliving/posts/2018/10/koala-differences) (read)
- The albinos of the San Diego Zoo, white with a pink nose: [Goolara](https://timeline.sdzwa.org/1985/goolara-means-moonlight/),
  [Onya-Birri](https://timeline.sdzwa.org/albino-koala-onya-birri-ghost-boy/) (read)
- The posture, the head that sinks between stem and forearm until the chin lies on the arm, the shut eyes:
  [Wikimedia Commons, See a Koala scratch, yawn and sleep](https://commons.wikimedia.org/wiki/File:See_a_Koala_scratch,_yawn_and_sleep.webm),
  26 s (footage: one koala in an enclosure, obliquely from the side; it settles once and yawns twice)
- A leaf that hangs from the mouth and gets shorter:
  [Wikimedia Commons, Koala Feeding](https://commons.wikimedia.org/wiki/File:Koala_Feeding.webm), 31 s (footage: one koala on Phillip Island, from the
  side; a far hand holds the branch). A near hand that holds the twig at the mouth:
  [Koala eating eucalyptus at Tiergarten Schönbrunn](https://commons.wikimedia.org/wiki/File:Koala_eating_eucalyptus_at_Tiergarten_Sch%C3%B6nbrunn_Vienna_September_2026.webm),
  22 s (footage: one koala, obliquely from the front)

What could not be confirmed:

- **The head rising again in sleep**: the clip shows it sink once. The return makes the loop.
- **The twitch of the ear** in sleep was not seen on film.
- **The rate of the breaths and of the chewing** was not found, nor that the jaw goes to both sides in turn.
- **The hand going down after each bite**: in the clips it mostly stays near the mouth.
- **The color of an albino's eyes and claws** was not described; pink is a choice.
