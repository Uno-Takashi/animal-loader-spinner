# Feature Specification: Loggerhead sea turtle spinner

**Feature Branch**: `021-loggerhead-sea-turtle` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Loggerhead sea turtle / アカウミガメ                                                                                                                                                      |
| Scientific name              | _Caretta caretta_                                                                                                                                                                         |
| Classification               | Testudines, Cryptodira, Cheloniidae                                                                                                                                                       |
| Distribution                 | The Atlantic, Pacific and Indian Oceans and the Mediterranean Sea. The North Pacific population nests only on the coast of Japan; Nagata beach on Yakushima is its largest nesting ground |
| Why chosen                   | The sea turtle of Japan's nesting beaches. Japan is the only nesting ground in the North Pacific, so the animals seen off the Americas hatched on Japanese sand                           |

What makes this species distinctive (what the motion and the shape take in):

- **Flies through the water**: the forelimbs are enlarged into wing-like flippers. It swims by beating the
  two fore flippers up and down, both at the same time, instead of rowing with alternating limbs the way
  freshwater turtles do ([019](../019-japanese-pond-turtle/spec.md)).
- **Comes up for air**: it breathes with lungs and must come to the surface to breathe. A typical dive lasts
  15–30 minutes.
- **Crawls up the beach to nest**: in the nesting season a female comes ashore at night, climbs the beach,
  digs and lays her eggs. On sand the loggerhead moves with an alternating gait (the left and right fore
  flippers take turns), which leaves asymmetrical marks. The green turtle moves both fore flippers together.
- **A large head**: the English name refers to the large head; the back of the skull is broad because of the
  big jaw muscles.
- **A reddish-brown, slightly heart-shaped carapace**: the Japanese name "アカ" (red) refers to the color. Five
  vertebral scutes run down the midline, bordered by five pairs of costal scutes (most turtles have four
  pairs).
- **Cannot hide in its shell**: sea turtles cannot retract the head or the flippers into the shell.

## Behavior options (`behavior`)

| ID        | Name               | Description                                                                                                                                                                                                                | Default |
| --------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `swim`    | Swim               | Beats the two fore flippers together like wings. Seen from above, a flipper sweeps back on the way down and forward on the way up, and looks shorter at the top and the bottom of the beat. The hind flippers trail behind | ✔       |
| `breathe` | Surface to breathe | Rises with a stroke of the fore flippers, lifts the head through the surface (ripples spread around the head) while the flippers are held out, lowers the head and dives again with another stroke                         |         |
| `crawl`   | Crawl up the beach | Hauls itself forward with the left and right fore flippers taking turns; each hind flipper moves with the opposite fore flipper. The body swings from side to side, and there is a short rest after each step              |         |

The three belong to different situations (under water / at the surface / on land), and the swim and the crawl
use the fore flippers in opposite ways (together / alternately), so they are separate behaviors and are not
mixed within one behavior.

## Morph options (`morph`)

It is a wild sea turtle (the Ministry of the Environment page in the Sources lists it as endangered), and no
captive-bred morph is known, so there is only the wild type. Hatchlings and the differences between the sexes
are not offered as options.

| ID       | Name               | Appearance                                                                                            | Default |
| -------- | ------------------ | ----------------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Reddish-brown carapace. The head and the flippers are orange-brown on top with pale yellowish margins | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a sea turtle flying through the water on its fore flippers (Priority: P1)

A person looking at the spinner sees a loggerhead sea turtle from directly above: a reddish-brown,
heart-shaped shell, a large head, and two long fore flippers that beat together like wings. The beat repeats
without a break and conveys that something is loading.

**Why this priority**: The synchronous, wing-like beat of the fore flippers is what sets sea turtles apart
from every other turtle, and the large head and the reddish shell set the loggerhead apart from other sea
turtles. They are the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the two fore flippers move as mirror
images at the same time, that they sweep forward and back and shorten at both ends of the beat, that the head
and the flippers are never hidden inside the shell, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** both fore flippers sweep back and
   then forward once, at the same time, as mirror images of each other.
2. **Given** a spinner on screen, **When** the ends of the beat are watched, **Then** the fore flippers look
   shorter there than in the middle of the beat (they are raised or lowered).
3. **Given** a spinner on screen, **When** one cycle is watched, **Then** the hind flippers trail behind and
   only sway slightly, and the shell does not change shape.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a reddish-brown shell, and an orange-brown head and flippers with pale yellowish
