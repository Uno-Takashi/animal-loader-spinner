# Feature Specification: Red kangaroo spinner

**Feature Branch**: `047-red-kangaroo` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "カンガルーは追加してください。" (Add the kangaroo.) Of the kangaroos, the red kangaroo was chosen: it is
the best known, and its walk with the tail was measured in this very species.

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Red kangaroo / アカカンガルー (short: カンガルー)                                                                     |
| Scientific name              | _Osphranter rufus_ (in most papers _Macropus rufus_)                                                                  |
| Classification               | Mammalia, Diprotodontia, Macropodidae                                                                                 |
| Distribution                 | The dry plains of inland Australia                                                                                    |
| Why chosen                   | Everybody in Japan knows it from the zoo and names it by its outline: a big hind leg, a long thick tail, upright ears |

What makes this species distinctive (what the motion and the shape take in):

- **Hops**: both hind feet push off together, and the long tail, held out behind, balances the body.
- **Walks on five legs**: while it moves slowly, it plants the tail on the ground in sequence with the front and the hind legs. The tail pushes as much as the front and hind legs combined.
- **Licks its forearms in the heat**: the saliva evaporates and cools the body.
- **A white stripe from the corner of the mouth to the ear**, with black and white patches on the cheeks, tells it apart from the other kangaroos.
- **Whitish lower hind legs**: shank and foot are pale and stand out against the coat, in red and in blue-grey animals alike.

The closest spinners are the frilled lizard's `bipedal-run` ([012](../012-frilled-lizard/spec.md)) and the plumed basilisk's
`water-run` ([022](../022-green-basilisk/spec.md)). Their legs alternate; the kangaroo's hind legs always move together, and its body
rises and falls with every hop.

## Behavior options (`behavior`)

| ID             | Name         | Description                                                                                                                                                                                | Default |
| -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `hop`          | Hop          | It lands on both forefeet of the hind legs, sinks, pushes off, trails its legs behind and swings them forward again. The tail sinks on landing and rises in the flight. Two hops per cycle | ✔       |
| `tail-walk`    | Tail walk    | Hands down, then the tail; propped on both, it swings both hind legs forward together; the hands lift, then the tail, and the trunk reaches forward                                        |         |
| `forearm-lick` | Forearm lick | Standing on both feet and the tail, it turns an ear, lifts one forearm level before the chest and licks along it three times                                                               |         |

## Morph options (`morph`)

Two natural colors, not breeds. Males are more often red and females more often blue-grey, but not everywhere, so the options are named
by color and not by sex. Only colors differ.

| ID          | Name      | Appearance                                    | Default |
| ----------- | --------- | --------------------------------------------- | ------- |
| `red`       | Red       | Orange-red, pale underside and lower legs     | ✔       |
| `blue-grey` | Blue-grey | Bluish grey, whitish underside and lower legs |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a kangaroo by its hop (Priority: P1)

A person looking at the spinner sees a kangaroo from the side, hopping without end. The view follows it, and the ground passes below.

**Why this priority**: The hop is what everybody knows the animal by.

**Independent Test**: Show the spinner, watch one cycle, and confirm that both feet land and leave together, that they stand still on the
passing ground while they carry weight, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the feet are on the ground, **Then** they move with the ground, and the body is lowest halfway through.
2. **Given** a spinner on screen, **When** the kangaroo is in the air, **Then** the legs trail behind first, bent at the ankle, and then swing forward together.
3. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tail stays behind the body and never touches the ground.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the kangaroo is one silhouette with the stripe of the face, the eye, the inside of the ear, the edge of the thigh and a line under the near foot cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the underside, the shanks and the hind feet are lighter than the back, and paws and toes are dark.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette is in one piece on both, and in the tail walk the planted tail can be told from the leg that passes it.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (hop / tail walk / forearm lick) and one of two colors. With nothing specified, a red one hops.

