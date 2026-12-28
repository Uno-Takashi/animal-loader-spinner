# Feature Specification: Raccoon spinner

**Feature Branch**: `116-raccoon` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                           |
| ---------------------------- | --------------------------------------------------------- |
| English name / Japanese name | Raccoon / アライグマ                                      |
| Scientific name              | _Procyon lotor_                                           |
| Classification               | Mammalia, Carnivora, Procyonidae                          |
| Distribution                 | North and Central America; introduced in Europe and Japan |
| Why chosen                   | Known around the world by mask, tail and hands            |

What makes this species distinctive:

- **Forepaws like hands**, which find food under water by touch; "washing" it is known from captive animals only.
- **Hind feet that turn backward**.
- **A black mask** on a broad face, and **a thick tail with dark rings**.

## Behavior options (`behavior`)

| ID        | Name                         | Description                                                   | Default |
| --------- | ---------------------------- | ------------------------------------------------------------- | ------- |
| `feel`    | Feeling for food under water | Sits at the edge of water, looks ahead, works with both hands | ✔       |
| `descend` | Climbing down head first     | Goes down a trunk, one paw after the other                    |         |

## Morph options (`morph`)

They occur in the wild; none is a breed.

| ID       | Name          | Appearance                                                   | Default |
| -------- | ------------- | ------------------------------------------------------------ | ------- |
| `gray`   | Normal (gray) | Gray fur, black mask, dark and pale rings                    | ✔       |
| `dark`   | Dark          | Blackish fur, gray underside, the rings in strong contrast   |         |
| `blond`  | Blond         | Sand-colored fur, a brown mask, dark eyes, a pink nose       |         |
| `albino` | Albino        | White with a trace of cream, red eyes, pink nose, ears, feet |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a raccoon that feels under water (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a raccoon feels under water with its hands and looks ahead.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 24 px, **When** the default morph is shown, **Then** mask, ringed tail and both forelegs are seen.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** both behaviors in mono at 32 px, **When** a frame is seen, **Then** the tree and the tail above the head tell them apart.

### Edge Cases

- **Small sizes**: At 32 px hands and ripples still move. At 16 px fingers are lost, in `descend` also the rings of the tail; the mask stays.
- **Reduced motion**: `feel` rests with both hands on the find, two rings around them; `descend` with all four paws on the bark.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The head MUST be seen from the front, almost as wide as the sitting trunk, with cheek tufts and round
  ears that stand apart, each a pale rim around a dark middle.
- **FR-002**: A dark mask MUST lie across both eyes and run up the forehead as a stripe. Pale brows MUST lie above it, below it a
  pale muzzle with a dark nose.
- **FR-003**: The tail MUST be thick, its rings dark and buff in turn, five to seven dark ones in sight with the tip, which MUST be dark, yet
  told from a dark page. A dark ring MUST meet the back. It MUST sway, clear of the paws.
- **FR-004**: In `feel` the raccoon MUST sit on its haunches at the far edge of the water, both hind feet on the bank, both forelegs
  reaching down. Every forepaw MUST have five long fingers and stay in the water, seen through it, no lighter than the feet on the bank.
- **FR-005**: The hands MUST rub against each other three times, one up while the other goes down, the fingers drawn in a little; then part,
  spread, feel around, and come together again. A find MUST be held between them, over one hand and under the other, turn with
  the rubs, and never be covered.
- **FR-006**: Meanwhile the face MUST stay up and the eyes level, never turned to the hands. The head MUST tilt slowly from side to side,
  and the eyes MUST blink once, their lids shown as lines.
- **FR-007**: Every second a ring MUST start where a foreleg enters the water, spread and fade.
- **FR-008**: In `descend` the head MUST be below, its face upright, rump and tail above, the forepaws down, the hind feet turned back, toes up.
- **FR-009**: The paws MUST step one at a time, left and right in turn, while the other three hold on. A paw that holds MUST NOT slide on
  the bark, which passes upward. The legs MUST stretch and bend, the shoulders rock with the steps, and the back bunch and stretch.
- **FR-010**: `dark` MUST have fur much darker than `gray` with its rings as strong; `blond` a brown mask on sand-colored fur, dark
  eyes and a pink nose; `albino` MUST have no dark mark, and red eyes.
- **FR-011**: In mono, fur, mask and dark rings MUST be ink; brows, muzzle, rims of the ears and pale rings paper. Paper lines MUST part
  limbs from trunk and hands from what is behind them. The find MUST be paper in a line of ink, and so MUST the head in `descend`, in front of the ink back.
  Water and tree MUST be thin lines only, without bark or lines at the wrists.
- **FR-012**: These MUST NOT be drawn or said: food carried to the water or washed, reddish fur (it occurs, but reads as a red panda), a plain tail, pointed ears.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "raccoon" within a second.

## Sources

Opened on 2026-12-28.

- [Wikipedia](https://en.wikipedia.org/wiki/Raccoon), after Hohmann et al. 2001 and others: they dabble near the shore, then often examine and rub the food; ears edged with white.
- [Saunders, Adirondack Mammals](https://www.esf.edu/aec/adks/mammals/raccoon.php): five to seven rings; albino and black animals are rare.
- [Iwaniuk & Whishaw 1999](<https://doi.org/10.1016/S0166-4328(98)00067-9>) (abstract): objects are rolled between the palms "with little or no digit movement".
- [Animal Diversity Web](https://animaldiversity.org/accounts/Procyon_lotor/): five toes on every foot.
- [McClearn 1992](https://doi.org/10.2307/1382055) (abstract): sits at times; "exquisite fine control of forepaw digits"; the hind feet can be reversed at least partially.
- [University of Texas](https://biodiversity.utexas.edu/news/features/campus-biodiversity-raccoons): head first, the feet turned to point backward.
- Against: [Toussaint et al. 2026](https://doi.org/10.7554/eLife.108268): in zoos mainly tail first; head first seen in the wild.
- [Michler & Köhnemann](https://www.projekt-waschbaer.de/fileadmin/user_upload/labus32_seiten_46_bis_52.pdf), Labus 32: of 421 in Germany 8 % dark, the underside gray, the rings
  strongly contrasting, single ones almost blond.
- [Pennsylvania Game Commission](https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/raccoon.html): only captive ones douse food, wild ones go "dabbling and feeling along the stream or pond
  bottom"; white ones with pink eyes.
- Photographs: [a gray and a blond raccoon from the front](<https://commons.wikimedia.org/wiki/File:Blended_Family_%2B_Blonde_Raccoon_(49219887788).jpg>), [an albino](<https://commons.wikimedia.org/wiki/File:Albino_raccoon_-_Cleveland_Museum_of_Natural_History_(44252680020).jpg>);
  [both forepaws on food at the water, looking up](https://commons.wikimedia.org/wiki/File:Procyon_lotor_7_-_am_Wasser.jpg).
- Footage (previews, watched only): [at a pond, from the front](https://www.istockphoto.com/video/x-gm2288266419-0), looking ahead for seconds;
  [a wild one in Florida](https://www.istockphoto.com/video/x-gm2250047256-0), sitting, head up; [at a shore](https://www.istockphoto.com/video/x-gm1258621982-0), looking ahead for 4 s, 0.5 s a stroke;
  hands [spread, then drawn in together](https://www.istockphoto.com/video/x-gm2063539397-0) and [with a thing held between them](https://www.istockphoto.com/video/x-gm2062840763-0).
- Descents: head first [from the side](https://www.istockphoto.com/video/x-gm2262375572-0), tail up, the near hind paw toes up, still for 1 s, then set down lower in 0.4 s, the back bunching; [another](https://www.youtube.com/watch?v=c9CQOcQ3PY8); [tail first](https://www.istockphoto.com/video/x-gm2190625076-0) in two more.

**Stylized**:

- Head, eyes and hands are larger than life: the head is 0.96 of the trunk's width, 0.7 in the photograph.
- It sits, the tail up; in most clips it stands on all fours, the back arched, the tail down.
- The fingers are pale to be seen; real ones are dark gray. The water is a round pool, the find a plain mussel.
- The hands rub against each other as in the paper; in the clips they are drawn in together. The parting is composed.
- `albino` keeps mask and rings as a trace of cream; the photographed one has no mask.

**What could not be confirmed**:

- That they look elsewhere on purpose: only popular articles say so.
- The order of the paws head first: the clip hides the far ones.
- How far the hind feet turn: "at least partially".
