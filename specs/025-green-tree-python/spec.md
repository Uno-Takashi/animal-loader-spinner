# Feature Specification: Green tree python spinner

**Feature Branch**: `025-green-tree-python` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Green tree python / ミドリニシキヘビ (also called "グリーンパイソン", "Green python")                                                                                                                                                |
| Scientific name              | _Morelia viridis_                                                                                                                                                                                                                    |
| Classification               | Squamata, Pythonidae                                                                                                                                                                                                                 |
| Distribution                 | New Guinea, nearby islands of Indonesia (including the Aru Islands) and the Cape York Peninsula of Australia. A 2020 revision treats the populations north of New Guinea's central highlands as a separate species, _Morelia azurea_ |
| Why chosen                   | A tree-living python popular with keepers for its adult and juvenile colors: a vivid green adult that hatches bright yellow, and rests draped over a branch                                                                          |

What makes this species distinctive (what the motion and the shape take in):

- **Rests in a saddle coil on a branch**: it loops a coil or two over a horizontal branch, lets the loops
  hang on both sides, and places its head in the middle of the loops. It is an ambush predator and hardly
  moves. This posture is what separates it at a glance from ground-living pythons such as the ball python
  (009), which coils flat on the ground.
- **Lures prey with its tail tip**: it dangles the tail and wriggles the tip to bring small animals within
  reach, while the rest of the body stays still (caudal luring). Reported especially in juveniles; it becomes
  less frequent with age.
- **Changes color as it grows**: hatchlings are bright yellow, with white blotches edged in dark brown along
  the back. Between about six months and a year of age they turn green. (Red hatchlings, well known in the
  trade, are recorded only in some northern populations that are now treated as _Morelia azurea_, never in
  this species; see Assumptions.)
- **Bright green adult with pale flecks on the spine**: the adult is a brilliant green; the ridge of the back
  is usually marked with white to yellow scales, as broken flecks, not as regular bands.
- **Large, angular head and a prehensile tail**: the head is large and clearly set off from the neck. The tail
  is prehensile and holds the branch.
- **No eyelids**: like every snake, its eyes are covered by a fixed transparent scale. It never blinks.

## Behavior options (`behavior`)

| ID             | Name                   | Description                                                                                                                                                                                           | Default |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `perch`        | Rest in a saddle coil  | Rests draped over the branch with the head in the middle of the loops. The loops rise and fall with its breathing, and once per cycle the head shifts slightly and settles back. The tail hangs still | ✔       |
| `caudal-lure`  | Lure with the tail tip | The coils and the head stay motionless; only the hanging tail moves, wriggling like a worm, most strongly at the tip                                                                                  |         |
| `tongue-flick` | Tongue flick           | With the head resting in the coils, the forked tongue flicks out and back in to sample scents, and the head dips slightly with each flick. The tail hangs still                                       |         |

Luring (drawing prey in) and resting are different situations, so they are separate behaviors and their
motions are not mixed. No behavior includes a blink.

## Morph options (`morph`)

The options are **life stages of the same wild animal, not breeds**: every green tree python of this species
hatches yellow and turns green as it grows. They are offered as morph options because the two look completely
different and keepers know them by these names. Only the colors and the pattern differ; the shape and the
motion are the same. A red juvenile is deliberately not offered (see FR-016 and Assumptions).

| ID                | Name            | Appearance                                                                                     | Default |
| ----------------- | --------------- | ---------------------------------------------------------------------------------------------- | ------- |
| `normal`          | Normal (adult)  | Brilliant green, with small white-to-yellow flecks scattered along the ridge of the back       | ✔       |
| `yellow-juvenile` | Yellow juvenile | Bright lemon yellow, with a row of white blotches edged in dark brown along the back. No green |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a green tree python by its saddle coil on a branch (Priority: P1)

A person looking at the spinner sees a green snake draped over a horizontal branch in hanging loops, with its
head resting in the middle of the loops and its tail hanging beside them. The loops slowly rise and fall, and
now and then the head shifts and settles. The motion repeats without a break and conveys that something is
loading.

