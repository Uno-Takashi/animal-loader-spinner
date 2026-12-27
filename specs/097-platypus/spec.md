# Feature Specification: Platypus spinner

**Feature Branch**: `097-platypus` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                         |
| ---------------------------- | ------------------------------------------------------- |
| English name / Japanese name | Platypus / カモノハシ                                   |
| Scientific name              | _Ornithorhynchus anatinus_                              |
| Classification               | Mammalia, Monotremata, Ornithorhynchidae                |
| Distribution                 | Eastern Australia, Tasmania; brought to Kangaroo Island |
| Why chosen                   | Known worldwide as the egg-laying mammal with a bill    |

What makes this species distinctive:

- **It rows with its webbed forefeet, one after the other; hind feet and tail steer.**
- **It hunts with eyes, ears and nostrils shut, sweeping its bill from side to side.**
- **A soft bill with a shield of skin at its base, brown fur, a broad furred tail.**

The closest spinners are the Chinese softshell turtle ([020](../020-chinese-softshell-turtle/spec.md)), with a round shell and a thin snout, and the
sea otter ([043](../043-sea-otter/spec.md)), which eats lying on its back.

## Behavior options (`behavior`)

| ID     | Name                | Description                                                                                                 | Default |
| ------ | ------------------- | ----------------------------------------------------------------------------------------------------------- | ------- |
| `swim` | Swim                | Under water: the forefeet row in turn, the bill sweeps, eyes and ears are shut                              | ✔       |
| `chew` | Chew at the surface | Floats with its feet spread, eyes open and cheeks full; the lower jaw works from side to side, rings spread |         |

## Morph options (`morph`)

Both occur in nature; only colors differ.

