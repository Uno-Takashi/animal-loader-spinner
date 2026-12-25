# Feature Specification: Saltwater crocodile spinner

**Feature Branch**: `026-saltwater-crocodile` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Saltwater crocodile (also estuarine crocodile) / イリエワニ                                                                                                                                            |
| Scientific name              | _Crocodylus porosus_                                                                                                                                                                                   |
| Classification               | Crocodilia, Crocodylidae                                                                                                                                                                               |
| Distribution                 | From eastern India and Sri Lanka through Southeast Asia to northern Australia and Micronesia: coastal mangroves, river deltas and rivers. There are a few old records of animals that drifted to Japan |
| Why chosen                   | The largest living reptile, well known in Japan from zoos and from the name "イリエワニ". Its "death roll" is a spin around the long axis of the body: a spinner that the animal itself performs       |

What makes this species distinctive (what the motion and the shape take in):

- **Death roll**: it tears large prey into pieces it can swallow by biting on and spinning its whole body
  around its long axis. In the alligator, where the mechanics were filmed, the roll starts after the head and
  the tail are bent to one side (a C-shape) and the four limbs are pressed against the body; the head, the
  body and the tail then each spin around their own axis, and the trunk stays straight. The bend was measured
  from above, with the animal's back toward the camera and its head, body and tail level: it lies in the
  horizontal plane. Seen from the side it points toward the viewer, so it does not bow the animal up or down.
- **Floats with only its eyes and nostrils out of the water**: the eyes and the nostrils sit on top of the
  head. It waits for prey hidden in the water with only the nostrils, the eyes and part of the back exposed,
  and it also goes into the water like this when it has become too hot.
- **Mouth gaping**: crocodilians rest with the mouth held wide open. Gaping lowers the temperature of the
  head when the head is in the sun, but it has also been seen at night, and its function is not settled.
- **A heavy head with a broad snout**: the snout is wide compared with most crocodiles, and a pair of ridges
  runs from the eyes along the middle of the snout.
- **Teeth that show with the mouth closed**: as in every true crocodile, upper and lower teeth both stay
  visible when the mouth is shut, including the large fourth tooth of the lower jaw (in alligators the lower
  teeth are hidden).
- **Little armor on the neck**: it has fewer armor plates on its neck than other crocodilians. The back
  carries rows of low keeled scutes, and the top of the tail a saw-toothed crest.
- **Dark above, pale below**: adults are a dark greenish drab with a few lighter areas, the tail has dark
  bands, and the underside is white or yellow at every age.

## Behavior options (`behavior`)

| ID           | Name         | Description                                                                                                                                                                                                                                                                                                                                                                                                                        | Default |
| ------------ | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `death-roll` | Death roll   | Presses its limbs against the body, lifts its tail into line with the body, and spins three times around one straight long axis (back up → belly toward the viewer → belly up → back toward the viewer). The bend of the head and the tail that goes with the roll points toward the viewer, so it shows only as a slight shortening of the head and the tail. Then it stretches out, lowers its tail and puts its limbs out again | ✔       |
| `float`      | Low float    | Hangs at an angle under a water surface, sinking slowly until only the eye and the nostril stay above the surface, holds there, and rises a little again. The mouth stays shut                                                                                                                                                                                                                                                     |         |
| `gape`       | Mouth gaping | Lies still on land, slowly lifts the upper jaw (with the whole top of the head), holds the mouth wide open for a long time and slowly closes it. Only the breathing moves otherwise                                                                                                                                                                                                                                                |         |

The three belong to different situations (feeding in a burst of force / hiding in the water / resting on
land), so they are separate behaviors and are not mixed within one behavior.

## Morph options (`morph`)

It is treated as a wild species, with only the wild type. Crocodilians are not animals of the pet trade in
Japan (see Assumptions), and no fixed morph with a widely used trade name could be confirmed. The pale yellow,
black-spotted pattern of juveniles and rare leucistic animals are not offered as options.

