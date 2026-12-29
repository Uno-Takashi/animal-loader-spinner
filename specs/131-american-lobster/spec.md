# Feature Specification: American lobster spinner

**Feature Branch**: `131-american-lobster` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are famous but need some
thought to be told apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------- |
| English name / Japanese name | American lobster / アメリカンロブスター (also アメリカウミザリガニ, オマール海老) |
| Scientific name              | _Homarus americanus_                                                              |
| Classification               | Malacostraca, Decapoda, Nephropidae                                               |
| Distribution                 | Northwest Atlantic, from Labrador to Cape Hatteras                                |
| Why chosen                   | The lobster with two big claws, known worldwide                                   |

What makes this species distinctive:

- **Two big claws of different size**: a broad crusher and a slim cutter, on either side.
- **A long jointed tail with a fan**, long antennae, four pairs of walking legs.
- **It is olive to greenish brown.** Red is a cooked one; blue, yellow and other forms are rare.
- **It keeps house**: at night it bulldozes sand out of its shelter.

No crab or shrimp of this library has two big claws.

## Behavior options (`behavior`)

| ID            | Name          | Description                                                                                              | Default |
| ------------- | ------------- | -------------------------------------------------------------------------------------------------------- | ------- |
| `bulldoze`    | Push out sand | Pushes sand out from under its rock between its claws, opens them, and walks backward from the flat heap | ✔       |
| `claw-spread` | Claw spread   | The threat called meral spread: stands before its shelter, both claws wide apart and open                |         |

## Morph options (`morph`)

Colorings found in nature.

