import { describe, expect, it } from "vitest";
import {
  BLUE_FOOTED_BOOBY_INFO,
  type BlueFootedBoobyBehavior,
  BlueFootedBoobySpinner,
} from "../../src/birds/blue-footed-booby";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Target,
  type Time,
  boxOf,
  distance,
  expectPlanted,
  isInside,
  isOver,
  moments,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(BlueFootedBoobySpinner);
const CYCLES = { dance: 2.8, "sky-point": 4 } as const;
const BEHAVIORS = Object.keys(CYCLES) as BlueFootedBoobyBehavior[];
const pose = (behavior: BlueFootedBoobyBehavior) => poseOf(setup({ behavior }).frame);
const times = (behavior: BlueFootedBoobyBehavior, step?: number): Time[] => [
  "rest",
  ...moments(CYCLES[behavior], step),
];

/** The foot on the left and on the right of the picture. */
const FEET = [".rs-bf-l .rs-bf-web", ".rs-bf-r .rs-bf-web"] as const;
const BELLY = ".rs-bf-belly";
const BILL = ".rs-bf-bill";
const SKULL = "circle.rs-bf-neck";
const TAIL = ".rs-bf-tail .rs-bf-wing";
const VANE = ".rs-bf-vane";
/** The arm of the left and of the right wing. */
const ARMS = [".rs-bf-l .rs-bf-wing", ".rs-bf-trunk > .rs-bf-arm > .rs-bf-wing"] as const;
const ANKLE: Point = [58.5, 87];
const WRIST: Point = [60, 71.5];

/** The outline of a part, in the frame. */
const outline = (p: Pose, part: Target, t: Time) => p.strokes(part, t)[0] ?? [];
const ankle = (p: Pose, foot: string, t: Time) => p.point(foot, ANKLE, t);
const pointed = (p: Pose, t: Time) => turnOf(p.matrix(BILL, t));
const lean = (p: Pose, t: Time) => turnOf(p.matrix(BELLY, t));
/** The point of an outline that is farthest from another point. */
const farthest = (outline: Point[], from: Point) =>
  outline.reduce((a, b) => (distance(b, from) > distance(a, from) ? b : a));
const billTip = (p: Pose, t: Time) => farthest(outline(p, BILL, t), p.point(BILL, [50, 27], t));
/** Wrist and tip of a wing, the left one first. */
const wings = (p: Pose, t: Time) =>
  p.all(".rs-bf-hand").map((hand) => {
    const wrist = p.point(hand, WRIST, t);
    return { wrist, tip: farthest(outline(p, hand, t), wrist) };
  });
/** The stretches in which something holds, over one cycle from `from` on. */
const during = (cycle: number, from: number, holds: (t: number) => boolean) =>
  runs(
    moments(cycle, 0.02).map((t) => t + from),
    holds,
  ).filter((run) => run.is);
/** The stretches in which a foot is off the ground. */
const lifts = (p: Pose, foot: string, cycle: number, from = 0) =>
  during(cycle, from, (t) => ankle(p, foot, t)[1] < ANKLE[1] - 0.01);
/** Painted, opaque and at least `size` across. */
const expectShown = (p: Pose, part: Target, t: Time, size: number) => {
  const box = p.painted(part, t);
  expect(Math.max(box?.width ?? 0, box?.height ?? 0), `${part} at ${t}`).toBeGreaterThan(size);
  expect(p.opacity(part, t)).toBe(1);
};

