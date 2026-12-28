# Feature Specification: Chimpanzee spinner

**Feature Branch**: `107-chimpanzee` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                           |
| ---------------------------- | --------------------------------------------------------- |
| English name / Japanese name | Chimpanzee / チンパンジー                                 |
| Scientific name              | _Pan troglodytes_                                         |
| Classification               | Mammalia, Primates, Hominidae                             |
| Distribution                 | Forests and savanna woodland from West Africa to Tanzania |
| Why chosen                   | Known worldwide for its use of tools                      |

What makes this species distinctive:

- **It fishes for termites with a stem and picks them off with its lips**: a custom of some communities only.
- **It walks on the backs of its bent fingers, its arms longer than its legs.**
- **Big round ears, a bare face with a heavy brow, a broad muzzle.**

Closest: the gorilla ([046](../046-gorilla/spec.md)), with small ears, a crest and a silver back.

## Behavior options (`behavior`)

| ID             | Name            | Description                                                  | Default |
| -------------- | --------------- | ------------------------------------------------------------ | ------- |
| `termite-fish` | Termite fishing | Draws termites out of a mound on a stem and eats them off it | ✔       |
| `knuckle-walk` | Knuckle-walking | Walks on all fours on its bent fingers and flat soles        |         |

## Morph options (`morph`)

Life stages of the wild type (core FR-027).

