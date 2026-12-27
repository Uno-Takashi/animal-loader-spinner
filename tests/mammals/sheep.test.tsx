import { describe, expect, it } from "vitest";
import { SHEEP_INFO, SheepSpinner } from "../../src/mammals/sheep";
import { describeSpinnerContract } from "../contract";
import {
  MONO,
  channelSum,
  channels,
  contrast,
  expectStrictlyDecreasing,
  spinnerSetup,
} from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  expectPlanted,
  farthest,
  isInside,
  isOver,
  maxBy,
  moments,
  outline,
  paintOf,
  painter,
  poseOf,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(SheepSpinner);
const TRUNK = ".rs-se-body > .rs-se-w";
const SKULL = ".rs-se-hd > .rs-se-m:not(.rs-se-er):not(.rs-se-jw)";
/** The far ear and the near one. */
const EARS = [".rs-se-fe", ".rs-se-er > .rs-se-m"];
const JAW = ".rs-se-jw";
const BLADES = ".rs-se-tu > .rs-se-gr:not(.rs-se-cu)";
const SPRING = moments(2, 0.02);
const GRAZE = moments(4, 0.04);

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
const mean = (points: Point[]): Point => [
  points.reduce((sum, p) => sum + x(p), 0) / points.length,
  points.reduce((sum, p) => sum + y(p), 0) / points.length,
];
/** The point of a list that is farthest along a direction. */
const extreme = (points: Point[], [u, v]: Point): Point =>
  maxBy(points, (p) => x(p) * u + y(p) * v);
/** How many sharp turns back an outline has that otherwise runs clockwise: the notches between its locks. */
const notches = (points: Point[]) =>
  points.slice(2).filter((p, i) => {
    const [a, b] = [points[i], points[i + 1]] as [Point, Point];
    const turn = slopeOf(b, p) - slopeOf(a, b);
    return ((turn + 540) % 360) - 180 < -30;
  }).length;

/** The parts of the sheep, read from what is drawn. A leg is `[far, near]`. */
function sheep(pose: Pose) {
  const drawn = (part: Element) => strokesOf(part).flat();
  /** The middle of the upper and the lower end of a part of a leg. */
  const ends = (part: Element, t: Time) => {
    const points = drawn(part);
    const { top, bottom } = boxOf(points);
    const near = (level: number) => mean(points.filter((p) => Math.abs(y(p) - level) < 1));
    return [near(top), near(bottom)].map((p) => pose.point(part, p, t)) as [Point, Point];
  };
  const leg = (id: "f" | "h") => {
    const uppers = pose.all(`.rs-se-${id}2 > .rs-se-w`);
    const cannons = pose.all(`.rs-se-${id}1 > .rs-se-m`);
    return pose.all(`.rs-se-${id}0 .rs-se-o`).map((hoof, side) => {
      const [upper, cannon] = [uppers[side], cannons[side]] as [Element, Element];
      return {
        toe: (t: Time) => pose.point(hoof, extreme(drawn(hoof), [1, 3]), t),
        /** The end of the upper leg that is hidden in the trunk, and the wrist or hock. */
        top: (t: Time) => ends(upper, t)[0],
        joint: (t: Time) => ends(cannon, t)[0],
        /** How far the upper leg and the cannon are from one straight line. */
        bend: (t: Time) => {
          const turn = slopeOf(...ends(upper, t)) - slopeOf(...ends(cannon, t));
          return Math.abs(((turn + 540) % 360) - 180);
        },
      };
    });
  };
  const skull = (t: Time) => outline(pose, SKULL, t);
  const headOf = pose.all(SKULL)[0] as Element;
  const muzzle = extreme(drawn(headOf), [1, 0]);
  const poll = extreme(drawn(headOf), [-1, -1]);
  return {
    fore: leg("f"),
    hind: leg("h"),
    skull,
    muzzle: (t: Time) => pose.point(headOf, muzzle, t),
    poll: (t: Time) => pose.point(headOf, poll, t),
    trunk: (t: Time) => outline(pose, TRUNK, t),
    tilt: (t: Time) => turnOf(pose.matrix(TRUNK, t)),
    tail: (t: Time) => {
      const root = extreme(outline(pose, ".rs-se-t1 > .rs-se-w", t), [1, 0]);
      return { root, tip: farthest(outline(pose, ".rs-se-t2 > .rs-se-w", t), root) };
    },
  };
}

