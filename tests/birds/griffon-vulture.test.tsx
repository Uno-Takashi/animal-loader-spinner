import { describe, expect, it } from "vitest";
import {
  GRIFFON_VULTURE_INFO,
  type GriffonVultureBehavior,
  GriffonVultureSpinner,
} from "../../src/birds/griffon-vulture";
import { describeSpinnerContract } from "../contract";
import { channels, expectStrictlyDecreasing, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  apply,
  distance,
  expectSeamless,
  isOver,
  poseOf,
  turnOf,
} from "../pose";

// The requirements in specs/053-griffon-vulture/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GriffonVultureSpinner);

const BEHAVIORS = ["spread-wings", "tuck"] as const satisfies readonly GriffonVultureBehavior[];
const FINGERS = ["q1", "q2", "q3", "q4", "q5", "q6"];
const INNER = ["s1", "s2", "s3", "s4", "t1", "t2"];
const JOINTS = ["arm", "fore", "hand"] as const;
/** Every half percent of the cycle, which lasts six seconds in both behaviors. */
const EVERY = Array.from({ length: 200 }, (_, i) => i / 2);

const xs = (points: Point[]) => points.map(([x]) => x);
const ys = (points: Point[]) => points.map(([, y]) => y);
const low = (points: Point[]) => Math.max(...ys(points));
const high = (points: Point[]) => Math.min(...ys(points));
const last = (points: Point[]) => points.at(-1) as Point;

/** One rendered behavior. Times are percents of the cycle, or "rest". */
function scene(behavior: GriffonVultureBehavior) {
  const { frame, svg } = setup({ behavior });
  const pose = poseOf(frame);
  const time = (percent: Time) => (percent === "rest" ? percent : (percent / 100) * 6);
  // The viewer's right wing and side of the ruff come after their mirror images
  const part = (name: string) => pose.all(`.rs-gv-${name}`).at(-1) as Element;
  /** The outline in the frame. */
  const at = (name: string, percent: Time) => pose.strokes(part(name), time(percent)).flat();
  /** The matrix of a part in the group around it. */
  const own = (name: string, percent: Time) => pose.own(part(name), time(percent));
  /** How far a part has moved from its pivot. */
  const shift =
    (name: string, [x, y]: Point) =>
    (percent: Time) => {
      const [u, v] = apply(own(name, percent), [x, y]);
      return [u - x, v - y] as Point;
    };
  return {
    pose,
    svg: svg as SVGSVGElement,
    time,
    part,
    at,
    own,
    shift,
    turn: (name: string) => (percent: Time) => turnOf(own(name, percent)),
    /** Beside the body: without the motion of the body and the scale of the scene. */
    onBody: (name: string, percent: Time) => {
      const [sx, , , sy, x, y] = pose.matrix(part("trunk"), time(percent));
      return at(name, percent).map(([u, v]): Point => [(u - x) / sx, (v - y) / sy]);
    },
  };
}

/**
 * When a value leaves where it starts, when it has come nearly all the way, when it goes back, and when it is
 * there again, in percents of the cycle.
 */
function away(value: (percent: number) => number) {
  const times = Array.from({ length: 1000 }, (_, i) => i / 10);
  const moved = times.map((percent) => Math.abs(value(percent) - value(0)));
  const most = Math.max(...moved);
  expect(most).toBeGreaterThan(0);
  const beyond = (share: number) => times.filter((_, i) => (moved[i] as number) > most * share);
  const [out, open] = [beyond(0.01), beyond(0.85)];
  return { from: out[0], first: open[0], last: open.at(-1), to: out.at(-1) } as Record<
    "from" | "first" | "last" | "to",
    number
  >;
}

