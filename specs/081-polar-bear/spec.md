# Feature Specification: Polar bear spinner

**Feature Branch**: `081-polar-bear` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are
popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| English name / Japanese name | Polar bear / ホッキョクグマ                                                          |
| Scientific name              | _Ursus maritimus_                                                                    |
| Classification               | Mammalia, Carnivora, Ursidae                                                         |
| Distribution                 | The Arctic, on the sea ice and its coasts                                            |
| Why chosen                   | Known all over the world, an emoji of its own, and people watch it swim behind glass |

What makes this species distinctive (what the motion and the shape take in):

- **It swims with its forepaws only**: they work like oars, in the stroke of a dog, while the hind legs trail as a rudder.
- **Its paws are huge**, up to 30 cm across, and the forepaws are partly webbed.
- **It hunts by waiting**: motionless at a breathing hole of the seals.
- **Long neck, long slightly arched muzzle, small ears, short tail**; a brown bear has a shorter neck and a hump.
- **White to yellowish coat, black nose.**

The closest spinner is the capybara's `swim` ([048](../048-capybara/spec.md)): it paddles with four legs and keeps its head above
the water. The bear is all under water, with a long neck and hind legs that do not paddle.

## Behavior options (`behavior`)

| ID     | Name                        | Description                                                                                         | Default |
| ------ | --------------------------- | --------------------------------------------------------------------------------------------------- | ------- |
| `swim` | Swimming                    | Under water, below passing ice floes: the forepaws paddle in turn, the hind legs trail              | ✔       |
| `wait` | Waiting at a breathing hole | Sitting on the ice, it lowers its head to a hole, stays there, an ear turns, it blinks and looks up |         |

## Morph options (`morph`)

Natural colors of the coat, not breeds: the same bear can have both within a year. Only the colors differ.

| ID          | Name               | Appearance                                           | Default |
| ----------- | ------------------ | ---------------------------------------------------- | ------- |
| `white`     | White              | Near white, as after the molt                        | ✔       |
| `yellowish` | Yellowish (summer) | Pale yellow, as the coat becomes in the summer's sun |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a swimming polar bear (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** a person watches one cycle, **Then** they see a white bear swim under ice, one big
   forepaw after the other pulling through the water.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** a near leg crosses the body, **Then** it can be told from it.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "wait", **When** one cycle is watched, **Then** a sitting bear bends down to a hole in the ice and looks up again.

---

### Edge Cases

- At about 16 pixels the long body with the reaching forepaw, or the sitting bear on its ice, must remain; claws and face may
  blur.
- With reduced motion `swim` stops with one forepaw ahead and the other back, and `wait` with the head low over the hole.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the whole bear from the side, facing right, longer than half of the frame's width.
- **FR-002**: It MUST have a long neck, small round ears, a long muzzle and a short tail.
- **FR-003**: The forepaws MUST be broader than the forearms. Four claws MUST show on the near forepaw and three on the hind
  foot.
- **FR-004**: In "swim" the forepaws MUST stroke half a cycle apart. A paw MUST go back low with the elbow nearly straight, and
  come forward higher, with the elbow folded forward.
- **FR-005**: In "swim" the hind feet MUST stay behind the rump and move less than a third as far as the forepaws.
- **FR-006**: In "swim" ice floes MUST pass overhead from right to left, and the whole bear MUST stay below them. At least four fifths of
  the ice MUST lie below the surface of the water.
- **FR-007**: In "wait" it MUST sit on the ice with all feet still and the forepaws under the shoulders. The nose MUST go down
  over the opening of a hole, close to the ice, stay there for at least a third of the cycle and come up again.
- **FR-008**: In "wait" an ear MUST turn, and the eye MUST blink with a line for the closed lid.
- **FR-009**: No limb may come apart, and the knees MUST point forward.
- **FR-010**: The coat MUST be near white, or pale yellow in "yellowish", with a darker rim that holds it on a white page, darker
  far legs, and a black nose and eye.
