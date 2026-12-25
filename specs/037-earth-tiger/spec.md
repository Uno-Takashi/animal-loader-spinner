# Feature Specification: Earth tiger spinner

**Feature Branch**: `037-earth-tiger` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "アースタイガーは追加してください。" (Please add the earth tiger.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Earth tiger tarantula (cobalt blue) / アースタイガー（コバルトブルー）                                                                                                                                                    |
| Scientific name              | _Melopoeus lividus_ (Smith, 1996). Formerly _Haplopelma lividum_ and _Cyriopagopus lividus_; the World Spider Catalog lists the new combination since March 2026                                                          |
| Classification               | Arachnida, Araneae, Theraphosidae, Ornithoctoninae                                                                                                                                                                        |
| Distribution                 | Myanmar and Thailand                                                                                                                                                                                                      |
| Why chosen                   | "Earth tiger" is a trade name for the ground-living and half-arboreal tarantulas of Asia, not a species. The cobalt blue is the one the Japanese Wikipedia names as popular among them. The first arachnid of the library |

What makes this species distinctive (what the motion and the shape take in):

- **Lives in a burrow it digs itself**, and seldom leaves it. It comes out when it senses prey and withdraws again.
- **Pushes balls of soil out of the burrow** when it digs; some lie around the entrance.
- **Blue legs**: dark near the body and vivid blue from the knee to the foot, on a gray body.
- **Slender and short-haired**, unlike the furry tarantulas of America.

No other spinner rises out of a hole seen from above. The garden eel also comes out of the ground, but as an upright
line seen from the side; the spider is a fan of legs seen from above.

## Behavior options (`behavior`)

| ID       | Name   | Description                                                                                                                                                                                                                                                     | Default |
| -------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `emerge` | Emerge | At first it is out, its abdomen still in the hole, and taps the ground with its palps in turn. It goes back backwards until only its face looks out from under the hood of silk, with the tips of its first three pairs of legs on the rim, and walks out again | ✔       |
| `dig`    | Dig    | It gathers soil into a ball in the mouth of the burrow, comes halfway out with the ball in front of it, pushes it off with its palps, and withdraws. The ball rolls on and crumbles. Two older balls lie by the entrance                                        |         |
| `walk`   | Walk   | Without a burrow. It steps with four legs at a time while crumbs of soil pass below it                                                                                                                                                                          |         |

## Morph options (`morph`)

There are no breeds. The options are the female and the adult male of the wild type (core FR-027); only the colors differ.

| ID            | Name            | Appearance                                                                | Default |
| ------------- | --------------- | ------------------------------------------------------------------------- | ------- |
| `normal`      | Normal (female) | Blue legs, dark blue near the body; gray carapace and darker gray abdomen | ✔       |
| `mature-male` | Mature male     | Bronze legs and body, no blue                                             |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a tarantula that comes out of its burrow (Priority: P1)

A person looking at the spinner sees a blue-legged tarantula at a hole with a rim of silk. It goes back in until its face
looks out, and walks out again. The animal is in sight at every moment. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The burrow is where the animal spends its life, and coming out of it is what people wait for.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the legs come out one after another, that no
foot slides, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** the start of a cycle, **When** the spinner is looked at, **Then** the animal is out; at any other moment at least its face and three legs a side show.
2. **Given** the animal is out, **When** it is counted, **Then** it has eight legs and two short palps.
3. **Given** a foot has been put down, **When** the body moves, **Then** the foot stays in its place.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the animal, the silk and the soil are the ink color; the hole, the eyes and the mark on the abdomen are cut out,
and the burrow is one thin ring without threads, so that the thicker legs stand out on it.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96, 32 and 16 pixels.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the blue of the legs stands out from the gray body.
2. **Given** the mono variant, **When** the animal is out, **Then** it is one connected silhouette with ten limbs.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (emerge / dig / walk) and the female or the mature male.

**Why this priority**: Keepers want their own animal, and a walk suits places where a burrow does not.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** "dig", **When** one cycle is watched, **Then** a ball of soil comes out before the animal, rolls on alone and crumbles.
2. **Given** "walk", **When** one cycle is watched, **Then** four feet carry while the other four step, at the speed of the ground.
3. **Given** a morph, **When** it is viewed, **Then** the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the rings of the joints, the eyes and the threads blur. The ring of the burrow and
  the fan of legs that grows out of it must remain, also while the animal is in the burrow.
- With reduced motion (prefers-reduced-motion) `emerge` stops with the animal out and its abdomen in the hole; `dig` in
  the same pose with a ball of soil before it and the older balls beside it; `walk` standing, without a burrow.
- The legs are dark blue near the body, not black, so that they stay joined to the body on a dark background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the tarantula from directly above, the head pointing down.
- **FR-002**: There MUST be eight legs and two palps. The palps MUST be about half as long as the front legs. The third
  pair of legs MUST be the shortest.
- **FR-003**: The carapace and the oval abdomen MUST be two parts joined by a narrow waist, with two chelicerae and one
  small group of eyes at the front, and a dark mark on the abdomen.
- **FR-004**: In `emerge` and `dig` there MUST be a round burrow with a rim of silk, and nothing of the animal behind
  its rear edge may show except what has come out. In `walk` there MUST be no burrow.
- **FR-005**: `emerge` MUST begin and end with the animal out. It MUST go back backwards, wait in the burrow for less than a
  second, come out, and stay at least one second. While it waits, its eyes and chelicerae and the tips of the first three
  pairs of legs MUST show: the hole is never empty.
- **FR-006**: A foot that has been put down MUST stay in its place while the body moves. The legs MUST step from the
  front to the back, the left a little before the right, and go back in the reverse order. A leg MUST NOT fold up, turn over
  or shrink to a stub on the way: it swings at nearly its full length.
- **FR-007**: In `dig` the ball MUST be gathered in the mouth of the burrow, come out in front of the animal, roll on by
  itself, stop, and crumble in place. It MUST NOT appear or vanish at once. The face of the animal MUST stay in sight, and
  the cycle MUST begin with the animal out. The animal MUST show at most its front half.
- **FR-008**: In `walk` the legs L1 R2 L3 R4 and R1 L2 R3 L4 MUST step in turn. The feet on the ground MUST move at the
  speed of the ground. The second and the third leg of a side MUST NOT run into each other.
- **FR-009**: The following MUST NOT be drawn: fangs, venom, prey, a raised threat posture, a bald patch or loose hairs
  (tarantulas of Asia have no urticating hairs), an orb web, a trapdoor, a hanging thread, stripes of a tiger, orange or
  red joints.
- **FR-010**: Nothing may leave the frame, and one cycle MUST last 2–6 seconds at 1× speed and end in its first pose.
- **FR-011**: Mono MUST draw the animal, the silk and the soil in the ink color, and the hole, the eyes and the mark in the
  paper color. The rim MUST be one closed ring, thinner than the legs, and the threads are left out.
- **FR-012**: The female MUST have blue legs and a gray body. The mature male MUST NOT have any blue.

### Key Entities

- **Earth tiger spinner**: one of the "spinners" of the spinner core. Its species ID is `earth-tiger`, its group `arachnids`.
- **Palette**: legs, thighs, body, abdomen, mark, joints, silk, the inner edge of the rim and the threads (which mono leaves out), hole, soil.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one stay, one way back and one way out.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The real animal darts out in an instant, and the dart ends with prey being killed. Drawn is a slow look out and back,
  without prey; the description says that it comes out, not that it hunts slowly.
- Animals of other earth tiger species are other species, not morphs, and out of scope.
- The colors are representative; how blue the animal looks depends on the light.

## Sources

- The accepted name: [World Spider Catalog](https://wsc.nmbe.ch/spec-data/44094) (read)
- "Earth tiger" as the ground-living and half-arboreal tarantulas of Asia, with the cobalt blue as a popular one:
  [Wikipedia (ja), オオツチグモ科](https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AA%E3%83%84%E3%83%81%E3%82%B0%E3%83%A2%E7%A7%91) (read)
- Burrows it digs itself, up to 50 cm deep, seldom left; shooting out when it senses prey near its tube and withdrawing into its
  retreat; very short hair and a slender body: [Wikipedia (de), Blaue Burma-Vogelspinne](https://de.wikipedia.org/wiki/Blaue_Burma-Vogelspinne) (read)
- Darting out of its burrow, the silk of the burrow: "A tarantula with the blues", A Moment of Science, 2024-06-14,
  [Indiana Public Media](https://www.ipm.org/show/amomentofscience/2024-06-14/a-tarantula-with-the-blues) (read)
- Rolling the soil into balls and pushing them out of the nest, balls lying around the entrance; wandering near the burrow at
  night in search of prey: [Wikipedia (ja), コバルトブルータランチュラ](https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%90%E3%83%AB%E3%83%88%E3%83%96%E3%83%AB%E3%83%BC%E3%82%BF%E3%83%A9%E3%83%B3%E3%83%81%E3%83%A5%E3%83%A9) (read)
- The adult male "light tan or bronze": [Wikipedia (en), Cobalt blue tarantula](https://en.wikipedia.org/wiki/Cobalt_blue_tarantula) (read)
- The two sets of four legs: Silva-Pereyra et al. (2019), _PeerJ_, on _Eupalaestrus weijenberghi_,
  [doi:10.7717/peerj.7748](https://doi.org/10.7717/peerj.7748); Kane et al. (2025), _Journal of Experimental Biology_, on
  spiders in general, whose front legs lag a little, [doi:10.1242/jeb.250243](https://doi.org/10.1242/jeb.250243) (read; other species)
- Digging with the chelicerae and the palps and carrying the soil with them: Hembree, D. I. (2017), _Palaeontologia Electronica_
  20.3.45A, on four other tarantulas, [doi:10.26879/780](https://doi.org/10.26879/780) (read; other species)
- Proportions, colors, the pale rings of the joints, the rim of the burrow and the pose at the entrance (abdomen in the hole,
  legs and palps spread over the silk): eight photographs on
  [iNaturalist, taxon 1676747](https://www.inaturalist.org/taxa/1676747), five of them at a burrow (looked at)

What could not be confirmed:

- **No footage of this species was seen.** The order in which the legs come out, the tapping of the palps, the walk backwards
  into the burrow and every duration are a stylization from the photographs and the texts.
- **How long it sits at the entrance**, and how fast it really darts.
- **That this species pushes the soil with its palps**, and its gait: both rest on other species.
- **How the ball is made**: that it rolls the soil together was read, that it does so at the mouth of the burrow was not.
- **That a ball crumbles** is a stylization that lets the loop close.
- **The color of the adult male**: the Japanese Wikipedia calls it dark and plain, the English one bronze. That the blue is
  lost is common to both; the bronze is drawn.
- The behavior rests on encyclopedias and a university radio column. No field study of the species was found, and neither the
  description of 1996 nor the paper behind the new name was read.
- The Korean, Spanish and Portuguese names are literal translations.
