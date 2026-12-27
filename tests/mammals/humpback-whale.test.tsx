import { describe, expect, it } from "vitest";
import { HUMPBACK_WHALE_INFO, HumpbackWhaleSpinner } from "../../src/mammals/humpback-whale";
import type { HumpbackWhaleMorph } from "../../src/mammals/humpback-whale";
import { describeSpinnerContract } from "../contract";
import { MONO, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  distance,
  isInside,
  isOver,
  moments,
  painter,
  poseOf,
  range,
  runs,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(HumpbackWhaleSpinner);
const [DIVE, BREACH] = [5.6, 4];
const MONO_PAGE = { variant: "mono", color: "#000000", secondaryColor: "#ffffff" } as const;
/** The drawn line of the water, wherever the whale is cut off. */
const WATER = poseOf(setup().frame).painted(".rs-hw-line", "rest") as Box;
const first = (times: number[]) => times[0] as number;
const last = (times: number[]) => times.at(-1) as number;
const y = (p: Point) => p[1];
const span = (points: Point[]) => spread(points.map(([x]) => x));
const nth = (pose: Pose, selector: string, i = 0) => pose.all(selector)[i] as Element;
/** The point of a drawn outline that is farthest to the right. */
const rightmost = (outline: Point[]) => outline.reduce((a, b) => (b[0] > a[0] ? b : a));

const BACK = ".rs-hw-back > path:last-child";
// From the moment the flukes are under water, before the back comes up
const TIMES = moments(DIVE).map((t) => t + 1.6);

function dive(props = {}) {
  const { frame } = setup(props);
  const pose = poseOf(frame);
  // The right half of the flukes: from the notch along the front edge to the tip and back along the trailing edge
  const blade = nth(pose, ".rs-hw-blade > .rs-hw-body", 1);
  const outline = strokesOf(blade)[0] as Point[];
  const [point, half] = [rightmost(outline), rightmost(outline)[0] / 2];
  const at = (p?: Point) => (t: Time) => y(pose.point(blade, p as Point, t));
  const out = (part: Element) => (t: Time) => (pose.painted(part, t)?.top ?? 99) < WATER.top - 1;
  const [tip, middle] = [at(point), at(outline[0])];
  const front = at(outline.find(([x]) => x > half));
  const trailing = at(outline.slice(outline.indexOf(point)).find(([x]) => x < half));
  // The bar stands in for the blade while the flukes are seen edge-on
  const [flat, edgeOn] = [out(blade), out(nth(pose, ".rs-hw-rim", 1))];
  const up = TIMES.filter((t) => flat(t) || edgeOn(t));
  return { frame, pose, blade, tip, middle, front, trailing, out, up };
}

function breach(props = {}) {
  const { frame } = setup({ ...props, behavior: "breach" });
  const pose = poseOf(frame);
  const [trunk, head] = [".rs-hw-whale > .rs-hw-body", ".rs-hw-head > .rs-hw-body:nth-child(2)"];
  const nose = rightmost(strokesOf(nth(pose, head))[0] as Point[]);
  const rear = Math.min(
    ...strokesOf(nth(pose, trunk))
      .flat()
      .map(([x]) => x),
  );
  const turn = (t: Time) => turnOf(pose.matrix(".rs-hw-whale", t));
  const snout = (t: Time) => pose.point(head, nose, t);
  const knobs = ".rs-hw-head > :first-child";
  return { frame, pose, trunk, head, knobs, nose, length: nose[0] - rear, turn, snout };
}

describe("Humpback whale", () => {
  describeSpinnerContract(HumpbackWhaleSpinner, HUMPBACK_WHALE_INFO, {
    spec: "091-humpback-whale",
    scientificName: "Megaptera novaeangliae",
    behaviors: { "fluke-dive": DIVE, breach: BREACH },
    morphs: ["black-and-white", "white-fluke", "black-fluke", "white"],
    primary: "body",
    secondary: "under",
    paper: ["under", "belly", "flip", "eye", "jaw"],
    paperOf: {
      "white-fluke": ["under", "root", "belly", "flip", "eye", "jaw"],
      "black-fluke": ["flip", "eye", "groove", "jaw"],
      white: ["under", "root", "belly", "flip", "eye", "jaw"],
    },
  });

  it("FR-001: nothing of the whale is painted under the drawn line of the water", () => {
    for (const [pose, cycle] of [
      [dive().pose, DIVE],
      [breach().pose, BREACH],
    ] as const)
      for (const shape of pose.all(".rs-hw-dive path, .rs-hw-leap path, .rs-hw-leap circle"))
        for (const t of moments(cycle, 0.2))
          expect(pose.painted(shape, t)?.bottom ?? 0).toBeLessThanOrEqual(WATER.bottom);
  });

  it("FR-002, SC-002: two equal, serrated halves with pointed tips and a notch, high on a stock that widens downward", () => {
    const { pose, blade } = dive();
    const [right, whole] = [pose.box(blade, "rest"), pose.box(".rs-hw-tail", "rest")];
    const left = pose.box(nth(pose, ".rs-hw-blade > .rs-hw-body"), "rest");
    expect(whole.width).toBeGreaterThan(70);
    expect(Math.abs(right.width + left.width - whole.width)).toBeLessThan(1.5);
    const uneven = [right.width - left.width, right.height - left.height].map(Math.abs);
    expect(Math.max(...uneven)).toBeLessThan(2);
    // The trailing edge from the tip down into the notch
    const outline = pose.strokes(blade, "rest")[0] as Point[];
    const tip = rightmost(outline);
    const edge = outline.slice(outline.indexOf(tip) + 1);
    const teeth = edge.filter((p, i) => y(p) < y(edge[i - 1] ?? p) && y(p) < y(edge[i + 1] ?? p));
    expect(teeth.length).toBeGreaterThan(5);
    expect(y(edge.at(-1) as Point)).toBeGreaterThan(Math.max(...teeth.map(y)) + 3);
    const [before, after] = [outline.slice(0, outline.indexOf(tip)).reverse(), edge].map(
      (side) => side.find((p) => distance(p, tip) > 4) as Point,
    ) as [Point, Point];
    expect(distance(before, after)).toBeLessThan(4);
    // A good part of the stock stands between them and the water
    const stock = pose.strokes(".rs-hw-tail > .rs-hw-body", "rest")[0] as Point[];
    expect(right.bottom).toBeLessThan(WATER.top - 20);
    const width = (height: number) => span(stock.filter((p) => Math.abs(y(p) - height) < 2.5));
    expect(width(WATER.top)).toBeGreaterThan(1.4 * width((right.bottom + WATER.top) / 2 - 5));
  });

  it("FR-003, FR-008: the back with the blow, a small upright fin on it, the flukes and the dive follow each other", () => {
    const { frame, pose, out, up } = dive();
    const above = (t: Time) => pose.box(BACK, t).top - pose.box(".rs-hw-fin", t).top;
    const jet = nth(pose, ".rs-hw-jet");
    const blow = TIMES.filter((t) => out(jet)(t) && pose.opacity(jet, t) > 0.2);
    const hump = TIMES.filter(out(nth(pose, BACK)));
    const fin = hump.filter((t) => above(t) > 1);
    const starts = [hump, blow, fin, up].map(first);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
    expect(first(blow) - first(hump)).toBeLessThan(0.3);
    for (const before of [blow, fin]) expect(last(before)).toBeLessThan(first(up));
    expect(runs(TIMES, (t) => up.includes(t)).map(({ is }) => is)).toEqual([false, true, false]);
    const high = Math.max(...fin.map(above));
    expect(high).toBeGreaterThan(3);
    expect(high).toBeLessThan(0.12 * pose.box(".rs-hw-tail", "rest").width);
    // Seen from behind it is a wedge on the midline
    const { x, width, height } = pose.box(".rs-hw-fin", 2.8);
    expect([Math.abs(x - 50) < 0.5, width < height]).toEqual([true, true]);
    expect(luminance(painter(frame, 2.8)(".rs-hw-fin", BACK))).toBeLessThan(0.2);
  });

  it("FR-004, FR-014: the dark side hangs, turns over edge-on, and the underside stands", () => {
    const { frame, pose, blade, tip, middle, front, trailing, up } = dive();
    const patterns = pose.all(".rs-hw-pat");
    const bar = nth(pose, ".rs-hw-rim", 1);
    const view = (t: number) => {
      const edgeOn = pose.opacity(bar, t);
      expect(edgeOn + pose.opacity(blade, t), `one view of the flukes at ${t}`).toBe(1);
      const shown = patterns.map((side) => pose.opacity(side, t)).join();
      return edgeOn ? "edge" : `${trailing(t) > front(t) ? "hangs" : "stands"} ${shown}`;
    };
    const views = runs(range(first(up), last(up), 0.01), view);
    expect(views.map(({ is }) => is)).toEqual(["hangs 0,0", "edge", "stands 1,1"]);
    const [dark, edge] = views as [(typeof views)[0], (typeof views)[0]];
    expect(dark.to - dark.from).toBeGreaterThan(0.6);
    expect(edge.to - edge.from).toBeLessThan(0.3);
    // The bar is painted, thin and as long as the flukes, and its tip takes over from theirs
    expect(painter(frame, edge.from)(".rs-hw-rim")).toBe(painter(frame, 0)(".rs-hw-core"));
    const { right, height } = pose.box(bar, edge.from);
    expect([Math.abs(right - pose.box(blade, 0).right) < 1, height < 6]).toEqual([true, true]);
    const end = (t: number) => y(rightmost(pose.strokes(bar, t)[0] as Point[]));
    for (const [t, blades] of [
      [edge.from, edge.from - 0.01],
      [edge.to, edge.to + 0.01],
    ] as const)
      expect(Math.abs(end(t) - tip(blades)), `${t}`).toBeLessThan(2);
    expect(tip(first(up) + 0.3)).toBeGreaterThan(middle(first(up) + 0.3) + 20);
    for (const t of ["rest", 0] as const) {
      expect([tip(t) < middle(t) - 15, trailing(t) < front(t) - 8]).toEqual([true, true]);
      expect(patterns.map((side) => pose.opacity(side, t))).toEqual([1, 1]);
    }
  });

  it("FR-005: water runs off the trailing edge while the flukes rise, and is gone when they stand", () => {
    const { frame, pose, blade } = dive();
    const strands = nth(pose, ".rs-hw-drip", 1);
    const outline = pose.strokes(blade, 3.8)[0] as Point[];
    const lines = pose.strokes(strands, 3.8);
    expect(painter(frame, 3.8)(".rs-hw-drip")).toBe(painter(frame, 2.4)(".rs-hw-jet"));
    expect(lines.length).toBeGreaterThan(5);
    for (const [start, end] of lines as [Point, Point][]) {
      const edge = outline.some((p) => distance(p, start) < 3);
      expect(edge || isInside(start, outline), `${start}`).toBe(true);
      expect(y(end)).toBeGreaterThan(WATER.y);
    }
    expect(isOver(blade, strands)).toBe(true);
    // The dashes fill the 50 units of a strand, with a longer gap behind them, and move down by as many
    const dashes = pose.value(strands, "stroke-dasharray", 0)?.split(" ").map(Number);
    expect(dashes?.at(-1)).toBeGreaterThan(50);
    const gone = (t: Time) => -Number(pose.value(strands, "stroke-dashoffset", t));
    expect(gone(3.8)).toBeLessThan(10);
    for (const t of range(4.2, 5, 0.1)) expect(gone(t + 0.1)).toBeGreaterThan(gone(t));
    for (const t of ["rest", 5.3, 0, 0.8, 1.4] as const) expect(gone(t)).toBe(50);
  });

  it("FR-006: the flukes sink straight down, the tips last, with a small splash at each, over before the blow", () => {
    const { pose, tip, middle } = dive();
    const times = range(0, 1.45, 0.05);
    for (const t of times) {
      const m = pose.own(".rs-hw-tail", t);
      expect(Math.abs(m[4] - 50) + Math.abs(turnOf(m))).toBeLessThan(3);
      expect(tip(t + 0.05)).toBeGreaterThan(tip(t));
    }
    const gone = (at: (t: Time) => number) => first(times.filter((t) => at(t) > WATER.y));
    expect(gone(tip)).toBeGreaterThan(gone(middle) + 0.15);
    const splashes = pose.all(".rs-hw-dive .rs-hw-foam");
    const xs = (t: number) => splashes.map((splash) => pose.painted(splash, t)?.x);
    expect(xs(1.5).map((x) => Math.round(x as number))).toEqual([18, 82]);
    for (const t of [1, 2]) expect(xs(t)).toEqual([undefined, undefined]);
  });

  it("FR-007, FR-014: one bushy blow, wider at the top, from the place where the back comes up", () => {
    for (const look of [{}, MONO_PAGE]) {
      const { frame, pose } = dive(look);
      const [cloud, back] = [pose.painted(".rs-hw-jet", 2.4) as Box, pose.box(BACK, 2.4)];
      expect(Math.abs(cloud.x - back.x)).toBeLessThan(2);
      expect(cloud.bottom).toBeGreaterThan(back.top);
      expect(cloud.height).toBeGreaterThan((2 / 3) * pose.box(".rs-hw-tail", "rest").width);
      expect(painter(frame, 2.4)(".rs-hw-jet")).toMatch(look === MONO_PAGE ? /^#0{6}$/ : /^#a/);
      // Every line of drops begins at the blowhole; they lean apart to both sides and to different heights
      const drops = pose.strokes(".rs-hw-jet", 2.4);
      expect(drops.length).toBeGreaterThan(5);
      expect(span(drops.map((line) => line[0] as Point))).toBeLessThan(4);
      const ends = drops.map((line) => line.at(-1) as Point);
      expect(span(ends)).toBeGreaterThan(0.7 * cloud.height);
      expect(new Set(ends.map((p) => Math.round(y(p)))).size).toBe(ends.length);
      // Around them mist that is thicker below, in color alone
      const mist = pose.all(".rs-hw-haze");
      const shown = mist.map((part) => pose.opacity(part, 2.4) > 0.2);
      expect(shown).toEqual(mist.map(() => look !== MONO_PAGE));
      const [high, low] = mist.map((part) => pose.box(part, 2.4).top) as [number, number];
      expect(low).toBeGreaterThan(high + 5);
    }
  });

  it("FR-009: it leaps head first and steeply, more than half out, and falls on its back, the head ahead and under first", () => {
    const { pose, trunk, head, nose, length, turn, snout } = breach();
    const out = (part: string, t: number) => (pose.painted(part, t)?.top ?? 99) < WATER.top - 1;
    const rise = moments(BREACH).filter((t) => t > 2 && y(snout(t)) < WATER.top);
    expect(rise.length * 0.05).toBeGreaterThan(1.2);
    for (const t of rise) {
      expect(Math.abs(turn(t) + 75)).toBeLessThan(20);
      expect(y(snout(t))).toBeLessThan(pose.box(".rs-hw-eye", t).top);
    }
    // At the top more than half of the length that is drawn is out
    const half: Point = [nose[0] - length / 2, 0];
    for (const t of ["rest", 0] as const)
      expect(y(pose.point(".rs-hw-whale", half, t))).toBeLessThan(WATER.top - 3);
    expect(y(snout(0))).toBeLessThan(25);
    for (const t of range(0, 1.4, 0.1)) expect(turn(t + 0.1)).toBeGreaterThan(turn(t));
    const [belly, flank] = [".rs-hw-whale > .rs-hw-belly", trunk].map((part) => pose.box(part, 1));
    expect((belly as Box).y).toBeLessThan((flank as Box).y - 2);
    // The body bends at the shoulder, toward the back
    const bend = (t: Time) => turnOf(pose.own(".rs-hw-head", t));
    expect([bend(1) > 10, bend(0) < 6, bend(2.6) < 2]).toEqual([true, true, true]);
    const [touch, gone] = [
      (t: number) => y(snout(t)) > WATER.top,
      (t: number) => !out(trunk, t),
    ].map((under) => first(range(0.8, 1.6, 0.02).filter(under))) as [number, number];
    expect(gone).toBeGreaterThan(touch + 0.2);
    expect(turn(gone), "the head end has become the lower one").toBeGreaterThan(0);
    // The splash is where the head went in, not before it, and higher than the whale then is
    const [foam, spray] = [".rs-hw-leap .rs-hw-foam", ".rs-hw-leap .rs-hw-spray > .rs-hw-blob"];
    expect(pose.painted(foam, touch - 0.12)).toBeUndefined();
    for (const part of [foam, spray]) {
      const splash = pose.painted(part, 1.4) as Box;
      expect(splash.height).toBeGreaterThan(12);
      expect(Math.abs(splash.x - pose.box(head, touch).x)).toBeLessThan(12);
    }
  });

  it("FR-010: a long white flipper with knobs in front on each side, joined behind the head, comes out spread", () => {
    const { frame, pose, trunk, head, length } = breach();
    const [far, near] = pose.all(".rs-hw-arm") as [Element, Element];
    expect([isOver(near, nth(pose, head)), isOver(nth(pose, trunk), far)]).toEqual([true, true]);
    // It is drawn straight off the body, at 90 degrees; at 0 it would lie along it toward the tail
    const angle = (arm: Element, t: Time) => 90 + turnOf(pose.own(arm, t));
    for (const arm of [far, near]) {
      const flipper = arm.firstElementChild as Element;
      const outline = strokesOf(flipper)[0] as Point[];
      const end = outline.reduce((a, b) => (y(b) < y(a) ? b : a));
      expect(-y(end)).toBeGreaterThan(length / 3);
      // The knobs are on the edge toward the snout
      expect(pose.matrix(arm, "rest", ".rs-hw-whale")[0]).toBeGreaterThan(0.8);
      const front = outline.filter((p) => p[0] > 1 && y(p) < -4).map((p) => p[0]);
      const knobs = front.filter((x, i) => x > (front[i - 1] ?? x) && x >= (front[i + 1] ?? x));
      expect(knobs.length).toBeGreaterThan(3);
      const joint = (t: Time) => pose.point(arm, [0, 0], t);
      for (const t of ["rest", 0] as const) {
        const reach = pose.point(flipper, end, t)[0] - joint(t)[0];
        expect(arm === far ? reach : -reach).toBeGreaterThan(10);
      }
      // From before it leaves the water until the whale falls
      for (const t of ["rest", ...range(2.4, 4.6, 0.1)] as const)
        expect(angle(arm, t), `${t}`).toBeGreaterThan(50);
      for (const t of moments(BREACH, 0.2)) {
        const body = [trunk, head].map((part) => pose.strokes(part, t)[0] as Point[]);
        expect(body.filter((shape) => isInside(joint(t), shape)).length, `${t}`).toBeGreaterThan(0);
        expect(distance(joint(t), pose.point(".rs-hw-whale", [34, 0], t))).toBeLessThan(7);
      }
      // It is seen, and its edge parts it from the belly and from a white page
      expect(pose.opacity(flipper, 0)).toBe(1);
      const paints = ["fill", "stroke"].map((of) => pose.value(flipper, of, 0) as string);
      expect(contrast(...(paints as [string, string]))).toBeGreaterThan(3);
    }
    const apart = moments(BREACH).map((t) => Math.abs(angle(far, t) - angle(near, t)));
    expect(Math.max(...apart), "the two do not move as one").toBeGreaterThan(5);
    expect(luminance(painter(frame, 0)(".rs-hw-flip"))).toBeGreaterThan(0.8);
  });

  it("FR-011: knobs on both jaws, and grooves from the chin along the throat and the belly, in color and in mono", () => {
    for (const look of [{}, MONO_PAGE, { ...MONO_PAGE, morph: "black-fluke" }]) {
      const { frame, pose, head, knobs, nose } = breach(look);
      const paint = painter(frame, 0);
      const [lips, chin] = [0, 1].map((i) => strokesOf(nth(pose, ".rs-hw-jaw", i)));
      const mouth = lips?.[0] as Point[];
      const near = (x: number) => (a: Point, b: Point) =>
        Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a;
      // How far from the mouth; the belly is on the side of the smaller y
      const [upper, lower] = [strokesOf(nth(pose, knobs)), chin as Point[][]].map((lines) =>
        lines.map(([p]) => y(p as Point) - y(mouth.reduce(near((p as Point)[0])))),
      ) as [number[], number[]];
      expect([upper.length > 2, Math.min(...upper) > 2]).toEqual([true, true]);
      expect([lower.length > 2, Math.max(...lower) < 0]).toEqual([true, true]);
      expect(paint(knobs)).toBe(paint(head));
      for (const mark of [".rs-hw-jaw:not(.rs-hw-chin)", ".rs-hw-chin"])
        expect(contrast(paint(mark), paint(head))).toBeGreaterThan(2);
      // The lines of the throat end at the shoulder, where those of the belly go on
      const [throat, belly] = [".rs-hw-head", ".rs-hw-whale"].map((group) => {
        const skin = strokesOf(nth(pose, `${group} > .rs-hw-belly`))[0] as Point[];
        const lines = strokesOf(nth(pose, `${group} > .rs-hw-groove`));
        expect(lines.length).toBeGreaterThan(2);
        expect(lines.flat().every((p) => isInside(p, skin))).toBe(true);
        return lines;
      }) as [Point[][], Point[][]];
      for (const [i, line] of throat.entries())
        expect(distance(line.at(-1) as Point, belly[i]?.[0] as Point)).toBeLessThan(1.5);
      expect(nose[0] - rightmost(throat.flat())[0]).toBeLessThan(12);
      expect(span(belly.flat())).toBeGreaterThan(45);
      const [skin, groove] = [".rs-hw-belly", ".rs-hw-groove:not(.rs-hw-jaw)"];
      expect(contrast(paint(groove), paint(skin))).toBeGreaterThan(1.8);
    }
  });

  it("FR-012: white outside a dark middle, all white or dark below; dark above, but pale in white", () => {
    const tone = (color: string) =>
      luminance(color) < 0.2 ? "dark" : luminance(color) > 0.8 && chroma(color) < 12 ? "pale" : "";
    const tones = (morph: HumpbackWhaleMorph) => {
      const tail = painter(setup({ morph }).frame, 0);
      const side = painter(setup({ morph, behavior: "breach" }).frame, 0);
      const above = tail(".rs-hw-blade > .rs-hw-body", ".rs-hw-tail > .rs-hw-body");
      const below = [".rs-hw-root", ".rs-hw-under"].map((part) => tail(part));
      const rest = [".rs-hw-belly", ".rs-hw-flip", ".rs-hw-eye"].map((part) => side(part));
      return [above, ...below, ...rest].map(tone).join(" ");
    };
    expect(tones("black-and-white")).toBe("dark dark pale pale pale dark");
    expect(tones("white-fluke")).toBe("dark pale pale pale pale dark");
    expect(tones("black-fluke")).toBe("dark dark dark dark pale dark");
    expect(tones("white")).toBe("pale pale pale pale pale dark");
    const pose = poseOf(setup({ morph: "white" }).frame);
    const outer = pose.box(nth(pose, ".rs-hw-under", 1), 0);
    expect([outer.left > 60, outer.right > 88]).toEqual([true, true]);
    expect(pose.box(nth(pose, ".rs-hw-root", 1), 0).left).toBeLessThan(56);
    const edge = pose.value(".rs-hw-tail > .rs-hw-body", "stroke", 0) as string;
    expect(contrast(edge, "#ffffff")).toBeGreaterThan(3);
  });

  it("FR-013: the sea is a surface in color; in mono only thin lines, one of which always closes the cut body", () => {
    for (const behavior of ["fluke-dive", "breach"] as const) {
      expect(painter(setup({ behavior }).frame, 0)(".rs-hw-sea")).toMatch(/^#6/);
      const { frame } = setup({ ...MONO, behavior });
      const pose = poseOf(frame);
      const lines = pose.all(".rs-hw-ring, .rs-hw-line");
      expect(painter(frame, 1.6)(".rs-hw-ring", ".rs-hw-line")).toBe(MONO.color);
      expect(lines.every((line) => pose.value(line, "fill", 0) === "none")).toBe(true);
      const widths = moments(DIVE, 0.2).flatMap((t) =>
        lines
          .filter((line) => pose.seen(line, "stroke", t))
          .map((line) => strokeWidth(pose, line, t)),
      );
      expect(Math.max(...widths)).toBeLessThan(2);
      for (const t of ["rest", ...moments(DIVE, 0.2)] as const) {
        for (const sea of pose.all(".rs-hw-sea")) expect(pose.opacity(sea, t)).toBe(0);
        expect(painter(frame, t)(".rs-hw-line")).toBe(MONO.color);
        const line = pose.painted(".rs-hw-line", t) as Box;
        for (const part of pose.all(".rs-hw-body, .rs-hw-flip")) {
          const outline = pose.opacity(part, t) > 0 ? pose.strokes(part, t).flat() : [];
          const cut = outline.filter((p) => Math.abs(y(p) - line.y) < 1).map(([x]) => x);
          expect(cut.every((x) => x > line.left && x < line.right)).toBe(true);
        }
      }
    }
  });
});
