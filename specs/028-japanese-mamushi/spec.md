# Feature Specification: Japanese mamushi spinner

**Feature Branch**: `028-japanese-mamushi` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| English name / Japanese name | Japanese mamushi, Japanese pit viper / ニホンマムシ (マムシ)                                                                                                                                     |
| Scientific name              | _Gloydius blomhoffii_                                                                                                                                                                            |
| Classification               | Squamata, Viperidae (subfamily Crotalinae, the pit vipers)                                                                                                                                       |
| Distribution                 | Japan only: Hokkaido, Honshu, Shikoku, Kyushu and nearby islands (not the Ryukyu Islands). Forests, thickets, paddy fields and stream sides from the lowlands to the mountains, often near water |
| Why chosen                   | The best-known venomous snake of Japan. It is not a pet: it is a wild animal that almost everyone in Japan knows by name and by its coin-shaped pattern                                          |

What makes this species distinctive (what the motion and the shape take in):

- **Vibrates its tail**: when it senses danger it raises its neck and vibrates the tip of its tail rapidly,
  which makes a warning sound. It has no rattle; the tail ends in a fine point.
- **Short, stout body**: about 40–60 cm long and thick for its length. The tail is short and much thinner than
  the body.
- **Triangular head**: the head is large, about 1.5 times as wide as the neck.
- **Coin-shaped blotches (zenigata)**: a row of about 20 large round blotches along each side. Each blotch has
  a dark rim, a lighter middle and a dark spot at its center, like an old coin with a hole.
- **Pit organ**: a heat-sensing pit on each side of the face, between the eye and the nostril. With it the
  snake locates warm prey in the dark.
- **Vertical pupil**: a large eye whose pupil is a vertical slit. A dark stripe runs back from the eye.
- **Dark tongue**: the forked tongue is dark brown to black (the pink tongue belongs to a different species,
  the Tsushima mamushi).
- **Ambush hunter**: it lies coiled and motionless, hidden by its colors among vegetation and leaf litter, and
  strikes prey that comes within reach.
- **No eyelids**: a snake's eye is covered by a transparent scale, and it never blinks.

## Behavior options (`behavior`)

| ID             | Name                       | Description                                                                                                                                                                                        | Default |
| -------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `tail-vibrate` | Vibrate the tail           | Coiled, it raises its neck, draws its head back, and vibrates the tip of its tail in two short bursts per cycle. The tail is still between the bursts (no tongue, no leaves)                       | ✔       |
| `tongue-flick` | Tongue flick               | Coiled with the head raised, it flicks its dark forked tongue in and out twice per cycle while the head slowly tilts a little up and down. The tail is still                                       |         |
| `ambush`       | Ambush among fallen leaves | Coiled with its head held low on the coil, it lies still among fallen leaves. Leaves drift down and settle around it; only its sides move a little with each breath (no tail vibration, no tongue) |         |

"Vibrate the tail" is a warning that advertises the snake, and "ambush" is concealment: they mean opposite
things and are not mixed within one behavior. It does not blink in any behavior.

## Morph options (`morph`)

The Japanese mamushi is a wild species and has no morphs fixed in captive breeding. The options below are
**natural color variations** found in wild populations, not breeds. Only the colors differ; the shape and the
motion are the same.

| ID           | Name             | Appearance                                                                                            | Default |
| ------------ | ---------------- | ----------------------------------------------------------------------------------------------------- | ------- |
| `normal`     | Normal           | Dark-rimmed blotches on a yellowish-brown ground                                                      | ✔       |
| `red`        | Red (akamamushi) | A strongly reddish-brown individual, called "akamamushi" (赤まむし) in Japan. The pattern is the same |         |
| `melanistic` | Melanistic       | A rare form whose whole body is black. The pattern is barely visible                                  |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a mamushi by its coil, its head and its vibrating tail (Priority: P1)

A person looking at the spinner sees a short, stout snake from the side, coiled into a low pile with its
triangular head raised and the tip of its tail vibrating in bursts. The motion repeats without a break and
conveys that something is loading.

**Why this priority**: The tail vibration with the neck raised is the display that people who meet a mamushi
see, and together with the stout body, the triangular head and the coin-shaped blotches it identifies the
species.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the tail tip vibrates in two bursts
with rests in between, that the head rises and draws back while the tail shakes and settles before the cycle
ends, and that the pose does not jump at the seam of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tip of the tail shakes rapidly
   up and down in two bursts, and is still between them.
