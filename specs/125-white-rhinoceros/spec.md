# Feature Specification: White rhinoceros spinner

**Feature Branch**: `125-white-rhinoceros` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want the animals implemented down to those that are
famous but take some care to be told apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                              |
| ---------------------------- | ------------------------------------------------------------ |
| English name / Japanese name | White rhinoceros / シロサイ                                  |
| Scientific name              | _Ceratotherium simum_                                        |
| Classification               | Mammalia, Perissodactyla, Rhinocerotidae                     |
| Distribution                 | Mostly South Africa; also Namibia, Kenya, Botswana, Zimbabwe |
| Conservation status          | IUCN: Near Threatened (2020)                                 |
| Why chosen                   | Known around the world by its two horns                      |

What makes this species distinctive:

- **A long head carried low, with a broad, flat lip** to graze with, and **a hump on the neck**.
- **Two horns**, one behind the other, the front one longer.
- **It wallows, then rubs the mud off** on stumps polished by years of use.

## Behavior options (`behavior`)

| ID         | Name                        | Description                                                       | Default |
| ---------- | --------------------------- | ----------------------------------------------------------------- | ------- |
| `rub`      | Rubbing its face on a stump | Slides its cheek up and down a worn stump; dried mud crumbles off | ✔       |
| `oxpecker` | Oxpecker on its back        | Grazes while a red-billed oxpecker hops along its back to an ear  |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                               | Default |
| -------- | ------ | ---------------------------------------- | ------- |
| `normal` | Normal | Gray hide, brown mud on belly, legs, jaw | ✔       |

