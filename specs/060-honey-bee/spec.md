# Feature Specification: Western honey bee spinner

**Feature Branch**: `060-honey-bee` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Research species that are popular
around the world, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                         |
| ---------------------------- | ----------------------------------------------------------------------- |
| English name / Japanese name | Western honey bee / セイヨウミツバチ                                    |
| Scientific name              | _Apis mellifera_                                                        |
| Classification               | Insecta, Hymenoptera, Apidae                                            |
| Distribution                 | Europe, Africa and western Asia; kept by beekeepers all over the world  |
| Why chosen                   | The best known bee, with one of the most famous behaviors of any animal |

What makes this species distinctive: the waggle dance, with the feet holding tight to the comb; a furry thorax, a ringed abdomen
and clear wings; pollen carried on the hind legs.

The red runner cockroach ([052](../052-red-runner-roach/spec.md)) also walks seen from above, but round one circle, without a
swinging body.

## Behavior options (`behavior`)

| ID             | Name         | Description                                                                         | Default |
| -------------- | ------------ | ----------------------------------------------------------------------------------- | ------- |
| `waggle-dance` | Waggle dance | A figure of eight on the comb, the body swinging on the straight run                | ✔       |
| `flower-visit` | Flower visit | She hovers over a flower with full pollen baskets, lands, works, and flies up again |         |

## Morph options (`morph`)

Three natural subspecies, well known to beekeepers. Only colors differ.

| ID          | Name              | Appearance                                                                | Default |
| ----------- | ----------------- | ------------------------------------------------------------------------- | ------- |
| `italian`   | Italian           | _A. m. ligustica_: abdomen with yellow and brown bands                    | ✔       |
| `carniolan` | Carniolan         | _A. m. carnica_: dusky brown gray with stripes of a subdued lighter brown |         |
| `dark`      | European dark bee | _A. m. mellifera_: dark brown all over, with brown hair on the thorax     |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a dancing honey bee (Priority: P1)

A person knows the ringed bee and her dance.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** two cycles are watched, **Then** no jump is seen where the cycle starts again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the bee is one silhouette with rings, eyes and the edges of the wings cut out, on paler scenery.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the wings lie over the abdomen, **Then** both can be told apart.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses what she does and which subspecies she is.

**Acceptance Scenarios**:

1. **Given** the "flower visit" behavior, **When** one cycle is watched, **Then** flying and sitting can be told apart by
   the wings alone.

### Edge Cases

- At small sizes (around 16 pixels) legs, veins, comb and petals blur. The body between two wings must remain.
- With reduced motion (prefers-reduced-motion), "waggle dance" stops with the bee standing on the comb, head up. "Flower
  visit" stops with her sitting on the flower, wings folded, both pollen loads in sight.
- Dark heads and legs would disappear on a dark page, so they are drawn lighter than they are.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw a worker from directly above: six legs from the thorax, two pairs of wings, two elbowed
  antennae, an eye on each side of the head.
- **FR-002**: The abdomen MUST be longer than wide, with dark rings in front and a dark end with lines of pale hair. The wings
  at rest MUST leave its middle open.
- **FR-003**: In "waggle dance" she MUST run straight up the middle, circle back to the right, run again, and circle back to the
  left, head first all the way.
- **FR-004**: In the run, and only there, the trunk MUST swing as one stiff piece, five times to each side, the end of the
  abdomen far and the head hardly.
- **FR-005**: A foot that carries weight MUST stay on its spot of the comb, and at least three MUST do so at any time. The legs
  MUST stay joined to the thorax and keep about their length.
- **FR-006**: In the dance the wings MUST be held a little apart, buzz in short bursts in the run, and hardly on the way back.
- **FR-007**: In "flower visit" she MUST hover with beating wings, touch down with the hind legs first, fold the wings, work
  on the flower with four feet standing still, and take off again.
