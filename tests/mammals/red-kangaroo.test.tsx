import { describe, expect, it } from "vitest";
import { RED_KANGAROO_INFO, RedKangarooSpinner } from "../../src/mammals/red-kangaroo";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/047-red-kangaroo/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.
//
// The pose at a time is worked out from the artwork and the CSS as a browser would do it, so that these tests
// fail when a foot slides or a joint comes apart, not only when a number is changed.

const setup = spinnerSetup(RedKangarooSpinner);

type Point = [number, number];
/** a c e / b d f, as in SVG. */
type Matrix = [number, number, number, number, number, number];

const times = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
const apply = (m: Matrix, [x, y]: Point): Point => [
  m[0] * x + m[2] * y + m[4],
  m[1] * x + m[3] * y + m[5],
];

/** The functions of a transform with their numbers: `[["rotate", [12]], ...]`. */
const functions = (text: string): [string, number[]][] =>
  [...text.matchAll(/(\w+)\(([^)]*)\)/g)].map(([, name = "", args = ""]) => [
    name,
    (args.match(/-?[\d.]+/g) ?? []).map(Number),
  ]);

function matrix(list: [string, number[]][]): Matrix {
  let m: Matrix = [1, 0, 0, 1, 0, 0];
  for (const [name, [a = 0, b = 0]] of list) {
    const turn = (a * Math.PI) / 180;
    const next: Record<string, Matrix> = {
      translate: [1, 0, 0, 1, a, b],
      translateX: [1, 0, 0, 1, a, 0],
      translateY: [1, 0, 0, 1, 0, a],
      scale: [a, 0, 0, a, 0, 0],
      scaleY: [1, 0, 0, a, 0, 0],
      rotate: [Math.cos(turn), Math.sin(turn), -Math.sin(turn), Math.cos(turn), 0, 0],
    };
    const step = next[name];
    if (!step) throw new Error(`teach the test ${name}()`);
    m = times(m, step);
  }
  return m;
}

/** The progress of cubic-bezier(x1, 0, x2, 1) at x. */
function bezier(x: number, x1: number, x2: number): number {
  let [low, high] = [0, 1];
  for (let i = 0; i < 40; i++) {
    const s = (low + high) / 2;
    if (3 * s * (1 - s) ** 2 * x1 + 3 * s * s * (1 - s) * x2 + s ** 3 < x) low = s;
    else high = s;
  }
  return 3 * low * low * (1 - low) + low ** 3;
}
const EASING: Record<string, (x: number) => number> = {
  linear: (x) => x,
  "ease-in": (x) => bezier(x, 0.42, 1),
  "ease-out": (x) => bezier(x, 0, 0.58),
  "ease-in-out": (x) => bezier(x, 0.42, 0.58),
};

/** What the last rule outside the keyframes gives the element for a property. */
function declared(element: Element, css: string, property: string): string | undefined {
  let value: string | undefined;
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  for (const [, selector = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const found = new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1];
    if (found && element.matches(selector.trim())) value = found;
  }
  return value;
}

/** The value of a property of the element as a function of the time in seconds, its motion included. */
function valueOf(element: Element, css: string, property: string): (time: number) => string {
  const motion = appliedMotion(element, css);
  const still = declared(element, css, property) ?? "";
  if (!motion) return () => still;
  const ease = new RegExp(`${motion.name} calc\\([^)]*\\)\\) ([\\w-]+) infinite`).exec(css)?.[1];
  const steps = [...keyframes(css, motion.name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, stops = "", body = ""]) =>
      stops.split(",").map((stop) => ({
        at: Number.parseFloat(stop) / 100,
        value: new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1] ?? "",
        ease: /animation-timing-function:([\w-]+)/.exec(body)?.[1] ?? ease ?? "",
      })),
    )
    .sort((a, b) => a.at - b.at);
  return (time) => {
    const now = ((((time - motion.delay) / motion.seconds) % 1) + 1) % 1;
    const next = Math.max(
      steps.findIndex((step) => step.at >= now),
      1,
    );
    const [from, to] = [steps[next - 1], steps[next]];
    if (!from || !to) throw new Error(`${motion.name} has no keyframe at ${now}`);
    const share = EASING[from.ease]?.((now - from.at) / (to.at - from.at)) ?? Number.NaN;
    const target = (to.value.match(/-?[\d.]+/g) ?? []).map(Number);
    let i = 0;
    return from.value.replace(/-?[\d.]+/g, (n) => {
      const a = Number(n);
      // Not String(): 1e-16 would be read as two numbers
      return (a + ((target[i++] ?? Number.NaN) - a) * share).toFixed(6);
    });
  };
}

