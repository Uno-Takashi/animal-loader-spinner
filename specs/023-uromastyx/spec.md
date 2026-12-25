# Feature Specification: Spiny-tailed lizard spinner

**Feature Branch**: `023-uromastyx` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Spiny-tailed lizard (Saharan spiny-tailed lizard, Saharan uromastyx) / トゲオアガマ (サハラトゲオアガマ; sold as "ゲイリートゲオアガマ")                               |
| Scientific name              | _Uromastyx geyri_                                                                                                                                                      |
| Classification               | Squamata, Agamidae                                                                                                                                                     |
| Distribution                 | Rocky desert in parts of Algeria, Mali and Niger                                                                                                                       |
| Why chosen                   | Spiny-tailed lizards are imported into Japan as pets. The Saharan species is the one whose bright red and yellow males are sold by color; it stands for the genus here |

The species ID is `uromastyx` (the genus name, which keepers use as the common name). The spinner draws one
species, _Uromastyx geyri_; it does not mix in the features of other species of the genus.

What makes this species distinctive (what the motion and the shape take in):

- **A tail covered in whorls of spines**: the tail is short, broad and heavy, and covered in ring-like rows
  (whorls) of spines that point outward and backward. It is the origin of both the English and the Japanese
  name (トゲオ = "spiny tail").
- **Lashes the tail in defense**: when something threatens it, it swings the heavy tail from side to side at
  the attacker.
- **Basks, and changes color as it warms**: it spends the morning basking. When cool it looks dull and dark;
  as it warms up the colors turn lighter and brighter.
- **A chunky, wide, flattened body and a short head**: the torso is broad and flat, the head is short, blunt
  and deep (tortoise-like), and the limbs are stout.
- **Bright color forms**: most individuals are tan, but large dominant males come in two color forms, red
  (red-orange) and yellow, with lighter spots on the back.

## Behavior options (`behavior`)

| ID          | Name      | Description                                                                                                                                                                                          | Default |
| ----------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `tail-lash` | Tail lash | Lashes the spiny tail from side to side in bursts, as it does to drive off an attacker. The lash travels down the tail like a whip. The body colors stay bright                                      | ✔       |
| `bask`      | Basking   | Lies still and warms up: the dull, dark body turns bright and the spots on the back and the seams of the tail come out, stays bright for a while, then the cycle starts over. The tail does not move |         |

In either behavior, the torso breathes.

The two behaviors have different meanings (defense against a threat / undisturbed warming) and are never
mixed: the tail does not lash while basking, and the colors do not dull while lashing.

## Morph options (`morph`)

_Uromastyx geyri_ has no morphs fixed by captive breeding. The options below are **natural color forms of
wild animals, not breeds**: the two color forms of dominant adult males, which the trade sells by color
("red", "yellow"), and the tan coloration of most other individuals (females included). Only the colors
differ; the shape and the motion are the same.

| ID       | Name   | Appearance                                                                                | Default |
| -------- | ------ | ----------------------------------------------------------------------------------------- | ------- |
| `red`    | Red    | Reddish to pumpkin orange, with lighter yellow-orange spots on the back (a dominant male) | ✔       |
| `yellow` | Yellow | Bright yellow, with lighter pale-yellow spots on the back (a dominant male)               |         |
| `tan`    | Tan    | Pale tan, with brown freckles on the back (most individuals; females are this color)      |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a spiny-tailed lizard by its spiny tail and the tail lash (Priority: P1)

A person looking at the spinner sees a wide-bodied lizard with a short head from directly above. Its thick tail
has saw-toothed edges made of rows of spines, and it lashes that tail from side to side in bursts. The motion
repeats without a break and conveys that something is loading.

**Why this priority**: The spiny tail and its use as a weapon are what the genus is named for, and they are
the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the tail swings to both sides, that
the outer part of the tail follows the base with a delay, and that the pose does not jump at the seam of the
cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tail lashes to the left and to
   the right in two bursts, with a short pause (tail straight) after each burst.
