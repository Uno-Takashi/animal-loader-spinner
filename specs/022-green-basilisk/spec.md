# Feature Specification: Plumed basilisk spinner

**Feature Branch**: `022-green-basilisk` (the spec directory name; git branches follow GitHub Flow)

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
| English name / Japanese name | Plumed basilisk (also green basilisk, double-crested basilisk, "Jesus Christ lizard") / グリーンバシリスク                                                                                             |
| Scientific name              | _Basiliscus plumifrons_                                                                                                                                                                                |
| Classification               | Squamata, Corytophanidae                                                                                                                                                                               |
| Distribution                 | Central America: Honduras, Nicaragua, Costa Rica and Panama. It lives in trees and on rocks beside water in tropical rain forest                                                                       |
| Why chosen                   | Known in Japan as the lizard that runs on water, and kept for its bright green color and the sail-like crests of the male. The outline alone (crests on the head, the back and the tail) identifies it |

What makes this species distinctive (what the motion and the shape take in):

- **Runs across the water on its hind legs**: to get away from a predator it dashes over the water surface
  upright, on the hind legs only. In each step the foot first comes down onto the water, then pushes back, and
  is then pulled up out of the water and swung forward. The hind limb reaches much farther behind the hip than
  in front of it. It can do this from hatchling to adult. After a few meters it sinks and swims.
- **Sits still on a perch beside the water**: it is arboreal and diurnal, and is found in trees and on boulders
  near water. It is a sit-and-wait (ambush) forager, so it spends much of its time motionless on its perch.
- **Three crests (adult male)**: one on the head, one on the back and one on the tail. The female has only the
  head crest, and juveniles lack the crests.
- **Bright green with a yellow eye**: adults are brilliant green with small bluish spots, and the iris is
  bright yellow.
- **Long hind legs and a long tail**: the hind legs are longer than the forelegs, and the hind feet are large
  with long toes (fringed with scales that spread on the water). In basilisks the tail makes up around 70 % of
  the total length.

## Behavior options (`behavior`)

| ID          | Name      | Description                                                                                                                                                                                                                                      | Default |
| ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `water-run` | Water run | Rears up and runs across the water surface on its hind legs: each foot slaps down onto the water, strokes backward and is pulled up and forward again, the two legs alternating. The forelegs are off the ground and the tail is held out behind | ✔       |
| `perch`     | Perching  | Sits still on a branch over the water, as an ambush forager waiting on its perch. Only the breathing, a blink and the hanging tail tip move                                                                                                      |         |

The two are opposite states (fleeing at full speed / staying motionless) and are never mixed: the legs do not
stride while it perches, and it does not sit on the branch while it runs.

## Morph options (`morph`)

No color morphs of this species were found in the trade, so the only color form is the wild type. **The two
options below are the sexes of the wild type, not breeds**: the adult male and the adult female look clearly
different (the male carries three crests, the female only a small head crest), so they are offered under the
`morph` option. The colors and the motion are the same in both.

| ID       | Name                | Appearance                                                                                                                 | Default |
| -------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (adult male) | Bright green with small bluish spots and a yellow eye. A tall crest on the head, a sail on the back and a sail on the tail | ✔       |
| `female` | Adult female        | The same colors. Only a small crest on the head; no sail on the back or on the tail                                        |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a plumed basilisk by its run across the water (Priority: P1)

A person looking at the spinner sees a green lizard with sails on its head, back and tail, seen from the side,
running upright across the water on its hind legs. The legs alternate without a break, water splashes at each
footfall and the water surface streams backward, which conveys that something is loading.

**Why this priority**: Running on water on two legs is the behavior this species is known for, and it is the
subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the body is raised, that the two hind
legs alternate (down onto the water, back, up and forward), that the forelegs do not touch the water, and that
the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the front of the body stays raised
   and only the hind legs reach the water.
2. **Given** a spinner on screen, **When** one leg is watched, **Then** its foot comes down onto the water in
   front of the hip, sweeps back behind the hip and is lifted clear of the water before it swings forward.
3. **Given** a spinner on screen, **When** both legs are watched, **Then** they are half a stride apart (when
   one foot slaps down, the other is being pulled up).
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn bright green with pale bluish spots and a yellow eye; in mono it is a single-color
silhouette with the spots, the eye and the rays of the crests cut out. In both, the outline (plume on the
head, sails on the back and the tail, long hind legs, long tail) identifies it as a plumed basilisk.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline with its three crests and the run are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is bright green, the spots are pale
   blue and the eye is yellow.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the three crests and the striding legs can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (water run / perching) and a morph (adult male / adult female). With nothing
specified, it is the adult male running across the water.

**Why this priority**: The behavior options let the spinner be matched to the situation (a busy run or a calm
wait), and the female option lets keepers pick the animal closest to their own.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the crests
change and that the colors do not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "perching" behavior, **When** one cycle is watched, **Then** the lizard stays
   on the branch on all four legs; it breathes, blinks once and the hanging tail tip sways slowly.
