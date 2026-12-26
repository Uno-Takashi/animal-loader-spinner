# Feature Specification: European mantis spinner

**Feature Branch**: `075-praying-mantis` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are
major in the world, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------ |
| English name / Japanese name | European mantis (praying mantis) / ウスバカマキリ                              |
| Scientific name              | _Mantis religiosa_                                                             |
| Classification               | Insecta, Mantodea, Mantidae                                                    |
| Distribution                 | Africa, Europe and Asia, Japan and Korea included; introduced to North America |
| Why chosen                   | Common in Europe, now in North America too; folds its forelegs as if in prayer |

What makes this species distinctive:

- **A spot on each foreleg**: black, often with a white center, at the base of the inner side of the coxa. It tells the
  species from other mantises and is shown in the threat display.
- **Peering**: it sways from side to side to measure a distance, and keeps its head level and straight meanwhile. The
  chameleons here rock along the branch, with the whole body.
- **The mantis outline**: a triangular head, forelegs folded as if in prayer, a long body on four thin legs.

## Behavior options (`behavior`)

| ID       | Name                   | Description                                                                                                    | Default |
| -------- | ---------------------- | -------------------------------------------------------------------------------------------------------------- | ------- |
| `peer`   | Peer from side to side | Sways its upper body twice to each side while the head stays level and looks ahead, then holds still           | ✔       |
| `threat` | Threat display         | Opens the forelegs and shows their spots, raises the wings, rubs the abdomen against them, then folds up again |         |

## Morph options (`morph`)

The natural color forms of the species, not breeds. The outline is the same.

| ID       | Name   | Appearance                            | Default |
| -------- | ------ | ------------------------------------- | ------- |
| `green`  | Green  | Green, with orange claws              | ✔       |
| `brown`  | Brown  | Brown all over, light brown eyes      |         |
| `yellow` | Yellow | Straw yellow; the rarest of the three |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a mantis that peers (Priority: P1)

1. **Given** the default spinner at 64 pixels, **When** one cycle is watched with the text covered, **Then** a person names
   a praying mantis that sways and stops.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

1. **Given** mono, **When** the display is held, **Then** forelegs, spots, forewings and hindwing can be told apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

1. **Given** "threat" and "brown", **When** one cycle is watched, **Then** a brown mantis displays and folds up again.

### Edge Cases

- At 16 pixels spines, veins and spots are lost. The head with its two eyes, the raised body and the forelegs must remain.
- With reduced motion "peer" stands with folded forelegs, and "threat" holds the display.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The mantis MUST stand on a twig with its face and forelegs toward the viewer, and its abdomen MUST run back
  to one side.
- **FR-002**: The head MUST be a triangle on its tip with a large eye in each upper corner, and MUST carry two long antennae.
- **FR-003**: There MUST be two forelegs, each of coxa, spined femur and claw (tibia). At rest they MUST be folded, the
  hands side by side below the head.
- **FR-004**: Each coxa MUST carry a black spot with a pale center, mostly covered while the foreleg is folded and
  open to view in the display.
- **FR-005**: Four thin walking legs MUST stand on the twig. Their feet MUST NOT move.
- **FR-006**: Folded, the wings MUST lie along the abdomen, reach over its end, and hide the hindwing.
- **FR-007**: In "peer" the prothorax MUST sway to each side twice and then hold still for a second or more. The head
  MUST move with it on a level line without tilting. Abdomen and wings MUST stay still.
- **FR-008**: In "threat" the forelegs MUST open to both sides with the claws raised and parted from the femora, the forewings MUST rise, and the
  pale hindwing MUST open between them like a fan. While this is held, the abdomen MUST move up and down against the wings.
- **FR-009**: The animal MUST stay inside the frame.
- **FR-010**: The body MUST be green, brown or yellow by morph, and stand out from white and from dark pages.
- **FR-011**: In mono the animal MUST be ink, with eyes, spots and spines in paper; paper lines MUST part the folded forelegs
  and the hind leg from the body, and the hindwing MUST be an outline with veins.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed and close without a jump.
- **FR-013**: The following MUST NOT be drawn: eyespots on the wings (other species have them), more than four legs
  besides the forelegs, eyelids, a head that tilts while it peers, prey, a strike, a mantis eating its mate.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: The mono variant is recognizable on both a white and a black background.
- **SC-002**: The spinner core's success criteria are met for this species too.

## Sources

- Peering, in nymphs and adults of this species: the "otherwise stationary mantis moves its head and upper body from side to
  side", counter-rotating the head, which "moves linearly" and "always looks straight ahead"; it measures the distance to stems
  and other objects, and is mistaken for wind mimicry: Kral, K. (2012), _European Journal of Entomology_ 109: 295–301,
  [PDF](https://www.eje.cz/pdfs/eje/2012/03/01.pdf) (read)
- Peering is "directly involved in the distance measurement": Poteser, M. & Kral, K. (1995), _Journal of Experimental Biology_
  198: 2127–2137, [doi:10.1242/jeb.198.10.2127](https://doi.org/10.1242/jeb.198.10.2127) (abstract)
- "Bright green, yellow, brown"; the "large oblong black spot or eye spot" of the coxa, its spines and yellow dots; "when
  threatened, it makes a hissing sound by rubbing its hindwings against the abdomen": Shim, J. & Song, J.-H. (2024), _ZooKeys_ 1206,
  [doi:10.3897/zookeys.1206.123355](https://doi.org/10.3897/zookeys.1206.123355) (read; subspecies _sinica_)
- The sound comes from teeth on the hindwing veins and pegs on the abdomen: Hill, S. A. (2007), _Journal of Orthoptera Research_
  16: 35–49, [abstract](https://bio.acousti.ca/p/11174/) (abstract)
- The display spreads the wings and bends the forelegs so that the spots show; colors, distribution, name:
  [Wikipedia, European mantis](https://en.wikipedia.org/wiki/European_mantis) (read)
- Distribution in Japan; green and brown are usual, a golden form is rare; the spot of the coxa:
  [Wikipedia, ウスバカマキリ](https://ja.wikipedia.org/wiki/ウスバカマキリ) (read)
- The display, held for seconds, with raised forewings, spread hindwings and hissing:
  [video, Quebec](https://commons.wikimedia.org/wiki/File:Praying_mantis_%28Mantis_religiosa%29_in_Quebec.webm) (footage, 1 green
  animal, from the side and the front) and
  [video, Corsica](https://commons.wikimedia.org/wiki/File:Praying_mantis_threat_display.webm) (footage, 1 brown animal that
  turns to a finger)
- Forelegs and spots in the display, from the front:
  [photograph](https://commons.wikimedia.org/wiki/File:Mantis_religiosa_in_defensive_posture_%285012589814%29.jpg)

What could not be confirmed:

- **The number of sways, their size and speed**: the source gives them by distance; two to each side in 2.6 seconds are a choice.
- **The order of the display**: forelegs and wings start together here. No clip showed the start clearly.
- **The rubbing abdomen** is heard rather than seen in the clip; its movement is enlarged.
- **Orange claws** are common in photographs of green animals, not a trait of all.
- **The claws in the display** are mostly closed in photographs; here they open to the inner side, so that they can be seen.
- **The small mouth line** and the dark points in the eyes, which are larger than in the animal, are a stylization.
- **The hindwing**: only one is drawn; the other is taken to be behind it.
- **Grooming** was read about only for other mantises, and is left out.
