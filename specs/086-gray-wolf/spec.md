# Feature Specification: Gray wolf spinner

**Feature Branch**: `086-gray-wolf` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------- |
| English name / Japanese name | Gray wolf / タイリクオオカミ                                                 |
| Scientific name              | _Canis lupus_                                                                |
| Classification               | Mammalia, Carnivora, Canidae                                                 |
| Distribution                 | Eurasia and North America                                                    |
| Why chosen                   | Known on every continent, from tales as much as from nature, and by its howl |

What makes this species distinctive:

- **It howls**, head up and muzzle to the sky, to find its pack and to keep other packs away.
- **It trots**, tirelessly, for long distances.
- **Long legs, a thick neck, a broad muzzle and a straight, bushy, hanging tail** with a dark tip; a dark back over a pale underside; light yellow
  eyes.

The closest spinner is the Shiba Inu ([038](../038-shiba-inu/spec.md)): a curled tail, dark eyes, and no motion that raises the muzzle. The wolf's
tail hangs and its eyes are yellow.

## Behavior options (`behavior`)

| ID     | Name | Description                                                                                                          | Default |
| ------ | ---- | -------------------------------------------------------------------------------------------------------------------- | ------- |
| `howl` | Howl | Standing, it howls with the muzzle up, ears back and eyes shut; the head comes down, it looks ahead, and howls again | ✔       |
| `trot` | Trot | Diagonal legs move together; the ground passes below                                                                 |         |

## Morph options (`morph`)

Coats of wild wolves, not breeds. Only colors differ.

| ID       | Name   | Appearance                                                      | Default |
| -------- | ------ | --------------------------------------------------------------- | ------- |
| `normal` | Normal | Gray with a dark back, pale underside and face, buff legs       | ✔       |
| `black`  | Black  | Near black, paler below; common in the forests of North America |         |
| `white`  | White  | Cream white, as in the Arctic                                   |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a wolf by its howl (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** it appears, **Then** a wolf that howls is recognized from the first frame.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** the wolf howls, **Then** the open mouth is seen as a gap in the silhouette.

### User Story 3 - Choose a behavior and a coat (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `black` on a dark page or `white` on a white one, **When** it is viewed, **Then** the outline is complete.

### Edge Cases

- **Small sizes (16–24 px)**: The raised muzzle, the hanging tail and the four legs have to be left; face and toes may be lost.
- **Reduced motion**: `howl` rests in the howl; `trot` rests standing, looking ahead.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The wolf MUST be seen from the side, facing right, over more than half of the width of the frame.
- **FR-002**: It MUST have long legs, over half of the height of the back, with wrist and hock low, at about a fifth and a quarter of that height;
  and a bushy tail that hangs behind the hind legs, nearly straight, and never rises over the back.
- **FR-003**: Back and tail tip MUST be darker than the body, and face and underside lighter. The eye MUST be yellow, with a dark rim and a dark pupil.
- **FR-004**: In `howl` the muzzle MUST point 50 to 75 degrees upward for over a third of the cycle, with the mouth open, and then come down to the
  level with the mouth shut. The inside of the mouth is red, not black.
- **FR-005**: In the howl both ears MUST turn back and the eye MUST be a closed line; between howls the ears stand and the eye is open.
- **FR-006**: Within the howl the muzzle MUST rise a little more and the jaw MUST move; before the howl the chest MUST fill.
- **FR-007**: In `howl` all four paws MUST stand still on the ground.
- **FR-008**: In `trot` the diagonal legs MUST move together, and the other pair half a stride later.
- **FR-009**: In `trot` a paw that carries weight MUST move with the ground, and the hind paw MUST land close to the print of the forepaw of its side.
- **FR-010**: No leg may come off the trunk. The wrist MUST NOT bend backward, the hock MUST point back and the knee forward.
- **FR-011**: In mono, paper lines MUST part the lips while the mouth is shut, and the near legs from what lies behind them.
- **FR-012**: The coats MUST be gray with buff legs, near black and near white. Each MUST have a rim around the whole animal
  that holds on a white and on a dark page.
- **FR-013**: These MUST NOT be drawn: a moon, a curled tail, bared teeth or a jagged edge at the mouth, blue eyes (only pups have them).

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "wolf" within a second.

## Sources

Opened on 2026-12-26.

- [US National Park Service, Why Wolves Howl](https://www.nps.gov/articles/why-wolves-howl.htm), on wild wolves in Yellowstone: a male "threw up his
  head and howled", trotted on and howled again; his pack followed.
- [International Wolf Center, FAQ](https://wolf.org/wolf-info/basic-wolf-info/wolf-faqs/): wolves find members of their pack by howling; the howl
  is "a clear warning to neighboring wolves to stay away"; "a tireless, ground-eating trot when traveling", about five miles per hour. Its page on
  [communication](https://wolf.org/wolf-info/basic-wolf-info/biology-and-behavior/communication/): they do not howl at the moon.
- [F. H. Harrington for NOVA](https://www.pbs.org/wgbh/nova/wolves/howl.html): a long-distance contact and reunion call; no evidence that it is meant
  for the moon.
- [US National Park Service, Life of a Wolf](https://www.nps.gov/articles/life-of-a-wolf.htm): "they usually trot along at 5 mph".
- [Animal Diversity Web](https://animaldiversity.org/accounts/Canis_lupus/): "pure white in Arctic populations"; back darker, underparts whitish,
  muzzle, ears and limbs cinnamon, tip of the tail nearly pure black; the black phase is brown to black above and paler below; broad snout.
- [Ueda et al. 2014](https://doi.org/10.1371/journal.pone.0098217), _PLoS ONE_ 9: e98217: bright yellow irises in a dark lid rim, equally light in
  arctic, Canadian and Mexican wolves; pups have dark irises, and an older source calls them blue.
- [Anderson et al. 2009](https://doi.org/10.1126/science.1165448), _Science_ 323: 1339–1343 (abstract only): black North American wolves have the
  mutation from dogs; frequent in forests.
- [Clip from the Wolfcenter Dörverden](https://commons.wikimedia.org/wiki/File:Wolfsgeheul_Wolfcenter_D%C3%B6rverden.webm), captive: two wolves
  howl lying down, seen from the side: muzzle steeply up, mouth open and held, the jaw moving a little, body still. The ones that sit and stand do not
  raise the muzzle.
- Photographs of standing wolves that howl, from the side: [a wild male in Yellowstone](<https://commons.wikimedia.org/wiki/File:Alpha_male_(712)_of_the_Canyon_pack_in_the_Lower_Geyser_Basin_(16700074426).jpg>),
  [a gray one](https://commons.wikimedia.org/wiki/File:Howling_wolf_01.jpg) and
  [an arctic one](https://commons.wikimedia.org/wiki/File:Canis_lupus_arctos_howling.jpg) in captivity: ears turned back, eyes narrowed, tail down.
  The heights of wrist and hock are measured on the first.
- Names: [iNaturalist](https://www.inaturalist.org/taxa/42048) and the Wikipedia articles in each language.

**What could not be confirmed**:

- The order of the motion (ears, eyes, jaw) and its rhythm are by eye; no clip shows a whole howl of a standing wolf from start to end.
- Eyes fully shut: photographs show them narrowed.
- The hind paw in the print of the forepaw is from guides to animal tracks, seen in search results only. The angles of the legs are by eye, from the general
  definition of a trot; the clips found show wolves too small, or walking.
- A stride takes 1 s here, slower than in nature.
- The white spot many black wolves have on the chest is left out. The buff of the legs stands for the cinnamon of the source.
