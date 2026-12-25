# Feature Specification: Hermann's tortoise spinner

**Feature Branch**: `006-hermann-tortoise` (the name of the spec directory; the git branch is cut following GitHub Flow)

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。"
(Spinners themed on reptiles that are popular in Japan. Capture their characteristic behavior and ecology
accurately. Color and mono. One spec per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                     |
| ---------------------------- | ------------------------------------------------------------------- |
| English name / Japanese name | Hermann's tortoise / ヘルマンリクガメ                               |
| Scientific name              | _Testudo hermanni_                                                  |
| Classification               | Testudines, Cryptodira, Testudinidae                                |
| Distribution                 | Woodland and grassland of southern Europe (the Mediterranean coast) |
| Why chosen                   | The classic pet tortoise. Small and hardy                           |

What makes this species distinctive (what goes into the motion and the look):

- **Retreats into its shell**: It protects itself by pulling its head, limbs and tail into the shell. Thanks
  to this defense, adults have few predators.
- **The neck pulls straight back**: Cryptodiran turtles bend the neck into a vertical S and pull the head
  straight back (unlike pleurodires, which fold the neck sideways).
- **Walks slowly**: Its walk is slow. After a hind limb, the forelimb on the same side touches down (a lateral
  sequence), and the two diagonal limbs touch down almost together. Each limb spends a long time on the
  ground.
- **Oval shell and scute layout**: The shell is a high-domed oval with black markings on a yellow ground.
  There are 5 scutes down the middle of the back (vertebral scutes), 4 on each side of them (costal scutes),
  and small plates along the rim (1 nuchal scute at the front center and 12 pairs of marginal scutes).
- **The plate above the tail is divided in two**: The last pair on the rim (directly above the tail; the
  supracaudal scute) is usually divided into two plates. In the closely related Greek tortoise
  (_Testudo graeca_) it is not divided, and there are spurs on the thighs. Hermann's tortoise has no spurs on
  its thighs and has a horny scale at the tip of its tail.
- **Club-shaped limbs**: The limbs are thick and short, the toes are not separated, and only the claws show.
  There is no webbing.

## Behavior options (`behavior`)

| ID        | Name                   | What it does                                                                                                                                                                                                                     | Default |
| --------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `retreat` | Retreat into the shell | It hides with its head, limbs and tail pulled into the shell, first brings the head out partway and pauses, and brings out the limbs and tail once the head is fully out. It looks around, then quickly pulls everything back in | ✔       |
| `walk`    | Walk                   | It walks slowly with its head, limbs and tail out. The touchdown order is left hind → left fore → right hind → right fore, and the two diagonal limbs touch down almost together. The body sways slightly                        |         |

The two have opposite meanings (protecting itself and not moving / coming out and moving), so they are
separate behaviors and are not mixed within one behavior.

## Morph options (`morph`)

It is treated as a wild species, with only the one wild type. We could not confirm any morph that is fixed in
captivity and widely known by a trade name. Color differences between the subspecies (western and eastern
Hermann's tortoise) and between regional populations are not drawn.

| ID       | Name               | Appearance                                                                                     | Default |
| -------- | ------------------ | ---------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | A yellow shell with a black marking on each scute. The head and limbs are grayish yellow-brown | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a tortoise that withdraws and cautiously comes out (Priority: P1)

A person looking at the spinner sees a Hermann's tortoise, viewed from directly above, start hidden in its
shell, cautiously bring out its head, bring out its limbs and tail, look around, and then quickly pull
everything back in. The contrast in pace repeats: slow to come out, instant to withdraw.

**Why this priority**: Retreating into the shell is the behavior that represents turtles, and the repeated
"come out, withdraw" expresses time spent waiting.

**Independent Test**: Display the spinner, watch one cycle, and confirm that coming out takes much longer than
withdrawing, that the head comes out first, that the neck moves straight in and out without shifting left or
right, and that the pose does not jump at the cycle boundary.

**Acceptance Scenarios**:

1. **Given** the start of the cycle, **When** you look at it, **Then** the head, limbs and tail are all hidden
   under the shell.
2. **Given** the hidden state, **When** you keep watching, **Then** the head comes out first, slowly, pausing
   once partway.
3. **Given** the head has come out, **When** you keep watching, **Then** the forelimbs, hind limbs and tail
   come out.
4. **Given** everything is out, **When** you keep watching, **Then** it swings its head slightly left and
   right to look around.
5. **Given** it has looked around, **When** you keep watching, **Then** the head, limbs and tail are pulled in
   together, in a much shorter time than they took to come out.
6. **Given** the head is moving in or out, **When** you look at the neck, **Then** the neck moves straight in
   and out along the front-to-back direction of the shell and does not bend sideways.

---

### User Story 2 - Looks like the same species in color and in mono (Priority: P2)

In color, it is drawn with a yellow shell with a black marking on each scute, and a grayish yellow-brown head
and limbs. In mono, the shell, head and limbs are filled in one color, and the scute seams and the eyes are
drawn in the paper (cut-out) color. In both, the oval shell, the scute layout and the club-shaped limbs read
as a tortoise.

**Why this priority**: It makes the two display variants required by the spinner core work for this species.

**Independent Test**: Place color and mono side by side on a light and a dark background, and confirm that the
shell outline, the scute layout and the in-and-out motion are visible.

**Acceptance Scenarios**:

1. **Given** the color display, **When** you look at it, **Then** each vertebral and costal scute has a yellow
   ground and a black marking.
2. **Given** the mono display, **When** you view it on a light and a dark background, **Then** the shell is
   distinguishable on both, and the head and limbs can be seen moving in and out.

---

### User Story 3 - Choose the behavior and the morph (Priority: P3)

A developer chooses the behavior (Retreat into the shell / Walk). With nothing specified, it is "Retreat into
the shell" in Normal. There is only the one wild-type morph, and choosing it does not change the look.

**Why this priority**: The behavior options suit different situations ("Retreat into the shell", with its
contrast in pace, and "Walk", which continues without a break).

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the artwork (shape and
colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the behavior "Walk", **When** you watch one cycle, **Then** the four limbs touch
   down in the order left hind → left fore → right hind → right fore, and the two diagonal limbs (left fore
   and right hind, right fore and left hind) touch down almost together.
2. **Given** a spinner with the behavior "Walk", **When** you look at one limb, **Then** the time it spends
   pushing backward (on the ground) is longer than the time it spends returning forward (off the ground).
3. **Given** a spinner with the behavior "Walk", **When** you watch one cycle, **Then** the head, limbs and
   tail are never pulled into the shell.
4. **Given** a spinner with the behavior "Retreat into the shell", **When** you look at the limbs, **Then**
   the limbs only move in and out and do not swing back and forth as they do when walking.
5. **Given** either behavior, **When** you look at the shell, **Then** the shape of the shell and the scute
   layout are the same, and the shell does not stretch or shrink.

---

### Edge Cases

- At small sizes the scute markings and the claws may be lost. What must remain is the head and limbs moving
  in and out of an oval shell (when walking: the limbs swinging back and forth).
- Under reduced motion, every behavior stops in the pose with the head, limbs and tail all out (if it stayed
  hidden, it would not read as a tortoise).
- In "Retreat into the shell", the time everything is hidden is only a small part of the cycle (if the time
  with only the shell showing is long, it looks stopped).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw Hermann's tortoise as seen from directly above (head at the top).
- **FR-002**: The shell MUST be drawn as an oval, with a layout of 5 scutes down the middle of the back
  (vertebral scutes), 4 on each side of them (costal scutes) and 25 along the rim (1 nuchal scute + 12 pairs
  of marginal scutes). There MUST be a rim seam directly above the tail (the supracaudal scute is divided in
  two) and none directly above the head (the middle of the nuchal scute). The plate directly above the tail
  MUST NOT be joined into one (that is a feature of the Greek tortoise).
- **FR-003**: One cycle of the behavior "Retreat into the shell" MUST go in the order "hidden → brings out the
  head → brings out the limbs and tail → looks around → withdraws" (signature behavior).
- **FR-004**: In the behavior "Retreat into the shell", the head MUST come out before the other parts, slowly,
  pausing once partway.
- **FR-005**: In the behavior "Retreat into the shell", the withdrawal MUST be simultaneous for the head,
  limbs and tail, and MUST take no more than a quarter of the time it takes to come out.
- **FR-006**: The neck MUST move straight in and out along the front-to-back direction of the shell. The neck
  MUST NOT be folded sideways (that is how pleurodires withdraw). The head MUST swing left and right only
  while the neck is fully out.
- **FR-007**: The limbs MUST be drawn as thick, short clubs with only short claws (5 on each forelimb).
  Webbing, flipper-shaped limbs and long separated toes MUST NOT be drawn (it is a turtle that lives on
  land). Spurs MUST NOT be drawn on the thighs (that is a feature of the Greek tortoise).
- **FR-008**: The shell MUST be drawn on top of the head, limbs and tail, and what is underneath MUST NOT show
  through. The shell MUST NOT be shown stretching or shrinking, or being taken off (the shell is a rigid case
  joined to the spine and ribs). It MUST NOT be drawn swimming.
- **FR-009**: Color MUST be drawn as a yellow shell with a black marking on each vertebral and costal scute,
  and a grayish yellow-brown head and limbs.
- **FR-010**: Mono MUST fill the shell, head and limbs in one color and draw the scute seams and the eyes in
  the paper (cut-out) color.
- **FR-011**: For every behavior, one cycle MUST be 2–6 seconds at 1× speed.
- **FR-012**: In the behavior "Walk", the four limbs MUST touch down in the order left hind → left fore →
  right hind → right fore (after a hind limb, the forelimb on the same side), and the two diagonal limbs MUST
  touch down almost together (a gap shorter than a quarter of the cycle). The time a limb is on the ground
  MUST be longer than the time it is off the ground.
- **FR-013**: In the behavior "Walk", the head, limbs and tail MUST NOT be withdrawn.
- **FR-014**: In the behavior "Retreat into the shell", walking motion (limbs swinging back and forth, the
  body swaying) MUST NOT be mixed in.
- **FR-015**: There MUST be only the one wild-type morph (Normal). Morphs whose existence has not been
  confirmed and distinctions between subspecies MUST NOT be added.
- **FR-016**: The artwork without animation (the pose it stops in under reduced motion) MUST be the pose with
  the head, limbs and tail all out.

### Key Entities

- **Hermann's tortoise spinner**: One of the spinner core's "spinners". The species ID is `hermann-tortoise`.
- **Palette**: Shell ground (yellow), scute markings (a dark color close to black), scute seams (ochre), head
  and limbs (grayish yellow-brown), eyes (dark).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the behavior "Retreat into the shell" contains four stages in order: brings out the
  head, brings out the limbs and tail, looks around, withdraws.
- **SC-002**: The withdrawal takes no more than a quarter of the time it takes to come out.
- **SC-003**: In every behavior, the positions of all parts match at the start and the end of the cycle (no
  jump at the cycle boundary).
- **SC-004**: The artwork and the motion contain no neck that folds sideways, no see-through shell, no shell
  that stretches or shrinks, no webbing, no thigh spurs and no supracaudal scute joined into one.
- **SC-005**: The mono display is distinguishable on both a white and a black background.
- **SC-006**: This species also meets the spinner core's success criteria (size, reduced motion, transfer
  size).
- **SC-007**: Either of the two behaviors can be displayed; changing the behavior changes the motion and does
  not change the artwork.

## Assumptions

- The colors are based on a strongly yellow individual. Subspecies and individual variation are out of scope.
  The shape and position of the black markings (one blotch per scute) are stylizations, not a reproduction of
  real markings.
- The rim plates are drawn as 25 equal divisions of the same width (the real nuchal scute is smaller than the
  marginal scutes).
- The cause of danger (predators, noises) is not drawn. The frequency and speed of coming out and withdrawing,
  and the walking speed, are stylizations, not reproductions of reality.
- The order of coming out (head → limbs and tail) and the contrast in pace (slow to come out, quick to
  withdraw) could not be confirmed in the sources (see the "Sources" section). They are treated as
  stylizations, and the component's description text states only what was confirmed (it withdraws to protect
  itself; it pulls the neck straight back).
- The vertical S of the neck cannot be seen from directly above, so only "pulls straight back" is shown. The
  way the withdrawn forelimbs block the front of the head is not drawn, because it is hidden under the shell.
- The sway of the body when walking (pitching and rolling) is shown, in the artwork from directly above, as a
  small left-right swing of the body. The head is kept pointing in the direction of travel.
- Basking (in the morning, coming out of its shelter into the sun to warm its body) is a behavior confirmed
  for this species, but it is a motionless pose, so it was not made a spinner behavior. Courtship and combat
  between males are out of scope because they need a partner.

## Sources

- Retreating into the shell to protect itself (adults have few predators); the supracaudal scute being
  divided; the horny scale on the tail; the forelimbs having 4 or 5 claws:
  [Testudo hermanni — Animal Diversity Web](https://animaldiversity.org/accounts/Testudo_hermanni)
- The shell patterned in black and yellow; gray to brown limbs with yellow markings; usually 5 claws; the
  horny spike at the tip of the tail; the plate protecting the tail usually being divided; basking in the
  morning: [Hermann's tortoise — Wikipedia](https://en.wikipedia.org/wiki/Hermann%27s_tortoise)
- Differences from the Greek tortoise (supracaudal scute divided / not divided; thigh spurs absent / present;
  the spike at the tip of the tail; the oval shell):
  [Greek tortoise — Wikipedia](https://en.wikipedia.org/wiki/Greek_tortoise) (the identification table)
- Cryptodires bending the neck into an S in the vertical plane and pulling the head straight back
  (Testudinidae are cryptodires): [Cryptodira — Wikipedia](https://en.wikipedia.org/wiki/Cryptodira)
- The scute layout (5 vertebral scutes, 4 pairs of costal scutes, 12 pairs of marginal scutes, the nuchal
  scute at the front center; the supracaudal scute is the 12th marginal scute); the shell being a rigid case
  joined to the spine and ribs: [Turtle shell — Wikipedia](https://en.wikipedia.org/wiki/Turtle_shell)
- The limbs of the genus _Testudo_ being club-shaped, with no webbing between the toes; the forelimbs having
  5 claws (4 in only one species):
  [Genus Testudo — Turtles of the World (Naturalis)](https://turtles.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=7897)
- The gait (a slow walk; after a hind limb, the forelimb on the same side touches down, with the two diagonal
  limbs paired; a high proportion of time on the ground): Schmidt, M., Mehlhorn, M. & Fischer, M. S. (2016)
  "Shoulder girdle rotation, forelimb movement and the influence of carapace shape on locomotion in
  _Testudo hermanni_ (Testudinidae)." _Journal of Experimental Biology_ 219(17), 2693–2703.
  [doi:10.1242/jeb.137059](https://doi.org/10.1242/jeb.137059)
  ([PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/27340203/). A study of Hermann's tortoise. Bibliographic
  details checked against Crossref and Europe PMC. Only the abstract was read; the full text was not)
- When walking, there being moments when only two limbs are on the ground; the body pitching and rolling
  through about 10°: Jayes, A. S. & Alexander, R. McN. (1980) "The gaits of chelonians: walking techniques for
  very low speeds." _Journal of Zoology_ 191(3), 353–378.
  [doi:10.1111/j.1469-7998.1980.tb01464.x](https://doi.org/10.1111/j.1469-7998.1980.tb01464.x)
  (bibliographic details and abstract checked against Crossref. A study of three chelonian species; whether
  Hermann's tortoise is among them is unconfirmed. The full text was not read)
- Diagonal limbs moving slightly out of step: Alexander, R. McN. (2002) "Stability and Manoeuvrability of
  Terrestrial Vertebrates." _Integrative and Comparative Biology_ 42(1), 158–164.
  [doi:10.1093/icb/42.1.158](https://doi.org/10.1093/icb/42.1.158)
  (bibliographic details checked against Crossref. Only a search-result excerpt of the passage that introduces
  the 1980 study above was read; the full text was not opened)
- Not verified:
  - "Slow to come out, quick to withdraw", "the head comes out first", "pauses partway" and "looks around once
    fully out": widely observed in captivity, but not confirmed in primary literature. That "retreating into
    the shell" is one of the responses to being captured was seen only in a search-result summary of the
    preprint by Rodriguez, Caron & Ballouard (2021)
    ([doi:10.1101/2021.08.05.455297](https://doi.org/10.1101/2021.08.05.455297); bibliographic details checked
    against Crossref); the full text was not read.
  - The number of claws on the hind limbs: could not be confirmed in the sources. They are drawn with 4, one
    fewer than the forelimbs (5), but this is not a requirement.
  - The angle through which the body swings left and right when walking (the swing in heading as seen from
    directly above): not in the sources. A stylization.
  - Morphs in captivity: none widely known by a trade name could be confirmed in the sources.
  - Three of the papers' DOIs (Wiley, Oxford, The Company of Biologists) could not be checked by opening the
    pages, because the publishers' pages refuse automated fetching (403). The bibliographic details were
    cross-checked against the Crossref records.
