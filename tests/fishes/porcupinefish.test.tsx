import { describe, expect, it } from "vitest";
import { PORCUPINEFISH_INFO, PorcupinefishSpinner } from "../../src/fishes/porcupinefish";
import { describeSpinnerContract } from "../contract";
import { channels, channelSum, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  boxOf,
  dashesOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  poseOf,
  range,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(PorcupinefishSpinner);
const inflate = () => poseOf(setup({ behavior: "inflate" }).frame);
const swim = () => poseOf(setup({ behavior: "swim" }).frame);

const SKIN = "circle.rs-pp-body";
const size = (pose: Pose, time: Time): Box => pose.box(SKIN, time);
/** How far a point is from the middle of the skin; 1 is on its outline. */
function reach(pose: Pose, [px, py]: Point, time: Time): number {
  const { x, y, width, height } = size(pose, time);
  return Math.hypot((px - x) / (width / 2), (py - y) / (height / 2));
}
/** Points along straight edges. */
const alongEdges = (line: Point[]): Point[] =>
  line.slice(1).flatMap(([x, y], i) => {
    const [u, v] = line[i] as Point;
    return range(0, 1, 0.1).map((s): Point => [u + (x - u) * s, v + (y - v) * s]);
  });

/** The angle between a spine and the direction straight out of the skin at its root, in degrees. */
function lean(pose: Pose, spine: Element, time: Time): number {
  const [root, tip] = [pose.point(spine, [0, 0], time), pose.point(spine, [0, -8], time)];
  const { x, y, width, height } = size(pose, time);
  const out = [(root[0] - x) / (width / 2) ** 2, (root[1] - y) / (height / 2) ** 2] as const;
  const way = [tip[0] - root[0], tip[1] - root[1]] as const;
  const cos = (out[0] * way[0] + out[1] * way[1]) / (Math.hypot(...out) * Math.hypot(...way));
  return (Math.acos(Math.min(1, cos)) * 180) / Math.PI;
}

describe("Long-spine porcupinefish", () => {
  describeSpinnerContract(PorcupinefishSpinner, PORCUPINEFISH_INFO, {
    spec: "089-porcupinefish",
    scientificName: "Diodon holocanthus",
    behaviors: { inflate: 6, swim: 4 },
    morphs: ["normal"],
    primary: "body",
    secondary: "blotch",
    paper: ["beak", "blotch", "iris", "mouth", "ray"],
    leavesFrame: ".rs-pp-ground", // the bottom runs on
  });

  it("FR-001: it faces right, and covers more than half of the width, slender or round", () => {
    const pose = inflate();
    for (const t of [0, 3.6]) {
      const [tail, mouth] = [pose.box(".rs-pp-caudal", t), pose.box(".rs-pp-jaw", t)];
      expect(mouth.left).toBeGreaterThan(size(pose, t).x);
      expect(tail.right).toBeLessThan(size(pose, t).x);
      expect(mouth.right - tail.left).toBeGreaterThan(50);
    }
  });

  it("FR-002: one dorsal and one anal fin far back, a tail fin, the pectoral fin behind the eye, no more", () => {
    const pose = swim();
    expect(pose.all(".rs-pp-fin")).toHaveLength(4);
    const [dorsal, anal, tail, pectoral, eye] = [
      ".rs-pp-dorsal",
      ".rs-pp-anal",
      ".rs-pp-caudal",
      ".rs-pp-pec",
      ".rs-pp-iris",
    ].map((part) => pose.box(part, "rest")) as [Box, Box, Box, Box, Box];
    const skin = size(pose, "rest");
    expect(dorsal.top).toBeLessThan(skin.top);
    expect(anal.bottom).toBeGreaterThan(skin.bottom);
    for (const fin of [dorsal, anal]) expect(fin.right).toBeLessThan(skin.x);
    expect(tail.x).toBeLessThan(Math.min(dorsal.x, anal.x));
    expect(pectoral.x).toBeLessThan(eye.left);
    expect(pectoral.x).toBeGreaterThan(skin.x - 5);
  });

  it("FR-003: a large eye on one dark bar, as wide above it as below, and one white beak in the mouth", () => {
    const pose = inflate();
    const eye = pose.box(".rs-pp-iris", "rest");
    const bar = pose.strokes(".rs-pp-head .rs-pp-blotch", "rest").flatMap(alongEdges);
    const above = boxOf(bar.filter(([, y]) => y < eye.top));
    const below = boxOf(bar.filter(([, y]) => y > eye.bottom));
    for (const part of [above, below]) {
      expect(part.height).toBeGreaterThan(2.5);
      expect(Math.abs(part.x - eye.x)).toBeLessThan(2);
    }
    expect(above.width / below.width).toBeCloseTo(1, 0);
    // A tenth of the length without the tail fin in the fish; drawn larger
    expect(eye.width / size(pose, "rest").width).toBeGreaterThan(0.15);
    expect(pose.all(".rs-pp-jaw .rs-pp-beak")).toHaveLength(1);
    expect(channelSum(paintOf(pose, ".rs-pp-jaw .rs-pp-beak"))).toBeGreaterThan(720);
    for (const part of pose.all(
      ".rs-pp-iris, .rs-pp-pupil, .rs-pp-beak, .rs-pp-blotch, .rs-pp-dot",
    ))
      expect(pose.opacity(part, "rest"), part.getAttribute("class") as string).toBe(1);
  });

  it("FR-004: tan with a pale belly, dark markings and small dots on the body, yellowish fins without any", () => {
    const pose = inflate();
    const [body, belly, blotch, fin] = [
      SKIN,
      ".rs-pp-skin .rs-pp-belly",
      ".rs-pp-skin .rs-pp-blotch",
      ".rs-pp-fin",
    ].map((part) => paintOf(pose, part)) as [string, string, string, string];
    const skin = size(pose, "rest");
    expect(channelSum(belly)).toBeGreaterThan(channelSum(body) + 100);
    expect(pose.box(".rs-pp-skin .rs-pp-belly", "rest").y).toBeGreaterThan(skin.y + 10);
    expect(contrast(blotch, body)).toBeGreaterThan(3);
    const [red, green, blue] = channels(fin);
    expect(Math.min(red, green)).toBeGreaterThan(blue + 60);
    expect(chroma(fin)).toBeGreaterThan(100);
    expect(paintOf(pose, ".rs-pp-dot", "stroke")).toBe(blotch);
    expect(pose.strokes(".rs-pp-dot", 0).length).toBeGreaterThanOrEqual(5);
    // None on a fin, and none on the outline, which it would cut in mono
    for (const mark of pose.all(".rs-pp-dot, .rs-pp-blotch")) {
      if (mark.closest(".rs-pp-head")) continue;
      for (const point of pose.strokes(mark, "rest").flat())
        expect(reach(pose, point, "rest")).toBeLessThan(0.95);
    }
  });

  it("FR-004: a bar on the back of the head, a blotch above the pectoral and one at the dorsal fin", () => {
    for (const pose of [inflate(), swim()]) {
      const marks = pose.strokes(".rs-pp-skin .rs-pp-blotch", "rest");
      expect(marks).toHaveLength(3);
      const [nape, flank] = marks.map(boxOf) as [Box, Box];
      const eyeBar = pose.box(".rs-pp-head .rs-pp-blotch", "rest");
      expect(nape.right).toBeLessThan(eyeBar.left);
      expect(eyeBar.left - nape.right).toBeLessThan(9);
      expect(nape.top - size(pose, "rest").top).toBeLessThan(4);
      const pectoral = pose.box(".rs-pp-pec", "rest");
      expect(flank.bottom).toBeLessThan(pectoral.y);
      expect(flank.x).toBeGreaterThan(pectoral.left);
      expect(flank.x).toBeLessThan(pectoral.right);
      // Where the fin comes out of the skin
      const root = pose
        .strokes(".rs-pp-dorsal .rs-pp-fin", "rest")
        .flat()
        .filter((point) => Math.abs(reach(pose, point, "rest") - 1) < 0.1);
      const gaps = (marks[2] as Point[]).flatMap((a) => root.map((b) => distance(a, b)));
      expect(Math.min(...gaps)).toBeLessThan(4);
    }
  });

  it("FR-005: slender at first, twice as long as high, then a ball a little shorter and twice as high", () => {
    const pose = inflate();
    const [flat, ball] = [size(pose, 0), size(pose, 3.24)];
    expect(flat.width / flat.height).toBeGreaterThan(1.9);
    expect(ball.width / ball.height).toBeCloseTo(1, 1);
    expect(ball.height / flat.height).toBeGreaterThan(1.8);
    expect(ball.width / flat.width).toBeCloseTo(0.9, 1);
    // Slender again at the end
    expect(size(pose, 5.6).height).toBeCloseTo(flat.height, 0);
  });

  it("FR-006: it grows gulp by gulp: the mouth opens and shuts six times before the ball is full", () => {
    const pose = inflate();
    const jaw = (t: number) => turnOf(pose.own(".rs-pp-jaw", t));
    const times = moments(6, 0.03).filter((t) => t < 3.3);
    const opened = times.filter(
      (t) => jaw(t) > 20 && jaw(t) >= jaw(t - 0.03) && jaw(t) > jaw(t + 0.03),
    );
    expect(opened).toHaveLength(6);
    const heights = opened.map((t) => size(pose, t).height);
    for (const [i, reached] of heights.slice(1).entries())
      expect(reached, `gulp ${i + 2}`).toBeGreaterThan((heights[i] as number) + 2.5);
    // After a gulp it gives way a little
    for (const [i, t] of opened.slice(1).entries())
      expect(size(pose, t - 0.18).height).toBeGreaterThan(heights[i + 1] as number);
  });

  it("FR-007: every spine lies back along the skin, and stands straight out of the ball", () => {
    const pose = inflate();
    for (const group of [".rs-pp-spine", ".rs-pp-quill", ".rs-pp-under"])
      expect(pose.all(`${group} .rs-pp-stand`).length).toBeGreaterThanOrEqual(3);
    const all = pose.all(".rs-pp-stand");
    for (const spine of all) {
      expect(lean(pose, spine, 0)).toBeGreaterThan(45);
      expect(lean(pose, spine, 3.24)).toBeLessThan(3);
      // Toward the tail, not toward the head
      expect(pose.point(spine, [0, -8], 0)[0]).toBeLessThan(pose.point(spine, [0, 0], 0)[0] + 0.5);
      expect(pose.inherited(spine, "fill", 0)).toMatch(/^#/);
      expect(pose.opacity(spine, 0)).toBe(1);
    }
    const upright = range(0.9, 3.2, 0.1).map((t) => lean(pose, all[4] as Element, t));
    for (const [i, angle] of upright.slice(1).entries())
      expect(angle).toBeLessThan((upright[i] as number) + 1);
  });

  it("FR-007: no spine is painted over the face or a fin", () => {
    const pose = inflate();
    const face = pose.all(".rs-pp-head .rs-pp-body, .rs-pp-pec .rs-pp-fin");
    for (const spine of pose.all(".rs-pp-stand"))
      for (const cover of face) expect(isOver(cover, spine)).toBe(true);
    for (const spine of pose.all(".rs-pp-spine .rs-pp-stand"))
      for (const cover of pose.all(`${SKIN}, .rs-pp-fin`)) expect(isOver(cover, spine)).toBe(true);
    // Those on the skin end within it, and so do not reach the fins at its edge
    for (const spine of pose.all(".rs-pp-quill .rs-pp-stand, .rs-pp-under .rs-pp-stand"))
      for (const t of range(0.8, 3.3, 0.5))
        for (const point of pose.strokes(spine, t).flat())
          expect(reach(pose, point, t)).toBeLessThan(1);
  });

  it("FR-008: water goes into the mouth at each gulp, and out of the open mouth while it shrinks", () => {
    const pose = inflate();
    const flow = (part: string, t: number) =>
      Number.parseFloat(pose.value(part, "stroke-dashoffset", t) ?? "0");
    const jaw = (t: number) => turnOf(pose.own(".rs-pp-jaw", t));
    for (const t of moments(6, 0.06)) {
      const [into, out] = [pose.opacity(".rs-pp-in", t), pose.opacity(".rs-pp-out", t)];
      expect(Math.min(into, out), `at ${t}`).toBe(0);
      if (jaw(t) > 17) expect(t < 3.3 ? into : out, `open at ${t}`).toBeGreaterThan(0.5);
      if (jaw(t) < 0.5) expect(into + out, `shut at ${t}`).toBeLessThan(0.2);
    }
    // Dashes run from the start of a line to its end while the offset falls
    for (const [part, from, to] of [
      [".rs-pp-in", 0.84, 2.94],
      [".rs-pp-out", 4.6, 4.9],
    ] as const) {
      expect(flow(part, to)).toBeLessThan(flow(part, from));
      const mouth = pose.box(".rs-pp-lip", from);
      for (const line of pose.strokes(part, from)) {
        const ends = [line[0], line.at(-1)] as [Point, Point];
        const [near, far] = part === ".rs-pp-in" ? [ends[1], ends[0]] : ends;
        expect(far[0]).toBeGreaterThan(near[0] + 4);
        expect(near[0] - mouth.right).toBeGreaterThan(0);
        expect(near[0] - mouth.right).toBeLessThan(5);
        expect(Math.abs(near[1] - mouth.y)).toBeLessThan(6);
      }
    }
    expect(jaw(4.7)).toBeGreaterThan(10);
    expect(size(pose, 4.9).height).toBeLessThan(size(pose, 4.5).height - 5);
  });

  it("FR-005: head and fins keep their size and stay joined to the skin", () => {
    for (const pose of [inflate(), swim()]) {
      for (const t of ["rest", ...moments(6, 0.125)] as Time[]) {
        for (const part of [".rs-pp-head", ".rs-pp-up", ".rs-pp-down", ".rs-pp-rear"]) {
          const [a, b, c, d] = pose.own(part, t);
          expect(a * d - b * c, `${part} at ${t}`).toBeCloseTo(1, 1);
        }
        const inside = (part: string, point: Point) => reach(pose, pose.point(part, point, t), t);
        expect(inside(".rs-pp-head", [8, 4]), `head at ${t}`).toBeLessThan(0.7);
        expect(inside(".rs-pp-rear", [-20, 3]), `tail at ${t}`).toBeLessThan(0.95);
        for (const part of [".rs-pp-dorsal", ".rs-pp-anal", ".rs-pp-pec", ".rs-pp-caudal"]) {
          const fin = pose.all(`${part} .rs-pp-fin`)[0] as Element;
          const outline = strokesOf(fin)[0] as Point[];
          // The root, from where the outline begins to where it closes, does not slide when the fin flutters
          for (const root of [outline[0], outline.at(-2)] as [Point, Point]) {
            const at = pose.point(fin, root, t);
            const still = pose.point(fin.parentElement?.parentElement as Element, root, t);
            expect(distance(at, still), `${part} at ${t}`).toBeLessThan(1);
            // The tail fin stands on its stalk
            if (part !== ".rs-pp-caudal")
              expect(reach(pose, at, t), `${part} at ${t}`).toBeLessThan(1.05);
          }
        }
      }
    }
  });

  it("FR-009: it swims slender, its spines flat, over a bottom that passes to the left", () => {
    const pose = swim();
    for (const t of ["rest", ...moments(4, 0.5)] as Time[]) {
      const skin = size(pose, t);
      expect(skin.width / skin.height, `at ${t}`).toBeGreaterThan(1.8);
      for (const spine of pose.all(".rs-pp-stand"))
        expect(turnOf(pose.own(spine, t))).toBeLessThan(-60);
      expect(pose.box(".rs-pp-ground", t).top).toBeGreaterThan(skin.bottom + 8);
    }
    const ground = dashesOf(pose, ".rs-pp-ground");
    expect(ground.at(0.5)).toBeLessThan(ground.at(0));
    for (const skin of pose.all(".rs-pp-skin")) expect(pose.motion(skin)).toBeUndefined();
    expect(inflate().value(".rs-pp-ground", "display", 0)).toBe("none");
  });

  it("FR-009: pectoral, dorsal and anal fin flutter twice as fast as the tail fin, all the time", () => {
    for (const pose of [inflate(), swim()]) {
      const seconds = (part: string) => pose.motion(part)?.seconds as number;
      for (const part of [".rs-pp-pec", ".rs-pp-dorsal", ".rs-pp-anal"]) {
        expect(seconds(part) * 2).toBeCloseTo(seconds(".rs-pp-caudal"));
        expect(pose.own(part, 0)).not.toEqual(pose.own(part, 0.25));
      }
    }
  });

  it("FR-010: at rest, inflate is the ball with its spines out", () => {
    const pose = inflate();
    const ball = size(pose, "rest");
    expect(ball.width / ball.height).toBeCloseTo(1, 2);
    for (const spine of pose.all(".rs-pp-stand")) expect(lean(pose, spine, "rest")).toBeLessThan(3);
  });

  it("FR-011: in mono a paper edge parts the pectoral fin from the body, and no spine cuts into a marking", () => {
    const pose = poseOf(setup({ variant: "mono" }).frame);
    const fin = ".rs-pp-pec .rs-pp-fin";
    expect(pose.value(fin, "fill", 0)).toBe(pose.value(SKIN, "fill", 0));
    expect(pose.value(fin, "stroke", 0)).not.toBe(pose.value(fin, "fill", 0));
    expect(Number.parseFloat(pose.value(fin, "stroke-width", 0) as string)).toBeGreaterThan(1);
    const drawn = (selector: string, t: number) =>
      pose.all(selector).flatMap((part) => pose.strokes(part, t).map(alongEdges));
    for (const t of range(0.6, 3.6, 0.2)) {
      const spines = drawn(".rs-pp-quill .rs-pp-stand", t).flat();
      const blotches = pose.strokes(".rs-pp-skin .rs-pp-blotch", t);
      const bitten = spines.filter((point) => blotches.some((blotch) => isInside(point, blotch)));
      expect(bitten, `at ${t}`).toHaveLength(0);
      const dots = drawn(".rs-pp-dot", t).flat();
      const gaps = spines.flatMap((point) => dots.map((dot) => distance(point, dot)));
      // Half the width of a dot
      expect(Math.min(...gaps), `at ${t}`).toBeGreaterThan(1.1);
    }
  });

  it("FR-011: in mono the bar of the eye ends inside the outline of the head", () => {
    const pose = poseOf(setup({ variant: "mono" }).frame);
    const bar = pose.strokes(".rs-pp-head .rs-pp-blotch", "rest").flat();
    const [upper, lower] = [
      ".rs-pp-head .rs-pp-body",
      ".rs-pp-head g + .rs-pp-body + .rs-pp-belly",
    ].map((part) => pose.strokes(part, "rest")[0]) as [Point[], Point[]];
    for (const point of bar)
      expect(isInside(point, upper, 1) || isInside(point, lower, 1), `${point}`).toBe(true);
  });
});
