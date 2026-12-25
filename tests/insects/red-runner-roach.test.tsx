import { describe, expect, it } from "vitest";
import { RED_RUNNER_ROACH_INFO, RedRunnerRoachSpinner } from "../../src/insects/red-runner-roach";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/052-red-runner-roach/spec.md that can be verified from the structure. The
// look is verified with the videos and stills attached to the PR.
//
// jsdom lays nothing out, so the motion is worked out here: `mover` gives the place of a point of the
// artwork in the frame at any time, through every motion that is on it.

const setup = spinnerSetup(RedRunnerRoachSpinner);

type Point = [number, number];
/** One keyframe: the numbers of its transform, in the order written, and the easing up to the next. */
type Frame = { at: number; names: string[]; values: number[]; easing: string };

const LEGS = [1, 2, 3].flatMap((n) => (["l", "r"] as const).map((side) => ({ side, n })));
const CYCLES = { walk: 6, "antenna-search": 3.6 } as const;
const BEHAVIORS = ["walk", "antenna-search"] as const;

/** The declarations of the rule with exactly this selector. */
function rule(css: string, selector: string): string {
  const body = css.split("\n").find((line) => line.startsWith(`${selector}{`));
  if (body === undefined) throw new Error(`no rule ${selector}`);
  return body.slice(selector.length + 1, -1);
}

/** The value of a property on an element: the rule with the most classes wins, then the last one. */
function styleOf(element: Element, css: string, property: string): string | undefined {
  let [value, classes]: [string | undefined, number] = [undefined, 0];
  for (const line of css.split("\n")) {
    const [, selectors = "", body = ""] = /^(\.[^{]+)\{(.*)\}$/.exec(line) ?? [];
    const found = new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1];
    if (found === undefined) continue;
    for (const selector of selectors.split(",")) {
      const count = selector.split(".").length - 1;
      if (count >= classes && element.matches(selector)) [value, classes] = [found, count];
    }
  }
  return value;
}

/** A custom property, which an element has from itself or from the nearest element around it. */
function customProperty(element: Element | null, css: string, name: string): string {
  if (!element) throw new Error(`no value for ${name}`);
  return styleOf(element, css, name) ?? customProperty(element.parentElement, css, name);
}

/** `8deg*-1`, `20deg - 5deg` or `3px` as a number. */
function amount(text: string): number {
  const [a = NaN, b] = [...text.matchAll(/(?:^|[*\s])(-?[\d.]+)(?=deg|px|\*|\s|$)/g)].map((m) =>
    Number(m[1]),
  );
  if (b === undefined) return a;
  return text.includes("*") ? a * b : text.includes(" - ") ? a - b : a + b;
}

/** The easing in the rules that start these keyframes. They must all have the same. */
function ruleEasing(css: string, name: string): string {
  const found = new Set(
    [...css.matchAll(new RegExp(`animation:${name} calc\\([^)]*\\)\\) ([\\w-]+) `, "g"))].map(
      (m) => m[1],
    ),
  );
  expect(found.size, name).toBe(1);
  return [...found][0] ?? "";
}

/** The keyframes in order of time, with the custom properties as they are on the element. */
function timeline(css: string, name: string, element: Element | null = null): Frame[] {
  const easing = ruleEasing(css, name);
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", body = ""]) => {
      const plain = body.replace(/var\((--[\w-]+)\)/g, (_, v) => customProperty(element, css, v));
      const transform = /transform:([^;]*)/.exec(plain)?.[1] ?? "";
      const calls = [...transform.matchAll(/(\w+)\(((?:[^()]|\([^()]*\))*)\)/g)];
      const values = calls.flatMap((m) =>
        (m[2] ?? "").split(",").map((v) => amount(v.replace(/^calc\((.*)\)$/, "$1"))),
      );
      for (const value of values) expect(value, `${name}: ${transform}`).not.toBeNaN();
      return times.split(",").map((time) => ({
        at: Number.parseFloat(time) / 100,
        names: calls.map((m) => m[1] ?? ""),
        values,
        easing: /animation-timing-function:([\w-]+)/.exec(plain)?.[1] ?? easing,
      }));
    })
    .sort((a, b) => a.at - b.at);
}

const CURVES: Record<string, [number, number]> = {
  linear: [0, 1],
  "ease-in": [0.42, 1],
  "ease-out": [0, 0.58],
  "ease-in-out": [0.42, 0.58],
};

