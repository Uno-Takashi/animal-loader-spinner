import { describe, expect, it } from "vitest";
import { BEAVER_INFO, BeaverSpinner } from "../../src/mammals/beaver";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, channelSum, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Target,
  type Time,
  boxOf,
  dashesOf,
  distance,
  expectPlanted,
  isInside,
  isOver,
  maxBy,
  minBy,
  moments,
  outline,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  turnOf,
} from "../pose";

const setup = spinnerSetup(BeaverSpinner);
const BODY = ".rs-bv-bd > .rs-bv-f";
const HEAD = ".rs-bv-hd";
const SKULL = ".rs-bv-hd > .rs-bv-f";
const NOSE = ".rs-bv-hd > .rs-bv-dk:not(.rs-bv-rm)";
const EYE = ".rs-bv-ey";
const EAR = ".rs-bv-er";
const FAR_EAR = ".rs-bv-hd > .rs-bv-rm";
const TEETH = ".rs-bv-to";
const TAIL = ".rs-bv-tl > .rs-bv-dk";
const SCALES = ".rs-bv-tl > .rs-bv-sc";
const ARM = ".rs-bv-al > .rs-bv-f";
/** The far arm, then the far thigh. */
const FAR = ".rs-bv-far";
const PAW = ".rs-bv-al > .rs-bv-dk";
const FEET = ".rs-bv-lg > .rs-bv-dk";
const [TRUNK, WOOD, HEAP] = [".rs-bv-tk", ".rs-bv-wd", ".rs-bv-tr > .rs-bv-ci"];
const [CHIP, CRUMBS] = [".rs-bv-cp", ".rs-bv-cr"];
const [LOAD, STICKS] = [".rs-bv-md", ".rs-bv-sk"];
const [LEAVES, ROOTS] = [".rs-bv-ld > .rs-bv-lf", ".rs-bv-ld > .rs-bv-gn"];
const GROUND = ".rs-bv-gr";
const GNAW = moments(4, 0.04);
const CARRY = moments(2.4, 0.04);
const BITES = [0, 1, 2];

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
/** An outline with points along its straight sides too, where the path has only its corners. */
const dense = (points: Point[]): Point[] =>
  points.flatMap((p, i) => {
    const q = points[(i + 1) % points.length] as Point;
    const count = Math.max(1, Math.ceil(distance(p, q)));
    return range(0, count - 1).map((k): Point => [
      x(p) + ((x(q) - x(p)) * k) / count,
      y(p) + ((y(q) - y(p)) * k) / count,
    ]);
  });
/** How near two outlines come to each other; 0 if one reaches into the other. */
function gap(one: Point[], other: Point[]): number {
  const [a, b] = [dense(one), dense(other)];
  if (a.some((p) => isInside(p, b)) || b.some((p) => isInside(p, a))) return 0;
  return Math.min(...a.map((p) => Math.min(...b.map((q) => distance(p, q)))));
}

/** How far one outline reaches out of another. */
const reach = (one: Point[], other: Point[]) => Math.max(...one.map((p) => gap([p], other)));
/** Where an outline comes back between two fingers or toes, on its right half. */
const valleys = (line: Point[]) =>
  line.filter(
    (p, i) =>
      x(p) > boxOf(line).x && x(p) < x(line[i - 1] ?? [0, 0]) && x(p) <= x(line[i + 1] ?? [0, 0]),
  );

function watch(behavior: "gnaw" | "carry") {
  const pose = poseOf(setup({ behavior }).frame);
  const line = (part: Target) => (t: Time) => outline(pose, part, t);
  const [far, near] = pose.all(FEET) as [Element, Element];
  return {
    pose,
    times: ["rest", ...(behavior === "gnaw" ? GNAW : CARRY)] as Time[],
    body: line(BODY),
    skull: line(SKULL),
    tail: line(TAIL),
    paw: line(PAW),
    teeth: line(TEETH),
    /** The far one, then the near one. */
    feet: [far, near] as const,
    /** The middle of the cutting edge, the end of the teeth away from the head. */
    edge: (t: Time): Point => {
      const [, a, b] = line(TEETH)(t) as [Point, Point, Point];
      return [(x(a) + x(b)) / 2, (y(a) + y(b)) / 2];
    },
    /** The upper edge of the line of the ground. */
    ground: boxOf(line(GROUND)("rest")).y - strokeWidth(pose, GROUND, "rest") / 2,
  };
}
const both = () => [watch("gnaw"), watch("carry")] as const;

