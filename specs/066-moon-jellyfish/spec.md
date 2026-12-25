# Feature Specification: Moon jellyfish spinner

**Feature Branch**: `066-moon-jellyfish` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| English name / Japanese name | Moon jellyfish / ミズクラゲ                                                             |
| Scientific name              | _Aurelia aurita_                                                                        |
| Classification               | Scyphozoa, Semaeostomeae, Ulmaridae                                                     |
| Distribution                 | Coastal waters; the most common large jellyfish of the North Sea                        |
| Why chosen                   | The jellyfish of aquariums all over the world, and the first of the group `jellyfishes` |

The ミズクラゲ of Japan is now counted as _Aurelia coerulea_. The species of the genus cannot be told apart by their looks, so
the Japanese name is kept. The sources below are about _A. aurita_ unless they say otherwise.

What makes this species distinctive:

- **It pulses**: the bell contracts, springs back by its own elasticity, and pauses.
- **Four horseshoe-shaped gonads** show through the transparent bell.
- **A fringe of short, fine tentacles** and four frilled oral arms, instead of long stinging tentacles.

## Behavior options (`behavior`)

| ID      | Name  | Description                                                                                                           | Default |
| ------- | ----- | --------------------------------------------------------------------------------------------------------------------- | ------- |
| `pulse` | Pulse | The bell contracts quickly, its soft margin bends in after it, it recoils more slowly and pauses                      | ✔       |
| `turn`  | Turn  | The margin on the inside of the turn contracts first, the opposite one follows, and the bell rotates to a new heading |         |

## Morph options (`morph`)

Not breeds: colorings that occur in nature. Only colors differ.

| ID          | Name      | Appearance                                                                  | Default |
| ----------- | --------- | --------------------------------------------------------------------------- | ------- |
| `normal`    | Normal    | Violet gonads and oral arms; the colorless bell drawn in a pale bluish gray | ✔       |
| `colorless` | Colorless | No color anywhere                                                           |         |
| `red`       | Red       | Red gonads, and a bell with a tint of the same                              |         |
| `blue`      | Blue      | Blue gonads, and a bell with a tint of the same                             |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a moon jellyfish that swims (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a jellyfish is recognized, and by its four rings the
   moon jellyfish.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the bell contracts, **Then** the outline and the line along its edge show it.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** any morph, **When** `turn` is chosen, **Then** the bell leans from one side to the other, one pulse for each turn.

### Edge Cases

- **Small sizes (16–24 px)**: The dome, the arms and the change of width have to be left. The fringe and the gaps of the rings may be lost.
- **Reduced motion**: `pulse` rests with the bell wide open and upright, `turn` with the bell open and leaning to the right.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Seen from the side and a little from above, with the bell on top. At rest the bell MUST be a flat dome, clearly wider
  than high.
- **FR-002**: Four gonads MUST show through the crown as rings, two by two, each a horseshoe with its gap towards the middle.
- **FR-003**: Four tapering oral arms with frilled edges MUST hang from the middle of the bell. They MUST stay joined to it.
- **FR-004**: Short tentacles MUST line the whole margin in one even fringe, much shorter than the arms.
- **FR-005**: The edge of the bell MUST have shallow lobes.
- **FR-006**: `pulse` MUST run in this order: the crown contracts while the margin still stands out like a brim; the margin bends in
  under it; the bell recoils, more slowly than it contracted; it pauses. Both sides MUST move alike, and the animal MUST rise with
  the contraction.
- **FR-007**: In `turn` the margin on the inside MUST contract first and open last. The bell MUST tip back a little, then turn, for
  the most part while it contracts, and move the way it pointed when the pulse began. The next pulse MUST turn it back.
- **FR-008**: These MUST NOT be drawn: long trailing tentacles, a face or eyes, more than four oral arms, and a somersault.
- **FR-009**: Normal MUST have violet rings and oral arms and a bell in a pale bluish gray, red and blue MUST have rings and bell of that color, and
  colorless MUST be gray and white. The rings MUST stand out from the bell in every morph.
- **FR-010**: In mono the animal MUST be ink, with the four rings and a line along the edge of the bell in paper.
- **FR-011**: One cycle MUST be 2–6 seconds, without a jump at the seam and without leaving the frame.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "jellyfish", not "octopus" or "mushroom".

## Sources

Opened on 2026-12-26. The passages were read in the source itself.

- [Costello et al. 2024](https://doi.org/10.1088/1748-3190/ad1db8), "Turning kinematics of the scyphomedusa _Aurelia aurita_",
  _Bioinspiration & Biomimetics_ ([full text](https://par.nsf.gov/servlets/purl/10502582)): the inside margin first and slower to relax,
  a short rotation the other way, a nearly straight path of the center within a pulse; turns of up to 60°, frequent in the wild.
- [Costello et al. 2021](https://doi.org/10.1146/annurev-marine-031120-091442), "The Hydrodynamics of Jellyfish Swimming", _Annual Review of Marine Science_ ([full text](https://par.nsf.gov/servlets/purl/10187119)), with _Aurelia_ as the example: contraction, bending of the margin, relaxation, pause.
- [Villanueva et al. 2014](https://doi.org/10.1371/journal.pone.0098310), "Flexible Margin Kinematics and Vortex Formation of
  _Aurelia aurita_ and Robojelly", _PLoS ONE_: the margin lags behind the bell like a flap; elastic energy drives
  the relaxation.
- [von Montfort et al. 2023](https://doi.org/10.1038/s41598-023-34927-w), "Ontogenetic transitions, biomechanical trade-offs and
  macroevolution of scyphozoan medusae swimming patterns", _Scientific Reports_, on many species: contraction is usually faster
  than relaxation.
- [Zooplankton and Micronekton of the North Sea](https://ns-zooplankton.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=131594)
  (Naturalis, after Russell 1970): eight shallow lobes, short tentacles, four horseshoe-shaped gonads, four unbranched arms as long
  as the radius; some animals colorless throughout, gonads red through magenta to blue, in some the whole umbrella like them.
- [MarLIN](https://www.marlin.ac.uk/species/detail/2089): umbrella colorless; canals, oral arms and gonads typically mauve, violet,
  reddish, pink or yellowish; a fringe of short tentacles.
- Footage: [GEOMAR aquarium, Kiel](https://commons.wikimedia.org/wiki/File:Fortbewegung_einer_Ohrenqualle.webm): one _A. aurita_ from
  the side, four contractions about 1.5 s apart, each about 0.3 s long.
- Footage: [Monterey Bay Aquarium](https://commons.wikimedia.org/wiki/File:Aurelia_aurita-Moon_jellyfish.ogv): two animals from the
  side with the crown down; the margin flares, tucks in and rolls out last. The species is the uploader's; it may be a relative.

**What could not be confirmed**:

- The pace: 3 seconds a pulse are slower than the clip, and the contraction is lengthened with it.
- That turns alternate from left to right: the loop needs the way back.
- How the oral arms and the tentacles swing: drawn as trailing behind the bell.
- The slow sinking at the end of a pulse: the loop needs it.
- The bluish gray of the bell in `normal`: a colorless bell would not show on a page.
- That the animals of Japan are _A. coerulea_ and that the species look alike: from encyclopedias only.
