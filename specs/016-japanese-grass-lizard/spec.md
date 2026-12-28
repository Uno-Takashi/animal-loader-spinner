# Feature Specification: Japanese grass lizard spinner

**Feature Branch**: `016-japanese-grass-lizard` (the spec directory name; the git branch is
`feature/016-japanese-grass-lizard`)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Japanese grass lizard / ニホンカナヘビ                                                                                                                                                                |
| Scientific name              | _Takydromus tachydromoides_                                                                                                                                                                           |
| Classification               | Squamata, Lacertidae                                                                                                                                                                                  |
| Distribution                 | Endemic to Japan: Hokkaido, Honshu, Shikoku, Kyushu and nearby islands (Tsushima, Sado, Yakushima, the Tokara Islands and others). Grassland, thickets and gardens from the lowlands to low mountains |
| Why chosen                   | One of the two lizards most often seen in Japanese gardens and fields (with the Japanese skink), and a lizard many children in Japan have caught and kept                                             |

What makes this species distinctive (what the motion and the shape take in):

- **A very long tail**: the tail takes up two thirds or more of the total length (total length 16–27 cm). It
  is thin and tapers to a fine tip.
- **Rough, keeled scales**: the scales have no gloss and look rough and dry. Each large scale on the back
  carries one strong keel, and the keels line up into ridges that run along the back (usually six).
- **A dark band through the eye**: the back is gray-brown to brown. On each side a dark brown band starts
  above the nostril, crosses the eye and the ear and runs to the base of the tail.
- **Basks in the sun**: it is often seen keeping still in a sunny spot to regulate its body temperature.
  While basking it presses its body thin and spreads it wide to enlarge the area facing the sun.
- **Dashes through the grass and freezes**: it lives in grass and thickets. Startled, it dashes into the
  plants, then soon keeps still again and watches. In grass lizards (the genus _Takydromus_) the long tail
  helps them hold on and move in grass and keep their balance.
- **Flicks its tongue**: in its predatory sequence it turns its head toward the prey, approaches it and
  flicks its tongue before it bites.

Do not confuse it with the Japanese skink (ニホントカゲ, _Plestiodon japonicus_): the skink's scales are glossy
and smooth, its tail is about as long as its body or a little longer, and its young are black with light
stripes and a bright blue tail. The grass lizard is matte, rough, brown, and its tail is about twice its
body length.

## Behavior options (`behavior`)

| ID             | Name         | Description                                                                                                                                                                      | Default |
| -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `dash`         | Dash         | Dashes half way round the circle, freezes and watches, then dashes the other half. While it runs, the diagonal limbs step together and the long tail trails and swings behind it | ✔       |
| `bask`         | Bask         | Keeps still in the sun. It presses the body flat and spreads it wide, turns its limbs outward (the forelimbs first), breathes slowly, then lets the body relax again             |         |
| `tongue-flick` | Tongue flick | Stays in place, turns its head to one side and flicks its tongue twice, then does the same to the other side                                                                     |         |

## Morph options (`morph`)

The Japanese grass lizard is a wild species, and no morphs fixed as breeds are traded. Only the one wild type
can be chosen.

| ID       | Name               | Appearance                                                                                                                           | Default |
| -------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `normal` | Normal (wild type) | Matte brown back with rows of slightly darker keels. A dark brown band on each side, from the snout through the eye to the tail base | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a Japanese grass lizard darting through the grass (Priority: P1)

A person looking at the spinner sees a slender brown lizard from directly above, its very long tail curving
round in a circle. It dashes half way round the circle, freezes and watches, then dashes the other half,
again and again.

**Why this priority**: Dashing and freezing is how this lizard moves through the grass, it is seen to move at
every size, and the long tail that trails behind it is the feature that tells it apart from the Japanese skink.
Basking was the default at first; at the size of the gallery the lizard looked as if it did not move.

**Independent Test**: Show the spinner, watch one cycle, and confirm that it goes once round the circle in two
dashes with a pause after each, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** it goes once round the circle in two
   dashes with a pause after each, head first.
2. **Given** a spinner on screen, **When** it is running, **Then** the diagonal limbs (right fore and left hind,
   left fore and right hind) step together, and the tail swings behind it; **When** it has stopped, **Then** the
   limbs are still.
