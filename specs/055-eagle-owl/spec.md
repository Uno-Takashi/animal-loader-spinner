# Feature Specification: Eurasian eagle-owl spinner

**Feature Branch**: `055-eagle-owl` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ヨーロッパミミズクは追加してください。" (Add the European horned owl.) The bird meant is _Bubo bubo_, whose
Japanese name is ワシミミズク.

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Eurasian eagle-owl / ワシミミズク (also ユーラシアワシミミズク)                                           |
| Scientific name              | _Bubo bubo_                                                                                               |
| Classification               | Aves, Strigiformes, Strigidae                                                                             |
| Distribution                 | Europe and Asia                                                                                           |
| Why chosen                   | Asked for by the owner. A very large owl with ear tufts and orange eyes, whose outline everybody can tell |

What makes this species distinctive (what the motion and the shape take in):

- **A white throat that is seen only while it calls**: with each call the throat is inflated and shows white feathers,
  and then goes down again. The call and the white throat are signals of territory and courtship.
- **Ear tufts and orange eyes**: two tufts of dark feathers on the corners of a large, blocky head. They are not ears.
- **Turns its head, not its eyes**: it can turn its head almost 270 degrees.
- **Calls from a rock, with the tail raised**: the body leans forward, and the tail stands up behind it.
- **Sits upright with the tail down when it does not call**: the tail continues the line of the back.
- **Closes the eyes from above**: the upper lid comes down, not the lower one up.

The tokay gecko ([031](../031-tokay-gecko/spec.md)) also calls, with an open mouth, flat on a wall; the owl's bill stays
closed. The veiled chameleon ([004](../004-veiled-chameleon/spec.md)) looks around with its eyes; the owl turns the whole
head. The Humboldt penguin ([035](../035-humboldt-penguin/spec.md)) is black and white and has no
tufts.

## Behavior options (`behavior`)

| ID          | Name      | Description                                                                                                                                                             | Default |
| ----------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `hoot`      | Hoot      | The throat swells into a white collar under the closed bill, stays full for a moment, and goes down. The body leans forward, and the raised tail lifts a little further | ✔       |
| `head-turn` | Head turn | Sitting upright, only the head turns: from the face through the profile to the back of the head. It stays there, and comes back the same way                            |         |
| `blink`     | Blink     | Sitting upright, the upper lids sink slowly, halt halfway, close, and open again. A quick blink follows                                                                 |         |

## Morph options (`morph`)

A wild bird without breeds. The options are two subspecies; only colors differ.

| ID         | Name                | Appearance                                                                              | Default |
| ---------- | ------------------- | --------------------------------------------------------------------------------------- | ------- |
| `normal`   | European (nominate) | _B. b. bubo_: tawny brown with a darker wing, blackish markings, buff legs, orange eyes | ✔       |
| `siberian` | Siberian            | _B. b. sibiricus_, the palest subspecies: creamy gray, off-white face and legs          |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an eagle-owl that calls (Priority: P1)

A person looking at the spinner sees a big owl with two ear tufts and orange eyes on a rock. Its throat swells white,
the tail lifts, and both go back. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The tufts and the eyes are what everybody knows an eagle-owl by, and the white throat is what its
call looks like.

**Independent Test**: Show the spinner, watch one cycle, and confirm that a white collar grows under the face and
disappears again, that the bill stays closed, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the owl is silent, **Then** no white throat is seen.
2. **Given** a spinner on screen, **When** it calls, **Then** the throat swells into a white collar, and the tail lifts
   just after it.
3. **Given** a spinner on screen, **When** it is watched for any length of time, **Then** the feet do not move on the rock.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the owl and its rock are one silhouette, with the eyes, the bill, the throat and the markings cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the tufts, the eyes and the tail can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a light and a dark background, **Then** the outline stands out
   on both.
2. **Given** the mono variant, **When** the throat is full, **Then** the head is still joined to the body.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (hoot / head turn / blink) and one of two subspecies. With nothing specified, it is the
European bird calling.

**Why this priority**: Looking around suits waiting for a search, and the pale bird is well known from pictures.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "head turn" behavior, **When** one cycle is watched, **Then** the body stays still, the back of the head is
   seen, and the head comes back the way it went.
2. **Given** the "blink" behavior, **When** one cycle is watched, **Then** both eyes close from above and are open again at
   the seam.
3. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the streaks and the claws blur together. The two tufts, the eyes, the tail and
  the white throat that comes and goes must remain.
- With reduced motion (prefers-reduced-motion), "hoot" stops in the calling pose, with the white throat full and the tail
  lifted. The other two stop sitting upright, with the face to the viewer, the eyes open and the throat hidden.
- The dark tufts would disappear on a dark background; an edge in the color of the body keeps their outline. The
  Siberian bird is a creamy gray, not white, so that it does not disappear on a white background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the owl standing on a rock, the body from the side and the face turned to the viewer.
  In "hoot" the body MUST lean forward with the tail raised behind. In "head turn" and "blink" it MUST sit upright with
  the tail down, in line with the back. The pose of the trunk belongs to the behavior; it does not change within one.
- **FR-002**: Two ear tufts MUST stand on the outer corners of the head, in a V. They MUST NOT move by themselves.
- **FR-003**: Both eyes MUST face forward. They MUST be orange with a round black pupil, and MUST NOT roll.
- **FR-004**: The chest MUST have bold dark streaks that run lengthwise, not bars across. The tail MUST have dark bars.
- **FR-005**: Legs and toes MUST be feathered down to the black claws. Three claws are seen on each foot. The feet MUST NOT
  move.
