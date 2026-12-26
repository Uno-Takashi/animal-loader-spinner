import { describe, expect, it } from "vitest";
import {
  RED_EYED_TREE_FROG_INFO,
  type RedEyedTreeFrogBehavior,
  type RedEyedTreeFrogMorph,
  RedEyedTreeFrogSpinner,
} from "../../src/amphibians/red-eyed-tree-frog";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  poseOf,
  range,
  runs,
} from "../pose";

// The requirements in specs/080-red-eyed-tree-frog/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RedEyedTreeFrogSpinner);
const BEHAVIORS = ["wake", "shake"] as const;
const SECONDS = { wake: 6, shake: 4 };
const FEET = { ".rs-tf-hand": 4, ".rs-tf-hand-far": 4, ".rs-tf-toes": 5 };

const EYE = ".rs-tf-near .rs-tf-eye";
const EYE_FAR = ".rs-tf-other .rs-tf-eye";
const LID = ".rs-tf-lid .rs-tf-g";
const SKULL = ".rs-tf-head > .rs-tf-g";
const BACK = ".rs-tf-back .rs-tf-g";
const FLANK = ".rs-tf-flank";
const BELLY = ".rs-tf-belly";
const CHEST = ".rs-tf-chest";
const BARS = ".rs-tf-trunk > .rs-tf-bar";
const FLANK_LINE = ".rs-tf-back .rs-tf-bar";
const UPPER_ARM = ".rs-tf-a1 > .rs-tf-limb.rs-tf-a2";
const FOREARM = ".rs-tf-a1 > .rs-tf-limb:not(.rs-tf-a2)";
const FAR_FOREARM = ".rs-tf-f1 > .rs-tf-limb:not(.rs-tf-f2)";
const FAR_UPPER_ARM = ".rs-tf-f2";
const THIGH = ".rs-tf-l3 .rs-tf-limb";
const SHANK = ".rs-tf-l2 > .rs-tf-limb";
const HEEL = ".rs-tf-l1 > .rs-tf-limb";

/** Each near limb with its edge, and how much of its length the edge has at least. */
const NEAR_LIMBS = [
  [UPPER_ARM, ".rs-tf-rim.rs-tf-a2", 1],
  [FOREARM, ".rs-tf-a1 > .rs-tf-rim:not(.rs-tf-a2)", 1],
  [THIGH, ".rs-tf-l3 .rs-tf-rim", 1],
  [SHANK, ".rs-tf-l2 > .rs-tf-rim", 1],
  [HEEL, ".rs-tf-l1 > .rs-tf-rim", 0.7], // open where the heel goes over into the foot
] as const;

const pose = (behavior: RedEyedTreeFrogBehavior, morph?: RedEyedTreeFrogMorph) =>
  poseOf(setup({ behavior, morph }).frame);
type Scene = ReturnType<typeof pose>;

/** The first and the last point of a limb. */
function ends(s: Scene, part: string, t: Time): [Point, Point] {
  const line = s.strokes(part, t).flat();
  return [line[0] as Point, line.at(-1) as Point];
}

/** Points along a limb, from its first to its last. */
function along(s: Scene, limb: string, t: Time): Point[] {
  const [a, b] = ends(s, limb, t);
  return range(0, 1, 0.025).map((i) => [a[0] + (b[0] - a[0]) * i, a[1] + (b[1] - a[1]) * i]);
}

const width = (s: Scene, line: string) =>
  Number.parseFloat(s.value(line, "stroke-width", "rest") ?? "");

/** The share of points that neither the head, a near limb with its edge nor one of the other parts covers. */
function shown(s: Scene, points: Point[], t: Time, ...others: string[]): number {
  const covers = [SKULL, BELLY, ...others].map((part) => s.strokes(part, t).flat());
  const limbs = NEAR_LIMBS.map(([, rim]) => ({ line: along(s, rim, t), half: width(s, rim) / 2 }));
  const seen = points.filter(
    (p) =>
      !covers.some((c) => isInside(p, c)) &&
      !limbs.some(({ line, half }) => line.some((q) => distance(p, q) < half)),
  );
  return seen.length / points.length;
}

/** How often a value has a low point in the course of these times. */
const lows = (values: number[]) =>
  values.filter((v, i) => v < (values[i - 1] ?? v) && v <= (values[i + 1] ?? -1e9) - 1e-9).length;

/** Where a joint of the trunk, given as it is drawn, is at a time. */
const joint = (s: Scene, at: Point, t: Time) => s.point(".rs-tf-trunk", at, t);

