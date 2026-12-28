# Feature Specification: Alligator snapping turtle spinner

**Feature Branch**: `029-alligator-snapping-turtle` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Alligator snapping turtle / ワニガメ                                                                                                                        |
| Scientific name              | _Macrochelys temminckii_ (older literature: _Macroclemys temmincki(i)_)                                                                                     |
| Classification               | Testudines, Cryptodira, Chelydridae                                                                                                                         |
| Distribution                 | Rivers, lakes, sloughs and swamps that drain into the Gulf of Mexico, in the southeastern United States                                                     |
| Why chosen                   | Widely known in Japan from aquariums, zoos and the news as the turtle that fishes with its tongue. It is not a pet species in Japan today (see Assumptions) |

What makes this species distinctive (what the motion and the shape take in):

- **Fishes with a lure on its tongue**: the tongue carries a worm-shaped appendage. By day the turtle lies
  motionless on the bottom with its jaws agape and wriggles the appendage; fish that come to the "worm" are
  caught. The appendage has a body attached to the tongue and two free ends (an anterior and a posterior
  horn); when it fills with blood it swells and turns pinker.
- **Shuts its jaws in an instant**: when prey comes close, the mouth is closed with great speed and force.
- **Walks on the bottom**: it seldom tries to swim, and normally gets about by walking slowly on the bottom.
  It hides by day and becomes active at night.
- **Three rows of keels**: the carapace has three prominent ridges of raised, spike-like plates, one along
  the center line and one on each side.
- **Very large head with a hooked beak**: the head is large and heavy and ends in a sharp, strongly hooked
  beak; the tip of the lower jaw is pointed too. The eyes are on the sides of the head.
- **Long, thick tail**: the tail is about as long as the carapace, with rows of bumps along its upper side.
- **Dark, plain colors**: the shell, head and limbs are a solid brown, gray or olive, with lighter,
  yellowish-brown skin in places. The inside of the mouth is gray and camouflaged like the rest of the
  animal, so the pink lure is the one thing that stands out in it.

## Behavior options (`behavior`)

| ID     | Name               | Description                                                                                                                                                                 | Default |
| ------ | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `snap` | Snap               | Lies with its jaws agape and the lure wriggling, then shuts the jaws in an instant, holds them shut for a moment, and slowly opens them again                               | ✔       |
| `lure` | Lure               | Lies on the bottom with its jaws agape and keeps wriggling the worm-like appendage on its tongue. Nothing else moves: the head, the jaws, the limbs and the tail stay still |         |
| `walk` | Walk on the bottom | Walks slowly along the bottom with its mouth closed and its head held forward. The limbs step in turn, and the body rocks slightly. The lure is not shown                   |         |

"Snap" and "lure" are the catching and the waiting of the same ambush. "Snap", which shows both, is the
default, because it is seen to move at every size; "lure" alone is what the animal does for most of the time
(waiting, motionless), for those who want a quiet spinner. "Walk" belongs to a
different situation (moving about, mostly at night), so the open mouth and the lure are not mixed into it.

## Morph options (`morph`)

It is treated as a wild species, with only the wild type. None of the sources names a morph with a trade
name, and in Japan the species cannot be kept as a pet (see Assumptions), so there is no morph trade to draw
from. Individual variation in body color (yellowish brown to dark brown or dark gray) is not drawn as
separate options.

| ID       | Name               | Appearance                                                                              | Default |
| -------- | ------------------ | --------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Dark brown shell with lighter keels, yellowish-brown skin, a gray mouth and a pink lure | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a turtle that fishes with its tongue and snaps (Priority: P1)

A person looking at the spinner sees an alligator snapping turtle from the side, lying with its huge jaws
agape. Inside the mouth a small pink "worm" keeps wriggling. Then the jaws shut in an instant, stay shut for a
moment, and slowly open again. The cycle repeats without a break and conveys that something is loading.

**Why this priority**: Luring fish with the tongue is the behavior this species is known for, and no other
turtle does it; the snap is how it ends, and it is seen at every size. The gaping hooked beak, the spiked shell
and the lure inside the mouth identify the species. "Lure" was the default at first; only the lure moves in it,
which is hard to see at the size of the gallery.

