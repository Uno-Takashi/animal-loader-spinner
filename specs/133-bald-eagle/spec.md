# Feature Specification: Bald eagle spinner

**Feature Branch**: `133-bald-eagle`

**Created**: 2026-12-30

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (I want to go as far as the animals that are famous but take
some care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md)

## Species profile

|                              |                                                          |
| ---------------------------- | -------------------------------------------------------- |
| English name / Japanese name | Bald eagle / ハクトウワシ                                |
| Scientific name              | _Haliaeetus leucocephalus_ (Linnaeus, 1766)              |
| Classification               | Aves, Accipitriformes, Accipitridae                      |
| Distribution                 | North America, from Alaska and Canada to northern Mexico |
| Why chosen                   | One of the best known birds, builder of huge nests       |

What makes this species distinctive:

- **White head, neck and tail on a dark brown body**, a large, hooked, yellow bill.
- **A broad nest of interwoven sticks**, to which both parents add all season.
- **A careful way to sit down on the eggs**, also seen in other large birds of prey: rocking, with a branch of the nest in the bill as a pivot.
- **The young are dark all over**, bill and eyes too, and get the white head and tail at about five years.

## Behavior options (`behavior`)

| ID               | Name               | Description                                                                                                   | Default |
| ---------------- | ------------------ | ------------------------------------------------------------------------------------------------------------- | ------- |
| `arrange-sticks` | Arrange sticks     | Upright, a stick in its bill; lowers it onto the rim, lets go, raises its head, picks it up again             | ✔       |
| `settle`         | Settle on the eggs | Rolls an egg, grips a branch of the nest in its bill as a support and rocks from side to side as it sits down |         |

## Morph options (`morph`)

| ID         | Name     | Appearance                                                          | Default |
| ---------- | -------- | ------------------------------------------------------------------- | ------- |
| `adult`    | Adult    | Dark brown, white head, neck and tail, yellow bill and eye          | ✔       |
| `juvenile` | Juvenile | First year: head and tail brown too, bill dark gray, eye dark brown |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a bald eagle (Priority: P1)

**Acceptance Scenarios**:

1. **Given** `arrange-sticks` at 32 px, **When** it is watched, **Then** a dark bird with a white head and a hooked bill works on a nest of sticks.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** it is watched, **Then** white head, dark body and nest are told apart.

### User Story 3 - Choose a behavior and a form (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors in mono at 32 px, **When** they are watched, **Then** one bird works on a stick, the other sinks into the nest.

### Edge Cases

- **Small sizes (16–24 px)**: Eggs, toes, feather marks and stick may be lost; head, body, bill and nest stay.
- **Reduced motion**: `arrange-sticks` rests upright with the stick in the bill; `settle` rests on the eggs, looking ahead.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The eagle MUST be seen from the side, facing right, whole. Head, neck and tail MUST be one white, the edge of the white neck
  ragged, body and wing dark brown. The tail MUST be in sight in every pose.
- **FR-002**: The bill MUST be yellow, about a third of the length of the head with it, and end in a hook well below its lower half, shut or round a stick. The eye MUST be
  pale yellow with a dark pupil under a dark brow, the feet yellow.
- **FR-003**: The nest MUST be a platform of straight sticks that cross each other, wider than the eagle is long, lined with straw. The eagle MUST be
  in it: sticks behind it and before it.
- **FR-004**: Order of `arrange-sticks`: upright, the stick across the bill; the head goes down first, the body after it; the stick is pressed onto the far
  rim three times, and the bill rises clear of the nest in between; it opens; the head rises and looks down at the stick; the eagle bends down
  again, takes it and rises. The bill MUST be clear of the nest for over 60 % of the cycle.
- **FR-005**: The stick MUST lie between the halves of the bill while held, and still on the rim while not. It MUST be seen once at
  any time, without a jump or a fade.
- **FR-006**: Order of `settle`: upright; the head goes down; the bill draws the egg toward the body in two pulls, which turn it; the
  breast goes down and the tail rises in line with the back; the bill grips a branch of the nest; the body rocks three times to either side, ever less, while the
  tail sinks; the bill lets go and the head rises; it sits; it rises.
