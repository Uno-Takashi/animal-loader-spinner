# Feature Specification: Freshwater angelfish spinner

**Feature Branch**: `134-freshwater-angelfish` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2027-01-01

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are famous but take
some care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                          |
| ---------------------------- | ------------------------------------------------------------------------ |
| English name / Japanese name | Freshwater angelfish / エンゼルフィッシュ                                |
| Scientific name              | _Pterophyllum scalare_                                                   |
| Classification               | Actinopterygii, Cichliformes, Cichlidae                                  |
| Distribution                 | Amazon basin, rivers of Amapá, Oyapock and Essequibo; among dense plants |
| Why chosen                   | A famous fish with an outline of its own                                 |

What makes this species distinctive:

- **A flat lozenge with sails**: a body a little longer than high; the fins make it taller.
- **Two long threads** under the breast: the ventral fins.
- **Dark bars** on silver in the wild form, one through the red eye.
- **So thin that it nearly vanishes** from the front.

## Behavior options (`behavior`)

| ID          | Name          | Description                                                                  | Default |
| ----------- | ------------- | ---------------------------------------------------------------------------- | ------- |
| `turn`      | Turn around   | It turns through the front view, waits, and turns back                       | ✔       |
| `tend-eggs` | Tend the eggs | It fans the eggs on an upright leaf and, twice, stays at them with its mouth |         |

## Morph options (`morph`)

`silver` is the wild form, the others are bred.