const watch = (behavior: "spring" | "graze") => {
  const pose = poseOf(setup({ behavior }).frame);
  return { pose, ...sheep(pose) };
};
const spring = () => watch("spring");
const graze = () => watch("graze");
const both = () =>
  [
    { ...spring(), times: ["rest", ...SPRING] as Time[] },
    { ...graze(), times: ["rest", ...GRAZE] as Time[] },
  ] as const;
type Leg = ReturnType<typeof spring>["fore"];
/** How far a foot is above the place it stands on. */
const lift = ({ toe }: Leg[number], t: Time) => y(toe(0)) - y(toe(t));
/** From when to when none of some feet touches the ground. */
function flight(legs: Leg): { from: number; to: number } {
  const air = runs(SPRING, (t) => legs.every((leg) => lift(leg, t) > 0.3));
  expect(air.map(({ is }) => is)).toEqual([false, true, false]);
  return air[1] as { from: number; to: number };
}
/** When the muzzle is lowest, once for each bite. */
const bites = ({ muzzle }: ReturnType<typeof graze>) =>
  GRAZE.filter((t) => [-0.04, 0.04].every((step) => y(muzzle(t)) > y(muzzle(t + step))));

describe("Sheep", () => {
  describeSpinnerContract(SheepSpinner, SHEEP_INFO, {
    spec: "104-sheep",
    scientificName: "Ovis aries",
    behaviors: { spring: 2, graze: 4 },
    morphs: ["black-faced", "white", "black"],
    primary: "body",
    secondary: "mark",
    paper: ["body", "eye", "glint", "rim", "shade"],
    paperOf: {
      white: ["body", "ear", "eye", "glint", "mark", "shade"],
      black: ["curl", "edge", "eye", "glint", "rim"],
    },
  });

  it("FR-001: a trunk as long as the withers are high, the head to the right, the tail to the left", () => {
    const { trunk, muzzle, fore, tail } = graze();
    const { left, right, top, bottom, width } = boxOf(trunk("rest"));
    const ground = Math.max(...fore.map(({ toe }) => y(toe("rest"))));
    expect(width / (ground - top)).toBeGreaterThan(0.85);
    expect(width / (ground - top)).toBeLessThan(1.15);
    expect((ground - bottom) / (ground - top)).toBeGreaterThan(0.4);
    expect(x(muzzle("rest"))).toBeGreaterThan(right);
    expect(x(tail("rest").tip)).toBeLessThan(left);
  });

  it("FR-001: trunk and neck are seen, and their outline is one of locks", () => {
    for (const [{ pose }, neck] of [
      [spring(), ".rs-se-ns.rs-se-w"],
      [graze(), ".rs-se-gz.rs-se-w"],
    ] as const)
      for (const [part, locks] of [
        [TRUNK, 14],
        [neck, 3],
      ] as const) {
        for (const paint of ["fill", "stroke"] as const)
          expect(pose.seen(part, paint, "rest"), `${part} ${paint}`).toBe(true);
        expect(notches(outline(pose, part, "rest")), part).toBeGreaterThanOrEqual(locks);
      }
  });

  it("FR-002, FR-012: a cleft in every hoof, and a head with nothing on it but its ears", () => {
    const { frame } = setup();
    const [pose, paint] = [poseOf(frame), painter(frame)];
    const clefts = pose.all(".rs-se-f0 .rs-se-s, .rs-se-h0 .rs-se-s");
    const hooves = pose.all(".rs-se-o");
    expect(hooves).toHaveLength(4);
    for (const hoof of hooves) {
      const box = pose.box(hoof, "rest");
      const own = clefts.filter((cleft) =>
        outline(pose, cleft, "rest").every(
          ([u, v]) => u > box.left && u < box.right && v > box.top && v < box.bottom,
        ),
      );
      expect(own).toHaveLength(1);
      expect(pose.seen(own[0] as Element, "stroke", "rest")).toBe(true);
    }
    expect(contrast(paint(".rs-se-f0 .rs-se-s"), paint(".rs-se-o"))).toBeGreaterThan(2);
    // Horns or wool would stand out of the skull, cover a good part of it, or have the color of the fleece
    const skull = outline(pose, SKULL, "rest");
    const marks = pose
      .all(".rs-se-hd path, .rs-se-hd circle, .rs-se-hd ellipse, .rs-se-hd rect")
      .filter((part) => !part.closest(`.rs-se-er, ${JAW}, .rs-se-bl`) && !part.matches(SKULL));
    expect(marks.length).toBeGreaterThan(3);
    for (const mark of marks) {
      for (const p of pose.strokes(mark, "rest").flat()) expect(isInside(p, skull)).toBe(true);
      expect(pose.box(mark, "rest").width).toBeLessThan(0.35 * boxOf(skull).width);
      expect(pose.inherited(mark, "fill", "rest")).not.toBe(paint(TRUNK));
    }
    expect(boxOf(outline(pose, JAW, "rest")).top).toBeGreaterThan(boxOf(skull).y);
  });

  it("FR-002: both ears stand out backward and hang a little, never upright", () => {
    for (const { pose, times } of both())
      for (const ear of EARS)
        for (const t of times) {
          const points = outline(pose, ear, t);
          const [root] = points as [Point];
          const tip = farthest(points, root);
          const droop = (Math.asin((y(tip) - y(root)) / distance(root, tip)) * 180) / Math.PI;
          expect(x(tip), `${ear} at ${t}`).toBeLessThan(x(root) - 4);
          expect(droop, `${ear} at ${t}`).toBeGreaterThan(t === 0 || t === "rest" ? 0 : -20);
        }
  });

  it("FR-003, FR-009: a brown to amber eye in the head, its long pupil turned back toward level", () => {
    const [r, g, b] = channels(painter(setup().frame)(".rs-se-e"));
    expect(r).toBeGreaterThan(g + 30);
    expect(g).toBeGreaterThan(b + 30);
    const tilts: number[] = [];
    for (const { pose, skull, times } of both())
      for (const t of times) {
        const [eye, pupil] = [pose.box(".rs-se-e", t), pose.box(".rs-se-p", t)];
        expect(pupil.width, `${t}`).toBeGreaterThan(1.2 * pupil.height);
        for (const [inner, outer] of [
          [pupil, eye],
          [eye, boxOf(skull(t))],
        ] as const) {
          expect(Math.min(inner.left - outer.left, outer.right - inner.right)).toBeGreaterThan(0);
          expect(Math.min(inner.top - outer.top, outer.bottom - inner.bottom)).toBeGreaterThan(0);
        }
        const [head, level] = [SKULL, ".rs-se-p"].map((part) => turnOf(pose.matrix(part, t)));
        tilts.push(head as number);
        if (Math.abs(head as number) > 18)
          expect(Math.abs(level as number), `${t}`).toBeLessThan(0.6 * Math.abs(head as number));
      }
    expect(Math.min(...tilts)).toBeLessThan(-18);
    expect(Math.max(...tilts)).toBeGreaterThan(55);
  });

  it("FR-004: crouches, forefeet off first, hind legs push last, all hang, forelegs land first", () => {
    const { fore, hind, tilt, muzzle, poll, trunk } = spring();
    const [front, back] = [flight(fore), flight(hind)];
    expect(front.from).toBeLessThan(back.from - 0.2);
    expect(front.to).toBeLessThan(back.to - 0.08);
    // The crouch: rump low, hocks bent. The head goes up before the forefeet leave.
    expect(tilt(0)).toBeLessThan(-5);
    for (const leg of hind) expect(leg.bend(0)).toBeGreaterThan(60);
    for (const height of [muzzle, poll])
      expect(y(height(front.from))).toBeLessThan(y(height(0.1)) - 5);
    // The push: tilted steeply up on stretched hind legs, the forelegs folded
    expect(tilt(back.from)).toBeLessThan(-20);
    for (const leg of hind) expect(leg.bend(back.from)).toBeLessThan(20);
    for (const leg of fore) expect(leg.bend(back.from)).toBeGreaterThan(60);
    // The top: level, the legs hanging clear of the ground
    for (const t of [0.9, "rest"] as const) {
      expect(Math.abs(tilt(t))).toBeLessThan(6);
      expect(boxOf(trunk(0)).y - boxOf(trunk(t)).y).toBeGreaterThan(20);
      for (const leg of [...fore, ...hind]) {
        expect(lift(leg, t)).toBeGreaterThan(15);
        expect(leg.bend(t)).toBeLessThan(35);
      }
    }
    // The landing: tipped forward on straight forelegs, the near one ahead of the far one; then all legs give
    expect(tilt(front.to)).toBeGreaterThan(5);
    const [far, near] = fore as [Leg[number], Leg[number]];
    expect(near.bend(front.to)).toBeLessThan(15);
    expect(lift(far, front.to) - lift(near, front.to)).toBeGreaterThan(1);
    for (const leg of hind) expect(lift(leg, front.to)).toBeGreaterThan(5);
    for (const leg of [...fore, ...hind])
      expect(leg.bend(back.to + 0.06)).toBeGreaterThan(leg.bend(0.9) + 30);
  });

  it("FR-004, FR-007: every leg comes out of the trunk, whatever it does", () => {
    for (const { fore, hind, trunk, times } of both())
      for (const t of times)
        for (const leg of [...fore, ...hind])
          expect(isInside(leg.top(t), trunk(t)), `${t}`).toBe(true);
  });

  it("FR-005: a standing foot does not slide; the rise slows down, the fall speeds up", () => {
    const { fore, hind, trunk } = spring();
    for (const leg of [...fore, ...hind]) {
      const air = flight([leg]);
      const stands = { from: air.to + 0.04, to: 2 + air.from - 0.04, slack: 0.5 };
      expectPlanted(leg.toe, () => 0, stands);
    }
    const height = (t: number) => -boxOf(trunk(t)).y;
    const steps = (times: number[]) =>
      times.slice(1).map((t, i) => height(t) - height(times[i] as number));
    expectStrictlyDecreasing([...steps([0.56, 0.68, 0.8, 0.9]), 0]);
    expectStrictlyDecreasing([0, ...steps([0.9, 1.04, 1.16, 1.28])]);
  });

  it("FR-006: a slim tail to the hock, that trails in the air and at the landing, never above the back", () => {
    const standing = graze();
    const link = outline(standing.pose, ".rs-se-t2 > .rs-se-w", "rest");
    const across = link.filter((p) => Math.abs(y(p) - boxOf(link).y) < 1.5).map(x);
    const width = spread(across) + strokeWidth(standing.pose, ".rs-se-t2 > .rs-se-w", "rest");
    expect(width / boxOf(standing.trunk("rest")).height).toBeLessThan(0.3);
    const hock = standing.hind[1]?.joint("rest") as Point;
    expect(Math.abs(y(standing.tail("rest").tip) - y(hock))).toBeLessThan(4);
    const { tail, trunk } = spring();
    const drop = (t: Time) => slopeOf(tail(t).root, tail(t).tip);
    expect(Math.abs(drop(0) - 90)).toBeLessThan(25);
    for (const t of [0.9, "rest", 1.28, 1.42] as const) {
      expect(drop(t), `${t}`).toBeGreaterThan(140);
      expect(y(tail(t).tip), `${t}`).toBeGreaterThan(boxOf(trunk(t)).top + 5);
    }
  });

  it("FR-006: a shadow between the feet, darker than the meadow, that shrinks with height", () => {
    const { pose, fore, hind } = spring();
    const shadow = (t: Time) => pose.box(".rs-se-sh", t);
    const [dark, meadow] = [paintOf(pose, ".rs-se-sh"), paintOf(pose, ".rs-se-md")];
    expect(contrast(dark, meadow)).toBeGreaterThan(1.3);
    expect(channelSum(dark)).toBeLessThan(channelSum(meadow));
    for (const t of [0, 0.9]) {
      expect(shadow(t).x).toBeGreaterThan(Math.max(...hind.map(({ toe }) => x(toe(t)))));
      expect(shadow(t).x).toBeLessThan(Math.min(...fore.map(({ toe }) => x(toe(t)))));
    }
    expect(shadow(0.9).width).toBeLessThan(0.6 * shadow(0).width);
    expect(Math.min(...SPRING.map((t) => shadow(t).width))).toBeCloseTo(shadow(0.9).width, 1);
  });

  it("FR-007: grazes on four standing feet, the neck sloping down, the muzzle down in the grass", () => {
    const lamb = graze();
    const { pose, fore, hind, muzzle, poll, trunk, skull } = lamb;
    for (const { toe } of [...fore, ...hind])
      for (const t of GRAZE) expect(distance(toe(t), toe(0))).toBeLessThan(0.01);
    const lows = bites(lamb);
    expect(lows).toHaveLength(5);
    for (const t of ["rest" as const, ...lows]) {
      const [neck, head] = [
        slopeOf(extreme(trunk(t), [1, -2]), poll(t)),
        slopeOf(poll(t), muzzle(t)),
      ];
      expect(neck).toBeGreaterThan(20);
      expect(head).toBeGreaterThan(neck + 10);
      expect(head).toBeLessThan(100);
      const [grass, lips] = [pose.box(BLADES, t), extreme(skull(t), [0, 1])];
      expect(x(lips)).toBeGreaterThan(grass.left);
      expect(x(lips)).toBeLessThan(grass.right);
      if (t !== "rest") expect(y(lips)).toBeGreaterThan(grass.top);
    }
    const grass = [BLADES, ".rs-se-cu", ".rs-se-bl"].map((part) =>
      paintOf(pose, part, "stroke", 1),
    );
    for (const color of grass)
      expect(contrast(color, paintOf(pose, ".rs-se-md"))).toBeGreaterThan(1.3);
  });

  it("FR-008: five jerks forward and up that bend the blades, short ones left, a tuft at the lips", () => {
    const lamb = graze();
    const { pose, muzzle, poll, skull } = lamb;
    const length = distance(poll(0), muzzle(0));
    const lows = bites(lamb);
    for (const low of lows) {
      const [from, to] = [muzzle(low), muzzle(low + 0.16)];
      expect(x(to) - x(from)).toBeGreaterThan(0.15 * length);
      expect(y(from) - y(to)).toBeGreaterThan(0.15 * length);
      expect(distance(from, to)).toBeLessThan(0.5 * length);
      expect(turnOf(pose.matrix(BLADES, low + 0.12))).toBeGreaterThan(4);
      for (const [root] of pose.strokes(".rs-se-bl", low + 0.16)) {
        const lips = extreme(skull(low + 0.16), [0, 1]);
        for (const axis of [x, y])
          expect(Math.abs(axis(root as Point) - axis(lips))).toBeLessThan(3);
      }
    }
    const height = (t: Time) => pose.own(".rs-se-cu", t)[3];
    expect(height(0.2)).toBeCloseTo(1);
    for (const t of ["rest" as const, ...GRAZE.filter((s) => s > 0.42 && s < 3.4)])
      expect(height(t)).toBeLessThan(0.75);
  });

  it("FR-008: then one short lift, while the jaw chews and the tuft gets shorter", () => {
    const lamb = graze();
    const { pose, muzzle, skull } = lamb;
    const last = bites(lamb).at(-1) as number;
    const jerk = y(muzzle((bites(lamb)[0] as number) + 0.16));
    const up = runs(GRAZE, (t) => y(muzzle(t)) < jerk - 1).filter(({ is }) => is);
    expect(up).toHaveLength(1);
    expect(up[0]?.from).toBeGreaterThan(last);
    expect(up[0]?.to).toBeLessThan((up[0]?.from as number) + 0.75);
    /** How far the jaw reaches out of the skull. */
    const gape = (t: number) => {
      expect(pose.seen(JAW, "fill", t)).toBe(true);
      const free = outline(pose, JAW, t).filter((p) => !isInside(p, skull(t)));
      return Math.max(...free.map((p) => Math.min(...skull(t).map((q) => distance(p, q)))));
    };
    const [closed, half] = [gape(last), gape(last) + 1.2];
    expect(closed).toBeGreaterThan(0.5);
    const open = runs(GRAZE, (t) => gape(t) > half).filter(({ is }) => is);
    expect(open.filter((chew) => chew.to < last)).toHaveLength(5);
    expect(open.filter((chew) => chew.from > last)).toHaveLength(3);
    const tuft = (t: number) => Math.hypot(...pose.matrix(".rs-se-bl", t).slice(0, 2));
    expect(tuft(0.2)).toBeCloseTo(0);
    expectStrictlyDecreasing([0.6, 3, 3.3, 3.6].map(tuft));
    expect(tuft(3.6)).toBeLessThan(0.3);
  });

  it("FR-010: the pale head of white, and a black fleece that can be told from the darker face", () => {
    const colors = (morph: (typeof SHEEP_INFO)["morphs"][number]["id"]) => {
      const paint = painter(setup({ morph }).frame);
      const legs = [".rs-se-f1 > .rs-se-m", ".rs-se-h1 > .rs-se-m", ".rs-se-o"];
      return { fleece: paint(TRUNK), marks: paint(SKULL, ...EARS, ...legs) };
    };
    const [faced, white, black] = [colors("black-faced"), colors("white"), colors("black")];
    expect(contrast(faced.fleece, faced.marks)).toBeGreaterThan(8);
    expect(contrast(white.fleece, white.marks)).toBeLessThan(1.5);
    expect(channelSum(white.marks)).toBeGreaterThan(600);
    expect(channelSum(black.fleece)).toBeLessThan(300);
    expect(contrast(black.fleece, black.marks)).toBeGreaterThan(2);
    // A contrast is the same both ways
    for (const { fleece, marks } of [faced, black])
      expect(channelSum(marks)).toBeLessThan(channelSum(fleece));
  });

  it("FR-011: in mono, paper lines part the ear from the head and leg from leg", () => {
    for (const morph of ["black-faced", "black"] as const) {
      const pose = poseOf(setup({ morph, ...MONO }).frame);
      const [ear, head] = [pose.all(EARS[1] as string)[0], pose.all(SKULL)[0]];
      expect(isOver(ear as Element, head as Element)).toBe(true);
      const lined = [ear, head] as Element[];
      for (const id of ["f", "h"]) {
        const [far, near] = pose.all(`.rs-se-${id}1 > .rs-se-m`) as [Element, Element];
        expect(isOver(near, far)).toBe(true);
        lined.push(far, near);
        if (morph === "black") lined.push(...pose.all(`.rs-se-${id}2 > .rs-se-w`));
      }
      for (const part of lined) {
        expect(pose.value(part, "fill", 0)).toBe(MONO.color);
        expect(pose.value(part, "stroke", 0)).toBe(MONO.secondaryColor);
        expect(strokeWidth(pose, part, 0)).toBeGreaterThanOrEqual(1.2);
      }
    }
  });
});
