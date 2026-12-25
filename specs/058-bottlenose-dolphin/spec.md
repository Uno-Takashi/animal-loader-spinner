# Feature Specification: Bottlenose dolphin spinner

**Feature Branch**: `058-bottlenose-dolphin` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| English name / Japanese name | Bottlenose dolphin (common bottlenose dolphin) / バンドウイルカ (also ハンドウイルカ)       |
| Scientific name              | _Tursiops truncatus_                                                                        |
| Classification               | Mammalia, Artiodactyla (Cetacea), Delphinidae                                               |
| Distribution                 | Temperate and tropical seas all over the world                                              |
| Why chosen                   | The dolphin of aquariums and films, and the one most people picture when they hear the word |

What makes it distinctive: the leap in one continuous movement, the short beak under a round forehead (the melon), the dorsal
fin that curves back, and the grey back over a white belly.

## Behavior options (`behavior`)

| ID        | Name    | Description                                                                          | Default |
| --------- | ------- | ------------------------------------------------------------------------------------ | ------- |
| `leap`    | Leap    | It shoots out of the water, arches over, enters beak first, swims on and leaps again | ✔       |
| `swim`    | Swim    | It swims level under the surface with beats of its flukes                            |         |
| `spy-hop` | Spy-hop | It turns upright, lifts its head out of the water, stays there, and sinks back       |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                 | Default |
| -------- | ------ | ---------------------------------------------------------- | ------- |
| `normal` | Normal | Grey back, darker fins, white below, dark eye              | ✔       |
| `albino` | Albino | Pinkish white, reddish eye. Very rare, known from the wild |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a leaping dolphin (Priority: P1)

A person sees a dolphin leap out of the sea in an arc and dive back in, again and again.

**Why this priority**: The leap is what people all over the world connect with this animal.

**Independent Test**: Show the spinner without its name and watch one cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is watched over the seam, **Then** the dolphin swims from one leap to the
   next without a jump.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

The outline of the dolphin stands out in the air and under water.

**Why this priority**: The spinner core requires both variants.

**Independent Test**: Put both variants side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the color variant at 24 pixels, **When** the dolphin is under water, **Then** its whole outline can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior and a morph. The default is the normal dolphin, leaping.

**Why this priority**: The leap alone already works.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the three behaviors side by side, **When** they are watched, **Then** they can be told apart without a name.

---

### Edge Cases

- At 16 pixels the eye and the mouth are lost. The beak, the dorsal fin and the arc of the leap must remain.
- With reduced motion it rests in the air over the sea (`leap`), level under the surface (`swim`), or with its head out
  of the water (`spy-hop`).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the dolphin from the side, facing right. While it travels the view follows it.
- **FR-002**: There MUST be one dorsal fin in the middle of the back that leans backwards, two flippers, and two flukes
  that lie flat: both sweep back from the tail with a narrow angle between them, the far one behind the near one and
  darker.
- **FR-003**: The beak MUST be short and set off from the melon, with the eye just behind the corner of the mouth.
- **FR-004**: The trunk, the tail stock and the flukes MUST bend as one body, and so MUST the border of grey and white, without a
  gap, a step or a detached part.
- **FR-005**: In "leap" the whole body MUST clear the water once per cycle, with the beak first out and first in and the
  back arched in the air. It MUST swim from the entry to the next exit in view, under the surface.
- **FR-006**: A splash MUST rise where the beak meets the surface, on the way out and on the way in, and MUST stay behind
  with the water, whose surface and lines pass at one speed.
- **FR-007**: In "swim" the flukes MUST beat up and down, never sideways, and the beat MUST grow and come later toward
  the tail while the head stays nearly still.
- **FR-008**: In "spy-hop" the body MUST stand upright, with the head out of the water as far as the flippers, and MUST
  go back in by the way it came. The fins and the flukes stay under water, the flippers close to the body.
- **FR-009**: The normal form MUST be grey above and white below; the albino MUST be pale all over with a reddish eye.
- **FR-010**: Mono MUST draw the whole body in ink without a paper line that cuts through it, and the sea only as the
  line of its surface. A splash is two arcs beside the body. There MUST NOT be a slab of ink or paper for the water.
- **FR-011**: The following MUST NOT be drawn: an upright fish tail, gill slits, scales, a spout of water from the
  blowhole, a ball, a hoop or a pool, a somersault.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: A person who sees one cycle without the name says "dolphin".
- **SC-002**: Every part of the animal is inside the frame at any time, and nothing jumps at the seam.

## Sources

Opened on 2026-12-26.

- Leap in one continuous movement, generally repeated; one blowhole, and the visible spout is not water from the lungs:
  SeaWorld, [Bottlenose dolphin: adaptations](https://seaworld.org/animals/all-about/bottlenose-dolphin/adaptations/) (read)
- Beak, melon, eye near the corner of the mouth, dorsal fin, flippers used mainly to steer, flukes moved up and down, colors:
  SeaWorld, [Bottlenose dolphin: characteristics](https://seaworld.org/animals/all-about/bottlenose-dolphin/characteristics/) (read)
- "Clearing water completely, re-entry head first (usually two or more successive leaps)"; the spy-hop, head out as far
  as the flippers and back by the same path:
  [ethogram of the Dolphin Communication Project](https://www.dolphincommunicationproject.org/wp-content/uploads/ethogram.pdf) (read)
- Spy-hop, "the upper part of the body rises above the water in a vertical position": (2021) _PLoS ONE_, [doi:10.1371/journal.pone.0252861](https://doi.org/10.1371/journal.pone.0252861) (read)
- Spy-hops of wild _T. truncatus_: (2019) _Scientific Reports_, [doi:10.1038/s41598-019-44976-9](https://doi.org/10.1038/s41598-019-44976-9) (read)
- The amplitude of the fluke stroke stays the same at every speed: Fish, F. E. (1998), _Journal of Experimental Biology_
  201, 2867–2877, [doi:10.1242/jeb.201.20.2867](https://doi.org/10.1242/jeb.201.20.2867) (abstract)
- Arched back, tail following the head, splashes at the exit and the entry:
  [Dolphin training session at National Aquarium](https://commons.wikimedia.org/wiki/File:Dolphin_training_session_at_National_Aquarium.webm)
  (footage, trained animal)
- Albino: [National Geographic, 2014](https://www.nationalgeographic.com/animals/article/140128-dolphin-albino-animals-science-japan-hunt-taiji-world)
  (Taiji), [NBC News, 2015](https://www.nbcnews.com/news/amp/wbna56743198) (Florida; 14 earlier sightings, pink or red
  eyes as a sign) (read)

### What could not be confirmed

- The leap is slower than in life, and the bend of the body and the depth between two leaps are chosen for the frame.
- The share of each part of the body in the fluke beat, and its delay toward the tail, are drawn from footage.
- The gradual tilt on the way up to a spy-hop, and the small strokes that hold it there, are stylized.
- The flukes are seen a little from above, so that both show. The beak is drawn slightly long.
- The pink tint and the exact eye color of the albino are not taken from a measured animal.
