# Feature Specification: Goldfish spinner

**Feature Branch**: `113-goldfish`

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md)

## Species profile

|                              |                                                 |
| ---------------------------- | ----------------------------------------------- |
| English name / Japanese name | Goldfish / キンギョ                             |
| Scientific name              | _Carassius auratus_                             |
| Classification               | Actinopterygii, Cypriniformes, Cyprinidae       |
| Distribution                 | East Asia; kept and released all over the world |
| Why chosen                   | The best-known pet fish of all                  |

What makes this species distinctive:

- **It sorts food from gravel in its mouth** and spits the stones out.
- **A deep body, one long dorsal fin, a single forked tail, no barbels** (a carp or koi has them).
- **Deep orange**, bred from an olive wild fish.

Only the plain "common goldfish" is shown, no breed with another outline (twin tail, egg-shaped body, bulging eyes).

## Behavior options (`behavior`)

| ID             | Name                | Description                                                                    | Default |
| -------------- | ------------------- | ------------------------------------------------------------------------------ | ------- |
| `sift`         | Sift gravel         | Head down it sucks up gravel, works it, and spits it out in a cloud that sinks | ✔       |
| `surface-feed` | Feed at the surface | Nose up it rises to a flake on the water, takes it, sinks back and levels out  |         |

## Morph options (`morph`)

