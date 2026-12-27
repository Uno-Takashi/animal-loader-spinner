import { describe, expect, it } from "vitest";
import {
  MALLARD_INFO,
  type MallardBehavior,
  type MallardMorph,
  MallardSpinner,
} from "../../src/birds/mallard";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, contrast, spinnerSetup } from "../helpers";
import * as P from "../pose";
import { type Point, type Pose, type Time, distance, moments, paintOf, range } from "../pose";

const setup = spinnerSetup(MallardSpinner);
const pose = (behavior: MallardBehavior, morph: MallardMorph = "drake", mono?: boolean): Pose =>
  P.poseOf(setup({ behavior, morph, ...(mono && MONO) }).frame);

/** The parts of the duck, and the color of each in the drake, the female and the white one; none: it is not there. */
const PARTS = {
  trunk: [".rs-md-bo", "gray", "brown", "white"],
  rump: [".rs-md-ru", "black", "brown", "white"],
  tail: [".rs-md-t > .rs-md-ta", "white", "any", "white"],
  band: [".rs-md-ba", "white", "none", "none"],
  curl: [".rs-md-cu", "black", "none", "white"],
  wing: [".rs-md-wi", "any", "brown", "white"],
  patch: [".rs-md-sp", "blue", "blue", "any"],
  breast: [".rs-md-n > .rs-md-br", "brown", "brown", "white"],
  neck: [".rs-md-n2 > .rs-md-he", "green", "brown", "white"],
  ring: [".rs-md-ri", "white", "none", "none"],
  head: [".rs-md-h > .rs-md-he", "green", "brown", "white"],
  eye: [".rs-md-dk", "black", "black", "black"],
  bill: [".rs-md-bi", "yellow", "orange", "orange"],
  saddle: [".rs-md-sa", "yellow", "brown", "orange"],
  lines: [".rs-md-st", "none", "brown", "none"],
  mottles: [".rs-md-mk.rs-md-mo", "none", "brown", "none"],
  foot: [".rs-md-q > .rs-md-l1 > .rs-md-l2", "orange", "orange", "orange"],
  farFoot: [".rs-md-fa .rs-md-l2", "orange", "orange", "orange"],
} as const;
type Part = keyof typeof PARTS;
const MORPHS = ["drake", "female", "white"] as const;
const FEET = ["foot", "farFoot"] as const;
const SURFACE = ".rs-md-d > .rs-md-fo";
const WATER = 48;
/** The three drawings of the duck: in its colors above the water, its rim, and paler below the water. */
const up = (part: Part) => `.rs-md-up ${PARTS[part][0]}`;
const rim = (part: Part) => `.rs-md-rim ${PARTS[part][0]}`;
const below = (part: Part) => `.rs-md-under ${PARTS[part][0]}`;

const box = (p: Pose, part: Part, t: Time) => p.box(up(part), t);
const points = (p: Pose, part: Part, t: Time) => p.strokes(up(part), t).flat();
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
const expectBetween = (value: number, least: number, greatest: number, what?: string) => {
  expect(value, what).toBeGreaterThan(least);
  expect(value, what).toBeLessThan(greatest);
};
const most = (all: Point[], score: (q: Point) => number) =>
  all.reduce((a, b) => (score(b) > score(a) ? b : a));
const topOf = (p: Pose, part: Part, t: Time) => most(points(p, part, t), (q) => -q[1]);
/** The point of the bill furthest from the eye. */
const billTip = (p: Pose, t: Time) => {
  const { x, y } = box(p, "eye", t);
  return most(points(p, "bill", t), (q) => distance(q, [x, y]));
};
/** How far a part is turned; the trunk tips forward. */
const turn = (p: Pose, part: Part, t: Time) => P.turnOf(p.matrix(up(part), t));
/** How much of its length a part shows: less than 1 while it is turned to one side. */
const lengthOf = (p: Pose, part: string, t: Time) => Math.hypot(...p.own(part, t).slice(0, 2));
const when = (from: number, holds: (t: number) => boolean) =>
  range(from, from + 2, 0.02).find(holds) as number;
/** The stretches of a cycle in which something holds. */
const spells = (seconds: number, holds: (t: number) => boolean) =>
  P.runs(moments(seconds, 0.02), holds).filter(({ is }) => is);
