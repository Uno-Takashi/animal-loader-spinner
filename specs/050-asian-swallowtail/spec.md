# Feature Specification: Asian swallowtail spinner

**Feature Branch**: `050-asian-swallowtail` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "アゲハは追加してください。" (Please add the swallowtail.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Asian swallowtail / アゲハ (also ナミアゲハ, アゲハチョウ)                                                                                                |
| Scientific name              | _Papilio xuthus_                                                                                                                                          |
| Classification               | Insecta, Lepidoptera, Papilionidae                                                                                                                        |
| Distribution                 | East Asia. In Japan a familiar butterfly around houses                                                                                                    |
| Why chosen                   | The butterfly that children in Japan raise from a caterpillar found on a citrus tree. It has a pattern and tails that everybody recognizes at first sight |

What makes this species distinctive (what the motion and the shape take in):

- **Tastes the leaf before it lays**: the female lands on a citrus leaf, drums it with her forelegs, curls her abdomen to
  it, pushes out the ovipositor and attaches one egg.
- **Large pale wings with black veins and a tail on each hindwing**, with blue and orange along the edge of the hindwing.
- **Lines at the base of the forewing**: thin black lines run lengthwise from the base. In the yellower _Papilio machaon_
  (キアゲハ) the base is solid black.
- **A long coiled proboscis**, with which it drinks nectar.

No other spinner has large wings. The rhinoceros beetle ([034](../034-rhinoceros-beetle/spec.md)) spreads its wings from
under hard cases; the swallowtail carries them upright over its back all the time.

## Behavior options (`behavior`)

| ID           | Name              | Description                                                                                                                                                                                                                             | Default |
| ------------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `egg-laying` | Egg laying        | She drums the leaf with the two forelegs in turn, three taps each. Then the abdomen curls down and forward to the leaf, leaves one egg, and straightens. She opens her wings once and closes them. The egg fades before she starts anew | ✔       |
| `sip`        | Sipping nectar    | On a flower, the coil under the head unrolls down into the flower, the head dips three times, and the proboscis coils up again. The wings open and close slowly                                                                         |         |
| `flutter`    | Fluttering flight | The wings sweep from above the back to below the body and close again. The body rises while they go down                                                                                                                                |         |

## Morph options (`morph`)

The two seasonal forms of the wild species. Only colors and the width of the pattern differ.

| ID       | Name        | Appearance                                                                 | Default |
| -------- | ----------- | -------------------------------------------------------------------------- | ------- |
| `summer` | Summer form | Pale cream panels, broad black borders and veins, little blue              | ✔       |
| `spring` | Spring form | The same cream panels, narrower black borders and veins, a clear blue band |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a swallowtail that lays an egg (Priority: P1)

A person looking at the spinner sees a pale butterfly with black veins and tails, standing on a leaf with its wings
raised. It taps the leaf with its front legs, bends its abdomen to the leaf and leaves a yellow egg.

**Why this priority**: It is what this butterfly comes to the citrus tree of a garden for, and no other spinner shows it.

**Independent Test**: Show the spinner, watch one cycle, and confirm the order: drumming, curling, one egg, straightening.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** only the forelegs tap, and they stop before the
   abdomen starts to curl.
2. **Given** a spinner on screen, **When** the abdomen touches the leaf, **Then** one egg appears at its tip and stays on
   the leaf when the abdomen is lifted.
3. **Given** a spinner on screen, **When** it is watched for several cycles, **Then** eggs do not pile up and nothing
   jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the veins, the borders, the body and the legs are one silhouette, and the pale panels of the wings are cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a dark background, **Then** a pale fringe shows the edge of the
   dark wings.
2. **Given** the mono variant, **When** the wings are open, **Then** the near pair can be told apart from the far pair.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses egg laying, sipping nectar or fluttering flight, and the summer or the spring form. With nothing
specified, it is the summer form laying an egg.

**Why this priority**: The three behaviors are the three places where people meet the butterfly: the tree, the flower, the air.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "sipping nectar" behavior, **When** one cycle is watched, **Then** the proboscis unrolls, stays in the
   flower while the head dips, and coils up again.
2. **Given** the "fluttering flight" behavior, **When** one cycle is watched, **Then** the wings go below the body and
   come back, twice, and there is neither a leaf nor a flower.
3. **Given** the spring form, **When** it is viewed, **Then** the pale panels are wider and the blue band is clearer, and
   the outline and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the legs, the antennae and the pattern blur together. The upright triangle of the
  wings with the tail behind must remain, and the wings must be seen to open and close.
- With reduced motion (prefers-reduced-motion) it rests with the wings raised, the abdomen straight and the proboscis
  coiled: on the leaf without an egg (`egg-laying`), on the flower (`sip`), or with nothing under it and the legs tucked
  (`flutter`).
- When the near wings pass the edge-on position in flight they are a slim dark blade for a moment, without their pattern.
  The far wings are wide open then, so that there is always a patterned wing to be seen.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw a female from the side, head to the right and a little higher than the abdomen, with
  the wings raised over the back.
- **FR-002**: There MUST be four wings, the far pair showing behind the near one. Each hindwing MUST have exactly one
  tail, and the forewings none.
- **FR-003**: The base of the forewing MUST show pale and black lines running lengthwise. It MUST NOT be solid black.
- **FR-004**: There MUST be six legs, all of them long enough to stand on, and two thin antennae with a club at the end.
  The legs, the antennae and the proboscis MUST show on a light and on a dark page.
- **FR-005**: In "egg laying" only the forelegs MUST drum, one at a time and in turn, and each MUST come back to the same
  place. The other four feet, the antennae and the proboscis MUST NOT tap.
- **FR-006**: Every foot MUST stand on the leaf or the flower. A foot that carries weight MUST NOT move, and every leg MUST stay joined to the trunk when it sinks.
- **FR-007**: The abdomen MUST start to curl after the last tap, reach the leaf with its tip pointing down and forward,
  and push out the ovipositor only there. Exactly one egg MUST appear at the tip, stay when the abdomen straightens, and
  be gone before the cycle starts again.
- **FR-008**: The proboscis MUST be a small tight coil under the head that cannot be taken for an open mouth, and unroll only in "sipping nectar". Unrolled, it MUST bend
  like a knee and stay in the flower while the head dips.
- **FR-009**: In "fluttering flight" the wings MUST sweep from above the back to below the body and back. The view is from
  a little above, so at the lowest point the near pair hangs below the body and the far pair is spread low behind the
  back. No wing may cover the face. The body MUST rise while they go down, the legs MUST be tucked, and there MUST be no leaf and no flower.
- **FR-010**: While it stands, the wings MUST NOT go below the back.
- **FR-011**: Mono MUST draw the veins, the borders, the body, the leaf and the flower in the ink color, and the panels,
  the pale fringe and the orange spots in the paper color. No paper line may cut the wings off the body.
- **FR-012**: The spring form MUST have narrower black, a wider and lighter blue band than the summer form, on
  the same cream ground. Neither may be the egg-yolk yellow of _Papilio machaon_.
- **FR-013**: The following MUST NOT be drawn: a cluster of eggs, the orange horn of the caterpillar (osmeterium), the
  proboscis out during egg laying, feathery antennae.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.
- **FR-015**: In flight no wing may shrink to a line, and one pair MUST be wide open while the other passes the edge-on
  position.

### Key Entities

- **Asian swallowtail spinner**: one of the "spinners" of the spinner core. Its species ID is `asian-swallowtail`, its
  group `insects`.
- **Palette**: ground (pale panels), body, dark, limb (legs, antennae, proboscis), shade (panels of the far wings), fringe, blue, orange, leaf, vein of the
  leaf, two pinks of the flower, egg.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains six taps of the forelegs, one curl of the abdomen and one egg.
- **SC-002**: Every part is inside the frame at any time and in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The egg laying takes the time it takes in the animal: about 5 seconds from the start of the drumming to the egg. Here
  the egg comes after 3 seconds, and the rest of the 5 seconds is the way back.
- The beat of the wings in flight is slowed to less than one per second, because the real one would flicker.
- The sources disagree on the side of the leaf that gets the egg. The butterfly stands on the leaf, as in one of the
  drawings of Arikawa & Takagi, and the egg is put at the edge of the leaf, where it can be seen.
- The flower is a cluster of small pink florets and stands for no particular plant.
- The spring form is smaller in life. The difference is left out: a spinner has a size of its own.

## Sources

- Egg laying step by step, with drawings from the side; the female lands, "tastes the leaf with the forelegs (drumming)",
  curls the abdomen, pushes out the ovipositor and attaches an egg; "about 5 seconds in average" from the drumming to the
  egg: Arikawa, K. & Takagi, N. (2001), "Genital Photoreceptors Have Crucial Role in Oviposition in Japanese Yellow
  Swallowtail Butterfly, _Papilio xuthus_", _Zoological Science_ 18, 175–179,
  [doi:10.2108/zsj.18.175](https://doi.org/10.2108/zsj.18.175), full text at
  [ir.soken.ac.jp](https://ir.soken.ac.jp/records/4184) (read)
- The same steps in eight females, most eggs on the upper surface: Nagaya, H., Stewart, F. J. & Kinoshita, M. (2021),
  "Swallowtail Butterflies Use Multiple Visual Cues to Select Oviposition Sites", _Insects_ 12, 1047,
  [doi:10.3390/insects12111047](https://doi.org/10.3390/insects12111047) (read)
- Sensilla inside the proboscis that serve to taste the sugar of nectar: Inoue, T. A. et al. (2012), "Japanese _Papilio_
  butterflies puddle using Na⁺ detected by contact chemosensilla in the proboscis", _Naturwissenschaften_ 99, 985–998,
  [doi:10.1007/s00114-012-0976-3](https://doi.org/10.1007/s00114-012-0976-3) (read)
- Males that look for a female fly mostly along the foliage of trees, often on a definite route: Hidaka, T. & Yamashita,
  K. (1975), "Wing Color Pattern as the Releaser of Mating Behavior in the Swallowtail Butterfly, _Papilio xuthus_ L.",
  _Applied Entomology and Zoology_ 10, 263–267, [doi:10.1303/aez.10.263](https://doi.org/10.1303/aez.10.263) (read)
- The summer form with "all black markings much more extensive, the blue band on the hindwing obsolescent": Remington,
  C. L. (1959), _Journal of the Lepidopterists' Society_ 13, 151,
  [images.peabody.yale.edu](<https://images.peabody.yale.edu/lepsoc/jls/1950s/1959/1959-13(3)151-Remington.pdf>) (read)
- Familiar around houses; the smaller spring form; blue and orange spots on the hindwing; the lines at the base of the
  forewing against the solid black of _P. machaon_, and the whiter ground; nectar through the proboscis; eggs laid one by
  one on the leaves of citrus and its relatives, round, about 1 mm, yellowish white:
  [Japanese Wikipedia, ナミアゲハ](https://ja.wikipedia.org/wiki/%E3%83%8A%E3%83%9F%E3%82%A2%E3%82%B2%E3%83%8F) (read)
- Wings that close above the back, sweep down below the body and close again: a slow-motion film of one wild animal
  taking off, seen from behind,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Papilio_xuthus_flying_x40_SlowMotion.webm) (footage)

What could not be confirmed:

- **Wings that move while she lays or while it drinks** are not described for this species. Rapid fluttering during all
  steps of egg laying was read for a close relative only (_Papilio protenor_: Ichinosé, T. & Honda, H. (1978),
  [doi:10.1303/aez.13.103](https://doi.org/10.1303/aez.13.103)). The slow opening and closing is a stylization, and the
  descriptions do not claim it.
- **The number, the speed and the alternation of the taps**: the papers say only that the forelegs drum.
- **A difference in the ground color of the two forms**: Remington names only the black and the blue, and photographs vary
  within each form. Both forms have the same cream.
- **How the proboscis unrolls, its bend and the dipping of the head** are a stylization. The bend is seen in a photograph
  of one wild animal on a flower; no film was seen.
- **The time at which the body rises within a beat** is a stylization. The rate of the real beat (near 12 per second) is
  a rough count from the film above.
- **The outline, the pattern, the pose on the flower and the six long legs** were drawn after that photograph. The
  colors are representative colors for the design.
- **The French name** was found in one place only, and no Brazilian Portuguese name was found: the one in the catalog is
  a translation.