| ID              | Name          | Appearance                                                                                                                  | Default |
| --------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------- | ------- |
| `orange`        | Orange        | Orange all over, the belly golden                                                                                           | ✔       |
| `red-and-white` | Red and white | A red back over white flanks, pale fins, a silvery ring around the eye                                                      |         |
| `calico`        | Calico        | Blue-gray with orange patches, black specks and black streaks in the fins: the London shubunkin, to many a breed of its own |         |
| `wild`          | Wild type     | Olive with a bronze tone, paler below                                                                                       |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a goldfish that sorts gravel (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** an orange fish dips to the gravel, and
   later a cloud of grains sinks from its mouth.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 16 px, **When** it is looked at, **Then** a deep fish with a forked tail stands out.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** one fish points down
   to the gravel, the other up to the water line.

### Edge Cases

- **Small sizes (16–24 px)**: body, tail and tilt are seen, the cloud as a patch.
- **Reduced motion**: `sift` just after the spit, the cloud before the open mouth; `surface-feed` nose up, the flake before the
  open mouth.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The whole fish MUST be seen from the side, facing right, over more than half of the frame's width.
- **FR-002**: The body MUST be a deep oval, about twice as long as high. It MUST have one dorsal fin from the middle of the back almost to the tail,
  highest in front, one tail fin forked in two, an anal fin near the tail, the near pelvic fin at mid-length, and the near pectoral fin low on the
  body, just behind the gill cover.
- **FR-003**: It MUST have a large round eye with a light ring, a gill cover, and a small mouth at the tip of the snout. The
  lips MUST come out as a short pale tube only to suck, bite and spit, and in small openings after the flake.
- **FR-004**: In `sift` it MUST first point its head more than 40° down, put its lips to the gravel, and suck in a heap of grains.
- **FR-005**: It MUST then rise clear of the gravel and level out to less than 20°, no grain in sight and the mouth shut, its throat
  swelling and its gill cover opening at least three times.
- **FR-006**: It MUST then spit: the grains leave the open lips one after the other, spread to a cloud about as high as the head, sink, larger ones first,
  and come to rest as a heap. The fish swims on: heap and gravel MUST move back together, and the heap is the next mouthful.
- **FR-007**: In `surface-feed` it MUST rise with its nose more than 40° up, take one floating flake into its open mouth, and sink back until it is nearly level.
  The lips MUST be at the surface only for the bite, and another flake MUST stay in sight.
- **FR-008**: The tail MUST sweep to the side once a second, looking shorter and longer, and the pectoral fin MUST fan. Both
  MUST stay at their roots.
- **FR-009**: The colors MUST be those of the table above. The white of `red-and-white` MUST run into the belly without a line. Patches and specks MUST
  lie on the body, only in the morphs that have them, which show no scales.
- **FR-010**: In mono the fish MUST be ink. Paper lines part the near fins and the gill cover from the body, and ring the eye. The scales are not seen, and
  the white patch is smaller, ink all around it.
- **FR-011**: These MUST NOT be drawn: barbels, a second dorsal or tail fin, white bars, a fish gasping at the surface or on its side.
- **FR-012**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "goldfish" within a second.

## Sources

Opened on 2026-12-28; papers compared with Crossref.

- [Finger 2008](https://doi.org/10.1007/s00359-007-0276-0), _J. Comp. Physiol. A_ 194: 135–143
  ([full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2543128/)): they "suck up a mouthful of gravel",
  "apparently chew on it" and spit it out; with food in it, a fish "orients head downward" and spits out "only the substrate". From
  the surface they "pick off individual food particles".
- [Ikenaga, Ogura & Finger 2009](https://doi.org/10.1002/cne.22097), _J. Comp. Neurol._ 516: 213–225, full text: food is
  sorted at the back of the mouth, the rest ejected.
- [Sibbing, Osse & Terlouw 1986](https://doi.org/10.1111/j.1469-7998.1986.tb03629.x), _J. Zool._ 210: 161–203, abstract, and
  [Sibbing's thesis](https://edepot.wur.nl/203139): a carp sorts bottom material with its mouth closed, the floor of the mouth sinking,
  and opens it repeatedly after a large bite.
- [Callan & Sanderson 2003](https://doi.org/10.1242/jeb.00195), _J. Exp. Biol._ 206: 883–892, abstract: carp spit large grains
  forward.
- [Burggren 1982](https://doi.org/10.1086/physzool.55.4.30155860), _Physiol. Zool._ 55: 327–334, title only: air gulping without oxygen.
- [FishBase](https://www.fishbase.se/summary/Carassius-auratus.html): long dorsal and short anal fin, no barbels, wild and kept colors.
- [USGS](https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=508): range, "from gold to olive green" in the wild.
- [Standard of the common goldfish and the London shubunkin](https://goldfish-types.info/goldfish-types/common/cm-m.htm): a single
  forked tail; the shubunkin blue, "spotted with black", black "extending into the fins".
- Footage, from the side:
  - [A common goldfish over sand](https://www.youtube.com/watch?v=VOAe5SQ7xao): mouth in the
    sand at about 45°, gill cover wide open (14.7 s); it rises, leveling to 35°, and blows a cloud as high as its head forward (15.04 s), sunk by 15.2 s.
  - [Comets over gravel](https://www.youtube.com/watch?v=zH5vLKrg5Qc): the large one digs until 19.0, at 23.4–24.4 and 28.2–29.0 s,
    level in between; no spit is seen.
  - [A single-tailed fish over gravel](https://www.youtube.com/watch?v=4FqYlrD213Y): a stone leaves the pale lips at 2.75 s and lies on the
    gravel at 2.85 s, nose 60–70° down.
  - [Another breed](https://www.youtube.com/watch?v=I9Vb2XCqRFY): the lips a short pale tube; after the intake the mouth
    shut (132.4–133.4 s).
  - [A single-tailed fish](https://www.youtube.com/watch?v=yZqBMp_g_M8) at the surface, nose 45° up (0–0.5 s);
    [a veil-tailed one](https://www.youtube.com/watch?v=bUDIHyeT_pY) rising at 45–60° (44–48 s); no bite is seen.
- Photographs: [orange](https://www.inaturalist.org/observations/67060628),
  [from an Italian rice field](https://www.inaturalist.org/observations/19053490),
  [wild, Korea](https://www.inaturalist.org/observations/321952124). From snout (0) to base of the tail (1): depth 0.36 to 0.51, dorsal fin
  from 0.46–0.52 on, 0.36–0.42 long, pectoral fin from 0.23–0.31, pelvic 0.43–0.50, anal 0.76.

**What could not be confirmed**:

- How long it keeps gravel in its mouth (sand: less than half a second).
- That its throat and mouth work as shown for the carp.

**Stylized**: over sand a fish spits near the bottom at about 35°, and over gravel single stones were filmed, no cloud; the cloud
hangs longer; throat and gill cover work in an even rhythm; eye and grains are larger; the mouth
smiles; seven arcs stand for the scales; the far fins are missing.
