# Feature Specification: Humboldt penguin spinner

**Feature Branch**: `035-humboldt-penguin` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ペンギンは追加してください。" (Add the penguin.) ペンギン is a family; the species was chosen as the
penguin people in Japan see most.

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Humboldt penguin / フンボルトペンギン                                                                                        |
| Scientific name              | _Spheniscus humboldti_                                                                                                       |
| Classification               | Aves, Sphenisciformes, Spheniscidae                                                                                          |
| Distribution                 | The Pacific coast of Peru and Chile. Kept in many zoos and aquariums in Japan                                                |
| Why chosen                   | The penguin that is kept most in Japan. A generic black-and-white penguin would be no species. The first bird of the library |

What makes this species distinctive (what the motion and the shape take in):

- **Waddles**: it walks upright and rocks from side to side over the foot that carries it.
- **One black breast band**, which runs down both flanks to the thighs like an upside-down U.
- **A black head with a white border**, and **bare pink skin** at the base of the bill and around the eyes.
- **Brays like a donkey**, with the bill pointing at the sky and the flippers out.

The closest behavior is the call of the tokay gecko ([031](../031-tokay-gecko/spec.md)), which also raises its head. The
gecko is seen from the side and inflates its throat; the penguin stands upright, points its bill straight up and
spreads its flippers. No other spinner rolls its whole body around its feet.

## Behavior options (`behavior`)

| ID       | Name   | Description                                                                                                                                                  | Default |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `waddle` | Waddle | The upright body tips over one foot while the other is lifted, brought forward and set down; then the other side. Two strides per cycle, walking on the spot | ✔       |
| `bray`   | Bray   | The ecstatic display: the neck stretches and the bill rises to the sky, the flippers go out, three calls, the flippers sink, the bill comes down             |         |
| `jump`   | Jump   | It looks down, crouches, pushes off with both feet together, lands on both and straightens up. The flippers stay still. One jump per cycle                   |         |

It blinks once per cycle in every behavior.

## Morph options (`morph`)

The options are the life stages of the wild bird, not breeds. Only colors and pattern differ.

| ID         | Name     | Appearance                                                                                         | Default |
| ---------- | -------- | -------------------------------------------------------------------------------------------------- | ------- |
| `normal`   | Adult    | Blackish back, head and band, white front and border of the face, pink bare skin                   | ✔       |
| `juvenile` | Juvenile | Gray-brown back and head with an indistinct pattern, grayish neck, **no breast band**, little pink |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a penguin by its waddle (Priority: P1)

A person looking at the spinner sees a penguin standing upright, seen from the front, tipping left and right like a
metronome while it lifts one foot after the other. The motion repeats without a break and conveys that something is
loading.

**Why this priority**: The waddle is what everybody knows penguins by.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the foot under the leaning body stays where it is
while the other is in the air, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the body leans to one side, **Then** the foot of that side stays on the ground and
   the other one is lifted.
2. **Given** a spinner on screen, **When** the body comes back through the middle, **Then** the lifted foot is set down.
3. **Given** a spinner on screen, **When** two cycles are watched, **Then** no part jumps between them.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the back, the head, the flippers, the feet and the band are ink, and the white front, the border of the face and the
bare skin are cut out. The dark back closes the outline all around.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the breast band and the border of the face can be made out at the larger size and a penguin at both.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a dark background, **Then** the dark back stands out from it.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the outline is closed on
   both.

---

### User Story 3 - Choose a behavior and a life stage (Priority: P3)

A developer chooses a behavior (waddle / bray / jump) and a life stage (adult / juvenile). With nothing specified, it is
the waddling adult.

**Why this priority**: The display and the jump show sides of the bird that visitors of a zoo know.

**Independent Test**: Switch the behavior and the life stage in turn.

**Acceptance Scenarios**:

1. **Given** the "bray" behavior, **When** one cycle is watched, **Then** the bill rises before the flippers do, it opens
   three times while it points at the sky, and the flippers sink before the bill does.
2. **Given** the "jump" behavior, **When** one cycle is watched, **Then** both feet leave the ground and land together, and
   the flippers do not flap.
3. **Given** the juvenile, **When** it is viewed, **Then** there is no breast band, and the shape and the motion are
   unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the dots, the toes, the bar on the bill and the border of the face blur together. The
  upright figure with a white front, two flippers and a bill, and its tipping, must remain.
- With reduced motion (prefers-reduced-motion) it stands upright on both feet with the flippers a little out and the bill
  closed, in every behavior.
- The back is a dark slate, not black, so that it does not disappear on a dark background, and it surrounds the white
  front, so that the front does not disappear on a white one.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the penguin from the front, standing upright, with the head turned to the side so that
  the bill shows. Its tail is hidden behind the body and is not drawn.
- **FR-002**: There MUST be exactly one breast band, high on the breast, running down both flanks and ending at the thighs,
  with white above and below it, and a few dark dots on the belly.
- **FR-003**: The head MUST be black with a white border that runs from the front of the crown behind the eye to the throat.
  The base of the bill and the ring around the eye MUST be bare pink skin.
- **FR-004**: The flippers MUST be one stiff piece each. The feet MUST be short and dark, with three webbed toes, turned
  out.
- **FR-005**: In "waddle" the body MUST tip over the foot that carries it, with its pivot at that foot, and MUST change the
  foot only while it is upright. The carrying foot MUST NOT move.
- **FR-006**: The other foot MUST leave the ground after the body has begun to lean, and MUST be down again when the body
  comes back through the middle. The head MUST turn a little against the body. The flippers MUST be held out, the one on
  the side of the lifted foot farther.
