# Feature Specification: Indian flying fox spinner

**Feature Branch**: `099-indian-flying-fox` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                     |
| ---------------------------- | ------------------------------------------------------------------- |
| English name / Japanese name | Indian flying fox / インドオオコウモリ                              |
| Scientific name              | _Pteropus medius_ (_P. giganteus_ in most older papers)             |
| Classification               | Mammalia, Chiroptera, Pteropodidae                                  |
| Distribution                 | South Asia, from Pakistan to Bangladesh, Sri Lanka and the Maldives |
| Why chosen                   | One of the largest bats of the world; the first bat here            |

What makes this species distinctive:

- **By day it hangs head down by its feet, fans itself with its wings and wraps itself in them.**
- **A wing is a hand: a clawed thumb and four long fingers with skin between them, hence the scalloped edge.**
- **The face of a fox, with large eyes and plain ears, over a golden collar.**

The closest spinner is the brown-throated sloth ([074](../074-three-toed-sloth/spec.md)), on its back under a branch.

## Behavior options (`behavior`)

| ID            | Name                      | Description                                                                       | Default |
| ------------- | ------------------------- | --------------------------------------------------------------------------------- | ------- |
| `wing-spread` | Spread the wings          | Both wings open and beat twice, wrap the body, the eyes shut, and open again      | ✔       |
| `fan`         | Fan with one wing         | One wing stays folded; the hand of the other sweeps up and down over the belly    |         |
| `rest`        | Rest wrapped in the wings | Only the face is out; it looks aside, moves its ears and yawns with its eyes shut |         |

## Morph options (`morph`)

No named color forms were found.

