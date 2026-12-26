import { describe, expect, it } from "vitest";
import {
  PEACOCK_SPIDER_INFO,
  type PeacockSpiderBehavior,
  PeacockSpiderSpinner,
} from "../../src/arachnids/peacock-spider";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  painter,
  poseOf,
  range,
  runs,
  turnOf,
} from "../pose";

type Rgb = ReturnType<typeof channels>;

const setup = spinnerSetup(PeacockSpiderSpinner);
const pose = (behavior: PeacockSpiderBehavior) => poseOf(setup({ behavior }).frame);
/** The one color of these parts in color. */
const paint = (...parts: string[]) => painter(setup().frame)(...parts);

const HEAD = ".rs-ps-face";
const FAN = ".rs-ps-fan";
const PLATE = `${FAN} .rs-ps-plate`;
const FLAP = ".rs-ps-flap";
const UPPER = ".rs-ps-u > .rs-ps-leg";
const LOWER = ".rs-ps-l > .rs-ps-leg";
/** The lines of the first, second and fourth legs. */
const GROUND = [".rs-ps-g1 .rs-ps-leg", ".rs-ps-g2 .rs-ps-leg", ".rs-ps-g4"];

/** The right one of a pair as the viewer sees it, then the left one. */
const pair = (p: Pose, selector: string) => {
  const both = p.all(selector);
  expect(both, selector).toHaveLength(2);
  return both as [Element, Element];
};
const one = (p: Pose, selector: string) => p.all(selector)[0] as Element;
const boxes = (p: Pose, selector: string, t: Time = "rest") =>
  p.all(selector).map((part) => p.box(part, t));
/** The line of a pair of legs, or of another pair with one stroke. */
const lines = (p: Pose, selector: string, t: Time) =>
  pair(p, selector).map((part) => p.strokes(part, t)[0] as Point[]);
/** Where the lines of a pair of legs start, at the body, and where they end. */
const starts = (p: Pose, leg: string, t: Time) => lines(p, leg, t).map((line) => line[0] as Point);
const feet = (p: Pose, leg: string, t: Time) =>
  lines(p, leg, t).map((line) => line.at(-1) as Point);
/** The ends of the third legs: the point of the white tip farthest from the knee. */
const tips = (p: Pose, t: Time) =>
  lines(p, ".rs-ps-tip", t).map((outline, i) => {
    const knee = starts(p, LOWER, t)[i] as Point;
    return outline.reduce((a, b) => (distance(b, knee) > distance(a, knee) ? b : a));
  });
/** How far a third leg leans to its own side, from the hip to the tip, in degrees from upright. */
const lean = (p: Pose, side: 0 | 1, t: Time) => {
  const [[x, y], [u, v]] = [starts(p, UPPER, t)[side], tips(p, t)[side]] as [Point, Point];
  return (Math.atan2(side ? x - u : u - x, y - v) * 180) / Math.PI;
};
const bend = (p: Pose, side: 0 | 1, t: Time) => turnOf(p.own(pair(p, ".rs-ps-l")[side], t));
const swing = (p: Pose, t: Time) => turnOf(p.own(FAN, t));
const wide = (p: Pose, t: Time) => boxOf(lines(p, FLAP, t).flat());
/** The time when something is largest. */
const peak = (times: number[], of: (t: number) => number) =>
  times.reduce((a, t) => (of(t) > of(a) ? t : a));