describe("North American beaver", () => {
  describeSpinnerContract(BeaverSpinner, BEAVER_INFO, {
    spec: "110-beaver",
    scientificName: "Castor canadensis",
    behaviors: { gnaw: 4, carry: 2.4 },
    morphs: ["brown", "blond", "black"],
    primary: "body",
    secondary: "cheek",
    paper: ["bark", "eye", "line", "scale", "tooth", "wood"],
    leavesFrame: TRUNK, // the trunk goes on above the frame
  });

  it("FR-001: a stout upright body facing right, the head on top, highest when it tears", () => {
    for (const { body, skull, tail, times } of both())
      for (const t of times) {
        const [trunk, head] = [boxOf(body(t)), boxOf(skull(t))];
        expect(trunk.height / trunk.width, `${t}`).toBeGreaterThan(1);
        expect(trunk.height / trunk.width, `${t}`).toBeLessThan(1.5);
        expect(head.top, `${t}`).toBeLessThan(trunk.top - 4);
        expect(gap(skull(t), body(t)), `${t}`).toBe(0);
        expect(head.x).toBeGreaterThan(trunk.x + 8);
        expect(boxOf(tail(t)).left, `${t}`).toBeLessThan(trunk.left - 12);
      }
    const { skull } = watch("gnaw");
    const top = minBy(GNAW, (t) => boxOf(skull(t)).top);
    expect(top).toBeGreaterThan(2.5);
    expect(top).toBeLessThan(2.9);
    expect(boxOf(skull(top)).top).toBeLessThan(boxOf(skull(0)).top - 5);
  });

  it("FR-002: a small round head with a deep blunt muzzle, a dark nose and small round ears", () => {
    for (const { pose, body, skull, times } of both()) {
      const head = boxOf(skull("rest"));
      expect(head.width / head.height).toBeLessThan(1.3);
      expect(head.height).toBeLessThan(0.6 * boxOf(body("rest")).height);
      const front = head.right - head.width / 8;
      const depth = spread(
        dense(skull("rest"))
          .filter((p) => Math.abs(x(p) - front) < 1)
          .map(y),
      );
      expect(depth / head.width).toBeGreaterThan(0.5);
      for (const ear of [EAR, FAR_EAR]) {
        const { width, height } = pose.box(ear, "rest");
        expect(Math.max(width, height)).toBeLessThan(0.35 * head.height);
        expect(Math.max(width, height) / Math.min(width, height)).toBeLessThan(1.5);
      }
      for (const t of times) {
        for (const part of [EYE, EAR, FAR_EAR, NOSE])
          expect(pose.seen(part, "fill", t), `${part} at ${t}`).toBe(true);
        expect(pose.box(EYE, t).x - pose.box(EAR, t).x, `${t}`).toBeGreaterThan(8);
        expect(boxOf(skull(t)).right - pose.box(NOSE, t).right).toBeLessThan(4);
        // The far ear is a bump on the outline of the head
        expect(reach(outline(pose, FAR_EAR, t), skull(t)), `${t}`).toBeGreaterThan(1.5);
      }
    }
    const paint = painter(setup().frame);
    expect(contrast(paint(NOSE), paint(SKULL))).toBeGreaterThan(1.4);
  });

  it("FR-002: a pair of narrow orange incisors below the nose, always seen in `gnaw`, hidden in `carry`", () => {
    const { pose, skull, teeth, times } = watch("gnaw");
    const [tooth, cleft] = pose.strokes(TEETH, "rest") as [Point[], Point[]];
    for (const p of cleft) expect(gap([p], tooth)).toBeLessThan(0.6);
    expect(Math.abs(boxOf(cleft).y - boxOf(tooth).y)).toBeLessThan(0.8);
    for (const t of times) {
      expect(pose.seen(TEETH, "fill", t)).toBe(true);
      expect(reach(teeth(t), skull(t)), `${t}`).toBeGreaterThan(3);
      expect(reach(teeth(t), skull(t)), `${t}`).toBeLessThan(6);
      expect(boxOf(teeth(t)).height).toBeLessThan(0.3 * boxOf(skull(t)).height);
      expect(pose.box(NOSE, t).y, `${t}`).toBeLessThan(boxOf(teeth(t)).y - 5);
      expect(gap(teeth(t), skull(t)), `${t}`).toBe(0);
    }
    const [r, g, b] = channels(paintOf(pose, TEETH));
    expect(Math.min(r - g, g - b)).toBeGreaterThan(60);
    const loaded = watch("carry");
    for (const t of loaded.times) expect(loaded.pose.seen(TEETH, "fill", t)).toBe(false);
  });

  it("FR-003: a broad flat oval tail, darker than the fur, under a net of scales", () => {
    for (const morph of BEAVER_INFO.morphs) {
      const paint = painter(setup({ morph: morph.id }).frame);
      expect(channelSum(paint(TAIL))).toBeLessThan(channelSum(paint(BODY)) - 60);
      expect(contrast(paint(SCALES), paint(TAIL))).toBeGreaterThan(1.8);
    }
    const { pose, body, tail } = watch("gnaw");
    const { width, height } = boxOf(tail("rest"));
    expect(height / width).toBeGreaterThan(0.45);
    expect(height / width).toBeLessThan(0.65);
    expect(width).toBeGreaterThan(0.7 * boxOf(body("rest")).width);
    const lines = pose.strokes(SCALES, "rest");
    const slopes = lines.map((l) => slopeOf(l[0] as Point, l.at(-1) as Point));
    expect(slopes.filter((s) => s > 20 && s < 70)).toHaveLength(3);
    expect(slopes.filter((s) => s < -20 && s > -70)).toHaveLength(3);
    for (const p of lines.flat()) expect(isInside(p, tail("rest"))).toBe(true);
    expect(boxOf(lines.flat()).width).toBeGreaterThan(0.6 * width);
  });

  it("FR-004: large webbed hind feet with toes, much longer than the small forepaws with fingers", () => {
    for (const { pose, feet, paw } of both()) {
      expect(valleys(paw("rest"))).toHaveLength(3);
      for (const foot of feet) {
        const sole = outline(pose, foot, "rest");
        expect(boxOf(sole).width).toBeGreaterThan(1.8 * boxOf(paw("rest")).width);
        const between = valleys(sole);
        expect(between).toHaveLength(2);
        const web = foot.parentElement?.querySelector(".rs-bv-sc") as Element;
        expect(pose.seen(web, "stroke", 0)).toBe(true);
        pose.strokes(web, "rest").forEach((fold, i) => {
          expect(isInside(fold[0] as Point, sole)).toBe(true);
          expect(distance(fold.at(-1) as Point, between[i] as Point)).toBeLessThan(0.5);
        });
      }
    }
  });

  it("FR-005: gnaws with feet and tail still on the ground, one forepaw on the bark, one around the trunk", () => {
    const { pose, feet, tail, paw, ground, times } = watch("gnaw");
    const [farArm] = pose.all(FAR) as [Element];
    for (const line of [outline(pose, feet[1], "rest"), tail("rest")])
      expect(Math.abs(boxOf(line).bottom - ground)).toBeLessThan(1);
    for (const part of [TAIL, PAW, ARM, farArm, ...feet])
      for (const t of times) {
        expect(pose.seen(part, "fill", t)).toBe(true);
        expect(pose.matrix(part, t)).toEqual(pose.matrix(part, "rest"));
      }
    const bark = outline(pose, TRUNK, "rest");
    expect(paw("rest").filter((p) => isInside(p, bark)).length).toBeGreaterThan(
      paw("rest").length / 2,
    );
    const trunk = pose.all(TRUNK)[0] as Element;
    expect(isOver(pose.all(PAW)[0] as Element, trunk)).toBe(true);
    expect(isInside(maxBy(outline(pose, farArm, "rest"), x), bark)).toBe(true);
    expect(isOver(trunk, farArm)).toBe(true);
  });

  it("FR-006: gnaws with the head on its side: one eye and the near ear low, the far ear on top, rolling with the head", () => {
    const [gnaw, carry] = both();
    expect(gnaw.pose.all(EYE)).toHaveLength(1);
    /** How far down the head a part lies: 0 at its upper edge, 1 at its lower. */
    const depth = ({ pose, skull }: typeof gnaw, part: string, t: Time) =>
      (pose.box(part, t).y - boxOf(skull(t)).top) / boxOf(skull(t)).height;
    for (const t of ["rest", ...BITES] as Time[])
      expect(depth(gnaw, EYE, t), `${t}`).toBeGreaterThan(0.45);
    for (const t of carry.times) expect(depth(carry, EYE, t), `${t}`).toBeLessThan(0.4);
    for (const t of gnaw.times) {
      expect(depth(gnaw, EAR, t), `${t}`).toBeGreaterThan(0.5);
      expect(depth(gnaw, FAR_EAR, t), `${t}`).toBeLessThan(0.3);
      for (const p of outline(gnaw.pose, EYE, t)) expect(isInside(p, gnaw.skull(t))).toBe(true);
    }
    const slide = (part: string, t: Time) => gnaw.pose.matrix(part, t, HEAD)[5];
    for (const part of [EYE, EAR]) {
      expect(slide(part, 1)).toBeGreaterThan(slide(part, "rest") + 1);
      expect(slide(part, 2.8)).toBeLessThan(slide(part, "rest") - 2);
    }
  });

  it("FR-007: three bites a second apart and at three heights, each a double stroke, the teeth never far from the wood", () => {
    const { pose, edge, teeth } = watch("gnaw");
    const wood = outline(pose, WOOD, "rest");
    for (const t of ["rest", ...BITES] as Time[])
      expect(isInside(edge(t), wood), `${t}`).toBe(true);
    const heights = BITES.map((t) => y(edge(t))).sort((a, b) => a - b);
    heights.slice(1).forEach((v, i) => expect(v - (heights[i] as number)).toBeGreaterThan(2));
    for (const bite of BITES) {
      const again = bite === 2 ? 2.36 : bite + 0.32;
      expect(isInside(edge(again), wood), `${again}`).toBe(true);
      const up = Math.min(...range(bite, again, 0.02).map((t) => y(edge(t))));
      for (const t of [bite, again]) expect(y(edge(t)) - up, `${t}`).toBeGreaterThan(1.5);
    }
    // Back from the wood between the bites, and no farther than the teeth are long
    for (const to of [1, 2]) {
      const back = x(edge(to)) - Math.min(...range(to - 0.6, to, 0.04).map((t) => x(edge(t))));
      expect(back).toBeGreaterThan(3);
      expect(back).toBeLessThan(7);
    }
    for (const t of range(0, 2.36, 0.04)) expect(gap(teeth(t), wood), `${t}`).toBeLessThan(1.5);
  });

  it("FR-008: the head tears back and up with a chip that stays in the teeth, then falls straight down", () => {
    const { pose, edge, teeth, skull } = watch("gnaw");
    const chip = (t: number) => outline(pose, CHIP, t);
    const [seen, ...more] = runs(GNAW, (t) => pose.seen(CHIP, "fill", t)).filter(({ is }) => is);
    expect(more).toEqual([]);
    const { from, to } = seen as { from: number; to: number };
    const back = minBy(GNAW, (t) => x(edge(t)));
    expect(back).toBeGreaterThan(from + 0.2);
    expect(back).toBeLessThan(from + 0.5);
    expect(x(edge(back))).toBeLessThan(Math.min(...range(0, 2, 0.04).map((t) => x(edge(t)))) - 6);
    expect(y(edge(back))).toBeLessThan(Math.min(...BITES.map((t) => y(edge(t)))) - 10);
    // It comes out of the notch, not into sight beside it
    const wood = outline(pose, WOOD, "rest");
    for (const p of chip(from))
      expect([skull(from), teeth(from), wood].some((part) => isInside(p, part))).toBe(true);
    const release = 3.2;
    expect(release).toBeGreaterThan(back + 0.4);
    for (const t of range(from, release, 0.04)) expect(gap(chip(t), teeth(t)), `${t}`).toBe(0);
    expect(gap(chip(3.44), teeth(3.44))).toBeGreaterThan(2);
    const fall = range(release, to, 0.04).map((t) => boxOf(chip(t)));
    fall.slice(1).forEach(({ y: v }, i) => expect(v).toBeGreaterThan(fall[i]?.y as number));
    expect(spread(fall.map((box) => box.y))).toBeGreaterThan(45);
    expect(spread(fall.map((box) => box.x))).toBeLessThan(8);
  });

  it("FR-008, FR-009: a crumb from between the teeth after every bite; what falls vanishes at the heap", () => {
    const { pose, teeth, ground } = watch("gnaw");
    const heap = pose.box(HEAP, "rest");
    const falls = [...pose.all(CRUMBS), pose.all(CHIP)[0] as Element].map((part) => {
      const [first, ...more] = runs(moments(4, 0.01), (t) => pose.seen(part, "fill", t)).filter(
        ({ is }) => is,
      );
      expect(more).toEqual([]);
      const { from, to } = first as { from: number; to: number };
      const [start, mouth] = [pose.box(part, from), boxOf(teeth(from))];
      if (part.matches(CRUMBS))
        expect(distance([start.x, start.y], [mouth.x, mouth.y])).toBeLessThan(2);
      const end = pose.box(part, to);
      expect(end.left).toBeGreaterThan(heap.left);
      expect(end.right).toBeLessThan(heap.right);
      expect(end.y).toBeGreaterThan(heap.top);
      expect(end.bottom).toBeLessThan(heap.bottom + 1);
      expect(isOver(pose.all(HEAP)[0] as Element, part)).toBe(true);
      return from;
    });
    expect(falls.slice(0, 3)).toEqual([1, 0, 2]);
    expect(Math.abs(heap.bottom - ground)).toBeLessThan(1);
  });

  it("FR-009, FR-015: the notch is there from the start, and trunk, wood and heap never change", () => {
    const { pose } = watch("gnaw");
    const [bark, wood] = [pose.box(TRUNK, "rest"), pose.box(WOOD, "rest")];
    for (const part of [TRUNK, WOOD, HEAP]) {
      for (let node = pose.all(part)[0] ?? null; node?.matches("svg *"); node = node.parentElement)
        expect(pose.motion(node)).toBeUndefined();
      expect(pose.seen(part, "fill", 0)).toBe(true);
    }
    // The waist of the notch is less than half as wide as the trunk
    const waist = outline(pose, WOOD, "rest").filter((p) => Math.abs(y(p) - wood.y) < 1.5);
    expect(waist.length).toBeGreaterThan(1);
    expect(spread(waist.map(x))).toBeLessThan(0.5 * bark.width);
    expect(contrast(paintOf(pose, WOOD), paintOf(pose, TRUNK))).toBeGreaterThan(1.6);
  });

  it("FR-010: walks on its hind legs, foot after foot, each planted on the ground that passes", () => {
    const { pose, feet, body, paw, ground, times } = watch("carry");
    const dashes = dashesOf(pose, GROUND);
    const [far, near] = feet.map((foot) => (t: number) => pose.point(foot, [60, 91], t));
    for (const [step, from] of [
      [near, 0],
      [far, 0.6],
    ] as const)
      expectPlanted(step as (t: number) => Point, (t) => dashes.at(t), {
        from: from + 0.01,
        to: from + 0.71,
        slack: 0.15,
        repeat: dashes.repeat,
      });
    expect(dashes.at(0.5)).toBeLessThan(dashes.at(0.1) - 8);
    const up = (foot: typeof near, t: number) => y(foot?.(0.05) ?? [0, 0]) - y(foot?.(t) ?? [0, 0]);
    expect(Math.max(...CARRY.map((t) => up(near, t)))).toBeGreaterThan(5);
    for (const t of CARRY) {
      expect(Math.min(up(near, t), up(far, t)), `${t}`).toBeLessThan(1);
      expect(ground - boxOf(paw(t)).bottom).toBeGreaterThan(20);
    }
    // The heel leaves the ground first and comes down first
    expect(turnOf(pose.matrix(feet[1], 0.82))).toBeGreaterThan(15);
    expect(turnOf(pose.matrix(feet[1], 1.08))).toBeLessThan(-10);
    // Each leg joins body and foot, and shows between them
    for (const foot of feet) {
      const leg = foot.parentElement?.querySelector(".rs-bv-f") as Element;
      for (const t of times) {
        for (const part of [leg, foot]) expect(pose.seen(part, "fill", t)).toBe(true);
        expect(gap(outline(pose, leg, t), body(t)), `${t}`).toBe(0);
        expect(gap(outline(pose, leg, t), outline(pose, foot, t)), `${t}`).toBe(0);
      }
      expect(pose.box(foot, "rest").top).toBeGreaterThan(boxOf(body("rest")).bottom);
      expect(ground - pose.box(foot, "rest").bottom).toBeLessThan(2);
    }
    // At rest the far one is ahead
    expect(pose.box(feet[0], "rest").x - pose.box(feet[1], "rest").x).toBeGreaterThan(10);
  });

  it("FR-011: carries earth with sticks, leaves and roots between forepaw and chin, and only in `carry`", () => {
    const [gnaw, { pose, skull, paw, times }] = both();
    for (const t of times) {
      const lump = outline(pose, LOAD, t);
      expect(gap(lump, skull(t)), `${t}`).toBe(0);
      expect(gap(lump, paw(t))).toBe(0);
      expect(boxOf(lump).right).toBeGreaterThan(boxOf(skull(t)).right + 5);
      expect(boxOf(lump).y).toBeGreaterThan(boxOf(skull(t)).y + 5);
      for (const part of [LOAD, LEAVES]) expect(pose.seen(part, "fill", t), part).toBe(true);
      for (const part of [STICKS, ROOTS]) expect(pose.seen(part, "stroke", t), part).toBe(true);
      expect(pose.seen(TRUNK, "stroke", t)).toBe(false);
    }
    const lump = outline(pose, LOAD, "rest");
    const sticks = pose.strokes(STICKS, "rest");
    const ends = sticks.flatMap((stick) => [stick[0] as Point, stick.at(-1) as Point]);
    // Above, below and in front of the earth
    const out = ends.filter((p) => !isInside(p, lump));
    expect(out.filter((p) => y(p) < boxOf(lump).top - 5).length).toBeGreaterThanOrEqual(2);
    expect(out.some((p) => x(p) > boxOf(lump).right + 2)).toBe(true);
    expect(out.some((p) => y(p) > boxOf(lump).bottom + 2)).toBe(true);
    for (const stick of sticks) expect(gap(stick, lump)).toBe(0);
    const leaves = pose.strokes(LEAVES, "rest");
    expect(leaves).toHaveLength(2);
    for (const leaf of leaves) expect(Math.min(...ends.map((p) => gap([p], leaf)))).toBeLessThan(2);
    for (const root of pose.strokes(ROOTS, "rest")) {
      expect(gap(root, lump)).toBe(0);
      expect(boxOf(root).bottom).toBeGreaterThan(boxOf(lump).bottom + 2);
    }
    for (const { id } of BEAVER_INFO.morphs) {
      const paint = painter(setup({ behavior: "carry", morph: id }).frame);
      expect(contrast(paint(LOAD), paint(BODY)), id).toBeGreaterThan(id === "black" ? 1.25 : 1.4);
      expect(channelSum(paint(LOAD)), id).toBeLessThan(channelSum(paint(BODY)));
      expect(chroma(paint(LOAD))).toBeLessThan(30);
    }
    for (const t of gnaw.times) expect(gnaw.pose.seen(LOAD, "fill", t)).toBe(false);
  });

  it("FR-012: the tail trails, its tip always on the ground, and rocks with the steps", () => {
    const { pose, body, tail, ground, times } = watch("carry");
    const turn = (t: number) => turnOf(pose.matrix(TAIL, t));
    expect(spread(CARRY.map(turn))).toBeGreaterThan(3);
    for (const t of [0, 0.1, 0.2, 0.3]) expect(turn(t + 0.6)).toBeCloseTo(turn(t), 3);
    for (const t of times) {
      const [low, box] = [maxBy(tail(t), y), boxOf(tail(t))];
      expect(Math.abs(ground - y(low)), `${t}`).toBeLessThan(1.5);
      expect(x(low), `${t}`).toBeLessThan(box.left + box.width / 3);
      expect(gap(tail(t), body(t))).toBe(0);
    }
  });

  it("FR-013: reddish brown, yellower and lighter, blackish; each to be told from a white and a dark page", () => {
    const paints = BEAVER_INFO.morphs.map(({ id }) => painter(setup({ morph: id }).frame));
    const [brown, blond, black] = paints.map((paint) => paint(BODY)) as [string, string, string];
    /** Between red (0) and yellow (1). */
    const hue = (color: string) => {
      const [r, g, b] = channels(color);
      return (g - b) / (r - b);
    };
    expect(hue(brown)).toBeLessThan(0.45);
    expect(hue(blond)).toBeGreaterThan(hue(brown) + 0.12);
    expect(channelSum(blond)).toBeGreaterThan(channelSum(brown) + 180);
    expect(chroma(black)).toBeLessThan(15);
    expect(chroma(paints[2]?.(".rs-bv-ch") ?? "")).toBeLessThan(25);
    expect(channelSum(black)).toBeLessThan(270);
    for (const paint of paints) {
      for (const page of ["#ffffff", "#0d1117"])
        expect(contrast(paint(BODY), page)).toBeGreaterThan(2);
      // The limbs on the far side are the same fur in the shade, and head, arm and legs are the fur of the body
      const shade = channelSum(paint(BODY)) - channelSum(paint(FAR, ".rs-bv-l2 > .rs-bv-f"));
      expect(shade).toBeGreaterThan(30);
      expect(shade).toBeLessThan(150);
      expect(paint(SKULL, ARM, ".rs-bv-lg:not(.rs-bv-l2) > .rs-bv-f")).toBe(paint(BODY));
    }
  });

  it("FR-014: in mono the lines that part the animal are seen, and the trunk is a line that holds at 32 px", () => {
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    const gnaw = poseOf(setup({ ...MONO }).frame);
    const carry = poseOf(setup({ behavior: "carry", ...MONO }).frame);
    for (const pose of [gnaw, carry]) {
      const lines = pose.all(".rs-bv-ln:not(.rs-bv-ld)");
      expect(lines.length).toBeGreaterThan(2);
      for (const part of lines) {
        expect(pose.value(part, "stroke", 0)).toBe(paper);
        expect(strokeWidth(pose, part, 0)).toBeGreaterThan(1.2);
      }
      for (const part of [SCALES, TAIL, PAW, FEET])
        expect(paintOf(pose, part, "stroke", 0)).toBe(paper);
    }
    expect(gnaw.value(TRUNK, "fill", 0)).toBe("none");
    for (const [part, least] of [
      [TRUNK, 2.5],
      [WOOD, 2],
      [HEAP, 1.2],
      [CHIP, 1.2],
      [CRUMBS, 1.2],
    ] as const)
      for (const one of gnaw.all(part)) {
        const t = maxBy(GNAW, (time) => gnaw.opacity(one, time));
        expect(gnaw.value(one, "stroke", t)).toBe(ink);
        expect(strokeWidth(gnaw, one, t), part).toBeGreaterThan(least);
      }
    // Ink on ink: a line around the earth, and one along the chin above it
    for (const part of [LOAD, ".rs-bv-hd > .rs-bv-ld"]) {
      expect(paintOf(carry, part, "stroke", 0)).toBe(paper);
      expect(strokeWidth(carry, part, 0)).toBeGreaterThan(1.2);
    }
  });
});
