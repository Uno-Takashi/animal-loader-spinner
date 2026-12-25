# Feature Specification: Blue-tongued skink spinner

**Feature Branch**: `011-blue-tongued-skink` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Blue-tongued skink (common blue-tongued skink) / アオジタトカゲ                                                                             |
| Scientific name              | _Tiliqua scincoides_                                                                                                                        |
| Classification               | Squamata, Scincidae                                                                                                                         |
| Distribution                 | Eastern and northern Australia and the Tanimbar Islands of Indonesia. Open country with grass tussocks or leaf litter, and suburban gardens |
| Why chosen                   | Known for its blue tongue, and popular with keepers in Japan as a calm, hardy lizard                                                        |

What makes this species distinctive (what the motion and the shape take in):

- **Threat display with the blue tongue**: when cornered, it turns toward the threat, opens its mouth wide and
  sticks its broad, flat blue tongue out of the pink mouth. It inflates its body to look bigger and hisses. It
  is too slow to run away, so it defends itself with a bluff.
- **Samples scents with the tongue**: like other lizards and snakes, it flicks its tongue in and out to carry
  scent particles from the air and the ground to the organ in the roof of the mouth.
- **Walks slowly, dragging its belly**: the body is heavy and the limbs are short. The body usually stays in
  contact with the ground, and it moves slowly.
- **Stout body, short limbs, large head**: the trunk is a thick cylinder and the limbs are noticeably short
  for the body. The head is large and the jaws are strong. The tail is shorter than the head and body, thick
  at the base and tapering to the tip. The scales are smooth; the outline has no spines and no frill.
- **Cross bands**: broad dark brown bands across the back and the tail on a silvery gray to brown ground. Many
  animals have a dark streak running from behind the eye toward the ear.

## Behavior options (`behavior`)

| ID               | Name           | Description                                                                                                                                                                     | Default |
| ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `tongue-display` | Tongue display | Raises the head, opens the mouth wide, pushes the broad blue tongue out and keeps showing it while the body inflates. After a while it retracts the tongue and closes the mouth | ✔       |
| `tongue-flick`   | Tongue flick   | Flicks only the tongue tip out and back twice per cycle. The mouth does not gape (the jaw is drawn still) and the body does not inflate                                         |         |
| `walk`           | Belly walk     | Walks slowly with the belly close to the ground, moving the short limbs alternately in diagonal pairs. The mouth does not open and the tongue does not come out                 |         |

In every behavior the trunk breathes slowly. The threat (`tongue-display`) and the scent sampling
(`tongue-flick`) use the tongue with different meanings, so they are separate behaviors (they are never mixed
within one behavior).

## Morph options (`morph`)

These were chosen from the color mutations traded in captivity whose names are established as single morphs.
Only the colors and the strength of the pattern differ; the shape and the motion are the same.

