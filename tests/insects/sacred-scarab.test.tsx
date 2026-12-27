import { describe, expect, it } from "vitest";
import { SACRED_SCARAB_INFO, SacredScarabSpinner } from "../../src/insects/sacred-scarab";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import * as pose from "../pose";
import {
  type Box,
  type Point,
  type Time,
  distance,
  isInside,
  moments,
  range,
  strokeWidth,
  turnOf,
} from "../pose";

const setup = spinnerSetup(SacredScarabSpinner);
const CYCLES = { roll: 4.8, turn: 6 } as const;
const roll = pose.poseOf(setup({ behavior: "roll" }).frame);
const turn = pose.poseOf(setup({ behavior: "turn" }).frame);
/** One step of `roll`, which repeats eight times, and how long a foot carries in it. */
const [STEP, CARRY] = [0.6, 0.3];
const EVERY = ["rest" as const, ...moments(STEP)];
/** `turn` faces the viewer. */
const FRONT = 1.5;

const BALL = ".rs-sb-ball";
const SPIN = ".rs-sb-spin";
/** The wing cases and the pronotum. */
const TRUNK = roll.all(".rs-sb-trunk > .rs-sb-body") as [Element, Element];
const HEAD = ".rs-sb-nod .rs-sb-body";
/** Head, pronotum and wing cases of `turn`. */
const TURNED = [".rs-sb-tc .rs-sb-body", ".rs-sb-tp .rs-sb-body", ".rs-sb-te .rs-sb-body"] as const;

const middleOf = (points: Point[]): Point => [pose.boxOf(points).x, pose.boxOf(points).y];
const widthOf = (p: pose.Pose, line: Element | string) => strokeWidth(p, line, 0);
/** The ball with its ring. */
const ball = (p = roll, t: Time = 0) => ({
  middle: middleOf(p.strokes(BALL, t).flat()),
  radius: (p.box(BALL, t).width + widthOf(p, BALL)) / 2,
});
const farthest = (points: Point[], from: Point) =>
  points.reduce((a, b) => (distance(b, from) > distance(a, from) ? b : a));
/** The corners of an outline that stick out beside a notch, whichever way it is turned or foreshortened. */
function teeth(outline: Point[]): Point[] {
  const corners = outline.filter((at, i) => i === 0 || distance(at, outline[i - 1]!) > 1e-6);
  const bend = corners.map(([x, y], i) => {
    const [[ax, ay], [bx, by]] = [corners.at(i - 1)!, corners[(i + 1) % corners.length]!];
    return Math.sign((x - ax) * (by - y) - (y - ay) * (bx - x));
  });
  const convex = Math.sign(bend.reduce((sum, way) => sum + way, 0));
  const notch = (i: number) => bend.at(i % bend.length) === -convex;
  return corners.filter((_, i) => !notch(i) && (notch(i - 1) || notch(i + 1)));
}

/** The legs of `roll`: hip, knee and tip as they are drawn. `from` is when the foot is set down. */
const leg = (name: string, from: number) => {
  const shin = roll.all(`.rs-sb-${name}2 path`).at(-1)!;
  const thigh = roll.all(`.rs-sb-${name}1 > path`).at(-1)!;
  const knee = (t: Time) => roll.point(`.rs-sb-${name}2`, [0, 0], t);
  const tip = (t: Time) => farthest(roll.strokes(shin, t).flat(), knee(t));
  return { name, from, shin, thigh, knee, tip };
};
type Leg = ReturnType<typeof leg>;
type Three = [number, number, number];
const [H, N, F] = [leg("h", 0), leg("n", 0), leg("f", 0)];
const [K, M, G] = [leg("k", STEP / 2), leg("m", STEP / 2), leg("g", STEP / 2)];
const LEGS = [H, N, F, K, M, G];

