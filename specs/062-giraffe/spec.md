# Feature Specification: Giraffe spinner

**Feature Branch**: `062-giraffe` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are
popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                          |
| ---------------------------- | ---------------------------------------------------------------------------------------- |
| English name / Japanese name | Giraffe / キリン                                                                         |
| Scientific name              | _Giraffa camelopardalis_                                                                 |
| Classification               | Mammalia, Artiodactyla, Giraffidae                                                       |
| Distribution                 | Africa south of the Sahara                                                               |
| Why chosen                   | The tallest land animal. Its outline and its patches are known to everybody in the world |

Giraffes were long one species. Since 2025 the IUCN accepts four, and _G. camelopardalis_ in the narrow sense is the
northern giraffe. The default coat is therefore the Nubian one, which belongs to _G. camelopardalis_ under both views.

What makes this species distinctive (what the motion and the shape take in):

- **A very long neck on long legs**, with a short trunk whose back slopes down to the tail.
- **A tongue that grasps**: about 45 cm long and blue-black; it wraps around a twig and strips off the leaves.
- **Forelegs spread or bent to drink**: the head does not reach the water otherwise.

## Behavior options (`behavior`)

| ID       | Name   | Description                                                                                        | Default |
| -------- | ------ | -------------------------------------------------------------------------------------------------- | ------- |
| `browse` | Browse | The neck stretches up to a twig, the tongue takes a sprig, and the jaw chews it with the neck down | ✔       |
| `drink`  | Drink  | The forelegs are apart and the muzzle is at the water; the head is raised once to look             |         |

Necking, the fight of males with their necks, is left out: it is combat.

## Morph options (`morph`)

Natural coats, not breeds. Only colors and the edges and extent of the patches differ.

