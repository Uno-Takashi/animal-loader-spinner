# Feature Specification: Leafcutter ant spinner

**Feature Branch**: `079-leafcutter-ant` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are
popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                          |
| ---------------------------- | -------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Leafcutter ant (hairy-headed leafcutter ant) / ハキリアリ. Both short names are those of the whole group |
| Scientific name              | _Atta cephalotes_                                                                                        |
| Classification               | Insecta, Hymenoptera, Formicidae                                                                         |
| Distribution                 | In and near humid forests from southern Mexico to Brazil                                                 |
| Why chosen                   | Known worldwide from films and zoos: a line of green sails on legs.                                      |

What makes this species distinctive (what the motion and the shape take in):

- **Carries a cut piece of leaf** in its mandibles, larger than itself, along a trail to the nest.
- **Has a rider**: tiny workers (minims) travel on the pieces and deter the flies that lay eggs in the carriers.
- **Large head, two-node waist, spines**: three pairs on the back; the close relatives of the genus _Acromyrmex_ have four.

The closest spinner is the red runner cockroach's `walk` ([052](../052-red-runner-roach/spec.md)), seen from above and
without a load. Here the leaf is the largest shape, and the animal is seen from the side.

## Behavior options (`behavior`)

| ID           | Name              | Description                                                                                                       | Default |
| ------------ | ----------------- | ----------------------------------------------------------------------------------------------------------------- | ------- |
| `leaf-carry` | Carrying a leaf   | It walks on, three legs at a time. Head and leaf rock slowly, and the antennae feel ahead                         | ✔       |
| `leaf-rider` | Rider on the leaf | The same walk. A tiny worker walks forward on the rim, rears up at a fly until it backs off, and walks back again |         |

Cutting a leaf was considered and left out: the piece comes off, so the leaf would have to grow back at the seam of the loop.

## Morph options (`morph`)

| ID       | Name   | Appearance                       | Default |
| -------- | ------ | -------------------------------- | ------- |
| `normal` | Normal | Reddish brown worker, green leaf | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a leafcutter ant by its sail (Priority: P1)

1. **Given** no name, **When** one cycle is watched, **Then** an ant that carries a leaf is recognized.
2. **Given** the "rider on the leaf" behavior and no name, **When** one cycle is watched, **Then** a small ant that keeps a fly off is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

1. **Given** the mono variant at 24 pixels, **When** it is viewed on a light and a dark background, **Then** the leaf can be told from the ant under it.

### User Story 3 - Choose a behavior (Priority: P3)

1. **Given** a page without a chosen behavior, **When** `leaf-rider` is chosen, **Then** the same ant walks on, now with company on its leaf.

### Edge Cases

- Around 16 pixels the waist, the spines and the rider blur. The green sail over a red body on moving legs must remain.
- With reduced motion the ant stands on six feet with its leaf; in `leaf-rider` the rider stands on the rim and the fly hovers in front of it.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The ant MUST be drawn from the side, facing right, with the ground passing below.
- **FR-002**: It MUST have six legs and two elbowed antennae, all six legs on the middle part of the body.
- **FR-003**: Its head MUST be taller than the middle part of the body, and a waist of two nodes MUST join that to the gaster. Three spines, one of each pair, MUST stand on the back.
- **FR-004**: The leaf MUST be held at its lower corner in the jaws, lean back over the body and be larger than head and middle part together. It MUST have veins, and an edge with a bite cut out of it.
- **FR-005**: The legs MUST step in two groups of three: fore and hind leg of one side with the middle leg of the other. Each foot MUST be on the ground for more than half of its stride, and keep its place there. No thigh of the near side may lie along waist or gaster.
- **FR-006**: Head and leaf MUST rock slowly, and the leaf MUST NOT touch the back of the ant.
- **FR-007**: In `leaf-rider` a worker less than a third as long as the carrier MUST walk on the rim of the leaf without leaving it, rear up while the fly is close, with its forelegs raised and its other feet on the rim, and walk back. The fly MUST have large red eyes and two clear wings that beat, come close and move away again, and MUST NOT touch either ant.
- **FR-008**: The body MUST be reddish brown and the leaf green. Jaws and far legs MUST be darker than the body.
- **FR-009**: The following MUST NOT be drawn: wings on an ant, legs on the gaster, a sting, a rider or fly in `leaf-carry`, a leaf that is eaten.
- **FR-010**: In mono, ant, leaf, rider and fly MUST be ink; veins, eyes and the wings of the fly paper. A paper line MUST part head and near antenna from the leaf.
- **FR-011**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Nothing jumps at the seam of the cycle, and nothing but the ground leaves the frame.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The walk is slowed to one stride a second. A single ant stands for the line of ants, because a second one would halve its size.
- Head, eye and rider are drawn larger than they are, so that they can be seen in an icon.

