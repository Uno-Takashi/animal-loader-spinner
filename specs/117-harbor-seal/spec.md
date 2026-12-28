# Feature Specification: Harbor seal spinner

**Feature Branch**: `117-harbor-seal` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                              |
| ---------------------------- | ------------------------------------------------------------ |
| English name / Japanese name | Harbor seal / ゼニガタアザラシ                               |
| Scientific name              | _Phoca vitulina_                                             |
| Classification               | Mammalia, Carnivora, Phocidae                                |
| Distribution                 | Coasts of the North Atlantic and North Pacific, Hokkaido too |
| Why chosen                   | A seal of many coasts, known for lying like a banana         |

What makes this species distinctive:

- **The banana pose**: head and hind flippers up, on its belly alone.
- **It sleeps upright in the water**; on land it humps along like a caterpillar.
- **A round head with a short, snub snout and no outer ears**, nostrils in a V, a spotted coat.

A sea lion has outer ears and stands on its foreflippers. The sea otter ([043](../043-sea-otter/spec.md)) lies on its back; the dolphin
([058](../058-bottlenose-dolphin/spec.md)) has a beak and a back fin.

## Behavior options (`behavior`)

| ID            | Name        | Description                                                                          | Default |
| ------------- | ----------- | ------------------------------------------------------------------------------------ | ------- |
| `banana-pose` | Banana pose | Rests on a rock; a wave comes, head and hind flippers go up; it rocks and sinks back | ✔       |
| `bottling`    | Bottling    | Sleeps upright, only the head out                                                    |         |
| `crawl`       | Belly crawl | Humps along, the hind flippers up                                                    |         |

## Morph options (`morph`)

Both coats occur in nature. Most harbor seals in Japan are dark.

