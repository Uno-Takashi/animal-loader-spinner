import { describe, expect, it } from "vitest";
import { PIG_INFO, type PigBehavior, PigSpinner } from "../../src/mammals/pig";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, contrast, luminance, spinnerSetup } from "../helpers";
import type { Box, Point, Pose, Time } from "../pose";
import { boxOf, distance, isInside, isOver, maxBy, moments, outline, paintOf } from "../pose";
import { painter, poseOf, range, runs, spread, strokeWidth, strokesOf, turnOf } from "../pose";

const setup = spinnerSetup(PigSpinner);
const pose = (behavior: PigBehavior) => poseOf(setup({ behavior }).frame);
const CYCLES = { wallow: 6, root: 3 } as const;
const BOTH = ["wallow", "root"] as const;

const [TRUNK, HEAD] = [".rs-pg-trunk > .rs-pg-body", ".rs-pg-head"] as const;
const [SKULL, CHIN] = [`${HEAD} > .rs-pg-body`, `${HEAD} > .rs-pg-mud`] as const;
const [BELLY, LEG] = [".rs-pg-trunk > .rs-pg-mud", ".rs-pg-leg"] as const;
const [DISC, NOSTRILS, EDGE] = [".rs-pg-disc", ".rs-pg-hole", ".rs-pg-disc + .rs-pg-line"] as const;
const [EAR, FAR_EAR] = [".rs-pg-ear > .rs-pg-body", ".rs-pg-ear > .rs-pg-far"] as const;
const [EYE, LID, SKIN] = [".rs-pg-eye", ".rs-pg-lid", ".rs-pg-shut > .rs-pg-body"] as const;
const [CHEEK, THIGH] = [`${HEAD} > .rs-pg-fold`, ".rs-pg-trunk > .rs-pg-fold"] as const;
const [CURL, HANG, FALL] = [".rs-pg-curl", ".rs-pg-hang", ".rs-pg-fall"] as const;
/** The lip of mud in front of the pig, and the clods that rise at both ends of it. */
const [LIP, FRONT, REAR] = [".rs-pg-bank", ".rs-pg-pile.rs-pg-front", ".rs-pg-pile.rs-pg-rear"];
/** The surface of the mud; what is a little below it is cut off, and the lip rises above it. */
const SURFACE = 84;

/** The far leg and the near one, hind or fore. */
const legs = (p: Pose, kind: "ham" | "arm") => {
  const found = p.all(`.rs-pg-${kind}`);
  expect(found).toHaveLength(2);
  return found as [Element, Element];
};
const every = (p: Pose) => [...legs(p, "ham"), ...legs(p, "arm")];
const hoofOf = (leg: Element) => leg.querySelector(".rs-pg-hoof") as Element;
/** The joints of a leg from the top, hip or elbow, hock or wrist, the ends and the middle of the sole. */
const joints = (p: Pose, leg: Element, t: Time) => {
  const [upper, lower] = [...leg.querySelectorAll(LEG)].map((link) => outline(p, link, t));
  const [top, end, knee] = [upper?.[0], upper?.[1], lower?.[0]] as [Point, Point, Point];
  const { left, right, bottom } = boxOf(strokesOf(hoofOf(leg))[0] as Point[]);
  const ends = [left, right].map((x) => p.point(hoofOf(leg), [x, bottom], t)) as [Point, Point];
  const { x, y } = boxOf(ends);
  const reach = distance(top, [x, y]);
  /** How far the joint lies in front of the line from the top to the sole. */
  const ahead = ((x - top[0]) * (knee[1] - top[1]) - (y - top[1]) * (knee[0] - top[0])) / reach;
  const stretched = reach / (distance(top, knee) + distance(knee, [x, y]));
  return { top, end, knee, x, y, ends, ahead, stretched };
};
type Joints = ReturnType<typeof joints>;
/** Fails if a foot slides or leaves the mud. It may sink deeper while the weight comes onto it. */
const expectStuck = (p: Pose, leg: Element, from: number, to: number) => {
  const feet = range(from, to, 0.03).map((t) => joints(p, leg, t));
  expect(spread(feet.map((foot) => foot.x)), "slides").toBeLessThan(1.1);
  expect(Math.min(...feet.map((foot) => foot.y)), "leaves the mud").toBeGreaterThan(SURFACE + 1);
};
const turn = (p: Pose, target: string | Element, t: Time) => turnOf(p.own(target, t));
/** How much higher the rump is than the shoulders. */
const rump = (p: Pose, t: Time) => p.point(TRUNK, [44, 31], t)[1] - p.point(TRUNK, [76, 32], t)[1];
const lowest = (p: Pose, part: string, t: Time) => p.box(part, t).bottom;
/** The upper or the lower edge of a shape at a place. */
const edge = (line: Point[], x: number, side: "min" | "max") =>
  Math[side](...line.filter((at) => Math.abs(at[0] - x) < 2.5).map((at) => at[1]));
