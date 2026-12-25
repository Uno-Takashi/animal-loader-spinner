# Feature Specification: Chinese softshell turtle spinner

**Feature Branch**: `020-chinese-softshell-turtle` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Chinese softshell turtle / ニホンスッポン (usually just "スッポン", "suppon")                                                                                      |
| Scientific name              | _Pelodiscus sinensis_ (in the broad sense; see Assumptions)                                                                                                        |
| Classification               | Testudines, Cryptodira, Trionychidae                                                                                                                               |
| Distribution                 | East and Southeast Asia. In Japan, rivers, ponds and marshes of Honshu and southward (natural populations and populations descended from farm escapees both occur) |
| Why chosen                   | The turtle every Japanese person knows by name: farmed since 1879, a famous dish, and proverbial for never letting go once it bites                                |

What makes this species distinctive (what the motion and the shape take in):

- **Breathes like a snorkel**: when resting it lies on the bottom, buried in sand or mud, and lifts its head
  to breathe. The neck and the snout are long, and the nostrils sit at the end of a tube, so it can put just
  the tip of the snout above the water and breathe while the body stays where it is.
- **Snatches at prey from where it lies**: from the same resting position it lifts its head to snatch at
  prey. Softshell turtles feed by lying in wait, with a shell colored like the sand or mud around them.
- **Swims**: its feet are webbed for swimming, and the light, flexible shell lets it move easily in open
  water. Softshell turtles have very large webbed forefeet and row with their limbs.
- **A soft shell without scutes**: the carapace has no horny scutes. It is leathery and pliable, especially
  at the sides, so its surface is smooth: there are no seams, no keel and no teeth on the rim. This is the
  feature that separates it from the Japanese pond turtle
  ([019](../019-japanese-pond-turtle/spec.md)) and Hermann's tortoise
  ([006](../006-hermann-tortoise/spec.md)), whose shells are divided into scutes.
- **A tubular snout on a long neck**: the head narrows forward into a thin tube that carries the nostrils.
- **Three claws on each foot**: the feet are broad webbed paddles with three claws (the family name
  Trionychidae means "three-clawed").
- **Olive**: the carapace is olive and may have dark blotches. The head and the limbs are olive too.

## Behavior options (`behavior`)

| ID        | Name    | Description                                                                                                                                                                                                                                                                         | Default |
| --------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `snorkel` | Snorkel | Lies still on the bottom with the neck drawn back, then slowly stretches the long neck until the tip of the tubular snout reaches the surface. Ripples spread from the snout tip while it breathes. Then it slowly draws the neck back. The limbs do not move                       | ✔       |
| `swim`    | Swim    | Rows with all four webbed limbs, the neck held forward. The two diagonal limbs (left fore and right hind, right fore and left hind) move as a pair, alternating left and right. The webbing spreads on the backward stroke and folds on the forward return. The body sways a little |         |
| `strike`  | Strike  | Lies still on the bottom with the neck drawn back, then shoots the neck out at once to snatch at prey and draws it back slowly. The limbs do not move, and there are no ripples                                                                                                     |         |

"Snorkel" (breathing: slow, reaching the surface) and "strike" (feeding: sudden) are different acts that use
the same long neck, so they are separate behaviors and are not mixed within one behavior.

## Morph options (`morph`)

The wild type, and the one color variant that could be confirmed in the trade. Only the colors and the
pattern differ; the shape and the motion are the same.

| ID       | Name               | Appearance                                                                                              | Default |
| -------- | ------------------ | ------------------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Olive shell with a few dark blotches. Olive head, neck and limbs. Dark eyes                             | ✔       |
| `albino` | Albino             | Golden-yellow shell without dark blotches, pale golden skin, reddish eyes. No near-black color anywhere |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a softshell turtle stretching its long neck to breathe through its snout (Priority: P1)

A person looking at the spinner sees a Chinese softshell turtle from directly above. It lies still, slowly
stretches its long neck forward until the tip of the tubular snout reaches the surface, ripples spread from
the snout tip, and it slowly draws the neck back. The slow stretching and drawing back repeats without a
break and conveys that something is loading.

