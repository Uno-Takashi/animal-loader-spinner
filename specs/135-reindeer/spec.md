# Feature Specification: Reindeer spinner

**Feature Branch**: `135-reindeer` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2027-01-02

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (As far as the famous animals that take care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md)

## Species profile

|                              |                                                   |
| ---------------------------- | ------------------------------------------------- |
| English name / Japanese name | Reindeer / トナカイ                               |
| Scientific name              | _Rangifer tarandus_                               |
| Classification               | Mammalia, Artiodactyla, Cervidae                  |
| Distribution                 | Northern Europe, Siberia, North America (caribou) |
| Why chosen                   | Known everywhere from Christmas                   |

What makes this species distinctive:

- **Antlers that sweep back and bow forward**, with a branched tine over the face. Females have them too.
- **A deep neck**, pale, with a hanging mane, carried level with the back.
- **Broad hooves**, white hair above them.
- **It digs its food out of the snow.**

Drawn is a female or a young male in midwinter, when grown males have mostly shed their antlers.

## Behavior options (`behavior`)

| ID       | Name                     | Description                                                                | Default |
| -------- | ------------------------ | -------------------------------------------------------------------------- | ------- |
| `crater` | Dig through snow to feed | Strokes the snow away with a forefoot, eats in the hollow, raises its head | ✔       |
| `trot`   | Trot                     | Trots over the snow, diagonal legs together                                |         |

## Morph options (`morph`)

Colors of the coat; none is a breed.

| ID       | Name   | Appearance                                                                                 | Default |
| -------- | ------ | ------------------------------------------------------------------------------------------ | ------- |
| `normal` | Normal | Gray-brown; neck, shoulder and belly pale, a dark band on the flank, legs dark, feet white | ✔       |
| `white`  | White  | White, with brown antlers, dark eyes and pale brown hooves                                 |         |
| `dark`   | Dark   | Blackish brown with a dark belly; neck and mane tan                                        |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a reindeer that digs in the snow (Priority: P1)

**Acceptance Scenarios**:

1. **Given** one cycle, **Then** strokes of a forefoot, a meal in the hollow and a raised head are seen.
2. **Given** a size of 32 pixels, **Then** the ground is snow, not water.

---

### User Story 2 - Reads as the same animal in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 32 pixels, on a light or a dark page, **Then** it is no sika deer, moose or horse.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "trot" in any morph, **Then** a trotting reindeer is recognized.

---

### Edge Cases

- With reduced motion, "crater" stops in a stroke, the foot folded back and the wrist ahead of it, the snow in the air; "trot" stops with a forefoot and the hind foot of the other side reaching forward.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The reindeer MUST be drawn from the side, facing right, trunk and visible leg about equally deep. With the head up, the neck MUST be level with the back and more than half as deep as the trunk. A ragged mane MUST hang from it, within 20° of straight down in every pose. The muzzle MUST be blunt and the hooves broader than the legs.
- **FR-002**: Each antler MUST be longer than the head, run back from the brow, bow forward to its tip and bear tines. A branched brow tine MUST reach forward over the face. The antlers MUST stay on the head in every pose, clear of trunk and ground. An ear MUST be seen behind them.
- **FR-003**: The wrists MUST bend forward and the hocks back. All pieces of the body MUST stay joined.
- **FR-004**: In "crater" the front of the trunk MUST sink before the near forefoot leaves the snow. Three times, at 1.5–2 strokes a second, the foot MUST land on the floor of the hollow within a hoof's width of the muzzle, sweep back under the chest and come forward again. In the air the forearm MUST point forward and the lower leg hang within 40° of upright, the sole turned back. The other three hooves MUST NOT move.
- **FR-005**: Then the foot MUST stand at the edge of the hollow, clear of the muzzle, while that stays in the hollow for at least 1.3 seconds and the jaw works. The foot MUST step back through the air first, the head rise after it, and the reindeer chew with its head level with its back.
- **FR-006**: Each stroke MUST throw lumps of snow. They MUST come out on the tail side of the foot, fly back in an arc under the belly, stay clear of hooves and legs, and sink in at a small heap before the next landing. They MUST NOT fade, or fly without a stroke. The ground MUST be an uneven line, broken at both ends, in color above a paler mass, both lighter than the brown coat.
- **FR-007**: In "trot" each forefoot MUST move with the hind foot of the other side. A standing hoof MUST move with the ground, and twice in a stride all hooves MUST be in the air. The neck MUST be stretched forward, the antlers above the back.
- **FR-008**: The coats MUST be those of the morph table.
- **FR-009**: The poses at rest MUST be those of the edge cases, and poses of the cycle.
- **FR-010**: The line around the body, the antlers and the snow MUST be seen on a white and on a dark page. The far legs above the hooves and the far antler MUST be darker than the near ones.
- **FR-011**: Mono MUST draw reindeer and snow in ink. A paper line at least 0.9 units wide MUST part the near foreleg from trunk, head and far leg, and the far legs from the trunk. The antlers MUST have no such line of their own. The eye MUST be paper with a glint in ink.
- **FR-012**: It MUST NOT have a red nose, a harness or sled, spots or the broad antlers of a moose.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "reindeer" within a second.