3. **Given** a spinner on screen, **When** the tail is looked at, **Then** the tail is longer than the head and
   body together (two thirds or more of the total length) and tapers to a fine tip.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a matte brown back, darker keel rows and a dark brown band along each side. In mono
it is drawn as a single-color silhouette with the keel rows and the eyes cut out (the side bands merge into
the silhouette). In both, the outline
(a pointed head, slender limbs, a very long thin tail) identifies it.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is brown, the side bands are dark
   brown, the keel rows are a slightly darker brown and the eyes are dark.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the motion can be seen.

---

### User Story 3 - Choose a behavior (Priority: P3)

A developer chooses a behavior (Dash / Bask / Tongue flick). With nothing specified, it is "Dash" in Normal.
There is only the one wild-type morph, and it is accepted through the same option (`morph`) as for the other
species.

**Why this priority**: The behavior options suit different situations (quiet motion in place / motion that
goes round the circle). The morph option is kept so that it can be used in the same way as the other species.

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the look (shape and
colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "Bask" behavior, **When** one cycle is watched, **Then** the body becomes much
   wider (pressed flat) and the limbs turn outward, first the forelimbs, then the hind limbs; it stays flat for
   two slow breaths, and then the body and the limbs return.
2. **Given** a spinner with the "Bask" behavior at 120 pixels, **When** it is watched, **Then** it is seen to
   move, calmly, and it stays in the same place.
3. **Given** a spinner with the "Tongue flick" behavior, **When** one cycle is watched, **Then** the head turns
   to one side and the tongue comes out and goes back in twice, then the same happens on the other side. It
   does not move from its spot and does not step.
4. **Given** a spinner with the "Dash" or "Bask" behavior, **When** it is viewed, **Then** the tongue is not
   visible.
5. **Given** a spinner with no morph specified, or with "Normal" specified, **When** it is viewed, **Then** it
   has the appearance in the table above.

---

### Edge Cases

- At small sizes (around 16 pixels) the keels, the bands, the toes and the tip of the tail may be lost. What
  must remain is the silhouette of a lizard with a pointed head, spread limbs and a tail curving round a
  circle, and the motion.
- With reduced motion (prefers-reduced-motion), it stops in the same rest pose in every behavior: body not
  flattened, limbs in their normal place, tongue in.
- In the "Dash" behavior the lizard goes round the center of the frame. Nothing is drawn at the center itself.
- Even with a higher speed multiplier, the tongue must not look as if it stays out (it is out for less than a
  third of the cycle).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the Japanese grass lizard as seen from directly above, with its body and
  tail lying along a circle and its head at the leading end.
- **FR-002**: The tail MUST take up two thirds or more of the total length, MUST be thin (clearly narrower
  than the torso at its base) and MUST taper to a fine tip.
- **FR-003**: The head MUST be pointed at the snout and wider than the neck, with an eye on each side.
- **FR-004**: The back MUST show rows of keels running along the body (the keeled scales). The body MUST be
  drawn matte: no gloss, highlights or shine.
- **FR-005**: A dark band MUST run along each side, from the snout through the eye to the base of the tail.
- **FR-006**: The limbs MUST be slender, with thin toes. The toe tips MUST NOT widen into pads.
- **FR-007**: In the "Bask" behavior, the body MUST become wider (pressed flat) and the limbs MUST turn outward,
  the forelimbs before the hind limbs, then hold with two slow breaths, then return, once per cycle. It MUST be
  seen to move at 120 pixels: at its widest the body MUST be at least 1.5 times as wide as at rest, every foot
  MUST move by at least 4 % of the frame, and in every second of the cycle a foot or a side of the body MUST
  move by at least 1 % of the frame. The limbs MUST stay on the body. The lizard MUST NOT move from its spot,
  turn its head, step, or show its tongue.
- **FR-008**: In the "Dash" behavior (the default), the lizard MUST go once round the circle per cycle, head
  first, in two dashes with a pause after each. While dashing, the diagonal limbs MUST step together (the
  two pairs alternating) and the tail MUST swing behind it. While paused, the limbs MUST NOT step. The
  tongue MUST NOT come out.
- **FR-009**: In the "Tongue flick" behavior, the head MUST turn to one side and the tongue MUST come out and
  go back in twice, then the same MUST happen on the other side, per cycle. The tongue MUST NOT stay out. The
  lizard MUST NOT move from its spot or step.
- **FR-010**: The following MUST NOT be drawn: gloss, highlights or a smooth, shiny look (the Japanese
  skink); a blue tail, or light stripes on a black body (the young Japanese skink); a tail about as thick as
  the torso or about as long as the body; adhesive toe pads (fan-shaped toe tips); crests, frills, a dewlap or
  spines; prey, grass, the sun or the ground; the tongue used to catch prey (lizards of this family seize prey
  with the jaws); a broken or regrown tail.
- **FR-011**: The color default (Normal) MUST be drawn with a brown body, dark brown side bands, slightly
  darker keels and dark eyes. Green or other vivid colors MUST NOT be used for the body.
- **FR-012**: Mono MUST fill the body and the side bands with a single color (the bands run close to the
  outline; cut out, they would read as a second outline) and draw the keels and the eyes in the paper
  (cut-out) color.
- **FR-013**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-014**: There MUST be only the one wild-type morph (`normal`). Breeds that do not exist MUST NOT be
  added. When adding one, confirm that it exists and write it into the spec.

### Key Entities

- **Japanese grass lizard spinner**: one of the "spinners" of the spinner core. Its species ID is
  `japanese-grass-lizard`.
- **Palette**: body (brown), side bands (dark brown), keels (slightly darker brown), eyes (dark), tongue (pink;
  only in the "Tongue flick" behavior).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In the "Dash" behavior, one cycle contains two dashes and two pauses, and one lap of the circle.
- **SC-002**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-003**: The artwork contains no gloss or highlight, no adhesive toe pads, no crest, frill or dewlap, no
  prey and no ground.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Each of the three behaviors can be displayed; changing the behavior changes the motion, and the
  behaviors can be told apart in a still picture (a different place on the circle with the limbs mid-step /
  wide flat body with spread limbs / the head turned with the tongue out).
- **SC-007**: At 120 pixels the "Bask" behavior is seen to move without looking for it, and does not look still
  for longer than a second.

## Assumptions

- Lying along a circle and dashing round it is a stylization for a spinner; the lizard has no habit of
  circling. Bending the body and the tail along the circle is a stylization too.
- Flattening and then relaxing again in every cycle is a stylization (a basking lizard flattens and then
  keeps still). How wide the body becomes, the speed of the flattening, and the rate and the depth of the
  breathing are not a reproduction of the real thing. The turning of the limbs, one pair after the other, is a
  stylization too: the source describes the body only.
- The stride, the speed of the dash and the length of the pauses are a stylization. Grass is not drawn.
- The frequency of the tongue flicks and turning the head to both sides are a stylization. The tongue is
  drawn as a simple short stroke; its color and the shape of its tip were not confirmed in this species.
- The tail is drawn thicker than in life and its tip blunter, and the torso a little wider than in life, so
  that they stay visible at small sizes. The tail still tapers along its whole length.
- The six keel rows of the back are simplified to fewer rows. The yellowish-white band and the second dark
  band lower on the side cannot be seen from directly above and are not drawn.
- The juvenile coloring (dark brown all over, with no bands), the differences between the sexes, the mating
  bite, tail autotomy, the tail vibration shown to snake predators and hibernation are out of scope.
- The colors are representative colors for the design, not a reproduction of individual variation.

## Sources

- Total length (18–25 cm), the tail taking up two thirds or more of the total length; scales with no gloss
  that look rough and dry; large dorsal scales each with one strong keel, forming usually six ridges along the
  back; a gray-brown to brown back; the dark brown band from above the nostril across the eye and the ear to
  the tail base, and a second band below it with a yellowish-white band between; juveniles dark brown with no
  bands; grassland and thickets; keeping still in sunny spots to regulate body temperature; hiding in plants
  when startled and soon keeping still again to watch; escaping into thickets where the Japanese skink hides
  under stones; tail autotomy:
  [ニホンカナヘビ — Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%82%AB%E3%83%8A%E3%83%98%E3%83%93)
  (the Japanese-language Wikipedia article on this species)
- Total length 16–27 cm, the tail taking up two thirds of the whole and being relatively longer than the
  Japanese skink's; gray-brown or brown back; often seen sunning itself on fine days:
  [生きもの図鑑 ニホンカナヘビ — Honda](https://www.honda.co.jp/outdoor/knowledge/adventure/picture-book/nihonkanahebi/)
  (a wildlife guide for a general audience)
- Distribution (endemic to Japan) and the English name:
  [_Takydromus tachydromoides_ — The Reptile Database](https://reptile-database.reptarium.cz/species?genus=Takydromus&species=tachydromoides)
- Pressing the body thin and spreading it wide while basking to enlarge the surface area: 星野一三雄
  "[カナヘビの飼い方（後編）](https://allabout.co.jp/gm/gc/69765/)" (All About; a keeper's guide: it makes its body
  as thin and as wide as it can).
  **Not confirmed in the primary literature for this species**
- The predatory sequence of this species (orienting: turning the head quickly toward the prey; approach;
  tongue-flick; catch: biting the prey), and that tongue-flicks do not always come before a catch: Fukudome,
  M. & Yamawaki, Y. (2016) "Behavioural interactions between the lizard _Takydromus tachydromoides_ and the
  praying mantis _Tenodera aridifolia_ suggest reciprocal predation between them." _Journal of Ethology_
  34(3), 231–241. [doi:10.1007/s10164-016-0468-6](https://doi.org/10.1007/s10164-016-0468-6) (bibliographic
  details confirmed with Crossref; the text was read at
  [PMC5080302](https://pmc.ncbi.nlm.nih.gov/articles/PMC5080302/). The publisher's page behind the DOI answers
  503 to a request from outside a browser; the PMC page opens)
- The long tail of grass lizards helping them hold on and move in grass and keep their balance when jumping:
  "[Long tails and short tails](https://www.nmns.edu.tw/en/our-research/featured/Collection-E00227/)"
  (National Museum of Natural Science, Taiwan; an explainer about grass lizards in general).
  **Not confirmed in the primary literature for this species**
- The running performance of this species and its dependence on body temperature: Mochida, K. et al. (2018)
  "Thermal Reaction Norms of Locomotor Performance in Lacertid Lizards of the Genus _Takydromus_." _Current
  Herpetology_ 37(2), 114–123. [doi:10.5358/hsj.37.114](https://doi.org/10.5358/hsj.37.114) (bibliographic
  details confirmed with Crossref. The full text could not be opened outside a browser; cited only for what
  its title says)
- How it differs from the Japanese skink (the skink is glossy and smooth, the grass lizard matte and rough;
  the skink's tail is about as long as its body or a little longer, the grass lizard's often nearly twice its
  body; young skinks are black with a bright blue tail):
  "[トカゲとカナヘビの違いはどこ？代表的な種類も解説！](https://www.bepal.net/archives/583242)" (BE-PAL; an
  article for a general audience)
- Out of scope, recorded for a later behavior: this species vibrates its tail when it meets a snake
  predator: Mori, A. (1990) "Tail vibration of the Japanese grass lizard _Takydromus tachydromoides_ as a
  tactic against a snake predator." _Journal of Ethology_ 8(2), 81–88.
  [doi:10.1007/BF02350278](https://doi.org/10.1007/BF02350278) (bibliographic details confirmed with
  Crossref; the publisher's page answers 503 outside a browser and the text was not read, so the motion is
  not drawn)
- Keeping still (immobility) in this species: Mori, A. (1991) "Spontaneous Immobility of the Japanese
  Lacertid Lizard, _Takydromus tachydromoides_." _Japanese Journal of Herpetology_ 14(1), 1–5.
  [doi:10.5358/hsj1972.14.1_1](https://doi.org/10.5358/hsj1972.14.1_1) (bibliographic details confirmed with
  Crossref; cited only for what its title says)
- Not confirmed: that the diagonal limbs step together when this species runs (assumed from the usual
  walking and running gait of lizards); the color and the tip shape of the tongue; a primary study of basking
  posture in this species; how it holds its limbs and its head while it basks (no text on it was found, so the
  head is kept still).
- Morphs: no source was found for morphs traded as breeds. Only the wild type was adopted.
