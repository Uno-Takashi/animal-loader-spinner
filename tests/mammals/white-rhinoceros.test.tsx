import { describe, expect, it } from "vitest";
import { WHITE_RHINOCEROS_INFO, WhiteRhinocerosSpinner } from "../../src/mammals/white-rhinoceros";
import { DARK } from "../../src/stories/theme";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  crossings,
  dense,
  distance,
  distanceTo,
  expectPlanted,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jointOf,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  overhang,
  painter,
  poseOf,
  range,
  runs,
  spread,
  strokeWidth,
  turnOf,
} from "../pose";

const setup = spinnerSetup(WhiteRhinocerosSpinner);
type Behavior = "rub" | "oxpecker";
const BOTH = ["rub", "oxpecker"] as const;
const SECONDS = { rub: 5, oxpecker: 6 };
const CYCLE = { rub: moments(5, 0.05), oxpecker: moments(6, 0.05) };
const timesOf = (behavior: Behavior): Time[] => ["rest", ...CYCLE[behavior]];
const LEGS = [1, 2, 3, 4].map((n) => `.rs-rh-l${n}`);
const NEAR = ".rs-rh-e > .rs-rh-f";

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
/** The stretches of time in which something holds, with the middle of each. */
const when = (times: number[], holds: (t: number) => boolean) =>
  runs(times, holds)
    .filter(({ is }) => is)
    .map(({ from, to }) => ({ from, to, mid: (from + to) / 2 }));
const paint = (part: string, behavior: Behavior = "rub") =>
  painter(setup({ behavior }).frame)(part);
/** How much more red than blue there is in a color. */
const warmth = (color: string) => channels(color)[0] - channels(color)[2];
/** Whether a point is in an area or on its edge. */
const isOn = (p: Point, around: Point[]) => isInside(p, around) || distanceTo(around, p) < 0.9;
const expectBetween = (low: number, value: number, high: number) =>
  expect([low < value, value < high], `${value}`).toEqual([true, true]);
const still = () => 0;

function watch(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const one = (selector: string) => pose.all(selector)[0] as Element;
  const line = (selector: string) => (t: Time) => outline(pose, selector, t);
  const trunk = line(".rs-rh-t > .rs-rh-f");
  const neck = line(".rs-rh-n > .rs-rh-f");
  const skull = line(".rs-rh-h > .rs-rh-f");
  /** The place of the bird on the back, which moves with the trunk. */
  const place = (t: number) => pose.own(".rs-rh-bp", t % 6).slice(4) as Point;
  const stands = (t: number) => distance(place(t), place(t + 0.05)) < 0.02;
  return {
    pose,
    one,
    trunk,
    neck,
    skull,
    /** From back to front. */
    horns: pose.all(".rs-rh-ho").sort((a, b) => pose.box(a, "rest").x - pose.box(b, "rest").x),
    /** The end of the head: the point farthest from where it turns. */
    lip: (t: Time) => farthest(skull(t), jointOf(pose, one(".rs-rh-h"), t)),
    /** Whether a point is on the trunk, the neck or the head. */
    onHide: (p: Point, t: Time) => [trunk, neck, skull].some((part) => isInside(p, part(t))),
    bill: (t: Time) =>
      farthest(outline(pose, ".rs-rh-bl", t), middleOf(outline(pose, ".rs-rh-bi", t))),
    /** Where the bird's feet are. */
    at: (t: Time) => pose.point(".rs-rh-bp", [0, 0], t),
    stands,
    pecks: when(CYCLE.oxpecker, (t) => stands(t) && turnOf(pose.own(".rs-rh-pk", t)) > 30),
  };
}

