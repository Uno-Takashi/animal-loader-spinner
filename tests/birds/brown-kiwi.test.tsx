import { describe, expect, it } from "vitest";
import { BROWN_KIWI_INFO, BrownKiwiSpinner } from "../../src/birds/brown-kiwi";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  crossings,
  dashesOf,
  dense,
  distance,
  distanceTo,
  expectPlanted,
  farthest,
  isInside,
  isOver,
  jointOf,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  painter,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  turnBetween,
} from "../pose";

const setup = spinnerSetup(BrownKiwiSpinner);
const PROBE = poseOf(setup({}).frame);
const SNIFF = poseOf(setup({ behavior: "sniff" }).frame);
/** Both behaviors, with every time of their cycle and the pose at rest. */
const ALWAYS: [string, Pose, Time[]][] = [
  ["probe", PROBE, ["rest", ...moments(6)]],
  ["sniff", SNIFF, ["rest", ...moments(4)]],
];

/** The bird itself, not the wider copy that makes its outline. */
const BIRD = "svg svg > .rs-kw-k";
const TRUNK = `${BIRD} > .rs-kw-bo`;
/** The neck in two parts, each turning in the one before, with the piece that rounds the nape. */
const NECK = `${BIRD} > .rs-kw-n > .rs-kw-bo:not(.rs-kw-na)`;
const NAPE = `${BIRD} > .rs-kw-n > .rs-kw-na`;
const THROAT = `${BIRD} .rs-kw-n .rs-kw-n > .rs-kw-bo`;
const HEAD = `${BIRD} .rs-kw-h .rs-kw-hd`;
/** The end of the neck, along which the head slides. */
const CAP = `${BIRD} .rs-kw-n .rs-kw-n > .rs-kw-hd`;
const BILL = `${BIRD} .rs-kw-bi`;
const NOSTRIL = `${BILL} + .rs-kw-wh`;
const BRISTLES = `${BIRD} .rs-kw-wh:has(+ .rs-kw-bi)`;
const EYE = `${BIRD} .rs-kw-ey`;
const GLINT = `${BIRD} .rs-kw-gl`;
const DARK = `${BIRD} > .rs-kw-st`;
const LIGHT = `${BIRD} > .rs-kw-li`;
const RIM = ".rs-kw-hem > .rs-kw-k > .rs-kw-bo";
const LINE = ".rs-kw-gr";
/** The soil of the hole that is made, and of the one of the cycle before. */
const NEW = "svg svg > .rs-kw-w .rs-kw-new";
const LAST = "svg svg > .rs-kw-w > .rs-kw-so";
/** The near leg is painted a second time, without a line where it runs into the trunk. */
const LEGS = [".rs-kw-near:not(.rs-kw-up)", ".rs-kw-far"] as const;

