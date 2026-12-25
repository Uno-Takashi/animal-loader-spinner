import { describe, expect, it } from "vitest";
import {
  EAGLE_OWL_INFO,
  type EagleOwlBehavior,
  type EagleOwlMorph,
  EagleOwlSpinner,
} from "../../src/birds/eagle-owl";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/055-eagle-owl/spec.md that can be verified from the structure. The artwork is put
// together here as a browser does it (static rules, keyframes, nested groups), so that the tests read where a part
// is on the screen. Between two keyframes the values are taken on the straight line. The look is verified with the
// videos and stills attached to the PR.

const setup = spinnerSetup(EagleOwlSpinner);
const BEHAVIORS = ["hoot", "head-turn", "blink"] as const satisfies readonly EagleOwlBehavior[];

type Point = [x: number, y: number];
/** A transform function with its numbers: translate and scale always have two. */
type Fn = [name: "translate" | "scale" | "rotate", a: number, b: number];
type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];

function functions(transform: string): Fn[] {
  return [...transform.matchAll(/([a-zA-Z]+)\(([^)]*)\)/g)].map(([, name = "", list = ""]) => {
    const [a = Number.NaN, b] = list.split(/[\s,]+/).map((n) => Number.parseFloat(n));
    if (name === "translateX") return ["translate", a, 0];
    if (name === "translateY") return ["translate", 0, a];
    if (name === "translate") return ["translate", a, b ?? 0];
    if (name === "scaleX") return ["scale", a, 1];
    if (name === "scaleY") return ["scale", 1, a];
    if (name === "scale") return ["scale", a, b ?? a];
    if (name === "rotate") return ["rotate", a, 0];
    throw new Error(`a transform the test cannot read: ${name}`);
  });
}

const times = ([a, b, c, d, e, f]: Matrix, [g, h, i, j, k, l]: Matrix): Matrix => [
  a * g + c * h,
  b * g + d * h,
  a * i + c * j,
  b * i + d * j,
  a * k + c * l + e,
  b * k + d * l + f,
];

function matrix(fns: Fn[], [ox, oy]: Point = [0, 0]): Matrix {
  let m: Matrix = [1, 0, 0, 1, ox, oy];
  for (const [name, a, b] of fns) {
    const [cos, sin] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    if (name === "translate") m = times(m, [1, 0, 0, 1, a, b]);
    else if (name === "scale") m = times(m, [a, 0, 0, b, 0, 0]);
    else m = times(m, [cos, sin, -sin, cos, 0, 0]);
  }
  return times(m, [1, 0, 0, 1, -ox, -oy]);
}

interface Step {
  /** Percent of the period. */
  at: number;
  value: string;
  fns: Fn[];
}

/** The keyframes as a list of times and transforms, in order of time. */
function timeline(css: string, name: string): Step[] {
  const steps = [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, at = "", value = ""]) =>
      at.split(",").map((time) => ({ at: Number.parseFloat(time), value, fns: functions(value) })),
    )
    .sort((a, b) => a.at - b.at);
  expect(steps[0]?.at, `${name} starts at 0 %`).toBe(0);
  expect(steps.at(-1)?.at, `${name} ends at 100 %`).toBe(100);
  return steps;
}

/** The transform at a percent of the period. */
function between(steps: Step[], percent: number): Fn[] {
  const i = Math.max(
    1,
    steps.findIndex((step) => step.at >= percent),
  );
  const [a, b] = [steps[i - 1], steps[i]];
  if (!a || !b) throw new Error(`no keyframes around ${percent} %`);
  const k = (percent - a.at) / (b.at - a.at);
  return a.fns.map(([name, x, y], n) => {
    const [other, u, v] = b.fns[n] as Fn;
    if (other !== name) throw new Error(`${name} cannot turn into ${other}`);
    return [name, x + (u - x) * k, y + (v - y) * k];
  });
}

/** What the cascade leaves of a property on an element: more classes win, then the later rule. */
function declared(element: Element, css: string, property: string): string | undefined {
  let [found, classes]: [string | undefined, number] = [undefined, 0];
  for (const [, selectors = "", body = ""] of css
    .replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "")
    .matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const value = new RegExp(`(?:^|;)${property}:([^;]*)`).exec(body)?.[1];
    if (value === undefined) continue;
    for (const selector of selectors.split(",").map((s) => s.trim())) {
      const count = selector.split(".").length - 1;
      if (count >= classes && element.matches(selector)) [found, classes] = [value, count];
    }
  }
  return found;
}