| ID       | Name   | Appearance                                                  | Default |
| -------- | ------ | ----------------------------------------------------------- | ------- |
| `silver` | Silver | Blue-tinted silver, olive back, four dark bars, red eye     | ✔       |
| `gold`   | Gold   | Yellow-gold, orange head and back, no markings              |         |
| `black`  | Black  | Nearly black all over, the bars just darker                 |         |
| `marble` | Marble | Silver, black streaks that run into each other, golden nape |         |
| `koi`    | Koi    | Pale, red-orange head and back, black patches               |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an angelfish that turns (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a tall fish with two threads turns around,
   head first and tail fin last.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** it stands next to the clownfish and the ocean sunfish, **Then** the
   swept fins and the upright bars tell it apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes**: at 16 px the triangle of body, fins and tail is left.
- **Reduced motion**: the fish stands in side view.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The fish MUST stand in side view, facing right, at 0 s and at rest: a body a little longer than high with
  a pointed snout, mouth and eye level with it, a high dorsal and anal fin swept back and a tail fin; taller than long.
- **FR-002**: Two ventral fins, one of each side, MUST hang from the breast as threads that get thinner and reach down
  at least nine tenths of the anal fin.
- **FR-003**: The silver fish MUST have four upright dark bars: through the eye, across the body behind the head, from
  the dorsal to the anal fin, at the root of the tail. The ring of the eye is red.
- **FR-004**: In `turn` the head MUST start and be over first, the rear half at least 0.2 s later. The tail fin MUST be
  hidden behind the body until that is at least four fifths open, and open last; the tips of the threads follow their
  roots by at least 0.45 s.
- **FR-005**: On its way round the fish MUST show its face: two eyes at one height, the mouth between them, level with
  their lower half, no bars; less than two fifths as wide as from the side, never narrower than 12 units. The second eye
  comes and goes at the far edge of the head. Around the front view both pectoral fins MUST be held out; the far one
  goes behind the body.
- **FR-006**: After the turn everything MUST be on its right side: snout, eye and mouth in front, tail behind, the bars
  in the same order, one eye and one pectoral fin seen, the eye lit from above. Eye and fin turn with the head and come
  to rest softly.
- **FR-007**: `turn` MUST go back as it came, mirrored, half a cycle later, show the fish from the side for more than
  half of the cycle, each sail only once, keep the pectoral fins beating, and have no scenery.
- **FR-008**: In `tend-eggs` the fish MUST hang before an upright leaf with rows of eggs and fan all the time: the
  pectoral fin swings about its root in one rhythm and never closes to a line. Twice the mouth MUST go to the eggs, stay
  for more than a second and move along them; in between it keeps off the leaf. Leaf and eggs never change.
- **FR-009**: The morphs MUST differ as the table above says.
- **FR-010**: In mono the fish MUST be ink; bars 2 and 3, streaks and patches of the body, the ring of the eye, the
  mouth and the edge of the pectoral fin, open at its root, are paper. Bars through the eye and at the tail and streaks
  on the fins are left out; black has no bars. The leaf is only a line.
- **FR-011**: These MUST NOT be drawn: a second fish; fry; the long trailing fins of the veil form; scenery that comes
  and goes.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "angelfish" within a second.

## Sources

Opened from 2026-12-31 to 2027-01-02.

- FishBase, [_Pterophyllum scalare_](https://www.fishbase.se/summary/Pterophyllum-scalare.html): body compressed, its
  length without the tail fin 1.07 to 1.29 times its height at the anal fin; silvery with dark bars, seven in the young,
  four in adults; range and habitat.
- Schultz 1967, [10.5479/si.00963801.120-3555.1](https://doi.org/10.5479/si.00963801.120-3555.1): the bar through the
  eye runs up to the front of the dorsal fin; _P. eimekei_ is this species.
- Domenici & Blake 1991, [10.1242/jeb.156.1.187](https://doi.org/10.1242/jeb.156.1.187), abstract (as _P. eimekei_): in
  escape starts a turning radius of 0.065 body lengths.
- Blake 1979, [10.1242/jeb.82.1.255](https://doi.org/10.1242/jeb.82.1.255), abstract: it swims with the pectoral fins.
- Korzelecka-Orkisz et al. 2012, [10.1590/S1679-62252012005000017](https://doi.org/10.1590/S1679-62252012005000017):
  parents fan the eggs with their fins and remove dead ones; amber eggs; broad leaves or flat stones.
- TFH Magazine, [Amazing Angelfish](https://www.tfhmagazine.com/articles/freshwater/amazing-angelfish-full-article): the
  parents take turns, "fanning them with their pectoral fins and mouthing them gently to remove dirt or infertile eggs";
  the wild fish is silver with red eyes; gold, black, marble, koi.
- Names of the forms: Japanese ([1](https://aquahermit.com/tropicalfish_enc/pterophyllum_scalare),
  [2](https://ja.wikipedia.org/wiki/エンゼルフィッシュ)), [Chinese](https://www.sohu.com/a/259462953_100208248),
  [Portuguese](https://aquariovivo.com.br/tipos-de-acara-bandeira/).
- Footage of the turn: [Escalars-fresa-alevins](https://commons.wikimedia.org/wiki/File:Escalars-fresa-alevins.ogv), 91
  to 94 s, back at 130 to 133 s: head first; both pectoral fins out until 0.5 s after the front view; then the tail fin
  is hidden for 0.8 s and comes out when the body is broadside; the threads follow 0.5 to 1 s late; 2 to 3 s in all. At
  57 s it turns away from the viewer instead. The same turn in a [barred
  fish](https://www.youtube.com/watch?v=4_6pQcMc0qw), 421 to 424 s.
- Footage of the care: the snout stays at eggs and moves slowly along them (the same clip, 589 to 597 s) or
  [nods](https://www.youtube.com/watch?v=EQwp1EJIsRQ) (1 to 5 s); both pectoral fins
  [beat](https://www.youtube.com/watch?v=hnI05tLpt6I) close to eggs on a leaf (83 to 85 s); a snout's length from [a
  steep leaf](https://www.youtube.com/watch?v=Pdujk5EHRc4) (119 to 133 s).
- Photographs on Commons: [front view](https://commons.wikimedia.org/wiki/File:Escalar_de_frente.JPG),
  [silver](https://commons.wikimedia.org/wiki/File:Silverangelfish.jpg),
  [black](https://commons.wikimedia.org/wiki/File:Black_fish.JPG),
  [marble](https://commons.wikimedia.org/wiki/File:Marble_Angelfish.jpg),
  [koi](https://commons.wikimedia.org/wiki/File:Koi_Skalar.jpg), [eggs on a
  leaf](https://commons.wikimedia.org/wiki/File:Angelfish_eggs_in_leaf.jpg).

**What could not be confirmed**: what the mouth itself does at the eggs; a turn in the wild (all footage is captive).

**Chosen, not observed**: always turning through the front; the waits; the rate of the fins; the drift; two visits to
the eggs in each cycle.

**Stylized**: the eye enlarged, the clear pectoral fin opaque, the threads shorter, the fish from the front thicker than
in life; the leaf seen flat, as high as the fish, the eggs fewer and larger; koi grayer and black lighter, to show on
any page.
