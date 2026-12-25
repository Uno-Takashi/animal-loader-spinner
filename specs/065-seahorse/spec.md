# Feature Specification: Common seahorse spinner

**Feature Branch**: `065-seahorse` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------- |
| English name / Japanese name | Common seahorse (also yellow or spotted seahorse) / クロウミウマ                      |
| Scientific name              | _Hippocampus kuda_                                                                    |
| Classification               | Actinopterygii, Syngnathidae                                                          |
| Distribution                 | Shallow coasts of the Indo-Pacific, from Pakistan to Japan, Australia and Hawaii      |
| Why chosen                   | Seahorses are known everywhere, and this is one of the species kept in many aquariums |

オオウミウマ is the Japanese name of another species, _H. kelloggi_.

What makes this species distinctive:

- **Posture**: upright, held by the tail.
- **Head**: at a right angle to the body, thick-snouted.
- **Skin**: low rounded bumps where other seahorses have spines.
- **Feeding**: a flick of the head, then suction.

## Behavior options (`behavior`)

| ID      | Name                   | Description                                                                                | Default |
| ------- | ---------------------- | ------------------------------------------------------------------------------------------ | ------- |
| `hold`  | Hold on by the tail    | The body rises, sinks and sways above the tail wound around seagrass, and the fins flutter | ✔       |
| `snick` | Flick and suck in prey | It bends its head down, keeps still, flicks it up to a small crustacean and sucks it in    |         |

## Morph options (`morph`)

Color forms that occur in nature, not breeds.

| ID        | Name    | Appearance                                     | Default |
| --------- | ------- | ---------------------------------------------- | ------- |
| `yellow`  | Yellow  | Yellow                                         | ✔       |
| `dark`    | Dark    | Blackish all over; often the color in the wild |         |
| `spotted` | Spotted | Pale cream with fairly large dark spots        |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a seahorse that holds on (Priority: P1)

**Acceptance Scenarios**:

1. **Given** no name, **When** one cycle is watched, **Then** a seahorse anchored to seagrass is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** the tail crosses the blade, **Then** the two can be told apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "snick" in any morph, **When** the text is covered, **Then** a seahorse that catches something small is recognized.

### Edge Cases

- At 16 pixels the rings, the spots and the prey blur. The snout, the belly, the dorsal fin and the curled tail must remain.
- With reduced motion both behaviors stop in the same pose: upright, head level, tail around the blade, without prey.
- A black animal would vanish on a dark page: the dark morph is a dark brownish gray.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the seahorse from the side, upright, facing right. Nothing may leave the frame.
- **FR-002**: The head MUST be at about a right angle to the body. The snout MUST be thick and a little less than half as long as the
  head. The coronet MUST be low and rounded and sit at the back of the head.
- **FR-003**: It MUST have one small dorsal fin over the last rings of the trunk and the first of the tail, and a small
  pectoral fin behind the gill cover.
- **FR-004**: The trunk MUST be deep, with marks for its rings. The tail MUST be long, ringed and thinner towards its tip, and MUST bend
  to the belly side.
- **FR-005**: The tail MUST pass behind a blade of seagrass and then in front of it, and MUST NOT slip along it at any time.
- **FR-006**: In "hold" the body MUST rise and sink once per cycle above the tail, without a gap at any joint.
- **FR-007**: The fins MUST flutter twice a second or faster, and a wave MUST run down the dorsal fin.
- **FR-008**: In "snick" the head MUST bend down slowly, keep still, and turn up by more than 25° within a sixth of a second; the prey
  MUST go in at the mouth at that moment. The way back MUST take more than a second. "hold" MUST NOT show prey.
- **FR-009**: The morphs MUST look as in the table.
- **FR-010**: Mono MUST draw the animal, the seagrass and the prey in the ink color, and the rings (every second one of the trunk), the gill cover, the mouth, the
  pectoral fin, the eye and the spots of the spotted morph in the paper color. Paper lines MUST part the tail from the blade it
  crosses, and the dorsal fin from the back.
- **FR-011**: The following MUST NOT be drawn: a tail fin, spines, scales, a mane or ears, teeth, a tail that curls to the back, or the
  brood pouch of the male.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head and the eye are larger than in the animal, and there are fewer rings (11 on the trunk, 34–38 on the tail in life).
- Without a pouch the animal is a female; the large spots are found especially in females.

## Sources

- It fixes its body by winding the tail around seaweed or rope, and swims about little:
  [Japanese Association of Zoos and Aquariums, guideline for クロウミウマ _Hippocampus kuda_](https://www.jaza.jp/assets/document/about-jaza/guideline2020/guideline2020-12-17-r.pdf)
  (read; also the Japanese name)
- Poor swimmer, anchored by the tail; ambush predator of zooplankton and small crustaceans, sucked in through the snout; eyes that move
  independently; low bumps instead of spines; colors that change with the surroundings:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Hippocampus_kuda/) (read)
- Outline, coronet, snout, rings and the place of the dorsal fin with a plate of both sexes; "often totally black", "pale yellow or cream with fairly large, dark
  spots (especially females)"; seagrass as habitat: Lourie, S. A. et al. (2004),
  [A Guide to the Identification of Seahorses](https://www.traffic.org/site/assets/files/9411/a-guide-to-the-identification-of-seahorses.pdf),
  p. 64–65 (read)
- The strike: a very fast upward turn of the head, then suction; the muscles load the tendons for about 0.3 s or more before: Van
  Wassenbergh, S., Dries, B., Herrel, A. (2014), _PLoS ONE_ 9: e109068,
  [doi:10.1371/journal.pone.0109068](https://doi.org/10.1371/journal.pone.0109068) (read; filmed in this species)
- The wave runs down the dorsal fin from front to back, at 30–42 beats a second: Ashley-Ross, M. A. (2002), _Journal of Experimental
  Zoology_ 293: 561–577, [doi:10.1002/jez.10183](https://doi.org/10.1002/jez.10183) (read; about other seahorses)
- The yellow form: [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Hippocampus_kuda_(Yellow_estuary_seahorse).jpg>) (photograph)
- A body that drifts with the water, the tail trailing behind:
  [Wikimedia Commons, Aquarium of Cattolica](https://commons.wikimedia.org/wiki/File:Aquarium_of_Cattolica_-_Seahorses.webm), 9 s (footage:
  one yellow animal from the side, species not named)
- Waiting with the snout down:
  [Wikimedia Commons, White's Seahorse](https://commons.wikimedia.org/wiki/File:White%27s_Seahorse,_Shedd_Aquarium,_Chicago.webmhd.webm), 16 s
  (footage: one _H. whitei_ from the side; no strike is seen)

What could not be confirmed:

- **No film of this species** was found that shows the hold or the strike from the side.
- **The even rise and fall** is stylized: in life the water moves the animal irregularly.
- **The fins** beat more than ten times slower here than measured in relatives.
- **The angle of the flick** (34°) was not given for this species.
- **The flick is slowed down**: in life it takes a few thousandths of a second. The length of the wait is a choice.
- **Yellow** is the default as the best known form; that it is the most common is not claimed.
