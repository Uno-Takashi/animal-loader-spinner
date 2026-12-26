# Feature Specification: Chicken spinner

**Feature Branch**: `088-chicken` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Chicken / ニワトリ                                                                                    |
| Scientific name              | _Gallus domesticus_, also written _Gallus gallus domesticus_, the domestic form of the red junglefowl |
| Classification               | Aves, Galliformes, Phasianidae                                                                        |
| Distribution                 | Kept wherever people live                                                                             |
| Why chosen                   | More than 26 billion of them live with people; everybody knows it                                     |

What makes this species distinctive:

- **It scratches for its food**: it rakes the ground backward with one foot and then the other, and pecks at what turns up.
- **The rooster crows**, neck stretched, bill raised and wide open.
- **Red comb and wattles**, and in the rooster pointed neck feathers and an arching tail.

The bird is a **rooster of the Leghorn type**. Crowing belongs to the male, scratching to both sexes, and one artwork serves both
behaviors; the comb and the tail also read best at small size. The breed is the common white one, and has all three colors below.

## Behavior options (`behavior`)

| ID        | Name             | Description                                                                                                      | Default |
| --------- | ---------------- | ---------------------------------------------------------------------------------------------------------------- | ------- |
| `scratch` | Scratch and peck | Four strokes, the feet taking turns; then the head goes down and pecks twice                                     | ✔       |
| `crow`    | Crow             | Dips forward, stretches the neck and calls with the bill raised: two short notes and a long one, leaning into it |         |

## Morph options (`morph`)

Colors of the breed, not of nature.

| ID      | Name  | Appearance                                                                                         | Default |
| ------- | ----- | -------------------------------------------------------------------------------------------------- | ------- |
| `white` | White | White all over                                                                                     | ✔       |
| `brown` | Brown | The pattern of the wild ancestor: orange neck and saddle, red-brown wing, black breast, green tail |         |
| `black` | Black | Black all over                                                                                     |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a chicken that looks for food (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a chicken is recognized, and one sees that it
   scratches the ground and pecks.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the bird pecks, **Then** comb, bill and tail are still seen.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `crow` and `brown`, **When** the spinner is shown, **Then** it is the rooster of the picture books, calling.

### Edge Cases

- **Small sizes (16–24 px)**: The outline with comb and tail, the legs, and the head going down or up have to be left. Eye, toes,
  earth and grains may be lost.
- **Reduced motion**: Both behaviors rest upright on both feet with the bill closed, without earth or grains.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST be seen from the side, facing right, on a line of ground, over more than three quarters of the width of
  the frame.
- **FR-002**: The head MUST have a red single comb (one upright blade from the bill to behind the crown, cut into five points at the
  top only), a red face, a red wattle that hangs below the bill, also when the bird bends down, a white earlobe, an orange eye, and a
  short yellow bill bent down at the tip.
- **FR-003**: The neck feathers MUST end in points over the shoulder. The tail MUST rise well above the back in arching feathers
  whose tips hang.
- **FR-004**: The legs MUST be yellow, the far one darker, and bend backward at the heel. Each foot MUST have three toes forward and one back.
- **FR-005**: In `scratch` a foot MUST lift, reach forward, come down, and be dragged backward along the ground past its place
  before it returns; the feet take turns, twice each, and the other one stands still. Earth MUST fly backward with
  every stroke.
- **FR-006**: The last stroke MUST uncover two grains. Trunk, neck and head then bend until the tip of the bill is at one grain and,
  after the head has come up a little, at the other. The bill opens before each peck, and each grain is gone when the bill has reached
  it.
- **FR-007**: In `crow` the head MUST first dip forward and down, then rise above its place at rest on a longer neck, with the bill
  raised, and move forward during the last note, the longest. Both halves of the bill open for each note and close in the end. The feet MUST NOT move.
- **FR-008**: These MUST NOT be drawn: a hen that crows, feathers on the feet, a fifth toe, a leg that kicks forward,
  and wings that flap.
- **FR-009**: The plumage MUST have the colors of the table; comb, bill and legs keep theirs. A thin rim MUST hold the bird on white and
  on dark pages.
- **FR-010**: In mono the bird MUST be ink. Paper lines MUST part the comb and the bill from the face in every pose, the wattle from the
  neck and the hackle from the trunk, and mark the wing; the eye is a paper ring, and the open bill shows a gap.
- **FR-011**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person anywhere says "chicken" or "rooster" within a second.

## Sources

Opened on 2026-12-26.

- [Campbell et al. 2017](https://doi.org/10.3382/ps/pex204), _Poultry Science_, on laying hens: foraging is "scratching feet
  backwards, typically followed by pecking on the ground".
- [Welfare Footprint, Behavior](https://welfarefootprint.org/publications/broilers-ch05.pdf): pecking and scratching
  "often performed in an alternating sequence"; scratching is "backward kicks at the substrate using one leg".
- [Bongiorno et al. 2025](https://doi.org/10.1371/journal.pone.0318793), _PLOS ONE_, on cockerels: ground pecking and scratching are
  counted as exploring the pen, so males do it too.
- [Shimmura et al. 2015](https://doi.org/10.1038/srep11683), _Scientific Reports_: "the highest-ranking rooster crows first every
  morning", the others wait for him; crowing "is thought to be a means of advertising their territories".
- [Muyshondt et al. 2017](https://doi.org/10.1098/rsos.171286), _Royal Society Open Science_: at its widest a rooster's bill opens 32.7° below and
  18.5° above; a recorded crow has minima of loudness at 0.3, 0.55 and 1.1 s.
- [Poultry Extension, External anatomy](https://poultry.extension.org/articles/poultry-anatomy/external-anatomy-of-chickens/): males have larger
  combs and wattles, pointed hackle feathers and sickle feathers in the tail; most chickens have three toes forward and one back.
- [The Livestock Conservancy, Leghorn](https://livestockconservancy.org/leghorn-chicken/): large single comb, red wattles, white earlobes, orange or
  red eyes, yellow bill and clean legs, four toes, upright; single-comb white, brown and black accepted in 1874.
- [Wikipedia, Chicken](https://en.wikipedia.org/wiki/Chicken): more than 26.5 billion birds in 2023.
- Footage: [Chickens scratching](https://commons.wikimedia.org/wiki/File:Chickens_scratching.webm): hens in a yard, from the side. A red-brown one
  brings a foot forward and rakes it back, one foot after the other, head level in front, then lowers the head to the ground.
- Footage: [Rooster crowing](https://commons.wikimedia.org/wiki/File:Rooster_crowing_small.ogv): one black rooster from the side. The head dips
  forward during a step, then goes up; with the bill open the neck stretches further and further forward for over a second, and the feet
  stay.
- Photographs: [a Brown Leghorn rooster](https://commons.wikimedia.org/wiki/File:Brown_Leghorn_rooster_in_Australia.jpg), for outline and colors;
  [a black one](https://commons.wikimedia.org/wiki/File:Livorno_nero.jpg).

**What could not be confirmed**:

- Four strokes, two pecks and their pace: the sources give no fixed number. The strokes are slower than in the footage.
- That the bird steps back between scratching and pecking, as is often told: not found in a source, and not drawn.
- The rooster that scratches is drawn after footage of hens.
- The number of notes, and how far the bill opens during a crow: the angle was measured on heads of dead birds. In the clip the bill is
  raised less than drawn.
- The grains stand for whatever turns up. They are larger than life.
