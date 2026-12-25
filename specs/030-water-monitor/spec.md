# Feature Specification: Asian water monitor spinner

**Feature Branch**: `030-water-monitor` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Asian water monitor / ミズオオトカゲ (also "サルバトールモニター", "Salvator monitor")                                                                                                                                    |
| Scientific name              | _Varanus salvator_                                                                                                                                                                                                        |
| Classification               | Squamata, Varanidae                                                                                                                                                                                                       |
| Distribution                 | South and Southeast Asia, from Sri Lanka and northeastern India through mainland Southeast Asia to the Indonesian islands. It lives around rivers, lakes, swamps, mangroves and other lowland fresh and brackish wetlands |
| Why chosen                   | The best-known large monitor of Asia and a staple of zoos and of the keeping of large lizards. It is the monitor that lives in the water, which sets it apart from the stocky, short-tailed monitors of dry land          |

What makes this species distinctive (what the motion and the shape take in):

- **Swims with its tail**: when it swims it holds its limbs still against the sides of its body and drives
  itself with side-to-side undulations of the tail, mainly of the tail base. The trunk in front of the hips
  bends very little.
- **Long, laterally compressed tail**: the tail is muscular, flattened from side to side and carries a keel
  along its upper edge. It makes up about half of the total length or more (sources give "nearly 50 %", "about
  half" and "1½ times the body length"). It works as a paddle.
- **Long neck and elongated snout**: the head is flattened and elongate, and the neck is long. The whole
  animal is long and slender, not stocky.
- **Forked tongue**: the tongue is long and forked. On land the animal moves it in and out, smelling its
  surroundings. An old account calls the tongue blue.
- **Lashes its tail in defense**: when cornered it lashes its tail sideways against the intruder. The tail is
  an effective weapon.
- **Yellow ocelli on a dark ground**: the body is grayish, brownish or blackish, with pairs of yellow ocelli
  that form faint bands across the body. The tail of young animals has distinct yellow and black bands. The
  yellow markings fade as the animal ages.
- **Clawed toes**: every digit carries a large, curved claw. The toes are separate (not webbed).

Do not get the meaning or the mechanics wrong:

- Swimming is tail propulsion. The limbs do not paddle, and the trunk does not wriggle like a snake's.
- Flicking the tongue (smelling the surroundings on land) and lashing the tail (defense when cornered) have
  different meanings. They are separate behaviors and are not mixed within one behavior.
- The savannah monitor (_Varanus exanthematicus_) is stocky, with a short neck, a blunt snout and a short
  tail. This species must not take that outline.

## Behavior options (`behavior`)

| ID             | Name                 | Description                                                                                                                                                                                                                           | Default |
| -------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `swim`         | Swimming             | The limbs are held still against the sides of the body. The tail undulates from side to side without a break, the wave starting at the tail base and traveling to the tip. The head and trunk only sway slightly. The tongue stays in | ✔       |
| `tongue-flick` | Tongue-flicking walk | It walks on land (the limbs step in diagonal pairs, the body bends slightly with each step, the tail sways gently behind) and flicks its forked tongue out and back twice per cycle                                                   |         |
| `tail-lash`    | Tail lash            | It stands still on its four limbs, draws the tail to one side and lashes it across quickly, once per cycle. The limbs do not step and the tongue stays in                                                                             |         |

## Morph options (`morph`)

This is essentially a wild species: it has no line-bred morph trade comparable to the leopard gecko's. One
natural color form that is well known under a trade name is offered next to the wild type. It is a naturally
occurring melanistic population, not a breed. Only the colors and the pattern differ; the shape and the motion
are the same.

| ID             | Name                      | Appearance                                                                                                                                                             | Default |
| -------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`       | Normal                    | Dark olive-brown ground with rows of yellow ocelli across the back and yellow bands on the tail (the pattern of a young to young-adult animal)                         | ✔       |
| `black-dragon` | Black Dragon (melanistic) | The whole body is charcoal black, without the yellow ocelli and tail bands. The melanistic water monitors of southern Thailand (formerly described as _V. s. komaini_) |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a water monitor by the way it swims (Priority: P1)

A person looking at the spinner sees a long, slender monitor from directly above, lying diagonally across the
frame, swimming: the limbs are tucked against the body and the long tail keeps sweeping from side to side in a
wave. The motion repeats without a break and conveys that something is loading.

**Why this priority**: Swimming with the tail while the limbs are held against the body is what the water
monitor is named for, and the long tail is what tells it apart from other monitors. It is the subject of this
spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the tail wave travels from base to
tip, that the limbs stay against the body and do not move, and that the pose does not jump at the seam of the
cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tail keeps undulating from side
   to side, with the wave traveling from the base to the tip.
2. **Given** a spinner on screen, **When** the limbs are watched, **Then** all four are held back against the
   body and do not paddle.
3. **Given** a spinner on screen, **When** the head and trunk are watched, **Then** they sway only slightly
   (the trunk does not wriggle).
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the tail and the body do not
   jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a dark olive-brown ground, yellow ocelli and yellow tail bands; in mono it is drawn
as a single-color silhouette with the ocelli, the tail bands and the eyes cut out. In both, the outline (long
neck, narrow elongated head, slender trunk, tail about as long as the rest of the animal) identifies it as a
water monitor.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the tail motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is dark olive-brown, the ocelli and
   the tail bands are yellow, and the outline stands out on both a white and a dark background.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the tail wave can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (swimming / tongue-flicking walk / tail lash) and a morph (Normal / Black
Dragon). With nothing specified, it is the Normal morph swimming.

**Why this priority**: The behavior options let the spinner be matched to the situation, and the melanistic
form is the one color form of this species that keepers know by name.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tongue-flicking walk" behavior, **When** one cycle is watched, **Then** the
   four limbs are spread out to the sides and step, and the forked tongue comes out briefly and goes back in
   twice.
2. **Given** a spinner with the "tail lash" behavior, **When** one cycle is watched, **Then** the limbs stay
   planted, the tail is drawn to one side and then whipped across quickly once, and the tongue does not come
   out.
3. **Given** the three behaviors side by side, **When** they are viewed, **Then** they can be told apart
   (limbs tucked and tail waving / limbs stepping and tongue flicking / limbs planted and tail whipping).
4. **Given** a spinner with the "Black Dragon" morph, **When** it is viewed, **Then** the body is charcoal
   black with no yellow ocelli and no tail bands (in mono too, nothing but the eyes is cut out), and the shape
   and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the ocelli, the toes and the tongue may blur away. The silhouette of a
  long, slender lizard lying diagonally, and the motion of its tail, must remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with the tail straight and the tongue in.
  In the "swimming" behavior the limbs are still tucked against the body; in the other behaviors they are
  spread out.
- The tail tip and the tongue tip are the parts closest to the corners of the frame. They must stay inside the
  frame at every moment of every behavior.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the water monitor as seen from directly above. To make room for its
  length, the animal lies along the diagonal of the frame (head toward the top right, tail tip toward the
  bottom left).
- **FR-002**: The tail MUST be at least as long as half of the total length, and it MUST taper from the base
  to the tip. It MUST NOT be drawn short or stubby.
- **FR-003**: The neck MUST be long and the head narrow and elongated, with the snout tapering toward the tip.
  The trunk MUST be slender. The animal MUST NOT be drawn with the stocky trunk, short neck and blunt head of
  a savannah monitor.
- **FR-004**: The toes MUST be drawn as separate thin lines (clawed toes). Webbing between the toes, fins,
  and a crest of spines along the back MUST NOT be drawn.
- **FR-005**: In the "swimming" behavior, the tail MUST keep undulating from side to side, with the wave
  traveling from the base to the tip (signature behavior).
- **FR-006**: In the "swimming" behavior, the four limbs MUST be held back against the sides of the body and
  MUST NOT move (no paddling). The limbs spread out to the sides MUST NOT be shown.
- **FR-007**: In the "swimming" behavior, the head and trunk MUST sway only slightly. The trunk MUST NOT be
  drawn undulating like the tail.
- **FR-008**: In the "tongue-flicking walk" behavior, the limbs MUST be spread out to the sides and step in
  diagonal pairs (a forelimb moves together with the hindlimb of the opposite side), and the tail MUST sway
  only gently.
- **FR-009**: In the "tongue-flicking walk" behavior, the tongue MUST come out briefly and go back in twice
  per cycle. The tongue MUST be forked at the tip, and it MUST NOT stay out.
- **FR-010**: In the "swimming" and "tail lash" behaviors, the tongue MUST NOT come out.
- **FR-011**: In the "tail lash" behavior, the tail MUST be drawn to one side and then swung across quickly
  once per cycle (the strike takes a small part of the cycle), and then return to rest. The limbs MUST stay
  spread and planted (no stepping, no tucking).
- **FR-012**: The color default (Normal) MUST be drawn with yellow ocelli in rows across a dark olive-brown
  back and yellow bands across the tail.
- **FR-013**: Mono MUST fill the body with a single color and draw the ocelli, the tail bands and the eyes in
  the paper (cut-out) color.
- **FR-014**: The "Black Dragon" morph MUST NOT draw the yellow ocelli or the tail bands (in mono too, they
  MUST NOT be cut out). Its body color MUST be a charcoal that stays visible on a dark background, not pure
  black.
- **FR-015**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-016**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.
- **FR-017**: The artwork MUST stay inside the frame at every moment of every behavior.

### Key Entities

- **Asian water monitor spinner**: one of the "spinners" of the spinner core. Its species ID is
  `water-monitor`.
- **Palette**: body (dark olive-brown), spots (yellow: ocelli and tail bands), eyes (dark), tongue (slate
  blue).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In the default behavior, one cycle contains the tail wave (without a break) and no limb motion.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no webbing, no fins, no dorsal crest, and no paddling limbs while swimming.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 2 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.
- **SC-007**: The tail takes up at least half of the length of the drawn animal.

## Assumptions

- The default palette follows a young to young-adult animal of the Southeast Asian form
  (_V. s. macromaculatus_), in which the yellow ocelli and tail bands are still distinct. Old adults, whose
  markings have faded, and the differences between subspecies are out of scope.
- Water (a surface, ripples, a wake) is not drawn. Swimming is conveyed by the tucked limbs and the tail wave
  alone.
- Seen from directly above, the lateral compression of the tail shows only as a narrow tail; the keel on its
  upper edge is not drawn separately. The tail is drawn somewhat thicker than in life so that it survives at
  small sizes.
- The head and the trunk are drawn somewhat wider than in life, for the same reason. The eyes are placed at
  the sides of the head; the nostrils are too small to draw.
- The frequency of the tail beat (one beat per 2 seconds; about 1.2 Hz was measured in swimming animals), the
  small sway of the head and trunk, the walking gait, the number of tongue flicks, and the wind-up before the
  tail lash are stylizations for the design, not reproductions of the real thing.
- The tongue is drawn slate blue after an old description of a "blue forked tongue"; its exact color in life
  was not checked against a modern description.
- The melanistic form is drawn with no pattern at all. Whether young melanistic animals show faint markings
  was not checked.
- Prey and an opponent are not drawn.

## Sources

- Swimming with the limbs held still against the body, propulsion by undulations of the tail (mainly the tail
  base), little undulation of the trunk, the tail nearly 50 % of the total length, a tail-beat frequency of
  about 1.2 Hz: Young, B. A., Dumais, J., John, N., Lyons, B., Macduff, A., Most, M., Reiser, N. A. & Reiser,
  P. J. (2016) "Functional Segregation within the Muscles of Aquatic Propulsion in the Asiatic Water Monitor
  (_Varanus salvator_)." _Frontiers in Physiology_ 7, 380.
  [doi:10.3389/fphys.2016.00380](https://doi.org/10.3389/fphys.2016.00380) (bibliographic details confirmed
  with Crossref; read through the [PubMed Central copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC5014869/):
  "retracts and adducts the hindlimbs", "axial undulations, primarily of the tail base", "little undulatory
  displacement of the trunk"). And the meeting abstract by Young, Dumais, McMahon & Burnell,
  ["A tale of two tails: Swimming mechanics in _Varanus salvator_"](https://sicb.org/?p=23534) (Society for
  Integrative and Comparative Biology, poster P3.138; "hold their limbs still against the lateral body
  surface", "limited axial undulations anterior to the pelvis". An abstract, not a peer-reviewed paper; the
  page does not give the year)
- Laterally compressed tail with a dorsal keel, long neck, elongated snout, nostrils near the tip of the
  snout, dark ground with yellow spots that fade with age, staying submerged for up to 30 minutes:
  [_Varanus salvator_ — Animal Diversity Web](https://animaldiversity.org/accounts/Varanus_salvator/),
  [Asian water monitor — Wikipedia](https://en.wikipedia.org/wiki/Asian_water_monitor)
- Pairs of yellow ocelli forming bands across the body (prominent in the young, faded in old adults), yellow
  and black bands on the tail of juveniles, head flattened and elongate, neck elongate, tongue long and forked,
  large curved claws on all digits, tail laterally compressed and about half the total length, lashing the
  tail sideways in self-defense when cornered:
  [_Varanus salvator_ — Reptiles of Hong Kong, The University of Hong Kong](https://biosch.hku.hk/ecology/hkreptiles/lizard/Varanus_salvator.html)
  (a university field guide page, not primary literature)
- Moving the tongue in and out to smell the surroundings, the tail used as a paddle, the tail about 1½ times
  the body length, lashing out with the tail as a weapon:
  [Common water monitor — Columbus Zoo and Aquarium](https://columbuszoo.org/animals/common-water-monitor) (a
  zoo's explainer; tongue flicking while walking is not confirmed in the primary literature for this species)
- The "blue forked tongue": the 1681 account by Robert Knox quoted in
  [Asian water monitor — Wikipedia](https://en.wikipedia.org/wiki/Asian_water_monitor) (a historical
  description; not confirmed in a modern source)
- The melanistic form: the black water monitors of Satun Province and the Thai–Malaysian border were described
  as the subspecies _V. s. komaini_ and are now regarded as a junior synonym and a melanistic population of
  _V. s. macromaculatus_:
  [Asian water monitor — Wikipedia](https://en.wikipedia.org/wiki/Asian_water_monitor) (which cites Koch et
  al. 2007; that paper was not read). Melanistic _V. salvator_ kept and reproducing in captivity: Abruzzi, T.
  (2021) ["Project _Varanus salvatorii_" — Reptiles Magazine](https://reptilesmagazine.com/project-varanus-salvatorii/).
  The trade name "black dragon":
  [Black Dragon Lizard — A-Z Animals](https://a-z-animals.com/animals/black-dragon-lizard/) (a general-interest
  page that mixes this animal with a bearded dragon line of the same name; used only for the name and for
  "appear solid black")

What could not be confirmed:

- **Raising the head above the water while swimming** was a candidate behavior. No source that could be opened
  describes it for this species, so it is not offered.
- The diagonal-pair walking gait is the usual gait of lizards; no source describing the gait of this species
  was opened.
- A review of melanism in monitor lizards (Böhme et al. 2022) turned up in a search, but its file could not be
  opened and it could not be found through Crossref, so it is not cited.
- A "sulfur" (yellow) form is sold under that name, but the only page found is a seller-style care page that
  does not describe its appearance, so it is not offered as a morph.
- The University of Florida bioprofile of this species (Briggs-Gonzalez et al. 2022) could not be opened.
