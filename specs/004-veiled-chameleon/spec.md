# Feature Specification: Veiled chameleon spinner

**Feature Branch**: `004-veiled-chameleon` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Veiled chameleon / エボシカメレオン                                                                        |
| Scientific name              | _Chamaeleo calyptratus_                                                                                    |
| Classification               | Squamata, Chamaeleonidae                                                                                   |
| Distribution                 | Southwestern Arabian Peninsula (Yemen, Saudi Arabia). Lives in trees                                       |
| Why chosen                   | A chameleon that is commonly traded in Japan. Hardy, and it has the full set of typical chameleon features |

What makes this species distinctive (what the motion and the shape take in):

- **Eyes that look around**: the upper and lower eyelids are joined and wrap the eye, and the pupil shows
  through a small opening. It looks around by rotating only its eyes widely, without moving its body (the left
  and right eyes move independently).
- **Tail that coils**: the tail can coil around a branch and act as a support. It neither drops its tail to
  escape ("autotomy", common in lizards) nor regenerates it.
- **Body that rocks**: on a branch, it moves forward while rocking its body back and forth.
- **Tongue that fires**: it catches prey by firing its sticky tongue in an instant, to a distance of about its
  body length. Firing is fast, powered by elastic force; pulling it back is powered by muscle and is slower.
- **Body color that changes**: it changes its body color by changing the arrangement of crystals inside skin
  cells (iridophores). The main roles are not camouflage against the surroundings but signaling to its own
  species and regulating body temperature. A male brightens the color of its bands before approaching an
  opponent. The loser, or a stressed animal, darkens.
- **Casque**: the head carries a tall crest (the casque). It is the origin of "エボシ" (eboshi, a tall
  traditional cap) in the Japanese name. It is taller in males.
- **Toes that grip a branch**: the toes are split into bundles of 2 and 3 that oppose each other and grip a
  branch.

## Behavior options (`behavior`)

| ID              | Name           | Description                                                                                                                                                                                                      | Default |
| --------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `look-around`   | Look around    | Looks around by rotating only the eye, without moving the head. Loosens the coiled tail and coils it again, and rocks the body back and forth on the branch. The color of the bands changes slightly and returns | ✔       |
| `tongue-strike` | Tongue strike  | Points the eye forward and leans in, fires the tongue in an instant, and slowly pulls it back. The eye does not rotate and the color of the bands does not change                                                |         |
| `display`       | Colour display | As a male does toward an opponent, brightens the color of the bands, flattens the body laterally to look bigger, coils the tail tightly and rocks the body quickly. It does not darken                           |         |

"Colour display" (brightening = the signal of the attacking side) and the body darkening (the signal of the
loser, or of stress) have opposite meanings, so they are not mixed within one behavior. Darkening behaviors
are out of scope for this spec.

## Morph options (`morph`)

As far as could be verified, only one morph is traded in captivity (Translucent). "Pied" and "Piebald" are
traded as other names for the same morph, so they are not made separate morphs. Only the colors and the
pattern differ; the shape and the motion are the same.

