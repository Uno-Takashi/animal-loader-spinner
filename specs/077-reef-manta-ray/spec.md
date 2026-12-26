# Feature Specification: Reef manta ray spinner

**Feature Branch**: `077-reef-manta-ray` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| English name / Japanese name | Reef manta ray / ナンヨウマンタ                                                                |
| Scientific name              | _Mobula alfredi_ (formerly _Manta alfredi_)                                                    |
| Classification               | Chondrichthyes, Myliobatiformes, Mobulidae                                                     |
| Distribution                 | Shallow tropical and subtropical coasts of the Indo-Pacific                                    |
| Why chosen                   | Divers travel the world to see mantas, and this is the one of Hawaii, the Maldives and Okinawa |

What makes this species distinctive:

- **Outline**: a wide winged diamond with two head fins and a whip of a tail.
- **Two faces**: a dark back with a pale patch on each shoulder, a white belly with gill slits and spots.
- **Feeding**: one backward somersault after another, mouth wide open.

## Behavior options (`behavior`)

| ID           | Name               | Description                                                                                                           | Default |
| ------------ | ------------------ | --------------------------------------------------------------------------------------------------------------------- | ------- |
| `somersault` | Somersault feeding | Rises with its back to the viewer, arches over backward with the mouth open, dives showing its belly, and rises again | ✔       |
| `cruise`     | Cruise             | Seen from above, it beats its pectoral fins; the head fins are rolled up and the mouth is closed                      |         |

## Morph options (`morph`)

Color forms that occur in nature, not breeds.

| ID       | Name               | Appearance                                                                    | Default |
| -------- | ------------------ | ----------------------------------------------------------------------------- | ------- |
| `normal` | Normal             | The form called "chevron": dark back, pale shoulders, white belly, dark spots | ✔       |
| `black`  | Black (melanistic) | Black on both sides, with a white blaze on the belly                          |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a manta that loops (Priority: P1)

**Acceptance Scenarios**:

1. **Given** no name, **When** one cycle is watched, **Then** a manta ray that turns over backward again and again is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** the ray turns over, **Then** back and belly can be told apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "cruise" in any morph, **When** the text is covered, **Then** a manta that swims on calmly is recognized.

### Edge Cases

- At 16 pixels gill slits and spots blur. The diamond, the tail and the turn from dark to pale must remain.
- With reduced motion both behaviors stop with the back to the viewer, head up: "somersault" with the head fins open, "cruise" with
  them rolled up.
- The back is a midnight blue and the black form a dark gray: pure black would vanish on a dark page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST show the ray with its back to the viewer and its head up at the start of both behaviors. Nothing may
  leave the frame, and there is no scenery.
- **FR-002**: The disc MUST be more than twice as wide as long, with pointed tips and a hollow trailing edge. The tail MUST be thin
  and not longer than the disc is wide.
- **FR-003**: It MUST have one pair of head fins at the corners of the head, one eye on each side of it, five gill slits on each side of the belly, and a
  mark for the small dorsal fin at the base of the tail.
- **FR-004**: In "somersault" the poses MUST come in the order of a backward loop: back, open mouth, belly with the head down, tail
  end, back. Only one of the two faces is visible at a time, and they change while the disc is seen edge-on.
- **FR-005**: The path of the loop MUST be narrower than the disc is wide.
- **FR-006**: The mouth MUST be open only while the head points to the viewer. As the head turns down, the
  head fins MUST close over it before the belly is in full view. Its inside MUST be gray, with the gill plates as pale lines from both
  sides, and not black.
- **FR-007**: Seen edge-on the ray MUST keep a body and curved wings, and never shrink to a line. From the tail end the tail points at
  the viewer: its root and the dorsal fin are seen.
- **FR-008**: In "cruise" both wings MUST beat together, base first and tip after it, with a short pause at the top. The head fins MUST be
  rolled up, narrower than in "somersault"; neither mouth nor belly is seen.
- **FR-009**: The morphs MUST look as in the table.
- **FR-010**: Mono MUST draw the back in the ink color, and the belly, the shoulder patches, the rims of eyes and mouth in the paper color; the black
  form has an ink belly with paper gill slits and blaze.
- **FR-011**: The following MUST NOT be drawn: a forward somersault, a sting, a mouth on the underside, teeth, a white tip on the
  dorsal fin, a black mouth, or the sharp black T between the shoulders of the oceanic manta.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Sources

- Somersault feeding: a tight backward loop narrower than the body is wide, up to several dozen in a row, never forward, mouth wide open, head
  fins unrolled in front of the lower jaw; five gill slits on each side: Stevens, G. M. W. (2016),
  [Conservation and Population Ecology of Manta Rays in the Maldives](https://etheses.whiterose.ac.uk/16981/), p. 145–149, with
  five photographs of this species in the loop (read)
- The same in brief: [The Manta Trust, Mobulid Behavioural Ecology](https://mantatrust.org/mobulid-behavioural-ecology) (read)
- Loops seen from the front: [Wikimedia Commons, MVI 0941.webm](https://commons.wikimedia.org/wiki/File:MVI_0941.webm), 28 s
  (footage: a manta named as this species, at night in Hawaii, in real time. One full loop of about 5 s: back, mouth, belly, tail, back.
  The head fins drop over the mouth, then hang below the head)
- Outline, blurred V between the shoulders, gray or white inside of the mouth, tail not longer than the disc, plain dorsal fin, spots
  between the gills and along the rear edge, the forms chevron, melanistic and leucistic: Stevens, G. et al. (2023),
  [Field Guide to Manta & Devil Rays in Pacific Ocean Fisheries](https://iattc.org/getattachment/daccf07e-7f46-4f0d-8fa4-d3975da523c5/Field%20guide%20to%20manta),
  p. 17 and 24 (read)
- Melanism is common in some populations of this species and absent in others: Venables, S. K. et al. (2019), _Proc. R. Soc. B_ 286: 20191879,
  [doi:10.1098/rspb.2019.1879](https://doi.org/10.1098/rspb.2019.1879) (abstract)
- Cruising is swimming with the head fins rolled and the mouth closed: Jaine, F. R. A. et al. (2012), _PLoS ONE_ 7: e46170,
  [doi:10.1371/journal.pone.0046170](https://doi.org/10.1371/journal.pone.0046170) (read)
- Wing beats up and down like a bird's, begun at the base and running to the tip, with a glide at the top: Fish, F. E. et al. (2016),
  _Aerospace_ 3: 20, [doi:10.3390/aerospace3030020](https://doi.org/10.3390/aerospace3030020) (read)

What could not be confirmed:

- **The study of the wing beat** covers both manta species and does not say which animals were which.
- **The loop is even and centered**: in the footage the animal drifts and tilts, and takes about 5 s where the drawing takes 4 s.
- **The curve of the wings during the loop** was taken by eye from that footage.
- **The beat** once in 3 s is a choice within the 0.1–0.6 Hz the study simulates.
- **The color of the open mouth in the black form** is not given; it is drawn dark gray.
- **Spots** differ in every animal; these are arranged freely. Three gill plates a side stand for five. Eyes and tail are thicker than in life, and the tail is shorter.
- The leucistic form exists too and is not offered.