describe("Peacock spider", () => {
  describeSpinnerContract(PeacockSpiderSpinner, PEACOCK_SPIDER_INFO, {
    spec: "090-peacock-spider",
    scientificName: "Maratus volans",
    behaviors: { "fan-dance": 2.8, "fan-raise": 5, jump: 2.8 },
    morphs: ["normal"],
    primary: "flap",
    secondary: "plate",
    paper: ["arc", "red", "tip", "eye", "edge"],
  });

  it("FR-001: from the front, both sides alike at rest", () => {
    for (const { id } of PEACOCK_SPIDER_INFO.behaviors) {
      const p = pose(id);
      for (const part of [...GROUND, UPPER, LOWER, ".rs-ps-palp", FLAP]) {
        const [right, left] = pair(p, part).map((side) => p.box(side, "rest"));
        expect(right?.left).toBeCloseTo(100 - (left?.right ?? 0), 3);
        expect(right?.top).toBeCloseTo(left?.top ?? 0, 3);
      }
    }
  });

  it("FR-002: four eyes, the middle two far the largest, dark with a light ring and a glint, in a row that curves up", () => {
    const p = pose("fan-dance");
    const large = boxes(p, ".rs-ps-eye");
    const small = boxes(p, ".rs-ps-pupil").filter((eye) => Math.abs(eye.x - 50) > 10);
    expect([large.length, small.length]).toEqual([2, 2]);
    const rings = boxes(p, ".rs-ps-ring");
    large.forEach((eye, i) => {
      const side = small[i] as Box;
      expect(eye.width).toBeGreaterThan(1.8 * side.width);
      expect(Math.sign(side.x - eye.x)).toBe(Math.sign(eye.x - 50));
      expect(side.y).toBeLessThan(eye.y - 1);
      const glints = rings.filter((g) => g.width < 4 && g.left > eye.left && g.right < eye.right);
      expect(glints.map((glint) => glint.top > eye.top)).toEqual([true]);
      for (const { x, width } of [eye, side])
        expect(rings.find((r) => Math.abs(r.x - x) < 0.01)?.width).toBeGreaterThan(width + 1);
    });
    expect(luminance(paint(".rs-ps-eye", ".rs-ps-pupil"))).toBeLessThan(0.05);
    expect(contrast(paint(".rs-ps-ring"), paint(".rs-ps-eye"))).toBeGreaterThan(10);
  });

  it("FR-002: a red stripe above each large eye, two pale palps below", () => {
    const p = pose("fan-dance");
    const [r, g, b] = channels(paint(".rs-ps-stripe"));
    expect(r).toBeGreaterThan(Math.max(g, b) + 100);
    const stripes = p.strokes(".rs-ps-stripe", "rest").map(boxOf);
    expect(stripes).toHaveLength(2);
    for (const eye of boxes(p, ".rs-ps-eye")) {
      const above = stripes.filter((stripe) => Math.abs(stripe.x - eye.x) < 1);
      expect(above.map((stripe) => stripe.top < eye.top - 4)).toEqual([true]);
    }
    expect(luminance(paint(".rs-ps-palp"))).toBeGreaterThan(0.55);
    for (const palp of pair(p, ".rs-ps-palp"))
      expect(p.box(palp, "rest").bottom).toBeGreaterThan(p.box(HEAD, "rest").bottom + 5);
  });

  it("FR-003: eight legs, the third pair the longest, with a dark brush and a white tip; the front ones banded", () => {
    const p = pose("jump");
    const long = (points: Point[]) =>
      points.slice(1).reduce((sum, point, i) => sum + distance(point, points[i] as Point), 0);
    const others = GROUND.flatMap((leg) => lines(p, leg, "rest").map(long));
    const [brushes, ends] = [boxes(p, ".rs-ps-l .rs-ps-brush"), boxes(p, ".rs-ps-tip")];
    lines(p, UPPER, "rest").forEach((upper, i) => {
      const lower = distance(upper.at(-1) as Point, tips(p, "rest")[i] as Point);
      expect(long(upper) + lower).toBeGreaterThan(1.4 * Math.max(...others));
      expect(ends[i]?.bottom).toBeGreaterThan(brushes[i]?.bottom ?? 100);
    });
    expect(luminance(paint(".rs-ps-l .rs-ps-brush"))).toBeLessThan(
      luminance(paint(UPPER, LOWER)) / 2,
    );
    expect(luminance(paint(".rs-ps-tip"))).toBeGreaterThan(0.85);
    for (const front of GROUND.slice(0, 2)) {
      const band = front.replace("leg", "band");
      expect(lines(p, band, "rest")).toEqual(lines(p, front, "rest"));
      for (const line of p.all(band)) {
        expect(p.painted(line, "rest")).toBeDefined();
        expect(p.value(line, "stroke-dasharray", "rest")).toMatch(/^[\d.]+ [\d.]+$/);
      }
    }
    expect(contrast(paint(".rs-ps-band"), paint(...GROUND.slice(0, 2)))).toBeGreaterThan(1.8);
  });

  it("FR-003: raised, the third legs stand beside the open fan and above it, at 0 s and at rest", () => {
    for (const behavior of ["fan-dance", "fan-raise"] as const) {
      const p = pose(behavior);
      for (const t of ["rest", 0] as const) {
        expect(wide(p, t).width / wide(p, t).height).toBeGreaterThan(1.3);
        const cover = [
          ...lines(p, FLAP, t),
          ...[HEAD, PLATE].flatMap((part) => p.strokes(part, t)),
        ];
        tips(p, t).forEach((tip, i) => {
          expect(tip[1]).toBeLessThan(wide(p, t).top - 5);
          expect(Math.abs(tip[0] - 50)).toBeGreaterThan(p.box(HEAD, t).width);
          const [hip, knee] = lines(p, UPPER, t)[i] as [Point, Point];
          const along = [[hip, knee] as const, [knee, tip] as const].flatMap(([a, b]) =>
            range(0, 1, 0.05).map((n): Point => [
              a[0] + (b[0] - a[0]) * n,
              a[1] + (b[1] - a[1]) * n,
            ]),
          );
          const free = along.filter((point) => !cover.some((shape) => isInside(point, shape)));
          expect(free.length / along.length, `${behavior} at ${t}`).toBeGreaterThan(0.6);
        });
      }
    }
  });

  it("FR-004: a fan wider than high and than the head: blue-green plate, red bars, yellow flaps with two lines, light fringe", () => {
    const p = pose("fan-dance");
    const fan = wide(p, "rest");
    expect(fan.width).toBeGreaterThan(1.3 * fan.height);
    expect(fan.width).toBeGreaterThan(1.7 * p.box(HEAD, "rest").width);
    const [flap, plate, bar] = [FLAP, PLATE, `${FAN} .rs-ps-bar`].map((part) =>
      channels(paint(part)),
    ) as [Rgb, Rgb, Rgb];
    expect(Math.min(flap[0], flap[1])).toBeGreaterThan(flap[2] + 100);
    expect(Math.min(plate[1], plate[2])).toBeGreaterThan(plate[0] + 100);
    expect(bar[0]).toBeGreaterThan(Math.max(bar[1], bar[2]) + 100);
    /** Expects so many painted lines, and all of them on a part. */
    const expectLines = (line: Element, count: number, part: Point[] = []) => {
      expect(p.painted(line, "rest")).toBeDefined();
      expect(p.strokes(line, "rest")).toHaveLength(count);
      for (const point of p.strokes(line, "rest").flat()) expect(isInside(point, part)).toBe(true);
    };
    expectLines(one(p, `${FAN} > .rs-ps-bar`), 3, p.strokes(PLATE, "rest")[0]);
    const [arcs, hairs] = [pair(p, ".rs-ps-arc"), pair(p, ".rs-ps-f .rs-ps-fringe")];
    lines(p, FLAP, "rest").forEach((edge, i) => {
      expectLines(arcs[i] as Element, 2, edge);
      const [hair, side] = [p.painted(hairs[i] as Element, "rest"), boxOf(edge)];
      for (const at of ["left", "right", "top", "bottom"] as const)
        expect(Math.abs((hair?.[at] ?? 0) - side[at])).toBeLessThan(3);
    });
    expect(luminance(paint(".rs-ps-fringe"))).toBeGreaterThan(0.5);
  });

  it("FR-005, FR-011: two steps to one side and two back, on at least three feet that do not slide, no leg raised", () => {
    const p = pose("fan-dance");
    const at = [0, 0.7, 1.4, 2.1, 2.8].map((t) => p.box(HEAD, t).x);
    const steps = at.slice(1).map((x, i) => x - (at[i] as number));
    expect(steps.map((step) => Math.sign(step))).toEqual([1, 1, -1, -1]);
    for (const step of steps) expect(Math.abs(step)).toBeGreaterThan(3.5);
    const all = (t: Time) => GROUND.flatMap((leg) => feet(p, leg, t));
    const still = (t: number) =>
      all(t).map((foot, i) => distance(foot, all(t + 0.001)[i] as Point) < 0.001);
    const times = moments(2.8, 0.02);
    for (const t of times) expect(still(t).filter(Boolean).length).toBeGreaterThanOrEqual(3);
    for (const [i, [, ground]] of all("rest").entries()) {
      const moves = runs(times, (t) => still(t)[i]).filter((run) => run.is === false);
      expect(moves).toHaveLength(4);
      for (const { from, to } of moves)
        expect(ground - (all((from + to) / 2)[i]?.[1] ?? 0)).toBeGreaterThan(2);
      expect(ground - Math.min(...times.map((t) => all(t)[i]?.[1] ?? 0))).toBeLessThan(6);
    }
  });

  it("FR-006: with every step the leg left behind goes down, bends and comes up; then the fan leans away from the direction", () => {
    const p = pose("fan-dance");
    for (const step of [0, 1, 2, 3]) {
      const way = step < 2 ? 1 : -1;
      const [ahead, behind] = way > 0 ? ([0, 1] as const) : ([1, 0] as const);
      const times = range(step * 0.7, (step + 1) * 0.7, 0.02);
      const low = peak(times, (t) => lean(p, behind, t));
      const up = peak(times.slice(times.indexOf(low)), (t) => -lean(p, behind, t));
      expect(lean(p, behind, low)).toBeGreaterThan(33);
      expect(lean(p, behind, up)).toBeLessThan(20);
      expect(Math.max(...times.map((t) => lean(p, ahead, t)))).toBeLessThan(29);
      const bent = peak(times, (t) => bend(p, behind, t));
      expect(bend(p, behind, bent)).toBeGreaterThan(bend(p, behind, "rest") + 10);
      expect(bent).toBeGreaterThan(low);
      expect(bent).toBeLessThan(up);
      expect(swing(p, low) * way).toBeGreaterThanOrEqual(0);
      expect(swing(p, up) * way).toBeLessThan(-12);
    }
  });

  it("FR-007: the fan flutters twice, folds and goes down; legs, abdomen and flaps come up in turn", () => {
    const p = pose("fan-raise");
    const times = moments(5, 0.02);
    const open = (t: number) => wide(p, t).width / wide(p, 0).width;
    const height = (t: Time) => p.box(HEAD, t).top - p.box(PLATE, t).top;
    const share = (t: number) => height(t) / height("rest");
    const shut = runs(times, (t) => open(t) < 0.75).filter((run) => run.is);
    expect(shut).toHaveLength(3);
    expect(shut[2]?.to).toBeGreaterThan(4);
    const down = runs(times, (t) => share(t) < 0.35).filter((run) => run.is);
    expect(down).toHaveLength(1);
    const { from, to } = down[0] ?? { from: 0, to: 0 };
    expect(from).toBeGreaterThan(shut[2]?.from ?? 9);
    expect(to - from).toBeGreaterThan(1);
    // The folded fan is still seen above the head, behind it
    for (const t of [from, to]) expect(share(t)).toBeGreaterThan(0.1);
    expect(isOver(one(p, HEAD), one(p, PLATE))).toBe(true);
    for (const side of [0, 1] as const) expect(lean(p, side, from + 0.2)).toBeGreaterThan(35);
    /** How far each palp is lifted against the head. */
    const palps = (t: Time) =>
      boxes(p, ".rs-ps-palp", t).map((palp) => p.box(HEAD, t).bottom - palp.bottom);
    const lift = (t: number) => (palps(t)[0] ?? 0) - (palps("rest")[0] ?? 0);
    for (const t of times) expect(palps(t)[1]).toBeCloseTo(palps(t)[0] ?? 0, 5);
    const flicks = runs(times, (t) => lift(t) > 0.5).filter((run) => run.is);
    expect(flicks.map((flick) => flick.from > from && flick.to < to)).toEqual([true, true]);
    const reached = (level: (t: number) => boolean) => times.find((t) => t > 3 && level(t)) ?? 0;
    const legs = reached((t) => lean(p, 0, t) < 22);
    const raised = reached((t) => share(t) > 0.8);
    const spread = reached((t) => open(t) > 0.95);
    expect(legs).toBeGreaterThan(3);
    expect(raised).toBeGreaterThan(legs);
    expect(spread).toBeGreaterThan(raised);
  });

  it("FR-008, FR-011: it crouches, front legs stretched, leaps off the third legs and lands on the same places, fan folded", () => {
    const p = pose("jump");
    const times = moments(2.8, 0.02);
    const sunk = (t: Time) => p.box(HEAD, t).y - p.box(HEAD, "rest").y;
    const deepest = times.slice(0, times.length / 2).reduce((a, t) => (sunk(t) > sunk(a) ? t : a));
    expect(sunk(deepest)).toBeGreaterThan(4);
    /** When both feet of a pair are away from their places: once, and in the air. */
    const flight = (at: (t: Time) => Point[]) => {
      const off = (t: number) => at(t).map((foot, i) => distance(foot, at("rest")[i] as Point));
      const air = runs(times, (t) => off(t).filter((far) => far > 0.7).length).filter((r) => r.is);
      expect(air.map((run) => run.is)).toEqual([2]);
      const { from, to } = air[0] as { from: number; to: number };
      const heights = at((from + to) / 2).map((foot, i) => (at("rest")[i]?.[1] ?? 0) - foot[1]);
      expect(Math.min(...heights)).toBeGreaterThan(4);
      return { from, to };
    };
    const [first, second, fourth] = GROUND.map((leg) => flight((t) => feet(p, leg, t)));
    const third = flight((t) => tips(p, t));
    for (const front of [first, second]) {
      expect(front?.from).toBeLessThan(deepest - 0.2);
      expect(front?.to).toBeGreaterThan(third.to - 0.2);
    }
    expect(fourth?.from).toBeGreaterThan(deepest);
    expect(third.from).toBeGreaterThan(fourth?.from ?? 9);
    // The third legs push: bent in the crouch, nearly straight when they leave the ground
    expect(bend(p, 0, deepest) - bend(p, 0, third.from)).toBeGreaterThan(30);
    expect(Math.min(...times.map(sunk))).toBeLessThan(-25);
    expect(Math.max(...times.filter((t) => t > third.to).map(sunk))).toBeGreaterThan(4);
    for (const t of ["rest" as const, ...times])
      expect(wide(p, t).width).toBeLessThan(1.2 * p.box(HEAD, t).width);
  });

  it("FR-009: no leg comes off the body, and the third leg is one piece at its knee", () => {
    for (const { id, cycleSeconds } of PEACOCK_SPIDER_INFO.behaviors) {
      const p = pose(id);
      for (const t of ["rest" as const, ...moments(cycleSeconds)]) {
        const cover = [...p.strokes(HEAD, t), ...lines(p, ".rs-ps-palp", t)];
        for (const leg of [...GROUND, UPPER])
          for (const hip of starts(p, leg, t))
            expect(
              cover.some((shape) => isInside(hip, shape)),
              `${id}: ${leg} at ${t}`,
            ).toBe(true);
        feet(p, UPPER, t).forEach((knee, i) =>
          expect(distance(knee, starts(p, LOWER, t)[i] as Point)).toBeLessThan(0.01),
        );
      }
    }
  });

  it("FR-010: in mono the large eyes, the lines of the flaps and the tips are paper, and paper lines part the parts", () => {
    const { frame } = setup(MONO);
    const mono = painter(frame);
    const p = poseOf(frame);
    const thick = (part: Element) => Number.parseFloat(p.value(part, "stroke-width", "rest") ?? "");
    const light = [".rs-ps-eye", ".rs-ps-ring", ".rs-ps-arc", ".rs-ps-f .rs-ps-bar", ".rs-ps-tip"];
    expect(mono(...light, ".rs-ps-edge")).toBe(MONO.secondaryColor);
    expect(mono(HEAD, ".rs-ps-pupil", FLAP, PLATE, ".rs-ps-mid", ".rs-ps-palp")).toBe(MONO.color);
    for (const tip of p.all(".rs-ps-tip")) {
      expect(p.value(tip, "stroke", "rest")).toBe(MONO.color);
      expect(thick(tip)).toBeGreaterThan(1);
    }
    // Between plate and flaps, and all the way round the top of the head
    const [sides, line] = [one(p, `${FAN} > .rs-ps-edge`), one(p, ".rs-ps-line")];
    for (const flap of p.all(FLAP)) expect(isOver(sides, flap)).toBe(true);
    const plate = p.box(PLATE, "rest");
    expect(p.box(sides, "rest").width).toBeGreaterThan(plate.width);
    expect(p.box(sides, "rest").height).toBeGreaterThan(0.8 * plate.height);
    expect(isOver(line, one(p, PLATE))).toBe(true);
    expect(thick(line)).toBeGreaterThan(4);
    for (const side of ["left", "right", "top"] as const)
      expect(p.box(line, "rest")[side]).toBeCloseTo(p.box(HEAD, "rest")[side], 1);
    // The rim of a flap shows outside its fringe, over the third legs; the front legs have one too
    const fringe = thick(one(p, ".rs-ps-f .rs-ps-fringe"));
    for (const flap of pair(p, FLAP)) {
      expect(p.value(flap, "stroke", "rest")).toBe(MONO.secondaryColor);
      expect(p.value(flap, "paint-order", "rest")).toBe("stroke");
      expect(thick(flap)).toBeGreaterThan(fringe + 2);
      for (const leg of [...pair(p, UPPER), ...pair(p, LOWER)])
        expect(isOver(flap, leg)).toBe(true);
    }
    for (const front of GROUND.slice(0, 2)) {
      const rim = front.replace("leg", "rim");
      expect(lines(p, rim, "rest")).toEqual(lines(p, front, "rest"));
      expect(isOver(one(p, front), one(p, rim))).toBe(true);
      expect(thick(one(p, rim))).toBeGreaterThan(thick(one(p, front)) + 2);
    }
  });
});
