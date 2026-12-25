# Feature Specification: Spotted garden eel spinner

**Feature Branch**: `036-garden-eel` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "チンアナゴは追加してください。" (Do add the spotted garden eel.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Spotted garden eel / チンアナゴ                                                                                                             |
| Scientific name              | _Heteroconger hassi_                                                                                                                        |
| Classification               | Actinopterygii, Anguilliformes, Congridae                                                                                                   |
| Distribution                 | Sandy bottoms of the Indo-Pacific; in Japan Shizuoka, Kochi, Yakushima, the Ryukyu Islands and Ogasawara                                    |
| Why chosen                   | A favorite of Japanese aquariums, known to everybody for standing in the sand in groups and slipping into it. The first fish of the library |

What makes this species distinctive (what the motion and the shape take in):

- **Lives in a burrow, tail down**: it stands in the sand with only the front of the body out, and rarely leaves the
  burrow.
- **Withdraws tail first**: alarmed, it is gone in a moment, and comes out again slowly and cautiously.
- **Feeds on what drifts by**: it faces into the current, sways, and lunges at zooplankton with an open mouth.
- **Gives way to a strong current**: it stands less far out of the burrow and bends.
- **Black spots on a pale body**: many small dots, and three big spots on each side, the first around the gill opening.

No other spinner shows several animals or a vertical slide. The closest in motion are the tortoises that pull the head
into the shell; the snakes of the library lie or climb, and these stand. The splendid garden eel (ニシキアナゴ, _Gorgasia
preclara_), with orange and white bands, is another genus and is not meant.

## Behavior options (`behavior`)

| ID        | Name                       | Description                                                                                                                                                                                                        | Default |
| --------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `retreat` | Down into the burrow       | One after the other, from the left, they straighten and slip straight down until only the eyes look out. After a pause each head comes out slowly, stops and looks, and the body follows, while the next ones hide | ✔       |
| `feed`    | Sway and feed              | All three sway, the bend traveling up the body, with the base in place. Twice per cycle the tallest lunges at a grain of plankton with its mouth open, and draws back                                              |         |
| `brace`   | Lean into a strong current | All three sink part of the way into the burrow and bend further into the current, hold while it rushes past, then rise and straighten                                                                              |         |

It does not blink in any behavior (it is a fish without eyelids).

## Morph options (`morph`)

No color varieties of this species were found. The options are two life stages, which differ in color only.

| ID         | Name           | Appearance                                                                         | Default |
| ---------- | -------------- | ---------------------------------------------------------------------------------- | ------- |
| `normal`   | Normal (adult) | Whitish body with small black dots and big black spots, gold ring around the pupil | ✔       |
| `juvenile` | Juvenile       | Almost entirely black, without visible spots                                       |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as garden eels by the way they stand and vanish (Priority: P1)

A person looking at the spinner sees three thin, spotted eels standing in the sand, all with the head bent to the same
side. One after the other they slip into the sand, look out, and slowly come up again. The motion repeats without a break and conveys that
something is loading.

**Why this priority**: The posture and the retreat are what everybody knows the species by.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the eels go down fast and straight, that the
eyes stay visible, that they come up slowly, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** three eels of different height stand in three holes
   and face the same way.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** they take several times longer to come up than
   to go down, and stop once when only the head is out.
3. **Given** a spinner on screen, **When** it is watched for any length of time, **Then** no tail leaves the sand and no
   hole moves.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the eels and the sand are one silhouette, with the spots, the eye ring, the mouth and the holes cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that three standing eels can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on white, **Then** the pale bodies stand out from the background.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands
   out on both, and no body falls apart into pieces.

---

### User Story 3 - Choose a behavior and a life stage (Priority: P3)

A developer chooses a behavior (down into the burrow / sway and feed / lean into a strong current) and one of two life
stages. With nothing specified, it is the adult slipping into its burrow.

**Why this priority**: Swaying calmly suits a page better than vanishing in some places.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "sway and feed" behavior, **When** one cycle is watched, **Then** the tallest eel lunges twice, and each
   time a grain of plankton is inside its open mouth before the mouth closes over it.
2. **Given** the "lean into a strong current" behavior, **When** one cycle is watched, **Then** the eels become shorter
   and more bent, without turning away from the current, and stand up again.
3. **Given** the juvenile, **When** it is viewed, **Then** it is almost black, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the small dots, the mouth and the plankton blur together. Three upright strokes with
  a bent tip on a base line, which sink into it and come up again, must remain.
- With reduced motion (prefers-reduced-motion) all three stand out of the sand with the head bent to the left, in every
  behavior, and no plankton is seen.
- The adult is a pale gray-beige, not white, and the juvenile a dark gray, not black, so that neither disappears on a
  background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw three eels from the side, at the level of the sand, each in a hole of its own, with
  one eye visible.
- **FR-002**: Each body MUST be a rod of even width without a neck, with the head as wide as the body, and MUST keep an
  unbroken outline in every pose. The visible part of the tallest MUST be 7 to 9 times as long as wide.
- **FR-003**: The head MUST be short and blunt, with a small mouth at the tip that slopes down, and a big eye right
  behind it. Each eel MUST have two big spots, the first behind the head and the second further down, with small dots
  between them.
- **FR-004**: All three MUST face the same way, into the current, at any time. The base of a body MUST NOT move sideways,
  and the tail MUST NOT leave the sand.
- **FR-005**: In "down into the burrow" each eel MUST go down in at most half a second, upright and without wriggling in
  the hole, until only the tip with the eye is out; MUST stay down for more than half a second; and MUST take more than a second
  to come up, with a stop while only the head is out. They MUST go one after the other, so that at any time at least one
  stands clearly out of the sand (the spinner is never an empty mound at 16 pixels). They MUST NOT fade.
- **FR-006**: In "sway and feed" all three MUST sway with the base in place. Only the tallest MUST lunge, forward against
  the current, with the mouth open. The plankton MUST stay opaque until it is inside the open mouth, and MUST go out of
  sight only behind the closed jaw. Whatever drifts MUST drift from the side
  they face.
- **FR-007**: In "lean into a strong current" each eel MUST sink to about 60 % of its height, bend from about 60 to about
  80 degrees, and hold this for more than a second. It MUST NOT feed meanwhile.
- **FR-008**: Mono MUST draw the bodies, the sand, the pupils and the plankton in the ink color, and the spots, the eye
  ring, the mouth and the holes in the paper color. A cut-out MUST NOT cross a whole body.
- **FR-009**: The following MUST NOT be drawn: fins, a tail, eyelids, a forked tongue, orange or white bands, an eel
  outside its burrow, the threat they hide from.
- **FR-010**: The juvenile MUST be dark without a visible pattern, in mono too, and MUST keep its eye ring and mouth.
- **FR-011**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Spotted garden eel spinner**: one of the "spinners" of the spinner core. Its species ID is `garden-eel`, its group
  `fishes`.
- **Palette**: body, spots, pupil, eye ring, line of the mouth, inside of the mouth, sand, hole, plankton.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one retreat and one return of each of the three eels.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The body is drawn thicker than it is. In life the depth is 1/38 to 1/55 of the total length, and with a quarter of the
  body out of the sand the visible part would be about 10 to 14 times as long as wide.
- Two big spots are drawn. The third, around the anus, is taken to be in the sand.
- The upper part is bent by about 60 degrees at rest, a posture seen in the footage, so that the face can be seen.
- The colors are representative colors for the design.

## Sources

- Withdrawing tail first when alarmed, and slowly extending the head once the danger has passed; swaying together in large
  groups and feeding on passing zooplankton:
  [California Academy of Sciences](https://calacademy.org/explore-science/spotted-garden-eel) (read)
- "Quickly retracts itself, tail first, into its burrow"; about a quarter of the body out of the burrow, swaying; a colony
  generally facing the same way, into the current; rarely leaving the burrow:
  [Georgia Aquarium](https://www.georgiaaquarium.org/animal/spotted-garden-eel/) (read)
- Rising partially from the burrow to feed on drifting zooplankton and rapidly retreating when threatened; juveniles
  entirely black: [Fishes of Australia](https://fishesofaustralia.net.au/home/species/3913) (read)
- A strike as an open-mouthed lunge; in a flume, a shorter length out of the burrow, more bending and fewer strikes at
  0.25 m/s than at 0.10 m/s, with 56.8 % less drag than an eel of unchanged posture and length would have; only the snout
  out under strong flow at times: Ishikawa, K., Wu, H., Mitarai, S. & Genin, A. (2022), "Effects of prey density and flow
  speed on plankton feeding by garden eels: a flume study", _Journal of Experimental Biology_,
  [doi:10.1242/jeb.243655](https://doi.org/10.1242/jeb.243655) (read)
- The heads facing against the flow as they strike, and the curved posture at higher flows, straighter at slower ones: news
  on the same study, [EurekAlert](https://www.eurekalert.org/news-releases/959402) (read)
- The depth of the body, the short head and slightly oblique mouth, the three big black spots on each side (gill opening,
  middle of the trunk, anus), the small dots between them, juveniles almost entirely black:
  [National Museum of Nature and Science, Fishes of the Andaman Sea](https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/congridae/02.html)
  (read)
- Where it lives in Japan, and チンアナゴ as the name of this one species:
  [Japanese Wikipedia](https://ja.wikipedia.org/wiki/チンアナゴ) (read)
- The form of the sway, with the base in place and a bend that travels up the body: a video of about ten eels,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Heteroconger_hassi.webm) (footage)
- The size of the eye, its pale gold ring and the place of the first spot: a photograph of one eel,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Solitary_Garden_Eel_in_Kagoshima_Aquarium.jpg) (photograph
  looked at)

What could not be confirmed:

- **How long the retreat and the return take, and that the head stops on the way up.** The sources say "quickly" and
  "slowly" only, and no footage of a retreat was found. The timing is a stylization.
- **That neighbors go down one after the other**, as if something passed over them from the left, and that the first is
  coming up again while the last goes down. A stylization, chosen so that the spinner never looks empty.
- **The period of the sway**: in the footage one sway takes about 7 seconds or more and is irregular. The spinner's is
  shortened to 6 seconds and even.
- **The bend of the upper part to 60 degrees and more** is seen in a second video of an aquarium,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Garden_Eels.webm), whose file does not name the species.
- **The place of the second big spot** is worked out from counts of vertebrae in the description, not measured.
- **The change of the current within seconds** is a stylization: in the study each speed was held. The eels still fed at
  0.25 m/s, only less; the spinner shows no strike there, to keep the two behaviors apart.
- **The names in Korean and Brazilian Portuguese**: 정원장어 is used for the whole subfamily, and the Portuguese name was
  not found in a Brazilian source.