**Why this priority**: The walk on five legs is the more surprising fact, and the lick the calmest motion.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "tail walk" behavior, **When** both hind feet are in the air, **Then** the hands and the tail are on the ground.
2. **Given** the "forearm lick" behavior, **When** the muzzle goes along the forearm, **Then** the feet, the tail and the other arm are still.
3. **Given** a morph, **When** it is viewed, **Then** only the colors differ.

---

### Edge Cases

- At small sizes (around 16 pixels) the face and the fingers blur. The big leg, the tail, the ears and the leg folding and stretching must remain.
- With reduced motion (prefers-reduced-motion) it stands on its feet and tail, upright, in every behavior.
- Paws and toes are a dark brown, not black, so that they do not disappear on a dark background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the kangaroo from the side, facing right. While it travels, the view MUST follow it and the ground MUST pass below.
- **FR-002**: It MUST have huge hind legs with long narrow feet, small forelegs, long upright ears, a long muzzle and a long tail. The forepaw MUST have five fingers, and the hind foot MUST end in one long toe with one notch.
- **FR-003**: The tail MUST be thick at its base, taper to the tip and be about three quarters as long as head and body.
- **FR-004**: The hind legs MUST always move together, and so MUST the arms in the two gaits. No joint may come apart or bend the wrong way.
- **FR-005**: In "hop" only the forefoot MUST touch the ground. It MUST keep its place on the ground while it carries weight, and the toes MUST leave last. The body MUST be lowest in the middle of the contact. In the air the legs MUST trail behind first, with the shank and the foot visibly two parts that meet at a bent ankle, and then swing forward.
- **FR-006**: In "hop" the tail MUST be held out behind, low on landing and high in the flight, and MUST NOT touch the ground or curl. The trunk MUST lean forward, 20–35 degrees from the level.
- **FR-007**: In "tail walk" the order MUST be: hands down, tail down, hind feet off, hind feet down, hands off, tail off. What is on the ground MUST keep its place there. While the hind feet swing forward, the hands and the tail MUST carry the body. The head MUST be low.
- **FR-008**: In "forearm lick" it MUST stand on both flat feet and the tail, with one forearm level before the chest and the muzzle on it. The tongue MUST show only then.
- **FR-009**: The face MUST have a white stripe from the corner of the mouth to the ear and a dark nose. The underside MUST be lighter than the back. The shanks and the hind feet, down to the dark toes, MUST be whitish in both colors, darker than the underside so that they hold on a white page.
- **FR-010**: The following MUST NOT be drawn: hind legs moving one after the other, a pouch or a joey, boxing or boxing gloves, a trunk held upright like a person's while hopping, a leg stretched out fully at take-off, a tail that lands together with the hands.
- **FR-011**: Mono MUST draw the body in the ink color, and the stripe, the eye, the inside of the ear, the edge of the thigh and a line under the near foot in the paper color. No such line may cross the body from edge to edge, and ink MUST stay between the eye and the stripe.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed, and one hop no less than one second.

### Key Entities

- **Red kangaroo spinner**: one of the "spinners" of the spinner core. Its species ID is `red-kangaroo`, its group `mammals`.
- **Palette**: body, underside, far side, lower leg (near and far), edge of the thigh, line under the foot (mono only), dark (nose, paws, toes), stripe, inside of the ear, eye, tongue, ground.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains two hops, each with one contact of both feet.
- **SC-002**: Every part is in the same position at the start and the end of the cycle, nothing jumps on the way, and nothing leaves the frame.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The hop is slowed to 1.1 seconds, about half the real speed, to stay calm. The distance of a hop is 1.3 times the length of head and body, within the 1.2–1.9 m of a real one.
- The head, the feet and the forearms are drawn somewhat larger than they are, so that they can be seen in an icon.
- The dashes of the ground are not a place. They are there so that the height of the hop and the hold of a foot can be seen.
- The colors are representative colors for the design, taken from photographs. White animals are out of scope: no source was read.