**Independent Test**: Show the spinner, watch one cycle, and confirm the order agape, shut, held, reopened,
that the lure wriggles inside the mouth and never leaves it, and that the pose does not jump at the seam of
the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is viewed, **Then** the turtle is seen from the side with its
   jaws wide open, and a worm-shaped lure stands on the floor of the mouth.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the jaws are agape with the lure
   wriggling, shut all at once, stay shut for a moment, and open again slowly.
3. **Given** a spinner on screen, **When** the closing and the opening are compared, **Then** the closing is
   many times faster than the opening.
4. **Given** a spinner on screen, **When** the jaws are shut, **Then** the lure and the inside of the mouth
   are not visible.
5. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a dark brown shell whose keels are lighter, yellowish-brown skin, a gray mouth and a
pink lure. The inside of the mouth is a mid gray, not black: it reads as the lining of a mouth on a light and
on a dark background, and never as a hole through the head. In mono the shell, the head, the limbs and the
tail are filled with a single color, the keels on the face of the shell, the inside of the mouth and the eye
are drawn in the paper (cut-out) color, and the lure is drawn in the ink color inside the cut-out mouth. In
both, the spiked back, the very large head with the hooked beak and the long tail identify it as an
alligator snapping turtle.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
spiked outline of the back, the gaping hooked beak, the lure and its motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the shell is dark brown, the skin is a
   lighter yellowish brown, and the lure is pink against the gray inside of the mouth.
2. **Given** the color variant, **When** it is viewed on a light and a dark background, **Then** the inside
   of the mouth is a gray that is darker than the skin around it and clearly lighter than the eye; it is not
   black, and on the dark background it does not merge with the page.
3. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the spiked
   back, the open jaws and the lure inside the mouth can be made out on both, and the motion of the lure can
   be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (snap / lure / walk). With nothing specified, it is the Normal morph snapping.
There is only the one wild-type morph, so choosing it does not change the appearance.

