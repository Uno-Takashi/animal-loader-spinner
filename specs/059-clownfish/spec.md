# Feature Specification: Ocellaris clownfish spinner

**Feature Branch**: `059-clownfish` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| English name / Japanese name | Ocellaris clownfish (also false clown anemonefish) / カクレクマノミ                          |
| Scientific name              | _Amphiprion ocellaris_                                                                       |
| Classification               | Actinopterygii, Pomacentridae                                                                |
| Distribution                 | Coral reefs of the eastern Indian and the western Pacific Ocean, north to the south of Japan |
| Why chosen                   | One of the best-known fishes of the world                                                    |

What makes this species distinctive:

- **It lives among the tentacles of a sea anemone.**
- **Three white bars** on orange, and round fins with black margins.
- **It paddles** with the pectoral fins.
- **The male cares for the eggs.**

## Behavior options (`behavior`)

| ID       | Name                  | Description                                                                                                       | Default |
| -------- | --------------------- | ----------------------------------------------------------------------------------------------------------------- | ------- |
| `nestle` | Nestle in the anemone | It sinks belly first among the tentacles, wriggles there while they give way, and comes up again                  | ✔       |
| `fan`    | Fan the eggs          | Head down close above the eggs, he fans them with a pectoral fin, puts his mouth to them twice, and goes up again |         |

## Morph options (`morph`)

| ID          | Name           | Appearance                                                                                   | Default |
| ----------- | -------------- | -------------------------------------------------------------------------------------------- | ------- |
| `normal`    | Normal         | Orange, three white bars                                                                     | ✔       |
| `black`     | Black (Darwin) | The natural form of the area of Darwin, Australia: blackish instead of orange, the same bars |         |
| `snowflake` | Snowflake      | Captive-bred: the two front bars are wider, with irregular, jagged edges                     |         |
| `naked`     | Naked          | Captive-bred: no bars at all                                                                 |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a clownfish in its anemone (Priority: P1)

**Why this priority**: The fish in its anemone is what everybody knows it by.

**Independent Test**: Watch one cycle.

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a clownfish in its anemone is recognized.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Why this priority**: The spinner core asks for both variants.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the fish is among the tentacles, **Then** its bars, fins and eye can be told from them, and in the
   naked morph its fins and gill cover.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Why this priority**: The morphs are well known in the aquarium hobby.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "fan" behavior in any morph, **When** the text is covered, **Then** a fish that cares for its eggs is recognized.

---

### Edge Cases

- At 16 pixels the black lines and the eggs blur. The orange, the white bars and the rise and fall must remain.
- With reduced motion, "nestle" stops with the belly among the tips of the tentacles, "fan" with the head down above the eggs.
- On a dark background the black margins vanish and the orange carries the outline. The black fish is a dark gray.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the fish from the side, facing right, with its sea anemone. Nothing may leave the frame.
- **FR-002**: The fish MUST have three white bars, edged with thin black lines: behind the eye, on the middle of the body from the back to
  the belly with a bulge to the front, and before the tail.
- **FR-003**: It MUST have a dorsal fin in two parts, an anal fin, pelvic fins, a pectoral fin and a tail fin that is round, not
  forked. The fins MUST have black margins, and the pectoral fin MUST lie over the bars.
- **FR-004**: The pectoral fin MUST beat about twice a second. The tail and the rear of the body MUST sweep towards and away from the viewer, joined to the front.
- **FR-005**: In "nestle" the fish MUST sink once per cycle, and rock from side to side at least twice while it is deep.
- **FR-006**: Tentacles MUST stand behind and in front of the fish and sway softly. Those in front MUST lean aside when it sinks, and
  MUST NOT hide its eye.
- **FR-007**: The eggs MUST stand on the rock the anemone sits on, beside it, and MUST be seen in "fan" only.
- **FR-008**: In "fan" the fish MUST be head down (about 50°) close above the eggs. For at least half of the cycle its pectoral fin MUST
  beat towards them, seen outside the outline of the body, and the eggs MUST bend with each stroke. Then its mouth MUST touch them twice.
- **FR-009**: The morphs MUST look as in the table.
- **FR-010**: Mono MUST draw the fish, the anemone and the rock in the ink color, and the bars, the mouth, the eggs and the seams between
  tentacles and fish in the paper color. Thin paper lines MUST part the pectoral fin, the gill cover and the bases of the fins from the body.
- **FR-011**: The following MUST NOT be drawn: a body that bends up and down, thick black bands beside the bars (_A. percula_), a forked tail,
  an open mouth, a fish that is stung, legs or a face on the anemone.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The fish is a little deeper and its eye larger than in the animal, and the anemone is small, with few tentacles, so that both can be
  read. In "fan" only the edge of the anemone is in view, the pectoral fin is larger, and the eggs are fewer and much larger.
- The anemone stands for _Heteractis magnifica_, one of its three natural hosts.

## Sources

- Swimming among the tentacles for much of the time; the three natural hosts: Nguyen, H.-T. T. et al. (2019), _Journal of Fish Biology_ 94: 937–947,
  [doi:10.1111/jfb.13910](https://doi.org/10.1111/jfb.13910) (read)
- Rubbing on the tentacles, the mucus, the thin black lines, the round fins, orange eggs, the fanning male:
  [Florida Museum](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/amphiprion-ocellaris/) (read)
- The nest on bare rock near the anemone:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Amphiprion_ocellaris/) (read)
- The bulge of the middle bar, 11 dorsal spines, the black variety around Darwin:
  [Australian Museum](https://australian.museum/learn/animals/fishes/western-clown-anemonefish-amphiprion-ocellaris-cuvier-1830/) (read)
- Fathers nip debris off the eggs and fan them:
  [University of Illinois](https://news.illinois.edu/anemonefish-dads-further-fathering-research/) (read)
- Anemonefish fan with the pectoral and tail fins: Roux, N. et al. (2020), _EvoDevo_ 11,
  [doi:10.1186/s13227-020-00166-7](https://doi.org/10.1186/s13227-020-00166-7) (read; about the genus)
- The dark eyes of the embryos in the eggs: Salis, P. et al. (2021), _Developmental Dynamics_ 250: 1651–1667,
  [doi:10.1002/dvdy.354](https://doi.org/10.1002/dvdy.354) (read)
- The strokes of the pectoral fins (a little over two a second), the sweep of the tail:
  [Wikimedia Commons, Amphiprion ocellaris - 5912](https://commons.wikimedia.org/wiki/File:Amphiprion_ocellaris_-_5912.ogg), 24 s
  (footage, an aquarium)
- Wriggling among long tentacles that bend with the fish:
  [Wikimedia Commons, Amphirion ocellaris](https://commons.wikimedia.org/wiki/File:Amphirion_ocellaris.ogv), 43 s (footage, an aquarium)
- The morphs, by the breeder ORA: [Black Ocellaris](https://www.orafarm.com/product/black-ocellaris-clownfish/),
  [Snowflake](https://www.orafarm.com/product/snowflake-clownfish/), [Naked](https://www.orafarm.com/product/naked-ocellaris-clownfish/) (read)
- The colors of the anemone: [Wikipedia, Heteractis magnifica](https://en.wikipedia.org/wiki/Heteractis_magnifica) (read)

What could not be confirmed:

- **Fanning and mouthing were not seen on film.** The pose, the order, the two touches and how far the eggs bend are stylized.
- **That this species fans with the pectoral fins** was read about the genus only.
- **Sinking once and rising** makes a loop of irregular swimming.
- **The rubbing** is described for a fish new to an anemone.
- **The green of the tentacles** is a choice.
