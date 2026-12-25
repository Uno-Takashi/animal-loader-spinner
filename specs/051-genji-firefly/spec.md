# Feature Specification: Genji firefly spinner

**Feature Branch**: `051-genji-firefly` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "蛍は追加してください。" (Please do add the firefly.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Genji firefly / ゲンジボタル                                                                              |
| Scientific name              | _Nipponoluciola cruciata_ (until 2022 _Luciola cruciata_, the name in most of the literature)             |
| Classification               | Insecta, Coleoptera, Lampyridae                                                                           |
| Distribution                 | Only in Japan: Honshu, Shikoku and Kyushu, along clean streams; introduced to Hokkaido                    |
| Why chosen                   | The firefly that people in Japan usually mean by ホタル, and its light is a loading rhythm made by nature |

What makes this species distinctive (what the motion and the shape take in):

- **A light that swells and fades**: a flying male brightens and dims in a regular rhythm while it looks for a female.
  The measured curve is close to a wave, without steps, and falls more gently than it rises in males from the east.
- **A steep flight**: the body hangs at about 55°, head up, with the wing cases raised and only the hindwings beating.
- **A lantern on the underside**: the last two visible segments of the abdomen in a male, one of them in a female.
- **A pink thorax with a black cross**: _cruciata_ means the cross. The rest of the insect is black.

The closest spinner is the Japanese rhinoceros beetle ([034](../034-rhinoceros-beetle/spec.md)), which also raises its
wing cases. That one stands on a trunk and opens and closes its wings once; the firefly hangs in the air, and what
changes is the light.

## Behavior options (`behavior`)

| ID      | Name           | Description                                                                                                                           | Default |
| ------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `glow`  | Glow in flight | A male hangs in slow flight. The lantern and the light around it swell, stay for a moment, fade more slowly, and are dark for a while | ✔       |
| `sync`  | Glow together  | The same male, smaller, with four others farther away. All lights swell and fade together                                             |         |
| `perch` | Glow on a leaf | A female sits on a leaf with closed wing cases. One soft swell of light per cycle; in the dark she moves one antenna, then the other  |         |

## Morph options (`morph`)

| ID       | Name               | Appearance                                                                   | Default |
| -------- | ------------------ | ---------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Black, with a pink thorax that bears a black cross, and a yellow-green light | ✔       |

No color forms are known. The width of the cross differs between regions, too little to be seen at these sizes.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a firefly by its light (Priority: P1)

A person looking at the spinner sees a slender black beetle with a pink thorax hanging in the air, and the end of its
abdomen slowly lighting up and fading. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The slow light is what the animal is loved for.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the light comes and goes once, smoothly, and
that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the light swells once, fades more slowly than
   it came, and is dark in between.
2. **Given** a spinner on screen, **When** it is watched for any length of time, **Then** the light never appears or
   disappears at once.
3. **Given** a spinner on screen, **When** the wings are watched, **Then** the raised wing cases stay still and the
   translucent hindwings beat.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the insect is one silhouette with the thorax and the lantern cut out, and the light is a set of discs in the ink
color that grow and appear.

**Why this priority**: It makes the two variants required by the spinner core work for this species; a change of color
alone would be lost in mono.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the color variant on a dark background, **When** it is viewed, **Then** the outline of the black insect can
   still be followed.
2. **Given** the mono variant, **When** one cycle is watched, **Then** the light can be seen to grow and to shrink.

---

### User Story 3 - Choose a behavior (Priority: P3)

A developer chooses between a single male, a group that glows together, and a female on a leaf.

**Why this priority**: The group is what people go to see at the river in June.

**Independent Test**: Switch the behavior in turn.

**Acceptance Scenarios**:

1. **Given** the "glow together" behavior, **When** one cycle is watched, **Then** all lights are bright at the same time
   and dark at the same time, and each insect beats its own wings.
2. **Given** the "glow on a leaf" behavior, **When** one cycle is watched, **Then** the feet stay where they are on the
   leaf, the hindwings are not seen, and there is one swell of light.

---

### Edge Cases

- At small sizes (around 16 pixels) the legs, the veins and the cross blur together. The slanting body with raised wings,
  the pink spot and the light at the lower end must remain.
- With reduced motion (prefers-reduced-motion) the light stays on. The flying animals hold their wings up; the female
  sits on her leaf, which is lit under the lantern.
- The black of the insect is a dark gray with a thin lighter rim, so that it does not disappear on a dark page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the firefly from the side, head to the right: the view in which the lantern, the
  thorax and the wings can be seen at the same time.
- **FR-002**: In flight the body MUST hang at 50–60° from the horizontal, head up, with the end of the abdomen a little
  flatter. On the leaf it MUST be nearly level.
- **FR-003**: In flight both wing cases MUST be raised and MUST NOT beat. Only the hindwings beat: from
  standing up close behind the wing cases (130–150° counterclockwise from "right") past the abdomen to below the
  breast (−25 to −45°), and back. In the middle of the stroke they are seen narrower, but MUST NOT shrink away. On the
  leaf the wing cases MUST be closed and the hindwings hidden.
- **FR-004**: The lantern MUST be at the end of the abdomen on the underside: two segments in the male, one in the female. It
  MUST be ivory when it is dark, not black. It MUST NOT be on the back or on the wing cases, or hang behind the body.
  The light MUST start at the lantern. On the leaf it MUST fall between the belly and the leaf and light up the leaf,
  and hardly rise above the back.
- **FR-005**: The light MUST swell once per cycle, over at least 0.7 seconds, and take longer to fade. It MUST be dark for
  more than a second between two swells. The lantern and the light around it MUST change together, in
  every male of "glow together" too.
- **FR-006**: The light MUST NOT flash, blink, flicker or change in steps, in any behavior.
- **FR-007**: In "glow together" all lights MUST be within 0.15 seconds of each other. The wings MUST NOT beat in step.
- **FR-008**: In "glow on a leaf" only the light and the antennae MUST move, and the feet MUST stay in place. The
  antennae MUST move one after the other, while it is dark.
- **FR-009**: There MUST be six legs and two thread-like antennae, longer than the head. In flight the legs MUST be bent
  under the body, where those of the near side cover the others.
- **FR-010**: The thorax MUST be pink with a black line on its back that widens like the arms of a cross. The rest of the
  insect MUST be black.
- **FR-011**: Mono MUST draw the insect, the wings, the leaf and the light in the ink color, and the lantern, the
  thorax and the lines in the paper color. The light MUST be a shape that grows, not a change of color only. Where it
  falls on the leaf, which is ink itself, it is a growing patch in the paper color.
- **FR-012**: Without motion the light MUST be on.
- **FR-013**: The following MUST NOT be drawn: a trail of light, a wingless or larva-like female, a flying female, a
  sitting animal with the regular rhythm of the males, an orange thorax without a cross (_N. owadai_).
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Genji firefly spinner**: one of the "spinners" of the spinner core. Its species ID is `genji-firefly`, its group
  `insects`.
- **Palette**: body, light, lit lantern, dark lantern, thorax, rim, lines, eye, hindwing, leaf, veins of the leaf.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains exactly one swell of light, with 0.25 swells per second.
- **SC-002**: Every part is in the same position, and the light equally bright, at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The rhythm is that of eastern Japan: about 4 seconds between two lights, each about 2 seconds long. In the west it is
  about 2 seconds. The slow one is recorded as well and is the calmer loading indicator.
- The wing beat is slowed to one per second. The real one is far too fast to be followed.
- The colors are representative colors for the design.

## Sources

- The name and the genus; the rhythms (more than 4 seconds with a light of about 2 seconds, about 2 seconds, and types in
  between); males glowing in synchrony in flight while they look for females; females giving single pulses, not in
  synchrony, on grass; the pink pronotum with the median cross; antennae of 11 segments, about twice as long as the head
  is wide; the shape and the length of the body: Ballantyne, L., Kawashima, I., Jusoh, W. F. A. & Suzuki, H. (2022), "A new
  genus for two species of Japanese fireflies having aquatic larvae (Coleoptera, Lampyridae) and a definition of
  _Luciola_ s. str.", _European Journal of Taxonomy_ 855, 1–54,
  [doi:10.5852/ejt.2022.855.2023](https://doi.org/10.5852/ejt.2022.855.2023) (read)
- The shape of the light curve of flying males, falling gently after its peak in those from the east; the regular rhythm being
  given in flight only: Kawano, K. (2025), _Bulletin of the Firefly Museum of Toyota Town_ 17, 63–66,
  [PDF](https://www.city.shimonoseki.lg.jp/uploaded/attachment/84397.pdf) (read)
- The posture in flight: the body at 56.4 ± 3.4° with the hindwings up and 54.9 ± 5.4° with them down, the lantern
  flatter (47.5° and 43.6°), the breast pushed out, the wing cases raised, the legs bent; the directions of the hindwings are read by eye from fig. 4: Kawano, K. (2019), the
  same journal 11, 199–203, [PDF](https://www.city.shimonoseki.lg.jp/uploaded/attachment/16905.pdf) (read; photographs of five
  males)
- Those that fly and glow being nearly all males, and the females sitting on grass and leaves with a small light:
  [Canon Science Lab for Kids](https://global.canon/ja/technology/kids/mystery/m_01_08.html) (read)
- The distribution; being the species usually meant by ホタル; large round eyes; two glowing segments in the male and one in the female:
  [Wikipedia, ゲンジボタル](https://ja.wikipedia.org/wiki/%E3%82%B2%E3%83%B3%E3%82%B8%E3%83%9C%E3%82%BF%E3%83%AB) (read)

The sources disagree on two points. Kawano (2025) found no significant difference between eastern and western males that
flew alone at the same temperature, which questions the cause of the two rhythms, not that both occur in the field. And
synchrony is clear in the west and less clear in the east; "glow together" combines it with the eastern rhythm.

What could not be confirmed:

- **How long the light of a female lasts and how often it comes.** Only that she gives single pulses, out of step with the males, was
  read. The timing of "glow on a leaf" is a stylization.
- **The movement of the antennae**, the drift in the air and the speed of the wing beat are stylizations.
- **The angle in free flight**: the measured males were fixed at the thorax in a wind tunnel.
- **No footage was found.** The rhythm rests on measured curves and on text.
- The names in Chinese, Spanish and French are renderings of the Japanese name; no source with an established name was
  found.
