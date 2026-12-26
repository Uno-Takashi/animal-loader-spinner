# Feature Specification: Ring-legged fiddler crab spinner

**Feature Branch**: `094-fiddler-crab` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                     |
| ---------------------------- | ------------------------------------------------------------------- |
| English name / Japanese name | Ring-legged fiddler crab, porcelain fiddler crab / インドシオマネキ |
| Scientific name              | _Austruca annulipes_ (_Uca annulipes_ in older works)               |
| Classification               | Malacostraca, Decapoda, Ocypodidae                                  |
| Distribution                 | Shores from Pakistan through Southeast Asia to Hainan               |
| Why chosen                   | Known on warm shores for one gesture; a common and colorful species |

What makes this species distinctive:

- **The male's giant claw**, pink and smooth, against a small one for eating. It is on the left or on the right.
- **Its wave goes in a circle**: out to the side, up, and back in front from above.
- **Eyes on long yellow stalks**, a dark shell with pale stripes and pointed front corners, ringed legs.

## Behavior options (`behavior`)

| ID     | Name      | Description                                                                                                 | Default |
| ------ | --------- | ----------------------------------------------------------------------------------------------------------- | ------- |
| `wave` | Claw wave | The giant claw goes out to its side, up and back over the eyes, twice; then the crab sits down for a moment | ✔       |
| `feed` | Feed      | The small claw takes sand from the ground and puts it into the mouth, twice; the giant claw hangs beside it |         |

## Morph options (`morph`)

Not breeds: colorings found in nature. Only colors differ.

