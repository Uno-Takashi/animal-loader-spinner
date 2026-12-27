# Feature Specification: Sheep (Suffolk) spinner

**Feature Branch**: `104-sheep` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                       |
| ---------------------------- | --------------------------------------------------------------------- |
| English name / Japanese name | Sheep (Suffolk) / ヒツジ（サフォーク）                                |
| Scientific name              | _Ovis aries_                                                          |
| Classification               | Mammalia, Artiodactyla, Bovidae                                       |
| Distribution                 | Domestic; one of the most numerous breeds                             |
| Why chosen                   | White fleece, bare black face, black legs: the sheep of picture books |

The animal is a lamb of about two months, still of an age to play. A Suffolk is born dark and turns white as the wool grows, all
but face and legs. Its tail is long: it has not been docked.

What makes this species distinctive:

- **Lambs spring** off the ground several times in a row, for play.
- **A fleece of locks**, a bare head and thin bare legs with cloven hooves.
- **Long pupils that stay level**: when the head goes down to graze, the eyes turn back in it.

## Behavior options (`behavior`)

| ID       | Name      | Description                                                                   | Default |
| -------- | --------- | ----------------------------------------------------------------------------- | ------- |
| `spring` | Springing | Crouches, jumps with the front first, hangs in the air, lands on the forelegs | ✔       |
| `graze`  | Graze     | Nips off grass with jerks of the head, then lifts it for a moment             |         |

## Morph options (`morph`)

