import { describe, expect, it } from "vitest";
import {
  SEAHORSE_INFO,
  type SeahorseBehavior,
  type SeahorseMorph,
  SeahorseSpinner,
} from "../../src/fishes/seahorse";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  distance,
  expectInFrame,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  range,
  turnOf,
} from "../pose";

// The requirements in specs/065-seahorse/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(SeahorseSpinner);
const BEHAVIORS = ["hold", "snick"] as const satisfies readonly SeahorseBehavior[];
const scene = (behavior: SeahorseBehavior, morph: SeahorseMorph = "yellow") =>
  poseOf(setup({ behavior, morph }).frame);
const TIMES = moments(4);

const HEAD = ".rs-sh-h > .rs-sh-body";
const TRUNK = ".rs-sh-k > .rs-sh-body";
const TAIL = [".rs-sh-t1 > .rs-sh-body", ".rs-sh-t2 > .rs-sh-body", ".rs-sh-t3 > .rs-sh-body"];
const COIL = ".rs-sh-sway > .rs-sh-body";
/** The coil under the blade, the blade, and the coil over it, in the order they are painted. */
const crossing = (pose: Pose) =>
  pose.all(`${COIL},.rs-sh-plant`) as [behind: Element, blade: Element, front: Element];
const PREY = ".rs-sh-prey";

const across = (values: number[]) => Math.max(...values) - Math.min(...values);
/** The front end of the line of the mouth. */
const mouth = (pose: Pose, time: Time) =>
  pose.strokes(".rs-sh-h > .rs-sh-ring", time)[1]?.[0] as Point;
const headTurn = (pose: Pose, time: Time) => turnOf(pose.matrix(HEAD, time));
const lines = (pose: Pose, part: string) =>
  pose.all(part).flatMap((path) => pose.strokes(path, "rest")) as [Point, Point][];
const lengths = (pose: Pose, part: string) => lines(pose, part).map(([a, b]) => distance(a, b));
const outline = (pose: Pose, part: Element | string, time: Time) =>
  pose.strokes(part, time)[0] as Point[];

