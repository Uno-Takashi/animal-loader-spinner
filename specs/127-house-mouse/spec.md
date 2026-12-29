# Feature Specification: House mouse spinner

**Feature Branch**: `127-house-mouse` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-29

**Status**: Draft

**Input**: User description: "有名だが、見分けに工夫がいるところまでは実装したいです。" (As far as the famous animals
that take care to tell apart.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                             |
| ---------------------------- | ------------------------------------------- |
| English name / Japanese name | House mouse / ハツカネズミ                  |
| Scientific name              | _Mus musculus_                              |
| Classification               | Mammalia, Rodentia, Muridae                 |
| Distribution                 | Beside people almost worldwide              |
| Why chosen                   | Known from houses, stories and laboratories |

What makes this species distinctive:

- **It washes its face in a fixed order**, from small strokes to large.
- **Large round ears**, thin and nearly naked, which fold under the paws.
- **A long, thin, scaly tail** about as long as the body, and a pointed face.

The nearest spinner is the golden hamster in `pouch`: round face, small ears, no tail in sight.

## Behavior options (`behavior`)

| ID      | Name              | Description                                                                          | Default |
| ------- | ----------------- | ------------------------------------------------------------------------------------ | ------- |
| `wash`  | Wash its face     | Circles at the nose, a stroke to each eye, two with both paws over the ears, licking | ✔       |
| `sniff` | Rear up and sniff | Rises on its hind legs and sniffs to both sides                                      |         |

## Morph options (`morph`)

The wild coat and three bred forms.

| ID       | Name   | Appearance                                                                     | Default |
| -------- | ------ | ------------------------------------------------------------------------------ | ------- |
| `normal` | Normal | Grayish brown, pale belly, gray-brown tail, pink paws, black eyes              | ✔       |
| `albino` | Albino | White, red eyes, pink ears, nose and tail                                      |         |
| `black`  | Black  | Black, the belly dark gray                                                     |         |
| `panda`  | Panda  | White, black ears, eyes and patches at the ears and on the flank; パンダマウス |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a mouse washing its face (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner at 32 px, **When** one cycle is watched, **Then** a mouse rubs its face, and its ears go down and up.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** mono at 16 px, **When** seen on either page, **Then** round ears, a pointed face and a thin curved tail say mouse.

### User Story 3 - Choose a behavior and a morph (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the panda morph, **When** `sniff` is chosen, **Then** a white mouse with black ears stands up and sniffs.

### Edge Cases

- **Small sizes (16–24 px)**: Ears, tail and the paws at the face must survive.
- **Reduced motion**: `wash` rests with one paw on a closed eye and the other at the nose, both ears up; `sniff` standing, the
  snout to one side.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The mouse MUST sit upright on its haunches, seen from the front, the head above the trunk. Hind feet and
  tail MUST stay where they are in both behaviors.
- **FR-002**: Two round ears MUST stand on the upper corners of the head, each more than half its width, a thin rim
  around a lighter inside.
- **FR-003**: The head MUST narrow from the ears to a small nose near its tip, with small eyes, each less than a fifth
  of its width, and whiskers that reach past the body on both sides while the head is up.
- **FR-004**: The tail MUST be bare and thin, taper to a point, be about as long as head and body together, bear rings
  of scales on its thicker part, and lie on the ground, curved to one side. In the wild coat it MUST be darker and
  grayer than the paws.
- **FR-005**: Each forepaw MUST show four digits, each hind foot five toes.
- **FR-006**: `wash` MUST run in this order: both paws circle at the nose three times, up on the outer side and down
  over the nose, one farther than the other in turn; one paw, then the other, strokes up to its eye while its partner
  stays at the nose; both, as mirror images, go up the sides of the face and forward over ears and eyes back to the
  nose, twice; both are lifted to the mouth and licked, three times.
- **FR-007**: For each large stroke the head MUST bow and rise again. Only then MUST both ears fold down under the paws,
  to about half their height, and spring back, rooted in the head all the while.
- **FR-008**: Upper arm and forearm MUST stay joined at the elbow, the elbow on its own side of the body and outside a
  raised paw. In `wash` a paw MUST NOT leave the head by more than its own length.
- **FR-009**: An eye MUST be closed, with a lid line, while a paw strokes over it; both are open at the start.
- **FR-010**: `sniff` MUST run in this order: it crouches, stands up clearly higher and slimmer than it sat, forepaws
  off the ground at the chest, legs in sight and snout raised, points the snout to one side and the other, and sits
  down. Whiskers and nose MUST quiver all the while.
- **FR-011**: MUST NOT be drawn: full cheeks (hamster); a bushy tail or tufted ears (squirrel); a broad dark nose
  (koala); clothes or gloves.
- **FR-012**: The morphs MUST differ in color as in the table. Every coat MUST hold on a white and on a dark page; the
  white animals have a rim for it.
- **FR-013**: In mono, body, ears, paws and tail MUST be ink, the belly, inner ears, rings of the eyes, nose and the
  gaps around arms, digits, haunches and jaw paper. The white animals MUST be paper with outline and eyes of ink, the
  panda with ink patches, the black one an ink belly.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "mouse" at 32 px, not "hamster", "squirrel" or "koala".

## Sources

Read on 2026-12-28 and 29.

- Washing: [Berridge et al. 2005](https://doi.org/10.1186/1741-7007-3-4): four phases. I: 5–10 elliptical strokes around
  the nose with both paws, one farther than the other in turn, about 1 s. II: 1–4 strokes with one paw to about the eye,
  0.25 s. III: 1–5 large strokes with both, up the side of the face and "forward synchronously over the ears", 1–3 s.
  IV: licking the flank; wild-type mice end about half of their chains licking the paws instead.
- [Its
  film](https://commons.wikimedia.org/wiki/File:Sequential-super-stereotypy-of-an-instinctive-fixed-action-pattern-in-hyper-dopaminergic-mutant-1741-7007-3-4-S1.ogv):
  brown DAT-knockdown mutant mice from the side and below. Feet and tail stay put; in the large stroke the snout goes to
  the chest, the ears forward.
- [Stanford mouse
  ethogram](https://med.stanford.edu/mousebehavior/ethogram/active-behaviors/maintenance-behaviors/grooming.html): the
  same strokes, usually sitting; those with one paw alternate and cross the eye. Mice "narrow/close their eyes to groom"
  ([Burn et al. 2021](https://doi.org/10.3390/ani11061664), Table 1).
- Rearing: [the same
  ethogram](https://med.stanford.edu/mousebehavior/ethogram/active-behaviors/general-activity/exploratory-behavior/search/rearing.html):
  weight on the hind legs, forelimbs off the ground, head up, "typically" with sniffing, as mice see little. In a clip
  (iStock 2302213143) the trunk is a column, the paws before the chest.
- Body: [Australian Museum](https://australian.museum/learn/animals/mammals/house-mouse/): large rounded ears, tail
  about as long as the body; [Animal Diversity Web](https://animaldiversity.org/accounts/Mus_musculus/): rings of
  scales, distribution; [Mammals of
  Texas](https://www.depts.ttu.edu/nsrl/mammals-of-texas-online-edition/Accounts_Introduced_Rodentia/House_mouse.php):
  buffy white belly, "tail brownish with black tip", paler below; [Mouse Genome
  Informatics](https://www.informatics.jax.org/greenbook/chapters/chapter13.shtml): the thumb is much shorter than the
  other digits. Pose and tail: iNaturalist 35194886, a wild mouse.
- Morphs: [Tanave & Koide 2020](https://doi.org/10.1038/s42003-020-0781-z): albino; the Japanese fancy mouse JF1 has
  "black spots on the white coat, with black eyes". [A film of a panda
  mouse](https://commons.wikimedia.org/wiki/File:Mus_musculus_-_japanese_house_mouse.ogv): black around the ears, white
  snout, pink tail. [A photo of albinos](https://commons.wikimedia.org/wiki/File:Lightmatter_lab_mice.jpg): red eyes,
  pink ears, nose and tail. [Silvers 1979](https://www.informatics.jax.org/wksilvers/chapters/chapter2-2.shtml):
  nonagouti mice are black, the belly gray when mature; [a
  photo](https://commons.wikimedia.org/wiki/File:Black_6_mouse_eating.jpg): tail and ears grayish pink.

**What could not be confirmed**:

- Which way the small circles run; how often and which way the head turns while it sniffs.
- Stylized: a small circle takes 0.5 s, in life 0.1 to 0.2 s; a large stroke 0.8 s, in the film 0.2 to 0.5 s; whiskers
  and nose quiver at 2.5 Hz, in life at about 11 Hz ([Mitchinson et al. 2011](https://doi.org/10.1098/rstb.2011.0156),
  abstract).
- Stylized: strokes are fewer; it ends with the paws, never the flank; ears, eyes and paws are larger than in life (the
  ear in the photograph: 0.4 of the head's width); it rises by a third, in the clip about twofold.
