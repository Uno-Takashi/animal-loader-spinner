# Feature Specification: Green iguana spinner

**Feature Branch**: `013-green-iguana` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Green iguana / グリーンイグアナ (often just "イグアナ", "iguana")                                                                                                                                                     |
| Scientific name              | _Iguana iguana_                                                                                                                                                                                                       |
| Classification               | Squamata, Iguanidae                                                                                                                                                                                                   |
| Distribution                 | Central and South America, from Mexico to Brazil and Paraguay, and islands of the West Indies. It lives in trees near water (in Japan it is an introduced species that may already be established on Ishigaki Island) |
| Why chosen                   | The best-known large lizard; juveniles have long been sold as pets. The spines on its back and the flap under its throat make it recognizable from the outline alone                                                  |

What makes this species distinctive (what the motion and the shape take in):

- **Head bobbing**: it spreads the flap under its throat (the dewlap) and bobs its head up and down. A male
  repeats this from an exposed perch to advertise his territory, and uses the same signals in courtship (head
  bobbing, extending and retracting the dewlap).
- **Lashing the tail in defense**: when cornered it extends the dewlap, stiffens and puffs up its body, and
  lashes with its whip-like tail.
- **Basking on a branch**: it warms itself in the sun on tree limbs that overhang water. The dewlap may be
  extended while it basks; extended, it takes up and gives off heat.
- **Dewlap**: a large fold of skin hanging from the chin to the chest. It hangs there at all times and is
  spread wide for display, for defense and for taking up heat.
- **Dorsal crest**: a single row of spine-like scales from the back of the neck along the back to the base of
  the tail. The spines on the neck are the longest.
- **Large scale on the cheek**: one large round scale (the subtympanic plate) below the eardrum.
- **Long tail**: the tail makes up much of the total length. It tapers toward the tip and carries wide black
  bands.
- **Arboreal**: it is usually found on branches, often over water.

Do not get the meaning of the signals wrong:

- Head bobbing is a display (territory, courtship). Lashing the tail is defense. Basking is neither: the
  animal stays still. They are not mixed within one behavior.
- The dewlap is one fold hanging along the midline of the throat. It is not a frill that opens around the neck
  (frilled lizard) and not a "beard" that puffs out and turns black (bearded dragon).

## Behavior options (`behavior`)

| ID          | Name      | Description                                                                                                                                                                                                  | Default |
| ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `head-bob`  | Head bob  | On the branch, it fans out the dewlap and bobs its head up and down (one large bob followed by several small ones). When the bobbing ends, the dewlap folds back. The tail does not move                     | ✔       |
| `tail-whip` | Tail whip | Keeping the dewlap extended and its body raised, it lifts the hanging tail and lashes it quickly like a whip, twice. The head does not bob                                                                   |         |
| `bask`      | Basking   | It stays still on the branch in the sun. The dewlap opens slowly, is held open and folds back slowly, and the body rises and falls with slow, deep breaths. The head does not bob and the tail does not move |         |

In every behavior, the torso moves slowly with its breathing.

## Morph options (`morph`)

These were chosen from the color varieties bred in captivity whose trade names are in common use. Only the
colors differ; the shape and the motion are the same.

| ID       | Name            | Appearance                                                                                   | Default |
| -------- | --------------- | -------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (Green)  | The wild type. A green body and a tail with black bands                                      | ✔       |
| `red`    | Red             | The body, the head and the tail are red to red-orange                                        |         |
| `blue`   | Blue (Axanthic) | Lacks yellow pigment: the green is gone, leaving blue to turquoise                           |         |
| `albino` | Albino          | Lacks black pigment (melanin). A yellow body, tail bands that are not dark, and reddish eyes |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an iguana by its head bob and dewlap (Priority: P1)

A person looking at the spinner sees a green iguana on a branch from directly side-on, fanning out the dewlap
under its throat and bobbing its head up and down. The motion repeats without a break and conveys that
something is loading.

**Why this priority**: Head bobbing with the dewlap extended is the center of this species' signaling, and it
is the moment when the outline of the dorsal crest and the dewlap stands out most.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the dewlap fans out, that the head
bobs up and down, that the dewlap folds back when the bobbing ends, and that the pose does not jump at the
seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the dewlap fans out downward, and
   the head bobs up and down once widely and then several times in small bobs.
