# Feature Specification: Sacred scarab spinner

**Feature Branch**: `095-sacred-scarab` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| English name / Japanese name | Sacred scarab / ヒジリタマオシコガネ                                                        |
| Scientific name              | _Scarabaeus sacer_                                                                          |
| Classification               | Insecta, Coleoptera, Scarabaeidae                                                           |
| Distribution                 | Southern Europe, North Africa and western Asia                                              |
| Why chosen                   | The dung beetle of ancient Egypt and of Fabre; a beetle with a ball that turns is a spinner |

What makes this species distinctive:

- **It rolls a ball of dung backward**, head down, the ball about as large as itself.
- **A crown of six teeth**: the front edge of the flat head.
- **Forelegs like rakes**, with four big teeth and no foot at the end.

## Behavior options (`behavior`)

| ID     | Name                | Description                                                                                   | Default |
| ------ | ------------------- | --------------------------------------------------------------------------------------------- | ------- |
| `roll` | Ball rolling        | Head down, it walks backward on its forelegs and turns the ball with its middle and hind legs | ✔       |
| `turn` | Turning on the ball | On top of the ball it turns in steps from one side over the front to the other, and back      |         |

`roll` rests on descriptions of this species; the order of its legs partly on a relative. `turn` rests on relatives (_Kheper_, by some
authors a subgenus of _Scarabaeus_, by others a genus) and on one film of an unnamed _Scarabaeus_.

## Morph options (`morph`)

| ID       | Name   | Appearance                                   | Default |
| -------- | ------ | -------------------------------------------- | ------- |
| `normal` | Normal | Black with a slight gloss; the ball is brown | ✔       |

