# Feature Specification: Japanese pond turtle spinner

**Feature Branch**: `019-japanese-pond-turtle` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Japanese pond turtle / ニホンイシガメ (juveniles are nicknamed "ゼニガメ", "zenigame", "coin turtle")   |
| Scientific name              | _Mauremys japonica_                                                                                     |
| Classification               | Testudines, Cryptodira, Geoemydidae                                                                     |
| Distribution                 | Endemic to Japan. Rivers, ponds, marshes and rice paddies of Honshu, Shikoku, Kyushu and nearby islands |
| Why chosen                   | A waterside turtle found only in Japan, familiar for centuries from the country's rivers and ponds      |

What makes this species distinctive (what the motion and the shape take in):

- **Basks**: on sunny days it sits in the sun on stones and driftwood near the water. Basking freshwater
  turtles take a pose with the neck and the limbs stretched all the way out.
- **Swims**: it is a semi-aquatic turtle that leans strongly toward the water, and the webbing between its
  toes reaches the toe tips. Freshwater turtles paddle with all four limbs like oars, pairing a forelimb with
  the opposite hind limb (the two diagonal limbs) and alternating left and right.
- **Shell with a serrated rear edge**: the rear edge of the carapace (the rear marginal scutes) is pointed
  like the teeth of a saw, and there is a small notch right above the tail (in old animals the teeth wear
  down and become indistinct).
- **A single keel**: the carapace is a flat oval with just one low ridge (keel) along the middle of the back.
  The closely related Reeves' turtle (_Mauremys reevesii_) has three keels.
- **Yellowish-brown shell and head, dark limbs**: the carapace and the head are yellowish brown (it varies
  between individuals from orange-brown to dark brown). The limbs and the tail are dark brown to black.
- **Fairly slender limbs and a long tail**: the limbs are rather slender and the tail is long. They are not
  the thick, club-shaped limbs of Hermann's tortoise ([006](../006-hermann-tortoise/spec.md)).

## Behavior options (`behavior`)

| ID     | Name | Description                                                                                                                                                                                                                                                                                                        | Default |
| ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `bask` | Bask | Stretches out the neck, which was drawn back, then stretches out the limbs one at a time and spreads the webbing. Holds the fully stretched pose for a while, then relaxes and draws back. The head and the limbs are never hidden completely inside the shell                                                     | ✔       |
| `swim` | Swim | Paddles with all four limbs, keeping the neck and the limbs stretched out. The two diagonal limbs (left fore and right hind, right fore and left hind) move as a pair, alternating left and right. The webbing spreads on the backward stroke and folds on the forward return. The body and the tail sway a little |         |

The two belong to different situations (out of the water and still / in the water and moving), so they are
separate behaviors and are not mixed within one behavior.

## Morph options (`morph`)

It is treated as a wild species, with only the wild type. Both wild-caught and captive-bred animals are
traded, but no fixed morph with a widely used trade name could be confirmed. The individual variation in
body color (orange-brown to dark brown) is not drawn as separate options.

| ID       | Name               | Appearance                                                            | Default |
| -------- | ------------------ | --------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Yellowish-brown shell and head. The limbs and the tail are dark brown | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a waterside turtle basking with its neck and limbs stretched out (Priority: P1)

A person looking at the spinner sees a Japanese pond turtle from directly above. It stretches out its neck,
stretches out its limbs one at a time and spreads its webbing, holds the fully stretched pose for a while,
and relaxes again. The slow stretching and drawing back repeats without a break and conveys that something is
loading.

**Why this priority**: Basking is the behavior that stands for waterside turtles and the one most often seen.
The pose with the neck and the limbs stretched out, the spread webbing and the serrated rim of the shell tell
the viewer, by the outline, that this is a Japanese pond turtle and not a tortoise.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the neck stretches out first, that
the limbs stretch out one at a time in order, that the webbing spreads after a limb is out, that the head and
the limbs are never hidden completely inside the shell, and that the pose does not jump at the seam of the
cycle.

**Acceptance Scenarios**:

1. **Given** the start of the cycle, **When** it is viewed, **Then** the neck and the limbs are drawn back,
   but the head and the feet are visible outside the shell.
2. **Given** the drawn-back state, **When** the cycle continues, **Then** the neck stretches straight forward
   first.
3. **Given** the neck has stretched out, **When** the cycle continues, **Then** the limbs stretch out one at
   a time in order, and the webbing of each stretched limb spreads.
4. **Given** everything is stretched out, **When** the cycle continues, **Then** it holds that pose for a
   while.
5. **Given** the hold has ended, **When** the cycle continues, **Then** the limbs and the neck draw back
   about as slowly as they stretched out (they are not pulled in quickly).
6. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the neck and the limbs do
   not jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a yellowish-brown shell and head and dark brown limbs and tail. In mono the shell,