describe("Griffon vulture", () => {
  describeSpinnerContract(GriffonVultureSpinner, GRIFFON_VULTURE_INFO, {
    spec: "053-griffon-vulture",
    scientificName: "Gyps fulvus",
    behaviors: { "spread-wings": 6, tuck: 6 },
    morphs: ["normal"],
    primary: "body",
    secondary: "flight",
  });

  it("FR-001, FR-002, FR-008, FR-009: the artwork has the parts of the plan, in their colors, and nothing else", () => {
    const { pose } = scene("spread-wings");
    const { style } = setup().frame;
    const color = (token: string) => (token ? style.getPropertyValue(`--rs-${token}`) : undefined);
    const plan: Record<string, [count: number, fill: string, stroke: string]> = {
      tail: [1, "flight", ""],
      rock: [1, "rock", ""],
      foot: [2, "none", "bill"],
      feather: [12, "none", "flight"], // two wings of six fingers and six inner feathers
      "feather-alt": [12, "none", "vane"],
      covert: [6, "body", ""],
      tips: [6, "none", "tip"],
      body: [1, "body", ""],
      streak: [1, "none", "line"],
      ruff: [1, "ruff", ""],
      hollow: [1, "hollow", ""],
      crop: [1, "vane", ""],
      neck: [1, "none", "head"],
      head: [1, "head", ""],
      side: [2, "ruff", "tip"],
      rim: [1, "bill", "rim"],
      bill: [1, "bill", ""],
      horn: [1, "horn", ""],
      cere: [1, "none", "dark"],
      eye: [1, "eye", ""],
      pupil: [1, "dark", ""],
    };
    const found: Record<string, number> = {};
    for (const shape of pose.all("path,ellipse,circle,line,polygon,rect,use")) {
      const painted = shape.classList.length > 0 ? shape : (shape.parentElement as Element);
      const name =
        (painted.classList[0] ?? "").slice(6) + (shape.matches(".rs-gv-alt") ? "-alt" : "");
      found[name] = (found[name] ?? 0) + 1;
      const [, fill = "", stroke = ""] = plan[name] ?? [];
      expect(pose.value(painted, "fill", 0), name).toBe(fill === "none" ? fill : color(fill));
      expect(pose.value(painted, "stroke", 0), name).toBe(color(stroke));
    }
    expect(found).toEqual(Object.fromEntries(Object.entries(plan).map(([name, [n]]) => [name, n])));
  });

  it("FR-001: the hooked bill is part of the outline, beside the head, and its front half is horn", () => {
    for (const behavior of BEHAVIORS) {
      const { onBody } = scene(behavior);
      const [head, bill, horn] = ["head", "bill", "horn"].map((name) => onBody(name, 0)) as [
        Point[],
        Point[],
        Point[],
      ];
      expect(Math.min(...xs(bill))).toBeLessThan(Math.min(...xs(head)) - 5);
      expect(Math.max(...xs(bill))).toBeGreaterThan(Math.min(...xs(head)) + 1);
      expect(low(bill) - high(bill)).toBeGreaterThan(8);
      // The hook hangs below the lower edge
      const base = Math.max(...xs(bill));
      expect(low(bill)).toBeGreaterThan(low(bill.filter(([x]) => x > base - 4)) + 2);
      expect(Math.min(...xs(horn))).toBeCloseTo(Math.min(...xs(bill)));
      expect(Math.max(...xs(horn))).toBeLessThan((Math.min(...xs(bill)) + base) / 2 + 2);
    }
  });

  it("FR-001, SC-002: everything stays inside the frame for the whole cycle", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, time } = scene(behavior);
      for (const percent of [...EVERY.filter((i) => i % 2 === 0), "rest"] as const)
        for (const shape of pose.all("path,ellipse,circle")) {
          const half = shape.matches(".rs-gv-feather") ? 2 : 0; // half as wide as the stroke
          const { left, top, right, bottom } = pose.box(shape, time(percent));
          const where = `${behavior} ${shape.classList[0]} at ${percent}`;
          expect(Math.min(left, top), where).toBeGreaterThan(half);
          expect(Math.max(right, bottom), where).toBeLessThan(100 - half);
        }
    }
  });

  it("FR-002: the wings are one drawing and its mirror image, with six separate fingers each", () => {
    const { svg, at } = scene("spread-wings");
    const [left, right] = svg.querySelectorAll(".rs-gv-arm");
    expect(left?.outerHTML).toBe(right?.outerHTML);
    expect(left?.parentElement?.getAttribute("transform")).toBe("matrix(-1 0 0 1 100 0)");
    expect(right?.parentElement?.getAttribute("transform")).toBeNull();
    // The arm carries the forearm, the forearm the hand, and the hand the fingers
    expect(right?.querySelectorAll(".rs-gv-fore .rs-gv-hand .rs-gv-q")).toHaveLength(
      FINGERS.length,
    );
    // Open, the tips stand farther apart than a feather is wide (4), from the third outward
    const tips = FINGERS.map((finger) => last(at(finger, 45)));
    for (let i = 3; i < tips.length; i++) {
      expect(distance(tips[i - 1] as Point, tips[i] as Point), FINGERS[i]).toBeGreaterThan(4);
      expect(tips[i]?.[0]).toBeGreaterThan(tips[i - 1]?.[0] ?? Number.NaN);
    }
  });

  it("FR-002: every feather turns at its root, and the joints of the wing hold together", () => {
    const { pose, part, time } = scene("spread-wings");
    const roots = [...FINGERS, ...INNER].map((feather): [string, Point] => [
      feather,
      (
        part(feather)
          .getAttribute("d")
          ?.match(/[\d.]+/g) ?? []
      )
        .slice(0, 2)
        .map(Number) as Point,
    ]);
    for (const [name, point] of [...roots, ["fore", [67, 50.5]], ["hand", [78, 42.5]]] as [
      string,
      Point,
    ][]) {
      const carrier = part(name).parentElement as Element;
      for (const percent of [0, 25, 45, 85])
        expect(
          distance(
            pose.point(part(name), point, time(percent)),
            pose.point(carrier, point, time(percent)),
          ),
          `${name} at ${percent}`,
        ).toBeLessThan(0.01);
    }
  });

  it("FR-003: the ruff stands behind the neck and at its sides, and is open in front down to the crop", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, part, onBody } = scene(behavior);
      const before = (a: string, b: string) => isOver(part(b), part(a));
      for (const [a, b] of [
        ["ruff", "hollow"],
        ["hollow", "neck"],
        ["crop", "neck"],
        ["neck", "side"],
        ["head", "side"],
        ["side", "bill"],
      ] as const) {
        expect(before(a, b), `${a} behind ${b}`).toBe(true);
      }
      const [left, right] = pose.all(".rs-gv-side").map((side) => pose.box(side, "rest"));
      expect(left?.left).toBeCloseTo(100 - (right?.right ?? Number.NaN));
      expect(left?.right).toBeCloseTo(100 - (right?.left ?? Number.NaN));
      expect(left?.top).toBeCloseTo(right?.top ?? Number.NaN);
      // The side lies beside the middle line, so most of the neck (4 to each side of it) is free
      const side = onBody("side", 0);
      expect(Math.min(...xs(side))).toBeGreaterThan(52);
      expect(Math.max(...xs(side))).toBeGreaterThan(60);
      // The neck ends on the darker crop, which shows below it (the cap of its stroke is 4 long)
      const base = onBody("neck", 0)[0] as Point;
      expect(low(onBody("crop", 0))).toBeGreaterThan(base[1] + 4 + 3);
      expect(high(onBody("crop", 0))).toBeLessThanOrEqual(base[1] + 0.01);
      // It is higher behind than in front
      expect(high(onBody("ruff", 0))).toBeLessThan(high(side) - 5);
    }
  });

  it("FR-003, FR-005, FR-007: the neck stays in the ruff below and in the head above, at every moment", () => {
    for (const behavior of BEHAVIORS) {
      const { onBody } = scene(behavior);
      for (const percent of [...EVERY, "rest"] as const) {
        const neck = onBody("neck", percent);
        const head = onBody("head", percent);
        const middle: Point = [
          (Math.min(...xs(head)) + Math.max(...xs(head))) / 2,
          (high(head) + low(head)) / 2,
        ];
        const where = `${behavior} at ${percent}`;
        expect(distance(neck[0] as Point, [50, 52]), `base, ${where}`).toBeLessThan(0.1);
        expect(distance(last(neck), middle), `head, ${where}`).toBeLessThan(5);
      }
    }
  });

  it("FR-004, FR-008: the feet stand on the rock with three short toes forward, apart from each other, and nothing moves them", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, svg } = scene(behavior);
      for (const still of pose.all(".rs-gv-foot, .rs-gv-rock"))
        for (let e: Element | null = still; e && e !== svg; e = e.parentElement)
          expect(pose.motion(e), behavior).toBeUndefined();
    }
    const { pose } = scene("spread-wings");
    const rock = pose.box(".rs-gv-rock", 0);
    const feet = pose.all(".rs-gv-foot").map((foot) => pose.strokes(foot, 0));
    expect(feet).toHaveLength(2);
    for (const [leg, ...toes] of feet) {
      expect(toes).toHaveLength(3);
      const heel = last(leg as Point[]);
      expect(Math.abs(heel[1] - rock.top)).toBeLessThan(1.5);
      for (const toe of toes) {
        expect(toe[0]).toEqual(heel);
        expect(distance(last(toe), heel)).toBeLessThan(5);
        expect(last(toe)[1]).toBeGreaterThan(heel[1]);
      }
    }
    // A gap between the inner toes, wider than their stroke of 2.4
    const [left, right] = pose.all(".rs-gv-foot").map((foot) => pose.box(foot, 0));
    expect((right?.left ?? 0) - (left?.right ?? 99)).toBeGreaterThan(3.5);
  });

  it("FR-004: a short dark tail closes the gap between the thighs, behind the legs, with the wings open too", () => {
    const { part, at } = scene("spread-wings");
    expect(isOver(part("rock"), part("tail"))).toBe(true);
    for (const percent of [0, 25, 45]) {
      const points = at("tail", percent);
      // The body is notched up to y 71 between the thighs, which end at 46.5 and 53.5
      expect(high(points)).toBeLessThan(71 - 4 - 2.5);
      expect(Math.min(...xs(points))).toBeLessThan(46.5);
      expect(Math.max(...xs(points))).toBeGreaterThan(53.5);
      expect(low(points)).toBeGreaterThan(low(at("body", percent)));
    }
  });

  it("FR-005, SC-001: it stands up first, opens from the shoulder outward, and folds from the hand inward", () => {
    const { own, shift, turn } = scene("spread-wings");
    const neck = away((t) => own("neck", t)[3]);
    const body = away((t) => own("trunk", t)[5]);
    const [arm, fore, hand] = JOINTS.map((joint) => away(turn(joint))) as [
      typeof neck,
      typeof neck,
      typeof neck,
    ];
    expect(neck.from).toBeLessThanOrEqual(body.from);
    expect(body.from).toBeLessThan(arm.from);
    expectStrictlyDecreasing([hand.from, fore.from, arm.from]);
    expectStrictlyDecreasing([hand.first, fore.first, arm.first]);
    expectStrictlyDecreasing([arm.last, fore.last, hand.last]);
    expectStrictlyDecreasing([neck.to, arm.to, fore.to, hand.to]);
    // The feathers fan out and close with the hand
    for (const feathers of [away(turn("q6")), away((t) => own("tips", t)[5])])
      for (const moment of ["from", "first", "last", "to"] as const)
        expect(Math.abs(feathers[moment] - hand[moment]), moment).toBeLessThanOrEqual(4);
    // The neck is still long until the wings are half folded
    expect(neck.last).toBeGreaterThan(hand.last);
    // Head and neck go up and down together
    const rise = shift("top", [50, 38]);
    expect(away((t) => rise(t)[1])).toEqual(neck);
  });

  it("FR-005: the neck stretches by more than half of the head's height, and the body rises a little", () => {
    const { at, onBody } = scene("spread-wings");
    for (const percent of [22, 45, 80]) {
      const stretch = high(onBody("head", 0)) - high(onBody("head", percent));
      expect(stretch, `at ${percent}`).toBeGreaterThan(7);
      expect(stretch, `at ${percent}`).toBeLessThan(12);
      const rise = high(at("body", 0)) - high(at("body", percent));
      expect(rise, `at ${percent}`).toBeGreaterThan(1.5);
      expect(rise, `at ${percent}`).toBeLessThan(4);
    }
  });

  it("FR-005, FR-006: the open wings are held for at least two seconds, without a beat", () => {
    const { at, turn, own } = scene("spread-wings");
    const held = EVERY.filter((percent) => percent >= 42.5 && percent <= 76);
    expect((held.length / 200) * 6).toBeGreaterThanOrEqual(2);
    for (const percent of held) {
      for (const joint of [...JOINTS, ...FINGERS, ...INNER])
        expect(Math.abs(turn(joint)(percent)), `${joint} at ${percent}`).toBeLessThanOrEqual(4);
      expect(own("tips", percent)).toEqual([1, 0, 0, 1, 0, 0]);
      // No feather tip strays far
      for (const feather of [...FINGERS, ...INNER])
        expect(
          distance(last(at(feather, percent)), last(at(feather, 45))),
          `${feather} at ${percent}`,
        ).toBeLessThan(4);
    }
  });

  it("FR-002, FR-005: folded, every feather hangs beside the body; open, they reach almost to the frame", () => {
    for (const behavior of BEHAVIORS) {
      const { onBody } = scene(behavior);
      for (const feather of [...FINGERS, ...INNER]) {
        const [root, tip] = onBody(feather, 0) as [Point, Point];
        expect(tip[1] - root[1], `${behavior} ${feather}`).toBeGreaterThan(15);
        expect(tip[1], `${behavior} ${feather}`).toBeLessThan(80);
        expect(Math.abs(tip[0] - 50), `${behavior} ${feather}`).toBeLessThan(23);
      }
    }
    const { at } = scene("spread-wings");
    const reach = (percent: number) =>
      Math.max(...FINGERS.map((finger) => last(at(finger, percent))[0])) - 50;
    expect(reach(45)).toBeGreaterThan(2 * reach(0));
    expect(reach(45)).toBeGreaterThan(43);
    for (const finger of FINGERS) {
      const [root, tip] = at(finger, 45) as [Point, Point];
      expect(tip[1], finger).toBeGreaterThan(root[1] + 20); // they droop
      expect(tip[1], finger).toBeLessThan(80);
    }
  });

  it("FR-006: the wings only turn, they are not stretched", () => {
    const { own } = scene("spread-wings");
    for (const percent of EVERY)
      for (const name of [...JOINTS, ...FINGERS, ...INNER]) {
        const [a, b, c, d] = own(name, percent);
        expect(Math.hypot(a, b), `${name} at ${percent}`).toBeCloseTo(1);
        expect(Math.hypot(c, d), `${name} at ${percent}`).toBeGreaterThan(
          name.length === 2 ? 0.8 : 0.999, // a feather slides under the coverts
        );
      }
  });

  it("FR-007: the head sinks onto the ruff, which rises and closes under the chin, and the body settles over the legs", () => {
    const { at, onBody, own, shift } = scene("tuck");
    // The head starts both ways first
    const sink = shift("top", [50, 38]);
    const settle = shift("trunk", [50, 80]);
    const close = shift("side", [60, 48]);
    const head = away((t) => sink(t)[1]);
    expect(away((t) => own("neck", t)[3])).toEqual(head);
    for (const [name, value] of Object.entries({
      settle: (t: number) => settle(t)[1],
      hunch: (t: number) => own("wings", t)[5],
      puff: (t: number) => own("collar", t)[0],
      close: (t: number) => close(t)[0],
    })) {
      expect(head.from, name).toBeLessThan(away(value).from);
      expect(head.last, name).toBeLessThan(away(value).last);
    }
    for (const percent of [35, 50, 69]) {
      const now = (name: string) => onBody(name, percent);
      const sunk = high(now("head")) - high(onBody("head", 0));
      expect(sunk).toBeGreaterThan(5);
      expect(sunk).toBeLessThan(9);
      // The two sides meet in the middle; before, the neck was between them
      expect(Math.min(...xs(now("side")))).toBeLessThan(50.5);
      // They cover the chin and all of the neck, and leave the eye free
      expect(high(now("side"))).toBeLessThan(low(now("head")) - 2);
      expect(low(now("side"))).toBeGreaterThan((now("neck")[0] as Point)[1] + 4);
      expect(low(now("eye"))).toBeLessThan(high(now("side")) + 1);
      // The back of the ruff stands higher than before, and above the head
      expect(high(onBody("ruff", 0)) - high(now("ruff"))).toBeGreaterThan(1.5);
      expect(high(now("ruff"))).toBeLessThan(high(now("head")));
      // The hollow of the ruff is an edge around the crown, inside the ruff
      expect(high(now("hollow"))).toBeLessThan(high(now("head")));
      expect(high(now("hollow"))).toBeGreaterThan(high(now("ruff")));
      // The shoulders come up against the body
      const shrug = high(onBody("covert", 0)) - high(now("covert"));
      expect(shrug).toBeGreaterThan(2);
      expect(shrug).toBeLessThan(5);
      // The thighs reach the feet
      expect(low(at("body", percent))).toBeGreaterThan((at("foot", percent)[1] as Point)[1]);
    }
    expect(low(at("body", 0))).toBeLessThan((at("foot", 0)[1] as Point)[1]);
  });

  it("FR-007: tucked in, it takes two slow breaths, in which it only gets wider", () => {
    const { own, shift } = scene("tuck");
    const settle = shift("trunk", [50, 80]);
    const wide = EVERY.filter((percent) => own("trunk", percent)[0] > 1.015);
    const breaths = wide.filter((percent) => !wide.includes(percent - 0.5));
    expect(breaths).toHaveLength(2);
    expect((((breaths[1] ?? 0) - (breaths[0] ?? 0)) / 100) * 6).toBeGreaterThan(1);
    for (const percent of wide) {
      expect(own("trunk", percent)[0]).toBeLessThan(1.06);
      expect(settle(percent)[1]).toBeCloseTo(settle(35)[1]);
      expect(settle(percent)[1]).toBeGreaterThan(4);
    }
  });

  it("FR-007: the tucked bird is drawn larger, so that it fills most of the height of the frame", () => {
    const size = (behavior: GriffonVultureBehavior) => {
      const { at } = scene(behavior);
      return low(at("rock", 0)) - high(at("head", 0));
    };
    expect(size("tuck")).toBeGreaterThan(80);
    expect(size("tuck")).toBeGreaterThan(size("spread-wings") * 1.2);
  });

  it("FR-005, FR-007: the wings stay folded while it is tucked in, and the ruff is still while they open", () => {
    const tuck = scene("tuck").pose;
    for (const part of tuck.all(".rs-gv-arm, .rs-gv-arm *"))
      expect(tuck.motion(part), part.getAttribute("class") ?? "").toBeUndefined();
    const spread = scene("spread-wings").pose;
    for (const part of spread.all(".rs-gv-collar, .rs-gv-side, .rs-gv-wings"))
      expect(spread.motion(part), part.getAttribute("class") ?? "").toBeUndefined();
  });

  it("SC-002: nothing jumps at the seam", () => {
    for (const behavior of BEHAVIORS) expectSeamless(scene(behavior).pose);
  });

  it("FR-012: with reduced motion it stands with open wings, or with the head tucked in", () => {
    for (const [behavior, percent] of [
      ["spread-wings", 45],
      ["tuck", 35],
    ] as const) {
      const { pose, time } = scene(behavior);
      for (const shape of pose.all("path,ellipse,circle")) {
        const still = pose.strokes(shape, "rest").flat();
        pose
          .strokes(shape, time(percent))
          .flat()
          .forEach((point, i) =>
            expect(
              distance(point, still[i] as Point),
              `${behavior} ${shape.classList}`,
            ).toBeLessThan(2.5),
          );
      }
    }
  });

  it("FR-003, FR-009: the head is downy and pale, not pink; the flight feathers are darker than the coverts", () => {
    const token = (name: string) => setup().frame.style.getPropertyValue(`--rs-${name}`);
    const rgb = channels(token("head"));
    expect(Math.min(...rgb)).toBeGreaterThan(0xb0);
    expect(Math.max(...rgb) - Math.min(...rgb)).toBeLessThan(0x28);
    expectStrictlyDecreasing(
      ["ruff", "head", "tip", "hollow", "body", "vane", "flight"].map((n) => lightness(token(n))),
    );
  });

  it("FR-013: an adult's face: a golden brown eye with a dark pupil, a gray bill with a pale front half", () => {
    const token = (name: string) => setup().frame.style.getPropertyValue(`--rs-${name}`);
    const [r, g, b] = channels(token("eye"));
    expectStrictlyDecreasing([r, g, b]);
    expect(r).toBeGreaterThan(0xa0);
    expect(lightness(token("eye"))).toBeGreaterThan(2 * lightness(token("dark")));
    expect(lightness(token("horn"))).toBeGreaterThan(lightness(token("bill")) + 150);
    const gray = channels(token("bill"));
    expect(Math.max(...gray) - Math.min(...gray)).toBeLessThan(12);
  });

  it("FR-009: mono is one ink shape with the lines, the feather tips and the eye cut out", () => {
    const { style } = setup({ variant: "mono" }).frame;
    const of = (color: string) =>
      [...style]
        .filter((name) => style.getPropertyValue(name) === `var(--rs-${color})`)
        .map((name) => name.slice(5))
        .sort();
    expect(of("paper")).toEqual(["dark", "eye", "hollow", "line", "rim", "tip"]);
    expect(of("ink")).toEqual(
      ["bill", "body", "flight", "head", "horn", "rock", "ruff", "vane"].sort(),
    );
    // Only mono needs the bill cut out of the ruff
    expect(setup().frame.style.getPropertyValue("--rs-rim")).toBe("transparent");
  });
});