**Why this priority**: The saddle coil on a branch with the head in the middle is the posture this species is
known for, and it is the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the loops hang from the branch with
the head in the middle, that the loops swell and settle, that the head shifts once and returns, and that the
pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is viewed, **Then** a branch crosses the frame, several loops of
   the body hang from it side by side, and the head lies in the middle of the loops.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the loops rise and fall gently
   (breathing) and the head shifts to one side and back once.
3. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tail does not wriggle and the
   tongue does not come out.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn as a bright green snake with pale flecks on a brown branch; in mono it is drawn as a
single-color silhouette of branch and snake, with the lines between neighboring loops, the flecks and the eyes
cut out. In both, the outline (a branch, hanging loops, a wide head in the middle, a thin hanging tail)
identifies it as a green tree python.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline, the loops, the head and the motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is bright green, the flecks are pale,
   and the branch is brown.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the loops and the head can be told apart from each other.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (rest in a saddle coil / lure with the tail tip / tongue flick) and a morph
(Normal, Yellow juvenile). With nothing specified, it is the green adult resting in a saddle coil.

**Why this priority**: Keepers want to pick the look closest to their own animal, and the juvenile color is
a large part of this species' appeal. The behavior options let the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "lure with the tail tip" behavior, **When** one cycle is watched, **Then** the
   tail wriggles without a break, the wave travels toward the tip, and the tip moves the most.
2. **Given** a spinner with the "lure with the tail tip" behavior, **When** the coils and the head are
   watched, **Then** they do not move and the tongue does not come out.
3. **Given** a spinner with the "tongue flick" behavior, **When** one cycle is watched, **Then** the forked
   tongue comes out briefly and goes back in twice, and the tail does not wriggle.
4. **Given** a spinner with the yellow juvenile morph, **When** it is viewed, **Then** the body is yellow with
   dark-edged white blotches, nothing on the animal is green, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the flecks, the lines between the loops and the eyes may blur together.
  The silhouette of a bundle of loops hanging from a branch, with a thin tail beside it, must remain.
- With reduced motion (prefers-reduced-motion), it stops in the rest pose: the loops hanging, the head in the
  middle, the tail hanging, the tongue in.
- The tail must stay inside the frame at every moment of the wriggle.
- Even with a higher speed multiplier, the tongue must not look as if it "stays out" (the time it is out is a
  small part of the cycle).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the python from the side, at the height of the branch: a horizontal branch
  crosses the frame and the body hangs from it in loops, seen facing the loops.
- **FR-002**: The body MUST be draped over the branch in several loops that hang below it (the saddle coil).
  It MUST NOT be drawn coiled flat on the ground, stretched out, or crawling.
- **FR-003**: The head MUST lie in the middle of the loops, on top of them, and MUST be clearly wider than the
  neck, with an eye on each side.
- **FR-004**: The tail MUST be thin, taper to a point and hang from the branch. It MUST NOT end in a rattle or
  any other appendage.
- **FR-005**: In the "rest in a saddle coil" behavior, the loops MUST rise and fall gently and the head MUST
  shift slightly and return to the middle once per cycle (signature behavior). The tail MUST NOT wriggle and
  the tongue MUST NOT come out.
- **FR-006**: In the "lure with the tail tip" behavior, the tail MUST wriggle, with the wave traveling from
  the base toward the tip and the tip moving the most. The loops and the head MUST stay still, and the tongue
  MUST NOT come out (the lure works because only the tail moves).
- **FR-007**: In the "tongue flick" behavior, the forked tongue MUST come out briefly and go back in twice per
  cycle. The tongue MUST NOT stay out. The tail MUST NOT wriggle.
- **FR-008**: The eyes MUST NOT blink or close in any behavior (it has no movable eyelids).
- **FR-009**: The spinner MUST NOT draw fangs, an open mouth, a strike, prey, a hood, limbs, or a snake
  constricting something.
- **FR-010**: The pale markings MUST be separate flecks or blotches along the middle of the back. They MUST
  NOT be drawn as regular white crossbars or a zigzag across the body (that is the pattern of the emerald
  tree boa, an unrelated look-alike).
- **FR-011**: The color default (Normal) MUST be drawn with a bright green body, pale flecks and a brown
  branch.
