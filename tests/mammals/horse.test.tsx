import { describe, expect, it } from "vitest";
import { HORSE_INFO, type HorseMorph, HorseSpinner } from "../../src/mammals/horse";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  apply,
  dashesOf,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  range,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/076-horse/spec.md that can be verified from the structure and from where the parts are at
// a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HorseSpinner);
const gallop = poseOf(setup({ behavior: "gallop" }).frame);
const graze = poseOf(setup({ behavior: "graze" }).frame);
const STRIDE = 0.8;
const TIMES = moments(STRIDE, 0.01);

/** The legs in the order in which they take the ground, with their classes for the joints from hip to hoof. */
const HIND = { joints: ["h", "s", "m", "p"], toe: [35.8, 84] as Point };
const FORE = { joints: ["u", "e", "c", "q"], toe: [63.8, 84] as Point };
const LEGS = [
  { name: "far hind", group: ".rs-hr-a1", ...HIND },
  { name: "near hind", group: ".rs-hr-a2", ...HIND },
  { name: "far fore", group: ".rs-hr-a3", ...FORE },
  { name: "near fore", group: ".rs-hr-a4", ...FORE },
].map(({ name, group, joints, toe }) => {
  const part = (pose: typeof gallop, i: number) =>
    pose.all(`${group} .rs-hr-${joints[i]}`)[0] as Element;
  const pivot = (i: number) =>
    gallop.value(part(gallop, i), "transform-origin", "rest")?.split(" ").map(parseFloat) as Point;
  return {
    name,
    part,
    pivot,
    /** Hip, stifle, hock and fetlock, or shoulder, elbow, knee and fetlock. */
    joint: (i: number, t: Time, pose = gallop) => pose.point(part(pose, i), pivot(i), t),
    toe: (t: Time, pose = gallop) => pose.point(part(pose, 3), toe, t),
  };
});
type Leg = (typeof LEGS)[number];

const ground = dashesOf(gallop, ".rs-hr-gr");
const line = gallop.painted(".rs-hr-gr", "rest")?.top as number;
/** Whether the front of the hoof is on the ground. The far legs stand 0.8 higher. */
const down = (leg: Leg) => (t: number) =>
  leg.toe(t)[1] > line - 0.6 - (/far/.test(leg.name) ? 0.8 : 0);
/** When a leg carries the horse, in seconds from its landing; the time may be past the end of the stride. */
const stance = (leg: Leg) => {
  const [first, ...more] = runs(range(0, 2 * STRIDE, 0.01), down(leg)).filter(
    ({ is, from }) => is && from > 0,
  );
  expect(more.length, `${leg.name} lands once in a stride`).toBeLessThanOrEqual(1);
  return first as { from: number; to: number };
};

const colorsOf = (morph: HorseMorph, variant: "color" | "mono" = "color") => {
  const { frame } = setup({ morph, variant });
  const pose = poseOf(frame);
  /** The color on the first part a selector finds. */
  return (selector: string, property = "fill") =>
    pose.value(pose.all(selector)[0] as Element, property, "rest") as string;
};
const BODY = ".rs-hr-k path.rs-hr-f";
const MANE = "path.rs-hr-ma";
const LEG = ".rs-hr-a4 path.rs-hr-l";
const FAR_LEG = ".rs-hr-far path.rs-hr-l";
/** From the smallest to the largest. */
const swing = (values: number[]) => Math.max(...values) - Math.min(...values);