2. **Given** the head has finished bobbing, **When** the rest of the cycle is watched, **Then** the dewlap
   returns to its hanging size and the head returns to its original height.
3. **Given** the head is bobbing, **When** the tail and the limbs are watched, **Then** the tail hangs still
   and the limbs keep gripping the branch.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the head and the dewlap do
   not jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a green body and a tail with dark bands; in mono it is drawn as a single-color
silhouette with the eye, the rim of the cheek scale and the tail bands cut out. In both, the outline (the spines on the
back, the dewlap under the throat, the long tail) identifies it as a green iguana.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the head motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is green, the dewlap is a slightly
   lighter yellow-green, the tail bands are dark, and the cheek scale is a lighter disc with a pale rim.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   (the spines on the back, the dewlap, the tail) stands out from the background on both, and the head motion
   can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (head bob / tail whip / basking) and a morph (Normal, Red, Blue, Albino). With
nothing specified, it is the Normal morph doing the head bob.

**Why this priority**: Keepers want to pick the color closest to their own animal. The behavior options let
the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tail whip" behavior, **When** one cycle is watched, **Then** the hanging tail
   is lifted, lashes quickly and returns. This happens twice.
2. **Given** a spinner with the "tail whip" behavior, **When** the head and the dewlap are watched, **Then**
   the dewlap stays extended and the head does not bob.
3. **Given** a spinner with the "tail whip" behavior, **When** the torso is watched, **Then** the torso looks
   taller for as long as the behavior lasts.
4. **Given** a spinner with the "basking" behavior, **When** one cycle is watched, **Then** the dewlap opens
   slowly, stays open for a while and folds back slowly, and the torso rises and falls with slow breaths.
5. **Given** a spinner with the "basking" behavior, **When** the head and the tail are watched, **Then** the
   head does not bob and the tail does not move.
6. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
7. **Given** a spinner with the "Blue" morph, **When** it is viewed, **Then** no green or yellow is used on
   the body or the dewlap.
8. **Given** a spinner with the "Albino" morph, **When** it is viewed, **Then** no near-black color is used
   anywhere, and the eye is drawn in a reddish color.

---

### Edge Cases

- At small sizes (around 16 pixels) the tail bands, the cheek scale and the individual spines may blur
  together (the crest may merge into a ragged edge along the back). The silhouette of a lizard sitting up on a
  branch with a flap under its throat and a long hanging tail, and the motion of the head (or the tail, or the
  dewlap), must remain.
- With reduced motion (prefers-reduced-motion), every behavior stops in the same pose: the limbs grip the
  branch, the head is up, the dewlap hangs (not fully spread) and the tail hangs off the branch.
- In mono the dewlap, the neck and the torso are the same color and join. The display must still be readable
  from the dewlap spreading (its shape).
- Neither the lashing tail nor the bobbing head may leave the frame at any moment.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the green iguana on a branch as seen from directly side-on (head on the
  right).
- **FR-002**: A row of spine-like scales (the dorsal crest) MUST be drawn from the back of the neck along the
  back to the base of the tail. The spines on the neck MUST be longer than the spines on the back.
- **FR-003**: A dewlap hanging from the chin to the chest MUST be drawn under the throat. Its hanging shape
  MUST be visible when nothing is moving, too.
- **FR-004**: One large round scale MUST be drawn on the cheek (below and behind the eye, at the angle of the
  jaw).
- **FR-005**: The tail MUST be longer than the head and torso together, taper toward the tip and carry a
  series of dark bands.
- **FR-006**: In the "head bob" behavior, the dewlap MUST fan out and then the head MUST bob up and down
  (signature behavior): one large bob followed by at least three small ones. When the bobbing ends, the
  dewlap and the head MUST return to where they were.
- **FR-007**: In the "head bob" behavior, the tail MUST NOT be lashed (lashing the tail is a defensive
  behavior).
- **FR-008**: In the "tail whip" behavior, the hanging tail MUST be lifted, lashed quickly and returned, twice
  per cycle. The time spent not lashing MUST be longer than the time spent lashing.
