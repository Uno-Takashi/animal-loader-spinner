# Feature Specification: Shiba Inu spinner

**Feature Branch**: `038-shiba-inu` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "犬は追加してください。" (Do add the dog.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Dog (Shiba Inu) / イヌ（柴犬）                                                                                                                      |
| Scientific name              | _Canis familiaris_ (in much of the literature _Canis lupus familiaris_)                                                                             |
| Classification               | Mammalia, Carnivora, Canidae                                                                                                                        |
| Distribution                 | Lives with people all over the world. The Shiba is a Japanese breed                                                                                 |
| Why chosen                   | The most familiar animal next to the cat. Drawn as a Shiba, because its prick ears and curled tail make an outline that everybody in Japan can name |

What makes this species distinctive (what the motion and the shape take in):

- **Bows to play**: a dog lowers its front until the elbows are on the ground, and leaves its hindquarters up.
- **Shakes itself dry from front to back**: the body rotates from side to side, starting at the head and moving toward
  the tail.
- **Follows a scent with its nose at the ground**: about one centimeter above it, sniffing about six times a second.
- **The outline of a Shiba**: small, triangular ears that stand up, a thick tail that forms a coil over the back, a
  straight back, a compact body slightly longer than it is high.
- **Urajiro**: the pale cheeks, throat, chest, belly and insides of the legs.

The closest spinner is the cat ([033](../033-cat/spec.md)). The cat turns its face to the viewer and carries its tail as
a pole; the dog is in profile, faces the other way, has a coiled tail, and bends in front. The savannah monitor's
`walk` and the hognose snake's `dig` also hold the nose low, in other outlines.

## Behavior options (`behavior`)

| ID            | Name              | Description                                                                                                                                                             | Default |
| ------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `play-bow`    | Play bow          | The forepaws hop ahead, the chest drops until the elbows and forearms lie on the ground, the hindquarters stay up. It bounces a little, and the elbows straighten again | ✔       |
| `shake-off`   | Shaking off       | Standing, it twists from side to side: first the head and the ears, then the coat of the trunk, last the tail. Drops of water fly off. Then it stands still             |         |
| `sniff-trail` | Following a scent | It walks with its nose just above the ground, along footprints that pass under it, and the nose bobs as it sniffs                                                       |         |

## Morph options (`morph`)

The coats of the breed. Only colors and pattern differ. Red is the default: more than 80 % of the breed are red.

| ID          | Name          | Appearance                                                                                                           | Default |
| ----------- | ------------- | -------------------------------------------------------------------------------------------------------------------- | ------- |
| `red`       | Red           | Reddish brown with pale urajiro                                                                                      | ✔       |
| `black-tan` | Black and tan | Dull black; tan spots above the eyes, tan between the black and the pale parts of the cheeks and the chest, tan legs |         |
| `sesame`    | Sesame        | Red-brown with an even overlay of black hair tips; pale urajiro                                                      |         |
| `white`     | White         | Cream, with the urajiro hardly lighter                                                                               |         |

White is a fault in the show standard, but such dogs exist and are kept, so it is offered last.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a dog that wants to play (Priority: P1)

A person looking at the spinner sees a Shiba from the side. It bows: the front goes down, the curled tail stays up. The
motion repeats without a break and conveys that something is loading.

**Why this priority**: The bow is a posture that every dog owner knows, and no other spinner has it.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the elbows reach the ground, that the
hindquarters stay up, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it stands, **Then** the ears are up and the tail is curled over the back.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the chest drops to the ground, stays there for
   more than a second, and comes up again, while the hind paws do not move.
3. **Given** a spinner on screen, **When** the forepaws carry weight, **Then** they do not slide.

---

### User Story 2 - Reads as the same dog in color and in mono (Priority: P2)

In mono the dog is one silhouette with the eye, the ear, the cheek, the chest and the curl of the tail cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the ears, the muzzle and the tail can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the pale cheek and chest differ from the coat.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette is closed
   and stands out on both.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses one of three behaviors and one of four coats. With nothing specified, it is a red Shiba that bows.

**Why this priority**: Owners want the coat of their own dog.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "shaking off" behavior, **When** one cycle is watched, **Then** the head starts and stops first and the
   tail last, and the paws stay where they are.
2. **Given** the "following a scent" behavior, **When** it is watched, **Then** every paw on the ground moves exactly
   with the footprints, and the nose stays just above the ground.
3. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the toes, the mouth and the drops blur. The back line that tips from level to steep,
  the two ears and the curl of the tail must remain.
- With reduced motion (prefers-reduced-motion) "play bow" and "shaking off" stop standing. "Following a scent" stops with
  the nose low and all four paws on the ground, next to the footprints.
- Black and white coats have a thin rim, so that neither disappears on a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the dog from the side, standing on four legs, with one eye and both ears visible.
- **FR-002**: The ears MUST be small, triangular and upright. The tail MUST be thick and curled over the back, in every
  behavior. The muzzle MUST be straight and shorter than the skull, with a clear stop.
- **FR-003**: Each paw MUST show four toes.
- **FR-004**: In "play bow" the elbows MUST come down to the ground and the forearms MUST lie on it, while the
  hindquarters stay up and the hind paws stay planted. The head MUST stay up. The trunk MUST tip as one piece, without
  bending. The bow MUST be held for more than one second, and the dog MUST rise again.
- **FR-005**: The forepaws MUST move ahead and back only while they are lifted.
- **FR-006**: In "shaking off" the twist MUST begin at the head, then reach the ears, the trunk and the tail, and MUST end
  in the same order. The paws MUST stay planted. Drops MUST leave in arcs and fade inside the frame. A rest MUST follow.
- **FR-007**: In "following a scent" the nose MUST stay just above the ground. A paw on the ground MUST move exactly with
  the footprints. The four paws MUST land one after another.
- **FR-008**: The following MUST NOT be drawn: hanging ears, a hanging or straight tail, a tongue, bared teeth, folded
  hind legs in the bow, elbows held in the air in the bow, white on the bridge of the nose or on the back, light eyes, a
  dog that lies down after the bow.
- **FR-009**: Mono MUST draw the coat in the ink color, and the eye, the inside of the ear, the cheek, the chest, the toes
  and the contour of the thigh in the paper color. The pale parts MUST have a rim of ink, so that the silhouette stays
  closed. The black tips of the sesame coat MUST be cut out too.
- **FR-010**: Every coat MUST have the urajiro. Only the sesame coat MUST show black tips, and only the black and tan
  coat MUST have tan legs.
- **FR-011**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Shiba Inu spinner**: one of the "spinners" of the spinner core. Its species ID is `shiba-inu`, its group `mammals`.
- **Palette**: body, light (urajiro), tan, leg, far legs, black tips, inside of the ear, line, eye, nose, rim, water,
  footprints.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one bow, held for more than a second, and one rest standing.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The three behaviors belong to dogs, not to this breed alone. The Shiba gives the shape and the coats.
- The shake is slowed to about 2.3 turns a second, the sniffing to about 3 and the steps of the forepaws to about 1.5: the
  real ones are faster and would flicker.
- The head is drawn larger than in the animal, so that it reads at small size. Colors are representative.
- Other breeds, puppies, brindle and pinto coats are out of scope.

## Sources

- The play bow: forelegs bent, hindquarters elevated, in puppies and adults, ending when the elbows are extended again:
  Byosiere, S.-E. et al. (2016), "Investigating the Function of Play Bows in Dog and Wolf Puppies", _PLOS ONE_ 11,
  e0168570, [doi:10.1371/journal.pone.0168570](https://doi.org/10.1371/journal.pone.0168570) (read)
- The full bow: "the dog crouches on its forelimbs with the elbow in contact with the ground and stands on its hind
  legs": Maglieri, V. et al. (2023), "Don't stop me now, I'm having such a good time!", _Current Zoology_ 69, 50–58,
  [doi:10.1093/cz/zoac013](https://doi.org/10.1093/cz/zoac013) (read; Czechoslovakian wolfdogs)
- The shake: "rotation of the body, starting at the head and moving caudally", for drying and, in dry dogs, between two
  activities: Bryce, Nurkin & Horowitz (2024), "Shake It Off", _Animals_ 14, 3248,
  [doi:10.3390/ani14223248](https://doi.org/10.3390/ani14223248) (read; 96 dogs)
- Following a scent: the nose about 1 cm above the ground, about six sniffs a second, forepaw steps 3.1–3.2 a second:
  Thesen, A., Steen, J. B. & Døving, K. B. (1993), "Behaviour of Dogs During Olfactory Tracking", _Journal of
  Experimental Biology_ 180, 247–251, [doi:10.1242/jeb.180.1.247](https://doi.org/10.1242/jeb.180.1.247) (read, in a
  text copy; four German shepherds)
- Ears, coiled tail, straight back, height to length 100:110, chest depth about half of the height, eyes, urajiro, the
  coats and that red is over 80 % of the Shiba: 日本犬標準と解説 / The Nihon Ken Standard & Commentary, Nihon Ken Hozonkai,
  [nihonken-hozonkai.or.jp](https://www.nihonken-hozonkai.or.jp/en/uploads/english/nihonken%20standard.pdf) (read)
- Black nose, cat-like feet, pale spots above the eyes, the even black overlay of the sesame coat, where the tan lies in
  black and tan, white with red or grey tinges: The Kennel Club, breed standard of the Japanese Shiba Inu,
  [royalkennelclub.com](https://www.royalkennelclub.com/breed-standards/utility/japanese-shiba-inu/) (read)
- Four toes that touch the ground, and a dewclaw on the forefoot that does not:
  [Wikipedia, Dewclaw](https://en.wikipedia.org/wiki/Dewclaw) (read)

What could not be confirmed:

- **None of the three behaviors was read about in Shibas.** They are described for dogs of other breeds.
- **How long a bow is held** was not found; only that bows from a third of a second on were counted. The timing, the hop
  of the forepaws, the small bounces and the sway of the tail are stylizations.
- **How fast a dog of this size shakes** was read in an abstract only (the rate falls with body mass: Dickerson et al.
  2012, doi:10.1098/rsif.2012.0429). The narrowed eyes and the paths of the drops are stylizations. A twist cannot be
  seen as such from the side: it is drawn as the coat, the face and the ears shifting to and fro.
- **The order of the legs in the walk** (hind, then fore, on one side, then the other) was not researched.
- **Whether the tail stays coiled** during the bow, the shake and the search was not found; it is drawn coiled.
- **No footage was inspected.**
