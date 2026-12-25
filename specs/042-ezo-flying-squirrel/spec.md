# Feature Specification: Ezo flying squirrel spinner

**Feature Branch**: `042-ezo-flying-squirrel` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "エゾモモンガは追加してください。" (Add the Ezo flying squirrel.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Ezo flying squirrel (Siberian flying squirrel of Hokkaido) / エゾモモンガ (species: タイリクモモンガ)                         |
| Scientific name              | _Pteromys volans_, subspecies _Pteromys volans orii_                                                                          |
| Classification               | Mammalia, Rodentia, Sciuridae                                                                                                 |
| Distribution                 | The subspecies only on Hokkaido; the species from Scandinavia across northern Asia                                            |
| Why chosen                   | One of the best-loved wild animals of Hokkaido, known in Japan for its large black eyes, and the only animal here that glides |

What makes this species distinctive (what the motion and the shape take in):

- **Gliding**: it goes from high in one tree to a lower point of another on a membrane stretched between its fore and hind
  legs. From below it is a white, nearly square cloth with a round face.
- **Eyes**: very large and black, in a short round face.
- **Tail**: flat, like a feather, and free of the membrane.
- **Hands**: long fingers, with which it holds its food.
- **Hole**: it lives in tree holes and looks out before it leaves.

The closest spinner is the leap of the crested gecko ([008](../008-crested-gecko/spec.md)), which is seen on a trunk with
the body folded. Here the animal is spread out and seen from its belly side, with nothing to hold on to.

It is not the Japanese flying squirrel ニホンモモンガ (_P. momonga_) of Honshu and farther south, the giant flying squirrel ムササビ
(_Petaurista leucogenys_), or the sugar glider フクロモモンガ, a marsupial.

## Behavior options (`behavior`)

| ID       | Name     | Description                                                                                                                                                                         | Default |
| -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `glide`  | Glide    | Spread out, seen from below. It sways to one side and to the other; the side that is down is drawn in a little, the tail steers against the body, the head stays more level         | ✔       |
| `nibble` | Nibble   | It sits on a branch and takes a catkin, held in both hands, to its mouth, which opens for a few quick bites. Then it lowers it, looks up and chews                                  |         |
| `peek`   | Peek out | It looks out of a round hole in a trunk with both hands on the rim: to one side, to the other, ahead. Then it ducks behind the rim, looks over it with its eyes, and comes up again |         |

## Morph options (`morph`)

The two coats of the year. It is a wild animal and has no others here. Winter is the default: it is the best-known look.

| ID       | Name               | Appearance                                     | Default |
| -------- | ------------------ | ---------------------------------------------- | ------- |
| `winter` | Winter coat (冬毛) | Pale gray-brown above, white below, black eyes | ✔       |
| `summer` | Summer coat (夏毛) | Pale tea brown above, white below, black eyes  |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a flying squirrel by its spread membrane and its eyes (Priority: P1)

A person looking at the spinner sees a small round-faced animal with large black eyes that hangs in the air with all four
limbs stretched out and a white membrane between them. It sways gently from side to side, with no beat, and
the motion repeats without a break.

**Why this priority**: Nothing else has this outline: a cloth with a face, four hands and feet, and a tail.

**Independent Test**: Show the spinner, watch one cycle, and confirm that it sways to both sides alike, that the limbs do not
beat, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** it leans once to each side and passes the level pose twice.
2. **Given** a spinner on screen, **When** it leans to one side, **Then** that side of the membrane is drawn in a little and the tail swings against the body.
3. **Given** a spinner on screen, **When** the membrane is looked at, **Then** it joins the hand and the foot of each side and does not take in the tail.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the gliding animal is one silhouette with the eyes, the inside of the ears, the mouth and the edges of the
torso cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96, 24 and 16 pixels.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands out on both and is in one piece.
2. **Given** the color variant on a white page, **When** it is viewed, **Then** the white membrane has a visible edge all around.

---

### User Story 3 - Choose a behavior and a coat (Priority: P3)

A developer chooses a behavior (glide / nibble / peek out) and a coat (winter / summer). With nothing specified, it
glides in its winter coat.

**Why this priority**: The face is what people love about this animal, and it is largest on the branch and in the hole.

**Independent Test**: Switch the behavior and the coat in turn.

**Acceptance Scenarios**:

1. **Given** "nibble", **When** one cycle is watched, **Then** the hands and the catkin move together, and the hind feet do not leave their place on the branch.
2. **Given** "peek out", **When** one cycle is watched, **Then** the face looks to both sides, ducks behind the rim and comes back.
3. **Given** a coat, **When** it is viewed, **Then** only the colors differ.

---

### Edge Cases

- At small sizes (around 16 pixels) the fingers, the whiskers and the mouth blur together. The spread outline, the dark eyes and the
  tail must remain. "Peek out" is made for 24 pixels and more: below that the hole and the face are hard to tell apart in mono.
- With reduced motion (prefers-reduced-motion) it hangs level in "glide", sits with the catkin at its mouth in "nibble",
  and looks out of the hole with its hands on the rim in "peek out".
- White fur would be lost on a white page: the back's color shows as a rim around the membrane, the face and the belly.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the animal from the front: gliding, from its belly side with its face to the viewer; on a branch;
  or in a round hole of a trunk. Each behavior MUST show one of the three and nothing of the others, under reduced motion too.
- **FR-002**: There MUST be four digits on each hand and five on each foot, and the feet MUST be larger than the hands.
- **FR-003**: The eyes MUST be very large (at least a quarter of the width of the head), black, and set to the sides of a short, round face, with small
  rounded ears and long whiskers.
- **FR-004**: The membrane MUST go from the head to the hand, along the side to the foot, with a corner that reaches farther
  out than the hand. It MUST be widest at the hands, and about 60–85 % of that at the feet. It MUST be white below.
  The tail MUST be flat and narrow, not bushy, and free of the membrane.
- **FR-005**: In "glide" it MUST sway to both sides alike, by no more than twelve degrees, and slip toward the side that is down. That side
  MUST be drawn in a little, the head MUST stay more level than the body, and the tail MUST swing against the body, a little later. The limbs
  MUST NOT beat.
- **FR-006**: In "nibble" both hands MUST hold the catkin all the time and take it to the mouth at least four times, and then
  pause for at least 0.8 seconds. The mouth MUST open for every bite, in its own color, and the catkin MUST stop at the mouth without covering the nose.
  In the pause it chews. The hind feet, the body and the branch MUST NOT move. The tail MUST lie up along the back. The catkin does not get shorter.
- **FR-007**: In "peek out" the face MUST look to both sides, holding each for at least half a second, with both hands on the rim. Then the hands leave the rim and go
  into the hole without changing into anything else, and the animal ducks behind the rim. It MUST NOT fade: at the lowest point the ears and the crown stay in sight, so that
  the hole is never empty. It looks over the rim, and the face is up before the hands are laid on the rim again. It MUST NOT leave the hole.
- **FR-008**: It MUST blink with both eyes together, once a cycle and briefly.
- **FR-009**: The following MUST NOT be drawn: beating wings, a cape with the arms free of it, a membrane that takes in the tail, the white cheek
  band of the giant flying squirrel, the back stripe of the sugar glider, ear tufts, five fingers on a hand, food carried in flight. The motions of
  one behavior MUST NOT appear in another.
- **FR-010**: The winter coat MUST be gray-brown and the summer coat tea brown. The underside MUST be white and the eyes black in both.
- **FR-011**: Mono MUST draw the silhouette in the ink color and the eyes, the inside of the ears and of the mouth, the lines, the hole and the belly of the
  sitting animal in the paper color. No paper line may cut the gliding silhouette in two. An edge in the paper color MUST part the hands from
  the trunk and from the catkin.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Ezo flying squirrel spinner**: one of the "spinners" of the spinner core. Its species ID is `ezo-flying-squirrel`, its group `mammals`.
- **Palette**: back, underside, membrane, belly of the sitting animal, inside of the ears, inside of the mouth, eyes and their glint, nose and hands, lines, folds, whiskers, bark and
  its grooves, hole, catkin, and the edge that parts the hands in mono.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one lean to each side, equal in size.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The view follows the animal: the leap and the landing are not shown.
- The head is drawn larger than in the animal, and the tail shorter, as it is seen from ahead.
- The rim in the color of the back stands for the fringe of the membrane and keeps the outline visible.
- The colors are representative colors for the design.

## Sources

- Gliding: it "glided from a high point of this tree to a lower point of another tree"; 31 glides in Obihiro, Hokkaido, on average 18.90 m far with a
  glide ratio of 1.70, most of them straight: Asari, Y., Yanagawa, H. & Oshida, T. (2007), "Gliding ability of the Siberian flying squirrel _Pteromys volans orii_", _Mammal
  Study_ 32, 151–154, [J-STAGE](https://www.jstage.jst.go.jp/article/mammalstudy/32/4/32_4_151/_article) (read)
- What it glides for (to go on from tall trees, to feed, to reach a nest): Suzuki, K. K. & Yanagawa, H. (2019), "Gliding patterns of Siberian
  flying squirrels in relation to forest structure", _iForest_ 12, 114–117, [doi:10.3832/ifor2954-011](https://doi.org/10.3832/ifor2954-011) (read)
- The spread limbs, how it trims with its limbs and turns, the tail as the rudder; the parts of the membrane and the rod of cartilage at the wrist; the size and the black rim
  of the eyes, the whiskers; four digits in front and five behind; the flat tail, carried on the back when it is at ease; the coats of summer and winter; food held in the hands, and catkins among
  its food; the face that looks out of the hole before it leaves:
  [Wikipedia (Japanese), エゾモモンガ](https://ja.wikipedia.org/wiki/%E3%82%A8%E3%82%BE%E3%83%A2%E3%83%A2%E3%83%B3%E3%82%AC) (read; the works it cites were not opened)
- The membrane with its fringe, the belly that is white all year, the flat tail, the larger hind feet, the large black eyes, the triangular outline in flight:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Pteromys_volans/) (read)
- From below it looks like a white handkerchief, nearly square, and it turns with its tail: a photographer's report,
  [Gendai Media](https://gendai.media/articles/-/69900) (read)

What the sources disagree on, and what is drawn:

- **The outline in flight**: a triangle, with the hind legs close to the tail (Animal Diversity Web), or nearly a square (the photographer). A
  trapezoid is drawn, wider at the hands.
- **The membrane between the hind legs and the tail**: absent (Animal Diversity Web) or reaching the base of the tail (Wikipedia). Only a short edge from the ankles to
  the base of the tail is drawn; the tail is free.

What could not be confirmed:

- **The sway**: no footage of a glide was found. Most glides that were observed were straight. That it sways, its angle and its speed, the counter-swing of the tail and the level head
  are a stylization built on the turns and the rudder that Wikipedia describes.
- **Which way the head points in flight** as seen from below: it is drawn with the full face to the viewer.
- **The rhythm of eating**, the chewing in the pause, and the way the catkin is turned; that it blinks this often.
- **Peeking**: that it lays its hands on the rim, looks to both sides and ducks behind it, and all of the timing. The source says that it puts its face out and is on the alert.
- **Most of the posture** rests on an encyclopedia, not on the works it cites.
- **Other names**: only the Japanese name, and "Ezo" in English, mean the subspecies. In the other languages the catalog gives the name of the species and adds Hokkaido.
