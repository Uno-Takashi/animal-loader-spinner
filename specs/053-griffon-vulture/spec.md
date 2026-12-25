# Feature Specification: Griffon vulture spinner

**Feature Branch**: `053-griffon-vulture` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ハゲワシは追加してください。" (Do add the vulture.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Griffon vulture (Eurasian griffon) / シロエリハゲワシ (ハゲワシ is the name of the group)                                                                                                                     |
| Scientific name              | _Gyps fulvus_                                                                                                                                                                                                 |
| Classification               | Aves, Accipitriformes, Accipitridae                                                                                                                                                                           |
| Distribution                 | Mountains and cliffs from southern Europe and North Africa to Asia                                                                                                                                            |
| Why chosen                   | The vulture people picture: a pale head on a long neck, a white ruff and dark wings. What is known about the posture of vultures in heat and cold is about this species. The outline is unlike any other here |

The cinereous vulture (_Aegypius monachus_, クロハゲワシ), which turns up in Japan as a rare visitor, was not chosen: it is
dark all over, and the pale head that people know a vulture by would be lost.

What makes this species distinctive (what the motion and the shape take in):

- **It changes its posture with the temperature**: in heat it stretches its neck and opens its wings; in the cold it
  hunches and tucks its head in. How much bare skin it shows changes with it.
- **It dries its wings**: after a bath it perches and holds its wings open in the sun.
- **Pale head, long neck, ruff**: head and neck are covered with short, creamy white down, with a collar of longer pale
  feathers behind and beside the base of the neck, open in front.
- **Two-toned wings**: tawny coverts, dark flight feathers, and outer feathers that stand apart like fingers.

The closest spinners are the frilled lizard ([012](../012-frilled-lizard/spec.md)), seen from the side with a disc around
its head, and the Humboldt penguin ([035](../035-humboldt-penguin/spec.md)), also from the front, with stiff
flippers without a joint. The vulture's wings unfold at three joints and make it more than twice as wide.

## Behavior options (`behavior`)

| ID             | Name             | Description                                                                                                                                       | Default |
| -------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `spread-wings` | Spread wings     | Stands up tall, the neck stretches out of the ruff, both wings open wide and are held; then they fold and the neck sinks. In heat or after a bath | ✔       |
| `tuck`         | Tuck in the head | Head and neck sink into the ruff, the shoulders come up, the body settles on its legs with the wings folded; then it comes up again. In the cold  |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                                                                                            | Default |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal | Tawny body and coverts, blackish brown flight feathers, creamy head, neck and ruff, golden brown eyes, gray bill with a pale horn tip | ✔       |

There is only one: no color varieties with a source were found, and a young bird differs too little to offer. The
bird drawn is an adult: white ruff, light brown eye, pale tip of the bill (a young one has a buff ruff, a dark brown eye
and a dark bill).

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a vulture that opens its wings (Priority: P1)

A person looking at the spinner sees a hunched bird with a hooked bill, a pale head and a ruff on a rock. It stands up,
stretches its long neck and opens two huge wings with fingered tips, holds them, and folds them again. The motion repeats
without a break and conveys that something is loading.

**Why this priority**: The outline of the open wings with the bare-looking neck in the middle is what makes it a vulture.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the wings open and fold once, both together, and
that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** the wings are folded at its sides and the neck is
   short.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the neck rises first, both wings open together
   from the shoulder outward, are held for about two seconds, and fold again before the neck sinks.
3. **Given** a spinner on screen, **When** the wings are open, **Then** they do not beat.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the bird and its rock are one silhouette, with the eye, the base of the bill, the hollow and the edge of the ruff,
a few streaks and the tips of the coverts cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the bill, the neck and the wings can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the flight feathers are darker than the coverts, and the
   head is paler than both.
2. **Given** the mono variant, **When** the head is tucked in, **Then** it can still be made out in front of the ruff.

---

### User Story 3 - Choose a behavior (Priority: P3)