- **FR-009**: In the "tail whip" behavior, the dewlap MUST stay extended and the torso MUST look taller. The
  head MUST NOT bob up and down (so that it cannot be mistaken for the head-bob display).
- **FR-010**: In the "basking" behavior, the animal MUST stay still on the branch: the dewlap MUST open
  slowly, be held open and fold back slowly, once per cycle, and the torso MUST breathe more slowly and more
  deeply than in the other behaviors. The head MUST NOT bob and the tail MUST NOT move.
- **FR-011**: The following MUST NOT be drawn.
  - A horn on the snout (a feature of the rhinoceros iguana and others. The small bumps that some populations
    of this species have are not drawn either).
  - A frill that opens around the neck, or a throat that puffs out and turns black (signals of other species).
  - A tail coiled around something (the tail is not prehensile; no spiral), or a broken or regrown tail.
  - Toe tips spread into pads (the toes are long and slender and end in claws).
  - A body color that changes as a signal (it does not signal with color the way a chameleon does), including
    the darker skin of a cold animal.
  - A tongue shot out, or an open mouth.
  - The sun, water, or the animal the signal is aimed at.
- **FR-012**: The color default (Normal) MUST be drawn with a green body, a slightly lighter yellow-green
  dewlap, dark tail bands and a cheek scale that is lighter than the body and has a pale rim.
- **FR-013**: Mono MUST fill the body, the dewlap and the branch with a single color and draw the eye, the
  rim of the cheek scale and the tail bands in the paper (cut-out) color. The cheek scale MUST NOT be a
  filled cut-out (it would read as a second, larger eye).
- **FR-014**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-015**: The "Blue" morph MUST NOT use green or yellow on the body or the dewlap (it lacks yellow
  pigment).
- **FR-016**: The "Albino" morph MUST NOT use near-black colors (it lacks black pigment). The eye MUST be
  drawn in a reddish color.
- **FR-017**: A morph MUST change only the colors, and MUST NOT change the shape or the motion. When adding a
  morph that is not in the table above, confirm that it really exists and write it into the spec.

### Key Entities

- **Green iguana spinner**: one of the "spinners" of the spinner core. Its species ID is `green-iguana`.
- **Palette**: body (green), dewlap (yellow-green), tail bands (dark), rim of the cheek scale (pale), eye (dark), branch
  (brown).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "head bob" behavior contains, in order: the dewlap fanning out, the head
  bobbing once widely and at least three times in small bobs, and the dewlap folding back.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains none of the things listed in FR-011.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 4 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors.

## Assumptions

- The shape is based on an adult male, in which the dewlap and the crest are well developed (both are smaller
  in females and juveniles).
- The real tail makes up much of the animal's total length; to fit the frame it is drawn only a little longer
  than the head and torso, and it hangs off the branch to gain length.
- The tail is assumed to lash sideways (horizontally). Because the design is a side-on view, a tail swung
  toward the viewer is shown as "lifted and looking shorter".
- The number and speed of the head bobs (one large, four small), and the number and speed of the tail lashes,
  are a stylization for the design, not a reproduction of the real thing.
- A cornered iguana also bobs its head, opens its mouth and hisses, and bites. The "tail whip" behavior leaves
  these out.
- The sources say that iguanas bask on limbs over water and that the dewlap can be extended while basking;
  they do not describe a basking posture. The basking behavior therefore keeps the pose of the artwork, and
  the timing of the dewlap (slow to open, held, slow to fold) and of the breathing is a stylization. Closed
  eyes and dangling limbs are not drawn because no source for them was found.
- The orange of breeding males, the regional differences in body color (red in western Costa Rica, bluish in
  Peru, and so on) and the pattern of juveniles are out of scope. The morphs are treated as color varieties
  bred in captivity.
- Three single morphs were chosen besides the wild type. The different albino strains (T+, T−),
  hypomelanistic animals and combinations (Snow / Blizzard and others) are out of scope. The colors are
  representative colors for the design, not a reproduction of individual variation.
- The parietal eye, the eardrum and the small spines along the front edge of the dewlap are not drawn
  (omitted).

## Sources