describe("Horse", () => {
  describeSpinnerContract(HorseSpinner, HORSE_INFO, {
    spec: "076-horse",
    scientificName: "Equus caballus",
    behaviors: { gallop: 2.4, graze: 6 },
    morphs: ["bay", "chestnut", "black", "grey", "palomino", "pinto"],
    primary: "body",
    secondary: "mane",
    paper: ["eye"],
    paperOf: { pinto: ["eye", "patch"] },
  });

  it("SC-001, FR-001: no seam, and only the ground leaves the frame", () => {
    expectSeamless(gallop);
    expectSeamless(graze);
    expectInFrame(gallop, 2.4, { except: ".rs-hr-gr" });
    expectInFrame(graze, 6, { except: ".rs-hr-gr" });
  });

  it("FR-001: it faces right, and the ground passes to the left", () => {
    expect(gallop.box(".rs-hr-no", "rest").x).toBeGreaterThan(
      gallop.box(".rs-hr-t", "rest").x + 50,
    );
    expect(ground.at(0.1)).toBeLessThan(ground.at(0));
  });

  it("FR-002: one hoof on each of four legs, a mane on the crest, two ears, a tail of long hair", () => {
    for (const { part } of LEGS)
      expect(part(gallop, 3).querySelectorAll(".rs-hr-hf")).toHaveLength(1);
    expect(gallop.all(".rs-hr-hf")).toHaveLength(4);
    expect(gallop.all(".rs-hr-n .rs-hr-w")).toHaveLength(4);
    const [farEar, head, nearEar, ...more] = gallop
      .all(".rs-hr-d path.rs-hr-f")
      .map((part) => gallop.box(part, "rest").top) as [number, number, number];
    expect(more).toHaveLength(0);
    for (const ear of [farEar, nearEar]) expect(ear).toBeLessThan(head - 3);
    const tail = gallop.box(".rs-hr-t", "rest");
    const hock = LEGS[1]?.joint(2, "rest") as Point;
    expect(tail.bottom).toBeGreaterThan(hock[1] - 3);
  });

  it("FR-002: the legs from elbow to ground are longer than the trunk is deep", () => {
    const elbow = LEGS[3]?.joint(1, "rest") as Point;
    const trunk = gallop.box(gallop.all(BODY)[0] as Element, "rest");
    expect(line - elbow[1]).toBeGreaterThan(trunk.height * 1.2);
  });

  it("FR-003: the feet land in the order far hind, near hind, far fore, near fore", () => {
    const landings = LEGS.map((leg) => stance(leg).from % STRIDE);
    const from = landings[0] as number;
    const order = landings.map((t) => (t - from + STRIDE) % STRIDE);
    for (const [i, t] of order.slice(1).entries())
      expect(t, LEGS[i + 1]?.name).toBeGreaterThan((order[i] as number) + 0.06);
  });

  it("FR-003: once in a stride, after the near forefoot, all four feet are in the air", () => {
    const flying = (t: number) => LEGS.every((leg) => !down(leg)(t));
    const air = runs(range(0.3, 0.3 + STRIDE, 0.01), flying).filter(({ is }) => is);
    expect(air).toHaveLength(1);
    const { from, to } = air[0] as { from: number; to: number };
    expect(to - from).toBeGreaterThan(0.15 * STRIDE);
    expect(from).toBeCloseTo(stance(LEGS[3] as Leg).to + 0.01, 1);
    // Then the feet are gathered under the body, not stretched out
    const middle = (from + to) / 2;
    const [hind, fore] = [LEGS[1]?.toe(middle) as Point, LEGS[3]?.toe(middle) as Point];
    expect(Math.abs(hind[0] - fore[0])).toBeLessThan(25);
  });

  it("FR-004: a hoof that carries weight stands still on the passing ground", () => {
    for (const leg of LEGS) {
      const { from, to } = stance(leg);
      expect(to - from, leg.name).toBeGreaterThan(0.14 * STRIDE);
      expectPlanted((t) => leg.toe(t), ground.at, { from, to, slack: 1, repeat: ground.repeat });
    }
    for (const t of TIMES)
      for (const leg of LEGS) expect(leg.toe(t)[1], `${leg.name} at ${t}`).toBeLessThan(line + 1);
  });

  it("FR-005: knees point to the front, hocks to the rear, and no joint comes apart", () => {
    const side = (p: Point, q: Point, r: Point) =>
      (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    for (const leg of LEGS)
      for (const t of TIMES) {
        const [, upper, middle, lower] = [0, 1, 2, 3].map((i) => leg.joint(i, t)) as Point[];
        const bend = side(upper as Point, lower as Point, middle as Point);
        if (/fore/.test(leg.name)) expect(bend, `knee, ${leg.name} at ${t}`).toBeLessThan(6);
        else expect(bend, `hock, ${leg.name} at ${t}`).toBeGreaterThan(0);
        for (const i of [1, 2, 3])
          expect(
            distance(leg.joint(i, t), gallop.point(leg.part(gallop, i - 1), leg.pivot(i), t)),
          ).toBeLessThan(1e-6);
      }
  });

  it("FR-006: trunk and neck take part: they rock, and stay on the legs", () => {
    const [trunk, rocking, neck] = [BODY, ".rs-hr-k", ".rs-hr-n"].map(
      (part) => gallop.all(part)[0],
    ) as [Element, Element, Element];
    const turns = TIMES.map((t) => turnOf(gallop.matrix(rocking, t)));
    expect(swing(turns)).toBeGreaterThan(4);
    expect(swing(TIMES.map((t) => turnOf(gallop.own(neck, t))))).toBeGreaterThan(5);
    // The forehand is up when a hind foot lands, down over the forefeet
    expect(turns[10]).toBeLessThan(0);
    expect(turns[45]).toBeGreaterThan(0);
    for (const t of TIMES)
      for (const leg of LEGS) {
        const [outline] = gallop.strokes(trunk, t) as [Point[]];
        expect(isInside(leg.joint(0, t), outline, 3), `${leg.name} at ${t}`).toBe(true);
      }
  });

  it("FR-007: tail and mane stream to the rear, and wave from the root to the tip", () => {
    const root = (t: Time) => apply(gallop.matrix(".rs-hr-t", t), [0, 0]);
    const tip = (t: Time) => gallop.point(".rs-hr-t2", [-14, 3], t);
    for (const t of TIMES) {
      const [from, to] = [root(t), tip(t)];
      expect(from[0] - to[0], `tail at ${t}`).toBeGreaterThan(20);
      expect(Math.abs(from[1] - to[1]), `tail at ${t}`).toBeLessThan(18);
      for (const lock of gallop.all(".rs-hr-w"))
        expect(Math.abs(turnOf(gallop.matrix(lock, t))), `mane at ${t}`).toBeLessThan(35);
    }
    const tail = [".rs-hr-t", ".rs-hr-t1", ".rs-hr-t2"].map((part) => gallop.all(part)[0]);
    const locks = gallop.all(".rs-hr-w").reverse(); // from the poll to the withers
    for (const chain of [tail, locks] as Element[][]) {
      const peaks = chain.map((part) => {
        const turns = TIMES.map((t) => turnOf(gallop.own(part, t)));
        expect(swing(turns), `${part.getAttribute("class")}`).toBeGreaterThan(8);
        return TIMES[turns.indexOf(Math.max(...turns))] as number;
      });
      for (const [i, peak] of peaks.slice(1).entries()) {
        const later = (peak - (peaks[i] as number) + STRIDE) % STRIDE;
        expect(later).toBeGreaterThan(0.05);
        expect(later).toBeLessThan(STRIDE / 2);
      }
    }
  });

  it("FR-008: in 'graze' the muzzle is in the grass for most of the cycle, then comes up with blades", () => {
    const muzzle = (t: Time) => graze.box(".rs-hr-no", t);
    const low = (t: Time) => muzzle(t).bottom > line - 5;
    const parts = runs(moments(6), low);
    const time = parts.filter(({ is }) => is).reduce((sum, { from, to }) => sum + to - from, 0);
    expect(time).toBeGreaterThan(3);
    expect(low("rest")).toBe(true);
    // Around the muzzle, and before the lips
    expect(
      isOver(...([".rs-hr-cr", ".rs-hr-no"].map((p) => graze.all(p)[0]) as [Element, Element])),
    ).toBe(true);
    const tuft = (t: Time) => graze.box(".rs-hr-cr", t);
    for (const t of ["rest", 0, 0.24, 1, 2] as const) {
      expect(tuft(t).left, `${t}`).toBeLessThan(muzzle(t).left + 2);
      expect(tuft(t).right, `${t}`).toBeGreaterThan(muzzle(t).right - 2);
      expect(tuft(t).top, `${t}`).toBeLessThan(muzzle(t).bottom - 2);
    }
    // What it bites off is gone from the ground while it has blades in its mouth
    expect(tuft(3.6).height).toBeLessThan(tuft(1).height / 2);
    expect(muzzle(4.4).bottom).toBeLessThan(line - 25);
    // Blades at the mouth come from the ground and are gone before the head goes down
    const blades = (t: number) => graze.box(".rs-hr-bi", t);
    expect(blades(1).width).toBeLessThan(0.1);
    expect(blades(3.6).width).toBeGreaterThan(3);
    expect(distance([blades(3.6).x, blades(3.6).y], [muzzle(3.6).x, muzzle(3.6).y])).toBeLessThan(
      7,
    );
    expect(blades(5).width).toBeLessThan(0.1);
  });

  it("Edge Cases: without motion it stands on four feet apart from each other, in both behaviors", () => {
    for (const pose of [gallop, graze]) {
      const toes = LEGS.map((leg) => leg.toe("rest", pose));
      for (const [i, toe] of toes.entries())
        expect(Math.abs(toe[1] - line), LEGS[i]?.name).toBeLessThan(1.6);
      const xs = toes.map(([x]) => x).sort((a, b) => a - b);
      for (const [i, x] of xs.slice(1).entries()) expect(x - (xs[i] as number)).toBeGreaterThan(7);
    }
  });

  it("FR-008: in 'graze' the feet stand still and the tail swishes", () => {
    for (const leg of LEGS)
      for (const i of [0, 1, 2, 3]) expect(graze.motion(leg.part(graze, i))).toBeUndefined();
    expect(swing(moments(3).map((t) => graze.box(".rs-hr-t", t).left))).toBeGreaterThan(8);
    expect(gallop.opacity(".rs-hr-cr", 0)).toBe(0);
  });

  it("FR-009: bay is brown with dark mane and legs; chestnut is red all over", () => {
    const [bay, chestnut] = [colorsOf("bay"), colorsOf("chestnut")];
    for (const color of [bay, chestnut]) {
      const [r, g, b] = channels(color(BODY));
      expect(r).toBeGreaterThan(g * 1.4);
      expect(g).toBeGreaterThan(b);
    }
    expect(lightness(bay(MANE))).toBeLessThan(lightness(bay(BODY)) * 0.8);
    expect(lightness(bay(LEG, "stroke"))).toBeLessThan(lightness(bay(BODY)) * 0.8);
    expect(chestnut(LEG, "stroke")).toBe(chestnut(BODY));
    const [r, , b] = channels(chestnut(MANE));
    expect(r).toBeGreaterThan(b * 3);
  });

  it("FR-009: black and grey have no hue; palomino is golden with a cream mane", () => {
    const [black, grey, palomino] = [colorsOf("black"), colorsOf("grey"), colorsOf("palomino")];
    for (const color of [black, grey])
      for (const part of [BODY, MANE]) {
        const c = channels(color(part));
        expect(Math.max(...c) - Math.min(...c)).toBeLessThan(20);
      }
    for (const part of [BODY, MANE]) expect(lightness(black(part))).toBeLessThan(300);
    expect(lightness(black(LEG, "stroke"))).toBeLessThan(300);
    expect(lightness(grey(MANE))).toBeLessThan(lightness(grey(BODY)) - 100);
    expect(lightness(grey(LEG, "stroke"))).toBeLessThan(lightness(grey(BODY)) - 100);
    expect(lightness(grey(BODY))).toBeGreaterThan(500);
    const [r, g, b] = channels(palomino(BODY));
    expect(r).toBeGreaterThan(g);
    expect(g).toBeGreaterThan(b * 2);
    expect(lightness(palomino(MANE))).toBeGreaterThan(lightness(palomino(BODY)) + 150);
  });

  it("FR-009: only the pinto has white patches, one of them across the back, and white lower legs", () => {
    const pinto = colorsOf("pinto");
    for (const [part, property] of [
      [".rs-hr-pa", "fill"],
      [".rs-hr-sa", "fill"],
      [LEG, "stroke"],
    ] as const)
      expect(lightness(pinto(part, property))).toBeGreaterThan(620);
    expect(lightness(pinto(FAR_LEG, "stroke"))).toBeGreaterThan(500);
    const trunk = gallop.box(gallop.all(BODY)[0] as Element, "rest");
    expect(gallop.box(".rs-hr-sa", "rest").top).toBeLessThan(trunk.top + 1.5);
    for (const morph of ["bay", "chestnut", "black", "grey", "palomino"] as const)
      expect(colorsOf(morph)(".rs-hr-pa"), morph).toBe("transparent");
  });

  it("FR-009, FR-011: every coat holds on a white and on a dark page, and has dark eyes, not blue or pink", () => {
    for (const { id } of HORSE_INFO.morphs) {
      const eye = channels(colorsOf(id)(".rs-hr-ma + .rs-hr-ey"));
      expect(Math.max(...eye), `eye of ${id}`).toBeLessThan(60);
      for (const page of ["#ffffff", "#0d1117"])
        expect(contrast(colorsOf(id)(BODY), page), `${id} on ${page}`).toBeGreaterThan(1.6);
    }
  });

  it("FR-010: in mono the patches that are paper lie inside the horse; the one across the back is ink", () => {
    const pinto = colorsOf("pinto", "mono");
    expect(pinto(".rs-hr-sa")).toBe(pinto(BODY));
    const [rump, shoulder] = gallop.all(".rs-hr-pa") as [Element, Element];
    const shapes = gallop.all(BODY).map((shape) => gallop.strokes(shape, "rest")[0] as Point[]);
    for (const patch of [rump, shoulder])
      for (const point of gallop.strokes(patch, "rest")[0] as Point[])
        expect(
          shapes.some((shape) => isInside(point, shape, 0.9)),
          `${point}`,
        ).toBe(true);
  });
});
