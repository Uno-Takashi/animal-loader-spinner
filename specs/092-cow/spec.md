# Feature Specification: Cow (Holstein Friesian) spinner

**Feature Branch**: `092-cow` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------- |
| English name / Japanese name | Cow (Holstein Friesian) / ウシ（ホルスタイン）                               |
| Scientific name              | _Bos taurus_                                                                 |
| Classification               | Mammalia, Artiodactyla, Bovidae                                              |
| Distribution                 | Domestic; the breed is kept in more than 150 countries                       |
| Why chosen                   | The most widespread breed of cattle, and the cow of picture books everywhere |

What makes this species distinctive:

- **It chews its food twice.** Lying down, it brings grass back up, chews it with the jaw going round sideways, swallows, and seconds later
  brings up the next mouthful.
- **A tongue that reaches its own nostrils.**
- **Large patches with sharp edges**, no two cows alike, on a white coat.

## Behavior options (`behavior`)

| ID           | Name             | Description                                                                                         | Default |
| ------------ | ---------------- | --------------------------------------------------------------------------------------------------- | ------- |
| `chew-cud`   | Chewing the cud  | Chews with the lower jaw going round sideways, swallows, pauses with eyes shut, and starts the next | ✔       |
| `lick-nose`  | Licking its nose | The tongue goes up the side of the muzzle into one nostril, then on the other side into the other   |         |
| `shoo-flies` | Shooing flies    | Shakes the head, beats the ears, and flicks the tail over its flank                                 |         |

## Morph options (`morph`)

