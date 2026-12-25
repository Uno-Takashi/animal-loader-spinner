import { describe, expect, it } from "vitest";
import {
  GRIFFON_VULTURE_INFO,
  type GriffonVultureBehavior,
  GriffonVultureSpinner,
} from "../../src/birds/griffon-vulture";
import { describeSpinnerContract } from "../contract";
import {
  appliedMotion,
  channels,
  expectStrictlyDecreasing,
  keyframes,
  lightness,
  spinnerSetup,
} from "../helpers";

// The requirements in specs/053-griffon-vulture/spec.md that can be verified from the structure. The
// look is verified with the videos and stills attached to the PR.
//
// Where a part is at a moment of the cycle is worked out here from the CSS and the artwork, as the browser
// does it: the pose of the keyframes (or of the static rule), around its origin, for the part and for
// everything it is in.

const setup = spinnerSetup(GriffonVultureSpinner);

const BEHAVIORS = ["spread-wings", "tuck"] as const;
const FINGERS = ["q1", "q2", "q3", "q4", "q5", "q6"];
const INNER = ["s1", "s2", "s3", "s4", "t1", "t2"];
const JOINTS = ["arm", "fore", "hand"];

type Point = [x: number, y: number];

interface Step {
  /** Percent of the period. */
  at: number;
  value: string;
}

/** Keeps what a function found for each element (the CSS of an element does not change). */
function remember<T>(find: (element: Element, css: string, name: string) => T) {
  const known = new WeakMap<Element, Map<string, T>>();
  return (element: Element, css: string, name: string): T => {
    const of = known.get(element) ?? new Map<string, T>();
    known.set(element, of);
    if (!of.has(name)) of.set(name, find(element, css, name));
    return of.get(name) as T;
  };
}

/** The keyframes as a list of times and declarations, in order of time. */
function timeline(css: string, name: string): Step[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time), value })),
    )
    .sort((a, b) => a.at - b.at);
}

/** When a motion leaves its first pose, first and last stands away from it, and is back. */
function away(css: string, name: string) {
  const steps = timeline(css, name);
  const moved = steps.flatMap((step, i) => (step.value === steps[0]?.value ? [] : [i]));
  expect(moved.length).toBeGreaterThan(0);
  const at = (index: number) => steps[index]?.at ?? Number.NaN;
  const [i, j] = [moved[0] ?? 0, moved.at(-1) ?? 0];
  return { from: at(i - 1), first: at(i), last: at(j), to: at(j + 1) };
}

/** The value of a property that the cascade gives an element (outside keyframes). */
const styled = remember((element, css, property): string | undefined => {
  let found: string | undefined;
  let best = 0;
  for (const [, selectors = "", body = ""] of css
    .replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "")
    .matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const value = new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1];
    if (value === undefined) continue;
    for (const selector of selectors.split(",").map((s) => s.trim())) {
      const weight = selector.split(".").length;
      if (element.matches(selector) && weight >= best) [found, best] = [value, weight];
    }
  }
  return found;
});

/** The keyframes of the motion of an element, if it has one, with their transforms. */
const poses = remember((element, css): { at: number; pose: Transform }[] | undefined => {
  const motion = appliedMotion(element, css)?.name;
  if (motion === undefined) return undefined;
  return timeline(css, motion).map(({ at, value }) => ({ at, pose: read(element, css, value) }));
});

interface Transform {
  x: number;
  y: number;
  turn: number;
  sx: number;
  sy: number;
}

function parse(value = ""): Transform {
  const numbers = (fn: string) =>
    (new RegExp(`${fn}\\(([^)]*)\\)`).exec(value)?.[1] ?? "").split(",").map(Number.parseFloat);
  const or = (n: number | undefined, other: number) =>
    n === undefined || Number.isNaN(n) ? other : n;
  const [both = Number.NaN] = numbers("scale");
  const [dx, dy] = numbers("translate");
  return {
    x: or(numbers("translateX")[0], or(dx, 0)),
    y: or(numbers("translateY")[0], or(dy, 0)),
    turn: or(numbers("rotate")[0], 0),
    sx: or(numbers("scaleX")[0], or(both, 1)),
    sy: or(numbers("scaleY")[0], or(both, 1)),
  };
}

function read(element: Element, css: string, value?: string): Transform {
  return parse(value?.replace("var(--rs-gv-f)", styled(element, css, "--rs-gv-f") ?? "none"));
}