/** From the coordinates the element is drawn in to those of the frame, by the time in seconds. */
function placeOf(element: Element, css: string): (time: number) => Matrix {
  const steps: ((time: number) => Matrix)[] = [];
  for (let e: Element | null = element; e && e.tagName !== "svg"; e = e.parentElement) {
    const drawn = matrix(functions(e.getAttribute("transform") ?? ""));
    const [ox = 0, oy = 0] = (declared(e, css, "transform-origin")?.match(/-?[\d.]+/g) ?? []).map(
      Number,
    );
    const moved = valueOf(e, css, "transform");
    const before = times(drawn, [1, 0, 0, 1, ox, oy]);
    steps.unshift((time) =>
      times(times(before, matrix(functions(moved(time)))), [1, 0, 0, 1, -ox, -oy]),
    );
  }
  return (time) => steps.map((step) => step(time)).reduce(times);
}

/** Points of the artwork, in the coordinates they are drawn in. */
const BALL: Point = [56, 91];
const TOE: Point = [70, 91];
const HEEL: Point = [42.4, 91];
const ANKLE: Point = [42.5, 86.4];
const KNEE: Point = [54.5, 71.7];
const HIP: Point = [43, 62];
const PALM: Point = [66.7, 67.8];
const MUZZLE: Point = [82, 29];

type Behavior = "hop" | "tail-walk" | "forearm-lick";

/** Where points of the body are, by the share of the cycle of one hop, one stride or one lick. */
function body(behavior: Behavior, seconds: number) {
  const { frame, css } = setup({ behavior });
  const first = (selector: string) => {
    const found = [...frame.querySelectorAll(selector)].find((e) => !e.closest(".rs-rk-far"));
    if (!found) throw new Error(`no ${selector}`);
    return found;
  };
  const at = (selector: string, point: Point) => {
    const place = placeOf(first(selector), css);
    return (share: number) => apply(place(share * seconds), point);
  };
  const links = [...frame.querySelectorAll(".rs-rk-t0,.rs-rk-ta,.rs-rk-tb,.rs-rk-tc")].map((link) =>
    placeOf(link, css),
  );
  const ground = first(".rs-rk-gr");
  const offset = valueOf(ground, css, "stroke-dashoffset");
  const scale = placeOf(ground, css)(0)[0];
  return {
    frame,
    css,
    at,
    ball: at(".rs-rk-r", BALL),
    toe: at(".rs-rk-r", TOE),
    heel: at(".rs-rk-m", HEEL),
    ankle: at(".rs-rk-m", ANKLE),
    knee: at(".rs-rk-s", KNEE),
    thigh: at(".rs-rk-h", HIP),
    hip: at(".rs-rk-k", HIP),
    palm: at(".rs-rk-w", PALM),
    muzzle: at(".rs-rk-d", MUZZLE),
    /** The underside of the tail at the beginning of each of its eight pieces, then the tip. */
    tail: (share: number) => {
      const places = links.map((link) => link(share * seconds));
      return [
        ...places.map((m) => ({ center: apply(m, [0, 0]), radius: 7 * Math.hypot(m[0], m[1]) })),
        { center: apply(places.at(-1) as Matrix, [8.5, 0]), radius: 0 },
      ];
    },
    /** How far the ground has moved to the left, in the coordinates of the frame. */
    passed: (share: number) => Number.parseFloat(offset(share * seconds)) * scale,
  };
}