A developer chooses between spreading the wings and tucking in the head. With nothing specified, it spreads its wings.

**Why this priority**: The calm second behavior suits places where large motion disturbs.

**Independent Test**: Switch the behavior.

**Acceptance Scenarios**:

1. **Given** the "tuck in the head" behavior, **When** one cycle is watched, **Then** the head sinks until the neck has
   gone, the body settles until it hides the legs, and the wings stay folded.

---

### Edge Cases

- At small sizes (around 16 pixels) the streaks, the tips of the coverts and the eye are lost. A narrow bird that turns
  into a wide one with a pale head in the middle must remain.
  "Tuck in the head" keeps a dark bill in a pale collar in color; in mono only the bird getting shorter and rounder remains
  below about 32 pixels.
- With reduced motion (prefers-reduced-motion) it stops in the pose of the behavior: with open wings and a long neck in
  "spread wings", settled with the head in the ruff in "tuck in the head".
- The head and the ruff are cream, not white, and the flight feathers are brown, not black, so that neither disappears on
  a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the bird from the front, standing on a low rock, with the head turned to one side so
  that the hooked bill is part of the outline.
- **FR-002**: Both wings MUST be the same, mirrored. Each MUST turn at the shoulder, the elbow and the wrist. Open, the
  wings MUST reach almost across the frame, droop at the tips, and end in at least five feathers that stand apart. The
  flight feathers MUST be darker than the coverts, with a pale line of feather tips between them.
- **FR-003**: Head and neck MUST be pale and downy, the neck long when stretched. The ruff MUST stand behind the
  neck, higher there than in front, and hang down at both sides of it. In front it MUST be open: the neck runs down between
  the two sides onto a small darker patch on the breast (the crop).
- **FR-004**: The legs MUST be short and gray, with three toes to the front and a gap between the feet. The feet
  MUST NOT move on the rock. A short dark tail MUST show between the thighs, with the wings folded and open alike.
- **FR-005**: In "spread wings" the neck and the body MUST rise before the wings open; the wings MUST open together, from
  the shoulder outward, and MUST be held for at least two seconds; they MUST fold from the hand inward, and the neck MUST
  sink last.
- **FR-006**: The wings MUST NOT beat, and MUST NOT be opened by stretching their picture. While held they may drift by a
  few degrees.
- **FR-007**: In "tuck in the head" the head MUST sink until the neck is hidden, the two sides of the ruff MUST
  close over the chin, the shoulders and the back of the ruff MUST rise, and the body MUST lower until it hides the legs. The wings MUST stay folded. The head
  MUST start both ways first. The bird MUST be drawn larger than in "spread wings", since it needs no room for open wings,
  and the head MUST stand out from the ruff by a darker hollow around it.
- **FR-008**: The following MUST NOT be drawn: a pink or red naked head, wattles or a comb (New World vultures), an open
  bill, stamping, jabs with the neck (a threat), blood, bones, a carcass, a dead tree, large talons.
- **FR-009**: Mono MUST draw the bird and the rock in the ink color, and the eye, the base of the bill, the streaks, the
  hollow and the edge of the ruff, the tips of the coverts and an edge along the bill in the paper color. Tucked in, the
  hollow, the edge of the ruff and the edge of the bill together MUST surround the head.
- **FR-010**: There MUST be one morph, `normal`.
- **FR-011**: One cycle MUST last 2–6 seconds at 1× speed.
- **FR-012**: With reduced motion each behavior MUST stop in its own pose (see Edge Cases).
- **FR-013**: The face MUST be that of an adult: a golden brown eye with a dark pupil, and a gray bill whose front half is
  pale horn, with a dark line at its base.

### Key Entities

- **Griffon vulture spinner**: one of the "spinners" of the spinner core. Its species ID is `griffon-vulture`, its group
  `birds`.
