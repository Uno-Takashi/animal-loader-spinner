# Feature Specification: Long-spine porcupinefish spinner

**Feature Branch**: `089-porcupinefish` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| English name / Japanese name | Long-spine porcupinefish, balloonfish / ハリセンボン                               |
| Scientific name              | _Diodon holocanthus_                                                               |
| Classification               | Actinopterygii, Tetraodontiformes, Diodontidae                                     |
| Distribution                 | Tropical seas around the world: Atlantic, Indian and Pacific Ocean, north to Japan |
| Why chosen                   | The fish that swells to a spiny ball is known to children everywhere               |

What makes this species distinctive:

- **It inflates.** It pumps water into its stomach until its volume has about tripled, and is then nearly a sphere.
- **Its long spines lie flat on the slender fish** and stand up as the skin stretches.
- **Dark markings in fixed places**: a bar through each eye, a bar on the back of the head, a blotch above the pectoral fin and one at the base of the
  dorsal fin, small dots between them, none on the fins. _D. hystrix_ has small spots all over, fins included.

## Behavior options (`behavior`)

| ID        | Name    | Description                                                                                          | Default |
| --------- | ------- | ---------------------------------------------------------------------------------------------------- | ------- |
| `inflate` | Inflate | Swallows water in six gulps until it is a ball with its spines out, stays so, and lets the water out | ✔       |
| `swim`    | Swim    | Slender, over the bottom, driven by fluttering pectoral, dorsal and anal fins                        |         |

## Morph options (`morph`)

