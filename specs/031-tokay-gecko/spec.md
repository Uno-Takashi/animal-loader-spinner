# Feature Specification: Tokay gecko spinner

**Feature Branch**: `031-tokay-gecko` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Tokay gecko / トッケイヤモリ                                                                                                                                                           |
| Scientific name              | _Gekko gecko_                                                                                                                                                                          |
| Classification               | Squamata, Gekkonidae                                                                                                                                                                   |
| Distribution                 | Northeastern India, Nepal and Bangladesh through Southeast Asia to the Philippines and Indonesia. Lives on trees, rock faces and the walls and ceilings of houses                      |
| Why chosen                   | One of the largest geckos and a long-standing species in the Japanese pet trade, known for its vivid colors, its loud call (the origin of its name) and its readiness to gape and bite |

What makes this species distinctive (what the motion and the shape take in):

- **Gapes as a threat**: when it is threatened or alarmed it opens its mouth wide toward the intruder in a
  defensive posture and barks. Both sexes do this. If it is cornered it bites hard and holds on.
- **Calls its own name**: in the breeding season a male calls to defend his territory and attract females.
  The call starts with a soft cackle (a rattle) and continues with several loud two-note cries ("to-kay",
  "geck-o"). The English and Japanese names and the scientific name all come from this call.
- **Walks on walls**: the wide toes carry adhesive pads (lamellae covered with fine hairs, setae) that hold
  its whole weight on a vertical surface. It lives on tree trunks, walls and ceilings.
- **Does not blink**: like the other geckos outside the family Eublepharidae it has no movable eyelids; the
  eye is covered by a fused, transparent scale. The eyes are large and the pupils are vertical slits (it is
  nocturnal).
- **Large, stocky and vivid**: a thick cylindrical body, a large head set apart from the neck with strong
  jaws, and a blue-gray skin covered with orange to red spots. Adults reach 25–30 cm (large males up to about
  40 cm), two to three times the length of the Japanese gecko.

Do not confuse it with the Japanese gecko ([007](../007-japanese-gecko/spec.md)), which belongs to the same
genus: the Japanese gecko is small, slender and a plain gray-brown, and it is drawn from the back, walking in
a circle. The tokay gecko is drawn from the side, stocky and large-headed, blue-gray with orange spots, and
its signature is the gape.

## Behavior options (`behavior`)

| ID          | Name        | Description                                                                                                                                                                                                                                                           | Default |
| ----------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `gape`      | Threat gape | Standing its ground, it raises the front of its body, opens its mouth wide and holds it open, barks twice (the jaws snap a little wider and the head jerks forward), then closes the mouth. It does not walk                                                          | ✔       |
| `wall-walk` | Wall walk   | Clinging to a vertical wall with its head up, it climbs with diagonal limbs stepping together. The marks on the wall slide past downward. The mouth stays closed                                                                                                      |         |
| `call`      | Call        | The male's advertisement call: the throat and the jaws quiver quickly for the soft cackle, then the throat pulses twice for each of four loud two-note "to-kay" cries. The mouth opens only slightly, and small sound marks appear above the snout with each loud cry |         |

It does not blink in any behavior (it has no eyelids).

The threat gape and the call are different signals (defense against an intruder / advertisement to other
tokay geckos), so they are separate behaviors and are not mixed.

## Morph options (`morph`)

Tokay geckos are bred in captivity and several color morphs are sold under trade names. The names are
informal: breeders use them inconsistently, the inheritance of most of them has not been proven (one keeper
source calls the patternless trait a simple recessive; the others are unproven), and several breeders suspect
that Granite, Calico, Pied and Leucistic animals are stages of one progressive change in pigment. The three
trade morphs below were chosen because each name is used by both keeper sources in the Sources section and
animals of that appearance are described by at least one of them. **"Leucistic" is a trade name, not a genetic
claim**: white, black-eyed tokay geckos are sold and kept under that name, but one of the two sources states
that there is no true leucistic morph in this species and that the label is applied to imported white animals.
Only the colors and the pattern differ; the shape and the motion are the same.

