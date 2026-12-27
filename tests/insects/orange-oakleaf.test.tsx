import { describe, expect, it } from "vitest";
import { ORANGE_OAKLEAF_INFO, OrangeOakleafSpinner } from "../../src/insects/orange-oakleaf";
import type { OrangeOakleafBehavior } from "../../src/insects/orange-oakleaf";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Target,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  outline,
  paintOf,
  poseOf,
  runs,
  strokeWidth,
  strokesOf,
} from "../pose";

const setup = spinnerSetup(OrangeOakleafSpinner);
const posed = (behavior: OrangeOakleafBehavior) => poseOf(setup({ behavior }).frame);
const CYCLES: [OrangeOakleafBehavior, number][] = ORANGE_OAKLEAF_INFO.behaviors.map((b) => [
  b.id,
  b.cycleSeconds,
]);

const LEAF = ".rs-kl-leaf";
const FAR = ".rs-kl-far .rs-kl-blue";
const BACK = ".rs-kl-back .rs-kl-blue";
const EYE = ".rs-kl-eye";
const LEGS = "svg > .rs-kl-l:not(.rs-kl-twig)";
const TWIG = ".rs-kl-twig";
const TONGUE = ".rs-kl-tongue";
/** When the wings are open in "wing-open", in seconds. */
const OPEN = 2.1;

/** How wide a wing is seen: 1 as it is drawn, negative when it lies on the other side of the body. */
const spread = (pose: Pose, wing: string, t: Time) => pose.own(wing, t)[0];
const isBlue = ([r, g, b]: number[]) => (b as number) > 1.3 * Math.max(r as number, g as number);
const isOrange = ([r, g, b]: number[]) =>
  (r as number) > 1.3 * (g as number) && (g as number) > 1.5 * (b as number);
const isBrown = (color: string) => {
  const [r, g, b] = channels(color);
  return r > 1.1 * g && g > 1.1 * b && luminance(color) < 0.4;
};
const width = (pose: Pose, part: Target, t: Time = "rest") => strokeWidth(pose, part, t);
const gap = (point: Point, line: Point[]) => Math.min(...line.map((p) => distance(p, point)));

/** The gap between a point and the edge of the twig, less than 0 on the twig. */
const gapToTwig = (pose: Pose, point: Point, t: Time) =>
  gap(point, outline(pose, TWIG, t)) - width(pose, TWIG, t) / 2;

