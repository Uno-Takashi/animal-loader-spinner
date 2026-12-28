# Feature Specification: Ocean sunfish spinner

**Feature Branch**: `108-ocean-sunfish` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                            |
| ---------------------------- | ------------------------------------------ |
| English name / Japanese name | Ocean sunfish / マンボウ                   |
| Scientific name              | _Mola mola_                                |
| Classification               | Actinopterygii, Tetraodontiformes, Molidae |
| Distribution                 | Temperate seas worldwide                   |
| Why chosen                   | Known worldwide for its size and shape     |

What makes this species distinctive:

- **A huge disc without a tail fin, cut off behind by the clavus, a wavy edge that serves as a rudder.**
- **It swims with a tall dorsal and an equally tall anal fin, which swing to the same side together.**
- **It lies on its side at the surface and drifts.**

Relatives: _Mola alexandrini_ (ウシマンボウ) has bumps on head and chin and an even clavus, _Mola tecta_ (カクレマンボウ) an even one with one indent.

## Behavior options (`behavior`)

| ID     | Name                | Description                                                                   | Default |
| ------ | ------------------- | ----------------------------------------------------------------------------- | ------- |
| `swim` | Swim                | Dorsal and anal fin swing to the near side, then to the far side, together    | ✔       |
| `bask` | Basking on its side | On its side at the surface, seen from above; one fin comes out and goes under |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                   | Default |
| -------- | ------ | -------------------------------------------- | ------- |
| `normal` | Normal | Gray, with darker fins, pale belly and spots | ✔       |

