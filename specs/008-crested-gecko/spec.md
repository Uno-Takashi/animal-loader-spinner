# Feature Specification: Crested gecko spinner

**Feature Branch**: `008-crested-gecko` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Crested gecko / クレステッドゲッコー (the trade name; the standard Japanese name is オウカンミカドヤモリ, and keepers call it "クレス", "Cres")  |
| Scientific name              | _Correlophus ciliatus_                                                                                                                           |
| Classification               | Squamata, Diplodactylidae                                                                                                                        |
| Distribution                 | Forests of southern New Caledonia (the south of the main island, Grande Terre, and the Isle of Pines with its surrounding islets)                |
| Why chosen                   | The staple arboreal gecko of reptile keeping, traded in many morphs. The "eyelashes" above its eyes give it an outline no other species here has |

What makes this species distinctive (what the motion and the shape take in):

- **A crest from above the eyes down the back**: a row of projections that look like eyelashes stands above
  each eye, runs back along the edge of the wedge-shaped head and continues down the neck and the back (the
  origin of _ciliatus_ in the scientific name and of "crested" in the English name).
- **Licks its eyes**: it has no eyelids; a transparent scale covers each eye. Instead of blinking, it licks
  the surface of the eye with its tongue to keep it clean and moist.
- **Leaps through the trees**: it lives in trees and crosses the gaps between branches by jumping.
  It can land on a vertical surface and stay there, holding on with its adhesive pads.
- **Holds on with the tip of its tail too**: the tail is prehensile and can support the body. Its tip has an
  adhesive pad built like the pads under the toes.
- **Wide toes**: adhesive toe pads (lamellae, the folds under the toes used for sticking to surfaces) and
  small claws.
- **A dropped tail does not regrow**: it can shed its tail, but the tail does not grow back.

## Behavior options (`behavior`)

| ID         | Name     | Description                                                                                                                                                                       | Default |
| ---------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `eye-lick` | Eye lick | Clinging to the trunk, it extends its tongue from the tip of the mouth, wipes the surface of the eye and retracts it. Twice per cycle                                             | ✔       |
| `leap`     | Leap     | It lets go of the trunk with the tip of its tail, pushes off, lands on the next trunk and hooks the tail tip around it again. Twice per cycle: to the trunk on the left, and back |         |

In either behavior, it never blinks (it has no eyelids). The torso rises and falls slightly as it breathes.

## Morph options (`morph`)

These were chosen from the color forms known in the wild (patternless, tiger) and from the pattern names
that are widely used as trade names in captive breeding. Only the colors and the pattern differ; the shape
and the motion are the same.