**Why this priority**: The behavior options let the spinner be matched to the situation (the "snap" with
a clear beat, the quiet "lure", the steadily moving "walk").

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the artwork (shape
and colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "lure" behavior, **When** one cycle is watched, **Then** both free ends of the
   lure keep wriggling, out of step with each other.
2. **Given** a spinner with the "lure" behavior, **When** one cycle is watched, **Then** the head, the jaws,
   the limbs, the tail and the shell do not move.
3. **Given** a spinner with the "lure" behavior, **When** the lure is watched, **Then** it stays inside the
   mouth, between the jaws, at every moment.
4. **Given** a spinner with the "walk" behavior, **When** one cycle is watched, **Then** the mouth stays
   closed, the lure is not visible, and the four limbs step, the two diagonal limbs together and the two
   pairs half a cycle apart.
5. **Given** a spinner with the "walk" behavior, **When** the limbs are watched, **Then** they swing below
   the body like legs that carry it; they do not sweep like oars or flippers.
6. **Given** any behavior, **When** the shell is watched, **Then** the shape of the shell and the three rows
   of keels are the same, and the shell does not stretch or shrink.

---

### Edge Cases

- At small sizes the keels on the face of the shell, the eye and the claws may blur together, and the lure
  shrinks to a point or two. What must remain is a low, spiky-backed turtle with a very large head whose
  jaws gape, a long tail, and the jaws shutting (in "lure", a point that flickers inside the mouth; in
  "walk", the stepping limbs).
- With reduced motion (prefers-reduced-motion), "snap" and "lure" stop in the pose with the jaws agape and
  the lure standing in the mouth. "Walk" stops standing with the mouth closed and the head forward.
- In "snap", the time with the jaws shut is a small part of the cycle (a long shut time would hide the lure,
  the feature that identifies the species).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the alligator snapping turtle as seen from the side (head to the left),
  low on its limbs, as an animal resting on the bottom.
- **FR-002**: The carapace MUST show three rows of raised keels: the row along the middle of the back as five
  peaks in the upper outline, the row of the near side as four knobs on the face of the shell, and the row
  of the far side as four smaller peaks showing behind the outline. The back MUST NOT be drawn as a smooth
  dome, and MUST NOT be drawn with a single keel.
- **FR-003**: The head MUST be drawn very large (at least half as long as the shell) and MUST end in an upper
  beak that hooks downward; the tip of the lower jaw MUST point upward. Teeth MUST NOT be drawn (the jaws
  are a horny beak).
- **FR-004**: One eye MUST be drawn on the side of the head (the eyes of this species are on the sides of
  the head).
- **FR-005**: The tail MUST be drawn thick at the base and long (at least half as long as the shell), with a
  row of bumps along its upper side.
- **FR-006**: The four limbs MUST be drawn short and stout, ending in claws. Flippers and paddle-shaped feet
  MUST NOT be drawn.
- **FR-007**: The lure MUST be drawn as a worm-shaped appendage on the floor of the mouth, with a body and two
  free ends (one toward the front and one toward the back). It MUST stay inside the mouth at every moment.
  It MUST NOT be drawn as a tongue put out of the mouth, and MUST NOT be forked like a snake's tongue.
- **FR-008**: In the "lure" behavior, the jaws MUST stay agape for the whole cycle and the two free ends of
  the lure MUST keep wriggling, out of step with each other. The head, the jaws, the
  limbs, the tail and the shell MUST NOT move (the animal waits motionless).
- **FR-009**: One cycle of the "snap" behavior (the default) MUST run in the order "jaws agape with the lure
  wriggling → the jaws shut → held shut → the jaws open again". Shutting MUST take at most one fifth of the time
  that opening takes. The jaws MUST be shut for less than a quarter of the cycle, and wide open for at most 1.5
  seconds at 1× speed: in that time only the lure moves, which is hard to see at 120 pixels.
- **FR-010**: While the jaws are shut (in "snap" and in "walk"), the lure and the inside of the mouth MUST
  NOT be visible.
- **FR-011**: In the "walk" behavior, the mouth MUST stay closed, and the four limbs MUST swing forward and
  back about their bases under the shell, the two diagonal limbs together and the two pairs half a cycle
  apart. The lure MUST NOT wriggle, and the jaws MUST NOT open or snap.
- **FR-012**: Swimming strokes (limbs sweeping like oars, the body gliding above the bottom) MUST NOT be drawn
  in any behavior (the species seldom swims). Basking out of the water MUST NOT be drawn (it rarely leaves
  the water).
- **FR-013**: Prey (a fish), the water, the bottom and algae on the shell MUST NOT be drawn.
- **FR-014**: The shell MUST be drawn on top of the neck, the limbs and the base of the tail, and what is
  under it MUST NOT show through. The shell MUST NOT stretch or shrink (the shell is a rigid case fused to
  the backbone and the ribs).
- **FR-015**: Color MUST be drawn with a dark brown shell, the keels on its face lighter than the shell and
  the far row of keels darker, yellowish-brown skin, a gray inside of the mouth, a dark eye and a pink lure.
- **FR-016**: Mono MUST fill the shell, the far row of keels, the head, the limbs and the tail with a single
  color, draw the keels on the face of the shell, the inside of the mouth and the eye in the paper (cut-out)
  color, and draw the lure in the ink color.
- **FR-017**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-018**: There MUST be only the one wild-type morph (Normal). Morphs whose existence has not been
  confirmed, and options for individual variation, MUST NOT be added.
- **FR-019**: The artwork without animation (the pose it stops in under reduced motion) MUST have the jaws
  agape and the lure standing in the mouth. In "walk", the closed mouth and the forward head MUST be part of
  the pose, not of the motion, so that they hold under reduced motion too.
- **FR-020**: In color, the inside of the mouth MUST be a gray with little hue of its own (the sources call
  the mouth gray and camouflaged): darker than the skin and than the lure, and no darker than the shell. It
  MUST NOT be drawn black or near-black, and MUST NOT share its color with the eye (a near-black mouth reads
  as a hole, and on a dark background it merges with the page). It MUST NOT be drawn pink or red either:
  the lure is the only pink thing in the mouth.

### Key Entities

- **Alligator snapping turtle spinner**: one of the "spinners" of the spinner core. Its species ID is
  `alligator-snapping-turtle`.
- **Palette**: shell (dark brown), far row of keels (darker brown), keels on the face of the shell (light
  brown), skin of the head, limbs and tail (yellowish brown), inside of the mouth (gray), eye (dark
  gray-brown), lure (pink).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In the "lure" behavior, the only parts that move are the parts of the lure, and the lure stays
  between the jaws for the whole cycle.
- **SC-002**: One cycle of the "snap" behavior contains, in order, the stages: agape, shut, held, reopened;
  shutting takes at most one fifth of the time of reopening.
- **SC-003**: Within one cycle of the "walk" behavior, the two limbs of each diagonal pair move in step, the
  two pairs are half a cycle apart, and the mouth is closed throughout.
- **SC-004**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-005**: The artwork and the motion contain no smooth or single-keeled back, no teeth, no tongue outside
  the mouth, no forked tongue, no flippers, no swimming stroke, no prey, and no stretching or shrinking
  shell.
- **SC-006**: The mono variant is recognizable on both a white and a black background.
- **SC-007**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-008**: All three behaviors can be displayed; changing the behavior changes the motion and does not
  change the artwork.
- **SC-009**: In the color variant, on both a white and a dark background, the inside of the open mouth can
  be told apart from the background, from the skin of the jaws and from the lure, and it is not black.

## Assumptions

- **Legal status in Japan**: every species of the family Chelydridae except the common snapping turtle
  (which is regulated separately as an invasive alien species) is a "designated animal" (特定動物) under the
  Act on Welfare and Management of Animals, and since 1 June 2020 designated animals may not be kept as
  pets. The alligator snapping turtle belongs to that family. The species is included in this library as an
  animal that people in Japan know well, not as a pet, and the library's texts do not present it as one.
- The view is from the side so that the open mouth and the lure can be seen. Seen exactly from the side, the
  far row of keels would be hidden behind the shell; it is drawn showing between the peaks of the middle
  row, as if the viewpoint were slightly raised, so that all three rows are in view.
- The keels are drawn as the pronounced spikes of a young adult (the spikes flatten as the animal ages). Each
  row is drawn with one keel per scute of the usual turtle layout (5 along the middle, 4 on each side); the
  seams between the scutes, the extra row of scutes on each side of the carapace (the supramarginals, unique
  to this species) and the marginal scutes are not drawn.
- The tail is about as long as the carapace in life. It is drawn shorter (but at least half as long as the
  shell) so that the whole animal fits a square frame with a large head.
- The lure is drawn larger than life and in a clear pink, so that it stays visible at the sizes of a spinner.
  In life it is small, gray or mottled when at rest, and pinker when filled with blood.
- The way the lure moves (how far each end bends, how often) and the timing of the "snap" (how long the jaws
  wait, stay shut and take to reopen) are a stylization for the design, not a reproduction of the real
  thing. A real turtle waits far longer between strikes. The shutting is drawn as the lower jaw rising and
  the head coming down to meet it.
- In "walk", the pairing of the diagonal limbs, the swing angles, the rocking of the body and the sway of the
  tail are a stylization based on how chelonians walk in general; no description of the gait of this
  species was confirmed. Travel (a change of position) is not drawn.
- The yellow pattern radiating from the eye and the fleshy filaments around it, the scales and tubercles of
  the skin, and the plastron are out of scope. The eye is drawn as a plain dark dot.
- Gaping at a threat (a defensive display with the same open mouth), surfacing to breathe, and nesting on
  land are out of scope. Withdrawing the head into the shell is not drawn; none of the sources describes it
  for this species.
- The inside of the mouth is drawn in one flat mid gray. The sources say only that the mouth is gray and
  that its inside is camouflaged, so the tone is a neutral gray taken between the shell and the skin, darker
  than the skin so that it still reads as the inside of something. Its camouflage pattern (mottling) is out
  of scope: at the size of a spinner, flecks beside the wriggling lure read as noise, and the lure must stay
  the one thing that stands out. A darker throat is not drawn either (the style has no shading).
- An earlier version filled the mouth with the same near-black as the eye. The owner of the library found
  the black mouth unnatural in color, and on the dark background it merged with the page; no source
  describes the mouth as black. The gray above replaces it. The closed mouth ("snap" while shut, "walk") is
  the same wedge squeezed to a thin line, so the line of the mouth is gray too, and fainter than before.

## Sources

- Three distinct rows of spikes and raised plates on the carapace (three dorsal ridges) that flatten with
  age, a large, heavy head, a solid gray, brown, black or olive-green color, often covered with algae, a
  worm-shaped appendage on the tongue used to lure fish, sitting quietly on the bottom by day with the jaws
  hanging open, "the inside of the turtle's mouth is camouflaged", the appendage "looks like a small, pink
  worm in the back of its gray mouth", "the mouth is then closed with tremendous speed and force", rarely
  seen basking, fleshy filaments and a radiating yellow pattern around the eyes:
  [Alligator snapping turtle — Wikipedia](https://en.wikipedia.org/wiki/Alligator_snapping_turtle)
  (for the lure, the gray mouth and the ambush it cites Ernst, Barbour & Lovich (1994) _Turtles of the United
  States and Canada_, Smithsonian Institution Press, a book that was not read)
- Three ridges (one along the center line and one on either side), a sharp, strongly hooked beak, a
  noticeably large head, a long, muscular tail with bumps, an extra row of scutes on each side of the
  carapace, dark brown head, limbs and shell with yellowish-brown skin in places, the worm-shaped appendage
  moved while the turtle lies motionless on the bottom, "this species seldom attempts to swim" and "normally
  moves about by slowly walking on the bottom of a body of water", hides by day and is active at night:
  [Western Alligator Snapping Turtle — Missouri Department of Conservation field guide](https://mdc.mo.gov/discover-nature/field-guide/western-alligator-snapping-turtle)
- Large head with a strongly hooked beak, the tail about as long as the carapace, three keels from the front
  to the back of the carapace, skin brown to grayish, "remaining motionless with mouth agape, wriggling the
  worm-like appendage", almost its entire life in the water:
  [Alligator Snapping Turtle — Indiana Department of Natural Resources](https://www.in.gov/dnr/fish-and-wildlife/wildlife-resources/animals/alligator-snapping-turtle)
- Three large ridges on the carapace, large head and powerful jaws, eyes on the sides of the head, lying
  quietly on the bottom by day with the jaws open, the tongue looking like a small pink worm in the back of
  the gray mouth, fish impaled on the sharp tips of the upper and lower jaws, submerged for 40–50 minutes at
  a time, generally only nesting females go on land:
  [Macrochelys temminckii — Animal Diversity Web](https://animaldiversity.org/accounts/Macrochelys_temminckii/)
- Hooked beak, spiked dark-brown carapace, stays motionless when hunting, most active at night:
  [Alligator snapping turtle — Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/alligator-snapping-turtle)
- The lure has an anterior horn, a body and a posterior horn; an engorged appendage is swollen and pinker;
  the color, the swelling and the wiggling make it imitate a small worm or an insect larva: Spindel, E. L.,
  Dobie, J. L. & Buxton, D. F. (1987) "Functional mechanisms and histologic composition of the lingual
  appendage in the alligator snapping turtle, _Macroclemys temmincki_ (Troost) (Testudines: Chelydridae)."
  _Journal of Morphology_ 194(3), 287–301.
  [doi:10.1002/jmor.1051940308](https://doi.org/10.1002/jmor.1051940308) (bibliographic details and abstract
  confirmed with Crossref. The full text could not be read)
- Luring described and tested experimentally in hatchlings: Drummond, H. & Gordon, E. R. (1979) "Luring in
  the Neonate Alligator Snapping Turtle (_Macroclemys temminckii_): Description and Experimental Analysis."
  _Zeitschrift für Tierpsychologie_ 50(2), 136–152.
  [doi:10.1111/j.1439-0310.1979.tb01022.x](https://doi.org/10.1111/j.1439-0310.1979.tb01022.x)
  (bibliographic details confirmed with Crossref, which holds no abstract. Neither the abstract nor the full
  text could be read; cited only for the existence of the study, not for any detail of the motion)
- Very large head, the tips of the jaws hooked, strongly developed keels on the vertebral and costal scutes,
  three rows of spiny scales on the upper side of the tail, a fleshy organ on the tongue that turns red or
  pink with blood flow and is moved by day to draw fish, waits in ambush on the bottom and roams at night,
  hardly ever leaves the water except to nest, carapace yellowish brown, dark brown or dark gray, designated
  by family in 2000 and no longer allowed as a new pet since 2020:
  [ワニガメ — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%8B%E3%82%AC%E3%83%A1)
- Designated animals may not be kept as pets since 1 June 2020:
  [特定動物（危険な動物）の飼養又は保管の許可について — Ministry of the Environment](https://www.env.go.jp/nature/dobutsu/aigo/1_law/danger.html).
  The list names "かみつきがめ科全種（特定外来生物であるカミツキガメを除く。）" (every species of Chelydridae except
  the common snapping turtle, an invasive alien species):
  [特定動物リスト — Ministry of the Environment](https://www.env.go.jp/nature/dobutsu/aigo/1_law/sp-list.html)
- How chelonians walk (filmed in three species; at times only two feet are on the ground, and the body
  pitches and rolls through about 10°): Jayes, A. S. & Alexander, R. McN. (1980) "The gaits of chelonians:
  walking techniques for very low speeds." _Journal of Zoology_ 191(3), 353–378.
  [doi:10.1111/j.1469-7998.1980.tb01464.x](https://doi.org/10.1111/j.1469-7998.1980.tb01464.x)
  (bibliographic details and abstract confirmed with Crossref. The full text could not be read; the abstract
  does not name the three species, and the study is about walking on land)
- The layout of the scutes (5 vertebrals and 4 pairs of costals), and the shell being a rigid case fused to
  the backbone and the ribs: [Turtle shell — Wikipedia](https://en.wikipedia.org/wiki/Turtle_shell)
- What could not be confirmed:
  - The gait of this species when it walks on the bottom (which limbs move together, how far they swing):
    no description was found. A search turned up only a study of the tail of the common snapping turtle
    (_Chelydra serpentina_) during aquatic walking, which was not used. That the species walks on the bottom
    and seldom swims is confirmed.
  - How the lure moves in detail (the frequency, whether the two ends move alternately): the sources say
    only that it wriggles. The out-of-step motion of the two ends is a stylization.
  - The color of the lining of the mouth beyond "gray" and "camouflaged": no source that was read describes
    its exact tone or its pattern (mottled, speckled). It is drawn as one flat gray, and the pattern is not
    drawn.
  - How the jaws shut (whether the head comes down or thrusts forward): the sources say only that the mouth
    is closed with great speed and force.
  - The serrated rear edge of the carapace often shown in pictures of this species: not stated in the
    sources that were read, so it is not drawn and not made a requirement.
  - The number of claws and of bumps on the tail: not in the sources. Drawn as three claws visible on each
    foot and four bumps, but not made requirements.
  - Captive morphs: none of the sources names one. No separate search of the trade outside Japan was made;
    albino and other unusual individuals may exist, but nothing was confirmed, so none is offered.
  - The species-level entry of the Ministry of the Environment's list: the list names the family, not the
    species. That the alligator snapping turtle belongs to Chelydridae is confirmed by the other sources.
  - The publisher's pages of the three DOIs (Wiley) refuse automated access (403), so they could not be
    opened. The bibliographic details were cross-checked against the Crossref records. The Missouri
    Department of Conservation page treats the western populations under the name "western alligator
    snapping turtle"; it is the same _Macrochelys temminckii_.