/** The points of a path (curves in 16 steps) or the outline of a circle, in its own coordinates. */
function outline(element: Element): Point[] {
  const num = (name: string) => Number(element.getAttribute(name) ?? 0);
  if (element.tagName === "circle") {
    return Array.from({ length: 32 }, (_, i) => [
      num("cx") + num("r") * Math.cos((i * Math.PI) / 16),
      num("cy") + num("r") * Math.sin((i * Math.PI) / 16),
    ]);
  }
  const points: Point[] = [];
  for (const [, command = "", list = ""] of (element.getAttribute("d") ?? "").matchAll(
    /([A-Z])([^A-Z]*)/g,
  )) {
    const n = (list.match(/-?(?:\d*\.)?\d+/g) ?? []).map(Number);
    const [x, y] = points.at(-1) ?? [0, 0];
    if (command === "V") points.push([x, n[0] as number]);
    else if (command === "H") points.push([n[0] as number, y]);
    else if (command === "A") {
      // Only the upper half of a circle is drawn with an arc: the top of the lids.
      const [r = 0, , , , , end = 0, level = 0] = n;
      expect([end - x, level]).toEqual([2 * r, y]);
      for (const i of range(1, 16)) {
        const angle = Math.PI * (1 - i / 16);
        points.push([x + r + r * Math.cos(angle), y - r * Math.sin(angle)]);
      }
    } else if (command !== "Z") {
      const size = { M: 1, L: 1, Q: 2, C: 3 }[command];
      if (!size) throw new Error(`a path command the test cannot read: ${command}`);
      for (let i = 0; i < n.length; i += size * 2) {
        let from = points.at(-1) ?? [0, 0];
        if (size === 1) from = [n[i] as number, n[i + 1] as number];
        const curve = [
          from,
          ...Array.from({ length: size }, (_, k) => n.slice(i + 2 * k, i + 2 * k + 2) as Point),
        ];
        for (let k = 1; k <= (size === 1 ? 1 : 16); k++) {
          // de Casteljau
          let level = curve;
          const t = size === 1 ? 1 : k / 16;
          while (level.length > 1) {
            level = level
              .slice(1)
              .map(([u, v], j) => [
                (level[j] as Point)[0] * (1 - t) + u * t,
                (level[j] as Point)[1] * (1 - t) + v * t,
              ]);
          }
          points.push(level[0] as Point);
        }
      }
    }
  }
  return points;
}

/** The lines of a path of separate strokes, each from its first to its last point. */
function strokes(element: Element, at: (e: Element) => Matrix): [Point, Point][] {
  const m = at(element);
  return (element.getAttribute("d") ?? "").split(/(?=M)/).map((d) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const points = outline(path).map((p) => apply(m, p));
    return [points[0] as Point, points.at(-1) as Point];
  });
}

const apply = ([a, b, c, d, e, f]: Matrix, [x, y]: Point): Point => [
  a * x + c * y + e,
  b * x + d * y + f,
];

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
  x: number;
  y: number;
}

function box(points: Point[]): Box {
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  return {
    left,
    right,
    top,
    bottom,
    width: right - left,
    height: bottom - top,
    x: (left + right) / 2,
    y: (top + bottom) / 2,
  };
}

/** The spinner in one behavior: where its parts are at a percent of the cycle, or at rest (no percent). */
function scene(behavior: EagleOwlBehavior) {
  const { frame, svg, css } = setup({ behavior });
  /** How each element is moved, worked out once: its origin, its keyframes and its static transform. */
  const known = new Map<Element, { origin: Point; steps?: Step[]; still: Fn[] }>();
  const link = (e: Element) => {
    let found = known.get(e);
    if (!found) {
      const motion = appliedMotion(e, css);
      const [ox = 0, oy = 0] = (declared(e, css, "transform-origin") ?? "0 0")
        .split(" ")
        .map((n) => Number.parseFloat(n));
      found = {
        origin: [ox, oy],
        steps: motion && timeline(css, motion.name),
        still: functions(declared(e, css, "transform") ?? e.getAttribute("transform") ?? ""),
      };
      known.set(e, found);
    }
    return found;
  };
  const matrixAt =
    (percent?: number) =>
    (element: Element): Matrix => {
      let m: Matrix = [1, 0, 0, 1, 0, 0];
      for (let e: Element | null = element; e && e !== svg; e = e.parentElement) {
        const { origin, steps, still } = link(e);
        const own = steps && percent !== undefined ? between(steps, percent) : still;
        m = times(matrix(own, origin), m);
      }
      return m;
    };
  const all = (selector: string) => [...frame.querySelectorAll(selector)];
  const one = (selector: string) => {
    const element = frame.querySelector(selector);
    if (!element) throw new Error(`nothing is ${selector}`);
    return element;
  };
  const points = (element: Element, percent?: number) => {
    const m = matrixAt(percent)(element);
    return outline(element).map((p) => apply(m, p));
  };
  return {
    css,
    all,
    one,
    points,
    lines: (selector: string, percent?: number) => strokes(one(selector), matrixAt(percent)),
    /** The box of the first element a selector finds. */
    box: (selector: string, percent?: number) => box(points(one(selector), percent)),
    motion: (selector: string) => appliedMotion(one(selector), css)?.name,
  };
}

