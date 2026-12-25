# Feature Specification: Gorilla spinner

**Feature Branch**: `046-gorilla` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ゴリラは追加してください。" (Please add the gorilla.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Western lowland gorilla / ニシローランドゴリラ (short: ゴリラ)                                                    |
| Scientific name              | _Gorilla gorilla_; the subspecies is _Gorilla gorilla gorilla_                                                    |
| Classification               | Mammalia, Primates, Hominidae                                                                                     |
| Distribution                 | West central Africa, from Nigeria and Cameroon to the Congo and Angola                                            |
| Why chosen                   | The gorilla that people in Japan know from zoos. Its outline and its drumming on the chest are known to everybody |

What makes this species distinctive (what the motion and the shape take in):

- **Beats its chest**: an adult male intimidates an aggressor by standing on his legs and slapping his chest with cupped
  or flat hands. Both sexes and the young of wild western gorillas beat their chests, in display or in play.
- **Walks on its knuckles**: the weight is on the backs of the middle finger bones, with the limbs rather straight.
- **Arms longer than the legs**: on all fours the back slopes down from high shoulders to a low rump.
- **The silverback**: an adult male has a conical head and a saddle of white hair, which in this subspecies may extend
  to the rump and the thighs. Its coat may be brownish, and its big toe stands farther apart than in the mountain gorilla.

The closest spinner in motion is the bearded dragon's arm wave ([003](../003-bearded-dragon/spec.md)): one slow arm of a
lizard seen from above. No other animal here stands up and drums. Of the animals that walk, none walks on its knuckles.

## Behavior options (`behavior`)

| ID             | Name            | Description                                                                                                                                                                                | Default |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `chest-beat`   | Chest beating   | Rises from all fours, turns its chest a little to the viewer, beats its chest eight times with the two hands in turn, rests its hands on the chest, and comes down to where its hands were | ✔       |
| `knuckle-walk` | Knuckle-walking | Walks on the spot on all fours with curled fingers, over marks on the ground that pass below it                                                                                            |         |

## Morph options (`morph`)

The first two are the sexes of the wild type, not breeds. The third is one individual: "Snowflake" (Copito de Nieve), the
only albino gorilla known.

| ID           | Name                    | Appearance                                                                              | Default |
| ------------ | ----------------------- | --------------------------------------------------------------------------------------- | ------- |
| `silverback` | Silverback (adult male) | Black-gray with a rusty crown and a silver saddle, rump and thigh; a high, conical head | ✔       |
| `female`     | Adult female            | Brownish black without the saddle; a rounder head without the crest, and a smaller body |         |
| `albino`     | Albino (Snowflake)      | White hair, pink skin, blue eyes; the outline of the male                               |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a gorilla by its chest beating (Priority: P1)

A person looking at the spinner sees a silverback on all fours. It stands up, drums on its chest with the left and the
right hand in turn, and comes down again. The motion repeats without a break and conveys that something is loading.

**Why this priority**: It is what everybody knows the animal by, and no other animal does it.

**Independent Test**: Show the spinner, watch one cycle, and confirm that it rises, beats eight times with alternating
hands, and comes down to the pose it started from.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it rises, **Then** both hands leave the ground together and the feet stay
   where they are.
2. **Given** a spinner on screen, **When** it beats its chest, **Then** one hand lies on the chest, below the chin,
   while the other is thrown up and out to its own side, with open fingers.
3. **Given** a spinner on screen, **When** it comes down, **Then** the knuckles touch the ground where they were before.

---

### User Story 2 - Reads as the same animal in color and in mono (Priority: P2)

In mono the gorilla is one silhouette, with the brow, the eyes, the nose, the mouth, the edges of the face, of the arms,
of the hands and of the saddle, the line of the chest, and the gaps between fingers and toes cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the sloping back, the high head and the arms can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a white and a dark background, **Then** the outline stands out
   on both.
2. **Given** the mono variant, **When** it is viewed, **Then** no cut-out divides the silhouette into pieces.