| ID       | Name          | Appearance                                         | Default |
| -------- | ------------- | -------------------------------------------------- | ------- |
| `normal` | Normal        | Olive brown, orange inside the claws, tan tail fan | ✔       |
| `blue`   | Blue          | Bright blue                                        |         |
| `yellow` | Yellow        | Yellow                                             |         |
| `calico` | Calico        | Orange with dark blotches                          |         |
| `split`  | Split-colored | One half dark, the other orange                    |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as the lobster that clears its shelter (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a lobster pushes sand out from a rock and backs in again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the claws are around the heap, **Then** two claws, legs and jointed tail are seen.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors in mono at 32 px, **When** they are held still, **Then** they are told apart by the claws.

### Edge Cases

- **Small sizes (16–24 px)**: claws, body and fan are still seen; grains, feelers and pincers may be lost.
- **Reduced motion**: `bulldoze` in the middle of a step, the heap between the claws; `claw-spread` with both claws wide and open.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The animal MUST be seen from above, claws ahead, the tail toward its shelter: a rock that rises on both sides of a dark entrance
  and MUST cover the end of the tail when the animal has backed in.
- **FR-002**: It MUST have two big claws, a broad one on the left and a slim one on the right, each with a finger on its inner side and
  joined to the shell by an arm in every pose.
- **FR-003**: Four pairs of walking legs MUST come from under the shell, small pincers on the first two pairs only.
- **FR-004**: The tail MUST have six rings, a little narrower than the shell, and end in a fan of five blades, almost twice as wide as the shell.
- **FR-005**: Two antennae longer than the shell MUST move slowly and not in step: laid back in `bulldoze`; in `claw-spread` ahead, 10 to 45
  degrees from the middle line. Between two dark eyes and in front of them MUST be a pointed snout and four short feelers.
- **FR-006**: In `bulldoze` the order MUST be: sand comes from under the rock, below the animal, and out before its head; the animal walks out
  while the heap grows; it stands, opens its claws, and then the heap sinks flat; it walks backward.
- **FR-007**: The pushed heap MUST lie before the head and between the claws, never in their openings. Let go, it MUST stay on the ground as a flat
  patch among loose grains. Sand MUST NOT appear, vanish or jump in view.
- **FR-008**: Feet MUST NOT slide: while the animal walks, four feet stand and the other four step ahead of the body, legs one and three of a side
  with two and four of the other. In `claw-spread` all eight stand.
- **FR-009**: In `claw-spread` both claws MUST go wide apart, each 45 to 90 degrees from straight ahead, and open, stay so for over a second, and
  come together again, without sand.
- **FR-010**: `normal` MUST be olive brown with an orange line inside the claws, and its outline MUST show on white and dark pages.
- **FR-011**: The other morphs MUST change every part of the shell: blue, yellow, orange with dark blotches, or dark on the left and orange on the
  right half with its claw, legs and fan.
- **FR-012**: In mono, groove, rings and blades MUST be paper lines in an ink animal, the sand dots, the rock a thin line, the blotches of
  `calico` paper on claws and shell.
- **FR-013**: MUST NOT be drawn: a red `normal` (cooked), two equal claws, big claws on other legs, a tail flip (an escape).

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "lobster" within a second, also in mono.

## Sources

Opened on 2026-12-29 and 30.

- [Karnofsky, Atema & Elgin 1989](https://doi.org/10.2307/1541982), _Biol. Bull._ 176: 239–246, wild lobsters
  ([PDF](https://archive.org/download/biostor-10258/biostor-10258.pdf)): at night "often seen bulldozing sand and debris out of their shelters,
  especially following storms"; a resident male "appeared with a threat display (meral spread), stood outside".
- [Cobb 1976](https://repository.library.noaa.gov/view/noaa/43230), _The American Lobster_: bulldozing "with the third maxillipeds and the first
  one or two pairs of walking legs", figure 14: heap between the claws, antennae laid back; meral spread: "its body raised and
  claws spread wide"; two unlike claws, small pincers on two pairs of walking legs; "greenish-brown".
- [Webber 2023](https://stfx.scholaris.ca/bitstreams/0a17db3b-ee5c-4fb9-bf3a-54cd4d7f2133/download), ethogram of this species, MSc thesis,
  St. Francis Xavier University: it "pushes a heap of substrate to the edge of excavation site", walks back "down slope, and repeats"; meral spread: claws
  out sideways, wide (90 degrees) or narrow (45), also at the shelter entrance.
- [Macmillan 1975](https://doi.org/10.1098/rstb.1975.0003), _Phil. Trans. R. Soc. B_ 270: 1–59, abstract: the legs of a pair tend to alternate.
- [NOAA Fisheries](https://www.fisheries.noaa.gov/species/american-lobster): range; "olive-green or greenish-brown", red only when cooked.
- [New England Aquarium](https://www.neaq.org/about-us/press-room/press-releases/press-release-rare-blue-lobster/): wild blue (estimated one in 2
  million), yellow and calico (30 million) and half black, half orange lobsters (50 million).
- Footage: [Webber's clip](https://www.youtube.com/watch?v=fFyfTjxoKRM), wild, from above, 24 s: one walks out for 11 s and backward for 8 without
  turning; the other holds its claws 55 and 69 degrees out for 14 s, antennae ahead. [One off Nova
  Scotia](https://www.youtube.com/watch?v=1Bv3TsQuh54), 20 s: a mound lies between and before the claws, the front legs work under the head. A [European
  lobster](https://www.youtube.com/watch?v=obM22Q-AWzU) backs in with claw tips together.
- Photographs: iNaturalist observations [20286880](https://www.inaturalist.org/observations/20286880) (olive brown, orange inside the claws, tan fan),
  [322801505](https://www.inaturalist.org/observations/322801505) (olive with dark spots),
  [9194720](https://www.inaturalist.org/observations/9194720) (blue), [16100574](https://www.inaturalist.org/observations/16100574) (orange with black
  blotches); [yellow](https://commons.wikimedia.org/wiki/File:Yellow-lobster.jpg); [meral
  spread](https://commons.wikimedia.org/wiki/File:MeralSpread.jpg) from the side: body raised, claws open, antennae ahead.
- Proportions: the plate in De Kay's _Zoology of New York_ (1844), from above, 348 × 480 px: shell 130 px long, 64 wide, tail 110, fan 50, 132 wide, walking
  legs 238 across.

**What could not be confirmed**:

- Which feet step together: the source gives only a tendency.

**Stylized**: work of about 20 s takes 5 s, a threat of 14 s lasts 1.5 s; each load comes out below the body, where a real one ploughs ahead of
itself; the sand does not pile up; claws half as long again as on the plate, tail a little shorter, legs thicker,
antennae longer, eyes larger; the raised body, unseen from above, is a small move forward; of the pushing limbs only the mouthparts are seen; `split`
has no mottled claws, as a real one can have.
