# Feature Specification: Tiger spinner

**Feature Branch**: `067-tiger` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                            |
| ---------------------------- | -------------------------------------------------------------------------- |
| English name / Japanese name | Tiger / トラ                                                               |
| Scientific name              | _Panthera tigris_                                                          |
| Classification               | Mammalia, Carnivora, Felidae                                               |
| Distribution                 | Asia, from India and the Sunda Islands to the Russian Far East             |
| Why chosen                   | One of the best-known animals of the world, and a sign of the Asian zodiac |

What makes this species distinctive:

- **It stalks**: low to the ground, with cautious steps, so that prey neither sees nor hears it.
- **Dark stripes with pointed ends** on orange, a white belly and white cheeks, a ringed tail with a black tip.
- **It swims well**, and crosses wide rivers.

## Behavior options (`behavior`)

| ID      | Name  | Description                                                                                                            | Default |
| ------- | ----- | ---------------------------------------------------------------------------------------------------------------------- | ------- |
| `stalk` | Stalk | Low to the ground, one paw after the other, the shoulder blades rising in turn, the head still, the tail tip twitching | ✔       |
| `swim`  | Swim  | Head, shoulders and a strip of the back above the water, the shoulders stroking in turn                                |         |

## Morph options (`morph`)

All three are natural color variants of the species. White tigers are known today almost only from captivity; a few golden ones live wild in
Kaziranga (India).

| ID       | Name   | Appearance                                    | Default |
| -------- | ------ | --------------------------------------------- | ------- |
| `normal` | Normal | Orange, blackish stripes, yellow eyes         | ✔       |
| `white`  | White  | Off-white, dark grey-brown stripes, blue eyes |         |
| `golden` | Golden | Pale golden, reddish-brown stripes            |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a stalking tiger (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a tiger that creeps up on something is recognized.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light and on a dark page, **When** it stalks, **Then** the stripes, the face and the shoulder
   blade that is up can be made out.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "swim" in any morph, **When** the text is covered, **Then** a swimming tiger is recognized.

---

### Edge Cases

- At 16 pixels face and rings blur. Orange with dark stripes, the low body and the wave line must remain.
- With reduced motion, "stalk" stands low on all four paws, and "swim" lies in the water.
- The white tiger is an off-white that holds on a white page. Ears and tail tip have an edge in the color of the coat,
  so that they hold on a dark page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The body MUST be seen from the side, going to the right, with the face turned halfway to the viewer. Only the ground and the
  water may leave the frame.
- **FR-002**: The trunk MUST have dark stripes from the back and from the belly, those of the haunch MUST be level rather than upright, the
  shoulder MUST have none, the tail MUST have rings and a dark tip, and belly, cheeks, muzzle and brows MUST be white.
- **FR-003**: The head MUST have two round ears, edged in the color of the coat, two eyes with round pupils, and stripes on forehead and cheeks.
- **FR-004**: In "stalk" the body MUST be low: the belly nearer to the ground than half the height of the back, and the top of the head
  below the shoulder blade that is up.
- **FR-005**: The paws MUST step one at a time, in the order hind, fore of one side, then hind, fore of the other. A paw that carries
  weight MUST stand on the ground and MUST NOT slide.
- **FR-006**: The ground MUST pass slowly and slow down further each time a paw is set down.
- **FR-007**: Each shoulder blade MUST rise above the back while its foreleg carries weight, and sink while that leg swings. The head MUST stay still.
- **FR-008**: The tail MUST hang low, off the ground, and its tip MUST twitch twice per cycle.
- **FR-009**: Elbows MUST bend to the rear and knees to the front.
- **FR-010**: In "swim" head, shoulders and a low strip of the back MUST be above the water line, and legs and tail MUST NOT be seen. The
  shoulders MUST move up and forward in turn, the head MUST bob a little with the chin at the water, and ripples MUST run from the chest to
  the rear.
- **FR-011**: The morphs MUST look as in the table.
- **FR-012**: Mono MUST draw animal, ground and water in the ink color, and stripes, irises, nose, mouth and the edge of the near shoulder in
  the paper color. No paper line may cut trunk or tail in two, and the water MUST be lines, not a surface.
- **FR-013**: The following MUST NOT be drawn: prey, a mane, spots, slit pupils, bared teeth, the white spot of the ears (it is on their
  back), pink eyes in the white tiger.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Sources

- Silent, cautious steps, low to the ground, so as not to be seen or heard; stripes, white parts, ringed tail; rivers of 6–8 km:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Panthera_tigris/) (read)
- Crouched with the head lowered, creeping and standing still in turn; stripes level on limbs and denser at the rear; black tip of the
  tail; the three color variants: [Wikipedia, Tiger](https://en.wikipedia.org/wiki/Tiger) (read)
- Powerful swimmer: [San Diego Zoo Wildlife Alliance](https://ielc.libguides.com/sdzg/factsheets/tiger/behavior) (read);
  [Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/tiger) (read)
- The lower a cat crouches, the more evenly its footfalls are spaced: Bishop, K. L. et al. (2008), _PLoS ONE_ 3: e3808,
  [doi:10.1371/journal.pone.0003808](https://doi.org/10.1371/journal.pone.0003808), with a film of the crouched walk (read; the domestic cat)
- A tiger that watches a bear keeps still "except to twitch its tail": _Ecology and Evolution_ (2024),
  [doi:10.1002/ece3.11524](https://doi.org/10.1002/ece3.11524) (read; the tiger was lying)
- One wild tigress walks, from the front and the side, her shoulder standing out over the leg that carries her:
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_walk_with_the_Tigress.webm), 18 s (footage)
- One tiger in a zoo walks past upright; order of the paws, quiet head:
  [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Siberian_tiger_(Panthera_tigris_altaica)_pacing_around.webm>), 16 s (footage)
- Swimming: [head and neck, from the side](https://commons.wikimedia.org/wiki/File:Bengal_Tiger_swimming_across_canal_in_Sundarban.jpg),
  [with a strip of the back](https://commons.wikimedia.org/wiki/File:Sundarban_tiger_swimming.jpg) (photographs)
- White: Xu, X. et al. (2013), _Current Biology_ 23: 1031–1035, [doi:10.1016/j.cub.2013.04.054](https://doi.org/10.1016/j.cub.2013.04.054)
  (abstract); blue eyes: [Wikipedia](https://en.wikipedia.org/wiki/White_tiger) (read)
- Golden: Xu, X. et al. (2017), _Cell Research_ 27: 954–957, [doi:10.1038/cr.2017.32](https://doi.org/10.1038/cr.2017.32) (abstract);
  reddish-brown stripes: [Wikipedia](https://en.wikipedia.org/wiki/Golden_tiger) (read); wild in Kaziranga:
  [Deccan Herald](https://www.deccanherald.com/india/no-reason-to-celebrate-kazirangas-golden-tigers-say-park-officials-860811.html),
  [CNN](https://www.aol.com/news/why-rare-golden-tiger-photographed-012915587.html) (press reports, read only as search results)

What could not be confirmed:

- **No film of a stalking tiger was found.** The bent legs and the spacing of the steps follow the domestic cat, their order the walking tiger.
- **How far the shoulder blades rise** in the stalk, and **the twitching tail** while it walks, are stylized.
- **The shoulders moving in turn in the water, and a ripple for each stroke,** were not seen on film; the photographs show one moment each. The back is a little higher
  than in most of them.
- **The slowing at every step** is stylized; a tiger also stops altogether.
- **The face turned to the viewer** is a choice: a stalking tiger looks at its prey. The head is larger than in the animal, the stripes are fewer.