2. **Given** a spinner on screen, **When** a lash is watched, **Then** the base of the tail moves first and the
   tip follows (a whip-like motion).
3. **Given** a spinner on screen, **When** the tail is viewed, **Then** both edges of the tail are saw-toothed
   (rows of spines) and the tail is as wide as the hips at its base.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the tail and the body do not
   jump at the seam, and the tail never leaves the frame.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn in the red-orange of a dominant male with lighter spots; in mono it is drawn as a
single-color silhouette with the spots, the seams between the tail whorls and the eyes cut out. In both, the
outline (wide body, short blunt head, thick spiny tail) identifies it as a spiny-tailed lizard.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the tail lash are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is red-orange, the spots on the back
   are a lighter yellow-orange, and the seams between the tail whorls are a darker shade of the body color.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and the saw-toothed tail and its motion can be seen.

---

### User Story 3 - Choose a behavior and a color form (Priority: P3)

A developer chooses a behavior (tail lash / basking) and a color form (Red, Yellow, Tan). With nothing
specified, it is the Red form doing the tail lash.

**Why this priority**: Keepers want to pick the color closest to their own animal. The behavior options let
the spinner be matched to the situation (basking is a calm alternative to the defensive lash).

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "basking" behavior in color, **When** one cycle is watched, **Then** the body
   starts dull and dark, turns bright, stays bright, and returns to dull at the end of the cycle.
2. **Given** a spinner with the "basking" behavior, **When** the spots on the back and the seams between the
   tail whorls are watched, **Then** they are faint while the body is dull and fully visible while it is
   bright (in mono too, where the body color cannot change).
3. **Given** a spinner with the "basking" behavior, **When** the tail is watched, **Then** it does not move.
4. **Given** a spinner with the "tail lash" behavior, **When** the body is watched, **Then** its color does not
   change.
5. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the spots, the toes and the individual spines may blur together. The
  silhouette of a wide lizard with a short head and a thick tapering tail, and the swing of the tail, must
  remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with the tail straight, the body in its
  bright color, and the spots and the tail seams fully visible.
- In mono the body color cannot change, so the basking behavior must still show a change (the spots and the
  tail seams fading in and out, and the breathing).
- At the widest point of the lash, the tail tip must stay inside the frame.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the spiny-tailed lizard as seen from directly above (head at the top).
- **FR-002**: The tail MUST be drawn as a row of whorls, each ending in a spine that sticks outward and
  backward on both sides, so that both edges of the tail are saw-toothed. The tail MUST be about as wide as
  the hips at its base, taper toward the tip, and be shorter than the head and torso together. The number of
  whorls drawn MUST be within the range of the real animals (10–30).
- **FR-003**: The torso MUST be wide (clearly wider than the head) and the head MUST be short and blunt, with
  an eye on each side.
- **FR-004**: The four limbs MUST be stout, with short toes drawn as thin lines. The toe tips MUST NOT be
  spread into fans or suction-cup shapes.
- **FR-005**: In the "tail lash" behavior, the tail MUST swing to both sides in bursts, with the tail straight
  between bursts, and the swing MUST reach the outer parts of the tail later than the base (signature
  behavior).
- **FR-006**: In the "tail lash" behavior, the body color MUST NOT change and the spots MUST NOT fade (a
  lizard lashing its tail is not shown as cool and dull).
- **FR-007**: In the "basking" behavior, in color, the body MUST go from a dull, dark shade of its color to
  the bright color, stay bright for a part of the cycle, and return to dull at the end of the cycle. The
  change MUST be gradual (no flashing).
- **FR-008**: In the "basking" behavior, the spots on the back and the seams between the tail whorls MUST be
  faint while the body is dull and fully visible while it is bright, in color and in mono.