describe("White rhinoceros", () => {
  describeSpinnerContract(WhiteRhinocerosSpinner, WHITE_RHINOCEROS_INFO, {
    spec: "125-white-rhinoceros",
    scientificName: "Ceratotherium simum",
    behaviors: SECONDS,
    morphs: ["normal"],
    primary: "body",
    secondary: "horn",
    paper: ["fold", "eye", "nail", "worn"],
  });

  it.each(BOTH)("FR-001: %s: a hump above the back and the head, a barrel on short legs", (b) => {
    const { pose, trunk, neck, skull } = watch(b);
    for (const t of timesOf(b)) {
      const hump = minBy([...trunk(t), ...neck(t)], y);
      const { left, width } = boxOf(trunk(t));
      expect((x(hump) - left) / width, `${t}`).toBeGreaterThan(0.6);
      // The second rise is lower, the head hangs from the hump
      const back = trunk(t).filter((p) => x(p) < left + width / 2);
      expect(boxOf(back).top - y(hump), `${t}`).toBeGreaterThan(3);
      expect(boxOf(skull(t)).top - y(hump), `${t}`).toBeGreaterThan(3);
    }
    const belly = pose.box(".rs-rh-t > .rs-rh-mu", "rest").bottom;
    for (const leg of LEGS) {
      const long = pose.box(leg, "rest").bottom - belly;
      expectBetween(0.2, long / (belly - boxOf(trunk("rest")).top), 0.5);
    }
  });

  it("FR-001: folds along the edge of neck and near legs only, three hooves on each near foot", () => {
    const { pose, skull } = watch("rub");
    const line = (part: string) => outline(pose, part, "rest");
    // The fourth line is the mouth
    expect(pose.all(".rs-rh-ln")).toHaveLength(4);
    for (const p of line(".rs-rh-h > .rs-rh-ln")) expect(isOn(p, skull("rest"))).toBe(true);
    for (const part of [".rs-rh-n", ".rs-rh-l1", ".rs-rh-l3"]) {
      const isNeck = part === ".rs-rh-n";
      const edge = dense(line(`${part} > .rs-rh-${isNeck ? "f" : "mu"}`));
      const fold = line(`${part} > .rs-rh-ln`).filter((p) => y(p) > boxOf(edge).top);
      expect(Math.max(...fold.map((p) => distanceTo(edge, p))), part).toBeLessThan(4);
      if (isNeck) continue;
      const hooves = pose.strokes(`${part} .rs-rh-na`, "rest").map(boxOf);
      expect(hooves).toHaveLength(3);
      const sole = boxOf(edge.filter((p) => y(p) > boxOf(edge).bottom - 0.3));
      expect(hooves.at(-1)?.right).toBeLessThan(sole.right);
      for (const [i, hoof] of hooves.entries()) {
        expect(hoof.left).toBeGreaterThan(hooves[i - 1]?.right ?? sole.left);
        expect(Math.abs(hoof.bottom - sole.bottom)).toBeLessThan(0.5);
      }
    }
  });

  it("FR-002: a long, low head whose straight front and flat underside meet at a blunt corner", () => {
    const { skull, trunk, lip, neck } = watch("rub");
    const head = dense(skull("rest"));
    const { right, bottom } = boxOf(head);
    const long = Math.max(...head.map((p) => distance(p, lip("rest"))));
    expect(long / boxOf(trunk("rest")).height).toBeGreaterThan(0.85);
    // A drawn-out lip has no front, a round nose stays away from the corner
    expect(spread(head.filter((p) => x(p) > right - 2.5).map(y))).toBeGreaterThan(10);
    expect(spread(head.filter((p) => y(p) > bottom - 1.5).map(x))).toBeGreaterThan(8);
    expect(distanceTo(head, [right, bottom])).toBeLessThan(2.3);
    for (const t of CYCLE.rub) expect(y(lip(t)) - boxOf(neck(t)).top, `${t}`).toBeGreaterThan(30);
  });

  it("FR-002: two curved horns on the head in front of the eye, the front one longer", () => {
    const { pose, skull, horns, lip } = watch("rub");
    expect(horns).toHaveLength(2);
    const [rear, front] = horns.map((horn) => outline(pose, horn, "rest")) as [Point[], Point[]];
    const tip = (line: Point[]) => minBy(line, y);
    for (const line of [rear, front]) {
      expect(isInside(tip(line), skull("rest"))).toBe(false);
      expect(line.some((p) => isInside(p, skull("rest")))).toBe(true);
      // Curved: halfway between the tip and the foot is no horn
      expect(isInside(middleOf([tip(line), minBy(line, x)]), line)).toBe(false);
    }
    const long = (line: Point[]) => distance(farthest(line, tip(line)), tip(line));
    expect(long(front)).toBeGreaterThan(1.4 * long(rear));
    expect(distanceTo(front, lip("rest"))).toBeLessThan(distanceTo(rear, lip("rest")));
    expect(boxOf(rear).x).toBeGreaterThan(pose.box(".rs-rh-oe > .rs-rh-ey", "rest").x);
  });

  it("FR-003: ears like tubes that open upward, a dark rim, a tail that sways with its tuft", () => {
    const { pose, skull } = watch("rub");
    for (const ear of [NEAR, ".rs-rh-e2"]) {
      const { height, width, top } = pose.box(ear, "rest");
      expect(height / width).toBeGreaterThan(1.4);
      expect(top).toBeLessThan(boxOf(skull("rest")).top - 5);
    }
    expect(pose.box(".rs-rh-hair", "rest").bottom).toBeLessThan(pose.box(NEAR, "rest").y);
    for (const dark of [".rs-rh-hair", ".rs-rh-in"]) {
      for (const p of outline(pose, dark, "rest"))
        expect(isOn(p, dense(outline(pose, NEAR, "rest"))), dark).toBe(true);
      expect(contrast(paint(dark), paint(NEAR))).toBeGreaterThan(1.6);
    }
    for (const b of BOTH) {
      const moving = watch(b).pose;
      const tuft = (t: Time) => moving.box(".rs-rh-ta2 > .rs-rh-fa", t);
      expect(spread(CYCLE[b].map((t) => tuft(t).x))).toBeGreaterThan(1.5);
      const end = outline(moving, ".rs-rh-ta", "rest").at(-1) as Point;
      expect(distance(end, [tuft("rest").x, tuft("rest").top])).toBeLessThan(4);
    }
  });

  it.each(BOTH)("FR-004: %s: mud on belly, legs and jaw with one uneven edge, none above", (b) => {
    const { pose, trunk, skull, horns } = watch(b);
    const mud = (part: string, t: Time) => outline(pose, `${part} > .rs-rh-mu`, t);
    for (const t of ["rest", 0.7, 1.4, 4] as Time[]) {
      // How far up it goes on trunk and near legs, from the rump to the chest
      const parts = [".rs-rh-t", ".rs-rh-l1", ".rs-rh-l3"].map((part) => mud(part, t));
      const [{ top }, { bottom }] = [boxOf(trunk(t)), boxOf(mud(".rs-rh-t", t))];
      const highest = (u: number) => Math.min(...parts.flatMap((p) => crossings(p, "x", u)));
      const edge = range(10, 57).map(highest);
      const steps = edge.slice(1).map((v, i) => v - (edge[i] as number));
      expect(Math.max(...steps.map(Math.abs)), `${t}`).toBeLessThan(2.3);
      expect(runs([...steps.keys()], (i) => (steps[i] ?? 0) > 0).length).toBeGreaterThan(4);
      expect(spread(edge)).toBeGreaterThan(4);
      expect(Math.min(...edge)).toBeGreaterThan(top + (bottom - top) / 2);
    }
    const jaw = mud(".rs-rh-h", "rest");
    expect(overhang(jaw, skull("rest"))).toBeLessThan(2.5);
    for (const horn of horns)
      expect(gapBetween(jaw, outline(pose, horn, "rest"))).toBeGreaterThan(4);
    // Near and far legs
    for (const part of [".rs-rh-mu", ".rs-rh-mf"]) {
      expect(warmth(paint(part)), part).toBeGreaterThan(30);
      expect(channelSum(paint(part))).toBeLessThan(channelSum(paint(".rs-rh-f")) - 60);
    }
  });

  it("FR-005: the cheek lies on the worn top of a short stump at every time, no horn does", () => {
    const { pose, one, skull, horns } = watch("rub");
    const wood = outline(pose, ".rs-rh-ba", "rest");
    const top = dense(outline(pose, ".rs-rh-wo", "rest"));
    expect(boxOf(wood).height).toBeLessThan(30);
    expect(boxOf(top).bottom).toBeLessThan(boxOf(wood).y + 2);
    expect(isOver(one(".rs-rh-h > .rs-rh-f"), one(".rs-rh-wo"))).toBe(true);
    expect(isOver(one(".rs-rh-wo"), one(".rs-rh-ba"))).toBe(true);
    const covered = timesOf("rub").map((t) => {
      const on = top.filter((p) => isInside(p, skull(t)));
      // Across and in height
      expect(boxOf(on).width, `${t}`).toBeGreaterThan(8);
      expect(boxOf(on).height, `${t}`).toBeGreaterThan(4);
      for (const horn of horns)
        expect(gapBetween(outline(pose, horn, t), wood), `${t}`).toBeGreaterThan(1.5);
      return on.length / top.length;
    });
    expect(spread(covered)).toBeGreaterThan(0.3);
    expect(contrast(paint(".rs-rh-wo"), paint(".rs-rh-ba"))).toBeGreaterThan(1.7);
    expect(channelSum(paint(".rs-rh-wo"))).toBeGreaterThan(channelSum(paint(".rs-rh-ba")));
  });

  it("FR-006: three strokes with neck and head, the trunk a little later, then a rest", () => {
    const { pose, lip, trunk } = watch("rub");
    const height = (t: number) => y(lip(t));
    const levels = CYCLE.rub.map(height);
    expect(spread(levels)).toBeGreaterThan(10);
    const strokes = when(CYCLE.rub, (t) => height(t) > Math.max(...levels) - spread(levels) / 2);
    expect(strokes).toHaveLength(3);
    expect(strokes[2]?.to).toBeLessThan(4);
    for (const from of [0, 1.4, 2.8]) {
      const stroke = range(from, from + 1.4, 0.02);
      const last = maxBy(stroke, (t) => boxOf(trunk(t)).x);
      expectBetween(0.05, last - maxBy(stroke, height), 0.3);
    }
    for (const part of [".rs-rh-n", ".rs-rh-h"].flatMap((joint) => pose.all(joint)))
      expect(spread(CYCLE.rub.map((t) => turnOf(pose.own(part, t))))).toBeGreaterThan(9);
  });

  it.each(BOTH)("FR-006, FR-009: %s: the trunk gives, the legs lean along, no sole moves", (b) => {
    const { pose, trunk } = watch(b);
    const forward = (t: number) => boxOf(trunk(t)).x;
    expectBetween(1.5, spread(CYCLE[b].map(forward)), 5);
    for (const leg of LEGS) {
      const part = leg === LEGS[1] || leg === LEGS[3] ? leg : `${leg} > .rs-rh-mu`;
      const at = (t: Time, low: boolean) => {
        const points = outline(pose, part, t);
        const { top, bottom } = boxOf(points);
        return middleOf(points.filter((p) => (low ? y(p) > bottom - 0.3 : y(p) < top + 4)));
      };
      expectPlanted((t) => at(t, true), still, { from: 0, to: SECONDS[b], slack: 0.1 });
      expectPlanted((t) => at(t, false), forward, { from: 0, to: SECONDS[b], slack: 1.6 });
    }
  });

  it("FR-007: crumbs break off at the bottom of every stroke, fall beside the wood, lie and fade", () => {
    const { pose, lip } = watch("rub");
    const wood = outline(pose, ".rs-rh-ba", "rest");
    const ground = pose.box(".rs-rh-st", "rest").bottom;
    const fine = moments(5, 0.02);
    const lowest = Math.max(...fine.map((t) => y(lip(t))));
    const deep = when(fine, (t) => y(lip(t)) > lowest - 4);
    const strokes = pose.all(".rs-rh-cr").map((crumbs) => {
      expect(pose.opacity(crumbs, "rest")).toBe(0);
      const clear = (t: number) => pose.opacity(crumbs, t % 5) > 0.5;
      const [from = 0, ...more] = fine.filter((t) => clear(t) && !clear(t + 4.98));
      expect(more).toEqual([]);
      const bottom = (t: number) => pose.box(crumbs, t % 5).bottom;
      expect(bottom(from)).toBeLessThan(ground - 10);
      for (const crumb of pose.strokes(crumbs, from))
        expect(gapBetween(crumb, wood)).toBeLessThan(3);
      // Faster and faster
      const halfway = bottom(from + 0.2) - bottom(from);
      expect(bottom(from + 0.4) - bottom(from)).toBeGreaterThan(2 * halfway);
      expect(Math.abs(bottom(from + 0.5) - ground)).toBeLessThan(1);
      const lying = [1.2, 2].map((later) => pose.opacity(crumbs, (from + later) % 5));
      expect(lying).toEqual([1, 0]);
      return deep.findIndex(({ mid }) => Math.abs(mid - from) < 0.15);
    });
    expect([deep.length, ...strokes.sort((a, b) => a - b)]).toEqual([3, 0, 1, 2]);
    expect(painter(setup().frame, 1)(".rs-rh-cr > path")).toBe(paint(".rs-rh-h > .rs-rh-mu"));
  });

  it("FR-008: the eye is shut while it rubs, open in the rest, when one ear flicks twice", () => {
    const { pose } = watch("rub");
    const isOpen = (t: Time) => pose.opacity(".rs-rh-oe", t) > 0.5;
    const [{ from, to } = { from: 0, to: 0 }, ...more] = when(CYCLE.rub, (t) => !isOpen(t));
    expect(more).toEqual([]);
    expectBetween(0, from, 0.5);
    expectBetween(3.9, to, 4.5);
    expect(isOpen("rest")).toBe(false);
    for (const t of timesOf("rub")) {
      expect(pose.seen(".rs-rh-lid", "stroke", t), `${t}`).toBe(!isOpen(t));
      const eye = middleOf(pose.box(".rs-rh-oe > .rs-rh-ey", t));
      expect(distanceTo(dense(outline(pose, ".rs-rh-lid", t)), eye)).toBeLessThan(2.5);
    }
    const flicks = when(moments(5, 0.02), (t) => turnOf(pose.own(".rs-rh-e", t)) > 15);
    expect(flicks).toHaveLength(2);
    expect(flicks[0]?.from).toBeGreaterThan(4.3);
    expect(pose.motion(".rs-rh-e2")).toBeUndefined();
  });

  it("FR-009: the lip is down at the grass, the head nods, the eye is open; no stump", () => {
    const { pose, one, lip } = watch("oxpecker");
    const low = timesOf("oxpecker").map((t) => pose.box(one(".rs-rh-wl"), t).y - y(lip(t)));
    expectBetween(0.5, Math.min(...low), 3);
    expectBetween(3, spread(low), 6);
    expect(distanceTo(pose.strokes(".rs-rh-gr", "rest").flat(), lip("rest"))).toBeLessThan(8);
    expect(pose.opacity(".rs-rh-oe", 1)).toBe(1);
    const rub = watch("rub").pose;
    for (const part of [".rs-rh-st", ".rs-rh-lid"]) expect(pose.opacity(part, 1)).toBe(0);
    for (const part of [".rs-rh-bp", ".rs-rh-gr"]) expect(rub.opacity(part, 1)).toBe(0);
  });

  it("FR-009: the bird hops from rump to hump, feet on the hide, and pecks on the way", () => {
    const { pose, one, onHide, bill, at, stands, pecks, trunk } = watch("oxpecker");
    const isIn = (part: string, p: Point, t: Time) => isInside(p, outline(pose, part, t));
    const rests = when(CYCLE.oxpecker, stands).filter(({ from, to }) => to > from);
    const { left, width } = boxOf(trunk("rest"));
    const places = rests.map(({ from }) => (x(at(from)) - left) / width);
    const way = places.slice(0, 4);
    expect(way).toEqual([...way].sort((a, b) => a - b));
    expectBetween(0.1, way[0] ?? 0, 0.35);
    expectBetween(0.65, way[3] ?? 0, 0.8);
    // Then it is back where it began, before and after it turns round
    expect(places.slice(4).map((p) => Math.abs(p - (way[0] ?? 0)) < 0.05)).toEqual([true, true]);
    expect(at("rest")).toEqual(at(0));
    expect(isOver(one(".rs-rh-le"), one(".rs-rh-be"))).toBe(true);
    for (const { from, to } of rests)
      for (const t of ["rest" as const, from, to])
        for (const leg of pose.strokes(".rs-rh-le", t)) {
          const [hip, toe] = [leg[0], leg.at(-1)] as [Point, Point];
          // The surface is less than 2 above or below the toe
          expect([-2, 2].map((d) => onHide([x(toe), y(toe) + d], t))).toEqual([false, true]);
          // The leg goes up over the pale belly to the brown of the body
          expect([isIn(".rs-rh-bi", hip, t), isIn(".rs-rh-be", hip, t)]).toEqual([true, false]);
        }
    for (const [i, { to }] of rests.slice(0, 3).entries()) {
      const next = rests[i + 1]?.from as number;
      const hop = range(to, next, 0.02).map((t) => y(at(t)));
      expect(Math.min(...hop)).toBeLessThan(Math.min(y(at(to)), y(at(next))) - 3);
    }
    expect(pecks).toHaveLength(5);
    for (const { mid } of pecks.slice(0, 2))
      expect(onHide([x(bill(mid)), y(bill(mid)) + 3], mid), `${mid}`).toBe(true);
    for (const { mid } of pecks.slice(2))
      expect(distanceTo(outline(pose, NEAR, mid), bill(mid)), `${mid}`).toBeLessThan(1.5);
  });

  it("FR-010: after the pecks the near ear swings forward twice, clear of the far one", () => {
    const { pose, one, pecks } = watch("oxpecker");
    const swings = when(CYCLE.oxpecker, (t) => turnOf(pose.own(".rs-rh-e", t)) > 22);
    expect(swings).toHaveLength(2);
    expect(swings[0]?.from).toBeGreaterThan(pecks.at(-1)?.mid as number);
    for (const { mid: t } of swings) {
      const root = jointOf(pose, one(".rs-rh-e"), t);
      const tip = (ear: string) => farthest(outline(pose, ear, t), root);
      expect(distance(tip(NEAR), tip(".rs-rh-e2"))).toBeGreaterThan(5);
    }
  });

  it("FR-010: the bird flies back, level, facing its way, and turns round only in a hop", () => {
    const { pose, bill, at, stands, trunk } = watch("oxpecker");
    const isFlying = (t: Time) => pose.opacity(".rs-rh-cl", t) < 0.5;
    const facing = (t: number) => Math.sign(x(bill(t)) - pose.box(".rs-rh-bi", t).x);
    const fine = moments(6, 0.02);
    expect(isFlying("rest")).toBe(false);
    const [{ from, to } = { from: 0, to: 0 }, ...more] = when(fine, isFlying);
    expect(more).toEqual([]);
    expect(x(at(from)) - x(at(to))).toBeGreaterThan(20);
    const turns = fine.filter((t) => facing(t) !== facing((t + 0.02) % 6));
    expect(turns.map((t) => stands(t - 0.05) || stands(t))).toEqual([false, false]);
    const wings = [pose.all(".rs-rh-op"), pose.all(".rs-rh-fl")] as [Element[], Element[]];
    expect(wings.map((pair) => pair.length)).toEqual([2, 2]);
    for (const t of CYCLE.oxpecker) {
      const step = x(at((t + 0.05) % 6)) - x(at(t));
      if (!stands(t) && Math.abs(step) > 0.2) expect(facing(t), `${t}`).toBe(Math.sign(step));
      for (const wing of wings[0]) expect(pose.opacity(wing, t), `${t}`).toBe(isFlying(t) ? 1 : 0);
    }
    const flight = range(from + 0.3, to - 0.4, 0.05);
    for (const t of flight) {
      expect(y(at(t)), `${t}`).toBeLessThan(boxOf(trunk(t)).top);
      expect(turnOf(pose.own(".rs-rh-pk", t)), `${t}`).toBeGreaterThan(30);
    }
    for (const wing of wings[1]) {
      const raised = (t: number) => pose.own(wing, t)[3];
      // It takes over from the closed wing, and gives back to it, while it is low
      for (const t of [from, to]) expect(raised(t), `${t}`).toBeLessThan(0);
      expect(runs(range(from, from + 1, 0.025), (t) => raised(t) > 0.25).length).toBeGreaterThan(6);
      expect(spread(flight.map((t) => pose.box(wing, t).top))).toBeGreaterThan(4);
    }
  });

  it("FR-011: mono is ink with paper details, the stump an outline full of grain, no slab", () => {
    const { frame } = setup(MONO);
    const [pose, rub] = [poseOf(frame), painter(frame)];
    const bird = painter(setup({ ...MONO, behavior: "oxpecker" }).frame);
    for (const part of ["f", "fa", "ho", "mu", "mf", "hair", "ta"])
      expect(rub(`.rs-rh-${part}`), part).toBe(MONO.color);
    for (const part of ["ln", "na", "in", "ey", "lid"])
      expect(rub(`.rs-rh-${part}`), part).toBe(MONO.secondaryColor);
    const parts = ["bi", "bl", "le", "cl", "be"].map((part) => bird(`.rs-rh-${part}`));
    expect(parts).toEqual([...Array(4).fill(MONO.color), MONO.secondaryColor]);
    for (const line of pose.all(".rs-rh-ln"))
      expect(strokeWidth(pose, line, 1)).toBeGreaterThan(1.2);
    for (const wood of [".rs-rh-ba", ".rs-rh-wo"]) expect(pose.seen(wood, "fill", 1)).toBe(false);
    const wood = outline(pose, ".rs-rh-ba", 1);
    const [grain, rim] = pose.all(".rs-rh-st > .rs-rh-wl") as [Element, Element];
    for (const line of [grain, rim]) expect(strokeWidth(pose, line, 1)).toBeGreaterThan(1.9);
    const lines = pose.strokes(grain, 1);
    expect(lines.flat().every((p) => isInside(p, wood))).toBe(true);
    const long = lines.reduce((sum, line) => sum + lengthOf(line), 0);
    expect(long / boxOf(wood).height).toBeGreaterThan(1.8);
  });

  it("FR-004, FR-009, FR-012: a gray hide, horns told from it and the page, a brown bird, a red bill", () => {
    const [hide, horn] = [paint(".rs-rh-f"), paint(".rs-rh-ho")];
    expect(spread(channels(hide))).toBeLessThan(20);
    expect(channelSum(hide)).toBeLessThan(560);
    for (const page of ["#ffffff", DARK.background]) {
      expect(contrast(hide, page)).toBeGreaterThan(2.5);
      expect(contrast(horn, page)).toBeGreaterThan(2.3);
    }
    expect(Math.min(warmth(horn), warmth(paint(".rs-rh-bi", "oxpecker")))).toBeGreaterThan(40);
    const [r, g, b] = channels(paint(".rs-rh-bl", "oxpecker"));
    expect(r - Math.max(g, b)).toBeGreaterThan(120);
  });
});
