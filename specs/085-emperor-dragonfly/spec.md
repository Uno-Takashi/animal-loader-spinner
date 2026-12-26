# Feature Specification: Emperor dragonfly spinner

**Feature Branch**: `085-emperor-dragonfly` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| English name / Japanese name | Emperor dragonfly, blue emperor / コウテイギンヤンマ                                |
| Scientific name              | _Anax imperator_                                                                    |
| Classification               | Insecta, Odonata, Aeshnidae                                                         |
| Distribution                 | Africa, most of Europe, the Arabian Peninsula, southwestern and central Asia, India |
| Why chosen                   | Dragonflies are known everywhere, and this large blue one over three continents     |

What makes this species distinctive:

- **It patrols.** The male flies back and forth along one path over the water and chases rivals off it.
- **It hardly ever settles**, and then hangs vertically, its four wings spread flat.
- **Apple-green thorax, sky-blue abdomen with a dark line along it** in the male; the female is green, with a broad brown band.

## Behavior options (`behavior`)

| ID       | Name          | Description                                                                                       | Default |
| -------- | ------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `patrol` | Patrol flight | Hovers, darts across the frame, hovers, turns around, and darts back                              | ✔       |
| `groom`  | Grooming      | Hangs on a stem; one foreleg after the other wipes the eye of its side while the head tilts to it |         |

## Morph options (`morph`)

The two sexes of the wild insect, not breeds. They differ in color and in the width of the band.