const ground = pose.dashesOf(roll, ".rs-sb-sand");
const FLOOR = roll.all(".rs-sb-floor")[0]!;
/** The upper edge of the ground. */
const TOP = roll.box(FLOOR, 0).top - widthOf(roll, FLOOR) / 2;
/** How far a foot is above what it stands on: the ground for the forelegs, the ball for the others. */
const above = (one: Leg, t: Time) => {
  if (one === F || one === G) return TOP - one.tip(t)[1];
  return distance(one.tip(t), ball().middle) - ball().radius;
};
/** Where a foot is on what it stands on, whatever that has moved. */
function on(one: Leg, t: number): Point {
  const [x, y] = one.tip(t);
  if (one === F || one === G) return [x - ground.at(t), y];
  const [cx, cy] = ball().middle;
  const back = Math.atan2(y - cy, x - cx) - (turnOf(roll.matrix(SPIN, t)) * Math.PI) / 180;
  const out = distance([x, y], [cx, cy]);
  return [out * Math.cos(back), out * Math.sin(back)];
}
const carries = (one: Leg, t: number) => distance(on(one, t), on(one, t + 0.01)) < 0.2;

describe("Sacred scarab", () => {
  describeSpinnerContract(SacredScarabSpinner, SACRED_SCARAB_INFO, {
    spec: "095-sacred-scarab",
    scientificName: "Scarabaeus sacer",
    behaviors: CYCLES,
    morphs: ["normal"],
    primary: "body",
    secondary: "ball",
    paper: ["rim", "line", "ball"],
    leavesFrame: ".rs-sb-floor", // the ground runs on
  });

  it("FR-001, FR-003: rolls head down, the rear against a ball about as wide as the beetle is long", () => {
    for (const t of EVERY) {
      const crown = roll.strokes(HEAD, t).flat();
      const cases = roll.strokes(TRUNK[0], t).flat();
      const head = middleOf(crown);
      const rear = farthest(cases, head);
      const tilt = (Math.atan2(head[1] - rear[1], rear[0] - head[0]) * 180) / Math.PI;
      expect(tilt, `tilt at ${t}`).toBeGreaterThan(35);
      expect(tilt, `tilt at ${t}`).toBeLessThan(70);
      const { middle, radius } = ball();
      expect(head[0]).toBeLessThan(middle[0] - radius);
      expect(cases.some((at) => distance(at, middle) < radius)).toBe(true);
      const share = (2 * radius) / distance(rear, farthest(crown, rear));
      expect(share).toBeGreaterThan(0.8);
      expect(share).toBeLessThan(1.6);
    }
  });

  it.each([
    ["roll", roll, HEAD, TRUNK[1], 0],
    ["turn", turn, TURNED[0], TURNED[1], 0],
    ["turn, from the front,", turn, TURNED[0], TURNED[1], FRONT],
  ] as const)(
    "FR-002, FR-008: in %s the head has six even teeth, away from the body",
    (_, p, crown, neck, t) => {
      const outline = p.strokes(crown, t)[0]!;
      const [middle, body] = [middleOf(outline), middleOf(p.strokes(neck, t).flat())];
      const six = teeth(outline);
      expect(six).toHaveLength(6);
      for (const at of six.slice(1, -1))
        expect(distance(at, body)).toBeGreaterThan(distance(middle, body));
      // A horn would be a tooth longer than the others
      const reach = six.map((at) => distance(at, middle));
      expect(Math.max(...reach) / Math.min(...reach)).toBeLessThan(2);
      expect(p.seen(crown, "fill", t)).toBe(true);
    },
  );

  it("FR-002, FR-008: the shins of the forelegs have four teeth, one of them at the end, and no foot", () => {
    for (const one of [F, G]) {
      expect(roll.all(`.rs-sb-${one.name}2 path`)).toEqual([one.shin]);
      const [[kx, ky], tip] = [one.knee(0), one.tip(0)];
      const length = distance([kx, ky], tip);
      const off = ([x, y]: Point) =>
        Math.abs((tip[0] - kx) * (y - ky) - (tip[1] - ky) * (x - kx)) / length;
      const edge = teeth(roll.strokes(one.shin, 0)[0]!).filter((at) => off(at) > 3.5);
      expect(edge, `edge of ${one.name}`).toHaveLength(3);
      for (const at of edge) expect(distance(at, [kx, ky])).toBeLessThan(length);
    }
  });

  it("FR-002: six legs are seen, joined to the body and at the knee, the near middle one by a thigh in sight", () => {
    for (const one of LEGS)
      for (const t of EVERY) {
        const where = `${one.name} at ${t}`;
        const [hip, knee] = roll.strokes(one.thigh, t)[0] as [Point, Point];
        const body = TRUNK.map((part) => roll.strokes(part, t)[0]!);
        const free = range(0, 1, 0.05).filter((s) => {
          const at: Point = [hip[0] + s * (knee[0] - hip[0]), hip[1] + s * (knee[1] - hip[1])];
          return !body.some((outline) => isInside(at, outline));
        });
        expect(free, where).not.toContain(0);
        if (one === M) expect((free.length / 21) * distance(hip, knee), where).toBeGreaterThan(4);
        expect(distance(knee, one.knee(t)), where).toBeLessThan(0.1);
        for (const part of [one.thigh, one.shin])
          expect(roll.seen(part, "stroke", t), where).toBe(true);
      }
  });

  it("FR-004: the ball turns once, away from the beetle, on the ground, which passes as it rolls", () => {
    for (const t of moments(CYCLES.roll, 0.1)) {
      const angle = (turnOf(roll.matrix(SPIN, t)) - turnOf(roll.matrix(SPIN, 0)) + 360) % 360;
      expect(angle, `turned at ${t}`).toBeCloseTo((360 * t) / CYCLES.roll, 1);
      const laps =
        (ground.at(t) - ground.at(0) + (angle * Math.PI * ball().radius) / 180) / ground.repeat;
      expect(Math.abs(laps - Math.round(laps)), `slides at ${t}`).toBeLessThan(0.005);
      expect(ball(roll, t).middle[0]).toBeCloseTo(ball().middle[0]);
    }
    expect(Math.abs(ball().middle[1] + ball().radius - TOP)).toBeLessThan(0.3);
  });

  it("FR-005: a foot keeps still on the ground or on the ball while it carries, and lifts after it", () => {
    for (const one of LEGS) {
      for (const t of range(one.from, one.from + CARRY, 0.03)) {
        expect(distance(on(one, t), on(one, one.from)), `${one.name} at ${t}`).toBeLessThan(1.1);
        expect(above(one, t), `${one.name} at ${t}`).toBeLessThan(1.5);
      }
      const swing = range(one.from + CARRY + 0.03, one.from + STEP, 0.03).map((t) => above(one, t));
      expect(Math.max(...swing), one.name).toBeGreaterThan(above(one, one.from) + 1);
    }
  });

  it("FR-005: the far hind leg lies low along the ball, and at rest three legs push while three swing", () => {
    for (const t of EVERY) {
      const knee = distance(K.knee(t), ball().middle) / ball().radius;
      expect(knee, `knee at ${t}`).toBeGreaterThan(1);
      expect(knee, `knee at ${t}`).toBeLessThan(1.25);
    }
    for (const [i, one] of LEGS.entries()) {
      const middle = one.from + (i < 3 ? (CARRY + STEP) / 2 : CARRY / 2);
      expect(distance(one.tip("rest"), one.tip(middle)), one.name).toBeLessThan(1);
    }
  });

  it("FR-006: the forelegs step in turn, a middle leg with the hind leg of the other side", () => {
    for (const t of range(0, STEP - 0.01, 0.01)) {
      expect(carries(F, t) || carries(G, t), `a foreleg stands at ${t}`).toBe(true);
      expect(carries(H, t), `near hind and far middle leg at ${t}`).toBe(carries(N, t));
      expect(carries(K, t), `far hind and near middle leg at ${t}`).toBe(carries(M, t));
    }
  });

  describe("FR-007: turn", () => {
    const boxes = (t: Time) => TURNED.map((part) => turn.box(part, t)) as [Box, Box, Box];
    const heading = (t: Time) => {
      const [head, neck, cases] = boxes(t).map(({ x }) => x - ball(turn, t).middle[0]) as Three;
      if (t !== "rest" && boxes(t + 0.02)[0].x !== boxes(t)[0].x) return "between";
      if (Math.max(...[head, neck, cases].map(Math.abs)) < 0.5) return "front";
      if (head < neck - 5 && neck < cases - 8) return "left";
      return head > neck + 5 && neck > cases + 8 ? "right" : "askew";
    };
    /** The six legs: where the drawn shin or foot begins and ends. */
    const LIMBS = turn.all(".rs-sb-top .rs-sb-saw, .rs-sb-top .rs-sb-foot:last-child");
    const tipOf = (limb: Element, t: Time): Point => {
      const line = turn.strokes(limb, t)[0]!;
      return limb.matches(".rs-sb-saw") ? farthest(line, turn.point(limb, [0, 0], t)) : line[0]!;
    };

    it("faces left, the viewer, right, the viewer and left, and stands on the ball at each", () => {
      const pauses = pose
        .runs(moments(CYCLES.turn, 0.02), heading)
        .filter((r) => r.is !== "between");
      expect(pauses.map((r) => r.is)).toEqual(["left", "front", "right", "front", "left"]);
      expect(heading("rest")).toBe("left");
      for (const { from, to } of pauses.slice(1, 4)) expect(to - from).toBeGreaterThan(0.3);
      for (const t of ["rest" as const, ...pauses.flatMap(({ from, to }) => [from, to])]) {
        const domes = TURNED.slice(1).map((dome) => turn.strokes(dome, t)[0]!);
        const seen = LIMBS.map((limb) => tipOf(limb, t)).filter(
          (tip) => !domes.some((dome) => isInside(tip, dome)),
        );
        expect(seen.length, `feet that are seen at ${t}`).toBeGreaterThanOrEqual(4);
        for (const tip of seen) {
          expect(distance(tip, ball(turn).middle), `foot at ${t}`).toBeLessThan(ball(turn).radius);
          expect(tip[1], `foot at ${t}`).toBeLessThan(ball(turn).middle[1]);
        }
      }
    });

    it("is wide and low from the front, with a small low head and the forelegs bowed out to both sides", () => {
      const [head, neck, cases] = boxes(FRONT);
      expect(neck.width).toBeGreaterThan(1.2 * (head.bottom - cases.top));
      expect(neck.width / cases.width).toBeGreaterThan(0.9);
      expect(head.width / neck.width).toBeGreaterThan(0.5);
      expect(head.width / neck.width).toBeLessThan(0.75);
      expect(head.bottom).toBeGreaterThan(neck.bottom + 2);
      const rakes = LIMBS.filter((limb) => limb.matches(".rs-sb-saw"));
      const out = rakes.map((rake) => {
        const [tip, knee] = [tipOf(rake, FRONT), turn.point(rake, [0, 0], FRONT)];
        const way = Math.sign(tip[0] - neck.x);
        expect(turn.seen(rake, "fill", FRONT)).toBe(true);
        expect(way * (tip[0] - neck.x)).toBeGreaterThan(neck.width / 2 + 1);
        expect(way * (knee[0] - tip[0])).toBeGreaterThan(0);
        expect(tip[1]).toBeGreaterThan(knee[1] + 10);
        return way;
      });
      expect(out.sort()).toEqual([-1, 1]);
    });

    it("turns in steps: a foot that changes its place is lifted, and at least three stand meanwhile", () => {
      const [times, next] = [moments(CYCLES.turn, 0.015), (t: number) => (t + 0.015) % CYCLES.turn];
      const moves = (limb: Element, t: number) =>
        distance(tipOf(limb, t), tipOf(limb, next(t))) > 1e-3;
      for (const t of times)
        expect(LIMBS.filter((limb) => moves(limb, t)).length, `at ${t}`).toBeLessThanOrEqual(3);
      for (const limb of LIMBS) {
        const steps = pose.runs(times, (t) => moves(limb, t)).filter((r) => r.is);
        expect(steps.length).toBeGreaterThanOrEqual(2);
        for (const { from, to } of steps) {
          const heights = [from, (from + to + 0.015) / 2, next(to)].map((t) => tipOf(limb, t)[1]);
          const [a, half, b] = heights as Three;
          expect((a + b) / 2 - half, `lifted from ${from} to ${to}`).toBeGreaterThan(3);
        }
      }
    });

    it("keeps level on top of the ball, which keeps still", () => {
      const top = ball(turn).middle[1] - ball(turn).radius;
      for (const t of ["rest" as const, ...moments(CYCLES.turn, 0.1)]) {
        for (const dome of TURNED.slice(1)) {
          expect(turnOf(turn.matrix(dome, t)), `${dome} at ${t}`).toBeCloseTo(0);
          expect(Math.abs(turn.box(dome, t).bottom - top), `${dome} at ${t}`).toBeLessThan(4);
        }
        expect(turnOf(turn.matrix(SPIN, t))).toBeCloseTo(turnOf(turn.matrix(SPIN, "rest")));
        expect(turn.value(".rs-sb-sand", "stroke-dashoffset", t) ?? "0").toMatch(/^0/);
      }
    });
  });

  it("FR-009: a nearly black beetle with a rim for dark pages, and a brown ball with uneven marks", () => {
    const paint = pose.painter(setup({}).frame);
    for (const part of [".rs-sb-body", ".rs-sb-saw"]) {
      expect(luminance(paint(part)), part).toBeLessThan(0.06);
      expect(chroma(paint(part)), part).toBeLessThan(30);
    }
    expect(contrast(paint(".rs-sb-hem"), "#0d1117")).toBeGreaterThan(4.5);
    expect(roll.value(HEAD, "stroke", 0)).toBe(paint(".rs-sb-hem"));
    const [red, green, blue] = channels(paint(BALL));
    expect(red).toBeGreaterThan(green + 25);
    expect(green).toBeGreaterThan(blue + 25);
    expect(contrast(paint(BALL), paint(".rs-sb-body"))).toBeGreaterThan(1.7);
    const [straw, brown, dent] = [".rs-sb-straw", BALL, ".rs-sb-dent"].map((part) => paint(part));
    expect(luminance(straw!)).toBeGreaterThan(luminance(brown!));
    expect(luminance(brown!)).toBeGreaterThan(luminance(dent!));
    expect(contrast(straw!, brown!)).toBeGreaterThan(1.8);
    expect(contrast(brown!, dent!)).toBeGreaterThan(1.4);
    const dents = roll.strokes(".rs-sb-dent", 0).map((dent) => pose.boxOf(dent));
    for (const { x, y } of dents) expect(distance([x, y], ball().middle)).toBeGreaterThan(10);
    const [big, next] = dents.map(({ width, height }) => width * height).sort((a, b) => b - a);
    expect(big! / next!).toBeGreaterThan(4);
    const straws = roll.strokes(".rs-sb-straw", 0).map((line) => distance(line[0]!, line.at(-1)!));
    expect(straws.length).toBeGreaterThanOrEqual(4);
    expect(Math.max(...straws) / Math.min(...straws)).toBeGreaterThan(3);
    expect(widthOf(roll, ".rs-sb-straw")).toBeGreaterThanOrEqual(1.5);
  });

  it("FR-010: in mono the ball is paper with a ring and marks in ink, and paper lines part the beetle from it", () => {
    const { frame } = setup(MONO);
    const [mono, paint] = [pose.poseOf(frame), pose.painter(frame)];
    const [paper, ink] = [mono.value(BALL, "fill", 0), paint(HEAD, ".rs-sb-dent", ".rs-sb-straw")];
    expect(paper).not.toBe(ink);
    expect(mono.value(BALL, "stroke", 0)).toBe(ink);
    expect(widthOf(mono, BALL)).toBeGreaterThanOrEqual(3);
    const hems = mono.all(".rs-sb-h1 .rs-sb-hem, .rs-sb-m1 .rs-sb-hem");
    const limbs = mono.all(".rs-sb-h1 path, .rs-sb-m1 path").filter((at) => !hems.includes(at));
    expect(limbs).toHaveLength(6);
    for (const limb of limbs) {
      const hem = hems.find((part) => part.getAttribute("d") === limb.getAttribute("d"))!;
      expect([mono.value(limb, "stroke", 0), mono.value(hem, "stroke", 0)]).toEqual([ink, paper]);
      expect(widthOf(mono, hem) - widthOf(mono, limb)).toBeGreaterThanOrEqual(1.6);
      expect(pose.isOver(limb, hem) && pose.isOver(hem, mono.all(BALL)[0]!)).toBe(true);
    }
    const above = pose.poseOf(setup({ ...MONO, behavior: "turn" }).frame);
    for (const [p, parts] of [
      [mono, ".rs-sb-trunk > .rs-sb-body"],
      [above, ".rs-sb-top .rs-sb-body"],
    ] as const)
      for (const part of p.all(parts)) {
        expect(p.value(part, "stroke", 0)).toBe(paper);
        expect(widthOf(p, part)).toBeGreaterThanOrEqual(1);
        expect(pose.isOver(part, p.all(BALL)[0]!)).toBe(true);
      }
  });
});
