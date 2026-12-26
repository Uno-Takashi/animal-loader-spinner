import { describe, expect, it } from "vitest";
import {
  HERMIT_CRAB_INFO,
  type HermitCrabBehavior,
  HermitCrabSpinner,
} from "../../src/crustaceans/hermit-crab";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Target,
  type Time,
  boxOf,
  dashesOf,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isInside,
  moments,
  poseOf,
  range,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/071-hermit-crab/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HermitCrabSpinner);
const CYCLES = { hide: 5, walk: 2.4 } as const satisfies Record<HermitCrabBehavior, number>;
const pose = (behavior: HermitCrabBehavior): Pose => poseOf(setup({ behavior }).frame);

const [HOLE, LIP, SHELL, ANTENNAE] = [".rs-hc-hole", ".rs-hc-lip", ".rs-hc-shell", ".rs-hc-ant"];
/** The large claw without its movable finger. */
const PALM = ".rs-hc-claw:not(.rs-hc-pinch)";
/** The limbs of the crab's left, the near side, and of its right, from front to back. */
const LEFT = [".rs-hc-l1", ".rs-hc-l2", ".rs-hc-l3"] as const;
const RIGHT = [".rs-hc-r1", ".rs-hc-r2", ".rs-hc-r3"] as const;
const LIMBS = [...LEFT, ...RIGHT];
const GROUND = 92.5;
/** While the shell is shut. */
const SHUT = range(1.6, 2.4, 0.1);

const outline = (p: Pose, part: Target, t: Time): Point[] => p.strokes(part, t)[0] as Point[];
/** The lowest point of a limb as it is drawn. */
const footOf = (p: Pose, limb: string): ((t: number) => Point) => {
  const points = p
    .all(`${limb} path`)
    .flatMap((shape) => strokesOf(shape).flatMap((s) => s.map((at) => [shape, at] as const)));
  const low = ([shape, at]: readonly [Element, Point]) => p.point(shape, at, "rest")[1];
  const [shape, at] = points.reduce((a, b) => (low(b) > low(a) ? b : a));
  return (t) => p.point(shape, at, t);
};
/** The shield, which covers the roots of the limbs together with the opening. */
const shieldOf = (p: Pose): Element => p.all(".rs-hc-head .rs-hc-face").at(-1) as Element;
/** The first time in `times` at which something holds. */
const first = (times: number[], holds: (t: number) => boolean): number => {
  const found = times.find(holds);
  if (found === undefined) throw new Error("it never happens");
  return found;
};
/** How large a part is drawn, against its size at rest. */
const size = (p: Pose, part: string, t: number): number => {
  const [a, b, c, d] = p.matrix(p.all(part)[0] as Element, t);
  return Math.sqrt(Math.abs(a * d - b * c));
};