describe("Common seahorse", () => {
  describeSpinnerContract(SeahorseSpinner, SEAHORSE_INFO, {
    spec: "065-seahorse",
    scientificName: "Hippocampus kuda",
    behaviors: { hold: 4, snick: 4 },
    morphs: ["yellow", "dark", "spotted"],
    primary: "body",
    secondary: "ring",
    paper: ["ring", "ear", "seam", "eye", "glint"],
    paperOf: { spotted: ["ring", "spot", "ear", "seam", "eye", "glint"] },
  });

  it("FR-001: it stands upright, faces right, and everything stays in the frame", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      expect(mouth(pose, "rest")[0]).toBeGreaterThan(pose.box(TRUNK, "rest").right + 20);
      expect(pose.box(HEAD, "rest").bottom).toBeLessThan(pose.box(TRUNK, "rest").y);
      expect(pose.box(TRUNK, "rest").bottom).toBeLessThan(pose.box(TAIL[2] as string, "rest").y);
      expectInFrame(pose, 4);
    }
  });

  it("FR-002: the head is at about a right angle to the body, with a thick snout and a low coronet", () => {
    const pose = scene("hold");
    const [head, trunk] = [pose.box(HEAD, "rest"), pose.box(TRUNK, "rest")];
    const eye = pose.box(".rs-sh-eye", "rest");
    expect(head.width).toBeGreaterThan(head.height * 1.3);
    expect(trunk.height).toBeGreaterThan(trunk.width * 1.3);
    // The snout begins at the front of the eye; it is less than half of the head, and thick
    const snout = head.right - eye.right;
    expect(snout / head.width).toBeGreaterThan(0.35);
    expect(snout / head.width).toBeLessThan(0.5);
    const middle = outline(pose, HEAD, "rest").filter(
      ([x]) => x > eye.right + snout * 0.4 && x < head.right - snout * 0.2,
    );
    expect(across(middle.map(([, y]) => y))).toBeGreaterThan(5);
    // The coronet: at the back, lower than a quarter of the head
    const top = outline(pose, HEAD, "rest").find(([, y]) => y < head.top + 0.1);
    expect(top?.[0]).toBeLessThan(eye.left - 6);
    expect(eye.top - head.top).toBeLessThan(head.height / 2.5);
  });

  it("FR-003: one dorsal fin low on the back, a small pectoral fin behind the gill cover", () => {
    const pose = scene("hold");
    const [fin, trunk] = [pose.box(".rs-sh-fin", "rest"), pose.box(TRUNK, "rest")];
    expect(pose.all(".rs-sh-fin")).toHaveLength(1);
    expect(fin.right).toBeLessThan(trunk.x);
    expect(trunk.left - fin.left).toBeGreaterThan(6);
    expect(trunk.left - fin.left).toBeLessThan(trunk.width / 2);
    // From above the last ring of the trunk to the first one of the tail
    expect(fin.y).toBeGreaterThan(trunk.top + trunk.height * 0.7);
    expect(fin.top).toBeLessThan(pose.box(".rs-sh-k > .rs-sh-groove", "rest").bottom - 5);
    expect(fin.bottom).toBeGreaterThan(pose.box(TAIL[0] as string, "rest").top + 3);
    const pectoral = pose.box(".rs-sh-ear", "rest");
    const gill = pose.strokes(".rs-sh-h > .rs-sh-ring", "rest")[0] as Point[];
    expect(pectoral.x).toBeLessThan(Math.min(...gill.map(([x]) => x)));
    expect(pectoral.width).toBeLessThan(trunk.width / 2);
  });

  it("FR-004: a deep trunk with rings, and a long ringed tail that thins and bends to the belly side", () => {
    const pose = scene("hold");
    const trunk = pose.box(TRUNK, "rest");
    const rings = lines(pose, ".rs-sh-k > .rs-sh-ring,.rs-sh-k > .rs-sh-groove");
    expect(rings.length).toBeGreaterThanOrEqual(6);
    const tail = ["t1", "t2", "t3", "sway"].map((piece) => `.rs-sh-${piece} > .rs-sh-ring`);
    for (const part of tail) expect(lines(pose, part).length).toBeGreaterThan(1);
    // Down, then to the right, the side of the belly and the snout
    for (const part of pose.all(COIL))
      expect(pose.box(part, "rest").x).toBeGreaterThan(trunk.right - 5);
    // The marks across the tail, shorter than the trunk is wide, get shorter towards its tip
    expect(Math.max(...lengths(pose, tail[0] as string))).toBeLessThan(trunk.width / 2);
    expect(Math.min(...lengths(pose, tail[0] as string))).toBeGreaterThan(5.5);
    expect(Math.max(...lengths(pose, tail[3] as string))).toBeLessThan(4.5);
  });

  it("FR-005: the tail passes behind the blade and then in front of it, and never slips", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      const [behind, blade, front] = crossing(pose);
      expect(blade.getAttribute("class")).toBe("rs-sh-plant");
      for (const t of TIMES)
        for (const part of [behind, front])
          expect(pose.matrix(part, t)).toEqual(pose.matrix(blade, t));
    }
  });

  it("FR-006: the body rises and sinks once in a cycle, and no joint opens", () => {
    const pose = scene("hold");
    const heights = TIMES.map((t) => pose.box(TRUNK, t).top);
    expect(across(heights)).toBeGreaterThan(3);
    expect(across(heights)).toBeLessThan(12);
    const steps = heights.map((y, i) => y > (heights.at(i - 1) as number));
    expect(steps.filter((down, i) => down !== steps.at(i - 1))).toHaveLength(2);
    // Each piece begins with a round end inside the piece before it
    for (const behavior of BEHAVIORS) {
      const moving = scene(behavior);
      const chain = [moving.all(COIL)[0] as Element, ...[...TAIL].reverse(), TRUNK, HEAD];
      for (const t of moments(4, 0.2)) {
        const outlines = chain.map((part) => outline(moving, part, t));
        outlines.slice(1).forEach((line, i) => {
          const before = outlines[i] as Point[];
          expect(line.filter((p) => isInside(p, before)).length).toBeGreaterThan(3);
        });
      }
    }
  });

  it("FR-007: the fins flutter twice a second, and a wave runs down the dorsal fin", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      const rays = pose.all(".rs-sh-ray");
      const times = range(0, 0.49, 0.01);
      const peaks = rays.map((ray) => {
        const turns = times.map((t) => turnOf(pose.own(ray, t)));
        expect(across(turns)).toBeGreaterThan(8);
        return times[turns.indexOf(Math.max(...turns))] as number;
      });
      // From the first ray to the last each one follows the one above it
      peaks.slice(1).forEach((peak, i) => {
        const late = (peak - (peaks[i] as number) + 0.5) % 0.5;
        expect(late).toBeGreaterThan(0.02);
        expect(late).toBeLessThan(0.25);
      });
      expect(across(times.map((t) => turnOf(pose.own(".rs-sh-paddle", t))))).toBeGreaterThan(8);
      for (const part of [...rays, ".rs-sh-paddle"])
        expect(pose.motion(part)?.seconds).toBeLessThanOrEqual(0.5);
    }
  });

  it("FR-008: snick: it bends its head down slowly, keeps still, and flicks it up to the prey", () => {
    const pose = scene("snick");
    const lowest = headTurn(pose, 2);
    expect(lowest - headTurn(pose, 0)).toBeGreaterThan(10);
    expect(Math.abs(lowest - headTurn(pose, 1.6))).toBeLessThan(3);
    // Up within a sixth of a second, and back in more than a second
    const fine = range(0, 3.99, 0.01);
    const highest = Math.min(...fine.map((t) => headTurn(pose, t)));
    expect(lowest - highest).toBeGreaterThan(25);
    const down = Math.max(...fine.filter((t) => headTurn(pose, t) > lowest - 2));
    const up = fine.find((t) => t > down && headTurn(pose, t) < highest + 2) as number;
    expect(up - down).toBeLessThan(1 / 6);
    const back = fine.find((t) => t > up && headTurn(pose, t) > headTurn(pose, 0) - 1) as number;
    expect(back - up).toBeGreaterThan(1);
    // The prey is out of reach until then, goes in at the mouth, behind its edge, and is gone
    const reach = (t: number) => distance(mouth(pose, t), pose.point(PREY, [0, 0], t));
    const last = Math.max(...fine.filter((t) => pose.opacity(PREY, t) > 0.5));
    expect(last).toBeGreaterThan(2.1);
    expect(last).toBeLessThan(2.24);
    expect(reach(2)).toBeGreaterThan(18);
    expect(reach(last)).toBeLessThan(5);
    expect(isOver(pose.all(HEAD)[0] as Element, pose.all(PREY)[0] as Element)).toBe(true);
    for (const point of pose.strokes(`${PREY} > path:not([class])`, last).flat())
      expect(isInside(point, outline(pose, HEAD, last))).toBe(true);
  });

  it("FR-008: hold has no prey", () => {
    const pose = scene("hold");
    for (const t of TIMES) expect(pose.opacity(PREY, t)).toBe(0);
  });

  it("FR-009: yellow, dark, and cream with large dark spots", () => {
    const paint = (morph: SeahorseMorph, part: string, property = "fill") =>
      scene("hold", morph).value(part, property, "rest") ?? "";
    const [r, g, b] = channels(paint("yellow", TRUNK));
    expect(r).toBeGreaterThan(g);
    expect(g).toBeGreaterThan(b * 2);
    expect(lightness(paint("dark", TRUNK))).toBeLessThan(300);
    for (const page of ["#ffffff", "#0d1117"])
      expect(contrast(paint("dark", TRUNK), page)).toBeGreaterThan(2.2);
    expect(lightness(paint("spotted", TRUNK))).toBeGreaterThan(550);
    const SPOTS = ".rs-sh-k > .rs-sh-spot";
    expect(contrast(paint("spotted", SPOTS, "stroke"), paint("spotted", TRUNK))).toBeGreaterThan(4);
    expect(scene("hold", "spotted").strokes(SPOTS, "rest").length).toBeGreaterThan(5);
    expect(Number(paint("spotted", SPOTS, "stroke-width"))).toBeGreaterThan(3);
    for (const morph of ["yellow", "dark"] as const)
      expect(paint(morph, SPOTS, "stroke")).toBe("transparent");
  });

  it("FR-010: a line parts the dorsal fin from the back, and the tail from the blade on both sides", () => {
    const pose = scene("hold");
    const gap = (p: Point, part: Element | string) =>
      Math.min(...outline(pose, part, "rest").map((q) => distance(p, q)));
    const root = pose.strokes(".rs-sh-k > .rs-sh-seam", "rest").flat();
    for (const p of root) expect(gap(p, TRUNK)).toBeLessThan(2);
    expect(across(root.map(([, y]) => y))).toBeGreaterThan(12);
    const middle = ([[ax, ay], [bx, by]]: [Point, Point]): Point => [(ax + bx) / 2, (ay + by) / 2];
    const middles = lines(pose, ".rs-sh-sway > .rs-sh-seam").map(middle);
    const [behind, blade, front] = crossing(pose);
    for (const over of [blade, front]) {
      const under = outline(pose, over === blade ? behind : blade, "rest");
      const edges = middles.filter((p) => isInside(p, under) && gap(p, over) < 1);
      expect(edges).toHaveLength(2);
      expect(distance(...(edges as [Point, Point]))).toBeGreaterThan(4);
    }
  });

  it("SC-001: no part jumps at the seam", () => {
    for (const behavior of BEHAVIORS) expectSeamless(scene(behavior));
  });
});
