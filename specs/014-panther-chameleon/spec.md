# Feature Specification: Panther chameleon spinner

**Feature Branch**: `014-panther-chameleon` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Panther chameleon / パンサーカメレオン                                                                                                                                                                                    |
| Scientific name              | _Furcifer pardalis_                                                                                                                                                                                                       |
| Classification               | Squamata, Chamaeleonidae                                                                                                                                                                                                  |
| Distribution                 | Northern and eastern Madagascar (lowlands). Introduced to Réunion, Mauritius and Florida                                                                                                                                  |
| Why chosen                   | Along with the veiled chameleon, one of the chameleons most commonly kept as pets. Its males are among the most colorful reptiles, and the colors differ from place to place, so keepers choose an animal by its locality |

What makes this species distinctive (what the motion and the shape take in), and what tells it apart from the
veiled chameleon ([004](../004-veiled-chameleon/spec.md)):

- **A low head crest, and a ridge that ends in a "shovel" over the nose**: the casque is short, much lower
  than the tall, blade-like casque of the veiled chameleon. Ridges run over the eyes to the snout and form a
  shovel-like projection above the nose.
- **A pale stripe along the side**: males often have a white stripe along the side of the body, from the lip
  back towards the hips. It may be solid or interrupted by vertical bars of color.
- **Locality colors**: adult males differ greatly in color between places in Madagascar (combinations of red,
  green, blue, white and yellow). Keepers call these forms "locales" and name them after the nearest town or
  island (Ambilobe, Nosy Be, Ambanja, Sambava, Tamatave and others). Females look alike in every locality
  (tan, pink, salmon).
- **Colors brighten when excited**: when an adult male meets a rival male or a receptive female, the
  background color of the skin shifts from green to yellow or orange, blue bars and the mid-body stripe turn
  whitish, and red turns brighter. It is reversible and takes a couple of minutes. The change comes from
  tuning the spacing of guanine nanocrystals in the iridophores. When two males meet they also inflate their
  bodies. The loser turns drab and dark and retreats.
- **A tongue that shoots**: like every chameleon, it catches prey by projecting a long, sticky tongue at high
  speed, ballistically (powered by elastic recoil), and reels it back more slowly.
- **Eyes that look around**: the dome-shaped eyes on each side of the head move independently.
- **Chameleon body plan**: a laterally compressed body, toes fused into a bundle of two and a bundle of three
  that grip a branch, and a prehensile tail that is often curled. Chameleons walk with a swaying gait.

## Behavior options (`behavior`)

| ID               | Name            | Description                                                                                                                                                                                                                   | Default |
| ---------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `tongue-strike`  | Tongue strike   | The eye searches while the body sways, then locks forward. It leans in, shoots its tongue in an instant and reels it back more slowly                                                                                         | ✔       |
| `excited-colour` | Excited colours | As a male does on meeting a rival or a female, the skin brightens (green towards yellow, red brighter) and blue bars turn as whitish as the side stripe (red bars only brighten) while the body inflates. Then it all returns |         |
| `sway-scan`      | Sway and scan   | It rocks back and forth on the branch, as chameleons do when they walk, while the eye jumps from one direction to another                                                                                                     |         |

"Excited colours" (brightening = the signal of a male facing a rival or courting) and darkening (the signal
of a loser, or of stress) have opposite meanings, so they are not mixed within one behavior. Darkening is out
of scope for this spec.

## Morph options (`morph`)

**These are locales (localities), not breeds or genetic morphs.** A locale is the color form of the males
from one place in Madagascar, kept separate in captivity and named after that place. Mitochondrial lineages
in the wild match these places, and male colors predict the lineage. All locales are the same species and can
interbreed; mixed-locale animals are not offered. Only the colors and the pattern differ; the shape and the
motion are the same. Every option shows an adult male (females look alike in every locale, so they are not
an option).

| ID         | Name     | Appearance (adult male)                                                    | Default |
| ---------- | -------- | -------------------------------------------------------------------------- | ------- |
| `ambilobe` | Ambilobe | A red body with blue vertical bars and a white side stripe                 | ✔       |
| `nosy-be`  | Nosy Be  | A turquoise-blue body with faint, deeper blue bars and a white side stripe |         |
| `ambanja`  | Ambanja  | A bluish-green body with bluish-purple saddles (bars) along the flanks     |         |
| `sambava`  | Sambava  | A green body with red bars. Turns bright yellow when excited               |         |
| `tamatave` | Tamatave | Mainly red: a deep red body with darker red bars                           |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a panther chameleon by its tongue strike and its low-crested head (Priority: P1)

