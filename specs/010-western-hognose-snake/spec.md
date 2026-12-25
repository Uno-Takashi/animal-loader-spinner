# Feature Specification: Western hognose snake spinner

**Feature Branch**: `010-western-hognose-snake` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Western hognose snake (Plains hog-nosed snake) / セイブシシバナヘビ                                                         |
| Scientific name              | _Heterodon nasicus_                                                                                                         |
| Classification               | Squamata, Colubridae                                                                                                        |
| Distribution                 | From southern Canada through the central United States to northern Mexico. Dry prairies with sandy or gravelly soil         |
| Why chosen                   | A pet snake loved for its upturned snout and its short, stout build. It has a trick no other species here has: playing dead |

What makes this species distinctive (what the motion and the shape take in):

- **Upturned snout**: the scale at the tip of the snout (the rostral scale) curves upward and ends in a point.
  It is the origin of both the English and the Japanese name. From directly above, and from directly below,
  it shows as the point that a short, broad head narrows to; from the side it shows as a tip that turns up.
- **Short, stout body**: a stocky snake, mostly 40–60 cm in total length (large females grow longer). The
  tail is short.
- **Playing dead**: when bluffing does not work, it writhes, rolls onto its back, opens its mouth, lets its
  tongue hang out and stops moving. After a while it rights itself. This is the behavior the genus is known
  for, and it has been confirmed in wild animals of this species.
