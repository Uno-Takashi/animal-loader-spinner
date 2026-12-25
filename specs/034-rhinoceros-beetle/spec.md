# Feature Specification: Japanese rhinoceros beetle spinner

**Feature Branch**: `034-rhinoceros-beetle` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "カブトムシは追加してください。" (Add the rhinoceros beetle.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Japanese rhinoceros beetle / カブトムシ                                                                           |
| Scientific name              | _Trypoxylus dichotomus_ (also _Allomyrina dichotoma_ in the literature)                                           |
| Classification               | Insecta, Coleoptera, Scarabaeidae, Dynastinae                                                                     |
| Distribution                 | Japan and East Asia. Active in the evening and at night on trees that bleed sap                                   |
| Why chosen                   | The insect every child in Japan knows, with an outline nobody mistakes for another. The first insect of the group |

What makes this species distinctive (what the motion and the shape take in):

- **A long forked horn on the head, a short one on the thorax**: only males have them. The horn of the head divides
  twice into four tips.
- **The horn is a lever**: a male puts its tip under a rival at a sap site and pries the rival off the tree. The joint
  between head and thorax is the fulcrum.
- **Feeds at wounds of the bark**: it buries its head in them, and soaks up the sap with brush-like orange mouthparts.
- **Two pairs of wings**: the hard wing cases open first, and the thin hindwings unfold from under them.

The relative it is most easily confused with is the Hercules beetle, whose long horn is the one of the thorax and closes
against the lower one like pincers. Here the long horn is the lower one, on the head, and it scoops upward.

## Behavior options (`behavior`)

| ID            | Name        | Description                                                                                                                                                                                                    | Default |
| ------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `horn-pry`    | Horn pry    | The head dips until the horn lies on the bark, the body pushes it forward, and the head swings it up fast while the front of the body rises. It holds the horn up and lowers it again. No rival is drawn       | ✔       |
| `sap-feed`    | Sap feeding | The head is down at a wound of the bark with sap in it. The head dips with the orange brush of the mouth into the sap and lifts again, and a drop of sap runs down the trunk                                   |         |
| `wing-spread` | Wing spread | The wing cases rise, the hindwings lift and their tips unfold, and they fan slowly three times. The cases close first; the wings still stick out behind and are drawn in while the abdomen pumps, and it rests |         |

All six feet stay where they are in every behavior.

## Morph options (`morph`)

The natural range of color, not breeds. Only colors differ. Females have no horns and are not offered.

| ID       | Name       | Appearance                             | Default |
| -------- | ---------- | -------------------------------------- | ------- |
| `normal` | Dark brown | Dark brown with a slightly darker horn | ✔       |
| `red`    | Red        | Reddish brown wing cases and pronotum  |         |
| `black`  | Black      | Near black, drawn as a very dark gray  |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as カブトムシ by its horn (Priority: P1)

A person looking at the spinner sees a domed beetle in profile, climbing a trunk, with a long horn that ends in a double
fork. The horn goes down to the bark and scoops up. The motion repeats without a break and conveys that something is
loading.

**Why this priority**: The horn and what it is for are what everybody knows the species by.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the horn dips, slides forward, swings up faster
than it went down, and that no foot moves and nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** the long horn rises forward from the head, and the
   short horn stands on the thorax.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the horn touches the bark before it swings up,
   and the head turns about its joint with the thorax.
3. **Given** a spinner on screen, **When** the body leans and rises, **Then** every foot keeps its place and every leg
   stays joined to the body.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the beetle and the trunk are one silhouette, with the seam behind the pronotum, the eye and the sap cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the dome, both horns and the legs can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a dark background, **Then** the horn and the legs stand out.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette is in one
   piece and stands out on both.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (horn pry / sap feeding / wing spread) and one of three colors. With nothing specified, it
is the dark brown male prying with its horn.

**Why this priority**: The three behaviors show three different sides of the animal.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "wing spread" behavior, **When** one cycle is watched, **Then** the cases rise before the wings unfold,
   close before the wings are in, and folding takes clearly longer than opening.
2. **Given** the "sap feeding" behavior, **When** one cycle is watched, **Then** the head stays at the wound.
3. **Given** a morph, **When** it is viewed, **Then** it has the colors of the table above, and the shape and the motion
   are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the claws, the teeth of the shins, the antenna and the small fork of the thoracic horn
  blur. The dome, the two horns and the trunk must remain, and the horn going down and up.
- With reduced motion (prefers-reduced-motion) "horn pry" and "wing spread" stop with the horn half raised and the wings
  closed. "Sap feeding" stops with the head down at the wound and the brush in the sap.
- No color is so dark that the horn or the legs disappear on a dark background; `black` is a dark gray. The
  dark colors stay dark; a lighter rim keeps the horn and the legs visible.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw an adult male in profile, the head to the right and uphill, on a sloping trunk.
- **FR-002**: The horn of the head MUST be the longest part before the body, rise forward from the low, small head, and
  divide twice into four tips.
- **FR-003**: The horn of the thorax MUST be clearly shorter than the horn of the head (about a third), curve forward and
  end in one small fork. It MUST NOT move by itself in any behavior.
- **FR-004**: There MUST be six legs, three on each side. The feet MUST be on the trunk, and those of the near side MUST
  have two claws.
- **FR-005**: In no behavior may a foot slide, and every leg MUST stay joined to the body while the body moves.
- **FR-006**: In "horn pry" the horn MUST go down to the surface of the bark, be pushed forward along it, and swing up in
  less than half a second, faster than it went down. The head MUST turn about its joint with the thorax, the front of the
  body MUST rise with it, and the horn MUST be held up before it sinks slowly.
- **FR-007**: In "sap feeding" the head MUST stay down at a wound with sap, with the horn above the bark, and an orange
  brush MUST sweep at the mouth. The head MUST nod by at least 10° with the front of the body, and a drop of sap MUST run
  down the trunk, so that the motion is seen at 24 pixels. The wound, the drop and the brush MUST NOT be shown in the other
  behaviors.
- **FR-008**: In "wing spread" the wing cases MUST start first, rise beyond a right angle to the back and stay still while
  the wings are out. The tips of the hindwings MUST unfold last; until then the fold
  is a rounded end without the veins of the tip. The cases MUST close first, and the wings MUST be drawn
  in under them after that, more slowly than they came out. The wings MUST fan slowly, never as a blur.
- **FR-009**: The following MUST NOT be drawn: a rival, being thrown or hurt; a single-pointed horn, or one on the nose; a
  thoracic horn as long as the horn of the head; horns that close as pincers; jaws like those of a stag beetle; eyelids
  or a pupil; wing cases that beat.
- **FR-010**: Mono MUST draw the beetle and the trunk in the ink color, and the seam behind the pronotum, the segments of
  the opened abdomen, the eye and the sap in the paper color. The seam MUST end inside the shape.
- **FR-011**: Morphs MUST differ in color only.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.
- **FR-013**: The texts MUST call "horn pry" the move of a fight. They MUST NOT call it a display or a threat.
- **FR-014**: A thin lighter rim MUST run around the whole animal, horn and legs included, and move with it. Its contrast
  MUST be at least 3:1 against both the white and the dark background, in every morph.

### Key Entities

- **Japanese rhinoceros beetle spinner**: one of the "spinners" of the spinner core. Its species ID is
  `rhinoceros-beetle`, its group `insects`.
- **Palette**: body (wing cases, pronotum), horn (head, horn, legs, abdomen), edge (the rim), shine, line (seam, eye, segments), brush,
  sap, wing, bark.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one dip, one push, one swing up and a rest.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The fight is shown by one animal: throwing a rival off a tree is not a loading indicator. No source shows the motion
  without a rival, and one says that males do not posture or display with the horn; hence FR-013.
- The rim is a means of drawing, not a marking of the animal. In mono it is ink and only makes the parts a little wider.
- The real wings beat 32 times a second. They fan three times in about two seconds here, because nothing may flash.
- Opening the wings is slowed about three times, folding is shortened by about a third. Folding stays the slower one.
- After spreading its wings the animal would usually take off. Here it folds them again.
- The colors are representative colors for the design, a little lighter than the animal for the dark background.

## Sources

- The tip of the horn under the rival, "like a pitchfork", to lift it up and off the tree; fights over sap sites on
  trunks and branches; the tip used in nearly all fights: McCullough, E. L. & Zinna, R. A. (2013), "Sensilla Density
  Corresponds to the Regions of the Horn Most Frequently Used During Combat in the Giant Rhinoceros Beetle _Trypoxylus
  dichotomus_", _Annals of the Entomological Society of America_, [doi:10.1603/an12155](https://doi.org/10.1603/an12155),
  [full text](https://www.umt.edu/emlen-lab/documents/lab-publications/McCulloughZinna2013.pdf) (read)
- The horn as a simple lifting lever with the junction of head and thorax as the fulcrum; that it prods, slowly pries and
  rapidly flicks; that males do not posture or display the horn: Weber, J. N. et al. (2023), "Evolution of horn length and
  lifting strength in the Japanese rhinoceros beetle _Trypoxylus dichotomus_", bioRxiv (preprint),
  [doi:10.1101/2023.02.16.528888](https://doi.org/10.1101/2023.02.16.528888) (read)
- The horn inserted underneath a competitor to force it off; four tines; males hold the sap that females visit:
  Buchalski, B. et al. (2019), "Variation in an Extreme Weapon", _Insects_,
  [doi:10.3390/insects10100346](https://doi.org/10.3390/insects10100346) (read)
- The head buried in wounds of trees; the small mandibles; the brush-like orange maxillae that soak up sap: Ichiishi, W. et al.
  (2019), "Completely engaged three-dimensional mandibular gear-like structures in the adult horned beetles", _ZooKeys_,
  [doi:10.3897/zookeys.813.29236](https://doi.org/10.3897/zookeys.813.29236) (read)
- A male feeding, whose body stays nearly still: the first supplementary video of the same paper,
  [binary.pensoft.net](https://binary.pensoft.net/file/254922) (footage; one captive male, seen from above)
- The wing cases opening to 45° and then to at most 112°, the hindwings coming out and unfolding their tips; the cases
  closing first and the hindwings drawn in under them with the abdomen; about 0.275 s to open and 2.67 s to fold; 32 beats
  a second: Shen et al. (2024), "Kinematics and Flow Field Analysis of _Allomyrina dichotoma_ Flight", _Biomimetics_,
  [doi:10.3390/biomimetics9120777](https://doi.org/10.3390/biomimetics9120777) (read; tethered animals)
- The horn of the head with four tips, the horn of the thorax about a third as long, no horns on females, the stages of a
  fight, and the color from reddish brown to black: [Japanese Wikipedia](https://ja.wikipedia.org/wiki/カブトムシ) (read; an
  encyclopedia, which cites Hongo and Hasegawa. Their papers were not read)
- The proportions in profile: a photograph of one male,
  [iNaturalist](https://www.inaturalist.org/observations/134826240) (footage; its subspecies was not checked)

What could not be confirmed:

- **The angle and the duration of the pry**, and how far the body rises. Only the order and the joint come from the
  sources; the rest is a stylization. No video of a fight seen from the side was found.
- **Moving the horn like this with no rival there** was not seen in any source. It is a stylization.
- **That the head nods while it licks**, and how far, is a stylization that lets the motion be seen at the size of a loader;
  in the video the male is nearly still. The drop that runs down the trunk is one too. The speed and the reach of
  the brush are not known: only the abstract of the paper about the licking was read.
- **That the wing cases are held at the same angle in free flight** and that a beetle spreads its wings without taking off.
- **How the wings look from the side** while they unfold: the fold is drawn as one turn about one line.
- **The place of the legs and the antenna** follows photographs. The number of segments of a foot is not drawn.
