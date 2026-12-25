# Feature Specification: Ball python spinner

**Feature Branch**: `009-ball-python` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                    |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Ball python, Royal python / ボールパイソン (ボールニシキヘビ)                                                                                      |
| Scientific name              | _Python regius_                                                                                                                                    |
| Classification               | Squamata, Pythonidae                                                                                                                               |
| Distribution                 | Grasslands, savannas and open forests of West and Central Africa, from Senegal through Cameroon to Sudan and Uganda. It shelters in mammal burrows |
| Why chosen                   | One of the most widely kept pet snakes. It is docile and has an exceptionally large number of color morphs                                         |

What makes this species distinctive (what the motion and the shape take in):

- **Rolls into a ball (balling)**: when threatened, instead of biting it coils into a tight ball with its head
  and neck tucked away in the middle. This is where "ball" in the English and Japanese names comes from. The
  head is protected at the center of the coils.
- **Flicks its tongue**: it flicks its forked tongue in and out to carry scent particles to an organ in the
  mouth (Jacobson's organ). Ball pythons tell prey scents apart by tongue-flicking.
- **Short, stout body**: a stocky snake with a relatively small head. The head is wider than the slender neck.
- **Pattern**: a dark brown to black-brown ground with large light brown blotches along the sides. The belly is
  white.
- **No eyelids**: a snake's eye is covered by a transparent scale, and it never blinks.

## Behavior options (`behavior`)

| ID             | Name             | Description                                                                                                                                                                                                                                                 | Default |
| -------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `ball`         | Curl into a ball | The head and neck, which were out of the coil, are drawn in to the center of the coil, and the body tightens into a ball. It stays that way, with the head out of sight, for a while. Then the head slowly comes back out (no tongue, no lunge)             | ✔       |
| `tongue-flick` | Tongue flick     | Staying coiled with the head out, it flicks its forked tongue in and out twice per cycle while the head slowly turns a little to one side and the other. The body swells slightly with each breath (the head is not drawn in and the body does not tighten) |         |

"Curl into a ball" is a defensive behavior and "tongue flick" is an exploring behavior; they mean different
things and are not mixed within one behavior. It does not blink in either behavior.

## Morph options (`morph`)

These were chosen from the color varieties fixed in captive breeding: single-gene morphs whose trade names are
widely used. Only the colors and the pattern differ; the shape and the motion are the same.

| ID        | Name           | Appearance                                                                                                                                      | Default |
| --------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`  | Normal         | Light brown blotches on a dark brown ground                                                                                                     | ✔       |
| `albino`  | Albino         | Produces no black pigment (melanin). The pale blotches become white and the dark ground becomes yellow to orange-gold. The eyes are pink to red |         |
| `pastel`  | Pastel         | The brown is washed out and the blotches become a bright yellow. The ground stays dark. The eyes are pale                                       |         |
| `piebald` | Piebald (Pied) | Large patternless milk-white areas separate areas of normal color and pattern. The head is normally colored                                     |         |
| `banana`  | Banana         | The ground is a tan to lavender tone and the blotches are yellow to orange                                                                      |         |
| `mojave`  | Mojave         | A deep dark ground, yellowish-brown blotches and creamy highlights low on the sides                                                             |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a ball python that tucks its head in and rolls into a ball (Priority: P1)

A person looking at the spinner sees a thick, coiled snake from directly above. The snake draws its head, which
was out of the coil, in to the center of the coil and tightens its body into a ball with no head in sight.
After a while it slowly brings its head back out, and then rolls up again. The motion repeats without a break
and conveys that something is loading.

**Why this priority**: Rolling up to protect the head is where this species' name comes from and is the
behavior that tells it apart from other snakes. It is the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the head is drawn in to the center of
the coil and disappears, that it stays a headless ball for a while, that the head then comes out, and that the
pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the start of a cycle is watched, **Then** a thick coiled body and a
   head outside the coil are visible.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the head and neck are drawn in toward
   the center of the coil and disappear under it.
3. **Given** a spinner whose head has been drawn in, **When** it is watched, **Then** the body tightens and it
   stays a ball with no head in sight for a while.
4. **Given** a spinner rolled into a ball, **When** it is watched to the end of the cycle, **Then** the head
   comes out more slowly than it went in, and the first pose returns.
5. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the head and the body do not
   jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with light brown blotches on a dark brown ground; in mono it is drawn as a single-color
silhouette with the blotches and the eyes cut out. In both, the outline (a coil of a short, thick body, and a
smallish head that is wider than the neck) identifies it as a ball python.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the head being drawn in are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is drawn with light brown blotches
   along the sides and a dark brown ground and crossbands on the back.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and whether the head is out or hidden can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (curl into a ball / tongue flick) and a morph (Normal, Albino, Pastel, Piebald,
Banana, Mojave). With nothing specified, it is the Normal morph curling into a ball.

**Why this priority**: Keepers want to pick the morph closest to their own animal. The behavior options let
the spinner be matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tongue flick" behavior, **When** one cycle is watched, **Then** the head stays
   outside the coil and the forked tongue comes out briefly and goes back in twice.
2. **Given** a spinner with the "tongue flick" behavior, **When** one cycle is watched, **Then** the head is
   not drawn in under the coil and the body does not tighten.
3. **Given** a spinner with the "curl into a ball" behavior, **When** one cycle is watched, **Then** the tongue
   never comes out.
4. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
5. **Given** a spinner with the "Piebald" morph, **When** it is viewed, **Then** parts of the body are a
   patternless milk-white (in mono, no blotches are cut out there). The head keeps its normal color and
   pattern.
6. **Given** a spinner with the "Albino" morph, **When** it is viewed, **Then** no near-black color is used
   anywhere.

---

### Edge Cases

- At small sizes (around 16 pixels) the pattern and the eyes may blur together. The round silhouette of the
  coil, and the head going in and coming out of it, must remain.
- With reduced motion (prefers-reduced-motion), it stops coiled with the head out (the tongue is in). It does
  not stop as a headless ball (without a head it is hard to tell that it is a snake).
- Even with a higher speed multiplier, the tongue must not look like it "stays out" (the time it is out is a
  small part of the cycle).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the ball python coiled, as seen from directly above. The body MUST be one
  continuous spiral from its inner end (the neck side) to its outer end (the tail side).
- **FR-002**: The body MUST be drawn short and thick (the body is at least one sixth as wide as the coil is
  across). The tail MUST be short and taper to a point.
- **FR-003**: The head MUST be wider than the neck, narrower than the thickest part of the body, and have a
  rounded snout. One eye MUST be drawn on each side of the head.
- **FR-004**: The pattern MUST be drawn as a dark ground along the middle of the back, dark crossbands that run
  down from it to the sides, and pale blotches between them. The pale blotches MUST lie on the sides (the edges
  of the body as seen from above), not on the middle of the back.
- **FR-005**: In the "curl into a ball" behavior, the motion MUST follow this order (signature behavior): the
  head is out of the coil → the head and neck are drawn in toward the center of the coil → it stays a ball with
  the head out of sight → the head comes out.
- **FR-006**: In the "curl into a ball" behavior, while it is a ball the head MUST be hidden by the coiled body
  and MUST NOT be visible. The place it hides MUST be the center of the coil (the head MUST NOT be left on the
  outside of the coil, and the tail MUST NOT be put in the center; protecting the head and neck in the middle
  is what this behavior means).
- **FR-007**: In the "curl into a ball" behavior, the whole coil MUST shrink slightly (the body tightens) as
  the head is drawn in. The time spent as a ball MUST be at least one third of a cycle.
- **FR-008**: In the "curl into a ball" behavior, the tongue MUST NOT come out and the head MUST NOT lunge
  toward anything (this species rolls up instead of biting).
- **FR-009**: In the "tongue flick" behavior, the forked tongue MUST come out briefly and go back in twice per
  cycle. The tongue MUST NOT stay out. The head MUST stay outside the coil; it MUST NOT be drawn in under the
  coil, and the body MUST NOT tighten.
- **FR-010**: The following MUST NOT be drawn: eyelids or a blink (snakes have no eyelids) / limbs / a rattle
  at the tip of the tail / a hood (a spread neck) / fangs, an open mouth, or anything suggesting venom (pythons
  are non-venomous) / prey, or the snake constricting it / a long, thin body racing along in side-to-side
  curves (this species is short and thick and crawls in a straight line).
- **FR-011**: The color default (Normal) MUST be drawn with light brown blotches and a dark brown ground and
  crossbands. The edge of the body (the outline) MUST be made by the light brown, and MUST be distinguishable
  on both a white and a dark background.
- **FR-012**: Mono MUST fill the body with a single color and draw the pale blotches, the line between
  neighboring turns of the coil, and the eyes in the paper (cut-out) color.
- **FR-013**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-014**: The "Albino" morph MUST NOT use near-black colors (it produces no black pigment). The pale
  blotches MUST be drawn in a near-white color, the dark ground in a yellow to orange-gold, and the eyes in a
  reddish color.
- **FR-015**: The "Piebald" morph MUST draw parts of the body in a patternless milk-white (in mono too, no
  blotches may be cut out there). The head and the parts that are not milk-white MUST be drawn in the same
  colors and pattern as Normal. No other morph may draw milk-white parts.
- **FR-016**: The "Banana" morph MUST draw the ground in a tan to lavender tone that is lighter than the Normal
  ground, and the blotches in yellow to orange. The "Pastel" morph MUST draw the blotches in a yellow that is
  brighter than Normal and keep the ground dark, with eyes paler than Normal.
- **FR-017**: The "Mojave" morph MUST draw the ground at least as dark as Normal, the blotches in a yellowish
  brown, and the edge of the body (low on the sides) in a cream that is lighter than the blotches.
- **FR-018**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the motion.
  When adding a morph that is not in the table above, confirm that it really exists and write it into the
  spec.

### Key Entities

- **Ball python spinner**: one of the "spinners" of the spinner core. Its species ID is `ball-python`.
- **Palette**: the edge of the body (light brown), the dark ground and crossbands, the pale blotches, the
  milk-white of Piebald, the eyes, the tongue.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains, in this order, the head being drawn in once, a time
  spent as a ball with the head out of sight (at least one third of the cycle) and the head coming out once.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no eyelids, limbs, rattle, hood, fangs or prey. The tongue does not come out
  during "curl into a ball".
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 2 behaviors × 6 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.

## Assumptions

- A real ball is a three-dimensional mass of overlapping coils, with the head buried under the body. The
  design shows it as a flat spiral coil, and the head hides by sliding under the coil to its center.
- Unrolling and bringing the head out is a stylization that joins the cycle; the order and the speed of
  unrolling are not a reproduction of the real thing (not confirmed in the sources). The speed of drawing the
  head in, the length of time spent as a ball, and the frequency and speed of the tongue flicks are
  stylizations too. So are the small squeeze while it is a ball, the slow turning of the head during tongue
  flicks and the breathing movement.
- These features are not drawn because they cannot be seen in a design viewed from directly above: the row of
  heat-sensing pits on the upper lip, the spurs on either side of the vent, the white belly.
- The pattern is simplified to round blotches at even intervals on both sides of a dark stripe along the back.
  It is not a reproduction of the real pattern, which differs between individuals (the "alien head" shapes of
  the blotches are not drawn).
- The default palette is based on a wild-type (Normal) adult. The colors are representative colors for the
  design, not a reproduction of individual variation. The tongue color is a stylization.
- Five single morphs were chosen. Combination morphs (combos), super forms (Super Pastel, Super Mojave = a
  blue-eyed leucistic, and so on) and the different albino strains (Lavender Albino, Caramel Albino and so on)
  are out of scope. Spider, which is linked to a neurological disorder (wobble), was not chosen.
- Mojave is recognized in the trade by the "keyhole" shape of its blotches and the flame-like markings on its
  sides. The simplified pattern of this design cannot show those shapes, so Mojave is expressed by colors
  only.
- The position and the extent of the milk-white areas of a Piebald differ greatly between individuals. The
  design puts them at two places along the body.
- Prey (mice and the like) is not drawn.

## Sources

- Classification, distribution, habitat, build ("a stocky snake with a relatively small head and smooth
  scales"), body color (black or dark brown with light brown blotches), balling ("coiling into a tight ball
  when threatened, with its head and neck tucked away in the middle", "in lieu of biting"), sheltering in
  burrows: [Ball python — Wikipedia](https://en.wikipedia.org/wiki/Ball_python) (the passages on balling and
  body color cite Mehrtens, J. M. (1987) _Living Snakes of the World in Color_, Sterling Publishers; the book
  itself was not checked)
- Balling ("they form a tight ball with the head at the center"), the head being larger than the relatively
  slender neck, the heavy body, moving by rectilinear locomotion, perception by sight, heat and chemicals:
  [Python regius — Animal Diversity Web](https://animaldiversity.org/accounts/Python_regius/) (an account
  compiled from the literature by university students; not primary literature)
- Rolling up keeps the head protected in the center of the coil; a row of heat pits on each side of the mouth:
  [Ball python — Dublin Zoo](https://www.dublinzoo.ie/animals/ball-python/) (a zoo's explainer)
- Ball pythons discriminate prey scents by tongue-flicking, and tongue-flicking increases after striking prey:
  Cooper, W. E. Jr. (1991) "Discrimination of integumentary prey chemicals and strike-induced chemosensory
  searching in the ball python, _Python regius_." _Journal of Ethology_ 9(1), 9–23.
  [doi:10.1007/BF02350292](https://doi.org/10.1007/BF02350292) (bibliographic details confirmed with Crossref.
  Only the abstract was read, not the full text)
- A snake's eyelids are a transparent scale (the spectacle) that stays closed; the forked tongue carries
  particles to Jacobson's organ: [Snake — Wikipedia](https://en.wikipedia.org/wiki/Snake)
- Pythons are non-venomous and kill prey by constriction; they crawl in a straight line:
  [Pythonidae — Wikipedia](https://en.wikipedia.org/wiki/Pythonidae)
- Wild-type coloration (a mottled pattern of brown-to-black melanin and red-to-yellow pigments), Albino as a
  recessive morph without melanin, the wide pet trade and the large number of color morphs: Brown, A. R. et al.
  (2022) "A community-science approach identifies genetic variants associated with three color morphs in ball
  pythons (_Python regius_)." _PLOS ONE_ 17(10), e0276376.
  [doi:10.1371/journal.pone.0276376](https://doi.org/10.1371/journal.pone.0276376) (bibliographic details
  confirmed with Crossref)
- Normal (dark markings chocolate brown to black-brown, pale markings medium brown), Albino (pale areas white,
  dark areas gold to yellow, pink tongue and pink eyes; a simple recessive), Piebald (head and front of the
  neck normally colored, large milk-white areas on the body; a simple recessive), the Pastel line ("bright
  yellow-gold animals with black markings" as hatchlings, pale eyes):
  [Ball Python Morph History — Reptiles Magazine](https://reptilesmagazine.com/ball-python-morph-history/)
  (an article for keepers by Dave and Tracy Barker)
- The Piebald gene: Garcia-Elfring, A. et al. (2023) "Piebaldism and chromatophore development in reptiles are
  linked to the tfec gene." _Current Biology_ 33(4), 755–763.e3.
  [doi:10.1016/j.cub.2023.01.004](https://doi.org/10.1016/j.cub.2023.01.004) (bibliographic details confirmed
  with Crossref. The full text could not be read; cited as support that Piebald is a real morph)
- Mojave (incomplete dominant; "various shades of browns, vibrant yellows, deep blacks, … creamy highlights
  and flames"; a keyhole-like blotch with one dark dot; a white belly):
  [Mojave — World of Ball Pythons](https://www.worldofballpythons.com/morphs/mojave/) (a breeders' morph
  database; not confirmed in peer-reviewed literature)
- Banana (body "from a basic tan to a more ethereal lilac", "brilliant yellow splotches", dark eyes;
  co-dominant): [Banana Ball Python — A-Z Animals](https://a-z-animals.com/animals/banana-ball-python/)
  (a general explainer); Banana and Coral Glow being the same morph, with "yellow and pink hues":
  [Banana Ball Pythons: A Look Back At The Morph — Dynasty Reptiles](https://dreptiles.com/banana-ball-pythons-a-look-back-at-the-morph/)
  (a breeder's blog). The appearance of Banana could be confirmed only in sources of this kind, not in
  peer-reviewed literature
- Not confirmed: the order and speed of unrolling and bringing the head out (drawn as a stylization). The
  candidate behavior "raising the head from the coil to look around" was not made a behavior: no reliable
  source for it was found for this species, and it cannot be told apart in a design viewed from directly
  above. MorphMarket's Morphpedia, the most detailed trade reference for Pastel, Banana and Mojave, refused
  automated access and could not be read.
