import { describe, expect, it } from "vitest";
import {
  CHICKEN_INFO,
  type ChickenBehavior,
  type ChickenMorph,
  ChickenSpinner,
} from "../../src/birds/chicken";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Target,
  type Time,
  distance,
  expectPlanted,
  isInside,
  moments,
  paintOf,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(ChickenSpinner);
const CYCLES = { scratch: 4.8, crow: 4 } as const;
const BEHAVIORS = Object.keys(CYCLES) as ChickenBehavior[];
const MORPHS: ChickenMorph[] = ["white", "brown", "black"];
const pose = (behavior: ChickenBehavior, morph?: ChickenMorph): Pose =>
  poseOf(setup({ behavior, morph }).frame);

const FEET = [".rs-cn-near .rs-cn-toe", ".rs-cn-far .rs-cn-toe"] as const;
/** The second of two copies: the first is the rim. */
const TAIL = "svg > g > .rs-cn-trunk path.rs-cn-tail";
const NECK = "svg > g > .rs-cn-trunk path.rs-cn-hackle.rs-cn-nape";
const TRUNK = "svg > g > .rs-cn-trunk > path.rs-cn-body";
const COMB = ".rs-cn-crest";
const WATTLE = ".rs-cn-wattle .rs-cn-comb";
const FACE = ".rs-cn-face";
const FRINGE = ".rs-cn-line.rs-cn-nape";
const UPPER = ".rs-cn-up .rs-cn-bill";
const LOWER = ".rs-cn-low .rs-cn-bill";
const GRAINS = [".rs-cn-g1", ".rs-cn-g2"] as const;

const ankle = (p: Pose, foot: string, t: Time): Point => p.point(foot, [50, 93.5], t);
const billTip = (p: Pose, t: Time): Point => p.strokes(UPPER, t)[0]?.[16] as Point;
/** The angle between the halves of the bill. */
const gape = (p: Pose, t: Time) => turnOf(p.own(".rs-cn-low", t)) - turnOf(p.own(".rs-cn-up", t));
/** Painted, opaque and at least `size` across. */
const expectSeen = (p: Pose, parts: string[], t: Time = "rest", size = 1) => {
  for (const part of parts.flatMap((selector) => p.all(selector))) {
    const box = p.painted(part, t);
    const name = `${part.getAttribute("class")} at ${t}`;
    expect(Math.max(box?.width ?? 0, box?.height ?? 0), name).toBeGreaterThan(size);
    expect(p.opacity(part, t), name).toBe(1);
  }
};
const widthOf = (p: Pose, line: Target) =>
  Number.parseFloat(p.value(line, "stroke-width", 0) ?? "0");
/** A strong red, orange or yellow, by its share of green. */
const expectHue = (color: string, hue: "red" | "orange" | "yellow") => {
  const [r, g, b] = channels(color);
  const [least, most] = { red: [0, 0.3], orange: [0.5, 0.7], yellow: [0.67, 0.8] }[hue] as Point;
  const green = g >= least * r && g < most * r;
  expect(r > 190 && b < 0.35 * r && green, `${color} is ${hue}`).toBe(true);
};
/** The points of an outline that stick out or cut in: lower or higher than those on both sides. */
const extremes = (line: Point[], sign: 1 | -1) =>
  line.filter(([, y], i) => {
    const [a, b] = [line[i - 1], line[i + 1]];
    return a && b && sign * y > sign * a[1] && sign * y > sign * b[1];
  });
/** When a foot moves, one run for each stroke. */
const strokesOfFoot = (p: Pose, foot: string) =>
  runs(
    moments(4.8, 0.01),
    (t) => distance(ankle(p, foot, t), ankle(p, foot, t + 0.01)) > 0.02,
  ).filter((run) => run.is);

