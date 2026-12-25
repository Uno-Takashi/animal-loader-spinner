# Feature Specification: Leopard gecko spinner

**Feature Branch**: `002-leopard-gecko` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| English name / Japanese name | Leopard gecko / ヒョウモントカゲモドキ (nicknamed "レオパ", "Leopa")                           |
| Scientific name              | _Eublepharis macularius_                                                                       |
| Classification               | Squamata, Eublepharidae                                                                        |
| Distribution                 | Dry rocky areas and grasslands of Afghanistan, Pakistan, northwestern India and nearby regions |
| Why chosen                   | A staple of reptile keeping in Japan and one of the most widely loved lizards                  |

What makes this species distinctive (what the motion and the shape take in):

- **Waves its tail**: when approaching prey, it raises its tail and waves it slowly, then rattles the tip
  rapidly just before it pounces.
- **Blinks**: most geckos have no eyelids, but the family Eublepharidae has movable eyelids (the origin of
  "トカゲモドキ", "lizard look-alike", in the Japanese name).
- **Thick tail**: it stores nutrients (fat) in the tail. In a healthy animal the base of the tail is about as
  thick as the torso.
- **Toes that do not climb walls**: the toes are slender and have claws. It has no adhesive toe pads
  (lamellae, the folds under the toes used for sticking to walls).
- **Leopard spots**: adults have black spots scattered over a yellow ground.

## Behavior options (`behavior`)

| ID             | Name         | Description                                                                                             | Default |
| -------------- | ------------ | ------------------------------------------------------------------------------------------------------- | ------- |
| `tail-wave`    | Tail wave    | Waves the tail slowly, as when stalking prey, and rattles the tail tip rapidly at the end of the cycle  | ✔       |
| `tongue-flick` | Tongue flick | Flicks the tongue in and out to sample the scents around it. The tail sways gently (no wave, no rattle) |         |

In either behavior, it blinks once per cycle. The blink is drawn as the eye itself narrowing from both sides
to a line and widening again, so nothing of the dark eye is left while it is closed (FR-006, FR-017, FR-018).

## Morph options (`morph`)

These were chosen from the morphs fixed in captive breeding whose trade names are widely used. Only the colors
and the pattern differ; the shape and the motion are the same.

| ID            | Name                 | Appearance                                                                                 | Default |
| ------------- | -------------------- | ------------------------------------------------------------------------------------------ | ------- |
| `normal`      | Normal (High Yellow) | Black spots on a yellow ground. The tail has black bands on a whitish ground               | ✔       |
| `albino`      | Albino               | Produces no black pigment (melanin). Brown spots on a pale orange ground, and reddish eyes |         |
| `mack-snow`   | Mack Snow            | The yellow is gone: black spots on a whitish ground                                        |         |
| `blizzard`    | Blizzard             | No pattern. The whole body is a pale grayish color, and the eyes are black                 |         |
| `tangerine`   | Tangerine            | Strongly orange. The tail is orange too (carrot tail)                                      |         |
| `black-night` | Black Night          | Heavy black pigment; the whole body is close to black                                      |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a leopard gecko by its tail motion and blink (Priority: P1)

A person looking at the spinner sees a leopard gecko from directly above, slowly waving its tail and blinking
now and then. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The tail wave and the blink are the behaviors that tell this species apart from other
geckos, and they are the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the wave travels along the tail from
base to tip, that there is one blink, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tail keeps waving slowly from
   side to side, with the wave traveling from base to tip.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the eyelids of both eyes close and
   open once (a blink): each eye narrows from both sides to a line that runs along the head, and widens again.
3. **Given** a spinner on screen, **When** the end of the cycle is watched, **Then** the tail tip rattles for
   a short moment.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the tail and the body do not
   jump at the seam.
5. **Given** a spinner on screen, **When** it is stopped at the moment the eyes are closed, **Then** nothing in
   the color of the eye is visible on or around the eye (no rim, no crescent, no hairline), and the only mark
   left is a soft line in a shade of the body color where the lids meet.