const SHARES = Array.from({ length: 100 }, (_, i) => i / 100);
const between = (from: number, to: number) => SHARES.filter((t) => t >= from && t <= to);
/** The ground under the feet, in the frame. */
const GROUND = 91 * 0.89 + 9.5;
const x = (p: Point) => p[0];
const y = (p: Point) => p[1];

/** Fails unless the point moves back exactly as the ground does while it carries weight. */
function expectPlanted(
  point: (share: number) => Point,
  passed: (share: number) => number,
  from: number,
  to: number,
  slack: number,
) {
  const n = 20;
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    const ground = passed(t % 1) - passed(from) + (t >= 1 ? passed(0.9999) : 0);
    expect(Math.abs(x(point(from)) - ground - x(point(t % 1))), `slides at ${t}`).toBeLessThan(
      slack,
    );
    expect(Math.abs(y(point(t % 1)) - y(point(from))), `height at ${t}`).toBeLessThan(slack);
  }
}

describe("Red kangaroo", () => {
  describeSpinnerContract(RedKangarooSpinner, RED_KANGAROO_INFO, {
    spec: "047-red-kangaroo",
    scientificName: "Osphranter rufus",
    behaviors: { hop: 2.2, "tail-walk": 2, "forearm-lick": 5 },
    morphs: ["red", "blue-grey"],
    primary: "body",
    secondary: "belly",
  });

  it("FR-002, FR-010: two hind legs, two arms, two ears, one tail of eight pieces, and nothing unknown", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of frame.querySelectorAll("path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? shape.parentElement?.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-rk-gr": 1,
      // trunk, neck, head, two ears; two parts of two arms
      "rs-rk-f": 5 + 2 * 2,
      "rs-rk-lg": 2 * 3, // the ball of the foot, the foot and the shank
      "rs-rk-f rs-rk-th": 2,
      "rs-rk-ln": 2, // the edge of the thigh
      "rs-rk-ln rs-rk-ed": 2, // the line under the foot
      "rs-rk-dk": 3, // nose, toes
      "rs-rk-dk rs-rk-w": 2, // forepaws
      "rs-rk-be": 2,
      "rs-rk-t0": 1,
      "rs-rk-ta": 3,
      "rs-rk-tb": 2,
      "rs-rk-tc": 2,
      "rs-rk-ea": 1,
      "rs-rk-to": 1,
      "rs-rk-st": 1,
      "rs-rk-ln rs-rk-mo": 1,
      "rs-rk-ey": 1,
    });
  });

  it("FR-003: the tail is about three quarters of head and body, and tapers", () => {
    const { tail, at, muzzle } = body("forearm-lick", 5);
    const points = tail(0);
    const length = points
      .slice(1)
      .reduce(
        (sum, { center }, i) =>
          sum +
          Math.hypot(
            x(center) - x((points[i] as (typeof points)[0]).center),
            y(center) - y((points[i] as (typeof points)[0]).center),
          ),
        0,
      );
    const shoulder = at(".rs-rk-k", [57, 38])(0);
    const nape = at(".rs-rk-n", [63, 26])(0);
    const rump = at(".rs-rk-k", [39, 69])(0);
    const spine = [rump, shoulder, nape, muzzle(0)];
    const headAndBody = spine
      .slice(1)
      .reduce(
        (sum, p, i) => sum + Math.hypot(x(p) - x(spine[i] as Point), y(p) - y(spine[i] as Point)),
        0,
      );
    expect(length / headAndBody).toBeGreaterThan(0.6);
    expect(length / headAndBody).toBeLessThan(0.8);
    for (const [i, { radius }] of points.slice(1, 8).entries())
      expect(radius).toBeLessThan((points[i] as (typeof points)[0]).radius);
  });

  it("FR-004: both hind legs, and in the gaits both arms, always move together", () => {
    for (const behavior of ["hop", "tail-walk", "forearm-lick"] as const) {
      const { frame, css } = setup({ behavior });
      const pairs = ["r", "m", "s", "h", ...(behavior === "forearm-lick" ? [] : ["u", "e", "w"])];
      for (const part of pairs) {
        const [far, near] = frame.querySelectorAll(`.rs-rk-${part}`);
        expect(far?.closest(".rs-rk-far")).toBeTruthy();
        expect(near?.closest(".rs-rk-far")).toBeNull();
        expect(appliedMotion(far as Element, css)).toEqual(appliedMotion(near as Element, css));
      }
      if (behavior === "forearm-lick") continue;
      expect(appliedMotion(frame.querySelector(".rs-rk-r") as Element, css)).toBeDefined();
    }
  });

  it("FR-005: in the hop the feet stand still on the passing ground, then leave it, the toes last", () => {
    const { ball, toe, heel, passed } = body("hop", 1.1);
    expectPlanted(ball, passed, 0, 0.2, 0.7);
    expect(y(ball(0.1))).toBeCloseTo(GROUND, 0);
    // The toes push off after the heel and the ball have risen
    expect(y(heel(0.26))).toBeLessThan(GROUND - 5);
    expect(y(toe(0.28))).toBeGreaterThan(GROUND - 1);
    expect(y(ball(0.29))).toBeLessThan(GROUND - 1.5);
    // No part of the foot is under the ground, and in the air none is on it
    for (const t of SHARES) {
      const lowest = Math.max(y(toe(t)), y(ball(t)), y(heel(t)));
      expect(lowest, `foot at ${t}`).toBeLessThan(GROUND + 1.6);
      if (t > 0.45 && t < 0.9) expect(lowest, `foot at ${t}`).toBeLessThan(GROUND - 3);
    }
  });

  it("FR-005: the heel stays off the ground in the hop: only the forefoot lands", () => {
    const { heel } = body("hop", 1.1);
    for (const t of SHARES) expect(y(heel(t)), `heel at ${t}`).toBeLessThan(GROUND - 3);
  });

  it("FR-005: the body is lowest in the middle of the contact and highest in the flight", () => {
    const { hip } = body("hop", 1.1);
    const heights = SHARES.map((t) => y(hip(t)));
    expect(SHARES[heights.indexOf(Math.max(...heights))]).toBeCloseTo(0.15, 1);
    expect(SHARES[heights.indexOf(Math.min(...heights))]).toBeCloseTo(0.65, 1);
    const travel = Math.max(...heights) - Math.min(...heights);
    expect(travel).toBeGreaterThan(12);
    expect(travel).toBeLessThan(20);
  });

  it("FR-005: the legs trail behind first and then swing forward under the body", () => {
    const { ball, hip } = body("hop", 1.1);
    const ahead = (t: number) => x(ball(t)) - x(hip(t));
    expect(ahead(0.4)).toBeLessThan(-12);
    expect(ahead(0.48)).toBeLessThan(-22);
    expect(ahead(0.9)).toBeGreaterThan(8);
    const swing = between(0.5, 0.9).map(ahead);
    for (const [i, value] of swing.slice(1).entries())
      expect(value).toBeGreaterThan((swing[i] ?? 0) - 0.05);
  });

  it("FR-005: while the legs trail, shank and foot stay two parts with a bend at the ankle", () => {
    const { knee, ankle, ball, hip } = body("hop", 1.1);
    const direction = (p: Point, q: Point) =>
      (Math.atan2(y(q) - y(p), x(q) - x(p)) * 180) / Math.PI;
    for (const t of between(0.44, 0.58)) {
      const bend = direction(knee(t), ankle(t)) - direction(ankle(t), ball(t));
      const turned = ((bend % 360) + 360) % 360;
      expect(turned, `ankle at ${t}`).toBeGreaterThan(20);
      expect(turned, `ankle at ${t}`).toBeLessThan(75);
      // Stretched out behind, not hanging under the hip
      expect(x(ankle(t)), `ankle at ${t}`).toBeLessThan(x(hip(t)) - 12);
    }
    // The foot turns over in more than a blink: at no moment faster than 12 degrees in a hundredth of the hop
    for (const t of between(0.26, 0.6)) {
      const [a, b] = [direction(ankle(t), ball(t)), direction(ankle(t + 0.01), ball(t + 0.01))];
      expect(Math.abs(a - b), `foot at ${t}`).toBeLessThan(12);
    }
  });

  it("FR-006: the tail is held out behind: low on landing, high in the flight, never on the ground", () => {
    const { tail } = body("hop", 1.1);
    const tip = (t: number) => tail(t).at(-1)?.center as Point;
    const root = (t: number) => tail(t)[0]?.center as Point;
    for (const t of SHARES) {
      expect(x(root(t)) - x(tip(t)), `reach at ${t}`).toBeGreaterThan(30);
      for (const { center, radius } of tail(t))
        expect(y(center) + radius * 0.89).toBeLessThan(GROUND - 3);
    }
    expect(y(tip(0.12))).toBeGreaterThan(y(root(0.12)) + 8);
    expect(y(tip(0.6))).toBeLessThan(y(root(0.6)) + 1);
  });

  it("FR-006: the trunk leans forward, 20 to 35 degrees from the level", () => {
    const { at } = body("hop", 1.1);
    const [back, front] = [at(".rs-rk-k", HIP), at(".rs-rk-k", [57.8, 38.3])];
    for (const t of SHARES) {
      const [a, b] = [back(t), front(t)];
      const lean = (Math.atan2(y(a) - y(b), x(b) - x(a)) * 180) / Math.PI;
      expect(lean, `lean at ${t}`).toBeGreaterThan(18);
      expect(lean, `lean at ${t}`).toBeLessThan(35);
    }
  });

  it("FR-004: no joint comes apart, and knee and ankle bend the right way", () => {
    for (const [behavior, seconds] of [
      ["hop", 1.1],
      ["tail-walk", 2],
      ["forearm-lick", 5],
    ] as const) {
      const { at, thigh, hip, knee, ankle, ball } = body(behavior, seconds);
      // A part turns around the point where it meets the part before it
      for (const [part, before, point] of [
        ["s", "m", ANKLE],
        ["h", "s", KNEE],
        ["e", "u", [57.5, 52]],
        ["w", "e", [65, 60]],
        ["n", "k", [57, 38]],
        ["d", "n", [63, 26]],
      ] as [string, string, Point][]) {
        const [a, b] = [at(`.rs-rk-${part}`, point), at(`.rs-rk-${before}`, point)];
        for (const t of SHARES)
          expect(Math.hypot(x(a(t)) - x(b(t)), y(a(t)) - y(b(t))), `${part} at ${t}`).toBeLessThan(
            0.3,
          );
      }
      for (const t of SHARES) {
        const [h, k, a, b] = [hip(t), knee(t), ankle(t), ball(t)];
        const gap = Math.hypot(x(thigh(t)) - x(h), y(thigh(t)) - y(h));
        expect(gap, `${behavior}: hip at ${t}`).toBeLessThan(3);
        // The knee lies in front of the line from the ankle to the hip, the ankle behind the one from
        // the ball of the foot to the knee
        const side = (p: Point, q: Point, r: Point) =>
          (x(q) - x(p)) * (y(r) - y(p)) - (y(q) - y(p)) * (x(r) - x(p));
        expect(side(a, h, k), `${behavior}: knee at ${t}`).toBeGreaterThan(0);
        expect(side(b, k, a), `${behavior}: ankle at ${t}`).toBeLessThan(0);
      }
    }
  });

  it("FR-007: hands, tail and hind feet take the ground in that order and hold it", () => {
    const { ball, palm, tail, passed } = body("tail-walk", 2);
    const joint = (t: number) => tail(t)[5]?.center as Point;
    expectPlanted(palm, passed, 0.02, 0.6, 1.6);
    expectPlanted(joint, passed, 0.27, 0.7, 1);
    expectPlanted(ball, passed, 0.55, 1.18, 0.7);
    // The underside of the tail is on the ground while it is planted, and off it before and after
    const under = (t: number) =>
      Math.max(...tail(t).map(({ center, radius }) => y(center) + radius));
    for (const t of between(0.28, 0.69)) expect(under(t)).toBeGreaterThan(GROUND - 1);
    expect(under(0.85)).toBeLessThan(GROUND - 3);
    // When the hands land the tail is not down; it comes after them
    expect(y(joint(0))).toBeLessThan(y(joint(0.3)) - 2);
    // The hands leave before the tail does, and swing forward while it is in the air
    expect(y(palm(0.69))).toBeLessThan(y(palm(0.6)) - 0.7);
    expect(y(palm(0.73))).toBeLessThan(y(palm(0.6)) - 3);
    expect(x(palm(0.98))).toBeGreaterThan(x(palm(0.62)) + 15);
  });

  it("FR-007: both hind legs swing forward while hands and tail carry the body", () => {
    const { ball, toe, heel, hip } = body("tail-walk", 2);
    expect(x(ball(0.27)) - x(hip(0.27))).toBeLessThan(-3);
    expect(x(ball(0.55)) - x(hip(0.55))).toBeGreaterThan(14);
    for (const t of between(0.33, 0.48))
      expect(Math.max(y(ball(t)), y(heel(t))), `foot at ${t}`).toBeLessThan(GROUND - 1.5);
    for (const t of SHARES) expect(y(toe(t))).toBeLessThan(GROUND + 1.6);
    // The whole foot lies on the ground once it is set down
    for (const t of between(0.58, 0.82)) expect(y(heel(t))).toBeGreaterThan(GROUND - 1);
  });

  it("FR-007: the head is held low, with the muzzle under the back", () => {
    const { muzzle, hip } = body("tail-walk", 2);
    for (const t of SHARES) expect(y(muzzle(t))).toBeGreaterThan(y(hip(t)));
  });

  it("FR-008: only the near forearm is lifted and licked, and the kangaroo stands on feet and tail", () => {
    const { frame, css } = setup({ behavior: "forearm-lick" });
    for (const part of frame.querySelectorAll(
      ".rs-rk-r,.rs-rk-m,.rs-rk-s,.rs-rk-h,.rs-rk-b,.rs-rk-k,.rs-rk-t0,.rs-rk-ta,.rs-rk-tb,.rs-rk-tc,.rs-rk-far .rs-rk-u,.rs-rk-gr",
    ))
      expect(appliedMotion(part, css), part.getAttribute("class") ?? "").toBeUndefined();
    const { tail, heel, toe, at } = body("forearm-lick", 5);
    expect(y(heel(0))).toBeCloseTo(GROUND, 0);
    expect(y(toe(0))).toBeCloseTo(GROUND, 0);
    const down = tail(0).filter(({ center, radius }) => y(center) + radius > GROUND - 1.2);
    expect(down.length).toBeGreaterThanOrEqual(3);
    // Level before the chest
    const [elbow, wrist] = [at(".rs-rk-e", [57.5, 52])(0.5), at(".rs-rk-e", [65, 60])(0.5)];
    const slope = (Math.atan2(y(wrist) - y(elbow), x(wrist) - x(elbow)) * 180) / Math.PI;
    expect(Math.abs(slope)).toBeLessThan(20);
  });

  it("FR-008: the muzzle goes along the forearm three times, close to it, and the tongue shows only then", () => {
    const { frame, css, muzzle, at } = body("forearm-lick", 5);
    const [elbow, wrist] = [at(".rs-rk-e", [57.5, 52]), at(".rs-rk-e", [65, 60])];
    const licks = between(0.31, 0.71);
    for (const t of licks) {
      const [e, w, m] = [elbow(t), wrist(t), muzzle(t)];
      expect(x(m), `muzzle at ${t}`).toBeGreaterThan(x(e) - 1);
      expect(x(m), `muzzle at ${t}`).toBeLessThan(x(w) + 2);
      const along = (x(m) - x(e)) / (x(w) - x(e));
      expect(Math.abs(y(m) - (y(e) + (y(w) - y(e)) * along)), `gap at ${t}`).toBeLessThan(6);
    }
    const moves = licks.slice(1).map((t, i) => Math.sign(x(muzzle(t)) - x(muzzle(licks[i] ?? 0))));
    const turns = moves.filter((move, i) => i > 0 && move !== moves[i - 1]);
    expect(turns).toHaveLength(5); // there and back, three times
    const tongue = frame.querySelector(".rs-rk-to") as Element;
    const size = valueOf(tongue, css, "transform");
    const shown = (t: number) => Number(/scaleY\((-?[\d.]+)\)/.exec(size(t * 5))?.[1]);
    for (const t of between(0.34, 0.69)) expect(shown(t)).toBe(1);
    for (const t of [...between(0, 0.27), ...between(0.75, 0.99)]) expect(shown(t)).toBe(0);
    for (const behavior of ["hop", "tail-walk"] as const) {
      const other = setup({ behavior });
      const hidden = other.frame.querySelector(".rs-rk-to") as Element;
      expect(appliedMotion(hidden, other.css)).toBeUndefined();
      expect(declared(hidden, other.css, "transform")).toBe("scaleY(0)");
    }
  });

  it("SC-002: every part is where it began at the end of the cycle, and nothing jumps on the way", () => {
    for (const [behavior, seconds] of [
      ["hop", 1.1],
      ["tail-walk", 2],
      ["forearm-lick", 5],
    ] as const) {
      const { ball, palm, muzzle, knee, tail } = body(behavior, seconds);
      const tip = (t: number) => tail(t).at(-1)?.center as Point;
      for (const [name, point] of Object.entries({ ball, palm, muzzle, knee, tip }))
        for (const t of SHARES) {
          const [a, b] = [point(t), point((t + 0.01) % 1)];
          const step = Math.hypot(x(a) - x(b), y(a) - y(b));
          expect(step, `${behavior}: ${name} at ${t}`).toBeLessThan(3.2);
        }
    }
  });

  it("SC-002: the ground repeats without a jump: it moves by whole lengths of its pattern", () => {
    for (const behavior of ["hop", "tail-walk"] as const) {
      const { frame, css } = setup({ behavior });
      const ground = frame.querySelector(".rs-rk-gr") as Element;
      const pattern = (declared(ground, css, "stroke-dasharray") ?? "")
        .split(" ")
        .reduce((sum, dash) => sum + Number(dash), 0);
      const name = appliedMotion(ground, css)?.name ?? "";
      const offsets = [...keyframes(css, name).matchAll(/stroke-dashoffset:([\d.]+)/g)].map((m) =>
        Number(m[1]),
      );
      expect(offsets).toHaveLength(2);
      expect(offsets[0]).toBe(0);
      expect((offsets[1] ?? 0) / pattern).toBeGreaterThan(0);
      expect((offsets[1] ?? 0) % pattern).toBe(0);
    }
  });

  it("SC-002: nose, ears, tail and feet stay inside the frame", () => {
    for (const [behavior, seconds] of [
      ["hop", 1.1],
      ["tail-walk", 2],
      ["forearm-lick", 5],
    ] as const) {
      const { muzzle, at, tail, toe, palm } = body(behavior, seconds);
      const ears = [at(".rs-rk-d", [65, 3.6]), at(".rs-rk-q", [54, 4.5])];
      for (const t of SHARES) {
        const { center, radius } = tail(t).at(-2) as { center: Point; radius: number };
        const tip = tail(t).at(-1)?.center as Point;
        expect(x(tip) - radius * 0.86, `${behavior}: tail at ${t}`).toBeGreaterThan(0);
        expect(y(center)).toBeLessThan(96);
        for (const point of [muzzle, toe, palm, ...ears]) {
          expect(x(point(t)) + 2, `${behavior} at ${t}`).toBeLessThan(100);
          expect(y(point(t)) - 1, `${behavior} at ${t}`).toBeGreaterThan(0);
          expect(y(point(t)), `${behavior} at ${t}`).toBeLessThan(97);
        }
      }
    }
  });

  it("FR-009: white stripe and black nose on the face, light underside, dark paws", () => {
    const { frame } = setup();
    const value = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    expect(lightness(value("stripe"))).toBeGreaterThan(lightness(value("belly")));
    expect(lightness(value("belly"))).toBeGreaterThan(lightness(value("body")));
    expect(lightness(value("dark"))).toBeLessThan(lightness(value("far")));
    // Whitish shank and foot under a thigh in the body color, the far ones darker
    expect(lightness(value("leg"))).toBeGreaterThan(lightness(value("body")) + 15);
    expect(lightness(value("leg"))).toBeLessThan(lightness(value("belly")));
    expect(lightness(value("shin"))).toBeLessThan(lightness(value("leg")));
    expect(lightness(value("shin"))).toBeGreaterThan(lightness(value("far")));
    // Behind the corner of the mouth, toward the ear
    const head = frame.querySelector(".rs-rk-d") as Element;
    for (const part of [".rs-rk-st", ".rs-rk-ey", ".rs-rk-dk"])
      expect(head.querySelectorAll(part)).toHaveLength(1);
  });

  it("FR-011: mono cuts out the stripe, the eye, the inside of the ear, the edge of the thigh and the line under the foot only", () => {
    const { frame } = setup({ variant: "mono" });
    const paper = [...frame.style]
      .filter((name) => name.startsWith("--rs-") && name !== "--rs-paper")
      .filter((name) => /paper|canvas$/i.test(frame.style.getPropertyValue(name)))
      .map((name) => name.slice("--rs-".length));
    expect(paper.sort()).toEqual(["ear", "edge", "eye", "line", "stripe"]);
    // The line under the foot is for mono alone
    expect(setup().frame.style.getPropertyValue("--rs-edge")).toBe("transparent");
  });

  it("FR-011: ink stays between the eye and the stripe", () => {
    const { frame } = setup({ variant: "mono" });
    const eye = frame.querySelector(".rs-rk-ey") as Element;
    const [cx, cy, radius] = ["cx", "cy", "r"].map((name) => Number(eye.getAttribute(name)));
    // The upper edge of the stripe is the first line of its path
    const [ax = 0, ay = 0, bx = 0, by = 0] = (
      frame
        .querySelector(".rs-rk-st")
        ?.getAttribute("d")
        ?.match(/[\d.]+/g) ?? []
    ).map(Number);
    const distance =
      Math.abs((bx - ax) * ((cy ?? 0) - ay) - (by - ay) * ((cx ?? 0) - ax)) /
      Math.hypot(bx - ax, by - ay);
    expect(distance - (radius ?? 0)).toBeGreaterThan(1.5);
  });

  it("FR-011: the line under the foot is shorter than the foot, so that it cannot cut off the tail", () => {
    const { frame } = setup({ variant: "mono" });
    const [from = 0, , to = 0] = (
      frame
        .querySelector(".rs-rk-ed")
        ?.getAttribute("d")
        ?.match(/[\d.]+/g) ?? []
    ).map(Number);
    expect(from).toBeGreaterThan(HEEL[0] + 1);
    expect(to).toBeLessThan(BALL[0] - 4);
    expect(to - from).toBeGreaterThan(4);
  });
});
