# Feature Specification: Golden hamster spinner

**Feature Branch**: `040-golden-hamster` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ハムスターは追加してください。" (Add the hamster.) Of the pet hamsters, the golden hamster is the one
taken: a Japanese pet page calls it the most orthodox kind, and it has the best evidence for both behaviors.

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Golden hamster (also Syrian hamster) / ゴールデンハムスター                                                    |
| Scientific name              | _Mesocricetus auratus_                                                                                         |
| Classification               | Mammalia, Rodentia, Cricetidae                                                                                 |
| Distribution                 | Northern Syria and southern Turkey. Kept as a pet all over the world                                           |
| Why chosen                   | A standard pet in Japan, and its running wheel is a loading indicator by nature: it turns, and it gets nowhere |

What makes this species distinctive (what the motion and the shape take in):

- **Runs in a wheel of its own accord**: captive animals can run over 10,000 turns in one night, and choose a large
  wheel over a small one.
- **Carries food in its cheeks**: the pouches reach from the cheeks to the shoulders. For large pieces it uses the
  jaws and the forepaws together.
- **Build**: stout and low, with a blunt snout, large ears and a tail of only 1.5 cm. The wild color is golden brown with a dark
  stripe on the side of the face and a light belly.

No other spinner has a wheel. The closest in outline for the pouches is the cat ([033](../033-cat/spec.md)), which stands
with its body from the side and has pointed ears and a long tail; the hamster sits up behind a dish, and its head becomes
almost half as wide again.

## Behavior options (`behavior`)

| ID          | Name                | Description                                                                                                                                                                                   | Default |
| ----------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `wheel-run` | Wheel run           | Seen from the side, it runs at the bottom of a large wheel. The feet push the wheel back, and the wheel turns with them                                                                       | ✔       |
| `pouch`     | Stuffing its cheeks | Seen from the front, it takes a piece of food from a dish with both forepaws and pushes it into the mouth; one cheek swells. The same for the other cheek. Then it empties them over the dish |         |

**Two views.** The signature behavior reads only from the side. The pouches lie on both sides of the head, so only from the
front do they change the outline. Each behavior therefore has a drawing of its own; the colors and the markings are the same.

## Morph options (`morph`)

Only colors and pattern differ.

| ID       | Name              | Appearance                                                                               | Default |
| -------- | ----------------- | ---------------------------------------------------------------------------------------- | ------- |
| `golden` | Golden            | The wild color: golden brown, dark cheek stripe, darker forehead, ivory belly, grey ears | ✔       |
| `cream`  | Black-eyed cream  | Sandy cream without markings, black eyes, dark grey ears (キンクマ)                      |         |
| `banded` | Golden banded     | Golden with a white band around the body                                                 |         |
| `sable`  | Sable             | Nearly black, the belly too, with ivory rings around the eyes                            |         |
| `white`  | Flesh-eared white | White, with red eyes and pink ears                                                       |         |

The white one is sold as "albino", but no true albino of this species is known, so it is not called that.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a hamster in its wheel (Priority: P1)

A person looking at the spinner sees a round little animal running at the bottom of a wheel, and the wheel turning. The motion repeats
without a break and conveys that something is loading.

**Why this priority**: The wheel is what everybody links with a hamster, and a turning ring is what everybody reads as loading.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the feet move with the wheel while they
touch it, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is watched, **Then** the wheel turns under the hamster at an even speed, away from where the hamster is heading.
2. **Given** a foot that touches the wheel, **When** it is followed, **Then** it stays on the same place of the wheel until it is lifted.
3. **Given** a spinner on screen, **When** it is watched for any length of time, **Then** the hamster stays at the bottom and its back stays straight.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the hamster, the wheel and the dish are silhouettes; the eyes, the cheek stripe, the inside of the ears and thin lines are cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the wheel turns behind the hamster, **Then** the hamster stands out from the ribs.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands out on both and is in one piece.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (wheel run / stuffing its cheeks) and one of five morphs. With nothing specified, it is the golden one in
its wheel.

**Why this priority**: Keepers want to pick the color of their own animal.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "stuffing its cheeks" behavior, **When** one cycle is watched, **Then** two pieces of food go into the mouth, and first one cheek swells and then the other.
2. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the feet, the face and the food blur together. The ring with its turning ribs and the round body at the bottom, or the
  head that becomes wide, must remain.
- With reduced motion (prefers-reduced-motion), "wheel run" stops with the hamster standing on all four feet in the wheel, and "stuffing its cheeks" with
  both cheeks full and the paws at the mouth.