6. **Given** a spinner on screen, **When** it is stopped just before and just after the closed moment, **Then**
   the dark part of each eye is one narrow shape in the middle of the eye, not two crescents either side of a
   cover.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a yellow ground and black spots; in mono it is drawn as a single-color silhouette
with the spots and the eyes cut out. In both, the outline (thick tail, wide head, slender toes) identifies it
as a leopard gecko.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline, the tail motion and the blink are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is yellow, the spots are a dark
   near-black color, and the tail has dark bands on a whitish ground.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the tail wave and the blink can be seen.
3. **Given** the mono variant, **When** it is stopped at the moment the eyes are closed, **Then** the cut-out
   eyes are gone completely and no line is drawn in their place (the head is plain silhouette for that
   moment).

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (tail wave / tongue flick) and a morph (Normal, Albino, Mack Snow, Blizzard,
Tangerine, Black Night). With nothing specified, it is the Normal morph doing the tail wave.

**Why this priority**: Keepers want to pick the morph closest to their own animal. The behavior options let
the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tongue flick" behavior, **When** one cycle is watched, **Then** the tongue
   comes out briefly and goes back in twice, and the tail sways gently.
2. **Given** a spinner with the "tongue flick" behavior, **When** the tail is watched, **Then** the tail does
   not wave and the tail tip does not rattle.
3. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
4. **Given** a spinner with the "Blizzard" morph, **When** it is viewed, **Then** there are no spots and no
   tail bands (in mono too, no spots are cut out).
5. **Given** a spinner with the "Albino" morph, **When** it is viewed, **Then** no near-black color is used
   anywhere.
6. **Given** a spinner with any morph, **When** it is stopped at the moment the eyes are closed, **Then** the
   line where the lids meet is not black: it is a darker shade of that morph's body color, and in "Black Night"
   (whose body is already close to black) a lighter one.

---

### Edge Cases

- At small sizes (around 16 pixels) the spots and the toes may blur together. The silhouette of a lizard with
  a thick tail, and the tail motion, must remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with the tail straight and the eyes open.
- Even with a higher speed multiplier, the blink must not look like "eyes kept shut" (the closed time is a
  very small part of the cycle).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the leopard gecko as seen from directly above (head at the top).
- **FR-002**: The tail MUST be about as thick as the torso at its base and taper toward the tip.
- **FR-003**: The head MUST be wider than the neck and have an eye on each side.
- **FR-004**: The toes of the four limbs MUST be drawn slender. The toe tips MUST NOT be spread into fans or
  suction-cup shapes (it has no adhesive toe pads).
- **FR-005**: In the "tail wave" behavior, the tail MUST keep waving from side to side, with the wave
  traveling from base to tip (signature behavior).
- **FR-006**: In every behavior, the eyelids of both eyes MUST close and open once per cycle (signature
  behavior). The closing MUST be drawn as the visible eye narrowing from both sides to a line that runs along
  the head (front to back) and the opening as the reverse. The eyelid MUST NOT be drawn as a patch that grows
  from the middle of the eye and leaves the eye showing either side of it.
- **FR-007**: In the "tail wave" behavior, the tail tip MUST rattle for a short moment near the end of the
  cycle.
- **FR-008**: It MUST NOT be shown clinging to a wall or a ceiling (a shadow, an upside-down pose and the
  like).
- **FR-009**: The color default (Normal) MUST be drawn with dark spots on a yellow ground (head and torso) and
  dark bands on a whitish ground (tail).
- **FR-010**: Mono MUST fill the body with a single color and draw the spots, the tail bands and the eyes in
  the paper (cut-out) color.
- **FR-011**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-012**: In the "tongue flick" behavior, the tongue MUST come out briefly and go back in twice per cycle.
  The tongue MUST NOT stay out. The tail MUST sway gently and MUST NOT wave or rattle at the tip (waving the
  tail is a behavior for stalking prey).
- **FR-013**: In the "tail wave" behavior, the tongue MUST NOT come out.
- **FR-014**: The "Blizzard" morph MUST NOT draw the spots or the tail bands (in mono too, the spots MUST NOT
  be cut out).