/** Percents from `from` to `to`, and with them all moments the tests look at. */
const range = (from: number, to: number, step = 1) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

const CHEST_STREAKS = ".rs-eo-chest > .rs-eo-streak";
const TRUNK = ".rs-eo-chest > .rs-eo-body";
const TAIL = ".rs-eo-tail .rs-eo-body";

const PARTS = [
  "trunk",
  "tail",
  "chest",
  "head",
  "skull",
  "throat",
  "disc",
  "el",
  "er",
  "iris",
  "pupil",
  "bill",
  "tl",
  "tr",
  "nape",
  "lid",
  "rim",
];

/** The parts that move in a behavior, with the name of their keyframes. */
function moving(behavior: EagleOwlBehavior): Record<string, string> {
  const s = scene(behavior);
  return Object.fromEntries(
    PARTS.flatMap((part) => {
      const name = s.motion(`.rs-eo-${part}`);
      return name ? [[part, name]] : [];
    }),
  );
}

/** How far the tail points above the level, in degrees, from its root to its end. */
function tailAngle(s: ReturnType<typeof scene>, percent?: number): number {
  const lines = s.lines(".rs-eo-tail .rs-eo-streak", percent);
  const middle = ([[a, b], [c, d]]: [Point, Point]): Point => [(a + c) / 2, (b + d) / 2];
  const [end, root] = [middle(lines[0] as [Point, Point]), middle(lines.at(-1) as [Point, Point])];
  return (Math.atan2(root[1] - end[1], root[0] - end[0]) * 180) / Math.PI;
}

