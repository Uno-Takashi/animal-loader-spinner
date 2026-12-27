import { describe, expect, it } from "vitest";
import * as species from "../../src/birds/rock-pigeon";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, channelSum, contrast, spinnerSetup } from "../helpers";
import * as poses from "../pose";
import { type Point, type Time, distance, expectPlanted, isInside, moments, spread } from "../pose";

// Spec: specs/103-rock-pigeon/spec.md. The look is verified with the videos and stills attached to the PR.

const { ROCK_PIGEON_INFO, RockPigeonSpinner } = species;
const setup = spinnerSetup(RockPigeonSpinner);
const CYCLE = { walk: 2, "bow-coo": 3 } as const;
type Behavior = keyof typeof CYCLE;
const BEHAVIORS = Object.keys(CYCLE) as Behavior[];
const times = (behavior: Behavior): Time[] => ["rest", ...moments(CYCLE[behavior])];

/** The parts of the bird itself; the copy before it is its outline. */
const BIRD = ".rs-pn-rim + .rs-pn-trunk";
const part = (name: string) => `${BIRD} .rs-pn-${name}`;
const BARS = "bar:not(.rs-pn-check)";
const LEGS = { near: ".rs-pn-far + .rs-pn-knee", far: ".rs-pn-far > .rs-pn-knee" } as const;
const SIDES = ["near", "far"] as const;
type Side = (typeof SIDES)[number];

/** Where an outline crosses a level or, with `axis` 0, an upright line. */
const crossings = (outline: Point[], at: number, axis: 0 | 1 = 1): number[] =>
  outline.flatMap((b, i) => {
    const a = outline.at(i - 1) as Point;
    const [from, to] = axis ? [a[0], b[0]] : [a[1], b[1]];
    const share = (at - a[axis]) / (b[axis] - a[axis]);
    return a[axis] > at !== b[axis] > at ? [from + share * (to - from)] : [];
  });

/** How far one channel of a color is above the two others: 0 for red, 1 for green. */
const above = (hex: string, channel: 0 | 1) =>
  channels(hex)[channel] - Math.max(...channels(hex).filter((_, i) => i !== channel));

/** Where the parts of the spinner are in one behavior. */
function scene(behavior: Behavior) {
  const { frame } = setup({ behavior });
  const pose = poses.poseOf(frame);
  const points = (name: string, time: Time) => poses.outline(pose, part(name), time);
  const box = (name: string, time: Time) => pose.box(part(name), time);
  const billTip = (time: Time) =>
    points("bill", time).reduce((a, b) => (b[0] + b[1] > a[0] + a[1] ? b : a));
  /** The joints of a leg, read from its lines, its four toes, and the feathered part above them. */
  const leg = (side: Side, time: Time) => {
    const paths = pose.all(`${LEGS[side]} path`).map((path) => pose.strokes(path, time));
    const [toes = [], shank = [], feathers = []] = paths;
    const [ankle, ball] = [shank[0]?.[0], shank[0]?.at(-1)] as [Point, Point];
    const lowest = Math.max(...toes.flat().map(([, y]) => y));
    const knee = pose.point(LEGS[side], [57, 61], time);
    return {
      knee,
      ankle,
      ball,
      toes: toes as [Point, Point][],
      feathers: feathers[0] as Point[],
      lowest,
    };
  };
  const ground = poses.dashesOf(pose, ".rs-pn-ground");
  const groundY = pose.box(".rs-pn-ground", "rest").y;
  return { frame, pose, points, box, billTip, leg, ground, groundY };
}

/** The walk, with the times its drawing gives: when the head is held and thrust, and when each foot is down. */
function walking() {
  const walk = scene("walk");
  const { billTip, leg, ground } = walk;
  /** The stretches in which a part keeps its place over the ground, and those in which it does not. */
  const holds = (part: (t: number) => Point) =>
    poses.runs(moments(2, 0.01).slice(0, -1), (t) => {
      const passed = ground.at(t + 0.01) - ground.at(t);
      return Math.abs(part(t + 0.01)[0] - part(t)[0] - passed) < 0.1;
    });
  const stance = (side: Side) => {
    const found = holds((t) => leg(side, t).toes[0]?.[1] as Point).find((h) => h.is && h.from > 0);
    return { down: found?.from ?? Number.NaN, off: (found?.to ?? Number.NaN) + 0.01 };
  };
  return { ...walk, head: holds(billTip), near: stance("near"), far: stance("far") };
}