describe("Red-eyed tree frog", () => {
  describeSpinnerContract(RedEyedTreeFrogSpinner, RED_EYED_TREE_FROG_INFO, {
    spec: "080-red-eyed-tree-frog",
    scientificName: "Agalychnis callidryas",
    behaviors: { wake: 6, shake: 4 },
    morphs: ["blue-flanks", "orange-flanks", "purple-flanks"],
    primary: "body",
    secondary: "flank",
    paper: ["edge", "flank", "eye", "glint", "lid", "midrib"],
    sameColorAs: { "orange-flanks": "blue-flanks", "purple-flanks": "blue-flanks" },
  });

  it("FR-001: at rest it sits awake on the twig in both behaviors, its head to the left", () => {
    for (const behavior of BEHAVIORS) {
      const s = pose(behavior);
      const [skull, back] = [s.box(SKULL, "rest"), s.box(BACK, "rest")];
      expect(skull.x).toBeLessThan(back.x);
      expect(back.right - skull.left).toBeGreaterThan(50);
      expect(s.painted(LID, "rest")).toBeUndefined();
      expect(s.box(FLANK, "rest").height).toBeGreaterThan(20);
    }
  });

  it("FR-002: two large red eyes break the outline of the head, each with an upright pupil", () => {
    const s = pose("wake");
    const [near, far, skull] = [s.box(EYE, 0), s.box(EYE_FAR, 0), s.box(SKULL, 0)];
    expect(near.top).toBeLessThan(skull.top - 1);
    expect(near.width).toBeGreaterThan(skull.width / 3);
    expect(far.left).toBeLessThan(skull.left - 2);
    for (const eye of [EYE, EYE_FAR]) {
      const [r, g, b] = channels(paintOf(s, eye));
      expect(r).toBeGreaterThan(4 * Math.max(g, b));
    }
    for (const pupil of [".rs-tf-near .rs-tf-pupil", ".rs-tf-other .rs-tf-pupil"]) {
      const { width, height } = s.box(pupil, 0);
      expect(height).toBeGreaterThan(2 * width);
      expect(luminance(paintOf(s, pupil))).toBeLessThan(0.02);
    }
  });

  it("FR-003: green above, pale below, with orange hands of four and feet of five padded toes", () => {
    const s = pose("wake");
    for (const part of [SKULL, BACK, UPPER_ARM, THIGH, ".rs-tf-far .rs-tf-limb"]) {
      const color = paintOf(s, part, part.includes("limb") ? "stroke" : "fill");
      const [r, g, b] = channels(color);
      expect(g).toBeGreaterThan(1.5 * Math.max(r, b));
      for (const pale of [BELLY, CHEST])
        expect(luminance(paintOf(s, pale))).toBeGreaterThan(1.7 * luminance(color));
    }
    expect(s.box(BELLY, 0).bottom).toBeGreaterThan(s.box(SKULL, 0).bottom + 5);
    for (const [foot, toes] of Object.entries(FEET)) {
      const tips = s.strokes(`${foot} .rs-tf-foot`, 0).map((line) => line.at(-1) as Point);
      const pads = s.all(`${foot} .rs-tf-pad`).map((pad) => s.box(pad, 0));
      expect(tips).toHaveLength(toes);
      expect(pads).toHaveLength(toes);
      pads.forEach((pad, i) => {
        expect(distance([pad.x, pad.y], tips[i] as Point)).toBeLessThan(1.5);
        expect(pad.width).toBeGreaterThan(4);
      });
      for (const color of [
        paintOf(s, `${foot} .rs-tf-pad`),
        paintOf(s, `${foot} .rs-tf-foot`, "stroke"),
      ]) {
        const [r, g, b] = channels(color);
        expect(r).toBeGreaterThan(1.7 * g);
        expect(g).toBeGreaterThan(2 * b);
      }
    }
  });

  it("FR-004: the flank is crossed by upright pale bars, under a pale line", () => {
    const s = pose("wake");
    const bars = s.strokes(BARS, 0);
    expect(bars.length).toBeGreaterThanOrEqual(3);
    for (const bar of bars) {
      const [a, b] = [bar[0] as Point, bar.at(-1) as Point];
      expect(b[1] - a[1]).toBeGreaterThan(3 * Math.abs(b[0] - a[0]));
      expect(isInside(bar[8] as Point, s.strokes(FLANK, 0).flat())).toBe(true);
    }
    const line = s.box(FLANK_LINE, 0);
    expect(line.top).toBeLessThan(Math.min(...bars.flat().map(([, y]) => y)) + 2);
    expect(line.width).toBeGreaterThan(25);
  });

  it("FR-005: asleep it is flat, the eyes covered, a golden membrane in the near one, the toes drawn in", () => {
    const s = pose("wake");
    const asleep = 3.3;
    const height = (t: Time) => 85 - Math.min(s.box(SKULL, t).top, s.box(EYE, t).top);
    expect(height(asleep)).toBeLessThan(0.62 * height(0));
    expect(
      s
        .strokes(EYE, asleep)
        .flat()
        .every((p) => isInside(p, s.strokes(LID, asleep).flat())),
    ).toBe(true);
    expect(shown(s, s.strokes(EYE_FAR, asleep).flat(), asleep, ".rs-tf-lid-far")).toBe(0);
    expect(isOver(s.all(LID)[0] as Element, s.all(EYE)[0] as Element)).toBe(true);
    for (const foot of Object.keys(FEET))
      expect(s.box(foot, asleep).width).toBeLessThan(0.8 * s.box(foot, 0).width);
    const [r, g, b] = channels(paintOf(s, ".rs-tf-slit", "fill", asleep));
    expect(Math.min(r, g)).toBeGreaterThan(1.8 * b);
    expect(s.painted(".rs-tf-slit", 0)).toBeUndefined();
    expect(s.box(".rs-tf-slit", asleep).width).toBeGreaterThan(14);
  });

  it("FR-005, FR-011: nothing of the flank and its pale line shows while it sleeps", () => {
    const s = pose("wake");
    const flank = (t: Time) => [...s.strokes(FLANK, t), ...s.strokes(BARS, t)].flat();
    expect(shown(s, flank(0), 0, BACK)).toBeGreaterThan(0.3);
    for (const t of range(2.8, 4.2, 0.2)) {
      expect(shown(s, flank(t), t, BACK), `flank at ${t} s`).toBe(0);
      // The line is painted over the back, so that only the head and the limbs can hide it, its upper edge too
      const line = s.strokes(FLANK_LINE, t).flat();
      const edge = line.map(([x, y]): Point => [x, y - width(s, FLANK_LINE) / 2]);
      expect(shown(s, [...line, ...edge], t), `line at ${t} s`).toBe(0);
    }
  });

  it("FR-006: once per cycle it settles, sleeps, opens its eyes and only then rises", () => {
    const s = pose("wake");
    const phases = runs(moments(6), (t) => {
      const open = s.painted(LID, t) === undefined;
      const low = s.box(SKULL, t).top - s.box(SKULL, "rest").top > 25;
      return low ? (open ? "low, eyes open" : "asleep") : open ? "up" : "sinking";
    }).map((run) => run.is);
    expect(phases).toEqual(["up", "sinking", "asleep", "low, eyes open", "up"]);
  });

  it("FR-007: it stands up, and the rump and the leaf go up and down at least six times", () => {
    const s = pose("shake");
    const hip = (t: Time) => joint(s, [81, 70], t)[1];
    const heights = moments(4, 0.02).map(hip);
    expect(lows(heights)).toBeGreaterThanOrEqual(6);
    expect(Math.min(...heights)).toBeLessThan(hip("rest") - 5);
    // While it shakes it never sits down, and the head moves less than the rump.
    const burst = moments(4, 0.02).filter((t) => t > 0.8 && t < 2.5);
    const swing = (y: (t: number) => number) =>
      Math.max(...burst.map(y)) - Math.min(...burst.map(y));
    for (const t of burst) expect(joint(s, [48, 50], t)[1]).toBeLessThan(47);
    expect(swing(hip)).toBeGreaterThan(3 * swing((t) => s.box(SKULL, t).top));
    // The hind legs do it: they stretch from the toes to the hip and bend again, with the feet in place.
    const ball = ends(s, HEEL, "rest")[1];
    expect(swing((t) => distance(joint(s, [81, 70], t), ball))).toBeGreaterThan(4);
    expect(swing((t) => ends(s, SHANK, t)[0][1])).toBeGreaterThan(4);
    // The leaf trembles with it, and at no other time.
    const tip = (t: Time) => s.point(".rs-tf-blade", [81, 17], t)[0];
    expect(swing(tip)).toBeGreaterThan(4);
    expect(lows(burst.map(tip))).toBeGreaterThanOrEqual(6);
    for (const t of [0, 0.2, 3.5]) expect(tip(t)).toBeCloseTo(tip("rest"), 5);
    expect(pose("wake").motion(".rs-tf-sprig")).toBeUndefined();
  });

  it("FR-008: hands and feet stay on the twig, every limb stays joined and bends the right way", () => {
    for (const behavior of BEHAVIORS) {
      const s = pose(behavior);
      const twig = s.strokes(s.all(".rs-tf-twig")[0] as Element, "rest").flat();
      const wrist = ends(s, FOREARM, "rest")[0];
      const ankle = ends(s, HEEL, "rest")[1];
      for (const t of moments(SECONDS[behavior])) {
        for (const foot of Object.keys(FEET)) {
          const sole = s.box(foot, t);
          expect(Math.abs(sole.x - s.box(foot, "rest").x)).toBeLessThan(3);
          const gap = Math.min(...twig.map((p) => distance(p, [sole.x, sole.y])));
          expect(gap, `${foot} to the twig at ${t} s`).toBeLessThan(3);
        }
        expect(distance(ends(s, FOREARM, t)[0], wrist)).toBeLessThan(0.1);
        expect(distance(ends(s, HEEL, t)[1], ankle)).toBeLessThan(2);
        expect(distance(ends(s, FOREARM, t)[1], ends(s, UPPER_ARM, t)[0])).toBeLessThan(0.1);
        expect(distance(ends(s, SHANK, t)[0], ends(s, THIGH, t)[1])).toBeLessThan(0.1);
        // The far ends follow the shoulder and the hip that the trunk carries.
        expect(distance(ends(s, UPPER_ARM, t)[1], joint(s, [48, 50], t))).toBeLessThan(2.2);
        expect(distance(ends(s, THIGH, t)[0], joint(s, [81, 70], t))).toBeLessThan(2.2);
        expect(distance(ends(s, FAR_FOREARM, t)[1], ends(s, FAR_UPPER_ARM, t)[0])).toBeLessThan(
          0.1,
        );
        const farShoulder = ends(s, FAR_UPPER_ARM, t)[1];
        expect(isInside(farShoulder, s.strokes(CHEST, t).flat()), `far arm at ${t} s`).toBe(true);
        // The elbow points to the rump, the knee to the head.
        const [elbow, knee] = [ends(s, FOREARM, t)[1][0], ends(s, SHANK, t)[0][0]];
        expect(elbow).toBeGreaterThan(ends(s, UPPER_ARM, t)[1][0]);
        expect(knee).toBeLessThan(Math.min(ends(s, THIGH, t)[0][0], ends(s, SHANK, t)[1][0]) - 12);
      }
    }
  });

  it("FR-009: the flanks are blue, orange or purple, and the bars stand out from each", () => {
    const flankIn = (morph: RedEyedTreeFrogMorph) => channels(paintOf(pose("wake", morph), FLANK));
    const [blue, orange] = [flankIn("blue-flanks"), flankIn("orange-flanks")];
    const purple = flankIn("purple-flanks");
    expect(blue[2]).toBeGreaterThan(2 * Math.max(blue[0], blue[1]));
    expect(orange[0]).toBeGreaterThan(1.7 * orange[1]);
    expect(orange[1]).toBeGreaterThan(2 * orange[2]);
    expect(Math.min(purple[0], purple[2])).toBeGreaterThan(1.4 * purple[1]);
    for (const { id: morph } of RED_EYED_TREE_FROG_INFO.morphs) {
      const s = pose("wake", morph);
      const [bar, flank] = [paintOf(s, ".rs-tf-bar", "stroke"), paintOf(s, FLANK)];
      expect(contrast(bar, flank)).toBeGreaterThan(2);
      expect(luminance(bar)).toBeGreaterThan(luminance(flank)); // FR-004: pale
      expect(paintOf(s, EYE)).toBe(paintOf(pose("wake"), EYE));
    }
  });

  it("FR-010: in mono a paper line parts every near limb from the body, and the mouth is one", () => {
    const [ink, paper] = ["#111111", "#eeeeee"];
    const s = poseOf(setup({ variant: "mono", color: ink, secondaryColor: paper }).frame);
    for (const [limb, rim, share] of NEAR_LIMBS) {
      expect([paintOf(s, limb, "stroke"), paintOf(s, rim, "stroke")]).toEqual([ink, paper]);
      expect(width(s, rim) - width(s, limb)).toBeGreaterThan(1.5);
      expect(isOver(s.all(limb)[0] as Element, s.all(rim)[0] as Element)).toBe(true);
      const line = along(s, limb, 1.9);
      const edge = ends(s, rim, 1.9);
      for (const end of edge)
        expect(Math.min(...line.map((p) => distance(p, end)))).toBeLessThan(0.5);
      expect(distance(...edge)).toBeGreaterThan(share * distance(...ends(s, limb, 1.9)) - 0.01);
    }
    const [mouth] = s.strokes(".rs-tf-line", 0) as [Point[]];
    expect(paintOf(s, ".rs-tf-line", "stroke")).toBe(paper);
    expect(boxOf(mouth).width).toBeGreaterThan(0.8 * s.box(SKULL, 0).width);
    const head = [SKULL, BELLY].map((part) => s.strokes(part, 0).flat());
    for (const p of mouth.slice(1, -1))
      expect(head.some((outline) => isInside(p, outline))).toBe(true);
    expect(isOver(s.all(".rs-tf-line")[0] as Element, s.all(SKULL)[0] as Element)).toBe(true);
  });
});
