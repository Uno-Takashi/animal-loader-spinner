import { describe, expect, it } from "vitest";
import { POLAR_BEAR_INFO, PolarBearSpinner } from "../../src/mammals/polar-bear";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  dashesOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  poseOf,
  runs,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/081-polar-bear/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(PolarBearSpinner);

const SECONDS = { swim: 2.4, wait: 6 };
const BEHAVIORS = ["swim", "wait"] as const;

/** Points of the artwork, in the coordinates they are drawn in. */
const SHOULDER: Point = [60, 52];
const ELBOW: Point = [60, 69];
const WRIST: Point = [60, 84];
const TOES: Point = [69.3, 87.1];
const HIP: Point = [27, 50];
const KNEE: Point = [30, 67];
const ANKLE: Point = [26, 82];
const HIND_TOES: Point = [42, 85.5];
const NOSE: Point = [105, 38];
const RUMP: Point = [13, 50];

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
/** The width a line is painted with, in the units of the frame. */
function widthOf(pose: Pose, line: Element) {
  const [a, b] = pose.matrix(line, "rest");
  return strokeWidth(pose, line, "rest") * Math.hypot(a, b);
}

/** Where a point of a part is, on the near or the far side. The copy that is the outline is left out. */
function sides(pose: Pose) {
  const at = (far: boolean) => (part: string, point: Point) => {
    const found = pose
      .all(`.rs-pb-${part}:not(.rs-pb-rim *,.rs-pb-edge *)`)
      .filter((e) => Boolean(e.closest(".rs-pb-far")) === far);
    expect(found, part).toHaveLength(1);
    return (time: Time) => pose.point(found[0] as Element, point, time);
  };
  return { near: at(false), far: at(true) };
}

function body(behavior: keyof typeof SECONDS) {
  const pose = poseOf(setup({ behavior }).frame);
  const head = pose.all(".rs-pb-head").at(-1) as Element;
  return {
    pose,
    ...sides(pose),
    nose: (time: Time) => pose.point(head, NOSE, time),
    rump: (time: Time) => pose.point(".rs-pb-all", RUMP, time),
    times: moments(SECONDS[behavior]),
  };
}

const trunkOf = (pose: Pose) => pose.all(".rs-pb-all > .rs-pb-f")[0] as Element;
const headOf = (pose: Pose) => pose.all(".rs-pb-head:not(.rs-pb-rim *) path.rs-pb-f")[0] as Element;

