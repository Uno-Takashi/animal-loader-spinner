# Feature Specification: Goshawk spinner

**Feature Branch**: `054-goshawk` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "鷹は追加してください。" (Add the hawk.) 鷹 is not one species; the goshawk was chosen, the bird that the
word usually means in Japan.

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Eurasian goshawk (Northern goshawk) / オオタカ                                                                                                                                                                    |
| Scientific name              | _Astur gentilis_ (long known as _Accipiter gentilis_)                                                                                                                                                             |
| Classification               | Aves, Accipitriformes, Accipitridae                                                                                                                                                                               |
| Distribution                 | Woods of Eurasia. Breeds in Japan (subspecies _fujiyamae_)                                                                                                                                                        |
| Why chosen                   | "Taka" without further words mostly means this bird, and it is named first among the hawks of Japanese falconry. Harris's hawk, the most common bird of falconers today, is known by its own name and is American |

What makes this species distinctive (what the motion and the shape take in):

- **Flaps, then glides**: a short burst of beats, a glide on still wings, the next burst.
- **Short, broad, rounded wings and a long tail**, with separate "fingers" at the wing tips.
- **A pale underside with fine dark crossbars**, and four dark bars on the tail.
- **A dark crown and a dark band behind the eye with a white stripe between them**, a hooked bill, a yellow to orange eye.
- **White undertail coverts**, which it spreads to both sides over the closed tail in its display.

No other spinner is seen from below in the air. The closest motion is the swimming of the loggerhead
([021](../021-loggerhead-sea-turtle/spec.md)), whose strokes are slow and even, without a pause. The other birds stand or
sit.

## Behavior options (`behavior`)

| ID           | Name           | Description                                                                                                                                           | Default |
| ------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `flap-glide` | Flap and glide | Three beats in a row, then a glide on spread, still wings, with a slight roll and the tail a little more open. One burst and one glide per cycle      | ✔       |
| `soar`       | Soar           | It flies one full circle on spread wings with the tail fanned, without a beat                                                                         |         |
| `sky-dance`  | Sky dance      | The tail closes and the white undertail coverts come out on both sides of it; two slow, deep beats; a long glide; the coverts fold and the tail opens |         |

## Morph options (`morph`)

The options are the two plumages of the bird and its white form, not breeds. Only colors and pattern differ.

| ID         | Name       | Appearance                                                                                                                        | Default |
| ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `normal`   | Adult      | Pale gray underside with crossbars, blackish crown and cheek band, orange-yellow eye                                              | ✔       |
| `juvenile` | Juvenile   | Buff underside with **lengthwise** brown streaks, brown crown, stronger bars on wings and tail, pale yellow eye                   |         |
| `white`    | White form | The white form of the northern subspecies _albidus_, a rare winter visitor to Japan: nearly unmarked white, dark bill, yellow eye |         |

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a hawk by its flight (Priority: P1)

A person looking at the spinner sees a bird of prey overhead, wings spread, looking to the side. It beats its wings
a few times, glides, and beats again. The motion repeats without a break and conveys that something is loading.

**Why this priority**: It is how people see this bird, and the pattern of its ordinary flight.

**Independent Test**: Show the spinner, watch one cycle, and confirm three beats and a glide, wings that stay joined to
the body, and no jump at the seam.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** the wings go up, **Then** they fold at the shoulder and the wrist and the feathers of the hand close; **When** they
   come down, **Then** they are spread at full length and reach forward.
2. **Given** a spinner on screen, **When** the third beat is over, **Then** the wings stay open and still for more than a second.
3. **Given** a spinner on screen, **When** two cycles are watched, **Then** no part jumps between them.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In mono the whole bird is ink. The bars, the stripe over the eye, the eye, the sides of the body and the white undertail
coverts are cut out.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, at 96 and at 24 pixels.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed on a white background, **Then** the pale underside is framed by the
   darker flight feathers and an edge.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the bird is one closed shape
   with the hooked bill, the fingers and the long tail.

---

### User Story 3 - Choose a behavior and a morph (Priority: P3)

A developer chooses a behavior (flap and glide / soar / sky dance) and a morph (adult / juvenile / white form). With nothing
specified, it is the adult, flapping and gliding.