A person looking at the spinner sees a brightly colored chameleon perched side-on on a branch, head to the
right. Its eye looks around while its body sways, then it locks forward, leans in, and its tongue shoots out
and comes back. The short crest and the snout ridge, the pale stripe along its side and its colors set it
apart from the veiled chameleon.

**Why this priority**: The tongue strike is the behavior everyone knows chameleons for, and it comes across in
mono too. The head shape and the side stripe are what tell this species apart from the veiled chameleon.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the eye moves and then points
forward, that the body leans in, that the tongue shoots out once and is pulled back more slowly, and that the
pose does not jump at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the pupil looks away and back, then
   stays pointing forward until the tongue is back.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the body leans towards the head, the
   tongue extends once in an instant with a thick tip, and it is pulled back more slowly than it went out.
3. **Given** a spinner on screen, **When** the head is viewed, **Then** the crest at the back of the head is
   low (it barely rises above the line of the back), and the snout ends in a ridge that juts forward above the
   nose.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn in its locale's colors, with vertical bars and a pale side stripe. In mono it is a
single-color silhouette with the bars, the side stripe and the eye cut out. In both, the outline (low crest
and snout ridge, tall flattened body, coiled tail, feet gripping the branch) and the motion are visible.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline and the motion are visible on both.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the default (Ambilobe) is a red body with
   blue bars and a whitish stripe along the side.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out on both, and the tongue strike can be seen.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (tongue strike / excited colours / sway and scan) and a locale (Ambilobe, Nosy
Be, Ambanja, Sambava, Tamatave). With nothing specified, it is an Ambilobe male doing the tongue strike.

**Why this priority**: Keepers want the locale of their own animal. The color change of this species is a
famous subject of research and fits a "something is happening" situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "excited colours" behavior, **When** one cycle is watched, **Then** the body
   color shifts smoothly to a brighter color (green towards yellow, red brighter), blue or purple bars turn as
   whitish as the side stripe, red bars stay red and only brighten, the torso grows taller, and everything
   returns.
2. **Given** a spinner with the "excited colours" behavior, **When** the colors are watched, **Then** there is
   no moment at which the body is darker than its resting color. The tongue does not come out.
3. **Given** a mono spinner with the "excited colours" behavior, **When** it is viewed, **Then** the colors do
   not change, but the torso visibly inflates and returns.
4. **Given** a spinner with the "sway and scan" behavior, **When** one cycle is watched, **Then** the body
   rocks back and forth over the feet, which stay on the branch, and the pupil jumps between several
   directions with pauses. The tongue does not come out and the colors do not change.
5. **Given** a spinner with a locale specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16–24 pixels) the bars, the stripe and the toes may blur together. The silhouette of
  a chameleon on a branch (a head with a low crest and a pointed snout ridge, a tall body, a coiled tail) and
  the motion of the tongue and the body must remain.
- With reduced motion (prefers-reduced-motion), in every behavior, it stops in a pose with the pupil pointing
  forward, the tongue inside the mouth, the body upright and the resting colors.
- The tongue must stay inside the frame at every moment, including while the body leans forward (the frame
  cannot show the full length of the real tongue; see Assumptions).
- With the `color` prop set, "excited colours" still shifts towards the locale's brighter color (the prop
  replaces only the resting body color).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the panther chameleon perched on a branch, as seen directly from the side
  (head to the right).
- **FR-002**: The head MUST have a low crest (casque) that barely rises above the line of the back, and a ridge
  over the eye that ends in a projection jutting forward above the nose. A tall, blade-like casque (as in the
  veiled chameleon) MUST NOT be drawn. Horns MUST NOT be drawn.
- **FR-003**: The body MUST be drawn laterally compressed (tall when seen from the side), with vertical bars and
  a pale stripe along the lower side from the lip towards the hips.
- **FR-004**: The feet MUST be drawn with the toes in 2 bundles that grip the branch from either side. The toes
  MUST NOT be spread out one by one. The feet MUST NOT move from the branch in any behavior.
