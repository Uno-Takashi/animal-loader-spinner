import { describe, expect, it } from "vitest";
import {
  COMMON_OCTOPUS_INFO,
  type CommonOctopusBehavior,
  type CommonOctopusMorph,
  CommonOctopusSpinner,
} from "../../src/mollusks/common-octopus";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  distance,
  expectSeamless,
  poseOf,
  range,
  turnOf,
} from "../pose";

// The requirements in specs/061-common-octopus/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(CommonOctopusSpinner);
const BEHAVIORS = ["jet", "camouflage"] as const satisfies readonly CommonOctopusBehavior[];
const MORPHS = ["normal", "pale", "dark"] as const;
const pose = (behavior: CommonOctopusBehavior, morph?: CommonOctopusMorph): Pose =>
  poseOf(setup({ behavior, morph }).frame);

const ARMS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `.rs-oc-a${n}`);
const MANTLE = ".rs-oc-m > .rs-oc-bo";
const HEAD = ".rs-oc-hd";
const EYE = ".rs-oc-ey";
const PUPIL = ".rs-oc-pu > rect";

/** The pieces of an arm from the root to the tip. */
const pieces = (p: Pose, arm: string): Element[] => p.all(`${arm} .rs-oc-bo`);
const root = (p: Pose, arm: string, t: Time): Point =>
  p.point(pieces(p, arm)[0] as Element, [0, 0], t);
const tip = (p: Pose, arm: string, t: Time): Point =>
  p.point(pieces(p, arm).at(-1) as Element, [8.5, 0], t);

/** The way the mantle points from the head, as a unit vector. */
const heading = (p: Pose, t: Time): Point => {
  const [x, y] = p.matrix(".rs-oc-al", t);
  return [x / Math.hypot(x, y), y / Math.hypot(x, y)];
};
/** How far the arm tips stand apart across the heading. */
const spread = (p: Pose, t: Time): number => {
  const [x, y] = heading(p, t);
  const across = ARMS.map((arm) => tip(p, arm, t)).map(([a, b]) => b * x - a * y);
  return Math.max(...across) - Math.min(...across);
};
/** The thickness of the mantle across the body. */
const girth = (p: Pose, t: Time): number => Math.abs(p.own(".rs-oc-m", t)[3]);

