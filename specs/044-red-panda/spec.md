# Feature Specification: Red panda spinner

**Feature Branch**: `044-red-panda` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "レッサーパンダは追加してください。" (Please add the red panda.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Red panda / レッサーパンダ                                                                                                                                                                  |
| Scientific name              | _Ailurus fulgens_ (its two forms are treated as two species, _A. fulgens_ and _A. styani_, by some authors)                                                                                 |
| Classification               | Mammalia, Carnivora, Ailuridae                                                                                                                                                              |
| Distribution                 | The Himalayas and the mountains of southwestern China. Kept in many zoos in Japan                                                                                                           |
| Why chosen                   | One of the best loved zoo animals in Japan, famous there for standing up on its hind legs. The ringed tail, the black belly and legs and the white marks of the face are recognized at once |

What makes this species distinctive (what the motion and the shape take in):

- **Stands up with its forepaws raised**: it sits or stands up on its hind legs with the forepaws raised toward the ears and
  the tail on the ground. It does so as an invitation to play, and in aggression, to look bigger.
- **A thick, ringed tail**, about two thirds as long as the head and the body.
- **Red above, black below**: the back is reddish brown, the belly and all four legs are black.
- **The face**: white on the muzzle, the cheeks and the edges of the ears, and a reddish-brown stripe from each eye to the
  corner of the mouth.
- **Rests on branches**: in warm weather it lies with its belly along a branch, the legs hanging on both sides and the chin
  on the branch.

The closest spinner in outline is the cat ([033](../033-cat/spec.md)): both are seen from the side with the face to the
viewer. The cat keeps its four feet on the ground and moves its thin tail. The red panda rises to twice its height, has a thick
ringed tail that is never held up, short black legs and a black belly.

## Behavior options (`behavior`)

| ID            | Name                | Description                                                                                                                                                                                                                         | Default |
| ------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `stand-up`    | Standing up         | From all fours it ducks a little and rises on its hind legs, which stay where they are. The tail comes down to the ground. The forepaws go on up to the ears, stay there with one blink, sink, and it comes down on all fours again | ✔       |
| `branch-rest` | Resting on a branch | It lies belly down on a branch, chin on the branch, eyes closed, the legs hanging on both sides and the tail hanging off to the side. The back rises with the breath, the legs and the tail swing a little, one ear twitches        |         |
| `walk`        | Walking             | It walks with the tail level: a hind foot, soon after it the forefoot of the same side, then the other side. The head and the trunk sway                                                                                            |         |

## Morph options (`morph`)

The options are the two forms of the wild animal, not breeds. Only colors differ. The Chinese form is the default: it is
said to be the one that most zoos in Japan keep (see "What could not be confirmed").

| ID        | Name                | Appearance                                                                                      | Default |
| --------- | ------------------- | ----------------------------------------------------------------------------------------------- | ------- |
| `styani`  | Chinese red panda   | Deep red-brown, a redder face with less white, a strong contrast between the rings of the tail  | ✔       |
| `fulgens` | Himalayan red panda | Lighter orange-brown, a pale forehead and face, a weaker contrast between the rings of the tail |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a red panda standing up (Priority: P1)

A person looking at the spinner sees a red animal with a white-marked face and a thick ringed tail that rises on its hind
legs, raises both forepaws beside its ears, stays like that for a moment and comes down again. The motion repeats without a
break and conveys that something is loading.

**Why this priority**: It is the pose the species is famous for in Japan.

**Independent Test**: Show the spinner, watch one cycle, and confirm that it stands up once, that the hind feet do not
move, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the trunk rises first, the forepaws arrive at the
   ears after it, and the forepaws sink before the trunk leans forward.
2. **Given** a spinner on screen, **When** the animal stands, **Then** the hind feet are flat on the ground and the tail
   lies on it.
3. **Given** a spinner on screen, **When** the animal comes down, **Then** the forepaws land where they stood before.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the animal is one silhouette with the pale rings of the tail, the white parts of the face and the ears cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96, 32, 24 and 16 pixels, and
confirm that the raised arms, the ears and the ringed tail can be told apart.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the back is red and the belly and the legs are dark.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands
   out on both and does not fall apart.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (standing up / resting on a branch / walking) and one of the two forms. With nothing
specified, it is the Chinese form standing up.

**Why this priority**: The calm rest and the steady walk suit places where the big motion of standing up is too much.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "resting on a branch" behavior, **When** one cycle is watched, **Then** the animal stays on the branch with
   its eyes closed and only the back, the hanging parts and one ear move.
2. **Given** the "walking" behavior, **When** one cycle is watched, **Then** the feet on the ground move with the ground and
   the tail stays level.
3. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the
   motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the rings, the brows and the stripes blur together. The upright figure with two raised arms,
  two pointed ears and a thick striped tail must remain.
- With reduced motion (prefers-reduced-motion) "standing up" stops upright with the forepaws raised, "resting on a branch"
  on the branch with the legs hanging, and "walking" on all fours on the ground.
- The black of the belly and the legs is drawn as a dark brown, so that it does not disappear on a dark background, and the
  white of the cheeks and the ears has a rim in the color of the face, so that it does not disappear on a light one.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the red panda from the side, facing left, with the face turned to the viewer. As it
  stands up, the front of the body MUST turn toward the viewer, so that more of the black belly and both arms are seen.
- **FR-002**: The tail MUST be thick, about two thirds as long as the head and the body, with six pale and six dark rings in
  turn and a dark tip.
- **FR-003**: The back MUST be red-brown, and the belly and all four legs dark. The legs MUST be short.
- **FR-004**: The ears MUST be large, triangular, pointed and set wide apart, with white inside. The muzzle, the cheeks and
  a spot over each eye MUST be white, with a reddish-brown stripe from each eye down beside the mouth.
- **FR-005**: In "standing up" the animal MUST rise once per cycle from all fours to upright, and come down again the same
  way. The hind feet MUST stay in place, flat on the ground. The forepaws MUST leave the ground together, arrive at the
  height of the ears after the trunk is upright, stay there for more than a second, sink before the trunk leans forward, and
  land where they stood.
- **FR-006**: The tail MUST be level while the animal is on all fours, and lie on the ground while it stands.
- **FR-007**: In "resting on a branch" the animal MUST lie with its belly on the branch and its chin on it, eyes closed, two legs
  hanging down on each side of the branch, and the tail hanging off to the side. The branch MUST NOT be shown in the other
  behaviors.
- **FR-008**: In "walking" the feet MUST touch the ground in the order near hind, near fore, far hind, far fore, the forefoot
  soon after the hind foot of its side. A foot on the ground MUST move with the ground.
- **FR-009**: The following MUST NOT be drawn: black patches around the eyes (giant panda), a black mask over the nose
  (raccoon), round ears, a red or white belly, a thin tail, a tail held up or wound around a branch, a sixth toe, an open
  mouth, a lunge or a strike.
- **FR-010**: Mono MUST draw the body, the legs, the dark rings and the branch in the ink color, and the pale rings, the white
  parts of the face and the ears, the rim of the eyes and the seams between the limbs and the trunk in the paper color. No
  seam may cross the whole body.
- **FR-011**: The Chinese form MUST be darker, with a darker face and a stronger contrast in the tail than the Himalayan form.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Red panda spinner**: one of the "spinners" of the spinner core. Its species ID is `red-panda`, its group `mammals`.
- **Palette**: body, legs and belly, far legs, dark and pale rings, face, stripes, white parts, eye, closed eye, seams, branch.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one rise, one hold of more than a second and one way down.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head is drawn larger than in the animal, so that the face can be read at small sizes.
- Standing up has two meanings, play and threat. The texts name both, and the drawing takes neither side: the mouth is closed,
  and there is no lunge.
- The paws are drawn round, without toes. The false thumb, a bone of the wrist, does not show from outside.
- The colors are representative colors for the design.

## Sources

- Standing up, "Sit up bipedally, with forepaws raised up toward ears and tail on ground (possibly for balance)", "Only
  observed during play (play invitation) and aggressive interactions"; resting, "Lie with belly along tree branch, legs
  dangling to the sides, and chin resting on branch, tail stretched out or off to the side", in warmer weather; walking,
  "Most commonly move legs on same side of body together", "On ground, tail held horizontal to ground":
  [San Diego Zoo Wildlife Alliance Library, behavior](https://ielc.libguides.com/sdzg/factsheets/redpanda/behavior) (read;
  it reports Roberts 1981 and Roberts & Gittleman 1984, which were not opened)
- That animals in a Japanese zoo stand up with both arms raised, mainly to look bigger and to check their surroundings:
  [Kyoto City Zoo, answer to a visitor](https://zoo.city.kyoto.lg.jp/zoo/uploads/image/anon708.pdf) (read)
- "They stand on their hind legs, raise the forelimbs above the head and then pounce":
  [Wikipedia, Red panda](https://en.wikipedia.org/wiki/Red_panda) (read)
- Belly and limbs black, back darkest along the middle; ears large, triangular and pointed; white on the muzzle, the cheeks
  and the edges of the ears; a reddish-brown stripe from the eyes to the corners of the mouth; nine or more dark bands on the
  tail of adults; a tail of about two thirds of the head and body, not prehensile:
  [San Diego Zoo Wildlife Alliance Library, characteristics](https://ielc.libguides.com/sdzg/factsheets/redpanda/characteristics) (read)
- "About 12 alternating red and buff rings"; plantigrade feet; front legs "angled inward, leading to its waddling walk":
  [Animal Diversity Web](https://animaldiversity.org/accounts/Ailurus_fulgens/) (read)
- The two forms: the face of the Chinese red panda is redder with less white, and its tail rings are more distinct, the pale
  ones more whitish: Hu, Y. et al. (2020), "Genomic evidence for two phylogenetic species and long-term population bottlenecks
  in red pandas", _Science Advances_ 6(9), eaax5751, [doi:10.1126/sciadv.aax5751](https://doi.org/10.1126/sciadv.aax5751)
  (read). The Himalayan form has a "lighter coloured forehead", the Chinese one a darker coat:
  [Wikipedia, Red panda](https://en.wikipedia.org/wiki/Red_panda) (read)

What could not be confirmed:

- **How standing up runs**: no video of it was found. That the arms go up after the trunk, how fast it rises, how long it
  stands, the duck before it and the way down are a stylization. The one photo that was looked at
  ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lesser_panda_standing.jpg)) shows the body from the side,
  heels down and tail on the ground, with the paws in front of the throat; the height of the paws follows the texts.
- **Wild animals**: the descriptions of standing up come from captive animals.
- **The order of the feet**: that the forefoot follows the hind foot of its side ("lateral sequence lateral couplet" gaits)
  was read in an abstract only: Plocek, M. R. & Dunham, N. T. (2023), _Journal of Experimental Zoology Part A_ 339, 755–766,
  [doi:10.1002/jez.2725](https://doi.org/10.1002/jez.2725) (abstract). The delay between them, the share of time on
  the ground and the speed are a stylization.
- **The number of rings**: the sources give different counts. Twelve in all is one of them; the six dark ones are fewer than
  the "9 or more dark bands", because narrower rings would blur.
- **The rest**: the closed eyes, the swinging legs and tail, the rate of the breath and the ear are composition. The source
  has the tail "stretched out or off to the side"; that its end hangs below the branch is a stylization.
- **That most red pandas in Japanese zoos are of the Chinese form**: read in the Japanese Wikipedia, where the sentence is
  marked as needing a source.