- **Bluffing with a spread neck**: when cornered, it flattens its head and neck (like a cobra's hood), hisses
  loudly and lunges. It lunges **with the mouth closed** and does not bite (a bluff).
- **Digging with the snout**: it uses the upturned snout like a spade, to burrow into sandy soil and to dig
  out toads buried in the sand.
- **Blotches and a black belly**: the back has a row of dark, squarish blotches from head to tail on a tan to
  grayish-brown ground. Much of the belly is black.
- **No eyelids**: the eyes are covered by a transparent scale and it does not blink. The eyes stay open while
  it plays dead.

## Behavior options (`behavior`)

| ID           | Name               | Description                                                                                                                                                                                                                                                                           | Default |
| ------------ | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `play-dead`  | Play dead          | Writhes, then turns about its long axis, from head to tail, until it lies belly-up and shows the black belly. It opens its mouth, lets its tongue hang out and lies still, and then turns on the same way, from the head, until it lies on its belly again (no spread neck, no lunge) | ✔       |
| `hood-bluff` | Hood bluff         | Lying on its belly, it flattens its neck and ripples it slightly with each hiss. Twice per cycle it lunges a short way with the mouth closed and pulls back (it does not roll over and does not open its mouth)                                                                       |         |
| `dig`        | Dig with the snout | Lying on its belly, it sweeps its head from side to side while pushing the snout forward, throwing grains of sand to either side (no spread neck, it does not roll over)                                                                                                              |         |

"Hood bluff" is a bluff meant to drive the opponent away; "play dead" is the passive defense used when that
bluff has failed. Their meanings differ. "Dig with the snout" is foraging and burrowing, not defense. They are
never mixed within one behavior. It does not blink in any behavior.

## Morph options (`morph`)

These were chosen from the color variants fixed in captive breeding: single-gene morphs whose trade names are
widely used. Only the colors and the number of blotches differ; the shape and the motion are the same.

| ID         | Name             | Appearance                                                                                                                                       | Default |
| ---------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `normal`   | Normal           | Dark brown squarish blotches on a tan ground. The belly is black                                                                                 | ✔       |
| `albino`   | Albino           | Produces no black pigment (melanin). Orange blotches on a pale yellow-orange ground. The eyes are red to pink, and the belly is not black either |         |
| `anaconda` | Anaconda (Conda) | Fewer blotches: the dorsal blotches are small and widely spaced. The colors are the same as Normal, and the belly is black                       |         |
| `arctic`   | Arctic           | High contrast: blackish-brown blotches stand out on a pale, grayish ground                                                                       |         |
| `axanthic` | Axanthic         | Less yellow pigment: dark gray to black blotches on a gray ground                                                                                |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a hognose snake by playing dead on its back (Priority: P1)

A person looking at the spinner sees a western hognose snake from directly above. It writhes, turns over
about its long axis starting at the head, shows its black belly, opens its mouth and lets its tongue hang
out, lies still for a while, and then rights itself from the head (the default behavior, "play dead"). The
turn reads as the animal rolling over, not as a face being mirrored or swapped for another one. The
repetition conveys that something is loading.

**Why this priority**: Playing dead is the behavior the hognose snakes are known for, and it is what tells
this species apart from other pet snakes.

**Independent Test**: Show the spinner, watch one cycle, and confirm that it goes belly-down → belly-up (the
head turns with its outline kept, the belly appears from head to tail, the mouth opens, the tongue comes
out) → belly-down, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the start of the cycle is watched, **Then** it lies on its belly
   with the dorsal blotches showing, and writhes slightly from side to side. The head is short and broad,
   barely wider than the neck it continues, and narrows to a pointed snout; the eyes are on its sides.
2. **Given** a spinner on screen, **When** the head turns over, **Then** its outline stays (a little
   narrower halfway, when it is seen from its side): the markings of the back slide off by one edge while
   the underside slides in from the other, and one eye crosses the head. The head never shrinks to nothing
   and is never replaced by a different drawing.
3. **Given** a spinner whose head has turned, **When** it is watched further, **Then** the black belly
   appears from head to tail (the dorsal blotches are hidden in the same order), behind a narrower stretch
   of body that travels along with it.
4. **Given** a spinner that has rolled belly-up, **When** the head is watched, **Then** it is seen from
   below, with the same outline and the same pointed snout: the mouth is wide open, with its lining showing
   around the lower jaw, and the tongue hangs out of it. Both eyes are open.
5. **Given** a spinner that has rolled belly-up, **When** it is watched further, **Then** it lies still for a
   while, and then the back returns from the head, turning on in the same direction.
6. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the pose does not jump at
   the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a row of dark brown squarish blotches on a tan body, and the black belly shows when
it is belly-up. In mono it is drawn as a single-color body with the blotches cut out, and the belly shows as
a cut-out band. In both, the outline (a short, stout body, a short head barely wider than the neck, a pointed
snout) identifies it as a hognose snake.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the difference between the back and the belly are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is tan and the blotches are dark
   brown. There is a dark band across the top of the head between the eyes, a dark stripe behind each eye,
   and there are large blotches on the neck.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the body
   stands out from the background on both, and the difference between the back (cut-out blotches) and the
   belly (a cut-out band) shows that it has rolled over.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (play dead / hood bluff / dig with the snout) and a morph (Normal, Albino,
Anaconda, Arctic, Axanthic). With nothing specified, it is the Normal morph playing dead.

**Why this priority**: Keepers want to pick the morph closest to their own animal. The behavior options let
the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "hood bluff" behavior, **When** one cycle is watched, **Then** the neck
   flattens out to both sides and ripples slightly while it is spread.
2. **Given** a spinner with the "hood bluff" behavior, **When** one cycle is watched, **Then** the head
   lunges a short way forward and pulls back twice. The mouth stays closed and the tongue does not come out.
3. **Given** a spinner with the "dig with the snout" behavior, **When** one cycle is watched, **Then** the
   head sweeps from side to side while moving forward, and grains of sand fly to either side of the snout.
4. **Given** a spinner with the "hood bluff" or the "dig with the snout" behavior, **When** it is viewed,
   **Then** it does not roll over, and neither the belly nor an open mouth is visible.
5. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
6. **Given** a spinner with the "Albino" morph, **When** the belly-up pose is viewed, **Then** no near-black
   color is used anywhere (the belly is not black either).
7. **Given** a spinner with the "Anaconda" morph, **When** it is viewed, **Then** the dorsal blotches are
   smaller and sparser than in Normal. The markings of the head and the neck remain.
8. **Given** a spinner with the "Axanthic" morph, **When** it is viewed, **Then** no yellow or brown is used
   anywhere (except inside the mouth and on the tongue).

---

### Edge Cases

- At small sizes the blotches, the eyes and the tongue may blur together. The thick body bent into an S must
  remain, and so must the body color changing from head to tail (in "hood bluff", the width of the neck
  changing; in "dig with the snout", the head swinging).
- With reduced motion (prefers-reduced-motion), it stops in every behavior lying on its belly, with the neck
  not spread and the mouth closed (playing dead is an act shown through motion, so it is not made a still
  picture).
- Even with a different speed multiplier, the swap of back and belly must not look like "flashing" (it is
  swapped by a motion that travels from head to tail).
- It must not leave the frame when the neck is spread, when the head lunges, when the tongue hangs out or
  when the grains of sand fly.

## Clarifications

### Session 2026-12-25

- Q: Reviewing the published catalog, the owner found that the animation in which the face flips over looks
  unnatural, and that the face in the first state, seen from above, looks unnatural too. How should the
  head and the turn be drawn? → A: The head is drawn from above as a short, broad head that continues the
  neck and narrows to the pointed snout, with the eyes on its sides and the dark head markings (FR-003,
  FR-004). The turn onto the back is drawn as a roll about the long axis that travels from the head along
  the body, with the outline of the head kept (FR-005a). Belly-up, the head is drawn from below instead of
  in profile, still with the open mouth and the lolling tongue (FR-001, FR-006, FR-007).
- Q: Looking at the redrawn head with fresh eyes, three things still looked off: the pair of oval blotches
  on the neck could be taken for a second, larger pair of eyes (and, with the neck spread, for the
  spectacle marking of a cobra's hood, which FR-011 forbids); the narrow stretch that travels along the body left a
  visible notch on the inside of each bend; and the eye that passes around the edge of the head showed
  for a moment as a hairline outside the outline. How are they drawn? → A: The long blotch on each side
  of the neck is a streak that is blunt behind the head and tapers to a point toward the body. The narrow
  stretch is only a little narrower than the body (the same proportion as the head halfway through its
  turn). The eye that passes around the edge is squashed away just inside the outline.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the western hognose snake as seen from directly above, in every pose.
  When it is belly-up, what is seen from above is its underside (of the body and of the head). No part MUST
  be drawn in profile.
- **FR-002**: The body MUST be short and stout and bent into an S. The tail MUST be short and taper to a fine
  point.
- **FR-003**: The head MUST be short and barely wider than the neck (wider by less than a fifth), MUST
  continue the neck without a step, and MUST narrow to a pointed snout at its tip (the upturned rostral
  scale, seen from above). There MUST be a round eye on each side, inside the outline.
- **FR-004**: The back MUST have a row of dark squarish blotches from the neck to the tail. The head MUST
  have a dark band across its top between the eyes and a dark stripe behind each eye, and the neck MUST have
  large blotches.
- **FR-005**: In the "play dead" behavior, it MUST go belly-down → writhing → belly-up → lying still →
  belly-down, in this order (signature behavior). When it rolls over and when it rights itself, the dorsal
  blotches and the belly MUST be swapped in order from head to tail.
- **FR-005a**: The roll MUST read as a turn about the long axis of the body. On the head and the neck, the
  outline MUST stay while what is drawn on the back leaves by one edge and what is drawn on the underside
  enters from the opposite edge; halfway, the head is seen from its side and MAY be a little narrower.
  Righting MUST turn on in the same direction. The head MUST NOT be squashed to nothing, mirrored, or
  replaced by a different drawing of a head. Along the body, the stretch that is turning MUST be drawn
  narrower, and it MUST travel from head to tail together with the front between back and belly.
- **FR-006**: While it is belly-up, the head MUST be drawn from below, with the same outline and the same
  pointed snout as from above. The mouth MUST be wide open (its lining shows around the lower jaw, which is
  pulled back) and the tongue MUST hang out of it, over the lip.
- **FR-007**: The eyes MUST stay open while it is belly-up. The eyes MUST NOT be drawn closed or as "×" (it
  has no eyelids, and it keeps watching the threat while it plays dead). It MUST NOT blink in any behavior.
  The eyes are on the sides of the head, so both MUST show from above and from below; an eye MUST NOT be out
  of sight while the snake lies still (during the turn one eye crosses the head and the other passes around
  its edge).
- **FR-008**: In the "hood bluff" behavior, the neck MUST flatten out to both sides and ripple slightly while
  spread, and the head MUST lunge a short way forward and pull back twice per cycle. The mouth MUST NOT open,
  and no fangs and no bite MUST be drawn (the lunge is a bluff made with the mouth closed).
- **FR-009**: In the "dig with the snout" behavior, the head MUST sweep from side to side while pushing
  forward, and grains of sand MUST fly to either side of the snout.
- **FR-010**: Behaviors MUST NOT be mixed: in "play dead" the neck does not spread, the head does not lunge
  and no sand flies. In "hood bluff" and "dig with the snout" it does not roll over, the mouth does not open
  and the tongue does not hang out. In "dig with the snout" the neck does not spread.
- **FR-011**: Features of other snakes MUST NOT be drawn: a rattle, segments or a bulge at the tip of the
  tail (its pattern resembles a rattlesnake's, but it has none), a triangular head much wider than the neck,
  vertical slit pupils, front fangs, a spectacle marking on the spread neck, or a pose with the front of the
  body raised upright (it is not a cobra).
- **FR-012**: Blood, feces and musk (which can accompany playing dead) MUST NOT be drawn.
- **FR-013**: The color default (Normal) MUST be drawn with dark brown blotches on a tan body and a
  near-black belly.
- **FR-014**: Mono MUST fill the body with a single color, draw the blotches, the belly, the eyes and the
  inside of the mouth in the paper (cut-out) color, and draw the tongue in the ink color.
- **FR-015**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-016**: The "Albino" morph MUST NOT use near-black colors (it produces no black pigment; the belly is
  not black either). The eyes MUST be drawn in a reddish color.
- **FR-017**: The "Anaconda" morph MUST make the dorsal blotches smaller and sparser. The blotches MUST NOT
  disappear completely (a patternless body is the Superconda, which carries two copies of Anaconda and is a
  different thing). The markings of the head and the pair of long blotches of the neck MUST remain.
- **FR-018**: The "Axanthic" morph MUST NOT use yellow or brown tints for the body, the blotches, the belly
  or the eyes. The "Arctic" morph MUST have a lighter ground and darker blotches than Normal (high contrast).
- **FR-019**: A morph MUST change only the colors and the number of blotches, and MUST NOT change the shape
  or the motion. When adding a morph that is not in the table above, confirm that it really exists and write
  it into the spec.

### Key Entities

- **Western hognose snake spinner**: one of the "spinners" of the spinner core. Its species ID is
  `western-hognose-snake`.
- **Palette**: body (tan), blotches (dark brown), belly (near black), eyes (dark), inside of the mouth (pale
  pink), tongue (dark red). The colors change per morph.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of "play dead" contains one roll onto the back, a time lying still and one righting.
  One cycle of "hood bluff" contains one spreading of the neck and two lunges of the head. One cycle of "dig
  with the snout" contains the side-to-side sweep of the head (without a break) and one push forward.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork and the motion contain no blink, no closed eyes, no fangs, no open-mouthed bite, no
  rattle at the tip of the tail, no vertical slit pupils, no spectacle marking and no blood.
- **SC-004**: The mono variant is recognizable on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 5 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the number of blotches.

## Assumptions

- The default palette is based on the wild type (Normal). Four single morphs were chosen. Combination morphs
  (Snow = Albino + Axanthic, Toxic and others), the forms with two copies of the same gene (Superconda =
  patternless, Super Arctic) and other single morphs (Toffeebelly, Lavender, Caramel, Leucistic and others)
  are out of scope. The colors are representative colors for the design, not a reproduction of individual
  variation.
- Toffeebelly (Toffee) was a candidate, but its appearance and inheritance could not be confirmed in a source
  that could be opened and read, so it was left out.
- The belly color differs between sources (see "What could not be confirmed" below). The artwork shows it as
  one black band. The yellow, orange and white patches along the edge of the belly are not drawn.
- When really playing dead, the body lies in a loose loop or an irregular shape. There is one artwork
  whatever the behavior, so the S pose is kept and the back and the belly are swapped. The order of righting
  (from the head), the direction of the turn (righting turns on the same way instead of turning back) and
  the allotment of time within the cycle are a stylization for the design.
- The narrower stretch that travels along the body, and the slightly narrower head halfway through the
  turn, mark the part that is on its side at that moment. They are a stylization: how much narrower a real
  hognose snake looks from its side was not measured, and a real body does not pinch. The stretch is
  therefore only a little narrower than the rest of the body (the same proportion as the head halfway
  through its turn), so that the outline of the body stays smooth around the bends.
- Seen from above, a snake lying on its back shows the underside of its head. The lower jaw is drawn in the
  body color, shorter than the upper jaw because the mouth is agape, with the lining of the mouth around
  it. The eyes are drawn at the same places as from above, because they are on the sides of the head. The
  real colors of the chin and the throat were not looked up; they are drawn in the body color.
- The large blotches of the neck are drawn as a long blotch on each side and a shorter one between them.
  Each long blotch is a streak, blunt behind the head and tapering to a point toward the body, so that it
  reads as a marking and is not taken for an eye or, when the neck is spread, for an eye spot. Their number
  and shape are a choice for the design.
- When really spreading the neck, it raises its head and neck a little off the ground. Seen from directly
  above, only the change in width is drawn. The hiss is shown by rippling the neck slightly. The frequency of
  the lunges is a stylization for the design too.
- The motion of the head when digging (sweeping from side to side) follows a general account of the hognose
  snakes. The grains of sand are the minimum prop needed to show that it is digging; the ground is not drawn.
- There are really about 35–40 dorsal blotches, and rows of smaller blotches along the sides. The artwork
  reduces them to about 18 and does not draw the side blotches.
- The keels of the scales are not drawn.
- The eyes are small, so each is one dark circle; the iris and the pupil are not drawn separately.
- It has enlarged teeth at the rear of the mouth and a very mild venom, but they are deep in the mouth and
  cannot be seen from outside, so they are not drawn.

## Sources

- Playing dead is observed in wild western hognose snakes (simulated predatory attacks on 27 snakes
  encountered in the field; the latency to the onset of death-feigning and its duration were measured. Larger
  snakes death-feigned for longer, and death feints started sooner at higher temperatures): Durso, A. M. &
  Mullin, S. J. (2014) "Intrinsic and Extrinsic Factors Influence Expression of Defensive Behavior in Plains
  Hog-Nosed Snakes (_Heterodon nasicus_)." _Ethology_ 120(2), 140–148.
  [doi:10.1111/eth.12188](https://doi.org/10.1111/eth.12188) (bibliographic details and abstract confirmed
  with Crossref. The full text could not be read; the publisher's page answers 403 to automated requests)
- The pose of playing dead (rolls onto its back, mouth agape, tongue lolling), flattening the ribs of the neck
  to "hood" like a cobra, the loud hiss, striking repeatedly with a closed mouth, the sharply upturned snout
  used for digging and burrowing in loose sandy soils, the wild-type colors (a ground color of tan, brown,
  gray or olive with darker, somewhat square blotches or bars), the belly (glossy black scales, often
  interspersed with white, yellow or orange):
  [Western Hognose Snake Care Sheet — Reptiles Magazine](https://reptilesmagazine.com/western-hognose-snake-care-sheet/)
  (an explainer for keepers. The passage is "The snake rolls over onto its back, with mouth agape and lolling
  tongue.")
- Flattening the head and neck into a cobra-like hood and hissing, playing dead by opening its mouth, rolling
  upside down and releasing a foul-smelling musk, the upturned rostral scale and digging in sandy soil with
  it, the colors (a row of brown blotches on a light brown or tan ground):
  [Plains Hognose Snake — Jewel Cave National Monument, U.S. National Park Service](https://www.nps.gov/jeca/learn/nature/plains-hognose-snake.htm)
  (confirmed by fetching the page; a plain `curl` request to it times out)
- Rearing back and flattening the head, taking deep breaths that inflate the body and hissing very loudly,
  striking at objects but typically with the mouth closed, turning belly up and feigning death when the bluff
  fails, using the upturned nose to dig for toads buried in the sand, about 40 dorsal spots, dark brown bands
  across the top of the head and behind the eyes, the range, the preference for dry sandy areas, the larger
  teeth at the back of the mouth and the extremely mild venom:
  [_Heterodon nasicus_ — Animal Diversity Web](https://animaldiversity.org/accounts/Heterodon_nasicus/)
  (a university museum's account. It also says "They are not known to bite, even in self defense")
- A medium-sized, stocky snake (up to 60 cm in total length), the upturned scale at the tip of the nose, the
  keeled back scales, 35–40 dark blotches on a gray or tan back, the belly and the underside of the tail
  mainly black, flaring its neck, hissing and sometimes striking before rolling onto its back and feigning
  death, digging some of its prey out of sand with its snout:
  [Plains Hog-nosed Snake — Illinois Natural History Survey, Herpetology Collection](https://herpetology.inhs.illinois.edu/resources/species-lists/ilspecies/plains-hog-nosed-snake/)
- The stout body, the upturned rostral scale, flattening the neck like a cobra, hissing and making "mock" or
  "bluff" strikes with the mouth closed, playing dead when that fails, being an adept burrower, the other
  common names (bluffer, spreadhead snake, Texas rooter and others), more than 50 color morphs bred in
  captivity: [Western hognose snake — Wikipedia](https://en.wikipedia.org/wiki/Western_hognose_snake)
- Letting the tongue hang out of the mouth while playing dead, still watching the threat while appearing to
  be dead, digging in sandy soil with a sweeping, side-to-side motion of the upturned snout:
  [Hognose — Wikipedia](https://en.wikipedia.org/wiki/Hognose) (an article on the three genera called
  hognose snakes. Playing dead is described for the North American genus _Heterodon_. The sentence on how
  they dig has no citation attached)
- Playing dead in the western hognose snake has been reported in a scientific journal: Kroll, J. C. (1977)
  "Self-Wounding While Death Feigning by Western Hognose Snakes (_Heterodon nasicus_)." _Copeia_ 1977(2), 372. [doi:10.2307/1443918](https://doi.org/10.2307/1443918) (bibliographic details confirmed with Crossref.
  The full text could not be read. As the title says, it reports snakes wounding themselves while
  death-feigning)
- Morphs (wild type = darker square blotches or bars from head to tail; Albino = a complete absence of
  melanin, an overall red, orange or yellow coloration; Anaconda = an incompletely dominant trait with widely
  spaced spots and a dark belly; the Super Anaconda bred from two Anacondas is patternless apart from a few
  markings on the head; Arctic = high-contrast coloring with darker spots and a lighter body; Axanthic =
  reduced yellow and red pigment, a cleaner black-and-white coloration that sometimes borders on gray):
  [Hognose Snake Morphs — A-Z Animals](https://a-z-animals.com/animals/snake/snake-facts/hognose-snake-morphs/)
  (an explainer for keepers)
- Morphs (Albino = simple recessive, red, yellow and orange hues and bright red eyes; Anaconda = incomplete
  dominant, a faded and reduced dorsal pattern with a nearly all-black belly; Superconda = almost completely
  patternless, most keep the head markings; Arctic = incomplete dominant, a high-contrast pattern; Axanthic =
  simple recessive, produces no yellow pigment and looks nearly gray while keeping the wild-type pattern):
  [Hognose Snake Morphs — Reptile Advisor](https://www.reptileadvisor.com/hognose-snake-morphs/) (an explainer
  for keepers)
- Having no eyelids, with the eyes covered by a transparent scale (the brille):
  [Brille — Wikipedia](https://en.wikipedia.org/wiki/Brille) (a finding about snakes in general)

What could not be confirmed:

- The inheritance of the morphs is taken from explainers for keepers only; it was not confirmed in the
  genetics literature. MorphMarket's Morphpedia (the pages `albino/`, `axanthic/`, `arctic/` and `conda/`
  under `https://www.morphmarket.com/morphpedia/hognose-snakes/`), the reference breeders use, answers 403 to
  automated requests and could not be opened.
- That the ground color of Arctic is grayish with very little yellow or brown was read only in a search
  result excerpt of that Morphpedia page. The sources that could be opened say only "a lighter body" and
  "darker spots". The gray tone of the artwork is therefore a choice for the design; the requirement (FR-018)
  asks only for the contrast.
- The belly color differs between sources. The Illinois Natural History Survey writes "mainly black",
  Reptiles Magazine "glossy black scales, often interspersed with white, yellow or orange", Animal Diversity
  Web "mainly white, but black underneath the tail", and the National Park Service "tan or light yellow".
  Black was chosen, following the research institution that holds specimens (the Illinois Natural History
  Survey).
- That the pupils are round was not written in the sources that were opened. The artwork shows each eye as
  one circle, so the shape of the pupil is not drawn.
- The order of righting after playing dead (from the head) was not confirmed in a source. The only basis is
  that Durso & Mullin (2014) measured the "duration", so the behavior has an end (the snake rights itself).
  Which way a snake turns when it rolls over and when it rights itself was not confirmed either.
- What the head looks like from below while it plays dead (the color of the chin and the throat, how far the
  lower jaw is pulled back) was not confirmed in a source that describes it; the sources say only that the
  mouth is agape and the tongue lolls. The exact number and shape of the neck blotches were not confirmed
  either (Animal Diversity Web says only that there are dark bands across the top of the head and behind
  the eyes).
- The well-known statement that a snake turned upright while playing dead rolls back onto its back is given
  by Wikipedia for the genus _Heterodon_ (citing Burghardt & Greene 1988, which was not opened); it was not
  confirmed for the western hognose snake in particular, and it is not drawn.
- Sweeping the head from side to side when digging rests only on Wikipedia's article on the hognose snakes,
  in a sentence without a citation; it was not confirmed in the primary literature.
- The speed of the rippling neck, the frequency of the lunges and the speed of digging were not confirmed in
  a source (as written under Assumptions, they are a stylization for the design).