- **FR-005**: The tail MUST be drawn as a spiral with the tip coiled inward. A severed or regenerated tail MUST
  NOT be depicted (chameleons do not drop their tails).
- **FR-006**: The eye MUST be drawn as a round turret (the eyelid wraps the eye) with a small pupil. Only the
  pupil moves; the head MUST NOT turn with it.
- **FR-007**: In the "tongue strike" behavior, the pupil MUST look away and back, and then stay pointing
  forward from before the lean until the tongue is back (signature behavior). While it looks around, the body
  MUST sway away from the head and back, less far than it leans in, so that the spinner is seen to move: the
  body and the tongue MUST NOT stand still together for longer than 1.5 seconds.
- **FR-008**: In the "tongue strike" behavior, the body MUST lean towards the head before the tongue goes out
  and hold the lean until it is back. The tongue MUST shoot out once per cycle in an instant, MUST be pulled
  back more slowly than it went out, and MUST NOT stay out (out for less than a quarter of the cycle). Its tip
  MUST be drawn as a thick lump (signature behavior).
- **FR-009**: In the "tongue strike" behavior, the colors MUST NOT change and the body MUST NOT inflate.
- **FR-010**: In the "excited colours" behavior, the body color MUST shift smoothly to the locale's brighter
  excited color and back. Blue or purple bars (Ambilobe, Nosy Be, Ambanja) MUST turn whitish (the color of the
  side stripe) and back. Red bars (Sambava, Tamatave) MUST NOT turn whitish: they stay red and only brighten
  (red skin becomes brighter with little change in hue). The side stripe is whitish at rest and stays whitish.
  The body and the bars MUST NOT be made darker than their resting color at any moment (darkening is the signal
  of a loser, or of stress, and would reverse the meaning). No flashing.
- **FR-011**: In the "excited colours" behavior, the torso MUST inflate (grow taller) and return. The tongue
  MUST NOT come out and the pupil MUST NOT move.
- **FR-012**: In the "sway and scan" behavior, the body MUST rock back and forth with the feet fixed on the
  branch, and the pupil MUST jump between at least 3 directions with pauses within one cycle. The tongue MUST
  NOT come out and the colors MUST NOT change.
- **FR-013**: The change in body color MUST NOT be depicted as camouflage (the background color is not used on
  the body).
- **FR-014**: The color default (Ambilobe) MUST be drawn with a red body, blue bars and a whitish side stripe.
  Every locale's excited color MUST be lighter than its resting body color.
- **FR-015**: Mono MUST fill the body, the branch and the tongue with a single color and draw the bars, the side
  stripe and the eye (rim and pupil) in the paper (cut-out) color. In mono the colors do not change.
- **FR-016**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-017**: The morphs MUST be the 5 locales in the table above, and the spec MUST present them as localities,
  not breeds. A morph MUST change only the colors, and MUST NOT change the shape or the motion. Female, juvenile
  and gravid-female colorations and mixed-locale animals MUST NOT be offered as morphs. When adding a locale
  that is not in the table above, confirm that it really exists and write it into the spec.

### Key Entities

- **Panther chameleon spinner**: one of the "spinners" of the spinner core. Its species ID is
  `panther-chameleon`.
