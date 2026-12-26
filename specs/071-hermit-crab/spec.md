# Feature Specification: Caribbean hermit crab spinner

**Feature Branch**: `071-hermit-crab` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                            |
| ---------------------------- | ---------------------------------------------------------- |
| English name / Japanese name | Caribbean hermit crab, purple pincher / カリブオカヤドカリ |
| Scientific name              | _Coenobita clypeatus_                                      |
| Classification               | Malacostraca, Decapoda, Coenobitidae                       |
| Distribution                 | Southern Florida and the Caribbean, far inland too         |
| Why chosen                   | The land hermit crab best known as a pet and at the beach  |

What makes this species distinctive:

- **It closes its shell with its claw**: the crab pulls in and the large, purplish claw becomes the door.
- **The claws differ in size**: the left one is much the larger.
- **A snail's shell carried on land**, often that of the West Indian top snail, and eyes on stalks.

## Behavior options (`behavior`)

| ID     | Name              | Description                                                                                                                | Default |
| ------ | ----------------- | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| `hide` | Hide in its shell | The head goes in, the legs let the shell down and fold, the claw shuts the opening; later the crab peeks out and stands up | ✔       |
| `walk` | Walk              | Three limbs step while the other three carry; the shell sways along                                                        |         |

## Morph options (`morph`)

Not breeds: two life stages. Only colors differ.

| ID         | Name     | Appearance                                     | Default |
| ---------- | -------- | ---------------------------------------------- | ------- |
| `adult`    | Adult    | Red-brown to orange-red legs, purple claw      | ✔       |
| `juvenile` | Juvenile | Pale sandy body and legs, the claw as colorful |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a hermit crab that hides (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a hermit crab is seen to vanish into its shell, shut it
   with the purple claw, and look out again.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the shell is shut, **Then** the claw can still be told from the shell around it.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the juvenile, **When** `walk` is chosen, **Then** a pale crab walks like the adult.

### Edge Cases

- **Small sizes (16–24 px)**: The spiral shell, the eyes and the purple claw have to be left. The dots
  and the antennae may be lost.
- **Reduced motion**: Both behaviors rest standing, with eyes, antennae and all legs out.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The crab MUST be seen from its left and a little from the front, so that its large left claw is the near one. It MUST look
  out of a spiral shell with stepped whorls, whose tip points up and back.
- **FR-002**: Six limbs MUST show: two claws and four walking legs with pointed tips. The near (left) claw MUST be much larger than
  the other.
- **FR-003**: Two eyes MUST stand on stalks. A long and a short pair of antennae belong to the head; of the short one a single one shows.
- **FR-004**: `hide` MUST run in this order: antennae and head go in; the shell comes down on bending legs whose feet stay in place; the
  legs fold in; the claw shuts the opening last. While it is shut, the claw MUST lie within the rim and cover most of the opening, the
  two folded near legs the rest, and no eye, antenna or far limb may be seen.
- **FR-005**: It MUST come out in this order: the antennae, the eyes over the lowered claw, a look around, then the legs, and the
  shell once they stand on the ground.
- **FR-006**: In `walk` the limbs MUST step in two sets of three: the large claw with the second walking leg of its side and the
  first of the other, and the reverse. A foot that carries MUST keep its place on the passing ground, and at least three
  carry at any time.
- **FR-007**: The shell MUST stay on the crab's back and sway with the steps. The limbs MUST stay joined to the body.
- **FR-008**: These MUST NOT be drawn: eight long legs like a true crab's, the soft abdomen or the small rear legs that hold the
  shell, eyelids, a mouth with a smile, and a crab without a shell or changing it.
- **FR-009**: The adult MUST have red to orange legs, and the juvenile MUST be paler. In both the large claw MUST be purple and
  the only purple part.
- **FR-010**: In mono the animal and the shell MUST be ink; the opening, the seams and blotches of the shell, the eyes and the lines between limbs
  MUST be paper.
- **FR-011**: One cycle MUST be 2–6 seconds, without a jump at the seam and without leaving the frame.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "hermit crab", not "crab" or "snail".

## Sources

Opened on 2026-12-26. Unless noted, the passage was read in the source itself.

- [Common Coastal Flora and Fauna of Vieques](https://web.archive.org/web/20090815173940/http://mapping2.orr.noaa.gov/portal/vieques/pdfs/VCHTbook.pdf)
  (NOAA, archived), on this species: lives in the top snail's shell, and "uses its large claw (in this species it is a purplish color) to
  close the entrance to the shell and protect itself"; range.
- [Shragai et al. 2017](https://doi.org/10.7717/peerj.4058), "Hermit crab response to a visual threat is sensitive to looming cues",
  _PeerJ_, on this species: it hides in its shell from an approaching shape, and emerges again.
- [Sumra & Stahlman 2019](https://doi.org/10.1016/j.sjbs.2018.09.008), "A non-selective serotonin antagonist promotes rapid habituation
  in the terrestrial hermit crab", _Saudi Journal of Biological Sciences_, on this species: it pulls the body inward; it counts as emerged when its
  eyes can be seen.
- [Ege et al. 2026](https://doi.org/10.1002/jmor.70161), "On Shell Closure and Beyond", _Journal of Morphology_, on the family: the dominant left claw,
  with the second and third pairs of limbs, forms a tight operculum.
- [Herreid & Full 1986](https://doi.org/10.1242/jeb.120.1.283), "Locomotion of Hermit Crabs (_Coenobita compressus_) on Beach and
  Treadmill", _Journal of Experimental Biology_. Abstract only, and a relative: forward on six legs in an alternating tripod; the claws act
  largely as supports.
- [Liberty Science Center](https://lsc.org/news-and-social/news/purple-pincher-hermit-crabs-make-an-amazing-journey-each-summer): every
  summer "the crabs" travel up to 15 km to the ocean to release their eggs. Only females carry eggs, so the texts name them.
- [Coenobita Species](https://coenobitaspecies.com/coenobita-clypeatus/), a site by keepers: juveniles pale with a brightly colored large claw,
  adults deep red to nearly black; purple claw; round eyes; dark granules.
- Photos: [a hidden crab from two sides](https://commons.wikimedia.org/wiki/File:Coenobita_clypeatus_in_shell.jpg): the claw fills the
  opening, two legs folded at its edge. 48 research-grade iNaturalist records: legs brown, red or orange, claw purple
  to brown; small crabs pale (174104780, 206695496).
- Footage: [Belize](https://www.gettyimages.ie/detail/video/hermit-crab-emerges-from-shell-on-beach-belize-stock-video-footage/1138391087):
  one crab from its right, 15 s. The shell lies on the sand; the folded limbs move out a little, then long antennae, short antennae and eyes
  appear, last the shell is lifted. The species is not named; it is the only _Coenobita_ of the Atlantic.
- Footage: [Dominican Republic](https://commons.wikimedia.org/wiki/File:Hermit_crabs_DR.webm): two small land hermit crabs walk, from far
  away; not named.
- Japanese name: [One's habitat](https://ones-habitat.hatenablog.com/entry/2024/11/30/004937), a naturalist's blog.

**What could not be confirmed**:

- The order in which the parts go in: no footage of this species. Taken as the reverse of coming out, with the claw last because it is the door. That the legs let the shell down is ours.
- The time: in the clip coming out takes over 10 s. The loop is shorter.
- That this species walks in alternating tripods: from a relative.
- That the crab hides again and again, and the look around with the eyestalks: for the loop, and ours.
- The shell: it is of no particular species.
- The small claw in the color of the legs: it is often purplish too.
- The Brazilian Portuguese name: no source was found.
