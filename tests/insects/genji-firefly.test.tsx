import { describe, expect, it } from "vitest";
import { GENJI_FIREFLY_INFO, GenjiFireflySpinner } from "../../src/insects/genji-firefly";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/051-genji-firefly/spec.md that can be verified from the structure. The look
// is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GenjiFireflySpinner);
const BEHAVIORS = ["glow", "sync", "perch"] as const;
const CYCLES = { glow: 4, sync: 4, perch: 6 };

type Point = [number, number];
/** x' = a x + c y + e, y' = b x + d y + f */
type Matrix = [number, number, number, number, number, number];

const multiply = (m: Matrix, n: Matrix): Matrix => [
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

/** The matrix of a transform, written as an attribute or in CSS. */
function matrix(transform: string): Matrix {
  let result: Matrix = [1, 0, 0, 1, 0, 0];
  for (const [, name, list = ""] of transform.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const n = list.split(/[\s,]+/).map((v) => Number.parseFloat(v));
    const [a = 0, b, c = 0] = n;
    const t = (a * Math.PI) / 180;
    const next: Matrix | undefined = {
      translate: [1, 0, 0, 1, a, b ?? 0] as Matrix,
      scale: [a, 0, 0, b ?? a, 0, 0] as Matrix,
      rotate: multiply(
        multiply(
          [1, 0, 0, 1, b ?? 0, c],
          [Math.cos(t), Math.sin(t), -Math.sin(t), Math.cos(t), 0, 0],
        ),
        [1, 0, 0, 1, -(b ?? 0), -c],
      ),
    }[name ?? ""];
    if (!next) throw new Error(`unknown transform ${name}`);
    result = multiply(result, next);
  }
  return result;
}

type Stop = { at: number; value: string };

const read = new Map<string, Stop[]>();

/** The keyframes as a list of times (0 to 1) and declarations, in order of time. */
function timeline(css: string, name: string): Stop[] {
  // The CSS is the same in every test: read each keyframes once.
  const known = read.get(name);
  if (known) return known;
  const list = [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value })),
    )
    .sort((a, b) => a.at - b.at);
  read.set(name, list);
  return list;
}

const valueOf = (stop: Stop | undefined, property: string) =>
  new RegExp(`(?:^|;)${property}:([^;]*)`).exec(stop?.value ?? "")?.[1] ?? "";

/** The value of a property at a time of the keyframes; numbers in between are mixed. */
function during(css: string, name: string, at: number, property: string): string {
  const all = timeline(css, name);
  const i = all.findIndex((s) => s.at >= at);
  const to = all[i];
  const from = all[i - 1] ?? to;
  if (!to || !from) throw new Error(`${name} has no stop at or after ${at}`);
  const k = to.at === from.at ? 1 : (at - from.at) / (to.at - from.at);
  const before = valueOf(from, property).match(/-?[\d.]+/g) ?? [];
  let n = 0;
  return valueOf(to, property).replace(/-?[\d.]+/g, (v) => {
    const a = Number(before[n++] ?? v);
    return `${a + (Number(v) - a) * k}`;
  });
}

/** What the rules outside keyframes say about a property of an element: the most specific, then the last. */
function still(element: Element, css: string, property: string): string | undefined {
  let found: string | undefined;
  let best = 0;
  for (const line of css.split("\n")) {
    const [, selectors = "", body = ""] = /^(\.[^{]*)\{([^}]*)\}$/.exec(line) ?? [];
    const value = new RegExp(`(?:^|;)${property}:([^;]*)`).exec(body)?.[1];
    if (value === undefined) continue;
    for (const selector of selectors.split(",")) {
      const classes = selector.split(".").length;
      if (classes >= best && element.matches(selector)) [found, best] = [value, classes];
    }
  }
  return found;
}

interface Link {
  origin: Point;
  fixed: Matrix;
  motion: ReturnType<typeof appliedMotion>;
}

const chains = new WeakMap<Element, Link[]>();

