# Feature Specification: Dromedary camel spinner

**Feature Branch**: `112-dromedary` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| English name / Japanese name | Dromedary camel (also one-humped or Arabian camel) / ヒトコブラクダ                             |
| Scientific name              | _Camelus dromedarius_                                                                           |
| Classification               | Mammalia, Artiodactyla, Camelidae                                                               |
| Distribution                 | Domestic, in the dry lands of Africa and of south-western and southern Asia; feral in Australia |
| Why chosen                   | Known worldwide by its outline                                                                  |

What makes this species distinctive:

- **One hump** in the middle of the back.
- **A long neck that dips and rises again**, with a small head on it: heavy upper lids, a hanging lower lip.
- **Long legs under a deep chest and a tucked belly**, on broad flat pads.
- **Its walk is like a pace**: the legs of one side go forward nearly together.
- **It kneels to sit down**, and gets up rump first.

## Behavior options (`behavior`)

| ID     | Name                | Description                                                                                          | Default |
| ------ | ------------------- | ---------------------------------------------------------------------------------------------------- | ------- |
| `walk` | Walk                | The legs of one side go forward nearly together, then those of the other; body and neck go with them | ✔       |
| `sit`  | Sit down and get up | From lying up over the knees, rump first, one forefoot at a time, and down again                     |         |

## Morph options (`morph`)

| ID            | Name        | Appearance                                             | Default |
| ------------- | ----------- | ------------------------------------------------------ | ------- |
| `light-brown` | Light brown | The color of sand; crown of the hump and tail brown    | ✔       |
| `dark-brown`  | Dark brown  | Dark brown; crown of the hump and tail darker still    |         |
| `white`       | White       | Cream white; crown of the hump and tail a darker cream |         |
| `black`       | Black       | Blackish brown, drawn as a dark gray                   |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a walking dromedary (Priority: P1)

**Acceptance Scenarios**:

1. **Given** no name, **When** one cycle is watched, **Then** a camel with one hump is recognized.
2. **Given** a size of 32 pixels, **When** it walks, **Then** the two legs of a side are seen to move together.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 16 pixels, on a light or a dark background, **When** it is seen, **Then** hump, neck and long legs are told apart.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "sit" in any morph, **When** one cycle is watched, **Then** a camel that gets up and sits down is recognized.

---

### Edge Cases

- With reduced motion, "walk" stops as a near forefoot lands; "sit" stops lying, the legs folded on the ground.
- On a dark background the crown of every morph's hump still has to be seen: no color is black.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the animal from the side, facing right, on a line of sandy ground.
- **FR-002**: The back MUST have exactly one hump, in the middle of the trunk and the highest point of it, with a dark crown.
- **FR-003**: The neck MUST leave the chest low, dip below the withers and rise again to the head, in a U. The head MUST be small, with
  a dark upper lid over the top of the eye, a slit for a nostril, a small ear at the back and a lower lip that hangs.
- **FR-004**: The legs from the elbow to the ground MUST be about half of the height at the hump. The belly MUST be higher at the flank
  than at the chest. The feet MUST be broad pads, longer than they are high.
- **FR-005**: In "walk" the forefoot of a side MUST land less than a fifth of a stride after the hind foot of that side, and the
  other side MUST follow half a stride later. Every foot MUST carry the animal for more than half of the stride.
- **FR-006**: A foot that carries weight MUST move with the ground, and a foreleg MUST be straight under the body until its heel leaves
  the ground. In "sit" the hind feet, and the knees that carry the animal, MUST stay where they are.
- **FR-007**: Knees MUST point to the front and hocks to the rear. No joint may come apart, and no foot may go into the ground.
- **FR-008**: In "walk" the trunk MUST rock, the hump sway, and the head go forward and back once with each side, farthest forward
  just after the forefoot has landed. The eye MUST blink once in a cycle.
- **FR-009**: "sit" MUST go through these poses in order: lying on the folded legs; on the knees with the rump
  still down; the rump up with the knees on the ground; the near forefoot set down while the far knee still kneels, then the far
  one; standing. Trunk and legs MUST go down in the reverse order, and the body MUST start and stop softly.
- **FR-010**: In "sit" the head MUST go forward and down before the animal rises, and stay low while the rump is up. On the way down it
  MUST rise as the rump sinks, before the chest goes down.
- **FR-011**: The morphs MUST look as in the table.
- **FR-012**: Mono MUST draw the animal and the ground in ink, and the eye, the mouth, the nostril and a line on the near thigh and
  upper arm in paper. A rim of paper MUST part the near legs from the far ones.
- **FR-013**: The following MUST NOT be drawn: a second hump (_C. bactrianus_), hooves or a mane (horse), a neck that stands straight
  up (llama, giraffe), legs that move in diagonal pairs, a rider, a saddle or a halter.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: The spinner core's success criteria are met for this species too.

## Assumptions

- The animal is a little shorter than in nature and its head larger, for the square frame and the face.
- The far legs are darker and set a little forward, to tell the pairs apart.

## Sources

- The legs of a side in unison: Iglesias Pastrana, C. et al. (2024), _Frontiers in Veterinary Science_ 10: 1297430,
  [doi:10.3389/fvets.2023.1297430](https://doi.org/10.3389/fvets.2023.1297430) (read)
- The same, and the foot pads: Clemente, C. J. et al. (2020), _Scientific Reports_ 10: 3856,
  [doi:10.1038/s41598-020-60795-9](https://doi.org/10.1038/s41598-020-60795-9) (read)
- The pace-like walk as by far the dominant gait: Dagg, A. I. (1974), _Journal of
  Zoology_ 174: 67–78, [doi:10.1111/j.1469-7998.1974.tb03144.x](https://doi.org/10.1111/j.1469-7998.1974.tb03144.x) (abstract)
- Sitting down and getting up, step by step; the coat colors: Leese, A. S. (1927), _A Treatise on the One-Humped Camel in Health and in
  Disease_, pp. 14–16, [Internet Archive](https://archive.org/details/treatiseonehumpedcamel) (read)
- The four predominant coat colors: Almathen, F. et al. (2018), _Journal of Heredity_ 109: 700–706,
  [doi:10.1093/jhered/esy024](https://doi.org/10.1093/jhered/esy024) (read; a dark brown breed is darker on hump and tail)
- Getting up, with a pause on the knees: [iStock clip 1468216298](https://www.istockphoto.com/video/gm1468216298-499792011), public preview,
  Sahara (footage of one ridden animal, without its legs)
- Sitting down, legs and head: [iStock clip 2253685043](https://www.istockphoto.com/video/gm2253685043-667052275),
  public preview, Oman (footage of one free animal, from the side)
- The order and the timing of the feet, the angles of the joints: Muybridge, E. (1887), "A single humpback camel walking",
  [Wellcome Collection](https://wellcomecollection.org/works/e8396pf9) (16 photographs)
- The stride (1.5 to 2 s), the neck, the proportions, the dark crown:
  [Wikimedia Commons, Camelus dromedarius - 2016-01-18](https://commons.wikimedia.org/wiki/File:Camelus_dromedarius_-_2016-01-18.webm)
  (footage of a herd near Dubai; two animals from the side)

What could not be confirmed:

- **The time.** On film getting up and sitting down took over five seconds each; here less than three.
- **The delay of the forefoot** after the hind foot is 0.12 (Muybridge) to about 0.2 of a stride on film; 0.11 is drawn, so that
  the pairs read.
- **How far trunk, hump and neck move** was judged by eye.
- **The shades**, and a darker crown in all four colors, are a choice; black is drawn as a dark gray, and the tuft of the tail, often
  black, in the color of the crown.
