# Feature Specification: Sea otter spinner

**Feature Branch**: `043-sea-otter` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ラッコは追加してください。" (Add the sea otter.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Sea otter / ラッコ                                                                                   |
| Scientific name              | _Enhydra lutris_                                                                                     |
| Classification               | Mammalia, Carnivora, Mustelidae                                                                      |
| Distribution                 | Coasts of the northern Pacific                                                                       |
| Why chosen                   | One of the best loved aquarium animals in Japan, known by everybody for cracking shells on its chest |

What makes this species distinctive (what the motion and the shape take in):

- **Lives on its back**: it floats belly up at the surface, the head and the hind feet out of the water.
- **Uses a stone**: it holds a shell in both forepaws and pounds it on a stone that lies on its chest. Not every sea
  otter does so.
- **Rolls while it eats**: it turns once around its long axis, which washes its chest.
- **Swims with its hind feet only**: they are broad flippers, stroking in turn, with the outer toe the longest.
- **A pale head on a dark body**, a large dark nose, stiff whiskers and tiny ears set low.

The closest spinner in motion is the saltwater crocodile's `death-roll`, which also turns around the long axis. The
otter turns once, calmly, starting and ending on its back with its face to the viewer.

## Behavior options (`behavior`)

| ID            | Name             | Description                                                                                                                                                       | Default |
| ------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `crack-shell` | Cracking a shell | Strikes a shell, held in both forepaws, on the stone on its chest four times, then takes it to the mouth and tugs at it twice, and brings it over the stone again | ✔       |
| `roll`        | Roll             | Rests on its back, then turns once all the way around its long axis, head first, and lies on its back again                                                       |         |
| `back-paddle` | Back paddle      | On its back, the forepaws at rest on the chest, it strokes with its hind flippers in turn                                                                         |         |

It blinks once per cycle in every behavior.

## Morph options (`morph`)

These are colorings that occur in the wild (age and individual variation), not breeds. Only colors differ.

| ID             | Name         | Appearance                                       | Default |
| -------------- | ------------ | ------------------------------------------------ | ------- |
| `normal`       | Normal       | Dark brown body, buff head and throat            | ✔       |
| `white-headed` | White-headed | Grayish brown body, head and throat nearly white |         |
| `dark`         | Dark         | Very dark body, brown head                       |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a sea otter by what it does (Priority: P1)

A person looking at the spinner sees an animal with a round pale face floating on its back in the water. It pounds a
shell on a stone on its chest and then eats. The motion repeats without a break and conveys that something is loading.

**Why this priority**: Cracking shells on the chest is what everybody knows the species by.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the shell is struck on the stone four times,
goes to the mouth, and returns, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is watched, **Then** the shell is held by both forepaws all the time and
   touches the stone at the end of each strike.
2. **Given** a spinner on screen, **When** one strike is watched, **Then** the shell goes down faster than it went up,
   and the body dips under the blow.
3. **Given** a spinner on screen, **When** the four strikes are over, **Then** the shell goes to the mouth while the
   stone stays on the chest.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the animal is one silhouette on the water, with the eyes, the nose and the mouth cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels, and
confirm that the head, the raised paws, the hind feet and the water can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the head is paler than the body.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands
   out on both, and nothing under the water shows.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (cracking a shell / roll / back paddle) and one of three colorings. With nothing
specified, it is the normal coloring cracking a shell.

**Why this priority**: A calmer motion suits some pages better than the strikes.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "roll" behavior, **When** one cycle is watched, **Then** the animal turns once in one direction and
   never turns back.
2. **Given** the "back paddle" behavior, **When** one cycle is watched, **Then** the hind feet stroke in turn, each
   pushing under water and returning above it, and the forepaws do not move.
3. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the toes, the whiskers and the lines of the shell blur together. The pale round head
  at one end, the feet at the other, the water, and the paws going up and down between them must remain.
- With reduced motion (prefers-reduced-motion) it stops on its back: with the shell raised over the stone in "cracking a
  shell", and with the paws on the chest in the other two.
- The dark coloring is a dark brown, not black, and the white-headed one has a cream head, not a white one, so that
  neither disappears on a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the sea otter from the side at the level of the water, floating on its back with the
  head to the left. The head is raised and its face turned to the viewer. The lower half of the body is under water.
- **FR-002**: The head and the throat MUST be paler than the body. The nose MUST be large and dark, and the muzzle short
  and wide with stiff whiskers.
- **FR-003**: The ears MUST be tiny and set low, at the level of the eyes or below.
- **FR-004**: The two hind feet MUST be broad flippers out of the water, each with five toes webbed to the tips, the
  **outer** toe the longest.
- **FR-005**: The tail MUST be short and even in width with a blunt end, not a pointed whip.
- **FR-006**: In "cracking a shell" the shell MUST be held by **both** forepaws, MUST be struck four times on a stone lying
  on the chest, moving down faster than up, and MUST touch the stone. The stone MUST NOT be lifted. Shell and stone MUST
  NOT appear in the other behaviors.
