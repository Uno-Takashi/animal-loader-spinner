# Feature Specification: Savannah monitor spinner

**Feature Branch**: `024-savannah-monitor` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| English name / Japanese name | Savannah monitor (Bosc's monitor) / サバンナモニター (also "サバンナオオトカゲ")            |
| Scientific name              | _Varanus exanthematicus_                                                                    |
| Classification               | Squamata, Varanidae                                                                         |
| Distribution                 | Savannahs and grasslands of sub-Saharan Africa, from Senegal east to Sudan                  |
| Why chosen                   | The most common monitor lizard in the pet trade; it represents the monitors in this library |

What makes this species distinctive (what the motion and the shape take in):

- **Flicks a forked tongue while it walks**: like a snake, it samples scents with a long forked tongue. It
  tongue-flicks regularly while it moves about, and far more often once it has bitten prey. The tongue is
  described as snake-like and blue.
- **Walks with the body bending from side to side**: monitors walk with a sprawling, lateral undulatory gait.
  The trunk bends to one side and then the other with every stride.
- **Stocky for a monitor**: a thick trunk, a wide head with a short blunt snout, a short thick neck, and a
  tail that is short for a monitor (no longer than the head and trunk together). Its relatives (the Nile
  monitor, the water monitor) have a long neck, a pointed snout and a long whip-like tail.
- **Stands its ground and thrashes its tail**: when cornered it hisses loudly, thrashes its tail and gets
  ready to strike.
- **Digs**: the limbs are short and powerful, with short toes, and are used for digging. It shelters in
  burrows during the hottest hours, and the female digs her own nest hole.
- **Rows of pale spots**: rows of round, dark-edged yellowish spots run across the grey-brown back, and the
  tail has alternating brown and yellowish rings.

## Behavior options (`behavior`)

| ID          | Name                 | Description                                                                                                                                          | Default |
| ----------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `walk`      | Tongue-flicking walk | Walks with the trunk bending from side to side and the diagonal limbs stepping together, while the forked tongue flicks out and back twice per cycle | ✔       |
| `tail-lash` | Defensive tail lash  | Stands its ground with the feet planted and thrashes its tail to one side and then the other. The head turns toward the side the tail strikes        |         |
| `dig`       | Digging              | Scrapes soil away with the forelimbs, one after the other, throwing crumbs of soil back along its flanks. The hind feet stay planted                 |         |

The three behaviors mean different things (foraging on the move / a threat / digging) and are not mixed: the
tongue comes out only in the walk, the tail thrashes only in the tail lash, and the soil appears only in the
dig.

## Morph options (`morph`)

It is treated as a wild species, with only the wild type. Almost all the animals in the trade are wild-caught
or farmed imports from West Africa, and successful captive reproduction is very rare. Color mutations
(albino, hypomelanistic and others) are reported to have been collected, but no captive-bred line with a
widely used trade name could be confirmed. The variation in ground color with the local soil is not drawn as
separate options.

| ID       | Name               | Appearance                                                                            | Default |
| -------- | ------------------ | ------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Grey-brown body. Rows of pale yellowish spots across the back, pale rings on the tail | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a monitor walking with a flicking forked tongue (Priority: P1)

A person looking at the spinner sees a stocky monitor lizard from directly above, walking in place: the trunk
bends from side to side, the diagonal limbs step together, and a forked tongue flicks out of the snout now and
then. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The forked tongue that keeps flicking while the animal walks is what tells a monitor
apart from the other lizards in the library, and it is the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the trunk bends to both sides, that
the diagonal limbs move together, that the forked tongue comes out twice and goes back in, and that the pose
does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the front half and the rear half of
   the trunk turn in opposite directions, so that the body bends to the left and to the right in turn.
2. **Given** a spinner on screen, **When** the limbs are watched, **Then** the left fore and right hind limbs
   swing forward together, the right fore and left hind limbs swing forward together, and the two pairs are
   half a stride apart.
3. **Given** a spinner on screen, **When** one cycle is watched, **Then** a forked tongue comes out of the
   snout briefly and goes back in, twice.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the body, the limbs and the
   tail do not jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a grey-brown body, rows of pale yellowish spots and a blue tongue; in mono it is
drawn as a single-color silhouette with the spots, the tail rings and the eyes cut out. In both, the outline
(wide blunt head, short thick neck, stocky trunk, sturdy limbs, tapering tail) identifies it as a savannah
monitor.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline, the bending of the body and the tongue are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is grey-brown, the back carries rows
   of pale yellowish spots, the tail has pale rings, and the tongue is blue.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the bending of the body and the tongue can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (tongue-flicking walk / defensive tail lash / digging). With nothing specified,
it is the Normal morph walking. There is only the one wild-type morph, so choosing it does not change the
appearance.

**Why this priority**: The behavior options let the spinner be matched to the situation (the steady "walk",
the abrupt "tail lash", the busy "dig").

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the artwork (shape and
colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tail lash" behavior, **When** one cycle is watched, **Then** the tail whips
   quickly to one side, is held there, and whips quickly to the other side; the whip travels from the base of
   the tail to the tip.
2. **Given** a spinner with the "tail lash" behavior, **When** the limbs and the snout are watched, **Then**
   the limbs do not step and the tongue does not come out.
3. **Given** a spinner with the "tail lash" behavior, **When** the trunk is watched, **Then** it does not
   swell.
4. **Given** a spinner with the "dig" behavior, **When** one cycle is watched, **Then** the two forelimbs
   scrape forward and back in turn, half a stroke apart, and crumbs of soil fly back beside them.
5. **Given** a spinner with the "dig" behavior, **When** the hind limbs, the tail and the snout are watched,
   **Then** the hind limbs do not step, the tail does not thrash, and the tongue does not come out.
6. **Given** a spinner with the "walk" behavior, **When** it is watched, **Then** no soil is shown and the
   tail only follows the body with a gentle wave.

---

### Edge Cases

- At small sizes (around 16 pixels) the spots, the toes and the tongue may blur together. The silhouette of a
  thick-bodied lizard with a wide head and a tapering tail, and the bending of the body, must remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with the body and the tail straight, the
  limbs in their middle position, the tongue in and no soil shown.
- Even with a higher speed multiplier, the tongue must not look like it "stays out" (the time it is out is a
  small part of the cycle).
- In the "tail lash" behavior the tail swings far to the side. It must stay inside the frame at every moment.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the savannah monitor as seen from directly above (head at the top).
- **FR-002**: The build MUST be stocky: a wide head with a short, blunt snout; a short neck only a little
  narrower than the head; a thick trunk that is the widest part of the body.
- **FR-003**: The tail MUST be no longer than the head and trunk together, thick at the base and tapering to a
  point.
- **FR-004**: The four limbs MUST be drawn short and sturdy, with short toes drawn as short thin lines (the
  claws). The toe tips MUST NOT be spread into fans or suction-cup shapes.
- **FR-005**: In the "walk" behavior, the front half and the rear half of the trunk MUST turn in opposite
  directions so that the body bends to each side once per stride; the left fore and right hind limbs MUST
  swing together, and the right fore and left hind limbs MUST swing together half a stride later (signature
  behavior). One cycle holds two strides.
- **FR-006**: In the "walk" behavior, a forked tongue (a stem that splits into two tips) MUST come out of the
  snout briefly and go back in twice per cycle (signature behavior). The tongue MUST NOT stay out, and MUST
  NOT be drawn broad or unforked.
- **FR-007**: In the "walk" behavior, the tail MUST follow the body with a gentle wave that travels from base
  to tip, and MUST NOT thrash. Each part of the tail MUST turn later than the part nearer the base; the tail
  MUST NOT swing from side to side as one arc with every part in step.
- **FR-008**: In the "tail lash" behavior, the tail MUST whip quickly to one side, be held there, and whip
  quickly to the other side (one whip each way per cycle), with the whip traveling from base to tip. The head
  MUST turn toward the side of the tail. The limbs MUST NOT step and the tongue MUST NOT come out.
- **FR-009**: The trunk and the throat MUST NOT be drawn swelling as a threat (inflation could not be
  confirmed for this species in a source that could be opened). The animal MUST NOT be drawn rolled over or
  playing dead.
- **FR-010**: In the "dig" behavior, the two forelimbs MUST scrape forward and back in turn, half a stroke
  apart, four strokes each per cycle, and crumbs of soil MUST fly back beside them. The hind limbs MUST NOT
  step, the tail MUST NOT thrash and the tongue MUST NOT come out. The tail only sways, with the same gentle
  wave from base to tip as in the walk (FR-007). The soil MUST NOT be shown in any other behavior.
- **FR-011**: The outline MUST be smooth. It MUST NOT have a crest, spines, a frill, a dewlap or a beard, and
  MUST NOT have the long neck, the pointed snout or the long whip-like tail of the Nile monitor or the water
  monitor.
- **FR-012**: The color variant MUST be drawn with a grey-brown body, rows of pale yellowish spots across the
  back, pale rings on the tail and a blue tongue.
- **FR-013**: Mono MUST fill the body with a single color and draw the spots, the tail rings and the eyes in
  the paper (cut-out) color. The tongue and the soil MUST be drawn in the ink color.
- **FR-014**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-015**: The only morph is "Normal (wild type)". When adding a morph, confirm that it really exists as a
  captive-bred line and write it into the spec.

### Key Entities

- **Savannah monitor spinner**: one of the "spinners" of the spinner core. Its species ID is
  `savannah-monitor`.
- **Palette**: body (grey-brown), spots (pale yellowish), eyes (dark), tongue (blue), soil (earth brown).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "walk" behavior contains two strides (the body bends to each side twice) and
  two tongue flicks.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no crest, spines, frill, dewlap or toe pads, and nothing swells.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: All 3 behaviors can be displayed; changing the behavior changes the motion and never the shape
  or the colors.

## Assumptions

- The palette is based on a typical grey-brown animal. The ground color varies with the local soil; the colors
  are representative colors for the design, not a reproduction of individual variation.
- The dark edge of each pale spot, the keeled scales and the low double ridge along the top of the tail are
  too fine for this size and are not drawn.
- The speed of the walk, the frequency of the tongue flicks (two per 4-second cycle; the real animal is
  reported to flick 20–40 times in two minutes), the timing of the tail lash and the rate of the digging
  strokes are stylizations for the design, not reproductions of the real thing.
- The hiss that accompanies the tail lash is a sound and is not drawn. The open mouth cannot be seen from
  directly above.
- Monitors help their breathing with a throat pump while they walk. It is not drawn (it would be easy to
  confuse with a threat display).
- Prey (millipedes, crickets, snails) and the burrow itself are not drawn. The only ground that is shown is
  the crumbs of soil thrown up while digging.

## Sources

- Stocky build with relatively short limbs and toes, limbs powerful for digging, shelters in burrows, the
  female digs a deep hole to lay her eggs, the most common monitor in the pet trade, wild collection and very
  rare captive reproduction:
  [Savannah monitor — Wikipedia](https://en.wikipedia.org/wiki/Savannah_monitor) (it cites Bennett &
  Thakoordyal 2003, _The Savannah Monitor Lizard: The Truth About Varanus exanthematicus_, and Bennett 2000,
  _Bulletin of the Chicago Herpetological Society_ 35: 177–180; those two could not be opened and were not
  read)
- Thick and stocky, wide head, short neck and tail, rows of circular dark-edged yellow spots across the back,
  alternating brown and yellowish rings on the tail, a snake-like blue tongue, tongue-flick rates, "hiss
  loudly, thrash its tail and get ready to strike", playing dead, sheltering in burrows:
  [Varanus exanthematicus — Animal Diversity Web](https://animaldiversity.org/accounts/Varanus_exanthematicus/)
  (a university's species account that relies on secondary sources; the defensive behavior is not confirmed
  in the primary literature)
- Tongue-flicking to detect prey chemicals in this species: Cooper, W. E. Jr. (1989) "Prey Odor Discrimination
  in the Varanoid Lizards _Heloderma suspectum_ and _Varanus exanthematicus_." _Ethology_ 81(3), 250–258.
  [doi:10.1111/j.1439-0310.1989.tb00770.x](https://doi.org/10.1111/j.1439-0310.1989.tb00770.x); Cooper, W. E.
  Jr. (1993) "Duration of poststrike elevation in tongue-flicking rate in the savannah monitor lizard,
  _Varanus exanthematicus_." _Ethology Ecology & Evolution_ 5(1), 1–18.
  [doi:10.1080/08927014.1993.9523112](https://doi.org/10.1080/08927014.1993.9523112) (bibliographic details of
  both confirmed with Crossref; the full texts could not be read)
- Monitors walk with a lateral undulatory gait and pump the throat while they move: Owerkowicz, T., Farmer,
  C. G., Hicks, J. W. & Brainerd, E. L. (1999) "Contribution of Gular Pumping to Lung Ventilation in Monitor
  Lizards." _Science_ 284(5420), 1661–1663.
  [doi:10.1126/science.284.5420.1661](https://doi.org/10.1126/science.284.5420.1661) (bibliographic details
  confirmed with Crossref and the abstract read; the abstract speaks of the genus _Varanus_, and that the
  animals studied were this species could not be confirmed from it)
- Treadmill locomotion measured in this species: Wang, T., Carrier, D. R. & Hicks, J. W. (1997) "Ventilation
  and Gas Exchange in Lizards During Treadmill Exercise." _Journal of Experimental Biology_ 200(20),
  2629–2639. [doi:10.1242/jeb.200.20.2629](https://doi.org/10.1242/jeb.200.20.2629) (bibliographic details
  confirmed with Crossref and the abstract read; it names _Varanus exanthematicus_)

What could not be confirmed:

- **Inflating the body or the throat as a threat.** Some popular explainers say the savannah monitor inflates
  its throat when threatened, but those pages could not be opened and name no source, and the Animal Diversity
  Web account does not mention inflation. It is therefore not drawn (FR-009).
- **The footfall pattern.** That the diagonal limbs move together is the ordinary walking trot of sprawling
  lizards; no source that describes the footfalls of this species in particular was found.
- **The digging stroke.** The sources say that the animal digs and that the limbs are built for it. That the
  forelimbs scrape alternately and throw the soil backward is how lizards generally dig, and was not confirmed
  from a description of this species.
- **The color of the tongue.** "Blue" rests on the Animal Diversity Web account alone.
- **Morphs.** A breeder's article (found through a web search; the page itself could not be opened) says that
  axanthic, hypomelanistic, melanistic and albino animals have been imported but have not been reproduced in
  captivity. No morph is offered.
- The DOI links above answer automated requests with an error (403); the DOIs were confirmed through the
  Crossref API instead.