- **FR-009**: In the "basking" behavior, the tail MUST NOT move.
- **FR-010**: In every behavior, the torso MUST breathe (a small change in width).
- **FR-011**: The spinner MUST NOT draw any of the following:
  - a burrow, rocks, the sun, a heat lamp, an attacker or any other scenery;
  - the tail blocking a burrow entrance (see Assumptions);
  - a tail that breaks off or regrows (nothing in the sources shows this species shedding its tail);
  - a dorsal crest, a beard or a throat fan (it has none);
  - spines on the torso or the head (the spines are on the tail);
  - an open mouth, a tongue, or food.
- **FR-012**: The color default (Red) MUST be drawn with a red-orange body, lighter yellow-orange spots on the
  back and darker seams between the tail whorls.
- **FR-013**: Mono MUST fill the body with a single color and draw the spots, the seams between the tail
  whorls and the eyes in the paper (cut-out) color.
- **FR-014**: The "Yellow" morph MUST be drawn with a bright yellow body and lighter spots. The "Tan" morph
  MUST be drawn with a pale tan body and darker brown freckles in place of the lighter spots.
- **FR-015**: A morph MUST change only the colors, and MUST NOT change the shape or the motion. Each morph
  MUST have its own dull shade for the "basking" behavior. When adding a morph that is not in the table above,
  confirm that it really exists and write it into the spec.
- **FR-016**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Spiny-tailed lizard spinner**: one of the "spinners" of the spinner core. Its species ID is `uromastyx`.
- **Palette**: body (red-orange), spots (lighter), tail seams (darker), eyes (dark), and the dull shade of the
  body used while it is cool.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "tail lash" behavior contains two bursts of lashes to both sides and two
  pauses with the tail straight.
- **SC-002**: Every part is in the same position and has the same color at the start and the end of the cycle
  (no jump at the seam).
- **SC-003**: The artwork contains no scenery, no crest, no beard and no spines outside the tail.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 2 behaviors × 3 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors.
- **SC-007**: The artwork stays inside the frame at every moment of both behaviors.

## Assumptions

- The genus _Uromastyx_ has more than a dozen species. This spinner draws _Uromastyx geyri_ because it is the
  species sold by color form (red, yellow). Which species of the genus is the most common in the Japanese
  trade could not be confirmed with figures (see Sources).
- The default (Red) is the color of a large dominant male. In nature most individuals are tan; the default
  was chosen as the color the species is known and sold for.
- The fine dark network that surrounds the light spots on real animals is not drawn; the back is drawn as the
  body color with lighter spots.
- Ten whorls are drawn. Real animals of the genus have 10–30; the number is a stylization for the design.
- The number, speed and angle of the lashes are a stylization for the design, not a reproduction of the real
  thing. The hissing and the open mouth that are said to accompany the lash are not drawn (they cannot be
  shown from directly above).
- The speed of the color change while basking is a stylization: a real animal takes minutes to warm up, not
  seconds. The dull shades are representative colors for the design.
- **Retreating into a burrow and blocking the entrance with the tail is not offered as a behavior.** The
  sources only say that the tail "is said to" work as a burrow blocker, or list it as one of several
  explanations for the spines; it could not be confirmed as an observation, in this species or in the genus.
  It would also require drawing scenery (a burrow), which the spinners do not do.
- Flattening the body against the ground while basking is not drawn. It could not be confirmed for this genus
  (the source found for that posture describes a different lizard, _Uta stansburiana_).

## Sources

Every URL below was opened on 2026-12-24 and returned HTTP 200 unless noted.