describe("Caribbean hermit crab", () => {
  describeSpinnerContract(HermitCrabSpinner, HERMIT_CRAB_INFO, {
    spec: "071-hermit-crab",
    scientificName: "Coenobita clypeatus",
    behaviors: CYCLES,
    morphs: ["adult", "juvenile"],
    primary: "body",
    secondary: "claw",
    paper: ["band", "hole", "eye", "edge", "gap"],
  });

  it("FR-001: the crab faces left before the opening of its shell, its left limbs nearer than its right ones", () => {
    const p = pose("hide");
    expect(p.box(".rs-hc-head", "rest").x).toBeLessThan(p.box(SHELL, "rest").x - 15);
    // Later is nearer: the large claw last of all, and each near leg after every far one but the small claw
    const order = p.all(".rs-hc-limb").map((limb) => LIMBS.findIndex((name) => limb.matches(name)));
    expect(order.at(-1)).toBe(0);
    expect(order.slice(0, 2).every((limb) => limb >= LEFT.length)).toBe(true);
  });

  it("FR-001: the shell has whorls that get smaller towards a tip above and behind", () => {
    const p = pose("hide");
    const seams = p.all(".rs-hc-sut").flatMap((seam) => strokesOf(seam));
    const widths = seams.map((seam) => distance(seam[0] as Point, seam.at(-1) as Point));
    expect(widths.length).toBe(3);
    for (const [i, width] of widths.slice(1).entries()) expect(width).toBeLessThan(widths[i] ?? 0);
    const tip = p.point(SHELL, [0.5, -52], "rest");
    const hole = boxOf(outline(p, HOLE, "rest"));
    expect(tip[0]).toBeGreaterThan(hole.right + 25);
    expect(tip[1]).toBeLessThan(hole.top - 20);
    const shell = p.value(SHELL, "fill", 0) as string;
    for (const mark of [...p.all(".rs-hc-sut"), ...p.all(".rs-hc-band")])
      expect(contrast(p.value(mark, "stroke", 0) as string, shell)).toBeGreaterThan(2);
  });

  it("FR-002, FR-008: two claws, the left one much the larger, four legs with pointed tips, and no other limb", () => {
    const p = pose("hide");
    // The shell, the head and the limbs
    expect(p.all(".rs-hc-sink")[0]?.children).toHaveLength(2 + LIMBS.length);
    const area = ({ width, height }: Box) => width * height;
    expect(area(p.box(LEFT[0], "rest"))).toBeGreaterThan(2 * area(p.box(RIGHT[0], "rest")));
    for (const leg of [...LEFT.slice(1), ...RIGHT.slice(1)]) {
      const shape = outline(p, p.all(`${leg} path`)[0] as Element, "rest");
      const { bottom } = boxOf(shape);
      expect(boxOf(shape.filter(([, y]) => y > bottom - 2)).width, leg).toBeLessThan(3);
    }
  });

  it("FR-003: two eyes stand above the head on stalks, and three antennae show", () => {
    const p = pose("hide");
    const eyes = p.all(".rs-hc-eye");
    expect(eyes).toHaveLength(2);
    for (const eye of eyes)
      expect(p.box(eye, "rest").bottom).toBeLessThan(p.box(shieldOf(p), "rest").top);
    const antennae = strokesOf(p.all(ANTENNAE)[0]).map((s) =>
      s.slice(1).reduce((sum, point, i) => sum + distance(point, s[i] as Point), 0),
    );
    expect(antennae).toHaveLength(3);
    expect(antennae[2]).toBeLessThan((antennae[0] ?? 0) / 2);
  });

  it("FR-004: antennae and head go in, the shell comes down, the legs fold, and the claw shuts it last", () => {
    const p = pose("hide");
    const going = range(0.2, 2, 0.01);
    const antennae = first(going, (t) => size(p, ANTENNAE, t) < 0.1);
    const head = first(going, (t) => size(p, ".rs-hc-head", t) < 0.62);
    const down = first(going, (t) => p.own(".rs-hc-sink", t)[5] > 8.9);
    const legs = first(going, (t) => LEFT.slice(1).every((leg) => size(p, leg, t) < 0.6));
    const end = p.point(PALM, [0, 0], 2);
    const door = first(going, (t) => distance(p.point(PALM, [0, 0], t), end) < 0.5);
    expect(antennae).toBeLessThan(head);
    expect(head).toBeLessThan(down);
    expect(down).toBeLessThan(legs);
    expect(legs).toBeLessThan(door);
    // The shell rests on the ground, not in it
    const { bottom } = p.box(".rs-hc-house", 2);
    expect(bottom).toBeGreaterThan(GROUND - 3);
    expect(bottom).toBeLessThan(GROUND);
  });

  it("FR-004, FR-005: the shell is let down and lifted on feet that stay where they stand", () => {
    const p = pose("hide");
    for (const limb of LIMBS) {
      const foot = footOf(p, limb);
      for (const t of moments(5)) {
        const height = p.own(".rs-hc-sink", t)[5];
        if (height > 0 && height < 8.99)
          expect(distance(foot(t), foot(0)), `${limb} at ${t}`).toBeLessThan(0.5);
        expect(p.box(limb, t).bottom, `${limb} at ${t}`).toBeLessThan(GROUND);
      }
    }
  });

  it("FR-004: the claw hides eyes, antennae and far limbs, and fills the opening with the two folded legs", () => {
    const p = pose("hide");
    const hidden = [...p.all(".rs-hc-eye"), ...p.all(ANTENNAE), ...RIGHT];
    for (const t of SHUT) {
      const hole = outline(p, HOLE, t);
      const within = (parts: Target[], around: string, room = 0) => {
        const [points, shape] = [
          parts.flatMap((part) => p.strokes(part, t)),
          outline(p, around, t),
        ];
        return points.flat().every((at) => isInside(at, shape, room));
      };
      expect(within(hidden, PALM), `hidden at ${t}`).toBe(true);
      expect(within(p.all(".rs-hc-claw"), LIP, 1), `the claw at ${t}`).toBe(true);
      expect(within(p.all(".rs-hc-l2 path,.rs-hc-l3 path"), LIP), `the legs at ${t}`).toBe(true);
      const { left, right, top, bottom } = boxOf(hole);
      const open = range(left, right)
        .flatMap((x) => range(top, bottom).map((y): Point => [x, y]))
        .filter((at) => isInside(at, hole));
      const share = (parts: string) => {
        const shapes = p.all(parts).map((part) => outline(p, part, t));
        return open.filter((at) => shapes.some((s) => isInside(at, s))).length / open.length;
      };
      expect(share(".rs-hc-claw")).toBeGreaterThan(0.65);
      expect(share(".rs-hc-claw,.rs-hc-leg")).toBeGreaterThan(0.85);
      for (const leg of LEFT.slice(1)) expect(turnOf(p.own(leg, t))).toBeGreaterThan(35);
    }
  });

  it("FR-005: the antennae come out first, then the eyes over the lowered claw, then the legs, then the shell", () => {
    const p = pose("hide");
    const coming = range(2.3, 5, 0.01);
    const over = (part: string) => (t: number) =>
      p.box(part, t).top < p.box(PALM, t).top - (part === ANTENNAE ? 2 : 8);
    const antennae = first(coming, over(ANTENNAE));
    const eyes = first(coming, over(".rs-hc-eyes"));
    const legs = first(coming, (t) => LEFT.slice(1).every((leg) => size(p, leg, t) > 0.8));
    const shell = first(coming, (t) => p.own(".rs-hc-sink", t)[5] < 8);
    expect(antennae).toBeLessThan(eyes - 0.2);
    expect(eyes).toBeLessThan(legs - 0.4);
    expect(legs).toBeLessThan(shell);
    expect(p.box(PALM, eyes).top).toBeGreaterThan(p.box(PALM, 2).top + 3);
    // The look around: the stalks lean to one side and to the other before the crab stands up
    const leans = coming.filter((t) => t < legs).map((t) => turnOf(p.own(".rs-hc-eyes", t)));
    expect(Math.min(...leans)).toBeLessThan(-5);
    expect(Math.max(...leans)).toBeGreaterThan(5);
  });

  it("FR-006: the limbs step in two sets of three, and a foot that carries keeps its place on the ground", () => {
    const p = pose("walk");
    const ground = dashesOf(p, ".rs-hc-ground");
    // Each set carries for more than half of a step, so that there are always three feet on the ground
    const sets = [
      [LEFT[0], RIGHT[1], LEFT[2]],
      [RIGHT[0], LEFT[1], RIGHT[2]],
    ];
    for (const [i, set] of sets.entries()) {
      const from = i * 0.6;
      for (const limb of set) {
        const foot = footOf(p, limb);
        expect(foot(from)[1], limb).toBeGreaterThan(GROUND - 3.5);
        const { at, repeat } = ground;
        expectPlanted(foot, at, { from, to: from + 0.65, slack: 0.6, repeat });
        expect(foot(from + 0.93)[1]).toBeLessThan(foot(from)[1] - 4);
        // Forward is to the left
        expect(foot(from + 1.2)[0]).toBeLessThan(foot(from + 0.65)[0] - 6);
      }
    }
  });

  it("FR-007: the shell stays on the back and sways with the steps", () => {
    const p = pose("walk");
    const turns = moments(1.2).map((t) => turnOf(p.own(".rs-hc-house", t)));
    expect(Math.min(...turns)).toBeLessThan(-1.5);
    expect(Math.max(...turns)).toBeGreaterThan(1.5);
    const gap = (t: Time) => distance(p.point(LIP, [0, 0], t), p.point(".rs-hc-head", [30, 56], t));
    for (const t of moments(1.2)) expect(Math.abs(gap(t) - gap("rest"))).toBeLessThan(3);
    expect(isInside(p.point(".rs-hc-head", [40, 56], "rest"), outline(p, LIP, "rest"))).toBe(true);
  });

  it("FR-007: every limb stays joined to the body or in the opening", () => {
    // Where each limb begins, in the coordinates of the drawing
    const roots: [string, Point][] = [
      [LEFT[0], [29, 60]],
      [LEFT[1], [36, 62]],
      [LEFT[2], [42, 62]],
      [RIGHT[1], [23, 58]],
    ];
    for (const behavior of ["hide", "walk"] as const) {
      const p = pose(behavior);
      for (const t of moments(CYCLES[behavior], 0.1)) {
        const body = [outline(p, LIP, t), outline(p, shieldOf(p), t)];
        for (const [limb, root] of roots) {
          // The far leg goes in behind the claw
          const covers = limb === RIGHT[1] ? [...body, outline(p, PALM, t)] : body;
          const at = p.point(limb, root, t);
          expect(
            covers.some((shape) => isInside(at, shape)),
            `${behavior}: ${limb} at ${t}`,
          ).toBe(true);
        }
      }
    }
  });

  it("FR-009: orange-red legs of the adult, paler ones of the juvenile, and one purple claw", () => {
    for (const morph of ["adult", "juvenile"] as const) {
      const p = poseOf(setup({ morph }).frame);
      const purple = p.all("path,ellipse").filter((shape) => {
        const fill = p.value(shape, "fill", 0);
        if (!fill?.startsWith("#")) return false;
        const [red, green, blue] = channels(fill);
        return blue > red + 40 && red > green + 20;
      });
      expect(purple).toEqual(p.all(".rs-hc-claw"));
    }
    const leg = (morph: "adult" | "juvenile") =>
      poseOf(setup({ morph }).frame).value(".rs-hc-l2 .rs-hc-leg", "fill", 0) as string;
    const [red, green, blue] = channels(leg("adult"));
    expect(red).toBeGreaterThan(2 * green);
    expect(green).toBeGreaterThan(blue);
    expect(lightness(leg("juvenile"))).toBeGreaterThan(lightness(leg("adult")) + 15);
  });

  it("FR-010: in mono paper lines part the limbs, and the antennae from what is behind them", () => {
    const p = poseOf(setup({ variant: "mono" }).frame);
    const paper = p.value(HOLE, "fill", 0);
    const width = (part: string) => Number(p.value(part, "stroke-width", 0));
    for (const part of [PALM, ".rs-hc-l2 .rs-hc-leg", ".rs-hc-r2 .rs-hc-far"]) {
      expect(p.value(part, "stroke", 0)).toBe(paper);
      expect(width(part)).toBeGreaterThanOrEqual(1);
      expect(p.value(part, "fill", 0)).not.toBe(paper);
    }
    expect(p.value(".rs-hc-gap", "stroke", 0)).toBe(paper);
    expect(width(".rs-hc-gap")).toBeGreaterThanOrEqual(width(ANTENNAE) + 2);
    expect(p.all(".rs-hc-gap")[0]?.getAttribute("d")).toBe(p.all(ANTENNAE)[0]?.getAttribute("d"));
    expect(poseOf(setup().frame).value(".rs-hc-gap", "stroke", 0)).toBe("transparent");
  });

  it("FR-011: no jump at the seam, and nothing leaves the frame", () => {
    for (const behavior of ["hide", "walk"] as const) {
      const p = pose(behavior);
      expectSeamless(p);
      expectInFrame(p, CYCLES[behavior]);
    }
  });
});