2. **Given** a spinner with the "perching" behavior, **When** the legs and the head are watched, **Then** the
   legs do not stride, the head does not bob and no water splashes.
3. **Given** a spinner with the "water run" behavior, **When** it is viewed, **Then** there is no branch.
4. **Given** a spinner with the "adult female" morph, **When** it is viewed, **Then** there is no sail on the
   back or on the tail and the head crest is small; the colors and the motion are those of the male.

---

### Edge Cases

- At small sizes (around 16 pixels) the spots, the eye, the toes and the rays of the crests may blur away. The
  silhouette of an upright lizard with a crest on the head and a sail on the back, and the alternating legs,
  must remain.
- The scale fringes on the hind toes are far too small to draw; the long toes stand in for the large hind
  foot.
- With reduced motion (prefers-reduced-motion), it stops in the rest pose of both behaviors: sitting on the
  branch over the water on all four legs, tail hanging, eyes open.
- Even with a higher speed multiplier, the blink must not look like "eyes kept shut" (the closed time is a
  very small part of the cycle), and the splashes must not flash (they grow, drift back and fade).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the plumed basilisk as seen from directly side-on (head on the right).
- **FR-002**: The adult male (the default) MUST carry three separate crests: a tall crest on the back of the
  head with a small lobe in front of it, a sail on the back and a sail on the base of the tail. The crests
  MUST be drawn as continuous fins, not as a row of separate spines.
- **FR-003**: The hind legs MUST be clearly longer than the forelegs and end in long toes, and the tail MUST
  be drawn at least as long as the head and torso together, tapering to a thin tip.
- **FR-004**: In the "water run" behavior, the front of the body MUST be raised and the lizard MUST run on the
  hind legs only (signature behavior). The forelegs MUST NOT touch the water.
- **FR-005**: In the "water run" behavior, each hind leg MUST repeat, in this order: the foot comes down onto
  the water in front of the hip (slap), sweeps backward to behind the hip (stroke), and is pulled up clear of
  the water and swung forward (recovery). The foot MUST reach farther behind the hip than in front of it.
- **FR-006**: In the "water run" behavior, the two hind legs MUST be half a stride apart.
- **FR-007**: In the "water run" behavior, a splash MUST appear at each footfall, drift backward and fade, and
  the water surface MUST stream backward. The branch MUST NOT be shown.
- **FR-008**: In the "perching" behavior, the lizard MUST stay on the branch on all four legs. The hind legs
  MUST NOT stride, the body MUST NOT rear up and no splash MUST appear.
- **FR-009**: In the "perching" behavior, the only motions MUST be slow breathing, one blink per cycle, a slow
  sway of the hanging tail tip and a slow drift of the water below.
- **FR-010**: Head bobbing MUST NOT be drawn in any behavior (it is reported for the common basilisk,
  _Basiliscus basiliscus_, as a territorial threat and in courtship, but could not be confirmed for this
  species; and a threat display must not be mixed into resting or fleeing).
- **FR-011**: It MUST NOT be shown running on the water on all four legs, standing still on the water, or
  walking on the water slowly (it stays up only while it runs).
- **FR-012**: A throat fan (dewlap) and a row of separate spines along the back MUST NOT be drawn (they belong
  to the green iguana, with which this species is easily confused; the sources describe only the three
  crests).
- **FR-013**: The color default MUST be drawn with a bright green body, small pale bluish spots and a yellow
  eye with a dark pupil.
- **FR-014**: Mono MUST fill the body, the crests, the branch and the water with a single color and draw the
  spots, the eye and the rays of the crests in the paper (cut-out) color.
- **FR-015**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-016**: The "adult female" option MUST NOT draw the sails on the back and on the tail and MUST draw the
  head crest clearly smaller. It MUST NOT change the colors or the motion. (This is the one place where a
  `morph` option changes the outline: the options are the two sexes, not breeds.)
- **FR-017**: No color morph MUST be added unless it is confirmed to exist and written into this spec.

### Key Entities

- **Plumed basilisk spinner**: one of the "spinners" of the spinner core. Its species ID is `green-basilisk`.
- **Palette**: body (bright green), lines (dark green: rays of the crests, mouth, pupil), spots (pale blue),
  eye (yellow), branch (brown), water (blue).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "water run" contains four strides of each hind leg, each with a slap, a stroke
  and a recovery, and a splash at each footfall.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no dewlap and no row of separate spines, and no behavior bobs the head.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 2 behaviors × 2 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the crests only.

## Assumptions

- The default is the adult male, because the three crests are what makes the species recognizable. Juveniles
  (duller, without crests) are out of scope.
- The tail is drawn about as long as the head and torso together. The real tail is roughly twice as long as
  that; it is shortened so that the body stays readable inside a square frame.
- The stride rate (two strides of each leg per second), the angle of the raised body, the position of the
  forelegs (hanging at the chest) and the raised tail are a stylization for the design. The sources read here
  give the order of the step and the reach of the hind limb, not these details.
- The lizard stays in place and the water streams past it (the view follows the lizard). The distance it can
  really cover before sinking (a few meters) is not represented.
