# Feature Specification: Red runner cockroach spinner

**Feature Branch**: `052-red-runner-roach` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "歩き回るレッドローチは追加してください。" (Add a red runner cockroach that walks around.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Red runner cockroach, Turkestan cockroach / レッドローチ (trade name; the name of the species is トルキスタンゴキブリ)                                                                            |
| Scientific name              | _Periplaneta lateralis_ (also found as _Shelfordella lateralis_ and _Blatta lateralis_)                                                                                                           |
| Classification               | Insecta, Blattodea, Blattidae                                                                                                                                                                     |
| Distribution                 | Central Asia, the Caucasus and the Middle East to northeastern Africa; introduced to the United States and Mexico, and locally established in Japan. Kept all over the world as food for reptiles |
| Why chosen                   | Every keeper of reptiles in Japan knows it from the box beside the terrarium. It is not the Dubia roach (_Blaptica dubia_)                                                                        |

What makes this species distinctive (what the motion and the shape take in):

- **It walks around on the ground**: it cannot climb smooth walls, so it is kept in an open box and seen from above.
- **Antennae**: two long antennae search the space in front of it before it goes there.
- **The sexes look like two species**: the male is slender and light orange-brown, with wings that pass the end of the
  abdomen. The female is broad, glossy and dark, with short wings that end at the thorax. The outer edge of the wings is
  pale near the base.
- **A small head**: from above only a narrow cap shows in front of the shield, with a dark eye on each outer front corner.
- **Two-colored nymphs**: brown-red in front, dark behind, without wings.

The closest spinner is the Japanese rhinoceros beetle ([034](../034-rhinoceros-beetle/spec.md)): an insect too, but
seen from the side, on a trunk, with its feet in one place. Here the animal itself travels round the frame.

## Behavior options (`behavior`)

| ID               | Name           | Description                                                                                                                                       | Default |
| ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `walk`           | Walking around | It walks once round the frame, three legs at a time, the antennae ahead                                                                           | ✔       |
| `antenna-search` | Antenna search | It stands, and the two antennae sweep the space in front of it, one after the other. Once per cycle the body leans forward over the feet and back |         |

## Morph options (`morph`)

The options are the sexes and a life stage of the wild form, not breeds. They differ in outline too (core FR-027).

| ID       | Name   | Appearance                                                                                                                 | Default |
| -------- | ------ | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| `male`   | Male   | Slender, orange-brown. The wings cover the abdomen; pale outer edge near their base; a pale rim on each side of the shield | ✔       |
| `female` | Female | Broader, dark brown. Short wings with a cream stripe on the outer edge; the segments of the abdomen and two cerci show     |         |
| `nymph`  | Nymph  | No wings. Head and thorax red-brown, abdomen dark; two cerci                                                               |         |

The male is the default: it is the slender, reddish one, and it stands out on light and on dark pages.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - A red roach that walks around (Priority: P1)

A person looking at the spinner sees a slender, orange-brown insect with long antennae from above, walking round the
frame. Its legs move in threes and its feet stay where it puts them. The walk has no beginning and no end and conveys
that something is loading.

**Why this priority**: It is what the owner asked for, and what the animal is seen doing.

**Independent Test**: Show the spinner, watch one round, and confirm that it walks head first, that no foot slides, and
that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the animal has gone once round the frame at an
   even pace, always head first.
2. **Given** a walking animal, **When** a foot is on the ground, **Then** it stays on the same spot until it is lifted.
3. **Given** a walking animal, **When** three legs are in the air, **Then** they are the front and hind leg of one side
   and the middle leg of the other.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the body, the legs and the antennae are one silhouette, with the eyes, the pale stripes and the lines of the
wings or the segments cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the oval body, the legs and the antennae can be made out.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a light and a dark background, **Then** the outline stands out on
   both, in every morph.
2. **Given** the mono variant, **When** it is viewed, **Then** no cut-out line divides the silhouette into pieces.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (walking around / antenna search) and the male, the female or the nymph. With nothing
specified, it is the male walking around.

**Why this priority**: Keepers know that the three look different.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "antenna search" behavior, **When** one cycle is watched, **Then** the feet do not move, and the
   antennae sweep outward and inward at different moments.
2. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the motion is
   unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the spines, the claws and the lines blur together. An oval with legs and two feelers
  that goes round the frame must remain.
- With reduced motion (prefers-reduced-motion) it stands in the middle of the frame, head up, the antennae in a V, in
  both behaviors.
- The female and the abdomen of the nymph are a dark brown, not black, with a lighter rim, so that they do not disappear
  on a dark page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the animal from directly above, with a flat oval body.
- **FR-002**: There MUST be six legs, all from the thorax, each with a thigh, a shin with spines, and a foot. The hind
  legs MUST be the longest.
- **FR-003**: There MUST be two thread-like antennae, longer than half the body, carried forward in a V. They MUST move
  with the head.
- **FR-004**: The head MUST be small, clearly narrower than the shield and partly under it, with an eye on each outer front
  corner.
- **FR-005**: In "walking around" it MUST go once round the frame per cycle at an even pace, head first, and stay inside
  the frame. In "antenna search" it MUST stay inside the frame too.
- **FR-006**: A foot on the ground MUST NOT slide, and every leg MUST stay joined to the body at any moment of both
  behaviors. While it walks, the legs of one side MUST NOT touch each other.
- **FR-007**: The legs MUST move in two sets of three, half a step apart: the front and hind leg of one side with the
  middle leg of the other. Each foot MUST be on the ground for more than half of a step.
- **FR-008**: In "antenna search" the feet MUST stay in place, and the two antennae MUST sweep at different times, at
  least three times outward per cycle.
- **FR-009**: Only the male MUST have wings that cover the abdomen. The wings of the female MUST end at the thorax. The
  nymph MUST NOT have wings.
- **FR-010**: The outer edge of the wings of both sexes MUST have a pale stripe near the base. A female without it is
  another species, the Oriental cockroach. Only the male MUST have a pale rim on the shield: one line along each side, open
  in front and behind.
- **FR-011**: The male MUST be orange-brown, the female dark brown, the nymph red-brown in front and dark behind.
- **FR-012**: Mono MUST draw the body, the legs and the antennae in the ink color, and the eyes, the stripes, the veins
  and the segments in the paper color. Lines MUST end inside the outline.
- **FR-013**: The following MUST NOT be drawn: a closed yellow ring on the shield (American cockroach), two dark stripes on the
  shield (German cockroach), climbing on a wall or glass, a sudden dart or a jerk backward, food, dirt, a crowd.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Red runner cockroach spinner**: one of the "spinners" of the spinner core. Its species ID is `red-runner-roach`, its
  group `insects`.
- **Palette**: body (wings or abdomen), shield, legs and antennae, edge, line, stripe, shine, eye.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one round of the frame and fifteen full steps of every leg.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The circle is a stylization: a loading indicator has to come back to where it began.
- The pace is unhurried (six seconds for one round, two and a half steps a second). The trade name says "runner", the Japanese Wikipedia says that it
  moves slowly; the texts say "walks around" and claim no speed.
- The colors are representative colors for the design, by eye from the photographs of the study below. The female is
  drawn lighter than she is.

## Sources

- It walks in an arena and searches ahead with its antennae: "The initial event was the action of the antennae searching
  the space in front of the insect"; the caption of Video S1: "The cockroach entered the static electric field without
  hesitation and climbed over the N-PIP". Matsuda, Y., Nonomura, T. & Toyoda, H. (2021), "Turkestan Cockroaches Avoid
  Entering a Static Electric Field upon Perceiving an Attractive Force Applied to Antennae Inserted into the Field",
  _Insects_ 12, 621, [doi:10.3390/insects12070621](https://doi.org/10.3390/insects12070621) (read)
- How it looks from above: the straight body, the antennae in a V, the hind legs reaching far back, the feet that keep
  their place while the body passes over them; the antennae changing position several times a second while the feet stay:
  Video S1 of the same paper, one female and one male (footage). The outlines, the narrow head with the eyes on its
  corners, the wings, the stripe and the cerci of the two sexes, and the pale rim of the male's shield: its Figure S1 (read)
- Where it lives and that it is established in Japan, the size, the pale mark at the base of the front edge of the wings, the light male with wings that pass the end of the
  abdomen, the glossy dark female with wings that end at the thorax, how she differs from the Oriental cockroach, no
  climbing on smooth walls, active at night, the trade name レッドローチ, slow movement, and the name _Periplaneta
  lateralis_: [Japanese Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%AB%E3%82%AD%E3%82%B9%E3%82%BF%E3%83%B3%E3%82%B4%E3%82%AD%E3%83%96%E3%83%AA)
  (read)
- The slender orange or red male and the broader dark female with the cream stripe along the wings:
  [English Wikipedia](https://en.wikipedia.org/wiki/Shelfordella_lateralis) (read)
- The two-colored nymph, chocolate brown in front and dark brown behind:
  [German Wikipedia](https://de.wikipedia.org/wiki/Schokoschabe) (read)

What could not be confirmed:

- **The order of the legs in this species.** Two sets of three was read about in a relative, _Nauphoeta cinerea_, whose
  feet are on the ground for about 0.7 of a step when it is slow and 0.5 when it is fast: Weihmann, T. et al. (2017),
  _Frontiers in Zoology_ 14, [doi:10.1186/s12983-017-0232-y](https://doi.org/10.1186/s12983-017-0232-y). The walks in the
  film are too short to count steps.
- **The speed and the length of a step.** About a seventh of a body length per step, 0.4 seconds each, is a
  stylization.
- **The number and the timing of the sweeps of the antennae**, the turn of the head and the lean of the body are a
  stylization of what the film shows. It shows two animals, in an experiment.
- **That the male walks like the female**: the film shows the female walking; nothing says that he walks differently.
- **How red the nymph is**: the texts say chocolate brown; UC IPM, seen as an excerpt only, says reddish.
- **The marks on the shield of the American and the German cockroach** (FR-013) are general knowledge, not looked up.
- **The number of spines on a shin** is reduced to two or three.
- **The names in Korean, French and Portuguese** are translations; no field guide or article in these languages was found.