- **FR-007**: While the body rocks, the bill MUST stay on the branch; sitting, the eagle has let go of it.
- **FR-008**: There MUST be two eggs, whitish and without marks, in the straw in front of the feet, and the sitting eagle MUST cover them and its feet. With eggs in
  the nest the feet MUST be closed; without, the toes MUST be spread.
- **FR-009**: Each form MUST have the colors of its row above. `settle` MUST show adults only: a young bird has no eggs.
- **FR-010**: In mono body, bill and sticks MUST be ink; the adult's head and tail paper with an outline of ink; the juvenile's ink. Paper MUST part the juvenile's head from
  the body, the bill from all behind it at any time, and the near rim from the sitting bird.
- **FR-011**: These MUST NOT be drawn: a crest, prey, chicks, a call, a national emblem.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name at 32 px, a person says "eagle" within a second.

## Sources

Opened on 2026-12-30.

- [Gerrard, Wiemeyer & Gerrard 1979](https://archive.org/details/biostor-216522), Raptor Research 13(2): 57–64, two captive pairs
  ([record](https://pubs.usgs.gov/publication/5220791)): the adult "balled its feet and stepped into the nest center", "grasped a stable nest branch which it used as a pivot,
  rocked its body from side to side, and settled into the nest"; seen 50 to 55 times in 55.5 hours; also in wild birds. Both parents brood and arrange sticks.
- [Journey North](https://archive.journeynorth.org/tm/eagle/annual/facts_incubation.html): rolls the eggs, then rocks "side to side
  as it settles back over the eggs", every hour to two hours, by turns; [nests](https://archive.journeynorth.org/tm/eagle/annual/facts_nest.html): interwoven sticks, added to all
  season, 1.5 to 1.8 m wide on average.
- [Pennsylvania Game Commission](https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/bald-eagles/baldeaglenesting): "sitting chest first while wiggling
  side to side"; one to three eggs.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Haliaeetus_leucocephalus/): range; 79 to 94 cm long; whitish eggs; body, eyes and bill dark brown
  in the first year; adult at five.
- [Loudoun Wildlife Conservancy](https://loudounwildlife.org/2022/04/eaglet-milestones-5-6/): at six weeks, while the dark juvenile feathers grow in, a young bird "imitates parents in nest
  duties, moving sticks".
- [Nest camera in West Virginia](<https://commons.wikimedia.org/wiki/File:Live_from_the_NCTC_Eagle%27s_Nest_(Mar_16,_2023).webm>) (USFWS), a wild pair. At 2485 and 2546 s an adult puts the breast down first, back and tail rising by about 30° to the rear, then rocks for 7 s,
  0.55 s a sway, while the tail sinks. At 226 s two adults lower a stick at the rim; 1212 s is a still photograph of one holding a stick.
- Previews of stock clips: an [adult beside a large young bird](https://www.istockphoto.com/video/gm1269190626-372636490) lowers a stick, lets go after 0.6 s,
  raises its head, picks it up and lowers it again; of a [pair](https://www.istockphoto.com/video/gm1343638001-422315227) one sits, the other
  lifts and lowers a stick beside it.
- Photographs: [adult](https://www.inaturalist.org/observations/4126230) (read through the site's API);
  [first-year bird](https://commons.wikimedia.org/wiki/File:Haliaeetus_leucocephalus_38298.JPG): dark gray bill with a yellow gape, brown eye;
  [juvenile](https://commons.wikimedia.org/wiki/File:Juvenile_Bald_eagle_FWS_18508.jpg).

### What could not be confirmed

- **Shoves of the stick**: the order and the taking up again are seen, the repeated shoves and endless repetition chosen.
- **Branch in `settle`**: after Gerrard et al.; in the clip the bill is propped in the lining and no branch is seen. Its place is chosen.
- **Stylized**: the eagle gets up after seconds, not an hour or two, and rocks three times, not thirteen. The rocking, toward and away from the viewer in life,
  shows as a rolling wing and a moving trunk. Raking of straw and the black talons are left out. The nest is smaller; head, bill, eye and
  eggs are larger. The dark brow is in life a white ridge over a shadow. The juvenile lacks pale mottling and the yellow gape.