2. **Given** a spinner on screen, **When** the bursts are watched, **Then** the head and the neck are raised
   and drawn back a little, a little further in the second burst, and they settle again after it. Between the
   bursts the head eases a little but stays raised.
3. **Given** a spinner on screen, **When** it is looked at, **Then** the body is a low coil, thick and folded
   over itself, with a row of coin-shaped blotches along it, the head is wedge-shaped and deeper than the
   neck, and the tail is short and ends in a point.
4. **Given** a spinner on screen, **When** it is watched across cycles, **Then** nothing jumps at the seam.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn in browns with dark-rimmed blotches; in mono it is drawn as a single-color silhouette
with the rims of the blotches, the stripe behind the eye and the eye cut out. In both, the outline (stout coil,
raised wedge-shaped head, short pointed tail) identifies it as a mamushi.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline, the blotches and the tail vibration are visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the body is yellowish brown, the blotches have
   dark brown rims and middles a little darker than the body, and the eye is pale with a dark vertical pupil.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, the two rows of the coil can be told apart, and the tail vibration
   can be seen.

---

### User Story 3 - Choose a behavior and a color variation (Priority: P3)

A developer chooses a behavior (vibrate the tail / tongue flick / ambush among fallen leaves) and a color
variation (Normal, Red, Melanistic). With nothing specified, it is the Normal one vibrating its tail.

**Why this priority**: The behavior options let the spinner be matched to the situation (a warning, a quiet
check, a long wait).

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tongue flick" behavior, **When** one cycle is watched, **Then** the dark
   forked tongue comes out briefly and goes back in twice, and the tail does not move.
2. **Given** a spinner with the "ambush" behavior, **When** one cycle is watched, **Then** the head stays low
   on the coil, fallen leaves lie around the snake, leaves drift down and settle, and neither the tail nor the
   tongue moves.
3. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
4. **Given** a spinner with the "Melanistic" morph in mono, **When** it is viewed, **Then** the blotches are
   not cut out.

---

### Edge Cases

- At small sizes (around 16 pixels) the blotches, the pit and the pupil may blur together. The silhouette of a
  low coil with a raised head and a short tail, and the motion of the tail, must remain.
- With reduced motion (prefers-reduced-motion), it stops in the rest pose of the chosen behavior: coiled with
  the head raised, the tail still and the tongue in; in "ambush", with the head low and the fallen leaves on
  the ground.
- Even with a higher speed multiplier, the tail vibration must not turn into flashing: only the small tail tip
  moves, and it only changes position.
- The Melanistic variation is dark all over. It must still be distinguishable from a dark background (a color
  shifted away from pure black is used).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the mamushi from the side: coiled into a low pile on the ground, the body
  running along the ground and folded back on top of itself, with the neck rising from the coil and the head
  facing right.
- **FR-002**: The body MUST be short and stout: it is at least a quarter as thick as the coil is long. The
  tail MUST be short, clearly thinner than the body, and end in a single fine point.
- **FR-003**: The head MUST be wedge-shaped (triangular): deepest at the back of the jaw, tapering to the
  snout, and at least 1.5 times as deep as the neck is thick.
- **FR-004**: The eye MUST have a vertical slit pupil (taller than it is wide). Nothing covers the eye and it
  never closes (no eyelids, no blink).
- **FR-005**: The head MUST show one pit between the eye and the tip of the snout, lower than the eye, and a
  dark stripe that runs back from the eye toward the corner of the jaw.
- **FR-006**: The body MUST carry a row of round blotches along the coil, each with a dark rim, a lighter
  middle and a dark spot at its center (the coin-shaped pattern).
- **FR-007**: In the "vibrate the tail" behavior, the tip of the tail MUST shake rapidly in two bursts per
  cycle and be still between them, and the head and the neck MUST rise and draw back while the tail shakes and
  settle again before the cycle ends (signature behavior). The head MUST NOT lunge forward.
- **FR-008**: In the "vibrate the tail" behavior, the tongue MUST NOT come out and no leaves are drawn.
- **FR-009**: In the "tongue flick" behavior, the forked tongue MUST come out briefly and go back in twice per
  cycle. The tongue MUST NOT stay out. The head tilts slowly; the tail MUST NOT move.
- **FR-010**: In the "ambush" behavior, the head MUST stay low on the coil for the whole cycle, fallen leaves
  MUST lie around the snake, and leaves MUST drift down and settle. The tail MUST NOT vibrate and the tongue
  MUST NOT come out (vibrating the tail is a warning; lying in ambush is concealment).