| ID       | Name   | Appearance                                                             | Default |
| -------- | ------ | ---------------------------------------------------------------------- | ------- |
| `male`   | Male   | Green thorax, blue abdomen with a narrow dark band, blue eyes          | ✔       |
| `female` | Female | Green thorax, bluish-green abdomen with a broad brown band, green eyes |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a dragonfly on patrol (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a dragonfly is recognized, and one sees that it stops in the air,
   shoots off, and comes back the same way.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** a wing lies over a leg or the stem, **Then** four separate wings are still seen.

### User Story 3 - Choose a behavior and a sex (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `groom`, **When** the foreleg lifts, **Then** one sees that it cleans its eye, and that the other legs hold on.

### Edge Cases

- **Small sizes (16–24 px)**: The cross of four wings and a stick, and its flight from side to side, have to be left. Veins, legs and the pattern may be
  lost.
- **Reduced motion**: `patrol` rests in the middle of the frame, flying to the upper right; `groom` rests hanging, all feet on the stem.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The insect MUST be seen from above, both sides alike, over more than half of the width of the frame.
- **FR-002**: It MUST have four long, narrow, see-through wings, the hind pair broader than the fore pair, each with a yellow front edge and a dark mark
  (pterostigma) near the tip.
- **FR-003**: The abdomen MUST be a slender stick, longer than head and thorax together, and end in two claspers.
- **FR-004**: Two large eyes MUST meet along the midline, neither over the other, and make the head wider than the face between them.
- **FR-005**: The thorax MUST be green. The male's abdomen and eyes MUST be blue and its band dark and narrow; the female's abdomen and eyes MUST be
  green, and her band brown and over half as wide as the abdomen. The band MUST be continuous, with a tooth on every segment.
- **FR-006**: In `patrol` it MUST hover, dart forward to one side, hover, turn around past "head up", and dart back; the second half
  mirrors the first.
- **FR-007**: In a turn the abdomen MUST trail behind the body, its end last.
- **FR-008**: In flight the wings MUST beat all the time, the hind pair opposite to the fore pair, slowed enough not to flicker.
- **FR-009**: In `groom` it MUST hang head up on a stem behind it, on six legs, the wings spread flat and not beating.
- **FR-010**: In `groom` the right foreleg MUST wipe the right eye from back to front, three times, while the head tilts to it; then the left one
  the left eye. The other foreleg holds on, and a leg never comes apart or off the thorax. The wiping leg MUST keep clear
  of the pupil.
- **FR-011**: In mono the band, the eyes and the lines on the thorax MUST be paper and the pupils ink; the wings MUST stay see-through in a solid
  outline.
- **FR-012**: These MUST NOT be drawn: wings folded over or along the back (damselflies), feelers as long as the head, legs that hang down in
  flight, a head that turns to look around while perched, a pair in a mating wheel, and a rival or a prey that is caught.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "dragonfly" within a second.

## Sources

Opened on 2026-12-26.

- [OdonataMAP, Biodiversity and Development Institute](https://thebdi.org/2020/01/30/blue-emperor-anax-imperator/), on this species in South Africa:
  "At water, males tend to pick a general flight path that they follow back and forth, deviating only to chase down prey or a rival male." Most of its time on
  the wing; "When at rest, all _Anax_ species hang vertically." Male: apple-green thorax, blue eyes, blue abdomen; female: dark brown and pale
  bluish-green abdomen, green eyes.
- [British Dragonfly Society](https://british-dragonflies.org.uk/species/emperor-dragonfly/): males very territorial, rarely settles, eats in
  flight; dark line along the abdomen, bright yellow costa, green or blue eyes, length 78 mm; the abdomen droops in flight.
- [First Nature](https://www.first-nature.com/insects/o-anax-imperator.php): males patrol the edge of the water and chase intruders off.
- [Miller 1995](https://natuurtijdschriften.nl/pub/592129/OJIOS1995024003004.pdf), "Visually controlled head movements in perched anisopteran dragonflies",
  _Odonatologica_ 24: 301–310: no head movement except with grooming or feeding was seen in _A. imperator_, "examined while perched
  vertically".
- [Functional morphology of cleaning devices in _Ischnura elegans_](https://doi.org/10.3762/bjnano.15.102), _Beilstein Journal of Nanotechnology_ 2024,
  on a damselfly: the right foreleg is raised and scrapes the right eye with the tibia, the left one the left eye; the head is rotated to clean the antennae.
- [Insects of Britain and Ireland](https://www.delta-intkey.com/britin/odo/www/imperato.htm): wings spread more or less horizontally at rest; wingspan
  106 mm.
- [German Wikipedia, Große Königslibelle](https://de.wikipedia.org/wiki/Gro%C3%9Fe_K%C3%B6nigslibelle): the male's black band has a tooth on every
  segment; the female's is brown and broad.
- [Bomphrey et al. 2016](https://doi.org/10.1098/rstb.2015.0389), _Philosophical Transactions B_: hovering, high top speeds and extreme maneuverability
  are signature behaviors of the order.
- Photographs: [a perched male](https://commons.wikimedia.org/wiki/File:Anax_imperator_qtl2.jpg) from above, on a twig (Tenerife);
  [a perched female](<https://commons.wikimedia.org/wiki/File:Emperor_dragonfly_(Anax_imperator)_female_(cropped).JPG>) (Oxfordshire);
  [a male in flight](<https://commons.wikimedia.org/wiki/File:Emperor_dragonfly_(Anax_imperator)_male_in_flight_Malta.jpg>), from the side, legs folded.
- Names: Japanese and Korean from the descriptions of this photograph on Commons, Chinese from Wikipedia, the others from
  [iNaturalist](https://www.inaturalist.org/taxa/94043).

**What could not be confirmed**:

- That this species hovers between the stretches of its patrol: read only for the order. No film of a patrol was found; the clips on
  Commons show females laying eggs.
- The rhythm of the patrol, the turn on a short path, and the abdomen that trails in it are by eye. The path is much longer in nature.
- Females are not known to patrol: with `female` the option shows her flight only.
- That it wipes its eyes, and with which leg: from the damselfly. In _A. imperator_ only grooming with head movement is on record. The order,
  the three strokes and the tilt toward the wiped eye are by eye.
- The wing beat is about ten times slower than a real one, and that fore- and hindwings move opposite is not from a source on this species.
- The drooping abdomen cannot be seen from above. Dark pupils and the size of the head are stylized.
- The Portuguese name is from the locale of Portugal (without the second hyphen); none was confirmed for Brazil.