## Sources

- The tail planted in sequence with the front and hind legs; front pair and hind pair each in unison; as much propulsive force as the front
  and hind legs combined; hopping with the tail outstretched behind; the times on the ground (from Fig. 2b), measured in five red kangaroos:
  O'Connor, S. M., Dawson, T. J., Kram, R. & Donelan, J. M. (2014), "The kangaroo's tail propels and powers pentapedal locomotion",
  _Biology Letters_ 10, 20140381, [doi:10.1098/rsbl.2014.0381](https://doi.org/10.1098/rsbl.2014.0381),
  [full text](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4126630/) (read)
- The tail balancing the body in the hop; 1.2–1.9 m per hop; tail and hind legs as a tripod at rest; the fused second and third toes; the two
  colors being reversed in some areas: [Animal Diversity Web](https://animaldiversity.org/accounts/Macropus_rufus/) (read)
- Both feet pushing off at the same time; the tail thick at the base:
  [San Diego Zoo](https://animals.sandiegozoo.org/animals/kangaroo-and-wallaby) (read; about kangaroos in general)
- The crouched leg, deepest in the middle of the contact, with the work done at the ankle and the toe joint, in red and grey kangaroos:
  Thornton, L. H. et al. (2025), "Postural adaptations may contribute to the unique locomotor energetics seen in hopping kangaroos", _eLife_
  13, [doi:10.7554/eLife.96437](https://doi.org/10.7554/eLife.96437) (read)
- Licking the forearms as part of the heat loss of all kangaroos, and most of the non-respiratory evaporation of the red kangaroo at 45 °C:
  Dawson, T. J. et al. (2000), _Physiological and Biochemical Zoology_ 73, 374–381,
  [doi:10.1086/316751](https://doi.org/10.1086/316751), [PDF](https://researchonline.jcu.edu.au/27493/1/27493_Dawson_etal_2000.pdf) (read)
- The colors of males and females, the whitish underside, the black and white patches on the cheeks and the white stripe from the corner of
  the mouth to the ear: [Australian Museum](https://australian.museum/learn/animals/mammals/red-kangaroo/) (read)
- The sequence of a hop seen from the side: Muybridge, E. (1887), _Animal Locomotion_, plate 753,
  [picture](https://live.staticflickr.com/2564/4327436045_1066304b91_b.jpg) (footage; twelve pictures of one kangaroo whose species is not named)
- The whitish shanks and feet, seen in a red animal walking on all fours: the pictures in Fig. 1 (c, d, e) of O'Connor et al. (2014), above
  (footage). Photographs of red and of blue-grey animals show the same
- The posture of the lick, on feet and tail with one forearm level before the chest: a photograph in Frijns, J. & Narayan, E. (2024),
  "Licking Their Forearms Keeps Kangaroos Cool", _Frontiers for Young Minds_ 12,
  [doi:10.3389/frym.2024.1333636](https://doi.org/10.3389/frym.2024.1333636) (footage; the animal looks like a grey kangaroo)

What could not be confirmed:

- **When and how high the tail rises in a hop** rests on the plate of an unidentified kangaroo. That it moves against the hind legs was
  read only in an excerpt about the western grey kangaroo (_Australian Journal of Zoology_ 62, 166–174).
- **The share of the hop on the ground** (30 %) is a stylization: the contact time was read, the time of a whole hop was not.
- **The time of one stride of the tail walk** (about 1.1–1.2 s, drawn in 2 s) was estimated from the pictures of the paper.
- **The direction and the number of the licks**: no source was found.
- **The whitish lower legs** were seen in pictures; the text that was read says only "whitish underneath". How far up the shank the pale color
  reaches differs between the animals in the pictures; here it ends at the knee.
- **Five fingers on the forepaw** were counted in a photograph; no text was read.
- **The length of the tail**: the two sources that give it differ (up to 1.0 m, or 1.0–1.2 m).
