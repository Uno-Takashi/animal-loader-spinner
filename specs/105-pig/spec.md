# Feature Specification: Pig (Large White) spinner

**Feature Branch**: `105-pig` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                   |
| ---------------------------- | ------------------------------------------------- |
| English name / Japanese name | Pig (Large White) / ブタ（大ヨークシャー）        |
| Scientific name              | _Sus domesticus_                                  |
| Classification               | Mammalia, Artiodactyla, Suidae                    |
| Distribution                 | Domestic; reported in 117 countries               |
| Why chosen                   | The most widespread breed, pink with upright ears |

What makes this species distinctive:

- **It bathes in mud.** A pig hardly sweats. It goes in front first, lies on its belly and wriggles back and forth; then it shakes its head.
- **A flat round disc at the end of the snout**, with which it turns over the ground.
- **The hindquarters go their own way**: they go down last, and when it gets up from sitting they rise before the forelegs are straight.

## Behavior options (`behavior`)

| ID       | Name      | Description                                                                                                    | Default |
| -------- | --------- | -------------------------------------------------------------------------------------------------------------- | ------- |
| `wallow` | Wallowing | Wriggles in the mud on its belly, sits up and shakes its head, then lifts the rump, stands, kneels, lies again | ✔       |
| `root`   | Rooting   | Pushes the snout through the ground and heaves up the soil, the tail hanging                                   |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                 | Default |
| -------- | ------ | ------------------------------------------ | ------- |
| `normal` | Normal | Pink skin; the breed has no other coloring | ✔       |