- **Palette**: body, flight feathers (two shades), streaks, tips of the coverts, hollow of the ruff, edge of the bill, head
  and neck, ruff, bill and legs, tip of the bill, eye, pupil, rock.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one opening, one hold of at least two seconds and one folding.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The real bird holds its wings open for a long time; here it is about two seconds, because a loading indicator that
  stands still would look stopped.
- The wings are shortened to about 1.5 times the height of the bird (about 2.8 times in the photo), with the tips
  hanging. In the real proportion the bird would fill only a third of the frame. Head and bill are drawn large.
- The colors are representative colors for the design, taken from the photos below.

## Sources

- In the cold vultures "clearly hunched their bodies, tucking their heads in"; in heat they "stretched their necks out and
  opened their wings": wild and captive _Gyps fulvus_,
  [University of Glasgow](https://www.gla.ac.uk/news/archiveofnews/2008/march/headline_69551_en.html) (read)
- Bare skin going from 32 % to 7 % of the surface by posture, and a 52 % saving in heat loss in the cold: Ward, J.,
  McCafferty, D. J., Houston, D. C. & Ruxton, G. D. (2008), _Journal of Thermal Biology_ 33, 168–173,
  [doi:10.1016/j.jtherbio.2008.01.002](https://doi.org/10.1016/j.jtherbio.2008.01.002) (abstract, at
  [eprints.gla.ac.uk](https://eprints.gla.ac.uk/41601/))
- Vultures in heat standing erect with the neck fully extended and the wings open; in the cold with head and neck under the
  plumage around the neck, the wings held tightly against the body, sitting on their legs so that the belly feathers cover
  them: Lobello, _et al._ (2025), _Microorganisms_ 13, 898,
  [doi:10.3390/microorganisms13040898](https://doi.org/10.3390/microorganisms13040898) (read; vultures in general)
- A wild griffon that bathed, flew to a low perch and spread its wings to dry in the sun:
  [10,000 Birds](https://www.10000birds.com/hiding-away.htm) (read)
- Open wings held "a long moment" in the sun after washing; short, creamy white down on head and neck; golden brown eyes; pale
  hooked bill:
  [oiseaux-birds.com](https://www.oiseaux-birds.com/article-griffon-vulture.html) (read)
- Adults with a gray and white bill, a white ruff and a pale brown eye, juveniles with a dark bill, a buff ruff and a dark
  brown iris; the colors vary too much to age a bird exactly:
  [Aranzadi ageing guide](https://www.blascozumeta.com/specie_files/02510_ENG_Gyps_fulvus_aranzadi.pdf) (excerpt)
- The buff body and coverts against dark flight feathers, the size and the span:
  [Wikipedia](https://en.wikipedia.org/wiki/Griffon_vulture) (read)
- The outline of the open wings, the fingers, the pale line, the ruff behind and beside the neck, the brown crop and the
  pose on a rock:
  [a bird drying its wings in the Pyrenees](<https://commons.wikimedia.org/wiki/File:Eurasian_Griffons_drying_wings_-_Catalan_Pyrenees_-_Spain_MG_4109_(24590133493).jpg>)
  (photo)
- The head, the bill with its pale tip and the ruff hanging at both sides, with folded wings:
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gyps_fulvus_-_02.jpg) (photo)
- Spread wings together with stamping and jabs of the neck being a threat in Rüppell's vulture:
  Proudfoot _et al._ (2026), _PLOS One_ 21, e0360246,
  [doi:10.1371/journal.pone.0360246](https://doi.org/10.1371/journal.pone.0360246) (read; a relative)

What could not be confirmed:

- **How the wings open and fold, and how the head is tucked in**: no footage was found. The order and the speed are a
  stylization after the anatomy of a bird's wing.
- **How far the wings are open in heat**: the full text of Ward _et al._ was not available. The drawing follows a bird
  that dries its wings.
- **Whether it turns its front or its back to the sun**: the sources do not say, so no sun is drawn.
- **The number of separate feathers at the tip**: counted on photos (about seven or eight); six are drawn.
- **The blink, the breaths, the slow movement of the head and the rising and closing of the ruff** are a stylization.