| ID       | Name   | Appearance                                                                   | Default |
| -------- | ------ | ---------------------------------------------------------------------------- | ------- |
| `adult`  | Adult  | Brown face and ears (most adults are darker, see below), dark hands and feet | ✔       |
| `infant` | Infant | Pale face, ears, hands and feet; a white tuft on the rump                    |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable by the stem and the face (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a chimpanzee fishing for termites is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant beside the gorilla at 32 px, **When** they are compared, **Then** the chimpanzee is told apart by its ears.

### User Story 3 - Choose a behavior and an age (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `knuckle-walk` and `infant`, **When** viewed, **Then** a chimpanzee with a pale face and a white tuft walks.

### Edge Cases

- **Small sizes (16–24 px)**: Outline, near ear and stem stay; termites, nostrils and toes may be lost.
- **Reduced motion**: `termite-fish` rests with the stem in the hole, `knuckle-walk` in the middle of a step.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The body MUST face right, seen from the side, the face turned to the viewer, both eyes and ears in sight.
- **FR-002**: The ears MUST be round, paler than the fur and stand out on both sides, the near one over a quarter as high as the head.
- **FR-003**: The face MUST be bare and paler than the fur, with one heavy brow over both eyes, and a still paler, broad muzzle with two nostrils and
  one long, closed line of the lips.
- **FR-004**: The fur MUST be a dark brown, hands and feet bare and paler. The arm MUST be longer than the leg, without hand and foot.
- **FR-005**: In `termite-fish` it MUST sit in front of a mound with a hole, knee drawn up and soles flat; the mound MUST be lumpy and about as high.
- **FR-006**: The stem MUST stay in the hand, under the index finger and over the others; it may turn there.
- **FR-007**: The stem MUST, in this order: be in the hole, moved to and fro twice by over three units; be drawn out; rise steeply to the mouth, its
  coated end between the closed lips; be drawn down and out through them; go back. It MUST pass through the opening of the hole. The elbow MUST NOT
  fold flat, and the arm MUST turn round without a jerk.
- **FR-008**: Three termites MUST come out on the stem and each vanish at the lips; it goes back bare.
- **FR-009**: Trunk and head MUST lean a few degrees toward the mound while the stem is in it, give with each move, and straighten up for the mouth.
- **FR-010**: In `knuckle-walk` it MUST go on all fours, the shoulder higher than the hip, each hand on the bend of its folded fingers, the fingertips
  behind.
- **FR-011**: A foot or hand on the ground MUST move with it without sliding, for over half of the cycle, the sole flat until the heel lifts. A foot
  MUST leave the ground with its heel well behind the hip. In the air a limb MUST clear it.
- **FR-012**: The limbs MUST come down in the order near foot, far hand, far foot, near hand, each hand right after the foot of the other side.
- **FR-013**: The trunk MUST rise and fall twice a cycle, by under two units.
- **FR-014**: In mono the animal MUST be ink with paper ears in a ring of ink; brow, eyes, nostrils, lips and the tuft MUST be paper. Paper lines MUST
  part the near limbs from the body and the stem from hand and face. The mound MUST be a thin ink outline.
- **FR-015**: `infant` MUST have a paler face, ears, hands and feet than `adult`, the same fur, and a white tuft on the rump, which `adult` lacks.
- **FR-016**: These MUST NOT be drawn: a crest or silver back, bared teeth (a face of fear), a tail, an open palm on the ground, clothes.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "chimpanzee" within a second.

## Sources

Opened on 2026-12-28.

- [Osuna-Mascaró et al. 2021](https://doi.org/10.1002/ajp.23215), _American Journal of Primatology_ 83: seven females in Goualougo (Congo Basin). In
  for 2.5 s; moved to and fro in up to a third of the insertions; most often between index and middle finger; eaten directly from the probe in 42 %,
  otherwise with the second hand's help. Video S1: the stem hangs from the lips at 45 to 55 degrees, the hand before the chest.
- [Boesch et al. 2020](https://doi.org/10.1038/s41562-020-0890-1), _Nature Human Behaviour_ 4, abstract: known from 17 communities, each with its own
  technique.
- [Goodall's field notebook](https://janegoodall.org/?p=14407), 6 November 1960: a straw "removed coated with termites", which the lips pick off along
  its length.
- [Musgrave et al. 2016](https://doi.org/10.1038/srep34783), _Scientific Reports_ 6. Video 1, from the side: the stem falls by 15 to 20 degrees toward
  the hole, comes out in 0.4 to 0.5 s and goes back in 1.1 s.
- [Musgrave et al. 2021](https://doi.org/10.1002/ajpa.24125), _American Journal of Physical Anthropology_ 174: all infants fished by 2.9 years; there
  the probes have a brush tip.
- [Sellers & Hirasaki 2018](https://doi.org/10.1098/rsos.171836), _Royal Society Open Science_ 5: left foot, right hand, right foot, left hand; each
  down for 0.62 to 0.74 of a cycle.
- [Ito et al. 2026](https://doi.org/10.1002/ajpa.70400), _American Journal of Biological Anthropology_ 191: on gorillas; the introduction, on all
  African apes: weight on the backs of the middle phalanges.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Pan_troglodytes/): ears, brow, lips, arms longer than legs, sloping back, the infant's
  white tuft.
- [Kawaguchi et al. 2020](https://doi.org/10.1038/s41598-020-75284-2), _Scientific Reports_ 10: infants' faces are brighter.
- [Clip](https://commons.wikimedia.org/wiki/File:Chimpanzees_demonstrating_how_they_use_tools.webm) from a sanctuary in Kenya: from 46.4 s one walks
  past, a stride in 1.95 s, in the lateral order.
- [Photograph](https://commons.wikimedia.org/wiki/File:Eastern_chimpanzee.jpg) from Gombe: a tan face. Names: iNaturalist, Wikipedia.

**What is stylized or could not be confirmed**:

- The face is turned to the viewer; in the films mostly in profile. The head is a tenth to a quarter too large in the walk, over half when it sits;
  the ears are enlarged too.
- Movement from Goualougo, plain stem and picking lips from Gombe; the brush tip is left out. One round takes 5 s, there about 6 s.
- Real mounds tower over the animals. The three termites are far too large.
- The far arm is left out while it fishes.
- Fur and adult face, usually black or mottled brown, are lighter, to show on a dark page; pale muzzle and dark brow are added.
- The diagonal order is drawn, with a shorter stride than in the clip.
- The big toe is left out. The infant has the proportions of the adult.