describe("Polar bear", () => {
  describeSpinnerContract(PolarBearSpinner, POLAR_BEAR_INFO, {
    spec: "081-polar-bear",
    scientificName: "Ursus maritimus",
    behaviors: { swim: 2.4, wait: 6 },
    morphs: ["white", "yellowish"],
    primary: "body",
    secondary: "water",
    paper: ["edge", "dark", "mouth", "ear", "water"],
  });

  it("FR-001: it faces right and fills more than half of the width", () => {
    for (const behavior of BEHAVIORS) {
      const { nose, rump, times } = body(behavior);
      for (const t of times)
        expect(x(nose(t)) - x(rump(t)), `${behavior} at ${t}`).toBeGreaterThan(50);
    }
  });

  it("FR-002, FR-012: long neck, two small ears, long muzzle, short tail, no hump", () => {
    const { pose } = body("swim");
    const head = headOf(pose);
    const { width, height, top: crown } = pose.box(head, "rest");
    const ears = pose.all(".rs-pb-head circle.rs-pb-f:not(.rs-pb-rim *,.rs-pb-eye)");
    expect(ears).toHaveLength(2);
    for (const ear of ears) {
      expect(pose.box(ear, "rest").top).toBeLessThan(crown);
      expect(pose.box(ear, "rest").height).toBeLessThan(height / 2.5);
    }
    expect(width).toBeGreaterThan(height * 1.3);
    // From the shoulder to the back of the head it is further than the head is high
    const nape = pose.point(head, [75.4, 39], "rest");
    expect(distance(pose.point(".rs-pb-all", SHOULDER, "rest"), nape)).toBeGreaterThan(height);
    const [back = [], tail = []] = strokesOf(trunkOf(pose));
    const out = Math.min(...back.map(x)) - Math.min(...tail.map(x));
    expect(out).toBeGreaterThan(1);
    expect(out).toBeLessThan(6);
    const top = (from: number, to: number) =>
      Math.min(...back.filter((p) => x(p) >= from && x(p) <= to).map(y));
    expect(top(48, 62), "shoulder, against the rump").toBeGreaterThan(top(25, 40) - 2);
  });

  it("FR-003: the forepaw is broader than the forearm and has four claws in view, the hind foot three", () => {
    const { pose } = body("wait");
    const claws = (part: string) =>
      pose.all(`.rs-pb-${part} .rs-pb-claw`).map((claw) => pose.strokes(claw, "rest").length);
    expect(new Set(claws("a3"))).toEqual(new Set([4]));
    expect(new Set(claws("h3"))).toEqual(new Set([3]));
    const paw = pose.all(".rs-pb-a3 .rs-pb-f").at(-1) as Element;
    const forearm = pose.all(".rs-pb-lo").at(-1) as Element;
    // The paw lies level, so its height is its breadth
    expect(pose.box(paw, "rest").height).toBeGreaterThan(widthOf(pose, forearm) * 1.25);
  });

  it("FR-004: the forepaws stroke in turn, half a cycle apart, and are apart at rest", () => {
    const { near, far, times } = body("swim");
    const a = near("a3", TOES);
    const ahead = (side: typeof near, t: number) => {
      const [paw, shoulder] = [side("a3", TOES)(t), side("a1", SHOULDER)(t)];
      return [x(paw) - x(shoulder), y(paw) - y(shoulder)] as Point;
    };
    for (const t of times)
      expect(distance(ahead(near, t), ahead(far, (t + 1.2) % 2.4)), `at ${t}`).toBeLessThan(0.1);
    const back = runs(times, (t) => x(a((t + 0.05) % 2.4)) < x(a(t)));
    expect(back.filter((run) => run.is)).toHaveLength(1);
    expect(x(a("rest")) - x(far("a3", TOES)("rest"))).toBeGreaterThan(15);
  });

  it("FR-004: a paw goes back low with the arm long and comes forward higher with the elbow bent", () => {
    const { pose, near } = body("swim");
    const paw = near("a3", TOES);
    const elbow = pose.all(".rs-pb-a2").at(-1) as Element;
    const bend = (t: number) => turnOf(pose.own(elbow, t));
    const [pull, recovery] = [moments(1.2), moments(1.2).map((t) => t + 1.2)];
    for (const t of pull) expect(Math.abs(bend(t)), `elbow at ${t}`).toBeLessThan(20);
    expect(Math.min(...recovery.map(bend))).toBeLessThan(-80);
    // The forearm folds forward only
    for (const t of [...pull, ...recovery]) expect(bend(t), `elbow at ${t}`).toBeLessThan(0);
    const height = (times: number[]) => times.reduce((sum, t) => sum + y(paw(t)), 0) / times.length;
    expect(height(pull)).toBeGreaterThan(height(recovery) + 4);
    expect(x(paw(0)) - x(paw(1.2))).toBeGreaterThan(30);
  });

  it("FR-005: the hind legs trail behind the rump and only steer", () => {
    const { near, far, rump, times } = body("swim");
    const paw = near("a3", TOES);
    const travel = (point: (t: number) => Point) =>
      Math.max(...times.map((t) => distance(point(t), point(0))));
    for (const side of [near, far]) {
      const toes = side("h3", HIND_TOES);
      for (const t of times) expect(x(toes(t)), `at ${t}`).toBeLessThan(x(rump(t)) - 3);
      expect(travel(toes)).toBeGreaterThan(1);
      expect(travel(toes)).toBeLessThan(travel(paw) / 3);
    }
  });

  it("FR-006: ice floes pass overhead from right to left, and the whole bear stays below them", () => {
    const { pose, times } = body("swim");
    const ice = dashesOf(pose, ".rs-pb-ice");
    for (const t of times.slice(1)) expect(ice.at(t)).toBeLessThan(ice.at(t - 0.05));
    const floe = pose.painted(".rs-pb-ice", 0);
    if (!floe) throw new Error("no floe");
    for (const t of times)
      expect(pose.box(".rs-pb-all", t).top, `at ${t}`).toBeGreaterThan(floe.bottom + 5);
    expect(pose.opacity(".rs-pb-slab", 0)).toBe(0);
    const out = pose.box(".rs-pb-sea .rs-pb-water", 0).top - floe.top;
    expect(out).toBeGreaterThan(0);
    expect(out).toBeLessThan((floe.bottom - floe.top) / 5);
  });

  it("FR-007: it sits on the ice with all feet still, the forepaws under the shoulders", () => {
    const { pose, near, far, rump } = body("wait");
    const top = pose.box(".rs-pb-slab", 0).top;
    for (const side of [near, far]) {
      for (const foot of [side("a3", TOES), side("h3", HIND_TOES)])
        for (const t of [1, 3, "rest"] as const) expect(foot(t)).toEqual(foot(0));
      const [shoulder, wrist] = [side("a1", SHOULDER)(0), side("a2", WRIST)(0)];
      expect(Math.abs(x(wrist) - x(shoulder))).toBeLessThan((y(wrist) - y(shoulder)) / 3);
    }
    // Both forepaws and the near hind foot stand on the ice; the far hind foot is behind the near one
    const soles = pose
      .all(".rs-pb-a3 .rs-pb-f,.rs-pb-h3 .rs-pb-f:not(.rs-pb-far *)")
      .filter((e) => !e.closest(".rs-pb-rim,.rs-pb-edge"));
    expect(soles).toHaveLength(3);
    for (const sole of soles) {
      expect(pose.box(sole, 0).bottom).toBeGreaterThan(top);
      expect(pose.box(sole, 0).bottom).toBeLessThan(top + 3);
    }
    // The back rises from the rump to the shoulder
    expect(y(rump(0)) - y(near("a1", SHOULDER)(0))).toBeGreaterThan(18);
    expect(pose.opacity(".rs-pb-sea", 0)).toBe(0);
  });

  it("FR-007: the head goes down to the hole, stays there for a third of the cycle, and comes up", () => {
    const { pose, nose, times } = body("wait");
    const low = Math.max(...times.map((t) => y(nose(t))));
    expect(low - y(nose(0))).toBeGreaterThan(12);
    const isDown = (t: number) => y(nose(t)) > low - 1.5;
    expect(runs(times, isDown).filter((run) => run.is)).toHaveLength(1);
    expect(times.filter(isDown).length).toBeGreaterThan(times.length / 3);
    // The nose is over the opening and close to the ice, also with reduced motion
    const [ice = [], beyond = []] = pose.strokes(".rs-pb-slab", 3);
    const [edge, other] = [Math.max(...ice.map(x)), Math.min(...beyond.map(x))];
    const top = pose.box(".rs-pb-slab", 3).top;
    for (const t of [2, 3, 4, "rest"] as const) {
      const tip = pose.box(".rs-pb-nose", t);
      expect(tip.left, `at ${t}`).toBeGreaterThan(edge);
      expect(tip.right, `at ${t}`).toBeLessThan(other);
      expect(tip.bottom, `at ${t}`).toBeGreaterThan(top - 6);
      expect(tip.bottom, `at ${t}`).toBeLessThan(top);
    }
    // The hole is full of water to just below the surface of the ice
    const water = pose.box(".rs-pb-floe .rs-pb-water", 3).top - top;
    expect(water).toBeGreaterThan(0);
    expect(water).toBeLessThan(2);
  });

  it("FR-008: while it waits an ear turns and the eye blinks, a line in its place", () => {
    const { pose, times } = body("wait");
    const ear = pose.all(".rs-pb-ear").at(-1) as Element;
    expect(Math.min(...times.map((t) => turnOf(pose.own(ear, t))))).toBeLessThan(-15);
    const eye = pose.all(".rs-pb-eye")[0] as Element;
    const middle = (part: Element | string): Point => {
      const { left, right, top, bottom } = pose.box(part, 3.8);
      return [(left + right) / 2, (top + bottom) / 2];
    };
    expect(distance(middle(".rs-pb-lid"), middle(eye))).toBeLessThan(1.5);
    for (const t of times)
      expect(pose.opacity(eye, t) + pose.opacity(".rs-pb-lid", t), `at ${t}`).toBe(1);
    const shut = times.filter((t) => pose.opacity(eye, t) === 0).length * 0.05;
    expect(shut).toBeGreaterThan(0.15);
    expect(shut).toBeLessThan(0.4);
  });

  it("FR-009: no limb comes apart, and the knee points forward", () => {
    for (const behavior of BEHAVIORS) {
      const { near, far, times } = body(behavior);
      for (const side of [near, far])
        for (const [part, before, joint] of [
          ["a2", "a1", ELBOW],
          ["a3", "a2", WRIST],
          ["h2", "h1", KNEE],
          ["h3", "h2", ANKLE],
        ] as const)
          for (const t of times)
            expect(distance(side(part, joint)(t), side(before, joint)(t))).toBeLessThan(0.1);
      for (const t of [...times, "rest"] as const) {
        const [h, k, a] = [near("h1", HIP)(t), near("h2", KNEE)(t), near("h2", ANKLE)(t)];
        const side = (x(a) - x(h)) * (y(k) - y(h)) - (y(a) - y(h)) * (x(k) - x(h));
        expect(side, `${behavior}: knee at ${t}`).toBeLessThan(0);
      }
    }
  });

  it("FR-010: near white with a darker rim and a black nose; yellowish in the other morph", () => {
    const colors = (morph: "white" | "yellowish") => {
      const pose = poseOf(setup({ morph }).frame);
      return {
        coat: paintOf(pose, ".rs-pb-all > .rs-pb-f"),
        far: paintOf(pose, ".rs-pb-far .rs-pb-lo:not(.rs-pb-rim *)"),
        rim: paintOf(pose, ".rs-pb-rim .rs-pb-f", "stroke"),
        nose: paintOf(pose, ".rs-pb-nose"),
        eye: paintOf(pose, ".rs-pb-d"),
      };
    };
    const [white, yellowish] = [colors("white"), colors("yellowish")];
    for (const { coat, far, rim, nose, eye } of [white, yellowish]) {
      expect(luminance(far)).toBeLessThan(luminance(coat));
      expect(contrast(rim, "#ffffff")).toBeGreaterThan(2.4);
      for (const dark of [nose, eye]) expect(luminance(dark)).toBeLessThan(0.05);
    }
    expect(luminance(white.coat)).toBeGreaterThan(0.85);
    expect(chroma(white.coat)).toBeLessThan(20);
    const [, green, blue] = channels(yellowish.coat);
    expect(green).toBeGreaterThan(blue + 30);
  });

  it("FR-010, FR-011: the rim is seen all around, the nose is at the tip, the mouth inside the head", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = body(behavior);
      const rims = pose.all(".rs-pb-all > .rs-pb-rim .rs-pb-f");
      expect(rims).toHaveLength(5);
      for (const rim of rims) expect(widthOf(pose, rim)).toBeGreaterThan(1.5);
      const [outline = []] = strokesOf(headOf(pose));
      const mouth = pose.all(".rs-pb-ln:not(.rs-pb-claw)")[0] as Element;
      expect(Number(pose.all(".rs-pb-nose")[0]?.getAttribute("cx"))).toBeGreaterThan(
        Math.max(...outline.map(x)) - 3,
      );
      for (const p of strokesOf(mouth).flat()) expect(isInside(p, outline)).toBe(true);
      expect(widthOf(pose, mouth)).toBeGreaterThan(0.7);
    }
  });

  it("FR-011: in mono a paper line parts the near legs from the body, and the scenery is thin", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseOf(setup({ behavior, variant: "mono", secondaryColor: "#ffffff" }).frame);
      const lines = pose.all(".rs-pb-edge .rs-pb-lo");
      const fills = pose.all(".rs-pb-lo:not(.rs-pb-edge *,.rs-pb-far *)");
      expect([lines.length, fills.length]).toEqual([2, 2]);
      for (const [i, line] of lines.entries()) {
        const fill = fills[i] as Element;
        expect(isOver(fill, line)).toBe(true);
        expect(pose.value(line, "stroke", 0)).toBe("#ffffff");
        expect((widthOf(pose, line) - widthOf(pose, fill)) / 2).toBeGreaterThan(0.9);
      }
      for (const water of pose.all(".rs-pb-water")) expect(pose.opacity(water, 0)).toBe(0);
      expect(pose.value(".rs-pb-slab", "fill", 0)).toBe("none");
      const scenery = pose.all(".rs-pb-slab,.rs-pb-ice").filter((e) => pose.seen(e, "stroke", 0));
      expect(scenery.length).toBeGreaterThan(0);
      for (const line of scenery) expect(strokeWidth(pose, line, 0)).toBeLessThan(2.5);
    }
  });
});