| ID          | Name                 | Appearance                                                                                                             | Default |
| ----------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`    | Normal (Patternless) | No pattern. The whole body is a single tan color                                                                       | ✔       |
| `tiger`     | Tiger                | Thin dark stripes running down from the back over the flanks, on a pale yellowish-tan ground                           |         |
| `flame`     | Flame                | An orange ground; only the top of the head and the back are a pale cream. No pattern on the flanks or the limbs        |         |
| `harlequin` | Harlequin            | A dark reddish-brown ground; cream markings on the flanks and the limbs as well as on the top of the head and the back |         |
| `pinstripe` | Pinstripe            | A grayish-brown ground; a thin cream line runs along the edge of the back from the head to the base of the tail        |         |
| `dalmatian` | Dalmatian            | Black spots scattered over a pale orange ground                                                                        |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a crested gecko by its "eyelashes" and the tongue that licks its eye (Priority: P1)

A person looking at the spinner sees a crested gecko clinging upright to a trunk, head up, directly from
the side. The projections that run from above the eye down the back line its outline, and the tip of its tail
is hooked around the trunk. Now and then it extends its tongue and licks its eye. The motion repeats without a break
and conveys that something is loading.

**Why this priority**: The eyelash-like crest and the licking of an eye that has no eyelid are the features
that identify this species, and they are the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the tongue reaches the eye and
retracts twice, that the eye never closes, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** its shape is viewed, **Then** projections line the outline of the
   top of the head, tallest above the eye, and continue along the back, growing smaller.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tongue comes out of the tip of
   the mouth, reaches the surface of the eye, wipes it and retracts, twice.
3. **Given** a spinner on screen, **When** one cycle is watched, **Then** the eye never closes (it has no
   eyelids).
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the tongue and the body do
   not jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a tan body on a brown trunk; in mono it is drawn as a single-color silhouette
with the eye cut out. In both, the outline (a large head lined with projections, wide toes, a tail hooked
around the trunk) identifies it as a crested gecko.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the motion of the tongue are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is a single tan color, the eye is
   dark, the tongue is pink and the trunk is a brown darker than the body.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the
   silhouette stands out from the background on both, and the row of projections and the motion of the
   tongue can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (eye lick / leap) and a morph (Normal, Tiger, Flame, Harlequin, Pinstripe,
Dalmatian). With nothing specified, it is the Normal morph doing the eye lick.

**Why this priority**: Keepers want to pick the morph closest to their own animal. The behavior options let
the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "leap" behavior, **When** one cycle is watched, **Then** these happen twice, in
   this order: the tail tip leaves the trunk → it pushes off and turns toward the other side → it flies with
   its limbs stretched forward and backward → it lands on the next trunk → the tail tip hooks around it. The
   second leap brings it back to where it started.
2. **Given** a spinner with the "leap" behavior, **When** it is watched while in the air, **Then** the trunk
   it left goes away behind it, and the next trunk comes in from the front.
3. **Given** a spinner with the "leap" behavior, **When** one cycle is watched, **Then** the tongue does not
   come out.
4. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
5. **Given** a spinner with the "Normal" morph, **When** it is viewed, **Then** the body has no pattern (in
   mono too, no pattern is cut out).
6. **Given** spinners with the "Flame" and the "Harlequin" morphs, **When** they are compared, **Then** Flame
   has no pattern on the flanks and the limbs, and Harlequin has.

---

### Edge Cases

- At small sizes (around 16 pixels) the projections, the toes and the pattern may blur together. The
  silhouette of a large-headed lizard on a trunk, and the tongue going in and out (or the leap), must
  remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with its limbs on one trunk, the tail
  tip hooked around it and the tongue retracted.
- In the leap, it must stay inside the frame both when the body leans over in the air and at the moment the
  tail is let go.
- Even with a higher speed multiplier, the tongue must not look like it is "kept out" (the time it is out is
  less than half of the cycle).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the crested gecko clinging to an upright trunk with its head up, as
  seen directly from the side (at rest the belly and the trunk are to the right, the crest to the left).
- **FR-002**: The head MUST be drawn as a large wedge that narrows to the snout, with eyelash-like
  projections lining its outline from above the eye to the back of the head, tallest above the eye. The
  projections MUST continue from the neck along the back, growing smaller. The tail MUST NOT carry
  projections.
- **FR-003**: The eye MUST be drawn large, and eyelids MUST NOT be drawn. In every behavior it MUST NOT blink
  (it has no eyelids).
- **FR-004**: The toes MUST be drawn as wide lines that spread out (it has adhesive toe pads). The toes MUST
  NOT be thin lines only.
- **FR-005**: The tail MUST be a single tail that tapers from base to tip, and at rest its tip MUST be hooked
  around the trunk. A short regrown tail or a forked tail MUST NOT be drawn (a dropped tail does not regrow).
- **FR-006**: In the "eye lick" behavior, the tongue MUST come out of the tip of the mouth, reach the surface
  of the eye, wipe it and retract (signature behavior). Twice per cycle. The tongue MUST NOT stay out.
- **FR-007**: In the "eye lick" behavior, the limbs and the tail tip MUST NOT leave the trunk, the trunk
  MUST NOT move, and only one trunk may be seen (no leaping motion is mixed in).
- **FR-008**: In the "leap" behavior, it MUST leap twice per cycle, to the next trunk and back, each time in
  this order: let go of the trunk with the tail tip → push off → fly with the limbs stretched forward and
  backward → land on the next trunk, the belly toward it → hook the tail tip around it. For at least a third
  of the cycle it MUST be at rest on a trunk.
- **FR-009**: In the "leap" behavior, the view MUST follow the body: while it is in the air, the trunk it left
  MUST go away behind it and the next trunk MUST come in from the front. It MUST fly head first. It MUST turn
  toward the next trunk as it pushes off, and MUST NOT change its orientation in the middle of the flight.
- **FR-010**: In the "leap" behavior, the tongue MUST NOT come out.
- **FR-011**: The following MUST NOT be drawn: eyelids and blinking; the tongue shot out to catch prey (the
  tongue comes out only to lick the eye); gliding with spread membranes (the sources describe only
  jumping); prey or fruit (lapping food up with the tongue could not be confirmed in the sources).
- **FR-012**: The color default (Normal) MUST be drawn with a body in a single tan color, a dark eye, a pink
  tongue and a trunk in a brown darker than the body.
- **FR-013**: Mono MUST fill the body and the trunk with a single color and draw the eye and the pattern (of
  a morph) in the paper (cut-out) color.
- **FR-014**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-015**: The "Normal" morph MUST NOT draw a pattern on the body (in mono too, no pattern is cut out).
- **FR-016**: The "Tiger" morph MUST draw thin stripes, darker than the ground, running down from the back
  over the flanks.
- **FR-017**: The "Flame" morph MUST put the pale color only on the top of the head and the back, and MUST
  NOT draw a pattern on the flanks or the limbs. The "Harlequin" morph MUST draw pale markings on the flanks
  and the limbs as well as on the top of the head and the back.
- **FR-018**: The "Pinstripe" morph MUST draw a thin pale line along the edge of the back, from the head to
  the base of the tail. The back MUST NOT be filled as a wide band (to tell it apart from Flame).
- **FR-019**: The "Dalmatian" morph MUST scatter spots, darker than the ground, over the head, the torso and
  the tail.
- **FR-020**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.

### Key Entities

- **Crested gecko spinner**: one of the "spinners" of the spinner core. Its species ID is `crested-gecko`.
- **Palette**: body (tan), pattern (per morph), eye (dark), tongue (pink), trunk (brown).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "eye lick" behavior contains two licks in which the tongue reaches the eye and
  retracts, and the tongue is out for less than half of the cycle.
- **SC-002**: One cycle of the "leap" behavior contains two leaps, there and back, and the trunks change
  places while it is in the air.
- **SC-003**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-004**: The artwork contains no eyelids, no blink, no prey, no fruit, no gliding membrane and no
  regrown tail.
- **SC-005**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-006**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-007**: Every combination of the 2 behaviors × 6 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.

## Assumptions

- An animal with its tail is drawn. Most adults in the wild have lost their tails, but the tail is drawn so
  that holding on with the tail can be part of the shape.
- The crest forms two rows, one on each side of the head and the back, but seen directly from the side it
  reads as one row. How far down the back it runs varies between individuals; it is drawn fading out toward
  the base of the tail. The projections are drawn larger than life so that they survive in the outline.
- The pinstripe is one line on each side of the back, but seen directly from the side it reads as one line.
- The morph names are not names of breeds whose inheritance has been established; they are trade names for
  what the animal looks like (types of pattern). Combinations (Harlequin Pinstripe and the like), Lilly
  White, Axanthic and others are out of scope. The ground colors are representative colors for the design,
  not a reproduction of individual variation or of the darkening when the animal is active ("fired up").
- Normal has no pattern, so specifying the second color (`secondaryColor`) in color does not change how it
  looks.
- The frequency of the eye licks, and the frequency, speed and height of the leap, are a stylization for the
  design, not a reproduction of the real thing.
- The trunks changing places in the leap express that the view follows the body. The kind of tree and its
  leaves are not drawn, and the trunk is drawn as thin as a sapling or an upright branch so that the body
  stays the subject.
- The turn at the start of the leap is a stylization: the drawing narrows and widens again, mirrored. The body then flies with the head about 35° above
  the horizontal, the mean angle measured at first contact with a vertical surface.
- The eye is drawn as a single-color circle; the vertical slit pupil is not drawn (it would not survive at
  small sizes).
- Only the two limbs on the near side are drawn.

## Sources

- Having no eyelids, with a transparent scale covering each eye and the tongue used to clear debris away;
  the eyelash-like projections above the eyes, continuing as two rows of spines from the eyes along the
  sides of the wedge-shaped head to the base of the tail; the fine hairs (setae) on the toes and on the tip
  of the tail, and the small claws; a semi-prehensile tail used in climbing; jumping long distances between
  branches; being nocturnal; shedding the tail and not regenerating it; most wild adults lacking a tail;
  eating fruit, nectar, pollen and insects; three color morphs in the wild (patternless, white-fringed,
  tiger); distribution:
  [Crested gecko — Wikipedia](https://en.wikipedia.org/wiki/Crested_gecko) (an encyclopedia; the primary
  sources it lists were not read)
- Licking the eyes with the tongue periodically to keep them clean and moist; jumping short distances from
  branch to branch and holding on to branches with the adhesive pads of the feet and the adhesive,
  prehensile tail; setae at the tail tip; the tail not growing back; a relatively large, triangular head;
  the crest above the eyes and along either side of the back; body colors (light tan, peach, reddish brown)
  and the three color morphs in the wild:
  Brusso, K. (2013) "_Rhacodactylus ciliatus_".
  [Animal Diversity Web](https://animaldiversity.org/accounts/Rhacodactylus_ciliatus/) (a species account
  from a university museum; listed under the former genus name)
- The adhesive pad at the tip of the tail developing in the same way as the toe pads and being able, in
  theory, to hold up to five times the animal's own mass; the tail being prehensile; the tail not
  regenerating after autotomy:
  Griffing, A. H., Sanger, T. J., Epperlein, L., Bauer, A. M., Cobos, A., Higham, T. E., Naylor, E., Gamble,
  T. (2021) "And thereby hangs a tail: morphology, developmental patterns and biomechanics of the adhesive
  tails of crested geckos (_Correlophus ciliatus_)." _Proceedings of the Royal Society B_ 288(1953), 20210650. [doi:10.1098/rspb.2021.0650](https://doi.org/10.1098/rspb.2021.0650) (bibliographic details
  checked against Crossref. The abstract and the discussion were read at
  [PMC8206695](https://pmc.ncbi.nlm.nih.gov/articles/PMC8206695/); the article says nothing about jumping.
  The publisher's page and the PMC page refuse plain automated fetching (403 / a browser check))
- Jumping in its natural habitat (a personal communication cited there); landing on a smooth vertical surface
  and holding on by the adhesive system; full extension of the hind limbs at take-off, after which the
  forelimbs are brought forward; no change of the body's orientation in the air in response to the landing
  surface; the snout (67 %) or a forelimb (33 %) touching a vertical surface first, with the head at
  35.0 ± 3.6°; the body bending most on the vertical surface:
  Higham, T. E., Hofmann, M. N. S., Modert, M., Thielen, M., Speck, T. (2021) "Jumping with adhesion: landing
  surface incline alters impact force and body kinematics in crested geckos." _Scientific Reports_ 11, 23043.
  [doi:10.1038/s41598-021-02033-4](https://doi.org/10.1038/s41598-021-02033-4) (the text was read in Europe
  PMC, PMC8630229, up to the results on landing velocity. Four males jumped from a **horizontal** platform)
- The genus name _Correlophus_ (formerly _Rhacodactylus_): Bauer, A. M., Jackman, T. R., Sadlier, R. A.,
  Whitaker, A. H. (2012) "Revision of the giant geckos of New Caledonia (Reptilia: Diplodactylidae:
  _Rhacodactylus_)." _Zootaxa_ 3404(1), 1–52.
  [doi:10.11646/zootaxa.3404.1.1](https://doi.org/10.11646/zootaxa.3404.1.1) (bibliographic details checked
  against Crossref. The full text was not read; Wikipedia cites this paper for the genus)
- The standard Japanese name (オウカンミカドヤモリ), the Japanese family name (イシヤモリ科), the distribution, the
  spiny scales from above the eyes down the back, and a shed tail not regrowing into a long tail:
  [オウカンミカドヤモリ — Wikipedia](https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%A6%E3%82%AB%E3%83%B3%E3%83%9F%E3%82%AB%E3%83%89%E3%83%A4%E3%83%A2%E3%83%AA)
  (the Japanese-language Wikipedia article on this species)
- Morphs (Patternless has no pattern and one solid color; Tiger has thin stripes that wrap over the back from
  one side to the other; Flame has a light head and back, with the sides and limbs patternless or nearly so;
  Harlequin is a Flame with extensive pattern on the sides and limbs; pinstriping is a row of raised scales
  down each side of the back, preferably highlighted in white or cream; Dalmatian is spots):
  Schroeder, S. (2012)
  [An Introduction to Crested Gecko Morphs — Gecko Time](https://geckotime.com/an-introduction-to-crested-gecko-morphs/)
  (an explainer for keepers)
- Flame having very little pattern on the sides and Harlequin having pattern on the body and the legs; the
  pinstripe being the lines on each side of the back; Dalmatian spots being black, red or greenish:
  Smith, M. (2023)
  [Crested Gecko Guide to Morphs, Colors, and Traits — Zen Habitats](https://zenhabitats.com/blogs/reptile-care-sheets-resources/crested-gecko-guide-to-morphs-colors-and-traits)
  (an explainer from a maker of keeping equipment; the details of the genetics were not checked)

What could not be confirmed:

- **Lapping up fruit or nectar with the tongue** (a behavior that was a candidate, "licking fruit"). The
  sources above say that fruit and nectar are part of the diet, but no source describing an observation of
  feeding by lapping was found. It is therefore not included as a behavior.
- **Resting upright on a trunk with the head up**, and **jumping from one trunk to another**. The sources say
  that it lives in trees, jumps between branches and can land on a vertical surface; none describes this
  posture, a take-off from a vertical surface, or how it turns toward the next trunk. The pose was chosen by the project's owner from drawn
  alternatives.
- No measurement of how often the eyes are licked was found. Licking the eyes rests on the two explainers
  above (Wikipedia and the Animal Diversity Web).
- The **order** in which the tail tip leaves the trunk before the leap and hooks around the next one after the
  landing is not in the sources. It is a stylization that joins holding on with the tail (sourced) and
  jumping (sourced) into one motion.
- The definitions of the trade names "Normal" and "Buckskin" were not checked. The default morph is the
  "patternless" form found in the sources.
- The ground colors given to each morph (orange for Flame, dark reddish brown for Harlequin, and so on) are
  not definitions from the sources; the sources say the morphs occur on many ground colors. They were chosen
  so that the six morphs can be told apart.