| ID       | Name               | Appearance                                                                                                        | Default |
| -------- | ------------------ | ----------------------------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | An adult: dark greenish-drab back and sides with darker markings and dark tail bands, and a pale yellow underside | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a crocodile by its death roll (Priority: P1)

A person looking at the spinner sees a crocodile from directly side-on. It tucks its limbs, brings its tail
into line with its body and spins around one straight long axis, showing its dark back and its pale belly in
turn, then lowers its tail and puts its limbs out again. The motion repeats without a break and conveys that
something is loading.

**Why this priority**: The death roll is the behavior crocodilians are best known for, it is literally a spin,
and it is the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the limbs disappear against the
body before the first turn, that the body turns three times with the pale belly on top once per turn, that
the animal is straight from snout to tail tip at every moment of the turns, and that the pose does not jump
at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** before it starts to turn the
   crocodile presses its limbs against its body and brings its tail up into line with its body, and its head
   and tail become slightly shorter (they bend toward the viewer).
2. **Given** a spinner on screen, **When** the roll is watched, **Then** the body turns around its long axis
   three times, and in every turn the belly faces the viewer, then points up, then the back faces the viewer.
3. **Given** a spinner on screen, **When** the roll is watched, **Then** the head, the torso and the tail lie
   on one straight line that stays where it is: at no moment is the animal bowed up or down like a banana.
4. **Given** a spinner on screen, **When** the end of the cycle is watched, **Then** the crocodile is at its
   full length again, right side up, with its tail on the ground and its limbs out.
5. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn in a dark greenish drab with a pale yellow underside; in mono it is drawn as a
single-color silhouette with the eye, the line of the mouth and the dark markings cut out. In both, the
outline (long toothed jaws, an eye on top of the head, a low heavy body on short legs, a long tail with a
saw-toothed crest) identifies it as a crocodile.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the motion of each behavior are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the back and the sides are a dark greenish
   drab, the underside is pale yellow, and the tail has dark bands.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the roll, the sinking and the opening mouth can be seen.

---

### User Story 3 - Choose a behavior (Priority: P3)

A developer chooses a behavior (death roll / low float / mouth gaping). With nothing specified, it is the
death roll. There is one morph (the wild type).

**Why this priority**: The behavior options let the spinner be matched to the situation: a busy spin, a quiet
wait, or a slow idle.

**Independent Test**: Switch the behavior in turn, and confirm that the motion changes and that the artwork
does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "low float" behavior, **When** one cycle is watched, **Then** a water surface
   is shown, the crocodile hangs under it at an angle with its head level, and for most of the cycle only the
   eye and the nostril are above the surface.
2. **Given** a spinner with the "low float" behavior, **When** it is watched, **Then** the body does not
   spin and the mouth does not open.
3. **Given** a spinner with the "mouth gaping" behavior, **When** one cycle is watched, **Then** the upper
   jaw rises slowly together with the top of the head, the mouth stays wide open for longer than it takes to
   open, and it closes slowly.
4. **Given** a spinner with the "mouth gaping" behavior, **When** it is watched, **Then** there is no water,
   the body does not spin, and the mouth never snaps shut.

---

### Edge Cases

- At small sizes (around 16 pixels) the teeth, the eye and the markings may be lost. The silhouette of a long,
  low animal with long jaws and a long tail must remain, and so must the fact that it turns over (death
  roll), hangs at an angle under a line (low float) or opens its jaws (mouth gaping).
- With reduced motion (prefers-reduced-motion), every behavior stops in the same pose: the crocodile right
  side up on land, straight, limbs out, mouth shut, no water.
- In the death roll the body is edge-on for an instant at every quarter turn. A core along the axis keeps the
  body from vanishing at those instants.
- Three turns in 2.4 seconds is 1.25 turns per second, far below a flashing rate.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the saltwater crocodile as seen from directly side-on (head on the
  right).
- **FR-002**: The head MUST have long jaws with a deep, heavy snout, the eye raised on top of the head and a
  raised nostril at the tip of the snout, so that a level line can pass under both while the rest of the
  snout is below it. A ridge MUST run forward from the eye along the snout.
