# Feature Specification: Capybara spinner

**Feature Branch**: `048-capybara` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "かぴパラは追加してください。" (Please add the capybara.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Capybara / カピバラ (formal name: オニテンジクネズミ)                                                                                            |
| Scientific name              | _Hydrochoerus hydrochaeris_                                                                                                                      |
| Classification               | Mammalia, Rodentia, Caviidae                                                                                                                     |
| Distribution                 | South America: most of Brazil, Uruguay, Venezuela and Colombia, south to the Argentine pampas and west to the Andes. Kept in zoos all over Japan |
| Why chosen                   | The largest rodent, and one of the best loved zoo animals in Japan, where its open-air bath is a familiar sight of every winter                  |

What makes this species distinctive (what the motion and the shape take in):

- **A long box of a head**: a heavy, blunt muzzle, with the nostrils, the eyes and the small ears set high.
- **A barrel of a body without a tail**: coarse, sparse hair, reddish brown.
- **At home in the water**: it swims with all four legs, and can lift just its nostrils, eyes and ears out of it.
- **Enjoys a hot bath**: captive animals bathing in a hot spring in Japan nearly closed their eyes.

The closest spinners in outline are the low float of the saltwater crocodile ([026](../026-saltwater-crocodile/spec.md)),
a long flat animal hanging from a line, and the swim of the water monitor, a wave that runs down a long tail. The
capybara is a box and a barrel, has no tail, and is the only one that stands in a body of water, seen above and below
the surface at once.

## Behavior options (`behavior`)

| ID     | Name            | Description                                                                                                                                                                                                                         | Default |
| ------ | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `soak` | Hot-spring soak | Lying in the bath with its head and back out, it closes its eyes, turns its ears back and lets its head sink until the chin touches the water. It stays so for a while, opens its eyes again and lifts its head. Yuzu bob around it | ✔       |
| `swim` | Swimming        | Only the upper head and a thin line of the back are above the water. All four legs paddle below                                                                                                                                     |         |
| `peek` | Peeking out     | With only its ears out at first, it rises until its eyes and nostrils are out too, turns an ear, and sinks again to the ears                                                                                                        |         |

## Morph options (`morph`)

One: `normal`, the wild type. No color variety of the capybara was found, and none is claimed.

| ID       | Name               | Appearance                                                                              | Default |
| -------- | ------------------ | --------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Reddish brown, with a dark muzzle, dark insides of the ears and a few coarse dark hairs | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a capybara in its bath (Priority: P1)

A person looking at the spinner sees a capybara lying in a bath, with yuzu floating around it. Its eyes close, its head
sinks to the water, and after a while it wakes again. The motion repeats without a break and conveys that something is
loading.

**Why this priority**: The bath is what people in Japan know capybaras for, and the closing eyes are what was measured
in it.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the eyes close and open slowly, that the head
goes down and up with them, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at the start of its cycle, **Then** the eyes are open, the ears point
   up and the chin is above the water.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the eyes close slowly, the ears turn back and
   the chin comes to the water at the same time, and all three stay so for two seconds or more.
3. **Given** a spinner on screen, **When** the chin has touched the water, **Then** ripples spread from it.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the animal and the water are one ink, parted by the surface. The part under the water is an
outline in the full paper color.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the head, the back and the water can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** what is under the water is dimmed by it.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands
   out on both.

---

### User Story 3 - Choose a behavior (Priority: P3)

A developer chooses a behavior (hot-spring soak / swimming / peeking out). With nothing specified, it is the soak.

**Why this priority**: The bath is Japanese zoo life; the other two are what the animal does anywhere.

**Independent Test**: Switch the behavior in turn.

**Acceptance Scenarios**:

1. **Given** "swimming", **When** one cycle is watched, **Then** all four legs paddle, near and far leg of a pair in turn,
   and the eyes, the ears and the nostrils stay above the water.
2. **Given** "peeking out", **When** one cycle is watched, **Then** the eyes and the nostrils come out of the
   water after the ears, which never go under, while the mouth stays under it, and the animal can be seen below the
   surface all the time.

---

### Edge Cases

- At small sizes (around 16 pixels) the toes, the hair, the steam and the yuzu blur. The box of the head and the long
  low back over the water must remain, and the head going down and up.
- With reduced motion (prefers-reduced-motion) each behavior stops in a pose of its own: awake in the bath with the chin
  out of the water; swimming with the legs hanging; peeking with the ears, eyes and nostrils out.
- At the lowest point of "peeking out" the ears are still above the water and the animal is visible under it, so that the
  spinner is never only a block of water, not even in mono at 16 pixels.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the capybara from the side, with the eye of the viewer at the surface, so that both
  what is above and what is below the water is seen.
- **FR-002**: The head MUST be a long box with a blunt, nearly vertical front. The body MUST be a barrel without a waist
  and MUST NOT have a tail.
- **FR-003**: The nostril, the eye and the ear MUST lie high on the head, the eye behind its middle. The ears MUST be small
  and rounded.
- **FR-004**: There MUST be four legs, with four toes on each forefoot and three on each hind foot.
- **FR-005**: In "hot-spring soak" the eyes MUST close slowly, the ears MUST turn back, but not lie flat, and the head MUST
  sink until the chin touches the water, together. The eyes MUST stay closed for two seconds or more. The closed eye
  MUST be one line, without a rim of the open eye around it. On the way the eye MUST narrow to a slit with rounded ends:
  no straight cut through the open eye, and nothing wider than the eye beside it.
- **FR-006**: Yuzu MUST float at the surface in the bath, and only there. They MUST NOT lie on the head
  or touch the muzzle, and MUST stay within the width of the water.
- **FR-007**: In "swimming" all four legs MUST paddle, the near and the far leg of a pair half a stroke apart. The elbow MUST
  fold forward and the knee backward. The nostrils, the eyes and the ears MUST stay above the water.
- **FR-008**: In "peeking out" the ears, the eyes and the nostrils MUST come out of the water and the mouth MUST stay
  under it. The ears MUST stay above the water at every moment. The face MUST stay out for longer than it hides.
- **FR-009**: The water MUST dim every part that is below the surface, at every moment of the motion. In mono, which has
  no second tone, an outline takes the place of the dimming. No wave may cross the face.
- **FR-010**: The following MUST NOT be drawn: a tail, orange or any other teeth, a towel or a fruit on the head, large bear
  ears, a white belly, a fifth toe, the scent gland on the snout (it is large in males only).
- **FR-011**: Mono MUST draw the animal, the water, and the steam in the ink color, and the eye, the nostril, the mouth,
  the surface, the edges of what is under the water and the yuzu, with an ink outline, in the paper color.
- **FR-012**: Under reduced motion each behavior MUST stop in the pose given under Edge Cases.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Capybara spinner**: one of the "spinners" of the spinner core. Its species ID is `capybara`, its group `mammals`.
- **Palette**: body, far side, edge, dark marks, line of the mouth, eye, glint, water, surface, yuzu, its outline and leaf, steam.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one slow closing of the eyes, a rest and one opening.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head is drawn larger than it is (about 45 % of the length instead of about 30 %), as in the other mammals here, so
  that the face reads at small sizes.
- The hot-spring bath is life in Japanese zoos, not in the wild. Wild capybaras rest in water or mud in the heat of the
  day.
- The bath, like the water of the other behaviors, is a slab of water without a rim or rocks. A rocky edge would hide the
  animal and blur at small sizes.
- The colors are representative colors for the design.

## Sources

- The bath: "the eyelids close and the visible area of the eyeball becomes smaller, and the ears are gradually pulled back
  against the body", in captive capybaras in Japan in winter, bathing for 30 minutes or more a day for 21 days; the score of the eyes rose from
  0.49 before to 1.80 in the bath (0 open, 1 half open, 2 almost closed): Inaka, K. & Kimura, T. (2021), "Comfortable and
  dermatological effects of hot spring bathing provide demonstrative insight into improvement in the rough skin of
  Capybaras", _Scientific Reports_, [doi:10.1038/s41598-021-03102-4](https://doi.org/10.1038/s41598-021-03102-4) (read)
- The open-air bath every winter since 1982, and the yuzu in it at the winter solstice:
  [Izu Shaboten Zoo](https://izushaboten.com/capybara/) and
  [Jorudan, zoo news](https://sp.jorudan.co.jp/zoo_aqua/news/jrd_241024_2.html) (read)
- How they lie in it, body level, back and head out, the chin on or just above the water, narrow eyes, yuzu around them:
  two photographs of that bath, found through [Openverse](https://api.openverse.org/v1/images/?q=capybara+onsen) (footage,
  stills only)
- Swimming: "the only semiaquatic rodent that has developed a quadrupedal paddling mode of swimming", with the nostrils, the
  eyes and the ears above the water: García-Esponda, C. M. & Candela, A. M. (2016), "Hindlimb musculature of the largest
  living rodent _Hydrochoerus hydrochaeris_ (Caviomorpha)", _Journal of Morphology_ 277, 286–305,
  [doi:10.1002/jmor.20495](https://doi.org/10.1002/jmor.20495) (read)
- Peeking: it "can lift just those parts out of the water to learn everything it needs to know about its surroundings while
  the rest of its body remains hidden": [San Diego Zoo](https://animals.sandiegozoo.org/animals/capybara) (read)
- Barrel-shaped body, heavy blunt muzzle, eyes and small ears high on the head, front legs shorter than the rear ones, four
  toes in front and three behind, slightly webbed, coarse and sparse hair, colors:
  [San Diego Zoo Wildlife Alliance Library, characteristics](https://ielc.libguides.com/sdzg/factsheets/capybaras/characteristics)
  (read); resting in water or mud in the heat of the day:
  [the same, behavior](https://ielc.libguides.com/sdzg/factsheets/capybaras/behavior) (read)
- Tailless, about 1.2 m long and up to 0.6 m high at the shoulder, some black on the face, distribution:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Hydrochoerus_hydrochaeris/) (read)
- The outline of the body from the side: Muybridge, _Animal Locomotion_, plate 746,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Animal_Locomotion_Pl.746_-_Capybara_Walking.webm) (footage)

What could not be confirmed:

- **That the ears turn back in the bath** is the paper's description, but its score of the ears did not change
  significantly (1.00 before, 1.59 in the bath, p = 0.19). It is drawn and not claimed in the description of the behavior.
- **That eyes, ears and head move together**, the sinking of the chin, the twitch of the ear and every duration are
  stylizations: the paper scored still pictures, and no film of the bath was seen.
- **The phase of the legs, the bend of the joints and the rate of the stroke** in the swim: the source says only that all four legs
  paddle. No film of the legs under water was seen.
- **How the body hangs and how the legs are held below the surface** in the bath and while peeking is a stylization.
- **The turning ear while peeking**, and that the ears stay out before and after it, are stylizations.
- **The leaf on the yuzu** is a stylization, so that the fruit is recognized without its color.
