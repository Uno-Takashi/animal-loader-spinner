# Feature Specification: Frilled lizard spinner

**Feature Branch**: `012-frilled-lizard` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Frilled lizard (also frillneck lizard, frilled dragon) / エリマキトカゲ                                                             |
| Scientific name              | _Chlamydosaurus kingii_                                                                                                             |
| Classification               | Squamata, Agamidae                                                                                                                  |
| Distribution                 | Tropical savanna woodlands of northern Australia and southern New Guinea                                                            |
| Why chosen                   | One of the best-known lizards in Japan. Its frill display and its run on the hind legs are unlike any other species in this library |

What makes this species distinctive (what the motion and the shape take in):

- **The frill**: a large ruff of skin around the neck, supported by the hyoid bones. At rest it lies folded
  back over the neck and shoulders. Erected, it stands around the head and can be up to six times the width of
  the head.
- **The frill opens with the jaw**: the frill is spread by movements of the hyoid bones, the lower jaw and
  Grey's cartilage, and the lizard erects it by opening its mouth (many authors state that it cannot erect the
  frill without opening its mouth). The lining of the mouth is yellow (or pink).
- **Frill display**: when threatened it erects the frill with the mouth gaping; the display is accompanied by
  puffing, hissing and lashes of the tail. It works as a startle (deimatic) display: the frill and the mouth
  turn a cryptic lizard into a conspicuous one. Males also display to rivals with the frill spread.
- **Bipedal run**: it runs on its hind legs with the front of the body raised. It does so when fleeing and
  also in routine foraging, when it descends from a tree and rushes at prey on two legs. In a laboratory study
  it ran bipedally in about 72 % of its strides.
- **Cryptic colors and stillness**: grey-brown above, and arboreal (over 90 % of the day in trees). With the
  frill folded it is hard to see; when disturbed it may dash to a tree, hide in low vegetation, or "freeze"
  and stay absolutely motionless.
- **Long tail, long limbs**: the tail makes up most of the total length (up to about 90 cm); the limbs are
  long and slender.

## Behavior options (`behavior`)

| ID              | Name          | Description                                                                                                                                                        | Default |
| --------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `frill-display` | Frill display | Opens the mouth wide and the frill spreads around the head as the jaw opens. The tail lashes while the frill is up. Then the frill folds back and the mouth closes | ✔       |
| `bipedal-run`   | Bipedal run   | Raises the front of the body and runs on the hind legs, the forelimbs off the ground and the tail held out behind. The frill stays folded and the mouth closed     |         |
| `freeze`        | Freeze        | Keeps the frill folded and the mouth closed, sinks low and stays motionless (relying on its cryptic colors), then rises again                                      |         |

The frill display (becoming conspicuous) and the freeze (staying cryptic) have opposite meanings, so they are
separate behaviors and are not mixed. The bipedal run is drawn as the everyday foraging run, so the frill stays
folded in it.

## Morph options (`morph`)

The frilled lizard is a wild species; no captive-bred color morph could be confirmed with a source. Only the
one wild type can be chosen. (The frill color varies by region — red, orange, yellow to white — as natural
geographic variation; it is out of scope, see Assumptions.)

| ID       | Name               | Appearance                                                                                      | Default |
| -------- | ------------------ | ----------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Grey-brown body. The erected frill is orange-red with darker ridges; the mouth lining is yellow | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a frilled lizard by its frill display (Priority: P1)

A person looking at the spinner sees a frilled lizard from the side, standing on four legs. It opens its mouth,
the frill spreads into a large ruff around its head, its tail lashes, and then the frill folds back and the
mouth closes. The motion repeats without a break and conveys that something is loading.

**Why this priority**: The frill that opens with the jaw is the trait that identifies this species, and it is
the subject of this spinner.

**Independent Test**: Show the spinner, watch one cycle, and confirm the order (mouth opens → frill spreads →
tail lashes → frill folds and mouth closes), that the frill is never up while the mouth is closed, and that the
pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the mouth opens and the frill spreads
   around the head while the mouth is open, and both close again before the end of the cycle.
2. **Given** a spinner on screen, **When** the frill is up, **Then** it is far larger than the head, it shows
   radiating ridges, and the yellow inside of the mouth is visible.
3. **Given** a spinner on screen, **When** the frill is up, **Then** the tail lashes.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn with a grey-brown body, an orange-red frill and a yellow mouth; in mono it is a
single-color silhouette with the frill ridges, the mouth and the eye cut out. In both, the outline (the ruff
around the head, the long tail, the long legs) identifies it as a frilled lizard.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline, the erected frill and the motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is grey-brown, the erected frill is
   orange-red with darker ridges, and the inside of the mouth is yellow.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out on both, and the erected frill can be told apart from the head and the body.

