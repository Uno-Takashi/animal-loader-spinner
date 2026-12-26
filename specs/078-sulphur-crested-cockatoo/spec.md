# Feature Specification: Sulphur-crested cockatoo spinner

**Feature Branch**: `078-sulphur-crested-cockatoo` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Look into species that are popular
worldwide, not only in Japan, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Sulphur-crested cockatoo / キバタン                                                               |
| Scientific name              | _Cacatua galerita_                                                                                |
| Classification               | Aves, Psittaciformes, Cacatuidae                                                                  |
| Distribution                 | Australia and New Guinea                                                                          |
| Why chosen                   | The white parrot with the yellow crest is known everywhere, and one of them for dancing to a beat |

What makes this species distinctive:

- **The yellow crest** of narrow feathers that curl forward. It lies on the head with its tips turned up, or stands open like a fan.
- **A white bird with a dark, strongly hooked bill.** Corellas, its white relatives, have pale bills and no long yellow crest.
- **It dances**: Snowball, a captive bird, moves to music on its own accord with many different moves.

## Behavior options (`behavior`)

| ID      | Name        | Description                                                                                                    | Default |
| ------- | ----------- | -------------------------------------------------------------------------------------------------------------- | ------- |
| `dance` | Dance       | With its crest open it bows low on both feet, then rises tall and lifts the near foot to its breast, on a beat | ✔       |
| `crest` | Crest raise | On both feet it ducks, stretches as it throws up the folded crest and spreads it, looks about and lays it back |         |

`dance` is behavior of **captive** birds to music. No text may present it as something the wild bird does.

## Morph options (`morph`)

| ID       | Name               | Appearance                                                                | Default |
| -------- | ------------------ | ------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | White, yellow crest, dark gray bill, gray feet, dark eye with a pale ring | ✔       |

The subspecies differ in size and in the tint of the eye ring, which does not show at this size.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a dancing cockatoo (Priority: P1)

1. **Given** a spinner without its name, **When** one cycle is watched, **Then** a white cockatoo that dances is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

1. **Given** the mono variant on a light or a dark page, **When** the bird stands tall, **Then** crest, bill and lifted foot are told apart.

### User Story 3 - Choose a behavior (Priority: P3)

1. **Given** the behavior "crest", **When** the text is covered, **Then** a cockatoo that opens and folds its crest is recognized.

### Edge Cases

- At 16 pixels the toes and the lines of the wing blur. The yellow crest, the dark bill and the bowing must remain.
- With reduced motion, "dance" stops tall with the foot lifted, "crest" on both feet; the crest is open in both.
- The white bird has a gray rim, so that it does not vanish on a white page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the bird from the side on a branch, facing left. Nothing may leave the frame.
- **FR-002**: The bird MUST be white with a gray rim. The bill MUST be dark, hooked, and longer above than below; the eye dark in a pale ring.
- **FR-003**: The crest MUST be yellow, of narrow feathers that curl forward when it stands, with white feathers of the forehead along its
  front edge.
- **FR-004**: Each foot MUST have two toes forward and two backward.
- **FR-005**: In "dance" the bird MUST bow with the head low and both feet down, and rise with the near foot lifted to the breast, upright and
  beyond its outline, once per beat. The crest MUST stay open.
- **FR-006**: The far foot MUST never move. The near foot MUST keep its place on the branch while the bird is lowest,
  and pass above the far foot on its way.
- **FR-007**: In "crest" the crest MUST lie back over the crown with its tips turned up, rise faster than it is laid back, and spread as it
  rises. The bird MUST duck before and stretch with it. The feet MUST NOT move.
- **FR-008**: Mono MUST draw the bird, its crest, its bill and the branch in ink; the edge of the wing, the line between bill and face, the
  ring of the eye and the edge of the lifted thigh in paper.
- **FR-009**: The following MUST NOT be drawn: a pale or pink bill, a colored ring around the eye, three toes forward, notes or loudspeakers.
- **FR-010**: One cycle MUST last 2–6 seconds at 1× speed.

## Success Criteria _(mandatory)_

- **SC-001**: Every part is in the same position at the start and the end of the cycle.
- **SC-002**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Sources

- Spontaneous and diverse movements to music of one bird, foot lifts and head bobs in time with the beat: Jao Keehn, R. J. et al. (2019), _Current
  Biology_ 29: R621–R622, [doi:10.1016/j.cub.2019.05.035](https://doi.org/10.1016/j.cub.2019.05.035) (abstract). Its
  [Video S2](https://ars.els-cdn.com/content/image/1-s2.0-S0960982219306049-mmc3.mp4) (footage: Snowball alone on the back of a chair,
  every move in real time). "Head-foot sync" is the model of "dance": seen from the side, the bird crouches with the foot down and rises with
  it lifted beside the upper breast, toes up, always the same foot, about twice a second, the crest open.
- The beat is followed at different tempos: Patel, A. D. et al. (2009), _Current Biology_ 19: 827–830,
  [doi:10.1016/j.cub.2009.03.038](https://doi.org/10.1016/j.cub.2009.03.038) (abstract)
- Eight clips of dancing birds of this species; a combination of downward bobs and head-foot sync is among its ten most common moves (S1 Fig),
  head-foot sync alone was rare. S2 Table defines the combination with the head down while the foot is lifted, the reverse of "dance", whose
  order rests on Video S2 alone: Lubke et al. (2025), _PLOS ONE_ 20(8): e0328487,
  [doi:10.1371/journal.pone.0328487](https://doi.org/10.1371/journal.pone.0328487) (read)
- The crest is raised and spread when excited, as when danger is detected or during mating, or held folded on the head:
  [Animal Diversity Web](https://animaldiversity.org/accounts/Cacatua_galerita/) (read)
- Crest raised when excited, alarmed or displaying; gray feet with two toes backward:
  [Field of Mars Environmental Education Centre](https://fieldofmar-e.schools.nsw.gov.au/fact-sheets/birds/sulphur-crested-cockatoo-fact-sheet) (read)
- Dark gray-black bill, sulphur-yellow crest: [Australian Museum](https://australian.museum/learn/animals/birds/sulphur-crested-cockatoo/) (read)
- Narrow feathers curved forward, bounded by long white feathers of the forehead: [Wikipedia (German)](https://de.wikipedia.org/wiki/Gelbhaubenkakadu) (read)
- Courtship with the crest erect and the head bobbing, as earlier authors describe it, and never seen in the birds of this study: Bayly, K. (1999),
  _Corella_ 23: 11–15, [PDF](https://absa.asn.au/wp-content/uploads/2021/07/Cor-Vol-23-Pg11-15_Behaviour_Sulphur-CrestedCockatoos.pdf) (read)
- The birds of most of New Guinea as a species of their own, _C. triton_: [University of Hong Kong](https://hku.hk/press/news_detail_28051.html) (read)
- The folded and the open crest: photographs in [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Cacatua_galerita)

What could not be confirmed:

- **Snowball's subspecies** (_eleonora_, Aru Islands) is counted here as its authors do; it may go to _C. triton_ if the split is accepted.
- **The tempo** of "dance" is slower than on film (0.8 s a beat instead of about 0.5 s), and the slow turn of the head over four beats is added.
- **The lifted foot** reaches further forward than on film, where it stands upright against the breast and a little higher, so that it shows in mono.
- **How fast the crest rises and falls**: no source; the order and timing of "crest", with the duck and the stretch, are stylized.
- **What dancing means to the bird**: the sources suggest play, without proof. No text of the catalog says so.