/** How far an easing has come after the share k of the time. */
function eased(easing: string, k: number): number {
  const curve = CURVES[easing];
  if (!curve) throw new Error(`teach this test the easing ${easing}`);
  if (easing === "linear") return k;
  let [low, high] = [0, 1];
  for (let i = 0; i < 24; i++) {
    const s = (low + high) / 2;
    const x = 3 * (1 - s) ** 2 * s * curve[0] + 3 * (1 - s) * s * s * curve[1] + s ** 3;
    if (x < k) low = s;
    else high = s;
  }
  return 3 * low * low - 2 * low ** 3;
}

/** The numbers of the transform at a share of the period. */
function valuesAt(frames: Frame[], at: number): number[] {
  const next = Math.max(
    frames.findIndex((f) => f.at >= at),
    1,
  );
  const [a, b] = [frames[next - 1] as Frame, frames[next] as Frame];
  const k = eased(a.easing, (at - a.at) / (b.at - a.at));
  return a.values.map((v, i) => v + ((b.values[i] ?? NaN) - v) * k);
}

function turned([x, y]: Point, [a, b]: Point, degrees: number): Point {
  const t = (degrees * Math.PI) / 180;
  return [
    a + (x - a) * Math.cos(t) - (y - b) * Math.sin(t),
    b + (x - a) * Math.sin(t) + (y - b) * Math.cos(t),
  ];
}

function origin(element: Element, css: string): Point {
  const [, x, y] =
    /^([\d.]+)px ([\d.]+)px$/.exec(styleOf(element, css, "transform-origin") ?? "") ?? [];
  return [Number(x), Number(y)];
}

/** Where a point of the element is in the frame at a time, through every motion on it and around it. */
function mover(element: Element | null | undefined, css: string): (p: Point, t: number) => Point {
  const steps: ((p: Point, t: number) => Point)[] = [];
  for (let e = element; e && e.tagName !== "svg"; e = e.parentElement) {
    const motion = appliedMotion(e, css);
    if (motion) {
      const frames = timeline(css, motion.name, e);
      const names = frames[0]?.names ?? [];
      const [ox, oy] = names.some((n) => n !== "translate") ? origin(e, css) : [0, 0];
      expect(ox + oy, motion.name).not.toBeNaN();
      steps.push(([x, y], t) => {
        const share = (((t - motion.delay) / motion.seconds) % 1) + 1;
        const values = valuesAt(frames, share % 1);
        let p: Point = [x - ox, y - oy];
        for (const name of [...names].reverse()) {
          if (name === "translate") {
            const [dx = NaN, dy = NaN] = values.splice(-2);
            p = [p[0] + dx, p[1] + dy];
          } else {
            const value = values.pop() ?? NaN;
            p = name === "scale" ? [p[0] * value, p[1] * value] : turned(p, [0, 0], value);
          }
        }
        return [p[0] + ox, p[1] + oy];
      });
    }
    const attribute = e.getAttribute("transform");
    if (attribute) {
      expect(attribute).toBe("matrix(-1 0 0 1 100 0)");
      steps.push(([x, y]) => [100 - x, y]);
    }
  }
  return (p, t) => steps.reduce((q, step) => step(q, t), p);
}

/** The points of a path that is written with absolute M and L only. */
function points(element: Element | null | undefined): Point[] {
  return [...(element?.getAttribute("d") ?? "").matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [
    Number(m[1]),
    Number(m[2]),
  ]);
}

/** Points all along a path of absolute M, L, C and Z, the curves included. */
function outline(element: Element | null | undefined): Point[] {
  const found: Point[] = [];
  for (const [, letter, text = ""] of (element?.getAttribute("d") ?? "").matchAll(
    /([A-Za-z])([^A-Za-z]*)/g,
  )) {
    expect("MLCZ").toContain(letter);
    const n = text
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    if (letter !== "C") {
      if (n.length) found.push([n[0] ?? NaN, n[1] ?? NaN]);
      continue;
    }
    for (let i = 0; i < n.length; i += 6) {
      const [ax, ay] = found.at(-1) as Point;
      const [bx = 0, by = 0, cx = 0, cy = 0, dx = 0, dy = 0] = n.slice(i, i + 6);
      for (let k = 1; k <= 8; k++) {
        const s = k / 8;
        const mix = (a: number, b: number, c: number, d: number) =>
          a * (1 - s) ** 3 + 3 * b * (1 - s) ** 2 * s + 3 * c * (1 - s) * s * s + d * s ** 3;
        found.push([mix(ax, bx, cx, dx), mix(ay, by, cy, dy)]);
      }
    }
  }
  expect(found.length).toBeGreaterThan(1);
  return found;
}