- **FR-008**: "Flower visit" MUST show a lump of pollen on each hind leg, which the folded wings leave in sight, and no comb. The
  dance MUST show the comb, without pollen or flower.
- **FR-009**: Legs MUST lie under the trunk, wings over it, comb and flower under everything.
- **FR-010**: Mono MUST draw bee, comb and flower in the ink color, the flower much paler than the bee, and the rings, the eyes and
  the edges and veins of the wings in the paper color.
- **FR-011**: The Italian bee MUST be yellow, the Carniolan a gray brown, and the dark bee the darkest. Each MUST stand out on white
  and on a dark page.
- **FR-012**: The following MUST NOT be drawn: a sting that is out, a smiling face, a thin wasp waist, a drone's or queen's shape, an
  abdomen that wags by itself.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-002**: Every part is in the same position at the start and the end of the cycle, and inside the frame at any time.
- **SC-003**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- Waggle (about 13 swings a second) and wing beat are slowed to 4 and 5 a second, so that they can be seen and do not flicker. The
  run lasts 1.2 s (0.44 s in the study), the way back 1.8 s (2.1 s).
- The run points straight up. On a comb its angle to the vertical stands for the angle to the sun.

## Sources

- The figure of eight, the swing at about 13 Hz, "holds tight to the comb", the way back right and left in turn, the times of run and
  way back: Landgraf, T. et al. (2011), "Analysis of the Waggle Dance Motion of Honeybees for the Design of a Biomimetic Honeybee
  Robot", _PLoS ONE_ 6: e21354, [doi:10.1371/journal.pone.0021354](https://doi.org/10.1371/journal.pone.0021354) (read)
- Wings moving for 40 % of the run and 8 % of the way back, in episodes of one to five beats: Łopuch, S. & Tofilski, A. (2017),
  "Direct Visual Observation of Wing Movements during the Honey Bee Waggle Dance", _Journal of Insect Behavior_ 30: 199–210,
  [doi:10.1007/s10905-017-9610-8](https://doi.org/10.1007/s10905-017-9610-8) (abstract)
- The stiff trunk swinging about the head, the wings a little apart, the turn with the head first:
  [University of Edinburgh](https://www.eurekalert.org/multimedia/1020569) (footage; one dancer from above, 14 s, speed not given).
  Yellow bees on the comb: [Nieh Lab](https://www.eurekalert.org/multimedia/955385) (footage)
- Hovering before touchdown, and the hind legs first on a level surface: Evangelista, C. et al. (2010), "The moment before
  touchdown: landing manoeuvres of the honeybee _Apis mellifera_", _Journal of Experimental Biology_ 213: 262–270,
  [doi:10.1242/jeb.037465](https://doi.org/10.1242/jeb.037465) (abstract)
- A yellow bee with full baskets hovering round a thistle, landing and working:
  [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Western_honey_bee_(Apis_mellifera).webm>) (footage; one bee).
  Taking off with orange loads: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apis_mellifera_flying_x40_SlowMotion02.webm)
  (footage, slowed 40 times)
- Wikipedia (read): [pollen on the outside of the hind tibia](https://en.wikipedia.org/wiki/Pollen_basket),
  [what the run stands for](https://en.wikipedia.org/wiki/Waggle_dance), the colors of the
  [Italian](https://en.wikipedia.org/wiki/Italian_bee), [Carniolan](https://en.wikipedia.org/wiki/Carniolan_honey_bee) and
  [dark bee](https://en.wikipedia.org/wiki/European_dark_bee)

What could not be confirmed:

- **The steps**: three feet at a time is how insects walk in general; four steps in each run are a choice of the drawing.
- **How she works on the flower**: rocking, reaching forelegs, pumping abdomen and the hind legs spread wide enough to show the loads
  are stylized. In the film she also turns about.
- **The flower** is no particular species; the wing angles were judged by eye, and a worker has more rings than are drawn.
- **Names**: no source was found for ヨーロッパクロミツバチ, nor for the Korean names of the Carniolan and the dark bee.
