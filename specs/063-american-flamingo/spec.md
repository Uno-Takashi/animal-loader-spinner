# Feature Specification: American flamingo spinner

**Feature Branch**: `063-american-flamingo` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Keep adding species well known all over the world.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md)

## Species profile

|                              |                                                                      |
| ---------------------------- | -------------------------------------------------------------------- |
| English name / Japanese name | American flamingo (also Caribbean flamingo) / ベニイロフラミンゴ     |
| Scientific name              | _Phoenicopterus ruber_                                               |
| Classification               | Aves, Phoenicopteriformes, Phoenicopteridae                          |
| Distribution                 | The Caribbean, the north of South America, Yucatán and the Galápagos |
| Why chosen                   | Known all over the world; the most brightly colored flamingo         |

What makes this species distinctive: it eats with its **head upside down** and **stamps on the spot**; its **neck and legs
are longer**, relative to the body, than those of any other bird; its **thick bill bends sharply down**; it **stands on
one leg**. The eagle-owl ([055](../055-eagle-owl/spec.md)) turns its head too, but on a short neck and to look around.

## Behavior options (`behavior`)

| ID            | Name           | Description                                        | Default |
| ------------- | -------------- | -------------------------------------------------- | ------- |
| `filter-feed` | Filter feeding | Head upside down in the water, feet stamping       | ✔       |
| `head-flag`   | Head flagging  | Neck stretched up, the head turning left and right |         |
| `one-leg`     | One-leg stand  | One leg folded up, held, and set down again        |         |

## Morph options (`morph`)

Life stages of the wild bird. Only colors differ.

| ID         | Name     | Appearance                                                                         | Default |
| ---------- | -------- | ---------------------------------------------------------------------------------- | ------- |
| `adult`    | Adult    | Reddish pink, wing deeper; bill pale, pink and black; pale yellow eye              | ✔       |
| `juvenile` | Juvenile | Whitish gray, wing and legs browner; bill pale gray and black; dark gray-brown eye |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a flamingo that feeds (Priority: P1)

A person sees a pink bird on long legs whose neck curves down to the water, stamping its feet.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one foot is lifted, **Then** the other stands still on the bottom.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the bird is one silhouette with its details cut out.

**Acceptance Scenarios**:

1. **Given** either variant on a light or a dark background, **Then** neck, bill and legs can be told apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior and a life stage. The default is the adult feeding.

**Acceptance Scenarios**:

1. **Given** the juvenile, **When** it is viewed, **Then** shape and motion are those of the adult.

### Edge Cases

- At 16 pixels the eye, the lines of the wing and the mud are lost. Neck, bill and legs must remain.
- With reduced motion, "filter feeding" stops with bill and feet in the water, "head flagging" with the head to the
  right, "one-leg stand" on one leg with the eye open.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The flamingo MUST be drawn from the side, facing right, with its feet on the bottom of shallow water.
- **FR-002**: It MUST have two thin legs with webbed feet, at least about as long below the belly as the trunk. The visible
  joint is the ankle: it MUST bend backward. The water covers only the feet.
- **FR-003**: The neck MUST be over twice as long as the trunk is deep, thin out toward the head, and stay one smooth curve in every pose.
- **FR-004**: The bill MUST be thick and bent down, pale at the root, pink in the middle (adult) and dark at the tip.
- **FR-005**: The adult MUST be pink, with a wing deeper in color than the body and black flight feathers at its edge.
- **FR-006**: In "filter feeding" the head MUST be upside down, with the bill in the water and its tip toward the feet. It
  MUST go to and fro twice, come out of the water once, and go back in.
- **FR-007**: In "filter feeding" the feet MUST be lifted in turn and set down on the same spot. One MUST always carry the bird.
- **FR-008**: In "head flagging" the neck MUST be upright and the feet still. The head MUST turn past the front view,
  where both eyes are seen, to the other side and back. Only one bill MUST be visible at a time.
