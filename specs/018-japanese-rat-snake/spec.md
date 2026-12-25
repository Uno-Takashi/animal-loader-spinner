# Feature Specification: Japanese rat snake spinner

**Feature Branch**: `018-japanese-rat-snake` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Japanese rat snake / アオダイショウ                                                                                                                                                   |
| Scientific name              | _Elaphe climacophora_                                                                                                                                                                 |
| Classification               | Squamata, Colubridae                                                                                                                                                                  |
| Distribution                 | The Japanese archipelago from Hokkaido to Kyushu and nearby islands (south to Kuchinoshima in the Tokara Islands), and Kunashir. Forests, farmland and the surroundings of houses     |
| Why chosen                   | The largest and most familiar snake of the Japanese main islands. It lives around houses, eats rats, and its albino form is the "white snake of Iwakuni", a national natural monument |

What makes this species distinctive (what the motion and the shape take in):

- **Climbs straight up tree trunks**: it is semi-arboreal and climbs to raid bird nests. It does not climb by
  coiling around the trunk. Each belly scale has a raised ridge (a keel) at both edges; the snake hooks these
  on the bark and goes straight up a vertical trunk.
- **Lateral undulation and tongue flicking**: on the ground it moves like most snakes, bending from side to
  side so that every part of the body follows the path the head took, and it flicks its forked tongue to
  collect scents.
- **Olive green with four faint stripes**: adults are a dull olive green to yellowish brown (individuals vary
  widely), and many have four indistinct dark stripes running from head to tail. A dark streak runs behind
  each eye.
- **A juvenile that looks like another snake**: juveniles are gray with brown ladder-like crossbars, a pattern
  thought to mimic the venomous mamushi. The crossbars fade and the stripes appear as the snake grows.
- **The white snake of Iwakuni**: around Iwakuni (Yamaguchi Prefecture) an albino population has persisted for
  centuries. The whole body is white and glossy and the eyes are ruby red. It is a national natural monument.