| ID       | Name   | Appearance                                                   | Default |
| -------- | ------ | ------------------------------------------------------------ | ------- |
| `normal` | Normal | Rufous belly, golden collar, brown head, grayish brown wings | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable by the open wings (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a hanging bat that opens and closes its wings is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant beside the sloth at 32 px, **When** they are compared, **Then** the scalloped wings, the pointed ears and the head at
   the bottom tell the bat apart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** stills of the three behaviors in mono at 32 px, **When** they are compared, **Then** their outlines differ.

### Edge Cases

- **Small sizes (16–24 px)**: Branch, head, ears and the outline of the wings have to be left; toes, fingers and mouth may be lost.
- **Reduced motion**: `wing-spread` rests with both wings open, `fan` in the middle of a beat, `rest` wrapped, all with open eyes.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bat MUST be seen from the front, belly to the viewer, hanging from a branch at the top of the frame, the face lowest and upside
  down.
- **FR-002**: Both feet MUST hold the branch at all times, five toes each in front of it, the legs joined to them.
- **FR-003**: A wing MUST be an arm and a hand: the elbow up beside the belly, the wrist down by the neck, from it a clawed thumb and four fingers,
  the second on the leading edge, the third the longest. Skin MUST run from finger to finger and on to the ankle, its edge cut in between the tips and
  facing up.
- **FR-004**: The face MUST have a narrow muzzle, large brown eyes with dark pupils, and two plain pointed ears.
- **FR-005**: The belly MUST be rufous, the collar golden and the palest part, the wings grayish brown, ears and muzzle darker than the wings. A
  folded hand MUST show a grayer outer face.
- **FR-006**: In `wing-spread` both wings MUST move alike. Open, they MUST reach over more than 90 % of the width of the frame; they beat twice
  without closing, then wrap the body for over half a second and open again.
- **FR-007**: Arm and hand MUST stay joined at the wrist. The arm MUST lead as a wing opens, the hand as it closes.
- **FR-008**: In `fan` one wing MUST stay folded. The other MUST lie across the belly at all times, its tip beyond the folded one; once a second its
  hand MUST sweep about the wrist, its lower edge from the chin up to mid-belly and back. The upper belly MUST stay covered.
- **FR-009**: In `rest` both wings MUST hide the belly, one over the other, with the head and both wrists out.
- **FR-010**: In `rest` the bat MUST swing about its feet by less than 5° in all, look aside for over a second, the muzzle further than the eyes, and
  move its ears; then it yawns with its eyes shut. The mouth MUST be seen only then.
- **FR-011**: Once a cycle both eyes MUST be closed lines for over half a second; in `wing-spread` while the wings are wrapped.
- **FR-012**: Both faces of the wings, the belly and the rim of the ears MUST hold on a white and on a dark page.
- **FR-013**: In mono, lines of paper MUST draw arm, fingers and the edges of wings, belly and toes, a paper collar MUST part the head from the body,
  and a paper hem muzzle and jaw from a wing behind them.
- **FR-014**: These MUST NOT be drawn: a tail, a leaf on the nose, bared fangs, blood, wings that hang with the scallops down.

## Success Criteria _(mandatory)_

- **SC-001**: Shown without its name, it is called a bat within a second.

## Sources

Opened on 2026-12-26 and 2026-12-27.

- [Talukdar & Haloi 2023](https://doi.org/10.12692/ijb/22.5.111-120), _International Journal of Biosciences_ 22(5): a wild colony in Goalpara, Assam.
  Table 2, all "frequently": wing spread, "wings wide open"; wing flap, "fanning body with wing", in the afternoon; sleep, "wings wrapped around body
  with eyes closed". Table 3, two animals: no tail; forearm 172 mm, thumb 46, ear 34; pale tawny mantle, buffy brown underside.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Pteropus_giganteus/): it sleeps wrapped in its wings and fans itself to regulate its
  temperature; large eyes, simple ears, yellowish mantle.
- [Wikipedia](https://en.wikipedia.org/wiki/Indian_flying_fox): claws on the first two digits of the wing and on all five of the foot; dark, brownish
  underparts.
- [_Acerodon jubatus_](https://doi.org/10.1292/jvms.17-0329), a relative: fanning with the wing cools the body.
- Clips at Keoladeo, India, as previews, both of bats with a rufous belly: [a male](https://www.istockphoto.com/video/x-gm2214794755-0) fans with one
  wing across its belly, the tip past the other, folded one: lower edge at the chin at 5.9 and 7.05 s, at mid-belly at 6.4 s; mouth wide open.
  [Another](https://www.istockphoto.com/video/x-gm2214811249-0) holds both wings open for about 2 s and takes off.
- Other clips titled as this species: [in a greenhouse](https://www.istockphoto.com/video/x-gm2221238369-0), it beats both wings, holds them half open
  and folds them in about 3 s, the hand before the arm; brown inside, gray outside. Wrapped, under a roof, [the face
  out](https://www.istockphoto.com/video/x-gm1137827931-0), and [turned aside](https://www.istockphoto.com/video/x-gm1137868697-0).
- Photographs: [the belly side](https://www.inaturalist.org/observations/13450921) in Kota, rufous, with blackish wings; [wrapped, in the
  Maldives](https://www.inaturalist.org/observations/69725484); [the wing in flight](https://www.inaturalist.org/observations/130596571), the third
  finger the longest; [the eyes](https://www.inaturalist.org/observations/185778013), dark reddish brown.
- Names: iNaturalist and Wikipedia in each language.

**What could not be confirmed**:

- Each clip shows one animal; outside Keoladeo only the titles name the species.
- No source shows `wing-spread` in one go; here it is put together within 5 s, and the wings close faster than in the clip.
- The filmed beats of both wings are hard, four to five a second, and close over the body; here they are slowed and shallow.
- The open wings have the half-open pose of the greenhouse bat, tips up, so that the bat stays large; fully open they reach further to the sides.
- The yawn is seen in the fanning male; here it belongs to `rest`. No clip shows the swing clearly.
- Texts call the underside buffy or dark brown; it is drawn after the bats of Keoladeo and Kota.
- Wings and eyes are drawn paler than in the photographs, to hold on a dark page; the head is enlarged and the fingers are shortened, to fit the
  frame.
