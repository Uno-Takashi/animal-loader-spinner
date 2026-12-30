# Feature Specification: Domestic goat spinner

**Feature Branch**: `132-domestic-goat` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-30

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (As far as the famous animals that take care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md)

## Species profile

|                              |                                                                |
| ---------------------------- | -------------------------------------------------------------- |
| English name / Japanese name | Domestic goat / ヤギ                                           |
| Scientific name              | _Capra hircus_                                                 |
| Classification               | Mammalia, Artiodactyla, Bovidae                                |
| Distribution                 | Kept by people nearly worldwide                                |
| Why chosen                   | Known everywhere for climbing and eating whatever it can reach |

What makes this species distinctive:

- **Horns that sweep back** and **a beard**, which both sexes may have.
- **A short tail held up**; a sheep's hangs down.
- **A pupil that is a level slit.**
- **It feeds on its hind legs** and in trees.

## Behavior options (`behavior`)

| ID             | Name                | Description                                                                                 | Default |
| -------------- | ------------------- | ------------------------------------------------------------------------------------------- | ------- |
| `reach-up`     | Reach up for leaves | Rears at a tree, sets its forefeet on the trunk, pulls off a leaf, comes down and eats it   | ✔       |
| `feed-in-tree` | Feed in a tree      | Stands on a limb of a tree, lowers its neck, pulls off a leaf and raises its head to eat it |         |

## Morph options (`morph`)

Coats of four Swiss breeds of one build.

| ID           | Name                              | Appearance                                                                         | Default |
| ------------ | --------------------------------- | ---------------------------------------------------------------------------------- | ------- |
| `white`      | White                             | White all over (Saanen)                                                            | ✔       |
| `chamois`    | Chamois-colored (brown and black) | Brown; black on face, muzzle, ears, tail, belly and lower legs, and along the back |         |
| `toggenburg` | Toggenburg (gray-brown and white) | Gray-brown; white on face, muzzle, ears, tail and lower legs                       |         |
| `black`      | Black                             | Black all over (Nera Verzasca)                                                     |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a goat that rises for a leaf (Priority: P1)

**Acceptance Scenarios**:

1. **Given** no name, **When** one cycle is watched, **Then** a goat that stands up to eat from a tree is recognized.
2. **Given** a size of 32 pixels, **When** the cycle runs, **Then** the change from four legs to two and back is seen.

---

### User Story 2 - Reads as the same animal in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 32 pixels, on a light or a dark background, **Then** horn, beard and tail are seen, and it is no sheep, deer or giraffe.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "feed-in-tree" in any morph, **When** one cycle is watched, **Then** a goat that eats on top of a tree is recognized.

---

### Edge Cases

- With reduced motion, "reach-up" stops on the hind legs, the forefeet on the trunk and the lips at a leaf; "feed-in-tree" stops on the limb, the head up, a leaf in its mouth.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The goat MUST be drawn from the side, facing right. A horn MUST rise from the crown and sweep back and down in an arc, its tip
  behind the ear's root. A beard MUST hang from the chin, within 35° of straight down in every pose. On four legs the short tail MUST stand
  up, above the back.
- **FR-002**: The eye MUST be yellow with a dark pupil at least twice as wide as high, which stays within 15° of level while the head turns.
- **FR-003**: The hind legs MUST bend at a hock that points back, in every pose. Every hoof MUST show its cleft. All pieces of the body MUST stay
  joined.
- **FR-004**: In "reach-up" the hind hooves MUST NOT move, and a forehoof MUST NOT slide on the ground or be drawn along the bark. The head MUST go up toward the leaves first, then the front, one forefoot after the other; the croup MUST sink last. The back MUST stay at 50–60° for the meal. The goat MUST come down faster and faster, land where its forefeet stood with its back still sloping, and give.
- **FR-005**: The lips MUST take a leaf where it grows. The goat MUST pull, the branch MUST follow and then spring
  back past its place. The torn leaf MUST stay at the mouth, get shorter while the jaw works, and be gone before the next one.
- **FR-006**: No leaf may grow back in view: a neighbor MUST hide the torn leaf's place, and another leaf swings out from behind it.
- **FR-007**: In "feed-in-tree" all four hooves MUST stand on a thick limb, clear of the ground, which MUST grow out of a trunk that runs on up behind the goat, with leaves above. The head MUST go from above the
  back to below it, and up again. Limb and goat MUST sway a little after the pull.
- **FR-008**: The coats MUST be those of the morph table. "white" and "black" MUST have no marks.
- **FR-009**: The poses at rest MUST be those of the edge cases.
- **FR-010**: A line around the goat MUST be seen on a white and a dark page and on the coat of "toggenburg". The far legs MUST be darker than the near ones.
- **FR-011**: Mono MUST draw goat, tree and ground in ink, the tree as thin lines. A paper line at least one unit wide MUST part the goat from the tree and from the leaf in its mouth, and the near legs from the far
  ones. The eye MUST be paper with a pupil in ink.
