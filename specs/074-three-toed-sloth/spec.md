# Feature Specification: Brown-throated sloth spinner

**Feature Branch**: `074-three-toed-sloth` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are
popular worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| English name / Japanese name | Brown-throated sloth / ノドチャミユビナマケモノ                                           |
| Scientific name              | _Bradypus variegatus_                                                                     |
| Classification               | Mammalia, Pilosa, Bradypodidae                                                            |
| Distribution                 | Honduras to Bolivia and Brazil                                                            |
| Why chosen                   | The three-toed sloth most people have seen a picture of; its slowness is known everywhere |

What makes this species distinctive (what the motion and the shape take in):

- **It lives hanging**: belly up under a branch, held by three hooked claws on each foot.
- **It walks there limb by limb**, slowly: a limb is on the branch for about 83 % of its stride.
- **Its neck turns so far that the face is the right way up** while the body is upside down. A two-toed sloth does not do this.
- **Its face**: pale, with a dark stripe through each eye, under a brown crown; arms longer than legs.

## Behavior options (`behavior`)

| ID            | Name                  | Description                                                                         | Default |
| ------------- | --------------------- | ----------------------------------------------------------------------------------- | ------- |
| `travel`      | Travel under a branch | One limb after the other lets go, reaches forward and hooks on; the branch passes   | ✔       |
| `look-around` | Look around           | It hangs from all four limbs; the head turns from ahead to back over the body, once |         |

## Morph options (`morph`)

Natural looks, not breeds. The outline is the same for all.

| ID       | Name              | Appearance                                                                            | Default |
| -------- | ----------------- | ------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal            | Grayish brown                                                                         | ✔       |
| `algae`  | Green with algae  | Green fur, from the algae that grow on it                                             |         |
| `male`   | Male (back patch) | An orange patch with a dark stripe down the middle of the back, between the shoulders |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a sloth on the move (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** a person watches it, **Then** they see a sloth that moves slowly along under a branch.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** a limb reaches forward, **Then** its paw stands above the branch.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** "look-around", **When** one cycle is watched, **Then** the face passes from one side of the head to the other
   and comes back.

---

### Edge Cases

- At about 16 pixels the branch, the hanging body, the limbs and the pale face must remain; claws and fur may blur.
- With reduced motion both behaviors stop hanging from all four limbs, the face half toward the viewer, the eyes open.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the whole animal from the side, belly up under a level branch, head to the right.
- **FR-002**: The face MUST be the right way up in both behaviors: pale, with a dark stripe through each eye, a dark nose and
  a darker crown.
- **FR-003**: Four limbs MUST be drawn, each with three claws that hook over the branch. The arms MUST be longer than the
  legs. Elbows MUST point to the tail, knees to the head.
- **FR-004**: In "travel" the limbs MUST take hold in the order hind, fore of one side, then hind, fore of the other. At
  least two MUST hold at any time, and each for at least three quarters of the cycle.
- **FR-005**: A paw that holds MUST keep its place on the branch. A paw that moves MUST rise over the branch before it goes
  forward.
- **FR-006**: The limbs MUST stay joined to the trunk, which MUST sway with the steps.
- **FR-007**: In "look-around" all paws MUST hold still. The head MUST turn from ahead, past the viewer, to the back, pause
  at both ends, and return.
- **FR-008**: The eyes MUST blink with a line for the closed lid.
- **FR-009**: "Algae" MUST be green. "Male" MUST have an orange patch on the back near the shoulders, with a dark stripe along the
  lower outline, which is the middle of the back in this view; the others MUST NOT.
- **FR-010**: Mono MUST draw animal, claws and branch in ink, and the face, the edges of the near limbs from paw to
  body, of head and claws, and the male's patch in paper.
- **FR-011**: The following MUST NOT be drawn: two claws on a hand, ears that stand out, a long tail, a head that hangs
  upside down, a limb that swings fast or lets go while its neighbor on the other side has.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Nothing jumps within a cycle or at its seam, and nothing but the branch leaves the frame.
- **SC-002**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-003**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## What could not be confirmed

- No video of this species traveling was found. The order of the limbs was read; the path of a paw over the branch, and the
  time it takes, are stylized after a two-toed sloth.
- A stride lasts 6 s here, and a limb holds for 80 % of it; the real stride is not in what was read.
- That the head turns back over the body with the face upright: the range of the neck was read, this path was not.
- The head is drawn too large, the tail a little too long, and the green stronger than on most animals.
- The male's black stripe is drawn dark brown, so that it shows on a dark page; the size of the patch is by eye.

## Sources

- Limb order (lateral sequence, diagonal couplets) and the elbows that pull the body level: McKamy, A. J. et al. (2023),
  "Pump the brakes! The hindlimbs of three-toed sloths decelerate and support suspensory locomotion", _Journal of
  Experimental Biology_ 226, [doi:10.1242/jeb.245622](https://doi.org/10.1242/jeb.245622) (read)
- "Sloths moved slowly (duty factor: 0.83)": Gorvet, M. A. et al. (2020), "Keep calm and hang on", _Journal of Experimental
  Biology_ 223, [doi:10.1242/jeb.218370](https://doi.org/10.1242/jeb.218370) (abstract)
- Elbow 73–177°, knee 107–175° while the limb holds; long arms that reach far forward, hind limbs that stretch far back:
  "Three-Dimensional Limb Kinematics in Brown-Throated Three-Toed Sloths" (2025), _Journal of Experimental Zoology A_,
  [doi:10.1002/jez.2911](https://doi.org/10.1002/jez.2911) (read)
- The head turned about the neck for "'right-side-up' vision during 'upside-down' posture" in _Bradypus_, and not in
  _Choloepus_: "The functional significance of aberrant cervical counts in sloths" (2023), _Proceedings of the Royal Society B_,
  [doi:10.1098/rspb.2023.1592](https://doi.org/10.1098/rspb.2023.1592) (read)
- Green algae on the hair: "On the move: sloths and their epibionts as model mobile ecosystems" (2021), _Biological Reviews_,
  [doi:10.1111/brv.12773](https://doi.org/10.1111/brv.12773) (read)
- The patch of adult males: "A spectrum of speculums" (2026), _Zoology_,
  [doi:10.1016/j.zool.2026.126340](https://doi.org/10.1016/j.zool.2026.126340) (abstract)
- Fur, face, claws, tail, ears, the male's black stripe in orange, distribution:
  [Wikipedia, Brown-throated sloth](https://en.wikipedia.org/wiki/Brown-throated_sloth); limbs and males:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Bradypus_variegatus/) (read through a summary tool)
- Pictures: photographs of this species on Wikimedia Commons, among them
  [one that hangs by its paws with the face upright](https://commons.wikimedia.org/wiki/File:Brown-throated_sloth_%28Bradypus_variegatus%29_female_2.jpg).
  Footage: a [two-toed sloth walking under a rail](https://commons.wikimedia.org/wiki/File:Two-toed_sloth_rail_walking_%E4%BA%8C%E8%B6%BE%E6%A8%B9%E7%8D%BA%E7%88%AC%E8%A1%8C_%28HD%29.webm)
  (a relative: one animal, from the side; it goes to the left, the paws hook over the rail, its head stays in line with the body)
