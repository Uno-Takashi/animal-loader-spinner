# Feature Specification: Aldabra giant tortoise spinner

**Feature Branch**: `027-aldabra-giant-tortoise` (the name of the spec directory; the git branch is cut following GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。"
(Spinners themed on reptiles that are popular in Japan. Capture their characteristic behavior and ecology
accurately. Color and mono. One spec per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Aldabra giant tortoise / アルダブラゾウガメ                                                            |
| Scientific name              | _Aldabrachelys gigantea_ (older names in the sources: _Geochelone gigantea_, _Dipsochelys dussumieri_) |
| Classification               | Testudines, Cryptodira, Testudinidae                                                                   |
| Distribution                 | Endemic to the Seychelles; the main population lives on Aldabra Atoll                                  |
| Why chosen                   | One of the two living giant tortoises and a star of Japanese zoos, where visitors meet it up close     |

What makes this species distinctive (what goes into the motion and the look):

- **Walks with the shell held high**: Large animals walk with the carapace high above the ground and the limbs
  fully extended vertically. When it rests, it lies with the plastron (the belly shell) on the ground.
- **A very long neck**: The neck is very long even for the animal's great size, and it is used to browse on
  branches up to about a metre above the ground. While browsing, the tortoise extends its neck fully.
- **Withdraws its head**: When threatened it quickly withdraws its head. The head and neck can be retracted
  fully into the shell. It is a cryptodire, so the neck is pulled straight back, not folded sideways.
- **Columnar legs**: The legs are short, thick and cylindrical, like an elephant's (the origin of "ゾウガメ",
  "elephant tortoise", in the Japanese name), and are covered with large scales. There are no conical
  tubercles (spurs) on the thighs.
- **A plain, high-domed shell**: The carapace is thick and highly domed with descending sides, and is a
  uniform dark gray to blackish brown with no pattern. The head, neck, limbs and tail are gray.
- **A small pointed head**: The head is relatively small, narrowly pointed and somewhat wedge-shaped.

It must be distinguishable from Hermann's tortoise ([006](../006-hermann-tortoise/spec.md)): that spinner is
a small tortoise seen from above, with black markings on a yellow shell and a short neck. This one is seen
from the side, so that the height of the dome, the clearance under the shell, the columnar legs and the long
neck show; the shell is plain.

## Behavior options (`behavior`)

| ID             | Name                          | What it does                                                                                                                                                                                                                                  | Default |
| -------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `walk`         | Walk with the shell held high | It walks slowly on fully extended, vertical legs with the shell clear of the ground. The touchdown order is left hind → left fore → right hind → right fore, the two diagonal limbs touch down almost together, and the body pitches slightly | ✔       |
| `neck-stretch` | Stretch the neck up           | Standing still, it raises its long neck and extends it fully upward, as when browsing on branches, reaches a little further twice, and lowers it again                                                                                        |         |
| `withdraw`     | Withdraw the head             | Standing still, it quickly lowers its head to the front opening of the shell and pulls it straight back inside, stays hidden for a moment, brings the head out partway and pauses, then brings it fully out and raises the neck again         |         |

The three are separate behaviors and are not mixed: walking is locomotion, stretching the neck up is feeding
(reaching for food) and withdrawing the head is defense.

## Morph options (`morph`)

It is treated as a wild species, with only the one wild type. No color morph that is fixed in captivity and
known by a trade name could be found in the sources. The differences in shell shape between animals that
graze and animals that browse, and between the sexes, are not drawn.

| ID       | Name               | Appearance                                                                                    | Default |
| -------- | ------------------ | --------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | A plain gray-brown, high-domed shell with no pattern. The head, neck, limbs and tail are gray | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a giant tortoise walking with its shell held high (Priority: P1)

A person looking at the spinner sees an Aldabra giant tortoise from the side, walking slowly on thick,
vertical, columnar legs with its high-domed shell clear of the ground and its long neck held out in front. The
steps repeat without a break and convey that something is in progress.

**Why this priority**: Walking tall on extended legs with a heavy domed shell is what a giant tortoise looks
like to anyone who has watched one, and the slow, unbroken walk expresses time spent waiting.

**Independent Test**: Display the spinner, watch one cycle, and confirm that the four legs step in the stated
order, that each foot is on the ground longer than it is in the air, that the underside of the shell never
touches the ground, and that the pose does not jump at the cycle boundary.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** you watch one cycle, **Then** the four legs touch down in the order
   left hind → left fore → right hind → right fore, and the two diagonal legs touch down almost together.
2. **Given** a spinner on screen, **When** you look at one leg, **Then** the time it spends pushing backward
   (on the ground) is longer than the time it spends returning forward (off the ground).
3. **Given** a spinner on screen, **When** you look under the shell, **Then** there is clear space between the
   underside of the shell and the feet at every moment (the shell is carried, not dragged).
4. **Given** a spinner on screen, **When** you watch across cycles, **Then** the legs and the body do not jump
   at the cycle boundary.

---

### User Story 2 - Looks like the same species in color and in mono (Priority: P2)

In color, it is drawn with a plain gray-brown shell and gray head, neck and legs. In mono, the shell, head,
neck and legs are filled in one color, and the scute seams, the eye and the toenails are drawn in the paper
(cut-out) color. In both, the high dome, the long neck and the columnar legs read as a giant tortoise.

**Why this priority**: It makes the two display variants required by the spinner core work for this species.

**Independent Test**: Place color and mono side by side on a light and a dark background, and confirm that the
outline of the shell, the neck and the legs, and the motion, are visible.

**Acceptance Scenarios**:

1. **Given** the color display, **When** you look at it, **Then** the shell is a single gray-brown with only
   darker scute seams (no markings), and the head, neck and legs are gray.
2. **Given** the mono display, **When** you view it on a light and a dark background, **Then** the silhouette
   is distinguishable on both, and where a near leg crosses a far leg the two can be told apart.

---

### User Story 3 - Choose the behavior and the morph (Priority: P3)

A developer chooses the behavior (Walk with the shell held high / Stretch the neck up / Withdraw the head).
With nothing specified, it is "Walk with the shell held high" in Normal. There is only the one wild-type
morph, and choosing it does not change the look.

**Why this priority**: The behavior options suit different situations (the walk continues without a break;
the neck stretch and the head withdrawal have a slow build-up and a pause).

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the artwork (shape and
colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the behavior "Stretch the neck up", **When** you watch one cycle, **Then** the neck
   rises and lengthens until the head is at least as high as the top of the shell, holds there, and comes back
   down.
2. **Given** a spinner with the behavior "Stretch the neck up", **When** you look at the legs and the shell,
   **Then** they do not move (it stands still).
3. **Given** a spinner with the behavior "Withdraw the head", **When** you watch one cycle, **Then** the head
   disappears into the shell quickly, and comes back out slowly with one pause partway.
4. **Given** a spinner with the behavior "Withdraw the head", **When** you look at the head, **Then** it goes
   in and out through the front opening of the shell (below the rim of the carapace), sliding straight along
   the neck, and never passes through the wall of the shell.
5. **Given** any behavior, **When** you look at the shell, **Then** its shape and its seams are the same, and
   it does not stretch or shrink.

---

### Edge Cases

- At small sizes (around 16 pixels) the seams, the eye and the toenails are lost. What must remain is a domed
  shell standing on four thick legs with a long neck in front, and the motion (legs stepping; the neck rising;
  the head going in and out).
- Under reduced motion, every behavior stops in the pose with the head out, the neck held forward and the four
  legs standing vertically with the shell off the ground.
- In "Withdraw the head", the time the head is fully hidden is only a small part of the cycle (if the headless
  shell showed for long, it would look stopped).
- When the neck is stretched up, the head must stay inside the frame.
- When the skin is recolored in color (the second color, `secondaryColor`), the edge of the near legs takes
  the new color with it. A rim in the default gray must not appear around the recolored legs. The legs on the
  far side keep their own darker gray. With a translucent second color the edge is still that color, but it
  shows as a paler rim, as every overlap between two skin-colored parts does (the leg lies on top of its edge).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the Aldabra giant tortoise as seen from the side, standing, with the head
  on the right.
- **FR-002**: The shell MUST be a high dome with a plain, single-color surface. Only scute seams may be drawn
  on it: the seams of the row of marginal scutes along the lower rim (11 on a side), of 4 costal scutes above
  them and of the 5 vertebral scutes along the top. Markings (blotches, rays, a star pattern, rings) MUST NOT
  be drawn on the scutes.
- **FR-003**: The front of the shell MUST NOT be drawn raised into a saddle shape (that is the saddleback
  shell of some Galápagos tortoises; this species is domed).
- **FR-004**: The legs MUST be drawn as thick, vertical columns with flat feet and short toenails, and there
  MUST be clear space between the underside of the shell and the ground in the rest pose and throughout the
  walk. Webbing, flippers, long separated toes and thigh spurs MUST NOT be drawn.
- **FR-005**: The neck MUST be long (in the rest pose the visible neck and head reach forward of the shell by
  at least a quarter of the shell's length), and the head MUST be small and pointed.
- **FR-006**: In the behavior "Walk with the shell held high", the four legs MUST touch down in the order left
  hind → left fore → right hind → right fore (after a hind leg, the fore leg on the same side), and the two
  diagonal legs MUST touch down almost together (a gap shorter than a quarter of the cycle). The time a leg is
  on the ground MUST be longer than the time it is off the ground (signature behavior).
- **FR-007**: In the behavior "Walk with the shell held high", the head MUST NOT be withdrawn and the neck
  MUST NOT be raised.
- **FR-008**: One cycle of the behavior "Stretch the neck up" MUST go in the order "neck held forward → rises
  and extends fully upward → holds, reaching a little further twice → lowers". At full stretch the head MUST
  be at least as high as the top of the shell. The legs and the shell MUST NOT move. It MUST NOT be drawn rearing up
  on its hind legs (that is done against a tree, and no tree is drawn).
- **FR-009**: One cycle of the behavior "Withdraw the head" MUST go in the order "head out → withdraws →
  hidden → comes out partway and pauses → fully out". The withdrawal MUST take no more than a quarter of the
  time it takes to come out. The head MUST go in and out through the front opening of the shell, below the
  rim of the carapace: the neck drops level with the opening and the head slides straight back along it
  (cryptodires pull the head straight back). The head MUST NOT pass through the wall of the shell, and the
  neck MUST NOT be folded sideways. The legs MUST NOT move.
- **FR-010**: The shell MUST be drawn on top of the neck, legs and tail, and what is underneath MUST NOT show
  through. The shell MUST NOT be shown stretching, shrinking or being taken off (it is a rigid case joined to
  the spine and ribs).
- **FR-011**: Trees, branches, leaves, birds, people and the ground MUST NOT be drawn. The "finch response"
  (rising on straightened legs with the neck stretched up when touched) MUST NOT be offered as a behavior (see
  "Sources": it could not be confirmed for this species beyond a keeper's anecdote).
- **FR-012**: Color MUST be drawn as a plain gray-brown shell with darker seams and a gray head, neck and
  legs. The legs on the far side MUST be a darker gray than the near ones. In color, the edge of the near
  legs MUST be the color the skin is drawn in, whatever that color is: with the default skin color and with an
  opaque skin color given through `secondaryColor` alike, the edge MUST NOT show.
- **FR-013**: Mono MUST fill the shell, head, neck and legs in one color and draw the seams, the eye and the
  toenails in the paper (cut-out) color, with a thin paper edge where a near leg overlaps a far leg.
- **FR-014**: For every behavior, one cycle MUST be 2–6 seconds at 1× speed.
- **FR-015**: There MUST be only the one wild-type morph (Normal). Morphs whose existence has not been
  confirmed MUST NOT be added.
- **FR-016**: The artwork without animation (the pose it stops in under reduced motion) MUST be the pose with
  the head out and the four legs standing.

### Key Entities

- **Aldabra giant tortoise spinner**: One of the spinner core's "spinners". The species ID is
  `aldabra-giant-tortoise`.
- **Palette**: Shell (gray-brown), scute seams and toenails (dark brown), skin (gray), far-side legs (darker
  gray), the edge of the near legs (always the color of the skin, including a skin color given through
  `secondaryColor`; paper in mono), eye (dark).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the behavior "Walk with the shell held high" contains one step of each of the four
  legs, in the stated order, with each leg on the ground for more than half of the cycle.
- **SC-002**: In every behavior, the positions of all parts match at the start and the end of the cycle (no
  jump at the cycle boundary).
- **SC-003**: The artwork and the motion contain no shell markings, no saddle-shaped shell, no webbing, no
  thigh spurs, no neck that folds sideways, no see-through or stretching shell, and no props (trees, birds).
- **SC-004**: The mono display is distinguishable on both a white and a black background.
- **SC-005**: This species also meets the spinner core's success criteria (size, reduced motion, transfer
  size).
- **SC-006**: Any of the three behaviors can be displayed; changing the behavior changes the motion and does
  not change the artwork.

## Assumptions

- The shell color is a mid gray-brown, lighter than the "dark gray to black" or "blackish brown" of the
  sources, so that the outline stays visible on a dark background. Individual variation is out of scope.
- The scute seams are a stylization of the side view: the marginal row is divided into 11 equal parts, and the
  costal and vertebral seams are simple lines. The small nuchal (cervical) scute that this species usually has
  (and Galápagos tortoises lack) sits on the midline and is not shown in the side view. Growth rings on the
  scutes are not drawn (they are low in this species).
- The scales on the legs and the head are not drawn. The toenails are short marks whose number is a
  stylization (the number of claws could not be confirmed in the sources).
- The tortoise walks in place (the spinner does not travel). The walking speed, the length of the steps and
  the amount of pitching are stylizations. The source for walking on fully extended legs speaks of large
  males; the spinner does not distinguish the sexes.
- The gait (touchdown order, diagonal legs paired, long time on the ground) is taken from studies of
  tortoises and other chelonians in general; no gait study of this species was found.
- In "Withdraw the head", the legs stay where they are (the source says the tortoise withdraws its head and
  walks away; pulling the limbs in was not confirmed for this species). The vertical S-bend of the neck is
  hidden inside the shell; what is shown is the neck dropping level with the front opening and shortening as
  the head goes straight back. The pause partway out and the slow re-emergence are stylizations. The cause of
  the threat is not drawn.
- The neck is drawn as one straight piece that gets longer and shorter (in the animal, the folded part inside
  the shell straightens). The shell itself never changes shape.
- In "Stretch the neck up", the food is not drawn, and the two small reaches at the top are a stylization.
- Behaviors that were confirmed but not made into spinner behaviors: resting with the plastron on the ground,
  wallowing in mud and sheltering in shade (motionless); rearing up against trees and knocking over shrubs
  (they need a tree); "nosing" another tortoise, mating and fighting (they need a partner).

## Sources

- The carapace high and domed, brown or tan; the neck very long even for the animal's size and used to reach
  branches up to a metre from the ground; stocky, heavily scaled legs; size; endemic to the Seychelles, with
  the main population on Aldabra Atoll:
  [Aldabra giant tortoise — Wikipedia](https://en.wikipedia.org/wiki/Aldabra_giant_tortoise)
- "Large males walk with the carapace high above the ground and the limbs fully extended vertically";
  "Tortoises will fully extend their necks while browsing and occasionally rear up against trees"; "When
  threatened, Aldabra giant tortoises will quickly withdraw their heads and walk away"; resting with the
  plastron on the ground; "nosing"; dark gray to black, with a high, thick, domed carapace, a very long neck
  and short, thick legs:
  [Dipsochelys dussumieri — Animal Diversity Web](https://animaldiversity.org/accounts/Dipsochelys_dussumieri/)
  (the account is filed under an older name of this species and says it was previously known as
  _Geochelone gigantea_)
- Dark gray to black, highly domed, thick carapace; a small neck plate that is usually visible; the hind legs
  "cylindrical and columnar like those of an elephant", covered with thick scales; the head relatively small
  and pointed; knocking over small trees and shrubs; wallowing in mud:
  [Aldabra tortoise — Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/aldabra-tortoise)
- "Their heads and necks can fully retract into their carapace (shell) to provide protection"; the back legs
  cylindrical and columnar:
  [Aldabra Tortoise — Los Angeles Zoo](https://lazoo.org/explore-your-zoo/our-animals/reptiles/aldabra-tortoise/)
- The carapace thick, elongated and domed with descending sides and only a slight cervical indentation,
  uniformly blackish brown to black; growth annuli low; a cervical scute usually present; usually 11
  marginals on each side; the supracaudal single; the head narrowly pointed and somewhat wedge-shaped; head,
  neck, limbs and tail gray; no conical tubercles on the thighs:
  [Geochelone gigantea — Turtles of the World (Naturalis)](https://turtles.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=8157)
- Reaching up on the hind legs for leaves; the long neck used to tear leaves from higher branches; a dark gray
  domed shell; thick, short, round legs:
  [Aldabra giant tortoise — Woburn Safari Park](https://www.woburnsafari.co.uk/discover-your-safari/meet-the-animals/aldabra-giant-tortoise/)
  (a zoo's explainer)
- Cryptodires bending the neck in the vertical plane and pulling the head straight back (Testudinidae are
  cryptodires): [Cryptodira — Wikipedia](https://en.wikipedia.org/wiki/Cryptodira)
- The general scute layout of a turtle shell (5 vertebral scutes, 4 pairs of costal scutes, marginal scutes
  along the rim); the shell being a rigid case joined to the spine and ribs:
  [Turtle shell — Wikipedia](https://en.wikipedia.org/wiki/Turtle_shell)
- The gait of chelonians (at times only two feet on the ground; the body pitching and rolling through about
  10°): Jayes, A. S. & Alexander, R. McN. (1980) "The gaits of chelonians: walking techniques for very low
  speeds." _Journal of Zoology_ 191(3), 353–378.
  [doi:10.1111/j.1469-7998.1980.tb01464.x](https://doi.org/10.1111/j.1469-7998.1980.tb01464.x)
  (bibliographic details and abstract checked against Crossref. A study of three chelonian species; whether
  this species is among them is unconfirmed. The full text was not read. The touchdown order and the pairing
  of diagonal limbs follow what [006-hermann-tortoise](../006-hermann-tortoise/spec.md) took from Schmidt,
  Mehlhorn & Fischer (2016), a study of Hermann's tortoise, not of this species)
- Not verified:
  - The "finch response" (rising on straightened legs and stretching the neck when the neck is scratched): for
    this species only a keeper's account was found — an Aldabra tortoise at Jersey Zoo that "finches" to show
    it is ready for a massage
    ([Giant tortoises need love too — Wildlife Preservation Canada](https://wildlifepreservation.ca/blog/giant-tortoises-need-love-too/),
    a blog post). A search-result summary describes the response as documented for Galápagos tortoises (a 2020
    study, [PMC7222779](https://pmc.ncbi.nlm.nih.gov/articles/PMC7222779); the page opens but the text was not
    read). It was therefore not made a behavior.
  - Pulling the limbs into the shell: not stated for this species in the sources read (only the head and
    neck).
  - The number of claws, the walking speed and the gait of this species: not in the sources read.
  - Color morphs in captivity: none found in the sources read.
  - The publisher's page of the Jayes & Alexander paper refuses automated fetching (403); the bibliographic
    details were checked against the Crossref record instead.
