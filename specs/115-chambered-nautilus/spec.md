# Feature Specification: Chambered nautilus spinner

**Feature Branch**: `115-chambered-nautilus` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                      |
| ---------------------------- | ---------------------------------------------------- |
| English name / Japanese name | Chambered nautilus / オウムガイ                      |
| Scientific name              | _Nautilus pompilius_                                 |
| Classification               | Cephalopoda, Nautilida, Nautilidae                   |
| Distribution                 | Indo-Pacific, along coral reefs, down to about 700 m |
| Why chosen                   | The "living fossil"; its spiral is known worldwide   |

What makes this species distinctive:

- **A smooth, coiled, floating shell**, cream with rust-red flames above and behind.
- **A thick, warty hood**, which closes the opening like a lid.
- **About 90 thin tentacles without suckers**, which come out of sheaths.
- **A large eye that is a pinhole**, with a groove from the hole down.
- **A funnel under the tentacles** that drives it backward.

## Behavior options (`behavior`)

| ID     | Name              | Description                                                                            | Default |
| ------ | ----------------- | -------------------------------------------------------------------------------------- | ------- |
| `jet`  | Jet               | Water from the funnel drives it backward, shell first; the shell rocks and swings back | ✔       |
| `hide` | Hide in its shell | Tentacles in, hood down; then it opens a little, looks out and comes out again         |         |

## Morph options (`morph`)

| ID       | Name   | Appearance                                                          | Default |
| -------- | ------ | ------------------------------------------------------------------- | ------- |
| `normal` | Normal | Past its youth: only in young animals the stripes reach the opening | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a nautilus that swims by jets (Priority: P1)

**Acceptance Scenarios**:

1. **Given** the spinner at 32 px, **When** one cycle is watched, **Then** a striped, coiled shell is pushed and rocks.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant on a dark page, **When** the hood closes, **Then** shell and hood are told apart.

### User Story 3 - Choose a behavior (Priority: P3)

**Acceptance Scenarios**:

1. **Given** the two behaviors in mono at 32 px, **When** both are watched, **Then** they are told apart, also at rest.

### Edge Cases

- **Small sizes (16–24 px)**: the striped shell and the darker hood are still seen.
- **Reduced motion**: `jet` in the middle of a push, water at the funnel; `hide` half open, the eye and the tips of the tentacles out.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The animal MUST be seen from the side, floating free, the head to the right. The shell MUST be round and smooth, its last
  whorl covering the others, and over two thirds of the animal's length.
- **FR-002**: The shell MUST be cream, with at least six rust-red flames that start at its outer edge and taper toward the middle, on the
  upper and hind part only. Below the opening it MUST be plain, but for a fan of red streaks at the middle of the coil.
- **FR-003**: The hood MUST be brown with light warts, darker than the rest of the head, and reach from the middle of the coil over the eye
  to the tentacles.
- **FR-004**: The eye MUST be large and light, with a small dark hole, a dark groove from it down to the edge, and no highlight, for it has
  neither cornea nor lens.
- **FR-005**: At least nine thin tentacles MUST come out of sheaths between hood and funnel, each shorter than a third of the shell. The
  funnel MUST lie below them and point forward and down.
- **FR-006**: In `jet` water MUST leave the mouth of the funnel to the lower right, clear of the tentacles, and drive the animal in one
  push, without a stop, to the upper left, shell first, by over a tenth of the frame; then it falls back.
- **FR-007**: In `jet` the push MUST tip the shell, its opening down; the shell MUST swing back past its resting position, and settle by a
  smaller swing.
- **FR-008**: In `jet` the tentacles MUST be straight, in line with the head, from the first water until the end of the push, and sink
  between two jets.
- **FR-009**: In `jet` the eye MUST turn against the rocking and stay level within 4°.
- **FR-010**: In `jet` specks in the water MUST pass to the lower right, above and below the animal, never in front of it, and never slower
  than it falls back.
- **FR-011**: In `hide` the tentacles MUST slide into their sheaths and the funnel go in first; then the hood MUST turn down, around the
  middle of the coil, until its edge lies behind the edge of the shell and nothing of eye, tentacles and funnel is seen.
- **FR-012**: In `hide` the hood MUST then open a little, slower than it closed, so that the eye looks out and the tips of the tentacles
  show; only when it is open they come out all the way and feel about.
