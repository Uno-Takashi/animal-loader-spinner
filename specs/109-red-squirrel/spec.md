# Feature Specification: Eurasian red squirrel spinner

**Feature Branch**: `109-red-squirrel` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| English name / Japanese name | Eurasian red squirrel / キタリス                                                     |
| Scientific name              | _Sciurus vulgaris_                                                                   |
| Classification               | Mammalia, Rodentia, Sciuridae                                                        |
| Distribution                 | Forests from Britain and Iberia to Hokkaido, where the subspecies is called エゾリス |
| Why chosen                   | The squirrel of picture books in Europe and Japan                                    |

What makes this species distinctive:

- **A cone turned in both forepaws** and stripped of its scales by the teeth, sitting upright.
- **A bushy tail held up along the back**, nearly as long as the body, curling out at the tip.
- **Long tufts on the ears**, and a white belly under a red, brown or black coat.

## Behavior options (`behavior`)

| ID           | Name         | Description                                                                                       | Default |
| ------------ | ------------ | ------------------------------------------------------------------------------------------------- | ------- |
| `strip-cone` | Strip a cone | Gnaws a scale off the cone, lets it fall and turns the cone in its forepaws                       | ✔       |
| `bury`       | Bury a nut   | Digs, rams the nut in with the snout, pushes soil over it, presses it down, and takes it up again |         |

## Morph options (`morph`)

Natural coats, in the winter dress with its long tufts. In much of Europe they live side by side; in Britain nearly all are red, and in
the north and east many turn gray in winter. Only colors differ.

