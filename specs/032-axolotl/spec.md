# Feature Specification: Axolotl spinner

**Feature Branch**: `032-axolotl` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ウーパールーパーを追加してください。" (Add the axolotl.) The owner chose the view from the front out of
two drawn alternatives (from the front / from above).

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Axolotl / ウーパールーパー (trade name; the name of the species is メキシコサンショウウオ)                                                  |
| Scientific name              | _Ambystoma mexicanum_                                                                                                                       |
| Classification               | Amphibia, Urodela, Ambystomatidae                                                                                                           |
| Distribution                 | The lakes and canals of Xochimilco, Mexico. Kept in aquariums all over the world                                                            |
| Why chosen                   | One of the best known pet amphibians in Japan, with a face and feathery gills that everybody recognizes. The first amphibian of the library |

What makes this species distinctive (what the motion and the shape take in):

- **External gills for life**: it is paedomorphic. Adults keep the external gills, the gill slits and the tail fin
  of a larva, and have no eyelids. Three feathery gills stand on each side, from behind the head.
- **Flicks its gills**: it moves them from time to time, for respiration.
- **Feeds by suction**: it opens its mouth and expands the space inside from front to back, and water flows in.
- **Rests on the bottom**: it spends much of its time motionless on the bottom, where it is seen through the glass.

The closest spinner in outline is the frilled lizard ([012](../012-frilled-lizard/spec.md)), whose frill also spreads
around the head. The frilled lizard is seen from the side and spreads one closed ruff; the axolotl is seen from the
front, and six separate, feathery gills are spread at rest and fold away for a moment.

## Behavior options (`behavior`)

| ID             | Name            | Description                                                                                                                                                        | Default |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `gill-flick`   | Gill flick      | Resting on the bottom, it sweeps all six gills back together, quickly, and spreads them again slowly. Twice per cycle, at uneven intervals, with a rest in between | ✔       |
| `suction-feed` | Suction feeding | The mouth opens wide, the throat drops, the mouth closes, and the throat rises again. The gills stay spread                                                        |         |

It does not blink in any behavior (it has no eyelids).

## Morph options (`morph`)

The leucistic form is the default: it is the one people in Japan mean by ウーパールーパー. Only colors and pattern
differ.

| ID              | Name          | Appearance                                                             | Default |
| --------------- | ------------- | ---------------------------------------------------------------------- | ------- |
| `leucistic`     | Leucistic     | Pale pink body, red gills, dark eyes with a thin shiny iris            | ✔       |
| `wild`          | Wild type     | Olive with dark speckles, dull red gills, dark eyes with a golden iris |         |
| `golden-albino` | Golden albino | Yellow body, pink-red gills, red eyes with a thin shiny iris           |         |
| `melanoid`      | Melanoid      | Dark gray, without a shiny iris                                        |         |
| `copper`        | Copper        | Copper brown with brown speckles, dark eyes with a shiny iris          |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an axolotl by its gills (Priority: P1)

A person looking at the spinner sees a wide, smiling face from the front, with three feathery gills on each side. The
gills sweep back and slowly spread again. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The gills are what everybody knows the species by, and flicking them is what it does while it
seems to do nothing.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the six gills fold together twice, quickly,
and spread slowly, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** three gills are spread on each side of the head.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** all six gills fold back together and take
   several times longer to spread than to fold.
3. **Given** a spinner on screen, **When** it is watched for any length of time, **Then** the eyes never close.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the head, the gills and the feet are one silhouette with the eyes, the mouth and the fold of the throat cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the head and the six gills can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the gills differ in color from the head.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands
   out on both.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (gill flick / suction feeding) and one of five morphs. With nothing specified, it is the
leucistic form flicking its gills.

**Why this priority**: Keepers want to pick the color of their own animal.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "suction feeding" behavior, **When** one cycle is watched, **Then** the mouth opens wide, the throat
   drops, the mouth closes before the throat has risen again, and the gills do not fold.
2. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the filaments, the toes and the iris blur together. The wide head with rays on both
  sides, and the rays folding away, must remain.
- With reduced motion (prefers-reduced-motion) it stops with the gills spread and the mouth closed, in both behaviors.
- The melanoid is a dark gray, not black, and the leucistic form is pink, not white, so that neither disappears on a
  background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the axolotl from the front, resting on its forelimbs. The hind limbs and the tail
  are hidden behind the body and are not drawn.
- **FR-002**: There MUST be three gills on each side, each a stalk with fine filaments on both sides. They MUST come
  from behind the head, drawn behind it, and MUST NOT stand on the crown.
- **FR-003**: The head MUST be broad and flat, wider than the trunk, with small eyes far apart. Eyelids MUST NOT be
  drawn, and it MUST NOT blink.
- **FR-004**: Each forefoot MUST have four toes.
- **FR-005**: In "gill flick" all six gills MUST move together, fold back in about a quarter of a second, and take more
  than one second to spread. Seen from the front, the top pair MUST swing more upright and stay almost as long, and the lower a gill is, the shorter it MUST get. There MUST be a rest between two flicks.