**Why this priority**: Breathing through the snout like a snorkel, without moving the body, is the behavior
this species is known for, and the long neck with the tubular snout on a smooth, round shell is the outline
that tells a softshell turtle from every other turtle.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the neck stretches out slowly, that
ripples appear only while the neck is fully stretched, that the limbs and the shell do not move, that the
head is never hidden completely under the shell, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** the start of the cycle, **When** it is viewed, **Then** the neck is drawn back, and the snout
   and the front of the head are visible in front of the shell.
2. **Given** the drawn-back state, **When** the cycle continues, **Then** the neck stretches slowly, straight
   forward, to about two thirds of the length of the shell.
3. **Given** the neck is fully stretched, **When** the cycle continues, **Then** ripples spread from the tip
   of the snout (twice) and fade.
4. **Given** the ripples have faded, **When** the cycle continues, **Then** the neck draws back about as
   slowly as it stretched out.
5. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the neck does not jump at
   the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with an olive shell with a few dark blotches and olive skin. In mono the shell, the
head, the neck and the limbs are filled with a single color, and the blotches and the eyes are drawn in the
paper (cut-out) color. In both, the smooth round shell, the long neck ending in a thin snout and the broad
webbed feet identify it as a softshell turtle.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
smooth shell, the thin snout, the webbed feet and the motion of the neck are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the shell is olive with darker blotches, and
   the head, the neck and the limbs are a lighter olive.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the round
   shell, the long neck with the thin snout and the webbed feet can be made out on both, and the motion of
   the neck can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (snorkel / swim / strike) and a morph (Normal / Albino). With nothing
specified, it is the Normal morph doing the snorkel.

**Why this priority**: The behavior options let the spinner be matched to the situation (the slow "snorkel",
the uninterrupted "swim", the sudden "strike"). Keepers of an albino animal can pick its colors.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "swim" behavior, **When** one cycle is watched, **Then** the left fore and
   right hind limbs move together, the right fore and left hind limbs move together, and the two pairs are
   half a cycle apart.
2. **Given** a spinner with the "swim" behavior, **When** one limb is watched, **Then** the webbing is spread
   while the limb strokes backward and folded while it returns forward.
3. **Given** a spinner with the "strike" behavior, **When** one cycle is watched, **Then** the neck stays
   drawn back for a while, shoots out in a small fraction of the time the snorkel takes to stretch, and draws
   back slowly.
4. **Given** a spinner with the "swim" or the "strike" behavior, **When** it is watched, **Then** no ripples
   appear.
5. **Given** a spinner with the "snorkel" or the "strike" behavior, **When** the limbs are watched, **Then**
   they do not move.
6. **Given** a spinner with the "Albino" morph, **When** it is viewed, **Then** the shell is golden yellow
   without blotches (in mono too, no blotches are cut out), the eyes are reddish, and no near-black color is
   used anywhere.
7. **Given** any behavior and morph, **When** the shell is watched, **Then** its shape is the same, and it
   does not stretch or shrink.

---

### Edge Cases

- At small sizes (16–24 pixels) the blotches, the eyes and the claws may blur together. What must remain is a
  round shell with four broad paddles and a long neck ending in a thin point, and the neck getting longer and
  shorter (when swimming, the limbs swinging back and forth).
- With reduced motion (prefers-reduced-motion), every behavior stops in the pose with the neck fully
  stretched, the limbs out and the webbing spread. The ripples are not shown.
- In "snorkel", the time during which the neck is drawn back and still is a small part of the cycle (a long
  drawn-back time would look stopped). In "strike", lying in wait is the point, so the drawn-back time is
  long, but the cycle is short (3 seconds).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the Chinese softshell turtle as seen from directly above (head at the
  top).