- **FR-007**: After the strikes the shell MUST go to the mouth, the head MUST bend to it and tug twice, and the paws MUST
  bring it over the stone again.
- **FR-008**: In "roll" the animal MUST turn once, 360 degrees, in one direction. It MUST NOT turn back, and the body MUST
  stay straight. Between the poses, real in-between poses MUST be seen: on the side, and with the back up.
- **FR-009**: In "roll" the head MUST go first, the shoulders and the paws MUST follow, and the hind feet MUST be last.
- **FR-010**: In "back paddle" the hind feet MUST stroke in turn, and the forepaws MUST NOT paddle. **Each** flipper MUST
  push in the water: it goes down through the surface, moves toward the tail while it is spread and under water, with the
  outer toe the deepest, and comes back above the water, narrowed. The ripples MUST drift toward the feet, because it
  swims head first.
- **FR-011**: Mono MUST draw the animal, the stone, the shell and the water in the ink color, and the eyes, the nose, the
  mouth and the edge of the water in the paper color. What is under water MUST NOT show.
- **FR-012**: The morphs MUST have the colors of the table above, with the flippers darker than the body.
- **FR-013**: The following MUST NOT be drawn: paws beating on a bare chest, one paw doing the pounding, legs stretched
  out like a human's, two otters holding hands, tears, blood, prey with moving legs, splashes.
- **FR-014**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Sea otter spinner**: one of the "spinners" of the spinner core. Its species ID is `sea-otter`, its group `mammals`.
- **Palette**: body, belly, far limbs and paws, head and throat, muzzle, flippers, eyes and nose, lines, whiskers, stone,
  shell and its lines, water, its edge.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains four strikes on the stone and one meal.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The strikes are slowed from about 2 to 1.4 per second, and four stand for the many a shell takes.
- The head is drawn larger than it is, as in the other mammals of the library, and so are the shell and the stone.
- The shell is a clam, closed. The colors are representative colors for the design.
- The back stays up for less time than in the footage (about half a second instead of two seconds or more).

## Sources

- Pounding a clam held between the forepaws on a rock on the chest (fig. 45); the roll of 360 degrees at frequent
  intervals during a meal, which washes food slime and scraps from the chest (fig. 63); swimming on the back with
  alternate strokes of the hind flippers, in which the long fifth toe dips most deeply into the water, without the front
  feet (p. 61, fig. 30); the length of the tail, the webbed
  hind feet with the fifth toe the longest, the forepaws like a mitten; the dark body and the buffy to light gray head,
  heads that whiten with age, and bodies up to nearly black: Kenyon, K. W. (1969), "The sea otter in the eastern Pacific
  Ocean", _North American Fauna_ 68, [archive.org](https://archive.org/details/seaotterineaster68keny) (read). It also says
  that no pounding was seen at Amchitka
- A stone used as a hammer or an anvil on the chest while floating; a mussel held between both forepaws and struck
  repeatedly on a rock: Haslam, M. et al. (2019), "Wild sea otter mussel pounding leaves archaeological traces",
  _Scientific Reports_ 9, [doi:10.1038/s41598-019-39902-y](https://doi.org/10.1038/s41598-019-39902-y) (read)
- The size of the stones: Wikipedia, [Tool use by sea otters](https://en.wikipedia.org/wiki/Tool_use_by_sea_otters) (read)
- Small ears, and a lighter throat and chest: Wikipedia, [Sea otter](https://en.wikipedia.org/wiki/Sea_otter) (read)
- The order of the roll (the head turns and goes down first, the shoulders follow, the hind end is last) and about
  1.2 seconds from belly up to back up: a video of one captive otter from above,
  [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Sea_otters_(Enhydra_lutris)_in_a_zoo.webm>) (footage)
- The hind feet out of the water while floating, and the ears low on the head: a video of a captive otter,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Otter_playing_-_2015_11_08.ogv) (footage)

What could not be confirmed:

- **The rate of the blows**: two per second and about 35 per mussel are given by Wikipedia, citing Hall & Schaller (1964),
  which was not opened.
- **How high the shell is lifted**, and the pauses between the blows: no footage of pounding on the chest could be opened.
  Both are a stylization, and so are the two tugs with the teeth.
- **That sea otters in Japanese waters use stones**: no source was found, and the texts do not say so.
- **The roll** was filmed once, in captivity and not clearly during a meal. Its direction is free; here the belly turns
  toward the viewer first.
- **The rate and the path of the strokes** of the hind flippers: no number was found. That a flipper pushes under water and
  comes back above it, narrowed, is a stylization. Both feet dip the outer toe, so in this behavior the far foot is
  rolled over and looks like the near one instead of its mirror image.