/** The transforms of an element and of the groups around it, from the inside out. */
function chain(element: Element, css: string): Link[] {
  const known = chains.get(element);
  if (known) return known;
  const links: Link[] = [];
  for (let e: Element | null = element; e && e.tagName !== "svg"; e = e.parentElement) {
    const motion = appliedMotion(e, css);
    const rule = still(e, css, "transform");
    const attribute = e.getAttribute("transform");
    if (!motion && rule === undefined && attribute === null) continue;
    if (motion || rule !== undefined) expect(attribute).toBeNull(); // CSS would replace it
    const [x = 0, y = 0] = (still(e, css, "transform-origin") ?? "0 0")
      .split(" ")
      .map((v) => Number.parseFloat(v));
    links.push({ origin: [x, y], fixed: matrix(rule ?? attribute ?? ""), motion });
  }
  chains.set(element, links);
  return links;
}

/** From an element's coordinates to the frame's: without motion, or at a time of the cycle (0 to 1). */
function toFrame(element: Element, css: string, cycle = 1, at?: number): Matrix {
  return chain(element, css).reduce<Matrix>(
    (inner, { origin: [x, y], fixed, motion }) => {
      let own = fixed;
      if (motion && at !== undefined) {
        const phase = ((at * cycle - motion.delay) / motion.seconds) % 1;
        // The lantern changes its color only
        own = matrix(during(css, motion.name, phase, "transform"));
      }
      return multiply(multiply([1, 0, 0, 1, x, y], multiply(own, [1, 0, 0, 1, -x, -y])), inner);
    },
    [1, 0, 0, 1, 0, 0],
  );
}

/** Where a point of an element is without motion. */
const rest = (element: Element, point: Point, css: string) => apply(toFrame(element, css), point);

/** Points on the line itself (not the control points) of the paths with M, L, H, V, Q, C and Z. */
function outline(element: Element, parts = 4): Point[] {
  const all: Point[] = [];
  let at: Point = [0, 0];
  for (const [, command = "", list = ""] of (element.getAttribute("d") ?? "").matchAll(
    /([A-Za-z])([^A-Za-z]*)/g,
  )) {
    const n = (list.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "H") n.push(at[1]);
    if (command === "V") n.unshift(at[0]);
    const step = { Q: 4, C: 6 }[command] ?? 2;
    for (let i = 0; i < n.length; i += step) {
      const p: Point[] = [at];
      for (let k = i; k < i + step; k += 2) p.push([n[k] ?? NaN, n[k + 1] ?? NaN]);
      for (const t of step === 2 ? [1] : Array.from({ length: parts }, (_, k) => (k + 1) / parts)) {
        let line = p;
        while (line.length > 1) {
          line = line.slice(1).map((b, k): Point => {
            const a = line[k] ?? b;
            return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          });
        }
        all.push(line[0] as Point);
      }
      at = p.at(-1) as Point;
    }
  }
  return all;
}

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
/** The points farthest to the left and to the right. */
const ends = (points: Point[]) => [
  points.reduce((a, b) => (b[0] < a[0] ? b : a)),
  points.reduce((a, b) => (b[0] > a[0] ? b : a)),
];

/** Points on the outline of a path, a circle or an ellipse. */
function edge(element: Element): Point[] {
  if (element.tagName === "path") return outline(element);
  const n = (name: string) => Number(element.getAttribute(name));
  const [rx, ry] = [n("rx") || n("r"), n("ry") || n("r")];
  return Array.from({ length: 16 }, (_, i): Point => {
    const t = (i * Math.PI) / 8;
    return [n("cx") + rx * Math.cos(t), n("cy") + ry * Math.sin(t)];
  });
}

/** Whether the point is inside the closed outline. */
const inside = ([x, y]: Point, shape: Point[]) =>
  shape.filter((a, i) => {
    const b = shape.at(i - 1) as Point;
    return a[1] > y !== b[1] > y && x < a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]);
  }).length %
    2 ===
  1;

const middle = (points: Point[]): Point => [
  points.reduce((sum, [x]) => sum + x, 0) / points.length,
  points.reduce((sum, [, y]) => sum + y, 0) / points.length,
];

/** The separate lines of a path: one path string for each M. */
const lines = (path: Element | null) =>
  (path?.getAttribute("d") ?? "")
    .split("M")
    .slice(1)
    .map((d): Point[] => {
      const n = (d.match(/-?[\d.]+/g) ?? []).map(Number);
      return n.flatMap((x, i): Point[] => (i % 2 ? [] : [[x, n[i + 1] ?? NaN]]));
    });

