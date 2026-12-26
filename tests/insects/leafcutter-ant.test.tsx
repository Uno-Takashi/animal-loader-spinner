import { describe, expect, it } from "vitest";
import { LEAFCUTTER_ANT_INFO, LeafcutterAntSpinner } from "../../src/insects/leafcutter-ant";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  dashesOf,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isInside,
  isOver,
  poseOf,
  range,
  turnOf,
} from "../pose";

// The requirements in specs/079-leafcutter-ant/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(LeafcutterAntSpinner);
const SECONDS = { "leaf-carry": 2, "leaf-rider": 4 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];

/** The parts of the drawing in one behavior. */
function scene(behavior: Behavior = "leaf-carry") {
  const pose = poseOf(setup({ behavior }).frame);
  const outline = (part: string, t: Time) => pose.strokes(part, t).flat();
  const legs = pose.all(".rs-la-s").map((leg) => {
    const [foot, shank, thigh] = ["ta", "ti", "l.rs-la-lg"].map(
      (name) => leg.querySelector(`.rs-la-${name}`) as Element,
    ) as [Element, Element, Element];
    const end = (part: Element, i: number) => (t: Time) => pose.strokes(part, t)[0]?.at(i) as Point;
    return {
      far: leg.closest(".rs-la-far") !== null,
      name: leg.querySelector("[class*='rs-la-f1'],[class*='rs-la-m1'],[class*='rs-la-h1']")
        ?.classList[1],
      late: leg.closest(".rs-la-q") !== null,
      thigh,
      ankle: end(foot, 0),
      toe: end(foot, -1),
      shank: [end(shank, 0), end(shank, -1)] as const,
      knee: end(thigh, 0),
      hip: end(thigh, -1),
    };
  });
  return { pose, outline, legs };
}

/** The shortest distance between the points of two outlines. */
const gap = (a: Point[], b: Point[]) =>
  Math.min(...a.map((p) => Math.min(...b.map((q) => distance(p, q)))));

/** The points at which an outline is higher than just before and just after: the tips of spines and nodes. */
const tops = (points: Point[]) =>
  points
    .filter((p, i) => distance(p, points.at(i - 1) as Point) > 1e-6)
    .filter(([, y], i, all) => {
      const [before, after] = [all.at(i - 1), all[(i + 1) % all.length]] as [Point, Point];
      return before[1] > y && after[1] > y;
    });