- **FR-006**: The bill MUST be small, dark and hooked.
- **FR-007**: In "hoot" the throat MUST swell in about half a second, stay full for longer than half a second without
  emptying, and go down in about half a second. The tail MUST lift by 8 to 15 degrees, a little after the throat. A rest
  of at least a quarter of the cycle MUST follow.
- **FR-008**: The bill MUST stay closed in every behavior, and the white throat MUST be seen in "hoot" only.
- **FR-009**: In "head turn" only the head MUST move. It MUST turn by half a turn through the profile, and MUST return
  through the same poses. It MUST NOT go on around. In profile the face and the root of the bill MUST lie on the head.
- **FR-010**: In "blink" the upper lid MUST come down over the eye and rise again. The dark line MUST be the lower edge of the lid; closed, it
  MUST lie at the lower edge of the eye, and with the eye open it MUST NOT be seen. The eyes MUST be open at the seam.
- **FR-011**: The Siberian bird MUST be paler than the European one in body, wing, face and legs.
- **FR-012**: Mono MUST draw the bird and the rock in the ink color, and the eyes, the bill, the claws, the throat and the
  markings in the paper color. The full throat MUST NOT cut the head off the body.
- **FR-013**: The following MUST NOT be drawn: an open bill, yellow eyes in the European bird, bare toes, a black frame
  around the face, eyelashes, the threat display with raised wings, prey.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Eagle-owl spinner**: one of the "spinners" of the spinner core. Its species ID is `eagle-owl`, its group `birds`.
- **Palette**: body, wing, face, legs, markings, tufts, throat, brow, eye, pupil, glint, bill, edge of the bill, rock.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one call, with the white throat, and one rest without it.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head is drawn about a third larger than in the animal, so that the face can be read at small size.
- One call every 3.2 seconds is more often than an owl calls. A loading indicator that rests for longer would look stopped.
- The colors are representative colors chosen from photographs.

## Sources

- The white throat, "only visible during vocal displays, when the throat is repeatedly inflated and deflated": Penteriani,
  V. & Delgado, M. M. (2009), "The Dusk Chorus from an Owl Perspective: Eagle Owls Vocalize When Their White Throat Badge Contrasts Most", _PLoS ONE_ 4: e4960,
  [doi:10.1371/journal.pone.0004960](https://doi.org/10.1371/journal.pone.0004960) (read)
- The throat badge "repeatedly exposed at each call": Penteriani, V. et al. (2010), "Moonlight Makes Owls More Chatty",
  _PLoS ONE_ 5: e8696, [doi:10.1371/journal.pone.0008696](https://doi.org/10.1371/journal.pone.0008696) (read)
- The calling pose on a rock with the tail raised; the throat swelling in about 0.5 s, full for about 0.7 s and going down in
  about 0.5 s, with the tail lifting by about 15 degrees and the bill practically closed; the head turning from the face through the profile to
  the back of the head in about 1 s, staying for 2.5 s and returning the same way, with the tufts upright; the upright bird
  with the tail down while it does not call:
  [Video S1](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0004960.s002) of the
  first paper, 54 s (footage)
- Territorial and courtship calls; feathered legs and toes; the facial disc "not very defined"; the bars on the tail; _B. b. sibiricus_ as
  the palest subspecies: [Wikipedia, Eurasian eagle-owl](https://en.wikipedia.org/wiki/Eurasian_eagle-owl) (read)
- Turning the head almost 270 degrees:
  [Los Angeles Zoo](https://lazoo.org/explore-your-zoo/our-animals/birds/eurasian-eagle-owl/) (read)
- Owls cannot move their eyeballs and turn the neck to look around:
  [Nazology, フクロウ](https://nazology.kusuguru.co.jp/zukan/ikimono/fukurou) (read; about owls in general)
- The full blink with the upper lid, in _Bubo bubo_, and the slow lid of drowsy owls: "The Various Ways in Which Birds Blink"
  (2023), _Animals_ 13: 3656, [doi:10.3390/ani13233656](https://doi.org/10.3390/ani13233656) (read; the drowsy form is about
  owls in general)
- The names: [iNaturalist](https://www.inaturalist.org/search?q=Bubo%20bubo) and the
  [Japanese Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%B7%E3%83%9F%E3%83%9F%E3%82%BA%E3%82%AF) (read)

What could not be confirmed:

- **That the tail lifts with every call**: it was seen in one call of one bird. In another call of the same video only the
  throat moves.
- **The dip of the throat within a call** is a stylization of the two syllables of the song ("ooh-hu"). It was not seen.
- **The time between two calls** was not measured.
- **The speed of the blink**, the halt halfway and the quick blink after it are a stylization, and so is the slight
  swelling of the body in "hoot" and "blink".
- **The pose while it dozes** was not filmed: "blink" uses the upright pose of the bird that sits and does not call.
- **How far the trunk is from upright** was judged by eye, and the tail in front of the rock is a choice of the drawing.
- **That this species' eyes cannot move** was read about owls in general.
- **The number of toes** that are seen from this side was not looked up.
- **The number and the place of the streaks, bars and blotches** are a stylization.
- **The eye color of the Siberian bird** was seen in one photograph whose subspecies is not certain.
