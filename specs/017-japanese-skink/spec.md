# Feature Specification: Japanese five-lined skink spinner

**Feature Branch**: `017-japanese-skink` (the spec directory name; git branches follow GitHub Flow)

**Created**: 2026-12-24

**Status**: Draft

**Input**: User description: "日本で人気の爬虫類をモチーフにしたスピナー。特徴的な生態を正しく取り込む。カラーと白黒。仕様書は爬虫類ごとに分ける。" (Spinners modeled on
reptiles that are popular in Japan. Build their characteristic biology in accurately. Color and mono. Split
the specs per reptile.)

**Depends on**: [001-spinner-core](../001-spinner-core/spec.md) (shared options, color and mono,
accessibility)

## Species profile

|                              |                                                                                                                                                                                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English name / Japanese name | Japanese five-lined skink (Japanese skink) / ニホントカゲ                                                                                                                                                                                    |
| Scientific name              | _Plestiodon japonicus_                                                                                                                                                                                                                       |
| Classification               | Squamata, Scincidae                                                                                                                                                                                                                          |
| Distribution                 | Endemic to Japan: Honshu west of Lake Biwa, Shikoku, Kyushu and nearby islands. The populations of eastern Japan were split off in 2012 as _Plestiodon finitimus_ (ヒガシニホントカゲ)                                                       |
| Why chosen                   | The lizard that the plain Japanese word "トカゲ" (lizard) refers to. It lives on stone walls and banks around houses, and the blue tail of the young and "the lizard cutting off its tail" (トカゲの尻尾切り) are known to everyone in Japan |

What makes this species distinctive (what the motion and the shape take in):

- **Sheds its tail, and the shed tail keeps moving**: when a predator attacks, it can cut off its own tail
  (autotomy). The detached tail goes on moving for a while and draws the predator's attention while the
  lizard gets away. The tail that grows back differs in color from the original and is often shorter.
- **Blue tail of the young**: juveniles are black to dark brown with five pale golden lines running from the
  head along the body, and a vivid, shiny blue tail. In a closely related species the blue tail has been
  shown to draw attacks toward the tail, the part that can be shed, and away from the body.
- **Changes color as it grows**: the black of the young turns brown with growth. Adult males are brown, lose
  the lines and have a broad dark brown band along each flank; females often keep the lines of the young. The
  blue of the tail fades in adults.
- **Glossy, smooth scales**: the scales are smooth and the whole animal shines. This is the easiest way to
  tell it from the Japanese grass lizard (ニホンカナヘビ, spec 016), whose keeled scales look dry and matte.