- The blink in the "perching" behavior is drawn as a general trait of lizards with movable eyelids; no source
  specific to this species was looked up for it.
- The black and white streaks on the neck and the back that some descriptions mention are left out; the spots
  are a few pale dots on the flank.
- The predator it flees from is not drawn.

## Sources

- Color (brilliant green, small bluish spots, bright yellow iris), the crests of the male (head, back, tail),
  the female having only the head crest, juveniles lacking the crests, arboreal and diurnal habits, being
  found in trees and on boulders near water, hind legs longer than the forelegs, running bipedally across
  water as a response to predators:
  [Plumed basilisk — Wikipedia](https://en.wikipedia.org/wiki/Plumed_basilisk) (an encyclopedia article. It
  is not consistent about the number of crests: one passage says three in males and one in females, another
  says four and two. This spec follows the first)
- Distribution (Honduras, Nicaragua, Costa Rica, Panama; type locality Sipurio, Costa Rica), and the adult
  male's two-part head crest and well-developed crests on the back and the tail:
  [Basiliscus plumifrons — The Reptile Database](https://reptile-database.reptarium.cz/Basiliscus/plumifrons)
  (The Wikipedia article above is not consistent about the range: one passage says southern Mexico to
  northern Colombia, another the Atlantic side from eastern Honduras to western Panama. This spec follows The
  Reptile Database, which agrees with the second. The diagnosis quoted there calls the male's eyes red, where
  Wikipedia says the iris is yellow; **the eye color is therefore not settled between the sources**, and this
  spec keeps the yellow iris)
- Large hind feet with scaly fringes on the toes that spread on the water, running a few meters before
  sinking and swimming, the tail making up around 70 % of the total length:
  [Basiliscus (lizard) — Wikipedia](<https://en.wikipedia.org/wiki/Basiliscus_(lizard)>) (about the genus)
- Running on water from hatchling to adult in this species, and the hind limb reaching much farther behind
  the hip than in front of it: Hsieh, S. T. (2003) "Three-dimensional hindlimb kinematics of water running in
  the plumed basilisk lizard (_Basiliscus plumifrons_)." _Journal of Experimental Biology_ 206(23),
  4363–4377. [doi:10.1242/jeb.00679](https://doi.org/10.1242/jeb.00679) (bibliographic details and abstract
  confirmed with Crossref; the full text was not read)
- Dashing across water to evade predators, and the foot moving mainly vertically downward in the first half
  of the step: Hsieh, S. T. & Lauder, G. V. (2004) "Running on water: Three-dimensional force generation by
  basilisk lizards." _Proceedings of the National Academy of Sciences_ 101(48), 16784–16788.
  [doi:10.1073/pnas.0405736101](https://doi.org/10.1073/pnas.0405736101) (bibliographic details and abstract
  confirmed with Crossref; the full text was not read. The animals studied were juvenile _B. plumifrons_)
- The step as a slap, a stroke and a recovery: Glasheen, J. W. & McMahon, T. A. (1996) "A hydrodynamic model
  of locomotion in the Basilisk Lizard." _Nature_ 380, 340–342.
  [doi:10.1038/380340a0](https://doi.org/10.1038/380340a0) (bibliographic details confirmed with Crossref.
  Neither the abstract nor the full text could be read, so **the names of the three phases are unconfirmed
  here**; the order "down onto the water, back, up and forward" in this spec rests on the two abstracts above.
  The paper is about basilisks in general, studied in _B. basiliscus_)
- Being an ambush (sit-and-wait) forager: Lattanzio, M. S. (2019) "Delayed escape responses of male
  _Basiliscus plumifrons_ (Squamata: Corytophanidae) during peak activity." _Phyllomedusa_ 18(2), 185–193.
  [doi:10.11606/issn.2316-9079.v18i2p185-193](https://doi.org/10.11606/issn.2316-9079.v18i2p185-193)
  (bibliographic details and abstract confirmed with Crossref; the full text was not read)
- Habitat use and daily activity in the wild: Lattanzio, M. S. & LaDuke, T. C. (2012) "Habitat Use and
  Activity Budgets of Emerald Basilisks (_Basiliscus plumifrons_) in Northeast Costa Rica." _Copeia_ 2012(3),
  465–471. [doi:10.1643/CP-11-025](https://doi.org/10.1643/CP-11-025) (bibliographic details confirmed with
  Crossref. **Neither the abstract nor the full text could be read**; it is listed as the place to look for
  perch use and displays, and no statement in this spec rests on it)
- Head bobbing as a territorial threat and in courtship, and crests supported by elongated spines of the
  backbone: [Basiliscus basiliscus — Animal Diversity Web](https://animaldiversity.org/accounts/Basiliscus_basiliscus/)
  (an account of the **common basilisk**, a different species of the same genus. **Head bobbing could not be
  confirmed for _B. plumifrons_**, so it is not drawn: FR-010)
- Morphs: no source describing a captive-bred color morph of this species was found (an absence of evidence,
  not a confirmation that none exists). Sexes are not morphs; they are offered as options because the sources
  above describe their different crests.