- **FR-007**: In "bray" the order MUST be: neck and bill up, flippers out to the horizontal, three calls, flippers down,
  bill down. At each call the bill MUST open, the chest MUST draw in and the flippers MUST beat slowly by a small angle.
- **FR-008**: In "jump" there MUST be one jump per cycle, with a crouch before and after it. Both feet MUST leave the ground
  and land together, and the flippers MUST NOT move.
- **FR-009**: Mono MUST draw the back, the head, the bill, the flippers, the feet, the band, the dots and the pupil in the ink
  color, and the front, the neck, the border of the face, the bare skin and the open mouth in the paper color. The corner of the
  mouth MUST stay ink, so that the open mouth does not run into the bare skin.
- **FR-010**: The juvenile MUST NOT have a breast band, in mono either, and its neck and the border of its face MUST be
  duller than the adult's.
- **FR-011**: One cycle MUST last 2–6 seconds at 1× speed.
- **FR-012**: The following MUST NOT be drawn: a second breast band (Magellanic penguin), yellow ear patches, an orange bill or
  orange feet (other penguins), a crest, flippers bent at an elbow, knees, snow or ice, sliding on the belly, a series
  of hops.

### Key Entities

- **Humboldt penguin spinner**: one of the "spinners" of the spinner core. Its species ID is `humboldt-penguin`, its group
  `birds`.
- **Palette**: back, front, neck and border of the face, breast band, bare skin, pupil, feet.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains two strides of two steps each, and at no moment are both feet in the
  air.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- It walks on the spot, coming toward the viewer: a lifted foot is seen a little larger and comes down where it was.
- The waddle is slowed to 0.8 strides per second to be calm.
- The display is shortened to six seconds and the jump is made on the spot, although a real bird jumps onto or over
  something.
- The colors are representative colors for the design.
- A behavior and a life stage can be combined freely, as the spinner core asks. The display is one of adults: the juvenile
  that brays exists only as a combination of the options.

## Sources

- Waddling in penguins: a near-upright posture, large lateral displacement of the body, outwardly directed feet; the body
  rocks over one foot while the other is raised and brought forward, and that one is set down as the body returns
  towards the middle; the foreflippers are extended for stability. Jumping, shown with a sequence of _S. humboldti_:
  take-off with both feet together, flight and landing, without wing movements for low heights: Bels, V. et al.
  (2026), "Terrestrial Locomotion in Extant Marine Tetrapods with Flippers", _Biology_,
  [doi:10.3390/biology15201890](https://doi.org/10.3390/biology15201890) (read)
- The ecstatic display (the head extended vertically, the chest collapsed, the wings flapped, a call like the braying of a
  donkey) to attract a partner, and the slow flapping while calling; the black head with a white border from behind the
  eye around the ear-coverts and the chin to the throat; the breast band that extends down the flanks to the thigh; the
  fleshy-pink base of the bill; juveniles with dark heads and no band; the coast of Peru and Chile:
  [Wikipedia](https://en.wikipedia.org/wiki/Humboldt_penguin) (read)
- The ecstatic display song, uttered by single birds during the breeding season: Favaro, L. et al. (2017), "Acoustic
  correlates of body size and individual identity in banded penguins", _PLOS ONE_,
  [doi:10.1371/journal.pone.0170001](https://doi.org/10.1371/journal.pone.0170001) (read)
- The order of the display (bill to the vertical in about 2.5 s with the bill open, then the flippers out to the horizontal
  with slow, small beats, held for 6 to 7 s; then the flippers sink first and the bill last): the
  [supplementary video S4](https://journals.plos.org/plosone/article/file?type=supplementary&id=info:doi/10.1371/journal.pone.0170001.s004)
  of the same paper, one adult at the nest, seen from the front (footage)
- One black line across the throat; the penguin kept most in Japan:
  [Sapporo Maruyama Zoo](https://www.city.sapporo.jp/zoo/s077/25716.html) (read)
- The solid breast band, which tells adults from juveniles; the rocky coast:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Spheniscus_humboldti/) (read)
- Small black spots scattered over the belly; the black bill with a broad pinkish area at its base and around the eyes; the
  black webbed feet; the juvenile's gray head with a duller, indistinct pattern and no band:
  [oiseaux-birds.com](https://www.oiseaux-birds.com/card-humboldt-penguin.html) (read)

What could not be confirmed:

- **The waddle of this very species in words**: the review describes penguins in general. The lifted foot, the feet
  turned out, the three visible toes, the flippers held out and the pale bar on the bill are seen in two photographs of
  this species ([Landau](https://commons.wikimedia.org/wiki/File:Laufender_Humboldt-Pinguin_Zoo_Landau_Juni_2011.JPG),
  [Cologne](https://commons.wikimedia.org/wiki/File:Humboldtpenguin_Cologne_small.png)); no footage of it walking was
  found.
- **The angle of the tilt** (9 degrees) is chosen, not measured. That the head stays nearly level is a stylization.
- **The stride rate of this species.** King penguins make 1.27 strides per second
  ([doi:10.1371/journal.pone.0147784](https://doi.org/10.1371/journal.pone.0147784)); the loop is slower than that.
- **How high it jumps**, and the crouch before and after the jump. The look down before it is a stylization.
- **The number of calls**: an abstract about nine captive birds gives one to four loud calls per display
  ([Bioacoustics](https://www.bioacoustics.info/article/analysis-ecstatic-display-male-humboldt-penguins-abstract)); its text
  was not read. The beats of the flippers are enlarged against the video, and they beat in time with the calls only here.
- **The colors**, the grayish neck of the juvenile and the places of the dots are estimated from the photographs.