**Why this priority**: Circling and the display show two more sides of the same bird.

**Independent Test**: Switch the behavior and the morph in turn.

**Acceptance Scenarios**:

1. **Given** the "soar" behavior, **When** one cycle is watched, **Then** the bird flies head first around one circle and
   the wings do not beat.
2. **Given** the "sky-dance" behavior, **When** one cycle is watched, **Then** the white coverts come out before the first beat
   and fold only after the last glide.
3. **Given** the juvenile, **When** it is viewed, **Then** its breast is streaked lengthwise, and the shape and the motion are
   unchanged.

---

### Edge Cases

- At small sizes (around 16 pixels) the bars, the eye and the fingers blur. A cross of broad wings and a long tail with a
  dark head must remain, and the span that shrinks and opens.
- With reduced motion (prefers-reduced-motion) it glides: wings spread, tail a third open, coverts folded, in every
  behavior.
- A white bird on a white page: the flight feathers are darker than the underside, and every part has an edge. The white
  form depends on that edge: it is twice as wide there, and its flight feathers and tail are a clear warm gray.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the goshawk from below, in flight, heading up the frame, with the head turned to the side
  so that the hooked bill, the eye and the stripe over it show.
- **FR-002**: The wings MUST be broad and rounded, with six separate fingers at each tip. The tail MUST be long (more than
  a third of the body length behind the wings), with a rounded end and four dark bars, all of them behind the feet; the spread coverts of the display lie over the first ones. The feet MUST lie closed against the
  undertail coverts.
- **FR-003**: The two wings MUST be mirror images and beat together.
- **FR-004**: In "flap-glide" there MUST be three beats, then a glide of more than a third of the cycle in which the wings do not
  move.
- **FR-005**: In every beat the wings MUST fold on the way up, at their joints: the arm turned forward at the shoulder, the hand
  swept back at the wrist, its feathers closed to one blade. They MUST NOT be squeezed to look short. They MUST be spread at
  full length on the way down, and then move forward.
- **FR-006**: In "soar" the bird MUST fly one full circle per cycle, always heading along it, without a beat, with the tail
  fanned wider than in the other behaviors and twisting to both sides. The bank MUST show: the inner wing shorter and drawn in at
  the wrist, the fingers of the outer one spread and bending forward.
- **FR-007**: In "sky-dance" the tail MUST close and the white undertail coverts MUST come out on both sides of it before the first
  beat, and MUST stay out until after the last one. The beats MUST be slower and deeper than in "flap-glide". In the other
  behaviors the coverts MUST stay folded.
- **FR-008**: The adult MUST have crossbars on the breast, the juvenile lengthwise streaks. The white form MUST be nearly
  unmarked.
- **FR-009**: The undertail coverts MUST be the palest part of the underside. The feet MUST be yellow, the eye yellow to orange,
  the bill dark.
- **FR-010**: Mono MUST draw the whole outline in the ink color and the bars, the stripe over the eye, the eye, the
  edge of the body and the undertail coverts in the paper color, the coverts with a rim of ink. No paper line may cut the bird
  in two.
- **FR-011**: The following MUST NOT be drawn: pointed wings or a dark "moustache" (falcon), rusty bars (sparrowhawk), streaks
  on an adult, a forked tail (black kite), a short tail (buzzard), a white head with a heavy yellow bill (eagle), a naked
  head (vulture), prey, bells, jesses or a hood, coverts puffed out in ordinary flight, flapping without a glide.
- **FR-012**: One cycle MUST last 2–6 seconds at 1× speed, and there MUST NOT be more than 2.5 beats per second.

### Key Entities

- **Goshawk spinner**: one of the "spinners" of the spinner core. Its species ID is `goshawk`, its group `birds`.
- **Palette**: underside, crossbars, flight feathers with their edge and bars, tail bars, crown, stripe over the eye, throat,
  undertail coverts, edge of the body, iris, feet and cere, bill.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One cycle of the default behavior contains three beats and one glide.
- **SC-002**: Every part is in the same position at the start and the end of the cycle.
- **SC-003**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-004**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this species too.

## Assumptions