- **FR-002**: The shell MUST be drawn as one smooth, rounded oval. Seams between scutes, a rim ring of
  marginal scutes, keels, and teeth or notches on the rim MUST NOT be drawn (a softshell's carapace has no
  horny scutes; they are features of the Japanese pond turtle 019 and Hermann's tortoise 006). The only
  marking on the shell is a few dark blotches.
- **FR-003**: The head MUST narrow forward into a thin tubular snout that projects clearly in front of the
  head, on a neck that, fully stretched, shows in front of the shell for at least half the length of the
  shell including the head. A blunt, rounded head without the tube MUST NOT be drawn.
- **FR-004**: Each limb MUST end in a broad webbed paddle, wider at the toes than at the ankle, with exactly
  three claws. Five or four claws (019), thick club-shaped limbs and separate toes without webbing (006), and
  pointed flipper-shaped limbs without claws (sea turtles) MUST NOT be drawn.
- **FR-005**: The tail MUST be short, showing only a little beyond the rear edge of the shell. A long, thin
  tail (019) MUST NOT be drawn.
- **FR-006**: The shell MUST be drawn on top of the neck, the limbs and the tail, and what is under it MUST
  NOT show through. The shell MUST NOT stretch, shrink or bend.
- **FR-007**: One cycle of the "snorkel" behavior MUST run in the order "neck drawn back → the neck stretches
  slowly → the snout tip is at the surface and ripples spread from it → the neck draws back slowly"
  (signature behavior).
- **FR-008**: In the "snorkel" behavior, the ripples MUST be centered on the tip of the snout and MUST be
  visible only while the neck is fully stretched. They MUST NOT appear around the shell or the limbs (only
  the snout breaks the surface; the body stays on the bottom). The ripples MUST fade smoothly and MUST NOT
  flash.
- **FR-009**: The neck MUST stretch out and draw back straight along the front-to-back axis of the shell. The
  neck MUST NOT fold sideways (the way side-necked turtles retract). The head MUST NOT be hidden completely
  under the shell at any time.
- **FR-010**: In the "snorkel" and the "strike" behaviors, the limbs and the tail MUST NOT move (the animal
  lies still on the bottom).
- **FR-011**: In the "strike" behavior, the neck MUST stay drawn back for at least a third of the cycle, then
  shoot out to its full length in no more than a tenth of the cycle, and take at least three times as long to
  draw back as it took to shoot out. Ripples MUST NOT appear (the strike happens under water).
- **FR-012**: In the "swim" behavior, the four limbs MUST swing back and forth about their bases, with the
  two diagonal limbs (left fore and right hind, right fore and left hind) moving together and the two pairs
  half a cycle apart. The left and right forelimbs MUST NOT stroke at the same time (the flapping stroke of
  sea turtles).
- **FR-013**: In the "swim" behavior, the webbing MUST be spread while a limb strokes backward and folded
  while it returns forward. The neck MUST stay forward (it is not drawn back to the shell), and ripples MUST
  NOT appear.
- **FR-014**: The color default (Normal) MUST be drawn with an olive shell, darker olive blotches, and
  lighter olive head, neck, limbs and tail.
- **FR-015**: Mono MUST fill the shell, the head, the neck, the limbs and the tail with a single color and
  draw the blotches and the eyes in the paper (cut-out) color. The ripples MUST be drawn in the drawing
  color.
- **FR-016**: The "Albino" morph MUST draw a golden-yellow shell with no blotches (in mono too, the blotches
  MUST NOT be cut out), paler golden skin and reddish eyes, and MUST NOT use near-black colors.
- **FR-017**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. Morphs that are not in the table above MUST NOT be added without confirming that they really exist
  and writing them into this spec.
- **FR-018**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-019**: The artwork without animation (the pose it stops in under reduced motion) MUST have the neck
  fully stretched, the limbs out and the webbing spread, and MUST NOT show the ripples.
- **FR-020**: Basking on land MUST NOT be offered as a behavior (the basking habit of this species is not
  well developed), and the sand or mud, the water surface as a line, prey, and food or cooking motifs MUST
  NOT be drawn.

### Key Entities

- **Chinese softshell turtle spinner**: one of the "spinners" of the spinner core. Its species ID is
  `chinese-softshell-turtle`.
- **Palette**: shell (olive), blotches (dark olive), skin of the head, neck, limbs and tail (lighter olive),
  eyes (dark), ripples (water blue).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "snorkel" behavior contains, in order, the stages: the neck stretches out, the
  ripples spread twice while it is stretched, the neck draws back.
- **SC-002**: Within one cycle of the "swim" behavior, the two limbs of each diagonal pair move in step, and
  the left and right forelimbs are half a cycle apart.
- **SC-003**: In the "strike" behavior, shooting the neck out takes a tenth of the cycle or less, and drawing
  it back takes at least three times as long.
- **SC-004**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-005**: The artwork and the motion contain no scute seams, no rim ring, no keel, no serrated rim, no
  blunt head without a snout, no feet with other than three claws, no club-shaped limbs, no flippers, no long
  tail, no see-through or stretching shell, no neck folding sideways, and no ripples away from the snout tip.
- **SC-006**: The mono variant is recognizable on both a white and a black background.
- **SC-007**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-008**: Every combination of the 3 behaviors × 2 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.

## Assumptions

- The name. The spinner uses the Japanese name ニホンスッポン and the scientific name _Pelodiscus sinensis_
  in the broad sense (the Chinese softshell turtle, with the Japanese populations included). The Japanese
  Wikipedia article gives the Japanese animal as _Pelodiscus japonicus_ in its infobox, and reports the older
  view that it is a subspecies of _P. sinensis_ and a study that separates a native lineage from an
  introduced _P. sinensis_ in the narrow sense. The taxonomy is not settled; the morphology and the behaviors
  drawn here are the same in either treatment.
- The sand or mud the animal is buried in is not drawn (it would cover the shell and the limbs that identify
  the species). "Snorkel" and "strike" show it lying still on the bottom instead. The behavior description
  shipped with the component states what was confirmed (it lies buried in sand or mud).
- The description of "strike" shipped with the component says the same thing in Japanese and in English: the
  animal lies in wait on the bottom and stretches out its neck to snatch at prey that comes close. The source
  says "lifting its head to … snatch at prey"; the description names the neck, in the words the "snorkel"
  description already uses. It says nothing about how fast the neck moves (words such as "shoots" stay out of
  it), because the timing of the strike is a stylization (below).
- The water surface is not drawn as a line (the view is from directly above). The ripples around the snout
  tip are the one sign of the surface; they are a stylization for the design. Their number (two per breath),
  size and speed are not a reproduction of the real thing.
- The length of the neck (about two thirds of the shell length in front of the shell, head included), the
  speed and frequency of stretching and drawing back, and the timing of the strike are a stylization for the
  design. Prey is not drawn, and the mouth is not drawn (it cannot be seen from above).
- In "strike" the whole body shifts forward by a small amount with the neck. This is a stylization (a hint of
  the effort), not something confirmed in the sources.
- The swing angle of the limbs, the amount by which the webbing folds and the sway of the body while swimming
  are a stylization for the design. Travel while swimming (a change of position) is not drawn.
- The palette is based on an adult with an olive shell. The orange-red plastron (it cannot be seen from
  above), the fine spots of juveniles, the dark band on the back of each thigh and the pale lines on the head
  are out of scope. The blotches are drawn larger and fewer than life so that they survive at small sizes.
- The claws are drawn on the three toes on the leading (inner) side of each foot. The sources confirm three
  claws per foot but not, in a page that could be opened, which toes carry them.
- The albino colors are representative colors for the design. They are drawn darker than the "pale" body the
  listings describe, so that the outline survives on a white background.
- The yellow farmed strain reported in the literature (the "Yongzhang golden" soft-shelled turtle) is not
  offered as a separate morph: its body color is confirmed (bright golden yellow, less melanin, more
  carotenoid), but its eye color could not be confirmed, and whether the animals sold as "albino" in the pet
  trade are the same strain could not be confirmed either.
- Excreting urea through the mouth (rinsing the mouth in water), breathing through the lining of the throat
  under water, the defensive bite when handled, the foul-smelling secretion from the front edge of the shell
  reported for some populations, walking on land and hibernation are confirmed for this species or its family
  but are out of scope.

## Sources

- Carapace olive and may have dark blotches; limbs and head olive dorsally; the carapace lacks horny scutes
  and is leathery and pliable, particularly at the sides; webbed feet for swimming; the light, flexible shell
  lets it move more easily in open water or on muddy bottoms; "When resting, it lies at the bottom, buried in
  sand or mud, lifting its head to breathe or snatch at prey"; "Its basking habit is not well developed";
  with its long snout and tubelike nostrils it can "snorkel" in shallow water; males have longer tails than
  females; millions are farmed:
  [Chinese softshell turtle — Wikipedia](https://en.wikipedia.org/wiki/Chinese_softshell_turtle) (an
  encyclopedia article. It cites Ernst, Altenburg & Barbour, _Turtles of the World_, for the resting,
  breathing, prey-snatching and basking statements, Obst (1998) for the shell, and a BBC Nature article of
  2012 for the snorkel statement; those were not read directly. The BBC article's address no longer opens
  (404))
- The feet are webbed and three-clawed, and the family name Trionychidae means "three-clawed"; elongated,
  soft, snorkel-like nostrils; a neck long enough to breathe surface air while the body stays buried in mud
  or sand; a carapace colored like the local sand or mud, which helps its "lie in wait" way of feeding:
  [Trionychidae — Wikipedia](https://en.wikipedia.org/wiki/Trionychidae) (an encyclopedia article; these
  sentences carry no citation there. They describe the family, not this species alone)
- The carapace surface is not keratinized and is soft; the nose and the neck are long; large, well-developed
  webbing; it usually lies on the bottom hidden in mud or sand that resembles its body color; it can breathe
  by putting the tip of its nose above the water like a snorkel; it tries to bite in self-defence when
  touched; it is sometimes seen basking on banks; distribution in Japan (natural populations and populations
  descended from farm escapees); farming in Japan began in 1879; the scientific names in use:
  [スッポン — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%83%E3%83%9D%E3%83%B3)
  (an encyclopedia article)
- It is well adapted to aquatic environments and, when out of the water, occasionally submerges its head in
  puddles; urea is excreted mainly through the mouth: Ip, Y. K., Loong, A. M., Lee, S. M. L., Ong, J. L. Y.,
  Wong, W. P. & Chew, S. F. (2012) "The Chinese soft-shelled turtle, _Pelodiscus sinensis_, excretes urea
  mainly through the mouth instead of the kidney." _Journal of Experimental Biology_ 215(21), 3723–3733.
  [doi:10.1242/jeb.068916](https://doi.org/10.1242/jeb.068916) (bibliographic details confirmed with Crossref;
  the abstract was read through Europe PMC. The full text was not read. Cited only as background; this
  behavior is out of scope)
- Softshell turtles have extensive webbing between the digits of the forefoot and nearly twice the forelimb
  surface area of a slider; both swim "using rowing motions of the limbs" with drag-based propulsion, and the
  softshell holds the elbow and wrist straighter during the thrust phase: Pace, C. M., Blob, R. W. &
  Westneat, M. W. (2001) "Comparative kinematics of the forelimb during swimming in red-eared slider
  (_Trachemys scripta_) and spiny softshell (_Apalone spinifera_) turtles." _Journal of Experimental Biology_
  204(19), 3261–3271. [doi:10.1242/jeb.204.19.3261](https://doi.org/10.1242/jeb.204.19.3261) (bibliographic
  details confirmed with Crossref; the abstract was read through Europe PMC. The full text was not read. The
  subject is the North American spiny softshell, a member of the same family, not this species)
- Freshwater turtles paddle with all four limbs, alternating between the opposing forelimb and hind limb:
  [Turtle — Wikipedia](https://en.wikipedia.org/wiki/Turtle) (section "Limbs and locomotion"). The underlying
  study is Davenport, J., Munks, S. A. & Oxford, P. J. (1984) "A comparison of the swimming of marine and
  freshwater turtles." _Proceedings of the Royal Society of London. Series B_ 220(1221), 447–475.
  [doi:10.1098/rspb.1984.0013](https://doi.org/10.1098/rspb.1984.0013) (bibliographic details confirmed with
  Crossref. The publisher's page refuses automated access (403), and neither the abstract nor the full text
  was read for this spec; whether the study covers softshell turtles is unconfirmed)
- Hidden-necked turtles pull the head straight back by bending the neck in the vertical plane:
  [Cryptodira — Wikipedia](https://en.wikipedia.org/wiki/Cryptodira) (as cited in 019; Trionychidae belongs
  to Cryptodira)
- A yellow farmed strain exists: the "Yongzhang golden" soft-shelled turtle is a "bright golden-yellow"
  mutant kept on breeding farms, with less melanin and more carotenoid in the skin than the dark-green wild
  type with black spots: Zhang, J., Ding, Z.-H., Wu, P.-F., Du, W.-G., Guan, Y.-Q. & Wang, X.-F. (2025)
  "Disentangling the molecular mechanisms underlying yellow body coloration in a soft-shelled turtle."
  _Zoological Research_ 46(2), 379–387.
  [doi:10.24272/j.issn.2095-8137.2024.276](https://doi.org/10.24272/j.issn.2095-8137.2024.276)
  ([full text on PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC12000137/); bibliographic details
  confirmed with Crossref. The paper does not call the strain albino and does not describe its eyes)
- Body color is a commercial trait in farmed Chinese soft-shelled turtles, and light- and dark-colored
  individuals differ in the expression of the melanin genes: Liu, Y. et al. (2025) "Genomic Features and
  Tissue Expression Profiles of the Tyrosinase Gene Family in the Chinese Soft-Shelled Turtle (_Pelodiscus
  sinensis_)." _Genes_ 16(7), 834. [doi:10.3390/genes16070834](https://doi.org/10.3390/genes16070834)
  (bibliographic details confirmed with Crossref; only the abstract was read)
- An animal sold under the trade name "Albino Chinese Softshell Turtle (_Pelodiscus sinensis_)":
  [Albino Chinese Softshell For Sale — Tortoise Forum](https://tortoiseforum.org/threads/albino-chinese-softshell-for-sale.164468/)
  (a keeper's sale post of 2018 on a hobby forum; it confirms the trade name and that such animals are kept
  and sold, not the genetics. It does not describe the colors)
- What could not be confirmed:
  - The appearance of the albino (golden-yellow body, reddish eyes): seen only as search-result excerpts of
    shop listings (a Japanese pet-shop chain's listing of a captive-bred "Albino Chinese Soft-shelled Turtle"
    described as having a "pale, transparent body color and reddish eyes", and a United States shop's
    listing describing "red eyes and a golden yellow body"). The listing pages themselves could not be opened
    (404, 403, 410 or 429), so they are not counted as sources and no address is given. The absence of dark
    blotches in the albino is an inference from the lack of dark pigment, not something a source states.
  - The genetics of the trade albino, and whether it is the Yongzhang golden strain: not confirmed.
  - How far the neck stretches, and how fast the strike is, for this species: no measurement was found. That
    it lifts its head to breathe and to snatch at prey from the resting position is confirmed (through the
    encyclopedia article's citation of Ernst et al.).
  - The limb pattern in swimming (diagonal pairs alternating) for this species or for softshell turtles: not
    confirmed. It is cited as a finding about freshwater turtles that row with their limbs; the softshell
    study covers the forelimb only.
  - Spreading the webbing on the backward stroke and folding it on the forward return: could not be
    confirmed in the sources (the general understanding of a paddling stroke).
  - Which three toes carry the claws: not confirmed in a page that could be opened.
  - The primary books behind the encyclopedia articles (Ernst, Altenburg & Barbour; Obst 1998) were not
    read.
  - The publisher's pages of the two _Journal of Experimental Biology_ DOIs refuse automated access (403), so
    they could not be opened. The bibliographic details were cross-checked against the Crossref records.
  - A species account on Animal Diversity Web was looked for; only its classification page opened, which
    describes neither morphology nor behavior. It is not counted as a source.
