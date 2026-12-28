# Feature Specification: Rhombic egg-eater spinner

**Feature Branch**: `122-egg-eating-snake` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "タマゴヘビは追加してください。好きなので。" (Please add the egg-eating snake. I like it.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                          |
| ---------------------------- | ------------------------------------------------------------------------ |
| English name / Japanese name | Rhombic egg-eater / アフリカタマゴヘビ                                   |
| Scientific name              | _Dasypeltis scabra_ (Linnaeus, 1758)                                     |
| Classification               | Reptilia, Squamata, Colubridae                                           |
| Distribution                 | Southernmost Africa to south-eastern Sudan and central Ethiopia          |
| Why chosen                   | A slender snake with a small head that swallows an egg far wider than it |

What makes this species distinctive:

- **It swallows birds' eggs whole**, the jaws walking over them. Spines of the backbone open the shell in the throat; it comes up again, folded.
- **A small blunt head**, hardly wider than the neck, with a big eye, a vertical pupil and V marks behind it. The mouth is black inside.

## Behavior options (`behavior`)

| ID          | Name          | Description                                                                                                  | Default |
| ----------- | ------------- | ------------------------------------------------------------------------------------------------------------ | ------- |
| `eat-egg`   | Eat an egg    | Seizes the small end, walks its jaws over the egg, presses it flat in the throat, brings up the folded shell | ✔       |
| `smell-egg` | Smell the egg | Flicks its tongue at the egg from two places, raises the head and flicks again                               |         |

The viper-like bluff is left out: it needs another posture and says less about this animal.

## Morph options (`morph`)

All are natural color forms.

| ID          | Name      | Appearance                                                                              | Default |
| ----------- | --------- | --------------------------------------------------------------------------------------- | ------- |
| `rhombic`   | Rhombic   | Light brown, dark oval saddles with pale gaps, dark bars on the flanks; the typical one | ✔       |
| `striped`   | Striped   | The saddles joined to one dark stripe, the bars still there; rare                       |         |
| `plain`     | Plain     | Pale brown, the back a little darker, no saddles and no bars                            |         |
| `red-brown` | Red-brown | Reddish with dark saddles and pale gaps, no bars; Zimbabwe, Zambia, Namaqualand         |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a snake that eats an egg (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a thin snake swallows an egg, and a crushed shell comes back out.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant at 32 px, **When** the jaws are half-way, **Then** a white egg and a dark snake with its small head on top are left.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the morph `striped`, **When** either behavior runs, **Then** a stripe runs along the back and everything moves as before.

### Edge Cases

- **Small sizes (16–24 px)**: Speckles, tongue and pattern may be lost; egg, head and bulge stay.
- **Reduced motion**: `eat-egg` rests with the jaws half-way over the egg; `smell-egg` with the tongue on the egg.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The snake MUST be seen from the side, facing right, the neck raised in an arch over an egg that lies against its body. The body MUST be
  slender and taper to a thin tail.
- **FR-002**: The head MUST be small and blunt, less than twice as high as the neck, with a big eye and a vertical pupil. Forms with bars on the
  flanks MUST have dark V marks behind the eye and dark bars on the lip.
- **FR-003**: The egg MUST be oval, its smaller end toward the snake, more than twice as high as the head. It MUST be the brightest thing in the
  picture.
- **FR-004**: Order of `eat-egg`: a flick of the tongue at the egg; the mouth opens wide and is pushed over the smaller end; the jaws walk over the
  egg; the mouth closes behind it; the bulge gets flat; the neck draws back; the raised head gapes and the shell comes out.
- **FR-005**: While the jaws walk, the upper and the lower jaw MUST go forward in turn, one resting while the other moves.
- **FR-006**: What the jaws have passed MUST be covered by skin in the shape of the egg, with the rows of scales pulled apart, and run
  on into the head. The dark rim of the mouth MUST lie around the egg where the skin ends.
- **FR-007**: The full neck MUST be one outline that gets thicker over the egg and thinner toward the head. The bulge MUST move a little away from the
  head, be squeezed, break at once and lose more than half of its height, while the head sinks to the ground.
- **FR-008**: The shell MUST come out of the open mouth as one flat packet, nearly as long as the egg but far thinner, in the color and speckles of
  the egg with a jagged edge, and drop to the ground. Until then the neck behind the head MUST stay thick.
- **FR-009**: The shell MUST leave on the left by as much as a new egg comes in from the right. The snake MUST move meanwhile and be back in
  its first pose.
- **FR-010**: In `smell-egg` the snake MUST flick its dark forked tongue at the egg from two places, raise its head above it and flick again. The
  tongue MUST be out only in flicks, and touch the egg while the head is low.
- **FR-011**: The body MUST follow its own track: neck, trunk and tail move along one line, and the pattern with them. Off the egg, the head MUST be
  bent against the neck by less than 45°.
- **FR-012**: Each morph MUST show the pattern of its row in the table above, along the back and over the bulge.
- **FR-013**: In mono, the snake MUST be solid ink, the egg and the shell paper with a ring of ink, and paper rows of scales MUST show on the bulge.
- **FR-014**: These MUST NOT be drawn: fangs, coils tightened around the egg, contents that drip, a chick, blood, a hood, a head shaped like a
  viper's, a shell that is swallowed down.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "a snake eating an egg" within one cycle.

## Sources

Opened on 2026-12-28.

- [Durham 1896](https://doi.org/10.1111/j.1096-3642.1896.tb03075.x) ([scan](https://archive.org/details/biostor-107961)), one _D. scabra_ from South
  Africa: it examined the egg "with its tongue", seized it "by the smaller end", kept still with the spine arched, lowered its head to the ground
  while the egg flattened, later raised it, "opened its mouth widely" and ejected the shell.
- [Gans 1952](https://doi.org/10.5962/p.203469) ([scan](https://archive.org/details/biostor-194203)), on the genus, mostly this species, with
  photographs: the mandibles work "together with and against the upper jaw"; the egg is pressed against a coil of the body; spines of the vertebrae
  pierce the shell (older reports: saw it), which folds to a "boat-shaped" bundle; the snake is then "immediately ready to attack the next egg in the
  nest". Tongue and Jacobson's organ recognize food.
- [FitzSimons 1912](<https://commons.wikimedia.org/wiki/File:The_snakes_of_South_Africa_(Page_111)_BHL11476491.jpg>), figs. 49 and 50: _D. scabra_
  swallowing an egg and casting up the shell.
- [Kulmus 1984](https://archive.org/details/salamandra-20-011-020), captive _D. scabra_: five quail's eggs in an hour; up to three before the first
  shells came up.
- [Bates & Kemp 2025](https://doi.org/10.5281/zenodo.15260359): color forms, V marks, range; [Barends et al.
  2024](https://doi.org/10.1080/21564574.2024.2337638): 1,707 records. The reddish form: [iNaturalist
  142623303](https://www.inaturalist.org/observations/142623303).
- Black lining of the mouth: [African Snakebite Institute](https://www.africansnakebiteinstitute.com/snake/african-snake-common-egg-eater/),
  [iNaturalist 17524299](https://www.inaturalist.org/observations/17524299). Dark tongue: [iNaturalist
  196271560](https://www.inaturalist.org/observations/196271560).
- Footage, as a reference only: _D. scabra_ [from the bulge to the shell](https://www.youtube.com/watch?v=ChAPnijKFaU), captive: the bulge gets flat,
  the black mouth gapes, a long packet slides out; [a quail's egg](https://www.youtube.com/watch?v=23Z4gkI_9Hw), swallowed; [_D.
  gansi_](https://www.youtube.com/watch?v=bJRyoo9UNrg), a relative: the steps of the jaws; [an X-ray
  film](https://www.youtube.com/watch?v=qA5adEzjf7o), species not named: the egg gets flat below the arched spine.

### What could not be confirmed

- **Speed**: a meal takes from about 12 minutes (Kulmus) to an hour and three quarters (Durham), here 6 s; jaws and gape are faster too.
- **Mouth**: one animal was filmed with a pink one.
- **Stylized**: head and eye are larger than in life. The packet's edge is more jagged. The snake draws back along its own track before it gapes. The
  flicks from the raised head follow no source.
- **Names**: none settled was found in French and Portuguese.