---

### User Story 3 - Choose a behavior and an animal (Priority: P3)

A developer chooses a behavior (chest beating / knuckle-walking) and one of three animals. With nothing specified, it is
the silverback beating its chest.

**Why this priority**: The walk is calmer, and the female and the white gorilla are known from zoos too.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "knuckle-walking" behavior, **When** one cycle is watched, **Then** a hand and the foot of the other side
   come down together, and none of them slides over the ground while it stands.
2. **Given** the female, **When** it is viewed, **Then** it has neither the crest nor the silver saddle, and moves in the
   same way.

---

### Edge Cases

- At small sizes (around 16 pixels) the face, the fingers and the ground marks blur together. The sloping body that
  becomes an upright one, and the hands thrown out to the left and the right in turn, must
  remain.
- With reduced motion (prefers-reduced-motion) it stands on all fours on its knuckles, in both behaviors; in
  "knuckle-walking" with the marks on the ground.
- The black gorilla is a dark gray and the white one a light cream, so that neither disappears on a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the gorilla on the ground from the side, with the face turned a little to the viewer
  so that both eyes are seen.
- **FR-002**: The face MUST have a heavy brow, broad nostrils, a closed mouth and a small ear, without hair on it.
- **FR-003**: The arms MUST be longer than the legs, and the back MUST slope down from the shoulders to the rump.
- **FR-004**: On the ground the fingers MUST be curled, with the weight on the knuckles; at the chest the hands MUST be
  open, with the thumb apart. The soles of the feet MUST be flat on the ground while they stand. The big toe of the far foot, whose inner side
  is seen, MUST stand apart from the others.
- **FR-005**: In "chest beating" it MUST start on all fours, and raise the trunk about the hips with bent knees. While
  it stands, the chest MUST be turned a little to the viewer, so that it is seen between the two arms. Both
  hands MUST leave the ground at the same time. The feet MUST NOT move at any time.
- **FR-006**: It MUST beat its chest eight times with the hands in turn, about four times a second. The hand that
  strikes MUST lie with palm and fingers inside the outline of the chest, clearly below the chin, while the other is up and
  out, clear of the trunk. Afterwards both hands MUST rest on the chest for a moment.
- **FR-007**: It MUST then come down so that both hands reach the ground on the knuckles at their old places.
- **FR-008**: In "knuckle-walking" each limb MUST stand for about two thirds of the stride. A hand and the foot of the
  other side MUST come down almost together, and the other pair half a stride later. The near foot MUST land behind the near hand,
  without touching it. A limb that stands MUST move with the
  ground. There MUST be no moment without a hand and a foot on the ground.
- **FR-009**: Marks on the ground MUST be shown in "knuckle-walking" only, and pass at the speed of the standing feet.
- **FR-010**: The following MUST NOT be drawn: a tail, closed fists on the chest, both hands hitting at once, hands
  clapped together, bared teeth or an open mouth, palms on the ground, long shaggy hair (mountain gorilla).
- **FR-011**: The female MUST be drawn without the crest and the silver saddle, with a lower crown, and smaller. The albino MUST have light
  hair, pink skin and blue eyes. The motion MUST be the same for all three.
- **FR-012**: Mono MUST draw the body, the skin and the ground marks in the ink color, and the features of the face, the
  edges of the face, of the arms, of the hands and of the saddle, the line of the chest, and the gaps between fingers and
  toes in the paper color.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Gorilla spinner**: one of the "spinners" of the spinner core. Its species ID is `gorilla`, its group `mammals`.
- **Palette**: body, limbs of the far side, crown, silver, chest, edge in mono, skin, skin of the far side, lines, eye,
  ground.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one rise, eight beats and one return to all fours.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The beats are slowed about three and a half times (measured in mountain gorillas: 13.7 a second), and the pause between
  two displays is shortened from hours to seconds. A flutter at the real speed would not be calm.
