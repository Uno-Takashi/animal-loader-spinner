# Feature Specification: Garden snail spinner

**Feature Branch**: `084-garden-snail` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Garden snail (also brown garden snail) / ヒメリンゴマイマイ (as food: プチグリ)                                     |
| Scientific name              | _Cornu aspersum_ (long known as _Helix aspersa_)                                                                    |
| Classification               | Gastropoda, Stylommatophora, Helicidae                                                                              |
| Distribution                 | Western Europe and the countries around the Mediterranean and the Black Sea; carried by people to many other places |
| Why chosen                   | The snail of gardens on several continents, an emoji, and the picture of slowness                                   |

What makes this species distinctive:

- **It glides** on one broad foot, over its own slime, and **withdraws completely** into its shell.
- **The eyes stand on the tips of two long tentacles**, which it can draw into its head.
- **A globular shell** with brown bands that yellow flecks and streaks interrupt, and a pale rim turned back at the opening.

## Behavior options (`behavior`)

| ID      | Name              | Description                                                                                                               | Default |
| ------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ------- |
| `glide` | Glide on its foot | It moves on while waves run along its foot. One eye tentacle draws in and stretches out again, then the other             | ✔       |
| `hide`  | Hide in its shell | Tentacles, head and foot draw in and the shell settles on the ground. Then foot and head come out, and last the tentacles |         |

## Morph options (`morph`)

These are forms that occur in nature, not breeds. Three are colors of the shell, one is a color of the body.

