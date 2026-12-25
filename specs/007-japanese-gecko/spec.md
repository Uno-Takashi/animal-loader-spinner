# Feature Specification: Japanese gecko spinner

**Feature Branch**: `007-japanese-gecko` (the name of the spec directory; the git branch is cut following GitHub Flow)

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。"
(Spinners themed on reptiles that are popular in Japan. Capture their characteristic behavior and ecology
accurately. Color and mono. One spec per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono, accessibility)

## Species profile

|                              |                                                                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Schlegel's Japanese gecko / ニホンヤモリ                                                                                          |
| Scientific name              | _Gekko japonicus_                                                                                                                 |
| Classification               | Squamata, Gekkonidae                                                                                                              |
| Distribution                 | Japan (Honshu, Shikoku, Kyushu and elsewhere), eastern China, the southern Korean Peninsula. Lives around houses                  |
| Why chosen                   | A familiar reptile often seen on houses in Japan. Fondly known as the "house guardian" (the meaning of its Japanese name, yamori) |

What makes this species distinctive (what goes into the motion and the look):

- **Walks on walls**: The ridges on the underside of its toes (adhesive toe pads, lamellae) are densely
  covered with fine hairs, so it can cling to walls and glass and walk on them. The toes are wide and spread
  like a fan (they are not suction cups).
- **The gecko gait**: It moves its diagonal limbs (right fore and left hind, left fore and right hind) almost
  together (a trot), and bends its trunk and tail from side to side with every step. Each step, the toe pads
  are attached to the wall and then detached again; between the two, the foot holds its place on the wall and
  the body moves past it. The body climbs at a steady speed and does not stop and start with every step.
- **Does not blink**: It has no eyelids, and its eyes are covered by transparent scales. Instead of blinking,
  it licks the surface of the eye with its tongue to wipe off dirt. The pupils are vertical slits (it is
  nocturnal).
- **Ambushes near lights**: It is nocturnal. At night it appears on walls near lights and catches the insects
  drawn to the light (moths and the like) by waiting motionless.
- **Plain body color**: Indistinct dark markings on a gray to gray-brown ground. It blends into walls and
  bark. The tail is slender.

Do not confuse it with the leopard gecko ([002](../002-leopard-gecko/spec.md)): the Japanese gecko has no
eyelids, widened toe tips and a slender tail. The leopard gecko has eyelids, slender toes and a thick tail.

## Behavior options (`behavior`)

| ID          | Name      | What it does                                                                                                                                                                                                                                                                                                                                                            | Default |
| ----------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `wall-walk` | Wall walk | Clinging to the wall, it goes once around a circle with its head pointing in the direction of travel. It steps with its diagonal limbs together, the two pairs in turn. A foot that is on the wall stays at one place while the body passes it, and moves only when it is lifted to the next foothold. The trunk and tail bend from side to side in time with the steps | ✔       |
| `eye-lick`  | Eye lick  | It stays in place, extends its tongue and licks one eye, then licks the other eye. It does not walk                                                                                                                                                                                                                                                                     |         |
| `ambush`    | Ambush    | It waits motionless in place, then lunges at a small moth flying nearby and catches it. Until the lunge, it moves neither its limbs nor its body. In the lunge the feet stay on the wall and the body reaches forward over them                                                                                                                                         |         |

It does not blink in any behavior (it has no eyelids).

## Morph options (`morph`)

The Japanese gecko is a wild species, and no morphs fixed as breeds are traded. Only the one wild type can be
chosen.

| ID       | Name               | Appearance                                                                                    | Default |
| -------- | ------------------ | --------------------------------------------------------------------------------------------- | ------- |
| `normal` | Normal (wild type) | Indistinct, slightly darker crossbands on a gray-brown ground. Thin bands on the tail as well | ✔       |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a gecko that walks around in a circle on a wall (Priority: P1)

A person looking at the spinner sees a Japanese gecko clinging to a wall, viewed straight on (from its back),
walking on and on in a circle. The diagonal limbs step together, and the body and tail bend from side to side
with every step. The feet grip the wall: a foot that has been put down does not move until it is lifted, so
the animal reads as walking, not as a picture being slid around the frame. Circling is what makes it "spin"
as a spinner.

**Why this priority**: Walking on walls is the behavior that represents geckos, and walking around a circle
matches the job of a spinner.

