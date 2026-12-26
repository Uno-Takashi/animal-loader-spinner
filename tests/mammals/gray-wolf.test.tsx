import { describe, expect, it } from "vitest";
import {
  GRAY_WOLF_INFO,
  type GrayWolfBehavior,
  type GrayWolfMorph,
  GrayWolfSpinner,
} from "../../src/mammals/gray-wolf";
import { describeSpinnerContract } from "../contract";
import { channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  dashesOf,
  distance,
  expectPlanted,
  isInside,
  isOver,
  moments,
  poseOf,
  range,
  turnOf,
} from "../pose";

const setup = spinnerSetup(GrayWolfSpinner);
const pose = (
  behavior: GrayWolfBehavior,
  morph: GrayWolfMorph = "normal",
  variant?: "mono",
): Pose =>
  poseOf(
    setup({
      behavior,
      morph,
      variant,
      ...(variant && { color: "#101010", secondaryColor: "#fefefe" }),
    }).frame,
  );

/** Parts of the drawing itself: not the copies for the rim and for the line around the near legs. */
const parts = (p: Pose, selector: string): Element[] =>
  p.all(selector).filter((e) => !e.closest(".rs-wo-edge,.rs-wo-hem"));
const one = (p: Pose, selector: string, near?: boolean): Element => {
  const found = parts(p, selector).filter(
    (e) => near === undefined || !e.closest(".rs-wo-far") === near,
  );
  expect(found, selector).toHaveLength(1);
  return found[0] as Element;
};
/** The color of the one part that is found; fails if nobody sees it. */
const colorOf = (p: Pose, part: string | Element, property = "fill", t: Time = "rest"): string => {
  const e = typeof part === "string" ? one(p, part) : part;
  const [name, { width, height }] = [e.getAttribute("class"), p.box(e, t)];
  expect(p.opacity(e, t), `opacity of ${name}`).toBe(1);
  expect(Math.max(width, height), `size of ${name}`).toBeGreaterThan(1.5);
  if (property === "stroke") expect(Number(p.value(e, "stroke-width", t))).toBeGreaterThan(0.9);
  return p.value(e, property, t) as string;
};
const HEAD = ".rs-wo-head";
/** The upper head, the lower jaw, the tip of the nose, and the front of the jaw, as they are drawn. */
const SKULL = ".rs-wo-head path.rs-wo-f:not(.rs-wo-ear *)";
const JAW = ".rs-wo-jaw .rs-wo-lt";
const TRUNK = ".rs-wo-chest > .rs-wo-f";
const NOSE: Point = [96, 32];
const UPPER_LIP: Point = [94, 37.4];
const LOWER_LIP: Point = [91, 39.4];
/** How far above the level the muzzle points, in degrees. */
const aim = (p: Pose, t: Time) => -turnOf(p.matrix(one(p, HEAD), t));
const gape = (p: Pose, t: Time) =>
  distance(p.point(one(p, SKULL), UPPER_LIP, t), p.point(one(p, JAW), LOWER_LIP, t));
const LEGS = [
  ["near fore", ".rs-wo-fp", true],
  ["near hind", ".rs-wo-hp", true],
  ["far fore", ".rs-wo-fp", false],
  ["far hind", ".rs-wo-hp", false],
] as const;
/** The sole of a paw. */
const sole = (p: Pose, selector: string, near: boolean) => {
  const paw = one(p, selector, near);
  return (t: Time) => p.point(paw, [0, 3.8], t);
};

