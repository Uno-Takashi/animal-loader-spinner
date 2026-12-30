import { describe, expect, it } from "vitest";
import { KING_COBRA_INFO, KingCobraSpinner } from "../../src/reptiles/king-cobra";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  colorAt,
  crossings,
  dense,
  distance,
  distanceTo,
  isInside,
  isOver,
  jolt,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  overhang,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
  scaleOf,
  slopeOf,
  spread,
  strokeWidth,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(KingCobraSpinner);
const STAND = poseOf(setup().frame);
const NEST = poseOf(setup({ behavior: "build-nest" }).frame);
const MORPHS = KING_COBRA_INFO.morphs.map(({ id }) => id);

const [HEAD, FACE, CHIN, MARKS] = [".rs-kc-hd", ".rs-kc-h", ".rs-kc-q", ".rs-kc-ba"];
const [IRIS, PUPIL, TONGUE] = [".rs-kc-i", ".rs-kc-u", ".rs-kc-t"];
const [PLATES, MOUTH] = [".rs-kc-pl:not(.rs-kc-mt)", ".rs-kc-mt"];
const [HOOD, CHEVRONS] = [".rs-kc-z > .rs-kc-f", ".rs-kc-z > .rs-kc-p"];
const [HEMS, BAR] = [".rs-kc-f + .rs-kc-e", ".rs-kc-y + .rs-kc-e"];
const [THROAT, NECK_THROAT] = [".rs-kc-z > .rs-kc-y", ".rs-kc-yl"];
const [LOOPS, BANDS] = [".rs-kc-lo > .rs-kc-l", ".rs-kc-lo > .rs-kc-ca"];
const [TAIL, RINGS] = [".rs-kc-lo > .rs-kc-e", ".rs-kc-lo > .rs-kc-p"];
const [NECK, NECK_BANDS, NECK_HEMS] = ["[class^=rs-kc-j] .rs-kc-l", ".rs-kc-a", ".rs-kc-k"];
const [COIL, COIL_BANDS] = [".rs-kc-n > .rs-kc-l", ".rs-kc-n > .rs-kc-ca"];
const [HANGING_TAIL, HANGING_RINGS] = [".rs-kc-n .rs-kc-e", ".rs-kc-n .rs-kc-p"];
const [SEAM, NECK_SEAM] = [".rs-kc-lo > .rs-kc-se", ".rs-kc-z > .rs-kc-se"];
// The leaves: the mound with those that lie on its flank already, the drawn ones and the new ones
const [HEAP, FLANK] = [".rs-kc-m .rs-kc-v", ".rs-kc-m > g > g > .rs-kc-v"];
const [PILE, DRAWN, NEW] = [".rs-kc-c", ".rs-kc-c .rs-kc-v", ".rs-kc-g .rs-kc-v"];

/** Every moment of a behavior, and the pose for reduced motion. */
const always = (p: Pose): Time[] => ["rest", ...moments(p === STAND ? 5 : 6, 0.05)];
/** Where the raised part turns, from the joint at which it leaves the body below up to the head. */
const joints = (p: Pose, t: Time, from = 5): Point[] => [
  ...range(from, 12).map((n) => p.point(`.rs-kc-j${n}`, [0, 0], t)),
  p.point(HEAD, [0, 0], t),
];
/** How far the head is tipped, 0 for level. */
const nod = (p: Pose, t: Time) => turnOf(p.matrix(HEAD, t));
const eye = (p: Pose, t: Time) => p.box(IRIS, t);
/** The hood from its left to its right edge at a height; the throat is its right edge. */
function across(t: Time, y: number) {
  const edges = [HOOD, THROAT].flatMap((part) => crossings(outline(STAND, part, t), "y", y));
  return { left: Math.min(...edges), right: Math.max(...edges), width: spread(edges) };
}
const drawn = (line: Element | string, p = STAND) =>
  (p.value(line, "stroke-dasharray", 0) ?? "").split(" ").map(Number);
const ascending = (list: number[]) => expect(list).toEqual([...list].sort((a, b) => a - b));
/** The times at which something that goes to and fro turns round. */
const turns = (at: (t: number) => number, seconds: number) =>
  runs(moments(seconds, 0.02), (t) => Math.sign(at(t + 0.01) - at(t - 0.01))).slice(1);