**Independent Test**: Display the spinner, watch one cycle, and confirm that the gecko goes once around the
circle, that the diagonal limbs move together, that the body bends from side to side, and that the pose does
not jump at the cycle boundary. Freeze it at closely spaced times within one stride (every 0.05 s) and confirm
that each foot is at the same place in the frame for as long as it is planted.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** you watch one cycle, **Then** the gecko goes once around the circle
   with its head kept pointing in the direction of travel.
2. **Given** it is walking, **When** you look at the limbs, **Then** right fore and left hind, and left fore
   and right hind, each move back and forth together.
3. **Given** it is walking, **When** you look at the trunk and tail, **Then** the trunk and tail bend from
   side to side in time with the limbs.
4. **Given** a spinner on screen, **When** you look at the eyes, **Then** the eyes stay open and do not blink.
5. **Given** a spinner on screen, **When** you watch across cycles, **Then** the body and limbs do not jump at
   the cycle boundary.
6. **Given** it is walking, **When** you follow one foot, **Then** from the moment it is put down until it is
   lifted it stays at the same place in the frame while the body moves forward past it, and it moves forward
   only while it is lifted.
7. **Given** it is walking, **When** you compare the feet with the body, **Then** every foot is put down as
   far ahead as the body travels during one stride (the feet neither fall behind nor run ahead of the body).

---

### User Story 2 - Looks like the same species in color and in mono (Priority: P2)

In color, it is drawn as a gray-brown body with indistinct, slightly darker markings. In mono, it is drawn as
a single-color silhouette. In both, the outline (toe tips spread like a fan, large eyes, a slender tail) reads
as a gecko.

**Why this priority**: It makes the two display variants required by the spinner core work for this species.

**Independent Test**: Place color and mono side by side on a light and a dark background, and confirm that the
outline and the walking motion are visible.

**Acceptance Scenarios**:

1. **Given** the color display, **When** you look at it, **Then** the body is drawn in gray-brown, the
   markings in a slightly darker color and the eyes in a dark color.
2. **Given** the mono display, **When** you view it on a light and a dark background, **Then** the silhouette
   is distinguishable on both, and the walking motion is visible.

---

### User Story 3 - Choose the behavior and the morph (Priority: P3)

A developer chooses the behavior (Wall walk / Eye lick / Ambush). With nothing specified, it is "Wall walk" in
Normal. There is only the one wild-type morph, and it is accepted through the same option (`morph`) as for the
other species.

**Why this priority**: The behavior options suit different situations (motion that keeps circling / quiet
motion in place). The morph option is kept the same so that it can be used in the same way as for the other
species.

**Independent Test**: Switch the behavior, and confirm that the motion changes and that the look (shape and
colors) does not.

**Acceptance Scenarios**:

1. **Given** a spinner with the behavior "Eye lick", **When** you watch one cycle, **Then** the tongue reaches
   one eye, wipes it and retracts, and then licks the other eye in the same way.
2. **Given** a spinner with the behavior "Eye lick", **When** you look at the body, **Then** it does not go
   around the circle and does not move its limbs.
3. **Given** a spinner with the behavior "Ambush", **When** you watch one cycle, **Then** a small moth flies
   just beyond the snout, the gecko waits without moving, it lunges only once near the end of the cycle, and
   the moth disappears. During the lunge all four feet stay where they were on the wall, and the limbs bend
   and stretch as the body reaches forward and comes back.
4. **Given** a spinner with the behavior "Wall walk", **When** you look at it, **Then** neither the tongue nor
   the moth is visible.
5. **Given** a spinner with no morph specified, or with "Normal" specified, **When** you look at it, **Then**
   it is shown with the appearance in the table above.

---

### Edge Cases

- At small sizes the toes and the markings may be lost. What must remain is the silhouette of a lizard with
  its limbs spread, going around a circle.
- Under reduced motion, it stops in the pose clinging to the wall with its limbs spread. The behavior "Wall
  walk" stops on the circle. The other behaviors stop in the center of the frame. In every behavior, the
  tongue is retracted and the moth is not shown.
- In the behavior "Wall walk", the body circles around the center of the frame, and nothing is drawn at the
  center itself (the tips of the inner limbs pass close to the center).
- Raising the speed multiplier must not make the tongue look as if it "stays out" (the tongue is out for less
  than half of the cycle).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the Japanese gecko clinging to a wall, as seen from its back.
- **FR-002**: The toes of all four limbs MUST be drawn wide and spread like a fan (adhesive toe pads,
  lamellae).