| ID            | Name               | Appearance                                                                                                                                                                                                                                   | Default |
| ------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`      | Normal             | A green body with yellow vertical bands (adult male)                                                                                                                                                                                         | ✔       |
| `translucent` | Translucent (Pied) | The body and the bands are the same as Normal. Pinkish patches that have lost their pigment appear from the feet up the lower limbs, on the casque and on the jaw. The color of the patches does not change even when the body color changes |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a chameleon by the motion of its eye and tail (Priority: P1)

A person looking at the spinner sees a veiled chameleon perched side-on on a branch, rolling its eye around to
look about, loosening its coiled tail and coiling it again, and slowly rocking its body back and forth. The
motion of the eye and the spiral of the tail become the "spin" of the spinner.

**Why this priority**: The eye that looks around and the tail that coils are the features that tell a
chameleon apart from other lizards, and they are motions that come across in mono too.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the pupil goes once around inside
the eye, that the tail loosens and coils again, that the body rocks back and forth, and that the head does not
turn along with the motion of the eye.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the pupil goes once around along the
   rim of the eye, stopping several times on the way (looking around).
2. **Given** the eye is moving, **When** the head is watched, **Then** the head does not turn along with the
   motion of the eye.
3. **Given** a spinner on screen, **When** one cycle is watched, **Then** the spiral tail loosens a little and
   coils again.
4. **Given** a spinner on screen, **When** one cycle is watched, **Then** the body slowly rocks back and forth
   on the branch, and the feet keep gripping the branch and do not move.
5. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the eye, the tail and the
   body do not jump at the seam.

---

### User Story 2 - Body color changes in color, and it reads as the same species in mono too (Priority: P2)

In color, it has a green body with yellow vertical bands, and the color of the bands slowly shifts toward
blue-green and returns. In mono it is drawn as a single-color silhouette, with the bands in the paper
(cut-out) color. Even in mono, where the change in body color cannot be seen, the eye, the tail and the
rocking convey the signature behavior.

**Why this priority**: Changing body color is what chameleons are known for, but relying on color alone would
not come across in mono.

**Independent Test**: Check the change in the color of the bands in color. Put mono side by side on a light
and a dark background, and confirm that the outline and the motion of the eye, the tail and the body are
visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** one cycle is watched, **Then** the color of the bands changes
   smoothly and returns to the original. It does not switch abruptly or flash.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   is recognizable on both, and the motion of the eye, the tail and the body can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (look around / tongue strike / colour display) and a morph (Normal,
Translucent). With nothing specified, it is the Normal morph doing "look around".

**Why this priority**: Catching prey by firing the tongue and displaying with body color are, along with the
eye that looks around, the representative behaviors of chameleons. They can be used to match the situation.
Keepers want to pick the morph closest to their own animal.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tongue strike" behavior, **When** one cycle is watched, **Then** it leans in,
   the tongue extends once in an instant, and it is pulled back more slowly than that.
2. **Given** a spinner with the "tongue strike" behavior, **When** the eye, the tail and the bands are
   watched, **Then** the pupil stays pointing forward and does not rotate, the tail stays coiled, and the
   color of the bands does not change.
3. **Given** a spinner with the "colour display" behavior, **When** one cycle is watched, **Then** the bands
   brighten, the torso becomes taller, the tail coils tightly, the body rocks faster than in "look around",
   and it all returns.
4. **Given** a spinner with the "colour display" behavior, **When** the colors are watched, **Then** there is
   no moment at which the body or the bands are darker than their original color. The tongue does not come out
   either.
5. **Given** a mono spinner with the "colour display" behavior, **When** it is viewed, **Then** the color does
   not change, but the height of the torso, the tail and the speed of the rocking show that the motion differs
   from "look around".
6. **Given** a spinner with the "Translucent" morph, **When** it is viewed, **Then** there are pinkish patches
   from the feet up the lower limbs, on the casque and on the jaw, and the colors of the body and the bands,
   the shape and the motion are the same as Normal.
7. **Given** a spinner with the "Normal" morph, **When** it is viewed, **Then** there are no patches that have
   lost their pigment.

---

### Edge Cases

- At small sizes the bands and the toes may blur together. The silhouette of a head with a casque, a coiled
  tail and a branch, and the motion of the tail and the body, must remain.
- With reduced motion (prefers-reduced-motion), in every behavior, it stops in a pose with the tail coiled,
  the eye pointing forward and the tongue inside the mouth. The body color does not change either.
- The change in body color is not depicted as changing to match the background (it does not read the
  background color and match it).
- The tongue must stay inside the frame at every moment (the frame cannot show the full length of the real
  tongue; see Assumptions).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the veiled chameleon perched on a branch, as seen directly from the side
  (head to the left).
- **FR-002**: It MUST draw a tall crest (the casque) on the head, and the body laterally flattened (tall when
  seen from the side).
- **FR-003**: The feet MUST be drawn with the toes split into 2 bundles that grip the branch from above and
  below. The toes MUST NOT be spread out one by one. The feet MUST NOT move from the branch even when the body
  rocks.
- **FR-004**: The tail MUST be drawn as a spiral with the tip coiled inward. A severed or regenerated tail
  MUST NOT be depicted (it does not drop its tail).
- **FR-005**: The eye MUST be drawn as a round eye wrapped in its eyelid with a small pupil inside. In the
  "look around" behavior, the pupil MUST go once around along the rim of the eye, looking around with stops on
  the way (signature behavior). The head MUST NOT turn along with the motion of the eye.
- **FR-006**: In the "look around" behavior, the spiral of the tail MUST loosen a little and coil again within
  one cycle (signature behavior).
- **FR-007**: In the "look around" behavior, the body MUST slowly rock back and forth with the feet fixed on
  the branch (signature behavior).
- **FR-008**: The color default (Normal) MUST be drawn with a green body and yellow vertical bands. In the
  "look around" behavior, the color of the bands MUST shift smoothly and only slightly toward blue-green
  within one cycle, and return.
- **FR-009**: The change in body color MUST NOT be depicted as camouflage against the background (the
  background color is not used on the body). It MUST NOT flash.
- **FR-010**: Mono MUST fill the body, the branch and the tongue with a single color and draw the bands and
  the eye in the paper (cut-out) color. In mono the color of the bands does not change.
- **FR-011**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-012**: In the "look around" behavior, the tongue MUST NOT come out. The torso MUST NOT be made to look
  taller either (display motions are not mixed in).
- **FR-013**: In the "tongue strike" behavior, the tongue MUST fire once per cycle, in an instant, and be
  pulled back more slowly than it fires. The tip of the tongue MUST be drawn as a thick lump. The tongue MUST
  NOT stay out (it is out for less than a quarter of one cycle).
- **FR-014**: In the "tongue strike" behavior, it MUST lean in before firing and hold that posture until the
  tongue is back. The eye MUST stay pointing forward and MUST NOT rotate. The color of the bands MUST NOT
  change and the tail MUST NOT move (look-around and display motions are not mixed in).
- **FR-015**: In the "colour display" behavior, the bands MUST brighten and return. The body and the bands
  MUST NOT be made darker than their original color (darkening is the signal of the loser, or of stress, and
  would reverse the meaning).
- **FR-016**: In the "colour display" behavior, the torso MUST be made to look taller (the body is flattened
  laterally), the tail MUST coil tightly, and the body MUST rock faster than in "look around". The tongue MUST
  NOT come out and the eye MUST NOT rotate.
- **FR-017**: The "Translucent" morph MUST draw patches that have lost their pigment from the feet up the
  lower limbs, on the casque and on the jaw. The "Normal" morph MUST NOT draw patches that have lost their
  pigment.
- **FR-018**: The colors of the body and the bands of the "Translucent" morph MUST be the same as Normal. The
  color of the patches that have lost their pigment MUST NOT change with the behavior (where there is no
  pigment, nothing changes even when the body color changes).
- **FR-019**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. "Pied" MUST NOT be added as a morph separate from Translucent (it is another name for the same
  morph). When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.

### Key Entities

- **Veiled chameleon spinner**: one of the "spinners" of the spinner core. Its species ID is
  `veiled-chameleon`.
- **Palette**: body (green), bands (yellow), brightened bands (blue-green), pupil (dark), branch (brown),
  unpigmented areas (pink: the tongue and the Translucent patches).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "look around" behavior contains one trip of the pupil around the eye, one
  loosening and re-coiling of the tail, and at least one back-and-forth rock of the body.
- **SC-002**: In every behavior, every part has the same position and color at the start and the end of the
  cycle (no jump at the seam).
- **SC-003**: The change in the color of the bands in color contains no flicker faster than 3 times per
  second.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background, and the
  motion can be seen in every behavior.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 2 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.
- **SC-007**: The artwork contains no severed tail, no regenerated tail, no toes spread out one by one and no
  body color that uses the background color.

## Assumptions

- The artwork is based on an adult male in a calm state (the casque is tall and the bands are distinct). The
  coloration of females, the dark body color of gravid females, the projection on the male's hind feet (the
  heel spur) and the rows of spiny scales on the back and the throat are out of scope.
- Because the artwork is side-on, only the eye on one side is visible. "The left and right eyes move
  independently" is expressed by the eye alone moving without the head moving.
- The tongue is shorter than in reality so that it fits in the frame (in reality it reaches about the body
  length, up to twice the body length). Prey is not drawn.
- Leaning in before firing the tongue, and pointing the pupil forward when firing, are a stylization for the
  design (not verified in the sources).
- The change in the color of the bands while looking around, and the frequency and speed of the behaviors, are
  a stylization for the design, not a reproduction of the real thing (the real tongue shot takes about 0.07
  seconds. In the spinner it is made longer than that so that it can be seen).
- The "bright bands" of the display are expressed by overlaying a bright blue-green on the yellow bands. It is
  not a reproduction of the hue of the real coloration.
- In Translucent, how much pigment is lost differs greatly between individuals (from only the feet to a pale
  whole body). The artwork is based on a middling individual with patches on the feet, the casque and the jaw.
  The color of the patches is a representative color for the design.
- A resting animal with its tail coiled in a spiral is widely seen in photographs, but this has not been
  verified in the literature.
- In the "look around" behavior, loosening the coiled tail and coiling it again (FR-006) and rocking the body
  with the feet still (FR-007) are a stylization for the design (what was verified in the sources goes only as
  far as: the tail can coil around objects, the tail is coiled in displays, and the body rocks when walking. A
  statement that it uncoils its tail while looking around, or that it rocks while standing still, was not
  verified in the sources).

## Sources

- Distribution, the casque (present in both sexes, growing taller with age), the prehensile tail, the yellow
  and blue bands of males, the 2 layers of iridophores, brightening the body color before approaching an
  opponent, darkening under stress, bright colors in courtship, flattening the body laterally, rocking the
  body, coiling the tail, the long, sticky tongue, and the left and right eyes moving independently:
  [Veiled chameleon — Wikipedia](https://en.wikipedia.org/wiki/Veiled_chameleon)
- The toes split into bundles of 2 and 3, the upper and lower eyelids joined with the pupil showing through a
  small opening, walking while swaying (swaying gait), signaling and thermoregulation as the main roles of
  color change, brightening when attacking and darkening when surrendering, and the cup-shaped tip of the
  tongue (a figure caption): [Chameleon — Wikipedia](https://en.wikipedia.org/wiki/Chameleon) (statements
  about the family Chamaeleonidae in general. The interpretation "to blend in with leaves swaying in the wind"
  could not be confirmed in the part of this article that could be read, so it was removed from the spec)
- Rotating the eyes widely in their sockets and looking around without moving the body, the prehensile tail,
  the feet that grip a branch, and the casque:
  [Veiled Chameleon — BGSU Herpetarium](https://www.bgsu.edu/arts-and-sciences/biological-sciences/facilities-and-resources/bgsu-herpetarium/animals/reptiles/veiled-chameleon.html)
  (an explainer from a university's animal facility)
- Chameleons neither drop nor regenerate their tails: Dunoyer, L. A., Seifert, A. W. & Van Cleve, J. (2021)
  "Evolutionary bedfellows: reconstructing the ancestral state of autotomy and regeneration." _Journal of
  Experimental Zoology Part B_ 336(2), 94–115. [doi:10.1002/jez.b.22974](https://doi.org/10.1002/jez.b.22974)
  (the relevant sentence was confirmed in [PMC7746608](https://pmc.ncbi.nlm.nih.gov/articles/PMC7746608). It
  is a statement about chameleons in general. Bibliographic details confirmed with Crossref)
- Tongue projection (measured in veiled chameleons. It reaches up to twice the body length, in about 0.07
  seconds. Projection is powered by elastic force and retraction by contraction of the hyoglossus muscle. Peak
  velocity is 3.4–4.4 m/s for projection and 0.8–1.9 m/s for retraction. The mean projection distance is 12.5
  cm, about the same as the snout-vent length of 12.5–14.0 cm): Anderson, C. V. & Deban, S. M. (2010)
  "Ballistic tongue projection in chameleons maintains high performance at low temperature." _Proceedings of
  the National Academy of Sciences_ 107(12), 5495–5499.
  [doi:10.1073/pnas.0910778107](https://doi.org/10.1073/pnas.0910778107) (bibliographic details confirmed with
  Crossref. The full text was checked at [PMC2851764](https://pmc.ncbi.nlm.nih.gov/articles/PMC2851764/))
- Body color in contests between males (measured in veiled chameleons. Individuals whose bands brightened more
  were more likely to approach the opponent, and individuals whose heads brightened more were more likely to
  win. It lists threat sounds, coiling the tail and rocking the body as contest behaviors): Ligon, R. A. &
  McGraw, K. J. (2013) "Chameleons communicate with complex colour changes during contests: different body
  regions convey different information." _Biology Letters_ 9(6), 20130892.
  [doi:10.1098/rsbl.2013.0892](https://doi.org/10.1098/rsbl.2013.0892) (bibliographic details confirmed with
  Crossref. The full text was checked at [PMC3871380](https://pmc.ncbi.nlm.nih.gov/articles/PMC3871380/))
- The loser darkens: Ligon, R. A. (2014) "Defeated chameleons darken dynamically during dyadic disputes to
  decrease danger from dominants." _Behavioral Ecology and Sociobiology_ 68(6), 1007–1017.
  [doi:10.1007/s00265-014-1713-z](https://doi.org/10.1007/s00265-014-1713-z) (bibliographic details confirmed
  with Crossref. The full text could not be read. Based on the title and on the statements in the 2 Wikipedia
  articles above)
- What appears to be the original source for the courtship display (flattening the body laterally, rocking,
  coiling the tail): Kelso, E. C. & Verrell, P. A. (2002) "Do Male Veiled Chameleons, _Chamaeleo calyptratus_,
  Adjust their Courtship Displays in Response to Female Reproductive Status?" _Ethology_ 108(6), 495–512.
  [doi:10.1046/j.1439-0310.2002.00789.x](https://doi.org/10.1046/j.1439-0310.2002.00789.x) (bibliographic
  details confirmed with Crossref. The full text could not be read. The content of the display is based on the
  statements in the Wikipedia article above)
- The mechanism of color change (the arrangement of crystals inside the iridophores): Teyssier, J., Saenko, S.
  V., van der Marel, D. & Milinkovitch, M. C. (2015) "Photonic crystals cause active colour change in
  chameleons." _Nature Communications_ 6, 6368. [doi:10.1038/ncomms7368](https://doi.org/10.1038/ncomms7368)
  (bibliographic details confirmed with Crossref. The species studied is the panther chameleon)
- The casque is taller in males, males have a projection on the hind feet, and morphs (Translucent and Pied
  are the same morph, with white, pink and black patches. There is no other established morph):
  [Veiled Chameleon Care — Chameleon Academy](https://chameleonacademy.com/veiled-chameleon-care/) (an
  explainer for keepers)
- Morphs (the pigmented skin forms patches and the rest of the skin is translucent. The pigmented patches
  change color as usual. Introduced under the name "Piebald"):
  [Breeder's Choice – Piebald Veiled Chameleon — Reptiles Magazine](https://reptilesmagazine.com/breeders-choice-37)
  (2011. A breeder's contribution)
- Morphs (the feet and the face are the most translucent. The pigment loss ranges from weak to strong, and in
  strong cases the whole body is pale):
  [Everything I know about translucent veiled chameleons — Chameleon Forums](https://chameleonforums.com/threads/everything-i-know-about-translucent-veiled-chameleons.171306)
  (a post on a keepers' forum. The mode of inheritance could not be verified: there is a post that calls it
  co-dominant and a retailer's description that calls it recessive. The spec does not cover it)
- Of the DOI links, those that redirect to royalsocietypublishing.org, pnas.org and onlinelibrary.wiley.com
  refuse automated access (403). That the DOIs exist was confirmed with Crossref.
- Could not be verified: for the trade names in Japan (the spellings "トランスルーセント" (Translucent) and "パイド"
  (Pied), and names that distinguish weaker and stronger pigment loss), no source from within Japan was found.
  The names used in the English-speaking world were written in katakana.
