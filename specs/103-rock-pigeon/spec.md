# Feature Specification: Rock pigeon spinner

**Feature Branch**: `103-rock-pigeon` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------- |
| English name / Japanese name | Rock pigeon, rock dove; feral pigeon in towns / カワラバト（ドバト）            |
| Scientific name              | _Columba livia_                                                                 |
| Classification               | Aves, Columbiformes, Columbidae                                                 |
| Distribution                 | Wild on cliffs in Europe, North Africa and Asia; feral in towns nearly all over |
| Why chosen                   | Met in towns all over the world, known for the way its head moves               |

What makes this species distinctive:

- **The head that jerks at every step**: thrust forward, then still in space.
- **Two black bars on a pale gray wing**, a neck that shines green and purple.
- **A small round head on a plump body**, a short, slender bill with a white cere, an orange eye, short red legs.

## Behavior options (`behavior`)

| ID        | Name        | Description                                                                             | Default |
| --------- | ----------- | --------------------------------------------------------------------------------------- | ------- |
| `walk`    | Walk        | The head is thrust forward at each step, then stands still while the body catches up    | ✔       |
| `bow-coo` | Bow and coo | A courting male, upright with a swollen neck, bows low and rises again, his tail fanned |         |

## Morph options (`morph`)

Plumages of feral pigeons, not breeds, though they come from the breeding of domestic ones. Only colors and marks differ.