/** The transform of an element at a time of the cycle (percent), or without motion. */
function transformAt(element: Element, css: string, at: number | "still"): Transform {
  const steps = at === "still" ? undefined : poses(element, css, "");
  if (at === "still" || steps === undefined) {
    return read(element, css, styled(element, css, "transform"));
  }
  const next = steps.find((step) => step.at >= at);
  const before = steps.filter((step) => step.at <= at).at(-1);
  const [a, b] = [before?.pose ?? parse(), next?.pose ?? parse()];
  const span = (next?.at ?? 0) - (before?.at ?? 0);
  // ease-in-out passes through the same poses as a straight line, a little earlier or later
  const share = span === 0 ? 0 : (at - (before?.at ?? 0)) / span;
  const mix = (key: keyof Transform) => a[key] + (b[key] - a[key]) * share;
  return { x: mix("x"), y: mix("y"), turn: mix("turn"), sx: mix("sx"), sy: mix("sy") };
}

/** The points of a shape as drawn: the ends and the control points of a path, the box of a circle. */
function drawn(shape: Element): Point[] {
  const number = (name: string) => Number(shape.getAttribute(name));
  if (shape.tagName !== "path") {
    const [cx, cy] = [number("cx"), number("cy")];
    const [rx, ry] =
      shape.tagName === "circle" ? [number("r"), number("r")] : [number("rx"), number("ry")];
    return [
      [cx - rx, cy],
      [cx + rx, cy],
      [cx, cy - ry],
      [cx, cy + ry],
    ];
  }
  const points: Point[] = [];
  let [x, y] = [0, 0];
  for (const [, command, rest = ""] of (shape.getAttribute("d") ?? "").matchAll(
    /([A-Z])([^A-Z]*)/g,
  )) {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "H" || command === "V") {
      [x, y] = command === "H" ? [n[0] ?? 0, y] : [x, n[0] ?? 0];
      points.push([x, y]);
    } else {
      expect("MLCZ").toContain(command);
      for (let i = 0; i + 1 < n.length; i += 2) {
        [x, y] = [n[i] ?? 0, n[i + 1] ?? 0];
        points.push([x, y]);
      }
    }
  }
  return points;
}

/** Where points of a shape are on the frame, or inside the group `within`. */
function placed(
  points: Point[],
  shape: Element,
  css: string,
  at: number | "still",
  within?: Element,
): Point[] {
  let result = points;
  for (
    let e: Element | null = shape;
    e && e.tagName !== "svg" && e !== within;
    e = e.parentElement
  ) {
    const element = e;
    const attribute = element.getAttribute("transform");
    if (attribute !== null) {
      expect(attribute).toBe("matrix(-1 0 0 1 100 0)");
      result = result.map(([x, y]) => [100 - x, y]);
      continue;
    }
    const { x: dx, y: dy, turn, sx, sy } = transformAt(element, css, at);
    const [ox = 0, oy = 0] = (styled(element, css, "transform-origin") ?? "")
      .split(" ")
      .map(Number.parseFloat)
      .map((n) => (Number.isNaN(n) ? 0 : n));
    const a = (turn * Math.PI) / 180;
    result = result.map(([x, y]) => {
      const [px, py] = [(x - ox) * sx, (y - oy) * sy];
      return [
        ox + dx + px * Math.cos(a) - py * Math.sin(a),
        oy + dy + px * Math.sin(a) + py * Math.cos(a),
      ];
    });
  }
  return result;
}

/** One rendered behavior, with where its parts are. */
function scene(behavior: GriffonVultureBehavior) {
  const { svg, css } = setup({ behavior });
  // The viewer's right wing and side of the ruff come after their mirror images
  const part = (name: string) =>
    [...(svg?.querySelectorAll(`.rs-gv-${name}`) ?? [])].at(-1) as Element;
  const trunk = part("trunk");
  return {
    svg,
    css,
    part,
    /** On the frame. */
    at: (name: string, time: number | "still") => placed(drawn(part(name)), part(name), css, time),
    /** Beside the body: without the motion of the body and the scale of the scene. */
    onBody: (name: string, time: number | "still") =>
      placed(drawn(part(name)), part(name), css, time, trunk),
    away: (name: string) => away(css, `rs-gv-${name}`),
  };
}

const xs = (points: Point[]) => points.map(([x]) => x);
const ys = (points: Point[]) => points.map(([, y]) => y);
const distance = ([a, b]: Point, [c, d]: Point) => Math.hypot(a - c, b - d);
const last = (points: Point[]) => points.at(-1) as Point;
const EVERY = Array.from({ length: 101 }, (_, i) => i);