the head and the limbs are filled with a single color, and the seams between the scutes, the keel and the
eyes are drawn in the paper (cut-out) color. In both, the flat shell with the serrated rear edge, the webbed
feet and the long tail identify it as a Japanese pond turtle.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
serrated rear edge of the shell, the webbed feet and the motion of the neck and the limbs are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the shell and the head are yellowish brown,
   and the limbs and the tail are a darker brown.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the shell
   with the serrated edge and the webbed feet can be made out on both, and the motion of the neck and the
   limbs can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (bask / swim). With nothing specified, it is the Normal morph basking. There
is only the one wild-type morph, so choosing it does not change the appearance.

**Why this priority**: The behavior options let the spinner be matched to the situation (the slow, paced
"bask" and the uninterrupted "swim").

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the artwork (shape
and colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "swim" behavior, **When** one cycle is watched, **Then** the left fore and
   right hind limbs move together, the right fore and left hind limbs move together, and the two pairs are
   half a cycle apart.
2. **Given** a spinner with the "swim" behavior, **When** one limb is watched, **Then** the webbing is spread
   while the limb strokes backward and folded while it returns forward.
3. **Given** a spinner with the "swim" behavior, **When** one cycle is watched, **Then** the neck and the
   limbs are never drawn back.
4. **Given** a spinner with the "bask" behavior, **When** the limbs are watched, **Then** they only stretch
   out and draw back; they do not swing back and forth as in paddling, and the body does not sway.
5. **Given** either behavior, **When** the shell is watched, **Then** the shape of the shell and the layout
   of the scutes are the same, and the shell does not stretch or shrink.

---

### Edge Cases

- At small sizes the seams between the scutes, the keel and the claws may blur together. What must remain is
  an oval shell from which a long neck and limbs that widen at the end (webbed) stretch out and draw back
  (when swimming, the limbs swing back and forth).
- With reduced motion (prefers-reduced-motion), every behavior stops in the pose with the neck and the limbs
  fully stretched out and the webbing spread (the basking pose).
- In "bask", the time during which both the neck and the limbs are drawn back is a very small part of the
  cycle (a long drawn-back time would look stopped).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the Japanese pond turtle as seen from directly above (head at the top).
- **FR-002**: The shell MUST be drawn as a flat oval whose rear edge (the five rear marginal scutes on each
  side) is pointed like the teeth of a saw, with a small notch right above the tail. The front and side edges
  MUST be smooth. The rear edge MUST NOT be left as a smooth oval (it is the outline that identifies this
  species).
- **FR-003**: The shell MUST show 5 scutes along the middle of the back (vertebrals), 4 on each side of them
  (costals) and 25 around the rim (1 nuchal + 12 pairs of marginals), and exactly one keel along the middle
  of the back. Three keels MUST NOT be drawn (a feature of Reeves' turtle).
- **FR-004**: Each limb MUST be drawn more slender than a tortoise's, ending in a foot with webbing that
  joins the toes all the way to their tips. Thick, club-shaped limbs, separate toes without webbing (features
  of land-dwelling turtles) and flipper-shaped forelimbs (a feature of sea turtles) MUST NOT be drawn.
- **FR-005**: The tail MUST be drawn thin and long.
- **FR-006**: A red patch on the head (a feature of the red-eared slider) and yellow-green stripes on the
  head (a feature of Reeves' turtle) MUST NOT be drawn.
- **FR-007**: The shell MUST be drawn on top of the head, the limbs and the tail, and what is under it MUST
  NOT show through. The shell MUST NOT stretch or shrink and MUST NOT be shed (the shell is a rigid case
  fused to the backbone and the ribs).
- **FR-008**: One cycle of the "bask" behavior MUST run in the order "drawn back → the neck stretches out →
  the limbs stretch out one at a time → the webbing spreads → holds fully stretched → relaxes and draws back"
  (signature behavior).
- **FR-009**: In the "bask" behavior, the head and the feet MUST NOT be hidden completely inside the shell.
  Drawing back MUST take at least half as long as stretching out (a quick withdrawal is a defensive movement,
  the opposite in meaning of relaxed basking).
- **FR-010**: The neck MUST stretch out and draw back straight along the front-to-back axis of the shell. The
  neck MUST NOT fold sideways (the way side-necked turtles retract).
- **FR-011**: In the "swim" behavior, the four limbs MUST swing back and forth about their bases, with the
  two diagonal limbs (left fore and right hind, right fore and left hind) moving together and the two pairs
  half a cycle apart. The left and right forelimbs MUST NOT stroke at the same time (the flapping stroke of
  sea turtles).
- **FR-012**: In the "swim" behavior, the webbing MUST be spread while a limb strokes backward and folded
  while it returns forward.
- **FR-013**: In the "swim" behavior, the neck and the limbs MUST NOT be drawn back. In the "bask" behavior,
  the swimming motion (limbs swinging back and forth, the body and the tail swaying) MUST NOT be mixed in.
- **FR-014**: Color MUST be drawn with a yellowish-brown shell and head and darker brown limbs and tail.
- **FR-015**: Mono MUST fill the shell, the head, the limbs and the tail with a single color and draw the
  seams between the scutes, the keel and the eyes in the paper (cut-out) color.
- **FR-016**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-017**: There MUST be only the one wild-type morph (Normal). Morphs whose existence has not been
  confirmed, and options for individual variation, MUST NOT be added.
- **FR-018**: The artwork without animation (the pose it stops in under reduced motion) MUST have the neck
  and the limbs fully stretched out and the webbing spread.

### Key Entities

- **Japanese pond turtle spinner**: one of the "spinners" of the spinner core. Its species ID is
  `japanese-pond-turtle`.
- **Palette**: shell (yellowish brown), seams between the scutes and keel (dark brown), head and neck
  (yellowish brown), limbs and tail (dark brown), eyes (dark).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "bask" behavior contains, in order, the stages: the neck stretches out, the
  limbs stretch out in turn, the webbing spreads, it holds, it draws back.
- **SC-002**: Within one cycle of the "swim" behavior, the two limbs of each diagonal pair move in step, and
  the left and right forelimbs are half a cycle apart.
- **SC-003**: In every behavior, every part is in the same position at the start and the end of the cycle (no
  jump at the seam).
- **SC-004**: The artwork and the motion contain no smooth rear edge, no three keels, no club-shaped limbs,
  no toes without webbing, no flipper-shaped forelimbs, no red patch or yellow-green stripes on the head, no
  neck folding sideways, no see-through shell and no stretching or shrinking shell.
- **SC-005**: The mono variant is recognizable on both a white and a black background.
- **SC-006**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-007**: Both behaviors can be displayed; changing the behavior changes the motion and does not change
  the artwork.

## Assumptions

- The palette is based on a young adult with a yellowish shell. The dark shell and worn rear edge of old
  animals, the dark blotches and growth rings on each scute, the dark spots on the sides of the head, the
  pale yellow outer border of the limbs, and the three keels and proportionally long tail of hatchlings
  ("zenigame") are out of scope.
- The sources give the limbs and the tail as "dark brown to black", but they are drawn in a brown that is
  not too close to black, so that the outline survives on a dark background.
- The scutes of the rim are drawn as 25 equal divisions (the real nuchal scute is smaller than the
  marginals). The teeth of the rear edge are drawn larger than life so that they stay in the outline at small
  sizes.
- In "bask", the order "neck → limbs one at a time", and the frequency and speed of the stretching and
  drawing back, are a stylization for the design, not a reproduction of the real thing (a real basking turtle
  stays in the stretched pose without moving for a long time). The behavior description shipped with the
  component states only what was confirmed (it suns itself on stones and driftwood near the water; basking
  turtles hold the neck and the limbs stretched out).
- The basking site (a stone, driftwood), the sun, the water surface and ripples are not drawn. Travel while
  swimming (a change of position) is not drawn.
- The swing angle of the limbs, the amount by which the webbing folds, and the sway of the body and the tail
  while swimming are a stylization for the design, not a reproduction of the real thing.
- A view from directly above cannot show the vertical S-bend of the neck, so only "it stretches out and draws
  back straight, front to back" is shown.
- Withdrawing into the shell for protection is common to hidden-necked turtles (Cryptodira), but no
  description of it for this species could be confirmed in the sources, and it would overlap with the
  signature behavior of Hermann's tortoise (006), so it was not made a behavior. Walking on land (it moves
  between waters overland), hibernation and the male's courtship display (waving the forelimbs alternately in
  front of the female's face) are confirmed for this species but are out of scope.

## Sources

- Carapace heavily serrated at the rear with a small notch, a single low medial keel, vertebrals broader than
  long, a rather small head, light brown head skin, dark brown limbs and tail, lives in fresh waters with
  slow currents:
  [Mauremys japonica — Turtles of the World (Naturalis)](https://turtles.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=8072)
- Webbing developed between the toes all the way to the toe tips, rather slender limbs and a long tail, an
  intermittent keel on the vertebral scutes, the outer edge of the rear marginal scutes pointed like a saw
  and indistinct in old animals, individual variation in carapace color (orange-brown to dark brown),
  yellowish-brown head, black or dark brown limbs and tail, endemic to Japan and its distribution, both
  wild-caught and captive-bred animals are traded, juveniles are called "zenigame", the male's courtship
  display with the forelimbs:
  [ニホンイシガメ — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%82%A4%E3%82%B7%E3%82%AC%E3%83%A1)
- Yellowish shell, the serration of the rear edge of the shell in young animals (worn away in old ones), suns
  itself on stones and driftwood near the water on sunny days, hibernates under stones in the water or among
  fallen leaves:
  [ニホンイシガメ — 生きもの図鑑 (Honda)](https://www.honda.co.jp/outdoor/adventure/nihonishigame.html)
  (a field guide on a company's site; not primary literature)
- The pose of a basking turtle (neck and limbs stretched all the way out): McKnight, D. T., Wirth, W.,
  Schwarzkopf, L. & Nordberg, E. J. (2021) "Leech removal is not the primary driver of basking behavior in a
  freshwater turtle." _Ecology and Evolution_ 11(16), 10936–10946.
  [doi:10.1002/ece3.7876](https://doi.org/10.1002/ece3.7876)
  ([full text on PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC8366836/); bibliographic details
  confirmed with Crossref. The subject is the Australian side-necked turtle _Emydura macquarii krefftii_, not
  the Japanese pond turtle. Cited as a description of the "typical basking posture" of freshwater turtles)
- The main function of basking is thermoregulation: Boyer, D. R. (1965) "Ecology of the Basking Habit in
  Turtles." _Ecology_ 46(1–2), 99–118. [doi:10.2307/1935262](https://doi.org/10.2307/1935262) (bibliographic
  details and abstract confirmed with Crossref. The full text could not be read, and whether the Japanese
  pond turtle is among the species covered is unconfirmed)
- Freshwater turtles have long, webbed toes; they paddle with all four limbs, alternating between the
  opposing forelimb and hind limb; the Caspian turtle (_Mauremys caspica_), of the same genus, uses its
  forelimbs like oars: [Turtle — Wikipedia](https://en.wikipedia.org/wiki/Turtle) (section "Limbs and
  locomotion"). The underlying study is Davenport, J., Munks, S. A. & Oxford, P. J. (1984) "A comparison of
  the swimming of marine and freshwater turtles." _Proceedings of the Royal Society of London. Series B_
  220(1221), 447–475. [doi:10.1098/rspb.1984.0013](https://doi.org/10.1098/rspb.1984.0013) (bibliographic
  details and abstract confirmed with Crossref; the abstract confirms that the forelimbs of sea turtles work
  like wings and that the Caspian turtle rows like an oar. The full text could not be read)
- Hidden-necked turtles bend the neck into an S in the vertical plane and pull the head straight back:
  [Cryptodira — Wikipedia](https://en.wikipedia.org/wiki/Cryptodira)
- The layout of the scutes (5 vertebrals, 4 pairs of costals, 12 pairs of marginals, a nuchal at the front
  center), and the shell being a rigid case fused to the backbone and the ribs:
  [Turtle shell — Wikipedia](https://en.wikipedia.org/wiki/Turtle_shell)
- Species account: Yasukawa, Y., Yabe, T. & Ota, H. (2008) "_Mauremys japonica_ (Temminck and Schlegel 1835)
  – Japanese Pond Turtle." _Chelonian Research Monographs_ 5, 003.1–003.6.
  [doi:10.3854/crm.5.003.japonica.v1.2008](https://doi.org/10.3854/crm.5.003.japonica.v1.2008)
  (bibliographic details confirmed with Crossref. The account's page opens and its summary confirms the
  habitats and the collection for the pet trade; the PDF is encrypted, its text could not be extracted, and
  the full text was not read)
- What could not be confirmed:
  - The basking pose (neck and limbs stretched out) and the way the limbs move in swimming, for the Japanese
    pond turtle itself: no description of this species was confirmed. They are cited as findings about
    freshwater turtles in general (other species) and about another species of the same genus. That this
    species basks, and that its feet are webbed to the toe tips, is confirmed.
  - Spreading the webbing while basking, and stretching out the limbs one at a time: not in the sources. A
    stylization for the design.
  - Spreading the webbing on the backward stroke and folding it on the forward return while swimming: could
    not be confirmed in the sources (the general understanding of a paddling stroke).
  - Withdrawing into the shell when disturbed, for this species: two searches found no description, so it
    was not made a behavior.
  - The number of claws: could not be confirmed in the sources. Drawn as 5 on a forelimb and 4 on a hind
    limb, but not made a requirement.
  - Captive morphs: a search found none with a widely used trade name (shop listings describe ordinary
    captive-bred animals only).
  - A document of Aichi Prefecture and an article of the Government of Japan's public relations office that
    describe the shell were seen only as search-result excerpts; the pages could not be opened (PDF text not
    extractable, 403). They are not counted as sources.
  - The publishers' pages of three of the DOIs (Wiley, The Royal Society, the Ecological Society of America
    on Wiley) refuse automated access (403), so they could not be opened. The bibliographic details were
    cross-checked against the Crossref records.