| ID           | Name              | Appearance                                                        | Default |
| ------------ | ----------------- | ----------------------------------------------------------------- | ------- |
| `normal`     | Normal            | Yellow-brown shell, dark brown interrupted bands, gray-brown body | ✔       |
| `yellow`     | Yellow (no bands) | Yellow shell without bands                                        |         |
| `uniform`    | Uniform red-brown | Dark red-brown shell without bands or streaks                     |         |
| `albino`     | Albino (shell)    | Shell without pigment, a little yellowish; the body as usual      |         |
| `white-body` | White body        | Whitish body under a banded shell                                 |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a garden snail on its way (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a snail that glides along and draws in its eyes is recognized.

---

### User Story 2 - Reads as the same animal in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a light or a dark page, **When** the snail comes out of its shell, **Then** shell, foot and
   tentacles can be told apart.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the "hide" behavior in any morph, **When** the text is covered, **Then** a snail that hides and looks out again is recognized.

---

### Edge Cases

- At 16 pixels the bands and the grains of the skin blur. The round shell, the flat foot and the two eye tentacles must remain.
- With reduced motion both behaviors show the snail stretched out, with all four tentacles.
- For about a quarter of "hide" only the shell is seen; its spiral keeps it a snail.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The snail MUST be seen from its right side, facing right, and MUST fill more than 80 % of the width. Nothing may leave the frame.
- **FR-002**: The shell MUST be right-coiled: from this side its spire faces the viewer and the whorls turn clockwise from the tip to the
  opening, which lies low in front. The opening MUST have a pale rim, and a dark line above it.
- **FR-003**: There MUST be four tentacles: two long ones on top of the head with an eye on the tip, and two short ones without eyes low on the head.
- **FR-004**: In "glide" each eye tentacle MUST draw in once per cycle, one after the other, so that one eye is always out. It MUST stretch
  out more slowly than it draws in. In both behaviors the eye MUST vanish before the tentacle is short and return only in the second half of the stretching.
- **FR-005**: In "glide" light waves MUST run along the foot from the tail to the head, faster than the ground passes backward. The sole MUST
  stay level just above its slime, which lies on the ground behind the snail.
- **FR-006**: In "hide" the tentacles MUST go first, then head and foot together, until only the shell is left, resting on the ground. Foot and
  head MUST come out first and the tentacles last, more slowly than they went in. The shell MUST never float above the body, and the ground
  MUST stand still.
- **FR-007**: The morphs MUST look as in the table.
- **FR-008**: Mono MUST draw shell, rim, body and ground in the ink color, and bands, spiral, grains, waves and eyes in the paper color. A paper line
  over the whole opening MUST part the shell from the foot.
- **FR-009**: The following MUST NOT be drawn: legs, a lid on the opening, a shell coiled to the left, eyes on the head or on the lower tentacles, a
  body that lifts off the ground in steps, foam or other signs of injury.
- **FR-010**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The eyes are much larger than in the animal, and the shell is larger against the body, so that both can be read.
- Four of the five bands are drawn; the lowest would lie on the side turned away.

## Sources

- The shell (four to five whorls, a lip turned back, five brown bands interrupted by yellow flecks or streaks), the color of head and foot:
  [Canadian Food Inspection Agency](https://inspection.canada.ca/en/plant-health/invasive-species/nematodes-snails-and-others/european-brown-garden-snail/fact-sheet) (read)
- Four tentacles, eyes on the upper two, drawn into the head by turning outside in; the waves of the foot; withdrawal when threatened; no lid; shells almost always
  right-coiled: [Wikipedia, Cornu aspersum](https://en.wikipedia.org/wiki/Cornu_aspersum) (read)
- Withdrawal into the shell as a passive defense: Pardo-Sarmiento, E. A. et al. (2026), _PLOS ONE_ 21,
  [doi:10.1371/journal.pone.0354962](https://doi.org/10.1371/journal.pone.0354962) (read)
- An eye tentacle bends and draws in when touched: Prescott, S. A. et al. (1997), _Journal of Neurophysiology_ 78: 2951–2965,
  [doi:10.1152/jn.1997.78.6.2951](https://doi.org/10.1152/jn.1997.78.6.2951) (abstract)
- Waves run from tail to head, over mucus: Lai, J. H. et al. (2010), _Journal of Experimental Biology_ 213: 3920–3933,
  [doi:10.1242/jeb.046706](https://doi.org/10.1242/jeb.046706) (abstract; land gastropods)
- Ground colors, shells without bands, the genes _uniform_ and _albino_, with plates: Albuquerque de Matos, R. M. (1985), _Publicações Ocasionais da
  Sociedade Portuguesa de Malacologia_ 5: 15–30, [doi:10.5281/zenodo.6570840](https://doi.org/10.5281/zenodo.6570840) (read)
- White bodies under banded shells: [iNaturalist 9243554](https://www.inaturalist.org/observations/9243554),
  [64065311](https://www.inaturalist.org/observations/64065311) (two wild snails)
- Range: [Global Invasive Species Database](https://www.iucngisd.org/gisd/species.php?sc=1638) (read)
- Coming out of the shell: [Nature Picture Library](https://www.youtube.com/watch?v=f1rjCAl4gQ0), 27 s (footage: one snail from its right; first the foot,
  then the head as a lump, then the tentacles from stubs, the upper ones first)
- Gliding from the right: [Battlefoxx](https://www.youtube.com/watch?v=aemUWHGLP3Q), 88 s (footage: one snail, California, introduced there)
- One upper tentacle growing from a stub to its full length in about 5 s, its eye seen only near the end: [A Shot Of Wildlife](https://www.youtube.com/watch?v=j8kh4vyB6mc), at 1:55
  (footage: a feeding snail, Britain)

What could not be confirmed:

- **Drawing in one eye tentacle after the other while gliding**, regularly and untouched, is stylized. In the clips the two
  are at times unequal, but do not take turns.
- **Going in** was read about, not seen on film: its order is that of coming out, reversed, and its speed is a choice.
- **The waves** are seen from below, through glass. Here they are drawn on the side of the foot, fewer and slower.
- **The dark eyes of a white body**: no photograph is sharp enough.
- **That white bodies are inherited** was read in a breeder's text only.
- **The Korean name** (정원달팽이, "garden snail") describes the animal; no Korean list with the scientific name was found.