| ID         | Name           | Appearance                                                              | Default |
| ---------- | -------------- | ----------------------------------------------------------------------- | ------- |
| `blue-bar` | Blue bar       | The wild type: gray, two black bars on a pale wing, dark tail band      | ✔       |
| `checker`  | Checker        | Dark checks on the wing in front of the bars, gray a little darker      |         |
| `ash-red`  | Ash-red        | Pale ash wing with two rust-red bars, red-brown head, no dark tail band |         |
| `spread`   | Black (spread) | Slate black, no bars; the neck shines                                   |         |
| `white`    | White          | White, dark eye, pink bill                                              |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a pigeon by its walk (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** two steps are watched, **Then** a pigeon is seen to jerk its head as it walks.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** it is seen at 32 px, **Then** bars and outline still say pigeon, not chicken.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the white morph, **When** `bow-coo` is chosen, **Then** a white pigeon bows.

### Edge Cases

- **Small sizes (16–24 px)**: The small head on a full breast, the legs and the jerk of the head have to be left; the bars down to 32 px.
- **Reduced motion**: `walk` rests with the head thrust forward and the legs apart, `bow-coo` upright with the neck swollen.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST be seen from the side, facing right: a plump breast, a round head no longer than a fifth of
  the bird, a neck that widens into the breast, wing tips that end just before the end of the tail. With the head forward it MUST be 0.7
  to 0.85 times as high as long. Throat and breast MUST be one line without a dent, wherever the head is.
- **FR-002**: The bill MUST be pointed, about half as long as the head and less than a third as deep, with a small cere at its base. The eye MUST be round.
- **FR-003**: Two short legs MUST show, feathered above and bare below, with three toes forward and one back. The ankle MUST point backward.
- **FR-004**: In `walk` a foot on the ground MUST keep its place on the ground that passes. One foot at a time swings
  forward, off the ground; in between both are down.
- **FR-005**: The head MUST move in two phases, once with each step. In the hold, about three fifths of the step, it MUST keep its place **over the
  passing ground**, in height, distance and tilt. The thrust MUST fall into the time when both feet are down.
- **FR-006**: The head MUST stay level in `walk`, and the neck MUST lean with it and stay joined to it.
- **FR-007**: `bow-coo` MUST run in this order: upright, the tail on the ground; down within half a second, until the body lies
  as in the walk and the head is before the breast, no higher than the back; low for about a second; up again. There the tail
  MUST stay down, bent away from the body, its end just above the ground. The feet MUST stay.
- **FR-008**: In `bow-coo` neck and breast MUST be thicker than in `walk`, and pulse while the bird is upright and while it is low. The tail MUST be
  fanned, and closed in `walk`.
- **FR-009**: These MUST NOT be drawn: a comb or wattles, webbed feet, a head that nods in the walk, signs for the sound.
- **FR-010**: `blue-bar` MUST have a gray body, a paler wing, two dark bars on the rear half of the wing, a darker head, green above purple on
  the neck, a dark band at the end of the tail, an orange eye and red legs. The other morphs MUST differ as in the table.
- **FR-011**: In mono the bird MUST be ink; the bars (and checks), the line around the wing, those between the tail feathers, the cere and the
  eye MUST be paper. `spread` and `white` have no bars in mono either.
- **FR-012**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "pigeon", not "chicken" or "duck".

## Sources

Read on 2026-12-27 and 2026-12-28.

- Head bob: [Frost 1978](https://doi.org/10.1242/jeb.74.1.187) (abstract): "locked" in space, then thrust rapidly forward.
  [Troje & Frost 2000](https://doi.org/10.1242/jeb.203.5.935) (abstract): locked but for a small slip.
  [Fujita 2002](https://doi.org/10.1017/S0952836902000973) (abstract): the thrust while both feet are down, the hold while one is.
- Footage of the walk: [Pigeon.ogv](https://commons.wikimedia.org/wiki/File:Pigeon.ogv), 9.1 to 9.9 s: one bob in each step
  of 0.37 s, the thrust 36 % of it, both feet down; the head travels 15 % of the length; the bill stays level.
- Bow: [Spiteri 1975](https://etheses.durham.ac.uk/id/eprint/8902), thesis. Bowing: erect, breast, neck
  and head swollen, mostly walking in a circle. Driving, often straight after it: the fanned tail "in contact with the substrate"; before a
  female the male "may remain quite stationary". The drawing joins the two, as the male in Venice does.
  [Laguesse & Ruwet 1986](https://popups.uliege.be/2984-0317/index.php?id=1974): the spread tail sweeps the ground; coos with pronounced bows.
- Footage of the bow: [Ljubljana 2022](https://commons.wikimedia.org/wiki/File:2022-05-13_LJUBLJANA_Prule_COLIMBAE_Columba_livia_domestica_MESTNI_GOLOB.webm), 0.5 to
  5.8 s: the body tilted by 45 to 50°, the fanned tail on the ground; then by about 30°, the head before the breast, the tail steeply
  down to the ground or just above it. [Venice 2006](https://commons.wikimedia.org/wiki/File:Pigeondance.ogv), 5 to 10 s: bows on the spot, about a second up, a second down.
- Body: [Wikipedia, Rock dove](https://en.wikipedia.org/wiki/Rock_dove); Pigeon.ogv: height 0.77 of the length;
  [a blue bar in Bangalore](https://commons.wikimedia.org/wiki/File:Feral_Pigeon_Columba_livia,_Bangalore,_Karnataka,_India.jpg): bars, cere, green above
  purple, legs; bill 0.54 of the height of the head long and 0.34 deep, eye 0.2 wide.
- Morphs: [Derelle et al. 2013](https://doi.org/10.1186/1756-0500-6-310): four of the five in feral pigeons, from artificial selection.
  [Vickrey et al. 2018](https://doi.org/10.7554/eLife.34803): checker and bar, the bar ancestral.
  [Maclary et al. 2021](https://doi.org/10.1093/molbev/msab260): wild type with orange eyes, white plumage with dark ones.
  Ash-red: [University of Utah](https://learn.genetics.utah.edu/content/pigeons/color/): the wing bars in another color, no dark bar on the tail;
  [a show bird](https://commons.wikimedia.org/wiki/File:Pigeon_Mondain_rouge_cendré_écaillé.jpg), checkered: red-brown head, pale tail.
- Japanese names: [Shibata, となりのハト](https://www.yamakei-online.com/yama-ya/detail.php?id=1854): 灰二引, 灰ゴマ, 栗, 黒, 白.

**What could not be confirmed**:

- Stylized: a step takes 0.5 s, not 0.37 s, so that the hold can be seen; in the bow the body lies flatter than in Ljubljana.
- Left out: the slip of the head in the hold, and the circling.
- The pulses of the neck stand for the sound; no source ties them to it.
- `ash-red` was drawn from show breeds.
- Enlarged: the eye, to nearly twice its size; a little, cere and bare legs.
