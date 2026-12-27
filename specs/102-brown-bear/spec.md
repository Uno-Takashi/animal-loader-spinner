# Feature Specification: Brown bear spinner

**Feature Branch**: `102-brown-bear` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "日本だけではなく、世界でメジャーな種類を調査し、ひたすら追加していってください。" (Not only in Japan: investigate
species that are popular worldwide, and keep adding them.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| English name / Japanese name | Brown bear / ヒグマ                                                                     |
| Scientific name              | _Ursus arctos_                                                                          |
| Classification               | Mammalia, Carnivora, Ursidae                                                            |
| Distribution                 | Northern North America, Europe and Asia, Hokkaido included; the grizzly is a subspecies |
| Why chosen                   | Known worldwide, loved for rubbing its back on trees                                    |

What makes this species distinctive:

- **It rubs its back on trees, upright, and waits for salmon at the top of waterfalls.**
- **A hump of muscle over the shoulders, a dished face, small round ears, and long, light claws on the forepaws.**

The closest spinners are the polar bear ([081](../081-polar-bear/spec.md)) (long neck, no hump), the giant panda
([045](../045-giant-panda/spec.md)) and the red panda ([044](../044-red-panda/spec.md)), which stands up without a tree.

## Behavior options (`behavior`)

| ID     | Name               | Description                                                                                           | Default |
| ------ | ------------------ | ----------------------------------------------------------------------------------------------------- | ------- |
| `rub`  | Tree rubbing       | Upright, its back on the trunk: bobs twice, slides into a squat, rolls its shoulders, pushes up again | ✔       |
| `fish` | Waiting for salmon | On four feet at the top of a waterfall, head low; a salmon leaps past and falls back                  |         |

## Morph options (`morph`)

Natural coats of wild bears; only colors differ.

| ID      | Name       | Appearance                                                        | Default |
| ------- | ---------- | ----------------------------------------------------------------- | ------- |
| `brown` | Brown      | Brown with darker legs, as in Kamchatka                           | ✔       |
| `blond` | Blond      | Light tan with dark brown legs, as many in interior Alaska        |         |
| `dark`  | Dark brown | Dark chocolate, the legs darker still, as some in interior Alaska |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable by the rub (Priority: P1)

**Acceptance Scenarios**:

1. **Given** a spinner without its name, **When** one cycle passes, **Then** a bear that rubs its back on a tree is recognized.

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

**Acceptance Scenarios**:

1. **Given** the mono variant beside polar bear, giant panda and red panda at 32 px, **When** compared, **Then** the brown bear is told
   apart by the tree, or by hump and dished face.

### User Story 3 - Choose a behavior and a coat (Priority: P3)

**Acceptance Scenarios**:

1. **Given** `fish` and `blond` chosen together, **When** it is viewed, **Then** a pale bear with dark legs stands above the waterfall.

### Edge Cases

- **Small sizes (16–24 px)**: The bear, the trunk and the way down and up are left; claws and bark lines may be lost.
- **Reduced motion**: `rub` rests upright, `fish` with the head raised to a salmon at the top of its leap.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: In `rub` the bear MUST be seen from the side, facing right, upright on its hind legs, its back on a trunk, and fill more than
  85 % of the height of the frame.
- **FR-002**: Trunk and head MUST be much longer than the hind legs, the knees bent forward, the soles flat. The forelegs MUST hang before the belly,
  paws down.
- **FR-003**: Each forepaw MUST have five long, light claws; those of the hind feet MUST be short and dark, in every coat.
- **FR-004**: The hump over the shoulders MUST be the highest part of the back, the profile between eye and nose hollow, the ears small and round.
- **FR-005**: The bear MUST bob twice, slide down over more than three times as far, stay low for over a second while the shoulders roll over still hips,
  and push itself up faster.
- **FR-006**: The hind feet and the trunk MUST NOT move. The back MUST always touch the trunk, and hip, knee and ankle MUST hold together.
- **FR-007**: The fur of the back MUST be short, and lean up while the bear goes down and down while it goes up. The forelegs MUST swing half a
  second apart.
- **FR-008**: The eye MUST be a closed line in `rub`, and in the blinks of `fish`. The corner of the mouth MUST point down.
- **FR-009**: In `fish` the bear MUST stand on four still legs in a stream above a drop, for most of the cycle with the ears clearly below the hump and
  the nose near the height of the belly.
- **FR-010**: A salmon MUST leap out of the lower water, headfirst, above the back of the bear, turn, and fall back headfirst, all in under 1.5 s. It
  MUST NOT touch the bear. Water MUST splash only where and when it leaves and enters.
- **FR-011**: The head MUST rise only after the salmon has left the water, nose up, sink while it falls, and be low when it enters the water. The water
  MUST flow toward the drop at an even pace.
- **FR-012**: In every morph the bear MUST stand out from the tree and on a white and a dark page, by its coat or by its rim.
- **FR-013**: In mono, tree and water MUST be lines of ink without a fill, wide lines of paper MUST part each near leg from body and far leg, and the open
  eye MUST have a pupil.
- **FR-014**: In every morph the legs MUST be darker than the trunk. `brown` MUST be a warm brown, `blond` pale with a darker muzzle, `dark` a brown
  close to black.
- **FR-015**: These MUST NOT be drawn: a caught or dead fish, blood, bared teeth, a human smile.

## Success Criteria _(mandatory)_

- **SC-001**: Shown the spinner without its name, a person says "bear" within a second.

## Sources

Opened on 2026-12-27.

- [Revilla et al. 2021](https://doi.org/10.7717/peerj.10447), _PeerJ_: a bear "vigorously rubs its back, neck or shoulders against the trunk of the
  tree while standing on its hind legs"; mostly adult males, while all read the marks.
- [Morehouse et al. 2021](https://doi.org/10.1371/journal.pone.0247964), _PLOS ONE_: rubbing the back "standing upright on their hind legs" is most
  common.
- [Murie 1981](https://www.npshistory.com/series/science/14/report.pdf), _The Grizzlies of Mount McKinley_: a bear against a pole "raised and lowered
  herself, wriggling her body as part of the down movement"; foreclaws long, dark brown to almost white, hind claws much shorter; most bears of the
  park blond with dark legs, some dark chocolate, a few almost black.
- [Puckett et al. 2023](https://doi.org/10.1016/j.cub.2022.11.042), _Current Biology_, on American black bears: one sentence names the colors of
  brown bears, blond, brown, dark chocolate, white and ruddy.
- US National Park Service: [brown bears](https://www.nps.gov/subjects/bears/brown-bears.htm), "distinct shoulder hump, dish-shaped face, and long
  claws"; [Katmai](https://www.nps.gov/katm/photosmultimedia/brown-bear-frequently-asked-questions.htm), bears stand on top of Brooks Falls and wait
  for sockeye salmon to jump close enough; [One fish, two fish](https://www.nps.gov/katm/blogs/one-fish-two-fish.htm), the salmon swim upriver, and an
  estimated 6 to 7% of their jumps at the falls succeed.
- [Alaska Department of Fish and Game](https://www.adfg.alaska.gov/index.cfm?adfg=brownbear.main): the polar bear lacks the hump.
- Clip: [Dancing Grizzly](https://www.usgs.gov/media/videos/dancing-grizzly), USGS, a wild bear from the front. It bobs about once a
  second, slides into a squat in a second, keeps its hips there for 1.5 s while the shoulders roll, and is up again in 0.7 s; feet in place, nose up,
  forepaws before the belly. Not drawn: each bob leans to the other side, and at times a forepaw flies up over the head.
- Clip: Getty Images 1156658494 (preview), wild, Kamchatka, half from the side: back and back of the head on the tree, nose up, knees bent,
  drooping paws.
- Photographs: [a grizzly rubbing](<https://commons.wikimedia.org/wiki/File:Grizzly_bear_rubbing_on_a_tree_(Northern_Divide_Grizzly_Bear_Project)_(4428171412).jpg>),
  upright, with white claws; bears at Brooks Falls from the side, ears below the hump
  ([one](<https://commons.wikimedia.org/wiki/File:Bears_on_Brooks_Falls_(2ad2bce3-1dd8-b71c-07aa-52e8e06d4d62).jpg>),
  [two](https://www.inaturalist.org/observations/138791269)); coats [brown](https://www.inaturalist.org/observations/105453481) in Kamchatka and
  [blond](https://www.inaturalist.org/observations/26038714) in Yellowstone.
- Names: the Wikipedia articles and iNaturalist in each language.

**What could not be confirmed**:

- No clip of a rub exactly from the side was found; the joints are by eye.
- The USGS clip lasts 26 s; the order is its own, shortened to 5 s.
- The fur pushed by the bark is inferred.
- That the head follows a leaping salmon: no clip of it was seen.
- The headfirst fall of the salmon; its high leap over low falls fits the frame.
- The far forepaw reaches out further than in the clip.
