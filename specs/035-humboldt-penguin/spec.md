# Feature Specification: Humboldt penguin spinner

**Feature Branch**: `035-humboldt-penguin` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ペンギンは追加してください。" (Add the penguin.) After a first version that faced the viewer:
"ペンギンは動物園をイメージして、横から見てハードルをジャンプして超える感じにしてほしい。" (The penguin should evoke a zoo: seen from
the side, jumping over a hurdle.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------ |
| English name / Japanese name | Humboldt penguin / フンボルトペンギン                                          |
| Scientific name              | _Spheniscus humboldti_                                                         |
| Classification               | Aves, Sphenisciformes, Spheniscidae                                            |
| Distribution                 | The Pacific coast of Peru and Chile                                            |
| Why chosen                   | The penguin kept most in Japan. A generic black-and-white one is not a species |

What makes this species distinctive: it hops with both feet together and still flippers, as aquariums in Japan train it to do over
low hurdles; its single breast band runs down the flanks; the skin around its bill and eyes is bare and pink; it brays like a
donkey. The red kangaroo ([047](../047-red-kangaroo/spec.md)) hops in a series; the penguin walks, jumps once over something and
walks on.

## Behavior options (`behavior`)

| ID       | Name   | Description                                                              | Default |
| -------- | ------ | ------------------------------------------------------------------------ | ------- |
| `hurdle` | Hurdle | Walks up to a low hurdle on the path of a zoo, hops over it and walks on | ✔       |
| `bray`   | Bray   | The ecstatic display, standing: three calls with the bill to the sky     |         |
| `waddle` | Waddle | Walks along the path with small, quick steps                             |         |

## Morph options (`morph`)

Life stages of the wild bird, not breeds. Only colors and pattern differ.

| ID         | Name     | Appearance                                                                                                      | Default |
| ---------- | -------- | --------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`   | Adult    | Blackish back, head and band, white front and border of the face, pink bare skin                                | ✔       |
| `juvenile` | Juvenile | Gray-brown back, head and neck, indistinct pattern, white from the breast down, **no breast band**, little pink |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - A zoo penguin that jumps a hurdle (Priority: P1)

**Why this priority**: It is what the owner asked for, and what aquariums in Japan have shown to visitors.

**Independent Test**: Watch two cycles.

**Acceptance Scenarios**:

1. **Given** the default spinner, **When** two cycles are watched, **Then** no foot slides, the bird clears the bar without
   touching it, and nothing jumps at the seam.

### User Story 2 - The same species in color and in mono (Priority: P2)

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** either variant on either background, **When** it is viewed, **Then** the outline is closed, and at 96 pixels the
   breast band and the border of the face can be made out.

### User Story 3 - Choose a behavior and a life stage (Priority: P3)

**Why this priority**: Visitors of a zoo know the display, and the walk alone is a calmer spinner.

**Independent Test**: Switch the behavior and the life stage in turn.

**Acceptance Scenarios**:

1. **Given** the juvenile in any behavior, **When** it is viewed, **Then** the shape and the motion are those of the adult.

### Edge Cases

- Around 16 pixels the toes, the spots, the bar on the bill, the fence and the stripes blur. The upright figure with a white
  front and a bill, the hop, and something blue under it must remain.
- With reduced motion it stands upright on both feet with the bill closed; in "hurdle" the hurdle stands in front of it.
- The back is a dark slate, not black, to show on a dark background; the white front has a grey edge, to show on a white one.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The penguin MUST be seen from the side, facing right, upright and leaning a little forward, with the feet far back
  under the body. Trunk and short tail MUST be one stiff piece.
- **FR-002**: Exactly one breast band MUST run from high on the breast behind the flipper to the thigh, with white in front of it
  and a white stripe between it and the back. A few small dark spots MUST be on the belly.
- **FR-003**: The head MUST be black with a white border from over the eye around the ear into the white throat. The base of the
  bill and the ring around the eye MUST be bare pink skin; the bill MUST be stout, dark and hooked, with a pale bar.
- **FR-004**: Each flipper MUST be one stiff piece. The feet MUST be short and dark, with toes, and the legs MUST always stay
  attached to the body.
- **FR-005**: "hurdle" MUST have one hop per cycle: crouch, push, flight, landing, straightening up. Both feet MUST leave and
  land together, and the body MUST move like a thrown one, more upright in the air. The flippers MUST trail a little, the far one
  visible below the belly, without moving from the push to the landing.
- **FR-006**: A foot on the ground MUST move exactly as the ground does, and MUST NOT sink into it.
- **FR-007**: The hurdle MUST be low (a fifth to a quarter of the bird's height), two posts and a striped bar seen slightly from
  above, with the near post in front of the bird and the rest behind. No part of the bird may touch it. It MUST enter and leave
  through the edges of the frame. Of the zoo only a path and a low fence MUST be drawn.
- **FR-008**: The order of "bray" MUST be: bill up, flippers out, three calls, flippers down, bill down. At each call the bill
  MUST open wide on a pink inside and the flippers MUST beat by a small angle. The near flipper MUST go to the back, the far
  one to the front. There MUST NOT be a hurdle.
- **FR-009**: In "waddle" one foot at least MUST always be on the ground, and there MUST NOT be a hurdle. With each step, in the
  walk of "hurdle" too, the body MUST rise and rock a little, and the head MUST go with it, without bobbing.
- **FR-010**: Mono MUST draw back, head, bill, flippers, feet, band, edge of the front, spots, pupil, posts and ground marks in
  ink, and front, borders, bare skin, mouth and the light parts of the bar in paper. It MUST NOT draw path and fence, which would
  show on a page of another color.
- **FR-011**: The juvenile MUST NOT have a band, in mono either; its neck MUST be dark in front too, and the border of its face
  duller than the adult's.
- **FR-012**: The following MUST NOT be drawn: a second band (Magellanic penguin), yellow ear patches, an orange bill or feet
  (other penguins), a crest, bent flippers, flapping during the jump, a dive over the hurdle, a series of hops, snow or ice,
  sliding on the belly.
- **FR-013**: It MUST blink once per cycle in every behavior. One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: In one cycle of the default behavior the bird passes one hurdle.
- **SC-002**: Every part is in the same position at the start and the end of the cycle, and stays in the frame in between.
- **SC-003**: Mono is recognizable as a silhouette on white and on black, and the spinner core's success criteria are met.

## Assumptions

- It jumps every time. Real birds do it for fish and often walk around the hurdle.
- The jump is longer and higher than the filmed one (about 0.9 instead of 0.6 body heights long), to clear the bar visibly at a
  small size, and the crouch is less deep. The walk is slower (0.75 instead of 0.52 seconds per stride), to be calm.
- The side-to-side rocking of the walk cannot be seen from here. A rise and a rocking forward and back, larger than in the
  film, stand for it.
- Flippers that spread sideways, in the jump at Toba and in the display, are drawn one behind and one in front.
- The display is shortened. It is one of adults: the juvenile brays only because options combine freely.
- The colors are representative.

## Sources

All were read or watched.

- The hurdle, in this species: training at [Toba Aquarium](https://aquarium.co.jp/diary/2026/09/78709), with photographs of the
  jump, both feet together and flippers held out.
- The light-blue posts and the bar striped blue and yellow: photographs of 2012 of the show of Otaru Aquarium
  ([Daily Portal Z](https://dailyportalz.jp/kiji/121127158501)). In July 2024
  [the aquarium](https://otaru-aq.jp/choineta/news/news-30399) announced that driftwood and stone would replace such items, so
  the hurdle drawn is the older one.
- The jump from the side in eight timed pictures (fig. 16A: a young bird, onto a rock), no wing movements at low heights, and one
  stride (fig. 13: 520 ms, each foot down for 62 %, steps of a foot's length): Bels, V. et al. (2026), "Terrestrial Locomotion in
  Extant Marine Tetrapods with Flippers", _Biology_, [doi:10.3390/biology15201890](https://doi.org/10.3390/biology15201890).
  Angles were measured by eye.
- Profile, flank and the pink mouth of the calling bird: Wikimedia Commons
  ([profile](https://commons.wikimedia.org/wiki/File:Humboldtpinguin.jpg),
  [calling](https://commons.wikimedia.org/wiki/File:Humboldtpinguine_Paarungsgesang_Zoo_KA_DSC_6621.jpg)).
- The display (head vertical, wings flapped, a donkey's bray) to attract a partner; the head's border; the band down to the thigh;
  the pink base of the bill; juveniles without a band; the distribution:
  [Wikipedia](https://en.wikipedia.org/wiki/Humboldt_penguin).
- The display belongs to the breeding season; its order (bill up in about 2.5 s, flippers out with slow, small beats for 6 to 7 s,
  flippers down, bill down), in [video S4](https://journals.plos.org/plosone/article/file?type=supplementary&id=info:doi/10.1371/journal.pone.0170001.s004):
  Favaro, L. et al. (2017), "Acoustic correlates of body size and individual identity in banded penguins", _PLOS ONE_,
  [doi:10.1371/journal.pone.0170001](https://doi.org/10.1371/journal.pone.0170001).
- One black line across the throat; the penguin kept most in Japan:
  [Sapporo Maruyama Zoo](https://www.city.sapporo.jp/zoo/s077/25716.html).
- The band tells adults from juveniles; the rocky coast:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Spheniscus_humboldti/).
- Spots on the belly; black bill and webbed feet; the juvenile's duller head:
  [oiseaux-birds.com](https://www.oiseaux-birds.com/card-humboldt-penguin.html).

What could not be confirmed:

- **A hurdle jump on film, from the side**: the motion joins the filmed jump onto a rock with the photographs of Toba. Its
  height, length and time are estimates.
- **How common hurdles are**: found at these two aquariums only; the texts do not call them usual.
- **The height of real hurdles**: estimated from photographs, a quarter to a third of the bird.
- **That adults walk like the young bird of fig. 13**, which walks on sloping rock.
- **The number of calls**: an [abstract](https://www.bioacoustics.info/article/analysis-ecstatic-display-male-humboldt-penguins-abstract)
  gives one to four per display; its paper was not read. The beats of the flippers are enlarged, and keep time with the calls
  only here.
- **The colors**, among them the dull border and the neck of the juvenile: estimated from photographs.