## Sources

- Trails; an ant that cuts a leaf carries its piece to the nest; minims ride on the pieces and deter parasitic flies, which lay an egg in the
  head capsule; attacked ants stand on their back four legs, open and close the
  mandibles and try to knock flies off; distribution: San Diego Zoo Wildlife Alliance Library,
  _Leafcutter Ant (Atta cephalotes) Fact Sheet_, [behavior](https://ielc.libguides.com/sdzg/factsheets/leafcutter-ant/behavior) and
  [summary](https://ielc.libguides.com/sdzg/factsheets/leafcutter-ant/summary) (read)
- _A. cephalotes_ cuts pieces of leaves, carries them underground and grows a fungus on them: Garrett, R. W. et al. (2016), _Royal Society Open
  Science_ 3, 150111, [doi:10.1098/rsos.150111](https://doi.org/10.1098/rsos.150111) (read)
- The piece held upright and tilted backwards; alternating tripods with overlapping stance; at least three feet on the ground: Moll, K.,
  Roces, F. & Federle, W. (2013), _PLoS ONE_ 8, e52816, [doi:10.1371/journal.pone.0052816](https://doi.org/10.1371/journal.pone.0052816)
  (read; about the relative _A. vollenweideri_, which carries grass)
- Loads balanced with controlled head movements: Moll, K., Roces, F. & Federle, W. (2010), _Journal of Comparative Physiology A_ 196, 471–480,
  [doi:10.1007/s00359-010-0535-3](https://doi.org/10.1007/s00359-010-0535-3) (abstract; _A. vollenweideri_)
- Three pairs of spines in _Atta_, four in _Acromyrmex_: [Wikipedia, Leafcutter ant](https://en.wikipedia.org/wiki/Leafcutter_ant) (read)
- Portuguese name _saúva-da-mata_: [EPPO Global Database](https://gd.eppo.int/taxon/ATTACE); French, Spanish and Chinese names:
  [iNaturalist](https://www.inaturalist.org/taxa/153974) (read)
- Head, two-node waist, spines and color from the side: specimen CASENT0173617 of _A. cephalotes_,
  [photograph](https://commons.wikimedia.org/wiki/File:Atta_cephalotes_casent0173617_profile_1.jpg) (footage)
- The leaf over and in front of the head: photographs of _A. cephalotes_ with one laden ant from the side
  ([1](https://commons.wikimedia.org/wiki/File:Atta_cephalotes-pjt.jpg),
  [2](<https://commons.wikimedia.org/wiki/File:Leaf-cutter_ant_(Atta_cephalotes)_Belize_3.jpg>)), and a
  [clip](https://commons.wikimedia.org/wiki/File:Leafcutter_ants.webm) of single laden ants of an unnamed species crossing a log (footage)

What could not be confirmed:

- **The walk of _A. cephalotes_** itself: order of the legs and angle of the leaf come from its relative and from photographs.
- **The rhythm and size of the rocking**: a stylization.
- **How the rider meets the fly**: that riders deter flies was read, and that attacked ants rear up. That the rider does so, its walk, the
  timing and the look of the fly are stylized.
- **A species name in Korean and German**: none was found, so the catalog uses the name of the group there, as in English and Japanese.