- **No eyelids**: the eyes are covered by transparent scales and do not blink. The pupils are round (the
  mamushi's are vertical slits).

## Behavior options (`behavior`)

| ID        | Name               | Description                                                                                                                                                                                                                                                                    | Default |
| --------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `climb`   | Climb a tree trunk | Seen with the trunk upright, the snake goes straight up it, pressed flat against the bark and never coiled around it. The bends of the body stay where they are on the bark while the snake passes through them, and the bark slides down past the viewer. The tongue stays in | ✔       |
| `slither` | Slither            | On the ground, seen from directly above and heading right, it moves by lateral undulation: the bends travel back along the body. The forked tongue flicks out and back twice per cycle. No tree is shown                                                                       |         |

"Climb a tree trunk" is the behavior that tells this species apart from the other snakes in the library, so it
is the default. It does not blink in either behavior.

## Morph options (`morph`)

The Japanese rat snake is mostly a wild snake, not a species with a large morph trade. The options are the
wild adult, the naturally occurring albino that is famous in Japan, and the juvenile. **The juvenile is a life
stage, not a breed**; it is offered here because it looks so different from the adult that it is often mistaken
for another species. Only the colors and the pattern differ; the shape and the motion are the same.

| ID         | Name                            | Appearance                                                                                        | Default |
| ---------- | ------------------------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `normal`   | Normal (adult)                  | Olive green with four faint dark stripes along the body. A dark streak behind each eye. Dark eyes | ✔       |
| `albino`   | Albino (white snake of Iwakuni) | Produces no dark pigment. The whole body is white with no stripes, and the eyes are ruby red      |         |
| `juvenile` | Juvenile                        | Gray with brown ladder-like crossbars instead of stripes (a life stage, not a breed)              |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a snake that climbs straight up a tree trunk (Priority: P1)

A person looking at the spinner sees an upright tree trunk and an olive green snake climbing it (the default
behavior, "Climb a tree trunk"). The snake lies flat on the bark in gentle bends and keeps gliding upward; the
bark slides down past it, and each bend of the body stays at the same place on the bark. The motion repeats
without a break and conveys that something is loading.

**Why this priority**: Climbing a vertical trunk without coiling around it is the behavior that sets the
Japanese rat snake apart, and it is what distinguishes this spinner from the corn snake (005), which circles
on the ground.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the snake stays on the front of the
trunk with its head at the top, that the bends of the body and the marks on the bark move down together, and
that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the snake keeps gliding up an upright
   trunk at a constant speed, with its head at the top.
2. **Given** a spinner on screen, **When** the body and the bark are watched, **Then** the bends of the body
   and the marks on the bark move down at the same speed (every part of the body passes through the place on
   the bark where the head passed).
3. **Given** a spinner on screen, **When** the snake and the trunk are watched, **Then** the whole snake stays
   on the front of the trunk; no part of it goes behind the trunk or wraps around it.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** the snake and the bark do not
   jump at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color, an olive green snake with faint dark stripes climbs a brown trunk. In mono, the snake is a
single-color silhouette with the stripes and the eyes cut out, and the trunk is drawn by its two edges and its
bark marks so that the snake stays distinct from it. In both, the outline (a long slender body that tapers to
a fine tail, a head a little wider than the neck) reads as a snake, and the motion is visible.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline of the snake, the trunk and the climbing motion are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is olive green with four thin dark
   stripes along it, and the trunk is brown with darker bark marks.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the snake
   stands out from both the background and the trunk, and the bark marks show the motion.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (Climb a tree trunk / Slither) and a morph (Normal, Albino, Juvenile). With
nothing specified, it is the Normal morph climbing a tree trunk.

**Why this priority**: The white snake of Iwakuni is the form of this species that many people in Japan know
best, and the juvenile is the form that is most often misidentified. The behavior options let the spinner be
matched to the situation.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape of the snake does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "Slither" behavior, **When** it is viewed, **Then** there is no tree, the snake
   heads right, and the bends travel back along the body from head to tail.
2. **Given** a spinner with the "Slither" behavior, **When** one cycle is watched, **Then** the forked tongue
   comes out briefly and goes back in twice, and it is never left out.
3. **Given** a spinner with the "Climb a tree trunk" behavior, **When** one cycle is watched, **Then** the
   tongue does not come out.
4. **Given** a spinner with the "Albino" morph, **When** it is viewed, **Then** the body is white with no
   stripes, the eyes are red, and no near-black color is used on the snake (in mono too, no stripes are cut
   out).
5. **Given** a spinner with the "Juvenile" morph, **When** it is viewed, **Then** the body is gray with brown
   crossbars and has no stripes along it.
6. **Given** a spinner with a morph specified, **When** it is compared with the Normal morph, **Then** the
   shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the stripes, the eyes and the bark marks may blur together. A wavy line
  with a wider head on an upright bar, and the downward travel of the bends, must remain.
- With reduced motion (prefers-reduced-motion), it stops in a pose with the snake lying in gentle bends
  (upright on the trunk, or heading right on the ground), the tongue retracted.
- The white Albino has little contrast against a white page in the "Slither" behavior, where there is no trunk
  behind it. Its body is drawn in an off-white, not pure white, so that the outline remains.
- The head rides up and down by a small amount as it passes through the bends; it must never leave the frame,
  and in "Slither" the tongue tip must stay inside the frame too.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: In the "Climb a tree trunk" behavior, the spinner MUST draw an upright tree trunk seen from the
  front, with the snake on it seen from its back, head at the top.
- **FR-002**: The body MUST be long and slender, of even width for most of its length, and MUST taper
  gradually to a thin tail tip. The head MUST be a little wider than the neck and have a round eye on each
  side.
- **FR-003**: In the "Climb a tree trunk" behavior, the snake MUST keep moving up the trunk at a constant
  speed, and the bends of the body MUST move down at the same speed as the marks on the bark (every part of
  the body passes through the same place on the bark) (signature behavior).
- **FR-004**: The whole snake MUST stay on the front of the trunk. It MUST NOT be drawn coiled or wrapped
  around the trunk, and no part of the body may pass behind the trunk (this species climbs by hooking the
  keels of its belly scales on the bark, not by coiling).
- **FR-005**: The head, the body, the pattern and the tail MUST share one path, so that the pattern travels
  with the body and does not slide over it.
- **FR-006**: The eyes MUST NOT blink and MUST have no eyelids.
- **FR-007**: The tail MUST end in a thin plain tip. A rattle MUST NOT be drawn, and the tail MUST NOT vibrate
  (tail vibration could not be confirmed for this species; see Sources).
- **FR-008**: Fangs, an open mouth, a spread neck or hood, and a triangular viper-like head MUST NOT be drawn
  (it is a non-venomous colubrid with a slender head).
- **FR-009**: The color default (Normal) MUST be drawn with an olive green body and four thin dark stripes
  along the body. The adult MUST NOT carry the crossbars of the juvenile.
- **FR-010**: Mono MUST fill the snake with a single color and draw the stripes (or crossbars) and the eyes in
  the paper (cut-out) color. The trunk MUST be drawn so that the snake stays distinct from it: its two edges
  and its bark marks in the ink color, and its face in the paper color.
- **FR-011**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-012**: In the "Slither" behavior, the tree MUST NOT be shown, the snake MUST head right, and the bends
  MUST travel back along the body at a constant speed, faster than in the climb.
- **FR-013**: In the "Slither" behavior, the forked tongue MUST come out briefly and go back in twice per
  cycle. The tongue MUST NOT stay out. In the "Climb a tree trunk" behavior the tongue MUST NOT come out.
- **FR-014**: The "Albino" morph MUST NOT use near-black colors on the snake (it produces no dark pigment) and
  MUST NOT draw stripes or crossbars (in mono too, no pattern is cut out). The eyes MUST be drawn in red.
- **FR-015**: The "Juvenile" morph MUST be drawn gray with brown crossbars across the back and MUST NOT draw
  the stripes of the adult.
- **FR-016**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. When adding a morph that is not in the table above, confirm that it really exists and write it into
  the spec.
- **FR-017**: The artwork MUST stay inside the frame at every moment of every behavior.

### Key Entities

- **Japanese rat snake spinner**: one of the "spinners" of the spinner core. Its species ID is
  `japanese-rat-snake`.
- **Palette**: body (olive green), stripes and crossbars (dark olive), eyes (dark), tongue, trunk face (brown),
  trunk edges and bark marks (dark brown).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In one cycle of the default behavior, the snake advances by exactly one bend pair and the bark
  marks move down by the same distance, so the picture at the end of the cycle equals the picture at the
  start (no jump at the seam).
- **SC-002**: The artwork contains nothing that shows the snake wrapped around the trunk, no eyelids, no
  rattle and no vibrating tail.
- **SC-003**: The mono variant is recognizable as a snake on a trunk on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-005**: Every combination of the 2 behaviors × 3 morphs can be displayed; changing the behavior changes
  the motion and the scene, and changing the morph changes the colors and the pattern.

## Assumptions

- The keels on the belly scales cannot be seen from the back, so they are not drawn. What is drawn is their
  consequence: the snake goes straight up the face of the trunk without coiling around it.
- How the body moves on a trunk (which mode of locomotion, and how fast) was not confirmed for this species in
  the sources consulted. The spinner shows the body gliding along its own gentle bends, as in lateral
  undulation; this is a stylization. The camera follows the snake, so the snake stays in the frame and the
  bark moves.
- The default palette is based on an olive green adult. Individuals vary from pale yellow-green and yellowish
  brown to dark blue-green; the stripes are indistinct in life and absent in some individuals. Regional
  variants (for example the strongly striped animals of Shiga Prefecture, or the bluish animals of Kunashir)
  are out of scope.
- Albinos are found now and then outside Iwakuni as well; the morph is named after the Iwakuni population
  because it is the well-known one. The colors are representative colors for the design, not a reproduction of
  individual variation.
- The frequency and speed of the tongue flicks, and the speed of travel, are a stylization for the design, not
  a reproduction of the real thing.
- The wild-type eye has a brownish olive iris and a round dark pupil. Because it is small in the artwork, it
  is represented by a single dark circle.
- Prey, bird nests and eggs are not drawn. The musk the snake releases from its cloaca when it senses danger
  is not something that can be drawn.

## Sources

- The keels at both edges of the belly scales and climbing straight up trunks by hooking them, without coiling
  around the trunk; the body color (olive with a strong brown tone, dull yellowish brown to muted green, with
  large individual variation); the four indistinct dark stripes, absent in some individuals; the gray
  juvenile with brown ladder-like markings; the brownish olive iris and the round pupil; raiding bird nests
  in trees; living around houses and eating rats; releasing a smell from the cloaca when it senses danger;
  the distribution; albinos being found rarely and the Iwakuni population being a national natural monument:
  [アオダイショウ — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%AA%E3%83%80%E3%82%A4%E3%82%B7%E3%83%A7%E3%82%A6)
  (an encyclopedia article; the primary literature behind its statement on the keels was not read)
- Being semi-arboreal and raiding bird nests; the color range from pale yellow-green to dark blue-green; the
  dark streak behind each eye; the juvenile's brown pattern as a possible mimicry of the mamushi; the
  established albino population near Iwakuni and its protection in 1924:
  [Japanese rat snake — Wikipedia](https://en.wikipedia.org/wiki/Japanese_rat_snake)
- The white snake of Iwakuni being an albino of the Japanese rat snake, white and glossy all over with eyes
  "red like rubies", reaching 180 cm, and living only in a limited area around Iwakuni:
  [岩国のシロヘビ — Yamaguchi Prefecture cultural properties](https://bunkazai.pref.yamaguchi.lg.jp/sp/bunkazai/summary.asp?mid=30022)
- The designation as a natural monument ("岩国のシロヘビ", 4 August 1972, replacing the 1924 designation of
  the habitat), and the white snake being a Japanese rat snake that has lost its pigment:
  [岩国のシロヘビ — Agency for Cultural Affairs, database of nationally designated cultural properties](https://kunishitei.bunka.go.jp/heritage/detail/401/3180),
  [岩国のシロヘビ — Cultural Heritage Online](https://online.bunka.go.jp/heritages/detail/173735)
- The history of the Iwakuni population (records from the Edo period, the 1924 and 1972 designations):
  [シロヘビの歴史 — Iwakuni Shirohebi Museum](https://shirohebi.info/history/)
- In lateral undulation, every point of the body follows nearly the same path: Jayne, B. C. (2020) "What
  Defines Different Modes of Snake Locomotion?" _Integrative and Comparative Biology_ 60(1), 156–170.
  [doi:10.1093/icb/icaa017](https://doi.org/10.1093/icb/icaa017), full text at
  [PMC7391877](https://pmc.ncbi.nlm.nih.gov/articles/PMC7391877) (bibliographic details confirmed with
  Crossref. The relevant passage is "all of the points along the length of the snake more or less follow the
  same path". This is a finding about snakes in general; the text does not name the Japanese rat snake, and it
  does not describe climbing a tree trunk)
- The forked tongue and scent detection: Schwenk, K. (1994) "Why Snakes Have Forked Tongues." _Science_
  263(5153), 1573–1577. [doi:10.1126/science.263.5153.1573](https://doi.org/10.1126/science.263.5153.1573)
  (bibliographic details confirmed with Crossref. The full text was not read. Cited as a finding about snakes
  in general)
- Having no eyelids, with the eyes covered by a transparent scale (the brille):
  [Brille — Wikipedia](https://en.wikipedia.org/wiki/Brille) (a finding about snakes in general)

Not verified:

- **Tail vibration as a threat display** was a candidate behavior. It is described as widespread in Colubridae
  ([Tail vibration — Wikipedia](https://en.wikipedia.org/wiki/Tail_vibration)), but no source consulted
  describes it for the Japanese rat snake itself (neither Wikipedia article on the species mentions it).
  Following the constitution (II. Biological Accuracy), it is not built, and FR-007 forbids drawing it.
- The mode of locomotion on a tree trunk, and the speed of climbing, were not confirmed (see Assumptions).
- The statement on the belly-scale keels rests on the Japanese Wikipedia article; it was not confirmed in the
  primary herpetological literature.
- The two DOI links answer automated requests with HTTP 403 (the publishers block them); the bibliographic
  details were confirmed through the Crossref API instead, and the PMC full text opens.