The species is black everywhere.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a dung beetle with its ball (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a beetle is seen to roll a ball backward, and the ball to turn.

### User Story 2 - Reads as the same animal in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 16 to 48 px, **When** the ball turns, **Then** its turning is seen, and the dark beetle stands out from the
   light ball.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `turn`, **When** the beetle faces the viewer, **Then** the crown is seen low in front and a raking foreleg on either side.

### Edge Cases

- **Small sizes (16–24 px)**: The ball, its big mark and the beetle leaning or standing on it have to be left.
- **Reduced motion**: `roll` rests in mid-stroke, three legs pushing and three swinging; `turn` facing left on the ball.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: In `roll` the beetle MUST be seen from the side, on the left of the ball, its head at the bottom and its rear at the top against
  the ball, the body tilted by 35 to 70 degrees.
- **FR-002**: The front edge of the head MUST have six teeth that point away from the body. The shin of each foreleg MUST have four teeth,
  three on one edge and one at its end, and no foot. Six legs MUST show in `roll`, joined to the body, the near middle one by a thigh in sight.
- **FR-003**: The ball MUST be round and 0.8 to 1.6 times as wide as the beetle is long.
- **FR-004**: In `roll` the ball MUST rest on the ground and turn away from the beetle at an even pace, one turn to a cycle, and the ground
  MUST pass by exactly as the ball rolls. Ball and beetle keep their places.
- **FR-005**: In `roll` the forelegs MUST stand on the ground and the middle and hind legs on the ball. While a foot carries, it MUST keep
  still on what it stands on; it MUST lift before the next step. The far hind leg MUST lie low along the ball, its knee within 1.25 radii.
- **FR-006**: In `roll` the forelegs MUST step in turn, one of them always on the ground, and each middle leg MUST step together with the hind
  leg of the other side.
- **FR-007**: In `turn` the beetle MUST stand level on top of the ball, which keeps still, and face left, the viewer, right, the viewer and
  left again, with a pause at each. The feet that are seen MUST be on the ball in the pauses, and a foot that changes its place MUST be
  lifted. From the front the beetle MUST be wider than high, with a broad pronotum, a flat head at most three quarters as wide low in front,
  and the forelegs bowed out to both sides.
- **FR-008**: These MUST NOT be drawn: a beetle that stands upright and pushes with its forelegs, a horn, feet on the forelegs.
- **FR-009**: The beetle MUST be nearly black with a grey rim that stands out on a dark page. The ball MUST be an earthy brown, with thin
  pale straws of uneven length and darker dents, one much bigger than the others, away from the middle, to show the turning.
- **FR-010**: In mono the ball MUST be paper with a ring, dents and straws in ink, the beetle and the ground ink, and the rims, lines and
  eyes paper, so that a paper line parts the body and the near legs from the marks of the ball.
- **FR-011**: One cycle MUST be 4–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "dung beetle" or "scarab", not "rhinoceros beetle" or "hamster wheel".

## Sources

Opened and read on 2026-12-27.

- [Halffter, Halffter & Favila 2011](https://doi.org/10.21829/azm.2011.272755)
  ([full text](https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0065-17372011000200007)), on this species: "the beetle goes behind the
  ball with its head down and its forelegs supported on the ground, while its middle and hind legs grasp the ball, although the middle
  legs occasionally touch the ground".
- [Leung et al. 2020](https://doi.org/10.1038/s41598-020-66248-7), on _S. (Kheper) lamarcki_: the forelegs step in turn; a middle leg steps
  with the hind leg of the other side.
- [Sullivan et al. 2016](https://doi.org/10.14411/eje.2016.008), on this species in Turkey: balls of 16 to 86 cm³, which is 3.1 to 5.5 cm across.
- [Baird et al. 2012](https://doi.org/10.1371/journal.pone.0030211), on _Scarabaeus (Kheper) nigroaeneus_ in South Africa: it climbs onto
  the ball and turns by 194 degrees on average, mostly one way, with three or four half-second pauses, to take its bearings as the authors
  suggest.
- Fabre, _Souvenirs entomologiques_, [series 1](https://fr.wikisource.org/wiki/Souvenirs_entomologiques/S%C3%A9rie_1/Chapitre_1) (six teeth
  on the head; backward, head down; the forelegs press on the ground "tour à tour", the hind legs push right and left in turn) and [series
  5](https://fr.wikisource.org/wiki/Souvenirs_entomologiques/S%C3%A9rie_5/Chapitre_1), chapter 1 each (it turns "un peu de-ci, un peu de-là"
  on top of the ball it is making). His beetle may have been the sister species _S. typhon_.
- [Wikipedia](https://en.wikipedia.org/wiki/Scarabaeus_sacer): 19 to 40 mm long, range, six projections on the head, four teeth and no foot
  on the forelegs. Photographs show a thin spur at the end besides; Fabre counts five teeth.
- Footage: [a beetle on Dzharylhach, Ukraine](https://commons.wikimedia.org/wiki/File:Рідкісний_жук_скарабей_священний.webm), named _S.
  sacer_ by the uploader: body at 40 to 70 degrees, the far hind leg mostly along the edge of a ball 1.35 times its length. [A _Scarabaeus_
  near Valencia](https://commons.wikimedia.org/wiki/File:Escarabajo_pelotero.webm), species not named: at 20 to 25 s it climbs onto the
  ball, walks round on top and comes down; from the front it is a low dome, the legs bowed out to 1.75 times its width.
- Photographs on iNaturalist: [292307905](https://www.inaturalist.org/observations/292307905) (rolling, from the side),
  [31190052](https://www.inaturalist.org/observations/31190052) (on top of its ball),
  [181881339](https://www.inaturalist.org/observations/181881339) and [264687981](https://www.inaturalist.org/observations/264687981) (from
  the front: head about 0.65 times as wide as the pronotum).

**What could not be confirmed**:

- Which middle leg steps with which hind leg in this species: taken from _S. lamarcki_, which mixes several patterns; here one repeats
  evenly, and the middle legs never touch the ground.
- That this species turns on its ball, and why: photographs only show it on top.
- The species in both films: named by the uploader, or not at all.
- `turn` is simplified: few large steps, back and forth, no climbing.
- Stylized: slower and longer steps than in life, a larger head and teeth, no antennae.