- **FR-011**: The following MUST NOT be drawn:
  - a rattle or any thickened tail tip (it is not a rattlesnake);
  - a hood or a flattened, spread neck (it is not a cobra);
  - an open mouth, fangs, venom, a strike or a bite;
  - eyelids, a blink, or a round pupil;
  - a pink or red tongue (the tongue of this species is dark brown to black);
  - a brightly colored tail tip or a slow, worm-like wriggle of the tail (the orange tail tip is a juvenile
    trait, and luring prey with the tail is a different behavior from the defensive vibration);
  - limbs, prey, or a person.
- **FR-012**: The color default (Normal) MUST be drawn with a yellowish-brown body, blotches with dark brown
  rims and brown middles, a dark stripe behind the eye, a pale eye with a dark pupil, and a dark brown tongue.
  Fallen leaves are a russet brown that differs from the body.
- **FR-013**: Mono MUST fill the body, the middles of the blotches, the pupil, the tongue and the leaves with
  the ink color, and draw the rims and center spots of the blotches, the stripe behind the eye, the pit, the
  eye, and the lines that separate overlapping parts in the paper (cut-out) color.
- **FR-014**: The "Red" variation MUST be clearly redder than Normal and keep the same pattern.
- **FR-015**: The "Melanistic" variation MUST be dark all over, without pure black; its blotches MUST be
  nearly the color of the body, and in mono the blotches MUST NOT be cut out. The eye and the lines that
  separate overlapping parts stay cut out, so that the two rows of the coil can still be told apart.
- **FR-016**: A morph MUST change only the colors, and MUST NOT change the shape or the motion. When adding a
  variation that is not in the table above, confirm that it really exists and write it into the spec.
- **FR-017**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Japanese mamushi spinner**: one of the "spinners" of the spinner core. Its species ID is
  `japanese-mamushi`.
- **Palette**: body (yellowish brown), blotch rims and stripe (dark brown), blotch middles (brown), eye and
  the thin lines that separate overlapping parts (pale), tongue and pupil (dark brown), leaves (russet).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains two bursts of tail vibration with rests between them,
  and the head rises and settles once.
- **SC-002**: Every part is in the same position at the start and the end of the cycle (no jump at the seam).
- **SC-003**: The artwork contains no rattle, hood, open mouth, fangs, eyelids, limbs or prey, and the tongue
  is not pink.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 3 color variations can be displayed; changing the
  behavior changes the motion, and changing the morph changes the colors.

## Assumptions

- **The Japanese mamushi is venomous, and its bite is a medical emergency.** This spinner is a picture of a
  wild animal that is part of Japan's nature. It is not an encouragement to approach, catch, handle or keep
  one, and it does not depict keeping. A person who meets a mamushi should move away quietly.
- The species is not in the pet trade, so there are no captive-bred morphs. "Red" and "Melanistic" are natural
  color variations of wild animals and are offered through the `morph` option only because that is the option
  that changes colors. The colors are representative colors for the design, not a reproduction of individual
  variation.
- How much of the pattern remains visible in melanistic individuals could not be confirmed (the source only
  says the whole body is black), so the blotches are drawn a shade darker than the body, barely visible.
- The sources list raising the neck, flicking the tongue and vibrating the tail together as what the snake
  does when it senses danger. The spinner separates the tail vibration and the tongue flick into two behaviors
  so that they can be told apart; in the "vibrate the tail" behavior the tongue stays in as a stylization.
- The side-on coil is simplified to the body folded once over itself, with the neck rising from the left end
  of the upper row. The number of blotches shown (seven on the coil and three small ones on the neck) is far
  smaller than the roughly 20 per side of the real animal.
- How the tail is held while it vibrates (how high, and against what) was not confirmed. It is drawn low,
  next to the ground, with the tip curled up a little.
- The frequency of the vibration (about 12 shakes per second, in bursts of about one second) is a stylization.
  The real frequency and the duration of the bursts were not confirmed for this species.
- Only an adult is drawn. The orange tail tip of juveniles is out of scope.
- In "ambush", the falling leaves are there to make a motionless animal work as a loading indicator. Prey is
  not drawn, and neither is the strike.
- The pale lines above and below the dark stripe behind the eye, the dark top of the head and the pale lips
  are left out to keep the head readable at small sizes.

## Sources

- Triangular head about 1.5 times the width of the neck, pit organ, blotches with dark rims and a dark center
  (about 20 visible), dark line behind the eye, dark brown to black tongue (pink in the Tsushima mamushi),
  reddish individuals called "akamamushi", juveniles with an orange tail tip, and "when it senses danger it
  raises its neck, flicks its tongue in and out, vibrates its tail finely to make a warning sound":
  [ニホンマムシ — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%83%9E%E3%83%A0%E3%82%B7)
  (an encyclopedia article; the primary sources behind these statements were not read)