## Assumptions

- Stylized: the head is one and a half times as large as on film, the antlers twice.
- Only the near forefoot digs; in life both do.
- Chosen: three strokes for 6.8 to 9.5, a meal of 1.6 seconds for 21 to 29, the head raised after every round.
- The hollow is open already. What it eats is not shown.
- The snow is four lumps; on film a spray.
- The trot has one stride a second: chosen. Its forelegs land 23° ahead of upright, on film 35–37°: the frame has no room for more.
- The dark coat is from two animals on film.

## Sources

- At an open crater 6.8 or 9.5 pawings, then 21.5 or 29.4 seconds of eating; 1.5 or 1.7 pawings a second, both front feet equally: Kumpula, J. et al. (2004), _Arctic_ 57: 273–278, [PDF](https://journalhosting.ucalgary.ca/index.php/arctic/article/download/63564/47500/182045) (read)
- 2.0 leg movements a second, a sweeping motion in softer snow: Collins, W. B. & Smith, T. S. (1991), _Arctic_ 44: 217–222, [PDF](https://journalhosting.ucalgary.ca/index.php/arctic/article/download/64595/48509/183986) (read)
- Trot: diagonal limbs in phase, sometimes all four in swing: Li, G. et al. (2020), _PeerJ_ 8: e10278, [doi:10.7717/peerj.10278](https://doi.org/10.7717/peerj.10278) (read)
- White feet; the largest males shed their antlers in October, small ones and barren females in April: [Alaska Department of Fish and Game](https://www.adfg.alaska.gov/static/education/wns/caribou.pdf) (read)
- Shape of the antlers, distribution, lichen as winter food: [Wikipedia, Reindeer](https://en.wikipedia.org/wiki/Reindeer) (read)
- White reindeer in a Finnish herd: Lauvergne, J.-J. & Nieminen, M. (2011), _Rangifer_ 31: 155–159, [doi:10.7557/2.31.1.2039](https://doi.org/10.7557/2.31.1.2039) (abstract)
- A darker belly with two variants of MC1R: Våge, D. I. et al. (2014), _Animal Genetics_ 45: 750–753, [doi:10.1111/age.12187](https://doi.org/10.1111/age.12187) (abstract)
- Digging (previews of iStock): [2285239122](https://www.istockphoto.com/video/gm2285239122-697066542) (six strokes of one foot, 1.8 a second; the foot steps back, the head rises five seconds later), [2207419649](https://www.istockphoto.com/video/gm2207419649-624658222) (six strokes, slowed: the wrist ahead, the lower leg 15–40° back), [2281269184](https://www.istockphoto.com/video/gm2281269184-693165181) (snow back under the belly; the foot beside the muzzle during the meal)
- Head raised, chewing: [1455763784](https://www.istockphoto.com/video/gm1455763784-491004739)
- Proportions and coat: [1373128822](https://www.istockphoto.com/video/gm1373128822-442060091), [1218408352](https://www.istockphoto.com/video/gm1218408352-356017686) (trotting, neck forward), [2096997252](https://www.istockphoto.com/video/gm2096997252-566151000) (reach of the legs)
- White and dark: [2097119065](https://www.istockphoto.com/video/gm2097119065-566159988) (both), [2163354280](https://www.istockphoto.com/video/gm2163354280-583707053) (dark), [2281269843](https://www.istockphoto.com/video/gm2281269843-693165418) (white)

What could not be confirmed:

How the trunk moves before the first stroke, how the mane swings, how long a stride of the trot lasts.