- **FR-009**: In "one-leg stand" the body MUST first move over the standing leg. The other leg MUST then fold until the
  foot is hidden in the belly and only ankle and shank show, stay so for a third of the cycle or longer, and be set down where it stood. The eye MUST be open at
  the seam.
- **FR-010**: The juvenile MUST be gray, without pink, and have a dark eye.
- **FR-011**: Mono MUST draw the bird and the surface of the water in ink, and the eye, the lines and edge of the wing and the
  edge of the bill in paper. It MUST NOT fill the water.
- **FR-012**: A leg that bends forward like a human knee and a straight bill MUST NOT be drawn. Mud and
  ripples MUST appear in "filter feeding" only.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: People name the animal at first sight in every behavior, also in mono.
- **SC-002**: Every part is in the same place at the start and the end of the cycle, and inside the frame all the time.

## Assumptions

- The head and the bill are drawn larger than in the animal, and the legs and the neck thicker, for small sizes.
- The figure in "head flagging" is 13 % smaller, so that the stretched neck fits.

## Sources

- Head upside down, sweeping side to side; stamping "standing in one place", which "flushes out prey": San Diego Zoo Wildlife Alliance Library,
  [American flamingo, Diet & Feeding](https://ielc.libguides.com/sdzg/factsheets/americanflamingo/diet) (read)
- Head flagging, displays in groups:
  the same, [Behavior & Ecology](https://ielc.libguides.com/sdzg/factsheets/americanflamingo/behavior) (read)
- Proportions, the three colors of the bill, black flight feathers, darker wing coverts: the same,
  [Physical Characteristics](https://ielc.libguides.com/sdzg/factsheets/americanflamingo/characteristics) (read)
- Colors at 6 to 10 months, dark eyes of the young, light yellow of the adult: the same,
  [Reproduction & Development](https://ielc.libguides.com/sdzg/factsheets/americanflamingo/reproduction) (read)
- One-leg stand, foot tucked underneath, no preferred leg; head flagging in courtship; gray young: Animal
  Diversity Web, [_Phoenicopterus ruber_](https://animaldiversity.org/accounts/Phoenicopterus_ruber/) (read)
- Stamping feet stir up sediment and prey: Ortega-Jimenez, V. M. et al. (2025), "Flamingos use their L-shaped beak and
  morphing feet to induce vortical traps for prey capture", _PNAS_ 122 (21),
  [doi:10.1073/pnas.2503495122](https://doi.org/10.1073/pnas.2503495122) (abstract; Chilean flamingos)
- A wild bird feeding, neck in an S, head lifted out and lowered again, feet stepping
  ([video](https://commons.wikimedia.org/wiki/File:Flamingo_at_St._Marks_National_Wildlife_Refuge.webm), 41 s, footage)
- The feet and the bend of the ankle: a young greater flamingo, _P. roseus_, about 0.4 s per step
  ([video](<https://commons.wikimedia.org/wiki/File:Ein_junger_Rosaflamingo_(Phoenicopterus_roseus)_fischt_in_Klingnauersee.webm>),
  28 s, footage of a relative)

What could not be confirmed:

- **The steps** are slower than in the footage (0.5 s each).
- **The speed of head flagging**: the sources disagree. San Diego Zoo says "slowly and rhythmically", Animal Diversity Web
  "waved rapidly back and forth". The drawing follows "slowly": 0.8 s for a turn, then a pause of 1.2 s.
- **Stamping on the spot was read, not filmed**: the birds in both videos also walk or turn.
- **The sweeps of the bill** per cycle are a choice; seen from the side, they go to and fro.
- **The rapid beating of the bill** (about 12 times per second in the Chilean flamingo) is not drawn.
- **Head flagging was not seen on film in this species**, only a display of greater flamingos.
- **The closed eye and the sinking neck** on one leg are stylized; the real stand is far longer.
- **The gray of the juvenile's bill** follows a photograph; one source calls it light pink with a black tip. When the eye turns
  yellow is not known.