- The sable is a dark brown-grey, not black, and the white one has a thin rim, so that neither disappears on a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: "Wheel run" MUST be drawn from the side and "stuffing its cheeks" from the front. Only one of the two drawings MUST be visible.
- **FR-002**: The wheel MUST be large: its running surface MUST measure at least 1.7 lengths of the body (about 30 cm for a hamster of 17 cm). The hamster MUST be inside it, at the bottom, with a straight back.
- **FR-003**: The wheel MUST turn at an even speed, its bottom away from the hamster's nose, and by a whole number of ribs in one cycle.
- **FR-004**: A foot that carries weight MUST move exactly with the wheel. It MUST be lifted on the way forward, and the leg MUST stay connected to it.
- **FR-005**: A forefoot and the hind foot of the other side MUST move together, half a stride apart from the other pair.
- **FR-006**: In "stuffing its cheeks" the pouches MUST fill one after the other, MUST bulge from the corner of the mouth down to the shoulder, and MUST be emptied together, slowly, with the head lowered over the dish.
- **FR-007**: The food MUST be brought by both forepaws and pushed in while the jaw is open. It MUST be gone before the paws leave the mouth. Food MUST NOT be seen to fall out or to appear.
- **FR-008**: The forepaws MUST have four toes, and the tail MUST be a short pink stub. The hamster MUST NOT blink.
- **FR-009**: Under reduced motion each behavior MUST rest in the pose given under Edge Cases.
- **FR-010**: Mono MUST draw the animal, the wheel and the dish in the ink color, and the eyes, the cheek stripe, the inside of the ears and the lines in the paper color. The band MUST NOT be cut out in mono: it would cut the silhouette in two. In the sable the rings around the eyes MUST be cut out instead of the eyes.
- **FR-011**: The cheek stripe and the darker forehead MUST be only in the golden and the golden banded. Only the white one MUST have red eyes.
- **FR-012**: The following MUST NOT be drawn: a long or furry tail, a stripe along the back (the Djungarian hamster), a second hamster (the species is solitary), a wheel that bends the back, a hamster carried over the top, sores on the paws.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Golden hamster spinner**: one of the "spinners" of the spinner core. Its species ID is `golden-hamster`, its group `mammals`.
- **Palette**: near and far fur, cheek stripe, belly, band, eye rings, forehead, ears and their inside, skin, eyes, lines, rim, wheel (also the dish), disc, food.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains half a turn of the wheel and four strides.
- **SC-002**: Every part looks the same at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The run is slowed to two strides per second and a quarter turn of the wheel per second, so that the ribs do not flicker.
- Two pieces of food per cycle, one for each side, stand for the many that fit in. They are pellets, a large food: small seeds are often taken without the paws.
- The colors are representative colors for the design. Long-haired hamsters, tortoiseshells and combinations are out of scope.

## Sources

- Over 10,000 turns of the wheel in a single night, voluntarily, in captive golden hamsters: Veillette, M., Guitard, J. & Reebs, S. G. (2010), "Cause and
  Possible Treatments of Foot Lesions in Captive Syrian Hamsters (_Mesocricetus auratus_)", _Veterinary Medicine International_,
  [doi:10.4061/2010/951708](https://doi.org/10.4061/2010/951708), [PMC2896862](https://pmc.ncbi.nlm.nih.gov/articles/PMC2896862/) (read)
- A preference for a wheel of 35 cm over one of 23 cm: Reebs, S. G. & St-Onge, P. (2005), "Running wheel choice by Syrian hamsters", _Laboratory
  Animals_ 39, 442–451, [doi:10.1258/002367705774286493](https://doi.org/10.1258/002367705774286493) (read)
- A wheel of at least 30 cm, so that it runs without arching its back; food carried to the burrow in the cheek pouches, which reach from the cheeks to the shoulders:
  [Wikipedia, Golden hamster](https://en.wikipedia.org/wiki/Golden_hamster) (read)
- Pouches from the cheeks back toward the shoulders, to carry food home:
  [Merck Veterinary Manual](https://www.merckvetmanual.com/all-other-pets/hamsters/description-and-physical-characteristics-of-hamsters) (read)
- Small eyes, large ears, a tail of 1.5 cm, a dark stripe from the cheek to the neck, often a dark patch on the forehead, a light belly:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Mesocricetus_auratus/) (read)
- One forefoot and the opposite hind foot swinging close together; four clear toes on the forefoot: a slow-motion video of one hamster walking on a treadmill, from
  below, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gait-of-healthy-Hamster.ogv) (footage)
- The colors: black-eyed cream, banded, sable with its black belly and light eye rings, flesh-eared white, and that no true albino is known:
  [Wikipedia, Syrian hamster variations](https://en.wikipedia.org/wiki/Syrian_hamster_variations) and
  [ja.wikipedia](https://ja.wikipedia.org/wiki/ゴールデンハムスター) (which also gives the length of 14–17 cm) (read)
- The most orthodox of the pet hamsters: [moflog](https://moflog.marketplace.rakuten.co.jp/articles/10243) (read)

What could not be confirmed:

- **That the forepaws push the food in.** What was read is that the jaw opens and closes while the food goes in, that it often stays open for a moment when the food is large, and
  that a muscle pulls the pouch back around the food: the [abstract](https://sicb.org/abstracts/how-syrian-hamsters-fill-their-cheek-pouches-co-opted-masticatory-motor-patterns-and-the-role-of-the-retractor-muscle/) of a
  talk by the authors of Buckley, Schneider & Cundall (2007), _Journal of Experimental Biology_ 210, 3096–3106,
  [doi:10.1242/jeb.003210](https://doi.org/10.1242/jeb.003210). The abstract does not mention the paws or the incisors. That large food is held with the incisors
  and the forepaws and pushed in by the paws, which stop when it is inside, and that small seeds often go in without them, comes from an excerpt of the paper given by a search tool; the paper
  itself could not be opened. Three pushes for each piece, and one cheek after the other, are a stylization.
- **How the pouches are emptied**: that it uses the forepaws was seen only in a search result. Emptying them over the dish, without the paws at the cheeks, closes the loop and is a stylization; a hamster empties
  them at its store.
- **The gait in a wheel**: the footage shows a walk on a treadmill. The order of the feet is taken over to the run, and the speed is slowed.
- **That it is the hamster most kept in Japan**: no survey was found.
- The dish, and the color of the wheel, are props of the drawing.