- **FR-013**: In mono the shell MUST be paper inside an ink outline, on a light page as in the animal; warts, creases and eye are paper, the
  rest ink. Paper lines MUST part the hood from the shell and from the head.
- **FR-014**: These MUST NOT be drawn: ground or a foot, an opened shell that shows its chambers, ribs on the shell, suckers.
- **FR-015**: An outline in a middle tone MUST hold the cream shell on white and on dark pages.
- **FR-016**: One cycle MUST be 2–6 seconds.

## Success Criteria _(mandatory)_

- **SC-001**: Without its name, a person says "nautilus" within a second.

## Sources

Opened on 2026-12-28.

- [Willey 1902](https://archive.org/details/contributiontona00will), pp. 739–740: the pumping funnel drives the shell backward; the
  tentacles "hang down listlessly" when it is stationary and "are held out straight" when it swims vigorously; "the mouth of the shell is
  closed by the thick warty hood".
- [Neil & Askew 2018](https://doi.org/10.1098/rsos.170467), _R. Soc. Open Sci._ 5: 170467: 77 % of the swims go shell first; a jet lasts
  half of its cycle and leaves at 1° to 34° to the path.
- [Peterman & Ritterbush 2022](https://doi.org/10.1093/iob/obac048), _Integr. Org. Biol._ 4: obac048: living nautiluses rock "after each jet
  pulse"; models of this species rock like a pendulum.
- [Aquarium of the Pacific](https://www.aquariumofpacific.org/onlinelearningcenter/species/chambered_nautilus): "a see-saw motion using jet
  propulsion"; leathery hood; no suckers.
- [Wells 1987](https://archive.org/details/biostor-129261), _Veliger_ 30: animals close to suffocation still drew back when touched; the
  hood can block the entrance.
- [Dunstan et al. 2011](https://doi.org/10.1371/journal.pone.0016312), _PLoS ONE_ 6: e16312: only in young animals the stripes reach the
  opening; [another paper](https://doi.org/10.1371/journal.pone.0016311), e16311: one was feeding at 703 m.
- [Moini et al. 2014](https://doi.org/10.1002/zoo.21132), _Zoo Biol._ 33: 285–294, abstract: black lines on the shell come with life in an
  aquarium, in the sea only with breaks.
- [Basil et al. 2000](https://doi.org/10.1242/jeb.203.9.1409), _J. Exp. Biol._ 203: 1409–1414, abstract: about 90 thin tentacles.
- [Animal Diversity Web](https://animaldiversity.org/accounts/Nautilus_pompilius/): range, smooth shell, eyes without cornea or lens.
- Footage, in aquariums: [one swims past](https://commons.wikimedia.org/wiki/File:Nautilus.ogv), shell first, rocking once a second by 4° to
  5°, its opening down while it is driven; [one hovers](https://commons.wikimedia.org/wiki/File:Nautiloiden_im_Sealife,_M%C3%BCnchen.ogv),
  rocking by 3° to 7° every 0.8 s.
- A relative, _N. belauensis_, drawn in, the hood deep in the opening, the coil above it glossy black: [photographs in a
  film](https://www.youtube.com/watch?v=V6VafGyMElY) at 7:22; [on the sand](https://www.youtube.com/watch?v=EeOW19mXFSI) at 1:46.
- Photographs: [the head](<https://commons.wikimedia.org/wiki/File:Nautilus_pompilius_(head).jpg>) of one in a zoo, hole and groove of the
  eye; [two](https://www.inaturalist.org/observations/339667705) [wild ones](https://www.inaturalist.org/observations/178510433), the red
  fan.

**What could not be confirmed**:

- That the eye stays level: an excerpt of [Hartline et al. 1979](https://doi.org/10.1007/BF00610715), _J. Comp. Physiol._ 132: 117–126, says
  1° to 4° at a rocking of 1 Hz.
- The order and speed of closing and opening, the tipping and sinking, and the look out of the half-open shell: only the closed state was
  found, in a relative.

**Stylized**: one jet takes 2.4 s, not about 1 s, and its water flows for a third of that, not half; the shell rocks by 18° in all; it
climbs more steeply than in the clip; the tentacles sink between two jets, in life they stay out while it swims; the water of the jet is
drawn as lines; nine tentacles stand for about 90; eye and warts are larger than in life; it stays in the frame while the specks pass.