| ID      | Name  | Appearance                     | Default |
| ------- | ----- | ------------------------------ | ------- |
| `red`   | Red   | Fox red, darker tail and tufts | ✔       |
| `brown` | Brown | Dark brown                     |         |
| `black` | Black | Nearly black with a brown cast |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a red squirrel at its cone (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner at 32 px, **When** one cycle is watched, **Then** a squirrel is seen to eat a cone, and scales fall.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 16 px, **When** seen on either page, **Then** tail, tufts and the paws at the mouth still say squirrel.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the black morph, **When** `bury` is chosen, **Then** a black squirrel with a white belly buries a nut.

### Edge Cases

- **Small sizes (16–24 px)**: Tail, ears and the cone at the mouth have to be left.
- **Reduced motion**: `strip-cone` rests with the cone at the mouth, `bury` digging, the nut in the mouth.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The squirrel MUST be seen from the side, facing right, on a line of ground: in `strip-cone` upright, the head above the
  trunk, in `bury` leaning forward, the head low. The hind feet MUST stay where they are.
- **FR-002**: The tail MUST be bushy with a loose edge, widest in the middle (more than half as wide as the trunk), thin at the tip. It
  MUST stand behind the back, in `bury` over it, as high as the head or higher, the tip curling away.
- **FR-003**: Both ears MUST stand up and end in a frayed tuft of hairs in a color of its own, in all more than a third as long as
  the head is wide.
- **FR-004**: Throat, breast and belly MUST be one white patch down to the foot, in every morph. The eye MUST be large and dark in a
  pale ring, before the middle of the head, above the nose.
- **FR-005**: In `strip-cone` both forepaws MUST be on the cone, one nearer its base, one nearer its tip, the gnawed base at the mouth.
- **FR-006**: A bite MUST run in this order: the head goes down and gnaws twice; it pulls up with a scale, which stays at the lip until
  the head is up and then falls to the ground, while the paws turn the cone. After three bites it MUST only chew, the paws still.
- **FR-007**: The cone MUST keep its size and its place in the paws; it MUST NOT grow back. That it turns MUST show in its scales,
  which move around it by whole scales.
- **FR-008**: `bury` MUST run in this order: it digs, the forepaws in turn, four strokes each, while soil flies back and heaps up; it
  rams the nut, until then clear of the soil, in with three thrusts of the snout, after which the nut is gone; it pushes soil over it,
  the paws in turn, and the heap grows; it presses the heap flat with both paws at once; it takes the nut up again, as at the start.
- **FR-009**: In `bury` the forepaws MUST NOT pass below the ground, and MUST stay put while the snout thrusts.
- **FR-010**: These MUST NOT be drawn: a white edge along the tail or ears without tufts (gray squirrel); stripes (chipmunk);
  a flight membrane; a bare tail; hopping on the hind legs; full cheeks.
- **FR-011**: The morphs MUST differ in color as in the table. Coat, tail and tufts MUST hold on a dark page, the cone against
  each coat.
- **FR-012**: In mono the squirrel, the cone, the soil and the edge of the belly MUST be ink; the belly, the ring of the eye, the line
  of the thigh and the gaps at back, paws, muzzle, heap and falling scale MUST be paper.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "red squirrel" at 32 px, not "gray squirrel", "chipmunk" or "rat".

## Sources

Read on 2026-12-28.

- Cone: [Polo-Cavia, Vázquez & de Miguel 2015](https://doi.org/10.1371/journal.pone.0118233): it strips the scales from the base on, the
  cone upright; then the cone lies level, base in one forepaw, tip in the other, which "is used to revolve the cone".
- Footage of the cone: [near Krasnoyarsk, 2012](https://www.youtube.com/watch?v=9We6vrjsYlU), a gray animal: short bites, the paws shift
  on the cone, at 57 s a scale flies off; unlike here, the bare part is below.
  [Harz, 2018](https://www.youtube.com/watch?v=wgcoSrsRUT4): the bare end at the mouth, the cone slanting back under the belly.
- Photographs: [cone hanging from both paws](<https://commons.wikimedia.org/wiki/File:Little_cone_eater_(19528825640).jpg>);
  [a heap of stripped scales](https://commons.wikimedia.org/wiki/File:Orava_n%C3%A4ritud_k%C3%A4bid_K%C3%B5rvemaal,_2015._aastal.jpg);
  [tail curling out at the tip](<https://commons.wikimedia.org/wiki/File:Swiss_Squirrel_(55121384484).jpg>).
- Burying: Eibl-Eibesfeldt 1963, _Z. Tierpsychol._ 20: 705–754, [doi](https://doi.org/10.1111/j.1439-0310.1963.tb01184.x),
  [text](https://gwern.net/doc/psychology/animal/1963-eibleibesfeldt.pdf), pp. 712–715: digging, laying down, ramming in with the upper
  incisors, wiping earth over it with the forelegs in turn, pressing down, always in this order; inexperienced animals on hard ground dig
  4–5, thrust 3–5 and press 1–2 times. Often the nut is taken up again before it is covered, and another place tried.
- Footage of the burying: [Sounkyo, Hokkaido, 2023](https://www.youtube.com/watch?v=jCOSgiLsnPU), 15 to 27 s: the hind feet stay, the
  tail sways in an S; the head is down for 8 s, then the forepaws reach forward and press.
  [Another clip](https://www.youtube.com/watch?v=2VEAGdggnXk), from 128 s: the paws dig in turn; the tail drops when the head goes in.
- Body: [Animal Diversity Web](https://animaldiversity.org/accounts/Sciurus_vulgaris/): white or cream belly, ear tufts, coats by region;
  [Mammal Society](https://mammal.org.uk/british-mammals/red-squirrel): tufts largest in midwinter, gone by summer;
  [Wikipedia](https://en.wikipedia.org/wiki/Red_squirrel): body 19–23 cm, tail 15–20 cm.
- Morphs: [Wauters et al. 2004](https://doi.org/10.1515/mamm.2004.005) (abstract): red, brown and black.
  [Biancardi & Gnoli 2016](https://doi.org/10.4081/nhs.2016.287): the colors grade into each other.

**What could not be confirmed**:

- How far the cone turns, and whether after every bite.
- That soil flies back, and which way the strokes go that cover the nut.
- That all black animals have a white belly; the Animal Diversity Web excepts completely black ones.
- Stylized: the cone never gets smaller, so none grows back; one scale falls with each bite; both paws turn the cone, held at a slant
  between the two ways described.
- Stylized: the nut is taken up after it was covered, in the source before. Laying it down is no step of its own. The tail stays
  up during the thrusts, the snout above the soil while it digs. All takes 5 s, in Hokkaido about 12 s.
- Lighter than in life: the black coat and its tufts, for the dark page. Darker: the edge of the belly, for the white page.