- **FR-012**: Mono MUST fill the branch and the body with a single color and draw the lines between
  neighboring loops, the flecks, the eyes and the tongue in the paper (cut-out) color.
- **FR-013**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-014**: The yellow juvenile morph MUST be drawn with a yellow body and white blotches edged in a dark
  color, and MUST NOT use green anywhere on the animal.
- **FR-015**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.
- **FR-016**: The spinner MUST NOT offer a red juvenile morph. Red hatchlings are recorded only in some
  populations of _Morelia azurea_ and were never recorded in _Morelia viridis_.

### Key Entities

- **Green tree python spinner**: one of the "spinners" of the spinner core. Its species ID is
  `green-tree-python`.
- **Palette**: body (green), seam (the darker line between neighboring loops and the edge of the juvenile
  blotches), spot (pale flecks), branch (brown), eye (dark), tongue.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains the rise and fall of the loops (without a break) and
  one shift of the head.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no eyelids, no fangs, no rattle, no prey and no regular white crossbars.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 2 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.

## Assumptions

- The two morph options are life stages, not breeds. Locality types named in the trade (such as Biak, Aru
  and Sorong) and line-bred color forms are out of scope: their appearance was not researched, the
  differences would be too small for this artwork, and under the 2020 revision the populations north of New
  Guinea's central highlands, on the Vogelkop Peninsula (where Sorong lies) and on Biak belong to _Morelia
  azurea_, not to this species.
- There is no red juvenile morph. General accounts written before the 2020 revision say that hatchlings are
  yellow or red, and red hatchlings are sold as green tree pythons, but a survey of 1090 animals found the
  yellow juvenile in every population of both species and the red juvenile only in some populations of
  _Morelia azurea_ (Natusch & Lyons 2021). Under the taxonomy this spec follows, a red juvenile would be a
  different species.
- Caudal luring is reported especially in juveniles and is said to diminish with age. The behavior can be
  combined with the adult colors because it has been observed beyond the juvenile stage too, but the
  combination that matches the reports best is the juvenile morph.
- The slight shift of the head in the default behavior, the size of the breathing motion, the dip of the head
  during a tongue flick, and the frequency and speed of the tail wriggle and of the tongue flicks are
  stylizations for the design, not a reproduction of the real thing.
- The number of loops (three, drawn as nested hanging loops), the tail hanging beside the loops instead of
  gripping the branch, the short twig on the branch, and the eye drawn as a plain dark dot (the shape of the
  pupil is not drawn) are simplifications for the design.
- The white streak through the eye of juveniles, the yellow belly, the blue markings some adults have, and the
  heat-sensing pits on the lips are too small to draw and are omitted.
- The colors are representative colors for the design, not a reproduction of individual variation. The color
  of the tongue is not taken from a source.
- Prey is not drawn.

## Sources

