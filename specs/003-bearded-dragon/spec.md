# Feature Specification: Central bearded dragon spinner

**Feature Branch**: `003-bearded-dragon` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Central bearded dragon / フトアゴヒゲトカゲ (nicknamed "フトアゴ", "Futoago")                                   |
| Scientific name              | _Pogona vitticeps_                                                                                              |
| Classification               | Squamata, Agamidae                                                                                              |
| Distribution                 | Dry woodlands and deserts of inland Australia                                                                   |
| Why chosen                   | A staple of reptile keeping alongside the leopard gecko. Diurnal, comfortable with people, and rich in gestures |

What makes this species distinctive (what the motion and the shape take in):

- **Arm waving**: it stands on three legs, lifts one forelimb and slowly circles it. It does this, for
  example, when it meets an animal stronger than itself, and it is regarded as a signal (submission) that
  shows it means no harm and avoids a fight.
- **Slow bow**: slowly lowering the head is also known as a signal of deference to the other animal (described
  as shown mainly by females toward males).
- **Head bobbing**: males bob the head up and down quickly. It is a dominance display, and in most cases the
  "beard" is inflated and blackened. It is the opposite signal to arm waving.
- **Thermoregulation with the mouth open (gaping)**: when basking has warmed the body, it keeps its mouth open
  and sheds heat by evaporation.
- **"Beard"**: the pouch under the throat (the gular pouch) carries rows of spiny scales. It is normally pale,
  and is inflated and blackened in displays and threats.
- **Rows of spines**: spiny scales also line the back of the lower jaw and the flanks (they look sharp but are
  in fact soft). The head is triangular and wide.
- **Low, wide body**: the body is flat, and the tail is about as long as the head and torso combined.

Do not confuse the meaning of the signals:

- Fast head bobbing and a blackened, inflated "beard" mean "dominance display". They are not drawn together
  with arm waving (submission).
- Opening the mouth wide and inflating the "beard" means "threat". In thermoregulatory gaping the "beard" is
  neither inflated nor blackened.

## Behavior options (`behavior`)

| ID         | Name     | Description                                                                                                                                   | Default |
| ---------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `arm-wave` | Arm wave | Stands on three legs and slowly circles the near-side forelimb twice. After lowering it, slowly lowers the head once (a signal of submission) | ✔       |
| `head-bob` | Head bob | Inflates and blackens the "beard" and bobs the head up and down quickly (a dominance display). The four limbs stay on the ground              |         |
| `gaping`   | Gaping   | Slowly opens the mouth, keeps it open for a while, and closes it (shedding heat). The "beard" stays pale and is not inflated                  |         |

In every behavior, the torso slowly rises and falls with breathing.

## Morph options (`morph`)

These were chosen from the names traded in captivity that are widely used. Only the colors and the pattern
differ; the shape and the motion are the same. Hypo and Zero are heritable traits (both recessive); Red and
Citrus are names for lines whose color has been intensified by selective breeding, not traits caused by a
single gene.

| ID       | Name                  | Appearance                                                                                                               | Default |
| -------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------- |
| `normal` | Normal                | Wild type. A sandy to yellowish-brown body with a slightly darker pattern on the back. The throat and the belly are pale | ✔       |
| `hypo`   | Hypo (hypomelanistic) | Little black pigment (melanin). Bright and pale overall, and the pattern is faint too                                    |         |
| `red`    | Red                   | A red to red-orange body (a color line from selective breeding)                                                          |         |
| `citrus` | Citrus                | A vivid yellow to yellow-orange body (a color line from selective breeding)                                              |         |
| `zero`   | Zero                  | No pattern. The whole body is silvery gray to white                                                                      |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a bearded dragon by its arm wave (Priority: P1)

A person looking at the spinner sees a central bearded dragon from the side, lifting one forelimb and slowly
circling it. The circle traced by the tip of the forelimb becomes the "spin" of the spinner.

**Why this priority**: Arm waving is the gesture that represents this species, and its circular motion
coincides with the job of a spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the forelimb circles, that the other
limbs stay on the ground while it circles, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the near-side forelimb lifts and its
   tip slowly traces a circle.
2. **Given** the forelimb is circling, **When** the other limbs are watched, **Then** the remaining limbs stay
   on the ground and support the body.
3. **Given** the forelimb has finished circling, **When** what follows is watched, **Then** the forelimb is
   lowered to the ground, and the head is slowly lowered and raised again (a bow).
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the forelimb and the head do
   not jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a sandy to yellowish-brown body; in mono it is drawn as a single-color silhouette.
In both, the outline (the spines of the throat (the beard), the spines of the flanks, the triangular head)
identifies it as a central bearded dragon.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the motion of the forelimb are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is sandy to yellowish brown, the
   pattern on the back is a slightly darker color, and the throat is pale (not black).
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   is recognizable on both, and the circling forelimb is recognizable even where it overlaps the torso.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (arm wave / head bob / gaping) and a morph (Normal, Hypo, Red, Citrus, Zero).
With nothing specified, it is the Normal morph doing the arm wave.

