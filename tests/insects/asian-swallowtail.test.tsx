import { describe, expect, it } from "vitest";
import {
  ASIAN_SWALLOWTAIL_INFO,
  AsianSwallowtailSpinner,
} from "../../src/insects/asian-swallowtail";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/050-asian-swallowtail/spec.md that can be verified from the structure. The
// look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(AsianSwallowtailSpinner);

const BEHAVIORS = ["egg-laying", "sip", "flutter"] as const;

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
      scaleY: [1, 0, 0, a, 0, 0] as Matrix,
      skewX: [1, 0, Math.tan(t), 1, 0, 0] as Matrix,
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

/** Where a point of an element is in the frame, at a time of the cycle (0 to 1). */
function place(element: Element, point: Point, css: string, cycle: number, at: number): Point {
  let result = point;
  for (const { origin, fixed, motion } of chain(element, css)) {
    const [ox, oy] = origin;
    const moved =
      motion && during(css, motion.name, ((at * cycle) / motion.seconds) % 1, "transform");
    const [x, y] = apply(moved ? matrix(moved) : fixed, [result[0] - ox, result[1] - oy]);
    result = [x + ox, y + oy];
  }
  return result;
}

/** The points of a path written with absolute M, L, H, V, Q, C and Z: one list for each M. */
function strokes(element: Element | null | undefined): Point[][] {
  const all: Point[][] = [];
  let at: Point = [0, 0];
  for (const [, command = "", list = ""] of (element?.getAttribute("d") ?? "").matchAll(
    /([A-Za-z])([^A-Za-z]*)/g,
  )) {
    const n = (list.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "M") all.push([]);
    if (command === "H") n.push(at[1]);
    if (command === "V") n.unshift(at[0]);
    expect("MLHVQCZ").toContain(command);
    for (let i = 0; i < n.length; i += 2) {
      at = [n[i] ?? NaN, n[i + 1] ?? NaN];
      all.at(-1)?.push(at);
    }
  }
  return all;
}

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
const cycleOf = (id: string) =>
  ASIAN_SWALLOWTAIL_INFO.behaviors.find((b) => b.id === id)?.cycleSeconds ?? NaN;
const TIMES = Array.from({ length: 101 }, (_, i) => i / 100);
const one = (frame: Element, selector: string) => frame.querySelector(selector) as Element;

