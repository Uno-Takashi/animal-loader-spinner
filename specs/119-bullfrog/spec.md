# Feature Specification: American bullfrog spinner

**Feature Branch**: `119-bullfrog` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                       |
| ---------------------------- | --------------------------------------------------------------------- |
| English name / Japanese name | American bullfrog / ウシガエル                                        |
| Scientific name              | _Lithobates catesbeianus_ (also _Rana_ or _Aquarana catesbeiana_)     |
| Classification               | Amphibia, Anura, Ranidae                                              |
| Distribution                 | Eastern North America; introduced to South America, Europe, East Asia |
| Why chosen                   | Known on four continents for its voice                                |

What makes this species distinctive:

- **The voice**: a male calls with his mouth shut, his yellow throat swelling with every note.
- **The eardrum**: in males larger than the eye, with a fold of skin around it.
- **The build**: a broad flat head, eyes on top, a hump where the back meets the hips, long hind legs.

Unlike the red-eyed tree frog it lies low and heavy and has no toe pads.

## Behavior options (`behavior`)

| ID     | Name | Description                                                                         | Default |
| ------ | ---- | ----------------------------------------------------------------------------------- | ------- |
| `call` | Call | A male afloat: three notes and a pause; the throat swells, rings run over the water | ✔       |
| `leap` | Leap | On land: it crouches, kicks off, flies stretched out and lands on its hands         |         |

## Morph options (`morph`)