/** The ways some values go, up (1) and down (-1) in turn. */
const ways = (values: number[]) =>
  runs(range(1, values.length - 1), (i) => Math.sign((values[i] ?? 0) - (values[i - 1] ?? 0)));
const shut = (p: Pose, t: Time) => p.opacity(LID, t) > 0.9;
/** How far something reaches out of the ground; 0 while it is under it. */
const above = (p: Pose, part: string | Element, t: Time) =>
  Math.max(0, SURFACE - (p.painted(part, t)?.top ?? SURFACE));
const overlap = (a: Box, b: Box) => Math.min(a.right, b.right) - Math.max(a.left, b.left);

describe("Pig", () => {
  describeSpinnerContract(PigSpinner, PIG_INFO, {
    spec: "105-pig",
    scientificName: "Sus domesticus",
    behaviors: CYCLES,
    morphs: ["normal"],
    primary: "body",
    secondary: "pink",
    paper: ["pink", "line", "eye"],
  });

  it("FR-001: a barrel on four short legs, a large head without a neck, erect ears, two nostrils on a disc", () => {
    const p = pose("wallow");
    const t = 4.4;
    const boxes = [TRUNK, SKULL, DISC, EYE].map((name) => p.box(name, t));
    const [trunk, skull, disc, eye] = boxes as [Box, Box, Box, Box];
    expect(trunk.width).toBeGreaterThan(1.3 * trunk.height);
    expect(SURFACE - trunk.bottom).toBeLessThan(0.45 * trunk.height);
    const feet = every(p).map((leg) => joints(p, leg, t).x);
    const gaps = feet.sort((a, b) => a - b).map((x, i, all) => x - (all[i - 1] ?? 0));
    expect(Math.min(...gaps)).toBeGreaterThan(7);
    for (const link of p.all(LEG)) expect(strokeWidth(p, link, t)).toBeGreaterThan(6);
    expect(skull.x).toBeLessThan(trunk.left + 5);
    expect(skull.height).toBeGreaterThan(0.75 * trunk.height);
    for (const behavior of BOTH) {
      const q = pose(behavior);
      for (const time of moments(CYCLES[behavior], 0.1))
        expect(isInside(q.point(HEAD, [38, 50], time), outline(q, TRUNK, time), 4)).toBe(true);
    }
    expect(disc.left).toBeLessThan(skull.left);
    expect(disc.height).toBeGreaterThan(1.4 * disc.width);
    // Side by side on the disc, at one height
    const [far, near] = strokesOf(p.all(NOSTRILS)[0]).map(boxOf) as [Box, Box];
    expect(near.left).toBeGreaterThan(far.right);
    expect(Math.abs(near.y - far.y)).toBeLessThan(0.6);
    for (const at of p.strokes(NOSTRILS, t).flat())
      expect(isInside(at, outline(p, DISC, t))).toBe(true);
    expect(contrast(paintOf(p, NOSTRILS), paintOf(p, DISC))).toBeGreaterThan(3);
    expect(eye.width).toBeLessThan(0.13 * skull.width);
    for (const ear of [EAR, FAR_EAR]) {
      const box = boxOf(strokesOf(p.all(ear)[0])[0] as Point[]);
      expect(box.height).toBeGreaterThan(1.4 * box.width);
      expect(p.box(ear, t).top).toBeLessThan(skull.top - 8);
    }
    const [r, g, b] = channels(paintOf(p, TRUNK));
    expect(r).toBeGreaterThan(Math.max(g, b) + 50);
    expect(luminance(paintOf(p, FAR_EAR))).toBeLessThan(luminance(paintOf(p, EAR)) - 0.1);
  });

  it("FR-002: two hooves flat on the ground at each foot, a dewclaw behind and above them", () => {
    const p = pose("root");
    for (const leg of every(p)) {
      const [hooves, dewclaw] = strokesOf(hoofOf(leg)) as [Point[], Point[]];
      const { left, right, bottom, x } = boxOf(hooves);
      const soles = runs(range(left, right, 0.1), (at) => isInside([at, bottom - 0.3], hooves));
      expect(soles.filter((run) => run.is)).toHaveLength(2);
      expect(boxOf(dewclaw).x).toBeGreaterThan(x + 2);
      for (const t of [...moments(3, 0.1), "rest" as const]) {
        for (const [, y] of joints(p, leg, t).ends) expect(Math.abs(y - SURFACE)).toBeLessThan(0.7);
        const spur = boxOf(p.strokes(hoofOf(leg), t)[1] as Point[]);
        expect(spur.bottom).toBeLessThan(SURFACE - 4);
      }
    }
  });

  it("FR-003: the mud stays on the legs, the belly and the chin, with an uneven edge", () => {
    for (const behavior of BOTH) {
      const p = pose(behavior);
      const mud = paintOf(p, BELLY);
      expect([paintOf(p, CHIN), paintOf(p, LEG, "stroke")]).toEqual([mud, mud]);
      expect(contrast(mud, paintOf(p, TRUNK))).toBeGreaterThan(2.5);
      for (const part of [BELLY, CHIN, LEG].flatMap((name) => p.all(name)))
        expect(p.motion(part)).toBeUndefined();
      for (const [name, part] of [
        [BELLY, TRUNK],
        [CHIN, SKULL],
      ] as const) {
        const [line, whole] = [name, part].map((of) => strokesOf(p.all(of)[0])[0] as Point[]);
        const [stain, body] = [boxOf(line as Point[]), boxOf(whole as Point[])];
        expect(Math.abs(stain.bottom - body.bottom)).toBeLessThan(0.8);
        expect(stain.top).toBeGreaterThan(body.y);
        expect(stain.width).toBeGreaterThan(0.65 * body.width);
        const upper = range(stain.left + 4, stain.right - 4, 1);
        const run = ways(upper.map((x) => edge(line as Point[], x, "min")));
        expect(run.filter(({ is }) => is).length).toBeGreaterThan(2);
      }
    }
  });

  it("FR-004: lies in the mud, slides forward and back twice, its front up going forward; the mud answers", () => {
    const p = pose("wallow");
    expect(isOver(p.all(LIP)[0] as Element, p.all(NOSTRILS)[0] as Element)).toBe(true);
    for (const t of [...range(0, 1.86, 0.06), 5.96, "rest" as const]) {
      expect(Math.abs(turn(p, ".rs-pg-trunk", t)), `level at ${t}`).toBeLessThan(6);
      const lip = boxOf(outline(p, LIP, t).filter(([x, y]) => x > 35 && x < 80 && y < 85));
      expect(lowest(p, TRUNK, t)).toBeGreaterThan(lip.bottom + 3);
      expect(lip.height, "uneven").toBeGreaterThan(2.5);
      for (const { x, top } of every(p).map((leg) => p.box(hoofOf(leg), t)))
        expect(top, "out of sight").toBeGreaterThan(edge(outline(p, LIP, t), x, "min"));
    }
    const at = (t: Time) => p.point(".rs-pg-trunk", [72, 52], t)[0];
    const crest = (t: Time) => p.point(LIP, [55, 80.4], t)[0];
    const times = range(0, 1.86, 0.03);
    const strokes = ways(times.map(at));
    expect(strokes.map(({ is }) => is)).toEqual([-1, 1, -1, 1]);
    for (const { is, from, to } of strokes) {
      const turns = (is < 0 ? [to, from - 1] : [from - 1, to]).map((i) => times[i]);
      const [ahead, behind] = turns as [number, number];
      const [up, down] = [p.box(DISC, ahead), p.box(DISC, behind)];
      expect(at(behind) - at(ahead)).toBeGreaterThan(7.5);
      expect(Math.min(down.x - up.x, down.y - up.y)).toBeGreaterThan(8);
      expect(down.bottom, "the chin in the mud").toBeGreaterThan(SURFACE + 1);
      expect(up.bottom).toBeLessThan(SURFACE - 4);
      expect(crest(ahead) - crest(behind), "against the trunk").toBeGreaterThan(2);
      const clods = [above(p, FRONT, ahead), above(p, REAR, behind)];
      expect(Math.min(...clods)).toBeGreaterThan(3);
      expect(above(p, FRONT, behind) + above(p, REAR, ahead)).toBeLessThan(0.5);
    }
    for (const t of range(0.24, 1.86, 0.06)) expect(shut(p, t), `eyes at ${t}`).toBe(true);
    for (const t of [0, 2.1, 4, 5.5, "rest" as const]) expect(shut(p, t)).toBe(false);
    // Shut: skin over the whole eye, with the line of the lid on it
    const [eye, skin] = [p.box(EYE, 1), p.box(SKIN, 1)];
    expect(overlap(eye, skin)).toBeCloseTo(eye.width);
    expect([skin.top < eye.top, skin.bottom > eye.bottom]).toEqual([true, true]);
    expect(paintOf(p, SKIN, "fill", 1)).toBe(paintOf(p, SKULL));
    // The pose for reduced motion: the front up, clods at both ends
    expect(lowest(p, DISC, "rest")).toBeLessThan(SURFACE - 4);
    for (const clods of [FRONT, REAR]) expect(above(p, clods, "rest")).toBeGreaterThan(3);
  });

  it("FR-005: sits up on two straight forelegs, shakes the head: the snout stays, the ears swing in turn, mud falls", () => {
    const p = pose("wallow");
    const sitting = range(2.4, 3.12, 0.03);
    for (const t of sitting) {
      expect(rump(p, t), `at ${t}`).toBeLessThan(-12);
      expect(lowest(p, TRUNK, t)).toBeGreaterThan(SURFACE);
      expect(shut(p, t)).toBe(true);
      const [far, near] = legs(p, "arm").map((leg) => joints(p, leg, t)) as [Joints, Joints];
      for (const { top, x, stretched } of [far, near]) {
        expect(stretched).toBeGreaterThan(0.94);
        expect(Math.abs(x - top[0])).toBeLessThan(5);
      }
      // Side by side with a gap between them, not one thick post
      const apart = Math.min(far.knee[0] - near.knee[0], far.x - near.x);
      expect(apart - strokeWidth(p, p.all(LEG)[0] as Element, t), `gap at ${t}`).toBeGreaterThan(1);
    }
    const snout = sitting.map((t) => p.box(DISC, t));
    expect(spread(snout.map(({ x }) => x))).toBeLessThan(2);
    expect(spread(snout.map(({ y }) => y))).toBeLessThan(3);
    const [far, near] = p.all(".rs-pg-ear") as [Element, Element];
    const swings = runs(range(2.58, 3.06, 0.02), (t) => Math.trunc(turn(p, near, t) / 15));
    expect(swings.map(({ is }) => is).filter(Boolean)).toEqual([-1, 1, -1, 1, -1]);
    for (const t of range(2.58, 3.06, 0.12))
      expect(turn(p, far, t) * Math.sign(turn(p, near, t)), `at ${t}`).toBeLessThan(-15);
    // Mud falls from the lower edge of the jaw
    const falling = runs(moments(6, 0.02), (t) => above(p, FALL, t) > 0).filter(({ is }) => is);
    expect(falling).toHaveLength(2);
    for (const { from, to } of falling) {
      expect([from > 2.5, to < 3.15]).toEqual([true, true]);
      for (const drop of p.strokes(FALL, from).map(boxOf)) {
        const jaw = edge(outline(p, SKULL, from), drop.x, "max");
        expect(drop.bottom).toBeGreaterThan(jaw);
        expect(drop.top).toBeLessThan(jaw + 2);
      }
    }
  });

  it("FR-006: raises the rump first, on forefeet that stay in place, then the front; the belly drips", () => {
    const p = pose("wallow");
    const high = maxBy(range(3.18, 4.38, 0.03), (t) => rump(p, t));
    expect(rump(p, high)).toBeGreaterThan(5);
    expect(high).toBeLessThan(3.9);
    for (const leg of legs(p, "arm")) {
      expectStuck(p, leg, 3.12, 4.92);
      expect(joints(p, leg, high).stretched).toBeLessThan(0.85);
      expect(joints(p, leg, 4.4).stretched).toBeGreaterThan(0.97);
    }
    for (const t of range(4.32, 4.5, 0.03)) expect(Math.abs(rump(p, t))).toBeLessThan(2);
    // Every drop is behind the trunk or under the mud until it falls
    const clear = moments(6, 0.03).filter((t) =>
      p.strokes(".rs-pg-drip", t).some((drop) => {
        const hidden = drop.every((at) => at[1] > SURFACE || isInside(at, outline(p, TRUNK, t)));
        return !hidden;
      }),
    );
    expect(clear.length).toBeGreaterThan(5);
    expect(Math.min(...clear)).toBeGreaterThan(3.6);
    expect(Math.max(...clear)).toBeLessThan(4.2);
  });

  it("FR-007: noses the mud standing, kneels on one wrist after the other, rump high, and drops it last", () => {
    const p = pose("wallow");
    const [far, near] = legs(p, "arm");
    for (const t of range(4.77, 4.92, 0.03)) {
      expect(lowest(p, DISC, t), `in the mud at ${t}`).toBeGreaterThan(SURFACE - 0.5);
      for (const leg of [far, near]) expect(joints(p, leg, t).knee[1]).toBeLessThan(SURFACE - 2);
    }
    const [first, second] = [near, far].map((leg) =>
      range(4.8, 5.5, 0.01).find((t) => joints(p, leg, t).knee[1] > SURFACE + 1),
    ) as [number, number];
    expect(second - first).toBeGreaterThan(0.12);
    const held = range(second, 5.9, 0.02).filter((t) => rump(p, t) > 8);
    expect(spread(held)).toBeGreaterThan(0.4);
    for (const leg of legs(p, "ham")) {
      expectStuck(p, leg, 3.6, 5.64);
      const sunk = range(5.64, 5.94, 0.03).map((t) => joints(p, leg, t).y);
      expect(Math.max(...sunk)).toBeLessThan(SURFACE + 10);
    }
    // Drops fly beside the breast when it lands, beside the rump when that does
    const flights = p.all(".rs-pg-splash").map((drops) => {
      const seen = range(4, 7, 0.02).filter((t) => above(p, drops, t) > 8);
      return { from: seen[0] as number, to: seen.at(-1) as number, x: p.box(drops, 5.4).x };
    });
    const [breast, tail] = flights as [(typeof flights)[0], (typeof flights)[0]];
    expect([breast.from > second, breast.to < 5.7]).toEqual([true, true]);
    expect([tail.from > 5.75, tail.to < 6.2]).toEqual([true, true]);
    expect(breast.x).toBeLessThan(p.box(TRUNK, 5.4).left - 10);
    expect(tail.x).toBeGreaterThan(p.box(TRUNK, 5.88).right);
  });

  it("FR-008: roots with planted feet, leaning into the snout; clods grow at it and crumble in place", () => {
    const p = pose("root");
    const times = moments(3);
    for (const feet of every(p).map((leg) => times.map((t) => joints(p, leg, t))))
      for (const axis of ["x", "y"] as const)
        expect(spread(feet.map((foot) => foot[axis]))).toBeLessThan(0.5);
    expect(spread(times.map((t) => p.point(".rs-pg-trunk", [72, 52], t)[0]))).toBeGreaterThan(2);
    for (const t of [0, 0.99, 1.5]) expect(lowest(p, DISC, t)).toBeGreaterThan(SURFACE - 1);
    expect(lowest(p, DISC, 2.16)).toBeLessThan(SURFACE - 6);
    expect(p.box(DISC, 0.54).left).toBeLessThan(p.box(DISC, 0).left - 5);
    const grown = times.filter((t) => above(p, FRONT, t) > 0.3);
    expect(grown[0]).toBeGreaterThan(0.1);
    expect(Math.max(...grown.map((t) => above(p, FRONT, t)))).toBeGreaterThan(7);
    // Pushed ahead, to the left, and never back
    expect(ways(grown.map((t) => p.box(FRONT, t).x)).every(({ is }) => is < 1)).toBe(true);
    for (const t of [...grown.filter((time) => time < 2.2), "rest" as const])
      expect(overlap(p.box(FRONT, t), p.box(DISC, t)), `at the snout at ${t}`).toBeGreaterThan(3);
    for (const t of [...grown, "rest" as const]) {
      const [clods, ground] = [p.painted(FRONT, t), p.box(LIP, t)] as [Box, Box];
      expect(clods.left, `on the mud at ${t}`).toBeGreaterThan(ground.left);
      expect(clods.right).toBeLessThan(ground.right);
    }
    for (const t of times) expect(above(p, REAR, t)).toBe(0);
    const crumbs = runs(times, (t) => above(p, FALL, t) > 0);
    expect(crumbs.map(({ is }) => is)).toEqual([false, true, false]);
    const [fall, heap] = [FALL, FRONT].map((part) => p.box(part, crumbs[1]?.from ?? 0));
    expect(overlap(fall as Box, heap as Box)).toBeCloseTo((fall as Box).width);
    // The pose for reduced motion: the snout at the soil it has pushed up
    expect(lowest(p, DISC, "rest")).toBeGreaterThan(SURFACE - 2);
    expect(above(p, FRONT, "rest")).toBeGreaterThan(3);
  });

  it("FR-009: the tail hangs and swings while it roots, and is curled and only flicks in the mud", () => {
    const [root, wallow] = [pose("root"), pose("wallow")];
    expect([HANG, CURL].map((tail) => root.opacity(tail, 1))).toEqual([1, 0]);
    expect([HANG, CURL].map((tail) => wallow.opacity(tail, 1))).toEqual([0, 1]);
    for (const t of moments(3, 0.1)) {
      const line = outline(root, HANG, t);
      const [from, end] = [line[0], line.at(-1)] as [Point, Point];
      expect(end[1] - from[1]).toBeGreaterThan(14);
      expect(isInside(from, outline(root, TRUNK, t), 1)).toBe(true);
    }
    expect(spread(moments(3).map((t) => turn(root, HANG, t)))).toBeGreaterThan(10);
    const flick = spread(moments(6).map((t) => turn(wallow, CURL, t)));
    expect([flick > 5, flick < 25]).toEqual([true, true]);
    const curl = strokesOf(wallow.all(CURL)[0])[0] as Point[];
    const steps = curl.slice(1).map((at, i) => distance(at, curl[i] as Point));
    expect(steps.reduce((a, b) => a + b)).toBeGreaterThan(2 * boxOf(curl).width);
  });

  it("FR-010: the joints hold, wrists bend to the front and hocks to the rear; the mouth is a straight line", () => {
    for (const behavior of BOTH) {
      const p = pose(behavior);
      for (const t of [...moments(CYCLES[behavior], 0.05), "rest" as const])
        for (const [i, leg] of every(p).entries()) {
          const { top, end, knee, ahead } = joints(p, leg, t);
          expect(isInside(top, outline(p, TRUNK, t), 1.5), `at ${t}`).toBe(true);
          expect(distance(end, knee)).toBeLessThan(0.1);
          if (knee[1] < SURFACE)
            expect(i < 2 ? -ahead : ahead, `bends at ${t}`).toBeGreaterThan(-0.6);
        }
    }
    const mouth = strokesOf(pose("root").all(".rs-pg-mouth")[0])[0] as Point[];
    expect([mouth.length, boxOf(mouth).height < 1]).toEqual([2, true]);
  });

  it("FR-011: in mono pig, mud and clods are ink, with snout, nostrils, eye, ear, cheek and thigh in paper", () => {
    for (const behavior of BOTH) {
      const { frame } = setup({ behavior, ...MONO });
      const [p, paint] = [poseOf(frame), painter(frame, 0.54)];
      const tail = behavior === "root" ? HANG : CURL;
      const pig = [TRUNK, BELLY, SKULL, CHIN, DISC, EAR, FAR_EAR, tail, ".rs-pg-hoof"];
      expect(paint(...pig, LIP, FRONT)).toBe(MONO.color);
      expect(paintOf(p, LEG, "stroke")).toBe(MONO.color);
      const lines = [EDGE, CHEEK, THIGH];
      expect(paint(NOSTRILS, EYE, ".rs-pg-pink", ...lines)).toBe(MONO.secondaryColor);
      expect(p.opacity(".rs-pg-pool", 0)).toBe(0);
      expect(p.box(EDGE, 0).height).toBeGreaterThan(0.6 * p.box(DISC, 0).height);
      expect(strokeWidth(p, EDGE, 0)).toBeGreaterThan(1.4);
      expect(isOver(p.all(EDGE)[0] as Element, p.all(DISC)[0] as Element)).toBe(true);
      // Two short lines, inside the part they belong to
      for (const [line, part] of [
        [CHEEK, SKULL],
        [THIGH, TRUNK],
      ] as const) {
        const [mark, whole] = [outline(p, line, 0), outline(p, part, 0)];
        expect(mark.every((at) => isInside(at, whole))).toBe(true);
        expect(boxOf(mark).height).toBeLessThan(0.55 * boxOf(whole).height);
        expect(boxOf(mark).x).toBeGreaterThan(boxOf(whole).x);
      }
    }
    expect(paintOf(poseOf(setup(MONO).frame), LID, "stroke", 1)).toBe(MONO.secondaryColor);
    expect(pose("wallow").opacity(".rs-pg-pool", 0)).toBe(1);
  });
});