describe("Leafcutter ant", () => {
  describeSpinnerContract(LeafcutterAntSpinner, LEAFCUTTER_ANT_INFO, {
    spec: "079-leafcutter-ant",
    scientificName: "Atta cephalotes",
    behaviors: { "leaf-carry": 2, "leaf-rider": 4 },
    morphs: ["normal"],
    primary: "body",
    secondary: "leaf",
    paper: ["eye", "vein", "edge", "wing", "red"],
  });

  it("FR-001: it faces right, and the ground passes to the left below it", () => {
    const { pose } = scene();
    expect(pose.box(".rs-la-he", 0).x).toBeGreaterThan(pose.box(".rs-la-ga", 0).x + 30);
    const ground = dashesOf(pose, ".rs-la-gr");
    expect(ground.at(0.5)).toBeLessThan(ground.at(0));
  });

  it("FR-002, FR-009: six legs, all from the middle part, and two antennae with an elbow", () => {
    const { pose, outline, legs } = scene();
    expect(legs).toHaveLength(6);
    expect(legs.filter((leg) => leg.far)).toHaveLength(3);
    const gaster = pose.box(".rs-la-ga", 0).right;
    const middle = outline(".rs-la-th", "rest");
    // Without motion all six feet can be told apart
    const feet = legs.map((leg) => leg.toe("rest")[0]).sort((a, b) => a - b);
    for (const [i, x] of feet.entries()) if (i) expect(x - (feet[i - 1] ?? 0)).toBeGreaterThan(4);
    const heights = legs.map((leg) => leg.toe("rest")[1]);
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1.1);
    for (const { far, hip } of legs) {
      expect(hip(0)[0]).toBeGreaterThan(gaster + 5);
      if (!far) expect(isInside(hip("rest"), middle)).toBe(true);
    }
    const antennae = pose.all(".rs-la-an");
    expect(antennae).toHaveLength(2);
    for (const antenna of antennae) {
      const points = pose.strokes(antenna, 0)[0] as Point[];
      const elbow = Math.min(...points.map((p) => p[1]));
      expect(elbow).toBeLessThan(Math.min((points[0] as Point)[1], (points.at(-1) as Point)[1]));
    }
  });

  it("FR-003: a head taller than the middle part, three spines, and two nodes that join the gaster", () => {
    const { pose, outline } = scene();
    const middle = pose.box(".rs-la-th", "rest");
    expect(pose.box(".rs-la-he", "rest").height).toBeGreaterThan(middle.height);
    const peaks = tops(outline(".rs-la-th", "rest"));
    const spines = peaks.filter((p) => p[1] < middle.top + 2);
    const nodes = peaks.filter((p) => p[1] > middle.top + 5 && p[1] < middle.y);
    expect(spines).toHaveLength(3);
    expect(nodes).toHaveLength(2);
    for (const node of nodes) for (const spine of spines) expect(node[0]).toBeLessThan(spine[0]);
    expect(pose.box(".rs-la-ga", "rest").right).toBeGreaterThan(middle.left);
  });

  it("FR-004: the leaf is held by its lowest corner, leans back and is the largest shape", () => {
    const { pose, outline } = scene();
    const [leaf, jaws] = [outline(".rs-la-lf", "rest"), pose.box(".rs-la-jw", "rest")];
    const box = boxOf(leaf);
    const lowest = leaf.reduce((a, b) => (b[1] > a[1] ? b : a));
    expect(lowest[0]).toBeGreaterThan(jaws.left);
    expect(lowest[0]).toBeLessThan(jaws.right);
    expect(lowest[1]).toBeGreaterThan(jaws.top);
    expect(lowest[1]).toBeLessThan(jaws.bottom);
    expect(box.x).toBeLessThan(lowest[0] - 20);
    const [head, middle] = [pose.box(".rs-la-he", "rest"), pose.box(".rs-la-th", "rest")];
    expect(box.width * box.height).toBeGreaterThan(
      2 * (head.width * head.height + middle.width * middle.height),
    );
    const veins = pose.strokes(".rs-la-ve", "rest");
    expect(veins.length).toBeGreaterThan(3);
    for (const point of veins.flat()) expect(isInside(point, leaf)).toBe(true);
    expect(Number(pose.value(".rs-la-ve", "stroke-width", 0))).toBeGreaterThanOrEqual(1);
    // The bite: between the two corners at the back the edge runs further in
    const back = leaf.filter((p) => p[1] > 14 && p[1] < 36 && p[0] < 45);
    expect(Math.max(...back.map((p) => p[0]))).toBeGreaterThan(box.left + 8);
  });

  it("FR-005: fore and hind leg of one side step with the middle leg of the other", () => {
    const { legs } = scene();
    const names = (late: boolean) =>
      legs
        .filter((leg) => leg.late === late)
        .map((leg) => `${leg.far ? "far" : "near"} ${leg.name}`)
        .sort();
    expect(names(false)).toEqual(["far rs-la-m1", "near rs-la-f1", "near rs-la-h1"]);
    expect(names(true)).toEqual(["far rs-la-f1", "far rs-la-h1", "near rs-la-m1"]);
    for (const t of range(0, 1, 0.05)) {
      const lifted = legs.filter((leg) => leg.ankle(t)[1] < leg.ankle("rest")[1] - 0.05);
      expect(new Set(lifted.map((leg) => leg.late)).size).toBeLessThan(2);
    }
  });

  it("FR-005: a foot stands on the passing ground for more than half of its stride", () => {
    const { pose, legs } = scene();
    const ground = dashesOf(pose, ".rs-la-gr");
    for (const { late, toe, ankle } of legs) {
      const from = late ? 0.5 : 0;
      const to = from + 0.6;
      expectPlanted(toe, ground.at, { from, to, slack: 0.05, repeat: ground.repeat });
      expect(ankle(from + 0.82)[1]).toBeLessThan(ankle(from)[1] - 3);
    }
  });

  it("FR-005: no leg comes apart, and no thigh lies along waist or gaster", () => {
    const { outline, legs } = scene();
    for (const { far, shank, ankle, knee, hip, name, late } of legs) {
      // In the middle of its stance a leg is as it was drawn
      const drawn = late ? 0.81 : 0.31;
      const side = (t: Time) => {
        const [a, k, h] = [ankle(t), knee(t), hip(t)];
        return Math.sign((k[0] - a[0]) * (h[1] - a[1]) - (k[1] - a[1]) * (h[0] - a[0]));
      };
      for (const t of range(0, 1, 0.04)) {
        expect(distance(shank[0](t), ankle(t)), `${name} ankle`).toBeLessThan(0.01);
        expect(distance(shank[1](t), knee(t)), `${name} knee`).toBeLessThan(0.01);
        expect(distance(hip(t), hip(drawn)), `${name} hip at ${t}`).toBeLessThan(1.2);
        expect(side(t), `${name} at ${t}`).toBe(side("rest"));
        const [k, h] = [knee(t), hip(t)];
        expect(k[1] - h[1], `${name} thigh at ${t}`).toBeGreaterThan(2.5);
        if (far) continue;
        const waist = outline(".rs-la-th", t).filter((p) => p[0] < 38);
        const thigh = range(0, 1, 0.1).map((u): Point => [
          k[0] + (h[0] - k[0]) * u,
          k[1] + (h[1] - k[1]) * u,
        ]);
        expect(gap(thigh, [...waist, ...outline(".rs-la-ga", t)])).toBeGreaterThan(2);
      }
    }
  });

  it("FR-006: head and leaf rock, and the leaf stays clear of the back", () => {
    const { pose, outline } = scene();
    for (const part of [".rs-la-he", ".rs-la-lf"]) {
      const turns = range(0, 1.95, 0.05).map((t) => turnOf(pose.matrix(part, t)));
      expect(Math.max(...turns) - Math.min(...turns), part).toBeGreaterThan(2);
    }
    for (const t of range(0, 1.9, 0.1)) {
      const leaf = outline(".rs-la-lf", t);
      for (const part of [".rs-la-th", ".rs-la-ga"])
        expect(gap(leaf, outline(part, t)), `${part} at ${t}`).toBeGreaterThan(1);
    }
  });

  it("FR-007: a small rider stands on the rim, walks on it and back", () => {
    const { pose, outline } = scene("leaf-rider");
    const [rear, front] = [pose.box(".rs-la-rg", "rest"), pose.box(".rs-la-re .rs-la-bd", "rest")];
    const carrier = pose.box(".rs-la-he", "rest").right - pose.box(".rs-la-ga", "rest").left;
    expect(front.right - rear.left).toBeLessThan(carrier / 3);
    const groups = pose.all(".rs-la-pt");
    expect(groups).toHaveLength(2);
    const feet = (t: Time) =>
      groups.flatMap((g) => pose.strokes(g, t).map((leg) => leg.at(-1) as Point));
    for (const t of ["rest", ...range(0, 3.9, 0.1)] as Time[])
      expect(
        Math.max(...feet(t).map((f) => gap(outline(".rs-la-lf", t), [f]))),
        `feet at ${t}`,
      ).toBeLessThan(t === "rest" ? 1.6 : 2.2);
    const along = (t: number) => pose.own(".rs-la-wk", t)[1];
    expect(along(1.2)).toBeGreaterThan(along(0) + 0.1);
    expect(along(3.99)).toBeCloseTo(along(0), 2);
    // Two groups of legs swing against each other on the way, and stand still while it is reared up
    const swing = (t: number) =>
      groups.map((g) => Math.round(turnOf(pose.matrix(g, t, ".rs-la-wk")) + 360) % 180);
    const steps = [0.32, 0.48, 0.64, 0.8, 0.96].map(swing);
    for (const [i, [a = 0, b = 0]] of steps.entries()) {
      expect(a + b).toBe(180);
      if (i) expect(a > 90).toBe((steps[i - 1]?.[0] ?? 0) < 90);
    }
    for (const t of range(1.2, 2.6, 0.1)) expect(swing(t)).toEqual([0, 0]);
  });

  it("FR-007: it rears up with its forelegs while the fly is close, on its other legs", () => {
    const { pose } = scene("leaf-rider");
    const fore = (t: Time) => pose.box(".rs-la-fo", t);
    const turn = (t: number) => pose.own(".rs-la-re", t)[1];
    const reared = range(0, 3.95, 0.05).filter((t) => turn(t) < -0.4);
    const [first = 9, last = 0] = [reared[0], reared.at(-1)];
    expect(fore(first).bottom).toBeLessThan(fore(1.1).bottom - 3);
    for (const group of pose.all(".rs-la-pt")) expect(group.closest(".rs-la-re")).toBeNull();
    const height = (t: number) => pose.box(".rs-la-fl", t).y;
    const lowest = range(0, 3.95, 0.05).reduce((a, b) => (height(b) > height(a) ? b : a));
    expect(first - lowest).toBeGreaterThan(-0.05);
    expect(first - lowest).toBeLessThan(0.3);
    // The fly has left before the rider comes down
    expect(height(last)).toBeLessThan(height(lowest) - 8);
  });

  it("FR-007: a fly with red eyes and two beating wings touches neither the ants nor the leaf", () => {
    const { pose, outline } = scene("leaf-rider");
    const [red = 0, ...others] = channels(
      pose.value(pose.all(".rs-la-rd")[0] as Element, "fill", 0) ?? "",
    );
    expect(red).toBeGreaterThan(Math.max(...others) * 3);
    const wings = pose.all(".rs-la-wi");
    expect(wings).toHaveLength(2);
    for (const wing of wings)
      expect(turnOf(pose.own(wing, 0)) - turnOf(pose.own(wing, 0.1))).toBeGreaterThan(40);
    for (const t of range(0, 3.9, 0.1)) {
      const fly = outline(".rs-la-fl", t);
      for (const part of [".rs-la-re", ".rs-la-lf", ".rs-la-he"])
        expect(gap(fly, outline(part, t)), `${part} at ${t}`).toBeGreaterThan(1);
    }
  });

  it("FR-009: no rider and no fly while it carries the leaf alone", () => {
    for (const [behavior, seen] of [
      ["leaf-carry", 0],
      ["leaf-rider", 1],
    ] as const) {
      const { pose } = scene(behavior);
      for (const part of [".rs-la-wk", ".rs-la-fl"]) {
        expect(pose.opacity(part, "rest")).toBe(seen);
        expect(pose.opacity(part, 1)).toBe(seen);
      }
    }
  });

  it("FR-008: a reddish brown body, a green leaf, and darker jaws and far legs", () => {
    const { pose, legs } = scene();
    const fill = (part: string) => pose.value(part, "fill", 0) ?? "";
    const [red, green, blue] = channels(fill(".rs-la-he"));
    expect(red).toBeGreaterThan(green * 1.5);
    expect(green).toBeGreaterThan(blue);
    for (const part of [".rs-la-ga", ".rs-la-th"]) expect(fill(part)).toBe(fill(".rs-la-he"));
    const [r, g, b] = channels(fill(".rs-la-lf"));
    expect(g).toBeGreaterThan(Math.max(r, b) * 1.3);
    const body = lightness(fill(".rs-la-he"));
    expect(lightness(fill(".rs-la-jw"))).toBeLessThan(body - 60);
    const shade = (side: boolean) =>
      lightness(
        pose.value(legs.find((leg) => leg.far === side)?.thigh as Element, "stroke", 0) ?? "",
      );
    expect(shade(false)).toBeLessThan(body - 30);
    expect(shade(true)).toBeLessThan(shade(false) - 30);
  });

  it("FR-010: a line in the color of the page parts head and near antenna from the leaf", () => {
    const { pose } = scene();
    const [leaf, head] = [".rs-la-lf", ".rs-la-he"].map((part) => pose.all(part)[0] as Element);
    const edges = pose.all(".rs-la-ed");
    expect(edges).toHaveLength(2);
    for (const edge of edges) {
      expect(isOver(edge, leaf as Element) && isOver(head as Element, edge)).toBe(true);
      expect(Number(pose.value(edge, "stroke-width", 0))).toBeGreaterThan(3);
    }
    const [from, to] = pose.strokes(".rs-la-ed.rs-la-a", 0.3)[0] as [Point, Point];
    const [base, elbow] = pose.strokes(pose.all(".rs-la-an").at(-1) as Element, 0.3)[0] as Point[];
    expect(distance(from, base as Point)).toBeLessThan(0.01);
    expect(distance(from, to) + distance(to, elbow as Point)).toBeCloseTo(
      distance(from, elbow as Point),
      1,
    );
  });

  it("SC-001: nothing jumps at the seam, and nothing but the ground leaves the frame", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = scene(behavior);
      expectSeamless(pose);
      expectInFrame(pose, SECONDS[behavior], { except: ".rs-la-gr" });
    }
  });
});
