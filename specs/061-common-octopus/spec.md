# Feature Specification: Common octopus spinner

**Feature Branch**: `061-common-octopus` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| English name / Japanese name | Common octopus / チチュウカイマダコ                                                        |
| Scientific name              | _Octopus vulgaris_                                                                         |
| Classification               | Cephalopoda, Octopoda, Octopodidae                                                         |
| Distribution                 | Mediterranean and eastern Atlantic, in shallow water on rock and gravel                    |
| Why chosen                   | The octopus most people picture and the one studied most; the first mollusk of the library |

The マダコ of Japan was long counted as this species and is now _Octopus sinensis_; hence the Japanese name.

What makes this species distinctive (what the motion and the shape take in):

- **Jets backward**: water squeezed out of the mantle through the funnel drives it mantle first, the arms trailing.
- **Hides in plain sight**: still on the bottom, it takes on the pattern of things near it and raises papillae of its skin.
- **Eight suckered arms** joined by a web, a round finless mantle, and raised eyes with a level bar as pupil.

## Behavior options (`behavior`)

| ID           | Name       | Description                                                                                                           | Default |
| ------------ | ---------- | --------------------------------------------------------------------------------------------------------------------- | ------- |
| `jet`        | Jet        | The mantle squeezes water out through the funnel and shoots forward; the arms close behind it, stream, and open again | ✔       |
| `camouflage` | Camouflage | On the bottom, it sinks onto its arms and turns the color and pattern of the ground, then goes back                   |         |

## Morph options (`morph`)

Not breeds: color states that one animal passes through. Only colors differ.

| ID       | Name   | Appearance                    | Default |
| -------- | ------ | ----------------------------- | ------- |
| `normal` | Normal | Red-brown with pale spots     | ✔       |
| `pale`   | Pale   | Light gray-brown, almost even |         |
| `dark`   | Dark   | Deep dark red, almost even    |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an octopus that jets (Priority: P1)

A person sees an octopus shoot through the water, round mantle first, its eight arms closing and opening behind it.

**Why this priority**: Eight arms are what everybody knows an octopus by, and jetting is how it swims.

**Independent Test**: Watch one cycle and confirm that the arms never come off the head and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle passes, **Then** the octopus shoots off, glides and gathers for the next jet.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the octopus hides, **Then** its outline and its marks show it, not color alone.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Independent Test**: Go through the options and confirm that the two behaviors and the three colors can be told apart.

**Acceptance Scenarios**:

1. **Given** any morph, **When** `camouflage` is chosen, **Then** the animal starts and ends in its own color.

### Edge Cases

- **Small sizes (16–24 px)**: The round mantle, the eye and the fan of arms have to be left. Suckers and spots may be lost.
- **Reduced motion**: `jet` rests with the mantle full and the arms open; `camouflage` sits on the bottom in its own color.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Seen from the side. Jetting, the mantle MUST lead to the upper right with all arms behind the head; hiding,
  the animal MUST sit on the bottom on its arms.
- **FR-002**: There MUST be exactly eight arms, tapering, four of them on the far side in a darker tone. They MUST stay
  joined to the head at every moment.
- **FR-003**: The near arms MUST have suckers along the side that faces the other arms, and the ground when they lie on it.
- **FR-004**: The eye MUST be large and sit above the roots of the arms. Its pupil MUST be a bar that stays level whatever
  the tilt of the body.
- **FR-005**: The mantle MUST be round and without fins, with the funnel, a tapering tube, coming out from under it below the head.
- **FR-006**: `jet` MUST run in this order: full mantle with open arms; squeeze, surge forward, and water leaving the funnel
  only then; arms closing from the root to the tip; streaming with a wave running down them and their tips apart; slower
  opening while the mantle refills.
- **FR-007**: In `camouflage` the skin MUST take the color of the ground, dark patches MUST replace the pale spots (never both
  at once), papillae MUST rise over the outline, the pupil MUST narrow and head and mantle MUST sink. This MUST hold for a
  while and then go back. The arms MUST stay where they lie; only the tips of three curl.
- **FR-008**: These MUST NOT be drawn: fins, two longer tentacles, a mouth on the face, ink, and a change of color in `jet`.
- **FR-009**: Normal MUST be red-brown, pale clearly lighter and grayer, dark a deeper red.
- **FR-010**: In mono the animal MUST be ink, with the eye, the suckers and the marks of the mantle cut out, and the ground a thin
  line.
- **FR-011**: One cycle MUST be 2–6 seconds, without a jump at the seam and without leaving the frame.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "octopus", not "squid" or "jellyfish".

## Assumptions

- The view follows the animal; short lines in the water pass it.

## Sources

Opened on 2026-12-26. The passages were read in the source itself.

- [Amodio et al. 2021](https://doi.org/10.1002/ece3.7328), "Bipedal locomotion in _Octopus vulgaris_: A complementary
  observation and some preliminary considerations", _Ecology and Evolution_: a funnel for the fast ejection of water from the
  mantle; backward swimming by jets; one still on the bottom with white spots, arm bars and long papillae; one with dark,
  smooth skin.
- [Josef et al. 2012](https://doi.org/10.1371/journal.pone.0037579), "Camouflaging in a Complex Environment—Octopuses Use
  Specific Features of Their Surroundings for Background Matching", _PLoS ONE_: _O. vulgaris_ that did not move matched
  features of nearby objects, not the whole view.
- [Casalini et al. 2023](https://doi.org/10.3390/ani13111862), "Effects of Environmental Enrichment on the Behavior of
  _Octopus vulgaris_ in a Recirculating Aquaculture System", _Animals_: lists uniform light gray (as camouflage), uniform
  reddish-brown and brownish-red among the patterns that intact animals showed.
- [Hanke & Kelber 2020](https://doi.org/10.3389/fphys.2019.01637), "The Eye of the Common Octopus (_Octopus vulgaris_)",
  _Frontiers in Physiology_: a horizontal slit pupil in bright light; it may narrow to camouflage the eye.
- [Scientific American 2013](https://www.scientificamerican.com/blog/octopus-chronicles/new-views-into-the-octopuse28099s-bizarre-moves/),
  on a study of six _O. vulgaris_: jetting with the arms trailing, and a rarer mode, mantle first, in which the opened arms close.
- [Huffard 2006](https://doi.org/10.1242/jeb.02435), "Locomotion by _Abdopus aculeatus_ (Cephalopoda: Octopodidae): walking
  the line between primary and secondary defenses", _Journal of Experimental Biology_, on a relative: funnel pointed away from
  the end of the mantle, arms held together, and "medusoid" jetting with arms that open and close like an umbrella.
- [Li et al. 2021](https://doi.org/10.1080/23802359.2021.1944360), "Sequence and phylogenetic analysis of the mitochondrial
  genome for the East Asian common octopus, _Octopus sinensis_ (Octopodidae: Octopoda)", _Mitochondrial DNA Part B_:
  _O. sinensis_ was earlier counted as _O. vulgaris_.
- Footage: [Zoo Basel](https://commons.wikimedia.org/wiki/File:Octopus_vulgaris_-_5919.ogg), from the side: one animal
  lifts off mantle first, and its arms fall into a bundle within about a second.

**What could not be confirmed**:

- That the arms open between two jets while it only jets: jet and opening arms are drawn as one motion; the clip shows one jet.
- The time between two jets, the closing from root to tip in every jet, and the wave in the streaming arms.
- The order and the time of the changes while it hides, and that it sinks and curls the tips of its arms with them.
- The exact colors: the palettes follow the names of the patterns.
