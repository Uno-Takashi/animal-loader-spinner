# Feature Specification: African elephant spinner

**Feature Branch**: `057-african-elephant` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only Japan:
investigate the kinds that are well known in the world, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| English name / Japanese name | African elephant / アフリカゾウ (the savanna elephant, also ソウゲンゾウ or サバンナゾウ) |
| Scientific name              | _Loxodonta africana_. The forest elephant, _L. cyclotis_, is another species              |
| Classification               | Mammalia, Proboscidea, Elephantidae                                                       |
| Distribution                 | Africa south of the Sahara                                                                |
| Why chosen                   | The largest land animal, known everywhere                                                 |

What makes this species distinctive (what the motion and the shape take in):

- **Dusting** with the trunk, against sun and insects.
- **Large ears**, shaped like the continent of Africa. Flapping them cools the blood in them.
- **A concave back**, two finger-like tips on the trunk, and tusks in both sexes, unlike the Asian elephant.
- **Legs that swing as pendulums**, the hind foot first.

## Behavior options (`behavior`)

| ID          | Name      | Description                                                      | Default |
| ----------- | --------- | ---------------------------------------------------------------- | ------- |
| `dust-bath` | Dust bath | The trunk picks up soil and throws it over the back              | ✔       |
| `ear-flap`  | Ear flap  | Standing, the ears swing out twice, while trunk and tail sway    |         |
| `walk`      | Walk      | An unhurried walk; the view follows, and the ground passes below |         |

## Morph options (`morph`)

Not breeds: the skin takes on the color of the soil an elephant bathes in. Only colors differ.

| ID             | Name         | Appearance                                 | Default |
| -------------- | ------------ | ------------------------------------------ | ------- |
| `gray`         | Gray         | The gray of most pictures; tan dust        | ✔       |
| `tsavo-red`    | Tsavo red    | Ochre red, from the soil of Tsavo in Kenya |         |
| `etosha-white` | Etosha white | Pale, from the Etosha salt pan in Namibia  |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an elephant that dusts itself (Priority: P1)

A person sees an African elephant throw dust over its back and knows that something is loading.

**Why this priority**: Everybody knows an elephant by its trunk.

**Independent Test**: Watch one cycle of the default behavior.

**Acceptance Scenario**: **Given** a spinner on screen, **When** the cycle ends, **Then** the trunk hangs down again and
the dust is gone.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the elephant is one silhouette, with a few lines and the eye cut out.

**Why this priority**: The spinner core requires both variants.

**Independent Test**: Compare both on a light and a dark background, at 96 and at 16 pixels.

**Acceptance Scenario**: **Given** the mono variant, **When** the trunk is raised, **Then** trunk, tusk and dust can be told
apart from the body.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior and one of three colors.

**Why this priority**: A calm walk suits long waits, and the red elephants of Tsavo are famous.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenario**: **Given** no choice, **When** the spinner shows, **Then** it is the gray elephant bathing in dust.

### Edge Cases

- At around 16 pixels wrinkles, nails and veins blur. The trunk, the ear, the tusk and the dust must remain.
- With reduced motion it stands on four feet with the trunk hanging down and the eye open. In
  "dust bath" the heap of soil lies before it.
- The Etosha elephant is light gray, so that it does not disappear on white.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the elephant from the side, facing right, with a concave back.
- **FR-002**: The ear MUST cover the shoulder, rise above the neck, and end in a point below.
- **FR-003**: The trunk MUST be one tapering limb without visible joints, reach the ground, and end in two finger-like tips.
  No piece of it may come off.
- **FR-004**: One tusk MUST be seen from this side, curved forward and up.
- **FR-005**: In "dust bath" the trunk MUST dip to the soil, swing up in front of the face with its end rolled up, stay over
  the head for more than half a second, and come down in front again.
- **FR-006**: The dust MUST leave the tip only while the trunk is over the head, as a jet that opens into loose puffs and
  grains, and fall on the back. A coat MUST grow where it lands and slide off as grains. The other behaviors have no dust.
- **FR-007**: In "ear flap" the ear MUST swing out around its front edge twice in a cycle, and show its back edge while it
  does. The feet MUST NOT move in "ear flap" and "dust bath".
- **FR-008**: In "walk" each foot MUST be on the ground for 60–80 % of the stride and keep its place there. A hind foot MUST
  be followed by the forefoot of the same side, and the other side half a stride later. Knee and wrist MUST NOT bend
  backwards.
- **FR-009**: Each morph MUST have the color of its soil in skin, dust and ground.
- **FR-010**: Mono MUST draw body, tusk, dust and ground in the ink color, and lines, the edges of ear and tusk, nails and
  eye in the paper color.
- **FR-011**: The following MUST NOT be drawn: a domed back, small ears, a single finger on the trunk, a trunk used as a
  drinking straw, water squirted like a fountain, spread ears with a raised head (a threat), a leap or a trot.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **African elephant spinner**: a spinner of the core; species ID `african-elephant`, group `mammals`.
- **Palette**: body, ear, far side, lines, tusk, nails, eye, dust, coat, back edge of the ear, edge of the tusk.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one throw of dust.
- **SC-002**: The cycle closes without a jump, and every part stays inside the frame.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Sources

- Dusting, "the trunk to scoop it up and throw and blow it over the body":
  [The Elephant Ethogram, Dusting](https://www.elephantvoices.org/the-elephant-ethogram/dusting) (read). Legs that "act as
  pendulums": [Walking](https://www.elephantvoices.org/the-elephant-ethogram/walking) (read)
- A coating of dust "repels sun and insects":
  [PBS Nature, Elephants of Africa](https://www.pbs.org/wnet/nature/elephants-africa-tale-trunk/11391) (read)
- The order of the throw: [Elephant Mud Bath](https://commons.wikimedia.org/wiki/File:Elephant_Mud_Bath.ogv), at 21 s and
  68 s (footage)
- Ears, back, tips of the trunk, tusks:
  [Wikipedia, African bush elephant](https://en.wikipedia.org/wiki/African_bush_elephant) (read), and
  [San Diego Zoo](https://animals.sandiegozoo.org/animals/elephant), with the comparison to the Asian elephant (read)
- The order of the feet at all speeds: Hutchinson, J. R. et al. (2006), "The locomotor kinematics of Asian and African
  elephants: changes with speed and size", _Journal of Experimental Biology_ 209: 3812–3827,
  [doi:10.1242/jeb.02443](https://doi.org/10.1242/jeb.02443) (abstract)
- One stride in about 3.2 s:
  [Elephant marching along](https://commons.wikimedia.org/wiki/File:Elephant_marching_along.webm) (footage)
- The three colors and their soils: [Tsavo Trust](https://tsavotrust.org/tsavo-red-etosha-white-mara-grey-africas-every-colour-of-elephant/)
  (read)
- Nails: [San Diego Zoo Wildlife Alliance Library](https://ielc.libguides.com/sdzg/factsheets/african_elephant/characteristics) (read)

What could not be confirmed:

- **The kick of the foot** that loosens the earth is left out; a heap of loose soil stands for it.
- **The dip of the trunk** into the soil was hidden by grass in the footage.
- **One throw every 4 seconds** and the coat that slides off are a stylization.
- **The rate of the ear flap** was not found, and how far the ear swings out was judged from one calf.
- **The share of the stride on the ground** (72 %) was judged from one animal; the abstract says that the forelimbs stay
  down for longer.
- **Three nails on each foot** are not a count (four to five in front, three to five behind).
- **The head** is somewhat too large, and the colors were chosen by eye.