One: hides run from yellowish brown to slate gray; no color form was found.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a rhinoceros that rubs (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a rhinoceros rubs its face on a stump, heavily and at ease.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** it is shown, **Then** both horns, the low head and the hump are seen.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors in mono at 32 px, **When** a frame is seen, **Then** the bird on the back or the stump under the head tells which it is.

### Edge Cases

- **Small sizes**: At 32 px head, bird and ear still move, and the stump is a gray post. At 16 px a horned head on a barrel is left in `rub`, a bird on a
  block in `oxpecker`.
- **Neighbors in mono at 32 px**: the hippopotamus has no horns; the pig a curled tail and a snout; the brown bear rubs its back, upright.
- **The black rhinoceros** has a pointed lip, a short forehead, no hump, and holds its head up.
- **Reduced motion**: `rub` rests in the middle of a stroke, eye shut; `oxpecker` with the bird on the rump.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The rhinoceros MUST be seen from the side: a barrel of a trunk on four short legs, a hump on the neck, a lower rise over the back,
  a smooth hide with folds at neck and legs only. Each near foot MUST show three hooves.
- **FR-002**: The head MUST be long and hang from the hump. Its end MUST be broad: a straight front and a flat underside that meet at a blunt corner.
  Two curved horns MUST stand on it one behind the other, the front one clearly longer.
- **FR-003**: Both ears MUST be tubes that open upward, the near one with a dark rim for its hair. The tail MUST end in a tuft and sway.
- **FR-004**: Dried mud MUST cover belly, legs and jaw, on trunk and near legs with one uneven edge without a step, and leave neck, back and horns free.
- **FR-005**: In `rub` a short stump MUST stand on the far side of the head, its top paler, where it is worn. The far cheek MUST lie on that top
  at every time, with the head in front of the wood. No horn may touch the stump.
- **FR-006**: The head MUST slide down and up three times, neck and head turning together, then rest for a moment. The trunk MUST give a
  little with every stroke, later than the head, the legs lean with it, and no foot may move.
- **FR-007**: At the bottom of every stroke crumbs of mud MUST break off beside the wood, fall to the ground, lie there and fade.
- **FR-008**: The eye MUST be shut, a line, while it rubs, and open in the rest, when one ear flicks twice.
- **FR-009**: In `oxpecker` the lip MUST be down at the grass, the head nod and the trunk give. The bird, brown with a red bill, MUST stand on the
  back, hop forward from rump to hump, peck at the hide on the way, then at the near ear.
- **FR-010**: After the pecks the near ear MUST swing forward twice, clear of the far one. The bird MUST fly back to the rump, level, with beating wings,
  facing the way it goes, and turn round only at the top of a hop.
- **FR-011**: In mono, animal, mud, horns and bird MUST be ink; folds, hooves, mouth, eye, the inside of the ear and the bird's belly paper. The ground MUST be a
  thin line, the stump an outline full of grain.
- **FR-012**: These MUST NOT be drawn or said: a horn rubbed on wood (with it bulls mark a territory), armor plates, a single horn, a pointed
  lip, a white hide, wounds, a cut horn.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "rhinoceros" within a second.

## Sources

Opened on 2026-12-28 and 29.

- San Diego Zoo Wildlife Alliance, fact sheet: [behavior](https://ielc.libguides.com/sdzg/factsheets/whiterhino/behavior): "Rubbing various body parts on stumps, boulders, and bushes is commonly
  observed afterward wallowing"; the head held close to the ground; horns rubbed on things as marking; the oxpecker climbs on rhinos,
  "even into ears and nostrils". [Characteristics](https://ielc.libguides.com/sdzg/factsheets/whiterhino/characteristics): three hoofed toes, hair at ears and tail, and the marks against the black
  rhinoceros.
- [IUCN assessment](https://rhinoresourcecenter.com/wp-content/uploads/2025/06/1589193466.pdf) (Emslie 2020): countries, Near Threatened.
- [Goode & Lautenbach 2001](https://rhinoresourcecenter.com/library/references/white-rhinos-growing-up/): a cow rubbed first her face, then neck, side and rump on a much used post.
- [International Rhino Foundation](https://rhinos.org/blog/how-does-a-rhino-scratch-his-nose/) (caption): a stump polished smooth by years of use after mud baths.
- [Londolozi](https://blog.londolozi.com/?p=45606): the post is a fallen tree or an upright old stump; it takes off dead skin and ticks. [South Africa Online](https://southafrica.co.za/white-rhino-behaviour.html): dried mud.
- [PeerJ 2018](https://doi.org/10.7717/peerj.4520): "very effective tick removers"; white rhinoceroses were the host in 13.3 % of the records of red-billed oxpeckers.
- [Wikipedia](https://en.wikipedia.org/wiki/White_rhinoceros): colors.
- Footage (previews, watched only): [a calf in Nairobi Park](https://depositphotos.com/video/white-rhinoceros-ceratotherium-simum-calf-scratching-tree-nairobi-park-kenya-184135928.html): its cheek goes up along a thin living tree, then the head is in front of
  the trunk, as drawn; it steps along, eye open. [An adult in Kruger, 42 s](https://www.gettyimages.com/detail/video/shot-of-rhino-rubbing-horn-on-log-kruger-national-stock-video-footage/551930231): the end of a branch between the bases of the horns (the title
  calls it horn rubbing), up and down, then at the forehead; three steps, eyes narrowed, an ear turning. The black rhinoceros (Getty Images
  146018080): 1 to 1.5 s a stroke.
- Oxpeckers (Getty Images 1369303729, 875156640, 1369301951, 2309353521): half inside the ear of a grazing one; an ear that swings forward; four
  red-billed ones on neck and hump; yellow-billed ones, a sister species, that hop over the back.
- Photographs from the side: iNaturalist [394037620](https://www.inaturalist.org/observations/394037620) (length 1.9 times the height),
  [100493443](https://www.inaturalist.org/observations/100493443) (two birds on the back), [79855595](https://www.inaturalist.org/observations/79855595) (mud on the lower half only).

**Stylized**:

- The trunk is shortened, the hump raised, head, horns and ears are large; the bird is nearly 4 times too large.
- The eye is shut while it rubs; on film it is open or narrowed. The feet stay planted; on film it steps now and then.
- The mud is one neat band. The crumbs are large.
- Number and pace of the strokes and the bird's round are composed.

**What could not be confirmed**:

- An adult with its cheek on a short stump, on film: the calf rubs on a thin tree.
- That the ear swings because of the pecks: both were seen, not one after the other.