- **FR-003**: The tail MUST be slender and taper toward the tip. The head MUST be wider than the neck, with a
  large eye on each side.
- **FR-004**: In the behavior "Wall walk", the gecko MUST keep walking in a circle with its head kept pointing
  in the direction of travel (signature behavior). One lap per cycle, at a steady speed.
- **FR-005**: In the behavior "Wall walk", the diagonal limbs (right fore and left hind, left fore and right
  hind) MUST each move back and forth together, and the two pairs MUST move alternately.
- **FR-006**: In the behavior "Wall walk", the trunk and tail MUST bend from side to side in time with the
  limbs.
- **FR-007**: It MUST NOT blink in any behavior. Eyelids MUST NOT be drawn (it has no eyelids).
- **FR-008**: The fore and hind limbs on the same side MUST NOT move together (that is not how geckos walk).
- **FR-009**: Color MUST be drawn as a gray-brown body with indistinct, slightly darker markings. Vivid colors
  (green, yellow and so on) MUST NOT be used on the body.
- **FR-010**: Mono MUST fill the body in one color and draw the eyes and the markings in the paper (cut-out)
  color.
- **FR-011**: For every behavior, one cycle MUST be 2–6 seconds at 1× speed.
- **FR-012**: In the behavior "Eye lick", the tongue MUST lick the left and right eyes once each, in turn, per
  cycle. The tongue MUST NOT stay out. It MUST NOT go around the circle or move its limbs (the behavior is
  performed while stationary).
- **FR-013**: In the behavior "Ambush", it MUST wait for most of the cycle (70% or more) without moving its
  limbs or its body, and MUST lunge forward only once, in a short time, near the end of the cycle. The prey, a
  small moth, MUST be drawn only in this behavior and MUST disappear at the lunge.
- **FR-014**: In the behavior "Ambush", it MUST NOT be shown catching the prey by extending its tongue (geckos
  seize prey with their jaws; shooting out the tongue to catch prey is what chameleons do). It MUST NOT walk
  around while it waits (it is a sit-and-wait predator).
- **FR-015**: In the behavior "Wall walk", the tongue and the prey MUST NOT be shown. In the behavior "Eye
  lick", the prey MUST NOT be shown.
- **FR-016**: The following MUST NOT be drawn: eyelids and blinking (FR-007); a tail that is thick at the base
  (a feature of the leopard gecko); sucker-like toe tips with a round disc on the end of a stalk (adhesive toe
  pads are not suction cups but ridges on the underside of wide toes); walls, windows, lights; a planted foot
  sliding over the wall, or the whole animal carried along with its feet in place (FR-018, FR-019; the toe
  pads hold the foot where it was put).
- **FR-017**: There MUST be only the one wild-type morph (`normal`). Breeds that do not exist MUST NOT be
  added. When adding one, confirm that it exists and write it into the spec.
- **FR-018**: In the behavior "Wall walk", a foot that is on the wall (the foot and its toes) MUST stay at one
  place in the frame until it is lifted, while the body moves past it; it MUST move forward only while it is
  lifted. The step of every foot MUST cover exactly the distance the body travels in one stride (stride
  length × strides per lap = one lap), so that no foot slides. Each foot MUST be on the wall for more than
  half of the stride, so that at least one diagonal pair is attached at every moment. Each limb MUST bend and
  stretch between its foot and its shoulder or hip as the body passes; the limbs MUST NOT merely swing in
  place under a body that is carried along.
- **FR-019**: In the behavior "Ambush", all four feet MUST stay at one place in the frame through the whole
  cycle, the lunge included. In the lunge only the trunk, head and tail move forward, and the limbs bend and
  stretch to follow.

### Key Entities

- **Japanese gecko spinner**: One of the spinner core's "spinners". The species ID is `japanese-gecko`.
- **Palette**: Body (gray-brown), markings (slightly darker gray-brown), eyes (dark), tongue (pink; only in
  the behavior "Eye lick"), prey (dull yellow-brown; only in the behavior "Ambush").

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the behavior "Wall walk" contains one lap of the circle and 8 strides (16 steps:
  each diagonal pair is put down 8 times, the two pairs in turn).
- **SC-002**: In every behavior, the positions of the body and limbs match at the start and the end of the
  cycle (no jump at the cycle boundary).
- **SC-003**: The artwork and the motion contain no eyelids, no blinking, no movement with the limbs on the
  same side together and no tongue extending toward the prey.
