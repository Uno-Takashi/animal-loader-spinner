# Feature Specification: Pacific cleaner shrimp spinner

**Feature Branch**: `120-cleaner-shrimp` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------- |
| English name / Japanese name | Pacific cleaner shrimp / アカシマシラヒゲエビ                                   |
| Scientific name              | _Lysmata amboinensis_                                                           |
| Classification               | Malacostraca, Decapoda, Caridea, Lysmatidae                                     |
| Distribution                 | Red Sea and Indo-West Pacific, from Kenya to Japan, French Polynesia and Hawaii |
| Why chosen                   | A cleaner shrimp known from reefs and aquariums worldwide                       |

What makes this species distinctive:

- **A white stripe between two red bands** along the back of an amber body.
- **Long white antennae**, two pairs, the front one split.
- **White-tipped mouthparts** (the third maxillipeds) that hang in front of the legs.
- **A red tail fan with white spots.** Its Atlantic sister, _L. grabhami_, has a white line there, and a stripe to the end of the tail.
- **It cleans fish**, among them predators such as moray eels, to which it signals first.

## Behavior options (`behavior`)

| ID       | Name           | Description                                                                        | Default |
| -------- | -------------- | ---------------------------------------------------------------------------------- | ------- |
| `signal` | Signal to fish | On a rock, the whiskers wave, the white mouthparts rock, the body leans to and fro | ✔       |
| `clean`  | Clean a fish   | On a moray eel, the small claws pick in turn and go to the mouth                   |         |

## Morph options (`morph`)