**Why this priority**: Keepers want to pick the morph closest to their own animal. The behavior options let
the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "head bob" behavior, **When** one cycle is watched, **Then** the "beard"
   inflates and turns black, and the head bobs up and down quickly (in 2 bursts of 3 bobs each).
2. **Given** a spinner with the "head bob" behavior, **When** the limbs are watched, **Then** the four limbs
   stay on the ground and the forelimb does not circle.
3. **Given** a spinner with the "gaping" behavior, **When** one cycle is watched, **Then** the mouth slowly
   opens, stays open for a while, and closes.
4. **Given** a spinner with the "gaping" behavior, **When** the "beard" is watched, **Then** it stays pale and
   does not inflate. The head does not bob either.
5. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
6. **Given** a spinner with the "Zero" morph, **When** it is viewed, **Then** there is no pattern on the back
   (in mono too, no pattern is cut out).
7. **Given** a spinner with the "Hypo" morph, **When** it is viewed, **Then** the body and the pattern are
   drawn in brighter colors than Normal.

---

### Edge Cases

- At small sizes the spines and the pattern may blur together. The silhouette of a lizard with its head
  raised, and the circling forelimb (or the bobbing head, or the opening mouth), must remain.
- With reduced motion (prefers-reduced-motion), in every behavior, it stops in a pose with the four limbs on
  the ground, the head raised, the mouth closed and the "beard" pale and deflated.
- In mono, the circling forelimb overlaps the front of the torso. It must be distinguishable from the torso,
  for example by edging the outline of the forelimb in the paper (cut-out) color.
- In mono, the blackened "beard" cannot be conveyed by color. The display must be recognizable from the
  "beard" inflating (its shape) and from the motion of the head.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the central bearded dragon as seen directly from the side (head to the
  right).
- **FR-002**: It MUST draw the "beard" lined with spiny scales under the throat, and rows of spines on the
  flanks and behind the lower jaw. The head MUST be drawn as a wide triangle.
- **FR-003**: In the "arm wave" behavior, the near-side forelimb MUST be lifted and circled slowly so that its
  tip traces a circle (signature behavior). 2 turns per cycle.
- **FR-004**: While the forelimb is circling, the other 3 limbs MUST be on the ground.
- **FR-005**: In the "arm wave" behavior, once the circling is finished, the forelimb MUST be lowered to the
  ground and the head MUST be slowly lowered once and raised again.
- **FR-006**: In the "arm wave" behavior, fast head bobbing (quick up-and-down movement of the head) MUST NOT
  be drawn. The throat (the beard) MUST NOT be painted black or inflated (those are signals with the opposite
  meaning).
- **FR-007**: The color default (Normal) MUST be drawn with a sandy to yellowish-brown body, a slightly darker
  pattern on the back and a pale throat.
- **FR-008**: Mono MUST fill the body with a single color and draw the eye, the pattern and the edge of the
  circling forelimb in the paper (cut-out) color.
- **FR-009**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-010**: In the "head bob" behavior, the head MUST bob up and down quickly, and the "beard" MUST be
  inflated and blackened during that time. The four limbs MUST stay on the ground, and the forelimb MUST NOT
  circle (arm waving is a signal with the opposite meaning).
- **FR-011**: In the "gaping" behavior, the mouth MUST open slowly, stay open for at least 30 % of one cycle,
  and then close. The "beard" MUST NOT be inflated or blackened (opening the mouth and inflating the "beard"
  is a threat). The head MUST NOT bob and the forelimb MUST NOT circle.
- **FR-012**: The pose with motion stopped (reduced motion) MUST be, in every behavior, a pose with the four
  limbs on the ground, the mouth closed and the "beard" pale and deflated.
- **FR-013**: The "beard" MUST be drawn as a pouch under the throat. Even when inflated, it MUST NOT become a
  frill that spreads around the neck (a shape like the frill of a frilled lizard).
- **FR-014**: The "Zero" morph MUST NOT draw the pattern on the back (in mono too, the pattern MUST NOT be cut
  out).
- **FR-015**: The "Hypo" morph MUST draw the body and the pattern in brighter colors than Normal (it has
  little black pigment).
- **FR-016**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.
- **FR-017**: The tail MUST be drawn about as long as the head and torso combined (from the hips to the tail
  tip is at least 0.85 times the length from the hips to the tip of the snout) and tapering toward the tip.
  The tail MUST NOT be shortened to fit the frame (if it does not fit, draw the head and the torso smaller).

### Key Entities

- **Central bearded dragon spinner**: one of the "spinners" of the spinner core. Its species ID is
  `bearded-dragon`.
- **Palette**: body (sandy to yellowish brown), pattern on the back and edges of overlapping parts (a slightly
  darker color), throat (pale), blackened "beard" (near black), eye (dark), inside of the mouth (yellow).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains 2 turns of the forelimb's circular motion and 1 slow
  bow.
- **SC-002**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-003**: The artwork and the motion of the "arm wave" and "gaping" behaviors contain no fast head
  bobbing, no black throat and no inflated throat.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background, and the
  circling forelimb can be told apart from the torso.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 5 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.

## Assumptions