- **FR-015**: The "Albino" morph MUST NOT use near-black colors (it produces no black pigment). The eyes MUST
  be drawn in a reddish color.
- **FR-016**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.
- **FR-017**: While the eyes are closed, nothing in the color of the eye MUST be visible on or around the eye,
  in every morph, in color and in mono, and at every size (no rim or halo from antialiasing either). The
  closed eye MUST NOT be drawn as a cover placed on top of an eye that is still there underneath.
- **FR-018**: The line where the closed lids meet MUST be drawn in a shade of the body color (darker than the
  body; lighter in "Black Night"). It MUST NOT be black or near black, and MUST NOT use the color of the spots
  or of the eye. In mono it MUST NOT be drawn (a closed eye is plain silhouette).

### Key Entities

- **Leopard gecko spinner**: one of the "spinners" of the spinner core. Its species ID is `leopard-gecko`.
- **Palette**: body (yellow), spots (dark), tail ground (whitish), eyes (dark), tongue (pink), lid line (a
  shade of the body).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle contains the tail wave (without a break), one blink and one tail-tip rattle.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no adhesive toe pads and nothing that shows it clinging to a wall.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 2 behaviors × 6 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.
- **SC-007**: In a still taken at the moment the eyes are closed, at the display size and enlarged, no pixel
  around either eye is darker than the lid line, in all 6 morphs; in mono there is no mark at all where the
  eyes were.

## Assumptions

- The default palette is based on an adult of the widely traded "Normal (High Yellow)". The banded pattern of
  juveniles is out of scope.
- Five single morphs were chosen. Combination morphs (combos), eye mutations (Eclipse and others) and the
  different albino strains (Tremper, Bell, Rainwater) are out of scope. The colors are representative colors
  for the design, not a reproduction of individual variation.
- The frequency and speed of the tongue flicks are a stylization for the design, not a reproduction of the
  real thing.
- The frequency and speed of the tail waving are a stylization for the design, not a reproduction of the real
  thing.
- Prey (crickets and the like) is not drawn.
- How the blink is drawn is a stylization for the design: the eye narrows evenly from both sides, and the
  closing is a little quicker than the opening. That the eyelids are movable is sourced (below); how far each
  of the two lids travels and how long a real blink lasts were not researched, and the drawing makes no claim
  about them.
- The line where the closed lids meet, and its color, are a drawing device (a shade of each morph's body
  color chosen for the design), not a reproduction of the color of a real eyelid.

## Sources

- Movable eyelids, the absence of adhesive toe pads, fat storage in the tail:
  [Leopard gecko — Wikipedia](https://en.wikipedia.org/wiki/Leopard_gecko),
  [Eublepharidae — Wikipedia](https://en.wikipedia.org/wiki/Eublepharidae)
- Raising the tail and waving and rattling it when approaching prey:
  [Leopard Gecko — San Diego Zoo](https://animals.sandiegozoo.org/animals/leopard-gecko) (a zoo's explainer;
  not confirmed in the primary ethology literature)
- Flicking the tongue in and out to sample chemicals (scents): Cooper, W. E. Jr. (1995) "Prey Chemical
  Discrimination and Foraging Mode in Gekkonoid Lizards." _Herpetological Monographs_ 9, 120–129.
  [doi:10.2307/1467000](https://doi.org/10.2307/1467000) (bibliographic details confirmed with Crossref. The
  full text could not be read, and whether the leopard gecko is among the species covered is unconfirmed.
  Cited as a finding about lizards of the infraorder Gekkota in general)
- Morphs (Albino produces no melanin; Mack Snow is white and black; Blizzard has no pattern, is gray and has
  black eyes; Black Night is melanistic):
  [Leopard Gecko Genetics Unmasked — Reptiles Magazine](https://reptilesmagazine.com/leopard-gecko-genetics-unmasked/),
  [Types of Leopard Geckos — PetMD](https://www.petmd.com/reptile/types-leopard-geckos) (explainers for
  keepers; they do not cover the details of the genetics)