| ID            | Name                  | Appearance                                                                                    | Default |
| ------------- | --------------------- | --------------------------------------------------------------------------------------------- | ------- |
| `nubian`      | Nubian (Rothschild's) | _G. c. camelopardalis_: orange-brown patches on cream, pale lower legs without patches        | ✔       |
| `reticulated` | Reticulated           | _G. (c.) reticulata_: large liver-red polygons, narrow light lines, patches on the lower legs |         |
| `masai`       | Masai                 | _G. (c.) tippelskirchi_: dark brown patches with jagged edges on buff, also on the lower legs |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a giraffe that browses (Priority: P1)

A person sees a giraffe take leaves with its tongue and chew them.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** one sprig goes from the twig into the mouth.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

The mono giraffe is one silhouette with the patches cut out.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the tongue is out, **Then** neck, tongue and twig can be told apart.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses browse or drink, and one of three coats.

**Acceptance Scenarios**:

1. **Given** "drink", **When** one cycle is watched, **Then** the head goes from the water to above the back and down again.

---

### Edge Cases

- At about 16 pixels neck, legs, head and the rise of the neck must remain; the patches may blur.
- With reduced motion, "browse" stops standing with the neck forward, the tongue in, the sprig on the twig. "Drink" stops
  with the forelegs apart and the muzzle at the water.
- The sprig grows again on the twig once it is swallowed, so that the loop can close.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the whole animal from the side, facing right.
- **FR-002**: The neck MUST be long. It MUST bend in more than one place, and the head MUST turn on it.
- **FR-003**: Four legs with dark hooves, two ossicones with dark tufts, a mane along the neck and a tail with a dark tuft
  MUST be drawn.
- **FR-004**: The hooves MUST stand on one line and MUST NOT move in either behavior.
- **FR-005**: In "browse" the neck MUST rise to the twig before the tongue comes out, and come down after it is in. The
  tongue MUST be long, dark and violet, and MUST come out of the mouth. It MUST NOT show in "drink".
- **FR-006**: The sprig MUST leave the twig where the tongue holds it, go between the jaws and be drawn in there as the jaw
  chews. It MUST NOT be seen twice. The twig MUST give way and spring back.
- **FR-007**: With the neck down the jaw MUST chew at least four times.
- **FR-008**: In "drink" the forelegs MUST slant forward and back from the chest, with clear ground between them and the
  hind legs, and the shoulders MUST be lower than when it stands. The shoulders MUST rise a little as the head goes up.
- **FR-009**: In "drink" the muzzle MUST be at the water for about half of the cycle, be raised above the back once, and
  return.
- **FR-010**: The twig MUST be drawn in "browse" only, the water in "drink" only.
- **FR-011**: The Nubian coat MUST have no patches on the lower legs; the other two MUST. The reticulated coat MUST have
  narrower lines between the patches, the Masai coat darker patches with jagged edges.
- **FR-012**: Mono MUST draw the animal, the twig and the water in ink, and the patches, the eye, the inside of the ear and
  of the mouth, and the ripple in paper, with ink around each patch and a paper line between the lips and what
  they hold.
- **FR-013**: The following MUST NOT be drawn: a pink tongue, horns with points, round spots, upper front teeth, a level
  back, two giraffes that fight, a giraffe that reaches the water with straight legs.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Nothing jumps within a cycle or at its seam, and nothing leaves the frame.
- **SC-002**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-003**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head is drawn larger and the legs shorter than in the animal, so that face and tongue can be read at small size.
- The colors are representative colors chosen from photographs.

## Sources

- The tongue, 45 to 50 cm, "blue-black-purple", wraps a branch and strips the leaves:
  [Giraffe Conservation Foundation](https://giraffeconservation.org/facts-about-giraffe/how-long-is-a-giraffes-tongue-what-color-is-it/),
  [Horniman Museum](https://www.horniman.ac.uk/story/specimen-of-the-month-the-giraffe/) (read)
- _G. c. camelopardalis_ "using the tongue to pull a leaf or twig": Gitau, C. G. et al. (2024), _Ecology and Evolution_
  14: e11463, [doi:10.1002/ece3.11463](https://doi.org/10.1002/ece3.11463) (read)
- Drinking with the forelegs splayed or bent:
  [Giraffe Conservation Foundation](https://giraffeconservation.org/facts-about-giraffe/do-giraffe-drink/) (read)
- "Even with splayed legs, the head can be raised": Williams, E. M. (2016), "Giraffe Stature and Neck Elongation:
  Vigilance as an Evolutionary Mechanism", _Biology_ 5: 35,
  [doi:10.3390/biology5030035](https://doi.org/10.3390/biology5030035) (read)
- Ossicones, mane, tail, shoulders, teeth, the four species: [Wikipedia, Giraffe](https://en.wikipedia.org/wiki/Giraffe)
  (read)
- The coats: Wikipedia, [Reticulated](https://en.wikipedia.org/wiki/Reticulated_giraffe),
  [Masai](https://en.wikipedia.org/wiki/Masai_giraffe), [Nubian](https://en.wikipedia.org/wiki/Nubian_giraffe) and
  [Rothschild's giraffe](https://en.wikipedia.org/wiki/Rothschild%27s_giraffe) (read)
- The neck going from level to steep and back in about 2 s each way:
  [video, Kruger](https://commons.wikimedia.org/wiki/File:Giraffe_eating_leaves.webm) (footage)
- The tongue taking food from a hand in about 1 s, the neck steady:
  [video](https://commons.wikimedia.org/wiki/File:Giraffe_Grazzing.webm) (footage)
- The splayed stance, muzzle at the ground, hooves still:
  [video, Uganda](<https://commons.wikimedia.org/wiki/File:Uganda-Giraffe_(Giraffa_camelopardalis_rothschildi)_trinkt_an_einer_Wasserstelle_im_Murchison_Falls_Nationalpark_in_Uganda.webm>),
  3 s (footage); one foreleg forward and one back:
  [photograph, South Africa](https://commons.wikimedia.org/wiki/File:Giraffe_conservation_at_working_with_wildlife.jpg)

What could not be confirmed:

- **The tongue around a twig, and the twig springing back**: read about, not seen on film.
- **The order and timing of a mouthful** (one reach, six chews with the neck down) are a stylization. In the footage the
  neck stays up for several mouthfuls.
- **The jaw** opens downward; a ruminant grinds sideways, which the side view cannot show.
- **How long it drinks**, the dips of the muzzle, the rise of the shoulders, the ripples and the drop are a stylization.
- **The stance**: the forelegs spread to the sides more than the drawing shows.
- **The number and place of the patches**, and the movements of ear and tail, are a stylization.