describe("Orange oakleaf", () => {
  describeSpinnerContract(OrangeOakleafSpinner, ORANGE_OAKLEAF_INFO, {
    spec: "101-orange-oakleaf",
    scientificName: "Kallima inachus",
    behaviors: { "wing-open": 5, "sap-feed": 6 },
    morphs: ["scrambled", "plain"],
    primary: "leaf",
    secondary: "rib",
    paper: ["rib", "edge", "band", "glint"],
  });

  it("FR-001: it sits head down on the twig: the tails at the top, the head and the feelers below", () => {
    for (const [behavior] of CYCLES) {
      const pose = posed(behavior);
      const [leaf, head] = [pose.box(LEAF, "rest"), pose.box(EYE, "rest")];
      const feelers = pose.box(".rs-kl-feel", "rest");
      expect(head.y).toBeGreaterThan(leaf.top + 50);
      expect(feelers.bottom).toBeGreaterThan(head.bottom + 15);
      const twig = pose.box(TWIG, "rest");
      expect(twig.bottom - twig.top).toBeGreaterThan(80);
    }
  });

  it("FR-002: the closed wings are one leaf: stalk at the twig, tip away from it, a midrib from end to end", () => {
    const pose = posed("wing-open");
    const leaf = outline(pose, LEAF, 0);
    const stalk = leaf.reduce((a, b) => (b[1] < a[1] ? b : a));
    const tip = leaf.reduce((a, b) => (b[0] > a[0] ? b : a));
    expect(gapToTwig(pose, stalk, 0)).toBeLessThan(3.5);
    expect(tip[1]).toBeGreaterThan(75);
    const rib = outline(pose, ".rs-kl-rib", 0);
    expect(distance(rib[0] as Point, stalk)).toBeLessThan(12);
    expect(distance(rib.at(-1) as Point, tip)).toBeLessThan(6);
    for (const point of rib) expect(isInside(point, leaf)).toBe(true);
    expect(pose.opacity(".rs-kl-rib", 0)).toBe(1);
    expect(width(pose, ".rs-kl-rib")).toBeGreaterThan(1.5 * width(pose, ".rs-kl-vein"));
  });

  it("FR-002: nothing of the upper side shows while the wings are closed", () => {
    for (const [behavior] of CYCLES) {
      const pose = posed(behavior);
      expect(spread(pose, ".rs-kl-near", 0)).toBeCloseTo(1);
      expect(pose.opacity(".rs-kl-near", 0)).toBe(1);
      expect(pose.opacity(BACK, 0)).toBe(0);
      const leaf = outline(pose, LEAF, 0);
      for (const point of outline(pose, FAR, 0))
        expect(isInside(point, leaf), `${behavior}: ${point}`).toBe(true);
      expect(isOver(pose.all(LEAF)[0] as Element, pose.all(FAR)[0] as Element)).toBe(true);
    }
  });

  it("FR-003: the upper side is blue, with an orange band across the forewing before a dark tip", () => {
    const pose = posed("wing-open");
    for (const side of [".rs-kl-far", ".rs-kl-back"]) {
      const [blue = "", orange = "", night = ""] = ["blue", "band", "night"].map((part) =>
        paintOf(pose, `${side} .rs-kl-${part}`, "fill", OPEN),
      );
      expect(isBlue(channels(blue))).toBe(true);
      expect(isOrange(channels(orange))).toBe(true);
      expect(luminance(night)).toBeLessThan(luminance(blue) / 2);
      const [band, dark] = ["band", "night"].map((part) =>
        boxOf(strokesOf(pose.all(`${side} .rs-kl-${part}`)[0]).flat()),
      );
      // The dark reaches the tip and also frames the band, so that the outline holds in mono
      expect(dark?.right).toBeGreaterThan((band?.right ?? 100) + 5);
      expect(dark?.left).toBeLessThan((band?.left ?? 0) - 2);
      expect(dark?.bottom).toBeGreaterThan((band?.bottom ?? 100) + 1);
    }
  });

  it("FR-003: two white spots on each wing: at the inner edge of the band and in the dark tip", () => {
    const pose = posed("wing-open");
    for (const side of [".rs-kl-far", ".rs-kl-back"]) {
      const band = outline(pose, `${side} .rs-kl-band`, OPEN);
      const night = outline(pose, `${side} .rs-kl-night`, OPEN);
      const spots = pose.all(`${side} .rs-kl-glint`);
      expect(spots).toHaveLength(2);
      const [white = "", dark = ""] = ["glint", "night"].map((part) =>
        paintOf(pose, `${side} .rs-kl-${part}`, "fill", OPEN),
      );
      expect(contrast(white, dark)).toBeGreaterThan(7);
      const middle = pose.box(".rs-kl-torso", OPEN).x;
      const [inner, outer] = spots.map((spot) => {
        const { x, y, top, bottom } = pose.box(spot, OPEN);
        expect(bottom - top).toBeGreaterThan(1.5);
        expect(pose.opacity(spot, OPEN)).toBe(1);
        expect(isInside([x, y], night)).toBe(true);
        expect(isInside([x, y], band)).toBe(false);
        return { from: Math.abs(x - middle), toBand: gap([x, y], band) };
      });
      expect(inner?.toBand).toBeLessThan(3);
      expect(outer?.from).toBeGreaterThan(
        Math.max(...band.map(([x]) => Math.abs(x - middle))) + 0.5,
      );
    }
  });

  it("FR-004: four walking legs hold the twig, joined to the thorax, and the feet never move", () => {
    for (const [behavior, cycle] of CYCLES) {
      const pose = posed(behavior);
      const legs = pose.all(LEGS).flatMap((leg) => pose.strokes(leg, "rest"));
      expect(legs).toHaveLength(4);
      for (const leg of pose.all(LEGS)) {
        expect(pose.motion(leg)).toBeUndefined();
        expect(pose.opacity(leg, 0)).toBe(1);
        expect(width(pose, leg)).toBeGreaterThan(0.8);
      }
      for (const leg of legs) {
        expect(Math.abs(gapToTwig(pose, leg.at(-1) as Point, "rest"))).toBeLessThan(0.8);
        for (const t of moments(cycle, 0.1)) {
          const body = outline(pose, ".rs-kl-torso", t);
          expect(isInside(leg[0] as Point, body), `${behavior} at ${t}`).toBe(true);
        }
      }
    }
  });

  it("FR-005: two feelers with a thicker end, joined to the head, and an eye with a pupil in it", () => {
    for (const [behavior, cycle] of CYCLES) {
      const pose = posed(behavior);
      for (const t of ["rest" as const, ...moments(cycle, 0.1)]) {
        const head = outline(pose, ".rs-kl-head", t);
        for (const feeler of pose.strokes(".rs-kl-feeler", t))
          expect(isInside(feeler[0] as Point, head), `${behavior} at ${t}`).toBe(true);
        const [eye, pupil] = [outline(pose, EYE, t), outline(pose, ".rs-kl-pupil", t)];
        expect(isInside([pose.box(EYE, t).x, pose.box(EYE, t).y], head)).toBe(true);
        for (const point of pupil) expect(isInside(point, eye)).toBe(true);
        for (const part of [".rs-kl-feeler", ".rs-kl-club", EYE, ".rs-kl-pupil"])
          expect(pose.opacity(part, t), part).toBe(1);
      }
    }
    const pose = posed("wing-open");
    const lines = strokesOf(pose.all(".rs-kl-feeler")[0]);
    const clubs = strokesOf(pose.all(".rs-kl-club")[0]);
    expect(lines).toHaveLength(2);
    lines.forEach((line, i) => expect(clubs[i]?.at(-1)).toEqual(line.at(-1)));
    expect(width(pose, ".rs-kl-feeler")).toBeGreaterThan(0.8);
    expect(width(pose, ".rs-kl-club")).toBeGreaterThan(1.4 * width(pose, ".rs-kl-feeler"));
    expect(contrast(paintOf(pose, EYE), paintOf(pose, ".rs-kl-pupil"))).toBeGreaterThan(4);
  });

  it("FR-006: the wings open once until both upper sides are seen, and close to the leaf again", () => {
    const pose = posed("wing-open");
    const state = (t: number) => {
      if (pose.opacity(BACK, t) === 1)
        return spread(pose, ".rs-kl-back", t) < -0.6 ? "open" : "turning";
      return spread(pose, ".rs-kl-near", t) > 0.99 ? "leaf" : "narrowing";
    };
    const seen = runs(moments(5, 0.02), state);
    expect(seen.map(({ is }) => is)).toEqual([
      "leaf",
      "narrowing",
      "turning",
      "open",
      "turning",
      "narrowing",
      "leaf",
    ]);
    const open = seen[3] as { from: number; to: number };
    expect(open.to - open.from).toBeGreaterThan(1);
    for (const t of moments(5, 0.02).filter((time) => time >= open.from && time <= open.to))
      expect(spread(pose, ".rs-kl-far", t), `at ${t}`).toBeGreaterThan(0.9);
    const [left, right] = [pose.box(BACK, 2.1), pose.box(FAR, 2.1)];
    const body = pose.box(".rs-kl-torso", 2.1).x;
    expect(body - left.left).toBeGreaterThan(30);
    expect(right.right - body).toBeGreaterThan(40);
  });

  it("FR-006: the near wing never shows both faces or neither, and changes them when it is a line", () => {
    const pose = posed("wing-open");
    let changes = 0;
    let last = 1;
    for (const t of moments(5, 0.005)) {
      const [under, upper] = [pose.opacity(LEAF, t), pose.opacity(BACK, t)];
      expect(Math.round(under) + Math.round(upper), `at ${t}`).toBe(1);
      if (Math.round(under) !== last) {
        changes += 1;
        last = Math.round(under);
        const wing = under > 0.5 ? ".rs-kl-near" : ".rs-kl-back";
        expect(Math.abs(spread(pose, wing, t))).toBeLessThan(0.06);
      }
    }
    expect(changes).toBe(2);
  });

  it("FR-006: all wings stay on the line of the body", () => {
    for (const [behavior, cycle] of CYCLES) {
      const pose = posed(behavior);
      for (const t of moments(cycle, 0.1))
        for (const wing of [".rs-kl-near", ".rs-kl-far", ".rs-kl-back"]) {
          const hinge = pose.point(wing, [45, 57], t);
          expect(distance(hinge, pose.point(".rs-kl-torso", [45, 57], t))).toBeLessThan(0.6);
        }
    }
  });

  it("FR-007: the proboscis runs from the head into the sap on the twig all the time, and only then", () => {
    const pose = posed("sap-feed");
    for (const t of ["rest" as const, ...moments(6, 0.1)]) {
      const line = outline(pose, TONGUE, t);
      expect(isInside(line[0] as Point, outline(pose, ".rs-kl-head", t))).toBe(true);
      expect(isInside(line.at(-1) as Point, outline(pose, ".rs-kl-sap", t)), `at ${t}`).toBe(true);
      expect(pose.opacity(TONGUE, t)).toBe(1);
    }
    expect(width(pose, TONGUE)).toBeGreaterThan(0.8);
    for (const part of [TONGUE, ".rs-kl-sap"]) expect(posed("wing-open").opacity(part, 1)).toBe(0);
  });

  it("FR-008: while it feeds it is a still leaf first, then shows the blue side in two half-open beats", () => {
    const pose = posed("sap-feed");
    const times = moments(6, 0.02);
    const seen = runs(times, (t) => spread(pose, ".rs-kl-near", t) > 0.6);
    expect(seen.map(({ is }) => is)).toEqual([true, false, true, false, true]);
    const still = times.filter((t) => t < 2.7);
    expect(seen[0]?.to).toBeGreaterThan(still.at(-1) as number);
    for (const t of still) {
      expect(spread(pose, ".rs-kl-near", t)).toBeCloseTo(1);
      expect(pose.matrix(".rs-kl-torso", t)).toEqual(pose.matrix(".rs-kl-torso", 0));
    }
    for (const beat of [seen[1], seen[3]]) {
      const peak = times
        .filter((t) => t >= (beat?.from as number) && t <= (beat?.to as number))
        .reduce((a, b) =>
          spread(pose, ".rs-kl-near", b) < spread(pose, ".rs-kl-near", a) ? b : a,
        );
      expect(spread(pose, ".rs-kl-near", peak)).toBeLessThan(0.5);
      expect(pose.box(FAR, peak).right).toBeGreaterThan(pose.box(LEAF, peak).right + 15);
    }
    for (const t of times) {
      expect(spread(pose, ".rs-kl-near", t)).toBeGreaterThan(0.25);
      expect(pose.opacity(BACK, t)).toBe(0);
    }
  });

  it("FR-002, FR-009: scrambled is brown with side veins and pale patches; plain is duller, with the midrib only", () => {
    const [scrambled, plain] = (["scrambled", "plain"] as const).map((morph) =>
      poseOf(setup({ morph }).frame),
    ) as [Pose, Pose];
    expect(strokesOf(scrambled.all(".rs-kl-vein")[0]).length).toBeGreaterThanOrEqual(8);
    for (const part of [".rs-kl-vein", ".rs-kl-patch"]) {
      expect(scrambled.opacity(part, 0)).toBe(1);
      expect(plain.opacity(part, 0)).toBe(0);
    }
    expect(width(scrambled, ".rs-kl-vein")).toBeGreaterThan(0.8);
    const leaf = luminance(paintOf(scrambled, LEAF));
    expect(luminance(paintOf(scrambled, ".rs-kl-patch"))).toBeGreaterThan(1.3 * leaf);
    expect(plain.opacity(".rs-kl-rib", 0)).toBe(1);
    for (const [pose, line] of [
      [scrambled, ".rs-kl-rib"],
      [scrambled, ".rs-kl-vein"],
      [plain, ".rs-kl-rib"],
    ] as const)
      expect(contrast(paintOf(pose, line, "stroke"), paintOf(pose, LEAF))).toBeGreaterThan(2);
    for (const part of [".rs-kl-far .rs-kl-blue", ".rs-kl-far .rs-kl-band"])
      expect(paintOf(plain, part)).toBe(paintOf(scrambled, part));
    for (const part of [LEAF, ".rs-kl-shade"]) {
      const colors = [paintOf(scrambled, part), paintOf(plain, part)] as const;
      for (const color of colors) expect(isBrown(color), `${part} ${color}`).toBe(true);
      expect(chroma(colors[1])).toBeLessThan(0.6 * chroma(colors[0]));
    }
  });

  it("FR-010: in mono a paper line parts the near wing, the body and the drop from what lies behind", () => {
    const pose = poseOf(setup({ variant: "mono", behavior: "sap-feed" }).frame);
    for (const part of [
      ".rs-kl-near .rs-kl-edge:not(.rs-kl-inner)",
      ".rs-kl-inner",
      ".rs-kl-torso",
      ".rs-kl-head",
      ".rs-kl-sap",
    ]) {
      expect(pose.value(part, "stroke", 0)).toBe(pose.value(".rs-kl-rib", "stroke", 0));
      expect(width(pose, part), part).toBeGreaterThanOrEqual(0.7);
    }
    const open = poseOf(setup({ variant: "mono", behavior: "wing-open" }).frame);
    const upper = ".rs-kl-back .rs-kl-edge";
    expect(open.value(upper, "stroke", 2.5)).toBe(open.value(".rs-kl-rib", "stroke", 2.5));
    expect(width(open, upper, 2.5)).toBeGreaterThanOrEqual(0.7);
  });

  it("FR-010: the line runs all along the near wing, also where it lies over the body", () => {
    const inMono = (behavior: OrangeOakleafBehavior) =>
      poseOf(setup({ variant: "mono", behavior }).frame);
    const [open, feeding] = [inMono("wing-open"), inMono("sap-feed")];
    const INNER = ".rs-kl-inner";
    for (const [pose, t] of [
      [open, "rest"],
      [feeding, "rest"],
      [feeding, 0.57 * 6],
      [feeding, 0.79 * 6],
    ] as const) {
      const edges = pose.all(".rs-kl-near .rs-kl-edge");
      for (const edge of edges) expect(pose.opacity(edge, t)).toBe(1);
      const rim = pose.strokes(".rs-kl-near .rs-kl-edge:not(.rs-kl-inner)", t).flat();
      const leaf = outline(pose, LEAF, t);
      for (const point of leaf) expect(gap(point, rim), `${point} at ${t}`).toBeLessThan(1);
      // A stroke narrows with the wing: the inner side has a second, wider one below the leaf
      const over = leaf.filter(
        (point) => point[1] < 58 && isInside(point, outline(pose, ".rs-kl-torso", t)),
      );
      expect(over.length).toBeGreaterThan(3);
      for (const point of over) expect(gap(point, outline(pose, INNER, t))).toBeLessThan(1.2);
      expect((width(pose, INNER) / 2) * spread(pose, ".rs-kl-near", t)).toBeGreaterThan(0.25);
    }
    const rim = outline(open, ".rs-kl-back .rs-kl-edge", 2.1);
    const middle = open.box(".rs-kl-torso", 2.1).x;
    for (const point of outline(open, BACK, 2.1).filter(([x]) => x < middle - 4))
      expect(gap(point, rim), `${point}`).toBeLessThan(1);
  });

  it("FR-011: at rest one behavior shows both sides of the wings, the other the whole leaf", () => {
    const open = posed("wing-open");
    expect(open.box(FAR, "rest").right).toBeGreaterThan(open.box(LEAF, "rest").right + 15);
    const feeding = posed("sap-feed");
    expect(feeding.box(FAR, "rest").right).toBeLessThan(feeding.box(LEAF, "rest").right);
  });
});