/** Where the surface of the ground is. */
const GROUND = PROBE.box(LINE, 0).y - strokeWidth(PROBE, LINE, 0) / 2;
const DASHES = dashesOf(PROBE, LINE);
/** How long the trunk is; in `probe` the neck hides its front. */
const LONG = SNIFF.box(TRUNK, "rest").width;
const middle = (p: Pose, part: string, t: Time): Point => middleOf(p.box(part, t));
const headJoint = (p: Pose, t: Time) => jointOf(p, `${BIRD} .rs-kw-h`, t);
const neckJoint = (p: Pose, t: Time) => jointOf(p, `${BIRD} > .rs-kw-n`, t);
/** How far the trunk is tipped forward. */
const tilt = (p: Pose, t: Time) => slopeOf(jointOf(p, BIRD, t), neckJoint(p, t));
const tip = (p: Pose, t: Time) => farthest(outline(p, BILL, t), headJoint(p, t));
/** Where the hole is: the lowest place between its two heaps. */
const hole = (soil: string, t: Time) => {
  const between = outline(PROBE, soil, t).filter(([x]) => Math.abs(x - PROBE.box(soil, t).x) < 5);
  return maxBy(between, ([, y]) => y);
};
/** Where the bill crosses the surface of the ground, if it does. */
function entry(t: Time) {
  const at = crossings(outline(PROBE, BILL, t), "y", GROUND);
  return at.length > 1 ? (at[0]! + at.at(-1)!) / 2 : undefined;
}
/** How deep the tip of the bill is in the ground. */
const depth = (t: Time) => tip(PROBE, t)[1] - GROUND;
/** The joints of a leg from the ground up, and the end of the shank in the trunk. */
function leg(p: Pose, side: string, t: Time) {
  const [[toes, heel]] = p.strokes(`${side} .rs-kw-ta`, t) as [[Point, Point]];
  return { toes, heel, hip: minBy(outline(p, `${side} .rs-kw-th`, t), ([, y]) => y) };
}
/** When the ball of a foot is on the ground; as it leaves, the foot rolls over its toes. */
const standing = (side: string) => {
  const height = (t: Time) => leg(PROBE, side, t).toes[1];
  return runs(range(0, 5.98, 0.02), (t) => height(t) > height("rest") - 0.05);
};
/** Whether a dash of the ground lies at a place. */
function isDrawn(x: number, t: Time) {
  const dashes = PROBE.value(LINE, "stroke-dasharray", t)!.split(" ").map(Number);
  let at = (((x - DASHES.at(t)) % DASHES.repeat) + DASHES.repeat) % DASHES.repeat;
  return dashes.findIndex((length) => (at -= length) < 0) % 2 === 0;
}
/** The sharpest corner of the outline over 3 units to each side, from the trunk to the head: nape 1, breast -1. */
function nook(p: Pose, t: Time, side: 1 | -1) {
  const shapes = [TRUNK, NAPE, NECK, THROAT, HEAD].map((part) => dense(outline(p, part, t)));
  const [from, to] = [neckJoint(p, t), headJoint(p, t)];
  const [back] = minBy(shapes[0]!, ([, y]) => y);
  const line = shapes.flatMap((shape) =>
    shape.filter((q) => !shapes.some((o) => o !== shape && isInside(q, o, 0.15))),
  );
  const corners = line
    .filter((q) => q[0] > back && side * (slopeOf(from, q) - slopeOf(from, to)) < 0)
    .filter((q) => (side > 0 ? q[0] < to[0] : distance(q, to) > 13))
    .map((q) => {
      const ways = line.filter((o) => Math.abs(distance(o, q) - 3) < 0.6).map((o) => slopeOf(q, o));
      const between = ways.flatMap((a) => ways.map((b) => Math.abs(turnBetween(a, b))));
      return 180 - Math.max(...between);
    });
  return Math.max(...corners);
}