describe("Asian swallowtail", () => {
  describeSpinnerContract(AsianSwallowtailSpinner, ASIAN_SWALLOWTAIL_INFO, {
    spec: "050-asian-swallowtail",
    scientificName: "Papilio xuthus",
    behaviors: { "egg-laying": 5, sip: 5, flutter: 2.4 },
    morphs: ["summer", "spring"],
    sameColorAs: { spring: "summer" },
    primary: "ground",
    secondary: "dark",
  });

  it("FR-002: four wings, one tail on each hindwing, none on the forewings", () => {
    const { frame } = setup();
    for (const side of [".rs-aw-near", ".rs-aw-far"]) {
      const wings = [...frame.querySelectorAll(side)].map((w) =>
        (strokes(w.querySelector(".rs-aw-dark"))[0] ?? []).map(([x]) => x),
      );
      expect(wings).toHaveLength(2);
      // The tail is the only part of the outline that reaches the left edge of the frame.
      expect(wings.filter((xs) => Math.min(...xs) < 12)).toHaveLength(1);
      const hind = wings.find((xs) => Math.min(...xs) < 12) ?? [];
      const tail = hind.map((x) => x < 20);
      expect(tail.filter((t, i) => t && !tail[i - 1])).toHaveLength(1);
    }
  });

  it("FR-002: the far pair shows behind the near one, at rest and at any time", () => {
    const tipOf = (w: Element) => outline(w).reduce((a, b) => (b[1] < a[1] ? b : a));
    const rest = setup();
    const tip = tipOf(one(rest.frame, ".rs-aw-near .rs-aw-dark"));
    // Without motion (the pose of reduced motion).
    const [ox = 0, oy = 0] = (
      still(one(rest.frame, ".rs-aw-far"), rest.css, "transform-origin") ?? ""
    )
      .split(" ")
      .map((v) => Number.parseFloat(v));
    const far = matrix(still(one(rest.frame, ".rs-aw-far"), rest.css, "transform") ?? "");
    const [x, y] = apply(far, [tip[0] - ox, tip[1] - oy]);
    expect(still(one(rest.frame, ".rs-aw-near"), rest.css, "transform")).toBeUndefined();
    expect(distance([x + ox, y + oy], tip)).toBeGreaterThan(3);
    // Painted before the near pair, with darker panels.
    const order = [...rest.frame.querySelectorAll(".rs-aw-far,.rs-aw-near")].map((w) =>
      w.classList.contains("rs-aw-far"),
    );
    expect(order).toEqual([true, true, false, false]);
    expect(still(one(rest.frame, ".rs-aw-far"), rest.css, "--rs-ground")).toBe("var(--rs-shade)");
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      for (const at of TIMES) {
        const [near, back] = [".rs-aw-near", ".rs-aw-far"].map((side) => {
          const fore = [...frame.querySelectorAll(`${side} .rs-aw-dark`)].find(
            (w) => tipOf(w)[1] === tip[1],
          );
          return place(fore as Element, tip, css, cycleOf(behavior), at);
        }) as [Point, Point];
        expect(distance(near, back), `${behavior} at ${at}`).toBeGreaterThan(2.5);
      }
    }
  });

  it("FR-003: the base of the forewing has pale lines lengthwise, not a solid patch", () => {
    const { frame, css } = setup();
    const streak = one(frame, ".rs-aw-near .rs-aw-streak");
    expect(still(streak, css, "stroke")).toBe("var(--rs-ground)");
    expect(still(streak, css, "fill")).toBe("none");
    const lines = strokes(streak);
    expect(lines.length).toBeGreaterThanOrEqual(3);
    for (const line of lines) {
      const [from, to] = [line[0] as Point, line[1] as Point];
      expect(Math.abs(to[1] - from[1])).toBeGreaterThan(3 * Math.abs(to[0] - from[0]));
      expect(distance(to, [68, 64])).toBeLessThan(7); // near the hinge of the wing
    }
  });

  it("FR-004: six legs that stand and two antennae with clubs, in a color that shows on both pages", () => {
    const { frame, css } = setup();
    const standing = [...frame.querySelectorAll(".rs-aw-stand path")];
    const legs = standing.flatMap(strokes);
    expect(legs).toHaveLength(6);
    for (const leg of legs) expect(leg.at(-1)?.[1]).toBe(89);
    const club = one(frame, ".rs-aw-trunk > .rs-aw-club");
    const clubs = strokes(club);
    expect(clubs).toHaveLength(2);
    // The antennae: two lines from the head, each ending in a club that is thicker than the line.
    const antenna = [...frame.querySelectorAll(".rs-aw-trunk > .rs-aw-limb")].filter(
      (p) => p !== club && !p.matches(".rs-aw-tuck"),
    );
    expect(antenna).toHaveLength(1);
    const lines = strokes(antenna[0]);
    expect(lines).toHaveLength(2);
    lines.forEach((line, i) => {
      const [from, to] = [line[0] as Point, line.at(-1) as Point];
      const [start, end] = [clubs[i]?.[0] as Point, clubs[i]?.at(-1) as Point];
      expect(distance(from, [77, 64.5])).toBeLessThan(5); // on the head
      expect(distance(from, to)).toBeGreaterThan(12);
      expect(Math.min(distance(to, start), distance(to, end))).toBeLessThan(1.5);
    });
    const width = (e: Element | undefined) => Number(still(e as Element, css, "stroke-width"));
    expect(width(club)).toBeGreaterThan(1.4 * width(antenna[0]));
    // Drawn, and neither dark nor light: at least 3:1 on white and on the dark page.
    for (const part of [...standing, club, ...antenna, one(frame, ".rs-aw-lip")]) {
      expect(still(part, css, "stroke")).toBe("var(--rs-limb)");
    }
    const luminance = (hex: string) =>
      channels(hex)
        .map((v) => v / 255)
        .map((v) => (v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92))
        .reduce((sum, v, i) => sum + v * ([0.2126, 0.7152, 0.0722][i] ?? 0), 0);
    const limb = luminance(frame.style.getPropertyValue("--rs-limb"));
    expect(1.05 / (limb + 0.05)).toBeGreaterThan(3);
    expect((limb + 0.05) / (luminance("#0d1117") + 0.05)).toBeGreaterThan(3);
    // The veins and the borders of the wings stay dark.
    expect(still(one(frame, ".rs-aw-near .rs-aw-dark"), css, "fill")).toBe("var(--rs-dark)");
  });

  it("FR-004: all six feet are on what she stands on, the leaf or the flower", () => {
    const { frame, css } = setup();
    const feet = [...frame.querySelectorAll(".rs-aw-stand path")]
      .flatMap(strokes)
      .map((leg) => leg.at(-1) as Point);
    const leaf = outline(one(frame, ".rs-aw-twig .rs-aw-leaf"), 60);
    for (const [x, y] of feet) {
      const edge = Math.min(...leaf.filter((p) => Math.abs(p[0] - x) < 1).map((p) => p[1]));
      expect(y - edge, `leaf at ${x}`).toBeGreaterThan(-0.3);
      expect(y - edge, `leaf at ${x}`).toBeLessThan(2);
    }
    // The florets are the round dots of a dashed line.
    const top = one(frame, ".rs-aw-top");
    const radius = Number(still(top, css, "stroke-width")) / 2;
    const gap = Number(still(top, css, "stroke-dasharray")?.split(" ")[1]);
    const line = [strokes(top)[0]?.[0] as Point, ...outline(top, 200).slice(1)];
    const florets: Point[] = [];
    let run = 0;
    line.forEach((p, i) => {
      run += i ? distance(p, line[i - 1] as Point) : 0;
      if (run >= florets.length * gap) florets.push(p);
    });
    for (const foot of feet) {
      const nearest = Math.min(...florets.map((p) => distance(p, foot)));
      expect(nearest, `floret at ${foot[0]}`).toBeLessThan(radius + 0.2); // it touches one
      expect(nearest, `floret at ${foot[0]}`).toBeGreaterThan(radius - 2); // on its upper edge
    }
  });

  it("FR-005: only the forelegs drum, in turn, and come back to the same place", () => {
    const { frame, css } = setup();
    const [near = [], far = []] = ["tap", "tap2"].map((name) => timeline(css, `rs-aw-${name}`));
    const up = (list: typeof near) =>
      list.filter((s) => !s.value.includes("(0deg)")).map((s) => s.at);
    expect(up(near)).toHaveLength(3);
    expect(up(far)).toHaveLength(3);
    for (const at of TIMES) {
      const feet = ["tap", "tap2"].map((name) => during(css, `rs-aw-${name}`, at, "transform"));
      expect(feet.filter((f) => f === "rotate(0deg)").length).toBeGreaterThanOrEqual(1);
    }
    const turns = [...up(near), ...up(far)].sort((a, b) => a - b);
    expect(turns.map((t) => up(near).includes(t))).toEqual([true, false, true, false, true, false]);
    const moving = [...frame.querySelectorAll(".rs-aw-stand path")].filter((p) =>
      appliedMotion(p, css),
    );
    expect(moving).toHaveLength(2);
    // They are the pair in front, and the foot leaves the leaf when it is up.
    const front = [...frame.querySelectorAll(".rs-aw-stand path")]
      .flatMap((p) => strokes(p).map((s) => ({ p, x: s.at(-1)?.[0] ?? 0 })))
      .sort((a, b) => b.x - a.x);
    expect(new Set(front.slice(0, 2).map((f) => f.p))).toEqual(new Set(moving));
    for (const leg of moving) {
      const foot = strokes(leg)[0]?.at(-1) as Point;
      const motion = appliedMotion(leg, css);
      for (const at of up(motion?.name === "rs-aw-tap" ? near : far)) {
        expect(place(leg, foot, css, 5, at)[1]).toBeLessThan(foot[1] - 2);
      }
    }
  });

  it("FR-006: a foot that carries weight stays, and the legs stay joined to the trunk", () => {
    for (const behavior of ["egg-laying", "sip"] as const) {
      const { frame, css } = setup({ behavior });
      const trunk = one(frame, ".rs-aw-trunk");
      for (const leg of frame.querySelectorAll(".rs-aw-stand path")) {
        for (const line of strokes(leg)) {
          const [hip, foot] = [line[0] as Point, line.at(-1) as Point];
          const start = place(leg, foot, css, 5, 0);
          for (const at of TIMES) {
            expect(
              distance(place(leg, hip, css, 5, at), place(trunk, hip, css, 5, at)),
              `${behavior} hip at ${at}`,
            ).toBeLessThan(0.3);
            if (appliedMotion(leg, css)) continue; // a drumming foreleg
            expect(distance(place(leg, foot, css, 5, at), start)).toBeLessThan(0.01);
          }
        }
      }
    }
  });

  it("FR-007: drumming ends, the abdomen curls to the leaf, one egg is left, the abdomen straightens", () => {
    const { frame, css } = setup();
    const curl = timeline(css, "rs-aw-curl");
    const bent = curl.filter((s) => !s.value.includes("(0deg)")).map((s) => s.at);
    const straight = curl.filter((s) => s.value.includes("(0deg)")).map((s) => s.at);
    const start = Math.max(...straight.filter((t) => t < (bent[0] ?? 0)));
    const end = Math.min(...straight.filter((t) => t > (bent.at(-1) ?? 1)));
    const lastTap = Math.max(
      ...["tap", "tap2"].flatMap((n) =>
        timeline(css, `rs-aw-${n}`)
          .filter((s) => !s.value.includes("(0deg)"))
          .map((s) => s.at),
      ),
    );
    expect(start).toBeGreaterThan(lastTap);
    // The ovipositor comes out only while the abdomen is on the leaf.
    const out = timeline(css, "rs-aw-push")
      .filter((s) => s.value.includes("(0px,0px)"))
      .map((s) => s.at);
    expect(still(one(frame, ".rs-aw-tip"), css, "transform")).toBe("translate(3px,0px)");
    for (const at of TIMES.filter((t) => t < (bent[0] ?? 1) - 0.02 || t > 0.67)) {
      expect(during(css, "rs-aw-push", at, "transform")).toBe("translate(3px,0px)");
    }
    expect(Math.min(...out)).toBeGreaterThan(bent[0] ?? 1);
    expect(Math.max(...out)).toBeLessThan(bent.at(-1) ?? 0);
    // Straight, the tip is far from the leaf; bent, it is in front of the thorax's end, on the leaf.
    const tip = one(frame, ".rs-aw-tip");
    const point = strokes(tip)[0]?.at(-1) as Point;
    const egg = one(frame, ".rs-aw-egg");
    const laid: Point = [Number(egg.getAttribute("cx")), Number(egg.getAttribute("cy"))];
    const before = place(tip, point, css, 5, 0);
    const down = place(tip, point, css, 5, out[0] ?? 0);
    expect(before[1]).toBeLessThan(86);
    expect(down[0] - before[0]).toBeGreaterThan(12); // forward
    expect(distance(down, laid)).toBeLessThan(3.5);
    // One egg: it grows at the tip, stays behind when the abdomen leaves, and is gone at the seam.
    expect(frame.querySelectorAll(".rs-aw-egg")).toHaveLength(1);
    expect(
      [...one(frame, ".rs-aw-twig").querySelectorAll("*")].map((e) => e.getAttribute("class")),
    ).toEqual(["rs-aw-l rs-aw-stem", "rs-aw-leaf", "rs-aw-l rs-aw-vein"]); // nothing else on the leaf
    const size = (at: number) =>
      Number(/scale\((.*)\)/.exec(during(css, "rs-aw-lay", at, "transform"))?.[1]);
    const seen = (at: number) => Number(during(css, "rs-aw-lay", at, "opacity")) * size(at);
    expect(seen(0)).toBe(0);
    expect(seen(start)).toBe(0);
    expect(seen(bent[0] ?? 0)).toBeLessThan(0.05);
    expect(seen(out.at(-1) ?? 0)).toBeGreaterThan(0.9);
    expect(seen(end)).toBe(1);
    expect(seen(1)).toBe(0);
  });

  it("FR-008: the proboscis is a coil under the head and unrolls into the flower only when it sips", () => {
    const { frame, css } = setup({ behavior: "sip" });
    const pieces = [...frame.querySelectorAll(".rs-aw-lip")];
    const last = pieces.at(-1) as Element;
    const end = strokes(last)[0]?.at(-1) as Point;
    const mouth = (at: number) => place(pieces[0] as Element, [0, 0], css, 5, at);
    const tip = (at: number) => place(last, end, css, 5, at);
    expect(distance(tip(0), mouth(0))).toBeLessThan(5);
    // Coiled: about two turns, small, and with no hole wider than the line.
    const joints = pieces.map((p) => place(p, [0, 0], css, 5, 0));
    for (const a of joints) for (const b of joints) expect(distance(a, b)).toBeLessThan(6);
    const angle = Number(/rotate\((.*?)deg/.exec(during(css, "rs-aw-roll", 0, "transform"))?.[1]);
    expect(angle * pieces.length).toBeGreaterThan(600);
    expect(angle).toBeLessThanOrEqual(75); // a rounder coil than a square
    const inner = joints.slice(-5);
    for (const a of inner) for (const b of inner) expect(distance(a, b)).toBeLessThan(2.5);
    expect(distance(tip(0.5), mouth(0.5))).toBeGreaterThan(20);
    // Every piece starts where the one before ends.
    pieces.slice(1).forEach((piece, i) => {
      const joint = strokes(pieces[i])[0]?.at(-1) as Point;
      for (const at of [0, 0.15, 0.5]) {
        expect(
          distance(
            place(piece, [0, 0], css, 5, at),
            place(pieces[i] as Element, joint, css, 5, at),
          ),
        ).toBeLessThan(0.01);
      }
    });
    // It stays in the flower as long as it is unrolled, although the head dips.
    const top = one(frame, ".rs-aw-top");
    const florets = outline(top, 50).map((p) => place(top, p, css, 5, 0));
    const radius = (Number(still(top, css, "stroke-width")) / 2) * 0.9;
    for (const at of TIMES.filter((t) => t >= 0.26 && t <= 0.7)) {
      const nearest = Math.min(...florets.map((p) => distance(tip(at), p)));
      expect(nearest, `tip at ${at}`).toBeLessThan(radius);
    }
    for (const behavior of ["egg-laying", "flutter"] as const) {
      const other = setup({ behavior });
      for (const piece of other.frame.querySelectorAll(".rs-aw-tongue,.rs-aw-knee")) {
        expect(appliedMotion(piece, other.css)).toBeUndefined();
      }
    }
  });

  it("FR-009: in flight the wings sweep from above the back to below the body, and the body rises", () => {
    const { frame, css } = setup({ behavior: "flutter" });
    const height = (side: string, at: number) => {
      const wings = [...frame.querySelectorAll(`${side} .rs-aw-dark`)];
      const top = (w: Element) => outline(w).reduce((a, b) => (b[1] < a[1] ? b : a));
      const wing = wings.reduce((a, b) => (top(b)[1] < top(a)[1] ? b : a));
      const trunk = place(one(frame, ".rs-aw-trunk"), [67, 66], css, 2.4, at);
      return trunk[1] - place(wing, top(wing), css, 2.4, at)[1];
    };
    for (const beat of [0, 0.5]) {
      const down = beat + 0.225;
      for (const side of [".rs-aw-near", ".rs-aw-far"]) {
        expect(height(side, beat)).toBeGreaterThan(40);
      }
      expect(height(".rs-aw-near", down)).toBeLessThan(-20);
      // The far pair is as low, but seen from a little above: spread behind the back, not on the face.
      expect(height(".rs-aw-far", down)).toBeLessThan(0.5 * height(".rs-aw-far", beat));
      expect(height(".rs-aw-far", down)).toBeGreaterThan(10);
    }
    const body = (at: number) => place(one(frame, ".rs-aw-trunk"), [67, 66], css, 2.4, at)[1];
    expect(body(0) - body(0.225)).toBeGreaterThan(5);
    expect(body(0.5) - body(0.725)).toBeGreaterThan(5);
    // The down stroke is the shorter one, and both pairs keep the same time.
    const scale = (name: string, at: number) =>
      Number(/scaleY\((.*?)\)/.exec(during(css, name, at, "transform"))?.[1]);
    for (const name of ["rs-aw-n3", "rs-aw-f3"]) {
      const lowest = TIMES.reduce((a, b) => (scale(name, b) < scale(name, a) ? b : a));
      expect(lowest, name).toBe(0.45);
    }
  });

  it("FR-015: in flight the wings are never seen as a line, and one pair is always open", () => {
    const { frame, css } = setup({ behavior: "flutter" });
    const near = timeline(css, "rs-aw-n3");
    const height = (s: Stop | undefined) => Number(/scaleY\((.*?)\)/.exec(s?.value ?? "")?.[1]);
    const flips = near.filter((s, i) => i && height(s) * height(near[i - 1]) < 0);
    expect(flips).toHaveLength(2);
    for (const flip of flips) {
      const before = near[near.indexOf(flip) - 1] as Stop;
      // From one side to the other at once: there is no height in between.
      expect(before.value).toContain("steps(1)");
      expect(flip.at - before.at).toBeLessThan(0.002);
      expect(Math.abs(height(before))).toBeGreaterThanOrEqual(0.1);
      expect(Math.abs(height(flip))).toBeGreaterThanOrEqual(0.1);
      // Meanwhile the far pair is wide open, and the pattern, too fine at that height, is hidden.
      const far = during(css, "rs-aw-f3", flip.at, "transform");
      expect(Number(/scaleY\((.*?)\)/.exec(far)?.[1])).toBeGreaterThan(0.8);
      expect(Number(during(css, "rs-aw-dim", flip.at, "opacity"))).toBe(0);
    }
    for (const print of frame.querySelectorAll(".rs-aw-print")) {
      const motion = appliedMotion(print, css);
      expect(motion?.name).toBe(print.closest(".rs-aw-near") ? "rs-aw-dim" : undefined);
    }
    for (const at of [0, 0.15, 0.45, 0.85, 1]) {
      expect(Number(during(css, "rs-aw-dim", at, "opacity"))).toBe(1);
    }
  });

  it("FR-009: no leaf, no flower and no standing legs in flight; the flower only when it sips", () => {
    const shown = (behavior: (typeof BEHAVIORS)[number], part: string) => {
      const { frame, css } = setup({ behavior });
      return still(one(frame, part), css, "opacity") !== "0";
    };
    const parts = [".rs-aw-twig", ".rs-aw-flower", ".rs-aw-stand", ".rs-aw-tuck"];
    expect(parts.map((p) => shown("egg-laying", p))).toEqual([true, false, true, false]);
    expect(parts.map((p) => shown("sip", p))).toEqual([false, true, true, false]);
    expect(parts.map((p) => shown("flutter", p))).toEqual([false, false, false, true]);
  });

  it("FR-010: standing, the wings open and close but never sink below the back", () => {
    for (const name of ["n1", "f1", "n2", "f2"]) {
      const { css } = setup({ behavior: name.endsWith("1") ? "egg-laying" : "sip" });
      const heights = timeline(css, `rs-aw-${name}`).map((s) =>
        Number(/scaleY\((.*?)\)/.exec(s.value)?.[1]),
      );
      expect(Math.min(...heights)).toBeGreaterThan(0.5);
      expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(0.09);
      expect(Math.max(...heights)).toBeLessThanOrEqual(1.05);
    }
  });

  it("SC-002: everything is inside the frame at any time, and in the same place at both ends", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const cycle = cycleOf(behavior);
      for (const path of frame.querySelectorAll("svg path")) {
        let hidden = false;
        for (let e: Element | null = path; e && e.tagName !== "svg"; e = e.parentElement) {
          hidden ||= still(e, css, "opacity") === "0";
        }
        if (hidden) continue;
        for (const point of outline(path)) {
          const start = place(path, point, css, cycle, 0);
          expect(distance(start, place(path, point, css, cycle, 1))).toBeLessThan(0.01);
          for (const at of [0, 0.1, 0.225, 0.3, 0.4, 0.5, 0.6, 0.725, 0.9]) {
            for (const v of place(path, point, css, cycle, at)) {
              expect(v, `${behavior} at ${at}: ${path.getAttribute("class")}`).toBeGreaterThan(0);
              expect(v, `${behavior} at ${at}: ${path.getAttribute("class")}`).toBeLessThan(100);
            }
          }
        }
      }
    }
  });

  it("FR-011: mono draws the outline in ink and cuts out the panels, the fringe and the orange", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["dark", "limb", "body", "leaf", "flower", "bloom", "egg", "blue"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["ground", "shade", "rim", "orange", "vein"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
  });

  it("FR-012: spring has wider pale panels, a wider and lighter blue band and the same ground", () => {
    const look = (morph: "summer" | "spring") => {
      const { frame, css } = setup({ morph });
      const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
      const width = /--rs-aw-w:([\d.]+)/.exec(css)?.[1];
      const band = still(one(frame, ".rs-aw-blue"), css, "stroke-width");
      return {
        ground: token("ground"),
        blue: token("blue"),
        band: Number(band),
        panels: frame.querySelector("svg.rs-aw-m-spring") ? Number(width) : 0.5,
      };
    };
    const [summer, spring] = [look("summer"), look("spring")];
    expect(spring.panels).toBeGreaterThan(2 * summer.panels);
    expect(spring.band).toBeGreaterThan(summer.band);
    expect(lightness(spring.blue)).toBeGreaterThan(lightness(summer.blue));
    expect(spring.ground).toBe(summer.ground);
    // Pale, not the egg-yolk yellow of Papilio machaon.
    expect(channels(spring.ground)[2]).toBeGreaterThan(150);
  });
});
