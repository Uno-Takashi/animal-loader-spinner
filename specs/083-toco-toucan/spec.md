# Feature Specification: Toco toucan spinner

**Feature Branch**: `083-toco-toucan` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------- |
| English name / Japanese name | Toco toucan / オニオオハシ                                                   |
| Scientific name              | _Ramphastos toco_                                                            |
| Classification               | Aves, Piciformes, Ramphastidae                                               |
| Distribution                 | South America, from the Guianas to northern Argentina; open woodland         |
| Why chosen                   | The toucan people picture when they hear the word; its bill reads even small |

What makes this species distinctive:

- **It throws its food down its throat.** The bill is far longer than the way to the mouth, so a berry flies from the tip to the throat.
- **An orange bill with a black oval on the tip** and a black line at the base. No other toucan has this bill.
- **It sleeps as a ball**, the bill on its back and the tail folded up over the bill.

## Behavior options (`behavior`)

| ID           | Name                            | Description                                                                                       | Default |
| ------------ | ------------------------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `berry-toss` | Berry toss                      | Bends to a berry, takes it with the tip of the bill, lifts it, and throws it back with the head   | ✔       |
| `sleep`      | Sleep with the bill on the back | Turns the head around, lays the bill on the back, folds the tail up, breathes, and wakes up again |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                | Default |
| -------- | ------ | --------------------------------------------------------- | ------- |
| `normal` | Normal | The wild bird. The sexes look alike apart from their size | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a toco toucan that eats a berry (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a toucan is recognized, and one sees the berry fly
   from the tip of the bill into its throat.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the bird sleeps, **Then** the bill can still be told from the back it lies on.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `sleep`, **When** the head turns, **Then** it passes the viewer with both eyes in sight and never loses its bill.

### Edge Cases

- **Small sizes (16–24 px)**: The bill, its three directions and the ball of the sleeping bird have to be left. The eye, the toes and the
  berries may be lost.
- **Reduced motion**: `berry-toss` rests upright with the bill closed and both berries on the twig; `sleep` rests asleep.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The bird MUST be seen from the side, facing right, on a branch, over more than three quarters of the width of the frame.
- **FR-002**: The bill MUST be longer than three times the width of the eye skin and at least a third of the whole bird, deep at the base and bent
  down at the tip, orange, with a dark oval on the tip of its upper half and a dark band at its base.
- **FR-003**: The body MUST be blackish, the throat and the feathers above the tail white, and those under the tail red. A thin rim
  MUST hold the white throat on a white page, and the body MUST be visible on light and dark pages.
- **FR-004**: The eye MUST be dark, with a narrow blue ring in a patch of orange skin.
- **FR-005**: The legs MUST be blue-gray, each foot with two toes forward and two back. The feet MUST NOT move.
- **FR-006**: In `berry-toss` the bird MUST bend forward from the hips until the tip of the bill is at the berry, take it, come up with it at the tip, and
  throw the head up with the bill open.
- **FR-007**: The berry MUST leave the twig when it is taken, stay at the tip until the throw, pass between the open halves of the bill to its base,
  and disappear there. The bill closes after that, a swelling runs down the throat, and a new berry grows on the twig.
- **FR-008**: In `sleep` the head MUST turn past the viewer, with both eyes seen in between, until the bill points backward and rests along
  the back, tip above the rump and flank in sight below; the tail MUST fold up behind
  the bill and lean over it, and the eyes close. The bird MUST breathe while it sleeps, and go back the same way.
- **FR-009**: These MUST NOT be drawn: a tongue that carries the berry, green, blue or red parts on the bill (the keel-billed
  toucan), a food toss between two birds, and a head that turns by the back.
- **FR-010**: In mono the bird MUST be ink, with throat, rump, eye skin, the spot on the tip and the line between the halves of the
  bill in paper. While the bill lies on the back, a paper line along both of its edges MUST part it from body and tail.
- **FR-011**: One cycle MUST be 2–6 seconds, without a jump at the seam and without leaving the frame.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "toucan" within a second.

## Sources

Opened on 2026-12-26.

- [Baussart et al. 2009](https://doi.org/10.1002/jez.542), "Ballistic food transport in toucans", _Journal of Experimental Zoology A_
  (abstract only), on _R. toco_ and _R. vitellinus_: one cycle moves the food from the tip of the bill to the pharynx; it is projected between
  the jaws; the tongue never touches it, and moves with a widening of the throat.
- [Honolulu Zoo](https://www.honoluluzoo.org/toco-toucan/), on this species: "Seized in the tip of the bill, food is thrown back into
  the throat by an upward toss of the head." Black oval near the tip, narrow black line at the base.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Ramphastos_toco/), on this species: the tongue is not used to
  swallow; the head leans back about 180° with the fruit at the very end of the bill; the blue around the eye is skin, inside a ring of orange skin.
- [SeaWorld](https://seaworld.org/animals/facts/birds/toco-toucan/), its page on this species: sleeping toucans turn the head so that the bill
  rests on the back and fold the tail over the head.
- [Pesquisa FAPESP](https://revistapesquisa.fapesp.br/en/natural-radiator/), on the authors of the
  [2009 study of the bill as a radiator](https://doi.org/10.1126/science.1175553) (abstract only): the toucan that gave the idea turned
  its head around for the night and covered the bill with tail and wings.
- [Wikipedia, Toco toucan](https://en.wikipedia.org/wiki/Toco_toucan): plumage, bill, brown eye with a narrow blue ring, no difference
  between the sexes but size, bill 158–215 mm and tail 141–179 mm. [Toucan](https://en.wikipedia.org/wiki/Toucan): first and fourth toe turned
  backward.
- Footage: [Pantanal - Tucano](https://commons.wikimedia.org/wiki/File:Pantanal_-_Tucano.webm), within the range: one bird on a post,
  from the side, bends down until the bill points at the ground and comes up with food at the tip, the bill a little open. It does not swallow
  in the clip.
- Photographs: [a toco toucan on a palm](https://commons.wikimedia.org/wiki/File:Tucanu%C3%A7u_se_alimentando.jpg), bill up, a fruit at the
  tip; [a sleeping _R. swainsonii_](https://commons.wikimedia.org/wiki/File:Ramphastos_swainsonii_-sleeping_-Animal_Kingdom-6.jpg), a relative:
  bill along the back, tail up behind it, throat toward the viewer.

**What could not be confirmed**:

- The path and the speed of the berry: the full text of the study was not read, and no film of the throw was found. The opening of the
  bill and the pace, slower than real, are by eye. The bird raises the bill almost upright; the drawing
  stops short of that to fit the frame.
- The swelling that runs down the throat: the source has only a widening of the throat.
- The sleeping posture is a statement about toucans on a page about this species; its details (how far the tail comes over, which side the head
  turns to) are from the photograph of a relative.
- That falling asleep takes seconds: it stands for a night. Toucans mostly sleep in tree holes, here it is the branch.
- The berry and its color stand for the fleshy fruits it eats. A new one growing at once is a device of the loop.