---

### User Story 3 - Choose a behavior (Priority: P3)

A developer chooses the behavior (Frill display / Bipedal run / Freeze). With nothing specified, it is the
"Frill display" in Normal. There is only the one wild-type morph, and it is accepted through the same option
(`morph`) as for the other species.

**Why this priority**: The behavior options suit different situations (a bold display / continuous running /
quiet motion). The morph option is kept the same so that it can be used in the same way as for the other
species.

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the look (shape and
colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "Bipedal run" behavior, **When** one cycle is watched, **Then** the front of
   the body is raised, the forelimbs are off the ground, the hind legs swing alternately, and the frill stays
   folded.
2. **Given** a spinner with the "Freeze" behavior, **When** one cycle is watched, **Then** the body sinks low
   and stays still for most of the cycle, then rises; the frill stays folded, the mouth stays closed and the
   tail does not lash.

---

### Edge Cases

- At small sizes (around 16 pixels) the ridges and the eye may blur together. The ruff around the head (while
  it is up) and the long-tailed lizard outline must remain.
- With reduced motion (prefers-reduced-motion), it stops in the rest pose: standing on four legs, frill
  folded, mouth closed.
- In the bipedal run, the raised head and the frill must stay inside the frame.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the frilled lizard from the side (head to the right), standing on the
  ground on four legs in the rest pose.
- **FR-002**: The tail MUST be longer than the head and body together and taper to a thin tip. The limbs MUST
  be long and slender.
- **FR-003**: In the rest pose, the frill MUST be folded back over the neck and shoulders (not erected), and
  the mouth MUST be closed.
- **FR-004**: In the "frill display" behavior, the mouth MUST open, the frill MUST spread while the mouth is
  open, and both MUST close again within the cycle (signature behavior). The order is: the mouth starts to
  open → the frill spreads → hold → the frill folds → the mouth closes.
- **FR-005**: The erected frill MUST be a ruff around the head that is far larger than the head (its height at
  least twice the length of the head), with ridges radiating from the neck.
- **FR-006**: In the "frill display" behavior, the tail MUST lash only while the frill is up.
- **FR-007**: In the "bipedal run" behavior, the front of the body MUST be raised with the forelimbs off the
  ground, and the two hind legs MUST swing alternately. The frill MUST stay folded and the mouth closed.
- **FR-008**: In the "freeze" behavior, the body MUST sink low, stay still for most of the cycle and rise
  again. The frill MUST stay folded, the mouth closed, and the tail MUST NOT lash.
- **FR-009**: It MUST NOT be drawn with the frill erected while the mouth is closed (the frill opens with the
  jaw).
- **FR-010**: The frill display and the freeze MUST NOT be mixed: no frill, gaping or tail lash in "freeze",
  and no frill or gaping in "bipedal run".
- **FR-011**: No tree, predator or prey is drawn (the spinner shows only the lizard).
- **FR-012**: Color MUST be a grey-brown body, an orange-red frill with darker ridges, a yellow mouth lining
  and a dark eye.
- **FR-013**: Mono MUST fill the body and the frill with a single color and draw the frill ridges, the mouth
  lining and the eye in the paper (cut-out) color. Where the erected frill overlaps the head, a paper edge
  MUST separate them.
- **FR-014**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-015**: There is one morph (`normal`, the wild type). When adding a morph, confirm that it really exists
  and write it into the spec.

### Key Entities

- **Frilled lizard spinner**: one of the "spinners" of the spinner core. Its species ID is `frilled-lizard`.
- **Palette**: body (grey-brown), markings and ridges (dark brown), frill (orange-red), mouth (yellow), eye
  (dark).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of "frill display" contains one gape with the frill spread, and tail lashes while the
  frill is up.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: At no moment is the frill up while the mouth is closed.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: All 3 behaviors can be displayed, and changing the behavior changes the motion.

## Assumptions

- The view from directly side-on would show the erected frill nearly edge-on. Like most illustrations, the
  frill is drawn as a ruff seen slightly from the front, so that its size and ridges read. This is a
  simplification, not a claim about its shape.
- The default palette is a representative wild colouring: a grey-brown body and an orange-red frill. The
  regional frill colors (red west of the Ord River, orange between the Ord River and the Carpentarian Gap,
  yellow to white east of the gap, yellow in New Guinea), sexual differences (males are larger, with larger
  frills) and juveniles are out of scope.
- The timing, the frequency of the tail lashes, and the speed of the stride are stylizations for the design,
  not a reproduction of the real thing. The run is drawn on the spot (the lizard does not travel). How the
  forelimbs are held in the run (hanging loosely under the chest) and the angle of the raised body are
  stylizations too; the sources confirm only that the forelimbs are off the ground.
- In the freeze, sinking low is a stylization of "staying low and still"; the sources confirm the
  motionless freeze, not a particular posture.
- Hissing (a sound) and puffing are not drawn.

## Sources

- The frill is supported by the hyoid bones and spread by movements of these bones, the lower jaw and Grey's
  cartilage; the threat display with gaping, puffing, hissing and tail lashes; males display to rivals with
  the frill spread; it leans its head back to balance when bipedal; over 90 % of each day in trees; the tail
  makes up most of the total length of up to about 90 cm; regional frill colors:
  [Frill-necked lizard — Wikipedia](https://en.wikipedia.org/wiki/Frill-necked_lizard) (an encyclopedia;
  the statements are cited there to the papers below and others)
- It erects the frill by opening its pink or yellow mouth ("many authors state that the frilled lizard cannot
  erect its frill without opening its mouth as well"); grey-brown coloring and excellent camouflage; bipedal
  running; when disturbed it may dash to a tree, hide beneath low vegetation, or "freeze" and rest absolutely
  motionless:
  [Chlamydosaurus kingii — Animal Diversity Web](https://animaldiversity.org/accounts/Chlamydosaurus_kingii/)
  (Savage, M. 2001; a university-hosted species account, not primary literature)
- The frill display as a deimatic (startle) display against a model predator, by juveniles and adults; the
  display reveals white and red–orange frill patches and a yellow mouth palate, a transition from a cryptic
  to a conspicuous state; the frill up to six times the width of the head: Perez-Martinez, C. A., Riley,
  J. L. & Whiting, M. J. (2020) "Uncovering the function of an enigmatic display: antipredator behaviour in
  the iconic Australian frillneck lizard." _Biological Journal of the Linnean Society_ 129(2), 425–438.
  [doi:10.1093/biolinnean/blz176](https://doi.org/10.1093/biolinnean/blz176) (bibliographic details and the
  abstract confirmed with Crossref, which dates the online publication to 2019. The full text could not be
  read; which movements accompany the display is not stated in the abstract)
- Bipedal locomotion during routine foraging (descending from trees to seize prey), primarily arboreal, a
  sit-and-wait predator: Shine, R. & Lambeck, R. (1989) "Ecology of frillneck lizards, _Chlamydosaurus
  kingii_ (Agamidae), in tropical Australia." _Wildlife Research_ 16(5), 491–500.
  [doi:10.1071/WR9890491](https://doi.org/10.1071/WR9890491) (bibliographic details and the abstract
  confirmed with Crossref)
- _Chlamydosaurus kingii_ ran bipedally in about 72 % of its strides (6 individuals, 65 strides; Table 1):
  Clemente, C. J., Withers, P. C., Thompson, G. & Lloyd, D. (2008) "Why go bipedal? Locomotion and morphology
  in Australian agamid lizards." _Journal of Experimental Biology_ 211, 2058–2065.
  [doi:10.1242/jeb.018044](https://doi.org/10.1242/jeb.018044) (bibliographic details confirmed with
  Crossref; the article page was read. It gives no frillneck-specific description of the posture)
- Function of the frill (social and antipredator display): Shine, R. (1990) "Function and evolution of the
  frill of the frillneck lizard, _Chlamydosaurus kingii_ (Sauria: Agamidae)." _Biological Journal of the
  Linnean Society_ 40(1), 11–20.
  [doi:10.1111/j.1095-8312.1990.tb00531.x](https://doi.org/10.1111/j.1095-8312.1990.tb00531.x)
  (bibliographic details confirmed with Crossref. Neither the abstract nor the full text could be read; cited
  only as the paper behind the Wikipedia statements)
- Red- and yellow-frilled populations: McLean, C. A. et al. (2019) "Red carotenoids and associated gene
  expression explain colour variation in frillneck lizards." _Proceedings of the Royal Society B_ 286, 20191172. [doi:10.1098/rspb.2019.1172](https://doi.org/10.1098/rspb.2019.1172) (bibliographic details and
  the abstract confirmed with Crossref)
- **Not confirmed**: the candidate behavior "hiding flat against a tree trunk" (and moving around the trunk to
  stay out of sight) was found only in travel and zoo-education pages, not in the primary literature or the
  institutional accounts above, so it was not built in; the "freeze" was built in instead. Whether captive-bred
  color morphs exist could not be confirmed either way, so none is offered. The `doi.org` links return 403 to
  automated requests from this environment; they were checked through Crossref instead.
