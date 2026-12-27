# Feature Specification: Common ostrich spinner

**Feature Branch**: `100-ostrich` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                   |
| ---------------------------- | ----------------------------------------------------------------- |
| English name / Japanese name | Common ostrich / ダチョウ                                         |
| Scientific name              | _Struthio camelus_; drawn is the Masai ostrich, _S. c. massaicus_ |
| Classification               | Aves, Struthioniformes, Struthionidae                             |
| Distribution                 | Africa; the Masai ostrich in Kenya, Tanzania and Uganda           |
| Why chosen                   | The largest living bird and the fastest on land, known everywhere |

What makes this species distinctive:

- **Two toes on each foot**, the inner one larger and with a big nail. All other birds have three or more.
- **Long legs and a long neck, both nearly bare**, on a heavy feathered body; pink in the male Masai ostrich.
- **A small flat head** with a short wide bill and the largest eyes of any bird.
- **Loose white plumes** on short wings and tail; the male is black, the female gray-brown.

The Somali ostrich (_S. molybdophanes_), a species of its own, has a blue-gray neck and thighs.

## Behavior options (`behavior`)

| ID         | Name     | Description                                                                             | Default |
| ---------- | -------- | --------------------------------------------------------------------------------------- | ------- |
| `run`      | Run      | From the side: long strides on two toes, body and head level                            | ✔       |
| `kantling` | Kantling | From the front: low on his hocks, the male swings his neck and raises each wing in turn |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                                    | Default |
| -------- | ------ | ----------------------------------------------------------------------------- | ------- |
| `male`   | Male   | Black body, white wing plumes and tail, pink neck and legs, a white neck ring | ✔       |
| `female` | Female | Gray-brown body, pale brownish plumes, dull beige-pink skin                   |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a running ostrich (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one stride is watched, **Then** a big bird with a long upright neck runs on long
   bare legs.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the legs cross, **Then** neck, body, tail and both legs are told apart.

### User Story 3 - Choose a behavior and a sex (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors side by side, **When** both are watched, **Then** they are told apart at a glance, at rest too.
2. **Given** `morph="female"`, **When** she runs, **Then** nobody takes her for the male.

### Edge Cases

- **Small sizes (16–24 px)**: In `run` neck, body and stride are still seen; in `kantling` the neck beside a wide body and the wing
  that is up.
- **Reduced motion**: `run` rests as one foot pushes off and the other leg reaches forward; `kantling` with the neck to one side, the
  opposite wing up.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: In `run` the bird MUST be seen in profile, facing right, from the head to the toes, over more than two thirds of the
  frame each way.
- **FR-002**: The neck MUST be slender and bare, over 1.3 times as long as the head with the bill; the male's has a white ring where the
  feathers begin. The head MUST be small and flat, the bill short and blunt with a straight gape, the eye large and dark, with lashes.
- **FR-003**: The legs MUST be bare from the flank down. The joint in the middle of the leg is the ankle: it MUST bend backward only.
  Each foot MUST have two toes, the inner one thicker and longer and with the only nail.
- **FR-004**: In `run` each foot MUST stand on the ground for about 40 % of the stride and move back with the ground without sliding.
  The other leg follows half a stride later; twice in a stride both feet are in the air. In the air the
  ankle MUST rise behind and the foot be drawn up under it, then the leg reaches forward.
- **FR-005**: In `run` body and head MUST keep nearly level and the neck upright. The wing stays at the flank and the tail is up;
  both only give a little with the steps.
- **FR-006**: In `kantling` the male MUST face the viewer, wider than high, his hocks on the ground and the belly off it. The neck MUST
  swing to both sides, the head upright near the height of the back and in profile at each end. The wing on that side
  MUST be low, its plumes at the ground, and the opposite one raised. As the head crosses the middle, the raised wing MUST come down;
  both lie on the ground, then the other one rises.
- **FR-007**: In `kantling` the bird MUST be the male in every morph; `color` and `secondaryColor` change him as they do in `run`.
- **FR-008**: In mono the bird MUST be ink, with paper lines around the near thigh, the wings and the tail, wider ones below the near shank and
  foot and around the front figure's neck and wings, and a paper eye with an ink glint. The ring is left out.
- **FR-009**: These MUST NOT be drawn: a third toe, a joint that bends forward in the middle of the leg, a head in the sand, wings
  that beat as if to fly, a displaying female, a ring on the female, a blue-gray neck.
- **FR-010**: The outline MUST be seen on white and on dark pages; a rim holds the dark body and the white plumes.
- **FR-011**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "ostrich" within a second.

## Sources

Opened on 2026-12-26 and 27.

- [Hutchinson et al. 2015](https://doi.org/10.7717/peerj.1001), _PeerJ_ 3: e1001: a foot is down for 42 % of the stride, for 29 % near top speed. Its
  [Movie S1](<https://commons.wikimedia.org/wiki/File:Musculoskeletal-modelling-of-an-ostrich-(Struthio-camelus)-pelvic-limb-influence-of-limb-peerj-03-1001-s007.ogv>),
  a measured run at 3.46 m/s, gave the angles of the legs.
- [Rubenson et al. 2004](https://doi.org/10.1098/rspb.2004.2702), _Proc. R. Soc. B_ 271: 1091–1099, abstract only: an aerial phase at higher speeds,
  none at intermediate ones.
- [Schaller 2009](https://archiv.ub.uni-heidelberg.de/volltextserver/8852/), thesis, abstract only: third and fourth toe, a claw on the third only,
  the joint above the toes always raised.
- [San Diego Zoo](https://animals.sandiegozoo.org/animals/ostrich): wings balance the run, "especially if they suddenly
  change direction"; the courting male sinks down and waves one wing, then the other; two toes; no heads in the sand.
- [Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/ostrich): eyes 5 cm wide, lashes, wispy feathers on head and neck.
- [MSD Veterinary Manual](https://www.msdvetmanual.com/multimedia/image/kanteling-ostrich): on his hocks, he fans both wings and swings the head at the level of the back.
- [Mukhtar et al. 2017](<https://jwpr.science-line.com/attachments/article/41/J%20World%20Poult%20Res%207(2)%2072-78,%202017.pdf>), _J. World Poult.
  Res._ 7: 72–78: kantling in courtship and between males over territory.
- [Bolwig 1973](https://doi.org/10.2307/1366538), _Condor_ 75: 100–105, an excerpt only: the wing on the side the head goes to is lowered, the other
  raised high.
- Wikipedia, [Common ostrich](https://en.wikipedia.org/wiki/Common_ostrich) and [Masai ostrich](https://en.wikipedia.org/wiki/Masai_ostrich):
  colors of the sexes, neck ring, nail, about 70 km/h.
- Footage: [a pair running](https://commons.wikimedia.org/wiki/File:Ostrich_running.ogv), Ngorongoro, real time: body level, neck upright, tail up.
- Footage: [a male kantling](https://commons.wikimedia.org/wiki/File:Struisvogel_paringsdans_libtheora.ogg), in a park, from the front, real time: a
  full swing takes 2 s. He is about twice as wide as high. At each end the head is seen from the side or
  hidden, the wing below it on the ground; in the middle the crown is level with the back.
- Photographs: [a male running](<https://commons.wikimedia.org/wiki/File:Common_ostrich_(Struthio_camelus_australis)_male_running_composite.jpg>),
  Namibia; [two running](https://commons.wikimedia.org/wiki/File:Two_Ostrich_Running.jpg), their bare necks about twice as long as the heads;
  [a pair](<https://commons.wikimedia.org/wiki/File:Masai_Ostrich_(7515523078).jpg>) and
  [a head](https://commons.wikimedia.org/wiki/File:Male_Struthio_camelus_massaicus_closeup.jpg) of the Masai ostrich.

**What could not be confirmed**:

- The angles come from one measured slow run; at a sprint the foot is down more briefly.
- The outer toe: the National Zoo gives both toes a claw; drawn without one, after Schaller.
- Kantling by a female: seen once in captivity, doubted by the review that mentions it.

**Stylized**: head, eye and feet are larger than life, both motions slower. In `kantling` the neck is stretched to the side, a little above the back in
passing; in life it is laid back and mostly hidden. The tail, often stained brown in life, is out of sight there.