- **A cylindrical body with short limbs and no distinct neck**: the head is no wider than the neck. The tail
  is thick at the base, tapers evenly, and is about as long as the head and body together or a little longer
  (the grass lizard's tail is far longer, about two thirds of its total length).
- **Basks, and bolts when startled**: it is active by day and lives on the ground. It comes out to bask on
  stone walls and open ground on sunny mornings, and when startled it runs for cover at once. It is quick.

**A spinner is a loop.** The owner of the library looked at the first version, whose default was the tail
autotomy ending in a fade of the whole figure and a restart, and found that a spinner that does not loop looks
unnatural. Shedding a tail is an event with a beginning and an end: a tail can be shed once, and a new one
takes weeks to grow. A loop and this fact are reconciled as follows. The default is the quick dash, a motion
that can go on without end, and the species is identified in it by the blue tail of the young (the very tail
that draws the attack and is shed). The tail autotomy stays selectable and is staged as a scene that passes
through the frame again and again, so that nothing is ever undone on screen: the tail never reattaches and
never regrows in seconds.

A second look at that fix found two things that still did not read as a spinner. In "tail autotomy" the
frame held nothing but a fading tail and then went blank for a moment before the next pass, which is a
restart in all but name; the next lizard now comes in while the shed tail is still fading, so the frame is
never empty, and the lizard stands in the frame for longer. In "dart for cover" the lizard covered three
times the reach of its limbs with every stride, so it glided over the ground instead of running; the lap is
now slower and the stride quicker, so that the distance covered in one step is the sweep of a foot.

## Behavior options (`behavior`)

| ID              | Name           | Description                                                                                                                                                                                                                                                                                                       | Default |
| --------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `dart`          | Dart for cover | Runs without a stop, round and round a circle with its head pointing where it is going. The body and the tail wind from side to side, the limbs work in diagonal pairs, and the tail (blue in the young) trails along the curve behind it                                                                         | ✔       |
| `tail-autotomy` | Tail autotomy  | Runs in from the edge of the frame and stops. The tail breaks off near its base and the lizard darts out through the opposite edge. The shed tail thrashes where it fell, slows, twitches once more and lies still. It fades while the next pass is already running in from the edge, so the frame is never empty |         |
| `bask`          | Bask           | Lies still in the sun. It turns its head to one side and then the other, and the tail curls slowly. Nothing is shed and it does not run                                                                                                                                                                           |         |

In every behavior the flanks move with its breathing, and every behavior is a seamless loop: the figure as a
whole never fades out and the scene never restarts.

"Dart for cover" is the default because it is the behavior that can loop without end, and because the blue
tail of the young, which is what the species is recognized by, is in view the whole time. Tail autotomy is
what the species is famous for, but it cannot be an endless motion (see above), so it is the second option.
Basking is an everyday behavior that it shares with the Japanese grass lizard.

## Morph options (`morph`)

**These are not breeds.** This species is not bred for color varieties and no morphs are traded; it is a wild
lizard that people catch and keep. The options below are the **life stages and sexes of the wild animal**,
which look very different from each other. Only the colors and the pattern differ; the shape and the motion
are the same.

| ID             | Name         | Appearance                                                                                                                             | Default |
| -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `juvenile`     | Juvenile     | Dark brown-black with five golden lines, and a vivid blue tail                                                                         | ✔       |
| `adult-female` | Adult female | Brown, keeping the pale lines of the young, with a dark brown band along each flank. The blue of the tail has faded to a grayish brown |         |
| `adult-male`   | Adult male   | Brown with no lines, a dark brown band along each flank and a brown tail                                                               |         |

The juvenile is the default because it is the form by which the species is recognized, and because its blue
tail is what identifies the species in the default behavior (and is the tail that draws the attack and is
shed in "tail autotomy").

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognizable as a Japanese skink by the blue tail trailing behind a dark, golden-lined body as it darts (Priority: P1)

A person looking at the spinner sees a small dark lizard with golden lines and a blue tail from directly
above, running round and round a circle. Its body and tail wind from side to side, its short limbs work in
diagonal pairs, and the blue tail trails along the curve behind it. It never stops, fades or starts over.

**Why this priority**: A spinner has to loop, and the quick dash is the behavior of this species that can go
on without end. The blue tail of the young, in view the whole time, is what tells the species apart.

**Independent Test**: Show the spinner, watch several cycles, and confirm that the lizard keeps running round
the circle head first, that the tail is blue and trails behind it, and that no moment can be told apart as
the start or the end of the cycle.

**Acceptance Scenarios**:

1. **Given** a spinner on screen, **When** one cycle is watched, **Then** the lizard goes once round the
   circle, head first, at a constant speed.
2. **Given** a spinner on screen, **When** the body is watched, **Then** the head, the trunk and the tail
   swing from side to side one after another (the swing reaches the tail tip last), and the fore limb of one
   side moves together with the hind limb of the other.
3. **Given** a spinner on screen, **When** the tail is watched, **Then** it is attached the whole time, it is
   blue in the default (juvenile), and it curves toward the inside of the circle.
4. **Given** a spinner on screen, **When** the end of a cycle is watched, **Then** the next cycle follows
   without a fade, a pause or a jump.
5. **Given** a spinner on screen, **When** the feet are watched, **Then** the lizard does not glide: the
   distance it covers during one step is about the distance a foot sweeps back.

---

### User Story 2 - Reads as the same species in color and in mono (Priority: P2)

In color it is drawn dark with golden lines and a blue tail; in mono it is drawn as a single-color silhouette
with the lines, the eyes and the gloss cut out. In both, the outline (cylindrical body, short limbs, head no
wider than the neck, evenly tapering tail) identifies it as a skink.

**Why this priority**: It makes the two variants required by the spinner core work for this species.

**Independent Test**: Put color and mono side by side on a light and a dark background, and confirm that the
outline is visible, and that in the "tail autotomy" behavior the separation of the tail is visible.

**Acceptance Scenarios**:

1. **Given** the color variant, **When** it is viewed, **Then** the head, body and limbs are dark brown-black,
   five golden lines run along the body, and the tail is blue.
2. **Given** the mono variant, **When** it is viewed on a light and a dark background, **Then** the silhouette
   stands out from the background on both, and in the "tail autotomy" behavior the gap between the stump and
   the shed tail can be seen.

---

### User Story 3 - Choose a behavior and a life stage (Priority: P3)

A developer chooses a behavior (dart for cover / tail autotomy / bask) and a life stage (juvenile, adult
female, adult male). With nothing specified, it is the juvenile darting.

**Why this priority**: The tail that is shed and keeps moving is what this species is known for, and it can
be shown where a short scene suits better than an endless run; a calm spinner (bask) can be matched to the
situation; and the brown adult is the form people see most often outside the breeding season of the young.

**Independent Test**: Switch the behavior and the morph in turn, and confirm that the motion and the colors
change and that the shape does not. For "tail autotomy", watch one cycle and confirm the order: the lizard
runs in → stops → the tail separates and the lizard darts out → the shed tail thrashes → it lies still → it
fades while the next pass runs in.

**Acceptance Scenarios**:

1. **Given** a spinner with the "tail autotomy" behavior, **When** the start of the cycle is watched,
   **Then** an intact lizard is standing in the frame, the tail separates from a short stump, and the lizard
   darts out of the frame, leaving the shed tail where it was.
2. **Given** a spinner with the "tail autotomy" behavior, **When** the shed tail is watched, **Then** it bends
   rapidly from side to side with a wave traveling toward the tip, the bending dies down, it twitches once
   more and then lies still.
3. **Given** a spinner with the "tail autotomy" behavior, **When** the end of the cycle is watched, **Then**
   the still tail fades while a lizard with an intact tail is already running in from the edge of the frame,
   and the lizard stops. The frame is never empty, the whole figure never fades, the shed tail is never seen
   reattaching, and no tail is seen growing back.
4. **Given** a spinner with the "bask" behavior, **When** one cycle is watched, **Then** the lizard stays
   where it is, turns its head to each side once and curls its tail slowly; the tail is not shed.
5. **Given** a spinner with a morph specified, **When** it is viewed, **Then** it has the appearance given in
   the table above, and the shape and the motion are unchanged.
6. **Given** a spinner with the "adult male" morph, **When** it is viewed, **Then** there are no lines on the
   body (in mono too, no lines are cut out) and the tail is not blue.

---

### Edge Cases

- At small sizes (around 16 pixels) the five lines and the toes may blur together. The silhouette of a
  long-tailed lizard with a dark body and a blue tail going round the circle must remain, and in "tail
  autotomy" the tail coming away.
- With reduced motion (prefers-reduced-motion), it stops as an intact lizard at full size in the middle of the
  frame, in every behavior: the tail attached, in its gently curved resting pose.
- In "tail autotomy" the only thing that fades is the shed tail, once per cycle, after it has come to rest.
  It must not read as flashing, even with a higher speed multiplier, and the frame must never be empty: the
  head of the next pass is in the frame before the tail has gone.
- During the thrashing, the shed tail must stay inside the frame. The lizard itself leaves and enters through
  the edge of the frame in "tail autotomy" (that is the staging); in the other behaviors it stays inside the
  frame at every moment.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The spinner MUST draw the skink as seen from directly above (head at the top).
- **FR-002**: The body MUST be a cylinder of nearly constant width with short limbs, and the head MUST NOT be
  wider than the body (there is no distinct neck).
- **FR-003**: The tail MUST be thick at the base, taper evenly to the tip, and be about as long as the head
  and body together.
- **FR-004**: The toes MUST be drawn as thin lines.
- **FR-005**: The gloss of the smooth scales MUST be shown with small highlights (on the snout and along the
  tail).
- **FR-006**: The default (juvenile) MUST be drawn with five pale lines along the body (one down the middle
  of the back and two on each side) and a tail in a different color from the body (blue).
- **FR-007**: In the "tail autotomy" behavior, the tail MUST separate at a fixed point near its base, leaving
  a short stump on the body, and the body MUST dart away from the shed tail and out of the frame, while the
  shed tail stays where it was.
- **FR-008**: In the "tail autotomy" behavior, the shed tail MUST bend rapidly from side to side several
  times after it separates, with the bending delayed toward the tip; the bending MUST die down, and after one
  more twitch the shed tail MUST lie still. The tail MUST NOT thrash before it has separated (while the
  lizard runs in, it may only wind gently with the run).
- **FR-009**: The "tail autotomy" cycle MUST be one pass of the scene: a lizard with an intact tail runs in
  from one edge of the frame, stops, sheds its tail and leaves through the opposite edge, and the next cycle
  begins with the next pass running in from the first edge. A regrown tail MUST NOT be drawn (regrowth takes
  weeks to months and cannot be part of a loop without being undone).
- **FR-010**: The "tail autotomy" cycle MUST repeat without fading the figure as a whole. Only the shed tail
  may fade, after it has come to rest, and the next pass MUST already be in the frame before it has
  disappeared (the frame MUST NOT be empty at any moment). The shed tail
  MUST NOT be shown reattaching: it is put back on the figure only while it is invisible and the figure's
  tail is outside the frame. The figure MUST NOT be seen traveling back to the edge it enters from.
- **FR-011**: In the "bask" behavior, the head MUST turn to each side once per cycle and the tail MUST curl
  slowly. The tail MUST NOT separate, and the limbs MUST NOT move.
- **FR-012**: In the "dart for cover" behavior (the default), the lizard MUST run round a circle without
  stopping, once per cycle at a constant speed, with its head pointing in the direction of travel. The head,
  the body and the tail MUST swing from side to side with the swing delayed toward the tail tip, the fore
  limbs and the hind limbs MUST swing in opposite directions (diagonal pairs move together), and the tail
  MUST trail along the circle (curved toward its inside). The tail MUST NOT separate. The stride MUST match
  the travel (the distance covered during one step is about the sweep of a foot), so that the feet do not
  appear to slide over the ground.
- **FR-013**: In every behavior, the trunk MUST widen and narrow slightly (breathing).
- **FR-014**: What MUST NOT be drawn:
  - keeled, rough or matte scales (rows of keels on the back), or a tail much longer than the head and body
    (those are the Japanese grass lizard);
  - adhesive toe pads or a body clinging to a wall (those are geckos);
  - a head wider than the neck, spines, a crest, a frill or a dewlap;
  - a tongue display (the blue-tongued skink's threat is a different animal's behavior);
  - a predator, blood or a wound (the cut end of the tail is a plain rounded end);
  - a shed tail reattaching, or a tail growing back within the scene.
- **FR-015**: The color default (juvenile) MUST be drawn with a dark brown-black body, golden lines and a blue
  tail.
- **FR-016**: Mono MUST fill the body, the limbs and the tail with a single color and draw the lines, the
  eyes and the gloss in the paper (cut-out) color.
- **FR-017**: In every behavior, one cycle MUST last 2–6 seconds at 1× speed.
- **FR-018**: The "adult male" morph MUST NOT draw the lines (in mono too, the lines MUST NOT be cut out) and
  MUST NOT have a blue tail. The "adult female" morph MUST keep the lines.
- **FR-019**: The adult morphs MUST show a dark band along each flank; the juvenile MUST NOT (its flanks are
  the body color).
- **FR-020**: A morph MUST change only the colors and the pattern, and MUST NOT change the shape or the
  motion. The options are life stages and sexes of the wild animal and MUST NOT be presented as bred
  varieties.
- **FR-021**: Every behavior MUST be a seamless loop. The figure as a whole MUST NOT fade out, and the scene
  MUST NOT restart from a blank frame. The default behavior MUST be a motion without a beginning or an end.

### Key Entities

- **Japanese skink spinner**: one of the "spinners" of the spinner core. Its species ID is `japanese-skink`.
- **Palette**: body (dark brown-black), lines (gold), tail (blue), flank band (same as the body in the
  juvenile), eyes (dark), gloss (pale).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: One "dart for cover" cycle is exactly one lap of the circle, and the pictures at the start and
  the end of the cycle are identical. One "tail autotomy" cycle contains, in this order, a stop, one
  separation of the tail, the lizard leaving the frame, the thrashing of the shed tail, its coming to rest,
  and its fading while the next lizard runs in; at no moment is the whole figure faded.
- **SC-002**: Every part is in the same position at the start and the end of the cycle in every behavior (no
  jump at the seam).
- **SC-003**: The artwork contains no keels, no toe pads, no tongue, no predator and no wound.
- **SC-004**: The mono variant is recognizable as a silhouette on both a white and a black background.
- **SC-005**: The spinner core's success criteria (size, reduced motion, transfer size) are met for this
  species too.
- **SC-006**: Every combination of the 3 behaviors × 3 morphs can be displayed; changing the behavior changes
  the motion, and changing the morph changes the colors and the pattern.
- **SC-007**: In no behavior is there a moment at which the whole figure is faded or the frame is blank. In
  "dart for cover", the distance covered during one step is within a tenth of the sweep of a foot.

## Assumptions

- The three morph options are life stages and sexes, not breeds. The proportions are the same in all three
  (a real juvenile is smaller and has a relatively larger head). The reddish head and throat of males in the
  breeding season, the pale belly, and the gradual change between the stages are out of scope.
- The sources give the juvenile as "black or dark brown". It is drawn in a dark brown that is not too close
  to black, so that the outline survives on a dark background.
- Regrowing a tail takes weeks to months. It is not drawn: the first version showed it as a time-lapse inside
  the cycle, which forced the scene to fade out and restart. The fact stays in the species profile above.
- The point where the tail separates is fixed near the base for the design (a real tail can break at any of
  several fracture planes). The number and speed of the thrashes, and the single last twitch, are a
  stylization of a tail that "goes on moving for a while".
- In "tail autotomy", the lizard that runs in at the end of the cycle is the next pass of the same scene (the
  scene is shown again and again); it is not the lizard that left, with its tail back. Running in, stopping
  and running out through the opposite edge, and the shed tail fading once it lies still, are devices for
  repeating the scene without undoing anything on screen; a real shed tail does not fade.
  The stop before the tail separates stands for the moment of the attack; the predator is not drawn.
- In "tail autotomy" the lizard is drawn at three quarters of its size, so that it can stand inside the frame
  with the point where the tail separates near the middle, and the shed tail thrashes near the middle.
- In "bask", the head turn and the slow curl of the tail are small movements added so that the spinner is
  visibly running; a real basking skink can stay motionless for long periods. Flattening the body to catch
  more sun is not drawn because it was not confirmed for this species.
- In "dart for cover", running round a circle is a stylization that turns a dash into an endless loop; the
  skink has no habit of circling, and a real dash is short and ends under cover. The lizard is drawn at two
  thirds of its size so that the circle fits in the frame, and mirrored so that the resting curve of its tail
  bends toward the inside of the circle. The winding of the body, the diagonal limb pairs and the number of
  strides per lap are a stylization of an ordinary lizard run, not a measurement of this species: fifteen
  strides to a lap of three seconds were chosen only so that the feet do not slide, and a real dash is
  faster. The limbs swing as rigid levers, so a foot still drifts sideways a little during a step. (The first
  version ran in place in bursts with a freeze between them; the freeze was dropped with the move to a
  continuous loop.)
- The gloss is drawn as a few small highlights; flat artwork cannot show the sheen of the whole body.
- Predators and the stone wall are not drawn.

## Sources

- Juveniles black or dark brown with five pale lines and a blue tail; adult males brown with a broad dark
  brown band on the flanks; females often keep the juvenile coloration; tail autotomy; the shed tail keeps
  moving for a while and draws the predator's attention; the regrown tail usually differs in color, is often
  shorter and is supported by cartilage instead of bone; it likes to bask and burrows in soil:
  [ニホントカゲ — Wikipedia (Japanese)](https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%83%88%E3%82%AB%E3%82%B2)
  (a tertiary source that cites Japanese field guides; the field guides themselves were not read)
- Total length 15–24 cm with a snout–vent length of 6–9.6 cm; juveniles black with five golden stripes and a
  shiny blue tail; adults brown; females usually keep the stripes and males may lose them:
  [Plestiodon japonicus — Wikipedia](https://en.wikipedia.org/wiki/Plestiodon_japonicus) (cites Goris &
  Maeda 2004, _Guide to the Amphibians and Reptiles of Japan_, which was not read)
- Species account for _P. japonicus_ (total length about 200 mm; juveniles have a blue tail and lines on the
  back; adults are brown; lives around houses and needs stone walls and stone piles for shelter;
  distribution): Hikida, T. & Matsui, M.,
  [ニホントカゲ — Kyoto Prefecture Red Data Book 2015](https://www.pref.kyoto.jp/kankyo/rdb/bio/db/craw0005.html)
- The split of the eastern populations as _P. finitimus_: Okamoto, T. & Hikida, T. (2012) "A new cryptic
  species allied to _Plestiodon japonicus_ (Peters, 1864) (Squamata: Scincidae) from eastern Japan, and
  diagnoses of the new species and two parapatric congeners based on morphology and DNA barcode." _Zootaxa_
  3436, 1–23. [doi:10.11646/zootaxa.3436.1.1](https://doi.org/10.11646/zootaxa.3436.1.1) (bibliographic
  details confirmed with Crossref; the full text was not read)
- The black of the young turns brown with growth: Harada, R. et al., "The relationship between activity and
  body color in Japanese skink lizard", abstract P1-242A of the 59th Annual Meeting of the Ecological Society
  of Japan, [esj.ne.jp](https://esj.ne.jp/meeting/abst/59/P1-242A.html) (a conference abstract on
  _P. japonicus_)
- Glossy body, in contrast to the dry-looking grass lizard; basks on stone walls when nobody is near and
  flees at once when startled; quick; active by day and ground-dwelling; comes out to bask in open places on
  sunny mornings from spring to autumn; juveniles black with five yellow lines and a vivid blue tail; adults
  uniformly brown; the blue disappears in adults:
  [Aichi Prefecture, survey guide section 5 "トカゲ・ヤモリ・イモリ", pp. 35–38 (PDF)](https://www.pref.aichi.jp/uploaded/attachment/506303.pdf).
  **This account is about _P. finitimus_**, the eastern species that was treated as _P. japonicus_ until 2012. The title and year of the document the pages belong to were not identified.
- Basking sites and escape distance at different life stages: Kohshiro, K. & Hino, T. (2021) "Basking site
  selection and escape distance at different life stages in Far Eastern Skink _Plestiodon finitimus_."
  _Japanese Journal of Environmental Entomology and Zoology_ 32(3), 93–98.
  [doi:10.11257/jjeez.32.93](https://doi.org/10.11257/jjeez.32.93) (title, authors and journal confirmed on
  J-STAGE; the DOI is not registered with Crossref. The abstract and the full text were not read, so it is
  cited only as evidence that basking and fleeing are studied behaviors of the sister species)
- A blue tail that can be shed draws attacks to the tail: Kuriyama, T., Morimoto, G., Miyaji, K. & Hasegawa,
  M. (2016) "Cellular basis of anti-predator adaptation in a lizard with autotomizable blue tail against
  specific predators with different colour vision." _Journal of Zoology_ 300, 89–98.
  [doi:10.1111/jzo.12361](https://doi.org/10.1111/jzo.12361) (bibliographic details confirmed with Crossref;
  only summaries of the paper were read. **The species studied is _Plestiodon latiscutatus_**, a close
  relative from the Izu Islands, not _P. japonicus_)
- The movement of the shed tail as a distraction, in lizards in general: Bateman, P. W. & Fleming, P. A.
  (2009) "To cut a long tail short: a review of lizard caudal autotomy studies carried out over the last 20
  years." _Journal of Zoology_ 277, 1–14.
  [doi:10.1111/j.1469-7998.2008.00484.x](https://doi.org/10.1111/j.1469-7998.2008.00484.x) (bibliographic
  details confirmed with Crossref; the full text was not read)

What could not be confirmed:

- No primary study of tail autotomy, or of the movement of the shed tail, in _P. japonicus_ itself was found.
  For this species the statement rests on the Japanese Wikipedia article; the primary literature found is
  about a close relative (_P. latiscutatus_) and about lizards in general.
- The glossy scales, the basking on stone walls and the quick flight are described in the sources above for
  _P. finitimus_ (the same species as _P. japonicus_ until 2012). For _P. japonicus_ itself only the liking
  for basking (Japanese Wikipedia) and the use of stone walls as shelter (Kyoto Red Data Book) were found.
- Whether the tail of adult females keeps any blue was not settled: one source says the blue disappears in
  adults, and the Japanese Wikipedia summary was ambiguous. The adult female is drawn with the blue faded.
- The exact color of a regrown tail in this species was not found ("differs in color" only). The regrown tail
  is no longer drawn.
- The two Wiley DOIs return HTTP 403 to automated requests; they were checked through Crossref instead.