/** Whether the element is drawn: no group around it is hidden, clear or shrunk to nothing. */
function shown(element: Element, css: string): boolean {
  for (let e: Element | null = element; e && e.tagName !== "svg"; e = e.parentElement) {
    if (still(e, css, "display") === "none" || still(e, css, "opacity") === "0") return false;
  }
  return true;
}

/** What is drawn of the parts that a selector finds. */
const seen = (root: Element, css: string, selector: string) =>
  [...root.querySelectorAll(selector)].filter((part) => shown(part, css));

/** The keyframes that move an element or a group around it. */
const motions = (element: Element, css: string) =>
  chain(element, css).flatMap(({ motion }) => (motion ? [motion.name] : []));

/** The outline of an element in the frame, without motion or at a time of the cycle (0 to 1). */
function drawn(element: Element, css: string, cycle = 1, at?: number): Point[] {
  const m = toFrame(element, css, cycle, at);
  return edge(element).map((point) => apply(m, point));
}

/** Counterclockwise from "right", as in the measured photographs. */
const heading = (from: Point, to: Point) =>
  (Math.atan2(from[1] - to[1], to[0] - from[0]) * 180) / Math.PI;

/** The direction, the length and the width of a part that hangs on a hinge. */
function reach(points: Point[], hinge: Point) {
  const tip = points.reduce((a, b) => (distance(b, hinge) > distance(a, hinge) ? b : a));
  const length = distance(tip, hinge);
  const across = points.map(
    ([x, y]) =>
      ((x - hinge[0]) * (tip[1] - hinge[1]) - (y - hinge[1]) * (tip[0] - hinge[0])) / length,
  );
  return {
    angle: heading(hinge, tip),
    length,
    width: Math.max(...across) - Math.min(...across),
  };
}