const expectWithin = (p: Pose, part: Part, other: Part) => {
  const [a, b] = [box(p, part, 0), box(p, other, 0)];
  const room = [a.left - b.left, b.right - a.right, a.top - b.top, b.bottom - a.bottom];
  expect(Math.min(...room), `${part} within ${other}`).toBeGreaterThan(0);
};

const HUES: Record<string, (r: number, g: number, b: number) => boolean> = {
  green: (r, g, b) => g > Math.max(r, b) + 30,
  white: (r, g, b) => Math.min(r, g, b) > 200,
  brown: (r, g, b) => r > g + 25 && g > b && r < 200,
  gray: (r, g, b) => spread([r, g, b]) < 25,
  black: (r, g, b) => r + g + b < 180,
  blue: (r, g, b) => b > Math.max(r, g) + 80,
  yellow: (r, g, b) => r < g + 60 && g > b + 100,
  orange: (r, g, b) => r > g + 50 && g > b + 50,
  any: () => true,
};
const expectHue = (hue: string, hex: string, what: string) =>
  expect(HUES[hue]?.(...channels(hex)), `${what} is ${hue}: ${hex}`).toBe(true);

describe("Mallard", () => {
  describeSpinnerContract(MallardSpinner, MALLARD_INFO, {
    spec: "098-mallard",
    scientificName: "Anas platyrhynchos",
    behaviors: { dabble: 5, swim: 4 },
    morphs: ["drake", "female", "white"],
    primary: "body",
    secondary: "head",
    paper: ["ring", "tail", "speculum", "dark", "foam"],
    paperOf: {
      female: ["ring", "tail", "speculum", "dark", "foam", "mark"],
      white: ["ring", "tail", "dark", "foam"],
    },
  });

  it("FR-001, FR-003: a duck from the side, facing right, on a line of water from edge to edge", () => {
    const p = pose("swim");
    const at = (part: Part) => box(p, part, 0);
    const heightOf = (part: Part, from: number, to: number) =>
      spread(points(p, part, 0).flatMap(([x, y]) => (x >= from && x <= to ? [y] : [])));
    expect(billTip(p, 0)[0] - at("tail").left).toBeGreaterThan(75);
    expect(p.box(SURFACE, 0)).toMatchObject({ top: WATER, bottom: WATER });
    expect(p.box(SURFACE, 0).width).toBeGreaterThan(90);
    expect(at("bill").width).toBeGreaterThan(at("bill").height * 1.5);
    expect(heightOf("bill", 86, 100), "broad to its end").toBeGreaterThan(4);
    expect(at("head").width).toBeGreaterThan(at("neck").width + 3);
    expect(at("trunk").width).toBeGreaterThan(at("trunk").height * 1.4);
    expect(heightOf("tail", 0, 12.5), "pointed").toBeLessThan(6);
    expect(box(p, "foot", 0.25).x).toBeLessThan(at("trunk").x);
    expect(box(p, "foot", 0.25).width, "webbed").toBeGreaterThan(6);
  });

  it.each([false, true])("FR-002: the water cuts the duck, paler below it (mono: %s)", (mono) => {
    const p = pose("dabble", "drake", mono);
    for (const t of [0, 1.2, 2]) {
      const painted = (drawing: string) =>
        p.all(`${drawing} path`).flatMap((part) => p.painted(part, t) ?? []);
      expect(Math.max(...painted(".rs-md-up").map((b) => b.bottom))).toBeCloseTo(WATER, 1);
      expect(Math.min(...painted(".rs-md-under").map((b) => b.top))).toBeCloseTo(WATER, 1);
      for (const part of ["trunk", "head", "foot"] as const)
        expect(p.box(below(part), t), "the same pose").toEqual(box(p, part, t));
    }
    expectBetween(p.opacity(below("trunk"), 0), 0.4, 0.85, "paler");
  });

  it.each(MORPHS)("FR-004, FR-015: the colors of the %s one, and what it lacks", (morph) => {
    const { frame } = setup({ behavior: "swim", morph });
    const [p, color] = [P.poseOf(frame), P.painter(frame)];
    for (const part of Object.keys(PARTS) as Part[]) {
      const hue = PARTS[part][MORPHS.indexOf(morph) + 1] as string;
      if (hue !== "none") expectHue(hue, color(up(part), below(part)), part);
      else
        for (const e of [up, below, rim].flatMap((drawing) => p.all(drawing(part))))
          expect(p.painted(e, 0), part).toBeUndefined();
    }
  });

  it("FR-004: ring, white patch, blue patch and curl are where they belong", () => {
    const p = pose("swim");
    const at = (part: Part) => box(p, part, 0);
    expect(at("ring").top).toBeGreaterThan(at("head").bottom);
    expect(at("ring").width).toBeGreaterThan(at("neck").width * 0.7);
    expect(Math.abs(at("ring").x - at("neck").x)).toBeLessThan(1);
    // The white patch parts the rump from the flank, and is seen below the wing
    expect(at("band").left).toBeGreaterThan(at("rump").left + 5);
    expect(at("band").right).toBeLessThan(at("rump").right + 3);
    expect(at("band").top).toBeGreaterThan(at("trunk").top);
    expect(at("band").bottom).toBeGreaterThan(at("wing").bottom + 5);
    expectWithin(p, "patch", "wing");
    expectHue("white", paintOf(p, up("patch"), "stroke"), "the edge of the blue patch");
    const isOver = (a: Part, b: Part) => P.isOver(p.all(up(a))[0]!, p.all(up(b))[0]!);
    for (const [a, b] of ["ring neck", "band trunk", "patch wing"].map((pair) => pair.split(" ")))
      expect(isOver(a as Part, b as Part), `${a} over ${b}`).toBe(true);
    // The curl stands on the root of the tail and bends forward
    const [root, end] = [points(p, "curl", 0)[0]!, points(p, "curl", 0).at(-1)!];
    expect(Math.abs(root[0] - at("tail").right)).toBeLessThan(6);
    expect(at("curl").top).toBeLessThan(at("tail").top - 4);
    expectBetween(end[0], at("curl").left + 4, root[0]);
  });

  it("FR-005: the head goes under first, then the trunk tips up in under half a second", () => {
    const p = pose("dabble");
    const under = when(0, (t) => box(p, "head", t).y > WATER);
    const tips = when(0, (t) => turn(p, "trunk", t) > 20);
    const upright = when(0, (t) => turn(p, "trunk", t) > 80);
    expect(tips).toBeGreaterThan(under);
    expect(upright - tips).toBeLessThan(0.5);
  });

  it("FR-006: it stands on its head for 1 to 2.7 s, half out, tail and wing tips apart, and rests so", () => {
    const p = pose("dabble");
    const [upright, ...more] = spells(5, (t) => turn(p, "trunk", t) > 80);
    expect(more).toEqual([]);
    const { from, to } = upright!;
    expectBetween(to - from, 1, 2.7);
    for (const t of ["rest" as const, ...range(from, to, 0.1)]) {
      expectBetween(turn(p, "trunk", t), 80, 95);
      const { top } = box(p, "rump", t);
      expectBetween((WATER - top) / (box(p, "trunk", t).bottom - top), 0.45, 0.75, "half out");
      for (const part of ["head", "neck", "bill"] as const)
        expect(box(p, part, t).top).toBeGreaterThan(WATER);
      const [tail, wing] = [topOf(p, "tail", t), topOf(p, "wing", t)];
      expect(tail[1]).toBeLessThan(Math.min(12, wing[1]));
      expect(wing[0], "a V").toBeGreaterThan(tail[0] + 12);
      expect(box(p, "curl", t).right, "the curl is with the tail").toBeLessThan(wing[0] - 2);
    }
    const nibbles = P.runs(range(1.6, 3, 0.02), (t) => billTip(p, t)[0] > billTip(p, t - 0.02)[0]);
    expect(nibbles.length, "ways of the bill").toBeGreaterThan(3);
  });

  it("FR-007: upside down the feet paddle in turn at the water line, on the side of the belly", () => {
    const p = pose("dabble");
    const held = range(1.6, 3, 0.02);
    for (const foot of FEET) {
      const heights = held.map((t) => box(p, foot, t).y);
      expect(Math.min(...heights)).toBeLessThan(WATER - 1);
      expect(Math.max(...heights)).toBeGreaterThan(WATER + 0.5);
      for (const t of ["rest" as const, ...held])
        expect(box(p, foot, t).left).toBeLessThan(box(p, "trunk", t).left - 3);
    }
    const higher = P.runs(held, (t) => box(p, "foot", t).y < box(p, "farFoot", t).y);
    expect(higher.length, "changes of the upper foot").toBeGreaterThan(4);
    const [near, far] = FEET.map((foot) => box(p, foot, "rest"));
    expect(far!.top, "two feet at rest").toBeGreaterThan(near!.bottom);
  });

  it("FR-008: the trunk is level again before the bill is out, and the neck rises last", () => {
    const p = pose("dabble");
    const level = when(3, (t) => turn(p, "trunk", t) < 10);
    const out = when(3, (t) => billTip(p, t)[1] < WATER);
    const neck = when(3, (t) => Math.abs(turn(p, "neck", t)) < 8);
    for (const t of range(3, level, 0.02).filter((s) => turn(p, "trunk", s) > 25))
      expect(box(p, "head", t).top, `the head at ${t}`).toBeGreaterThan(WATER - 2);
    expect(out).toBeGreaterThan(level + 0.05);
    expectBetween(neck, out, out + 0.5);
  });

  it("FR-009: then it shakes its head, drops fly from it, and it wags its tail", () => {
    const p = pose("dabble");
    const shake = spells(5, (t) => lengthOf(p, ".rs-md-up .rs-md-x", t) < 0.75);
    const wag = spells(5, (t) => lengthOf(p, ".rs-md-up .rs-md-t", t) < 0.8);
    const [flight] = spells(5, (t) => p.opacity(".rs-md-dr", t) > 0.3);
    expect(Math.min(shake.length, wag.length), "turns and beats").toBeGreaterThan(2);
    expect(shake[0]!.from).toBeGreaterThan(3.7);
    expect(wag[0]!.from).toBeGreaterThan(shake[0]!.from + 0.3);
    expect(Math.abs(flight!.from - shake[0]!.from)).toBeLessThan(0.15);
    const { x, y } = box(p, "head", flight!.from);
    const [near, far] = [flight!.from, flight!.to].map((t) =>
      p.strokes(".rs-md-dr", t).map((drop) => distance(drop[0]!, [x, y])),
    );
    expect(near!.length).toBeGreaterThan(4);
    expect(Math.max(...near!), "around the head at first").toBeLessThan(20);
    expect(Math.max(...far!)).toBeGreaterThan(Math.max(...near!) * 1.2);
  });

  it("FR-010: a drop falls from the tip of the bill to the water, and waves run off, highest at both turns", () => {
    const p = pose("dabble");
    const falls = moments(5, 0.01).filter((t) => p.opacity(".rs-md-dp", t) > 0.05);
    const drops = falls.map((t) => p.box(".rs-md-dp", t));
    const tip = billTip(p, falls[0]!);
    expect(tip[1], "the bill is out").toBeLessThan(WATER - 5);
    expect(distance([drops[0]!.x, drops[0]!.y], tip)).toBeLessThan(5);
    falls.forEach((t, i) => {
      expect(drops[i]!.bottom, `at ${t}`).toBeGreaterThan(box(p, "bill", t).bottom);
      expect(drops[i]!.y).toBeGreaterThanOrEqual(drops[Math.max(i - 1, 0)]!.y);
    });
    expect(Math.abs(drops.at(-1)!.y - WATER)).toBeLessThan(3);
    // Waves run away on both sides, highest as it tips over and as it comes back
    p.all(".rs-md-r").forEach((wave, i) => {
      for (const t of [0.2, 1.2, 2.2, 3.2])
        expect((p.box(wave, t + 0.6).x - p.box(wave, t).x) * [-1, 1][i]!).toBeGreaterThan(10);
      for (const busy of [1.4, 3.5])
        for (const calm of [0.4, 2.7, 4.7])
          expect(p.box(wave, busy).height).toBeGreaterThan(p.box(wave, calm).height * 1.3);
    });
  });

  it("FR-011: it swims level, each foot stroking once a second in turn, and moves on with each stroke", () => {
    const p = pose("swim");
    for (const t of ["rest" as const, ...moments(4, 0.1)])
      for (const part of ["trunk", "head"] as const)
        expect(Math.abs(turn(p, part, t)), part).toBeLessThan(1);
    const surge = (t: number) => box(p, "trunk", t).x;
    expectBetween(spread(moments(1).map(surge)), 1, 2.5);
    const ahead = P.runs(moments(1, 0.02), (t) => surge(t + 0.02) > surge(t));
    expect(ahead.map(({ is }) => is)).toEqual([true, false, true, false]);
    FEET.forEach((foot, i) => {
      const x = (t: Time) => box(p, foot, t).x;
      const back = P.runs(range(i / 2, i / 2 + 0.98, 0.02), (t) => x(t + 0.02) < x(t));
      expect(back.map(({ is }) => is)).toEqual([true, false]);
      expect(spread(moments(1).map(x))).toBeGreaterThan(12);
      for (const t of [0.1, 0.25, 0.4]) {
        expect(lengthOf(p, up(foot), i / 2 + t), "open").toBeGreaterThan(0.85);
        expect(lengthOf(p, up(foot), i / 2 + t + 0.45), "folded").toBeLessThan(0.65);
      }
      expect(Math.abs(x("rest") - x(0.36)), "rests in mid-stroke").toBeLessThan(3);
    });
    const [near, far] = FEET.map((foot) => box(p, foot, "rest"));
    expect(far!.left, "two feet at rest").toBeGreaterThan(near!.right);
  });

  it("FR-012: as it swims the water passes backward, and the tail wags once a cycle", () => {
    const p = pose("swim");
    const water = P.dashesOf(p, ".rs-md-wv");
    expect(p.seen(".rs-md-wv", "stroke", 0)).toBe(true);
    expect(water.at(0.6)).toBeLessThan(water.at(0.1) - 5);
    const beats = spells(4, (t) => lengthOf(p, ".rs-md-up .rs-md-t", t) < 0.8);
    expect(beats.length).toBeGreaterThan(2);
    expect(beats.at(-1)!.to - beats[0]!.from).toBeLessThan(1.2);
  });

  it.each(MORPHS)("FR-013, FR-016: the %s one has a rim above the water, none below", (morph) => {
    const p = pose("dabble", morph);
    const width = (part: string) =>
      p.seen(part, "stroke", 0) ? Number(p.value(part, "stroke-width", 0)) : 0;
    for (const part of ["trunk", "rump", "tail", "head", "neck", "bill", "foot"] as const) {
      expect(width(rim(part)), part).toBeGreaterThan(width(up(part)) + 1);
      for (const page of ["#ffffff", "#0d1117"])
        expect(contrast(paintOf(p, rim(part), "stroke"), page)).toBeGreaterThan(3);
      if (part !== "foot") expect(width(below(part)), `${part} below the water`).toBe(0);
    }
  });

  it("FR-014: in mono the ring is wide, the tail has a rim of ink, and the water has no area", () => {
    const p = pose("dabble", "drake", true);
    expect(Number(p.value(up("ring"), "stroke-width", 0))).toBeGreaterThan(2.5);
    for (const line of [rim("tail"), SURFACE]) expect(paintOf(p, line, "stroke")).toBe(MONO.color);
    for (const area of p.all(".rs-md-wa")) expect(p.seen(area, "fill", 0)).toBe(false);
  });

  it("FR-015: the female has mottles, a dark crown, a line through the eye and a saddle on the bill", () => {
    const p = pose("swim", "female");
    expect(p.all(up("mottles")).flatMap((e) => p.strokes(e, 0)).length).toBeGreaterThan(9);
    for (const [mark, paint, ground] of [
      ["mottles", "stroke", "trunk"],
      ["lines", "stroke", "head"],
      ["saddle", "fill", "bill"],
    ] as const)
      expect(contrast(paintOf(p, up(mark), paint), paintOf(p, up(ground)))).toBeGreaterThan(2.2);
    const eye = box(p, "eye", 0);
    const [line, crown] = p.strokes(up("lines"), 0);
    const [[x0, y0], [x1, y1]] = [line![0]!, line!.at(-1)!];
    expect(Math.min(eye.left - x0, x1 - eye.right), "on both sides of the eye").toBeGreaterThan(1);
    const height = y0 + ((y1 - y0) * (eye.x - x0)) / (x1 - x0);
    expectBetween(height, eye.top, eye.bottom, "through the eye");
    for (const q of crown!) expect(q[1]).toBeLessThan(eye.top);
    expectWithin(p, "lines", "head");
    expectWithin(p, "saddle", "bill");
    expect(box(p, "saddle", 0).right, "in sight").toBeGreaterThan(box(p, "head", 0).right + 4);
  });
});