| ID          | Name      | Appearance                                                                                                                             | Default |
| ----------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`    | Normal    | Brown fur, blue-gray bill, a pale spot by the eye                                                                                      | ✔       |
| `leucistic` | Leucistic | White fur, gray tail with a dark end, dark bill and shield, a white patch on the bill, dark feet; after the animal of Streeting et al. |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable by bill, webbed feet and tail (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a platypus that rows and sweeps its bill is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant beside the softshell turtle and the sea otter at 32 px, **When** they are compared, **Then** the platypus is told apart
   by bill, feet and tail, and `chew` from `swim` in a single frame.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `chew` and `leucistic` together, **When** viewed, **Then** a white platypus with a dark bill and a gray tail chews afloat.

### Edge Cases

- **Small sizes (16–24 px)**: Bill, forefeet and tail have to be left, the bill set off from the head; eyes, nostrils and hair may be lost.
- **Reduced motion**: `swim` rests in the middle of a stroke, `chew` with the jaw out to one side, the bill inside a ring.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The platypus MUST be seen from above, heading to the upper right, with bill, four feet and tail in sight in both behaviors.
- **FR-002**: The bill MUST be blue-gray, rounded in front, wider there than at its base and under two thirds as wide as the trunk. A darker shield MUST
  lie at its base, over the fur, and two nostrils close together near the tip.
- **FR-003**: Behind the bill, on each side, eye and ear MUST lie in one furrow, the eye in front, with a pale spot before it.
- **FR-004**: The fur MUST be brown. The tail MUST be broad and rounded, over half as wide as the trunk, with ticks of hair and a darker end of
  over a quarter of its length that starts in a ragged edge of fur.
- **FR-005**: The web of the forefoot MUST reach beyond its toes, the claws of the smaller hind foot beyond its web.
- **FR-006**: In `swim` the forefeet MUST row in turn: while one goes back, its web spread, the other comes forward, its web folded.
- **FR-007**: In `swim` the hind feet MUST stay spread beside the tail and turn only a little, as the tail does.
- **FR-008**: In `swim` the bill MUST sweep from side to side by over 20 degrees, once for each stroke of a forefoot, and the trunk MUST bend with it.
- **FR-009**: In `swim` the eyes MUST be shut: the whole furrow is one closed line.
- **FR-010**: In `swim` dashes of water MUST pass on both sides, from front to back, clear of the animal.
- **FR-011**: In `chew` the eyes MUST be open and blink once a cycle; the forefeet MUST stay out to the sides, webs open,
  and move slowly, in turn, by under 40 degrees.
- **FR-012**: In `chew` the lower jaw, pale and parted from the bill by a line, MUST come out on one side of it, then on the other, once a second,
  while the bill rocks a little the other way. The cheeks MUST be fuller than in `swim`.
- **FR-013**: In `chew` rings MUST spread on the water from the bill, behind the animal, and fade.
- **FR-014**: In mono the animal MUST be ink. The shield and a line along the bill MUST be paper; lines of paper MUST part the tail from the trunk and
  the lower jaw from the bill. Toes, ticks of the tail, furrow and eye MUST be paper; the trunk has no ticks.
- **FR-015**: `leucistic` MUST have white fur, a gray tail with a dark end, a dark bill and shield, a white patch on the bill between shield and
  nostrils, and the same dark feet. In mono its fur and tail MUST be paper with a rim of ink, and bill, shield, feet and end of the tail ink.
- **FR-016**: These MUST NOT be drawn: scales on the tail, a hard, flat-edged duck's bill, a spur (only males have it, hidden from above), teeth, prey.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "platypus" within a second.

## Sources

Opened on 2026-12-27.

- [Bino et al. 2019](https://doi.org/10.1093/jmammal/gyz058), _Journal of Mammalogy_ 100: alternate strokes of the forelimbs; furrows with eye and
  ear, and the nostrils, close under water; prey is kept in the cheeks and chewed at the surface; only males have spurs.
- [Burrell 1927](https://www.gutenberg.org/ebooks/78386), _The Platypus_: forepaws used alternately, feet and tail trailing; the web folded as the
  hand goes forward and beyond the claws, that of the hind foot not; the shield; the nostrils a third of the bill from its front; the under side of the bill
  flesh-colored, the lower bill narrower; the pale spot; bulging cheeks; the furred tail. At the surface it floats spread-eagled, hands moving slowly, in rings of ripples, the jaws working sideways "like those of a cow".
- [Webb et al. 2026](https://doi.org/10.1002/ece3.74757), _Ecology and Evolution_ 16: hind limbs steer, the bill sweeps sideways.
- [Fish et al. 1997](https://doi.org/10.1242/jeb.200.20.2647): rowing. [Manger & Pettigrew 1995](https://doi.org/10.1098/rstb.1995.0030): eyes, ears and
  nostrils shut under water. Abstracts only.
- [Australian Museum](https://australian.museum/learn/animals/mammals/platypus/) and Australian Platypus Conservancy on
  [foraging](https://platypus.asn.au/platypus-foraging-behaviour/), [fur](https://platypus.asn.au/platypus-fur-colour-and-general-features/) and
  [vision](https://platypus.asn.au/platypus-vision-and-hearing/): it chews afloat for 10 to 20 seconds; the bill is soft.
- [Streeting et al. 2024](https://doi.org/10.1071/AM23027), _Australian Mammalogy_ 46: the leucistic animal of New South Wales, with [photographs and clips](https://doi.org/10.6084/m9.figshare.c.6751722): in Media02 rings run out from the bill.
- Clip: [an aquarium](https://commons.wikimedia.org/wiki/File:Ornithorhynchus_anatinus_-Sydney_Aquarium,_Sydney,_Australia_-swimming-6a.ogv),
  from the side: each forefoot strokes every 0.35 to 0.45 s; hind feet spread and still.
- Photographs from above, for the proportions: [one that feeds afloat](https://commons.wikimedia.org/wiki/File:Feeding_Platypus_%286811147158%29.jpg)
  and [one in Queensland](https://www.inaturalist.org/observations/181840973).
- Names: iNaturalist and Wikipedia in each language.

**What is stylized or could not be confirmed**:

- The bill is 0.65 as wide as the trunk; on both photographs it is 0.46.
- Stroke and sweep (1.2 s) are about three times slower than in nature. The rate of the sweep, two to three a second, comes from an excerpt of an
  [encyclopedia](https://doi.org/10.1007/978-3-540-29678-2_2919).
- No source says how sweep and stroke go together or how far the trunk bends. No clip shows the chewing from above: how far the pale
  jaw comes out, its pace and the rocking of the bill are stylized.
- The eye color of the leucistic animal is not known; it is drawn dark. An `albino` was left out: its records are second hand.