- The saddle coil ("loops a coil or two over the branches in a saddle position and places its head in the
  middle of its loops"), the large head clearly defined from the neck, the prehensile tail used to hold the
  branch, total length, the hatchling colors ("lemon-yellow with broken stripes and spots of purple and
  brown; or golden- or orange-red"), the white markings along the backbone of the Australian population, the
  northern and southern lineages and their ranges:
  [Green tree python — Wikipedia](https://en.wikipedia.org/wiki/Green_tree_python) (the article still
  describes the species in the broad sense, including the northern populations; its red hatchlings are
  not this species, see below)
- The resting posture ("coiled up and hanging on a horizontal branch or vine"), adults a brilliant green with
  a white-to-yellow dorsal ridge, juveniles bright yellow or brick red with "a series of white blotches edged
  in black or brown", the color change between six months and a year of age, an obligate ambush predator that
  does not move often, "Caudal luring has been observed, especially in juveniles, where the tip of the tail is
  used to attract small animals", the prehensile tail:
  [Morelia viridis — Animal Diversity Web](https://animaldiversity.org/accounts/Morelia_viridis/) (an account
  compiled from the literature by university students; not primary literature. It also describes the
  species in the broad sense; its brick-red juveniles are not this species, see below)
- Red juveniles occur only in _Morelia azurea_ ("The yellow juvenile morph occurs in all populations of
  _M. azurea_ and _M. viridis_, whereas the red morph occurs only in some populations of _M. azurea_ and at
  varying frequencies"): Natusch, D. J. D. & Lyons, J. A. (2021) "Geographic frequency and ecological
  correlates of juvenile colour polymorphism in green pythons (_Morelia azurea_ and _Morelia viridis_)."
  _Australian Journal of Zoology_ 68(2), 62–67.
  [doi:10.1071/ZO21002](https://doi.org/10.1071/ZO21002) (bibliographic details and the abstract, which
  contains the quoted sentence, confirmed with Crossref. The full text could not be read; the publisher's
  page refused automated access)
- Dangling and wiggling the tail as a lure, holding the branch with the tail when striking, the diamond-shaped
  head, white or yellow vertebral markings:
  [Green tree python — Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/green-tree-python) (a
  zoo's explainer)
- Caudal luring in this species: Murphy, J. B., Carpenter, C. C. & Gillingham, J. C. (1978) "Caudal Luring in
  the Green Tree Python, _Chondropython viridis_ (Reptilia, Serpentes, Boidae)." _Journal of Herpetology_
  12(1), 117–119. [doi:10.2307/1563521](https://doi.org/10.2307/1563521) (bibliographic details confirmed
  with Crossref. The full text could not be read. That the behavior was seen in young snakes and diminished
  with age is taken from a secondary account of the paper:
  [Python luring behavior — Why Evolution Is True](https://whyevolutionistrue.com/2012/05/27/python-luring-behavior/),
  a biologist's blog, which also shows a video of a nearly adult animal luring)
- Caudal luring in general (the tail is waved or wriggled and taken for a worm; the predator stays
  stationary; most snakes that do it are juveniles):
  [Caudal luring — Wikipedia](https://en.wikipedia.org/wiki/Caudal_luring) (the article does not mention this
  species)
- The color change from yellow juveniles to green adults: Wilson, D., Heinsohn, R. & Endler, J. A.
  (2007) "The adaptive significance of ontogenetic colour change in a tropical python." _Biology Letters_
  3(1), 40–43. [doi:10.1098/rsbl.2006.0574](https://doi.org/10.1098/rsbl.2006.0574) (bibliographic details
  confirmed with Crossref. The full text could not be read; the publisher's page refused automated access)
- The northern populations as a separate species, _Morelia azurea_: Natusch, D. J. D. et al. (2020) "Species
  delimitation and systematics of the green pythons (_Morelia viridis_ complex) of melanesia and Australia."
  _Molecular Phylogenetics and Evolution_ 142, 106640.
  [doi:10.1016/j.ympev.2019.106640](https://doi.org/10.1016/j.ympev.2019.106640) (bibliographic details
  confirmed with Crossref. The full text could not be read),
  [Morelia azurea — Wikipedia](https://en.wikipedia.org/wiki/Morelia_azurea)
- The emerald tree boa's pattern ("a white irregular interrupted zigzag stripe or so-called 'lightning bolts'
  down the back") and its resemblance to this species by convergent evolution:
  [Emerald tree boa — Wikipedia](https://en.wikipedia.org/wiki/Emerald_tree_boa)
- A snake's eyelids are a fixed transparent scale; the forked tongue carries particles to Jacobson's organ:
  [Snake — Wikipedia](https://en.wikipedia.org/wiki/Snake); Schwenk, K. (1994) "Why Snakes Have Forked
  Tongues." _Science_ 263(5153), 1573–1577.
  [doi:10.1126/science.263.5153.1573](https://doi.org/10.1126/science.263.5153.1573) (bibliographic details
  confirmed with Crossref. The full text could not be read; the publisher's page refused automated access)
- Not confirmed: tongue-flicking is cited as a behavior of snakes in general; no source specific to this
  species was found (the species accounts above mention sight and heat pits for finding prey, not the tongue).
  How the tail moves during luring in this species (the speed and the shape of the wriggle) could not be read
  in the primary paper. Whether adults in the wild lure with the tail is not confirmed beyond the secondary
  account above. The appearance of the trade's locality types was not researched, because they are not
  offered. The animals in the 1978 luring paper were captive, and whether they would now be assigned to
  _Morelia viridis_ or to _Morelia azurea_ is not known.