describe("Eurasian eagle-owl", () => {
  describeSpinnerContract(EagleOwlSpinner, EAGLE_OWL_INFO, {
    spec: "055-eagle-owl",
    scientificName: "Bubo bubo",
    behaviors: { hoot: 3.2, "head-turn": 5, blink: 4.8 },
    morphs: ["normal", "siberian"],
    primary: "body",
    secondary: "wing",
  });

  it("FR-001: it calls leaning forward with the tail raised, and else sits upright with the tail down", () => {
    const lean: Record<string, number> = {};
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      for (const t of [undefined, ...range(0, 100, 5)]) {
        const angle = tailAngle(s, t);
        if (behavior === "hoot") {
          expect(angle).toBeGreaterThan(15);
          expect(angle).toBeLessThan(45);
        } else {
          expect(angle).toBeLessThan(-30);
          expect(angle).toBeGreaterThan(-80);
        }
      }
      // The tail joins the trunk, and the head sits on it.
      const [trunk, tail, skull] = [s.box(TRUNK), s.box(TAIL), s.box(".rs-eo-skull")];
      expect(tail.right).toBeGreaterThan(trunk.left + 8);
      expect(skull.bottom).toBeGreaterThan(trunk.top + 8);
      expect(skull.x).toBeGreaterThan(trunk.x);
      expect(skull.left).toBeLessThan(trunk.right);
      lean[behavior] = trunk.height / trunk.width;
    }
    expect(lean.hoot).toBeLessThan(1);
    expect(lean.blink).toBeGreaterThan(1.1);
    expect(lean["head-turn"]).toBe(lean.blink);
  });

  it("FR-002: a tuft on each corner of the head, in a V, that does not move by itself", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const skull = s.box(".rs-eo-skull");
      const tufts = [
        s.points(s.one(".rs-eo-tl .rs-eo-tip")),
        s.points(s.one(".rs-eo-tr .rs-eo-tip")),
      ];
      for (const [i, points] of tufts.entries()) {
        const side = i === 0 ? -1 : 1;
        const tip = points.reduce((a, b) => (b[1] < a[1] ? b : a));
        const foot = points.reduce((a, b) => (b[1] > a[1] ? b : a));
        // It leans outwards, stands clear of the head, and has its foot on the outer half of its side.
        expect((tip[0] - foot[0]) * side).toBeGreaterThan(3);
        expect(tip[1]).toBeLessThan(skull.top - 8);
        expect(foot[1]).toBeGreaterThan(skull.top);
        expect((foot[0] - skull.x) * side).toBeGreaterThan(skull.width / 4);
        expect((foot[0] - skull.x) * side).toBeLessThan(skull.width / 2);
      }
      if (behavior !== "head-turn") {
        expect(s.motion(".rs-eo-tl")).toBeUndefined();
        expect(s.motion(".rs-eo-tr")).toBeUndefined();
      }
    }
  });

  it("FR-003: two eyes in the face, to each side of the bill, with a round pupil that never rolls", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const [disc, bill] = [s.box(".rs-eo-disc"), s.box(".rs-eo-bill")];
      const eyes = s.all(".rs-eo-iris").map((e) => box(s.points(e)));
      expect(eyes).toHaveLength(2);
      const [left, right] = eyes as [Box, Box];
      expect(left.right).toBeLessThan(bill.x);
      expect(right.left).toBeGreaterThan(bill.x);
      expect(bill.x - left.x).toBeCloseTo(right.x - bill.x, 5);
      for (const eye of eyes) {
        expect(eye.left).toBeGreaterThan(disc.left);
        expect(eye.right).toBeLessThan(disc.right);
        expect(eye.top).toBeGreaterThan(disc.top);
        expect(eye.bottom).toBeLessThan(disc.bottom);
        expect(eye.width).toBeCloseTo(eye.height, 5);
      }
      for (const [i, e] of s.all(".rs-eo-pupil").entries()) {
        const [pupil, eye] = [box(s.points(e)), eyes[i] as Box];
        expect(pupil.x).toBeCloseTo(eye.x, 5);
        expect(pupil.y).toBeCloseTo(eye.y, 5);
        expect(pupil.width / eye.width).toBeGreaterThan(0.4);
        expect(pupil.width / eye.width).toBeLessThan(0.7);
        expect(appliedMotion(e, s.css)).toBeUndefined();
      }
      for (const e of s.all(".rs-eo-iris")) expect(appliedMotion(e, s.css)).toBeUndefined();
    }
  });

  it("FR-004: streaks run down the chest, and bars cross the tail", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const streaks = s.lines(CHEST_STREAKS);
      expect(streaks.length).toBeGreaterThanOrEqual(5);
      for (const [[a, b], [c, d]] of streaks) expect(d - b).toBeGreaterThan(Math.abs(c - a));
      const bars = s.lines(".rs-eo-tail .rs-eo-streak");
      expect(bars.length).toBeGreaterThanOrEqual(3);
      const axis = (tailAngle(s) * Math.PI) / 180;
      for (const [[a, b], [c, d]] of bars) {
        const along = (c - a) * Math.cos(axis) + (d - b) * Math.sin(axis);
        const length = Math.hypot(c - a, d - b);
        expect(Math.abs(along) / length).toBeLessThan(0.35);
        expect(length).toBeGreaterThan(4);
      }
    }
  });

  it("FR-004, FR-006: the markings and the bill stand out dark in both birds", () => {
    for (const morph of ["normal", "siberian"] as const) {
      const color = (token: string) =>
        lightness(setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`));
      expect(color("body") - color("mark")).toBeGreaterThan(150);
      expect(color("wing") - color("mark")).toBeGreaterThan(100);
      expect(color("face") - color("bill")).toBeGreaterThan(250);
    }
  });

  it("FR-005: two feathered feet with three claws each stand on the rock, and stay there", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const rock = s.points(s.one(".rs-eo-rock"));
      const ground = (x: number) => {
        for (const [i, [bx, by]] of rock.slice(1).entries()) {
          const [ax, ay] = rock[i] as Point;
          if (ax <= x && x <= bx) return ay + ((by - ay) * (x - ax)) / (bx - ax);
        }
        throw new Error(`no rock at ${x}`);
      };
      const legs = s.all(".rs-eo-leg").map((e) => {
        const [points, { top, bottom }] = [s.points(e), box(s.points(e))];
        return { ...box(points.filter(([, y]) => y > bottom - 3)), top };
      });
      expect(legs).toHaveLength(2);
      const claws = s.lines(".rs-eo-claw");
      expect(claws).toHaveLength(6);
      for (const leg of legs) {
        expect(leg.bottom).toBeGreaterThan(ground(leg.x));
        expect(leg.bottom).toBeLessThan(ground(leg.x) + 4);
        // It reaches into the trunk above.
        expect(leg.top).toBeLessThan(s.box(TRUNK).bottom - 4);
        expect(
          claws.filter(([[x, y]]) => x > leg.left && x < leg.right && y < leg.bottom + 0.5),
        ).toHaveLength(3);
      }
      for (const [, [x, y]] of claws) {
        expect(y).toBeGreaterThan(ground(x));
        expect(y).toBeLessThan(ground(x) + 4);
      }
      for (const part of s.all(".rs-eo-leg,.rs-eo-claw,.rs-eo-rock")) {
        for (let e: Element | null = part; e; e = e.parentElement) {
          expect(appliedMotion(e, s.css)).toBeUndefined();
        }
      }
    }
  });

  it("FR-006: the bill is small and points down, in the middle of the face", () => {
    const s = scene("hoot");
    const [bill, skull] = [s.box(".rs-eo-bill"), s.box(".rs-eo-skull")];
    expect(bill.width).toBeLessThan(skull.width / 5);
    expect(bill.height).toBeLessThan(skull.height / 2);
    expect(bill.height).toBeGreaterThan(1.5 * bill.width);
    expect(bill.x).toBeCloseTo(skull.x, 5);
    const points = s.points(s.one(".rs-eo-bill"));
    const below = points.filter(([, y]) => y > bill.top + bill.height * 0.9);
    expect(box(below).width).toBeLessThan(bill.width / 2);
  });

  it("FR-007: with each call the throat swells, stays full, and goes down; the tail follows", () => {
    expect(moving("hoot")).toEqual({
      tail: "rs-eo-lift",
      chest: "rs-eo-puff",
      head: "rs-eo-bow",
      throat: "rs-eo-swell",
    });
    const s = scene("hoot");
    const seconds = (percent: number) => (percent / 100) * 3.2;
    const throat = timeline(s.css, "rs-eo-swell").map((k) => ({
      at: k.at,
      size: k.fns[0]?.[2] ?? 0,
    }));
    const full = throat.filter((k) => k.size === 1).map((k) => k.at);
    const [first = Number.NaN, last = Number.NaN] = [full[0], full.at(-1)];
    const small = Math.min(...throat.map((k) => k.size));
    const start = throat.filter((k) => k.size === small && k.at < first).at(-1)?.at ?? Number.NaN;
    const down = throat.find((k) => k.size === small && k.at > last)?.at ?? Number.NaN;
    for (const time of [seconds(first - start), seconds(down - last)]) {
      expect(time).toBeGreaterThan(0.4);
      expect(time).toBeLessThan(0.65);
    }
    expect(seconds(last - first)).toBeGreaterThan(0.5);
    for (const k of throat.filter(({ at }) => at >= first && at <= last)) {
      expect(k.size).toBeGreaterThan(0.7);
    }

    const tail = timeline(s.css, "rs-eo-lift").map((k) => ({ at: k.at, turn: k.fns[0]?.[1] ?? 0 }));
    const most = Math.max(...tail.map((k) => k.turn));
    expect(most).toBeGreaterThanOrEqual(8);
    expect(most).toBeLessThanOrEqual(15);
    expect(Math.min(...tail.map((k) => k.turn))).toBe(0);
    const up = tail.filter((k) => k.turn === most).map((k) => k.at);
    const rises = tail.filter((k) => k.turn === 0 && k.at < (up[0] ?? 0)).at(-1)?.at ?? Number.NaN;
    const back = tail.find((k) => k.turn === 0 && k.at > (up.at(-1) ?? 100))?.at ?? Number.NaN;
    // A little after the throat, on the way up and on the way down.
    for (const [after, before] of [
      [rises, start],
      [up[0] ?? Number.NaN, first],
      [up.at(-1) ?? Number.NaN, last],
      [back, down],
    ] as const) {
      expect(after).toBeGreaterThan(before);
      expect(seconds(after - before)).toBeLessThan(0.3);
    }
    // The rest: throat, tail, head and chest are all still for a quarter of the cycle.
    for (const name of Object.values(moving("hoot"))) {
      const steps = timeline(s.css, name);
      const rest = steps.filter((k) => k.at > 50 && k.value === steps[0]?.value);
      expect(100 - (rest[0]?.at ?? 100) + start).toBeGreaterThanOrEqual(25);
    }

    // The tail turns about its root: that end stays where it joins the trunk, the other one rises.
    const [silent, calling] = [s.points(s.one(TAIL), 0), s.points(s.one(TAIL), up[0])];
    const shift = silent.map(([x, y], i) => {
      const [u, v] = calling[i] as Point;
      return { x, by: Math.hypot(u - x, v - y), rise: y - v };
    });
    const [end, root] = [
      shift.reduce((a, b) => (b.x < a.x ? b : a)),
      shift.reduce((a, b) => (b.by < a.by ? b : a)),
    ];
    expect(end.rise).toBeGreaterThan(3);
    expect(root.by).toBeLessThan(2);
    expect(root.x).toBeGreaterThan(s.box(TRUNK, 0).left);
  });

  it("FR-007: under reduced motion the calling pose is held, with the throat full and the tail lifted", () => {
    const s = scene("hoot");
    const call = timeline(s.css, "rs-eo-swell").find((k) => k.at > 0 && k.fns[0]?.[2] === 1)?.at;
    for (const part of [".rs-eo-throat", ".rs-eo-skull"]) {
      expect(s.box(part).bottom).toBeCloseTo(s.box(part, call).bottom, 0);
    }
    expect(tailAngle(s)).toBeGreaterThan(tailAngle(s, 0) + 8);
  });

  it("FR-008: the bill stays closed, and the white throat shows only in hoot", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      expect(s.all('[class*="mouth"],[class*="jaw"],[class*="tongue"]')).toHaveLength(0);
      // The throat is painted over the wing and under the head.
      const order = s.all("path").map((p) => p.getAttribute("class") ?? "");
      expect(order.indexOf("rs-eo-wing")).toBeLessThan(order.indexOf("rs-eo-throat"));
      expect(order.indexOf("rs-eo-throat")).toBeLessThan(order.indexOf("rs-eo-skull"));
      const hidden = behavior === "hoot" ? [0, 3, 80, 100] : [undefined, ...range(0, 100, 2)];
      for (const t of hidden) {
        const [throat, skull] = [s.box(".rs-eo-throat", t), s.box(".rs-eo-skull", t)];
        expect(throat.bottom).toBeLessThan(skull.bottom - 1);
        expect(throat.left).toBeGreaterThan(skull.left + 1);
        expect(throat.right).toBeLessThan(skull.right - 1);
      }
      if (behavior === "hoot") {
        expect(s.box(".rs-eo-throat", 25).bottom).toBeGreaterThan(
          s.box(".rs-eo-skull", 25).bottom + 8,
        );
      }
    }
  });

  it("FR-009: only the head turns, half a turn, and it returns through the same poses", () => {
    const parts = moving("head-turn");
    expect(Object.keys(parts).sort()).toEqual(
      ["bill", "disc", "el", "er", "nape", "skull", "tl", "tr"].sort(),
    );
    const { css } = scene("head-turn");
    const lines = Object.values(parts).map((name) => timeline(css, name));
    // All parts of the head share their stops and their easing, so none runs ahead of another.
    for (const name of Object.values(parts)) {
      expect(css).toContain(`animation:${name} calc(5s / var(--rs-speed)) linear infinite`);
    }
    for (const steps of lines) {
      expect(steps.map((k) => k.at)).toEqual(lines[0]?.map((k) => k.at));
      const turn = steps.filter((k) => k.at <= 50).map((k) => k.value);
      const back = steps.filter((k) => k.at > 50).map((k) => k.value);
      expect(back.reverse()).toEqual(turn);
      // It stays with the back of the head to the viewer.
      expect(steps.filter((k) => k.at < 50).at(-1)?.at).toBeLessThan(45);
    }
  });

  it("FR-009: the face goes round the edge of the head, and the nape comes from the other edge", () => {
    const s = scene("head-turn");
    const turn = range(0, 50, 0.5);
    const at = (part: string) => {
      const name = s.motion(`.rs-eo-${part}`) ?? "";
      return turn.map((t) => {
        const fns = between(timeline(s.css, name), t);
        const get = (fn: Fn[0]) => fns.find(([n]) => n === fn);
        return { x: get("translate")?.[1] ?? 0, wide: get("scale")?.[1] ?? 1 };
      });
    };
    const [disc, nape, bill, el, er] = [at("disc"), at("nape"), at("bill"), at("el"), at("er")];
    const [tl, tr] = [at("tl"), at("tr")];
    const steps = (list: { x: number }[]) => list.slice(1).map((v, i) => v.x - (list[i]?.x ?? 0));
    for (const part of [disc, nape, bill, el, er]) {
      // To one side only, and never by a jump.
      expect(Math.min(...steps(part))).toBeGreaterThanOrEqual(-0.21);
      expect(Math.max(...steps(part))).toBeLessThan(2);
    }
    // The tufts change sides: the left one goes to the right, the right one to the left.
    for (const tuft of [tl, tr]) {
      expect(Math.max(...steps(tuft).map(Math.abs))).toBeLessThan(2);
      expect(tuft.at(-1)?.x).toBeCloseTo(-(tuft[0]?.x ?? 0), 1);
    }
    expect(tl.at(-1)?.x).toBeGreaterThan(8);
    for (const [i, t] of turn.entries()) {
      const [d, n] = [disc[i]?.wide ?? 0, nape[i]?.wide ?? 0];
      if (d > 0.35) expect(n, `nape at ${t} %`).toBe(0);
      // What is seen of the nape while the face is still there is at the far edge.
      if (d > 0.1 && n > 0) expect(nape[i]?.x).toBeLessThan(-8);
      // No eye and no bill without a face behind them.
      if (d === 0) for (const part of [bill, el, er]) expect(part[i]?.wide, `at ${t} %`).toBe(0);
    }
    const gone = (part: { wide: number }[]) => part.findIndex(({ wide }) => wide === 0);
    expect(gone(er)).toBeLessThan(gone(el));
    expect(gone(el)).toBeLessThanOrEqual(gone(disc));
    expect(nape.at(-1)).toEqual({ x: 0, wide: 1 });
    for (const part of [disc, bill, el, er]) expect(part.at(-1)?.wide).toBe(0);
    expect(nape[0]?.wide).toBe(0);
    // It fades in at the edge. An opacity that is set only where it is 0 would hold for the whole turn.
    const shown = timeline(s.css, "rs-eo-nape").flatMap((k) => {
      const opacity = /opacity:([\d.]+)/.exec(k.value)?.[1];
      return opacity === undefined ? [] : [{ at: k.at, opacity: Number(opacity) }];
    });
    const seen = shown.filter((k) => k.opacity === 1).map((k) => k.at);
    expect(seen[0]).toBeLessThan(32);
    expect(seen.at(-1)).toBeGreaterThan(68);
    expect(shown.filter((k) => k.at > (seen[0] ?? 0) && k.at < (seen.at(-1) ?? 100))).toEqual([]);
    // At rest, and in the other behaviors, nothing of the nape is seen.
    for (const behavior of BEHAVIORS) {
      expect(scene(behavior).box(".rs-eo-nape").width).toBe(0);
    }
  });

  it("FR-009: the outline takes part: in profile the face and the root of the bill lie on the skull", () => {
    const s = scene("head-turn");
    for (const t of range(0, 50, 0.5)) {
      const skull = s.box(".rs-eo-skull", t);
      const disc = s.box(".rs-eo-disc", t);
      expect(disc.right).toBeLessThan(skull.right);
      if (s.box(".rs-eo-bill", t).height < 1) continue;
      const root = s.points(s.one(".rs-eo-bill"), t)[0] as Point;
      expect(root[0]).toBeLessThan(skull.right - 1);
      if (disc.width > 3) {
        expect(root[0]).toBeGreaterThan(disc.left);
        expect(root[0]).toBeLessThan(disc.right + 1);
      }
    }
    // Halfway the skull bulges to the side the face goes.
    expect(s.box(".rs-eo-skull", 27).right).toBeGreaterThan(s.box(".rs-eo-skull", 0).right + 1.5);
  });

  it("FR-010: the upper lid comes down slowly, halts halfway, closes and rises; a quick blink follows", () => {
    expect(moving("blink")).toEqual({ chest: "rs-eo-breathe", lid: "rs-eo-shut" });
    const s = scene("blink");
    const lid = timeline(s.css, "rs-eo-shut").map((k) => ({ at: k.at, shut: k.fns[0]?.[2] ?? 0 }));
    const closed = lid.filter((k) => k.shut === 1).map((k) => k.at);
    const open = lid.filter((k) => k.shut === 0).map((k) => k.at);
    expect(open).toContain(0);
    expect(open).toContain(100);
    const [first = 0, held = 0, quick = 0] = closed;
    const before = (t: number) => open.filter((o) => o < t).at(-1) ?? Number.NaN;
    const after = (t: number) => open.find((o) => o > t) ?? Number.NaN;
    expect(first - before(first)).toBeGreaterThan(3 * (after(held) - held));
    expect(held - first).toBeGreaterThan(8);
    expect(after(quick) - before(quick)).toBeLessThan(10);
    const half = lid.filter((k) => k.at > before(first) && k.at < first);
    expect(half.length).toBeGreaterThanOrEqual(2);
    for (const k of half) {
      expect(k.shut).toBeGreaterThan(0.3);
      expect(k.shut).toBeLessThan(0.7);
    }

    const iris = s.box(".rs-eo-iris");
    const eye = { ...iris, r: iris.width / 2 };
    // Closed, the lid covers the eye and its line lies at the lower edge.
    for (const t of closed) {
      const [skin, rim] = [s.box(".rs-eo-lid path", t), s.box(".rs-eo-rim", t)];
      expect(skin.top).toBeLessThan(iris.top);
      expect(skin.left).toBeLessThan(iris.left);
      expect(skin.right).toBeGreaterThan(iris.right);
      expect(rim.top).toBeGreaterThan(eye.y + 0.5 * eye.r);
      expect(rim.bottom).toBeLessThan(eye.y + 1.1 * eye.r);
    }
    // It hangs from above, with its line on its lower edge, and no line is seen while the eye is open.
    for (const t of range(16, 50)) {
      const [skin, rim] = [s.box(".rs-eo-lid path", t), s.box(".rs-eo-rim", t)];
      expect(skin.top).toBeCloseTo(eye.y - 5, 1);
      expect(Math.abs(skin.bottom - rim.bottom)).toBeLessThan(0.5);
      expect(rim.width).toBeLessThanOrEqual(skin.width);
    }
    for (const t of [undefined, ...open]) expect(s.box(".rs-eo-rim", t).height).toBe(0);
    // Both eyes have the same lids, and in the other behaviors they are open.
    expect(s.all(".rs-eo-lid")).toHaveLength(2);
    for (const e of s.all(".rs-eo-lid")) {
      expect(appliedMotion(e, s.css)?.name).toBe("rs-eo-shut");
    }
    for (const behavior of ["hoot", "head-turn"] as const) {
      expect(scene(behavior).box(".rs-eo-lid path").height).toBe(0);
    }
  });

  it("FR-003, FR-011: orange eyes, and the Siberian bird is clearly the paler one", () => {
    const color = (morph: EagleOwlMorph, token: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`);
    for (const morph of ["normal", "siberian"] as const) {
      const [r, g, b] = channels(color(morph, "eye"));
      expect(r).toBeGreaterThan(220);
      expect(g).toBeGreaterThan(90);
      expect(g).toBeLessThan(morph === "normal" ? 145 : 180);
      expect(b).toBeLessThan(60);
    }
    for (const token of ["body", "wing", "face", "leg"]) {
      expect(
        lightness(color("siberian", token)) - lightness(color("normal", token)),
        token,
      ).toBeGreaterThan(80);
    }
    // Not white: it has to be seen on a white page.
    expect(lightness(color("siberian", "body"))).toBeLessThan(620);
    expect(color("siberian", "throat")).toBe(color("normal", "throat"));
  });

  it("FR-012: in mono the bird is ink, and the eyes, the bill, the throat and the markings are cut out", () => {
    const { frame } = setup({ variant: "mono" });
    const value = (token: string) => frame.style.getPropertyValue(`--rs-${token}`);
    for (const token of ["body", "wing", "face", "leg", "tuft", "pupil", "edge", "rock"]) {
      expect(value(token), token).toBe(value("body"));
    }
    for (const token of ["eye", "bill", "throat", "mark", "brow", "glint"]) {
      expect(value(token), token).toBe(value("throat"));
    }
    expect(value("body")).not.toBe(value("throat"));
  });

  it("FR-012: the full throat ends inside the body on both sides, so the head stays joined to it", () => {
    const s = scene("hoot");
    for (const t of [undefined, ...range(0, 100)]) {
      const throat = s.points(s.one(".rs-eo-throat"), t);
      const trunk = s.points(s.one(TRUNK), t);
      const { bottom } = s.box(".rs-eo-skull", t);
      for (const [x, y] of throat.filter((p) => p[1] > bottom - 3)) {
        const near = box(trunk.filter((p) => Math.abs(p[1] - y) < 2.5));
        expect(x).toBeGreaterThan(near.left + 1);
        expect(x).toBeLessThan(near.right - 0.7);
      }
    }
  });

  it("FR-007 to FR-010, SC-002: nothing jumps at the seam, and nothing leaves the frame", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      for (const name of Object.values(moving(behavior))) {
        const steps = timeline(s.css, name);
        expect(steps.at(-1)?.value, name).toBe(steps[0]?.value);
      }
      const drawn = s.all("path,circle").filter((e) => e.closest("svg"));
      for (const t of [undefined, ...range(0, 100, 5)]) {
        const all = box(drawn.flatMap((e) => s.points(e, t)));
        expect(all.left).toBeGreaterThan(1);
        expect(all.top).toBeGreaterThan(1);
        expect(all.right).toBeLessThan(99);
        expect(all.bottom).toBeLessThan(99);
      }
    }
  });

  it("FR-007, FR-010: the body swells only slightly", () => {
    for (const behavior of ["hoot", "blink"] as const) {
      const s = scene(behavior);
      const rest = s.box(TRUNK, 0);
      for (const t of range(0, 100, 2)) {
        const now = s.box(TRUNK, t);
        expect(now.width / rest.width).toBeGreaterThan(0.99);
        expect(now.width / rest.width).toBeLessThan(1.04);
      }
    }
  });
});