| ID            | Name                      | Appearance                                                                             | Default |
| ------------- | ------------------------- | -------------------------------------------------------------------------------------- | ------- |
| `normal`      | Normal (wild type)        | Orange-red spots on a blue-gray ground. Yellowish eyes with a dark vertical slit pupil | ✔       |
| `powder-blue` | Powder Blue (patternless) | A pale powder blue all over, with none of the orange spots                             |         |
| `granite`     | Granite                   | Near-black spots on a gray ground. No orange                                           |         |
| `leucistic`   | Leucistic                 | White all over (drawn as an off-white), almost no spots, and solid black eyes          |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a tokay gecko by its wide gape (Priority: P1)

A person looking at the spinner sees a stocky, large-headed gecko from the side. It raises its front, opens
its mouth wide, holds it open, barks twice and closes it again. The motion repeats without a break and conveys
that something is loading.

**Why this priority**: The open-mouthed threat is the behavior keepers and field observers associate with this
species first, and it is what tells it apart from the other geckos in the library.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the mouth opens wide, stays open for
more than half of the cycle, snaps wider twice, closes, and that the pose does not jump at the seam of the
cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the upper and lower jaws swing apart
   around the corner of the mouth and the inside of the mouth becomes visible.
2. **Given** a spinner on screen, **When** the middle of the cycle is watched, **Then** the jaws snap a little
   wider and the head jerks forward twice (the barks) while the mouth stays open.
3. **Given** a spinner on screen, **When** it is watched for any length of time, **Then** the eye never closes.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the mouth is closed at the
   seam and nothing jumps.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a blue-gray body and orange spots; in mono it is drawn as a single-color silhouette
with the spots, the eye and the inside of the mouth cut out. In both, the outline (large head, stocky body,
fanned toes) identifies it as a tokay gecko.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the opening mouth are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is blue-gray, the spots are orange and
   the inside of the open mouth is pink.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the open mouth reads as a wedge cut out of the head.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (threat gape / wall walk / call) and a morph (Normal, Powder Blue, Granite,
Leucistic). With nothing specified, it is the Normal morph doing the threat gape.

**Why this priority**: The behavior options let the spinner be matched to the situation. Keepers want to pick
the morph closest to their own animal.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "wall walk" behavior, **When** one cycle is watched, **Then** the gecko is
   upright with its head at the top, the diagonal limbs step together, the marks on the wall slide downward,
   and the mouth stays closed.
2. **Given** a spinner with the "call" behavior, **When** one cycle is watched, **Then** the throat and the
   jaws quiver quickly first, then the throat pulses in four pairs, with sound marks appearing at each pair,
   and the mouth never opens wide.
3. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
4. **Given** a spinner with the "Powder Blue" or the "Leucistic" morph, **When** it is viewed, **Then** there
   are no spots (in mono too, no spots are cut out).

---

### Edge Cases

- At small sizes (around 16 pixels) the spots, the toes and the pupil may blur together. The silhouette of a
  stocky lizard with a large head, and the opening of the mouth, must remain.
- With reduced motion (prefers-reduced-motion), it stops with the mouth closed, the throat flat and no sound
  marks, in every behavior. In the "wall walk" behavior it stops upright on the wall.
- Even with a higher speed multiplier the sound marks must not flash: they fade in and out, and appear at
  most four times per cycle.
- The "Leucistic" morph is close to white. It is drawn in an off-white so that its outline does not disappear
  on a white background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the tokay gecko as seen directly from the side (head to the right). In the
  "wall walk" behavior the same figure MUST be shown clinging to a vertical wall with its head at the top.
- **FR-002**: The body MUST be thick and cylindrical, and the head MUST be large and deeper than the neck (in
  the drawing, the head is at least a third of the length from the snout to the hips). The tail MUST be thick
  at the base, thinner than the trunk, and taper to a point.