No named morph was found.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable by its two blades (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a swimming sunfish is recognized.

### User Story 2 - Same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono beside the [porcupinefish](../089-porcupinefish/spec.md) at 32 px, **When** compared, **Then** blades and cut-off end tell it apart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `bask`, **When** it is viewed, **Then** a sunfish lies in the surface of the sea, in the sun.

### Edge Cases

- **Small sizes (16–24 px)**: Disc and blades are left, in `bask` also waterline and sun.
- **Reduced motion**: The poses of FR-011.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The fish MUST face right and cover more than half of the width. In `swim` it MUST be seen from the side, turned toward the viewer
  and a little from above, and be higher than long from tip to tip.
- **FR-002**: The body MUST be a deep disc, cut off behind by a clavus nearly as high as the disc, with eight lobes, without a tail fin.
- **FR-003**: Dorsal and anal fin MUST be equal blades far back on the disc, each longer than half its depth, tapering to a rounded tip. One small,
  round pectoral fin MUST lie behind the eye, the gill opening, a dark oval, directly in front of it.
- **FR-004**: The mouth MUST be small and round, at the front end, between an upper and a lower plate of teeth, and never shut. The eye MUST be round and
  open, its pupil moving.
- **FR-005**: The body MUST be gray, the blades darker, the belly pale, with pale spots along the border on the flank. The lips MUST be nearly as
  gray as the skin, the inside of the mouth reddish.
- **FR-006**: In `swim` both blades MUST swing to the same side at the same time, once in a cycle, and far: near, the tips point back, far, toward the
  head. Seen from above, the dorsal fin MUST look shorter on the near side, the anal fin on the far side.
- **FR-007**: In `swim` the tip of a blade MUST follow its root, and the blade look broad on the way to the far side and slim on the way back. Its parts
  MUST stay joined, its root under the body.
- **FR-008**: The pectoral fin MUST flap about its root, in `swim` twice a cycle; the disc only sways.
- **FR-009**: In `bask` the disc MUST look flatter than in `swim`, its head up and its eye toward the sky, and slowly turn and bob. Both fins MUST come up
  and go down together once in a cycle, without stopping halfway, the anal fin a little ahead: the dorsal fin stands in the air and
  goes under, pale, for more than a second. Both MUST stay visible.
- **FR-010**: In `bask` a waterline MUST run behind the fish and lap over it: eye and mouth above, the anal fin below. Rings MUST start at the dorsal
  fin when it goes under and when it comes out. A small sun MUST stand above, clear of the fish.
- **FR-011**: At rest `swim` MUST show both blades upright and broad, `bask` the dorsal fin in the air, the anal fin, waterline and rings.
- **FR-012**: In mono a paper groove in front of the clavus and the waterline, paper on the fish, MUST stay inside the outline, and a paper hem MUST mark
  the rear edge of the pectoral fin. The eye MUST have a pupil. Water and sun MUST be thin lines.
- **FR-013**: These MUST NOT be drawn: pelvic fins, a bump on the head or the chin, blades that swing against each other or row to and fro, a mouth that
  closes, eyelids, a smile, a fish that looks dead or hurt.

## Success Criteria _(mandatory)_

- **SC-001**: Without the name, a person says "sunfish" or "マンボウ" within a second.

## Sources

Opened on 2026-12-28.

- [Watanabe & Sato 2008](https://doi.org/10.1371/journal.pone.0003446), _PLoS ONE_: tagged wild fish off Japan stroke both fins "synchronously" from
  side to side, mostly at 0.3–0.6 Hz, and yaw. The introduction calls lying on the side often seen; no tagged fish did it.
- [Australian Museum](https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/): "Both fins are moved in the same direction at the
  same time"; no caudal fin; the clavus of the three species; a plate of teeth in each jaw; small mouth; distribution.
- [Sawai 2021](https://www.museum.kagoshima-u.ac.jp/ichthy/INHFJ_2021_010_001.pdf), _Ichthy_: no bump on head or chin, a clavus wavy all along.
- [Davenport et al. 2018](https://doi.org/10.1111/joa.12842), _Journal of Anatomy_ (abstract): both fins beat in unison, the clavus is a rudder.
- [Abe & Sekiguchi 2012](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3460849/), _Communicative & Integrative Biology_: basking on the side is well
  known; hypotheses are warming up and getting rid of parasites.
- [Nakamura et al. 2015](https://doi.org/10.1111/1365-2656.12346), _Journal of Animal Ecology_ (abstract): the body cools in dives, warms up at
  the surface.
- Film: [NOAA Ocean Exploration 2019](https://archive.org/details/noaa-oe-video-video-playlist-vert-sunfish), off Florida, one fish from the side and a
  little above. A stroke takes about 3.5 s: dorsal fin broad and upright, anal fin short; then dorsal fin slim, leaning back, anal
  fin long. Eight or nine lobes; pale spots; gill opening; the mouth never shut.
- Film: [Two Oceans Aquarium](https://www.youtube.com/watch?v=6gotsuGfoJo), one fish turned toward the viewer as here: both blades lean toward the head
  at 8.2 s and back at 8.9 s, broad going forward, slim going back.
- Film: [aquarium](https://commons.wikimedia.org/wiki/File:Ocean_sunfish_-_2014_11_08.ogv), one fish from the side: the pectoral fin beats three
  times a stroke.
- Film: [Boston Harbor](https://archive.org/details/baby-fekin-whale) (257–267 s), from a boat, one fish on its side: a nearly round disc, head up in the
  picture, then level; head and back dry, rear end and anal fin dim under water. The dorsal fin is in the air for about 1.5 s, then under for
  about 2 s; the anal fin is long, then short, some tenths of a second ahead.
- Photographs: [three-quarter view](https://commons.wikimedia.org/wiki/File:Mola_mola2.jpg), round open mouth;
  [on its side](https://commons.wikimedia.org/wiki/File:Mola_mola_Italy.jpg), rings where the dorsal fin breaks the surface.

**What could not be confirmed**:

- Why it basks: a study the museum quotes speaks against warming up. The sun is scenery; it and the waterline are seen from the side, the
  fish from above.
- How far the blades swing and bend is by eye. The pectoral fin is slowed to two beats a stroke.
- That the mouth cannot close: only Wikipedia says so.
- `bask` rests on a moving fish; slowed from about 3.7 to 5 s, the dorsal fin longer in the air.
- The eye is drawn twice its size, the blades slightly too short; the glances are invented.
- The species in the films rests on captions and the wavy clavus.
