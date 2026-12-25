# Feature Specification: Giant panda spinner

**Feature Branch**: `045-giant-panda` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "パンダは追加してください。" (Please add the panda.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Giant panda / ジャイアントパンダ (usually just パンダ)                                                       |
| Scientific name              | _Ailuropoda melanoleuca_                                                                                     |
| Classification               | Mammalia, Carnivora, Ursidae                                                                                 |
| Distribution                 | Mountain forests with bamboo in central China                                                                |
| Why chosen                   | One of the best loved zoo animals in Japan, and one that everybody names from its black and white face alone |

What makes this species distinctive (what the motion and the shape take in):

- **Bamboo, eaten sitting up**: it sits, hooks a stem toward its mouth with its curved paws, bites, and jerks the stem
  with its grasping hands to break it. Feeding takes most of the time in which it is active.
- **Somersaults**: it rolls head over heels in play, and to get another panda to play.
- **Black and white**: black ears, eye patches, nose, legs, and a band that runs from the forelegs over the shoulders
  and narrows across the back; everything else is white. The white of the head runs on over the neck and the nape, so the
  band has white above and below it.
- **A very large, round head** on a stocky body.

## Behavior options (`behavior`)

| ID           | Name          | Description                                                                                                                                                                            | Default |
| ------------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `eat-bamboo` | Eating bamboo | Sitting, it chews three times with the stem in the side of its mouth, bites and jerks the stem twice, pulls it out while its head turns away, chews once more and brings the stem back | ✔       |
| `somersault` | Somersault    | Sitting, it rocks back, swings forward, sets its paws on the ground, rolls over its crown, nape and back and comes to sit again. The view follows it, and the ground passes under it   |         |

The headstand of adult males is left out on purpose: it is a posture for marking with urine.

## Morph options (`morph`)

Colors that exist in wild pandas, not breeds. Only colors differ.

| ID       | Name            | Appearance                                                                                 | Default |
| -------- | --------------- | ------------------------------------------------------------------------------------------ | ------- |
| `normal` | Black and white | Off-white with black ears, eye patches, shoulder band and legs, a black nose and dark eyes | ✔       |
| `brown`  | Brown (Qinling) | Cream with brown where others are black; the nose and the eyes stay dark                   |         |
| `white`  | White (Wolong)  | White with light tan ears, shoulder band and legs, no eye patches, pink nose and eyes      |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a panda that eats bamboo (Priority: P1)

A person looking at the spinner sees a panda that sits and munches a stem of bamboo. The motion repeats without a break
and conveys that something is loading.

**Why this priority**: The face and the bamboo are what everybody knows the species by, and eating is what it does most.

**Independent Test**: Show the spinner, watch one cycle, and confirm that it chews, tugs at the stem and brings it back,
that the paws hold on to the stem all the time, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** a panda sits with a stem of bamboo in the side of its
   mouth.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** it chews three times, jerks the stem twice and
   pulls it out once.
3. **Given** a spinner on screen, **When** the stem moves, **Then** both paws move with it.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the dark parts are solid, and the light parts are cut out inside an outline.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the ears, the eye patches and the legs can be told apart from the head and the body.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a white and on a dark background, **Then** neither the white nor
   the black parts run into the background.
2. **Given** the mono variant, **When** it is viewed on a dark background, **Then** the outline holds the head and the
   body together and the patches still differ from the head.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (eating bamboo / somersault) and one of three morphs. With nothing specified, it is the
black and white one eating bamboo.

**Why this priority**: The somersault is the liveliest thing a panda does, and the brown panda is famous.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "somersault" behavior, **When** one cycle is watched, **Then** the panda turns over once, always in touch
   with the ground, and ends in the pose in which it began.
2. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the eyes, the pads and the node of the stem blur together. The round head with two
  round ears and two dark patches, and the black band and legs, must remain.
- With reduced motion (prefers-reduced-motion) it sits: in "eating bamboo" with the stem in its closed mouth, in
  "somersault" without bamboo, its paws on its legs.
- The black is a dark gray and the white an off-white, both inside a gray rim, so that neither disappears on a background.
- In mono on a dark page the light parts are dark and the dark parts light, like a negative. This follows from one ink color.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the panda sitting, its body from the side and its face turned to the viewer, with two
  round ears on the upper corners of a very large, round head, two forelegs and two hind legs stretched forward.
- **FR-002**: The ears, the legs and a band that joins the forelegs over the shoulders and narrows across the back MUST be
  dark; the head, the nape, the belly and the rump MUST be light. Light fur MUST show between the head and the band.
- **FR-003**: The eye patches MUST be ovals, taller than wide, that slant down and outward, with a small eye in the upper
  inner part of each.
- **FR-004**: In "eating bamboo" the lower jaw MUST move, three times before the stem is jerked, and not faster than about
  twice a second. The inside of the mouth MUST be hidden while the mouth is closed.
- **FR-005**: The stem MUST go in at the side of the mouth and slant down to the paws. It MUST be jerked twice with the
  mouth closed, and then be pulled out and brought back.
- **FR-006**: Both paws MUST keep their place on the stem while it moves.
- **FR-007**: In "somersault" it MUST rock back, turn once head over heels, forward, without stopping or turning back, and
  settle in the sitting pose.
- **FR-008**: The head MUST tuck to the chest and the hind legs MUST be drawn up before the head touches the ground, and
  they MUST unfold only after the back has touched it.
- **FR-009**: The body MUST stay on the ground all the time, carried by the crown, then the nape and the back, then the rump,
  and the ground MUST pass at the pace of the roll. The ears MUST NOT carry it: they fold flat where they meet the ground.
- **FR-010**: Nothing MUST leave the frame.
- **FR-011**: Bamboo MUST be shown in "eating bamboo" only, and the ground in "somersault" only, under reduced motion too.
- **FR-012**: The following MUST NOT be drawn: a black tail (the tail is short, white and hidden under the sitting animal),
  a light shoulder, round and level patches, pointed ears, a sixth finger, claws, walking on two legs, the headstand.
- **FR-013**: Mono MUST draw the dark parts, the nose, the bamboo and the outline in the ink color, and the light parts and
  the eyes in the paper color. A paper edge MUST part the near forearm and the near hind leg from what is dark behind them.
- **FR-014**: The brown morph MUST keep a dark nose and dark eyes. The white one MUST NOT have eye patches, in mono either,
  and its nose and eyes MUST be pink.
- **FR-015**: One cycle MUST last 2–6 seconds at 1× speed.
- **FR-016**: In "somersault" the forepaws MUST reach for the ground before the crown touches it, keep their place on it until
  the crown carries the weight, hold the shins while the panda is over, and return to the legs. They MUST NOT cover the face.

### Key Entities

- **Giant panda spinner**: one of the "spinners" of the spinner core. Its species ID is `giant-panda`, its group `mammals`.
- **Palette**: light parts, dark parts, far legs, rim, eye patches, muzzle, nose, eye, glint, inside of the mouth, pads,
  edge between dark parts, stem, leaves, ground.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains three chews, two jerks, one pull and one more chew.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a panda on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head is drawn a little larger than in the animal, so that the face can be read at small sizes.
- The colors are representative colors for the design.
- Chewing is slowed from about 2 to about 1.4 per second, to be calm to look at.
- The stem does not get shorter: a loop has no place for a stem that is used up.

## Sources

- Feeding: pandas "usually feed while sitting, hooking bamboo stems toward the mouth using curved paws and while biting the
  leaves/stems, use grasping hands to jerk the stems up and down to help sever them"; the false thumb: Wang, X. et al. (2022),
  "Earliest giant panda false thumb suggests conflicting demands for locomotion and feeding", _Scientific Reports_ 12,
  [doi:10.1038/s41598-022-13402-y](https://doi.org/10.1038/s41598-022-13402-y) (read)
- Feeding as 70.6 % of the active behavior of 13 pandas in zoos: Gandia, K. M. et al. (2023), "Understanding Circadian and
  Circannual Behavioral Cycles of Captive Giant Pandas (_Ailuropoda melanoleuca_) Can Help to Promote Good Welfare", _Animals_ 13,
  [doi:10.3390/ani13152401](https://doi.org/10.3390/ani13152401) (read)
- The stem in the side of the mouth, slanting down to the paw; about two chews a second; the head turning while the paw
  pulls the stem aside: a video of one zoo panda from the front,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Berlin_zoologisk_hage_2026-04-07_mov11.webm) (footage)
- "Roll, tumble, somersault, and twist body" in play; "Elicit play with other pandas by rolling and somersaulting"; the
  headstand of adult males, for urine only:
  [San Diego Zoo Wildlife Alliance Library, behavior](https://ielc.libguides.com/sdzg/factsheets/giantpanda/behavior) (read)
- The places of the black and white, the band that continues over the shoulders and narrows across the back, the length of the tail
  (10–15 cm): [the same, characteristics](https://ielc.libguides.com/sdzg/factsheets/giantpanda/characteristics) (read)
- The sitting pose from the side, with the hind legs stretched forward, the size of the head, the broad white nape above the
  band, the white tail: a video,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pandas_playing_640x480.ogv) (footage)
- The brown and white pandas of the Qinling Mountains: Guan, D. et al. (2024), "Taking a color photo: A homozygous 25-bp
  deletion in _Bace2_ may cause brown-and-white coat color in giant pandas", _Proceedings of the National Academy of
  Sciences_ 121, [doi:10.1073/pnas.2317430121](https://doi.org/10.1073/pnas.2317430121) (read)
- The white panda of Wolong: ears, shoulder band and legs that turned light tan with age, white fur around the eyes, pink
  eyes and nose; the white face, neck and belly; and the black eyes and nose of a brown panda: "Not Black-and-White: The First Record of a White Giant
  Panda Surviving Into Adulthood" (2026), _Ecology and Evolution_ 16,
  [doi:10.1002/ece3.74724](https://doi.org/10.1002/ece3.74724) (read)

What could not be confirmed:

- **How a somersault goes**: the source names it and says what it is for. The rocking back, the direction, the order in which the
  parts touch the ground, the paws on the ground and on the shins, the folding ears, the tucked legs and the time it takes are a stylization; no footage was found that shows it.
- **The jerks of the stem** were read, but not plainly seen in the video, where the stem was pulled aside. Their number and
  the order of chewing, jerking and pulling in one loop are a stylization.
- **The rate of chewing** rests on about 2.5 seconds of film of one animal.
- **The second paw on the stem** is a composition: the source speaks of hands, the video shows one paw.
- **The skin around the eyes of a brown panda** may be darker than the patch drawn here.
- **The white morph** is known from two individuals. Whether it is albinism has not been shown.
- **The distribution** given in the profile is general knowledge.
- All color values are a stylization.