- **FR-006**: The gills MUST NOT flick continuously or faster than once in 1.1 seconds.
- **FR-007**: In "suction feeding" the mouth MUST open wide, the throat MUST drop while the mouth is open, the throat MUST be lowest after the mouth has started to close, and the mouth MUST be closed before the throat is back at rest. The inside of the mouth MUST be hidden while it is closed.
- **FR-008**: The following MUST NOT be drawn: prey, teeth, a tongue, bubbles, eyelids, more or fewer than six gills.
- **FR-009**: Mono MUST draw the body and the gills in the ink color, and the eyes, the mouth, the lips and the fold of
  the throat in the paper color. The speckles of the wild type and the copper MUST be cut out too.
- **FR-010**: Morphs without speckles MUST NOT show any, in mono either. Only the melanoid MUST be without a shiny iris.
- **FR-011**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Axolotl spinner**: one of the "spinners" of the spinner core. Its species ID is `axolotl`, its group `amphibians`.
- **Palette**: body, gills, speckles, eye, iris, line (lips and fold of the throat), inside of the mouth.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains two flicks of all six gills and two rests.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- Two flicks in five seconds (24 per minute) is faster than every measured rate (about 0.3 to 9.5 beats per minute) and within what the footage shows (1.1 to 6 seconds apart). A loading indicator that rests for a minute would look stopped.
- The suction is slowed: the real one takes a fraction of a second.
- The colors are representative colors for the design. White albinos, axanthic animals and combinations are out of scope.

## Sources

- Gills "periodically flicked", for respiration; lying motionless on the floor of the tank: Loh, R. (2015), World Small
  Animal Veterinary Association Congress, [vin.com](https://www.vin.com/doc/?id=7259254) (read)
- The number of gill beats per minute in ten albino paedomorphs at 20 °C: Griffiths, H. I. & Thomas, D. H. (1992),
  _Herpetological Journal_ 2, 1–4,
  [thebhs.org](https://www.thebhs.org/publications/the-herpetological-journal/volume-2-number-1-january-1992/1261-01-aquatic-oxygen-conformity-in-the-mexican-axolotl-ambystoma-mexicanum)
  (read; the rates are from the figure)
- All six gills sweeping back in about 0.2–0.25 s (the top pair swings upright and stays long, the middle pair is seen much shorter, the lowest almost disappears) and spreading in about 1–1.4 s, 1.1 to 6 s apart: a video of one captive
  juvenile seen from the front,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Axolote_leucisitico_juvenil_Ambystoma_Mexicanum_con_branquias_rojas_y_carnosas.webm)
  (footage)
- Paedomorphosis: adults with external gills, gill slits, a tail fin and labial lobes and without eyelids; suction feeding
  by an expansion wave from front to back that makes water flow into the mouth: "The impact of size and ontogeny on
  suction feeding kinematics in the axolotl (_Ambystoma mexicanum_)" (2025), _Biology Open_,
  [doi:10.1242/bio.061860](https://doi.org/10.1242/bio.061860) (read)
- Living on the bottom: [San Diego Zoo Wildlife Alliance Library, behavior](https://ielc.libguides.com/sdzg/factsheets/axolotl/behavior)
  (read); a large head with wide-set eyes: [the same, characteristics](https://ielc.libguides.com/sdzg/factsheets/axolotl/characteristics) (read). That the eyes are small is seen in the footage
- Four toes on the forefeet and five on the hind feet: [Blue Planet Aquarium](https://www.blueplanetaquarium.com/blog/closer-look-axolotl-anatomy/) (read)
- The wild type olive-green with iridophores; the white (leucistic) form with pigment cells only in the iris; the melanoid
  with many melanophores and no iridophores: "Leukocyte Tyrosine Kinase (Ltk) Is the Mendelian Determinant of the Axolotl
  Melanoid Color Variant" (2023), _Genes_, [doi:10.3390/genes14040904](https://doi.org/10.3390/genes14040904) (read)
- The albino, which has no melanin: [doi:10.1038/s41598-017-00059-1](https://doi.org/10.1038/s41598-017-00059-1) (read); on a
  wild-type ground it "is yellow with reddish eyes and gills", the "golden albino": [Ambystoma Genetic Stock Center](https://ambystoma.uky.edu/education1/mutants-and-strains?id=10) (read)
- The shiny ring around the pupil, which only melanoids lack; white axolotls with black eyes being called leucistic, not
  albino: [axolotl.org](https://www.axolotl.org/genetics.htm) (read)
- Copper: copper-colored body, brownish melanophores and iridescent iridophores, known from the pet trade: "Tyrp1 is the
  mendelian determinant of the Axolotl (_Ambystoma mexicanum_) copper mutant" (2024), _Scientific Reports_,
  [doi:10.1038/s41598-024-73283-1](https://doi.org/10.1038/s41598-024-73283-1) (read)

What could not be confirmed:

- **The direction, the order and the speed of a gill flick** rest on the video of one animal, whose file does not say
  whether it runs in real time. No text that describes them was found.
- **That there are three gills on each side** was read in an excerpt only, and is seen in the footage.

- **How the suction looks from the front** is a stylization: the paper measured it from other sides.
- **The place and the number of the speckles** are a stylization.