margins; in mono it is drawn as a single-color silhouette with the seams between the scutes and the eyes cut
out. In both, the outline (large head, heart-shaped shell, long fore flippers, short hind flippers) identifies
it as a loggerhead sea turtle.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the beat of the flippers are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the shell is reddish brown with darker seams,
   and the head and the flippers are orange-brown with pale yellowish margins.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the motion of the flippers can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (swim / surface to breathe / crawl up the beach). There is only the wild-type
morph. With nothing specified, it is the wild type swimming.

**Why this priority**: The behavior options let the spinner be matched to the situation (a quick loop, a long
wait, a slow job).

**Independent Test**: Switch the behavior in turn, and confirm that the motion changes and that the artwork
does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "surface to breathe" behavior, **When** one cycle is watched, **Then** it
   rises with a stroke, the head moves forward and ripples spread around it while the fore flippers are held
   still, the head returns, and it dives with another stroke.
2. **Given** a spinner with the "surface to breathe" behavior, **When** the ripples are watched, **Then** they
   appear only while the head is lifted, and never in the other behaviors.
3. **Given** a spinner with the "crawl up the beach" behavior, **When** one cycle is watched, **Then** the
   left and right fore flippers take turns (when one reaches forward the other is back), each hind flipper
   moves with the opposite fore flipper, and the body swings from side to side.
4. **Given** a spinner with the "crawl up the beach" behavior, **When** the fore flippers are watched,
   **Then** they never move forward or back together, and they do not shorten.
5. **Given** any behavior, **When** it is watched, **Then** the head and the flippers stay outside the shell.

---

### Edge Cases

- At small sizes the seams between the scutes, the eyes and the yellowish margins may blur together. What
  must remain is a pointed-oval shell with a large head and two long flippers that beat together (or take
  turns, in the crawl).
- With reduced motion (prefers-reduced-motion), every behavior stops in the same pose: flippers spread in the
  middle of the beat, head out, no ripples.
- In "surface to breathe", the ripples fade in and out gently (no flashing), and they are hidden under the
  head when they start.