/** The parts that move in a behavior, with the name of their keyframes. */
function motions(behavior: GriffonVultureBehavior): Record<string, string> {
  const { svg, css } = setup({ behavior });
  const found: Record<string, string> = {};
  for (const element of svg?.querySelectorAll("[class*=rs-gv-]") ?? []) {
    const name = appliedMotion(element, css)?.name;
    if (name) for (const part of element.classList) found[part.slice(6)] = name;
  }
  return found;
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
    const { svg, css } = setup();
    const found: Record<string, [count: number, fill: string, stroke: string]> = {};
    const token = (value = "") => /^var\(--rs-(\w+)\)$/.exec(value)?.[1] ?? value;
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      const painted = shape.classList.length > 0 ? shape : (shape.parentElement as Element);
      const name =
        (painted.classList[0] ?? "").slice(6) + (shape.matches(".rs-gv-alt") ? "-alt" : "");
      const paint = [styled(painted, css, "fill"), styled(painted, css, "stroke")].map(token);
      found[name] = [(found[name]?.[0] ?? 0) + 1, paint[0] ?? "", paint[1] ?? ""];
    }
    expect(found).toEqual({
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
    });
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
      expect(Math.max(...ys(bill)) - Math.min(...ys(bill))).toBeGreaterThan(8);
      // The hook hangs below the rest of the lower edge
      expect(Math.max(...ys(bill))).toBeGreaterThan(last(bill)[1] + 5);
      expect(Math.min(...xs(horn))).toBe(Math.min(...xs(bill)));
      expect(Math.max(...xs(horn))).toBeLessThan(
        (Math.min(...xs(bill)) + Math.max(...xs(bill))) / 2 + 2,
      );
    }
  });

  it("FR-001, SC-002: everything stays inside the frame for the whole cycle", () => {
    for (const behavior of BEHAVIORS) {
      const { svg, css } = scene(behavior);
      const shapes = [...(svg?.querySelectorAll("path,ellipse,circle") ?? [])];
      for (const at of [...EVERY.filter((i) => i % 2 === 0), "still"] as const) {
        for (const shape of shapes) {
          const half = shape.matches(".rs-gv-feather") ? 2 : 0; // half as wide as the stroke
          for (const [x, y] of placed(drawn(shape), shape, css, at)) {
            const where = `${behavior} ${shape.classList[0]} at ${at}`;
            expect(Math.min(x, y), where).toBeGreaterThan(half);
            expect(Math.max(x, y), where).toBeLessThan(100 - half);
          }
        }
      }
    }
  });

  it("FR-002: the wings are one drawing and its mirror image, with six separate fingers each", () => {
    const { svg, at } = scene("spread-wings");
    const [left, right] = svg?.querySelectorAll(".rs-gv-arm") ?? [];
    expect(left?.outerHTML).toBe(right?.outerHTML);
    expect(left?.parentElement?.getAttribute("transform")).toBe("matrix(-1 0 0 1 100 0)");
    expect(right?.parentElement?.getAttribute("transform")).toBeNull();
    expect(right?.querySelectorAll(".rs-gv-hand .rs-gv-q")).toHaveLength(FINGERS.length);
    // The arm carries the forearm, and the forearm the hand
    expect(right?.querySelector(".rs-gv-fore .rs-gv-hand")).not.toBeNull();
    // Open, the tips stand farther apart than a feather is wide (4), from the third outward
    const tips = FINGERS.map((finger) => last(at(finger, 45)));
    for (let i = 3; i < tips.length; i++) {
      expect(distance(tips[i - 1] as Point, tips[i] as Point), FINGERS[i]).toBeGreaterThan(4);
      expect(tips[i]?.[0]).toBeGreaterThan(tips[i - 1]?.[0] ?? Number.NaN);
    }
  });

  it("FR-002: every feather turns at its root", () => {
    const { css, part } = scene("spread-wings");
    for (const feather of [...FINGERS, ...INNER]) {
      const [x, y] = drawn(part(feather))[0] as Point;
      expect(styled(part(feather), css, "transform-origin"), feather).toBe(`${x}px ${y}px`);
    }
  });

  it("FR-003: the ruff stands behind the neck and at its sides, and is open in front down to the crop", () => {
    for (const behavior of BEHAVIORS) {
      const { part, onBody } = scene(behavior);
      const before = (a: string, b: string) =>
        Boolean(part(a).compareDocumentPosition(part(b)) & Node.DOCUMENT_POSITION_FOLLOWING);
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
      // The side lies beside the middle line, so most of the neck (4 to each side of it) is free
      const side = onBody("side", 0);
      expect(Math.min(...xs(side))).toBeGreaterThan(52);
      expect(Math.max(...xs(side))).toBeGreaterThan(60);
      // The neck ends on the darker crop, which shows below it (the cap of its stroke is 4 long)
      const base = onBody("neck", 0)[0] as Point;
      expect(Math.max(...ys(onBody("crop", 0)))).toBeGreaterThan(base[1] + 4 + 3);
      expect(Math.min(...ys(onBody("crop", 0)))).toBeLessThanOrEqual(base[1]);
      // It is higher behind than in front
      expect(Math.min(...ys(onBody("ruff", 0)))).toBeLessThan(Math.min(...ys(side)) - 5);
    }
  });

  it("FR-003, FR-005, FR-007: the neck stays in the ruff below and in the head above, at every moment", () => {
    for (const behavior of BEHAVIORS) {
      const { onBody, part } = scene(behavior);
      const [base] = drawn(part("neck"));
      for (const at of [...EVERY, "still"] as const) {
        const neck = onBody("neck", at);
        const head = onBody("head", at);
        const middle: Point = [
          (Math.min(...xs(head)) + Math.max(...xs(head))) / 2,
          (Math.min(...ys(head)) + Math.max(...ys(head))) / 2,
        ];
        expect(distance(neck[0] as Point, base as Point), `${behavior} base at ${at}`).toBeLessThan(
          0.1,
        );
        expect(distance(last(neck), middle), `${behavior} head at ${at}`).toBeLessThan(5);
      }
    }
  });

  it("FR-004, FR-008: the feet stand on the rock with three short toes forward, apart from each other, and nothing moves them", () => {
    for (const behavior of BEHAVIORS) {
      const { svg, css } = setup({ behavior });
      for (const foot of svg?.querySelectorAll(".rs-gv-foot, .rs-gv-rock") ?? []) {
        for (let e: Element | null = foot; e && e !== svg; e = e.parentElement) {
          expect(appliedMotion(e, css), behavior).toBeUndefined();
        }
      }
      const rock = drawn(svg?.querySelector(".rs-gv-rock") as Element);
      const feet = [...(svg?.querySelectorAll(".rs-gv-foot") ?? [])].map(drawn) as [
        Point[],
        Point[],
      ];
      expect(feet).toHaveLength(2);
      for (const foot of feet) {
        expect(foot).toHaveLength(8); // the leg and three toes, two points each
        const heel = foot[1] as Point;
        expect(Math.abs(heel[1] - Math.min(...ys(rock)))).toBeLessThan(1.5);
        for (const toe of [3, 5, 7]) {
          expect(foot[toe - 1]).toEqual(heel);
          expect(distance(foot[toe] as Point, heel)).toBeLessThan(5);
          expect(foot[toe]?.[1]).toBeGreaterThan(heel[1]);
        }
      }
      // A gap between the inner toes, wider than their stroke of 2.4
      expect(Math.min(...xs(feet[1])) - Math.max(...xs(feet[0]))).toBeGreaterThan(3.5);
    }
  });

  it("FR-004: a short dark tail closes the gap between the thighs, behind the legs, with the wings open too", () => {
    const { svg, part, at } = scene("spread-wings");
    const tail = part("tail");
    expect(tail.compareDocumentPosition(svg?.querySelector(".rs-gv-rock") as Element)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    for (const time of [0, 25, 45]) {
      const points = at("tail", time);
      // The body is notched up to y 71 between the thighs, which end at 46.5 and 53.5
      expect(Math.min(...ys(points))).toBeLessThan(71 - 4 - 2.5);
      expect(Math.min(...xs(points))).toBeLessThan(46.5);
      expect(Math.max(...xs(points))).toBeGreaterThan(53.5);
      expect(Math.max(...ys(points))).toBeGreaterThan(Math.max(...ys(at("body", time))));
    }
  });

  it("FR-005: it stands up first, opens from the shoulder outward, and folds from the hand inward", () => {
    const spread = scene("spread-wings");
    const [neck, body, arm, fore, hand, fan, slide] = [
      "long",
      "rise",
      "arm",
      "fore",
      "hand",
      "fan",
      "slide",
    ].map(spread.away) as ReturnType<typeof away>[] as [
      ReturnType<typeof away>,
      ReturnType<typeof away>,
      ReturnType<typeof away>,
      ReturnType<typeof away>,
      ReturnType<typeof away>,
      ReturnType<typeof away>,
      ReturnType<typeof away>,
    ];
    expect(neck.from).toBeLessThanOrEqual(body.from);
    expect(body.from).toBeLessThan(arm.from);
    expectStrictlyDecreasing([hand.from, fore.from, arm.from]);
    expectStrictlyDecreasing([hand.first, fore.first, arm.first]);
    expectStrictlyDecreasing([arm.last, fore.last, hand.last]);
    expectStrictlyDecreasing([neck.to, arm.to, fore.to, hand.to]);
    // The feathers fan out and close with the hand
    for (const feathers of [fan, slide]) {
      for (const moment of ["from", "first", "last", "to"] as const) {
        expect(Math.abs(feathers[moment] - hand[moment]), moment).toBeLessThanOrEqual(3);
      }
    }
    // The neck is still long until the wings are half folded
    expect(neck.last).toBeGreaterThan(hand.last);
    // Head and neck go up and down together
    expect(spread.away("stretch")).toEqual(neck);
  });

  it("FR-005: the neck stretches by more than half of the head's height, and the body rises a little", () => {
    const { at, onBody } = scene("spread-wings");
    const crown = (time: number) => Math.min(...ys(onBody("head", time)));
    for (const time of [22, 45, 80]) {
      expect(crown(0) - crown(time), `at ${time}`).toBeGreaterThan(7);
      expect(crown(0) - crown(time), `at ${time}`).toBeLessThan(12);
      const rise = Math.min(...ys(at("body", 0))) - Math.min(...ys(at("body", time)));
      expect(rise, `at ${time}`).toBeGreaterThan(1.5);
      expect(rise, `at ${time}`).toBeLessThan(4);
    }
  });

  it("FR-005, FR-006: the open wings are held for at least two seconds, without a beat", () => {
    const { css, away: when, at } = scene("spread-wings");
    for (const name of [...JOINTS, "fan", "slide"]) {
      const { first, last: end } = when(name);
      expect(((end - first) / 100) * 6, name).toBeGreaterThanOrEqual(2);
      const held = timeline(css, `rs-gv-${name}`).filter(
        (step) => step.at >= first && step.at <= end,
      );
      expect(held.length, name).toBeLessThanOrEqual(4); // one drift
      for (const { value } of held) {
        const { turn, x, y, sx, sy } = parse(value);
        expect(Math.abs(turn), `${name}: ${value}`).toBeLessThanOrEqual(4);
        expect([x, y, sx, sy], `${name}: ${value}`).toEqual([0, 0, 1, 1]);
      }
    }
    // No feather tip strays far while the wing is held
    for (const feather of [...FINGERS, ...INNER]) {
      const open = last(at(feather, 45));
      for (const time of EVERY.filter((i) => i >= 42 && i <= 76)) {
        expect(distance(last(at(feather, time)), open), `${feather} at ${time}`).toBeLessThan(4);
      }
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
    const reach = (time: number) =>
      Math.max(...FINGERS.map((finger) => last(at(finger, time))[0])) - 50;
    expect(reach(45)).toBeGreaterThan(2 * reach(0));
    expect(reach(45)).toBeGreaterThan(43);
    for (const finger of FINGERS) {
      const [root, tip] = at(finger, 45) as [Point, Point];
      expect(tip[1], finger).toBeGreaterThan(root[1] + 20); // they droop
      expect(tip[1], finger).toBeLessThan(80);
    }
  });

  it("FR-006: the wings only turn, they are not stretched", () => {
    const { css } = scene("spread-wings");
    for (const name of [...JOINTS, "fan", "slide"]) {
      for (const { value } of timeline(css, `rs-gv-${name}`)) {
        expect(value).not.toMatch(/scaleX|scale\(/);
        expect(parse(value).sy).toBeGreaterThan(0.8);
      }
    }
  });

  it("FR-007: the head sinks onto the ruff, which rises and closes under the chin, and the body settles over the legs", () => {
    const { css, at, onBody, away: when } = scene("tuck");
    const [head, neck, body] = ["sink", "short", "settle"].map(when) as [
      ReturnType<typeof away>,
      ReturnType<typeof away>,
      ReturnType<typeof away>,
    ];
    // The head starts both ways first
    expect(neck).toEqual(head);
    for (const name of ["settle", "hunch", "puff", "close"]) {
      expect(head.from, name).toBeLessThan(when(name).from);
      expect(head.last, name).toBeLessThan(when(name).last);
    }
    const low = (name: string, time: number) => Math.max(...ys(onBody(name, time)));
    const high = (name: string, time: number) => Math.min(...ys(onBody(name, time)));
    for (const time of [35, 50, 69]) {
      const sunk = high("head", time) - high("head", 0);
      expect(sunk).toBeGreaterThan(5);
      expect(sunk).toBeLessThan(9);
      // The two sides meet in the middle; before, the neck was between them
      expect(Math.min(...xs(onBody("side", time)))).toBeLessThan(50.5);
      // They cover the chin and all of the neck, and leave the eye free
      expect(high("side", time)).toBeLessThan(low("head", time) - 2);
      expect(low("side", time)).toBeGreaterThan((onBody("neck", time)[0] as Point)[1] + 4);
      expect(low("eye", time)).toBeLessThan(high("side", time) + 1);
      // The back of the ruff stands higher than before, and above the head
      expect(high("ruff", 0) - high("ruff", time)).toBeGreaterThan(1.5);
      expect(high("ruff", time)).toBeLessThan(high("head", time));
      // The hollow of the ruff is an edge around the crown, inside the ruff
      expect(high("hollow", time)).toBeLessThan(high("head", time));
      expect(high("hollow", time)).toBeGreaterThan(high("ruff", time));
      // The shoulders come up against the body
      const shrug = high("covert", 0) - high("covert", time);
      expect(shrug).toBeGreaterThan(2);
      expect(shrug).toBeLessThan(5);
      // The thighs reach the feet
      expect(Math.max(...ys(at("body", time)))).toBeGreaterThan((at("foot", time)[1] as Point)[1]);
    }
    expect(Math.max(...ys(at("body", 0)))).toBeLessThan((at("foot", 0)[1] as Point)[1]);

    // Two slow breaths while it is down, in which it only gets wider
    const down = timeline(css, "rs-gv-settle").filter(
      (s) => s.at >= body.first && s.at <= body.last,
    );
    const wide = down.filter((s) => parse(s.value).sx > 1);
    expect(wide).toHaveLength(2);
    expect(new Set(down.map((s) => parse(s.value).y)).size).toBe(1);
    for (const step of wide) {
      expect(parse(step.value).sx).toBeLessThan(1.06);
      expect(step.at).toBeGreaterThan(body.first);
      expect(step.at).toBeLessThan(body.last);
    }
  });

  it("FR-007: the tucked bird is drawn larger, so that it fills most of the height of the frame", () => {
    const { at } = scene("tuck");
    expect(Math.max(...ys(at("rock", 0))) - Math.min(...ys(at("head", 0)))).toBeGreaterThan(80);
  });

  it("SC-002: every motion ends in the pose it starts from", () => {
    const { css } = setup();
    const names = [...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1] ?? "");
    for (const name of names) {
      const steps = timeline(css, name);
      expect([steps[0]?.at, steps.at(-1)?.at], name).toEqual([0, 100]);
      expect(steps.at(-1)?.value, name).toBe(steps[0]?.value);
    }
  });

  it("FR-012: with reduced motion it stands with open wings, or with the head tucked in", () => {
    for (const [behavior, time] of [
      ["spread-wings", 45],
      ["tuck", 35],
    ] as const) {
      const { svg, css } = scene(behavior);
      for (const shape of svg?.querySelectorAll("path,ellipse,circle") ?? []) {
        const still = placed(drawn(shape), shape, css, "still");
        placed(drawn(shape), shape, css, time).forEach((point, i) => {
          expect(distance(point, still[i] as Point), `${behavior} ${shape.classList}`).toBeLessThan(
            2.5,
          );
        });
      }
    }
  });

  it("FR-005, FR-007: each behavior moves only its own parts; the wings stay folded while it is tucked in", () => {
    const spread = motions("spread-wings");
    for (const part of ["arm", "fore", "hand", "feather", "tips", "trunk", "top", "neck"]) {
      expect(spread, part).toHaveProperty(part);
    }
    for (const part of ["collar", "side", "wings"]) expect(spread).not.toHaveProperty(part);
    expect(motions("tuck")).toEqual({
      trunk: "rs-gv-settle",
      wings: "rs-gv-hunch",
      collar: "rs-gv-puff",
      side: "rs-gv-close",
      head: "rs-gv-sink",
      top: "rs-gv-sink",
      neck: "rs-gv-short",
      eye: "rs-gv-blink",
    });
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