describe("Rock pigeon", () => {
  describeSpinnerContract(RockPigeonSpinner, ROCK_PIGEON_INFO, {
    spec: "103-rock-pigeon",
    scientificName: "Columba livia",
    behaviors: CYCLE,
    morphs: ["blue-bar", "checker", "ash-red", "spread", "white"],
    primary: "body",
    secondary: "bar",
    paper: ["bar", "line", "cere", "eye"],
    paperOf: { spread: ["line", "cere", "eye"], white: ["line", "cere", "eye"] },
  });

  it("FR-001: a small head on a plump body, and a wing that ends just before the tail", () => {
    const { box, points, billTip, groundY } = scene("walk");
    for (const time of ["rest", 0] as const) {
      const [body, head] = [box("body", time), box("head", time)];
      const [wing, tail] = [box("wing", time), box("fan", time)];
      const length = billTip(time)[0] - tail.left;
      expect(Math.abs((groundY - head.top) / length - 0.775)).toBeLessThan(0.075);
      expect(head.width / length).toBeLessThan(0.2);
      expect(Math.abs(head.width - head.height)).toBeLessThan(2);
      expect(body.height / length).toBeGreaterThan(0.33);
      expect(head.bottom).toBeLessThan(body.top);
      expect(tail.right).toBeGreaterThan(body.left + 5);
      expect(Math.abs(wing.left - tail.left - 7)).toBeLessThan(4);
      // The neck, at its end on the breast and below the head
      const width = (level: number) => spread(crossings(points("neck", time), level));
      const [, border] = points("gloss", time) as [Point, Point];
      expect(width(border[1] - 0.5)).toBeGreaterThan(1.5 * width(head.bottom + 1.5));
    }
  });

  it("FR-001: throat and breast are one line without a dent, wherever the head is", () => {
    for (const behavior of BEHAVIORS) {
      const { box, points, pose } = scene(behavior);
      const parts = ["neck", "gloss", "crop", "body"].filter((n) => pose.opacity(part(n), "rest"));
      for (const time of times(behavior)) {
        const [head, body] = [box("head", time), box("body", time)];
        const lines = parts.map((name) => points(name, time));
        const front = (level: number) => Math.max(...lines.flatMap((l) => crossings(l, level)));
        // While the neck turns down past the breast, there is a small hollow under the chin
        const turning = head.bottom > body.top + 2 && head.top < body.top - 1;
        for (const level of poses.range(head.bottom + 4, 62)) {
          const dent = (front(level - 3) + front(level + 3)) / 2 - front(level);
          expect(dent, `${behavior}, ${level} at ${time}`).toBeLessThan(turning ? 0.5 : 0.2);
        }
      }
    }
  });

  it("FR-002, FR-009: a short, slender bill with a cere, a round eye, and no comb", () => {
    const { pose, box, points, billTip } = scene("walk");
    const [head, bill, cere] = [box("head", 0), box("bill", 0), box("cere:not(circle)", 0)];
    expect(Math.abs((billTip(0)[0] - head.right) / head.width - 0.45)).toBeLessThan(0.1);
    const base = ["bill", "cere:not(circle)"].flatMap((name) =>
      crossings(points(name, 0), head.right + 1, 0),
    );
    expect(spread(base)).toBeLessThan(head.height / 3);
    expect(bill.left).toBeLessThan(head.right);
    expect(cere.right).toBeLessThan(head.right + bill.width / 2);
    expect(cere.y).toBeLessThan(bill.y);
    expect(pose.all(part("eye"))[0]?.tagName).toBe("circle");
    expect(isInside([box("pupil", 0).x, box("pupil", 0).y], points("eye", 0), 1)).toBe(true);
    for (const time of times("walk")) expect(pose.box(BIRD, time).top).toBe(box("head", time).top);
  });

  it("FR-003: two legs that hang together, the ankle behind, three toes forward and one back", () => {
    const walk = walking();
    for (const behavior of BEHAVIORS) {
      const { frame, pose, points, leg } = scene(behavior);
      for (const side of SIDES) {
        for (const time of times(behavior)) {
          const { knee, ankle, ball, toes, feathers } = leg(side, time);
          expect(isInside(knee, points("body", time))).toBe(true);
          expect(isInside(ankle, feathers)).toBe(true);
          expect(distance(knee, ankle)).toBeGreaterThan(distance(ankle, ball));
          // How far the ankle is behind the line from the knee to the ball of the foot
          const [u, v] = [ball[0] - knee[0], ball[1] - knee[1]];
          const behind = (u * (ankle[1] - knee[1]) - v * (ankle[0] - knee[0])) / Math.hypot(u, v);
          expect(behind).toBeGreaterThan(1.5);
          for (const [root] of toes) expect(distance(root, ball)).toBeLessThan(0.01);
        }
        const { ball, toes } = leg(side, behavior === "walk" ? walk[side].down + 0.2 : 0);
        const reach = toes.map(([, [x]]) => Math.sign(Math.trunc((x - ball[0]) / 2)));
        expect(reach).toEqual([1, 1, 1, -1]);
      }
      // Feathered above, bare below
      const thigh = poses.paintOf(pose, `${LEGS.near} .rs-pn-thigh`);
      expect(thigh).toBe(poses.paintOf(pose, part("body")));
      expect(above(poses.painter(frame)(`${LEGS.near} .rs-pn-foot`), 0)).toBeGreaterThan(100);
    }
  });

  it("FR-004: a foot on the ground keeps its place on it, then swings forward above it", () => {
    const walk = walking();
    const { leg, ground, groundY } = walk;
    for (const side of SIDES) {
      const { down, off } = walk[side];
      const { repeat } = ground;
      expect(off - down).toBeGreaterThan(0.6);
      const tip = (t: number) => leg(side, t).toes[0]?.[1] as Point;
      expectPlanted(tip, ground.at, { from: down, to: off, slack: 0.5, repeat });
      // Flat at first, then it rolls over its toes
      const flat = { from: down, to: down + 0.42, slack: 0.35, repeat };
      expectPlanted((t) => leg(side, t).ball, ground.at, flat);
      const standing = leg(side, down).lowest;
      expect(Math.abs(standing - groundY)).toBeLessThan(3);
      const swing = poses.range(2, 8).map((i) => leg(side, off + i * 0.034));
      for (const { lowest } of swing) expect(lowest).toBeLessThan(standing - 1);
      expect(tip(off + 0.3)[0] - tip(off)[0]).toBeGreaterThan(20);
    }
    // The pose of reduced motion has the legs apart
    expect(leg("near", "rest").ball[0] - leg("far", "rest").ball[0]).toBeGreaterThan(12);
  });

  it("FR-005, FR-006: the head stands still over the ground, then is thrust forward, once a step", () => {
    const { pose, billTip, ground, head, near, far } = walking();
    expect(head.map(({ is }) => is)).toEqual([true, false, true, false, true, false, true, false]);
    const phase = (a: number, b: number) => Math.abs(a - b - Math.round(a - b));
    for (const [i, { is, from, to }] of head.entries()) {
      if (is) {
        expectPlanted(billTip, ground.at, { from, to, slack: 0.1, repeat: ground.repeat });
        expect(Math.abs((to - from) / 0.5 - 0.6)).toBeLessThan(0.05);
        continue;
      }
      expect(billTip(to)[0] - billTip(from)[0]).toBeGreaterThan(12);
      // Both feet are down: one is set down as the thrust begins, the other leaves the ground as it ends
      const [set, lifted] = i % 4 === 1 ? [far, near] : [near, far];
      expect(phase(set.down, from)).toBeLessThan(0.03);
      expect(phase(lifted.off, to)).toBeLessThan(0.04);
    }
    expect(billTip("rest")).toEqual(billTip(0));
    for (const time of times("walk")) {
      expect(billTip(time)[1]).toBeCloseTo(billTip(0)[1], 5);
      expect(poses.turnOf(pose.matrix(part("skull"), time))).toBe(0);
    }
  });

  it("FR-006: the neck stays joined to the head and to the body", () => {
    for (const behavior of BEHAVIORS) {
      const { points } = scene(behavior);
      for (const time of times(behavior)) {
        const neck = points("neck", time);
        const [nape, throat] = [neck[0], neck.at(-2)] as [Point, Point];
        const top: Point = [(nape[0] + throat[0]) / 2, (nape[1] + throat[1]) / 2];
        expect(isInside(top, points("head", time), 2), `${behavior} ${time}`).toBe(true);
        const body = points("body", time);
        const inBody = points("gloss", time).filter((p) => isInside(p, body, 2));
        expect(inBody.length, `${behavior} ${time}`).toBeGreaterThan(8);
      }
    }
  });

  it("FR-007: upright with the tail on the ground, down into the bow, low for a second, and up", () => {
    const { pose, points, box, leg, groundY } = scene("bow-coo");
    /** How far the back rises from the rump to the shoulder, in degrees: the first curve of the body. */
    const back = (time: Time) => {
      const [shoulder, rump] = [0, 16].map((i) => points("body", time)[i]) as [Point, Point];
      return (Math.atan2(rump[1] - shoulder[1], shoulder[0] - rump[0]) * 180) / Math.PI;
    };
    const phase = (t: Time) => {
      const [head, body] = [box("head", t), box("body", t)];
      if (head.bottom < body.top + 2 && back(t) > 40) return "upright";
      return head.top > body.top - 1 && back(t) < 30 ? "low" : "between";
    };
    const phases = poses.runs(moments(3, 0.02), phase);
    expect(phases.map((p) => p.is).join()).toBe("upright,between,low,between,upright");
    const [upright, , low] = phases as [(typeof phases)[0], unknown, (typeof phases)[0]];
    expect(low.from - upright.to).toBeLessThan(0.5);
    expect(Math.abs(low.to - low.from - 1)).toBeLessThan(0.3);
    const air = (t: Time) => groundY - box("fan", t).bottom;
    for (const t of ["rest", 0, 0.5, 1] as const) {
      expect(phase(t)).toBe("upright");
      expect(Math.abs(air(t))).toBeLessThan(2);
    }
    for (const t of poses.range(low.from, low.to, 0.1)) {
      const [head, body] = [box("head", t), box("body", t)];
      expect(head.bottom).toBeLessThan(body.bottom);
      expect(head.right).toBeGreaterThan(body.right + 5);
      expect(box("bill", t).bottom).toBeLessThan(groundY - 15);
      expect(Math.abs(air(t) - 3)).toBeLessThan(3);
    }
    for (const side of SIDES) {
      expect(pose.motion(LEGS[side])).toBeUndefined();
      expect(Math.abs(leg(side, "rest").lowest - groundY)).toBeLessThan(3);
    }
  });

  it("FR-008: the neck is swollen and pulses, and the tail is fanned, in the courtship only", () => {
    const [walk, bow] = [scene("walk").pose, scene("bow-coo").pose];
    const swell = (pose: typeof walk, time: Time) => {
      const [a, b] = pose.own(part("throat"), time);
      return Math.hypot(a, b);
    };
    const fan = (pose: typeof walk, time: Time) =>
      pose.all(part("tail")).map((f) => poses.turnOf(pose.matrix(f, time, part("fan"))));
    for (const time of times("walk")) {
      expect(swell(walk, time)).toBeCloseTo(1, 5);
      expect(walk.opacity(part("crop"), time)).toBe(0);
      expect(spread(fan(walk, time))).toBe(0);
    }
    for (const time of times("bow-coo")) {
      expect(swell(bow, time)).toBeGreaterThan(1.12);
      expect(bow.opacity(part("crop"), time)).toBe(1);
      expect(fan(bow, time).map(Math.round)).toEqual([-20, -10, 0]);
    }
    // The breast swells beyond the body it lies on
    for (const time of ["rest", 0.51] as const)
      expect(bow.box(part("crop"), time).right).toBeGreaterThan(
        bow.box(part("body"), time).right + 1,
      );
    const color = poses.painter(setup({ behavior: "bow-coo" }).frame);
    expect(color(part("crop"))).toBe(color(part("body")));
    // One pulse while it is upright, one while it is low
    const pulse = (peak: number, t: number) => swell(bow, peak) - swell(bow, t);
    for (const t of [0, 1.02]) expect(pulse(0.51, t)).toBeGreaterThan(0.05);
    for (const t of [1.62, 2.4]) expect(pulse(2.01, t)).toBeGreaterThan(0.05);
  });

  it("FR-010: gray with two dark bars, green above purple on the neck, and the other morphs as named", () => {
    const paints = (morph: species.RockPigeonMorph) => {
      const { frame } = setup({ morph });
      const of = (name: string) => poses.painter(frame)(part(name));
      const checks = poses.poseOf(frame).opacity(part("check"), "rest");
      return { of, checks };
    };
    const [bar, checker, ash] = [paints("blue-bar"), paints("checker"), paints("ash-red")];
    const [black, white] = [paints("spread"), paints("white")];
    for (const { of } of [bar, checker, black]) {
      expect(above(of("neck"), 1)).toBeGreaterThan(15);
      const [red, green, blue] = channels(of("gloss"));
      expect(Math.min(red, blue)).toBeGreaterThan(green + 30);
    }
    for (const { of } of [bar, checker]) {
      expect(spread(channels(of("body")))).toBeLessThan(50);
      expect(channelSum(of("wing"))).toBeGreaterThan(channelSum(of("body")) + 100);
      expect(channelSum(of("head"))).toBeLessThan(channelSum(of("body")) - 80);
      for (const dark of [BARS, "band"]) expect(channelSum(of(dark))).toBeLessThan(200);
      expect(channels(of("eye"))[0] - channels(of("eye"))[2]).toBeGreaterThan(150);
    }
    expect([bar, checker, ash, black, white].map((m) => m.checks)).toEqual([0, 1, 0, 0, 0]);
    expect(above(ash.of(BARS), 0)).toBeGreaterThan(80);
    expect(above(ash.of("head"), 0)).toBeGreaterThan(50);
    expect(channelSum(ash.of("wing"))).toBeGreaterThan(600);
    for (const m of [ash, black, white]) expect(m.of("band")).toBe(m.of("tail"));
    for (const m of [black, white]) expect(m.of(BARS)).toBe(m.of("wing"));
    for (const name of ["body", "wing", "head", "tail"])
      expect(channelSum(white.of(name)) - channelSum(black.of(name))).toBeGreaterThan(450);
    expect(channelSum(white.of("eye"))).toBeLessThan(200);
    expect(above(white.of("bill"), 0)).toBeGreaterThan(50);
  });

  it("FR-010: where bars, checks, the band of the tail and the green and purple of the neck are", () => {
    const { pose, box, points } = scene("walk");
    const bars = pose.strokes(part(BARS), 0);
    expect(bars).toHaveLength(2);
    for (const line of bars) {
      const [top, bottom] = [line[0], line.at(-1)] as [Point, Point];
      expect(bottom[1] - top[1]).toBeGreaterThan(12);
      expect(bottom[0]).toBeGreaterThan(top[0] + 5);
      expect((top[0] + bottom[0]) / 2).toBeLessThan(box("wing", 0).x + 0.15 * box("wing", 0).width);
      for (const point of line.slice(2, -2)) expect(isInside(point, points("wing", 0))).toBe(true);
    }
    const checks = pose.strokes(part("check"), 0);
    expect(checks).toHaveLength(2);
    // In front of the first bar, at every height
    for (const [x, y] of checks.flat())
      expect(x).toBeGreaterThan(Math.max(...crossings(bars[0] as Point[], y)) + 4);
    // The dark band is the last quarter of the tail
    const [tail, band] = [box("f2 .rs-pn-tail", 0), box("f2 .rs-pn-band", 0)];
    expect(band.left).toBe(tail.left);
    expect(band.width).toBeLessThan(0.3 * tail.width);
    // The green comes down the front of the neck from the chin, the purple follows
    const border = points("gloss", 0)[1] as Point;
    expect(border[1]).toBeGreaterThan(box("head", 0).bottom + 12);
    expect(distance(border, points("neck", 0).at(-18) as Point)).toBeLessThan(1);
  });

  it("FR-010: no purple shows behind the green, however far the neck turns", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, points } = scene(behavior);
      // The line around the shoulder of the wing covers half of its width more, up and forward
      const line = poses.strokeWidth(pose, part("edge"), 0) / 2 / Math.SQRT2;
      for (const time of times(behavior)) {
        const covered = ([x, y]: Point) =>
          isInside([x, y], points("neck", time)) ||
          [0, line].some((by) => isInside([x - by, y + by], points("wing", time)));
        // The rear edge of the purple, the line that closes its outline
        const [bottom, top] = points("gloss", time).slice(-2) as [Point, Point];
        expect(distance(top, bottom)).toBeGreaterThan(4);
        for (const share of poses.range(0, 1, 0.1)) {
          const along = (i: 0 | 1) => top[i] + share * (bottom[i] - top[i]);
          expect(covered([along(0), along(1)]), `${behavior}, ${share} at ${time}`).toBe(true);
        }
      }
    }
  });

  it("FR-010, FR-011: an outline parts the bird from the page, and paper lines show in mono", () => {
    const rim = ".rs-pn-rim .rs-pn-body";
    for (const [morph, page] of Object.entries({ white: "#ffffff", spread: "#0d1117" })) {
      const { frame } = setup({ morph: morph as "white" });
      expect(contrast(poses.painter(frame)(rim), page)).toBeGreaterThan(2);
      // Half of the line lies behind the bird
      expect(poses.strokeWidth(poses.poseOf(frame), rim, 0)).toBeGreaterThan(1.5);
    }
    const pose = poses.poseOf(setup(MONO).frame);
    const width = (line: string) => poses.strokeWidth(pose, part(line), 0);
    expect(width(BARS)).toBeGreaterThan(3);
    expect(width("edge")).toBeGreaterThan(1);
    expect(width("f3 .rs-pn-tail")).toBeGreaterThan(0.7);
  });
});
