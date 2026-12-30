# Feature Specification: King cobra spinner

**Feature Branch**: `128-king-cobra`

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are famous but take
some care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | King cobra / キングコブラ                                                                                         |
| Scientific name              | _Ophiophagus hannah_ (Cantor, 1836), the northern king cobra since the genus was split in 2024                    |
| Classification               | Reptilia, Squamata, Elapidae                                                                                      |
| Distribution                 | Eastern Pakistan, the sub-Himalaya and eastern India to southern China and Indochina, south to the Isthmus of Kra |
| Why chosen                   | The longest venomous snake, known by its raised forebody and its hood                                             |

What makes this species distinctive:

- **It raises up to a third of its body** and spreads a hood that is longer and narrower than that of other cobras.
- **Pale chevrons on the hood, pale bands on the body**, and no spectacle mark. Large dark-edged plates on the head.
- **It builds a nest of leaves on the surface of the ground**, the only snake known to do so.

Three more species of _Ophiophagus_ are called king cobra; only adults of this one have bands with dark edges.

## Behavior options (`behavior`)

| ID           | Name            | Description                                                                           | Default |
| ------------ | --------------- | ------------------------------------------------------------------------------------- | ------- |
| `hood`       | Spread the hood | Forebody up, hood spread; it sways, the head level, and flicks its tongue             | ✔       |
| `build-nest` | Build a nest    | The female hooks a pile of leaves with the front of her body and draws it to her nest |         |

## Morph options (`morph`)

| ID         | Name           | Appearance                                                                  | Default |
| ---------- | -------------- | --------------------------------------------------------------------------- | ------- |
| `normal`   | Normal (adult) | Brown with buff bands, a paler head, a yellow throat                        | ✔       |
| `black`    | Black (adult)  | Gray-black, the bands dull, the throat orange                               |         |
| `juvenile` | Juvenile       | Black with ivory to pale yellow bands, on the head too, and a yellow throat |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a king cobra (Priority: P1)

**Acceptance Scenarios**:

1. **Given** `hood` at 32 px, **When** one cycle is watched, **Then** a raised, hooded snake sways on a loop of its body.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** one cycle is watched, **Then** hood, bands and leaves are told apart.

### User Story 3 - Choose a behavior and a form (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `build-nest`, **When** one cycle is watched, **Then** one snake is seen, from the coil to the head.

### Edge Cases

- **Small sizes (16–24 px)**: Plates, tongue and the edges of the bands may be lost; hood, loop, neck and mound stay.
- **Reduced motion**: `hood` rests upright with the hood spread; `build-nest` with the hook round the leaves.
- **`juvenile` with `build-nest`**: The normal adult is shown.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The snake MUST be seen from behind its side: the back of the hood, and over it the head in profile, facing right and
  level while the body is raised or the hook closed.
- **FR-002**: The hood MUST be more than twice as long as wide, widest in its upper half, and narrow to the width of the body without a step.
- **FR-003**: The hood MUST have pale chevrons with dark edges, points toward the head, and no other mark. The body MUST have pale
  bands with dark edges, the tail MUST be dark brown to black, darker than the body, with thin pale rings.
- **FR-004**: The head MUST have large plates with contrasting edges behind the eye, and a round pupil in a red-brown iris. The throat MUST be
  yellow to orange, show along the front edge of hood and neck, and be crossed by one dark bar at half the height of the hood.
- **FR-005**: In `hood` the raised part MUST stand on one spot of an open loop of the body, more than half as high as the frame. It MUST sway to and fro
  once a cycle, from below upward, by half to one length of the head.
- **FR-006**: The gray, forked tongue MUST come out in two short flicks, one on either side of the sway.
- **FR-007**: Order of `build-nest`: she lowers the head; reaches past the leaves, close to the ground; bends the forebody round them into an open hook;
  draws them to the mound in the bend, the head low beside them; lets go; rises. The leaves MUST move with the bend and then lie still. No joint may
  bend sharply, nor the head turn back at full speed.