- The stride takes 2 s (measured: 1.11 to 1.67 s) and is shorter, in relation to the body, than the measured one.
- The rusty crown is drawn as a band along the crest, close to the color of the body, although on many males it covers the
  forehead too. Otherwise it looks like a cap.
- The skin of the face and the hands is drawn lighter than the black skin of the animal, so that the face can be read.
- The colors are representative colors for the design. A young male (blackback) has no option of its own.

## Sources

- Standing on his legs and slapping the chest "with cupped or flat hands", to intimidate an aggressor; arms longer than the
  legs; the bony crest; the saddle of white hair that may extend to rump and thighs, the brownish coloration and the big toe
  that stands farther apart in this subspecies; walking on the curled third and fourth fingers:
  [Smithsonian's National Zoo, western lowland gorilla](https://nationalzoo.si.edu/animals/western-lowland-gorilla) (read)
- Standing erect and beating the chest to intimidate; no tail; bare face, ears, hands and feet:
  [Animal Diversity Web, _Gorilla gorilla_](https://animaldiversity.org/accounts/Gorilla_gorilla/) (read). It says "with
  their fists"; the other sources say cupped or flat hands, which is what is drawn
- Chest beating in wild western lowland gorillas: males in display, the young in play, females in both: Salmi, R. et al.,
  "The context of chest beating and hand clapping in wild western gorillas (_Gorilla gorilla gorilla_)" (2020), _Primates_,
  [doi:10.1007/s10329-019-00782-5](https://doi.org/10.1007/s10329-019-00782-5) (abstract)
- Knuckle-walking on the backs of the middle finger bones with rather extended limbs, 1.11 to 1.67 s for a stride, in three
  captive adults: Ito et al., "Kinematics of Knuckle-Walking in Western Lowland Gorillas (_Gorilla gorilla_)" (2026),
  _American Journal of Biological Anthropology_, [doi:10.1002/ajpa.70400](https://doi.org/10.1002/ajpa.70400) (read)
- When each hand and foot comes down and lifts off, in the same three animals (Table 3): Ito et al., "Gorilla
  knuckle-walking mechanics suggest independent evolution in African great apes" (2025), _Scientific Reports_,
  [doi:10.1038/s41598-025-21780-2](https://doi.org/10.1038/s41598-025-21780-2) (read)
- The look of the walk, with the wrist bent while the hand swings: a video of one silverback at Higashiyama Zoo, Nagoya,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:What_Silverback_Gorilla_Wants_To_Do_When_He_Feels_Good_-_The_Shabani_Group.webm)
  (footage)
- "The only known albino gorilla", with white hair, pink skin and blue eyes: Prado-Martinez et al., "The genome sequencing of
  an albino Western lowland gorilla reveals inbreeding in the wild" (2013), _BMC Genomics_,
  [doi:10.1186/1471-2164-14-363](https://doi.org/10.1186/1471-2164-14-363) (read)

What could not be confirmed:

- **That the hands alternate, the number of beats and their speed** are known from mountain gorillas (_Gorilla beringei
  beringei_) only: about 8 beats in 0.65 s, with cupped hands in rapid succession
  ([doi:10.1038/s41598-021-86261-8](https://doi.org/10.1038/s41598-021-86261-8)), and alternating contacts, always on two legs
  ([doi:10.1007/s10071-025-01977-8](https://doi.org/10.1007/s10071-025-01977-8)).
- **Where the hands are during a beat**, one on the chest and the other out at its side with the elbow bent, was drawn
  after a photograph of a young gorilla.
- **How it rises and comes down** is a stylization. No film of a western lowland gorilla beating its chest was looked at. It
  may also rise from sitting; that it starts on all fours is our choice.
- **The walk on the ground**: the gorillas were measured on a steel beam 15 cm wide.
- **The rusty crown and the brown eyes** rest on photographs, and so do the colors, the bare
  chest that is a little lighter than the hair, and the proportions. How much smaller the
  female is drawn is a stylization.
