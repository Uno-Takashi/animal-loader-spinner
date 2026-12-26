import { describe, expect, it } from "vitest";
import {
  FIDDLER_CRAB_INFO,
  type FiddlerCrabBehavior,
  FiddlerCrabSpinner,
} from "../../src/crustaceans/fiddler-crab";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
} from "../pose";

const setup = spinnerSetup(FiddlerCrabSpinner);
const CYCLES = { wave: 4, feed: 3 } as const;
const BEHAVIORS = Object.keys(CYCLES) as FiddlerCrabBehavior[];
const pose = (behavior: FiddlerCrabBehavior) => poseOf(setup({ behavior }).frame);
const times = (behavior: FiddlerCrabBehavior): Time[] => ["rest", ...moments(CYCLES[behavior])];

const SHELL = ".rs-fc-cap";
const FACE = ".rs-fc-face";
const MOUTH = ".rs-fc-mouth";
const GIANT = ".rs-fc-claw";
const FINGERS = `${GIANT} .rs-fc-finger`;
const NIPS = ".rs-fc-nips .rs-fc-finger";
const FOOD = ".rs-fc-food";
const GROUND = ".rs-fc-ground";

/** The outline of a part, in the frame. */
const outline = (p: Pose, part: Element | string, t: Time) => p.strokes(part, t)[0] ?? [];
/** The point of an outline that is farthest from another point. */
const farthest = (points: Point[], from: Point) =>
  points.reduce((a, b) => (distance(b, from) > distance(a, from) ? b : a));
/** Wrist, tips (of the fixed and the movable finger) and box of the giant claw. */
const giant = (p: Pose, t: Time) => {
  const wrist = p.point(GIANT, [0, 0], t);
  const [fixed, tip] = p.all(FINGERS).map((at) => farthest(outline(p, at, t), wrist));
  return { wrist, fixed: fixed!, tip: tip!, box: boxOf(p.strokes(GIANT, t).flat()) };
};
const small = (p: Pose, t: Time) => {
  const wrist = p.point(NIPS, [0, 0], t);
  return { wrist, tip: farthest(outline(p, NIPS, t), wrist) };
};
const eyes = (p: Pose, t: Time) => boxOf(p.all(".rs-fc-eye").flatMap((eye) => outline(p, eye, t)));
/** How far a point is from a line. */
const off = (line: Point[], at: Point) =>
  Math.min(
    ...line.slice(1).flatMap(([u, v], i) => {
      const [a, b] = line[i]!;
      return range(0, 1, 0.05).map((k) => distance(at, [a + (u - a) * k, b + (v - b) * k]));
    }),
  );
/** Halfway along both fingers of the giant claw: how far they are apart, and the middle between them. */
function gap(p: Pose, t: Time) {
  const { wrist, tip } = giant(p, t);
  const part = (i: 0 | 1) => wrist[i] + (tip[i] - wrist[i]) * 0.65;
  const half: Point = [part(0), part(1)];
  const [[x, y], [u, v]] = p.all(FINGERS).map((finger) => {
    const inner = outline(p, finger, t);
    return inner.reduce((a, b) => (distance(b, half) < distance(a, half) ? b : a));
  }) as [Point, Point];
  return { middle: [(x + u) / 2, (y + v) / 2] as Point, width: Math.hypot(x - u, y - v) };
}
/** Where the giant claw is in its wave. */
function phase(p: Pose, t: Time): string {
  const [{ wrist, tip, box }, seen] = [giant(p, t), eyes(p, t)];
  if (box.left > seen.right && tip[1] < seen.top) return "up";
  if (tip[0] < seen.right && tip[1] < p.box(SHELL, t).top) return "over";
  if (tip[0] < p.box(MOUTH, t).left && Math.abs(tip[1] - wrist[1]) < 10) return "front";
  if (box.left > p.box(MOUTH, t).right && tip[1] > seen.top) return "side";
  return "between";
}

