# Feature Specification: Common cuttlefish spinner

**Feature Branch**: `114-common-cuttlefish` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                              |
| ---------------------------- | ------------------------------------------------------------ |
| English name / Japanese name | Common cuttlefish / ヨーロッパコウイカ                       |
| Scientific name              | _Sepia officinalis_                                          |
| Classification               | Cephalopoda, Sepiida, Sepiidae                               |
| Distribution                 | Eastern North Atlantic, English Channel, Mediterranean       |
| Why chosen                   | A favorite of aquariums, known for changing its look at will |

What makes this species distinctive:

- **A skirt that ripples**: a flat fin along each side of the mantle, with a gap between them at its tip. A wave runs along both; the body stays stiff.
- **It hangs in the water**, neither sinking nor rising.
- **Its skin plays patterns**, dark bands that run over the body among them.
- **A pupil like a W**, and eight short arms held together: three tips and, in `passing-cloud`, the raised pair are drawn. Two tentacles stay hidden.

## Behavior options (`behavior`)

| ID              | Name          | Description                                                                                        | Default |
| --------------- | ------------- | -------------------------------------------------------------------------------------------------- | ------- |
| `hover`         | Hover         | Hangs in the water while a wave runs along the fins from the tail to the head                      | ✔       |
| `passing-cloud` | Passing cloud | Mostly in young animals on the hunt: dark bands run from the rear to the arms; two arms are raised |         |

## Morph options (`morph`)

Body patterns one animal switches between, not breeds.

