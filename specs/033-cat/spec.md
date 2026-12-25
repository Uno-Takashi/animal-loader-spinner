# Feature Specification: Cat spinner

**Feature Branch**: `033-cat` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "猫は追加してください。" (Add the cat.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Cat (domestic cat) / ネコ（イエネコ）                                                                           |
| Scientific name              | _Felis catus_ (much of the literature on its behavior says _Felis silvestris catus_)                            |
| Classification               | Mammalia, Carnivora, Felidae                                                                                    |
| Distribution                 | All over the world, with people                                                                                 |
| Why chosen                   | Everybody in Japan knows it, and knows what it says with its tail and its paws. The first mammal of the library |

No breed is meant: it is the ordinary short-haired house cat, with upright ears and a long tail.

What makes this species distinctive (what the motion and the shape take in):

- **Tail up**: a cat holds its tail upright as a friendly greeting. The tip may bend slightly to one side.
- **Slow blink**: facing a person, it narrows its eyes in a series of half-blinks and then narrows or closes them for longer.
- **Kneading**: it presses its forepaws in turn into something soft, as if walking in place.
- **Outline**: a rounded head with a short muzzle and two upright triangular ears, and a long slim tail.

The closest motion is the tail wave of the leopard gecko ([002](../002-leopard-gecko/spec.md)), which is seen from
above and goes from side to side. Here the body is seen from the side, and the tail rises to a pole and sinks again. No
other spinner closes its eyelids slowly.

## Behavior options (`behavior`)

| ID           | Name       | Description                                                                                                                                                                                                   | Default |
| ------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `tail-up`    | Tail up    | The hanging tail rises, root first, to a pole; its tip bends over; it is held, and sinks again. The head lifts a little with it                                                                               | ✔       |
| `slow-blink` | Slow blink | Two half-blinks, then both eyes close slowly, stay closed for a moment and open more slowly still. The head sinks and the tip of the tail curls up with it                                                    |         |
| `knead`      | Kneading   | The forelegs reach forward onto a cushion and press into it in turn. The lifted one folds at the elbow and its paw hangs. The cushion gives way under one paw and swells under the other. The eyes are closed |         |

## Morph options (`morph`)

The coats of house cats in Japan. Brown tabby is the default: it was the most kept coat in a Japanese survey. Only colors
and pattern differ.

| ID            | Name                        | Appearance                                                                                                                      | Default |
| ------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `brown-tabby` | Brown tabby (キジトラ)      | Warm brown with black-brown stripes, an "M" on the forehead, bars on the leg, rings on the tail; pale muzzle; yellow-green eyes | ✔       |
| `red-tabby`   | Red (orange) tabby (茶トラ) | Orange with darker stripes in the same places; amber eyes                                                                       |         |
| `calico`      | Calico (三毛)               | White with large separate patches of orange and black on the head, the back and the rump; black tail; amber eyes                |         |
| `tuxedo`      | Tuxedo (ハチワレ)           | Black with a white muzzle that runs up between the eyes as an inverted V, white throat, chest and forepaws; yellow eyes         |         |
| `black`       | Black (黒)                  | Black all over, golden eyes                                                                                                     |         |
| `white`       | White (白)                  | White all over, pink nose and ears, blue eyes                                                                                   |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a cat by its ears and its raised tail (Priority: P1)

A person looking at the spinner sees a cat that stands and looks at them. Its tail rises, stands upright with the tip bent
over, and sinks again. The motion repeats without a break and conveys that something is loading.

**Why this priority**: Two pointed ears and an upright tail are a cat even at the size of an icon, and the greeting is
friendly.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the tail rises root first, is held and sinks,
that the feet do not move, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** the tail hangs down behind the hind legs.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** the tail rises to a pole, the tip bends over, and the tail sinks to where it began.
3. **Given** a spinner on screen, **When** the tail is up, **Then** it does not swing from side to side and is not puffed up.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the cat is one silhouette, with the eyes, the inside of the ears, the nose, the mouth, the jaw and the stripes cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96, 24 and 16 pixels, and confirm
that the ears and the tail can be made out.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands out on both and is in one piece.
2. **Given** the white and the black coat in color, **When** they are viewed on a light and a dark background, **Then** the outline stays visible.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (tail up / slow blink / kneading) and one of six coats. With nothing specified, it is a brown
tabby that raises its tail.

**Why this priority**: People want the coat of their own cat.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** "slow blink", **When** one cycle is watched, **Then** the eyes narrow twice without closing, and then close, both together.
2. **Given** "kneading", **When** one cycle is watched, **Then** the forepaws press in turn and the hind feet stay in place.
3. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the whiskers, the toes and the stripes blur together. The two ears and the tail that
  rises must remain. The eyes cannot be made out below 24 pixels: there the slow blink shows only as the head that sinks
  and the tip of the tail that curls. Kneading is made for 24 pixels and more: below that hardly more than a rocking head is left.
  Neither is the default for this reason.
- With reduced motion (prefers-reduced-motion) it stands with its tail hanging and its eyes open in "tail up" and "slow blink".
  In "kneading" it stands with both forepaws on the cushion and its eyes closed.
- The black coats are a dark gray with a lighter rim and the white coats are off-white with a grayish rim, so that none
  disappears on a background.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the cat standing, its body from the side and its face turned to the viewer, with both
  eyes and both ears visible.
- **FR-002**: There MUST be two upright, triangular ears, wide apart, on a rounded head with a short muzzle, and a long,
  slim tail with a blunt tip.
- **FR-003**: There MUST be four legs, the far ones set apart by a darker shade. Where toes are drawn, there MUST be four on a
  foot (the fifth of the forefoot does not touch the ground). Claws MUST NOT be drawn.
- **FR-004**: The pupils MUST be upright ellipses, not slits.
- **FR-005**: In "tail up" the tail MUST rise root first to within ten degrees of vertical, be held for at least one second,
  and sink again. The tip MUST bend over only once the tail is up. The tail MUST stay inside the frame.
- **FR-006**: The tail MUST NOT swing from side to side, lash or bristle, and the feet MUST stay in place in "tail up" and "slow blink".
- **FR-007**: In "slow blink" both eyes MUST narrow by about half two times without closing, and then close slowly, stay
  closed for at least 0.6 seconds and open more slowly than they closed. It MUST NOT wink with one eye or flicker. The closed eye MUST be one curve.
  While the eyes are closed the head MUST be lower, and the tip of the tail curled; the tip MUST curl up and uncurl once, slowly, so
  that the behavior can be seen at the size of an icon.
- **FR-008**: In "kneading" the forepaws MUST press alternately, half a cycle apart, and at every moment at least one MUST
  carry weight. A paw that presses MUST NOT slide. The lifted foreleg MUST fold at the elbow with the shoulder in place, and the forearm MUST stay visible between
  the trunk and the paw. The cushion MUST be shown in this behavior only, and give way under the paw that presses. The hind feet MUST NOT knead.
- **FR-009**: The following MUST NOT be drawn: an open mouth, teeth, flattened ears, an arched back, bristling fur (fear or
  threat), eyelashes, hearts.
- **FR-010**: Mono MUST draw the silhouette in the ink color and the eyes, the inside of the ears, the nose, the lines and
  the stripes of the tabbies in the paper color. No paper line may cut the silhouette in two. The whiskers MUST NOT show as marks in the parts that are cut out. An edge in the paper
  color MUST part the near foreleg from the far one in "kneading". Coats without stripes MUST NOT show any.
- **FR-011**: Each coat MUST have the colors and the places of the table above. The rump, the back and the tail of the calico MUST show both of its colors.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Cat spinner**: one of the "spinners" of the spinner core. Its species ID is `cat`, its group `mammals`.
- **Palette**: body, far legs, rim, stripes, light parts, the two patches, iris, pupil, pink of the nose and ears, lines, whiskers, cushion and its edge.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one rise, one hold and one fall of the tail.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head is drawn larger than in the animal, so that the face can be read at small sizes.
- The colors are representative colors for the design. The eye colors of the coats vary freely in the animal.
- Breeds, long hair, short and bent tails and other coats are out of scope.

## Sources

- The "tail up" signal, "in which a cat sticks its tail into an upright position. The tail tip may bend slightly to one
  side", a greeting, though not only that (rank matters too): Vitale, K. R. (2022), "The Social Lives of Free-Ranging Cats", _Animals_ 12, 126,
  [doi:10.3390/ani12010126](https://doi.org/10.3390/ani12010126) (read)
- The slow blink sequence: "a series of half-blinks (where the eyelids move towards each other without ever fully closing
  the eye) followed by either prolonged narrowing of the eye aperture or a full eye closure", seen more often in reply to
  the slow blink of a person: Humphrey, T. et al. (2020), "The role of cat eye narrowing movements in cat–human communication", _Scientific
  Reports_ 10, 16503, [doi:10.1038/s41598-020-73426-0](https://doi.org/10.1038/s41598-020-73426-0) (read)
- Kneading: "Forelimbs outstretched, a kneading cat will press each paw in turn into a soft surface as if walking in place";
  a sign of a cat that feels happy and safe: [Scientific American](https://www.scientificamerican.com/article/why-do-cats-knead-like-theyre-making-biscuits/) (read);
  by nursing kittens, and common in adults: [The Conversation](https://theconversation.com/why-do-cats-knead-192743) (read);
  often on a blanket or a person: [Cats Protection](https://www.cats.org.uk/cats-blog/why-do-cats-knead) (read)
- Five digits on the forefeet and four on the hind feet; claws that do not extend when it walks:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Felis_catus/) (read). The first digit of the forefoot does not touch the ground:
  [Wikipedia, Dewclaw](https://en.wikipedia.org/wiki/Dewclaw) (read)
- The tabby pattern: an "M" on the forehead, bars on the legs, rings around the tail; brown tabby with a warm brown or bronze ground
  and black stripes: [CFA, coat and color descriptions](https://cfa.org/coat-color-descriptions/) (read)
- Tuxedo: white limited to the face, the paws, the throat and the chest: [Wikipedia, Bicolor cat](https://en.wikipedia.org/wiki/Bicolor_cat) (read)
- The coats kept and liked most in Japan (キジトラ first, then black and white and 茶トラ; 茶トラ and 三毛 as favorites):
  a survey reported by [Mynavi News](https://news.mynavi.jp/article/20241207-3073247/) (read)

What could not be confirmed:

- **How fast** the tail rises and sinks, how long a slow blink takes, and the rate of kneading were not found. The timing of all
  three behaviors is a stylization, and so is the way the tail unrolls from its root.
- **The head that sinks and the tip of the tail that curls during a slow blink** are composition: the source measured the eyes only. They are
  slow and small, because a tail that lashes means something else.
- **That a cat raises its tail while it stands still**: the sources describe it on approach. The walk is left out. The study
  of the signal itself (Cafazzo & Natoli 2009, [doi:10.1016/j.beproc.2008.09.008](https://doi.org/10.1016/j.beproc.2008.09.008)) was read as an abstract only.
- **The pose**: that all three happen with the body from the side and the face to the viewer, the height to which a paw is lifted and how far the leg folds, the closed eyes while kneading and the small
  movements of the head are composition. No footage was inspected.
- **Kneading** rests on popular pages that quote experts.
- **The shape of the pupil** is general knowledge. That calico cats are white with large patches of black and red, and that
  white cats can have blue eyes, was read in an excerpt only. The places of the patches and stripes are a stylization.