| ID            | Name        | Appearance                                                             | Default |
| ------------- | ----------- | ---------------------------------------------------------------------- | ------- |
| `black-faced` | Black-faced | White fleece, black head and legs: the Suffolk                         | ✔       |
| `white`       | White       | Head and legs pale too: the White Suffolk, bred in Australia from 1977 |         |
| `black`       | Black       | A black-fleeced Suffolk                                                |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a lamb that springs (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a woolly lamb springs up from a meadow and lands again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** the default morph is shown, **Then** a solid head, an open round trunk and four legs are left.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the morph `white`, **When** either behavior runs, **Then** head and legs are pale and everything moves as before.

### Edge Cases

- **Small sizes (16–24 px)**: Eye, mouth, hooves and locks may be lost.
- **Reduced motion**: `spring` rests at the top, all legs off the ground; `graze` in the middle of a jerk, a tuft at the lips.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The sheep MUST stand in profile, facing right, on a meadow: trunk and neck with a scalloped outline, the trunk about as long
  as the withers are high.
- **FR-002**: Head, ears and the legs below knee and hock MUST be bare, without wool or horns; every hoof MUST have a cleft. The ears MUST stand
  out backward and to the side, hanging a little, thrown up to about level at the landing, never upright.
- **FR-003**: The eye MUST be brown to amber with a pupil wider than high.
- **FR-004**: Order of `spring`: a crouch with the hocks bent and the rump low; the head goes up and the FOREFEET leave the ground first; the
  hind legs stretch and push off last, the trunk tilted steeply up; at the top the trunk is about level and all four legs hang almost straight;
  the trunk tips forward and the FORELEGS touch down first, straight, one just before the other; the hind feet follow, and the legs give.
- **FR-005**: A foot on the ground MUST NOT slide. The rise MUST slow down toward the top and the fall speed up from there.
- **FR-006**: The tail MUST be slim and reach the hock when it hangs. It MUST hang in the crouch, stream out behind in the air and still trail at
  the landing, never above the back. The shadow MUST shrink with height.
- **FR-007**: In `graze` all feet MUST stand, the neck slope down, the head more steeply, the muzzle in the grass at every bite.
- **FR-008**: Five times the head MUST sink and jerk forward and up by about 0.4 of its length, the blades bending with it; the first bite MUST
  leave short blades there and a tuft at the lips. Then the head MUST lift once for a moment, while the jaw chews and the tuft gets shorter.
- **FR-009**: In `graze`, and as far as the head tilts in `spring`, the pupil MUST be turned back toward level.
- **FR-010**: `white` MUST have a pale head and pale legs, `black` a dark fleece that can be told from the darker face.
- **FR-011**: In mono, `black-faced` MUST have a paper fleece with ink lines, head and lower legs ink; `white` is paper all over; `black` ink, its
  parts split by paper lines. Paper lines MUST part ear from head, and leg from leg.
- **FR-012**: These MUST NOT be drawn: horns, wool on the face, upper front teeth, a stump of a tail, a twist in the air.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "sheep" or "lamb" within a second.

## Sources

Opened on 2026-12-28.

- [Augustsson 2014](https://stud.epsilon.slu.se/13350/1/Augustsson_S_180314.pdf), thesis, SLU, on Gute, Texel and crossbred lambs, some part
  Suffolk: the jump lifts the body "several times in a row, through a springing motion by the legs", the body "rather stiff". Gute lambs
  played most at 51 to 75 days; play fell by the twelfth week.
- [Chapagain 2012](https://stud.epsilon.slu.se/4597/1/chapagain_d_120814.pdf), thesis, SLU: "stiff legged jumping motions", commonly with twists.
- [Suffolk standard](https://www.suffolks.org/breed-information.html): head free of wool, black hair, long ears that hang, no horns; legs black from
  knee and hock down, hooves black.
- [Suffolk sheep](https://en.wikipedia.org/wiki/Suffolk_sheep) and [White Suffolk](https://en.wikipedia.org/wiki/White_Suffolk), Wikipedia, after Porter et al. 2016: numbers, origin.
- [Burns 1954](https://doi.org/10.1017/s002185960004538x) (abstract): the black birth coat of Suffolk lambs passes, as the follicles stop
  making pigment about birth.
- [Tearle et al. 2024](https://doi.org/10.1111/age.13495) (abstract): black-fleeced Suffolk sheep.
- [Banks et al. 2015](https://doi.org/10.1126/sciadv.1500391): horizontal pupils; in sheep the eyes turned back by at least 0.7 of the tilt of the head.
- [Avedik et al. 2023](https://doi.org/10.1002/jmor.21554): ruminants have no upper incisors. [NC State Extension](https://content.ces.ncsu.edu/sheep-facts): a hard pad
  stands in their place in sheep.
- Footage of springing lambs: [a black lamb in a barn](https://archive.org/details/jumpinglittlebabylambjackimp3juices.com1) (28 to 30 s, two springs almost
  on the spot), [white lambs](https://archive.org/details/crazycutebabylambplayingandjumpinghavealotoffun) (69 to 71 s, a row, one every 0.4 to 0.55 s) and
  [lambs on Dartmoor](https://commons.wikimedia.org/wiki/File:Playful_Lambs,_Dartmoor.webm) (17 s). In all three: forefeet off first, trunk tilted
  25 to 40°, hind legs last, all four off for 0.1 to 0.15 s, landing on the forelegs. The legs are almost straight in the first; in the others
  the hind legs are drawn up before the landing. Tail at the landing: back and down, level, up.
- Footage of grazing: [Scottish Blackface](https://commons.wikimedia.org/wiki/File:Saerbeck_-_Wildfreigehege_N%C3%B6ttler_Berg_-_Scottish_Blackface_01_ies.webm) (44 to 60 s): neck about 35° below level, head about upright;
  a jerk forward and up by a tenth of the head about every 0.6 s; the muzzle stays down throughout. [A lamb](<https://commons.wikimedia.org/wiki/File:Lamb_(27475688241).jpg>) grazing.

**Stylized**:

- One spring takes 2 s, not half a second, lifts the feet by about 0.4 of the height at the withers, and is made on the spot.
- The head is about a fifth larger than in the photographs. The locks are drawn as scallops; a lamb's wool is shorter and closer.
- The eye is larger than in life and lighter than a lamb's dark brown, so that the level pupil can be seen.
- The jerk in `graze` is about four times as large as in the footage, and the lift of the head is added: no clip shows one.
- The black fleece is drawn browner and lighter than the face.

**What could not be confirmed**:

- Springing in a Suffolk: the lambs filmed are of other breeds.
- At what age the coat of a Suffolk lamb has turned white.
- The flick of the ear and of the tail in `graze`.
- How common long tails are in the breed: many flocks dock them.