describe("Blue-footed booby", () => {
  describeSpinnerContract(BlueFootedBoobySpinner, BLUE_FOOTED_BOOBY_INFO, {
    spec: "093-blue-footed-booby",
    scientificName: "Sula nebouxii",
    behaviors: CYCLES,
    morphs: ["normal"],
    primary: "body",
    secondary: "foot",
    paper: ["belly", "edge", "streak", "eye", "toe"],
  });

  it("FR-001: the breast to the viewer, the bill beyond it to the right, over half of the frame and more", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of times(behavior)) {
        const belly = p.box(BELLY, t);
        const [left, right] = FEET.map((foot) => ankle(p, foot, t)[0]);
        expect(left! < belly.x && belly.x < right!, `${behavior} at ${t}`).toBe(true);
        if (behavior === "dance") expect(billTip(p, t)[0]).toBeGreaterThan(belly.right);
      }
      const all = p.all("path").map((part) => p.painted(part, "rest"));
      const [from, to] = [all.map((b) => b!.left), all.map((b) => b!.right)];
      expect(Math.max(...to) - Math.min(...from)).toBeGreaterThan(50);
    }
  });

  it("FR-002: a long straight bill, a yellow eye in bare skin, and pale streaks on a brown head and neck", () => {
    const p = pose("dance");
    const [bill, skull] = [strokesOf(p.all(BILL)[0])[0] ?? [], p.box(SKULL, 0)];
    const tip = farthest(bill, [50, 27]);
    const base = bill.filter(([x]) => x < 58).map(([, y]) => y);
    const depth = Math.max(...base) - Math.min(...base);
    expect(tip[0] - 56).toBeGreaterThan(1.2 * skull.width);
    expect(tip[0] - 56).toBeGreaterThan(2 * depth);
    // Its middle runs straight from the base to the tip
    const middle = (x: number) => boxOf(bill.filter(([at]) => Math.abs(at - x) < 1)).y;
    for (const x of [61, 65, 69, 73]) {
      const straight = middle(57) + ((tip[1] - middle(57)) * (x - 57)) / (tip[0] - 57);
      expect(Math.abs(middle(x) - straight), `the bill at x ${x}`).toBeLessThan(1.5);
    }
    for (const part of [".rs-bf-iris", ".rs-bf-pupil", ".rs-bf-skin", SKULL])
      expectShown(p, part, "rest", 2.5);
    for (const [inner, outer] of [
      [".rs-bf-pupil", ".rs-bf-iris"],
      [".rs-bf-iris", ".rs-bf-skin"],
    ] as const)
      for (const point of outline(p, inner, 0))
        expect(isInside(point, outline(p, outer, 0)), `${inner} in ${outer}`).toBe(true);
    // Every streak lies on brown
    const brown = p.all(".rs-bf-neck").map((part) => outline(p, part, 0));
    const streaks = p.all(".rs-bf-streak").flatMap((part) => p.strokes(part, 0));
    expect(streaks).toHaveLength(6);
    const bare = streaks.flat().filter((point) => !brown.some((part) => isInside(point, part)));
    expect(bare).toEqual([]);
    // The neck ends in points on the breast
    const [hem = []] = strokesOf(p.all("path.rs-bf-neck")[0]);
    const points = hem.filter(
      ([, y], i) => y > 44 && y > (hem[i - 1]?.[1] ?? 99) && y > (hem[i + 1]?.[1] ?? 99),
    );
    expect(points.length).toBeGreaterThanOrEqual(3);
  });

  it("FR-003: a white tail with narrow brown edges, behind the hip and low in the dance, raised in sky-point", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const front of [BELLY, ...ARMS])
        expect(isOver(p.all(front)[0]!, p.all(TAIL)[0]!), front).toBe(true);
      const [white, all] = [VANE, TAIL].map((part) => boxOf(strokesOf(p.all(part)[0])[0] ?? []));
      expect(white!.height / all!.height).toBeGreaterThan(0.7);
      for (const t of behavior === "dance" ? times(behavior) : ["rest" as const, 0, 3.3, 3.9]) {
        const covers = [BELLY, SKULL, "path.rs-bf-neck", ARMS[0], ".rs-bf-l .rs-bf-hand"].map(
          (part) => outline(p, part, t),
        );
        const vane = outline(p, VANE, t);
        const shown = vane.filter((point) => !covers.some((cover) => isInside(point, cover)));
        expect(shown.length / vane.length, `${behavior} at ${t}`).toBeGreaterThan(0.4);
        const [root, arm] = [p.point(TAIL, [46, 74], t), p.box(ARMS[0], t)];
        const tip = farthest(outline(p, TAIL, t), root);
        if (behavior === "dance") {
          // It starts behind the lower end of the wing and points outward more than up
          expect(isInside(root, covers[0]!) && root[1] > arm.y + 8).toBe(true);
          expect(arm.left - tip[0]).toBeGreaterThan(8);
          expect(root[0] - tip[0]).toBeGreaterThan(1.2 * (root[1] - tip[1]));
        } else {
          expect(tip[1]).toBeLessThan(arm.top - 10);
          expect(tip[0] > arm.left && tip[0] < p.box(SKULL, t).left).toBe(true);
        }
      }
    }
  });

  it("FR-004: four toes in one web on each foot", () => {
    const p = pose("sky-point");
    for (const foot of FEET) {
      const web = outline(p, foot, 0);
      const toes = p.strokes(foot.replace("web", "toe"), 0);
      expect(toes).toHaveLength(4);
      for (const toe of toes) {
        for (const point of toe) expect(isInside(point, web)).toBe(true);
        // Each runs to a corner of the web
        const end = toe.at(-1) as Point;
        expect(Math.min(...web.map((corner) => distance(corner, end)))).toBeLessThan(2.4);
      }
      expectShown(p, foot, "rest", 15);
    }
  });

  it("FR-003, FR-004, FR-008: blue feet, blue-gray bill, white front, brown wings, neck and head", () => {
    const paint = painter(setup().frame, 0);
    const foot = paint(".rs-bf-web", ".rs-bf-shank");
    const [r, g, b] = channels(foot);
    expect(b > 200 && b > g && g > 3 * r).toBe(true);
    const others = [".rs-bf-wing", ".rs-bf-hand", ".rs-bf-neck", BILL, ".rs-bf-skin", BELLY];
    for (const part of others) expect(chroma(foot), part).toBeGreaterThan(2 * chroma(paint(part)));
    for (const part of [BILL, ".rs-bf-skin"]) {
      const [br, bg, bb] = channels(paint(part));
      expect(bb > bg && bg > br && luminance(paint(part)) < 0.4, part).toBe(true);
    }
    expect(luminance(paint(BELLY))).toBeGreaterThan(0.9);
    for (const part of [".rs-bf-wing", ".rs-bf-hand", ".rs-bf-neck"]) {
      const [wr, wg, wb] = channels(paint(part));
      expect(wr > wg + 15 && wg > wb, part).toBe(true);
    }
    expect(luminance(paint(".rs-bf-hand"))).toBeLessThan(luminance(paint(".rs-bf-wing")));
    const [er, eg, eb] = channels(paint(".rs-bf-iris"));
    expect(er > 220 && eg > 200 && eb < 120).toBe(true);
    expect(luminance(paint(".rs-bf-pupil"))).toBeLessThan(0.03);
    expect(luminance(paint(VANE))).toBeGreaterThan(0.9);
  });

  it("FR-009: what forms the outline is seen on white and on dark pages", () => {
    const paint = painter(setup().frame, 0);
    const p = pose("dance");
    expect(Number.parseFloat(p.value(BELLY, "stroke-width", 0) ?? "0")).toBeGreaterThan(1);
    const rim = p.value(BELLY, "stroke", 0) as string;
    const parts = ["wing", "hand", "neck", "bill", "web"].map((part) => paint(`.rs-bf-${part}`));
    for (const color of [rim, ...parts])
      for (const page of ["#ffffff", "#0d1117"])
        expect(contrast(color, page), `${color} on ${page}`).toBeGreaterThan(2.3);
  });

  it("FR-005: the feet take turns: up and out to the side with the web spread, and down on the same place", () => {
    const p = pose("dance");
    const [left, right] = FEET.map((foot, i) => {
      // Counted from a moment when the foot stands
      const [lift, ...more] = lifts(p, foot, 2.8, 1.4 * i);
      expect(more).toEqual([]);
      const { from, to } = lift!;
      const middle = (from + to) / 2;
      const [x] = ankle(p, foot, from - 0.05);
      const outward = (at: number) => (i === 0 ? 50 - at : at - 50);
      const side = i === 0 ? "left" : "right";
      expect(outward(ankle(p, foot, middle)[0]) - outward(x)).toBeGreaterThan(10);
      expect(Math.abs(turnOf(p.own(foot.replace("web", "foot"), middle)))).toBeGreaterThan(60);
      const wing = p.box(ARMS[i]!, middle)[side];
      expect(outward(p.box(foot, middle)[side])).toBeGreaterThan(outward(wing) + 8);
      // Held level with the lower edge of the belly for a third of a second and more
      const level = (t: number) => Math.abs(ankle(p, foot, t)[1] - p.box(BELLY, t).bottom) < 3;
      const [held, ...others] = runs(range(from, to, 0.02), level).filter((run) => run.is);
      expect(held!.to - held!.from).toBeGreaterThan(0.33);
      expect(others).toEqual([]);
      // The other foot stands still, a little longer than this one is up
      const other = (t: number) => ankle(p, FEET[1 - i] as string, t);
      expectPlanted(other, () => 0, { from: from - 0.1, to: to + 0.1, slack: 0.01 });
      return lift!;
    });
    expect(right!.from - left!.from).toBeCloseTo(1.4, 1);
    expect(ankle(p, FEET[0], "rest")).toEqual(ankle(p, FEET[0], 0));
    // At rest as at 0 s: the right foot up with its web turned out, the trunk over the left one
    expect(distance(ankle(p, FEET[1], "rest"), ankle(p, FEET[1], 0))).toBeLessThan(1);
    expect(turnOf(p.own(".rs-bf-r .rs-bf-foot", "rest"))).toBeLessThan(-60);
    expect(lean(p, "rest")).toBeLessThan(-4);
  });

  it("FR-005: the trunk leans over the foot that stands before the other one is up", () => {
    const p = pose("dance");
    for (const t of range(2.55, 3.05, 0.05)) {
      expect(lean(p, t), `right foot up at ${t}`).toBeLessThan(-4);
      expect(lean(p, t + 1.4)).toBeGreaterThan(4);
      expect(p.box(SKULL, t).x).toBeLessThan(p.box(SKULL, t + 1.4).x - 12);
    }
    expect(lean(p, lifts(p, FEET[0], 2.8)[0]!.from)).toBeGreaterThan(0.5);
  });

  it("FR-004: each leg reaches from the ankle into the belly, and is seen between the two", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const [i, shank] of p.all(".rs-bf-shank").entries()) {
        expect(isOver(p.all(BELLY)[0]!, shank)).toBe(true);
        for (const t of times(behavior, 0.02)) {
          const [foot, hip] = outline(p, shank, t) as [Point, Point];
          const [belly, web] = [outline(p, BELLY, t), outline(p, FEET[i]!, t)];
          expect(isInside(hip, belly, 1.6), `${behavior} at ${t}`).toBe(true);
          expect(distance(foot, ankle(p, FEET[i]!, t))).toBeLessThan(0.01);
          const seen = range(0, 1, 0.02)
            .map((k): Point => [foot[0] + (hip[0] - foot[0]) * k, foot[1] + (hip[1] - foot[1]) * k])
            .filter((point) => !isInside(point, belly) && !isInside(point, web));
          expect((seen.length / 51) * distance(foot, hip)).toBeGreaterThan(4);
        }
      }
    }
  });

  it("FR-005: during the dance the wings stay folded and the bill points down, off the wing", () => {
    const p = pose("dance");
    for (const t of times("dance")) {
      expect(pointed(p, t)).toBeGreaterThan(10);
      expect(pointed(p, t)).toBeLessThan(40);
      const [belly, folded] = [outline(p, BELLY, t), outline(p, ARMS[1], t)];
      expect(boxOf(folded).right - boxOf(belly).right).toBeLessThan(9);
      for (const point of outline(p, BILL, t)) expect(isInside(point, folded)).toBe(false);
      // The hands are out of sight, behind the front and the arms
      for (const [i, hand] of p.all(".rs-bf-hand").entries()) {
        const covers = [belly, outline(p, ARMS[i]!, t)];
        const bare = outline(p, hand, t).filter(
          (at) => !covers.some((cover) => isInside(at, cover)),
        );
        expect(bare, `hand ${i} at ${t}`).toEqual([]);
      }
    }
  });

  it("FR-006: a foot goes up first, then the bill, the wings and the tail, held for a second while the trunk sinks", () => {
    const p = pose("sky-point");
    const up = during(4, 1.5, (t) => pointed(p, t) < -55);
    const open = during(4, 1.5, (t) =>
      wings(p, t).every(({ tip }) => tip[1] < p.box(SKULL, t).top - 2),
    );
    expect([up.length, open.length]).toEqual([1, 1]);
    const [steep, spread] = [up[0]!, open[0]!];
    const [lift, ...more] = lifts(p, FEET[1], 4);
    expect(more).toEqual([]);
    expect(lifts(p, FEET[0], 4)).toEqual([]);
    expect(lift!.to).toBeLessThan(steep.from);
    expect(steep.from).toBeLessThan(spread.from);
    expect(spread.to - spread.from).toBeGreaterThan(1);
    // The bill comes down before the wings are folded
    expect(pointed(p, spread.to + 0.3)).toBeGreaterThan(-20);
    for (const t of ["rest" as const, ...range(spread.from, spread.to, 0.02)]) {
      const [left, right] = wings(p, t);
      const skull = p.box(SKULL, t);
      expect(left!.tip[0] + right!.tip[0]).toBeCloseTo(100, 5);
      for (const { wrist, tip } of [left!, right!]) {
        // The wrist is low and the tip high, farther out than the shoulder
        expect(wrist[1]).toBeGreaterThan(p.box(BELLY, t).top + 25);
        expect(tip[1]).toBeLessThan(skull.top);
        expect(Math.abs(tip[0] - 50)).toBeGreaterThan(35);
        expect(Math.abs(wrist[0] - 50)).toBeGreaterThan(25);
      }
      expect(billTip(p, t)[1]).toBeLessThan(skull.top - 8);
    }
    expect(p.box(TAIL, 0).top).toBeLessThan(p.box(TAIL, 1.2).top - 25);
    // The trunk sinks as the wings open, a little further while they are held, and rises again
    const breast = (t: Time) => p.point(BELLY, [50, 45], t)[1];
    for (const t of ["rest", 0, 3.4] as const) expect(breast(t) - breast(1)).toBeGreaterThan(1.2);
    expect(breast(0.4) - breast(3.3)).toBeGreaterThan(0.5);
    // Between two displays the wings are folded and the bill points down
    for (const t of range(1.2, 2.2, 0.1)) {
      expect(pointed(p, t)).toBeGreaterThan(10);
      for (const { tip } of wings(p, t)) expect(isInside(tip, outline(p, BELLY, t))).toBe(true);
    }
  });

  it("FR-007: in mono a paper front, eye, ridges and tail, and lines around the arms and between face and head", () => {
    for (const behavior of BEHAVIORS) {
      const { frame } = setup({ ...MONO, behavior });
      const p = poseOf(frame);
      const paint = painter(frame, 0);
      for (const part of ["belly", "iris", "toe", "streak", "arm .rs-bf-line", "vane"])
        expect(paint(`.rs-bf-${part}`), part).toBe(MONO.secondaryColor);
      for (const part of ["web", "shank", "bill", "wing", "hand", "pupil"])
        expect(paint(`.rs-bf-${part}`), part).toBe(MONO.color);
      expect(p.value(BELLY, "stroke", 0)).toBe(MONO.color);
      expect(paint(".rs-bf-head .rs-bf-line")).toBe(MONO.secondaryColor);
      for (const arm of ARMS) expect(paintOf(p, arm, "stroke", 0)).toBe(MONO.secondaryColor);
      for (const line of [...ARMS, ".rs-bf-toe", ".rs-bf-line"])
        for (const part of p.all(line))
          expect(Number.parseFloat(p.value(part, "stroke-width", 0) ?? "0")).toBeGreaterThan(0.7);
      // The line of the face runs along the bare skin, on the head
      const edge = outline(p, ".rs-bf-head .rs-bf-line", 0);
      expect(distance(edge[0]!, edge.at(-1)!)).toBeGreaterThan(8);
      for (const point of edge) {
        const gaps = outline(p, ".rs-bf-skin", 0).map((other) => distance(point, other));
        expect(Math.min(...gaps)).toBeLessThan(1);
        expect(isInside(point, outline(p, SKULL, 0))).toBe(true);
      }
    }
  });
});