/** The declarations of the last rule whose selector is exactly this one. */
function rule(css: string, selector: string): string {
  const body = css
    .split("@keyframes")[0]
    ?.split("\n")
    .filter((line) => line.replace(/\{.*/, "").split(",").includes(selector))
    .at(-1);
  if (body === undefined) throw new Error(`no rule for ${selector}`);
  return body;
}

const degrees = (value: string) => Number(/rotate\((-?[\d.]+)deg\)/.exec(value)?.[1]);

/** The main animal, without the other males of "sync". */
const main = (frame: HTMLElement) => frame.querySelector(".rs-gf-air") as Element;
const one = (root: Element, selector: string) => root.querySelector(selector) as Element;

describe("Genji firefly", () => {
  describeSpinnerContract(GenjiFireflySpinner, GENJI_FIREFLY_INFO, {
    spec: "051-genji-firefly",
    scientificName: "Nipponoluciola cruciata",
    behaviors: { glow: 4, sync: 4, perch: 6 },
    morphs: ["normal"],
    primary: "body",
    secondary: "glow",
  });

  it("FR-001, FR-002: heads right; hangs steeply in flight, sits nearly level on the leaf", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const animal = main(frame);
      const eye = middle(drawn(one(animal, ".rs-gf-eye"), css));
      const [lamp] = seen(animal, css, ".rs-gf-lamp");
      const lantern = middle(drawn(lamp as Element, css));
      expect(eye[0] - lantern[0]).toBeGreaterThan(15);
      if (behavior !== "perch") expect(lantern[1] - eye[1]).toBeGreaterThan(20);
      // A good part of the frame, not a speck
      expect(distance(eye, lantern)).toBeGreaterThan(behavior === "sync" ? 33 : 45);
    }
    const { css } = setup();
    const flight = degrees(rule(css, ".rs-gf-bug"));
    // Measured in flight: 54.9 to 56.4 degrees from the horizontal
    expect(flight).toBeLessThanOrEqual(-50);
    expect(flight).toBeGreaterThanOrEqual(-60);
    // The segments of the lantern hang flatter than the body: 9 and 11 degrees were measured
    const flatter = degrees(rule(css, ".rs-gf-abd")) + degrees(rule(css, ".rs-gf-end"));
    expect(flatter).toBeGreaterThanOrEqual(8);
    expect(flatter).toBeLessThanOrEqual(16);
    expect(Math.abs(degrees(rule(css, ".rs-gf-b-perch .rs-gf-bug")))).toBeLessThanOrEqual(15);
  });

  it("FR-003: both wing cases are held up without beating; closed over the back on the leaf", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const cases = seen(
        main(frame),
        css,
        ".rs-gf-e1 > .rs-gf-body,.rs-gf-e2 > .rs-gf-body",
      ).filter((part) => !part.closest(".rs-gf-edge"));
      const angles = cases.map((part) => {
        expect(motions(part, css)).not.toContain("rs-gf-beat");
        expect(appliedMotion(part.parentElement as Element, css)).toBeUndefined();
        return reach(drawn(part, css), rest(part, [61, 45], css)).angle;
      });
      if (behavior === "perch") {
        expect(angles).toHaveLength(1); // the near one covers the other
        expect(Math.abs(angles[0] ?? 0)).toBeGreaterThan(165);
      } else {
        expect(angles).toHaveLength(2);
        for (const angle of angles) {
          expect(angle).toBeGreaterThan(105);
          expect(angle).toBeLessThan(145);
        }
        expect(Math.abs((angles[0] ?? 0) - (angles[1] ?? 0))).toBeGreaterThan(8); // two of them
      }
    }
  });

  it("FR-003: the hindwings stand up behind the wing cases and sweep down below the breast", () => {
    for (const behavior of ["glow", "sync"] as const) {
      const { frame, css } = setup({ behavior });
      const wings = seen(main(frame), css, ".rs-gf-w1 > .rs-gf-wing,.rs-gf-w2 > .rs-gf-wing");
      expect(wings).toHaveLength(2);
      const others = seen(frame, css, ".rs-gf-more .rs-gf-w1 > .rs-gf-wing");
      expect(others).toHaveLength(behavior === "sync" ? 4 : 0);
      for (const wing of [...wings, ...others]) {
        const beat = appliedMotion(wing.parentElement as Element, css);
        const seconds = beat?.seconds ?? NaN;
        expect(seconds).toBeGreaterThanOrEqual(0.8); // slowed, it must not flicker
        // A part of the beat, for the wing alone: the rest of the animal stands still
        const at = (k: number) => {
          const link = chain(wing, css)[0] as Link;
          const move = matrix(during(css, beat?.name ?? "", k, "transform"));
          const points = edge(wing).map((p) => {
            const [x, y] = apply(move, [p[0] - link.origin[0], p[1] - link.origin[1]]);
            return rest(wing.closest(".rs-gf-bug") as Element, add([x, y], link.origin), css);
          });
          return reach(points, rest(wing.closest(".rs-gf-bug") as Element, link.origin, css));
        };
        const [up, half, down] = [at(0), at(0.25), at(0.5)];
        // Kawano 2019, fig. 4: up at 130 to 150 degrees, down at -25 to -45
        expect(up.angle).toBeGreaterThan(128);
        expect(up.angle).toBeLessThan(152);
        expect(down.angle).toBeLessThan(-20);
        expect(down.angle).toBeGreaterThan(-50);
        // Half way it is narrower, and still a wing
        expect(half.length).toBeGreaterThan(up.length * 0.6);
        expect(half.width).toBeLessThan(up.width * 0.65);
        expect(half.width).toBeGreaterThan(up.width * 0.3);
        // One sweep, past the abdomen, without turning back; and the same way up again
        const sweep = Array.from({ length: 11 }, (_, i) => (at(i / 20).angle + 360) % 360);
        for (const [i, angle] of sweep.slice(1).entries()) {
          expect(angle).toBeGreaterThan(sweep[i] ?? NaN);
        }
        for (const k of [0.1, 0.25, 0.4]) expect(at(1 - k).angle).toBeCloseTo(at(k).angle);
        // Without motion they are up
        const still = reach(
          drawn(wing, css),
          rest(wing, chain(wing, css)[0]?.origin ?? [0, 0], css),
        );
        expect(still.angle).toBeCloseTo(up.angle, 1);
      }
    }
    const { frame, css } = setup({ behavior: "perch" });
    expect(seen(frame, css, ".rs-gf-wing")).toHaveLength(0);
  });

  it("FR-004: the lantern is on the underside of the end of the abdomen: two segments, or one", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const animal = main(frame);
      const lamps = seen(animal, css, ".rs-gf-lamp");
      expect(lamps).toHaveLength(behavior === "perch" ? 1 : 2);
      const abdomen = [...animal.querySelectorAll(".rs-gf-abd > .rs-gf-body")]
        .filter((part) => !part.closest(".rs-gf-edge"))
        .map((part) => ({ part, points: drawn(part, css) }));
      expect(abdomen).toHaveLength(2);
      const light = one(animal, ".rs-gf-light");
      for (const lamp of lamps) {
        expect(lamp.closest(".rs-gf-e1,.rs-gf-e2")).toBeNull();
        // It lies within the abdomen (a hair inside its own outline, as the two share an edge)
        const points = drawn(lamp, css);
        const center = middle(points);
        for (const [x, y] of points) {
          const near: Point = [x + (center[0] - x) * 0.05, y + (center[1] - y) * 0.05];
          expect(abdomen.some((body) => inside(near, body.points))).toBe(true);
        }
        // The back above it stays dark
        const top = (part: Element) => Math.min(...edge(part).map(([, y]) => y));
        const end = abdomen.find(({ part }) => part.matches(".rs-gf-end"))?.part as Element;
        expect(top(lamp)).toBeGreaterThan(top(end) + 3);
        // The light shines behind the animal, not over it
        expect(light.compareDocumentPosition(lamp) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(light.compareDocumentPosition(end) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      }
    }
  });

  it("FR-004: the light comes from the lantern; on the leaf it falls between belly and leaf", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      for (const bug of seen(frame, css, ".rs-gf-bug")) {
        const lantern = middle(seen(bug, css, ".rs-gf-lamp").flatMap((l) => drawn(l, css)));
        const light = one(bug, ".rs-gf-light");
        const [x = NaN, y = NaN] = (still(light, css, "transform-origin") ?? "")
          .split(" ")
          .map((v) => Number.parseFloat(v));
        expect(distance(rest(light, [x, y], css), lantern)).toBeLessThan(5);
        const halos = seen(bug, css, "circle.rs-gf-halo");
        expect(halos).toHaveLength(3);
        for (const halo of halos) {
          const center = middle(drawn(halo, css));
          expect(distance(center, lantern)).toBeLessThan(behavior === "perch" ? 9 : 4);
          if (behavior === "perch") expect(center[1]).toBeGreaterThan(lantern[1] + 2);
        }
      }
    }
    // The leaf is lit under the lantern, more strongly than the air, and hardly anything is above the back
    const { frame, css } = setup({ behavior: "perch" });
    const patch = one(frame, ".rs-gf-lit");
    const leaf = drawn(one(frame, ".rs-gf-leaf"), css);
    expect(shown(patch, css)).toBe(true);
    for (const point of drawn(patch, css)) expect(inside(point, leaf)).toBe(true);
    const halo = one(main(frame), ".rs-gf-halo");
    expect(Number(still(patch, css, "opacity"))).toBeGreaterThan(
      2 * Number(still(halo, css, "opacity")),
    );
    const top = (part: Element) => Math.min(...drawn(part, css).map(([, y]) => y));
    const back = top(one(main(frame), ".rs-gf-e1 > .rs-gf-body"));
    expect(top(halo)).toBeGreaterThan(back - 2);
  });

  it("FR-005, FR-006: one smooth swell per cycle, that comes slowly and goes more slowly", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const bugs = seen(frame, css, ".rs-gf-bug");
      expect(bugs).toHaveLength(behavior === "sync" ? 5 : 1);
      for (const bug of bugs) {
        const light = appliedMotion(one(bug, ".rs-gf-light"), css);
        const cycle = light?.seconds ?? Number.NaN;
        expect(cycle).toBe(CYCLES[behavior]);
        const steps = timeline(css, light?.name ?? "").map((step) => ({
          at: step.at * cycle,
          opacity: Number(/opacity:([\d.]+)/.exec(step.value)?.[1]),
          size: Number(/scale\(([\d.]+)\)/.exec(step.value)?.[1]),
        }));
        const lit = steps.flatMap((step, i) => (step.opacity > 0 ? [i] : []));
        const [first = 0, last = 0] = [lit[0], lit.at(-1)];
        expect(last - first).toBe(lit.length - 1); // one swell, not two
        const at = (i: number) => steps[i]?.at ?? Number.NaN;
        const rise = at(first) - at(first - 1);
        const fall = at(last + 1) - at(last);
        expect(rise).toBeGreaterThanOrEqual(0.7);
        expect(fall).toBeGreaterThan(rise * 1.2);
        expect(at(last) - at(first)).toBeLessThan(fall);
        expect(at(first - 1) + cycle - at(last + 1)).toBeGreaterThan(1); // dark in between
        for (const step of steps) expect(step.size).toBeCloseTo(step.opacity ? 1 : 0.3);
        // The lantern itself keeps the times of the light around it, and nothing jumps
        for (const part of seen(bug, css, ".rs-gf-lamp")) {
          const lamp = appliedMotion(part, css);
          expect(lamp?.seconds).toBe(cycle);
          expect(lamp?.delay).toBe(light?.delay);
          const colors = timeline(css, lamp?.name ?? "");
          expect(colors.map((step) => step.at * cycle)).toEqual(steps.map((step) => step.at));
          for (const [i, step] of colors.entries()) {
            expect(step.value).toBe(`fill:var(--rs-${steps[i]?.opacity ? "lit" : "lantern"})`);
          }
        }
        expect(keyframes(css, light?.name ?? "")).not.toContain("animation-timing-function");
      }
      expect(css).not.toContain("steps(");
      expect(rule(css, `.rs-gf-b-${behavior} .rs-gf-light`)).toContain(" ease-in-out ");
      expect(rule(css, `.rs-gf-b-${behavior} .rs-gf-lamp`)).toContain(" ease-in-out ");
    }
  });

  it("FR-007: the other males light up together with the first, each beating its own wings", () => {
    const { frame, css } = setup({ behavior: "sync" });
    const others = seen(frame, css, ".rs-gf-more .rs-gf-bug");
    expect(others.length).toBeGreaterThanOrEqual(3);
    const own = appliedMotion(one(main(frame), ".rs-gf-light"), css);
    const beats = new Set([appliedMotion(one(main(frame), ".rs-gf-w1"), css)?.delay]);
    for (const other of others) {
      const light = appliedMotion(one(other, ".rs-gf-light"), css);
      expect(light?.name).toBe(own?.name);
      const ahead = Math.abs(light?.delay ?? Number.NaN) % 4;
      expect(Math.min(ahead, 4 - ahead)).toBeLessThanOrEqual(0.15);
      beats.add(appliedMotion(one(other, ".rs-gf-w1"), css)?.delay);
      // Farther away, so smaller, but not a dot
      const length = Math.max(
        ...drawn(one(other, ".rs-gf-e1 > .rs-gf-body"), css).map((p) =>
          distance(p, rest(one(other, ".rs-gf-e1 > .rs-gf-body"), [61, 45], css)),
        ),
      );
      expect(length).toBeGreaterThan(7);
      expect(length).toBeLessThan(20);
    }
    expect(beats.size).toBe(others.length + 1);
    for (const behavior of ["glow", "perch"] as const) {
      const alone = setup({ behavior });
      expect(seen(alone.frame, alone.css, ".rs-gf-more .rs-gf-bug")).toHaveLength(0);
    }
  });

  it("FR-008: on the leaf nothing moves but the light and the antennae", () => {
    const { frame, css } = setup({ behavior: "perch" });
    const moving = seen(main(frame), css, "path,circle,ellipse").filter((part) => {
      for (let e: Element | null = part; e && e.tagName !== "svg"; e = e.parentElement) {
        if (appliedMotion(e, css)) return true;
      }
      return false;
    });
    expect(moving.length).toBeGreaterThan(0);
    for (const part of moving) {
      expect(part.closest(".rs-gf-light,.rs-gf-lamp,.rs-gf-ant"), part.outerHTML).not.toBeNull();
    }
  });

  it("FR-008: she turns one antenna, then the other, and only while it is dark", () => {
    const { frame, css } = setup({ behavior: "perch" });
    /** From the last stop at rest before the motion to the first one after it. */
    const span = (name: string, resting: string) => {
      const steps = timeline(css, name);
      const busy = steps.flatMap((step, i) => (step.value.includes(resting) ? [] : [i]));
      return [steps[(busy[0] ?? NaN) - 1]?.at ?? NaN, steps[(busy.at(-1) ?? NaN) + 1]?.at ?? NaN];
    };
    const [on = NaN, off = NaN] = span("rs-gf-pulse", "opacity:0");
    const spans = [".rs-gf-a1", ".rs-gf-a2"].map((selector) => {
      const name = appliedMotion(one(main(frame), selector), css)?.name ?? "";
      const turns = timeline(css, name).map((step) => Math.abs(degrees(step.value)));
      expect(Math.max(...turns)).toBeGreaterThanOrEqual(10);
      expect(Math.max(...turns)).toBeLessThanOrEqual(35);
      const [from = NaN, to = NaN] = span(name, "rotate(0deg)");
      expect(to <= on || from >= off, `${name} ${from}-${to}, light ${on}-${off}`).toBe(true);
      return [from, to] as const;
    });
    const [first, second] = [...spans].sort((a, b) => a[0] - b[0]);
    expect(first?.[1]).toBeLessThan(second?.[0] ?? NaN);
  });

  it("FR-008, FR-009: six legs stand on the leaf; three bent ones hang in flight, and no leaf", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const animal = main(frame);
      const part = (selector: string) => {
        const found = seen(animal, css, selector).filter((e) => !e.closest(".rs-gf-edge"));
        expect(found).toHaveLength(1);
        return found[0] as Element;
      };
      const [leg, foot] = [part(".rs-gf-leg"), part(".rs-gf-foot")];
      const legs = lines(leg);
      expect(legs).toHaveLength(behavior === "perch" ? 6 : 3); // in flight the near ones cover the far
      expect(lines(foot).map((line) => line[0])).toEqual(legs.map((line) => line.at(-1)));
      const breast = [...animal.querySelectorAll(".rs-gf-body")].map((e) => edge(e));
      for (const [hip, knee, end] of legs as [Point, Point, Point][]) {
        expect(breast.some((shape) => inside(hip, shape))).toBe(true);
        const bend = Math.abs(heading(hip, knee) - heading(knee, end));
        expect(Math.min(bend, 360 - bend)).toBeGreaterThan(20);
      }
      expect(seen(animal, css, ".rs-gf-leaf")).toHaveLength(behavior === "perch" ? 1 : 0);
      if (behavior !== "perch") continue;
      // Every foot is on the upper side of the leaf
      const leaf = outline(part(".rs-gf-leaf"), 40);
      for (const line of lines(foot)) {
        for (const [x, y] of line) {
          const near = leaf.filter((p) => Math.abs(p[0] - x) < 1.5).map((p) => p[1]);
          expect(y - Math.min(...near)).toBeGreaterThan(-1.5);
          expect(y - Math.min(...near)).toBeLessThan(5);
        }
      }
    }
  });

  it("FR-009: two antennae, longer than the head", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const animal = main(frame);
      const eye = middle(edge(one(animal, ".rs-gf-eye")));
      const head = [...animal.querySelectorAll(".rs-gf-body")]
        .map((e) => edge(e))
        .find((shape) => inside(eye, shape)) as Point[];
      const xs = head.map(([x]) => x);
      for (const layer of [true, false]) {
        const antennae = seen(animal, css, ".rs-gf-ant").filter(
          (e) => (e.closest(".rs-gf-edge") !== null) === layer,
        );
        expect(antennae).toHaveLength(2);
        for (const antenna of antennae) {
          const [base, ...rest] = lines(antenna)[0] as [Point, ...Point[]];
          expect(inside(base, head)).toBe(true);
          expect(distance(base, rest.at(-1) as Point)).toBeGreaterThan(
            Math.max(...xs) - Math.min(...xs),
          );
        }
      }
    }
  });

  it("FR-010: pink, black and yellow-green, an ivory lantern, and a rim lighter than the body", () => {
    const { frame, css } = setup();
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const [r, g, b] = channels(token("pink"));
    expect(r).toBeGreaterThan(Math.max(g, b) * 1.5);
    expect(b).toBeGreaterThan(g); // pink, not orange
    for (const name of ["glow", "lit"]) {
      const light = channels(token(name));
      expect(light[1]).toBeGreaterThan(light[0]); // greener than yellow
      expect(light[2]).toBeLessThan(100);
    }
    expect(Math.max(...channels(token("body")))).toBeLessThan(0x50);
    const ivory = channels(token("lantern"));
    expect(Math.min(...ivory)).toBeGreaterThan(150);
    expect(ivory[0]).toBeGreaterThan(ivory[2]);
    expect(lightness(token("edge"))).toBeGreaterThan(lightness(token("body")) * 1.7);
    expect(Number(/--rs-gf-r:([\d.]+)px/.exec(rule(css, ".rs-gf-edge"))?.[1])).toBeGreaterThan(1);
  });

  it("FR-010: the dark line on the thorax widens into the arms of a cross and ends in the pink", () => {
    const { frame } = setup();
    for (const pink of frame.querySelectorAll(".rs-gf-pink")) {
      const shape = outline(pink, 20);
      const ys = shape.map(([, y]) => y);
      /** The dark gap in the pink at a height: 0 where the pink is not divided. */
      const gap = (y: number) => {
        const cuts = shape
          .flatMap((a, i) => {
            const b = shape.at(i - 1) as Point;
            if (a[1] > y === b[1] > y) return [];
            return [a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])];
          })
          .sort((m, n) => m - n);
        return cuts.length === 4 ? (cuts[2] ?? 0) - (cuts[1] ?? 0) : 0;
      };
      const top = Math.min(...ys);
      const gaps = Array.from({ length: 24 }, (_, i) => gap(top + 0.8 + i * 0.5));
      const stem = gaps[0] ?? 0;
      expect(stem).toBeGreaterThan(1);
      expect(Math.max(...gaps)).toBeGreaterThan(stem * 1.3);
      expect(gaps.at(-1)).toBe(0);
    }
  });

  it("FR-011: in mono the shapes are ink and the lines, the thorax and the lantern paper", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "glow", "edge", "eye", "wing", "leaf"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["lit", "lantern", "pink", "shine", "rib"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
  });

  it("FR-012: at rest the light is on", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      for (const bug of seen(frame, css, ".rs-gf-bug")) {
        const light = one(bug, ".rs-gf-light");
        expect(still(light, css, "opacity")).toBeUndefined();
        expect(still(light, css, "transform")).toBeUndefined();
        for (const lamp of seen(bug, css, ".rs-gf-lamp")) {
          expect(still(lamp, css, "opacity")).toBeUndefined();
          expect(still(lamp, css, "fill")).toBe("var(--rs-lit)");
        }
        const halos = [...bug.querySelectorAll("circle.rs-gf-halo")];
        const strength = halos.map((halo) => Number(still(halo, css, "opacity")));
        for (const value of strength) expect(value).toBeGreaterThan(0.1);
        expect(strength.at(-1)).toBeGreaterThan(2 * (strength[0] ?? NaN)); // strongest inside
        const size = halos.map((halo) => distance(...(ends(drawn(halo, css)) as [Point, Point])));
        expect(Math.min(...size)).toBeGreaterThan(4);
      }
    }
  });

  it("SC-002: every motion ends as it began, and everything stays inside the frame", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const cycle = CYCLES[behavior];
      const used = new Set(
        [...frame.querySelectorAll("svg *")].flatMap((e) => appliedMotion(e, css)?.name ?? []),
      );
      expect(used.size).toBeGreaterThanOrEqual(4);
      for (const name of used) {
        const steps = timeline(css, name);
        expect([steps[0]?.at, steps.at(-1)?.at], name).toEqual([0, 1]);
        expect(steps.at(-1)?.value, name).toBe(steps[0]?.value);
      }
      const svg = one(frame, "svg");
      for (const part of seen(svg, css, "path,circle,ellipse")) {
        for (const at of [0, 0.03, 0.0625, 0.1, 0.125, 0.16, 0.21, 0.25, 0.375, 0.5, 0.75, 0.83]) {
          for (const v of drawn(part, css, cycle, at).flat()) {
            expect(v, `${behavior} at ${at}: ${part.getAttribute("class")}`).toBeGreaterThan(0);
            expect(v, `${behavior} at ${at}: ${part.getAttribute("class")}`).toBeLessThan(100);
          }
        }
      }
    }
  });
});