- Scientific name, common names, distribution (Algeria, Mali, Niger), rocky desert, size (about 34 cm), "one
  of the brightest-colored species of the genus", "usually beige or orange with lighter spots", the red and
  yellow forms ("color being their only difference"), females paler and tan with "freckling" on the back:
  [Uromastyx geyri — Wikipedia](https://en.wikipedia.org/wiki/Uromastyx_geyri),
  [Uromastyx geyri — The Reptile Database](https://reptile-database.reptarium.cz/species?genus=Uromastyx&species=geyri)
  (the Reptile Database page was only checked to open; its text was not read)
- "Most individuals are tan, but the biggest, dominant males occur in two main color phases: yellow and
  red-orange"; "look their best when heated up":
  [Herp Queries With Bill Love: Can The Uromastyx Become As Popular As The Bearded Dragon? — Reptiles Magazine](https://reptilesmagazine.com/herp-queries-with-bill-love-can-the-uromastyx-become-as-popular-as-the-bearded-dragon/)
  (a column for keepers)
- The tail "covered in 10 to 30 transverse, parallel rows of posterodistally projecting spines" called
  whorls; "a proportionally short, broad tail"; "rather chunky, short-headed and wide-bodied"; the tail "is
  said to function as a 'burrow blocker' and also to be lashed from side to side when deterring would-be
  attackers"; "individuals change colour according to temperature and time of day":
  [The Tet Zoo Guide to Mastigures — Tetrapod Zoology (D. Naish)](https://www.tetzoo.com/blog/2018/8/28/the-tet-zoo-guide-to-mastigures)
  (a zoologist's review article about the genus, not a primary observation; it does not single out
  _U. geyri_)
- The tail "is able to be swung at an attacker with great velocity, usually accompanied by hissing"; "During
  cool weather they appear dull and dark, but the colors become lighter in warm weather, especially when
  basking": [Uromastyx — Wikipedia](https://en.wikipedia.org/wiki/Uromastyx) (the article cites Capula &
  Behler (1989) _Simon & Schuster's Guide to Reptiles and Amphibians of the World_ for the tail, and a
  hobbyist website for the color change; neither was read directly)
- The Japanese name サハラトゲオアガマ; "体形は太く扁平" (the body is thick and flattened); "外敵に襲われると尾を振ったり
  …威嚇したり、巣穴へ急いで逃げ込んだりする" (when attacked it swings its tail, threatens, or hurries into its burrow);
  the uses of the spiny tail given as hypotheses (a lid for the burrow, an anchor against the burrow wall, a
  weapon); imported into Japan as pets:
  [トゲオアガマ属 — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%83%88%E3%82%B2%E3%82%AA%E3%82%A2%E3%82%AC%E3%83%9E%E5%B1%9E)
  (it cites Ebinuma (2005) and Futaki (2009) in _Creeper_ No. 46; neither was read directly)
- Basking outside the burrow, using the spiny tail to defend itself when attacked outside the burrow, "the
  colors also change with stress level and body temperature" — in a related species of the same genus,
  _Uromastyx acanthinura_:
  [Uromastyx acanthinura — Animal Diversity Web](https://animaldiversity.org/accounts/Uromastyx_acanthinura/)

What could not be confirmed:

- **No primary literature (field study or paper) was found for the tail lash, the basking color change or the
  burrow blocking in _Uromastyx geyri_ itself.** All three statements come from secondary sources about the
  genus as a whole, or about related species. A Crossref search for papers on tail use in burrow defense by
  _Uromastyx_ returned nothing relevant, so no DOI is cited.
- That the tail is used to block the burrow entrance: only reported as "is said to" (Tet Zoo), as one of
  several hypotheses (Japanese Wikipedia) and as sleeping "with their tails closest to the opening" (English
  Wikipedia, citing a book that was not read). It is therefore not drawn.
- Which _Uromastyx_ species is the most common in the Japanese pet trade, and whether the red or the yellow
  form is the more common one in Japan: no figures were found. Two pages that might bear on this could not be
  opened from the working environment (HTTP 403) and are **not** used as sources: a CITES Animals Committee
  document on the trade in _Uromastyx_ (`cites.org/sites/default/files/eng/com/ac/22/E22-10-2-A6d.pdf`) and
  the product pages of a Japanese reptile shop that lists "ゲイリートゲオアガマ" by color.
- A zoo page about this species (Phoenix Zoo, "Saharan spiny-tailed lizard") also returned HTTP 403 and is not
  used.
- The direction of the color change (dull and dark when cool, lighter when warm) rests on the English
  Wikipedia article and its hobbyist source; the other sources only say that the color changes with
  temperature.