/** Whether a point is inside a closed shape. */
function within([x, y]: Point, shape: Point[]): boolean {
  let inside = false;
  shape.forEach(([ax, ay], i) => {
    const [bx, by] = shape.at(i - 1) as Point;
    if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
  });
  return inside;
}

function strokeWidth(element: Element, css: string): number {
  for (let e: Element | null = element; e; e = e.parentElement) {
    const width = styleOf(e, css, "stroke-width");
    if (width !== undefined) return Number(width);
  }
  return 0;
}

const distance = ([a, b]: Point, [c, d]: Point) => Math.hypot(a - c, b - d);

/** The distance between two lines, each given as points close to each other. */
const gap = (a: Point[], b: Point[]) => Math.min(...a.flatMap((p) => b.map((q) => distance(p, q))));

/** Points along the lines from one point to the next. */
const along = (line: Point[]): Point[] =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i] as Point;
    return [0, 0.2, 0.4, 0.6, 0.8, 1].map((k): Point => [
      a[0] + (b[0] - a[0]) * k,
      a[1] + (b[1] - a[1]) * k,
    ]);
  });

/** The joints of a leg as they are drawn. */
function joints(leg: Element | null) {
  const [ankle, knee] = points(leg?.querySelector(".rs-rr-tib path")) as [Point, Point];
  // The thigh is drawn a little further in than its joint with the body, out of sight
  const end = points(leg?.querySelector(".rs-rr-fem")).at(-1) as Point;
  const inner = 4.4 / distance(end, knee);
  const hip: Point = [end[0] + (knee[0] - end[0]) * inner, end[1] + (knee[1] - end[1]) * inner];
  return { ankle, knee, hip, toes: points(leg?.querySelector(".rs-rr-tar")) };
}

/** Whether the morph shows a part: the parts of the body are hidden, and each morph brings out its own. */
function shown(css: string, svg: Element | null, part: string): boolean {
  const [hidden, visible] = ["none", "inline"].map((display) =>
    css
      .split("\n")
      .filter((line) => line.endsWith(`{display:${display}}`))
      .flatMap((line) => line.slice(0, line.indexOf("{")).split(",")),
  );
  const element = svg?.querySelector(`.rs-rr-${part}`) as Element;
  expect(hidden?.some((selector) => element.matches(selector))).toBe(true);
  return visible?.some((selector) => element.matches(selector)) ?? false;
}

