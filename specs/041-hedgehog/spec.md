# Feature Specification: Four-toed hedgehog spinner

**Feature Branch**: `041-hedgehog` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "ハリネズミは追加してください。" (Add the hedgehog.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Four-toed hedgehog (African pygmy hedgehog) / ヨツユビハリネズミ                                                                                                                                    |
| Scientific name              | _Atelerix albiventris_                                                                                                                                                                              |
| Classification               | Mammalia, Eulipotyphla, Erinaceidae                                                                                                                                                                 |
| Distribution                 | Dry, open habitats from Senegal and Gambia east to Somalia, and south to Mozambique; kept as a pet in Japan                                                                                         |
| Why chosen                   | It is the hedgehog people in Japan keep and mean by "ハリネズミ". No other animal here changes its outline as much: a low oval with a pointed snout becomes a round ball of spines without any head |

It is not the European hedgehog (_Erinaceus europaeus_), which has a brown face and which most texts on hedgehogs are about.

What makes this species distinctive (what the motion and the shape take in):

- **Rolling up**: it raises its spines and crouches; then the muscle of the back pulls the loose spiny skin around the whole
  body, and a muscle along its rim closes it like a purse string.
- **Self-anointing**: it makes a frothy saliva and puts it on its own spines with its long tongue.
- **Two coats**: a mantle of short spines, each pale at the base and the tip with a dark band between, on the back and the crown;
  soft white fur on the face, the legs and the belly.

The closest motions are the ball of the ball python ([009](../009-ball-python/spec.md)), a coil of a smooth body, and the
ring of the armadillo lizard ([015](../015-armadillo-lizard/spec.md)), which bites its tail. Here an animal on four legs becomes a spiked disc.

## Behavior options (`behavior`)

| ID       | Name           | Description                                                                                                                                                                                                                                                                                | Default |
| -------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `curl`   | Rolling up     | The spines rise and the body crouches; the head bends down and in; the mantle closes over the head and the feet to a ball that stands on the ground. It is held, breathing. The nose comes out low at the front and waits; then the head and the feet follow, and the spines lie down last | ✔       |
| `anoint` | Self-anointing | The head nods low as it chews, then turns past the viewer to its own back. The pink tongue reaches the spines three times and leaves a little froth each time. The head turns back, and the froth is gone                                                                                  |         |
| `forage` | Foraging       | It walks with its nose just above the ground. The head sinks and rises, and the nose twitches                                                                                                                                                                                              |         |

## Morph options (`morph`)

Colors of the hedgehogs that are kept. The names are those of the trade; the default is the common color. Only colors differ.

| ID                | Name                            | Appearance                                                                                        | Default |
| ----------------- | ------------------------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `salt-and-pepper` | Salt & pepper (ソルト&ペッパー) | Dark brown bands on whitish spines, white face with a grayish-brown muzzle, dark nose, black eyes | ✔       |
| `cinnamon`        | Cinnamon (シナモン)             | Light brown bands, white face, pink nose and skin, dark eyes                                      |         |
| `albino`          | Albino (アルビノ)               | White all over, pink nose and skin, red eyes                                                      |         |
| `pinto`           | Pinto (パイド)                  | As salt & pepper, with a patch of wholly white spines and pale skin on the back                   |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a hedgehog by its spines and its ball (Priority: P1)

A person looking at the spinner sees a small animal with a pointed snout under a coat of spines. It raises them, tucks its
head in and becomes a ball. After a while a nose looks out, and the animal unrolls. The motion repeats without a break and
conveys that something is loading.

**Why this priority**: A hedgehog and its ball are known to every child, and the change of outline reads at the size of an icon.

**Independent Test**: Show the spinner, watch one cycle, and confirm that the spines rise first, that no head or foot shows on
the ball, that the ball stays where it is, and that nothing jumps at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** it is at rest, **Then** the spines lie backward, and the face, the belly and the feet show.
2. **Given** a spinner on screen, **When** one cycle is watched, **Then** it becomes a ball, stays one for more than a second and unrolls to the pose it began in.
3. **Given** a spinner on screen, **When** it unrolls, **Then** the nose appears first, low at the front.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the hedgehog is one silhouette with a jagged back. The eye, the rim of the ear, the mouth, the line of the cheek and the
tips of the spines on the mantle are cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96, 24 and 16 pixels, and confirm
that the oval with its snout and the ball can be made out.

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette stands out on both and is in one piece.
2. **Given** the albino in color, **When** it is viewed on a white background, **Then** the outline stays visible.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (rolling up / self-anointing / foraging) and one of four colors. With nothing specified, it is
a salt & pepper hedgehog that rolls up.

**Why this priority**: People who keep a hedgehog want its color, and know self-anointing as its strangest habit.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** "self-anointing", **When** one cycle is watched, **Then** the head turns to the back by way of a view from the front, and the tongue reaches the spines three times.
2. **Given** "foraging", **When** one cycle is watched, **Then** a foot on the ground moves back evenly, as over ground that passes by, and the nose stays low.
3. **Given** a morph, **When** it is viewed, **Then** it has the appearance of the table above, and the shape and the motion are unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the single spines, the toes and the froth blur together. The pointed snout, the pale face
  under a dark back and the change from oval to disc must remain. Self-anointing is then seen only as a head that turns, and
  foraging as a head that sinks and rises; neither is the default for this reason.
- With reduced motion (prefers-reduced-motion) every behavior shows the same pose: standing, the spines flat, facing left.
- The albino is drawn with off-white spines and beige bands, and its white parts have a rim, so that it does not disappear on white.
- A `color` replaces the bands of the spines; the skin between them stays.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the hedgehog from the side, facing left, standing on the ground, low and oval, with short
  legs and a very short tail.
- **FR-002**: Spines MUST be drawn on the back and the crown only. The face, the belly and the legs MUST be free of them. The snout MUST
  be long and pointed, the eye small and dark, the ear round and visible in front of the mantle.
- **FR-003**: Where toes are drawn, there MUST be five on the forefoot and four on the hind foot.
- **FR-004**: The spines MUST be short, pale at the tip with a dark band below it. At rest they MUST lie backward.
- **FR-005**: In "rolling up" the spines MUST rise and the body crouch before the mantle closes. As a ball, it MUST be a disc of raised spines
  that stands on the ground, without a visible head, foot or tail, for at least 1.5 seconds.
- **FR-006**: In unrolling, the nose MUST appear first, low at the front, and wait; the head and then the feet follow, and the spines lie down last.
- **FR-007**: The ball MUST NOT roll, turn or leave its place. The following MUST NOT be drawn either: fruit or leaves carried on the spines, spines that are
  shot off, a predator, an open or screaming mouth, spines jabbed at anyone, a running wheel.
- **FR-008**: In "self-anointing" the head MUST turn in depth: the snout shortens, both eyes and ears are seen from the front, and the snout lengthens on the
  other side. It MUST NOT flip over.
- **FR-009**: The tongue MUST be pink, reach the spines of the back three times, and be out only while the head is turned. The froth MUST be a few small dots on the spines, not foam around the mouth
  (which would look like illness). No paw is used, and the feet MUST stay in place.
- **FR-010**: In "foraging" a foot that carries weight MUST move back at an even speed on the ground, and at least two feet MUST carry it at every moment. The nose
  MUST stay near the ground without touching it.
- **FR-011**: Each morph MUST have the colors of the table above. Only the albino has red eyes. The patch of the pinto MUST be on the back.
- **FR-012**: Mono MUST draw the silhouette in the ink color, spines on the outline included, and the eye, the rim of the ear, the lines, the froth and the tips of the spines over the mantle in
  the paper color. No paper line may cut the silhouette in two.
- **FR-013**: One cycle MUST last 2–6 seconds at 1× speed.

### Key Entities

- **Hedgehog spinner**: one of the "spinners" of the spinner core. Its species ID is `hedgehog`, its group `mammals`.
- **Palette**: bands and tips of the spines, skin between them, fur, rim, ear, inside of the ear, lines, feet, far feet, muzzle, nose, eye and its glint, tongue, froth, patch.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains one closing, one hold and one opening.
- **SC-002**: Every part is in the same position at the start and the end of the cycle, and stays inside the frame.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The head and the eye are drawn larger, and the spines fewer and thicker, than in the animal, so that they can be read at small sizes.
- Hedgehogs roll up out of fear. The motion is slow and is drawn as a cautious pause, without anything that frightens it.
- The colors are representative colors for the design. Other colors of the trade (シニコット, アプリコット, ホワイト) are out of scope.

## Sources

- Rolling up, in this order: "A wary hedgehog will erect the spines and crouch. When a hedgehog is frightened, the panniculus muscle contracts and pulls
  the loose spiny skin around the entire body", and a "purse-string–like muscle … cinches the mantle closed"; self-anointing: it "licks, bites, or holds
  the material in its mouth, creates a frothy saliva, and applies the saliva mixture to its spines with its long tongue", "The purpose of this behavior is
  unknown"; nocturnal, it travels "for miles in search of prey" and makes "a variety of snuffling noises" while foraging; habitat:
  [Merck Veterinary Manual, Four-Toed (African Pygmy) Hedgehogs](https://www.merckvetmanual.com/exotic-and-laboratory-animals/four-toed-african-pygmy-hedgehogs/overview-of-four-toed-african-pygmy-hedgehogs) (read)
- "generally oval shape", short limbs, a body low to the ground, "a very short tail"; the ball "about the size of a large grapefruit"; self-anointing in "a series of remarkable
  contortions": [Animal Diversity Web](https://animaldiversity.org/accounts/Atelerix_albiventris/) (read)
- Distribution; long nose, small eyes, relatively large ears; spines of 0.5 to 1.7 cm that "always have a white base and tip"; white face, legs and underparts, brown around
  the muzzle; four toes on the hind foot; spines are not released: [Wikipedia, Four-toed hedgehog](https://en.wikipedia.org/wiki/Four-toed_hedgehog) (read)
- Five toes on the forefoot and four on the hind foot; the colors of the trade in Japan, of the spines, the skin, the nose and, for the albino, the eyes; ソルト&ペッパー as the common
  color: [アットホーム, ハリネズミの飼い方](https://www.athome.co.jp/contents/withpet/hedgehog/) (read)
- The posture of self-anointing: the forefeet planted, the body bent, the head turned back over the shoulder with the snout in the spines, no paw used:
  a series of five photographs of one animal in Mexico, for example [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Atelerix_albiventris,_Coacalco,_Mexico,_self-annointing_202510p3.jpg) (footage, stills)

What could not be confirmed:

- **How fast** it rolls up, how long it stays a ball, and the whole **order of unrolling** (nose, head, feet, spines): no source was found. Both are stylized, and so are the two breaths of the ball.
- **That the head goes down first** was read for the European hedgehog only
  ([Wildlife Online](https://www.wildlifeonline.me.uk/animals/article/european-hedgehog-size-appearance)).
- **The number and rhythm of the tongue strokes**, and the way the head turns there and back. The posture comes from stills of one animal. The whole body bends sideways in
  them; from the side only the head turns here, and the trunk gets a little shorter.
- **The order of the feet** in the walk. Diagonal feet step together here. The foraging nose low over the ground is general knowledge; the source says that it searches and snuffles.
- **The pinto**: the Japanese source says that the colors of the spines are mixed. That it is a patch of wholly white spines was read in an excerpt only; its place is a
  stylization. The source gives no **eye color of the cinnamon**; a photograph of a pale brown animal shows dark eyes.
- The colors outside the spines vary: the Japanese source gives the salt & pepper a dark face, Wikipedia and the photographs a white one with a dark muzzle. The white one is drawn.
- No footage of this species rolling up was found.