- The dewlap helps regulate body temperature and is used in courtship and territorial displays; a cornered
  iguana extends the dewlap, stiffens and puffs up its body, hisses and bobs its head, and if the threat
  persists it lashes with its tail; the row of spines along the back and the tail; the large round scale (the
  subtympanic plate); the tail making up much of the total length; diurnal and arboreal, often near water;
  small horns on the snout in some populations; regional differences in body color:
  [Green iguana — Wikipedia](https://en.wikipedia.org/wiki/Green_iguana)
- Males become territorial in the breeding season and show head bobbing and dewlap extension; courtship
  includes head bobbing and extending and retracting the dewlap; the pendulous dewlap, which "serves in heat
  absorption and dissipation when it is extended"; the dorsal crest running from the middle of the neck to
  the base of the tail; the large rounded scale below the eardrum; basking on tree limbs that overhang water,
  to raise the body temperature and aid digestion; tail whipping when caught; darker skin while the body is
  cold: [Iguana iguana — Animal Diversity Web](https://animaldiversity.org/accounts/Iguana_iguana/)
- Males advertise a territory from exposed places in trees with head bobbing and displays of the dewlap:
  Naish, D. (2012)
  [Amazing social life of the Green iguana — Scientific American (Tetrapod Zoology)](https://www.scientificamerican.com/blog/tetrapod-zoology/amazing-social-life-of-green-iguana/)
- The form and the context of the head bob: Dugan, B. (1982) "A field study of the headbob displays of male
  green iguanas (_Iguana iguana_): Variation in form and context." _Animal Behaviour_ 30, 327–338.
  [doi:10.1016/S0003-3472(82)80043-2](<https://doi.org/10.1016/S0003-3472(82)80043-2>); Phillips, J. A. (1995)
  "Does cadence of _Iguana iguana_ displays facilitate individual recognition?" _Behavioral Ecology and
  Sociobiology_ 37, 337–342. [doi:10.1007/BF00174138](https://doi.org/10.1007/BF00174138) (bibliographic
  details of both confirmed with Crossref. The full texts could not be read; the pattern "one large bob
  followed by several small ones" was not confirmed in them)
- Defensive behavior: Greene, H. W., Burghardt, G. M., Dugan, B. A. & Rand, A. S. (1978) "Predation and the
  Defensive Behavior of Green Iguanas (Reptilia, Lacertilia, Iguanidae)." _Journal of Herpetology_ 12, 169.
  [doi:10.2307/1563404](https://doi.org/10.2307/1563404) (bibliographic details confirmed with Crossref. The
  full text could not be read)
- The tail with wide black bands; the dewlap "can be extended when an individual is basking"; puffing up the
  body, bobbing the head and whipping the tail in fights:
  [Green Iguana — Mexican Terrestrial Life](https://mexican-terrestrial-life.org/green-iguana/) (an explainer
  for the general public)
- The Japanese name; the classification and the distribution; the crest and the dewlap; the large round scale
  below the ear opening; staying on branches over water; lashing the tail at an attacker; possible
  establishment on Ishigaki Island; trade as a pet (mostly juveniles):
  [グリーンイグアナ — Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AA%E3%83%BC%E3%83%B3%E3%82%A4%E3%82%B0%E3%82%A2%E3%83%8A)
- Morphs (red, blue and yellow color varieties refined over captive-bred generations):
  [Herp Queries: Green Iguana Morphs — Reptiles Magazine](https://reptilesmagazine.com/herp-queries-green-iguana-morphs/).
  The appearance of Red (red on the body, head and tail), Blue (Axanthic; bright blue or turquoise) and Albino
  (a yellow body; eyes pink or light brown):
  [Iguana Pet Types and Types Of Green Iguanas (Morphs) — Lizards101](https://www.lizards101.com/iguana-pet-types-and-types-of-green-iguanas/)
  (explainers for keepers; the genetics were not confirmed in the primary literature)
- Not confirmed: no source was found that states the direction of the tail lash (sideways). No source was
  found that describes a basking posture (closed eyes, dangling limbs), or how long the dewlap stays extended
  while basking. The inheritance of the morphs (whether they are recessive) was not confirmed. The size of the
  trade in Japan was not confirmed.
