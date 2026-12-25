# Feature Specification: Armadillo girdled lizard spinner

**Feature Branch**: `015-armadillo-lizard` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Armadillo girdled lizard (armadillo lizard) / アルマジロトカゲ                                                                                 |
| Scientific name              | _Ouroborus cataphractus_ (formerly _Cordylus cataphractus_)                                                                                    |
| Classification               | Squamata, Cordylidae (girdled lizards). The only species of the genus _Ouroborus_                                                              |
| Distribution                 | Rock outcrops and mountain slopes of the Succulent Karoo in the Northern Cape and Western Cape of South Africa. It lives in rock crevices      |
| Why chosen                   | The lizard that bites its own tail and becomes a ring, like the ouroboros. The Japanese name ("armadillo lizard") comes from this armored ball |

What makes this species distinctive (what the motion and the shape take in):

- **Bites its own tail and becomes a ring**: when threatened it curls up, grips its tail in its jaws and
  forms a tight, armored ball. The spiny back and tail face outward and the soft underside is hidden inside.
  The genus name _Ouroborus_ comes from this posture.
- **Armor of spiny scales**: rows of thick, squarish, spiny scales with bony plates (osteoderms) cover the
  neck, the body, the tail and the limbs. The tail is spiny.
- **Soft belly**: the underside is not armored. It is yellow with a blackish pattern. It is the part the ring
  protects.
- **Stocky and flattened**: the head and the tail are flattened (it squeezes into rock crevices). The tail
  is about as long as the head and body together, or slightly shorter. Snout–vent length is 75–105 mm.
- **Slow, and keeps its tail**: it is a slow-moving, heavily armored lizard. Because the tail is needed for
  the ring, it sheds the tail only as a last resort.
- **Lives in groups and suns itself near the crevice** (not drawn; see Assumptions): groups of 2 to about 60
  share one rock crevice, and the lizards sit exposed outside the crevice by day.

## Behavior options (`behavior`)

| ID          | Name             | Description                                                                                                                                                          | Default |
| ----------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `tail-bite` | Tail-biting ring | From a loosely curled pose it curls tight, opens its mouth and grips its own tail, holds the closed ring perfectly still, then lets go of the tail and loosens again | ✔       |

Only one behavior is offered. Basking and group living are confirmed for this species but are not offered as
behaviors (the reasons are in Assumptions).

## Morph options (`morph`)

This species is not bred for color: no captive-bred color morph was found in the sources read, and trade in
wild animals is restricted (see Assumptions). Only the wild type is offered.

| ID       | Name               | Appearance                                                                                         | Default |
| -------- | ------------------ | -------------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Straw to yellowish-brown back with darker seams between the rows of scales, and a yellow underside | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as an armadillo girdled lizard by the tail-biting ring (Priority: P1)

A person looking at the spinner sees a spiny lizard, side-on, curled into a ring with its belly on the inside.
The ring loosens, the mouth opens, and then the lizard curls tight and takes its tail in its mouth again. The
motion repeats without a break and conveys that something is loading.

**Why this priority**: The tail-biting ring is the behavior that tells this species apart from every other
lizard, and it is the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the ring is open at the start, closes
with the tail in the mouth, stays closed and still, opens again, and that the pose does not jump at the seam
of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the start of a cycle is watched, **Then** the lizard is loosely
   curled, with a gap between its snout and the tip of its tail.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the mouth opens, the ring closes,
   and the mouth shuts on the tail tip.
3. **Given** a closed ring, **When** it is watched, **Then** it holds still: it does not spin, roll or travel.
4. **Given** a closed ring, **When** the rest of the cycle is watched, **Then** the mouth opens, lets go of
   the tail, and the ring loosens back to the starting pose.
5. **Given** a spinner on screen, **When** it is watched across cycles, **Then** no part jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a straw-brown armored back and a yellow belly; in mono it is drawn as a single-color
silhouette with the seams between the rows of scales and the eye cut out. In both, the outline (a ring with
spines all around the outside, a smooth inside, a wedge-shaped head holding the tail) identifies it as an
armadillo girdled lizard.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
spiny ring, the head and the opening and closing are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the back and the spines are straw brown, the
   seams between the rows of scales are darker brown, and the inside of the ring (the belly) is yellow.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the spines, the gap of the mouth and the opening and closing
   of the ring can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer can pass the behavior (`tail-bite`) and the morph (`normal`) explicitly. With nothing specified,
it is the wild type doing the tail-biting ring.

**Why this priority**: The options exist for every species; this species has one of each.

**Independent Test**: Pass the behavior and the morph, and pass unknown names, and confirm that the result is
always the wild type doing the tail-biting ring.