- **FR-003**: The toes of all four limbs MUST be drawn wide and spread like a fan (adhesive toe pads).
- **FR-004**: The eye MUST be large, with a vertical slit pupil. Eyelids MUST NOT be drawn, and it MUST NOT
  blink in any behavior (it has no eyelids).
- **FR-005**: In the "threat gape" behavior, the jaws MUST open wide around the corner of the mouth, stay open
  for more than half of the cycle, and close again before the end of the cycle (signature behavior). The
  inside of the mouth MUST be visible only while the mouth is open; while it is closed, only a thin lip line
  between the jaws is shown.
- **FR-006**: In the "threat gape" behavior, while the mouth is open, the jaws MUST snap wider and the head
  MUST jerk forward twice (the barks). The front of the body MUST be raised while the mouth is open. It MUST
  NOT walk.
- **FR-007**: In the "wall walk" behavior, the diagonal limbs (near fore and far hind, far fore and near hind)
  MUST each move together, and the two pairs MUST move alternately. The marks on the wall MUST slide toward
  the tail (downward on screen). The mouth MUST stay closed.
- **FR-008**: The fore and hind limbs on the same side MUST NOT move together (that is not how geckos walk).
- **FR-009**: In the "call" behavior, one cycle MUST contain one soft cackle (three quick, small quivers of
  the throat and the jaws) followed by four loud two-note cries (two larger throat pulses each). The mouth
  MUST open only slightly at each loud cry (a quarter of the gape), and the sound marks MUST appear only at
  the loud cries.
- **FR-010**: The two signals MUST NOT be mixed: in the "call" behavior the mouth MUST NOT open wide and the
  front of the body MUST NOT be raised; in the "threat gape" and the "wall walk" behaviors the throat MUST NOT
  pulse and the sound marks MUST NOT appear.
- **FR-011**: The following MUST NOT be drawn: eyelids or blinking (FR-004); slender toes without pads (a
  feature of the leopard gecko); sucker-like toe tips with a round disc on the end of a stalk (adhesive toe
  pads are not suction cups); a tongue shot out at prey (that is what chameleons do); a tail as thick as the
  trunk (a feature of the leopard gecko); an inflated vocal sac like a frog's (the throat only swells
  slightly under the jaw); a mouth left open in the rest pose; an intruder, prey or another gecko.
- **FR-012**: The color default (Normal) MUST be drawn with orange spots on a blue-gray ground. A dull
  gray-brown (the color of the Japanese gecko) MUST NOT be used for the body.
- **FR-013**: Mono MUST fill the body with a single color and draw the spots, the eye and the inside of the
  mouth in the paper (cut-out) color. The pupil MUST be drawn in the ink color inside the eye.
- **FR-014**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-015**: The "Powder Blue" and the "Leucistic" morphs MUST NOT draw the spots (in mono too, the spots
  MUST NOT be cut out).
- **FR-016**: The "Granite" morph MUST draw near-black spots on a gray ground and MUST NOT use orange.
- **FR-017**: The "Leucistic" morph MUST draw the eye solid dark (no lighter iris), and MUST NOT use pure
  white for the body.
- **FR-018**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.

### Key Entities

- **Tokay gecko spinner**: one of the "spinners" of the spinner core. Its species ID is `tokay-gecko`.
- **Palette**: body (blue-gray), spots (orange), eye (yellowish), pupil (dark; also the ear opening), inside
  of the mouth (pink; also the lip line), wall marks (a neutral gray; only in the "wall walk" behavior).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one opening of the mouth, two barks and one closing,
  and the mouth is open for more than half of the cycle.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no eyelids and no blinking motion.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 4 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.

## Assumptions

- The default palette is based on the widely traded red-spotted form (orange to red spots on a blue-gray
  ground). The pale blue flecks between the spots, the bands of the tail and the black-spotted form (now
  usually treated as the separate taxon _Gekko reevesii_) are not drawn.
- Tokay geckos can lighten and darken their skin with mood, temperature and time of day. The spinner draws one
  representative color per morph and does not change color.
