# Feature Specification: Orca spinner

**Feature Branch**: `072-orca` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| English name / Japanese name | Orca (killer whale) / シャチ                                                           |
| Scientific name              | _Orcinus orca_                                                                         |
| Classification               | Mammalia, Artiodactyla (Cetacea), Delphinidae                                          |
| Distribution                 | All oceans, most abundant in cold waters                                               |
| Why chosen                   | One of the best-known animals of the sea, told from every other by its black and white |

What makes it distinctive: the black body with a white chin and a white patch behind each eye, the upright look out of the
water, and the tallest dorsal fin of all whales and dolphins. The bottlenose dolphin in this library leaps in an arc; the orca stays
in its place and moves up and down.

## Behavior options (`behavior`)

| ID        | Name      | Description                                                                              | Default |
| --------- | --------- | ---------------------------------------------------------------------------------------- | ------- |
| `spy-hop` | Spy-hop   | Upright, it lifts its head out of the water, looks to one side and the other, and sinks  | ✔       |
| `surface` | Surfacing | The fin comes up, then the head with the blow; the head goes down and the fin sinks last |         |

## Morph options (`morph`)

These are natural forms, not breeds.

| ID       | Name   | Appearance                                                                         | Default |
| -------- | ------ | ---------------------------------------------------------------------------------- | ------- |
| `normal` | Normal | Black, with white chin, belly and eye patches and a grey saddle                    | ✔       |
| `white`  | White  | Creamy white all over, with a faint saddle. Very rare; the cause is mostly unknown |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an orca (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a black and white head
   rises out of the sea, looks round and sinks.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono on a light and on a dark page, **When** the head is up, **Then** the chin and the eye patch can be told
   from the body.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors side by side, **When** they are watched, **Then** one stands upright and the other passes along
   the surface.

### Edge Cases

- At 16 pixels the eye and the line of the near flipper are lost. The upright cone with its white chin, and the tall fin, must remain.
- With reduced motion it rests with its head out of the water, turned a little to one side (`spy-hop`), or at the surface with its fin
  and head out (`surface`).
- For about half a second per cycle the head is under water and only the rings are left. A cycle does not begin there.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The orca MUST be seen from the side, at the surface. What is under water MUST NOT be drawn.
- **FR-002**: The chin and an oval patch behind each eye MUST be white; the eye lies just in front of its patch.
- **FR-003**: In "spy-hop" the head MUST rise straight up, stay, and sink the way it came, once per cycle.
- **FR-004**: While it is up it MUST turn about its long axis, from one side over the front to the other, with the markings
  staying on the body. It MUST face the first side again only while it is under water.
- **FR-005**: It MUST have two rounded, paddle-like flippers. The near one is parted from the body by a line.
- **FR-006**: Rings MUST spread over the water from where it comes up and goes down, and fade.
- **FR-007**: Both eyes MUST be out of the water while it is up.
- **FR-008**: In "surface" the tip of the fin MUST come up first, then the head with the snout raised. The head MUST go down
  again before the back, and the fin last.
- **FR-009**: A blow MUST rise from the top of the head once the head is out, widen, drift back and dissolve.
- **FR-010**: There MUST be one dorsal fin, tall and triangular as in an adult male, with a grey saddle behind it.
- **FR-011**: `normal` MUST be dark with white marks. `white` MUST be pale, with a saddle that is a little darker and an edge that keeps
  it apart from a white page.
- **FR-012**: Mono MUST draw the sea only as lines, without a slab of ink or paper. One of them MUST close the body where the
  water cuts it off. Mono MUST part the near flipper from the body by paper.
- **FR-013**: The following MUST NOT be drawn: a beak, a second blow, a bent fin, bared teeth, prey, a pool, a ball or a trainer,
  red eyes in the white form.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: A person who sees one cycle without the name says "orca".
- **SC-002**: When the spinner appears, the head is already out of the water, so that a short wait shows an orca too.
- **SC-003**: Every part is inside the frame at any time, and nothing jumps at the seam.

## Sources

Opened on 2026-12-26.

- Spy-hop, "the whale rises vertically out of the water so that both eyes are exposed. The pectoral fins can either be in or
  out of the water", in wild southern residents: Noren et al. (2009), _Endangered Species Research_ 8, 179–192,
  [doi:10.3354/esr00205](https://doi.org/10.3354/esr00205) (read, Table 1)
- What it is for: "believed to help the animal view an area above water":
  [caption of a NOAA Fisheries photograph](https://www.eurekalert.org/multimedia/1041364); "to look for prey":
  [Woods Hole Oceanographic Institution](https://www.whoi.edu/ocean-learning-hub/multimedia/spy-hopping/) (read)
- Colors, saddle, eyespot, eye in front of it, paddle-like flippers, single blowhole, indistinct snout, fin of up to 1.8 m in males, "the tallest
  dorsal fin of all cetaceans", white individuals:
  SeaWorld, [Killer whale: characteristics](https://seaworld.org/animals/all-about/killer-whale/characteristics/) (read)
- The fin is easily seen when the animal surfaces: [Kenai Fjords National Park](https://www.nps.gov/kefj/learn/nature/orca.htm) (read)
- Distribution: [NOAA Fisheries](https://www.fisheries.noaa.gov/species/killer-whale) (read)
- Spy-hops of two wild orcas in a channel in the ice, up in about a second, flippers spread on the water, turning, back down:
  [video of 7 s](https://www.youtube.com/watch?v=yB2KvyiFUws) (footage)
- Head out for seconds beside a boat, sinking with rings around it; then another animal surfacing to the right, first the head,
  then the back and the fin: [wild type B orcas, Antarctica](https://www.youtube.com/watch?v=t-CEMOXiGPg), 0:02–0:14 (footage)
- One wild male surfacing in Alaska, far away, from the side: tip of the fin, head with blow, whole fin and saddle, head down, fin sinking upright:
  [video of 18 s](https://www.youtube.com/watch?v=fMGXO3SywDs), 0:10–0:16 (footage)
- White adult male with a saddle that still shows: Renner and Bell (2008), _Arctic_ 61, 102–104,
  [PDF](https://pubs.aina.ucalgary.ca/arctic/Arctic61-1-102.pdf) (read)
- Two white orcas off Rausu, Hokkaido, in 2021, "creamy yellowish"; albinism or leucism cannot be told without seeing the eyes:
  [Live Science](https://www.livescience.com/pair-white-orcas-killer-whales-japan.html) (read)

### What could not be confirmed

- That a spy-hop always includes a turn. It is drawn from footage; no text was found that describes it.
- The turn over about 100°, always the same way, and the lean toward the chin are stylized.
- The rings are wider and more regular than in life.
- The surfacing is drawn after two animals. The real one is slower, above all the fin, and the animal travels; here the view follows it.
- The blow is a few round puffs, in mono drops. In life it is a fine mist.
- The eyes of the white form are drawn dark; their color is not known.
- The eye is drawn larger than it is, and the fin is at the upper end of what males have.