| ID      | Name  | Appearance                                                    | Default |
| ------- | ----- | ------------------------------------------------------------- | ------- |
| `light` | Light | Silvery gray, dark spots in a pale ring                       | ✔       |
| `dark`  | Dark  | Dark gray-brown, paler than real; pale rings, no spots inside |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a seal in the banana pose (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a seal is seen that lies like a banana.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 32 px, **When** it is seen beside the sea otter and the dolphin, **Then** the three are told apart.

### User Story 3 - Choose a behavior and a coat (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the three behaviors at 32 px, **When** compared, **Then** they differ: curved on a rock, upright in water, flat on the ground.

### Edge Cases

- **Small sizes (16–24 px)**: Spindle, round head, raised ends and water have to be left; the face may be lost.
- **Reduced motion**: `banana-pose` rests in the held pose at high water, `bottling` upright, its nostrils slits, `crawl` with the chest a little raised.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The seal MUST be seen from the side: a plump spindle, thickest behind the foreflippers and tapering to the ankles, with a round head on
  a thick neck. The face is turned toward the viewer: two large dark eyes with a glint, a short pale muzzle, nostrils in a V, a mouth, whiskers.
  Outer ears, teeth and a ball MUST NOT be drawn.
- **FR-002**: The foreflipper MUST be short, with five claws, and on land lie on the flank; it MUST NOT carry the body. The two hind flippers MUST lie side by
  side behind the body, each a fan of five toes, the outer two the longest. They MUST NOT come under the body.
- **FR-003**: The body MUST bend along its whole length, without a gap or a notch, and the pale belly MUST stay in one piece.
- **FR-004**: `banana-pose` MUST begin at rest: stretched out on the rock, eyes shut, both ends low. A wave runs in from the front, its steep side ahead,
  and breaks at the rock in drops that fall back, while the water rises. The eyes open; first the head and then the hind flippers come up,
  within a second.
- **FR-005**: The pose MUST be held for over two seconds, head and hind flippers higher than the back and clear of the water. The seal rocks from end to
  end by a few degrees, and its flippers open and close a little. As the water falls both ends sink, slower than they rose, and the eyes shut.
- **FR-006**: The belly MUST stay on the rock at every moment, and nothing else may touch it. The belly rolls and MUST NOT slide.
- **FR-007**: In `bottling` the seal MUST hang upright, eyes shut, the head above the surface and everything from the foreflippers down below it. It holds
  its face up, the marks of the crown turned away, and bobs. At its highest it lifts the face further and its nostrils, slits before, open for a breath.
  The foreflipper stands out from the belly and paddles; the hind end sways, each joint after the one before it.
- **FR-008**: In `crawl` a hump MUST run forward from the loin to the neck and lift the chest, the back for a moment above the head. The ground passes only
  while the front rises; while it sinks, the belly rolls on without sliding. The hind flippers stay up, and the foreflipper lies on the flank.
- **FR-009**: The marks MUST lie on back and head, not on the belly, and none may be covered by another part. `light` has dark spots in a pale
  ring, `dark` pale rings with the coat inside.
- **FR-010**: In mono the seal, the surface of the water, the wave and the line of the rock's top, which ends at the water, MUST be ink,
  the water left out. Paper MUST draw the eyes, the nostrils, the mouth, the edge of the foreflipper, the toes and claws, and the spots of `light` or
  the rings of `dark`.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "seal" within a second.

## Sources

Opened on 2026-12-28.

- [NOAA Fisheries](https://www.fisheries.noaa.gov/species/harbor-seal): the "banana-like" position, the two coats, no ear flaps, a short snout, hind
  flippers that cannot go under the pelvis; moves like a caterpillar.
- [The Seal Alliance](https://www.sealalliance.org/natural-history): splashed by a rising tide, it lifts head and tail; snub nose, nostrils in a V.
- Why, each with another reason: [BBC Wildlife](https://www.discoverwildlife.com/animal-facts/marine-animals/why-seals-lie-like-bananas) ("probably"),
  [Marine Conservation Society](https://www.mcsuk.org/ocean-learning/wildlife-a-z/harbour-common-seal/),
  [The Marine Mammal Center](https://www.marinemammalcenter.org/news/your-visual-guide-to-sea-lion-and-seal-behavior).
- The crawl: [Garrett & Fish 2014](https://doi.org/10.1111/mms.12170) (abstract), "an anteriorly directed wave produced by spinal flexion aided in lifting
  the chest"; the foreflippers "pull the body forward".
- Bottling: [SeaWorld](https://seaworld.org/animals/all-about/harbor-seal/adaptations/), only the head out;
  [a study at Hopkins Marine Station](https://miller-library.github.io/taxa-ocr-output/zn673kj0755.html), "the snout pointing directly overhead";
  [iNaturalist 4264323](https://www.inaturalist.org/observations/4264323), photographs.
- Body: [SeaWorld](https://seaworld.org/animals/all-about/harbor-seal/characteristics/), five digits with blunt claws, fanned hind flippers, marks mostly on the back.
- Nostrils: [NOAA Ocean Today](https://oceantoday.noaa.gov/sealanatomy/welcome.html), closed when at rest; the outer hind digits are longer.
- Coats: [Kelly 1981](https://doi.org/10.1139/z81-173) (abstract), two phases;
  [Naito 1973](https://www.icrwhale.org/pdf/SC025301-310.pdf), Hokkaido, black or dark brown with light rings;
  [Japanese Wikipedia](https://ja.wikipedia.org/wiki/ゼニガタアザラシ), 明色型 and 暗色型, most in Japan dark.
- Footage: [a light seal on a beach](https://www.storyblocks.com/video/stock/young-harbor-seal-crawling-to-the-water-and-raises-his-tail-and-head-with-the-arrival-of-an-ocean-wave-352514763)
  crawls: the hump is at the loin while the nose is lowest and at the nape 0.15 s later. Then a wave reaches it: the head is up
  within 0.5 s, the hind flippers within 0.8 s; both stay up over four seconds and sink in two.
  [A seal on a sand bank](https://commons.wikimedia.org/wiki/File:Harbor_seal_2024_10_19_01.webm) gave the proportions.

**What could not be confirmed**:

- Why seals take the pose: no source measured it.
- By eye: the shut eyes before the wave (the filmed seal had them open), and the rocking (on sand only the raised ends swing).
- The pose is held for 2.6 s, not over four, and a wave comes every cycle. A bounce of the crawl takes 1 s instead of 0.4 s.
- Crawling harbor seals often pull with the foreflippers; the drawing follows the clip, where they lie on the flank.
- No picture shows the body of a bottling seal. Its curve, sway, paddling and breath are by eye. The nose points up less than
  photographed; the shut eyes come from clips of a seal of unknown species.
- The body is too plump (27 % of the length, not 22 to 25 %), the head too large. Real coats have many more marks.