- The sexes are not distinguished in the drawing. The advertisement call is a male behavior; the threat gape
  is shown by both sexes.
- The number of barks (two), the number of loud cries (four) and their timing are a stylization for the
  design. Real calls contain a varying number of cackles and cries.
- Which parts of the body visibly move during a call could not be confirmed in a written source. The throat
  pulse and the slight opening of the mouth are a stylization.
- The sound marks (three short lines above the snout) are a graphic sign for the sound, not a body part. They
  are drawn only in the "call" behavior.
- A keeper source says that an albino tokay's mouth "should be entirely pink, with no black", which implies
  dark pigment inside the mouth of normal animals. Where that pigment lies could not be confirmed, so the
  inside of the mouth is drawn in a single pink.
- The wall is drawn only as a row of marks next to the feet, and only in the "wall walk" behavior. In the
  other behaviors the surface it stands on is not drawn.
- Three trade morphs were chosen. Calico, Pied, Blue-headed Green, Super Red, Candy Dot and the albino strains
  are out of scope. The colors are representative colors for the design, not a reproduction of individual
  variation.
- The white animals sold as "Leucistic" are described with yellow patches, or with a few black spots and purple
  feet. The spinner draws them plain off-white with black eyes and omits the patches, the spots and the foot
  color.

## Sources

