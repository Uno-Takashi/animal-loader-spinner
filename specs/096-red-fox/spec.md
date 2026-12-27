# Feature Specification: Red fox spinner

**Feature Branch**: `096-red-fox` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                  |
| ---------------------------- | ---------------------------------------------------------------- |
| English name / Japanese name | Red fox / アカギツネ                                             |
| Scientific name              | _Vulpes vulpes_                                                  |
| Classification               | Mammalia, Carnivora, Canidae                                     |
| Distribution                 | Most of the northern hemisphere; brought to Australia            |
| Why chosen                   | Known from tales around the world, and by its leap into the snow |

What makes this species distinctive:

- **It hears its prey under the snow, leaps high and dives in headfirst.**
- **It sleeps curled up, its brush over its nose.**
- **Pointed muzzle, large pointed ears with black backs, slim legs in black stockings, and a long, thick brush with a white tip.**

The closest spinners are the Shiba Inu ([038](../038-shiba-inu/spec.md)) and the gray wolf ([086](../086-gray-wolf/spec.md)). The dog has a curled
tail and pale legs, the wolf a thick neck and a dark tip on its tail.

## Behavior options (`behavior`)

| ID        | Name     | Description                                                                                             | Default |
| --------- | -------- | ------------------------------------------------------------------------------------------------------- | ------- |
| `mousing` | Mousing  | Listens, crouches, leaps in a high arc, dives in, sweeps its brush with the head in the snow, backs out | ✔       |
| `sleep`   | Sleeping | Curled up on the snow with the brush over the nose; it breathes, and now and then an ear twitches       |         |

## Morph options (`morph`)

Natural coats found in the wild; only colors differ.