- The view follows the bird, so that it stays in the frame. Only "soar" lets it move on a circle.
- The beats are slowed to about two per second to be calm.
- The span is drawn at about 1.6 times the length instead of 1.9, and the head larger than in life, so that the bird
  fills a square frame.
- The colors are representative colors for the design. The adult is a little grayer than in life, for a white page.
- A behavior and a morph can be combined freely, as the spinner core asks. The display is one of the breeding season, and
  the juvenile that dances exists only as a combination of the options.

## Sources

- "Flap flap, glide" as the classic flight, steady soaring at times, beats deeper and slower than the sparrowhawk's; slow,
  exaggerated high beats with long glides in territorial flight; the tail feathers held together and the undertail coverts
  spread wide in courtship flight, so that a long dark strip extends from a short, broad white one; the peak of the display
  from January to April; three to five bars on the tail; no rusty color in the bars of the adult; the white stripe over the
  eye; length and span; the white form: [Wikipedia](https://en.wikipedia.org/wiki/Eurasian_goshawk) (read)
- The "flap, flap, glide" pattern: [The Peregrine Fund](https://peregrinefund.org/explore-raptors-species/hawks/northern-goshawk)
  (read; covers the bird before the American one was split off)
- Quick wingbeats interspersed with brief glides; the undertail coverts spread in display; sky dances of high circling, slow
  flapping and undulating flight: [Hawk Mountain](https://www.hawkmountain.org/raptors/northern-goshawk) (read; describes the
  American relative, _Astur atricapillus_)
- The subspecies in Japan; crossbars of the adult and lengthwise streaks of the juvenile; the dark crown and band behind
  the eye; the white undertail coverts; tail length; the color of the eye; four toes; the white form in Japan: Ministry of the
  Environment, [オオタカ識別マニュアル 改訂版](https://www.env.go.jp/content/900491137.pdf) (read, with its photographs)
- Gliding, circling and flapping seen in one bird in Japan: Yamanashi Prefecture,
  [survey in Otsuki](https://www.pref.yamanashi.jp/documents/85301/ootuki-biomasu_tyuukan_honpen_4-8.pdf) (read)
- "Taka" mostly means this bird: [Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/オオタカ) (read)
- The hawks used in Japanese falconry, this one first: [鷹狩](https://ja.wikipedia.org/wiki/鷹狩) (read)
- Harris's hawk is known in Japan by its English name, and is the most common hawk of falconers in the Americas, Europe and
  the Middle East: [モモアカノスリ](https://ja.wikipedia.org/wiki/モモアカノスリ) (read)
- The order and the times of the burst and the glide (four or five beats, wings still for about 1.0 s, beats again): a
  [clip](https://s3.hpc.ut.ee/plutof-public/original/251a7831-f7d1-4640-90bf-7c570c1dc57f.mp4) of one bird from the side,
  Estonia, 2026 (footage)
- The outline from below, the six fingers, the feet against the coverts, the head seen in profile while the underside
  shows: photographs [180742733](https://www.inaturalist.org/photos/180742733),
  [180742737](https://www.inaturalist.org/photos/180742737), [109638301](https://www.inaturalist.org/photos/109638301),
  [464066127](https://www.inaturalist.org/photos/464066127) (adults) and
  [654676096](https://www.inaturalist.org/photos/654676096) (juvenile) (photographs)

What could not be confirmed:

- **The number and rate of the beats**: four or five per second were measured on one clip, of one bird that had just left
  a tree. No published number was found. Three beats at two per second are a stylization.
- **How the wing looks from below at each point of the beat**: taken from the way birds fly in general and from single
  photographs, not from footage of this view.
- **The times of the display**: that the coverts open and fold within one cycle is a stylization; a displaying bird keeps
  them out. Their size follows the description in words, no photograph of a displaying bird was available.
- **The size of the circle and the bank** in "soar" (the shorter inner wing, the bending fingers), the turns of the head, and the tail that steers are chosen, not measured.
- **The number of fingers** is counted on the photographs.
- **The books behind the flight passages of the encyclopedia** were not opened.
- **The colors** are estimated from the photographs. The streaks on the juvenile's undertail coverts are left out.