describe("Common octopus", () => {
  describeSpinnerContract(CommonOctopusSpinner, COMMON_OCTOPUS_INFO, {
    spec: "061-common-octopus",
    scientificName: "Octopus vulgaris",
    behaviors: { jet: 3, camouflage: 6 },
    morphs: ["normal", "pale", "dark"],
    primary: "body",
    secondary: "sucker",
  });

  it("FR-001, FR-005: jetting, the mantle leads to the upper right and all arms are behind the head", () => {
    const p = pose("jet");
    for (const t of ["rest" as const, ...range(0, 3, 0.1)]) {
      const [x, y] = heading(p, t);
      expect(x).toBeGreaterThan(0.7);
      expect(y).toBeLessThan(-0.4);
      const along = ([a, b]: Point) => a * x + b * y;
      const head = along(p.point(EYE, [0, 0], t));
      expect(along([p.box(MANTLE, t).x, p.box(MANTLE, t).y])).toBeGreaterThan(head + 10);
      for (const arm of ARMS) expect(along(tip(p, arm, t))).toBeLessThan(head - 8);
    }
  });

  it("FR-002: eight arms in one chain each, joined to the head at every moment, four of them far", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      expect(p.all(".rs-oc-a")).toHaveLength(8);
      expect(p.all(".rs-oc-fa .rs-oc-a")).toHaveLength(4);
      for (const t of ["rest" as const, ...range(0, 3, 0.25)]) {
        const head = p.box(HEAD, t);
        for (const arm of ARMS) {
          const [x, y] = root(p, arm, t);
          expect(Math.abs(x - head.x)).toBeLessThan(head.width / 2 + 1);
          expect(Math.abs(y - head.y)).toBeLessThan(head.height / 2 + 1);
          const chain = pieces(p, arm);
          for (const [i, piece] of chain.slice(1).entries()) {
            const before = p.point(chain[i] as Element, [8.5, 0], t);
            expect(distance(p.point(piece, [0, 0], t), before)).toBeLessThan(1e-6);
          }
        }
      }
      const width = (e: Element) => Math.hypot(...p.matrix(e, 0).slice(0, 2));
      const [first, last] = [pieces(p, ".rs-oc-a1")[0], pieces(p, ".rs-oc-a1").at(-1)];
      expect(width(last as Element)).toBeLessThan(width(first as Element) / 2);
    }
    const p = pose("jet");
    const tone = (arm: string) => lightness(p.value(pieces(p, arm)[0] as Element, "fill", 0) ?? "");
    for (const far of ARMS.slice(4)) {
      for (const near of ARMS.slice(0, 4)) expect(tone(far)).toBeLessThan(tone(near) - 60);
    }
  });

  it("FR-003: suckers line the near arms, and face the ground where an arm lies on it", () => {
    const p = pose("camouflage");
    for (const arm of ARMS.slice(0, 4)) {
      const suckers = p.all(`${arm} .rs-oc-su`);
      expect(suckers.length).toBeGreaterThanOrEqual(12);
      for (const e of suckers) expect(p.opacity(e, 0)).toBe(1);
      const lowest = pieces(p, arm).reduce((a, b) =>
        p.box(b, 0).bottom > p.box(a, 0).bottom ? b : a,
      );
      const sucker = lowest.parentElement?.querySelector(".rs-oc-su") as Element;
      expect(p.box(sucker, 0).y).toBeGreaterThan(p.point(lowest, [2.1, 0], 0)[1]);
    }
  });

  it("FR-004: a large eye whose pupil is a level bar, higher than the arms begin", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of ["rest" as const, ...range(0, 3, 0.25)]) {
        expect(Math.abs(turnOf(p.matrix(PUPIL, t)))).toBeLessThan(2);
        const [pupil, eye] = [p.box(PUPIL, t), p.box(EYE, t)];
        expect(pupil.width).toBeGreaterThan(1.5 * pupil.height);
        expect(pupil.width).toBeLessThan(eye.width);
        for (const arm of ARMS) expect(eye.y).toBeLessThan(root(p, arm, t)[1]);
      }
    }
  });

  it("FR-006: the mantle is full while the arms are open, and thin when they stream", () => {
    const p = pose("jet");
    const times = range(0, 3, 0.05);
    const thin = Math.min(...times.map((t) => girth(p, t)));
    expect(girth(p, 0)).toBe(Math.max(...times.map((t) => girth(p, t))));
    expect(girth(p, 0) / thin).toBeGreaterThan(1.25);
    expect(spread(p, 0)).toBeGreaterThan(55);
    for (const t of range(0.7, 1.2, 0.05)) expect(spread(p, t)).toBeLessThan(0.6 * spread(p, 0));
    // It closes at least twice as fast as it opens.
    const half = (spread(p, 0) + spread(p, 1)) / 2;
    const closes = times.find((t) => spread(p, t) < half) ?? Number.NaN;
    const opens = times.find((t) => t > 1 && spread(p, t) > half) ?? Number.NaN;
    expect(3 - opens).toBeGreaterThan(2 * closes);
  });

  it("FR-006: the body shoots forward with the squeeze, and water leaves the funnel then only", () => {
    const p = pose("jet");
    const [x, y] = heading(p, 0);
    const forward = (t: number) => {
      const [a, b] = p.point(".rs-oc-al", [0, 0], t);
      const [c, d] = p.point(".rs-oc-al", [0, 0], 0);
      return (a - c) * x + (b - d) * y;
    };
    expect(forward(0.15)).toBeLessThan(0);
    expect(forward(0.75)).toBeGreaterThan(6);
    // The dash is on the line while the offset is between its own length and the length of the line.
    const offset = (t: number) =>
      Number.parseFloat(p.value(".rs-oc-je", "stroke-dashoffset", t) ?? "");
    const line = p.strokes(".rs-oc-je", 0)[0] as Point[];
    const funnel = p.box(".rs-oc-fu", 0);
    expect(line[0]?.[0]).toBeGreaterThan(funnel.left);
    expect(line[0]?.[1]).toBeLessThan(funnel.bottom);
    for (const t of [0, 0.7, 1.5, 2.9]) expect(offset(t) > 14 || offset(t) < -43.7).toBe(true);
    for (const t of [0.3, 0.5]) {
      expect(offset(t)).toBeLessThan(10);
      expect(offset(t)).toBeGreaterThan(-43);
    }
  });

  it("FR-006: each arm closes from the root, the tip follows, and tips wave apart while they stream", () => {
    const p = pose("jet");
    /** When a part has done half of its turn from the open to the streaming arm. */
    const half = (part: Element) => {
      const turn = (t: number) => turnOf(p.own(part, t));
      const middle = (turn(0) + turn(0.8)) / 2;
      const over = turn(0) > middle;
      return range(0, 0.8, 0.01).find((t) => turn(t) > middle !== over) ?? Number.NaN;
    };
    for (const arm of ARMS) {
      const end = p.all(`${arm} .rs-oc-q9`)[0] as Element;
      expect(half(end)).toBeGreaterThan(half(p.all(arm)[0] as Element) + 0.1);
    }
    // Seen from the body, so that the surge does not count.
    const inBody = (arm: string, t: number) =>
      p.matrix(pieces(p, arm).at(-1) as Element, t, ".rs-oc-al").slice(4) as Point;
    for (const arm of ARMS) {
      const way = [0.8, 1, 1.2, 1.4].map((t) => inBody(arm, t));
      const moved = way.slice(1).reduce((sum, at, i) => sum + distance(at, way[i] as Point), 0);
      expect(moved, arm).toBeGreaterThan(4);
    }
    for (const t of range(0.7, 1.5, 0.1)) {
      const across = ARMS.map((arm) => inBody(arm, t)[1]).sort((a, b) => a - b);
      const gaps = across.slice(1).map((y, i) => y - (across[i] as number));
      expect(gaps.filter((gap) => gap > 2).length).toBeGreaterThanOrEqual(5);
    }
  });

  it("FR-007: hiding, it takes the color of the ground, patches and points appear, the pupil narrows", () => {
    const size = (p: Pose, mark: Element, t: number) => Math.abs(p.own(mark, t)[0]);
    for (const morph of MORPHS) {
      const p = pose("camouflage", morph);
      const ground = p.value(".rs-oc-ro", "fill", "rest") as string;
      const [dots, patches] = [p.all(".rs-oc-sp"), p.all(".rs-oc-m .rs-oc-mo")];
      expect(lightness(p.value(patches[0] as Element, "fill", 3) ?? "")).toBeLessThan(
        lightness(ground) - 80,
      );
      for (const t of range(2.3, 4.2, 0.1)) {
        expect(p.value(MANTLE, "fill", t)).toBe(ground);
        for (const patch of patches) expect(size(p, patch, t)).toBeCloseTo(1);
      }
      for (const t of [0, 5.7]) {
        expect(p.value(MANTLE, "fill", t)).toBe(p.value(MANTLE, "fill", "rest"));
        for (const patch of patches) expect(size(p, patch, t)).toBe(0);
      }
      expect(p.value(MANTLE, "fill", 0)).not.toBe(ground);
      // The dots are gone before the patches appear, and the other way round.
      for (const t of range(0, 6, 0.05)) {
        expect(size(p, dots[0] as Element, t) * size(p, patches[0] as Element, t)).toBe(0);
      }
      for (const [points, skin] of [
        [".rs-oc-pm", MANTLE],
        [".rs-oc-ph", HEAD],
      ] as const) {
        for (const t of [0, 5.7]) {
          expect(p.box(points, t).top).toBeGreaterThan(p.box(skin, t).top);
        }
        expect(p.box(points, 3).top).toBeLessThan(p.box(skin, 3).top - 2);
      }
      expect(p.box(PUPIL, 3).height).toBeLessThan(0.6 * p.box(PUPIL, 0).height);
      expect(p.box(PUPIL, 5.7).height).toBeCloseTo(p.box(PUPIL, 0).height);
    }
  });

  it("FR-001, FR-007: it sits on its arms, which stay put but for the tips of three, and sinks", () => {
    const p = pose("camouflage");
    const ground = p.box(".rs-oc-ro", 0);
    const curling = ARMS.filter((arm) => {
      const { bottom } = p.box(arm, 0);
      expect(bottom).toBeGreaterThan(ground.bottom - 9);
      expect(bottom).toBeLessThan(ground.bottom + 2);
      for (const piece of pieces(p, arm).slice(0, 7)) {
        for (const t of range(0, 6, 0.5))
          expect(p.matrix(piece, t)).toEqual(p.matrix(piece, "rest"));
      }
      return distance(tip(p, arm, 1), tip(p, arm, 2.5)) > 2;
    });
    expect(curling).toHaveLength(3);
    expect(p.box(MANTLE, 0).bottom).toBeLessThan(ground.bottom - 8);
    for (const part of [MANTLE, HEAD]) {
      expect(p.box(part, 3).y).toBeGreaterThan(p.box(part, 0).y + 2);
      expect(p.box(part, 5.7).y).toBeLessThan(p.box(part, 0).y + 1);
    }
  });

  it("FR-005, FR-008: on head and mantle there is nothing but an eye, dots, patches, points and the funnel", () => {
    const names = [...(pose("jet").all(".rs-oc-al")[0] as Element).querySelectorAll("*")]
      .filter((e) => e.tagName !== "g" && !e.closest(".rs-oc-a"))
      .map((e) => e.getAttribute("class")?.split(" ").at(-1)?.slice(6) ?? e.tagName);
    // bo: far eye, two rows of points, mantle; hd: head; we: web; je: water; rect: pupil
    expect(names.sort().join(" ")).toBe(
      "bo bo bo bo ey fu gl hd je mo mo mo mo mo mo op rect sp sp sp sp we",
    );
  });

  it("FR-008: no color changes while it jets, and no scenery of one behavior shows in the other", () => {
    const jet = pose("jet");
    for (const t of range(0, 3, 0.5)) {
      expect(jet.value(MANTLE, "fill", t)).toBe(jet.value(MANTLE, "fill", "rest"));
      expect(jet.own(jet.all(".rs-oc-m .rs-oc-mo")[0] as Element, t)[0]).toBe(0);
      expect(jet.box(".rs-oc-pm", t).top).toBeGreaterThan(jet.box(MANTLE, t).top);
    }
    expect(jet.opacity(".rs-oc-ro", 0)).toBe(0);
    expect(pose("camouflage").opacity(".rs-oc-wa", 0)).toBe(0);
  });

  it("FR-009: normal is red-brown, pale is light and gray, dark is a deep red", () => {
    const color = (morph: CommonOctopusMorph, token: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`);
    const chroma = (hex: string) => Math.max(...channels(hex)) - Math.min(...channels(hex));
    const [normal, pale, dark] = MORPHS.map((m) => color(m, "body"));
    expect(lightness(pale as string)).toBeGreaterThan(lightness(normal as string) + 80);
    expect(lightness(dark as string)).toBeLessThan(lightness(normal as string) - 80);
    expect(chroma(pale as string)).toBeLessThan(50);
    for (const hex of [normal, dark] as string[]) {
      const [r, g, b] = channels(hex);
      expect(r).toBeGreaterThan(1.7 * g);
      expect(r).toBeGreaterThan(1.7 * b);
    }
    for (const morph of MORPHS) {
      expect(contrast(color(morph, "body"), "#ffffff")).toBeGreaterThan(1.8);
      expect(contrast(color(morph, "body"), "#0d1117")).toBeGreaterThan(2.5);
    }
  });

  it("FR-010: in mono the ground is a line and the animal ink, with eye, suckers and marks cut out", () => {
    const { frame } = setup({ variant: "mono" });
    const value = (token: string) => frame.style.getPropertyValue(`--rs-${token}`);
    for (const token of ["far", "camo", "dusk", "bar", "pupil", "rock", "water"]) {
      expect(value(token), token).toBe(value("body"));
    }
    for (const token of ["sucker", "spot", "shade", "glint"]) {
      expect(value(token), token).toBe(value("eye"));
    }
    expect(value("eye")).not.toBe(value("body"));
    const p = poseOf(setup({ variant: "mono", behavior: "camouflage" }).frame);
    expect(p.opacity(".rs-oc-sl", 0)).toBe(0);
    expect(p.box(".rs-oc-ro", 0).height).toBeLessThan(2);
  });

  it("FR-011: nothing jumps at the seam, and the animal stays in the frame", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      expectSeamless(p);
      for (const t of ["rest" as const, ...range(0, 6, 0.1)]) {
        const all = p.box(".rs-oc-al", t);
        expect(all.left).toBeGreaterThan(1);
        expect(all.top).toBeGreaterThan(1);
        expect(all.right).toBeLessThan(99);
        expect(all.bottom).toBeLessThan(99);
      }
    }
  });
});