| ID       | Name         | Appearance                                           | Default |
| -------- | ------------ | ---------------------------------------------------- | ------- |
| `normal` | Normal       | Nearly black shell with white stripes, pink claw     | ✔       |
| `blue`   | Blue-striped | Nearly black shell with light blue stripes           |         |
| `pale`   | Pale         | Whitish shell with darker stripes, nearly white claw |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a fiddler crab that waves (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a crab is seen to beckon with one giant claw.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the giant claw lies across the front, **Then** it can still be told from the body behind it.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the pale morph, **When** `feed` is chosen, **Then** a pale crab eats with its small claw.

### Edge Cases

- **Small sizes (16–24 px)**: The giant claw in both behaviors (its gap down to 32 px), the two eyes and the wide body have to be left.
- **Reduced motion**: `wave` rests with the giant claw up, `feed` with the small claw at the mouth and the giant one hanging.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The crab MUST be seen from the front, standing on the ground. Its shell MUST be wider than high, with a pointed corner on
  each side, and the face below it narrower.
- **FR-002**: One claw MUST be giant, in the wave at least as long as the shell is wide, on the right of the picture, with a wide gap
  between two fingers, the movable one arched and longer. The other claw MUST be less than half as long. Both MUST stay joined to the
  body by their arms.
- **FR-003**: Eight walking legs MUST show, four on each side, each with a paler ring or two.
- **FR-004**: Two eyes MUST stand on two long yellow stalks that start close together, clear of the shell in every pose.
- **FR-005**: A wave MUST run in this order: the giant claw lies level across the front, below the eyes; it swings to its own side, where it
  turns toward the viewer and looks shorter, its gap still open; it goes up beside the eyes until its tips are above them; it comes down in front
  from above.
  It MUST NOT go straight up in front and back the same way.
- **FR-006**: The body MUST stay raised on its legs from the first wave to the second and be lowered only after the second. The feet MUST
  NOT leave their places.
- **FR-007**: In `wave` the small claw MUST be lifted on its side together with the giant one, and come down with it.
- **FR-008**: In `feed` the small claw MUST go to the ground, carry a bit of sand to the mouth and go back without it. The giant claw
  MUST keep still at its side, clear of the mouth, hanging from a raised wrist with the fingers down and an open gap.
- **FR-009**: These MUST NOT be drawn: a second giant claw, pincers that snap in the wave, eyelids, a mouth with a smile.
- **FR-010**: The claw MUST be pink, its arms orange and the legs reddish, with a dark shell and white stripes. `blue` MUST have light blue stripes.
  `pale` MUST have a shell lighter than its stripes and a nearly white claw.
- **FR-011**: In mono the animal MUST be ink; the stripes, the glint in the eyes and the lines around the claws, arms, shell and face MUST be paper.
  The mouth parts are not seen in mono.
- **FR-012**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "fiddler crab" or "crab with one big claw", not "hermit crab".

## Sources

Opened and read on 2026-12-27.

- [Crane 1957](https://archive.org/details/biostor-194133), "Basic Patterns of Display in Fiddler Crabs", _Zoologica_ 42, on this species among
  others: "strongly circular type of lateral wave"; "body raised throughout a series of waves"; a female follows the male into his burrow. The
  drawings of the steps show _A. lactea_, a relative.
- [Shih et al. 2022](https://zoolstud.sinica.edu.tw/Journals/61/61-66.html), _Zoological Studies_ 61: 66 (the DOI 10.6620/zs.2022.61-66 opens 61: 65): range, pointed front corners, arched
  movable finger, tooth near the tip of the other.
- [The same journal, 61: 65](https://doi.org/10.6620/zs.2022.61-65): the East African "_Uca annulipes_" of many studies is now _A. occidentalis_, a
  close relative.
- [Chumsri et al. 2023](https://doi.org/10.31893/jabb.23025), on this species in Thailand: it takes "small amounts of sediments" with the feeding
  claw and puts them into the mouth; the large claw is for courting and fighting, not for feeding.
- [NParks](https://www.nparks.gov.sg/florafaunaweb/fauna/4/9/492): only small claws, with spoon-shaped tips, are used for feeding.
- [Wild Singapore](http://www.wildsingapore.com/wildfacts/crustacea/crab/ocypodoidea/annulipes.htm): claw almost twice as long as the body is
  wide, usually pink, sometimes nearly white; body black to pale "with dark or blue or white stripes"; long yellow stalks; orange, brown or
  reddish legs. Photograph from Pulau Pawai: a pale crab with a whitish giant claw. A caption: "waving his legs and enlarged pincer".
- Footage: [film E 2469 of the IWF](https://www.fiddlercrab.info/video/video_u_occidentalis01.html), Kenya, 1968 to 1970: _A. occidentalis_. A male waves about every two seconds, half of it at rest with the claw across the front; balls of sand lie under a feeding crab. At 17 to 24 s a giant claw hangs beside its crab, fingers down.
- Photos on iNaturalist: [370264805](https://www.inaturalist.org/observations/370264805) (normal, the giant claw beside the mouth),
  [87553367](https://www.inaturalist.org/observations/87553367) (blackish shell with light blue patches),
  [257393648](https://www.inaturalist.org/observations/257393648) (plain whitish shell, no giant claw).
- Japanese name: [fiddlercrab.info](https://www.fiddlercrab.info/u_annulipes.html), the only source found. ヒメシオマネキ, sometimes given, is _Gelasimus vocans_.

**What could not be confirmed**:

- The path and timing of the wave on film for this species: taken from _A. occidentalis_, in agreement with Crane's words on this one.
- Two waves and then sitting down: series are longer and vary.
- The film differs in two things: a walking leg is lifted with the small claw (here the feet stay planted), and in most feeding shots the giant claw
  lies level before the mouth (here it hangs aside, so that the mouth is seen).
- The pace of feeding; the sand that is carried is enlarged to a visible ball.
- Size of the claw: about as long as the shell is wide, in `feed` shorter, to fit the frame; longer in life. The eyes are enlarged.
- The colors: from photographs; stripes and claw of `pale` from the text of Wild Singapore. One animal can change color.
- A name for the species in Korean, Spanish, French, German and Portuguese: none found; the texts use the name of the group.
