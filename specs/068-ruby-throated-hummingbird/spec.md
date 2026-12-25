# Feature Specification: Ruby-throated hummingbird spinner

**Feature Branch**: `068-ruby-throated-hummingbird` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------- |
| English name / Japanese name | Ruby-throated hummingbird / ノドアカハチドリ                                          |
| Scientific name              | _Archilochus colubris_                                                                |
| Classification               | Aves, Apodiformes, Trochilidae                                                        |
| Distribution                 | Breeds in the east of North America, winters mostly in Mexico and Central America     |
| Why chosen                   | Hummingbirds are known everywhere; this one is the most numerous of the United States |

What makes this species distinctive:

- **It hovers** in front of a flower, steady as if hung up, and leaves it **backward**.
- **A needle of a bill**, longer than the head.
- **The red throat of the male**, which looks dark when the light does not catch it.

## Behavior options (`behavior`)

| ID      | Name                 | Description                                                                                                     | Default |
| ------- | -------------------- | --------------------------------------------------------------------------------------------------------------- | ------- |
| `hover` | Hovering at a flower | On whirring wings it waits before a tubular flower, puts its bill in, drinks, and flies out backward            | ✔       |
| `perch` | Keeping watch        | On a twig with the wings folded it looks up, then down while the throat goes dark, and shakes its wing in place |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                                            | Default |
| -------- | ------ | ------------------------------------------------------------------------------------- | ------- |
| `male`   | Male   | Red throat under a black mask, green flanks, dark forked tail                         | ✔       |
| `female` | Female | Pale throat and flanks, no mask, a square-cut tail with white corners, a duller green |         |

These are the sexes of the wild bird (core FR-027), and the tail is the only outline that differs.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a hummingbird at a flower (Priority: P1)

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a hummingbird that drinks from a flower is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

1. **Given** the mono variant on a light or a dark page, **When** the bill is in the flower, **Then** wings, head, bill and flower can
   be told apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

1. **Given** the behavior "perch", **When** the text is covered, **Then** the same bird is recognized, at rest.

### Edge Cases

- At 16 pixels the feet, the mask and the tongue blur. The bill, the red throat, the wings and the trip to the flower must remain.
- With reduced motion, "hover" stops in front of the flower with the wings raised, "perch" on the twig, looking ahead.
- The pale belly has a thin gray-green rim, so that it does not vanish on a white page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the bird from the side, facing right. Nothing may leave the frame.
- **FR-002**: The bill MUST be straight, needle-thin and longer than the head. The bird MUST be green above and pale below. The
  male MUST have a red throat with a black mask above it.
- **FR-003**: In "hover" both wings MUST be open and beat about 4 times a second, the same edge leading in both directions. Paler
  copies MUST follow them as a blur. The wings MUST NOT vanish at any moment or flash.
- **FR-004**: The bill MUST go into the tube of the flower once per cycle, stay for over a second, and come out again. A third of it
  or more MUST stay in sight before the flower, and no wing may cross the flower.
- **FR-005**: In "hover" the head MUST stay level. The body MUST lie flatter while the bird drinks and swing down below the head when it
  flies backward, the tail following.
- **FR-006**: In "perch" the wings MUST be folded and the feet MUST NOT move on the twig. The bird MUST look up and then down, and the
  male's throat MUST be dark only while it looks down.
- **FR-007**: The morphs MUST look as in the table.
- **FR-008**: Mono MUST draw the bird, the flower and the twig in ink; the eye, the male's throat, the opening of the flower and the
  edge of the folded wing in paper.
- **FR-009**: The following MUST NOT be drawn: a curved bill, a bird that clings to the flower, long legs, a male's courtship (the
  female is a morph too), white corners on the male's tail.
- **FR-010**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Sources

- Feeding while hovering, bill and long tongue deep in the flower, a preference for red tubular flowers:
  [Audubon](https://www.audubon.org/field-guide/bird/ruby-throated-hummingbird) (read)
- 42 wingbeats a second, an amplitude of 114°, a stroke plane tilted 12° forward, lift on both strokes: Song, J. et al. (2014), _Journal of the
  Royal Society Interface_ 11: 20140541, [doi:10.1098/rsif.2014.0541](https://doi.org/10.1098/rsif.2014.0541) (read)
- The head stays remarkably stable at a feeder while the body moves, and the tail is turned and fanned: Ravi, S. et al. (2015), _Journal of
  Experimental Biology_, [doi:10.1242/jeb.114553](https://doi.org/10.1242/jeb.114553) (abstract)
- Hovering and flying backward; the throat that may look black; the black below his eye; his dull green flanks:
  [Missouri Department of Conservation](https://mdc.mo.gov/discover-nature/field-guide/ruby-throated-hummingbird) (read)
- Flying backward, about 50 beats a second: [National Park Service](https://www.nps.gov/articles/netn-species-spotlight-ruby-throated-hummingbird.htm) (read)
- Defending birds started from one particular perch in 16 of 33 chases: Sholtis, K. M. et al. (2015), _PLOS ONE_ 10: e0125659,
  [doi:10.1371/journal.pone.0125659](https://doi.org/10.1371/journal.pone.0125659) (read)
- Defense of food, above all by adult males: Rousseu, F. et al. (2014), _Ecology and Evolution_,
  [doi:10.1002/ece3.972](https://doi.org/10.1002/ece3.972) (read)
- Both sexes defend; the near-black wings: [Wikipedia](https://en.wikipedia.org/wiki/Ruby-throated_hummingbird) (read)
- The forked tail of the male, the square, white-tipped one of the female:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Archilochus_colubris/) (read)
- At the trumpet creeper it clings to the flower, which is why that flower is not the one drawn: Graves, G. R. (2024), _Ecology and Evolution_,
  [doi:10.1002/ece3.70279](https://doi.org/10.1002/ece3.70279) (read)
- The dip, the way back and the swing of the body: [Wikimedia Commons, feeding](https://commons.wikimedia.org/wiki/File:Ruby-throated_hummingbird_%28Archilochus_colubris%29_feeding.webm),
  12 s (footage: one male from the side at a red glass feeder, several visits)
- The perched posture: [Wikimedia Commons, Arri Alexa](https://commons.wikimedia.org/wiki/File:Hummingbird_shot_with_Arri_Alexa_Plus_and_Cooke_S4_65mm.webm),
  109 s (footage: a male that sits at a feeder and raises its head between drinks)

What could not be confirmed:

- **The figure eight**: field guides describe it; the measured path of the wing tip was roughly an ellipse. No text of the catalog claims it.
- **The wing stroke** is about ten times slower than in life and drawn higher over the back than its nearly level plane.
- **Looking up, looking down and shaking the wing** on the perch: order and timing are stylized.
- **The throat that darkens as the head goes down** depends on the light in life.
- **The flower** is no particular species.
- **The Korean name** (붉은목벌새) was not found in a source.