**Acceptance Scenarios**:

1. **Given** a spinner with `behavior="tail-bite"` and `morph="normal"`, **When** it is viewed, **Then** it is
   the same as with nothing specified.
2. **Given** a spinner with an unknown behavior or morph, **When** it is viewed, **Then** it falls back to the
   default.

---

### Edge Cases

- At small sizes (around 16 pixels) the limbs, the eye and the seams may blur together. The silhouette of a
  ring with a spiky outside, and the opening and closing of the ring, must remain.
- With reduced motion (prefers-reduced-motion), it stops in the closed ring with the tail in the mouth (the
  signature posture).
- Even with a higher speed multiplier, the closed ring must stay closed for a visible part of the cycle.
- When the ring is at its loosest, it is at its largest. It must still be inside the frame.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the lizard side-on, lying curled on its side: one eye, one forelimb and
  one hind limb are visible.
- **FR-002**: The back MUST be on the outside of the ring and the belly on the inside (the lizard curls
  toward its belly).
- **FR-003**: The outside of the ring MUST carry spines along the whole body: on the back of the head, the
  neck, the trunk and the tail. The spines on the tail MUST NOT be smaller than those on the trunk, except
  toward the tail tip.
- **FR-004**: The inside of the ring (the belly) MUST be smooth, without spines, and MUST be drawn in a
  different color from the back in the color variant.
- **FR-005**: The body MUST be drawn as rows of scales: seams run across the back from the outside toward the
  belly along the whole trunk and tail.
- **FR-006**: The body MUST be stocky and taper from the trunk to the tail tip. The tail (from the hind limb
  to the tip) MUST be about as long as the head and trunk together and MUST NOT be longer than 1.1 times
  that.
- **FR-007**: In the "tail-biting ring" behavior, the motion MUST follow this order in one cycle: loosely
  curled with a gap between snout and tail tip → the mouth opens → the ring closes and the mouth shuts on the
  tail tip → the closed ring is held → the mouth opens and lets go → the ring loosens (signature behavior).
- **FR-008**: While the ring is closed, the tail tip MUST be between the upper and the lower jaw, and the
  mouth MUST be shut.
- **FR-009**: The closed ring MUST be held for at least a quarter of the cycle, and nothing MUST move while
  it is held (the lizard keeps still).
- **FR-010**: The ring MUST NOT spin, roll or travel like a wheel. Only the loosening and tightening of the
  curl, the jaw, and the small shift that keeps the artwork centered are animated.
- **FR-011**: The tail MUST NOT come off or be drawn as shed (this species keeps its tail for the ring).
- **FR-012**: The lizard MUST NOT be drawn bent sideways as seen from above (two eyes, four splayed limbs,
  spines on both edges of the ring). That would show the back, not the belly, being protected.
- **FR-013**: The color variant MUST be drawn with a straw to yellowish-brown back, darker brown seams, a
  yellow belly and lower jaw, and a dark eye.
- **FR-014**: Mono MUST fill the body, the belly and the limbs with a single color and draw the seams and the
  eye in the paper (cut-out) color. The gap of the mouth MUST stay visible as a slit.
- **FR-015**: One cycle MUST last 2–6 seconds at 1× speed.
- **FR-016**: The artwork without animation MUST be the closed ring with the tail in the mouth.
- **FR-017**: A morph MUST change only the colors and the pattern. No morph other than the wild type is
  offered; when adding one, confirm that it really exists and write it into the spec.

### Key Entities

- **Armadillo girdled lizard spinner**: one of the "spinners" of the spinner core. Its species ID is
  `armadillo-lizard`.
- **Palette**: body (straw brown; the back, the spines and the limbs), belly (yellow), scale (darker brown;
  the seams and the lip), eye (dark).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle contains one closing of the ring, one bite on the tail, one hold and one release.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no spines on the belly side, no shed tail, and no motion that turns or
  carries the ring.
- **SC-004**: The mono variant is recognizable as a spiny ring on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: The one behavior and the one morph can be selected by name, and unknown names fall back to them.

## Assumptions

- **It is a protected species.** It is listed in CITES Appendix II, it is protected by law in South Africa,
  and collecting it from the wild for the pet trade is illegal. This spinner shows a behavior of wild animals;
  it is not a recommendation to keep the species. Only the wild type is offered, and no morph is invented.
- The cycle starts and ends in a loosely curled pose and not in a standing pose. A lizard standing at full
  length does not fit the frame at the scale at which the ring is legible, so the approach to the curl (being
  caught in the open, rolling over) is left out. How far the ring loosens is a stylization for the design.