Only `normal`, the wild type. No morph with a source was found.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a porcupinefish that inflates (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a porcupinefish is recognized, and one sees that it fills itself with
   water and empties again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** the fish is a ball, **Then** the spines, the fins and the calm face are still seen.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `swim`, **When** one cycle is watched, **Then** the same fish swims on with its spines down.

### Edge Cases

- **Small sizes (16–24 px)**: The slender fish still turns into a ball. Spines, dots and water may be lost.
- **Reduced motion**: `inflate` rests as the ball with its spines out; `swim` rests slender over the bottom.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The fish MUST be seen from the side, facing right, and cover more than half of the width of the frame, slender or round.
- **FR-002**: It MUST have one dorsal and one anal fin far back, a tail fin, and a pectoral fin behind the eye.
- **FR-003**: It MUST have a large eye on one dark bar, as wide above the eye as below it, and one undivided white beak in the mouth.
- **FR-004**: The body MUST be tan with a pale belly and small dark dots, with a dark bar on the back of the head, a dark blotch above the pectoral
  fin and one at the base of the dorsal fin. The fins MUST be yellowish and without spots.
- **FR-005**: In `inflate` it MUST be about twice as long as high at first, then a ball about a tenth shorter and twice as high, then slender again.
  Head and fins MUST keep their size, and the roots of the fins MUST stay in place on the body.
- **FR-006**: It MUST grow step by step, one step for each of six gulps, giving way a little after each.
- **FR-007**: The spines MUST lie back along the skin at first, rise as it stretches, and stand straight out of the ball. None is painted over the
  face or a fin.
- **FR-008**: Water MUST be seen going to the mouth each time it opens to swallow, and leaving the open mouth while it shrinks.
- **FR-009**: In `swim` it MUST be slender with its spines flat, over a bottom that passes. In both behaviors the pectoral, dorsal and anal fins MUST
  flutter, faster than the tail fin.
- **FR-010**: Without motion `inflate` MUST show the ball.
- **FR-011**: In mono the markings MUST be paper, end inside the outline and not be cut by a spine, and a paper edge MUST part the pectoral fin from
  the body.
- **FR-012**: These MUST NOT be drawn: pelvic fins, a spiny ray in a fin, gaps between single teeth, spines that shoot out, an attacker, a face in
  distress, a fish that floats belly up, and spots on the fins.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "porcupinefish", "pufferfish" or "blowfish" within a second.

## Sources

Opened on 2026-12-26.

- [Pufferfish inflation: drivers of axial and hoop skin strain](https://doi.org/10.64898/2026.10.19.760118), bioRxiv 2026, a preprint not yet peer
  reviewed, on this species; full text read. About 29 puffs in 9.3 s until full, volume 2.66 times on average, a loss after many puffs. Height and
  width about double, length falls by about 10 %, to nearly a sphere. The spines turn up until they are perpendicular to the skin. Figure 1 shows both
  outlines.
- [Brainerd 1994](https://doi.org/10.1002/jmor.1052200304), _Journal of Morphology_, on this species; abstract read. It pumps water into its stomach
  against predators and can triple its volume; only the top and sides of the head stay as they are.
- [Florida Museum, Balloonfish](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/balloonfish): inflates when threatened; dark
  blotches, small dots between them but not on the fins; teeth fused to a beak; swims close to the bottom, at slow speed mainly with the dorsal, anal
  and pectoral fins.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Diodon_holocanthus/): the spines lie flat most of the time and cover all but face and
  fins; olive and brown.
- [Australian Museum](https://australian.museum/learn/species-identification/ask-an-expert/porcupinefish-inflation/), on porcupinefishes: under water
  one "has no problem deflating once the danger has passed".
- [Animal Diversity Web, _D. hystrix_](https://animaldiversity.org/accounts/Diodon_hystrix/), on the relative: no longer threatened, it expels the
  water and returns to its normal size; no pelvic fins.
- [Blake & Chan 2011](https://doi.org/10.1111/j.1095-8649.2011.03115.x), _Journal of Fish Biology_, on this species; abstract read. Thrust comes from
  undulating median and pectoral fins and from the tail fin, on a rigid body.
- [Fishes of Texas](https://fishesoftexas.org/taxa/diodon-holocanthus/): dark bars above and below the eye and on the back of the head, dark blotches
  above the base of the pectoral fin and on that of the dorsal fin; body depth 34–35 % and eye 10–11 % of the standard length.
- [FishBase](https://www.fishbase.se/summary/Diodon-holocanthus.html): circumtropical; fins without spots.
- Films: [one close up in an aquarium](https://commons.wikimedia.org/wiki/File:Diodon_holocanthus.ogv), from the side and the front, 11 s; [one at
  Hellabrunn Zoo](<https://commons.wikimedia.org/wiki/File:Braunflecken-Igelfisch_(Tierpark_Hellabrunn).webm>), turning, 5 s. Both swim slender with
  fluttering fins.
- Photographs: [an inflated one](https://commons.wikimedia.org/wiki/File:Diodon_holocanthus_-_pone.0010676.g200.png) from the side, from a survey at
  Saba Bank: the face at the front of the ball, the fins at its back; [a slender
  one](https://commons.wikimedia.org/wiki/File:Diodon_holocanthus_060417w.jpg), dark at the dorsal fin; [one from the
  front](https://commons.wikimedia.org/wiki/File:Diodon_holocanthus_247828145.jpg): the bars at the eyes and behind them.
- Names: [iNaturalist](https://www.inaturalist.org/taxa/49269), FishBase, and the Korean, French, German and Portuguese Wikipedia. "Baiacu-de-espinho"
  is also the name of six relatives.

**What could not be confirmed**:

- No film of the inflation was found: its course is from the preprint's figures. Six gulps in 2.4 s stand for about 29 in 9 s.
- How long it stays inflated and how fast it empties; here one second each. That the water leaves through the mouth is general knowledge.
- That the spines rise evenly with the gulps, and are down again as soon as the fish is slender.
- The fins flutter at 2 Hz by eye; that dorsal and anal fin lean back together is not from a source.
- Stylized: a deeper body, the larger eye, the upturned mouth, the sharp line between back and belly, fewer spines and dots, water shown as dashes.
  The color varies between olive, brown and nearly white.