- **FR-003**: Teeth of the upper jaw AND of the lower jaw MUST be visible with the mouth closed, and one
  lower tooth near the front (the fourth) MUST be larger than the other lower teeth. The snout MUST NOT be
  drawn with only upper teeth showing (an alligator) and MUST NOT be drawn thin and rod-like or with a bulb
  at its tip (a gharial).
- **FR-004**: The back MUST carry a row of low scutes and the top of the tail a saw-toothed crest that is
  taller than the scutes of the back. The neck MUST carry no scutes. The scutes MUST NOT be drawn as tall
  spines, plates or a sail.
- **FR-005**: The tail MUST be about as long as the torso and neck together or longer, deep at its base and
  tapering to the tip, with dark bands.
- **FR-006**: The limbs MUST be short, with the hind limb larger than the forelimb, and at rest the feet MUST
  be on the ground under a low body.
- **FR-007**: In the "death roll" behavior, before the first turn the limbs MUST be pressed against the body,
  the tail MUST be brought into line with the torso, and the head and the tail MUST be drawn slightly
  shortened (the bend of the head and the tail, which points toward the viewer; the tail more than the head).
  All of this MUST stay so until the last turn has ended (signature behavior).
- **FR-008**: In the "death roll" behavior, the head, the torso and every part of the tail MUST each turn
  around their own long axis, all together, three times per cycle, always in the same direction: back up →
  belly toward the viewer → belly up → back toward the viewer. While they turn, they MUST lie on one straight
  line that does not move. The animal MUST NOT be drawn bowed up or down (a C in the plane of the picture)
  while it turns: the bend was measured in the horizontal plane, and a bow that stays up while the body
  flips under it reads as a rigid arc, not as a spin. The body MUST NOT rotate in the plane of the picture
  like a wheel, and MUST NOT tumble head over tail.
- **FR-009**: In the "death roll" behavior, the mouth MUST stay shut, and no water MUST be shown.
- **FR-010**: In the "low float" behavior, a water surface MUST be shown, the body MUST hang under it at an
  angle (tail lowest) while the head stays level, and for at least half of the cycle only the eye and the
  nostril (and at most the top of the head and a little of the back between them) MUST be above the surface.
- **FR-011**: In the "low float" behavior, the body MUST NOT spin, the mouth MUST NOT open, and the limbs MUST
  NOT paddle. The body MUST NOT be lifted out of the water.
- **FR-012**: In the "mouth gaping" behavior, the upper jaw MUST rise together with the whole top of the head
  (eye included) about the joint at the back of the jaws, while the lower jaw stays where it is. The lower
  jaw MUST NOT swing down on its own (in crocodilians the upper jaw is part of the skull).
- **FR-013**: In the "mouth gaping" behavior, the mouth MUST be held wide open for longer than it takes to
  open, and opening and closing MUST each take at least 1 second. The mouth MUST NOT snap shut (a snap is a
  bite or a threat, not gaping).
- **FR-014**: In the "mouth gaping" behavior, the body MUST NOT spin, and no water MUST be shown.
- **FR-015**: A tongue MUST NOT be drawn sticking out or moving (a crocodile's tongue is attached to the floor
  of the mouth), and prey, blood, bubbles and tears MUST NOT be drawn.
- **FR-016**: Color MUST be drawn with a dark greenish-drab back and sides, darker markings and tail bands,
  a pale yellow underside and pale teeth.
- **FR-017**: Mono MUST fill the body, the underside and the teeth with a single color and draw the eye, the
  line of the mouth, the ridge of the snout and the dark markings in the paper (cut-out) color. The water
  surface MUST be drawn in the ink color.
- **FR-018**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-019**: There MUST be only the one wild-type morph (Normal). Morphs whose existence has not been
  confirmed, and options for the juvenile pattern, MUST NOT be added.
- **FR-020**: The artwork without animation (the pose it stops in under reduced motion) MUST be the crocodile
  right side up, straight, limbs out, mouth shut, with no water and no pale belly showing through the middle
  of the body.