describe("Gray wolf", () => {
  describeSpinnerContract(GrayWolfSpinner, GRAY_WOLF_INFO, {
    spec: "086-gray-wolf",
    scientificName: "Canis lupus",
    behaviors: { howl: 5, trot: 2 },
    morphs: ["normal", "black", "white"],
    primary: "body",
    secondary: "light",
    paper: ["line", "lid", "eye", "mouth", "hem"],
    leavesFrame: ".rs-wo-gr", // the ground runs on
  });

  it("FR-001: in the trot the wolf fills over half of the width, faces right and looks ahead", () => {
    const p = pose("trot");
    const [tail, head] = [p.box(one(p, ".rs-wo-t2"), 0), p.box(one(p, HEAD), 0)];
    expect(head.right - tail.left).toBeGreaterThan(50);
    expect(head.x).toBeGreaterThan(tail.x);
    for (const t of ["rest" as const, ...moments(2)]) expect(Math.abs(aim(p, t))).toBeLessThan(10);
  });

  it("FR-002: the tail hangs behind the hind legs, straight, below the hip, and never rises over the back", () => {
    for (const behavior of ["howl", "trot"] as const) {
      const p = pose(behavior);
      const [root, end] = [one(p, ".rs-wo-tail"), one(p, ".rs-wo-t2")];
      for (const t of ["rest" as const, ...moments(behavior === "howl" ? 5 : 2)]) {
        const [a, b, c] = [
          p.point(root, [18, 51], t),
          p.point(end, [13.4, 63.6], t),
          p.point(end, [7.4, 82.6], t),
        ];
        expect(b[1]).toBeGreaterThan(a[1] + 5);
        expect(c[1]).toBeGreaterThan(b[1] + 5);
        expect(c[0]).toBeLessThan(p.point(one(p, ".rs-wo-hs", true), [0, 0], t)[0]);
        const angle = ([x, y]: Point, [u, v]: Point) => (Math.atan2(x - u, v - y) * 180) / Math.PI;
        expect(Math.abs(angle(a, b) - angle(b, c)), `bend at ${t}`).toBeLessThan(25);
      }
      expect(p.box(one(p, ".rs-wo-t2 .rs-wo-f"), "rest").width).toBeGreaterThan(9);
    }
  });

  it("FR-002: long legs with a low wrist and a low hock", () => {
    const p = pose("howl");
    const ground = sole(p, ".rs-wo-fp", true)("rest")[1];
    const trunk = p.strokes(one(p, TRUNK), "rest").flat();
    const back = ground - Math.min(...trunk.filter(([x]) => x > 35 && x < 45).map(([, y]) => y));
    expect(ground - p.box(one(p, TRUNK), "rest").bottom).toBeGreaterThan(back / 2);
    const height = (joint: string) =>
      (ground - p.point(one(p, joint, true), [0, 0], "rest")[1]) / back;
    expect(height(".rs-wo-fu")).toBeCloseTo(0.2, 1);
    expect(height(".rs-wo-hs")).toBeCloseTo(0.25, 1);
    for (const [name, selector, near] of LEGS)
      for (const part of one(p, selector, near).querySelectorAll(".rs-wo-o"))
        expect(colorOf(p, part), name).toMatch(/^#/);
  });

  it("FR-003: a dark back and tail tip, a pale face and underside, in every coat", () => {
    for (const morph of ["normal", "black", "white"] as const) {
      const p = pose("howl", morph);
      const light = (part: string) => channelSum(colorOf(p, part));
      const body = light(TRUNK);
      for (const dark of [".rs-wo-chest > .rs-wo-sd", ".rs-wo-tp"])
        expect(light(dark), `${morph} ${dark}`).toBeLessThan(body - 30);
      for (const pale of [".rs-wo-chest > .rs-wo-lt", ".rs-wo-neck > .rs-wo-lt", JAW, ".rs-wo-fc"])
        expect(light(pale), `${morph} ${pale}`).toBeGreaterThan(body + 20);
    }
  });

  it("FR-003: the eye is yellow with a dark rim and a dark pupil", () => {
    for (const morph of ["normal", "black", "white"] as const) {
      const p = pose("trot", morph);
      const [red, green, blue] = channels(colorOf(p, ".rs-wo-ey"));
      expect(red).toBeGreaterThan(200);
      expect(green).toBeGreaterThan(150);
      expect(blue).toBeLessThan(90);
      for (const dark of [colorOf(p, ".rs-wo-ey", "stroke"), colorOf(p, ".rs-wo-pu")])
        expect(contrast(colorOf(p, ".rs-wo-ey"), dark)).toBeGreaterThan(5);
    }
  });

  it("FR-004: the muzzle is held high for over a third of the cycle, then comes down to the level", () => {
    const p = pose("howl");
    for (const t of ["rest" as const, ...range(0, 1.9, 0.1)]) {
      expect(aim(p, t), `aim at ${t}`).toBeGreaterThan(50);
      expect(aim(p, t), `aim at ${t}`).toBeLessThan(75);
      expect(p.point(one(p, SKULL), NOSE, t)[1]).toBeLessThan(p.box(one(p, ".rs-wo-e2"), t).top);
    }
    for (const t of range(3, 3.4, 0.1)) expect(Math.abs(aim(p, t))).toBeLessThan(5);
  });

  it("FR-004: the mouth is open while the muzzle is up, and shut while it is level", () => {
    const p = pose("howl");
    const shut = gape(p, 3);
    for (const t of ["rest" as const, ...range(0, 1.8, 0.1)])
      expect(gape(p, t), `gape at ${t}`).toBeGreaterThan(shut + 5);
    for (const t of range(2.5, 4, 0.1)) expect(gape(p, t)).toBeCloseTo(shut, 1);
    const [red, green] = channels(colorOf(p, p.all(".rs-wo-edge .rs-wo-mu")[0] as Element));
    expect(red).toBeGreaterThan(green + 50);
  });

  it("FR-005: both ears turn back in the howl and stand up between howls", () => {
    const p = pose("howl");
    const ears = parts(p, ".rs-wo-ear");
    expect(ears).toHaveLength(2);
    for (const ear of ears) {
      const turn = (t: Time) => turnOf(p.own(ear, t));
      for (const t of ["rest" as const, 0, 1, 2]) expect(turn(t)).toBeLessThan(-25);
      expect(turn(3)).toBeGreaterThan(-3);
    }
  });

  it("FR-005: the eye is a line while it howls and open between howls, never both and never neither", () => {
    const p = pose("howl");
    const seen = (part: string, t: Time) => p.opacity(one(p, part), t);
    for (const t of ["rest" as const, ...moments(5, 0.07)]) {
      const open = seen(".rs-wo-ey", t);
      expect(open + seen(".rs-wo-li", t), `eye at ${t}`).toBeCloseTo(1, 5);
      expect(seen(".rs-wo-pu", t)).toBe(open);
    }
    const lid = contrast(colorOf(p, ".rs-wo-li", "stroke", 1), colorOf(p, SKULL));
    expect(lid).toBeGreaterThan(2);
    expect(seen(".rs-wo-ey", 3)).toBe(1);
  });

  it("FR-006: within the howl the muzzle rises and the jaw moves; before it the chest fills", () => {
    const p = pose("howl");
    expect(aim(p, 1)).toBeGreaterThan(aim(p, 0) + 3);
    const gapes = range(0, 1.8, 0.1).map((t) => gape(p, t));
    expect(Math.max(...gapes) - Math.min(...gapes)).toBeGreaterThan(1);
    const depth = (t: Time) => p.box(one(p, TRUNK), t).height;
    expect(depth(4)).toBeGreaterThan(depth(2.1) + 1.5);
  });

  it("FR-007: all four paws stand still in the howl, on one ground", () => {
    const p = pose("howl");
    for (const [name, selector, near] of LEGS) {
      const at = sole(p, selector, near);
      for (const t of moments(5, 0.5)) expect(distance(at(t), at(0)), name).toBe(0);
      expect(Math.abs(at(0)[1] - 92)).toBeLessThan(1.5);
    }
  });

  it("FR-008: diagonal legs move together, the other pair half a stride later", () => {
    const p = pose("trot");
    const lift = Object.fromEntries(
      LEGS.map(([name, selector, near]) => {
        const at = sole(p, selector, near);
        const ground = Math.max(...moments(1).map((t) => at(t)[1]));
        return [name, (t: number) => ground - at(t)[1] < 0.4];
      }),
    );
    for (const t of range(0.03, 0.39, 0.04)) {
      for (const [name, down] of Object.entries(lift)) {
        const first = name === "near fore" || name === "far hind";
        expect(down(t), `${name} at ${t}`).toBe(first);
        expect(down(t + 0.5), `${name} at ${t + 0.5}`).toBe(!first);
      }
    }
  });

  it("FR-009: a paw that carries weight moves with the ground, and then swings forward over it", () => {
    const p = pose("trot");
    const ground = dashesOf(p, ".rs-wo-gr");
    for (const [name, selector, near] of LEGS) {
      const at = sole(p, selector, near);
      const from = name === "near fore" || name === "far hind" ? 0 : 0.5;
      expectPlanted(at, ground.at, { from, to: from + 0.42, slack: 0.6, repeat: ground.repeat });
      expect(at(from)[0]).toBeGreaterThan(at(from + 0.42)[0] + 20);
      expect(at(from + 0.68)[1]).toBeLessThan(at(from)[1] - 4);
    }
  });

  it("FR-009: the hind paw lands close to where the forepaw of its side stood", () => {
    const p = pose("trot");
    const print = sole(p, ".rs-wo-fp", true)(0.42);
    const landing = sole(p, ".rs-wo-hp", true)(0.5);
    // Between 0.42 and 0.5 s the print goes back with the ground
    const ground = dashesOf(p, ".rs-wo-gr");
    expect(Math.abs(landing[0] - (print[0] + ground.at(0.5) - ground.at(0.42)))).toBeLessThan(5);
  });

  it("FR-010: no leg comes off the trunk, and wrist, hock and knee bend the right way", () => {
    for (const behavior of ["howl", "trot"] as const) {
      const p = pose(behavior);
      for (const near of [true, false]) {
        const [wrist, trunk] = [one(p, ".rs-wo-fu", near), one(p, TRUNK)];
        const [hock, knee] = [one(p, ".rs-wo-hs", near), one(p, ".rs-wo-ht", near)];
        const [forepaw, hindpaw] = [one(p, ".rs-wo-fp", near), one(p, ".rs-wo-hp", near)];
        /** To which side of the way from a to b a joint lies: more than 0 is in front. */
        const front = ([ax, ay]: Point, [bx, by]: Point, [x, y]: Point) =>
          ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / Math.hypot(bx - ax, by - ay);
        for (const t of ["rest" as const, ...moments(behavior === "howl" ? 5 : 1, 0.02)]) {
          const o: Point = [0, 0];
          const elbow = p.point(wrist, [0, -19], t);
          const hip = p.point(knee, [0, -17], t);
          const outline = p.strokes(trunk, t).flat();
          for (const end of [p.point(wrist, [0, -22], t), hip])
            expect(isInside(end, outline), `end of a leg at ${t}`).toBe(true);
          expect(front(p.point(forepaw, o, t), elbow, p.point(wrist, o, t))).toBeGreaterThan(-0.3);
          expect(
            front(p.point(hindpaw, o, t), p.point(knee, o, t), p.point(hock, o, t)),
          ).toBeLessThan(0);
          expect(front(p.point(hock, o, t), hip, p.point(knee, o, t))).toBeGreaterThan(0);
        }
      }
    }
  });

  it("FR-011: in mono paper lines part the lips and the near legs from what lies behind them", () => {
    const p = pose("trot", "normal", "mono");
    const width = (part: Element) => Number(p.value(part, "stroke-width", 0));
    const rim = width(p.all(".rs-wo-edge .rs-wo-o")[0] as Element);
    // As wide as the rim that runs along the upper lip, or the rim would show beside it
    expect(colorOf(p, ".rs-wo-lp", "stroke", 0)).toBe("#fefefe");
    expect(width(one(p, ".rs-wo-lp"))).toBeGreaterThanOrEqual(rim);
    expect(isOver(one(p, ".rs-wo-lp"), one(p, JAW))).toBe(true);
    const howl = pose("howl");
    for (const t of range(2.3, 4.4, 0.1)) expect(howl.opacity(one(howl, ".rs-wo-lp"), t)).toBe(1);
    const hem = p.all(".rs-wo-hem .rs-wo-o");
    expect(hem.length).toBeGreaterThan(5);
    for (const part of hem) {
      expect(p.value(part, "stroke", 0)).toBe("#fefefe");
      expect((width(part) - rim) / 2, "what the rim leaves of it").toBeGreaterThan(1);
      expect(p.opacity(part, 0)).toBe(1);
      expect(isOver(part, one(p, ".rs-wo-hp", false))).toBe(true);
    }
  });

  it("FR-012: gray with buff legs, black and white; a rim that holds on a white and on a dark page", () => {
    for (const morph of ["normal", "black", "white"] as const) {
      const p = pose("howl", morph);
      expect(chroma(colorOf(p, TRUNK)), morph).toBeLessThan(25);
      const rim = p.all(".rs-wo-edge .rs-wo-o");
      expect(rim).toHaveLength(parts(p, ".rs-wo-o").length);
      for (const part of rim)
        for (const page of ["#ffffff", "#0d1117"])
          expect(contrast(colorOf(p, part, "stroke"), page), morph).toBeGreaterThan(2.5);
    }
    const p = pose("howl");
    const [red, green, blue] = channels(colorOf(p, one(p, ".rs-wo-fp > .rs-wo-lg", true)));
    expect(red).toBeGreaterThan(green + 10);
    expect(green).toBeGreaterThan(blue + 10);
    const body = (morph: GrayWolfMorph) => channelSum(colorOf(pose("howl", morph), TRUNK));
    expect(body("black")).toBeLessThan(body("normal") - 150);
    expect(body("white")).toBeGreaterThan(body("normal") + 200);
  });
});