| ID                | Name            | Appearance                                | Default |
| ----------------- | --------------- | ----------------------------------------- | ------- |
| `black-and-white` | Black and white | Black patches on white, the vast majority | ✔       |
| `red-and-white`   | Red and white   | The same patches in red-brown             |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a cow chewing the cud (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a lying dairy cow is recognized, its jaw going round
   sideways and stopping for a moment.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant, **When** the tongue is in the nostril, **Then** it can still be told from the muzzle and from the body.

### User Story 3 - Choose a behavior and a color (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `shoo-flies`, **When** the tail flicks, **Then** it lands on the flank and swings back.

### Edge Cases

- **Small sizes (16–24 px)**: The blaze between two dark patches, the muzzle, the ears and the patched body have to be left. The eyes, the
  hoof and the thigh line may be lost.
- **Reduced motion**: `chew-cud` rests with the jaw out to one side, `lick-nose` with the tongue in a nostril, `shoo-flies` with the head
  tilted and the tail on the flank.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The cow MUST lie on its chest, the face to the viewer, the body running back to the right, both forelegs folded in front, a dark
  hoof at the end of the one on the right, the tail hanging from the rump.
- **FR-002**: The head MUST be longer than wide, with a white blaze between two dark patches that hold the eyes, a dark forelock, a
  broad pink muzzle with two dark nostrils, and ears that stand out sideways below the forelock, pink inside.
- **FR-003**: The coat MUST be white with patches on shoulders and rump, forelegs and belly white; the switch of the tail MUST be cream, darker
  than the flank. A thin rim around the whole animal MUST keep it visible on light and dark pages.
- **FR-004**: `red-and-white` MUST change the patches from blackish to red-brown and leave the white, the pink and the hoof as they are.
- **FR-005**: In `chew-cud` the lower jaw MUST drop to one side, swing across to the other while it closes, and slide back closed, five
  times over, in the same direction each time. The eyes MUST stay still in it, and the muzzle follow it by no more than a hair.
- **FR-006**: After the chews the jaw MUST stay shut while the head lifts for the swallow, the eyes close and open, and the ears flick; then
  the head dips and the next cud arrives before the seam.
- **FR-007**: In `lick-nose` the tongue MUST come out from under the upper lip with the jaw down, go up against the side of the muzzle, broad
  there and slim at the tip, cover the nostril, and go back the same way; then the same on the other side. It MUST NOT be seen while it
  changes sides.
- **FR-008**: In `shoo-flies` the head MUST swing to both sides, further toward the flank, with the eyes shut, the ears MUST beat, and the tail
  MUST swing from its root over the flank, its end lagging behind, and back. No line of the body may cross the tail.
- **FR-009**: These MUST NOT be drawn: upper front teeth (cattle have none), grass in the mouth or in the cud, horns, an udder, and flies.
- **FR-010**: In mono the patches, the tongue, the tail with its switch and the hoof MUST be ink, the white parts and the muzzle paper. Paper
  lines MUST part the head from the shoulder on both sides, and the tongue and the tail from all that lies under them.
- **FR-011**: The breath, the only motion of the body, MUST NOT move the ground line.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "cow" within a second.

## Sources

Opened on 2026-12-26 and 27.

- [Beauchemin 2018](https://doi.org/10.3168/jds.2017-13706), a review of eating and rumination in dairy cows, _J. Dairy Sci._ 101: cattle chew with
  lateral movements of the lower jaw, on one side at a time; the cud is chewed for 30 to 70 s and swallowed, and the next comes up 2 to 4 s
  later; it is slower and more regular than eating, and goes with lying down.
- [Avedik et al. 2023](https://doi.org/10.1002/jmor.21554), _J. Morphology_ 284: ruminants have lost all upper incisors.
- [Dorshorst et al. 2015](https://doi.org/10.1371/journal.pone.0128969), _PLoS ONE_ 10, on this breed: the vast majority black and white
  spotted, a subset red and white.
- [Kojima et al. 2019](https://doi.org/10.1371/journal.pone.0223447), _PLoS ONE_ 14: head throws, ear beats and tail flicks are among the ways cows repel flies (six Japanese Black cows).
- [Farmer's Weekly](https://www.farmersweekly.co.za/farm-basics/how-to-livestock/signs-healthy-dairy-cow/), signs of a healthy dairy cow: it licks its
  nose often, and flicks its ears against flies.
- [University of Wisconsin Extension](https://livestock.extension.wisc.edu/articles/resources-for-handling-down-cattle): cattle normally lie on the
  chest, the front legs folded underneath.
- [FAO](https://www.fao.org/dairy-production-products/dairy/cattle/en): the most widespread breed, in more than 150 countries.
- Footage of lying cows: [a Jersey from the front](https://www.storyblocks.com/video/stock/a-jersey-dairy-cow-chews-its-cud-at-tilba-new-south-wales-353124957)
  chews the cud: the jaw opens down and to one side, swings across while it closes, and slides back with the lips shut, once in 0.87 s;
  [a red Holstein](https://www.storyblocks.com/video/stock/dairy-cows-resting-and-chewing-cud-in-pasture-shade-359181156) does so about once a
  second, now and then with its eyes shut; [a Hereford](https://www.storyblocks.com/video/stock/brown-hereford-cow-lying-on-straw-chewing-cud-353526244)
  turns its head aside once with one beat of the ear, and 3 s later throws it back to its flank.
- Footage of standing Holsteins: [cud](https://commons.wikimedia.org/wiki/File:Roemiaedje_vatche.webm): the head lifts, the jaw stays shut for some
  6 s, the ears flick, and it chews on; [a lick](https://commons.wikimedia.org/wiki/File:Methans%C3%BCnder_Kuh.webm) (2:35), the tongue round the
  muzzle into a nostril; [a tail swinging](https://commons.wikimedia.org/wiki/File:Farm_Sanctuary_cow_munching.webm) up
  to the patch on the rump, its switch cream.
- Photographs: [lying from the front](<https://commons.wikimedia.org/wiki/File:Cortina_(50162449076).jpg>) (another breed), [black and red
  heifers](https://commons.wikimedia.org/wiki/File:Génisses_prim'Holstein_et_red_Holstein_02.jpg), partly pink muzzles,
  [tongue in the nostril](https://commons.wikimedia.org/wiki/File:French_cow.jpg) (another breed),
  [a black poll](https://commons.wikimedia.org/wiki/File:Alice_The_Holstein_Cow.jpg).

**What could not be confirmed**:

- Five chews stand for some fifty, and the pause is cut to about 1.5 s of shut jaw. The shut eyes in it and the dip before the next cud are by
  eye.
- That a cow licks the left and right nostril in turn. The lick is slower than in the footage.
- A tail flicked over the flank by a lying cow was not found on film. The order of head, ears and tail, the swing to both sides and the shut
  eyes are by eye.
- The pattern and the all-pink muzzle are one of many. No Holstein in the footage has horns.
- The head is drawn too large, so that the jaw reads at small sizes.