- Size (25–30 cm on average, some to about 40 cm), a cylindrical, somewhat flattened body, a large head and
  muscular jaws, blue-gray skin with red or orange spots, vertical pupils, foot pads that support its whole
  weight on vertical surfaces, the male's call and the origin of the name, being aggressive and territorial
  with a strong bite, and "when threatened or alarmed, tokay geckos usually 'bark' while opening their mouth
  in a defensive posture"; distribution:
  [Tokay gecko — Wikipedia](https://en.wikipedia.org/wiki/Tokay_gecko)
- "The aggressive display of the Tokay gecko includes mouth gaping and aggressive barks produced by all
  individuals"; "during the mating season, male geckos vocalize to defend their territory and attract
  females"; being nocturnal:
  [Tokay geckos — Division of Behavioural Ecology, University of Bern](https://www.behav.iee.unibe.ch/research/projects/tokay_geckos/index_eng.html)
  (a research group's project page)
- The warning call "is typically accompanied by an open-mouth gape" that signals a painful bite:
  [National Geographic (2015)](https://www.nationalgeographic.com/animals/article/151024-animal-behavior-lizards-reptiles-geckos-science-anatomy)
  (a news article quoting a herpetologist; read only through a search-result excerpt, the page itself was
  confirmed to open)
- A thick cylindrical body with the head set apart from the neck, visible ear openings, large eyes with
  vertically slit pupils, eyelids that "are fused together and transparent", spots from light yellow to red on
  a bluish or grayish body, lightening and darkening of the skin, a "to-kay" call repeated several times, a
  swift, severe bite when cornered, and living on trees, rock crevices and the walls and ceilings of houses:
  [Tokay gecko — Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/tokay-gecko)
- Having no eyelids, with a transparent scale covering the eye (geckos other than Eublepharidae):
  [Gecko — Wikipedia](https://en.wikipedia.org/wiki/Gecko)
- The structure of the male's advertisement call (a first phase of rattles followed by loud two-note
  syllables): Tang, Y.-Z., Zhuang, L.-Z. & Wang, Z.-W. (2001) "Advertisement Calls and Their Relation to
  Reproductive Cycles in _Gekko gecko_ (Reptilia, Lacertilia)." _Copeia_ 2001(1), 248–253.
  [doi:10.1643/0045-8511(2001)001\[0248:ACATRT\]2.0.CO;2](<https://doi.org/10.1643/0045-8511(2001)001[0248:ACATRT]2.0.CO;2>)
  (bibliographic details confirmed with Crossref. The full text was not read; the description of the two
  phases comes from a search-result excerpt), and Brumm, H. & Zollinger, S. A. (2017) "Vocal plasticity in a
  reptile." _Proceedings of the Royal Society B_ 284(1855), 20170451.
  [doi:10.1098/rspb.2017.0451](https://doi.org/10.1098/rspb.2017.0451) (bibliographic details confirmed with
  Crossref. The subject is the tokay gecko; "one or several soft cackles followed by several loud GECK-O
  syllables" was read from a search-result excerpt of the authors' manuscript, not from the full text. The
  publisher's site refuses automated fetching (403))
- A description of a typical call series for listeners (one or two cackling phrases, then several two-note
  "to-kay" phrases): [Tokay Gecko — Wild Ambience](https://wildambience.com/wildlife-sounds/tokay-gecko/)
  (a field recordist's page; read through a search-result excerpt, the page itself was confirmed to open)
- Adhesion by the fine hairs (setae) of the toe pads, measured on the tokay gecko: Autumn, K. et al. (2000)
  "Adhesive force of a single gecko foot-hair." _Nature_ 405, 681–685.
  [doi:10.1038/35015073](https://doi.org/10.1038/35015073) (bibliographic details confirmed with Crossref.
  The full text was not read. The `doi.org` link answered 503 to an automated request at the time of writing)
- The tokay gecko climbing vertical surfaces: Wang, W. et al. (2020) "Kinematics of gecko climbing: the
  lateral undulation pattern." _Zoology_ 140, 125768.
  [doi:10.1016/j.zool.2020.125768](https://doi.org/10.1016/j.zool.2020.125768) (bibliographic details
  confirmed with Crossref. The full text was not read)
- Diagonal limbs stepping together (a trot) when geckos climb: Autumn, K. et al. (2006) "Dynamics of geckos
  running vertically." _Journal of Experimental Biology_ 209(2), 260–272.
  [doi:10.1242/jeb.01980](https://doi.org/10.1242/jeb.01980) (cited in the Japanese gecko spec, where the
  bibliographic details were checked against Crossref. The subject is _Hemidactylus garnotii_.
  **No primary literature confirming the gait in the tokay gecko was read**)
- Morphs ("Patternless Powder Blue", listed by name only; "Granite, gray with black spots"; "Leucistic, white
  with yellow patches and black eyes"; "Calico/Leucistic, white with black eyes and little or no solid black
  spots, purple feet"; the names being unstable and the animals changing color "with mood, season,
  temperature, day/night cycle and breeding"):
  [Three to Get Ready: Tokay (_Gekko gecko_) — Gecko Time](https://geckotime.com/three-to-get-ready-tokay-gekko-gecko/)
  (interviews with three breeders), and (Patternless "characterized by the absence of any of the typical red
  patterning", with powder blue as one of its three forms and described as a simple recessive;
  "Granite/Pied/Lucy" as a progressive color change; "there is no true leucistic morph for tokays. The name
  leucistic tokay is just a sales gimmick used on imported white tokays"; the albino's mouth being "entirely
  pink, with no black"):
  [Keeping and Breeding the Tokay Gecko — Reptiles Magazine](https://reptilesmagazine.com/keeping-and-breeding-the-tokay-gecko/)
  (both are explainers for keepers. **Except for the patternless trait, the inheritance of these morphs is not
  established, and the two sources disagree about Leucistic**: the breeders interviewed by Gecko Time list and
  keep white, black-eyed animals under that name, while Reptiles Magazine denies that a true leucistic morph
  exists. The appearance of Granite is described only by Gecko Time, and that of Powder Blue only by Reptiles
  Magazine. A MorphMarket community thread that lists the traits refused automated fetching (403) and was not
  read)

Not confirmed:

- **The barks during the gape are drawn as the jaws snapping wider and the head jerking forward.** The sources
  say that it barks with its mouth open; how the head moves at each bark was not confirmed.
- **The front of the body being raised during the gape** is an interpretation of the sources' "defensive
  posture"; no written description of the posture itself was found.
- **The movement of the throat and the mouth during the advertisement call** was not confirmed in a written
  source (see Assumptions).
- **The color of the inside of the mouth** was not confirmed beyond the keeper article quoted above.