describe("King cobra", () => {
  describeSpinnerContract(KingCobraSpinner, KING_COBRA_INFO, {
    spec: "128-king-cobra",
    scientificName: "Ophiophagus hannah",
    behaviors: { hood: 5, "build-nest": 6 },
    morphs: ["normal", "black", "juvenile"],
    primary: "body",
    secondary: "band",
    paper: ["band", "seam", "eye", "leaf", "dry"],
    leavesFrame: NEW, // they fall from above the frame
  });

  it("FR-001: seen from behind its side: a head in profile, level, over the back of the hood", () => {
    for (const p of [STAND, NEST])
      for (const t of always(p).filter((at) => p === STAND || at === "rest" || at > 2.5)) {
        expect(Math.abs(nod(p, t)), `level at ${t}`).toBeLessThan(3);
        expect(eye(p, t).x, `faces right at ${t}`).toBeGreaterThan(p.box(FACE, t).x + 2);
        expect(p.box(FACE, t).top, `the head on top at ${t}`).toBeLessThan(joints(p, t)[6]![1]);
      }
    expect(isOver(STAND.all(FACE)[0]!, STAND.all(HOOD)[0]!)).toBe(true);
  });

  it("FR-002: the hood is long and narrow, widest behind the head, and runs into the body", () => {
    const body = strokeWidth(STAND, STAND.all(LOOPS)[1]!, 0);
    for (const t of always(STAND)) {
      const { top, height } = STAND.box(HOOD, t);
      const levels = range(top + 4, top + height - 4, 2);
      const widest = maxBy(levels, (y) => across(t, y).width);
      const { width } = across(t, widest);
      expect(height / width, `long at ${t}`).toBeGreaterThan(2);
      expect(width / body, `wider than the body at ${t}`).toBeGreaterThan(1.7);
      expect((widest - top) / height, `widest above at ${t}`).toBeLessThan(0.45);
      // From there down it only gets narrower, to the width of the body
      const below = levels.filter((y) => y >= widest).map((y) => across(t, y).width);
      below.slice(1).forEach((w, i) => {
        expect(w - below[i]!, `narrower at ${t}`).toBeLessThan(0.3);
        expect(below[i]! - w, `no step at ${t}`).toBeLessThan(2);
      });
      expect(below.at(-1)! / body, `down to the body at ${t}`).toBeLessThan(1.2);
      const loop = outline(STAND, STAND.all(LOOPS)[1]!, t);
      expect(distance(joints(STAND, t)[0]!, loop[0]!), `stands on it at ${t}`).toBeLessThan(1);
    }
  });

  it("FR-003: three pale chevrons with dark edges on the hood, their points toward the head", () => {
    const [marks, hems] = [CHEVRONS, HEMS].map((part) => STAND.strokes(part, "rest"));
    expect(marks).toHaveLength(3);
    const hood = outline(STAND, HOOD, "rest");
    marks!.forEach((mark, i) => {
      const [left, tip, right] = mark as [Point, Point, Point];
      for (const end of [left, right]) {
        expect(Math.abs(end[0] - tip[0])).toBeGreaterThan(5);
        expect(end[1] - tip[1], `points up: ${i}`).toBeGreaterThan(3);
      }
      expect(distanceTo(hood, left), "from the edge").toBeLessThan(1);
      expect(isInside(right, outline(STAND, THROAT, "rest")), "to the throat").toBe(true);
      const [pale, dark] = [boxOf(mark), boxOf(hems![i]!)];
      expect(pale.top - dark.top).toBeGreaterThan(0.6);
      expect(dark.bottom - pale.bottom).toBeGreaterThan(0.6);
    });
    expect(isOver(STAND.all(CHEVRONS)[0]!, STAND.all(HEMS)[0]!)).toBe(true);
    // Bare skin everywhere else on the back of the hood: no spectacle mark
    const { left, right, top, bottom } = boxOf(hood);
    const covers = [...hems!, outline(STAND, THROAT, "rest"), outline(STAND, CHIN, "rest")];
    const bare = range(top + 8, bottom - 2, 2)
      .flatMap((y) => range(left, right, 2).map((x): Point => [x, y]))
      .filter((p) => isInside(p, hood, 0.5) && !covers.some((c) => isInside(p, c)));
    expect(bare.length).toBeGreaterThan(80);
    for (const place of bare)
      expect(colorAt(STAND, place, "rest"), `bare at ${place}`).toBe(painter(setup().frame)(HOOD));
  });

  it("FR-003: pale bands with dark edges round the body, thin rings on the darker tail", () => {
    for (const p of [STAND, NEST])
      p.all(p === STAND ? BANDS : COIL_BANDS).forEach((band) => {
        const hem = band.previousElementSibling!;
        const body = hem.previousElementSibling!;
        for (const under of [hem, body])
          expect(band.getAttribute("d")).toBe(under.getAttribute("d"));
        expect(strokeWidth(p, band, 0)).toBe(strokeWidth(p, body, 0));
        const [, before, pale] = drawn(band, p) as [number, number, number];
        const [dark, gap] = drawn(hem, p) as [number, number];
        expect(before, "an edge before").toBeGreaterThan(0.8);
        expect(dark - before - pale, "and behind").toBeGreaterThan(0.8);
        expect(gap / pale, "farther apart than wide").toBeGreaterThan(2);
      });
    // The neck too: a line across the whole body, pale with an edge on either side
    const [body, band, hem] = [NECK, NECK_BANDS, NECK_HEMS].map((part) => NEST.all(part)[0]!);
    const pale = strokeWidth(NEST, band!, 0);
    expect(pale).toBeGreaterThan(2);
    expect(strokeWidth(NEST, hem!, 0) - pale).toBeGreaterThan(1.2);
    expect(lengthOf(outline(NEST, band!, 0)) / scaleOf(NEST.matrix(band!, 0))).toBeCloseTo(
      strokeWidth(NEST, body!, 0),
    );
    const paint = painter(setup().frame);
    expect(channelSum(paint(TAIL))).toBeLessThan(channelSum(paint(LOOPS)) - 100);
    const [tail, rings] = [outline(STAND, TAIL, 0), STAND.strokes(RINGS, 0)];
    expect(rings).toHaveLength(3);
    for (const ring of rings) {
      expect(overhang(ring, tail)).toBeLessThan(0.7);
      expect(boxOf(ring).width).toBeLessThan((drawn(STAND.all(BANDS)[0]!)[2] ?? 0) * 0.75);
    }
  });

  it.each(MORPHS)("FR-004: plates, a round pupil and a yellow throat in the %s form", (morph) => {
    const paint = painter(setup({ morph }).frame);
    const plates = STAND.strokes(PLATES, 0);
    expect(plates).toHaveLength(2);
    for (const place of plates.flat()) {
      expect(isInside(place, outline(STAND, FACE, 0))).toBe(true);
      expect(place[0], "behind the eye").toBeLessThan(eye(STAND, 0).left);
    }
    expect(contrast(paint(PLATES), paint(MARKS))).toBeGreaterThan(1.7);
    const pupil = STAND.box(PUPIL, 0);
    expect(Math.abs(pupil.width - pupil.height)).toBeLessThan(0.1);
    expect(distance(middleOf(pupil), middleOf(eye(STAND, 0)))).toBeLessThan(0.5);
    expect(contrast(paint(IRIS), paint(PUPIL))).toBeGreaterThan(2.5);
    // Red-brown: red leads, green and blue are near each other
    const [r, g, b] = channels(paint(IRIS));
    expect(r - g).toBeGreaterThan(Math.max(g - b, 40));
    expect(g).toBeGreaterThan(b);
    // Yellow, up to orange: red over green over blue
    const [red, green, blue] = channels(paint(THROAT));
    expect(Math.min(red - 80, green)).toBeGreaterThan(140);
    expect(red - blue).toBeGreaterThan(70);
    // All along the front edge but for one dark bar, which crosses it in the middle
    const plain = painter(setup().frame);
    const front = (y: number, off = 0.7) => colorAt(STAND, [across(0, y).right - off, y], 0);
    for (const y of [20, 30, 47, 53, 60]) expect(front(y), `at ${y}`).toBe(plain(THROAT));
    const bar = STAND.box(BAR, 0);
    for (const off of [0.5, 3.5]) expect(front(bar.y, off)).toBe(plain(BAR));
    const { top, height } = STAND.box(HOOD, 0);
    expect(Math.abs((bar.y - top) / height - 0.5)).toBeLessThan(0.1);
    expect(channelSum(paint(BAR))).toBeLessThan(channelSum(paint(THROAT)) / 2);
    const neck = NEST.all(NECK_THROAT).map((part) => NEST.box(part, 0).x);
    expect(neck).toHaveLength(4);
    neck.forEach((x, i) => expect(x).toBeGreaterThan(NEST.box(NEST.all(NECK)[i + 8]!, 0).x + 1));
  });

  it("FR-005: it stands high on an open loop of the body, on one spot", () => {
    for (const t of always(STAND)) {
      expect(joints(STAND, t)[0]![1] - STAND.box(FACE, t).top, `high at ${t}`).toBeGreaterThan(60);
      expect(distance(joints(STAND, t)[0]!, joints(STAND, 0)[0]!)).toBeLessThan(0.1);
      expect(colorAt(STAND, [70, 80], t), "the page is seen through the loop").toBeUndefined();
      for (const y of [68, 90]) expect(colorAt(STAND, [70, y], t), "a body behind").toBeDefined();
      for (const x of [8, 92]) expect(colorAt(STAND, [x, 80], t), "and beside").toBeDefined();
    }
  });

  it("FR-005: it sways to and fro once, from below upward, and the head stays level", () => {
    const x = (n: number) => (t: number) => joints(STAND, (t + 5) % 5)[n]![0];
    const reach = moments(5).map((t) => eye(STAND, t).x);
    const head = STAND.box(FACE, 0).width;
    expect(spread(reach) / head).toBeGreaterThan(0.5);
    expect(spread(reach) / head).toBeLessThan(1);
    const [low, high] = [2, 8].map((n) => turns(x(n), 5).map(({ from }) => from));
    expect([low!.length, high!.length]).toEqual([2, 2]);
    low!.forEach((from, i) => expect(high![i]! - from).toBeGreaterThan(0.1));
  });

  it("FR-006: a short flick of a gray forked tongue on either side, hidden otherwise", () => {
    const flicks = runs(moments(5, 0.02), (t) => STAND.seen(TONGUE, "stroke", t));
    const out = flicks.filter(({ is }) => is);
    expect(out).toHaveLength(2);
    for (const { from, to } of out) {
      expect(to - from).toBeLessThan(0.55);
      const [upper, lower] = STAND.strokes(TONGUE, (from + to) / 2) as [Point[], Point[]];
      expect(distance(upper.at(-1)!, lower.at(-1)!), "forked").toBeGreaterThan(2);
      const snout = outline(STAND, FACE, (from + to) / 2);
      expect(distanceTo(snout, upper[0]!), "from the mouth").toBeLessThan(2);
      expect(upper.at(-1)![0]).toBeGreaterThan(boxOf(snout).right + 3);
    }
    expect(eye(STAND, out[0]!.from).x).toBeLessThan(eye(STAND, out[1]!.from).x);
    const paint = painter(setup().frame, (out[0]!.from + out[0]!.to) / 2);
    expect(chroma(paint(TONGUE))).toBeLessThan(40);
    for (const page of ["#ffffff", "#0d1117"])
      expect(contrast(paint(TONGUE), page), `seen on ${page}`).toBeGreaterThan(3);
    expect(STAND.seen(TONGUE, "stroke", "rest")).toBe(false);
  });

  it("FR-007: down, past the leaves, a hook round them, drawn to the mound, let go, up again", () => {
    const pile = (t: Time) => NEST.box(PILE, t);
    const face = (t: Time) => NEST.box(FACE, t);
    const first = (is: (t: number) => boolean) => moments(6, 0.02).find(is) ?? Infinity;
    /** The leaves lie in the bend of the body: beside, under and on the other side of them. */
    const hooked = (t: Time) => isInside([pile(t).x, pile(t).y], joints(NEST, t, 1));
    const events = [
      first((t) => face(t).bottom > pile(0).top),
      first((t) => face(t).left > pile(0).x && face(t).bottom > pile(0).bottom),
      first(hooked),
      first((t) => pile(t).x < pile(0).x - 1),
      first((t) => t > 3 && eye(NEST, t).y < 15),
    ];
    expect(new Set(events).size).toBe(5);
    ascending([...events, 6]);
    // The leaves come along in the bend, no faster and no slower than the body; the head stays down beside them
    const pulled = range(2.6, 3.6, 0.1);
    for (const t of [...pulled, "rest"] as Time[]) {
      expect(hooked(t), `hooked at ${t}`).toBe(true);
      expect(face(t).top, `low at ${t}`).toBeGreaterThan(pile(t).top);
    }
    const bend = (t: number) => boxOf(joints(NEST, t, 1)).right;
    expect(spread(pulled.map((t) => bend(t) - pile(t).x))).toBeLessThan(2);
    expect(pile(2.6).x - pile(3.6).x).toBeGreaterThan(15);
    // Let go, they lie still
    for (const t of range(3.7, 5.9, 0.1)) expect(pile(t).x).toBeCloseTo(pile(3.7).x, 1);
  });

  it("FR-007: the body bends in a curve, and no joint is sharp", () => {
    for (const t of always(NEST)) {
      const line = joints(NEST, t, 1);
      const ways = line.slice(1).map((to, i) => slopeOf(line[i]!, to));
      const bends = ways.slice(1).map((way, i) => Math.abs(turnBetween(ways[i]!, way)));
      expect(Math.max(...bends), `sharpest at ${t}`).toBeLessThan(40);
    }
    // Nor does the head turn back in one frame, in which its speed would change by more than 100
    const snout = (t: number) => NEST.point(HEAD, [20, 0], t);
    for (const t of moments(6, 0.02)) expect(jolt(snout, t), `at ${t}`).toBeLessThan(20);
  });

  it("FR-008: no hood while it builds: the neck is no thicker than the body", () => {
    for (const p of [STAND, NEST])
      for (const t of always(p)) expect(p.opacity(HOOD, t)).toBe(p === STAND ? 1 : 0);
    const neck = NEST.all(NECK);
    expect(neck).toHaveLength(12);
    for (const part of neck) expect(NEST.seen(part, "stroke", 0)).toBe(true);
    const thick = [...neck, NEST.all(COIL)[0]!].map(
      (part) => strokeWidth(NEST, part, 0) * scaleOf(NEST.matrix(part, 0)),
    );
    expect(Math.max(...thick)).toBeCloseTo(thick.at(-1)!);
  });

  it("FR-009: drawn leaves cover those on the flank; new ones fall one by one to their place", () => {
    const places = (part: string, t: Time) =>
      NEST.all(part).map((leaf) => middleOf(NEST.box(leaf, t)));
    const same = (one: Point[], other: Point[]) => {
      expect(one).toHaveLength(3);
      one.forEach((place, i) => expect(distance(place, other[i]!)).toBeLessThan(0.1));
    };
    for (const t of [3.7, 4.8, 5.9]) same(places(DRAWN, t), places(FLANK, t));
    // They go back to the start when the new ones lie there, and these are gone before the next pull
    same(places(NEW, 5.92), places(DRAWN, 0));
    const falls = NEST.all(NEW).map((leaf, i) => {
      const from = (t: number) => distance(middleOf(NEST.box(leaf, t)), places(DRAWN, 0)[i]!);
      const landed = moments(6, 0.02).find((t) => t > 3.7 && from(t) < 0.1)!;
      const fall = range(landed - 1, landed, 0.05).map((t) => NEST.box(leaf, t));
      expect(fall[0]!.bottom, "from above the frame").toBeLessThan(2);
      fall.slice(1).forEach(({ y }, n) => expect(y).toBeGreaterThan(fall[n]!.y));
      expect(from(2.5), "away before the pull").toBeGreaterThan(80);
      return [landed, fall[0]!.x] as const;
    });
    falls.slice(1).forEach(([landed, x], i) => {
      expect(landed - falls[i]![0], "one after the other").toBeGreaterThan(0.2);
      expect(Math.abs(x - falls[i]![1]), "each on its own way").toBeGreaterThan(5);
    });
  });

  it("FR-010: she lies on the mound in turns without an opening, the neck comes out of the outer", () => {
    const coil = outline(NEST, COIL, 0);
    const [turn, { left, right, top, bottom }] = [dense(coil), boxOf(coil)];
    const heap = NEST.box(".rs-kc-m", 0);
    ascending([heap.left, left, right, heap.right]);
    expect(bottom + 5).toBeGreaterThan(heap.top);
    const paint = painter(setup({ behavior: "build-nest" }).frame);
    const leaves = [".rs-kc-v:not(.rs-kc-d)", ".rs-kc-d"].map((part) => paint(part));
    const inner = range(top, bottom, 1.5)
      .flatMap((y) => range(left, right, 1.5).map((x): Point => [x, y]))
      .filter((place) => isInside(place, coil));
    expect(inner.length).toBeGreaterThan(80);
    for (const t of [0, 1.1, 2.6, 3.7])
      for (const place of inner)
        expect([...leaves, undefined], `no opening at ${place}, ${t}`).not.toContain(
          colorAt(NEST, place, t),
        );
    // The neck lies in the turn and goes on the way it goes, over it and over all leaves
    for (const t of always(NEST)) {
      const [root, next] = joints(NEST, t, 1) as [Point, Point];
      expect(distanceTo(turn, root), `in the outer turn at ${t}`).toBeLessThan(2);
      const at = turn.indexOf(minBy(turn, (p) => distance(p, root)));
      const way = slopeOf(turn[at + 3]!, turn[Math.max(at - 3, 0)]!);
      expect(Math.abs(turnBetween(way, slopeOf(root, next))), `on at ${t}`).toBeLessThan(30);
    }
    const order = [NEW, HANGING_TAIL, COIL, COIL_BANDS, NECK].map((part) => NEST.all(part).at(-1)!);
    order.slice(1).forEach((part, i) => expect(isOver(part, order[i]!)).toBe(true));
    // The tail hangs down from under the coil, dark with rings
    expect(NEST.box(HANGING_TAIL, 0).bottom).toBeGreaterThan(bottom + 10);
    const rings = NEST.strokes(HANGING_RINGS, 0).map(boxOf);
    expect(rings.filter(({ y }) => y > bottom).length).toBeGreaterThan(0);
    expect(channelSum(paint(HANGING_TAIL))).toBeLessThan(channelSum(paint(COIL)) - 100);
  });

  it("FR-011: brown, gray-black, and black with ivory bands", () => {
    const [normal, black, young] = MORPHS.map((morph) => painter(setup({ morph }).frame));
    const [r, g, b] = channels(normal!(HOOD));
    expect(r - g).toBeGreaterThan(15);
    expect(g - b).toBeGreaterThan(15);
    expect(channelSum(normal!(FACE)) - channelSum(normal!(HOOD)), "a paler head").toBeGreaterThan(
      50,
    );
    for (const dark of [black!(HOOD), young!(HOOD)]) {
      expect(chroma(dark)).toBeLessThan(15);
      expect(channelSum(dark)).toBeLessThan(250);
    }
    // The bands stand out most in the young: ivory to pale yellow on black
    ascending([black, normal, young].map((paint) => contrast(paint!(CHEVRONS), paint!(HOOD))));
    const [buffRed, , buffBlue] = channels(normal!(CHEVRONS));
    expect(buffRed - buffBlue).toBeGreaterThan(50);
    const [red, green, blue] = channels(young!(CHEVRONS));
    expect(Math.min(red, green) - blue, "pale, but not white").toBeGreaterThan(25);
    expect(chroma(young!(CHEVRONS))).toBeLessThan(80);
    // The throat: orange in the black form only, in the young a deeper yellow than the bands
    const [plain, orange, pale] = [normal, black, young].map(
      (paint) => channels(paint!(THROAT))[1],
    );
    expect(orange).toBeLessThan(Math.min(plain!, pale!) - 20);
    expect(chroma(young!(THROAT))).toBeGreaterThan(chroma(young!(CHEVRONS)) + 50);
    // Three marks on the head, of the young only: the snout, behind the eye, and the back of the head
    for (const adult of [normal, black]) expect(adult!(MARKS)).toBe(adult!(FACE));
    expect(young!(MARKS)).toBe(young!(CHEVRONS));
    const [snout, cheek, nape] = STAND.strokes(MARKS, 0).map(boxOf);
    const { left, right } = eye(STAND, 0);
    ascending([nape!.right, cheek!.left, cheek!.right, left, right, snout!.left]);
    expect(snout!.right).toBeCloseTo(STAND.box(FACE, 0).right, 0);
  });

  it("FR-011: only adults nest: the juvenile's nest shows the normal adult, black stays black", () => {
    const nest = (morph: (typeof MORPHS)[number]) => {
      const paint = painter(setup({ morph, behavior: "build-nest" }).frame, 0);
      return [NECK, NECK_BANDS, FACE, MARKS, NECK_THROAT, PLATES].map((part) => paint(part));
    };
    expect(nest("juvenile")).toEqual(nest("normal"));
    expect(nest("black")).not.toEqual(nest("normal"));
  });

  it("FR-012: in mono an ink snake with paper bands on paper leaves with ink outlines", () => {
    const [stand, nest] = (["hood", "build-nest"] as const).map((behavior) =>
      painter(setup({ ...MONO, behavior }).frame, 0),
    );
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    const all = (paint: typeof stand, parts: string[], color: string) =>
      expect(parts.map((part) => paint!(part))).toEqual(parts.map(() => color));
    all(stand, [HOOD, THROAT, FACE, CHIN, LOOPS, TAIL], ink);
    all(stand, [CHEVRONS, BANDS, RINGS, MOUTH, IRIS, SEAM, NECK_SEAM], paper);
    all(nest, [NECK, FACE, COIL, HANGING_TAIL], ink);
    all(nest, [NECK_BANDS, COIL_BANDS, DRAWN, HEAP], paper);
    const mono = poseOf(setup({ ...MONO, behavior: "build-nest" }).frame);
    for (const part of [DRAWN, HEAP]) expect(paintOf(mono, part, "stroke", 0), part).toBe(ink);
    expect(strokeWidth(NEST, NEST.all(DRAWN)[0]!, 0)).toBeGreaterThan(1);
    // The turns are parted by a line of paper: over the bands, along the edge of the near turn
    const near = STAND.all(LOOPS)[1]!;
    const [edge, half] = [outline(STAND, near, 0), strokeWidth(STAND, near, 0) / 2];
    expect(strokeWidth(STAND, SEAM, 0)).toBeGreaterThan(1.2);
    expect(isOver(STAND.all(SEAM)[0]!, STAND.all(BANDS)[1]!)).toBe(true);
    for (const place of outline(STAND, SEAM, 0).slice(2, -4))
      expect(Math.abs(distanceTo(edge, place) - half)).toBeLessThan(1);
    // ... on both sides of the raised part, where it stands in front of the tail and the loop
    const line = painter(setup().frame)(SEAM);
    for (const t of always(STAND)) {
      expect(colorAt(STAND, [across(t, 64).right + 0.3, 64], t), `in front at ${t}`).toBe(line);
      for (const y of [62, 66])
        expect(colorAt(STAND, [across(t, y).left - 0.3, y], t), `behind at ${t}`).toBe(line);
    }
    // ... and in the nest on both sides of every turn and of the neck
    for (const of of [".rs-kc-n > .rs-kc-", "[class^=rs-kc-j] .rs-kc-"]) {
      expect(nest!(`${of}he`)).toBe(paper);
      NEST.all(`${of}l`).forEach((body, i) => {
        const under = NEST.all(`${of}he`)[i]!;
        expect(strokeWidth(NEST, under, 0) - strokeWidth(NEST, body, 0)).toBeGreaterThan(2);
        expect(isOver(body, under)).toBe(true);
      });
    }
  });

  it("FR-013: the mouth stays shut and the eye open", () => {
    for (const p of [STAND, NEST])
      for (const t of always(p)) {
        const jaw = maxBy(outline(p, CHIN, t), (at) => distance(at, p.point(HEAD, [0, 0], t)));
        expect(distanceTo(outline(p, FACE, t), jaw), `shut at ${t}`).toBeLessThan(0.5);
        const { width, height } = eye(p, t);
        expect(width / height, `open at ${t}`).toBeCloseTo(1, 1);
      }
  });
});