describe("Red runner cockroach", () => {
  describeSpinnerContract(RedRunnerRoachSpinner, RED_RUNNER_ROACH_INFO, {
    spec: "052-red-runner-roach",
    scientificName: "Periplaneta lateralis",
    behaviors: CYCLES,
    morphs: ["male", "female", "nymph"],
    primary: "body",
    secondary: "shield",
  });

  it("FR-001: from above: a flat oval body, and the right side is the left one mirrored", () => {
    const { frame } = setup();
    for (const part of ["long", "abd"]) {
      const body = outline(frame.querySelector(`.rs-rr-${part} .rs-rr-body`));
      const [xs, ys] = [body.map(([x]) => x), body.map(([, y]) => y)];
      const [width, length] = [xs, ys].map((v) => Math.max(...v) - Math.min(...v)) as Point;
      expect(length).toBeGreaterThan(width * 1.25);
      expect((Math.max(...xs) + Math.min(...xs)) / 2).toBeCloseTo(50, 0);
    }
    const [left, right] = ["l", "r"].map((side) => [
      ...frame.querySelectorAll(`.rs-rr-${side}`),
    ]) as [Element[], Element[]];
    expect(left).toHaveLength(2); // the legs and the antenna
    expect(right.map((e) => e.innerHTML)).toEqual(left.map((e) => e.innerHTML));
    for (const e of left) expect(e.hasAttribute("transform")).toBe(false);
    for (const e of right) expect(e.getAttribute("transform")).toBe("matrix(-1 0 0 1 100 0)");
  });

  it("FR-002: six legs, each of a thigh, a spiny shin and a foot, all from the thorax", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-rr-foot")).toHaveLength(6);
    const lengths = LEGS.map(({ side, n }) => {
      const leg = frame.querySelector(`.rs-rr-${side} .rs-rr-n${n}`) as Element;
      expect(leg.querySelectorAll(".rs-rr-spine")).toHaveLength(1);
      const { ankle, knee, hip, toes } = joints(leg);
      // The parts meet, and turn about the points where they meet
      expect(toes[0]).toEqual(ankle);
      expect(points(leg.querySelector(".rs-rr-fem"))[0]).toEqual(knee);
      expect(origin(leg.querySelector(".rs-rr-tib") as Element, css)).toEqual(ankle);
      expect(origin(leg.querySelector(".rs-rr-fem") as Element, css)).toEqual(knee);
      // The thorax: the front half of the body, which reaches from y 36 to y 94
      expect(hip[1]).toBeGreaterThan(44);
      expect(hip[1]).toBeLessThan(65);
      return { n, length: distance(ankle, knee) + distance(knee, hip) };
    });
    // The hind legs are the longest
    const of = (hind: boolean) =>
      lengths.filter(({ n }) => (n === 3) === hind).map((l) => l.length);
    expect(Math.min(...of(true))).toBeGreaterThan(Math.max(...of(false)));
  });

  it("FR-003: two antennae from the head forward in a V, at least 0.6 of the body long", () => {
    const { frame, css } = setup();
    const antennae = frame.querySelectorAll(".rs-rr-head .rs-rr-ant");
    expect(antennae).toHaveLength(2);
    const head = outline(frame.querySelector(".rs-rr-head .rs-rr-shield"));
    const front = Math.min(...head.map(([, y]) => y));
    const antenna = antennae[0] as Element;
    const inner = outline(antenna.querySelector("path"));
    const outer = outline(antenna.querySelector(".rs-rr-tip"));
    const [base, joint, tip] = [inner[0], inner.at(-1), outer.at(-1)] as [Point, Point, Point];
    // It starts in the head, its two parts meet, and each turns about the place where it starts
    expect(within(base, head)).toBe(true);
    expect(outer[0]).toEqual(joint);
    expect(distance(origin(antenna, css), base)).toBeLessThan(1);
    expect(origin(antenna.querySelector(".rs-rr-tip") as Element, css)).toEqual(joint);
    // Forward and outward all the way
    const line = [...inner, ...outer.slice(1)];
    line.slice(1).forEach(([x, y], i) => {
      expect(y).toBeLessThan(line[i]?.[1] ?? NaN);
      expect(x).toBeLessThan(line[i]?.[0] ?? NaN);
    });
    expect(tip[1]).toBeLessThan(front - 20);
    const back = Math.max(
      ...outline(frame.querySelector(".rs-rr-long .rs-rr-body")).map(([, y]) => y),
    );
    expect(distance(base, tip)).toBeGreaterThan((back - front) * 0.6);
    // It stays ahead of the head in both behaviors, whatever it does
    for (const behavior of BEHAVIORS) {
      const shot = setup({ behavior });
      for (const side of ["l", "r"]) {
        const end = mover(shot.frame.querySelector(`.rs-rr-${side} .rs-rr-tip`), shot.css);
        const body = mover(shot.frame.querySelector(".rs-rr-trunk"), shot.css);
        for (let i = 0; i < 120; i++) {
          const t = (i / 120) * CYCLES[behavior];
          const [at, nose, tail] = [end(tip, t), body([50, front], t), body([50, back], t)];
          expect(distance(at, tail)).toBeGreaterThan(distance(nose, tail) * 1.25);
        }
      }
    }
  });

  it("FR-004: a narrow head partly under the shield, an eye at each outer front corner", () => {
    const { frame } = setup();
    const head = outline(frame.querySelector(".rs-rr-head .rs-rr-shield"));
    const shield = outline(frame.querySelector(".rs-rr-top .rs-rr-shield"));
    const box = (shape: Point[]) => {
      const [xs, ys] = [shape.map(([x]) => x), shape.map(([, y]) => y)];
      return {
        left: Math.min(...xs),
        right: Math.max(...xs),
        top: Math.min(...ys),
        bottom: Math.max(...ys),
      };
    };
    const [h, s] = [box(head), box(shield)];
    expect(h.right - h.left).toBeLessThan((s.right - s.left) * 0.6);
    expect(s.top - h.top).toBeGreaterThan(3);
    expect(s.top - h.top).toBeLessThan(6);
    expect(h.bottom).toBeGreaterThan(s.top + 3); // no gap when the head turns
    const eyes = [...frame.querySelectorAll(".rs-rr-head .rs-rr-eye")].map(outline);
    expect(eyes).toHaveLength(2);
    for (const eye of eyes) for (const p of eye) expect(within(p, head)).toBe(true);
    const [left, right] = eyes.map(box) as [ReturnType<typeof box>, ReturnType<typeof box>];
    expect(left.left - h.left).toBeLessThan(1.5);
    expect(h.right - right.right).toBeLessThan(1.5);
    expect(right.left - left.right).toBeGreaterThan(4); // the forehead between them
    for (const eye of [left, right]) expect((eye.top + eye.bottom) / 2).toBeLessThan(s.top);
  });

  it("FR-005: it goes once round the frame at an even pace, head first", () => {
    const { frame, css } = setup();
    const go = frame.querySelector(".rs-rr-go");
    expect(appliedMotion(go as Element, css)?.seconds).toBe(CYCLES.walk);
    const place = mover(go, css);
    let round = 0;
    const N = 60;
    for (let i = 0; i < N; i++) {
      const [t, next] = [i, i + 1].map((k) => (k / N) * CYCLES.walk) as Point;
      const [a, b] = [place([50, 52], t), place([50, 52], next)];
      const [from, to] = [a, b].map(([x, y]) => Math.atan2(y - 50, x - 50)) as Point;
      const step = (((to - from) * 180) / Math.PI + 360) % 360;
      expect(step).toBeCloseTo(360 / N, 3); // clockwise, always as fast
      round += step;
      expect(distance(a, [50, 50])).toBeGreaterThan(12); // it travels, and does not spin on the spot
      // The way it goes is the way the head points
      const nose = place([50, 36], t);
      const [ahead, way] = [
        Math.atan2(nose[1] - a[1], nose[0] - a[0]),
        Math.atan2(b[1] - a[1], b[0] - a[0]),
      ];
      expect(Math.cos(ahead - way)).toBeGreaterThan(0.99);
    }
    expect(round).toBeCloseTo(360, 3);
  });

  it("FR-005: no part leaves the frame at any moment of either behavior", () => {
    for (const behavior of BEHAVIORS) {
      const { svg, css } = setup({ behavior });
      const scale =
        behavior === "walk"
          ? Number(/scale\(([\d.]+)\)/.exec(keyframes(css, "rs-rr-round"))?.[1])
          : 1;
      // The parts of every morph, the hidden ones included. The spines are short of the claws.
      const parts = [...(svg?.querySelectorAll("path") ?? [])]
        .filter((e) => !e.matches(".rs-rr-line,.rs-rr-seam,.rs-rr-stripe,.rs-rr-rim,.rs-rr-shine"))
        .map((e) => ({
          name: e.getAttribute("class") ?? "shin",
          place: mover(e, css),
          points: outline(e),
          half: (strokeWidth(e, css) / 2) * scale,
        }));
      expect(parts.length).toBeGreaterThan(30);
      for (let i = 0; i < 180; i++) {
        const t = (i / 180) * CYCLES[behavior];
        for (const { name, place, points: drawn, half } of parts) {
          for (const p of drawn) {
            const reach = Math.max(...place(p, t).map((v) => Math.abs(v - 50))) + half;
            if (reach > 49.5)
              expect.fail(`${behavior}: ${name} at ${t} s, ${reach} from the center`);
          }
        }
      }
    }
  });

  it("FR-006: a foot that carries weight stays on its spot of the ground", () => {
    const { frame, css } = setup();
    for (const { side, n } of LEGS) {
      const leg = frame.querySelector(`.rs-rr-${side} .rs-rr-n${n}`) as Element;
      const motion = appliedMotion(leg, css);
      expect(motion?.name).toBe("rs-rr-step");
      const { seconds = NaN, delay = NaN } = motion ?? {};
      const place = mover(leg, css);
      const lift = timeline(css, "rs-rr-step", leg)[1]?.at ?? NaN;
      expect(lift).toBeGreaterThan(0.5); // FR-007
      expect(lift).toBeLessThan(0.75);
      const { ankle, toes } = joints(leg);
      for (const step of [1, 6]) {
        const at = (share: number) => (step + share) * seconds + delay;
        for (const p of [ankle, ...toes]) {
          const spot = place(p, at(0));
          for (let k = 1; k <= 10; k++) {
            const slip = distance(place(p, at((lift * k) / 10)), spot);
            expect(slip, `${side}${n}`).toBeLessThan(0.1);
          }
        }
        // Then it goes to the next one, further along the way
        expect(distance(place(ankle, at(0.9999)), place(ankle, at(0)))).toBeGreaterThan(1);
      }
      // In the air it swings further out
      const frames = timeline(css, "rs-rr-step", leg);
      expect(frames[2]?.values[1]).toBeLessThan((frames[0]?.values[1] ?? NaN) - 1);
    }
  });

  it("FR-006: every leg stays joined to the moving body in both behaviors", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const trunk = mover(frame.querySelector(".rs-rr-trunk"), css);
      for (const { side, n } of LEGS) {
        const leg = frame.querySelector(`.rs-rr-${side} .rs-rr-n${n}`) as Element;
        const { hip } = joints(leg);
        const thigh = mover(leg.querySelector(".rs-rr-fem"), css);
        const onBody: Point = side === "l" ? hip : [100 - hip[0], hip[1]];
        for (let i = 0; i < 360; i++) {
          const t = (i / 360) * CYCLES[behavior];
          // Less than half the width of a thigh, and out of sight under the body
          const off = distance(thigh(hip, t), trunk(onBody, t));
          if (!(off < 1.1)) expect.fail(`${behavior} ${side}${n} at ${t} s: ${off} off`);
        }
      }
    }
  });

  it("FR-006: foot, shin and thigh keep the same time, and so do the body and the legs that carry it", () => {
    const { css, frame } = setup();
    const leg = frame.querySelector(".rs-rr-n1") as Element;
    const times = (name: string) =>
      timeline(css, `rs-rr-${name}`, leg.querySelector(".rs-rr-fem")).map((f) => [f.at, f.easing]);
    expect(times("shin")).toEqual(times("thigh"));
    // The shin has one more pose, in the middle of the time on the ground
    expect(times("shin").filter(([at]) => at !== 0.275)).toEqual(times("step"));
    expect(times("shin2")).toEqual(times("lean"));
    expect(times("thigh2")).toEqual(times("lean"));
    // It leans forward, and only forward
    const lean = timeline(css, "rs-rr-lean").map((f) => f.values);
    expect(lean.every(([x]) => x === 0)).toBe(true);
    expect(Math.min(...lean.map(([, y]) => y ?? NaN))).toBeLessThan(-1.5);
  });

  it("FR-006: the legs of one side never touch each other while it walks", () => {
    const { frame, css } = setup();
    for (const side of ["l", "r"]) {
      const legs = [1, 2, 3].map((n) => {
        const leg = frame.querySelector(`.rs-rr-${side} .rs-rr-n${n}`) as Element;
        const { ankle, knee, hip, toes } = joints(leg);
        const [foot, shin, thigh] = [".rs-rr-tar", ".rs-rr-tib", ".rs-rr-fem"].map((part) =>
          mover(leg.querySelector(part), css),
        ) as [ReturnType<typeof mover>, ReturnType<typeof mover>, ReturnType<typeof mover>];
        // From the middle of the thigh, where the leg comes out from under the body
        const out: Point = [(hip[0] + knee[0]) / 2, (hip[1] + knee[1]) / 2];
        return (t: number) =>
          along([thigh(out, t), shin(knee, t), foot(ankle, t), foot(toes[1] as Point, t)]);
      });
      const width = strokeWidth(frame.querySelector(".rs-rr-fem") as Element, css);
      const scale = Number(/scale\(([\d.]+)\)/.exec(keyframes(css, "rs-rr-round"))?.[1]);
      for (let i = 0; i < 40; i++) {
        const [front, middle, hind] = legs.map((leg) => leg((i / 40) * 0.4)) as [
          Point[],
          Point[],
          Point[],
        ];
        for (const pair of [gap(front, middle), gap(middle, hind)]) {
          expect(pair / scale, `${side} at ${i / 40} of a step`).toBeGreaterThan(width * 1.2);
        }
      }
    }
  });

  it("SC-002: every motion ends in the pose it began with", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, svg, css } = setup({ behavior });
      const seen = new Set<string>();
      for (const e of svg?.querySelectorAll("g,path") ?? []) {
        const motion = appliedMotion(e, css);
        if (!motion) continue;
        seen.add(motion.name);
        const frames = timeline(css, motion.name, e);
        const [first, last] = [frames[0] as Frame, frames.at(-1) as Frame];
        expect([first.at, last.at], motion.name).toEqual([0, 1]);
        // One full turn is no turn
        const turn = motion.name === "rs-rr-round" ? 360 : 0;
        expect(last.values, motion.name).toEqual(first.values.map((v, i) => (i ? v : v + turn)));
        for (const f of frames) expect(f.names).toEqual(first.names);
      }
      expect(seen.size).toBe(behavior === "walk" ? 7 : 6);
      expect(frame.querySelectorAll(".rs-rr-l,.rs-rr-r")).toHaveLength(4);
    }
  });

  it("FR-007: front and hind leg of one side step with the middle leg of the other", () => {
    const { frame, css } = setup();
    const start = (side: string, n: number) => {
      const leg = frame.querySelector(`.rs-rr-${side} .rs-rr-n${n}`) as Element;
      const parts = [leg, ...leg.querySelectorAll(".rs-rr-j")].map((e) => appliedMotion(e, css));
      expect(parts).toHaveLength(3);
      for (const part of parts) {
        expect(part?.delay).toBe(parts[0]?.delay); // the leg moves as one
        expect(part?.seconds).toBe(parts[0]?.seconds);
      }
      return (parts[0]?.delay ?? NaN) / (parts[0]?.seconds ?? NaN);
    };
    expect([start("l", 1), start("r", 2), start("l", 3)]).toEqual([0, 0, 0]);
    for (const phase of [start("r", 1), start("l", 2), start("r", 3)]) {
      expect(phase).toBeCloseTo(-0.5, 5);
    }
  });

  it("FR-008: while it searches, the feet stand and the antennae sweep one after the other", () => {
    const { frame, css } = setup({ behavior: "antenna-search" });
    for (const foot of frame.querySelectorAll(".rs-rr-foot")) {
      expect(appliedMotion(foot, css)).toBeUndefined();
    }
    expect(appliedMotion(frame.querySelector(".rs-rr-go") as Element, css)).toBeUndefined();
    const [left, right] = [...frame.querySelectorAll(".rs-rr-ant")].map((e) =>
      appliedMotion(e, css),
    );
    expect(left).toMatchObject({ name: "rs-rr-search", delay: 0 });
    expect(right?.name).toBe("rs-rr-search");
    expect(right?.delay).toBeLessThan(-0.5);
    expect(right?.delay).toBeGreaterThan(-3.1);
    const turns = timeline(css, "rs-rr-search").map((frame) => frame.values[0] ?? NaN);
    expect(Math.min(...turns)).toBeLessThan(-12); // outward
    expect(Math.max(...turns)).toBeGreaterThan(10); // inward
    // At least three sweeps outward in one cycle
    const outward = turns.filter(
      (t, i) => t < (turns[i - 1] ?? -Infinity) && t < (turns[i + 1] ?? -Infinity),
    );
    expect(outward.length).toBeGreaterThanOrEqual(3);
    // The outer part follows a little later
    for (const side of ["l", "r"]) {
      const [base, tip] = ["ant", "tip"].map((part) =>
        appliedMotion(frame.querySelector(`.rs-rr-${side} .rs-rr-${part}`) as Element, css),
      );
      const lag = ((tip?.delay ?? 0) - (base?.delay ?? 0) + 3.6) % 3.6;
      expect(lag).toBeGreaterThan(0.03);
      expect(lag).toBeLessThan(0.3);
    }
  });

  it("FR-009, FR-010: long wings on the male only, wing stubs on the female only, none on the nymph", () => {
    const parts = { male: [1, 0, 0, 0], female: [0, 1, 1, 0], nymph: [0, 0, 1, 1] } as const;
    for (const [morph, expected] of Object.entries(parts)) {
      const { svg, css } = setup({ morph: morph as keyof typeof parts });
      const seen = ["long", "flap", "abd", "back"].map((name) => Number(shown(css, svg, name)));
      expect(seen, morph).toEqual(expected);
    }
    // The cream stripe marks the wings: on the male's and on the female's, not on the abdomen
    const { frame } = setup({ morph: "female" });
    expect(frame.querySelectorAll(".rs-rr-stripe")).toHaveLength(2);
    expect(frame.querySelector(".rs-rr-flap .rs-rr-stripe")).not.toBeNull();
    expect(frame.querySelector(".rs-rr-long .rs-rr-stripe")).not.toBeNull();
    // How far each part reaches, from the front to the back
    const span = (selector: string) => {
      const ys = outline(frame.querySelector(selector)).map(([, y]) => y);
      return { front: Math.min(...ys), back: Math.max(...ys) };
    };
    const [wings, abdomen] = [span(".rs-rr-long .rs-rr-body"), span(".rs-rr-abd .rs-rr-body")];
    expect(wings.back).toBeGreaterThan(abdomen.back);
    expect(wings.front).toBeLessThan(abdomen.front);
    // Her wings end at the thorax, behind the last pair of hips and before the middle of the abdomen
    const flaps = span(".rs-rr-flap .rs-rr-shield");
    const hips = points(frame.querySelector(".rs-rr-n3 .rs-rr-fem")).at(-1)?.[1] ?? NaN;
    expect(flaps.back).toBeGreaterThan(hips);
    expect(flaps.back).toBeLessThan((abdomen.front + abdomen.back) / 2);
    // The stripes are near the base of the wings
    for (const [part, back] of [
      ["long", (wings.front + wings.back) / 2],
      ["flap", flaps.back],
    ] as const) {
      const stripe = span(`.rs-rr-${part} .rs-rr-stripe`);
      expect(stripe.front).toBeLessThan(span(".rs-rr-top .rs-rr-shield").back + 4);
      expect(stripe.back).toBeLessThan(back);
    }
  });

  it("FR-010, FR-013: only the male has a pale rim on the shield, and it is no closed ring", () => {
    for (const morph of ["male", "female", "nymph"] as const) {
      const { svg, css } = setup({ morph });
      expect(shown(css, svg, "rim"), morph).toBe(morph === "male");
    }
    const { frame, css } = setup();
    expect(rule(css, ".rs-rr-stripe,.rs-rr-rim")).toContain("stroke:var(--rs-stripe)");
    const rim = outline(frame.querySelector(".rs-rr-rim"));
    // Nothing of it in the middle, neither in front nor behind
    expect(Math.min(...rim.map(([x]) => Math.abs(x - 50)))).toBeGreaterThan(4);
  });

  it("FR-011: the male is orange-brown, the female dark, the nymph red in front and dark behind", () => {
    const color = (morph: "male" | "female" | "nymph", token: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`);
    const [r, g, b] = channels(color("male", "body"));
    expect(r).toBeGreaterThan(g * 1.4);
    expect(g).toBeGreaterThan(b);
    expect(lightness(color("female", "body"))).toBeLessThan(lightness(color("male", "body")) / 2);
    expect(lightness(color("female", "stripe"))).toBeGreaterThan(
      lightness(color("female", "body")) * 3,
    );
    expect(channels(color("nymph", "shield"))[0]).toBeGreaterThan(
      channels(color("nymph", "body"))[0] * 1.8,
    );
  });

  it("FR-012: in mono the animal is ink, and the eyes, stripes and lines are cut out", () => {
    for (const morph of ["male", "female", "nymph"] as const) {
      const { style } = setup({ variant: "mono", morph }).frame;
      const value = (token: string) => style.getPropertyValue(`--rs-${token}`);
      const ink = value("body");
      const paper = value("eye");
      expect(paper).not.toBe(ink);
      for (const token of ["shield", "leg", "edge", "shine"]) expect(value(token)).toBe(ink);
      for (const token of ["line", "stripe"]) expect(value(token)).toBe(paper);
    }
  });

  it("FR-012: every line and stripe ends inside the part it is drawn on", () => {
    const { frame, css } = setup();
    let lines = 0;
    for (const [part, on] of [
      ["top", "shield"],
      ["long", "body"],
      ["abd", "body"],
      ["flap", "shield"],
      ["back", "shield"],
    ]) {
      const shapes = [...frame.querySelectorAll(`.rs-rr-${part} .rs-rr-${on}`)].map(outline);
      for (const line of ["line", "seam", "stripe", "rim", "shine"]) {
        for (const path of frame.querySelectorAll(`.rs-rr-${part} .rs-rr-${line}`)) {
          lines++;
          const half = strokeWidth(path, css) / 2;
          for (const [x, y] of outline(path)) {
            for (const [dx, dy] of [
              [half, 0],
              [-half, 0],
              [0, half],
              [0, -half],
            ] as Point[]) {
              const inside = shapes.some((shape) => within([x + dx, y + dy], shape));
              expect(inside, `${line} of ${part} at ${x}, ${y}`).toBe(true);
            }
          }
        }
      }
    }
    expect(lines).toBe(9);
  });
});