describe("Chicken", () => {
  describeSpinnerContract(ChickenSpinner, CHICKEN_INFO, {
    spec: "088-chicken",
    scientificName: "Gallus domesticus",
    behaviors: { scratch: 4.8, crow: 4 },
    morphs: ["white", "brown", "black"],
    primary: "body",
    secondary: "comb",
    paper: ["line", "eye", "glint", "mouth", "fold", "crease"],
  });

  it("FR-001: from the side, facing right, on the ground, over more than three quarters of the frame", () => {
    const p = pose("scratch");
    expect(p.box(UPPER, "rest").right - p.box(TAIL, "rest").left).toBeGreaterThan(75);
    const ground = p.painted(".rs-cn-ground", "rest");
    expect(ground!.width).toBeGreaterThan(80);
    expect(ground!.height).toBeGreaterThan(1);
    for (const foot of FEET)
      expect(Math.abs(ground!.y - p.box(foot, "rest").bottom - 1.5)).toBeLessThan(1.5);
  });

  it("FR-002: a comb that is one blade with five points, from the bill to behind the crown", () => {
    const p = pose("scratch");
    const [outline = []] = p.strokes(COMB, "rest");
    const [comb, face] = [p.box(COMB, "rest"), p.box(FACE, "rest")];
    expect(extremes(outline, -1)).toHaveLength(5);
    const notches = extremes(outline, 1).filter(([, y]) => y < face.top);
    expect(notches).toHaveLength(4);
    for (const [, y] of notches) expect(face.top - y).toBeGreaterThan(0.4 * (face.top - comb.top));
    expect(comb.left).toBeLessThan(face.left - 8);
    expect(comb.right).toBeGreaterThan(p.box(UPPER, "rest").left);
  });

  it("FR-002: a red face and wattle, a white earlobe, an orange eye, a short yellow bill bent down", () => {
    const parts = [COMB, WATTLE, FACE, ".rs-cn-lobe", ".rs-cn-eye", UPPER, LOWER];
    for (const morph of MORPHS) {
      const p = pose("scratch", morph);
      expectSeen(p, [...parts, ".rs-cn-pupil"], "rest", 3);
      for (const red of parts.slice(0, 3)) expectHue(paintOf(p, red), "red");
      expect(luminance(paintOf(p, ".rs-cn-lobe"))).toBeGreaterThan(0.9);
      expectHue(paintOf(p, ".rs-cn-eye"), "orange");
      expectHue(paintOf(p, UPPER), "yellow");
    }
    const p = pose("scratch");
    const [face, bill, wattle] = [FACE, UPPER, WATTLE].map((part) => p.box(part, "rest"));
    const [outline = []] = p.strokes(FACE, "rest");
    for (const part of [".rs-cn-lobe", ".rs-cn-eye"]) {
      const { x, y } = p.box(part, "rest");
      expect(isInside([x, y], outline), part).toBe(true);
    }
    expect(bill!.width).toBeLessThan(face!.width);
    expect(billTip(p, "rest")[1]).toBeCloseTo(bill!.bottom, 1);
    expect(wattle!.bottom).toBeGreaterThan(p.box(LOWER, "rest").bottom + 5);
    expect(Math.abs(wattle!.right - bill!.left)).toBeLessThan(3);
  });

  it("FR-003: a tail of three arching feathers above the back, and points at the end of the hackle", () => {
    const p = pose("scratch");
    expectSeen(p, [TAIL, NECK], "rest", 30);
    const [tail = []] = p.strokes(TAIL, "rest");
    expect(p.box(TAIL, "rest").top).toBeLessThan(p.point(TRUNK, [40, 47], "rest")[1] - 25);
    // The tips hang: each is lower than the outline on both sides of it
    expect(extremes(tail, 1).filter(([x]) => x < 20)).toHaveLength(3);
    const [hackle = []] = strokesOf(p.all(NECK)[0]);
    expect(extremes(hackle, 1).filter(([, y]) => y > 53).length).toBeGreaterThanOrEqual(4);
    for (const end of strokesOf(p.all(FRINGE)[0])[0] ?? []) expect(hackle).toContainEqual(end);
  });

  it("FR-004: yellow legs, the far one darker, bent backward at the heel, three toes forward and one back", () => {
    const p = pose("scratch");
    const near = paintOf(p, ".rs-cn-near .rs-cn-shank", "stroke");
    const far = paintOf(p, ".rs-cn-far .rs-cn-shank", "stroke");
    for (const color of [near, far]) expectHue(color, "yellow");
    expect(luminance(far)).toBeLessThan(0.7 * luminance(near));
    expectSeen(p, [".rs-cn-shank", ".rs-cn-drum"], "rest", 8);
    for (const foot of FEET) {
      const [x] = ankle(p, foot, "rest");
      const toes = p.strokes(foot, "rest").map((toe) => (toe.at(-1) as Point)[0] > x);
      expect(toes.sort()).toEqual([false, true, true, true]);
    }
    for (const side of [".rs-cn-near", ".rs-cn-far"])
      for (const t of ["rest" as const, ...moments(4.8)]) {
        const hip = p.point(`${side} .rs-cn-drum`, [53, 62], t);
        const heel = p.point(`${side} .rs-cn-drum`, [44.5, 78.5], t);
        const foot = ankle(p, `${side} .rs-cn-toe`, t);
        const bend =
          (heel[0] - hip[0]) * (foot[1] - heel[1]) - (heel[1] - hip[1]) * (foot[0] - heel[0]);
        expect(bend, `${side} at ${t}`).toBeLessThan(0);
        // The shank stays on the drumstick
        const joint = p.point(`${side} .rs-cn-shin path:not(.rs-cn-toe)`, [44.5, 78.5], t);
        expect(distance(joint, heel)).toBeLessThan(0.01);
      }
  });

  it("FR-005: the feet take turns, twice each: forward through the air, backward along the ground", () => {
    const p = pose("scratch");
    const [near = [], far = []] = FEET.map((foot) => strokesOfFoot(p, foot));
    const order = [near[0], far[0], near[1], far[1]].map((stroke) => stroke!.from);
    expect([near, far].map((all) => all.length)).toEqual([2, 2]);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    for (const [i, foot] of FEET.entries()) {
      const home = ankle(p, foot, 0);
      for (const { from, to } of [near, far][i] ?? []) {
        const path = range(from, to, 0.01).map((t) => ankle(p, foot, t));
        const xs = path.map(([x]) => x);
        const [front, rear] = [Math.max(...xs), Math.min(...xs)].map((x) => xs.indexOf(x));
        expect(front).toBeLessThan(rear as number);
        expect(xs[front as number]).toBeGreaterThan(home[0] + 12);
        expect(xs[rear as number]).toBeLessThan(home[0] - 10);
        expect(Math.min(...path.slice(0, front).map(([, y]) => y))).toBeLessThan(home[1] - 8);
        // Along the ground from in front of its place to behind it
        const drag = path.slice(front, rear).filter(([x]) => x > home[0] - 4);
        expect(drag.length).toBeGreaterThan(8);
        for (const [, y] of drag) expect(Math.abs(y - home[1])).toBeLessThan(1);
        // The other foot carries the bird
        const other = (t: number) => ankle(p, FEET[1 - i] as string, t);
        expectPlanted(other, () => 0, { from: from + 0.01, to: to - 0.01, slack: 0.1 });
      }
    }
  });

  it("FR-005: earth flies up and backward behind every stroke, and none before the first", () => {
    const p = pose("scratch");
    const earth = (t: Time) => p.box(".rs-cn-clod", t);
    const flights = runs(moments(4.8, 0.01), (t) => earth(t).width > 0.5).filter((run) => run.is);
    const starts = FEET.flatMap((foot) => strokesOfFoot(p, foot).map((stroke) => stroke.from));
    starts.sort((a, b) => a - b);
    expect(flights).toHaveLength(4);
    for (const [i, { from, to }] of flights.entries()) {
      expect(from).toBeGreaterThan((starts[i] as number) + 0.2);
      expect(earth(to).x).toBeLessThan(earth(from).x - 20);
      expect(earth((from + to) / 2).y).toBeLessThan(earth(from).y - 8);
      expectSeen(p, [".rs-cn-clod"], (from + to) / 2, 8);
    }
    expect(earth("rest").width).toBe(0);
  });

  it("FR-006: it pecks twice with an opening bill at two grains, and each is gone when the bill is there", () => {
    const p = pose("scratch");
    const last = Math.max(...strokesOfFoot(p, FEET[1]).map((stroke) => stroke.to));
    const [first = 0, second = 0] = GRAINS.map((grain) => {
      const lying = runs(moments(4.8, 0.01), (t) => p.opacity(grain, t) === 1);
      expect(lying.map((run) => run.is)).toEqual([false, true, false]);
      const { from, to } = lying[1]!;
      expectSeen(p, [grain], from, 2.5);
      // Uncovered by the last stroke, under the toes
      const [toes, { x, y }] = [p.box(FEET[1], from), p.box(grain, from)];
      expect(x).toBeLessThan(toes.right + 1);
      expect(x).toBeGreaterThan(toes.left);
      expect(distance(billTip(p, to), [x, y])).toBeLessThan(2.5);
      expect(to).toBeGreaterThan(last);
      expect(gape(p, to - 0.08)).toBeGreaterThan(10);
      expect(p.opacity(grain, "rest")).toBe(0);
      expect(turnOf(p.matrix(TRUNK, to))).toBeGreaterThan(25);
      expect(turnOf(p.matrix(".rs-cn-head", to))).toBeGreaterThan(60);
      return to;
    });
    expect(second).toBeGreaterThan(first + 0.2);
    const between = Math.min(...range(first, second, 0.02).map((t) => billTip(p, t)[1]));
    expect(between).toBeLessThan(billTip(p, first)[1] - 6);
  });

  it("FR-007: it dips forward and down, stretches the neck and calls with a raised bill, three times", () => {
    const p = pose("crow");
    const times = moments(4, 0.02);
    const calls = runs(times, (t) => gape(p, t) > 25).filter((run) => run.is);
    const lengths = calls.map(({ from, to }) => to - from);
    expect(calls).toHaveLength(3);
    expect(lengths[2]).toBeGreaterThan(3 * Math.max(lengths[0]!, lengths[1]!));
    const { from, to } = calls[2]!;
    for (const t of range(from + 0.2, to - 0.1, 0.05)) {
      expect(gape(p, t)).toBeGreaterThan(40);
      expect(turnOf(p.own(".rs-cn-up", t))).toBeLessThan(-10);
      expect(turnOf(p.own(".rs-cn-low", t))).toBeGreaterThan(20);
      expect(p.own(NECK, t)[3]).toBeGreaterThan(1.15);
      expect(turnOf(p.matrix(".rs-cn-head", t))).toBeLessThan(-25);
    }
    const eye = (t: Time) => p.box(".rs-cn-pupil", t);
    expect(eye(0.58).x).toBeGreaterThan(eye("rest").x + 5);
    expect(eye(0.58).y).toBeGreaterThan(eye("rest").y + 8);
    for (const t of [from + 0.1, to]) expect(eye(t).y).toBeLessThan(eye("rest").y - 2);
    expect(eye(to).x).toBeGreaterThan(eye(from).x + 10);
    for (const t of ["rest" as const, 0, 0.5, 3.5]) expect(gape(p, t)).toBe(0);
    for (const foot of FEET)
      for (const t of times) expect(distance(ankle(p, foot, t), ankle(p, foot, 0))).toBe(0);
  });

  it("FR-002, FR-003, FR-008: in every pose the wattle hangs, the hackle lies flat, and the wings stay folded", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of moments(CYCLES[behavior])) {
        const at = `${behavior} at ${t}`;
        const [root, tip] = [31.5, 43.6].map((y) => p.point(WATTLE, [71.6, y], t));
        const angle = (Math.atan2(tip![0] - root![0], tip![1] - root![1]) * 180) / Math.PI;
        expect(Math.abs(angle), at).toBeLessThan(30);
        const [trunk = []] = p.strokes(TRUNK, t);
        for (const point of p.strokes(FRINGE, t)[0] ?? [])
          expect(isInside(point, trunk), at).toBe(true);
        expect(p.own(".rs-cn-wing", t)).toEqual([1, 0, 0, 1, 0, 0]);
        // The head stays on the neck
        const [neck, head] = [NECK, FACE].map((part) => p.point(part, [67, 26], t));
        expect(distance(neck!, head!), at).toBeLessThan(0.7);
      }
    }
  });

  it("FR-009: white, the brown of the wild ancestor, and black, held by a rim on light and on dark pages", () => {
    const colors = (morph: ChickenMorph) =>
      [TRUNK, NECK, ".rs-cn-wing", TAIL].map((part) => paintOf(pose("scratch", morph), part));
    for (const color of [...colors("white"), ...colors("black")])
      expect(chroma(color)).toBeLessThan(40);
    expect(Math.min(...colors("white").map(luminance))).toBeGreaterThan(0.75);
    expect(Math.max(...colors("black").map(luminance))).toBeLessThan(0.1);
    const [breast = "", hackle = "", wing = "", tail = ""] = colors("brown");
    expect(luminance(breast)).toBeLessThan(0.06);
    expectHue(hackle, "orange");
    const [wr, wg, wb] = channels(wing);
    expect(wr > 2 * wg && wg > wb).toBe(true);
    const [tr, tg, tb] = channels(tail);
    expect(tg > tr + 30 && tg >= tb).toBe(true);
    for (const morph of MORPHS) {
      const p = pose("scratch", morph);
      const rims = [...p.all(".rs-cn-rim path"), ...p.all(".rs-cn-drum")];
      expect(rims).toHaveLength(5);
      for (const rim of rims) expect(widthOf(p, rim)).toBeGreaterThan(0.8);
      for (const part of [".rs-cn-rim path", ".rs-cn-drum"])
        for (const page of ["#ffffff", "#0d1117"])
          expect(contrast(paintOf(p, part, "stroke"), page)).toBeGreaterThan(2.5);
    }
  });

  it("FR-010: in mono comb, bill, wattle and hackle are parted from the bird, also when it pecks and calls", () => {
    for (const [behavior, times] of [
      ["scratch", ["rest", 0.8, 3.12, 3.36, 3.56]],
      ["crow", ["rest", 0.58, 1.02, 2, 2.9]],
    ] as [ChickenBehavior, Time[]][]) {
      const p = poseOf(setup({ behavior, variant: "mono", secondaryColor: "#fefefe" }).frame);
      for (const line of [".rs-cn-fold", ".rs-cn-line"]) {
        expect(paintOf(p, line, "stroke")).toBe("#fefefe");
        for (const part of p.all(line)) expect(widthOf(p, part)).toBeGreaterThan(1);
      }
      expect(paintOf(p, ".rs-cn-mouth")).toBe("#fefefe");
      for (const t of times) {
        expectSeen(p, [".rs-cn-fold", ".rs-cn-line"], t, 4);
        // Each line runs along the edge of its part
        for (const [line, part] of [
          [".rs-cn-head > .rs-cn-fold", FACE],
          [".rs-cn-up .rs-cn-fold", UPPER],
          [".rs-cn-low .rs-cn-fold", LOWER],
          [".rs-cn-wattle .rs-cn-fold", WATTLE],
        ] as const)
          for (const point of p.strokes(line, t)[0] ?? []) {
            const gaps = p.strokes(part, t)[0]?.map((edge) => distance(edge, point)) ?? [];
            expect(Math.min(...gaps), `${line} at ${t}`).toBeLessThan(5);
          }
      }
    }
  });
});