- **SC-004**: The mono display is distinguishable on both a white and a black background.
- **SC-005**: This species also meets the spinner core's success criteria (size, reduced motion, transfer
  size).
- **SC-006**: Any of the three behaviors can be displayed; changing the behavior changes the motion, and the
  behaviors can be told apart even in a frozen picture (walking on the circle / the tongue reaching an eye /
  the moth is present and the body has moved forward).
- **SC-007**: In the behavior "Wall walk", frozen every 0.05 s through one stride, each foot is at the same
  place in the frame (within 0.5% of the frame's width) at every time between being put down and being
  lifted. In the behavior "Ambush", every foot is at the same place at every time of the cycle.

## Assumptions

- Walking in a circle is a stylization; the gecko has no habit of circling the same spot. Drawing the body
  curved along the circle is also a stylization.
- Walls, windows and lights are not drawn. The prey insect is drawn as a small moth, only in the behavior
  "Ambush".
- In the behavior "Ambush", returning to the original position after the lunge is a stylization for the sake
  of looping (in reality it stays where it is). Keeping all four feet attached during the lunge, and so
  limiting it to the reach of the limbs, is also a stylization: no source was found that describes what the
  feet of this species do in a strike.
- The frequency of eye licking, the left/right order and the slight turn of the head while licking are
  stylizations, not reproductions of reality.
- The eyes are drawn as dark circles. The vertical slit pupil is not drawn separately at this size.
- Changing the shade of its body color to match its surroundings, its calls, and tail autotomy and
  regeneration are out of scope.
- The stride and the speed are stylizations, not reproductions of reality: 8 strides per lap, 2 strides per
  second at 1× speed (the geckos in the source climbed with a stride frequency of 15 Hz), and each foot on
  the wall for 60% of the stride. The share of the stride spent on the wall was not taken from a source.
- Because the circle is tight, the feet on the outside of the turn take much longer steps than the feet on
  the inside. This follows from walking in a circle (itself a stylization) and is not a trait of the species.
- The limbs are drawn as two straight segments each (upper and lower), with the foot and its fan of toes at
  the end. How far the limbs fold and stretch is set by the stride, not measured from the animal.
- Peeling the toes off the wall from the tips when a foot is lifted is not drawn.

## Sources

- Distribution (eastern China, South Korea, and in Japan Honshu, Shikoku, Kyushu, Yakushima and the Ryukyus):
  [_Gekko japonicus_ — The Reptile Database](https://reptile-database.reptarium.cz/species?genus=Gekko&species=japonicus)
- Morphology (total length 10–14 cm; a gray or brown body color with indistinct dark blotches; adhesive toe
  pads (lamellae) on each toe), and being nocturnal and appearing around lights in search of prey:
  [ニホンヤモリ — Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%83%A4%E3%83%A2%E3%83%AA)
  (the Japanese-language Wikipedia article on this species)
- Adhesion by the fine hairs (setae) of the adhesive toe pads (lamellae); nocturnal vision: Liu, Y. et al.
  (2015) "_Gekko japonicus_ genome reveals evolution of adhesive toe pads and tail regeneration."
  _Nature Communications_ 6, 10033. [doi:10.1038/ncomms10033](https://www.nature.com/articles/ncomms10033)
  (bibliographic details checked against Crossref)
- Sit-and-wait predation; eating insects and spiders drawn to lights; being found on vertical wall surfaces
  (all 46 individuals surveyed):
  Kim, D.-I. et al. (2019) "Spring and summer microhabitat use by Schlegel's Japanese gecko, _Gekko japonicus_
  (Reptilia: Squamata: Gekkonidae), in urban areas." _Animal Cells and Systems_ 23(1), 64–70.
  [doi:10.1080/19768354.2018.1554542](https://doi.org/10.1080/19768354.2018.1554542)
  (full text checked at [PMC6394305](https://pmc.ncbi.nlm.nih.gov/articles/PMC6394305/). Bibliographic details
  checked against Crossref)
- The same individual appearing by the same light night after night: Kobayashi, K. & Mori, A. (2020) "Site
  Fidelity of _Gekko japonicus_ to Artificially Lit Environments." _Current Herpetology_ 39(2), 184–195.
  [doi:10.5358/hsj.39.184](https://doi.org/10.5358/hsj.39.184) (bibliographic details checked against
  Crossref. Only the abstract could be read)
- Eating moths and other insects drawn to lights:
  [Japanese gecko — Orbis Pictus](https://orbis-pictus.jp/en/article/nihonyamori.php)
  (observation notes in a personal photo field guide. Used as the basis for drawing the prey as a moth. Not
  confirmed in primary literature such as stomach-content studies)
- Having no eyelids, with a transparent scale covering the eye (geckos other than Eublepharidae); species
  without eyelids licking their eyes with the tongue to remove dirt:
  [Gecko — Wikipedia](https://en.wikipedia.org/wiki/Gecko)
- The Japanese gecko licking its eyes with its tongue: the photo
  "[ニホンヤモリ、目をなめる](https://amanaimages.com/info/infoRM.aspx?SearchKey=32053020749)"
  ("Japanese gecko licking its eye"; Amana Images. Taken in Nagahama, Shiga Prefecture, on 27 September 2023.
  This page sometimes refuses automated fetching (403), and its contents could not be reopened at review
  time),
  [ニホンヤモリ — いきもの図鑑](https://ikimono.02key.com/archives/2592) (a Japanese-language wildlife guide site;
  it explains that the species has no eyelids, that the pupils are vertical slits and that it licks its eyes
  with its tongue), and
  [a keeper's observation notes](https://tmtmkyamotarou.com/0101yamori/1117/) (a video of it licking its right
  eye). All of these are photos and explanations for a general audience;
  **no primary ethological literature on this behavior could be confirmed**
- Geckos cyclically bending the trunk and tail from side to side in coordination with the limbs (including on
  vertical surfaces): Wang, W. et al. (2020) "Kinematics of gecko climbing: the lateral undulation pattern."
  _Zoology_ 140, 125768. [doi:10.1016/j.zool.2020.125768](https://doi.org/10.1016/j.zool.2020.125768)
  (bibliographic details checked against Crossref, the abstract against PubMed. The subject is the tokay gecko
  _Gekko gecko_. **No primary literature on the Japanese gecko was confirmed**)
- Climbing vertical surfaces with a gait in which the diagonal limbs step together (a trot); attaching the
  toe pads at the start of each step and detaching them at its end; climbing at a constant average velocity,
  without slowing down in every step: Autumn, K. et al.
  (2006) "Dynamics of geckos running vertically." _Journal of Experimental Biology_ 209(2), 260–272.
  [doi:10.1242/jeb.01980](https://doi.org/10.1242/jeb.01980)
  (bibliographic details checked against Crossref, the abstract against PubMed,
  [PMID 16391348](https://pubmed.ncbi.nlm.nih.gov/16391348/), read through NCBI's E-utilities because the
  PubMed page itself answers automated fetching with an interstitial page: "using a trotting gait", "when
  the animal attached or detached its toe pads", "climbed at a constant average velocity without generating
  decelerating forces". The subject is _Hemidactylus garnotii_, of the house gecko genus. That an attached foot does not
  slide is taken from this attach-and-detach cycle and from the adhesion described in Liu et al. (2015) above;
  no measurement of foot slip was read.
  **No primary literature on the Japanese gecko was confirmed**)
- The trunk bending from side to side in lizard locomotion: Ritter, D. (1992) "Lateral bending during lizard
  locomotion." _Journal of Experimental Biology_ 173, 1–10.
  [doi:10.1242/jeb.173.1.1](https://doi.org/10.1242/jeb.173.1.1)
  (bibliographic details checked against Crossref. The full text was not read)
- Geckos capturing prey with the jaws alone (not using the tongue to catch it): Delheusy, V. & Bels, V. L.
  (1999) "Feeding kinematics of _Phelsuma madagascariensis_ (Reptilia: Gekkonidae): testing differences
  between Iguania and Scleroglossa." _Journal of Experimental Biology_ 202(24), 3715–3730.
  [doi:10.1242/jeb.202.24.3715](https://doi.org/10.1242/jeb.202.24.3715)
  (bibliographic details checked against Crossref, the abstract against PubMed. The subject is a species of
  day gecko. **No primary literature on the Japanese gecko was confirmed**)
- Morphs: no source was found for morphs traded as breeds. Only the wild type was adopted. Whether there are
  reports of individuals with color variations (albinism and the like) was not investigated

Of the `doi.org` links, those for _Journal of Experimental Biology_ and _Animal Cells and Systems_ could not be
confirmed to open outside a browser, because the publishers' sites refuse automated fetching (403). The DOIs
themselves are registered with Crossref.