| ID       | Name            | Appearance                                                               | Default |
| -------- | --------------- | ------------------------------------------------------------------------ | ------- |
| `normal` | Normal          | Green with dark blotches, yellow throat, golden eye                      | ✔       |
| `brown`  | Brown           | Brown all over, dark eardrum, yellow throat                              |         |
| `blue`   | Blue (Axanthic) | Blue with dark spots, yellowish green eye, eardrum darker, yellow throat |         |
| `albino` | Albino          | Pale yellow without dark pigment, red eye, violet eardrum                |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a calling bullfrog (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** yellow comes and goes between chin and water.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the throat empties, **Then** a gap opens between chin and water.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors in mono at 32 px, **Then** they are told apart, at rest too.

### Edge Cases

- **Small sizes (16–24 px)**: blotches and toes are lost.
- **Reduced motion**: `call` with a full throat over one ring; `leap` sitting on the ground, eyes open.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The frog MUST be seen from the side, facing right, both eyes standing out above a broad head, the far
  one behind the near one.
- **FR-002**: The eardrum MUST be a disk with a lighter center, behind the near eye and larger than it, with a fold of
  skin from the eye round it toward the arm. The lower lip is pale, the back has a hump and dark blotches, the hind
  legs have bars.
- **FR-003**: In `call` the frog MUST float: an uneven line of water lies over trunk, hind leg and full throat; arms,
  feet and lower trunk are under it. The throat MUST be one yellow bag from behind the corner of the mouth to the
  snout; full, it reaches into the water, empty, it is a thin strip under the jaw.
- **FR-004**: The bag MUST fill and empty three times in even beats, followed by a longer pause. The mouth MUST stay
  shut.
- **FR-005**: The trunk MUST be flatter while the throat is full, and higher while it is empty.
- **FR-006**: With every note a ring, lighter than the water, MUST start at the water line under the throat, run
  outward and fade.
- **FR-007**: In `leap` the frog MUST crouch, then rise on its arms until the line from vent to snout slopes by 20 to
  25°. The hands leave the ground before the feet, and hip, knee and ankle stretch until the toes push off.
- **FR-008**: In the air the body MUST be level and follow an even arc, the long hind legs trailing behind it. The
  hands MUST touch down first; then the hind legs fold in, and it sits as it began. The throat stays the strip and
  only pulses.
- **FR-009**: Feet and hands that carry weight MUST stand on the ground and keep their place on it, while the view
  follows the frog. No knee sinks below it.
- **FR-010**: Each foreleg MUST have four toes, each hind foot five with web between them, none with a pad.
- **FR-011**: The eyes MUST sink into the head and close in the pause between the calls, and from the push-off to the
  landing.
- **FR-012**: In mono the frog MUST be ink; paper lines part mouth, hind leg and throat, and the eardrum is a plain
  ring. The water is thin ink lines without a pool.
- **FR-013**: These MUST NOT be drawn: a round balloon in front of the chin, folds along the back,
  warts, red eyes on the green frog.
- **FR-014**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "a frog, croaking" within a second.

## Sources

Opened on 2026-12-28.

- [California Herps](https://californiaherps.com/frogs/pages/l.catesbeianus.html): large eardrum in males, fold from
  the eye to the forearm, none along the back, webbed hind feet, yellow throat. Photographs: four toes in front, five
  behind, no pads; a cream lower lip, an olive center in the eardrum. Two clips: the water crosses the trunk, no leg
  in sight; a note every 1.0 and 1.2 s: the throat fills in 0.4 s, down to the water and out to the sides, stays full
  0.3 s, sinks in 0.2 s, and the trunk swells.
- [National Institute for Environmental Studies](https://www.nies.go.jp/biodiversity/invasive/DB/detail/40020.html),
  Japan: males call floating; eardrum 0.9 to 1.7 times the eye.
- [Wikipedia](https://en.wikipedia.org/wiki/American_bullfrog), secondary: territorial males float with lungs
  inflated; pale lower lip; "eyes closed as during all leaps".
- [Bogert, _Sounds of North American Frogs_](https://folkways-media.si.edu/docs/folkways/artwork/FW06166-reissue.pdf),
  Smithsonian Folkways: no external vocal sac, "the throat merely assumes a swollen appearance".
- [Bee 2002](https://doi.org/10.1093/beheco/13.1.109), _Behav. Ecol._ 13: 109–124: 700 ms notes and gaps, 30 s between
  calls.
- [Simmons & Kloepper 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9667906/), _JASA Express Lett._ 2 (11): 2 to 12
  notes a call; notes of 480 to 595 ms, gaps of 500 to 530 ms.
- [Missouri Dept. of Conservation](https://mdc.mo.gov/discover-nature/field-guide/north-american-bullfrog): green,
  olive or brown, dark bars on the hind legs.
- Footage of the leap: Houseman, [Frog1001](https://commons.wikimedia.org/wiki/File:Frog1001.webm) and
  [Frog1002](https://commons.wikimedia.org/wiki/File:Frog1002.webm): a captive frog from the side, in 0.45 s and
  slowed. From vent to snout it slopes by 15° sitting, 20 to 23° as the hands leave, and is level when the toes leave;
  the eyes sink while the arms push. It comes down on the hands, the legs behind and up. Thigh, shank and foot: about
  0.4, 0.55 and 0.6 of vent to snout.
- [Gilhen & Russell 2015](https://doi.org/10.22621/cfn.v129i4.1762), _Can. Field-Nat._ 129: 395–398: two blue females,
  one with a yellowish green iris, one with a darker eardrum; a bluish male.
- iNaturalist, blue males: [119324192](https://www.inaturalist.org/observations/119324192), the middle of the throat
  bright yellow; [61005391](https://www.inaturalist.org/observations/61005391), yellow at the throat.
- [Mitchell & McGranaghan 2005](https://archive.org/download/biostor-255888/biostor-255888.pdf), _Banisteria_ 25:
  51–52: two albino tadpoles with pink eyes; adults reported from several states.
- Photographs: [a male, brown](https://commons.wikimedia.org/wiki/File:American_bullfrog_male_and_female.jpg), dark
  eardrum; [an albino](https://commons.wikimedia.org/wiki/File:Albino_bullfrog.jpg), eye red, eardrum violet.

**What could not be confirmed**:

- How far the rings run; the clips show fine ripples.
- When the eyes open after the landing: the clips end before.

**Stylized**: the notes come every 1.5 s and the pause is 2.2 s, not half a minute; the throat hangs lower and the
head is held higher than in the clips; the thigh stands out of the water; the pool is seen from a little above, of the
rings only the near half; the blink in the pause is added; the leap takes 1.5 s; shank and foot are a fifth shorter
than in life, and the feet hang down in the air, where the clip has them straight behind by the landing, to fit the
frame; the blue male's throat is all yellow, without the white edge.