### Key Entities

- **Saltwater crocodile spinner**: one of the "spinners" of the spinner core. Its species ID is
  `saltwater-crocodile`.
- **Palette**: body (dark greenish drab), underside and teeth (pale yellow), markings (darker), eye
  (yellow-green), water surface (blue).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "death roll" behavior contains, in order: the limbs tuck and the tail lines up
  with the body, three full turns about one straight axis, the tail drops and the limbs come out.
- **SC-002**: One cycle of the "low float" behavior spends at least half of its time with only the eye and
  the nostril above the surface; one cycle of the "mouth gaping" behavior spends more time with the mouth
  wide open than opening it.
- **SC-003**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-004**: The artwork and the motion contain no alligator or gharial snout, no tall spines or sail, no
  scutes on the neck, no tongue, no prey, no lower jaw that drops on its own, no snapping jaws, no spin in
  the plane of the picture and no body bowed up or down during the roll.
- **SC-005**: The mono variant is recognizable on both a white and a black background.
- **SC-006**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-007**: All three behaviors can be displayed; changing the behavior changes the motion and does not
  change the artwork.

## Assumptions

- **This spinner is not an encouragement to keep a crocodile.** In Japan every species of the family
  Crocodylidae is a designated animal (特定動物, an animal that may harm people) under the Act on Welfare and
  Management of Animals. Since 1 June 2020 keeping a designated animal as a pet is prohibited; keeping one
  for a specific purpose such as a zoo or a research facility needs a permit from the prefectural governor
  (or the mayor of a designated city). The species was chosen because it is widely known, not because it is
  kept.
- The palette is based on an adult. The pale yellow juvenile with black stripes and spots is out of scope.
  The sources give adults as "much darker greenish-drab" or "golden tan to grey to black"; the body is drawn
  in a mid-dark olive so that the outline survives on a dark background.
- The head is drawn larger and the tail shorter than life (in a real adult the tail is about half of the
  total length), and the body is held a little off the ground so that the short limbs show in the outline.
  The teeth are drawn fewer and larger than life.
- The death roll is drawn without prey and without water, as the movement alone. The mechanics (limbs pressed
  against the body, head and tail bent, each part spinning around its own axis, the trunk straight) were
  measured in juvenile American alligators, not in this species. Three turns per cycle and 1.25 turns per
  second (measured: 1.6 per second in 0.29 m juveniles) are choices for the design.
