# Feature Specification: White stork spinner

**Feature Branch**: `118-white-stork` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| English name / Japanese name | White stork / シュバシコウ                                                                      |
| Scientific name              | _Ciconia ciconia_                                                                               |
| Classification               | Aves, Ciconiiformes, Ciconiidae                                                                 |
| Distribution                 | Europe, northwestern and southern Africa, western and central Asia; winters in Africa and India |
| Why chosen                   | Brings the babies in European folklore; national bird of Lithuania, Belarus and Poland          |

What makes this species distinctive:

- **White with black flight feathers**, a long straight red bill and long red legs.
- **Bill clattering**: the adult's only vocal sound is a weak hiss; it claps its bill with the head thrown onto the back.
- **A huge nest of sticks** on roofs, poles and trees, used for several years.
- **Black bare skin round the eye.**

The Oriental stork of East Asia has a black bill and red skin round the eye; the flamingo of this library has a bent bill.

## Behavior options (`behavior`)

| ID        | Name            | Description                                                                                              | Default |
| --------- | --------------- | -------------------------------------------------------------------------------------------------------- | ------- |
| `clatter` | Bill clattering | On the nest, the head goes back onto the back and is lowered in front again, the bill clapping meanwhile | ✔       |
| `walk`    | Walk            | Step by step over a meadow, the bill pointed at the ground, on the lookout for small animals             |         |

## Morph options (`morph`)

The sexes look alike; the morphs are ages.