| ID       | Name   | Appearance    | Default |
| -------- | ------ | ------------- | ------- |
| `normal` | Normal | The wild type | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as the cleaner shrimp that calls fish (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a red shrimp with a white stripe waves long whiskers.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** it stands on the eel, **Then** shrimp and fish are told apart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, also at rest.

### Edge Cases

- **Small sizes (16–24 px)**: body and star of whiskers are still seen; claws and spots may be lost.
- **Reduced motion**: `signal` upright, the whiskers spread; `clean` with a claw and an antenna on the fish, the other claw at the mouth.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The animal MUST be seen from the side and a little from above, the far eye looking over the back, the head to the right and high, the abdomen bending down toward the tail; in `signal` on a rock.
- **FR-002**: Along the back a white stripe MUST run between two red bands from inside the head to the end of the sixth segment, and
  end in a short white crossbar. The body below MUST be amber.
- **FR-003**: The tail fan MUST be red, its middle blade white along the middle, the others with two white spots, near root and end.
- **FR-004**: Six white whiskers MUST stand out like a star over more than 150°, each longer than a third of the body: four from the tip of
  the head, two longer ones from below the eyes.
- **FR-005**: Of five pairs of amber legs three MUST stand. The first two are held in front: the first ends in small claws, the second is
  folded. Two mouthparts MUST hang before them, amber to the bend and white beyond. Five swimmerets MUST show under the abdomen.
- **FR-006**: In `signal` each whisker MUST swing by over 20° once in a cycle, in turn from the front one to the back one, its tip later
  than its root.
- **FR-007**: In `signal` the body MUST lean to and fro, and the two white mouthparts MUST rock together, faster than the body.
- **FR-008**: The six feet MUST stay where they stand, on the rock and on the fish, while the body moves.
- **FR-009**: In `clean` the fish MUST be a spotted moray eel, longer than the shrimp, that reaches out of a hole in the rock, with a gill
  opening behind the corner of its mouth. It opens the mouth slowly, red inside, and closes it again.
- **FR-010**: In `clean` the two claws MUST pick at the skin of the fish and go to the mouth, in turn: one picks while the other is at the
  mouth. The near claw MUST be seen there, in front of the mouthparts.
- **FR-011**: In `clean` one antenna MUST come down onto the fish once a cycle, clear of its eye; the other whiskers wave above it.
- **FR-012**: In mono stripe and eye MUST be paper inside an ink head and body, the whiskers ink, the fish paper in an ink outline. Paper
  lines MUST part mouthparts and near claw from what lies behind, not from their own bases.
- **FR-013**: A rim in a middle tone MUST hold white parts on white and dark pages.
- **FR-014**: MUST NOT be drawn: large claws, a curled-up tail, a stripe that runs on through the tail fan.
- **FR-015**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "cleaner shrimp", or "shrimp with white whiskers", within a second.

## Sources

Opened on 2026-12-28.

- [Caves, Davis & Johnsen 2024](https://doi.org/10.1242/jeb.248064), _J. Exp. Biol._ 227: jeb248064: this species uses its "white antennae
  to signal to client fish"; several _Lysmata_ advertise "by both rocking their white legs and waving their white antennae".
- [Caves, Chen & Johnsen 2019](https://doi.org/10.1098/rsbl.2019.0534), _Biol. Lett._ 15: 20190534, abstract: it removes parasites and dead
  skin, and rocks its legs almost only toward predatory fish, some of which kill cleaners.
- [Aquarium of the Pacific](https://www.aquariumofpacific.org/onlinelearningcenter/species/pacific_cleaner_shrimp): "a rocking dance from
  side to side as the fish approach" says that the station is open; it "feeds on parasites and dead tissue from fish"; split
  antennae, white maxillipeds, swimmerets.
- [Gdynia Aquarium](https://akwarium.gdynia.pl/en/pacific-cleaner-shrimp/): range; five pairs of walking legs, the first with pincers used
  for food; often found with moray eels; it touches a predator with its antennae first; it gets a meal, the fish loses its parasites.
- [Jose et al. 2020](https://tb.plazi.org/GgServer/xml/038C87E8DF23FFD030C5FBB5F27EFA1A) and [Pachelle et al.
  2020](https://tb.plazi.org/GgServer/xml/03BC87E6FF93FF97C8D7FC01E7E0FC54), treatments: stripe interrupted at the end of the sixth
  segment, with a white band across; telson white from its first third; two white spots on the uropod, in _L. grabhami_ a line; claws on the
  first two pairs of legs; only the last two segments of the maxilliped white.
- Not about this species: the "rocking dance" of [Becker, Curtis & Grutter 2005](https://doi.org/10.1016/j.cub.2005.02.067), _Curr. Biol._
  15: 760–764, is that of a _Urocaridella_.
- Footage: wild shrimps on a yellow-edged moray off Bali, [in its open
  mouth](https://www.underseaproductions.com/stock-footage/white-banded-cleaner-shrimp-lysmata-amboinensis-cleaning-being-cleaned-close-hd-video-29737/)
  and [at its gill
  opening](https://www.underseaproductions.com/stock-footage/white-banded-cleaner-shrimp-lysmata-amboinensis-cleaning-being-cleaned-cleaning-station-close-hd-video-29759/):
  one whisker sweeps round in under a second, the others stand still; [in an
  aquarium](https://commons.wikimedia.org/wiki/File:Pacific_cleaner_shrimp_and_leopard_moray_eel.webm), one feels a moray with its antennae
  and climbs onto its head; [in
  Fiji](https://www.underseaproductions.com/stock-footage/white-banded-cleaner-shrimp-lysmata-amboinensis-cleaning-being-cleaned-selfie-video-607/),
  on the hand of a diver, the two mouthparts hang side by side and swing together.
- Photograph: [from the side](https://commons.wikimedia.org/wiki/File:Lysmata_amboinensis_Umitamago.jpg), 3116 × 2337 px: the body is more
  than five times as long as it is deep; three legs of a side stand, the others are held forward.

**What could not be confirmed**:

- How far and how fast body and mouthparts rock: of the 2019 paper only the abstract was read, no film shows the whole dance.
- That the "legs" that rock are the mouthparts: they are the only white limbs, and swing in the film from Fiji.
- That the claws work in turn, and their pace: in none of the clips can one be followed from the skin to the mouth.

**Stylized**: seen from the side, the rocking is a leaning forward and back; the whiskers are shorter, have a blue-gray rim, and wave slowly,
in a fixed order and all the time, where in life one at a time whips round and rests; the body is deeper, eye and head larger; the shrimp is
large for the eel, which is no single species; the second legs have no claws, and the far one is left out.