- The bend of the head and the tail in the death roll is drawn in the horizontal plane, where it was measured
  (from above, with the animal's back toward the camera and its head, body and tail parallel to the water
  surface). For the viewer of this side-on picture that is a bend toward the viewer: the animal stays straight
  along its axis, and the head and the tail are only drawn shorter, to 0.92 and 0.86 of their length (a bend
  of about 23° and 31°). The measured bends (about 49° for the head and 103° for the tail) are much larger;
  drawn in full they would hide most of the tail behind the body, so they are drawn shallow. The shortening
  is held unchanged through the turns, so no bow ever appears: in the source each part turns around its own
  axis, and those axes keep their orientation in the tank while the animal turns under them (the tail "starts
  bent to the left side of the alligator" and is later "bent to the right side of the animal", "although still
  on the left side of the image"; see Sources). The C therefore keeps its place in space and does not go
  round with the body.
  The source says the head and the tail "could be flexed laterally, dorsally, or ventrally", so a bend up or
  down exists in real rolls; it is not drawn, because held still while the body flips it reads as a rigid
  bow (the first version of this spinner drew it so, and the owner found it unnatural).
- At rest the tail droops to the ground. Lifting it into line with the body before the roll is a choice for
  the design (the roll was filmed in water, where the tail does not rest on the ground), not a measured
  movement.
- In the death roll, the two views in which the animal is seen edge-on are drawn simply: a plain pale
  underside when the belly faces the viewer, and rows of scutes across the back with an eye on each side of
  the head when the back faces the viewer. In these views the body is drawn narrower than its side view (a
  real crocodile is wider than it is tall), so that the turning of the outline stays visible.
- In "low float", sinking and rising once per cycle, and the angle at which the body hangs, are a stylization
  for the design (a real animal can hold the pose without moving for a long time). The water is drawn only as
  its surface line; the body under it is drawn as it is, as in a cross-section.
- In "mouth gaping", the opening angle and the timing are a stylization; a real animal can hold its mouth open
  far longer. The inside of the mouth is not drawn. Gaping is shown on land (while basking), which is where it
  is usually described; it is not claimed here that this is the only place it happens.
- The behavior descriptions shipped with the component state only what was confirmed for this species or for
  crocodilians in general, and say that the function of gaping is not settled.

## Sources

- Appearance (wide snout; a pair of ridges from the eyes along the centre of the snout; oval scales; fewer
  armour plates on the neck than other crocodilians; adults a much darker greenish-drab with a few lighter
  tan or grey areas; tail grey with dark bands; ventral surface white or yellow at all ages; juveniles pale
  yellow with black stripes and spots), "death rolling" to tear large prey into manageable pieces, and the
  old records from Japan (Iwo Jima 1744, Amami Ōshima 1800, Toyama Bay 1932):
  [Saltwater crocodile — Wikipedia](https://en.wikipedia.org/wiki/Saltwater_crocodile) (an encyclopedia
  article; the Japanese records were not checked against their primary sources)
- Eyes and nostrils set on top of the head; broad snout less than twice as long as the head is wide; adults
  golden tan to grey to black with darker mottling; cream belly; it grabs prey and "will shake violently or
  roll to tear off a manageable piece":
  [Estuarine Crocodile — Australian Museum](https://australian.museum/learn/animals/reptiles/estuarine-crocodile/)
- It "usually hides in the water with only the nostrils, eyes, and part of the back exposed" when hunting, and
  when too hot goes "into the water with only their eyes and nostrils showing"; the pair of ridges on the
  snout; the colors of adults and juveniles:
  [_Crocodylus porosus_ — Animal Diversity Web](https://animaldiversity.org/accounts/Crocodylus_porosus/) (a
  university's species account; not confirmed in the primary literature)
- The death roll across crocodilians: Drumheller, S. K., Darlington, J. & Vliet, K. A. (2019) "Surveying death
  roll behavior across Crocodylia." _Ethology Ecology & Evolution_ 31(4), 329–347.
  [doi:10.1080/03949370.2019.1592231](https://doi.org/10.1080/03949370.2019.1592231) (bibliographic details
  confirmed with Crossref. The full text could not be read. The university's press release,
  [EurekAlert](https://www.eurekalert.org/news-releases/745393), says that 25 living species were tested and
  that all but Cuvier's dwarf caiman rolled; it does not name the saltwater crocodile, so **whether this
  species was among the animals tested is unconfirmed**. The roll of this species itself rests on the
  Wikipedia and Australian Museum statements above)
- The mechanics of the roll (a rapid rotation about the longitudinal axis of the body; it starts after the
  fore- and hindlimbs are pressed against the body and the head and tail are bent with respect to the body
  axis, by 49.2° and 103.3° on average; head, body and tail rotate around their individual axes of symmetry at
  1.6 Hz): Fish, F. E., Bostic, S. A., Nicastro, A. J. & Beneski, J. T. (2007) "Death roll of the alligator:
  mechanics of twist feeding in water." _Journal of Experimental Biology_ 210(16), 2811–2818.
  [doi:10.1242/jeb.004267](https://doi.org/10.1242/jeb.004267) (bibliographic details confirmed with Crossref;
  the abstract was read through Europe PMC. **The animals were juvenile American alligators**; that the
  saltwater crocodile rolls with the same posture is an assumption)
- The plane of the bend and the straight trunk, from the full text of the same paper
  ([article page](https://journals.biologists.com/jeb/article/210/16/2811/17002/Death-roll-of-the-alligator-mechanics-of-twist),
  the address Crossref gives for the DOI; it answers a plain automated request with HTTP 403):
  "The head, body and tail were bent into a C-shape."; "The head and tail could be flexed laterally, dorsally,
  or ventrally."; "Once the spin was initiated, the body remained relatively straight from the pectoral region
  to the pelvic region"; "The camera was mounted on a tripod 1.6 m above the aquarium."; the angles were
  measured at the start of the spin, when "the animal's dorsum was directed toward the camera" and the head,
  body and tail were parallel to the water surface; "The alligator first bends into a C-shape and then
  appresses its limbs against the body."; "At the end of the spin, the head, body and tail straighten out."
  (the page was read on 2026-12-25 through an automated page reader that returned these sentences as
  quotations; **the figures were not seen and the PDF could not be downloaded (HTTP 403), so the quotations
  were not checked against the typeset article**. The paper does not say in so many words that the C lies in
  the horizontal plane; that follows from the overhead camera and the two conditions under which the angles
  were measured)
- That the C keeps its place in space while the animal turns under it, from the caption of Fig. 3 on the same
  article page: "During the spinning maneuver, the rotational axes of the head, body and tail maintain a fixed
  relative orientation to the frame of reference of the aquarium."; "the tail starts bent to the left side of
  the alligator at 20 ms, but is bent to the right side of the animal by 120 ms, although still on the left
  side of the image."; "The head, body and tail all spin in the same rotational direction with the same
  angular speed." (a second automated reading of the page on 2026-12-25 returned these sentences, and the
  same sentences as above for the camera, the measuring conditions and the straight trunk; the reader gave
  the caption in pieces, which are joined here. **The figure itself was not seen and the wording was not
  checked against the typeset article**)
- Mouth gaping: Carl, N. J., Stewart, H. A. & Paul, J. S. (2020) "Unprovoked Mouth Gaping Behavior in Extant
  Crocodylia." _Journal of Herpetology_ 54(4), 418–426. [doi:10.1670/18-157](https://doi.org/10.1670/18-157)
  (bibliographic details and the abstract confirmed with Crossref: gaping is "ubiquitous throughout 24 extant
  members of Crocodylia", the proposed functions include thermoregulation, a nocturnal gape is reported, and
  the results are mixed. The species studied in detail were the American alligator and four other
  _Crocodylus_ species; **the full text could not be read, so that the saltwater crocodile was among the 24
  species, and the posture and place of its gaping, are unconfirmed**. A search-result summary of this paper
  cites Johnson (1974) for gaping lowering head temperature in _C. porosus_ with the head in the sun; that
  paper was not retrieved)
- Gaping lowers the heating of the head but hardly affects body temperature (in alligators): Spotila, J. R.,
  Terpin, K. M. & Dodson, P. (1977) "Mouth gaping as an effective thermoregulatory device in alligators."
  _Nature_ 265, 235–236. [doi:10.1038/265235a0](https://doi.org/10.1038/265235a0) (bibliographic details
  confirmed with Crossref; the full text could not be read)
- Designated animals in Japan (every species of Crocodylidae is listed; keeping one as a pet has been
  prohibited since 1 June 2020; a permit is needed for specific purposes such as zoos and research):
  [特定動物（危険な動物）の飼養又は保管の許可について — Ministry of the Environment](https://www.env.go.jp/nature/dobutsu/aigo/1_law/danger.html),
  [特定動物リスト — Ministry of the Environment](https://www.env.go.jp/nature/dobutsu/aigo/1_law/sp-list.html)
- Not confirmed in any source that was read: that the tongue cannot be protruded (general knowledge about
  crocodilians, used only as a reason not to draw one); that the upper jaw rises with the skull while the
  lower jaw stays (general anatomy: the upper jaw is part of the skull); the "minimum exposure" wording of
  the Northern Territory Government's Be Crocwise pages (the site refuses automated requests, HTTP 403, so it
  is not cited). The DOI links of the Drumheller, Fish and Spotila papers answer automated requests with 403
  or 503; the papers were confirmed through Crossref instead.