- **FR-012**: The following MUST NOT be drawn: wool, a hanging tail, antlers, a person, a rope or a fence.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "goat" within a second.

## Assumptions

- One horn covers the other: one is drawn.
- Enlarged: head about 1.3 times, ears twice, hooves three times, leaves several times.
- Horns (as long as a buck's), beard and body are the same in every morph. The Toggenburg's light mantle is left out, and its white tail stands for the white around a brown one.
- On film a goat stays up from 3 to more than 20 seconds and takes many.
- It lands with its back at 10°, on film at about 21°, and gives less.
- The jaw only opens; goats also grind sideways.

## Sources

- "up to 8% of their time feeding on their rear legs despite ample availability of lower level forage", climbing trees: Zobel, G. et al. (2018), _Translational Animal Science_ 3: 212–224,
  [doi:10.1093/tas/txy145](https://doi.org/10.1093/tas/txy145) (read)
- 4 % of the foraging time over the year, 8 % in the wet season: Pfister, J. A. et al. (1988), _Journal of Applied Ecology_ 25: 379–388,
  [doi:10.2307/2403830](https://doi.org/10.2307/2403830) (abstract)
- Morocco: goats "often climb in trees to graze leaves": Lybbert, T. J. et al. (2011), _PNAS_ 108: 13963–13968,
  [doi:10.1073/pnas.1106382108](https://doi.org/10.1073/pnas.1106382108) (read). Beside tourist roads they are trained or carried up, elsewhere they climb on their own: [National Geographic](https://www.nationalgeographic.com/animals/article/moroccos-tree-climbing-goats) (read)
- Beard, tail against the sheep's, pupil, "the only ruminant to regularly climb trees": [Wikipedia, Goat](https://en.wikipedia.org/wiki/Goat) (read)
- Level pupils: Banks, M. S. et al. (2015), _Science Advances_ 1: e1500391,
  [doi:10.1126/sciadv.1500391](https://doi.org/10.1126/sciadv.1500391) (abstract). Goats turn their eyes on lowering the head: [UC Berkeley](https://news.berkeley.edu/2015/08/07/pupil-shape-and-ecological-niche/) (read)
- Coats: Swiss breed standards of 2025 (read):
  [Saanen](https://www.szzv.ch/fileadmin/01_szzv/07_Download/07_Rassenstandards/Rassenstandard_2025_DE_Definitiv_01.01.2025_SA.pdf),
  [Chamois Colored](https://www.szzv.ch/fileadmin/01_szzv/07_Download/07_Rassenstandards/Rassenstandard_2025_DE_Definitiv_01.01.2025_GG.pdf),
  [Toggenburg](https://www.szzv.ch/fileadmin/01_szzv/07_Download/07_Rassenstandards/Rassenstandard_2025_DE_Definitiv_01.01.2025_TO.pdf),
  [Nera Verzasca](https://www.szzv.ch/fileadmin/01_szzv/07_Download/07_Rassenstandards/Rassenstandard_2025_DE_Definitiv_01.01.2025_NV.pdf).
  Ears and muzzle: [ADGA standards](https://adga.org/wp-content/uploads/2015/08/JT2-7.pdf) (read); photographs
  [Toggenburger Goat](https://commons.wikimedia.org/wiki/File:Toggenburger_Goat.jpg), [Gämse](https://commons.wikimedia.org/wiki/File:G%C3%A4mse.JPG)
- Rearing (previews of iStock): [2229584777](https://www.istockphoto.com/video/gm2229584777-645299362) (head up, one forefoot after the other, croup down last; lands with the back sloping; the tail stands out level),
  [1190579198](https://www.istockphoto.com/video/gm1190579198-337561833) (head up before it rises; up in 0.5 s, down in 0.4 s),
  [859465338](https://www.istockphoto.com/video/gm859465338-142592205) (hooves flat against a leaning trunk, forelegs level, back at about 60°, down in 0.6 s),
  [2187920739](https://www.istockphoto.com/video/gm2187920739-606473469) (hooves against a thin trunk at 25–45°, forelegs bent round it at 50–60°; up for more than 21 s)
- The pull: [956661442](https://www.istockphoto.com/video/gm956661442-261201101) (the head jerks back, the branch follows and springs back)
- In a tree: [A goat on a tree](https://commons.wikimedia.org/wiki/File:A_goat_on_a_tree.jpg) (four hooves on a limb of a trunk, head lowered), [Goats climb argan trees](https://commons.wikimedia.org/wiki/File:Goats_climb_argan_trees.jpeg),
  [1136375016](https://www.istockphoto.com/video/gm1136375016-302614986) (neck down and up)
- Proportions, on a stump: [2199937371](https://www.istockphoto.com/video/gm2199937371-617669902)

What could not be confirmed:

How the leaf goes in and gets shorter, how exactly a goat's pupil stays level, and how the ears move.