| ID       | Name   | Appearance                                                                                                              | Default |
| -------- | ------ | ----------------------------------------------------------------------------------------------------------------------- | ------- |
| `red`    | Red    | Orange-red, white cheeks and throat                                                                                     | ✔       |
| `cross`  | Cross  | A dark band along the back meets one across the shoulders and down the forelegs; dark face, tawny flanks, grayish brush |         |
| `silver` | Silver | Near black, the back frosted by silver hairs                                                                            |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable by the leap (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a fox that listens, leaps and dives into the snow is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant beside the Shiba Inu and the gray wolf at 32 px, **When** they are compared, **Then** the fox is told apart by ears,
   muzzle and brush.

### User Story 3 - Choose a behavior and a coat (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `sleep` and `cross` chosen together, **When** it is viewed, **Then** the fox sleeps with a dark back and face.

### Edge Cases

- **Small sizes (16–24 px)**: Ears, brush, the arc, and two hind legs while the head is in the snow have to be left; the eye may be lost.
- **Reduced motion**: `mousing` rests listening, `sleep` with both ears up.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: In `mousing` the fox MUST be seen from the side, facing right, standing in snow, over more than 65 % of the width of the frame.
- **FR-002**: It MUST have a muzzle that narrows, two pointed ears that stand above the back, slim legs, and a thick brush over half as long as head
  and body.
- **FR-003**: The coat MUST be orange; cheek, throat and tip of the brush white; stockings, nose and backs of the ears dark. In every morph the eye
  MUST be amber with an upright pupil.
- **FR-004**: It MUST listen for over a quarter of the cycle, body and paws still: the head goes down, one ear turns, then the other, and before the
  crouch head and ears are still.
- **FR-005**: It MUST crouch before the leap. The forefeet MUST leave the snow first, then the hind feet.
- **FR-006**: The leap MUST be an arc of less than a second, the feet higher than the trunk is deep; the muzzle turns down, and forefeet and nose go
  in while the hind feet are in the air.
- **FR-007**: The hind feet MUST then land and stand apart, the rump high; for over half a second nose, eyes and forefeet are out of sight in the snow
  and the brush sweeps.
- **FR-008**: It MUST back out: the hind feet step back one after the other, each lifted out of the snow, and the head comes out.
- **FR-009**: The surface of the snow MUST cut the fox off in one line. Flecks of snow MUST fly as it dives in and as it comes out, and only then.
- **FR-010**: In `sleep` both eyes MUST be closed lines, and the white tip of the brush MUST lie over the nose.
- **FR-011**: In `sleep` the body MUST rise and fall every 3 s, and each ear MUST twitch once a cycle, one at a time.
- **FR-012**: A rim MUST run around the whole fox, awake and asleep, and hold on a white and on a dark page in every morph.
- **FR-013**: In mono the snow MUST be a line of ink; cheek and tip of the brush MUST be paper with a rim of ink; a paper line MUST part the sleeping
  fox's brush from its body.
- **FR-014**: `cross` MUST have dark bands along the back and across the shoulders that meet, and a dark face, over tawny flanks; `silver` MUST be
  near black with a paler back. Both MUST keep the dark legs and the white tip.
- **FR-015**: These MUST NOT be drawn: prey, blood, bared teeth, a brush without its white tip.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "fox" within a second.

## Sources

Opened on 2026-12-26 and 2026-12-27.

- [Yuk et al. 2024](https://doi.org/10.1073/pnas.2321179121), _PNAS_ 121: red and arctic foxes plunge headfirst at 2 to 4 m/s after a jump of 50 to 60
  cm; the phases of a dive, 0.85 s in all, the head nearly upright at the entry. The one measured is an arctic fox.
- [Wildlife Online on hunting](https://www.wildlifeonline.me.uk/animals/article/red-fox-diet-hunting-strategies-behaviour): it walks with head and
  tail low, raises both when it detects prey, cocks the ears forward and freezes; it rears, jumps, and mostly lands forepaws first; a vixen in long
  grass "backed out again, tail first". On the [coat](https://www.wildlifeonline.me.uk/animals/article/red-fox-coat-colour): in the cross fox a dark
  line along the back, another across the shoulders and down the legs; about 25 % cross and 10 % silver. On [resting
  sites](https://www.wildlifeonline.me.uk/animals/article/red-fox-dens-earths-resting-sites): 16 to 20 breaths a minute asleep.
- US National Park Service, [Species Spotlight](https://www.nps.gov/articles/species-spotlight-red-fox.htm): it moves its ears one by one before the
  leap and lands headfirst in deep snow; amber eyes with an upright slit; the cross fox has a black face. [Red
  Fox](https://www.nps.gov/articles/red-fox.htm): cross and silver, all with a white tip.
- [Alaska Department of Fish and Game](https://www.adfg.alaska.gov/index.cfm?adfg=redfox.main): black stockings, the white tip in every color.
- [National Geographic](https://www.nationalgeographic.com/animals/mammals/facts/red-fox): the brush is a warm cover in cold weather.
- Clips: [a leap in a mown field](https://commons.wikimedia.org/wiki/File:Red_fox_hunting.webm), side on, head low and ears forward, half a second in
  the air, the brush upright for a moment, then hind feet and brush down, back arched; [one in
  snow](https://commons.wikimedia.org/wiki/File:Red_fox_catches_a_mouse.webm), from behind, the head in the snow for 1.3 s, the hind feet wide apart,
  the brush sweeping from side to side; [a sleeping one at Mount Rainier](https://commons.wikimedia.org/wiki/File:Mountain_Moment-_Sleepy_Fox.webm),
  curled up, head on its brush.
- Photographs: leaps in the [Hayden
  Valley](https://commons.wikimedia.org/wiki/File:Leaping_Fox,_Hayden_Valley_%286e8ac3ea-382a-46f9-b2e9-1bb3cbfe5ab0%29.jpg) and at
  [Gunnison](https://commons.wikimedia.org/wiki/File:Red_Fox_Hunting_%2851893316909%29.jpg); a sleeping fox whose [ears twitched at
  noises](https://www.inaturalist.org/observations/99270068); cross foxes [side on](https://www.inaturalist.org/observations/236126597) and [in
  grass](https://www.inaturalist.org/observations/7197770); silver foxes [in snow](https://www.inaturalist.org/observations/9518771) and [the
  head](https://www.inaturalist.org/observations/605272).
- Names: the Wikipedia articles in each language, among them 十字ギツネ, ギンギツネ, 十字狐 and 银狐.

**What could not be confirmed**:

- The angles of the joints are by eye. Yuk et al. let the snout touch the snow first, Wildlife Online the forepaws: here both go in together.
- Wildlife Online has the head raised while it freezes; the clip in the field shows it low, as drawn.
- The brush sweeps sideways in the clip from behind; from the side it is drawn sweeping up and down.
- No clip shows the brush over the nose from the front; sources only describe it.
- No fixed name of the cross fox was found in Korean and Portuguese; there it is translated.