describe("North Island brown kiwi", () => {
  describeSpinnerContract(BrownKiwiSpinner, BROWN_KIWI_INFO, {
    spec: "121-brown-kiwi",
    scientificName: "Apteryx mantelli",
    behaviors: { probe: 6, sniff: 4 },
    morphs: ["normal", "white"],
    primary: "body",
    secondary: "bill",
    paper: ["streak", "eye", "edge"],
    paperOf: { white: ["body", "head", "light", "glint", "edge"] },
    leavesFrame: ".rs-kw-gr", // the ground runs on
    jumps: ".rs-kw-w,.rs-kw-new", // from one hole to the next
  });

  it.each(ALWAYS)(
    "FR-001, FR-004: %s shows an egg with a small gray head on a neck that joins it in a curve, no tail, no wing",
    (_, p, times) => {
      const [trunk, head] = [p.box(TRUNK, "rest"), p.box(HEAD, "rest")];
      expect(trunk.height / trunk.width > 0.7 && trunk.height / trunk.width < 1.2).toBe(true);
      expect(head.width).toBeLessThan(trunk.width / 2.2);
      // Nothing is painted on the trunk but streaks
      const filled = p
        .all(`${BIRD} > path`)
        .filter((part) => p.inherited(part, "fill", "rest") !== "none");
      expect(filled.length).toBe(1);
      for (const t of times) {
        const at = `at ${t}`;
        const [egg, neck, throat] = [TRUNK, NECK, THROAT].map((part) => outline(p, part, t));
        const body = boxOf(egg!);
        // The rump is round: near its rear end the trunk is still high, and nothing is behind it
        const rear = boxOf(egg!.filter(([x]) => x < body.left + body.width / 8));
        expect(rear.height, at).toBeGreaterThan(body.height * 0.4);
        for (const part of p.all(`${BIRD} path,${BIRD} circle`))
          expect(p.box(part, t).left, at).toBeGreaterThanOrEqual(body.left - 0.01);
        // Each part starts in the one before
        expect(isInside(neckJoint(p, t), egg!, 8), at).toBe(true);
        const second = jointOf(p, `${BIRD} .rs-kw-n .rs-kw-n`, t);
        expect(isInside(second, neck!, 8) && isInside(second, throat!), at).toBe(true);
        const [joint, end] = [headJoint(p, t), tip(p, t)];
        const gray = [HEAD, CAP].map((part) => outline(p, part, t));
        expect(isInside(joint, throat!) && isInside(joint, gray[0]!, 5), at).toBe(true);
        // Gray in front of the joint and above the bill, however far the head slides back along the neck
        const front = dense(throat!)
          .filter((q) => distance(q, end) < distance(joint, end))
          .filter((q) => slopeOf(joint, q) < slopeOf(joint, end));
        const isGray = (q: Point) => gray.some((g) => isInside(q, g) || distanceTo(g, q) < 1);
        expect(front.length > 4 && front.every(isGray), `front ${at}`).toBe(true);
      }
      for (const t of times.filter((_time, i) => i % 3 === 0)) {
        expect(nook(p, t, 1), `nape at ${t}`).toBeLessThan(47);
        // The neck hangs from the belly in one, and stands on the breast in the other
        expect(nook(p, t, -1), `breast at ${t}`).toBeLessThan(p === PROBE ? 45 : 20);
      }
    },
  );

  it("FR-002: the bill is long, slender, curved down and pale, with a nostril at its tip and bristles at its base", () => {
    const paint = painter(setup({}).frame);
    const rim = strokeWidth(PROBE, `.rs-kw-hem .rs-kw-bi`, "rest");
    for (const [, p] of ALWAYS) {
      const [end, line] = [tip(p, "rest"), outline(p, BILL, "rest")];
      const face = maxBy(outline(p, HEAD, "rest"), (q) => -distance(q, end));
      const long = distance(face, end);
      const share = long / LONG;
      expect(share > 0.42 && share < 0.6, `${share}`).toBe(true);
      // How far its two edges are from the straight line between the face and the tip, upward less than 0
      const along = slopeOf(face, end);
      const [center, front] = [0.42, 0.85].map((from) =>
        line
          .map((q) => [distance(q, face), ((slopeOf(face, q) - along) * Math.PI) / 180] as const)
          .filter(([far]) => far > long * from && far < long * (from + 0.14))
          .map(([far, turn]) => far * Math.sin(turn)),
      );
      const width = spread(center!) + rim;
      expect(width / long).toBeLessThan(0.18);
      expect(spread(front!) + rim).toBeLessThan(width * 0.95);
      expect(Math.min(...center!) + Math.max(...center!)).toBeLessThan(-0.4);
      expect(distance(middle(p, NOSTRIL, "rest"), end)).toBeLessThan(long / 6);
      expect(isInside(middle(p, NOSTRIL, "rest"), line)).toBe(true);
      const bristles = p.strokes(BRISTLES, "rest");
      expect(bristles.length).toBeGreaterThan(2);
      for (const [root, ...rest] of bristles) {
        expect(distance(root!, face)).toBeLessThan(long / 4);
        expect(isInside(rest.at(-1)!, outline(p, HEAD, "rest"))).toBe(false);
        // Forward along the bill, as in photographs
        expect(Math.abs(slopeOf(root!, rest.at(-1)!) - along)).toBeLessThan(35);
      }
      expect(p.seen(BRISTLES, "stroke", "rest")).toBe(true);
    }
    expect(channelSum(paint(BILL))).toBeGreaterThan(channelSum(paint(TRUNK)) + 150);
    expect(contrast(paint(NOSTRIL), paint(BILL))).toBeGreaterThan(2);
  });

  it.each(ALWAYS)(
    "FR-003: %s stands on two legs of three pieces, the heel backward, three toes in front and one behind",
    (_, p, times) => {
      expect(strokeWidth(p, `${LEGS[0]} .rs-kw-ta`, "rest") / LONG).toBeGreaterThan(0.075);
      for (const side of LEGS) {
        const toes = p.strokes(`${side} .rs-kw-to > .rs-kw-ft`, "rest");
        const forward = toes.filter((toe) => toe.at(-1)![0] > toe[0]![0]);
        expect([forward.length, toes.length]).toEqual([3, 4]);
        const hind = toes.find((toe) => !forward.includes(toe))!;
        expect(boxOf(hind).bottom).toBeLessThan(GROUND - 2);
        expect(lengthOf(hind)).toBeLessThan(Math.min(...forward.map(lengthOf)));
        expect(Math.abs(boxOf(forward.flat()).bottom + 1.2 - GROUND)).toBeLessThan(0.3);
        const round = distance(leg(p, side, "rest").hip, jointOf(p, BIRD, "rest"));
        for (const t of times) {
          const { toes: foot, heel, hip } = leg(p, side, t);
          const at = `${side} at ${t}`;
          // The heel lies behind the straight line from the foot to the hip
          const share = (heel[1] - foot[1]) / (hip[1] - foot[1]);
          expect(heel[0], at).toBeLessThan(foot[0] + (hip[0] - foot[0]) * share - 1);
          expect(isInside(heel, outline(p, `${side} .rs-kw-th`, t)), at).toBe(true);
          expect(isInside(hip, outline(p, TRUNK, t)), at).toBe(true);
          // The round end of the shank stays on the joint of the hip
          expect(Math.abs(distance(hip, jointOf(p, BIRD, t)) - round), at).toBeLessThan(2);
          const [root] = p.strokes(`${side} .rs-kw-to > .rs-kw-ft`, t)[1]!;
          expect(distance(root!, foot), at).toBeLessThan(0.5);
        }
      }
    },
  );

  it("FR-003, FR-004: brown, streaked darker and lighter from neck to rump, the head grayer, eye and far leg dark", () => {
    const paint = painter(setup({}).frame);
    const [trunk, head] = [paint(TRUNK, NAPE, NECK, THROAT), paint(HEAD, CAP)];
    const [red, green, blue] = channels(trunk);
    expect(red > green + 30 && green > blue + 20).toBe(true);
    expect(chroma(head)).toBeLessThan(chroma(trunk) / 1.8);
    expect(channelSum(paint(DARK))).toBeLessThan(channelSum(trunk) - 120);
    expect(channelSum(paint(LIGHT))).toBeGreaterThan(channelSum(trunk) + 80);
    expect(isOver(PROBE.all(CAP)[0]!, PROBE.all(".rs-kw-mi").at(-1)!)).toBe(true);
    for (const [, p] of ALWAYS)
      for (const streaks of [DARK, LIGHT]) {
        expect(p.strokes(streaks, "rest").length).toBeGreaterThan(6);
        expect(p.box(streaks, "rest").width / LONG).toBeGreaterThan(0.44);
        expect(strokeWidth(p, streaks, "rest")).toBeGreaterThan(1);
        for (const line of p.strokes(streaks, "rest")) {
          for (const end of [line[0]!, line.at(-1)!])
            expect(isInside(end, outline(p, TRUNK, "rest"), 0.7)).toBe(true);
          const neck = neckJoint(p, "rest");
          expect(distance(line.at(-1)!, neck)).toBeGreaterThan(distance(line[0]!, neck));
        }
        // Over the neck, which would cut them off
        expect(isOver(p.all(streaks)[0]!, p.all(NECK)[0]!)).toBe(true);
      }
    expect(luminance(paint(EYE))).toBeLessThan(0.03);
    const [eye, skull] = [PROBE.box(EYE, "rest"), PROBE.box(HEAD, "rest")];
    expect(eye.width).toBeLessThan(skull.width / 4);
    expect(isInside([eye.x, eye.y], outline(PROBE, HEAD, "rest"), eye.width / 2)).toBe(true);
    for (const part of [".rs-kw-ft", ".rs-kw-th"]) {
      const [near, far] = LEGS.map((side) => paint(`${side} ${part}`));
      expect(channelSum(far!), part).toBeLessThan(channelSum(near!) - 80);
    }
  });

  it("FR-005: four steps, near and far in turn; a foot that carries weight goes with the ground", () => {
    const steps = LEGS.flatMap((side) => {
      const all = standing(side);
      const foot = (t: Time) => leg(PROBE, side, t).toes;
      /** How high the end of the middle toe is. */
      const toe = (t: Time) =>
        maxBy(PROBE.strokes(`${side} .rs-kw-to > .rs-kw-ft`, t).flat(), ([x]) => x)[1];
      for (const { from, to } of all.filter((stand) => stand.is && stand.to > stand.from)) {
        expectPlanted(foot, DASHES.at, { from, to, slack: 0.3, repeat: DASHES.repeat });
        // It stands on its toes, too: they are down soon after it lands
        for (const t of range(from && from + 0.06, to - 0.1, 0.05))
          expect(Math.abs(toe(t) - toe("rest")), `toe at ${t}`).toBeLessThan(0.5);
      }
      return all.filter(({ is }) => !is).map(({ from, to }) => ({ side, from, to }));
    }).sort((a, b) => a.from - b.from);
    expect(steps.map(({ side }) => side)).toEqual([...LEGS, ...LEGS]);
    steps.forEach(({ side, from, to }, i) => {
      // One foot is always down
      if (i > 0) expect(from).toBeGreaterThan(steps[i - 1]!.to);
      const way = range(from, to, 0.02).map((t) => leg(PROBE, side, t).toes);
      expect(way.at(-1)![0] - way[0]![0]).toBeGreaterThan(LONG * 0.4);
      expect(boxOf(way).height).toBeGreaterThan(4);
    });
    // Then the ground stands still
    expect(steps.at(-1)!.to).toBeLessThan(2.6);
    expect(spread(range(2.6, 5.9, 0.1).map(DASHES.at))).toBe(0);
  });

  it("FR-006, FR-009: taps the ground twice on the way and lifts the bill again, the head up at the end", () => {
    const taps = runs(range(0, 2.4, 0.02), (t) => Math.abs(depth(t)) < 0.6);
    expect(taps.map(({ is }) => is)).toEqual([false, true, false, true, false]);
    for (const { is, from, to } of taps) {
      if (is) expect(to - from).toBeLessThan(0.3);
      else expect(Math.min(...range(from, to, 0.02).map(depth))).toBeLessThan(-8);
    }
    const high = Math.min(...range(5.4, 5.98, 0.02).map((t) => PROBE.box(HEAD, t).top));
    expect(high).toBeLessThan(PROBE.box(HEAD, 0).top - 6);
  });

  it("FR-007: the bill goes into one hole, is levered, drawn partly out, levered again, goes in up to the face", () => {
    const long = distance(tip(PROBE, 0), headJoint(PROBE, 0));
    // In one go
    const inside = range(2.4, 5.98, 0.02).filter((t) => depth(t) > 1);
    expect(spread(inside)).toBeCloseTo((inside.length - 1) * 0.02);
    for (const t of ["rest" as const, 2.62, ...inside]) {
      const at = entry(t) ?? tip(PROBE, t)[0];
      expect(Math.abs(at - hole(LAST, "rest")[0]), `at ${t}`).toBeLessThan(1.6);
      // The hole is a gap in the ground, and nothing is seen below the surface
      expect(isDrawn(at, t), `ground at ${t}`).toBe(false);
      expect(PROBE.painted(BILL, t)?.bottom ?? 0, `at ${t}`).toBeLessThanOrEqual(GROUND + 0.01);
      expect(PROBE.box(EYE, t).bottom, `at ${t}`).toBeLessThan(GROUND);
    }
    // On the soil at rest and before it goes in
    for (const t of ["rest", 2.62] as const) expect(Math.abs(depth(t))).toBeLessThan(0.6);
    const deepest = maxBy(inside, depth);
    const out = minBy(range(3.4, 4.2, 0.02), depth);
    expect(depth(out)).toBeGreaterThan(2);
    const slope = (t: number) => slopeOf(headJoint(PROBE, t), tip(PROBE, t));
    // Twice there and back, the trunk rocking along
    for (const lever of [range(2.96, out, 0.02), range(out, 4.6, 0.02)]) {
      const [most, least] = [maxBy(lever, slope), minBy(lever, slope)];
      expect(depth(maxBy(lever, depth))).toBeGreaterThan(depth(out) * 2);
      expect(least).toBeGreaterThan(most);
      expect(slope(most) - slope(least)).toBeGreaterThan(28);
      expect(tilt(PROBE, most) - tilt(PROBE, least)).toBeGreaterThan(10);
    }
    expect(deepest).toBeGreaterThan(4.6);
    expect(depth(deepest)).toBeGreaterThan(long * 0.65);
    expect(PROBE.box(HEAD, deepest).bottom).toBeGreaterThan(GROUND - 0.6);
    expect(tilt(PROBE, deepest) - tilt(PROBE, 0)).toBeGreaterThan(35);
  });

  it("FR-008: soil rises on both sides of the hole and of the face in it, and stays in the ground", () => {
    const seen = runs(range(2.4, 5.98, 0.02), (t) => (PROBE.painted(NEW, t)?.height ?? 0) > 1);
    expect(seen.map(({ is }) => is)).toEqual([false, true]);
    expect(seen[1]!.from > 2.7 && seen[1]!.from < 3.2).toBe(true);
    // Two heaps, the hole between them
    const [x, y] = hole(NEW, 5);
    const heaps = outline(PROBE, NEW, 5);
    for (const heap of [heaps.filter((q) => q[0] < x), heaps.filter((q) => q[0] > x)])
      expect(boxOf(heap).top).toBeLessThan(y - 2);
    // While the face is in it, the soil lies before it and reaches out on both sides
    for (const t of range(4.82, 5.14, 0.04)) {
      const [face, soil] = [PROBE.box(HEAD, t), PROBE.box(NEW, t)];
      expect(soil.left < face.left - 2 && soil.right > face.right + 2, `at ${t}`).toBe(true);
      expect(GROUND - soil.top).toBeGreaterThan(4);
    }
    for (const part of [BILL, HEAD, TRUNK])
      expect(isOver(PROBE.all(NEW)[0]!, PROBE.all(part)[0]!)).toBe(true);
    for (const { id: morph } of BROWN_KIWI_INFO.morphs) {
      const { frame } = setup({ morph });
      const [paint, p] = [painter(frame, 5), poseOf(frame)];
      for (const color of [paint(HEAD), paint(TRUNK), p.value(NEW, "stroke", 5)!])
        expect(contrast(paint(NEW), color)).toBeGreaterThan(1.5);
    }
    for (const part of [NEW, LAST]) {
      const ground = PROBE.all(part)[0]!.closest(".rs-kw-w")!;
      for (const t of moments(6))
        expect(PROBE.point(ground, [0, 0], t)[0]).toBeCloseTo(DASHES.at(t) - DASHES.at(0));
    }
    // What one cycle leaves is where the next one finds it, and what was there is gone
    expect(PROBE.box(NEW, 5.99).x).toBeCloseTo(PROBE.box(LAST, 0).x);
    expect(PROBE.box(LAST, 5.99).right).toBeLessThan(0);
  });

  it("FR-010: sniffs upright, the head raised and drawn up and back at least four times, feet still", () => {
    const times = moments(4, 0.02);
    const above = (t: Time) => SNIFF.box(TRUNK, t).top - middle(SNIFF, HEAD, t)[1];
    for (const t of ["rest" as const, ...times]) {
      expect(tilt(SNIFF, t), `at ${t}`).toBeLessThan(tilt(PROBE, 0) - 10);
      expect(SNIFF.box(HEAD, t).top, `at ${t}`).toBeLessThan(SNIFF.box(TRUNK, t).top - 1);
      const level = slopeOf(headJoint(SNIFF, t), tip(SNIFF, t));
      expect(level > -14 && level < 32, `${level}`).toBe(true);
      for (const side of LEGS)
        expect(leg(SNIFF, side, t).toes).toEqual(leg(SNIFF, side, "rest").toes);
    }
    expect(above("rest")).toBeGreaterThan(0);
    expect(SNIFF.box(HEAD, "rest").top).toBeLessThan(PROBE.box(HEAD, "rest").top - 25);
    const y = (t: number) => tip(SNIFF, t)[1];
    const ways = runs(times.slice(1), (t) => y(t) < y(t - 0.02) - 0.005);
    const quick = ways.filter(({ is, from, to }) => is && y(from) - y(to) > 8 && to - from < 0.3);
    expect(quick.length).toBeGreaterThan(3);
    for (const { from, to } of quick) {
      const [low, high] = [headJoint(SNIFF, from), headJoint(SNIFF, to)];
      expect(high[1] < low[1] - 3 && high[0] < low[0] - 3, "head up and back").toBe(true);
      expect(above(to), "above the back").toBeGreaterThan(0);
      const down = ways.find((way) => way.from > to)!;
      expect(down.to - down.from).toBeGreaterThan((to - from) * 1.3);
    }
  });

  it("FR-011: white is white all over in an outline, with a pink bill, pink legs and a dark eye", () => {
    const { frame } = setup({ morph: "white" });
    const [p, paint] = [poseOf(frame), painter(frame)];
    for (const part of [TRUNK, NAPE, NECK, THROAT, HEAD, CAP, LIGHT, `${LEGS[0]} .rs-kw-th`])
      expect(luminance(paint(part)), part).toBeGreaterThan(0.8);
    expect(luminance(paint(DARK))).toBeGreaterThan(0.55);
    expect(contrast(p.value(RIM, "stroke", "rest")!, "#ffffff")).toBeGreaterThan(3.5);
    expect(strokeWidth(p, RIM, "rest")).toBeGreaterThan(3);
    for (const part of [BILL, ...LEGS.map((side) => `${side} .rs-kw-ft`)]) {
      const [red, green, blue] = channels(paint(part));
      expect(red > green + 40 && red > blue + 50 && blue > 100, part).toBe(true);
    }
    expect(luminance(paint(EYE))).toBeLessThan(0.03);
  });

  it.each(BROWN_KIWI_INFO.morphs.map(({ id }) => id))(
    "FR-012: in mono %s has streaks and an eye that stand out, with a mark in the eye",
    (morph) => {
      const { frame } = setup({ morph, ...MONO });
      const [p, paint] = [poseOf(frame), painter(frame)];
      const [ink, paper] = [MONO.color, MONO.secondaryColor];
      const [skin, mark] = morph === "white" ? [paper, ink] : [ink, paper];
      expect(paint(TRUNK, NAPE, NECK, THROAT, HEAD, CAP)).toBe(skin);
      expect([paint(DARK), paint(EYE), paint(GLINT)]).toEqual([mark, mark, skin]);
      expect([paint(BILL), p.value(RIM, "stroke", "rest")]).toEqual([ink, ink]);
      // The heaps are parted from the head in them by a line
      expect([paint(NEW), p.value(NEW, "stroke", 5)]).toEqual([ink, paper]);
      expect(strokeWidth(p, NEW, 5)).toBeGreaterThan(0.8);
      const [eye, dot] = [p.box(EYE, "rest"), p.box(GLINT, "rest")];
      expect(isInside([dot.x, dot.y], outline(p, EYE, "rest"), dot.width / 2)).toBe(true);
      expect(dot.width).toBeGreaterThan(eye.width / 4);
    },
  );
});