| ID         | Name     | Appearance                                         | Default |
| ---------- | -------- | -------------------------------------------------- | ------- |
| `adult`    | Adult    | Bright red bill and legs, black flight feathers    | ✔       |
| `juvenile` | Juvenile | Dark gray-brown bill, dull red legs, browner black |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a white stork that clatters (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a white bird with black wing and red bill lays its head on its
   back and lowers it in front, and the bill opens and shuts.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light and on a dark page, **When** it is seen beside the flamingo, **Then** the body is hollow with a filled
   wing, and the bill is straight.

### User Story 3 - Choose a behavior and an age (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes (16–24 px)**: white body, dark wing, red bill and nest are seen, and the neck swings.
- **Reduced motion**: `clatter` with the head rising from the back, the open bill pointing up; `walk` with the near foot on the ground and the far one lifted.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST be seen from the side, facing right. In `clatter` it MUST stand with both feet in a nest of sticks that is wider than
  its trunk.
- **FR-002**: Body, neck and head MUST be white; in the plumage black MUST be on the folded wing only, on its rear and lower part. The bill
  MUST be straight, pointed and longer than the head, the legs long; in the adult both MUST be red. The eye MUST lie in black skin that reaches toward the bill.
- **FR-003**: `clatter` MUST go in this order: the head comes up from the back over the vertical and forward; it is low in front, the bill down; it is
  thrown up and back, faster than it came, and lies there, the crown on the white back, the eye near the middle of the trunk, the bill pointing to the tail and not past it.
- **FR-004**: Both halves of the bill MUST turn at its base, the lower one more. They MUST clap through the whole cycle, no more than 4 times a second.
- **FR-005**: The neck MUST keep its length and stay joined to trunk and head. Its outline MUST run from breast, and in `walk` from the
  back, to the head without a kink, in an S while the head comes forward.
- **FR-006**: The breast MUST rise as the head goes back and sink as it comes down; feet and nest MUST stay still, the legs almost straight.
- **FR-007**: In `walk` the legs MUST take turns, half a stride apart. A foot on the ground MUST move back with it without sliding; one always is.
  The standing leg MUST be almost straight, the ankle bend to the rear, and the foot be lifted to almost half of the visible leg, its toes hanging. The bill
  MUST stay shut and point 35 to 65° below the horizontal.
- **FR-008**: The meadow MUST appear in `walk` only, the nest in `clatter` only.
- **FR-009**: The juvenile MUST have a dark gray-brown bill, legs of a duller red and wings with a brown tinge.
- **FR-010**: In mono the white feathers MUST be paper inside an ink outline; wing, bill, legs, nest and meadow MUST be ink.
- **FR-011**: These MUST NOT be drawn: the tail raised high and the pumping wings of the threat display, a bent bill, a dark neck, a gray back, a black tail,
  dark plumes over the tail, red skin round the eye.
- **FR-012**: An outline in a middle tone MUST hold the white body on a white page and the black wing on a dark one; in mono it MUST be
  wider, and heavier than the sticks of the nest.
- **FR-013**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "stork" within a second.

## Sources

Opened on 2026-12-28.

- Bocheński & Jerzak 2006, "Behaviour of the White Stork: a review", in _The White Stork in Poland_, pp. 295–324, read in a
  [machine translation into Czech](https://www.capibohuslavice.cz/wp-content/uploads/2026/04/Stork_BochenskiandJerzak-cs-deepl.pdf): the head goes up
  and back until it touches the back, and is slowly lowered again, the clattering lasting from start to
  end; almost only on the nest; the threat with raised tail and pumped wings; foraging at a slow walk.
- [Planet Wissen](https://www.planet-wissen.de/natur/voegel/stoerche/pwiewissensfragen122.html): clattering as a greeting, in courtship and to drive others off.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Ciconia_ciconia/): huge nests of sticks; it feeds walking, the bill pointed at the ground.
- [Blasco-Zumeta & Heinze](https://www.blascozumeta.com/specie_files/01340_ENG_Ciconia_ciconia_aranzadi.pdf): adult and juvenile colors.
- Wikipedia, [White stork](https://en.wikipedia.org/wiki/White_stork): range, voice, skin round the eye, folklore; and
  [Oriental stork](https://en.wikipedia.org/wiki/Oriental_stork).
- Footage: [two birds from the side](https://commons.wikimedia.org/wiki/File:Craquettement_de_cigognes_blanches_au_Margaret_Island_Wildlife_Park.ogv), Budapest: the throw takes
  0.3 s, the head lies on the back for 1.2 s, the way forward takes about 1 s; 7 to 10 claps a second, counted from the sound, also while
  the heads are low; the white tail stands up.
- Footage: [a pair on its nest](https://commons.wikimedia.org/wiki/File:Ooievaar_op_nest-4961813.webm), the Netherlands: the head lies on the back for 2.8 to 3.5 s, tail low and
  wings folded, which go up as the bird comes forward; the legs almost straight; 7 to 11 claps a second.
- Footage: [a walking bird](<https://commons.wikimedia.org/wiki/File:Cigogne_blanche_(Ciconia_ciconia)_qui_marche.ogv>), Ostheim: about 1.3 s a step, the neck in a flat S, the bill
  39 to 61° below the horizontal; and [in a meadow](https://commons.wikimedia.org/wiki/File:Ooievaars_in_een_weiland_en_op_lichtmast-4961789.webm), the Netherlands: the standing leg nearly straight, the
  foot lifted by up to half of the visible leg, the bill 55 to 73° down.
- Photographs: [three stages of clattering](https://commons.wikimedia.org/wiki/File:Klappern_des_weissstorches.jpg), Pisa, Italy;
  [head of a juvenile](https://commons.wikimedia.org/wiki/File:Portrait_Jungstorch.JPG).

**What could not be confirmed**:

- The rate of the claps beyond these clips: the study of the sound (Fangrath & Helb 2007, _Vogelwarte_ 45) was not accessible.
- How often the display is repeated in one bout, and how long the bird stays low between two.
- Color varieties: the accounts above name none.

**Stylized**: claps and throw are slower than in the clips; the bill does not reach the nest, where the living bird pecks; a greeting
bird often raises its tail, here hidden under the wing; head, eye and bill are a little large; the folded wing is one shape with two lines; trunk and neck sway a little in the walk; the feet are hidden in the nest.
