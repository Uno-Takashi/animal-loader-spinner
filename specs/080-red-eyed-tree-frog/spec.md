# Feature Specification: Red-eyed tree frog spinner

**Feature Branch**: `080-red-eyed-tree-frog` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are
popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                             |
| ---------------------------- | --------------------------------------------------------------------------- |
| English name / Japanese name | Red-eyed tree frog / アカメアマガエル                                       |
| Scientific name              | _Agalychnis callidryas_                                                     |
| Classification               | Amphibia, Anura, Phyllomedusidae                                            |
| Distribution                 | Mexico to northern Colombia                                                 |
| Why chosen                   | The frog on the posters of the rainforest; its red eyes are known worldwide |

What makes this species distinctive (what the motion and the shape take in):

- **Red eyes** that bulge out of the outline of the head, with an upright pupil.
- **Asleep it is a flat green shape**: legs pulled in over the flanks, eyes under a membrane marked in gold.
- **Barred flanks** in blue, orange or purple, seen when it gets up; orange toes that end in pads.
- **Males shake the plant they sit on** with their hind legs, and the vibration is a signal to other males.

## Behavior options (`behavior`)

| ID      | Name               | Description                                                                          | Default |
| ------- | ------------------ | ------------------------------------------------------------------------------------ | ------- |
| `wake`  | Waking up          | It settles flat with its eyes covered, sleeps, opens its eyes, and only then gets up | ✔       |
| `shake` | Shaking the branch | It stands up on all fours, and its hind legs shake the rump, the body and the twig   |         |

## Morph options (`morph`)

Regional colors, not breeds. The outline and the eyes are the same for all.

| ID              | Name          | Appearance                                                        | Default |
| --------------- | ------------- | ----------------------------------------------------------------- | ------- |
| `blue-flanks`   | Blue flanks   | Blue flanks with yellow bars                                      | ✔       |
| `orange-flanks` | Orange flanks | Orange flanks, as in the north of the Pacific slope of Costa Rica |         |
| `purple-flanks` | Purple flanks | Purple flanks, as in the south of that slope                      |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as the red-eyed tree frog (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** a person sees the flat green frog open its eyes and get up, **Then** they name it a
   red-eyed tree frog.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the frog wakes, **Then** the change from closed to open eyes can still be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "shake" and "orange-flanks", **When** one cycle is watched, **Then** a frog with orange flanks shakes its twig.

---

### Edge Cases

- At about 16 pixels the green body, the red eyes, the orange feet and the change between flat and upright must remain;
  the bars and nostrils may blur.
- With reduced motion both behaviors stop in the same pose: sitting up, awake, on the twig.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the frog sitting on a twig, the body from the side with the head to the left and the face
  half turned to the viewer. At rest it MUST be awake.
- **FR-002**: Two large red eyes MUST break the outline of the head, each with an upright pupil.
- **FR-003**: The back, head and limbs MUST be green and the underside pale. The toes MUST be orange and end in round pads:
  four on each hand, five on the foot.
- **FR-004**: The flank MUST carry upright pale bars and a pale line along its upper edge.
- **FR-005**: Asleep, the frog MUST be flat, with both eyes covered, a golden membrane showing in the near one, the flank
  hidden and the toes drawn in.
- **FR-006**: In "wake" it MUST settle, sleep, open its eyes and only then rise, once per cycle.
- **FR-007**: In "shake" it MUST stand up and move its rump up and down at least six times by bending and stretching the hind
  legs, while the head moves less. The leaf at the end of the twig MUST tremble with it.
- **FR-008**: Hands and feet MUST stay on the twig, and the limbs MUST stay joined. The elbow MUST point to the rump, the knee
  to the head.
- **FR-009**: The flanks MUST be blue, orange or purple by morph, and the bars MUST stand out from them.
- **FR-010**: Mono MUST draw the frog and the plant in ink, and the eyes, the flank, the membrane, the mouth and the edges of
  the near limbs in paper.
- **FR-011**: The following MUST NOT be drawn: colored flanks in the sleeping frog, a round or level pupil, claws. The texts
  MUST NOT say that the red eyes startle predators.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Nothing jumps within a cycle or at its seam, and nothing leaves the frame.
- **SC-002**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-003**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## What could not be confirmed

- That red eyes and flanks frighten a predator: often written, but not supported by the one experiment that was found. The
  frogs opened their eyes early in a mock attack, and showed flanks and feet rarely, only when they jumped.
- How long waking takes: the film is cut, and its frog needs minutes. Here it takes about a second and a half. Falling asleep
  was not seen on film; it is drawn as waking in reverse.
- The shaking runs at about 12 Hz; here at under 5 Hz, to stay calm. How far the rump travels is by eye.
- Where frogs with blue flanks live: the text names the color, not the region. A fourth form, red and blue, is left out.
- The net of gold lines on the membrane is drawn as a golden crescent. The head and eyes are larger than in life, and the far hind
  leg is hidden behind the near one.
- The leg color of each form is not drawn; it would be on the inner side.

## Sources

- Sleeping: legs pulled inward "to cover the bright coloration on their sides", toes sometimes under the body, a membrane with
  gold, vein-like structures: Wildlife Conservation Society, Wild View (2018),
  [A Colorful Camouflage](https://blog.wcs.org/photo/2018/11/09/a-colorful-camouflage-red-eyed-tree-frog-costa-rica-amphibian/)
  (read)
- What the frog does in a mock attack: Betzner, J. et al. (2024), "Color may not Serve as a Startle
  Mechanism in Red-eyed Treefrogs", preprint,
  [doi:10.22541/au.172916481.14887206/v1](https://doi.org/10.22541/au.172916481.14887206/v1) (abstract)
- The shaking display of males is a vibrational signal: Caldwell, M. S. et al. (2010), "Vibrational Signaling in the Agonistic
  Interactions of Red-Eyed Treefrogs", _Current Biology_ 20,
  [doi:10.1016/j.cub.2010.03.069](https://doi.org/10.1016/j.cub.2010.03.069) (abstract)
- It stands "on all fours", then "rapidly contracts and extends the hind limbs so its hind end shakes up and down", 12 times a
  second: Caldwell, quoted by [Live Science](https://www.livescience.com/6484-frog-shakes-booty-deter-males.html) (read)
- Flank colors blue, red/blue, orange, purple, and the two regions on the Pacific slope; the range from Mexico to Colombia:
  "Genetic isolation by distance underlies color pattern divergence in red-eyed treefrogs" (2021), preprint,
  [doi:10.1101/2021.05.21.445051](https://doi.org/10.1101/2021.05.21.445051) (read)
- Footage: [one captive frog waking](https://www.youtube.com/watch?v=Cw_QrAG_eO4), from the side (flat, the eyes open, the front
  of the body lifts, the flanks show); [one male shaking a twig](https://www.youtube.com/watch?v=UyU5s0oAri8), in infrared,
  small in the picture
- Pictures: photographs of this species on Wikimedia Commons, among them
  [the closed eye](<https://commons.wikimedia.org/wiki/File:Red-eyed_Tree_Frog_(Agalychnis_callidryas)_(6941089388).jpg>)