| ID                | Name            | Appearance                                                                                                                            | Default |
| ----------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`          | Normal          | Dark brown cross bands on a grayish brown ground. Dark eyes and a blue tongue                                                         | ✔       |
| `albino`          | Albino          | Produces no black pigment (melanin). Lavender bands on a pale yellow ground. The eyes are red, and the tongue is pink instead of blue |         |
| `hypermelanistic` | Hypermelanistic | Heavy black pigment; the whole body is close to black (the bands are barely visible). The eyes are black too. The tongue is blue      |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a blue-tongued skink by its blue-tongue threat display (Priority: P1)

A person looking at the spinner sees a blue-tongued skink from the side, opening its mouth wide, pushing its
blue tongue out, showing it for a while and then putting it away. The motion repeats without a break and
conveys that something is loading.

**Why this priority**: The threat display with the blue tongue is the behavior that tells this species (the
genus _Tiliqua_) apart from other lizards, and it is where the name comes from.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the tongue comes out after the mouth
has opened, that the mouth stays open while the tongue is out, that the mouth closes after the tongue has been
retracted, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the head rises and the mouth opens
   wide, and then the broad blue tongue is pushed out of the mouth.
2. **Given** a spinner with the tongue out, **When** it is watched further, **Then** the tongue stays out for
   at least 30 % of the cycle and the trunk is inflated.
3. **Given** a spinner with the tongue out, **When** the end of the cycle is watched, **Then** the tongue is
   retracted first, then the mouth closes and the head returns to its original height.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the head, the jaw and the
   tongue do not jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with dark brown bands on a grayish brown ground and a blue tongue in a pink mouth; in mono
it is drawn as a single-color silhouette with the bands, the eye and the inside of the mouth cut out. In both,
the outline (stout trunk, short limbs, large head, tail thick at the base) identifies it as a blue-tongued
skink.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline, the open mouth and the tongue are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** the moment the tongue is out is viewed, **Then** the inside of the
   mouth is pink and the tongue is blue, and both can be told apart from the body color and from the
   background.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the tongue (ink) can be seen inside the open mouth (paper).

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (tongue display / tongue flick / belly walk) and a morph (Normal, Albino,
Hypermelanistic). With nothing specified, it is the Normal morph doing the tongue display.

**Why this priority**: The threat display means "stay away", so in some places a calmer behavior (scent
sampling, walking) is the better fit. Keepers want to pick the morph closest to their own animal.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tongue flick" behavior, **When** one cycle is watched, **Then** the tongue
   tip comes out briefly and goes back in twice, without the mouth gaping.
2. **Given** a spinner with the "tongue flick" or the "belly walk" behavior, **When** it is viewed, **Then**
   the mouth does not gape, the threat tongue does not come out and the trunk does not inflate.
3. **Given** a spinner with the "belly walk" behavior, **When** one cycle is watched, **Then** the four short
   limbs swing back and forth alternately in diagonal pairs, and the trunk stays close to the ground.
4. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
5. **Given** a spinner with the "Albino" morph, **When** it is viewed, **Then** no near-black color and no
   blue tongue are used, and the eye is red.

---

### Edge Cases

- At small sizes (around 16 pixels) the bands, the eye and the limbs may blur together. The silhouette of a
  low, long-bodied lizard with a large head, and the motion of the mouth opening and the blue tongue coming
  out, must remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with the mouth closed, the tongue retracted
  and all four limbs on the ground.
- Even with a higher speed multiplier, the tongue must not look like "flashing" (it goes in and out as a
  change of size).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the blue-tongued skink as seen directly from the side (head to the right).
- **FR-002**: The trunk MUST be a thick, long cylinder with the belly close to the ground. There MUST be four
  limbs, each shorter than the height of the trunk.
- **FR-003**: The head MUST be large with a rounded snout. The tail MUST be shorter than the head and trunk
  together, about as thick as the trunk at its base, and taper toward the tip.
- **FR-004**: The outline MUST be smooth. Spines, a frill, a throat beard, a casque, a dorsal crest and large
  pine-cone-like scales MUST NOT be drawn (smooth scales are a trait of the skink family; this keeps it from
  being mistaken for a bearded dragon or a shingleback).
- **FR-005**: Broad cross bands darker than the ground MUST be drawn on the back and the tail. They MUST NOT be
  lengthwise stripes. One dark streak MUST be drawn behind the eye.
- **FR-006**: In the "tongue display" behavior, it MUST raise the head and open the mouth wide, then push the
  tongue out, keep the tongue out for at least 30 % of the cycle, and close the mouth only after the tongue
  has been retracted (signature behavior).
- **FR-007**: The threat tongue MUST be drawn broad and flat. It MUST NOT be a thin, deeply forked tongue like
  that of a snake or a monitor lizard.
- **FR-008**: In the "tongue display" behavior, the trunk MUST be inflated while the tongue is out.
- **FR-009**: The mouth MUST NOT be held wide open without the tongue out (so that it is not mistaken for
  gaping to regulate body temperature; in this species the gape is a threat made to show the tongue).
- **FR-010**: In the "tongue flick" behavior, the tongue tip MUST come out briefly and go back in twice per
  cycle, with the jaw drawn still. The mouth MUST NOT gape, the threat tongue MUST NOT come out and the trunk
  MUST NOT inflate.
- **FR-011**: In the "belly walk" behavior, the four limbs MUST swing back and forth alternately in diagonal
  pairs (near forelimb with far hind limb, far forelimb with near hind limb). The trunk MUST NOT be lifted
  high off the ground. The mouth MUST NOT open and the tongue MUST NOT come out.
- **FR-012**: In every behavior, the tail MUST NOT be wagged, rattled at the tip or curled (no such signal
  could be confirmed for this species).
- **FR-013**: The color default (Normal) MUST be drawn with a grayish brown ground, dark brown bands, a pink
  mouth interior and a blue tongue. The Normal tongue MUST NOT be pink (a pink tongue is a trait of a
  different species, the pink-tongued skink, or of the Albino).
- **FR-014**: Mono MUST fill the body and the tongue with a single color and draw the bands, the eye, the
  streak behind the eye and the inside of the mouth in the paper (cut-out) color.
- **FR-015**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-016**: The "Albino" morph MUST NOT use near-black colors. The eye MUST be red, and the tongue MUST be
  drawn pink, not blue.
- **FR-017**: The "Hypermelanistic" morph MUST draw both the body and the bands in near-black colors, and the
  eye black too (not pure black, so that the outline does not disappear on a dark background).
- **FR-018**: A morph MUST change only the colors and the strength of the pattern, and MUST NOT change the
  shape or the motion. When adding a morph that is not in the table above, confirm that it really exists and
  write it into the spec.

### Key Entities

- **Blue-tongued skink spinner**: one of the "spinners" of the spinner core. Its species ID is
  `blue-tongued-skink`.
- **Palette**: body (grayish brown), bands (dark brown), eye (dark), mouth interior (pink), tongue (blue).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains, once each and in this order: the mouth opens, the
  tongue comes out, the tongue stays out, the tongue is retracted, the mouth closes.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no spines, frill, beard, casque, thin forked tongue or curled tail.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 3 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors.

## Assumptions

- The default colors and pattern are based on an adult of the nominate subspecies (the eastern blue-tongued
  skink, _T. s. scincoides_). The differences between the subspecies (northern and Tanimbar blue-tongued
  skinks) and regional color variation are out of scope.
- The number of bands is reduced for the design (the real animal has 6–9 between the neck and the hips and
  7–10 on the tail).
- Two single morphs were chosen besides Normal. T+ Albino (melanin is reduced but not absent) is traded, but
  its tongue color could not be confirmed from a source, so it is out of scope. Combination morphs and the
  color lines known from the northern blue-tongued skink (Caramel, Sunset and others) are out of scope too.
  The colors are representative colors for the design, not a reproduction of individual variation.
- The sound of the threat (hissing) is not expressed. Inflating or flattening the body is shown only as what
  can be seen from the side: the trunk gets taller.
- The frequency of the tongue flicks, the walking speed and the length of the threat display are a
  stylization for the design, not a reproduction of the real thing. The sideways bending of the body while
  walking cannot be seen from directly side-on, so it is not drawn.
- During a tongue flick the jaw is drawn still. Whether the lips stay shut or part slightly to let the tongue
  out could not be confirmed from a source, and a slight parting could not be seen at this size. The behavior's
  description therefore says only that the mouth does not gape; it does not say that the mouth is closed.
- The target of the threat (a predator) is not drawn.

## Sources

- Body (stout body, short legs, total length upwards of 60 cm), tongue color (blue-violet to cobalt blue),
  carrying scent molecules with the tongue to the organ in the roof of the mouth, the threat (it may hiss,
  lunge, inflate and display its blue tongue), the three subspecies, and that breeders have developed albino
  (mostly white) and melanistic (mostly black) varieties:
  [Tiliqua scincoides — Wikipedia](https://en.wikipedia.org/wiki/Tiliqua_scincoides)
- Colors and pattern (silvery gray with broad dark brown or blackish bands across the back and tail; a black
  stripe between the eye and the ear in coastal animals), total length almost 600 mm of which about 360 mm is
  head and body, the order of the threat (it turns toward the threat, opens its mouth wide and sticks out its
  broad blue tongue, which contrasts with the pink mouth; if the threat does not go away it may hiss and
  flatten the body to look bigger), and that it is not very agile:
  [Eastern Blue-tongue Lizard — Australian Museum](https://australian.museum/learn/animals/reptiles/eastern-blue-tongue-lizard/)
- That the full display is triggered in the final stages of a predator's attack, and that the rear of the
  tongue is the most luminous (it reflects ultraviolet strongly): Badiane, A., Carazo, P., Price-Rees, S. J.,
  Ferrando-Bernal, M. & Whiting, M. J. (2018) "Why blue tongue? A potential UV-based deimatic display in a
  lizard." _Behavioral Ecology and Sociobiology_ 72(7), 104.
  [doi:10.1007/s00265-018-2512-8](https://doi.org/10.1007/s00265-018-2512-8) (bibliographic details confirmed
  with Crossref. The full text could not be read; the content was checked against summaries by the authors'
  institution and in the press. The animals in the experiment were the northern subspecies)
- Protruding the blue tongue in the defensive display: Abramjan, A., Bauerová, A., Somerová, B. & Frynta, D.
  (2015) "Why is the tongue of blue-tongued skinks blue? Reflectance of lingual surface and its consequences
  for visual perception by conspecifics and predators." _The Science of Nature_ 102(7–8), 42.
  [doi:10.1007/s00114-015-1293-4](https://doi.org/10.1007/s00114-015-1293-4) (bibliographic details confirmed
  with Crossref. The full text could not be read. The zoo fact sheet below cites this paper)
- The list of behaviors (protrudes the flat blue tongue, inflates or flattens the body, hisses; usually slow;
  heavy body and short limbs; the body usually touches the ground) and the pattern (the nominate subspecies has
  6–9 bands between the neck and the hips and 7–10 on the tail; often a dark streak from the eye to the ear):
  [Eastern Blue-tongued Skink Fact Sheet: Behavior — San Diego Zoo Wildlife Alliance Library](https://ielc.libguides.com/sdzg/factsheets/eastern-blue-tongued-skink/behavior),
  [the same: Physical Characteristics](https://ielc.libguides.com/sdzg/factsheets/eastern-blue-tongued-skink/characteristics)
- That it waddles because its legs are short, the threat (opens the mouth, sticks out the blue tongue, puffs
  up the body and hisses loudly) and the smooth scales:
  [Tiliqua scincoides — Animal Diversity Web](https://animaldiversity.org/accounts/Tiliqua_scincoides/)
- Walking with the belly dragging: Curth, S., Fischer, M. S. & Nyakatura, J. A. (2014) "Ichnology of an Extant
  Belly-Dragging Lizard—Analogies to Early Reptile Locomotion?" _Ichnos_ 21(1), 32–43.
  [doi:10.1080/10420940.2013.877006](https://doi.org/10.1080/10420940.2013.877006) (bibliographic details
  confirmed with Crossref. The publisher's page refuses automated requests (HTTP 403), and neither the full
  text nor the abstract could be opened; that the subject is _Tiliqua scincoides_ and that the trackway was
  made "during continuous belly-walking" is known only from a search engine's excerpt of the abstract. Moving
  the limbs in diagonal pairs is drawn as the way lizards walk in general; it was not confirmed from a source
  about this species)
- Flicking the tongue in and out to collect scent particles from the air (said to be up to 300 times an hour),
  and that the blue tongue stands out in the pink mouth:
  [Blue-Tongued Skink — Connecticut's Beardsley Zoo](https://beardsleyzoo.org/animals/blue-tongued-skink/)
  (a zoo's explainer; not confirmed in the primary ethology literature)
- Morphs: Albino (T−; lacks melanin, generally white or yellow, sometimes with shades of lavender or purple,
  with bright red eyes), Hypermelanistic (excess melanin, almost jet black all over, with black eyes), and
  that T+ Albino is traded:
  [Eastern Blue-tongued Lizard — Kellyville Pets](https://www.kellyvillepets.com.au/products/eastern-blue-tongue)
  (an Australian pet retailer's explainer; not confirmed in the primary genetics literature. On 2026-12-20 the
  page answered automated requests with HTTP 429, so it could not be reopened; the statements above were
  checked against a search engine's excerpts of the page)
- That an albino's tongue is pink:
  [Albino blue-tongue lizard's arrival at Australian Reptile Park — Newcastle Herald](https://www.newcastleherald.com.au/story/6597129/albino-blue-tongue-lizards-arrival-hailed-as-a-once-in-a-lifetime/)
  (a news report about one animal rescued from the wild; whether it holds for every captive albino line is
  unconfirmed)
- **What could not be confirmed**: the tongue color of the Hypermelanistic morph (the retailer's explainer
  describes only the body and the eyes; it is drawn blue, as in the default), the tongue color of T+ Albino
  (so that morph is left out), whether the tail is used in any signal (none was found, so the tail does not
  move), the limb coordination of this species while walking (see the _Ichnos_ entry above), and whether the
  lips part during a scent-sampling tongue flick (no source describes the jaw position; see Assumptions).