- How long the ring is held, and how fast it closes and opens, are stylizations for the design, not a
  reproduction of the real thing. That the curled lizard keeps still is taken from the descriptions of the
  posture as a ball that is held; no source read reports it moving while curled.
- The limbs are drawn on the inside of the ring. Their exact position in the real posture varies; this is a
  simplification.
- **Basking is not offered as a behavior.** The lizards do sit exposed outside the crevice by day, but a
  basking lizard is stretched out, and there is one artwork per species whose still image is the rest pose of
  every behavior. A ring cannot be the rest pose of basking, and a stretched-out lizard at the same scale does
  not fit the frame.
- **Group living is not offered as a behavior.** A spinner draws one animal. A group sharing a crevice is not
  drawn, and neither are a predator, a rock or termites.
- The blackish pattern on the underside and the dark markings some animals have on the back are left out. The
  colors are representative colors for the design, not a reproduction of individual variation.
- Blinking is not drawn. Whether and when a curled lizard closes its eyes was not found in the sources.

## Sources

- Curling up, gripping the tail in the jaws and forming an armored ball that protects the soft underside;
  rows of spiny osteodermate scales on the neck, body, tail and limbs; the color of the back; the flattened
  head and tail; the tail about as long as the body or slightly shorter; snout–vent length; shedding the tail
  only as a last resort; slow movement; groups of 2–60 sharing a crevice; diurnal; CITES Appendix II and
  protection by law in South Africa:
  [_Cordylus cataphractus_ — Animal Diversity Web](https://animaldiversity.org/accounts/Cordylus_cataphractus/)
  (a university's species account; it summarizes the primary literature)
- Tail-biting behavior and grouping behavior in the primary literature: Mouton, P. le F. N., Flemming, A. F.
  & Kanga, E. M. (1999) "Grouping behaviour, tail-biting behaviour and sexual dimorphism in the armadillo
  lizard (_Cordylus cataphractus_) from South Africa." _Journal of Zoology_ 249(1), 1–10.
  [doi:10.1111/j.1469-7998.1999.tb01055.x](https://doi.org/10.1111/j.1469-7998.1999.tb01055.x) (bibliographic
  details confirmed with Crossref. The full text could not be read, so the details of the posture are taken
  from the Animal Diversity Web account, not from this paper)
- The thick squarish scales of the back, the spiny tail, the yellow underside with a blackish pattern, the
  distribution, the genus _Ouroborus_ (moved out of _Cordylus_ in 2011) and its name, and the pet trade in
  wild animals now being illegal:
  [Armadillo girdled lizard — Wikipedia](https://en.wikipedia.org/wiki/Armadillo_girdled_lizard)
- A slow-moving, heavily armored, rock-dwelling sit-and-wait forager that waits close to its crevice; "active"
  lizards sit with the body exposed outside the crevice; basking places are mentioned once ("competition for
  suitable basking places"): Broeckhoven, C. & Mouton, P. le F. N. (2015) "Some Like It Hot: Camera Traps
  Unravel the Effects of Weather Conditions and Predator Presence on the Activity Levels of Two Lizards."
  _PLoS ONE_ 10(9), e0137428.
  [doi:10.1371/journal.pone.0137428](https://doi.org/10.1371/journal.pone.0137428) (read through PubMed Central.
  It does not describe basking postures or tail-biting)
- Group living and termite foraging: Shuttleworth, C., Mouton, P. le F. N. & van Wyk, J. H. (2008) "Group size
  and termite consumption in the armadillo lizard, _Cordylus cataphractus_." _Amphibia-Reptilia_ 29(2),
  171–176. [doi:10.1163/156853808784125045](https://doi.org/10.1163/156853808784125045) (bibliographic details
  confirmed with Crossref; the full text was not read)

Not confirmed:

- **That the curled lizard does not roll.** No source read describes the ring rolling or traveling, and none
  states in so many words that it cannot. FR-010 rests on the absence of any such report; "wheel" in popular
  headlines is treated as a figure of speech.
- **The IUCN Red List category.** The secondary sources read give different categories, and the IUCN page
  itself could not be opened, so no category is stated here. The CITES listing is taken from the Animal
  Diversity Web account; the CITES checklist itself was not opened.
- **Color morphs.** A web search found no captive-bred color morph of this species. Breeders' catalogues were
  not searched one by one.
- **The position of the limbs and the state of the eyes in the ring** were not found in a text source.
- **The size and placement of the spines.** The sources read say that spiny scales cover the neck, the body,
  the tail and the limbs and that the tail is spiny. That the largest spines are on the tail and at the back
  of the head (FR-003), and how many there are, follows the general appearance of the species and is not
  confirmed in a text source read here. The spines on the limbs are left out.