- The default palette is based on a sandy individual close to the wild type.
- Besides Normal, four morphs whose trade names are widely used were chosen. Combination morphs, traits that
  change the shape of the scales (Leatherback, Silkback), a trait that changes the quality of the scales
  (Translucent) and another patternless trait (Witblits) are out of scope. The colors are representative
  colors for the design, not a reproduction of individual variation.
- The clear nails regarded as a feature of Hypo are not drawn differently in the design (the toes are thin
  lines in the same color as the body).
- The head and the "beard" are drawn larger than in reality relative to the torso, so that they can be
  recognized at small sizes (an exaggeration for the design). The length of the tail is not exaggerated
  (FR-017).
- The color of the blackened "beard" is the same in every morph (how black it really gets in Hypo and Zero has
  not been verified).
- The speed, the number of turns and the direction of the arm wave, the number of head bobs and the time the
  mouth stays open are a stylization for the design, not a reproduction of the real thing.
- Head bobbing is described as mainly a male behavior and the slow bow as mainly a female behavior. The design
  does not distinguish the sexes.
- The receiver of the signal (another individual) and the basking spot (a rock, a branch) are not drawn.

## Sources

- Arm waving (standing on three legs and slowly circling a forelimb; a signal of submission that defuses
  confrontation), fast head bobbing (a male dominance display, accompanied by a blackened, inflated "beard")
  and the slow bow (submission shown by females to males):
  [Central Bearded Dragon — Australian Museum](https://australian.museum/learn/animals/reptiles/central-bearded-dragon/),
  [Pogona vitticeps — Animal Diversity Web](https://animaldiversity.org/accounts/Pogona_vitticeps/)
- Thermoregulation with the mouth open: Australian Museum (same page as above; it says this is thought to cool
  the blood passing through the head) and Tattersall, G. J. & Gerlach, R. M. (2005) "Hypoxia progressively
  lowers thermal gaping thresholds in bearded dragons, _Pogona vitticeps_." _Journal of Experimental Biology_
  208(17), 3321–3330. [doi:10.1242/jeb.01773](https://doi.org/10.1242/jeb.01773) (bibliographic details
  confirmed with Crossref. The abstract was read on Europe PMC: opening the mouth at high temperature is
  thought to promote evaporation, and the temperature at which the animals spend half of the time with the
  mouth open is 36.9 °C at normal oxygen levels. The full text could not be read. The publisher's page
  sometimes refuses automated retrieval)
- In a threat, it opens the mouth wide and inflates the "beard": Australian Museum (same page as above). The
  lining of the mouth is yellow:
  [Central bearded dragon — Wikipedia](https://en.wikipedia.org/wiki/Central_bearded_dragon) (a statement
  citing Witten 1993, _Fauna of Australia_ 2A. The original was not checked)
- Morphology (wide triangular head, spines of the throat pouch, spines behind the lower jaw and on the flanks,
  low and wide body, tail length, body color): Australian Museum, Animal Diversity Web (same pages as above)
- Blackening of the "beard" and changes in body color: Australian Museum (same page as above), Wikipedia (same
  page as above)
- The classic description of social behavior in the bearded dragon genus: Brattstrom, B. H. (1971) "Social and
  Thermoregulatory Behavior of the Bearded Dragon, _Amphibolurus barbatus_." _Copeia_ 1971(3), 484–497.
  [doi:10.2307/1442446](https://doi.org/10.2307/1442446) (the title, journal, author, volume and issue, and
  first page were confirmed with Crossref. The last page is not in Crossref and is unconfirmed. The full text
  could not be read; the species name in the title follows the classification of the time, and whether it
  deals with individuals of _Pogona vitticeps_ is unconfirmed. It is not used as the basis for any statement
  in this spec)
- Morphs (Normal is the wild-type appearance; Hypo has little melanin, is bright in color and is recessive;
  Zero has no pattern, is pale and is recessive; Red and Citrus are color lines from selective breeding, not
  genetic "morphs"):
  [Bearded Dragon Colors and Morphs — PetSmart](https://www.petsmart.com/learning-center/reptile-care/beardie-morphs),
  [Bearded Dragon Morphs — Reptile Supply](https://reptilesupply.com/blogs/bearded-dragons/bearded-dragon-morphs),
  [Bearded Dragon Morphs & Colors — Reptile.Guide](https://reptile.guide/bearded-dragon-morphs) (all are
  explainers from retailers or for keepers. Not confirmed in the primary genetics literature. The color of
  Zero varies by source: silver, gray, white. Reptile.Guide sometimes returns 403 to automated retrieval
  (curl). It opens in a browser)
- The color of Citrus (a vivid yellow to yellow-orange line made by selecting over many generations. No gene
  has been reported):
  [Citrus Bearded Dragon — creatures.com](https://creatures.com/species/bearded-dragon/citrus) (an explainer
  for keepers. The name has no fixed standard, and the shade differs from breeder to breeder. Reptile.Guide
  also lists "Citrus" as a name for red and orange shades. The design draws it in yellow)
- Could not be verified: the direction in which the forelimb circles in the arm wave, and how black the
  "beard" gets in Hypo and Zero individuals. Both are recorded in Assumptions as stylizations for the design.