- In "crawl up the beach", the rests between steps are short (a long rest would look stopped).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the loggerhead sea turtle as seen from directly above (head at the top).
- **FR-002**: The head MUST be drawn large: at least 30 % as wide as the shell, and widest toward the back.
  It MUST NOT be drawn small in proportion to the body (the green turtle's head is much smaller).
- **FR-003**: The carapace MUST be drawn slightly heart-shaped: widest in its front half, tapering to the
  rear, and longer than wide.
- **FR-004**: The carapace MUST show 5 vertebral scutes along the midline and 5 costal scutes on each side of
  them. Four costal scutes on a side MUST NOT be drawn (the usual number in turtles, and the number in the
  Japanese pond turtle spinner).
- **FR-005**: All four limbs MUST be drawn as flippers: the fore flippers as long, wing-like blades, and the
  hind flippers as short, rounded paddles. Legs with feet, separate toes, webbing between toes and claws MUST
  NOT be drawn.
- **FR-006**: The head, the four flippers and the tail MUST stay outside the shell at every moment of every
  behavior. Nothing MUST be drawn withdrawing into the shell, and the head MUST NOT move backward from its
  rest position (sea turtles cannot retract the head or the flippers).
- **FR-007**: The shell MUST be drawn on top of the head, the flippers and the tail, and what is under it
  MUST NOT show through. The shell MUST NOT change shape on its own (the whole animal may be drawn slightly
  smaller while it is below the surface in "surface to breathe"; that is one uniform scaling of the whole
  figure).
- **FR-008**: The tail MUST be drawn short, reaching only a little beyond the rear tip of the shell (an adult
  female, because nesting is one of the behaviors). The long tail of an adult male MUST NOT be drawn.
- **FR-009**: In the "swim" behavior, the two fore flippers MUST beat at the same time as mirror images of
  each other (signature behavior). They MUST NOT take turns (the rowing stroke of freshwater turtles).
- **FR-010**: In the "swim" behavior, a fore flipper MUST sweep back and then forward once per beat and MUST
  look shorter at both ends of the beat than in the middle (the beat is up and down, seen from above). The
  hind flippers MUST trail behind and only sway slightly.
- **FR-011**: One cycle of the "surface to breathe" behavior MUST run in the order "rises with a stroke of
  the fore flippers → the head is lifted (it moves forward) → ripples spread around the head while the fore
  flippers are held still → the head returns → dives with a stroke".
- **FR-012**: The ripples MUST be shown only in the "surface to breathe" behavior and only while the head is
  lifted. Bubbles MUST NOT be drawn (it breathes at the surface, not under water).
- **FR-013**: In the "crawl up the beach" behavior, the left and right fore flippers MUST take turns, half a
  cycle apart, and each hind flipper MUST move with the opposite fore flipper. The two fore flippers MUST NOT
  move together (the gait of the green turtle), and the fore flippers MUST NOT shorten (they stay on the
  sand).
- **FR-014**: The "swim" and "crawl up the beach" motions MUST NOT be mixed within one behavior, and the
  "swim" and "crawl up the beach" behaviors MUST NOT show the ripples or lift the head.
- **FR-015**: Color MUST be drawn with a reddish-brown shell with darker seams, and a head and flippers that
  are orange-brown on top with pale yellowish margins. Green or olive MUST NOT be used for the animal.
- **FR-016**: Mono MUST fill the shell, the head, the flippers and the tail with a single color and draw the
  seams between the scutes and the eyes in the paper (cut-out) color. The ripples are drawn in the ink color.
- **FR-017**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-018**: There MUST be only the one wild-type morph (Normal). Morphs whose existence has not been
  confirmed MUST NOT be added.
- **FR-019**: The artwork without animation (the pose it stops in under reduced motion) MUST have the head
  out, the four flippers spread, and no ripples.

### Key Entities

- **Loggerhead sea turtle spinner**: one of the "spinners" of the spinner core. Its species ID is
  `loggerhead-sea-turtle`.
- **Palette**: shell (reddish brown), seams between the scutes (dark brown), skin (pale yellowish tan; the
  margins of the head and the flippers and the tail), scales (orange-brown; the top of the head and the
  flippers), eyes (dark), water (blue; the ripples).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "swim" behavior contains one beat of the fore flippers, with the left and the
  right flipper in step.
- **SC-002**: One cycle of the "surface to breathe" behavior contains, in order, the stages: rises, the head
  is lifted, ripples spread, the head returns, dives.
- **SC-003**: Within one cycle of the "crawl up the beach" behavior, the left and right fore flippers are
  half a cycle apart, and each hind flipper is in step with the opposite fore flipper.
- **SC-004**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-005**: The artwork and the motion contain no withdrawal into the shell, no feet, toes, webbing or
  claws, no four-costal shell, no long tail, no see-through shell and no bubbles.
- **SC-006**: The mono variant is recognizable on both a white and a black background.
- **SC-007**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-008**: All three behaviors can be displayed; changing the behavior changes the motion and does not
  change the artwork.

## Assumptions

- The artwork is an adult female (short tail). The longer tail and claws of adult males, the hatchling,
  barnacles and other animals living on the shell, and the pale yellow underside
  (not visible from above) are out of scope.
- The scutes of the rim are drawn as 25 equal divisions (a nuchal and 12 pairs of marginals; real animals
  have 11 or 12 pairs, of unequal size). The rim is drawn smooth.
- The claws on the flippers are not drawn (too small for the design; their number was not confirmed in the
  sources read).
- The yellowish margins of the head and the flippers are drawn as a plain border, and the large scales on
  the head and the flippers are drawn as one orange-brown patch each.
- In "swim", the angle of the sweep, the amount by which the flippers shorten, the slight forward surge of
  the body and the sway of the hind flippers are a stylization for the design, not a reproduction of the real
  thing. Travel (a change of position) is not drawn.
- In "surface to breathe", the water is shown only as two ripples around the head. The surface itself, the
  spray and the breath are not drawn. Drawing the whole animal slightly smaller while it is below the surface,
  and the head slightly larger while it is lifted, are depth cues for the design. A real turtle takes far longer between breaths (a typical dive is 15–30
  minutes); one breath per 6-second cycle is a stylization.
- In "crawl up the beach", the sand, the track left behind, the body pit, the digging of the egg chamber and
  the eggs are not drawn. The size of the steps, the rests and the swing of the body are a stylization. A
  nesting crawl happens at night, which is not drawn.
- The hind-limb kick of young juveniles (described in the sources) and the long ocean migration are out of
  scope.

## Sources

- The name refers to the large head; the back of the skull is large and bulbous because of the jaw muscles;
  a reddish-brown carapace with five vertebral scutes bordered by five pairs of costal scutes and typically
  11 or 12 pairs of marginal scutes; the head and the carapace range from yellow-orange to reddish brown, and
  the skin from yellow to brown; adult males have longer tails and claws than females; it cannot retract its
  head or flippers into its shell; a female climbs the beach, scrapes a body pit and digs an egg chamber with
  her hind limbs; dives average 15–30 minutes; Japan is a major nesting area, and Yakushima its most
  important site; the oceans it lives in:
  [Loggerhead sea turtle — Wikipedia](https://en.wikipedia.org/wiki/Loggerhead_sea_turtle)
- Large head with powerful jaws; a slightly heart-shaped, reddish-brown carapace in adults and sub-adults;
  the neck and the flippers are dull brown to reddish brown on top; it must come to the surface to breathe;
  females crawl up the beach and lay eggs in the sand; the North Pacific Ocean population nests only on the
  coast of Japan:
  [Loggerhead Turtle — NOAA Fisheries](https://www.fisheries.noaa.gov/species/loggerhead-turtle)
- Japan is the only nesting ground in the North Pacific; Nagata beach on Yakushima receives 30–40 % of the
  landings in Japan and is the largest nesting ground in the North Pacific; females come ashore at night in
  the nesting season, which begins in late April:
  [屋久島のウミガメ — Ministry of the Environment, Yakushima World Heritage Conservation Center](https://www.env.go.jp/park/yakushima/ywhcc/np/umigame.html)
- Flapping is "characterized by synchronous, largely dorsoventral (i.e. up-and-down) movements of the
  forelimbs" and is thought to produce thrust on both the upstroke and the downstroke; loggerhead forelimbs
  are wing-like flippers that produce thrust by dorsoventral flapping; freshwater turtles row, with a
  forelimb moving in phase with the opposite hind limb: Rivera, A. R. V., Wyneken, J. & Blob, R. W. (2011)
  "Forelimb kinematics and motor patterns of swimming loggerhead sea turtles (_Caretta caretta_): are motor
  patterns conserved in the evolution of new locomotor strategies?" _Journal of Experimental Biology_
  214(19), 3314–3323. [doi:10.1242/jeb.057364](https://doi.org/10.1242/jeb.057364) (bibliographic details
  and abstract confirmed with Crossref; the article page was read. The animals measured were four captive
  juveniles with a carapace 59–65 mm long, not adults)
- The fore flippers of a sea turtle produce force on both the upstroke and the downstroke, mostly as lift,
  and "act like wings rather than as oars or paddles": Davenport, J., Munks, S. A. & Oxford, P. J. (1984) "A
  comparison of the swimming of marine and freshwater turtles." _Proceedings of the Royal Society of London.
  Series B_ 220(1221), 447–475. [doi:10.1098/rspb.1984.0013](https://doi.org/10.1098/rspb.1984.0013)
  (bibliographic details and abstract confirmed with Crossref. The subject is young green turtles, _Chelonia
  mydas_, not the loggerhead. The full text could not be read)
- Loggerheads crawl with an alternating gait, which leaves asymmetrical marks in the sand; green turtles
  crawl using the left and right flippers simultaneously; loggerheads have large, bulky heads, and green
  turtles much smaller ones:
  [Loggerhead versus green sea turtles — Sanibel-Captiva Conservation Foundation](https://sccf.org/2023/07/26/loggerhead-versus-green-sea-turtles/)
  (a conservation group's explainer; not primary literature)
- The usual layout of a turtle's scutes (4 pairs of costals):
  [Turtle shell — Wikipedia](https://en.wikipedia.org/wiki/Turtle_shell)
- What could not be confirmed:
  - The synchronous beat of the fore flippers in adult loggerheads: the paper above measured small juveniles
    and describes flapping as the way sea turtles swim. The Wikipedia article says that the juvenile's
    hind-limb kick "is progressively replaced with the adult's alternating-limb method", which contradicts the
    paper; that sentence was not used.
  - What the hind flippers do while swimming: not described in the sources read. Drawn trailing with a slight
    sway (a stylization).
  - The sweep of a flipper as seen from above (back on the way down, forward on the way up) and how much it
    appears to shorten: not taken from a source. A stylization of an up-and-down beat seen from above.
  - How the head is lifted to breathe, and the ripples: the sources confirm only that it must come to the
    surface to breathe. The sequence is a stylization.
  - In the crawl, that each hind flipper moves with the opposite fore flipper: the source says only
    "alternating gait". The diagonal pairing is the usual meaning of the term and was not confirmed for this
    species.
  - The number of claws on a flipper: not found in the sources read. Not drawn.
  - That an adult's rim is smooth: not found in the sources read. Not made a requirement.
  - A page of the U.S. National Park Service
    (`https://www.nps.gov/ever/learn/nature/seaturtles.htm`) that describes the loggerhead's track
    (comma-shaped flipper marks alternating left and right) was seen only as a search-result excerpt; the
    page returned an error to an automated request. It is not counted as a source.
  - The publishers' pages of the two DOIs (The Company of Biologists, The Royal Society) refuse plain
    automated requests (403). The first was read through a browser-like fetch; the bibliographic details of
    both were cross-checked against the Crossref records.