| ID           | Name       | Appearance                                                           | Default |
| ------------ | ---------- | -------------------------------------------------------------------- | ------- |
| `zebra`      | Zebra      | Light bands across a dark red-brown; mature animals, breeding season | ✔       |
| `mottled`    | Mottled    | Dark blotches on a lighter, sandy brown                              |         |
| `disruptive` | Disruptive | One light square across the top of a dark grayish brown              |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a cuttlefish that hovers (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a cuttlefish is recognized that hangs in the water.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 32 px, **When** two moments 0.8 s apart are compared, **Then** the wave in the fin has moved on.

### User Story 3 - Choose a behavior and a pattern (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `passing-cloud`, **When** it is seen next to `hover` in mono at 32 px, **Then** the raised arms tell them apart.

### Edge Cases

- **Small sizes (16–24 px)**: The dark back, the pale fins, the head and the bundle of arms have to be left. The W and the finer gaps may be lost.
- **Reduced motion**: `hover` rests in mid-wave, a crest beside a trough; `passing-cloud` with two arms raised and one band in the middle of the back.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The cuttlefish MUST be seen from the side and a little from above, facing right, its head up by 8 to 20 degrees.
- **FR-002**: The mantle MUST be an oval, more than one and a half times as long as high. A fin lighter than the back, its hem lighter still, MUST run along
  its lower and another along its upper side. At the tail a gap down to the mantle MUST part them.
- **FR-003**: One eye MUST sit above the middle of the large head, under a lid, its pupil one filled dark shape, upright on the page: a W with a wavy upper
  edge between two horns and one round lower edge.
- **FR-004**: The arms MUST be short, together shorter than the mantle, in a bundle that tapers, forward and down from the head, to three separate tips.
- **FR-005**: The wave MUST run at an even speed, a trough every 1.6 seconds, at least two in sight at any time: in `hover` from tail to head, in
  `passing-cloud` from head to tail. A trough hangs out from the edge of the body; between two the fin rises over the back, and the hem runs on unbroken.
- **FR-006**: The far fin MUST rise above the back where the near fin has its crest.
- **FR-007**: The body MUST NOT bend. By a few units it MUST rise and sink in `hover`, and move forward and back in `passing-cloud`.
- **FR-008**: In `passing-cloud` three broad dark bands MUST follow each other one second apart, each in about two seconds from the tail over the back, from
  edge to edge, then over head and arms. A band is darker than what it crosses, yet on head and arms visible on a dark page.
- **FR-009**: In `passing-cloud` the first pair of arms MUST be raised from the front of the head and sway, broad at the root, slim and hooked at the tip, the
  far one shorter. In `hover` none is raised.
- **FR-010**: `zebra` MUST show three light bands across the back, `mottled` dark blotches (light in mono), `disruptive` one light square from the top of the
  back halfway down; never two of them. No crest touches them.
- **FR-011**: In mono back, head and arms MUST be ink, the fins paper with a hem of ink that follows the wave, and a paper line MUST part back
  and head. In `passing-cloud` the bands on the back are paper and the skin pattern is left out.
- **FR-012**: These MUST NOT be drawn: triangular fins at the tip of the body (a squid), long loose arms (an octopus), the two long tentacles, a ground.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "cuttlefish" within a second.

## Sources

Opened on 2026-12-28.

- [Animal Diversity Web](https://animaldiversity.org/accounts/Sepia_officinalis/): distribution; an oval, flattened body; "a pair of flat,
  wide fins runs the length of the mantle"; eight arms, two tentacles; zebra stripes on mature animals in the breeding season.
- [Gladman & Askew 2023](https://doi.org/10.1242/jeb.246225): neutrally buoyant; swims with its fins at slow speeds.
- [Footage](https://commons.wikimedia.org/wiki/File:Zeekat_rivaliserend_en_parend-4931653.webm) of wild adults, the Netherlands, May 2011. 34.4 to 36.8 s: one
  keeps its place, high waves from tail to head every 0.8 s, the far fin up over the rear half. 27 to 31.5 s: one glides to a stop and backs away, 15 to 20
  degrees head up, a wave every 1.7 s, same direction; a trough hangs down by nearly half the height of the mantle, a crest folds up over its side; the arms
  point 40 to 50 degrees down. 114 s: one swims ahead, the wave from head to tail. 382 s: the gap between the fins, from behind.
- [Footage](https://www.youtube.com/watch?v=WF7VQXS8Qwo) from Cornwall. 159 s: the same, swimming ahead. From 211 s: the light square, from the top line
  halfway down; slim raised arms.
- [How et al. 2017](https://doi.org/10.3389/fphys.2017.00393), quoting Hanlon & Messenger 1988 on the passing cloud: broad bands run
  "from the posterior mantle tip across the dorsal body surface to the anterior tip of the arms", at about 1 Hz, for a second or two; mainly in young
  animals that hunt. Its [film](https://www.youtube.com/watch?v=tu7TaHb4v74) of a juvenile over sand, Portugal: from 18.6 s two dark bands, 1 s apart, run to the
  front of the mantle, then head and arms are dark; the first arms are raised, with hooked tips. No prey in sight.
- [Adamo et al. 2006](https://pubmed.ncbi.nlm.nih.gov/16801494/) (abstract): in the hunt some raise the first two arms, and passing clouds occur.
- [Mäthger et al. 2013](https://doi.org/10.1016/j.visres.2013.02.016) (abstract): the pupil is a W in bright light, a circle in the dark.
- [Mäthger et al. 2007](https://doi.org/10.1242/jeb.004382) (abstract): the disruptive pattern, shown near light objects
  about as large as the animal's White square.
- Photographs: [zebra bands](<https://commons.wikimedia.org/wiki/File:Sepia_officinalis_(aquarium).jpg>);
  [first arms raised](https://commons.wikimedia.org/wiki/File:Cuttlefish_in_aggressive_stance.jpg), almost upright;
  [the white hem](https://commons.wikimedia.org/wiki/File:Common_Cuttlefish_at_the_New_England_Aquarium.jpg).

**What could not be confirmed**:

- Passing clouds over the zebra pattern are not reported; the juvenile in the film is mottled. The film is too small to show whether the edge of a band crosses
  the arms, or which way the fins wave. The drawn series is longer.
- The waves are shorter than in the footage, and more of the far fin is seen, to read at small sizes. Three bands stand for the many fine lines of the zebra
  pattern. The eye is enlarged.