- **FR-008**: In `build-nest` the hood MUST NOT be spread.
- **FR-009**: The drawn leaves MUST come to lie on leaves on the flank of the mound, so that it does not grow. New ones MUST fall from above the frame,
  one after the other, to where the old ones lay.
- **FR-010**: She MUST lie on the mound in turns side by side, without an opening, the tail in sight. The neck MUST come out of the outer turn at all
  times, over it and the leaves.
- **FR-011**: Each form MUST have the colors of its row above; the juvenile's head has three pale marks: snout, behind the eye, back. `build-nest`
  MUST show adults only.
- **FR-012**: In mono the snake MUST be ink with paper bands, the leaves paper with an outline of ink. A line of paper MUST part the turns of the body
  and both sides of the raised part from the body behind it.
- **FR-013**: These MUST NOT be drawn: a spectacle mark, a strike or an open mouth, a flute or a basket, a blink.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name at 32 px, a person says "cobra" within a second.

## Sources

Opened on 2026-12-29.

- [Das et al. 2024](https://doi.org/10.5852/ejt.2024.961.2681), revision of the genus: range; buff bands with dark edges, the first two on the nape "distinct
  chevrons"; "tail and posterior fourth of body nearly black" with ivory scales; dark-edged head scales, paler forehead; bright yellow throat, sometimes orange,
  with dark bars when hooding; iris "brownish-red"; some large ones gray-black; juveniles with ivory bands, four on the head.
- [Tan et al. 2021](https://doi.org/10.1590/1678-9199-jvatitd-2021-0051), review: raised upper body and spread hood as a warning when disturbed.
- [Oliver 1956](https://archive.org/details/zoologicascient411956newy), one captive female from near Bangkok, with photographs (Figs. 7 to 9): she crawled part way
  round a pile, "drawing the head and body back in an open loop", the front third to half "employed as a large hook", on its side;
  on the nest her turns lie side by side; no hood "unless aroused vigorously"; hatchlings with "narrow white to yellowish-green cross-bands".
- [Dolia & Das 2020](https://media.rufford.org/media/project_reports/Herpetological_Review_513_2020.pdf), wild nests in Uttarakhand: the only snake known to build
  an aboveground nest; females coiled on top; one raised her head about 30 cm.
- [University of Hong Kong](https://www.biosch.hku.hk/ecology/hkreptiles/snake/Ophiophagus_hannah.html): the hood is "narrower and longer than in _Naja
  atra_". [National Zoo](https://nationalzoo.si.edu/animals/king-cobra): juveniles jet-black with yellow or white crossbars;
  upright without the hood to look over grass. [Columbus Zoo](https://www.columbuszoo.org/animals/king-cobra): up to a third of the length raised.
- Plates of a hooding animal from this side, [Fayrer](https://commons.wikimedia.org/wiki/File:KingCobraFayrer.jpg) and
  [Ewart](https://commons.wikimedia.org/wiki/File:Ophiophagus_hannah_ewart.jpg): the hood 2.3 times as long as wide, an open loop below.
- Photographs from northern and northeastern India: [brown adult](https://www.inaturalist.org/observations/138073776), raised, black tail with thin rings;
  [black adult](https://www.inaturalist.org/observations/309407172), orange throat; [juvenile](https://www.inaturalist.org/observations/136537791).
- Footage, as reference: [Thailand](https://www.youtube.com/watch?v=SCNJiXnYBVI): a hooding adult leans after a hand and a leg, the head level, and
  stands still for 3 s and more; [India](https://www.youtube.com/watch?v=tAJdZVZ8m_Q), species unknown: a female draws leaves in with a bend of her body, 5 s or more a pull.

### What could not be confirmed

- **The reaching round before the pull** is not on film; it follows Oliver.
- **Stylized**: the sway is regular, wider than in the footage, and follows nothing visible. A pull takes 1 s, the nest 6 s (hours in life). Head and eye
  are larger, hood and body thicker for their height, the bands fewer (27 to 48), the third chevron more angular, the tail lighter than in life. Leaves
  fall from above; she does not turn in her coil to pack them.