describe("Ring-legged fiddler crab", () => {
  describeSpinnerContract(FiddlerCrabSpinner, FIDDLER_CRAB_INFO, {
    spec: "094-fiddler-crab",
    scientificName: "Austruca annulipes",
    behaviors: CYCLES,
    morphs: ["normal", "blue", "pale"],
    primary: "body",
    secondary: "claw",
    paper: ["band", "glint", "edge"],
  });

  it("FR-001: a shell wider than high with a pointed corner on each side, and a narrower face below", () => {
    const p = pose("wave");
    const shell = outline(p, SHELL, "rest");
    const [box, face] = [boxOf(shell), p.box(FACE, "rest")];
    expect(box.width).toBeGreaterThan(2 * box.height);
    expect(face.width).toBeLessThan(0.85 * box.width);
    expect(face.left > box.left && face.right < box.right && face.bottom > box.bottom).toBe(true);
    for (const side of [box.left, box.right]) {
      const corner = shell.find(([x]) => x === side)!;
      const angles = shell
        .filter((at) => distance(at, corner) > 5 && distance(at, corner) < 8)
        .map((at) => Math.atan2(at[1] - corner[1], Math.abs(at[0] - corner[0])));
      expect(Math.max(...angles) - Math.min(...angles)).toBeLessThan(Math.PI / 2.2);
    }
  });

  it("FR-002: one giant claw on the right, as long as the shell is wide, its movable finger arched and longer", () => {
    const p = pose("wave");
    const { wrist, fixed, tip, box } = giant(p, 1.2);
    expect(p.all(".rs-fc-palm")).toHaveLength(1);
    expect(box.width).toBeGreaterThan(p.box(SHELL, 1.2).width);
    expect(distance(small(p, 0).wrist, small(p, 0).tip)).toBeLessThan(0.5 * box.width);
    expect(wrist[0]).toBeGreaterThan(p.box(MOUTH, 1.2).right + 15);
    expect(distance(wrist, tip)).toBeGreaterThan(distance(wrist, fixed) + 2);
    // Arched: its back rises far above the straight line from the palm to the tip
    const movable = outline(p, p.all(FINGERS)[1]!, 1.2);
    const [[x0, y0], [x1, y1]] = [movable[0]!, tip];
    const above = movable.map(([x, y]) => y0 + ((y1 - y0) * (x - x0)) / (x1 - x0) - y);
    expect(Math.max(...above)).toBeGreaterThan(8);
    for (const t of ["rest", 0, 1.2] as const) expect(gap(p, t).width).toBeGreaterThan(6);
  });

  it("FR-002: both claws stay joined to the body by their arms", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of times(behavior))
        for (const [arm, wrist, hand] of [
          [".rs-fc-small > .rs-fc-arm", small(p, t).wrist, NIPS],
          [".rs-fc-big > .rs-fc-arm", giant(p, t).wrist, ".rs-fc-palm"],
        ] as const) {
          const root = p.point(arm, [0, 0], t);
          expect(isInside(root, outline(p, FACE, t)), `${arm} at ${t}`).toBe(true);
          expect(isInside(wrist, outline(p, arm, t)), `${arm} at ${t}`).toBe(true);
          expect(isInside(wrist, outline(p, hand, t))).toBe(true);
        }
    }
  });

  it("FR-003, FR-006: four ringed legs on each side, joined to the body, with feet that never move", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      const at = (part: string, t: Time) => p.all(part).flatMap((legs) => p.strokes(legs, t));
      const shins = at(".rs-fc-shin", "rest");
      const feet = shins.map((leg) => leg.at(-1)!);
      expect(feet.filter(([x]) => x < 40)).toHaveLength(4);
      expect(feet.filter(([x]) => x > 56)).toHaveLength(4);
      for (const t of times(behavior)) {
        const [thighs, lower] = [at(".rs-fc-thigh", t), at(".rs-fc-shin", t)];
        const body = [outline(p, FACE, t), outline(p, SHELL, t)];
        for (const [i, foot] of feet.entries()) {
          expect(distance(lower[i]!.at(-1)!, foot), `foot ${i} at ${t}`).toBeLessThan(0.01);
          expect(p.box(GROUND, t).y - foot[1]).toBeLessThan(3.5);
          expect(distance(thighs[i]!.at(-1)!, lower[i]![0]!)).toBeLessThan(0.01);
          expect(body.some((part) => isInside(thighs[i]![0]!, part))).toBe(true);
        }
      }
      expect(p.seen(".rs-fc-ring", "stroke", "rest")).toBe(true);
      const rings = p.strokes(".rs-fc-ring", "rest").map(boxOf);
      for (const [i, leg] of shins.entries()) {
        const on = rings.filter(({ x, y }) => off(leg, [x, y]) < 0.8);
        expect(on.length, `rings of leg ${i}`).toBeGreaterThan(0);
      }
    }
  });

  it("FR-004: two eyes on long stalks that start close together, clear of the shell in every pose", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      expect(p.all(".rs-fc-eye")).toHaveLength(2);
      for (const t of times(behavior)) {
        const stalks = p.strokes(".rs-fc-stalk", t) as [Point, Point][];
        expect(distance(stalks[0]![0], stalks[1]![0])).toBeLessThan(10);
        const shell = outline(p, SHELL, t);
        for (const [i, eye] of p.all(".rs-fc-eye").entries()) {
          const [root, end] = stalks[i]!;
          expect(isInside(root, shell), `${behavior} at ${t}`).toBe(true);
          expect(isInside(end, outline(p, eye, t))).toBe(true);
          expect(distance(root, end)).toBeGreaterThan(18);
          expect(boxOf(shell).top - p.box(eye, t).bottom).toBeGreaterThan(7);
        }
      }
    }
  });

  it("FR-005, FR-009: a wave goes from the front out to the side, up beside the eyes and back from above, with fingers that do not snap", () => {
    const p = pose("wave");
    const length = (t: Time) => distance(giant(p, t).wrist, giant(p, t).tip);
    for (const from of [0.9, 2.9]) {
      const cycle = moments(2, 0.02).map((t) => t + from);
      const order = runs(cycle, (t) => phase(p, t)).filter(({ is }) => is !== "between");
      expect(order.map(({ is }) => is)).toEqual(["front", "side", "up", "over", "front"]);
      const [front, side, up, over] = order;
      expect(front!.to - front!.from).toBeGreaterThan(0.4);
      // It looks shorter while it turns, but stays a claw with a gap
      const turn = range(front!.to, up!.from, 0.02);
      const shortest = Math.min(...turn.map(length)) / length("rest");
      expect(shortest).toBeLessThan(0.75);
      expect(shortest).toBeGreaterThan(0.55);
      for (const t of turn) expect(gap(p, t).width, `gap at ${t}`).toBeGreaterThan(4);
      for (const t of range(side!.from, up!.from, 0.02))
        expect(giant(p, t).box.left, `at ${t}`).toBeGreaterThan(p.box(MOUTH, t).right);
      // It comes down in front of the eyes, which it hides for a moment
      expect(over!.from - up!.to).toBeLessThan(0.15);
      const down = range(up!.to, up!.to + 0.6, 0.02).map((t) => giant(p, t).tip[1]);
      for (const [i, y] of down.entries())
        if (i > 1) expect(y).toBeGreaterThan(down[i - 1]! - 0.01);
    }
    for (const eye of p.all(".rs-fc-eye")) expect(isOver(p.all(GIANT)[0]!, eye)).toBe(true);
    for (const t of range(0.9, 1.4, 0.1))
      expect(giant(p, t).box.top).toBeGreaterThan(eyes(p, t).bottom + 8);
    for (const part of p.all(`${GIANT} path`)) expect(p.motion(part)).toBeUndefined();
    for (const t of ["rest", 0] as const) expect(phase(p, t)).toBe("up");
  });

  it("FR-006: the body stays raised through both waves, and sits down only after the second", () => {
    const p = pose("wave");
    const height = (t: Time) => 92 - p.point(SHELL, [48, 56], t)[1];
    const low = Math.max(...range(3, 3.4, 0.05).map(height));
    for (const t of ["rest" as const, ...range(0, 2.4, 0.05), 3.9])
      expect(height(t) - low, `raised at ${t}`).toBeGreaterThan(2.5);
  });

  it("FR-007: the small claw goes up on its side with the giant one, and down with it", () => {
    const p = pose("wave");
    for (const t of ["rest", 0, 2, 3.9] as const) {
      const { wrist, tip } = small(p, t);
      expect(tip[1]).toBeLessThan(wrist[1] - 12);
      expect(tip[0]).toBeLessThan(p.box(SHELL, t).left);
    }
    for (const t of [...range(0.8, 1.4, 0.1), ...range(2.8, 3.4, 0.1)])
      expect(small(p, t).tip[1]).toBeGreaterThan(small(p, 0).tip[1] + 25);
    for (const t of [1.6, 1.8, 3.6, 3.8])
      expect(small(p, t).tip[1]).toBeLessThan(small(p, t - 0.2).tip[1] - 0.5);
  });

  it("FR-008: the small claw takes sand from the ground to the mouth, and goes back without it", () => {
    const p = pose("feed");
    const reaches = (t: Time) => {
      const [{ tip }, mouth] = [small(p, t), outline(p, MOUTH, t)];
      return isInside(tip, mouth) || Math.min(...mouth.map((at) => distance(at, tip))) < 3;
    };
    for (const start of [0, 1.5]) {
      const shown = runs(moments(1.5, 0.02), (t) => p.seen(FOOD, "fill", start + t));
      const carried = shown.filter(({ is }) => is);
      expect(carried).toHaveLength(1);
      const [from, to] = [start + carried[0]!.from, start + carried[0]!.to];
      expect(p.box(GROUND, from).y - p.box(FOOD, from).bottom).toBeLessThan(2);
      expect(reaches(from)).toBe(false);
      for (const t of [to, start, start + 0.1]) expect(reaches(t), `at ${t}`).toBe(true);
      expect(p.box(FOOD, from).width).toBeGreaterThan(2 * p.box(FOOD, to).width);
      for (const t of range(from, to, 0.05)) {
        const { x, y } = p.box(FOOD, t);
        expect(distance([x, y], small(p, t).tip)).toBeLessThan(3);
      }
    }
    expect(reaches("rest")).toBe(true);
    for (const part of [FACE, MOUTH]) expect(isOver(p.all(NIPS)[0]!, p.all(part)[0]!)).toBe(true);
  });

  it("FR-008: while the crab eats, the giant claw hangs still at its side, its fingers down and its gap open", () => {
    const p = pose("feed");
    for (const part of [GIANT, ".rs-fc-big"]) expect(p.motion(part)).toBeUndefined();
    for (const t of times("feed")) {
      const { wrist, fixed, tip, box } = giant(p, t);
      expect(box.left).toBeGreaterThan(p.box(MOUTH, t).right);
      for (const end of [fixed, tip]) expect(end[1] - wrist[1], `at ${t}`).toBeGreaterThan(25);
      // Long enough to be seen as the giant one, and nothing lies behind the gap
      expect(distance(wrist, tip)).toBeGreaterThan(0.75 * p.box(SHELL, t).width);
      const { middle, width } = gap(p, t);
      expect(width).toBeGreaterThan(6);
      for (const part of [...p.all(".rs-fc-arm"), ...p.all(FACE), ...p.all(SHELL)])
        expect(isInside(middle, outline(p, part, t)), `behind the gap at ${t}`).toBe(false);
      for (const leg of [...p.all(".rs-fc-thigh"), ...p.all(".rs-fc-shin")])
        for (const line of p.strokes(leg, t)) expect(off(line, middle)).toBeGreaterThan(3.5);
    }
  });

  it("FR-004, FR-010: pink claw, orange arms, red legs, yellow stalks, and a shell of its own in each morph", () => {
    const colors = (morph: "normal" | "blue" | "pale") => {
      const paint = painter(setup({ morph }).frame, 0);
      const [shell, stripe] = [paint(SHELL), paint(".rs-fc-band")];
      expect(contrast(shell, stripe), morph).toBeGreaterThan(2.3);
      const [ar, ag, ab] = channels(paint(".rs-fc-arm"));
      expect(ar > 220 && ag > ab + 40 && ag < 0.65 * ar, morph).toBe(true);
      for (const leg of [".rs-fc-shin:not(.rs-fc-far)", ".rs-fc-shin.rs-fc-far"]) {
        const [r, g, b] = channels(paint(leg));
        expect(r > 2 * g && r > 2 * b).toBe(true);
        expect(luminance(paint(".rs-fc-ring"))).toBeGreaterThan(2 * luminance(paint(leg)));
      }
      const [sr, sg, sb] = channels(paint(".rs-fc-stalk"));
      expect(sr > 200 && sg > 160 && sb < 110).toBe(true);
      return { shell, stripe, claw: [paint(".rs-fc-palm"), paint(FINGERS), paint(NIPS)] };
    };
    const [normal, blue, pale] = [colors("normal"), colors("blue"), colors("pale")];
    expect(pose("wave").strokes(".rs-fc-band", 0).length).toBeGreaterThanOrEqual(4);
    for (const { shell } of [normal, blue]) expect(luminance(shell)).toBeLessThan(0.05);
    expect(luminance(normal.stripe)).toBeGreaterThan(0.85);
    const [r, g, b] = channels(blue.stripe);
    expect(b > g && g > r && b > 1.5 * r && luminance(blue.stripe) > 0.5).toBe(true);
    for (const [red, green, last] of [...normal.claw, ...blue.claw].map(channels))
      expect(red > 220 && red - green > 50 && Math.abs(green - last) < 25).toBe(true);
    expect(luminance(pale.shell)).toBeGreaterThan(0.6);
    expect(luminance(pale.stripe)).toBeLessThan(0.3);
    for (const part of pale.claw) expect(luminance(part)).toBeGreaterThan(0.74);
  });

  it("FR-011: in mono, paper lines around claws, arms, shell and face", () => {
    for (const behavior of BEHAVIORS) {
      const p = poseOf(setup({ ...MONO, behavior }).frame);
      for (const part of ["cap", "face", "arm", "palm", "finger"]) {
        expect(paintOf(p, `.rs-fc-${part}`, "stroke", 0), part).toBe(MONO.secondaryColor);
        for (const at of p.all(`.rs-fc-${part}`))
          expect(Number.parseFloat(p.value(at, "stroke-width", 0) ?? "0")).toBeGreaterThan(1);
      }
      for (const part of [FACE, SHELL])
        expect(isOver(p.all(GIANT)[0]!, p.all(part)[0]!)).toBe(true);
      // The line around the fixed finger does not cut the tip of the movable one
      const [fixed, movable] = p.all(FINGERS);
      expect(isOver(movable!, fixed!)).toBe(true);
    }
  });
});