Black, belted and spotted pigs are other breeds.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a pig in the mud (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a pig is recognized that lies down in the mud and gets up again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** any moment is looked at, **Then** the snout with its two nostrils is told from the head.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `root`, **When** it is seen next to `wallow` at 32 px, **Then** the head at the ground and the hanging tail tell them apart.

### Edge Cases

- **Small sizes (16–24 px)**: The barrel on short legs, the snout, the ears and the postures have to be left. Drops, soil and nostrils may be lost.
- **Reduced motion**: `wallow` rests lying in the mud with the front up, the eye open and clods at both ends, `root` with the snout at the soil it has
  pushed up.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The pig MUST be seen from the side, facing left: a deep barrel of a trunk on four short legs, a large head without a neck, erect ears, a
  small eye, and a snout that ends in a flat disc, higher than wide, with two nostrils side by side.
- **FR-002**: Each foot MUST stand on two hooves, with a dewclaw behind and above them that does not touch the ground.
- **FR-003**: The mud MUST stay on the legs, the belly and the chin in every pose, with an uneven upper edge. Nothing is reset.
- **FR-004**: `wallow` MUST begin and end lying behind an uneven lip of mud, the legs folded out of sight. With its eyes shut the pig slides forward and
  back twice: the front rises on the way forward, and the chin sinks into the mud on the way back. The lip leans against each stroke, and clods rise before
  the breast going forward and behind the rump going back.
- **FR-005**: Then the front MUST come up alone, the rump in the mud, the forelegs straight and apart. Sitting, it shakes the head, eyes shut: the snout stays in
  place, the ears swing against each other, and mud falls from under the chin.
- **FR-006**: To stand up it MUST raise the rump above the shoulders first, on forefeet that stay in place, and then straighten the forelegs. Mud drips
  from the belly.
- **FR-007**: To lie down it MUST nose the mud while standing, kneel on one wrist after the other, hold the rump high, and drop the hindquarters last, over
  folding hind legs. Drops fly up at each end as that end lands.
- **FR-008**: In `root` the four feet MUST stay flat and in place while the trunk leans over them. The snout presses into the ground, pushes forward,
  presses again, and heaves the soil up. The clods MUST grow on the mud at the snout and crumble in place, not slide back.
- **FR-009**: In `root` the tail MUST hang and swing; in `wallow` it MUST be curled, and only flick.
- **FR-010**: No part may be cut off at a joint. Wrists MUST bend to the front and hocks to the rear. These MUST NOT be drawn: tusks, a smile, a pig on its
  back, food, a fence or a sty.
- **FR-011**: In mono the animal, the mud, the clods and the hooves MUST be ink and the ground a low, lumpy band. Paper MUST draw the edge of the disc, the
  nostrils, the eye, the inside of the ear, and one short tapered line each for cheek and thigh.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "pig" within a second.

## Sources

Opened on 2026-12-28.

- [Bracke 2010](https://edepot.wur.nl/148608), a review of wallowing (Wageningen UR Livestock Research, report 381), which quotes Jensen and McGlone word
  for word and summarizes Sambraus from the German. Jensen 2002: pigs enter "with the forebody first", "wriggle the body back and forth", then shake the
  head; they have few sweat glands, and the mud cools them. Sambraus 1981: they shake only head and neck, sitting or standing. McGlone 1999: they leave
  with a heavy coat of mud on belly and flanks.
- [Mumm et al. 2017](https://iastatedigitalpress.com/air/article/5974/galley/5839/download), Iowa State University, leaflet R3198: a sow lies down by
  kneeling, lowering the shoulder, then the hindquarters; it rises by sitting up, then raising the hindquarters. Some skip the sitting.
- [EFSA 2022](https://doi.org/10.2903/j.efsa.2022.7421), _EFSA Journal_ 20: pigs find food by rooting; they sweat and pant very little and cool themselves
  by wallowing.
- [Iglesias & Camerlink 2022](https://doi.org/10.1016/j.animal.2022.100489), _Animal_ 16 (abstract), 214 free-range pigs: an actively hanging tail is seen
  more often while they forage and dig, a curled one while they walk; the tail moved in only 6.7 % of the observations.
- [A Greener World, fact sheet 16](https://agreenerworld.org/wp-content/uploads/2018/05/TAFS-16-Nose-Ringing-Pigs-v3.pdf): a flat circle of cartilage ends
  the snout.
- Feet: [Wikipedia](https://en.wikipedia.org/wiki/Pig): the two middle toes bear most of the weight; [3tres3](https://www.3tres3.com/en/print/22463):
  dewclaws normally do not touch the ground.
- The breed: [FAO 2007](https://www.fao.org/4/a1260e/a1260e03.pdf): reported in 117 countries;
  [The Pig Site](https://www.thepigsite.com/breeds/large-white): erect ears, a slightly dished face, fine white hair;
  [a photograph](https://commons.wikimedia.org/wiki/File:Large_white_pig_in_wallow.jpg) in a wallow: pink skin, forelegs and snout muddy.
- Footage: [a small spotted pig](https://www.istockphoto.com/video/x-gm1728105195-541501673) wriggles in the mud, 0.93 s a round, eyes nearly closed: the
  front rises going forward, the chin sinks going back; [a light pig](https://www.storyblocks.com/video/stock/pig-wallowing-in-mud-352819418) sits up,
  raises the rump over bent forelegs, mud running off the belly, then straightens the front;
  [another](https://www.storyblocks.com/video/stock/pig-enjoys-mud-bath-in-sunshine-352543079) sinks front first and holds the rump high for two seconds;
  [a third](https://www.storyblocks.com/video/stock/mud-covered-pig-emerges-and-shakes-off-352740510) shakes the head sitting, the snout in place, the ears
  swinging in turn, mud falling under the chin; [a pale pig](https://www.storyblocks.com/video/stock/curious-pig-digging-for-food-in-the-wild-352791402)
  noses dry earth; [two white pigs](https://www.storyblocks.com/video/stock/wet-pig-scratching-in-mud-352791243) nose a hard wet floor, the tail curled.

**What could not be confirmed**:

- The wriggle follows one pig in one film. The rump high over bent forelegs while rising is from one clip; the leaflet's normal sequence lacks it.
- The hanging tail follows the paper, not the clips. Its steady swing and the order of the pushes in `root` are by eye.
- The round is shortened to six seconds; in the footage, getting up alone takes seven. That the pig kneels again right after it stood up closes the cycle.
- The breed of the pigs filmed is not stated.
- The skin is pinker than under real white hair, the head and the disc too large, the trunk too short, so that the snout reads at small sizes. The clods
  are simplified, and the mud hides where the hind legs lie.