- **FR-011**: Mono MUST draw the bear in ink, and the edges of the near legs, the claws, the eye, the mouth and the inside of the
  ear in paper. Ice MUST be a thin ink line, and the water MUST be left out.
- **FR-012**: The following MUST NOT be drawn: a seal or any prey, hind legs that paddle, a hump on the shoulders, a penguin, a
  long tail, a bear on a floe too small for it.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Nothing jumps within a cycle or at its seam, and nothing leaves the frame.
- **SC-002**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-003**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## What could not be confirmed

- The time of a stroke (2.4 s here) and the angles of the joints: the sources give none; the path of the paw follows photographs
  and a clip in which the bear turns and pushes off the wall more than it swims straight on.
- Bears mostly swim at the surface, with head and shoulders above it. The dive is drawn because it shows the legs; that they
  swim below floes was read, no picture of it was seen.
- While it waits a bear is motionless. The lowering of the head, the ear and the blink are stylized, and so is the hole, which
  is cut open to the side.
- In what posture it waits most often: that it sits was read, it also lies. The bent forelegs are drawn so that the nose reaches the hole.
- The feet have five toes; as many claws are drawn as fit in the side view. The mouth is drawn a little friendlier than it is.
- How yellow a coat becomes varies; the tone was chosen by eye.

## Sources

- "A polar bear's front paws propel them through the water dog-paddle style. The hind feet and legs are held flat and are used as
  rudders"; swimming under water at 3–4.5 m: [SeaWorld, Adaptations](https://seaworld.org/animals/all-about/polar-bears/adaptations/)
  (read)
- Paws of 30 cm, five toes, partly webbed forepaws, elongated hind paws, arched muzzle, small ears, tail of 7–12 cm, dark brown
  eyes, black nose, yellow by the sun: [SeaWorld, Physical Characteristics](https://seaworld.org/animals/all-about/polar-bears/characteristics/)
  (read)
- "Swim using oar-like forepaws … Hind limbs trail behind serving as a rudder"; head and shoulders above water; prefers lying down
  and still-hunting to chasing: [San Diego Zoo Wildlife Alliance, Behavior](https://ielc.libguides.com/sdzg/factsheets/polarbear/behavior);
  long neck, whitest after the molt, yellowish in summer:
  [Characteristics](https://ielc.libguides.com/sdzg/factsheets/polarbear/characteristics) (read)
- Still hunting, "motionless beside a breathing hole", the most common method:
  [SeaWorld, Diet](https://seaworld.org/animals/all-about/polar-bears/diet/) (read)
- 77 % of the hunts watched were still-hunts: Stirling, I. (1974), "Midsummer observations on the behavior of wild polar bears",
  _Canadian Journal of Zoology_ 52, [doi:10.1139/z74-157](https://doi.org/10.1139/z74-157) (abstract)
- "Sitting at breathing holes"; swimming below ice floes; dives of 3–4 m: Lone, K. et al. (2018), "Aquatic behaviour of polar bears
  (_Ursus maritimus_) in an increasingly ice-free Arctic", _Scientific Reports_ 8,
  [doi:10.1038/s41598-018-27947-4](https://doi.org/10.1038/s41598-018-27947-4) (read)
- Footage: [Zoo am Meer, Bremerhaven](https://commons.wikimedia.org/wiki/File:Polar_Bear_Underwater_Zoo_Bremerhaven_Germany.ogv) (one
  bear under water, in real time; it swims away, turns, and hangs at the wall, the forelegs reaching down in turn). Photographs:
  [San Diego Zoo](https://commons.wikimedia.org/wiki/File:Ursus_maritimus_-San_Diego_Zoo,_California,_USA_-swimming-8a.jpg) (from the
  side, one forepaw folded under the chin, both hind legs stretched back),
  [Lincoln Park Zoo](https://commons.wikimedia.org/wiki/File:Lincoln_Park_Zoo_polar_bear.jpg)