- **Palette**: body (the locale's resting color), bars, side stripe (whitish), excited body color, excited bar
  color (the stripe's whitish for blue or purple bars, a brighter red for red bars), pupil (dark), tongue
  (pink), branch (brown).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the "tongue strike" behavior contains one search-and-lock of the eye, one lean and
  one tongue shot.
- **SC-002**: In every behavior, every part has the same position and color at the start and the end of the
  cycle (no jump at the seam).
- **SC-003**: The color change contains no flicker faster than 3 times per second.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background, and the
  motion can be seen in every behavior.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 5 locales can be displayed; changing the behavior changes
  the motion, and changing the locale changes the colors.
- **SC-007**: The artwork contains no tall casque, no horns, no severed or regenerated tail, no toes spread out
  one by one, no darkening and no body color that uses the background color.

## Assumptions

- The artwork is an adult male at rest. The colors of each locale are representative colors for the design;
  males of one locale vary a great deal between individuals, and the bars may be any of several colors.
- The excited colors per locale follow the rule measured by Teyssier et al. (green towards yellow or orange,
  blue towards whitish, red brighter). The same rule is applied to the bars: blue or purple bars whiten, and
  the red bars of Sambava and Tamatave only brighten (the paper shows a male whose bars are covered by red
  pigment cells; a description of excited Sambava or Tamatave males in particular was not found). The exact
  hue of each locale's excited color is a design choice, not a measurement.
- In the real animal the excited color change takes a couple of minutes, the tongue shot takes a fraction of a
  second, and the frequency and speed of every behavior here are a stylization for the design.
- Because the artwork is side-on, only one eye is visible. "The eyes move independently" is expressed by the
  pupil moving without the head moving.
- The eye searching and the body swaying before the strike, the lean before the shot and the pupil pointing
  forward during it are a stylization for the design (the family-level statement "when hunting, the eyes focus
  forward" is in the sources; a panther-specific description of this sequence was not found).
- The tongue is shorter than in reality so that it fits in the frame (in reality it reaches up to about 2 body
  lengths). Prey is not drawn.
- The swaying gait is described for chameleons in general; a source that describes it specifically for the
  panther chameleon was not found. Rocking in place, without walking, is a stylization.
- The inflation in "excited colours" is drawn as the torso growing taller. Gaping, hissing and fighting are
  out of scope.
- The side stripe is drawn whitish at rest (the white stripe of the species descriptions) and does not change;
  Teyssier et al. report that the mid-body stripe also turns whitish from a bluish resting color, which is not
  drawn. The rim of the eye turret is drawn in the bar color and whitens with the bars.
- The small cones of the low crest along the back and the throat are not drawn.

## Sources

- The panther chameleon is distinguished from the veiled chameleon by its shorter casque; ridges over the eyes
  and the snout form a shovel-like projection above the nose; males often have a white stripe along the side
  that may be solid or interrupted by vertical bars of color; male colors differ by geography ("locales");
  native range in northern and eastern Madagascar; chameleons have a prehensile, often curled tail, grasping
  opposable toes and independently moving eyes (a figure caption): Johnson, S. A. et al. (2022) "Florida's
  Introduced Reptiles: Veiled Chameleon (_Chamaeleo calyptratus_), Oustalet's Chameleon (_Furcifer
  oustaleti_), and Panther Chameleon (_Furcifer pardalis_)." UF/IFAS Extension, WEC456.
  [PDF](https://edis.ifas.ufl.edu/publication/UW501/pdf) (a university extension document. The text was read
  from the PDF)
- Excited color change in males (on meeting a male competitor or a receptive female, the background shifts
  from green to yellow or orange, blue patches, vertical bars and the horizontal mid-body stripe turn whitish,
  red becomes brighter ("red skin hue does not change dramatically during excitation, but its brightness
  increases"), and some animals have their blue vertical bars covered by red pigment cells; within a couple of minutes and fully reversible; tuning of the guanine nanocrystal
  lattice in the iridophores; the upper iridophore layer fully developed only in adult males; large color
  variation among locales): Teyssier, J., Saenko, S. V., van der Marel, D. & Milinkovitch, M. C. (2015)
  "Photonic crystals cause active colour change in chameleons." _Nature Communications_ 6, 6368.
  [doi:10.1038/ncomms7368](https://doi.org/10.1038/ncomms7368) (bibliographic details confirmed with
  Crossref. The full text was checked at [PMC4366488](https://pmc.ncbi.nlm.nih.gov/articles/PMC4366488/))
- Locales match genetic lineages (strong genetic structure among geographically restricted haplogroups; male
  colors predict the haplogroup): Grbic, D., Saenko, S. V., Randriamoria, T. M., Debry, A., Raselimanana, A.
  P. & Milinkovitch, M. C. (2015) "Phylogeography and support vector machine classification of colour
  variation in panther chameleons." _Molecular Ecology_ 24(13), 3455–3466.
  [doi:10.1111/mec.13241](https://doi.org/10.1111/mec.13241) (bibliographic details confirmed with Crossref.
  Only the abstract was read, at [PubMed 26011002](https://pubmed.ncbi.nlm.nih.gov/26011002/))
- Tongue projection (chameleons project their tongues ballistically, powered by elastic recoil, up to two body
  lengths; a feeding of a 180 mm SVL _F. pardalis_ is cited from Herrel et al. 2009): Anderson, C. V. (2016)
  "Off like a shot: scaling of ballistic tongue projection reveals extremely high performance in small
  chameleons." _Scientific Reports_ 6, 18625.
  [doi:10.1038/srep18625](https://doi.org/10.1038/srep18625) (bibliographic details confirmed with Crossref.
  The full text was checked at [PMC4698635](https://pmc.ncbi.nlm.nih.gov/articles/PMC4698635/). The original
  _F. pardalis_ measurement, Herrel, A. et al. (2009) _Physiological and Biochemical Zoology_ 82(1), 29–39,
  [doi:10.1086/589950](https://doi.org/10.1086/589950), was confirmed with Crossref, but only its abstract
  was read, and the abstract does not name the species)
- Distribution and introductions, males larger and more colorful, the long tongue that extends rapidly, toes
  fused into groups of two and three, males change color and inflate their bodies when they meet, the loser
  turns drab and dark, locale colors (Nosy Be, Ankify, Ambanja blue; Ambilobe, Antsiranana, Sambava red, green
  or orange; Maroantsetra and Tamatave mainly red), females tan and brown:
  [Panther chameleon — Wikipedia](https://en.wikipedia.org/wiki/Panther_chameleon) (the locale sentences have
  no citation in the article)
- Dome-shaped eyes capable of independent movement; a yellowish-white stripe along the sides; males more
  vibrant in color during battles, the loser turns drab or dark:
  [Furcifer pardalis — Animal Diversity Web](https://animaldiversity.org/accounts/Furcifer_pardalis/) (a
  university species account)
- The panther chameleon is one of the species most commonly kept as pets, the swaying gait, the eyes focusing
  forward when hunting, brighter colors in aggression and darker colors in
  submission, the tongue reaching prey in as little as 0.07 seconds:
  [Chameleon — Wikipedia](https://en.wikipedia.org/wiki/Chameleon) (statements about chameleons in general.
  The same article also says prey is located with monocular depth cues, so "both eyes converge" is not drawn)
- Locales (named after the nearest town or the island; "Panther colors are often called morphs. They aren't.";
  all locales are one species and can interbreed; once mixed they cannot be unmixed; Ambilobe red body with
  blue bars among many combinations; Nosy Be seafoam green to blue, often with red around the eyes; Ambanja
  bluish-green body with bluish-purple saddles; Sambava green at rest, turning bright yellow when excited;
  females of every locale share the same pinks, salmons, browns and grays):
  [Panther Chameleon Locales — Chameleon Academy](https://chameleonacademy.com/panther-chameleon-locales-how-to-choose/)
  (an explainer for keepers)
- Locales (a thin white stripe along the torso in Nosy Be and Ambilobe; Ambilobe normally red and green):
  [Panther chameleon – our favourite locales — Reptile Centre](https://www.reptilecentre.com/blogs/reptile-blog/panther-chameleon-our-favourite-locales)
  (a retailer's blog. It was read during the research; on a later re-check the site answered automated
  access with 403, so that it still opens was not confirmed)
- Of the DOI links, those that redirect to nature.com and onlinelibrary.wiley.com refuse automated access
  (they require a login redirect or return 403). That the DOIs exist was confirmed with Crossref.
- Tamatave (Toamasina) males ("Males are bright red and with many variations. Few specimens also show green
  and orange accents."):
  [Local form Toamasina (Tamatave) — Madcham.de](https://www.madcham.de/en/lokalform-toamasina-tamatave/) (a
  site documenting chameleons in Madagascar. It says nothing about the bars or the stripe)
- Could not be verified: the pattern of Tamatave males beyond "mainly red" (the darker red bars are a design
  choice; the Wikipedia sentence is uncited); that Ambilobe is the most traded
  locale (it is the default here because it is one of the established captive lines and its red and blue show
  the species' contrast); a panther-specific description of the swaying gait and of the eye locking forward
  before the strike; the Japanese trade spellings of the locales (アンビロベ, ノシベ, アンバンジャ, サンババ,
  タマタブ). One source from within Japan was checked, an
  [All About article on the species (2007)](https://allabout.co.jp/gm/gc/70326/): it has アンバンジャ
  and タマタブ as here, and spells the others ノシ・ベ, サンバーバ and アンビローブ, so the spellings vary and
  those three are not confirmed.
