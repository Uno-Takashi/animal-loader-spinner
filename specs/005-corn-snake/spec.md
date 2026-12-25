# Feature Specification: Corn snake spinner

**Feature Branch**: `005-corn-snake` (the name of the spec directory; the git branch is cut following GitHub Flow)

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。"
(Spinners themed on reptiles that are popular in Japan. Capture their characteristic behavior and ecology
accurately. Color and mono. One spec per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| English name / Japanese name | Corn snake / コーンスネーク（アカダイショウ）                                       |
| Scientific name              | _Pantherophis guttatus_                                                             |
| Classification               | Squamata, Colubridae                                                                |
| Distribution                 | Pine forests, hardwood forests, wetlands and farmland of southeastern North America |
| Why chosen                   | The classic pet snake. Docile, hardy and non-venomous. Many color variants (morphs) |

What makes this species distinctive (what goes into the motion and the look):

- **Lateral undulation**: The most common way snakes move. The body bends from side to side and the bends
  travel from head to tail. On the ground, every part of the body follows almost exactly the path the head
  took (the body does not slip sideways).
- **Tongue flicking**: It flicks its forked tongue in and out to collect scent particles from the air and the
  ground and carry them to an organ in the mouth (Jacobson's organ). Because the tip is split in two, it can
  tell the difference in scent strength between left and right.
- **Tail-vibrating threat display**: When cornered, it holds its body in an S shape and thrusts its head at
  the opponent while rapidly vibrating the tip of its tail. When the tail hits leaf litter, it makes a buzzing
  sound. It has no sound-producing organ (rattle) like a rattlesnake's. It is not an aggressive snake;
  striking is a last resort for self-defense.
- **Saddle-shaped blotches**: Reddish-brown blotches outlined in black line the back on an orange ground. A
  spearhead-shaped mark runs from the head onto the neck.
- **No eyelids**: The eyes are covered by transparent scales and do not blink. The pupils are round.

## Behavior options (`behavior`)

| ID            | Name        | What it does                                                                                                                                                                                       | Default |
| ------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `slither`     | Slither     | Keeps circling a loop that winds left and right, by lateral undulation. Every part of the body follows the path the head took. The forked tongue flicks in and out twice per cycle                 | ✔       |
| `tail-rattle` | Tail rattle | As if cornered, it holds its body in an S shape in place and keeps rapidly vibrating the tip of its tail. Once per cycle, the head makes a short strike forward and returns (no travel, no tongue) |         |

"Slither" is locomotion and "Tail rattle" is self-defense; they mean different things. They are not mixed
within one behavior. It does not blink in either behavior.

## Morph options (`morph`)

From the color variants fixed in captivity, we chose single-gene morphs that stand on their own and whose
trade names are widely used. Only the colors differ; the shape, the blotch layout and the motion are the same.

| ID              | Name                 | Appearance                                                                                                                                                                                | Default |
| --------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`        | Normal               | Reddish-brown blotches outlined in black on an orange ground                                                                                                                              | ✔       |
| `amelanistic`   | Amelanistic (albino) | Produces no black pigment (melanin). Red blotches on a bright orange ground. The blotch borders are white instead of black, and the eyes are pink to red (the iris has no melanin either) |         |
| `anerythristic` | Anerythristic        | Lacks red, orange and yellow pigment. Dark gray-brown blotches outlined in black on a gray ground                                                                                         |         |
| `caramel`       | Caramel              | The red is washed out. Caramel to brown blotches on a yellow to yellow-brown ground                                                                                                       |         |
| `lavender`      | Lavender             | Purplish-gray blotches on a pale pink ground. The eyes are ruby                                                                                                                           |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a snake that keeps slithering around a loop (Priority: P1)

A person looking at the spinner sees a corn snake, viewed from directly above, gliding round and round a
winding loop (the default behavior, "Slither"). Every part of the body follows exactly the path the head took.
Now and then it flicks its forked tongue in and out. Circling the loop is what makes it "spin" as a spinner.

**Why this priority**: Lateral undulation is the movement that represents snakes, and its "follow the same
path" property maps onto a spinner that circles a loop.

**Independent Test**: Display the spinner, watch one cycle, and confirm that the head goes once around the
loop, that the body and tail pass along the same path as the head, that the tongue flicks in and out, and
that the pose does not jump at the cycle boundary.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** you watch one cycle, **Then** the head goes once around the loop
   that winds left and right, at a constant speed.
2. **Given** a spinner on screen, **When** you look at the body and tail, **Then** every part of the body
   passes along the same path the head took and does not leave the path sideways.
3. **Given** a spinner on screen, **When** you look at the blotches, **Then** the blotches travel with the
   body and do not slide over it.
4. **Given** a spinner on screen, **When** you watch one cycle, **Then** the forked tongue darts out and back
   twice (while it is out, the tongue tip does not come near the edge of the frame).
5. **Given** a spinner on screen, **When** you watch across cycles, **Then** the head and body do not jump at
   the cycle boundary.

---

### User Story 2 - Looks like the same species in color and in mono (Priority: P2)

In color, reddish-brown blotches outlined in black line an orange body. In mono, blotches in the paper
(cut-out) color line a single-color body. In both, the outline (a long slender body, a tail that tapers to a
fine point, a head slightly wider than the neck) reads as a snake, and the motion is visible.

**Why this priority**: It makes the two display variants required by the spinner core work for this species.

**Independent Test**: Place color and mono side by side on a light and a dark background, and confirm that the
outline, the circling motion and the tongue motion are visible.

**Acceptance Scenarios**:

1. **Given** the color display, **When** you look at it, **Then** the body is orange and the blotches are
   reddish brown with dark borders. There is a spearhead-shaped mark on top of the head.
2. **Given** the mono display, **When** you view it on a light and a dark background, **Then** the body is
   distinguishable on both, and the traveling blotches show the motion.

---

### User Story 3 - Choose the behavior and the morph (Priority: P3)

A developer chooses the behavior (Slither / Tail rattle) and the morph (Normal, Amelanistic, Anerythristic,
Caramel, Lavender). With nothing specified, it is "Slither" in Normal.

**Why this priority**: Keepers want to pick something close to the morph of their own animal. The behavior
options suit different situations (a loading state that keeps moving forward, and one that waits in place).

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the behavior "Tail rattle", **When** you watch one cycle, **Then** the body does
   not travel around the loop; it keeps its S-curved pose while the tail tip keeps vibrating rapidly from its
   base.
2. **Given** a spinner with the behavior "Tail rattle", **When** you watch one cycle, **Then** the head makes
   one short strike forward and slowly returns. The tongue does not come out.
3. **Given** a spinner with the behavior "Slither", **When** you look at the tail and the head, **Then** the
   tail does not vibrate and the head does not strike.
4. **Given** a spinner with a morph specified, **When** you look at it, **Then** it is shown with the
   appearance in the table above, and the shape, the blotch layout and the motion do not change.
5. **Given** a spinner with the morph "Amelanistic", **When** you look at it, **Then** no near-black color is
   used anywhere.
6. **Given** a spinner with the morph "Anerythristic", **When** you look at it, **Then** no red or orange is
   used anywhere.

---

### Edge Cases

- At small sizes the blotches and the tongue may be lost. What must remain is a long slender body that
  occupies part of the loop and circles it (in "Tail rattle": the curved body and the vibrating tail).
- Under reduced motion, every behavior stops on the loop, with the tongue retracted and the tail lying
  straight along the path.
- Changing the speed multiplier must not make the tail vibration look like flashing (only the thin tail tip
  moves; the brightness does not change).
- The body is shorter than the full length of the loop, so the head does not overlap its own tail (it must not
  read as a ring biting its own tail).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the corn snake as seen from directly above.
- **FR-002**: The body MUST be long and slender and taper toward the tail. The head MUST be slightly wider
  than the neck, with an eye with a round pupil on each side. A spearhead-shaped mark MUST be drawn on top of
  the head.
- **FR-003**: In the behavior "Slither", the head MUST keep circling a closed loop that winds left and right,
  at a constant speed (signature behavior).
- **FR-004**: Every part of the body MUST lie on the same path the head took. The body MUST NOT slip sideways
  off the path.
- **FR-005**: The blotches on the back MUST travel at the same speed as the body.
- **FR-006**: The tongue MUST be drawn forked and, in the behavior "Slither", MUST flick quickly in and out
  twice per cycle (signature behavior). The tongue MUST NOT stay out.
- **FR-007**: It MUST NOT blink in any behavior (it has no eyelids).
- **FR-008**: The head MUST NOT be shown biting its own tail, and the body MUST NOT close the loop completely.
- **FR-009**: The color default (Normal) MUST be drawn as an orange body with reddish-brown blotches bordered
  in a dark color.
- **FR-010**: Mono MUST fill the body in one color and draw the blotches and the eyes in the paper (cut-out)
  color.
- **FR-011**: For every behavior, one cycle MUST be 2–6 seconds at 1× speed (in "Slither", one lap of the loop
  is one cycle).
- **FR-012**: In the behavior "Tail rattle", the body MUST NOT travel, and the tail tip MUST keep vibrating
  rapidly from its base. Once per cycle, the head MUST make a short strike forward and return. The tongue MUST
  NOT come out.
- **FR-013**: In the behavior "Slither", the tail MUST NOT vibrate and the head MUST NOT strike (locomotion
  and threat display are not mixed).
- **FR-014**: The tail MUST taper to a fine point. A rattle (sound-producing organ), segments or a swelling
  MUST NOT be drawn at the tail tip (it vibrates its tail, but it is not a rattlesnake).
- **FR-015**: Features of venomous snakes MUST NOT be drawn: a triangular head that flares widely from the
  neck, vertical slit pupils, fangs, an open mouth. Spreading the neck (forming a hood) MUST NOT be shown
  either.
- **FR-016**: The morph "Amelanistic" MUST NOT use near-black colors (it produces no black pigment). The
  blotch borders MUST be drawn in a whitish color and the eyes in a reddish color.
- **FR-017**: The morph "Anerythristic" MUST NOT use red or orange (it lacks red and orange pigment).
- **FR-018**: A morph MUST change only the colors and MUST NOT change the shape, the blotch layout or the
  motion. When adding a morph that is not in the table above, confirm that it exists and write it into the
  spec.

### Key Entities

- **Corn snake spinner**: One of the spinner core's "spinners". The species ID is `corn-snake`.
- **Palette**: Body (orange), blotches (reddish brown), blotch borders (dark), eyes (dark), tongue (dark red).
  Each morph swaps these five colors.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of "Slither" contains one lap of the loop and two tongue flicks. One cycle of "Tail
  rattle" contains the tail vibration (uninterrupted) and one head strike.
- **SC-002**: The positions of the head, body and blotches match at the start and the end of the cycle (no
  jump at the cycle boundary).
- **SC-003**: The centerline of the body lies on the path the head travels at every moment.
- **SC-004**: The artwork and the motion contain no blinking, no biting of its own tail, no rattle at the tail
  tip and no features of venomous snakes (vertical slit pupils, fangs).
- **SC-005**: The mono display is distinguishable on both a white and a black background.
- **SC-006**: This species also meets the spinner core's success criteria (size, reduced motion, transfer
  size).
- **SC-007**: Every combination of the 2 behaviors × 5 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors.

## Assumptions

- The default colors are based on the wild type (Normal). Four morphs that stand on their own were chosen.
  Combination morphs (Snow = Amelanistic + Anerythristic, Blizzard, Butter and so on), pattern morphs (Motley,
  Stripe), locality lines (Okeetee, Miami) and scale mutations (Scaleless) are out of scope. The colors are
  representative colors for a graphic, not a reproduction of individual variation.
- Adult Anerythristic animals often turn yellow around the neck, but this is not drawn.
- The behavior "resting in a coil" is out of scope: this artwork draws the body as a line on the path, so it
  cannot be shown without changing the shape (there is one artwork regardless of behavior).
- The speed of the tail vibration (in reality too fast for the eye to follow) and the frequency of head
  strikes are stylizations, not reproductions of reality. The same goes for the frequency of tongue flicks.
- Real snakes move by pushing against irregularities in the ground. The supports (stones, grass) are not
  drawn; the path alone represents the movement.
- Circling a loop is a stylization; the snake has no habit of circling the same spot.
- The checkered pattern on the belly is not drawn, because it cannot be seen from directly above.
- The wild-type eye has an orange iris and a round black pupil. Because it is small in the artwork, it is
  represented by a single dark circle (the pupil), and the iris is not drawn separately.

## Sources

- In lateral undulation, every point of the body follows nearly the same path: Jayne, B. C. (2020) "What
  Defines Different Modes of Snake Locomotion?" _Integrative and Comparative Biology_ 60(1), 156–170.
  [doi:10.1093/icb/icaa017](https://doi.org/10.1093/icb/icaa017), full text at
  [PMC7391877](https://pmc.ncbi.nlm.nih.gov/articles/PMC7391877) (bibliographic details checked against
  Crossref. The relevant passage in the text is "all of the points along the length of the snake more or less
  follow the same path". This is a finding about snakes in general; the text does not name the corn snake)
- The forked tongue and scent detection: Schwenk, K. (1994) "Why Snakes Have Forked Tongues." _Science_
  263(5153), 1573–1577. [doi:10.1126/science.263.5153.1573](https://doi.org/10.1126/science.263.5153.1573)
  (bibliographic details checked against Crossref. The full text was not read. Cited as a finding about snakes
  in general)
- When cornered, holding an S shape and thrusting the head at the opponent while rapidly vibrating the tail
  tip; the tail making a sound when it hits leaf litter; not being aggressive, with striking as a last resort;
  the spearhead-shaped mark from the head onto the neck; blotches outlined in black; round pupils; being
  non-venomous; the habitats in its range:
  [Red Cornsnake — Florida Museum of Natural History](https://www.floridamuseum.ufl.edu/florida-snake-id/snake/red-cornsnake/)
- Tail vibration in self-defense being widespread in Colubridae: Allf, B. C., Durst, P. A. P. & Pfennig,
  D. W. (2016) "Behavioral Plasticity and the Origins of Novelty: The Evolution of the Rattlesnake Rattle."
  _The American Naturalist_ 188(4), 475–483. [doi:10.1086/688017](https://doi.org/10.1086/688017)
  (bibliographic details checked against Crossref. The full text was not read, and whether the corn snake is
  among the 56 species studied is unconfirmed. Wikipedia's Corn snake article cites this paper and says that
  corn snakes also vibrate their tails)
- The blotches (red blotches outlined in black); being non-venomous; the morphs (Normal; Anerythristic =
  lacking red, orange and yellow pigment, with black, gray and brown; Caramel = caramel to brown blotches on a
  yellow to yellow-brown ground; Lavender = purplish-gray blotches on a pale pink ground, with ruby eyes; Snow
  and others are combination morphs): [Corn snake — Wikipedia](https://en.wikipedia.org/wiki/Corn_snake)
- In Amelanistic, the blotch borders being white instead of black (the blotch layout is the same as in the
  wild type) and the eyes being pink (no melanin in the iris and cornea); it being a recessive mutation at a
  single locus; the wild type having dark orange saddle-shaped blotches outlined in black on a bright orange
  ground, and eyes with an orange iris and a black pupil: Saenko, S. V., Lamichhaney, S., Martinez Barrio, A.,
  Rafati, N., Andersson, L. & Milinkovitch, M. C. (2015) "Amelanism in the corn snake is associated with the
  insertion of an LTR-retrotransposon in the OCA2 gene." _Scientific Reports_ 5, 17118.
  [doi:10.1038/srep17118](https://doi.org/10.1038/srep17118), full text at
  [PMC4657000](https://pmc.ncbi.nlm.nih.gov/articles/PMC4657000/) (bibliographic details checked against
  Crossref. The relevant passage in the abstract is "amelanistic snakes exhibit white, instead of black,
  borders around an otherwise normal pattern of dorsal orange saddles and lateral blotches")
- Amelanistic (cannot produce black pigment) and Anerythristic (cannot produce red pigment) each being a
  recessive trait of a single gene, and Snow being the combination of the two: Schmidt, M. (1999)
  [The Corn Snake Genetics Primer](https://sites.pitt.edu/~mcs2/herp/genetics.html)
  (an explanation of the genetics by a keeper. It does not cover Caramel or Lavender)
- An outline of the morph colors (Amelanistic = red, orange, yellow and white, with no black):
  [Corn Snake Morphs — SnakeTracks](https://www.snaketracks.com/corn-snake-morphs/) (a guide for keepers)
- Having no eyelids, with the eyes covered by a transparent scale (the brille):
  [Brille — Wikipedia](https://en.wikipedia.org/wiki/Brille) (a finding about snakes in general)

Not verified:

- That Caramel and Lavender are recessive traits of a single gene rests on Wikipedia listing them among the
  single morphs and on a list for keepers
  ([Corn Snake Morphs — A-Z Animals](https://a-z-animals.com/blog/corn-snake-morphs-the-complete-list/); it
  describes both as single recessive, but for Caramel one place in its table disagrees). It was not confirmed
  in the genetics literature.
- The speed (rate) of the tail vibration and the frequency of head strikes were not confirmed in the sources
  (as stated in Assumptions, they are stylizations).