- Vertical pupil, pit used to locate warm prey at night, triangular head, body thick for its length, often
  found coiled and motionless, "when it senses danger it vibrates its tail finely as a threat":
  [ニホンマムシの生態や観察のポイント — Honda キャンプ 生きもの図鑑](https://www.honda.co.jp/outdoor/knowledge/adventure/picture-book/nihonmamushi/)
  (a field guide page for the general public)
- "About 60 cm long, small, with a short and thick build and a coin-shaped pattern (銭形模様)":
  [鹿児島の自然だより 第146号「毒ヘビ」— Kagoshima Prefectural Museum (PDF)](https://www.pref.kagoshima.jp/bc05/hakubutsukan/iimono/shizendayori/documents/65266_20180525105417-1.pdf)
- Length 40–60 cm, reddish-brown back with oval dark blotches, color varies widely by region and individual,
  "rarely there is a melanistic form whose whole body is black", mainly nocturnal, does not attack people
  unless approached or provoked:
  [外来種はどっち？ — ecojin, Ministry of the Environment of Japan](https://www.env.go.jp/guide/info/ecojin/quiz/20221221.html)
- Ground color pale gray, reddish brown or yellow-brown; blotches bordered with black, often with lighter
  centers; "an ambush predator that uses its excellent camouflage to hide itself in vegetation or leaf
  litter"; found only in Japan and not in the Ryukyu Islands:
  [Gloydius blomhoffii — Wikipedia](https://en.wikipedia.org/wiki/Gloydius_blomhoffii)
- Ambushing behavior of free-ranging mamushi recorded on video in the field: Kodama, T. & Mori, A. (2023) "How
  important is temperature for strike success of ectotherms? Thermal effects on predator–prey interactions of
  free-ranging pit vipers (_Gloydius blomhoffii_)." _Ethology_ 129(12), 641–648.
  [doi:10.1111/eth.13400](https://doi.org/10.1111/eth.13400) (bibliographic details and abstract confirmed
  with Crossref; the full text was not read. The abstract says ambushing snakes were recorded; it does not
  mention leaf litter)
- Distribution throughout Japan except Okinawa, prey (rodents, frogs, newts): Mori, A. (2021) "Ecological
  Traits of a Common Japanese Pit Viper, the Mamushi (_Gloydius blomhoffii_), in Kyoto, with a Brief
  Geographic Comparison." _Current Herpetology_ 40(1), 92–102.
  [doi:10.5358/hsj.40.92](https://doi.org/10.5358/hsj.40.92) (bibliographic details and abstract confirmed
  with Crossref; the full text was not read)
- Tail vibration as a defensive behavior that is widespread among vipers and colubrids, and its difference
  from caudal luring: [Tail vibration — Wikipedia](https://en.wikipedia.org/wiki/Tail_vibration)
- The forked tongue and scent detection in snakes in general: Schwenk, K. (1994) "Why Snakes Have Forked
  Tongues." _Science_ 263(5153), 1573–1577.
  [doi:10.1126/science.263.5153.1573](https://doi.org/10.1126/science.263.5153.1573) (bibliographic details
  confirmed with Crossref; not about this species)

What could not be confirmed:

- **No primary ethology paper on tail vibration in this species was found.** The behavior is stated by the
  Japanese Wikipedia article and by the Honda field guide page; a field study of a related species
  (_Gloydius shedaoensis_; Shine et al. 2002, _Copeia_,
  843–850, [doi:10.1643/0045-8511(2002)002\[0843:AROFRP\]2.0.CO;2](https://doi.org/10.1643/0045-8511%282002%29002%5B0843:AROFRP%5D2.0.CO;2),
  bibliographic details confirmed with Crossref) reports tail vibration as a display, but it is not about the
  Japanese mamushi. How the sound is produced, the frequency and the duration were not confirmed.
- That the tongue flicks are used to sample scents is known for snakes in general; for this species the
  sources only say that it flicks its tongue when it senses danger.
- Where red individuals and melanistic individuals are most common was not confirmed (a claim that melanistic
  individuals are frequent on Izu Oshima could not be found in a source that could be opened, so it is not
  used).
- The exact position of the pit relative to the eye and the nostril was taken from the general description of
  pit vipers (between the eye and the nostril); no source with measurements for this species was read.
