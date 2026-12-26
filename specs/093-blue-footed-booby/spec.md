# Feature Specification: Blue-footed booby spinner

**Feature Branch**: `093-blue-footed-booby` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                   |
| ---------------------------- | ----------------------------------------------------------------- |
| English name / Japanese name | Blue-footed booby / アオアシカツオドリ                            |
| Scientific name              | _Sula nebouxii_                                                   |
| Classification               | Aves, Suliformes, Sulidae                                         |
| Distribution                 | Pacific coast from Mexico to Peru, and the Galápagos Islands      |
| Why chosen                   | The emblem of the Galápagos, known for its feet and its courtship |

What makes this species distinctive:

- **Bright blue webbed feet**, shown off in courtship by lifting them in turn.
- **Sky-pointing**: bill, tail and wing tips go up.
- **A long pointed blue-gray bill**, a pale yellow eye, a streaked head on a white front, brown wings, a white tail.

The Peruvian booby (_Sula variegata_) looks similar, with gray feet and a white head.

## Behavior options (`behavior`)

| ID          | Name            | Description                                                                                         | Default |
| ----------- | --------------- | --------------------------------------------------------------------------------------------------- | ------- |
| `dance`     | Courtship dance | Lifts one foot, then the other, high and out to the side, leaning over the foot that stands         | ✔       |
| `sky-point` | Sky-pointing    | Lifts a foot, then points the bill to the sky, opens the wings with the tips up and raises the tail |         |

## Morph options (`morph`)

| ID       | Name   | Appearance     | Default |
| -------- | ------ | -------------- | ------- |
| `normal` | Normal | The adult bird | ✔       |

The shade of the feet changes with food, age and sex: a state, not a morph. The juvenile is left out: the behaviors are
those of adults.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as the dancing blue-footed booby (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** one sees that a long-billed bird shows its blue feet in
   turn.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** a foot is up, **Then** the long bill, the white front and the web of the foot
   are still seen.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors side by side, **When** both are watched, **Then** one is told from the other at a glance, at rest too.

### Edge Cases

- **Small sizes (16–24 px)**: The bill, the light front between dark wings, and the feet, one of them up, are still seen.
- **Reduced motion**: `dance` rests with the right foot of the picture up, `sky-point` with the wings open and the bill up.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST show its breast to the viewer, with the head turned to the right, over more than half of the
  frame's width and without scenery. In `dance` the bill MUST reach beyond the front.
- **FR-002**: The bill MUST be long, straight, pointed and blue-gray, longer than the head is wide. The eye MUST be yellow, with a dark
  pupil, inside bare blue-gray skin. Head and neck MUST be brown with pale streaks and end in points on the breast.
- **FR-003**: Breast and belly MUST be white, the wings brown with darker flight feathers. The tail MUST be white with narrow brown
  edges and come from behind the left hip, spread low beside the wing; raised in `sky-point`, it is seen between the left wing and
  the head.
- **FR-004**: Legs and feet MUST be bright blue, the strongest color of the bird, and a stretch of the leg MUST be seen between the
  belly and a foot that stands. Each foot MUST have four toes in one web.
- **FR-005**: In `dance` the feet MUST take turns: a foot goes up and out to the side, level with the lower edge of the belly, turns its
  spread web outward, is held there, and comes down on the same place. The other one MUST NOT move meanwhile. The trunk MUST lean
  over the standing foot before the other leaves the ground. The wings stay folded, and the bill points down without touching a wing.
- **FR-006**: In `sky-point` a foot MUST go up and down first. Then the bill goes up steeply, and both wings open alike, with the
  wrist low and the tip above the head, while the tail rises. The pose MUST be held for a second or more; the bill comes down before
  the wings are folded. The trunk MUST sink a little as the wings open and rise again as they fold.
- **FR-007**: In mono the bird MUST be ink, with a paper front inside an ink line, paper streaks, toes and middle of the tail, a paper
  eye with an ink pupil, a paper line between face and head, and one around the arm, which parts it from tail and hand.
- **FR-008**: These MUST NOT be drawn: gray, red or orange feet, toes without a web, a yellow bill, a white head, wings raised with the
  wrist at the top, both feet in the air.
- **FR-009**: The outline MUST be seen on white and on dark pages; a rim holds the white front.
- **FR-010**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "blue-footed booby", or "the bird with the blue feet", within a
  second.

## Sources

Opened on 2026-12-26.

- [Young, Kitaysky and Drummond 2021](https://doi.org/10.1038/s41598-021-85068-x), _Scientific Reports_ 11: 5463: "extensive visual and auditory
  displaying by male and female, including the sky-pointing display involving extension of inverted wings and the parading display
  involving exaggerated foot-lifting. During parading the foot webs are conspicuous"; "mutual assessment of foot color"; "males whistle".
- [Oiseaux-Birds, Blue-footed Booby](http://www.oiseaux-birds.com/card-blue-footed-booby.html): "a high-stepping strut"; sky-pointing with "bill
  pointed upwards, while wings and tail are raised"; brown wings, white underparts, white tail with brownish outer feathers, streaked head
  and neck, long pointed bill, pale yellow eyes.
- [Galapagos Conservation Trust](https://galapagosconservation.org.uk/species/blue-footed-booby/): the male "tips his beak, tail and wing tips to
  the sky, whistles, and marches around the female"; females have darker feet.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Sula_nebouxii/): blue webbed feet, bluish-gray facial skin, "blue tapered
  bill", cinnamon-brown head with white streaks, white central tail feathers.
- [Velando et al. 2006](https://doi.org/10.1007/s00442-006-0457-5), _Oecologia_ 149: 535–542, abstract only: the feet get duller after 48 hours
  without food.
- [Wikipedia, Blue-footed booby](https://en.wikipedia.org/wiki/Blue-footed_booby): range; the gray feet and white head of the Peruvian booby.
- Footage: [iStock clip 970619898](https://www.istockphoto.com/video/gm970619898-264436967), public preview, Isla Española: a male
  comes toward the camera and lifts each foot twice, sideways, web spread, about 0.7 s a foot, the white tail cocked.
- Footage: [iStock clip 970646622](https://www.istockphoto.com/video/gm970646622-264436972), public preview, Galápagos: a male
  dances, and three times lifts a foot, raises the bill and opens the wings: the hand swings from below over the side to the top, is
  held for about a second, and the bill comes down first. The breast sinks and swells meanwhile; the tip of the tail stands above the
  wing.
- Photographs: [sky-pointing](<https://commons.wikimedia.org/wiki/File:Blue-footed_Booby_(Sula_nebouxii)_-displaying.jpg>) from the front, wrists low;
  [one foot up](<https://commons.wikimedia.org/wiki/File:Blue-footed_Booby_(Sula_nebouxii)_-one_leg_raised.jpg>), breast to the camera and head turned;
  [the feet](https://commons.wikimedia.org/wiki/File:SulaNebouxi_leg_detail.JPG), the short first toe in the web too.

**What could not be confirmed**:

- The pace: whether the clips run in real time is not known; the dance is drawn at half their speed.
- The bill often lies on the breast during the dance; it is drawn less steep.
- The color of bill and tail: Oiseaux-Birds calls bill and face blackish, the Galapagos Conservation Trust the tail black. Both are
  drawn after Animal Diversity Web and the pictures.
- The tail stands upright during the dance too; it is drawn lower there, clear of the wing.
- The wings are shorter and steeper than in the photograph, to fit the frame, and the feet are larger than life.
- In the clips the bird also turns and steps along.
- How far and when the trunk leans and sinks: by eye, from the clips.
