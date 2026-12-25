import { describe, expect, it } from "vitest";
import { HERCULES_BEETLE_INFO, HerculesBeetleSpinner } from "../../src/insects/hercules-beetle";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/049-hercules-beetle/spec.md that can be verified from the structure. The look
// is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HerculesBeetleSpinner);

type Point = [number, number];
type Leg = "n1" | "n2" | "f1" | "f2";
const FRONT: Leg[] = ["n1", "f1"];
const MIDDLE: Leg[] = ["n2", "f2"];
const BEHAVIORS = ["pincer", "rear-up", "bow"] as const;
/** The keyframes of the body and of the legs in each behavior. */
const PAIRS = { pincer: ["lean", "brace"], "rear-up": ["rear", "step"], bow: ["dip", "flex"] };

/** The declarations of the rule with exactly this selector. */
function rule(css: string, selector: string): string {
  const body = css.split("\n").find((line) => line.startsWith(`${selector}{`));
  if (body === undefined) throw new Error(`no rule ${selector}`);
  return body.slice(selector.length + 1, -1);
}

function origin(css: string, selector: string): Point {
  const [, x, y] = /transform-origin:([\d.]+)px ([\d.]+)px/.exec(rule(css, selector)) ?? [];
  return [Number(x), Number(y)];
}

/** The degrees of a `rotate(…)`, with the angles of a joint looked up in `vars`. */
function degrees(value: string, vars: Record<string, number>): number {
  const inner = /rotate\((.*)\)$/.exec(value)?.[1] ?? "";
  const plain = inner
    .replace(/var\((--[\w-]+)\)/g, (_, name) => String(vars[name]))
    .replace(/calc\((.*)\)/, "$1")
    .replaceAll("deg", "");
  const sum = plain
    .split(" + ")
    .map((term) => term.split("*").reduce((product, factor) => product * Number(factor), 1))
    .reduce((a, b) => a + b, 0);
  expect(sum, value).not.toBeNaN();
  return sum;
}

type Stop = { at: number; turn: number };

/** The rotations of a keyframes rule, in order of time (0 to 100). */
function timeline(css: string, name: string, vars: Record<string, number> = {}): Stop[] {
  return [...keyframes(css, `rs-hb-${name}`).matchAll(/([\d.%,]+)\{transform:([^;}]*)/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time), turn: degrees(value, vars) })),
    )
    .sort((a, b) => a.at - b.at);
}

/** The easing of every stop that sets one. */
function easings(css: string, name: string): string[] {
  return [
    ...keyframes(css, `rs-hb-${name}`).matchAll(
      /([\d.%,]+)\{[^}]*animation-timing-function:([\w-]+)/g,
    ),
  ].map((m) => `${m[1]} ${m[2]}`);
}

function turned([x, y]: Point, [a, b]: Point, angle: number): Point {
  const t = (angle * Math.PI) / 180;
  return [
    a + (x - a) * Math.cos(t) - (y - b) * Math.sin(t),
    b + (x - a) * Math.sin(t) + (y - b) * Math.cos(t),
  ];
}

/** The absolute points (M and L) of a path. */
function points(element: Element | null | undefined): Point[] {
  const d = element?.getAttribute("d") ?? "";
  return [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** The turn of the body and the places of the ankle and of the toes of one leg, step by step. */
function walk(
  frame: HTMLElement,
  css: string,
  behavior: keyof typeof PAIRS,
  leg: Leg,
): { at: number; body: number; ankle: Point; toe: Point }[] {
  const [bodyName = "", legName = ""] = PAIRS[behavior];
  const joints = (["a", "b", "c"] as const).map((part) => {
    const selector = `.rs-hb-${leg}${part}`;
    const vars = Object.fromEntries(
      [...rule(css, selector).matchAll(/(--rs-hb-\w):(-?[\d.]+)deg/g)].map((m) => [
        m[1],
        Number(m[2]),
      ]),
    );
    return { at: origin(css, selector), stops: timeline(css, legName, vars) };
  });
  const toe = points(frame.querySelector(`.rs-hb-${leg}c .rs-hb-tar`))[1] as Point;
  const body = timeline(css, bodyName);
  for (const { stops } of joints) expect(stops.map((s) => s.at)).toEqual(body.map((s) => s.at));
  const hip = origin(css, ".rs-hb-trunk");
  return body.slice(1).flatMap((to, i) =>
    [0, 0.25, 0.5, 0.75, 1].map((k) => {
      const from = body[i] as Stop;
      const turn = mix(from.turn, to.turn, k);
      const [a = 0, b = 0, c = 0] = joints.map(({ stops }) =>
        mix(stops[i]?.turn ?? NaN, stops[i + 1]?.turn ?? NaN, k),
      );
      const place = (point: Point) =>
        turned(turned(turned(point, joints[1]!.at, b), joints[0]!.at, a), hip, turn);
      return {
        at: mix(from.at, to.at, k),
        body: turn,
        ankle: place(joints[2]!.at),
        toe: place(turned(toe, joints[2]!.at, c)),
      };
    }),
  );
}

/** The parts of the animal, without their second copies in the rim behind it. */
function own(frame: HTMLElement, selector: string): Element[] {
  return [...frame.querySelectorAll(selector)].filter((e) => !e.closest(".rs-hb-edge"));
}

/** The names of the motions of an element and of everything around it. */
function motions(element: Element, frame: HTMLElement, css: string): string[] {
  const names: string[] = [];
  for (let e: Element | null = element; e && e !== frame; e = e.parentElement) {
    const name = appliedMotion(e, css)?.name;
    if (name) names.push(name);
  }
  return names;
}

/** Every point of a path with absolute M, L and C: the ends of its lines and curves. */
function corners(d: string): Point[] {
  return [...d.matchAll(/[MLC]([^MLCZ]+)/g)].map((m) => {
    const n = (m[1] ?? "").trim().split(/\s+/).map(Number);
    return [n.at(-2), n.at(-1)] as Point;
  });
}

/** The outline of a path with absolute M, L, C and Z, its curves cut into short lines. */
function outlineOf(element: Element): Point[] {
  const line: Point[] = [];
  for (const [, , args = ""] of (element.getAttribute("d") ?? "").matchAll(/([MLC])([^MLCZ]+)/g)) {
    const n = args.trim().split(/\s+/).map(Number);
    if (n.length === 2) {
      line.push([n[0] as number, n[1] as number]);
      continue;
    }
    const from = line.at(-1) as Point;
    for (let i = 1; i <= 16; i++) {
      const t = i / 16;
      const at = (axis: 0 | 1) =>
        (1 - t) ** 3 * from[axis] +
        3 * (1 - t) ** 2 * t * (n[axis] as number) +
        3 * (1 - t) * t ** 2 * (n[2 + axis] as number) +
        t ** 3 * (n[4 + axis] as number);
      line.push([at(0), at(1)]);
    }
  }
  return line;
}

/** Whether a point, with this much room around it, lies inside a closed outline. */
function inside([x, y]: Point, outline: Point[], room = 0): boolean {
  let hit = false;
  outline.forEach(([bx, by], i) => {
    const [ax, ay] = outline.at(i - 1) as Point;
    if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) hit = !hit;
  });
  return hit && outline.every(([px, py]) => Math.hypot(px - x, py - y) >= room);
}

const horns = (frame: HTMLElement) => {
  const lower = own(frame, ".rs-hb-head .rs-hb-dark")[0] as Element;
  const upper = own(frame, ".rs-hb-dark").at(-1) as Element;
  return { lower, upper };
};

/** The contrast ratio of WCAG between two colors written as #rrggbb. */
function contrast(a: string, b: string): number {
  const [high = 0, low = 0] = [a, b]
    .map((hex) => {
      const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((i) => {
        const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    })
    .sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

describe("Hercules beetle", () => {
  describeSpinnerContract(HerculesBeetleSpinner, HERCULES_BEETLE_INFO, {
    spec: "049-hercules-beetle",
    scientificName: "Dynastes hercules",
    behaviors: { pincer: 2.8, "rear-up": 6, bow: 2.4 },
    morphs: ["normal", "dark"],
    primary: "body",
    secondary: "horn",
  });

  it("FR-002: the upper horn belongs to the thorax, is the longer one, curves down, and never moves alone", () => {
    const { frame, css } = setup();
    const { upper, lower } = horns(frame);
    const outline = corners(upper.getAttribute("d") ?? "");
    const tip = outline.reduce((a, b) => (b[0] > a[0] ? b : a));
    const top = outline.reduce((a, b) => (b[1] < a[1] ? b : a));
    expect(tip[1] - top[1]).toBeGreaterThan(15);
    const reach = Math.max(...corners(lower.getAttribute("d") ?? "").map((p) => p[0]));
    expect(tip[0]).toBeGreaterThan(reach + 3);
    // One tooth on its underside: a corner that hangs clearly lower than both of its neighbors, about
    // midway between the rear edge of the thorax and the tip.
    const teeth = outline.filter((p, i) => {
      const [before, after] = [outline[i - 1], outline[i + 1]];
      return (
        before &&
        after &&
        p[0] > 57 &&
        p[0] < tip[0] - 5 &&
        p[1] - Math.max(before[1], after[1]) > 3
      );
    });
    expect(teeth).toHaveLength(1);
    expect(Math.abs((teeth[0]?.[0] ?? 0) - (outline[0]![0] + tip[0]) / 2)).toBeLessThan(6);
    // Its free part makes up at least 40 % of the animal.
    const face = 58; // where the horn leaves the pronotum: the root of the tooth
    expect((tip[0] - face) / (tip[0] - 6)).toBeGreaterThan(0.4);
    for (const behavior of BEHAVIORS) {
      const shown = setup({ behavior });
      const horn = horns(shown.frame).upper;
      expect(horn.closest(".rs-hb-head")).toBeNull();
      expect(motions(horn, shown.frame, shown.css)).toEqual([`rs-hb-${PAIRS[behavior][0]}`]);
    }
    // Fur along its underside, over most of the free part, behind it.
    const fur = own(frame, ".rs-hb-fur")[0] as Element;
    const [start, end] = [
      corners(fur.getAttribute("d") ?? "")[0],
      corners(fur.getAttribute("d") ?? "").at(-1),
    ];
    expect((end?.[0] ?? 0) - (start?.[0] ?? 0)).toBeGreaterThan(25);
    expect(fur.compareDocumentPosition(upper) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(css).toContain(".rs-hb-fur{stroke:var(--rs-fur)");
  });

  it("FR-003: the lower horn is on the head, curves up to its tip, with one strong and one small tooth", () => {
    const { frame } = setup();
    const outline = corners(horns(frame).lower.getAttribute("d") ?? "");
    const low = outline.reduce((a, b) => (b[1] > a[1] ? b : a));
    const tip = outline.filter((p) => p[0] > 80).reduce((a, b) => (b[1] < a[1] ? b : a));
    expect(low[1] - tip[1]).toBeGreaterThan(10);
    // A tooth is a corner that stands higher than both of its neighbors, short of the tip.
    const teeth = outline.filter((p, i) => {
      const [before, after] = [outline[i - 1], outline[i + 1]];
      return before && after && p[0] > 62 && p !== tip && p[1] < before[1] && p[1] < after[1];
    });
    expect(teeth).toHaveLength(2);
  });

  it("FR-004: six legs, each foot with two claws on the log", () => {
    const { frame } = setup();
    expect(own(frame, ".rs-hb-fem")).toHaveLength(6);
    expect(own(frame, ".rs-hb-tib")).toHaveLength(6);
    const log = Number(frame.querySelector("rect.rs-hb-bark")?.getAttribute("y"));
    const feet = own(frame, ".rs-hb-tar").filter((e) =>
      /^M\S+ \S+L\S+ \S+l\S+ \S+M\S+ \S+l/.test(e.getAttribute("d") ?? ""),
    );
    expect(feet).toHaveLength(6);
    for (const foot of feet) {
      for (const [, y] of points(foot)) {
        expect(y).toBeLessThanOrEqual(log);
        expect(y).toBeGreaterThan(log - 2.5);
      }
    }
  });

  it("FR-005: the hind legs stand still in every behavior, and the body turns about their hip", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const hind = [...frame.querySelectorAll(".rs-hb-fem")].filter((e) => !e.closest(".rs-hb-j"));
      expect(hind).toHaveLength(4); // near and far, each also in the rim
      for (const thigh of hind) {
        expect(motions(thigh, frame, css)).toEqual([]);
        const [hip] = points(thigh);
        const [x, y] = origin(css, ".rs-hb-trunk");
        expect(Math.hypot((hip?.[0] ?? 0) - x, (hip?.[1] ?? 0) - y)).toBeLessThan(3);
      }
    }
  });

  it("FR-005: no foot slides while it carries weight, in any behavior", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      for (const part of frame.querySelectorAll(".rs-hb-j")) {
        expect(appliedMotion(part, css)?.name).toBe(`rs-hb-${PAIRS[behavior][1]}`);
      }
      for (const part of frame.querySelectorAll(".rs-hb-trunk")) {
        expect(appliedMotion(part, css)?.name).toBe(`rs-hb-${PAIRS[behavior][0]}`);
      }
      const [body, legs] = PAIRS[behavior];
      expect(easings(css, body as string)).toEqual(easings(css, legs as string));
      for (const leg of [...FRONT, ...MIDDLE]) {
        const rest = origin(css, `.rs-hb-${leg}c`);
        const claws = points(frame.querySelector(`.rs-hb-${leg}c .rs-hb-tar`))[1] as Point;
        // The front feet leave the log when the body is 4 degrees up, the middle ones at 8 degrees.
        const free = FRONT.includes(leg) ? -4.01 : -8.01;
        for (const step of walk(frame, css, behavior, leg)) {
          if (step.body < free) continue;
          const off = Math.hypot(step.ankle[0] - rest[0], step.ankle[1] - rest[1]);
          expect(off, `${behavior} ${leg} at ${step.at}%`).toBeLessThan(0.7);
          // The foot lies flat: its front end stays where it is, too.
          const tilt = Math.hypot(step.toe[0] - claws[0], step.toe[1] - claws[1]);
          expect(tilt, `toes of ${behavior} ${leg} at ${step.at}%`).toBeLessThan(0.9);
        }
      }
    }
  });

  it("FR-006: the horns open wide, stay open, shut fast without crossing, hold, and shut once more", () => {
    const { frame, css } = setup();
    const head = timeline(css, "snap");
    const rest = head[0]?.turn ?? 0;
    const wide = Math.max(...head.map((s) => s.turn));
    const shut = Math.min(...head.map((s) => s.turn));
    expect(wide - rest).toBeGreaterThanOrEqual(12);
    expect(rest - shut).toBeGreaterThanOrEqual(7);
    const open = head.filter((s) => s.turn === wide).map((s) => s.at);
    const first = head.find((s) => s.turn === shut)?.at ?? 0;
    expect(open).toHaveLength(2);
    expect(first).toBeGreaterThan(open[1] ?? 100);
    expect(first - (open[1] ?? 0)).toBeLessThan((open[0] ?? 0) / 1.8); // shuts about twice as fast
    const half = head.filter((s) => s.at > first && s.turn > rest);
    expect(half).toHaveLength(1);
    // Until then the grip holds: it does not drift open.
    const held = head.filter((s) => s.at >= first && s.at < (half[0]?.at ?? 0));
    for (const s of held) expect(s.turn - shut, `at ${s.at}%`).toBeLessThanOrEqual(2);
    expect((((held.at(-1)?.at ?? 0) - first) / 100) * 2.8).toBeGreaterThanOrEqual(0.3);
    const again = head.filter((s) => s.at > (half[0]?.at ?? 100) && s.turn < rest - 5);
    expect(again).toHaveLength(2);
    // The two tips: never past the upper horn, almost touching when shut, clearly apart at rest.
    const joint = origin(css, ".rs-hb-head");
    const { upper, lower } = horns(frame);
    const tip = corners(lower.getAttribute("d") ?? "")
      .filter((p) => p[0] > 86)
      .reduce((a, b) => (b[1] < a[1] ? b : a));
    // The underside of the upper horn above the lower tip, on the line between its two last corners.
    const under = corners(upper.getAttribute("d") ?? "").filter((p) => p[0] > 60 && p[1] > 37);
    const [a, b] = [under.find((p) => p[0] > 93), under.find((p) => p[0] < 65)] as [Point, Point];
    const gap = (turn: number) => {
      const [x, y] = turned(tip, joint, turn);
      return y - mix(b[1], a[1], (x - b[0]) / (a[0] - b[0]));
    };
    expect(gap(shut)).toBeGreaterThan(-2); // the horn is arched: its underside lies above that line
    expect(gap(shut)).toBeLessThan(2);
    expect(gap(rest)).toBeGreaterThan(4);
    expect(gap(wide)).toBeGreaterThan(13);
    expect(rule(css, ".rs-hb-head")).toContain(`transform:rotate(${rest}deg)`);
    // The body rises while the horns open and leans into the grip.
    const body = timeline(css, "lean");
    expect(body.find((s) => s.at === open[0])?.turn).toBeLessThan(-2);
    expect(body.find((s) => s.at === first)?.turn).toBeGreaterThan(2);
  });

  it("FR-007: it grips first, rises steeply onto the tip of the abdomen, holds for 2 s, and comes down", () => {
    const { frame, css } = setup({ behavior: "rear-up" });
    const body = timeline(css, "rear");
    const grip = timeline(css, "grip");
    const shut = grip.filter((s) => s.turn < 5).map((s) => s.at);
    const up = body.filter((s) => s.turn <= -55).map((s) => s.at);
    const leaves = body.filter((s) => s.turn >= 0 && s.at < (up[0] ?? 0)).at(-1)?.at ?? 0;
    const lands = body.find((s) => s.turn >= 0 && s.at > (up[2] ?? 100))?.at ?? 0;
    expect(shut[0]).toBeLessThan(leaves);
    expect(shut.at(-1)).toBeGreaterThanOrEqual(lands);
    // Shut all the way in between, not only at both ends.
    for (const s of grip.filter((g) => g.at >= (shut[0] ?? 0) && g.at <= lands)) {
      expect(s.turn, `the horns at ${s.at}%`).toBeLessThan(5);
    }
    expect(up).toHaveLength(3);
    expect((((up[2] ?? 0) - (up[0] ?? 0)) / 100) * 6).toBeGreaterThanOrEqual(2);
    // Together with the slope of the resting body it stands more than 65 degrees steep.
    const top = Math.min(...body.map((s) => s.turn));
    const slope = Number(
      /rotate\((\S+)/.exec(
        own(frame, ".rs-hb-case")[0]?.parentElement?.getAttribute("transform") ?? "",
      )?.[1],
    );
    expect(top + slope).toBeLessThanOrEqual(-65);
    // The tip of the abdomen comes down on the log.
    const hip = origin(css, ".rs-hb-trunk");
    const log = Number(frame.querySelector("rect.rs-hb-bark")?.getAttribute("y"));
    const rear = corners(own(frame, ".rs-hb-case")[0]?.getAttribute("d") ?? "").map(
      (p) => turned(p, hip, top + slope)[1],
    );
    expect(Math.abs(Math.max(...rear) - log)).toBeLessThan(1.5);
    // The tip of the horn stays in the frame.
    const scene = rule(css, ".rs-hb-b-rear-up .rs-hb-scene");
    const [, y = "", scale = ""] = /translate\(\S+?px,(\S+)px\) scale\((\S+)\)/.exec(scene) ?? [];
    const lift = Number(
      /translate\(0 (\S+)\)/.exec(
        frame.querySelector(".rs-hb-scene")?.parentElement?.getAttribute("transform") ?? "",
      )?.[1],
    );
    const horn = corners(horns(frame).upper.getAttribute("d") ?? "").map(
      (p) => turned(p, hip, top + slope)[1],
    );
    expect(Math.min(...horn) * Number(scale) + Number(y) + lift).toBeGreaterThan(1);
    const ground = frame.querySelector("rect.rs-hb-bark") as Element;
    const right = Number(ground.getAttribute("x")) + Number(ground.getAttribute("width"));
    const shift = Number(/translate\((\S+?)px/.exec(scene)?.[1]);
    expect(right * Number(scale) + shift).toBeLessThan(100);
  });

  it("FR-007: the front feet leave first and land last, and no foot dips into the log on its way", () => {
    const { frame, css } = setup({ behavior: "rear-up" });
    const log = Number(frame.querySelector("rect.rs-hb-bark")?.getAttribute("y"));
    const away = (leg: Leg) => {
      const rest = origin(css, `.rs-hb-${leg}c`);
      const steps = walk(frame, css, "rear-up", leg);
      for (const s of steps) {
        expect(Math.max(s.ankle[1], s.toe[1]), `${leg} at ${s.at}%`).toBeLessThan(log + 0.3);
      }
      const free = steps.filter((s) => Math.hypot(s.ankle[0] - rest[0], s.ankle[1] - rest[1]) > 1);
      return [free[0]?.at ?? NaN, free.at(-1)?.at ?? NaN];
    };
    for (const front of FRONT) {
      for (const middle of MIDDLE) {
        expect(away(front)[0]).toBeLessThan(away(middle)[0] ?? 0);
        expect(away(front)[1]).toBeGreaterThan(away(middle)[1] ?? 100);
      }
    }
    // At the top all four are stretched out in front of the belly, high above the log.
    for (const leg of [...FRONT, ...MIDDLE]) {
      const top = walk(frame, css, "rear-up", leg).find((s) => s.body === -60);
      expect(log - (top?.ankle[1] ?? log)).toBeGreaterThan(15);
      expect(top?.ankle[0]).toBeGreaterThan(origin(css, ".rs-hb-trunk")[0] + 15);
    }
  });

  it("FR-008: it bows three times and pauses, the horns held still, the front legs doing the work", () => {
    const { frame, css } = setup({ behavior: "bow" });
    const body = timeline(css, "dip");
    const low = Math.max(...body.map((s) => s.turn));
    const dips = body.filter((s) => s.turn === low).map((s) => s.at);
    expect(low).toBeGreaterThanOrEqual(7);
    expect(dips).toHaveLength(3);
    const pause = body.filter((s) => s.turn === 0 && s.at > (dips[2] ?? 100)).map((s) => s.at);
    expect((((pause.at(-1) ?? 0) - (pause[0] ?? 0)) / 100) * 2.4).toBeGreaterThanOrEqual(0.5);
    // Never faster than twice a second.
    expect((((dips[1] ?? 0) - (dips[0] ?? 0)) / 100) * 2.4).toBeGreaterThanOrEqual(0.5);
    expect(appliedMotion(own(frame, ".rs-hb-head")[0] as Element, css)).toBeUndefined();
  });

  it("FR-006 to FR-008: every motion ends where it began", () => {
    const { css } = setup();
    for (const name of ["snap", "lean", "grip", "rear", "dip"]) {
      const steps = timeline(css, name);
      expect([steps[0]?.at, steps.at(-1)?.at]).toEqual([0, 100]);
      expect(steps[0]?.turn, name).toBe(steps.at(-1)?.turn);
    }
  });

  it("without animation, rear up holds the raised pose with the horns shut", () => {
    const { css } = setup({ behavior: "rear-up" });
    const still = (part: string) =>
      /transform:(rotate\(.*\))$/.exec(rule(css, `.rs-hb-b-rear-up .rs-hb-${part}`))?.[1];
    const top = Math.min(...timeline(css, "rear").map((s) => s.turn));
    expect(still("trunk")).toBe(`rotate(${top}deg)`);
    expect(still("j")).toBe("rotate(var(--rs-hb-r))");
    expect(keyframes(css, "rs-hb-step")).toContain("36%,70%{transform:rotate(var(--rs-hb-r))}");
    const shut = Math.min(...timeline(css, "grip").map((s) => s.turn));
    expect(still("head")).toBe(`rotate(${shut}deg)`);
  });

  it("FR-009: one male and nothing else: two horns, one eye, no rival", () => {
    const { frame } = setup();
    expect(own(frame, ".rs-hb-head")).toHaveLength(1);
    expect(own(frame, ".rs-hb-case")).toHaveLength(1);
    expect(own(frame, ".rs-hb-dark")).toHaveLength(3); // abdomen, head, pronotum
    expect(own(frame, "circle")).toHaveLength(2); // the eye and its glint
    // Nothing but these parts, and the only thing that sticks out of the back is the horn itself.
    const count: Record<string, number> = {};
    for (const e of own(frame, "path,rect,circle")) {
      const name = e.getAttribute("class") ?? "";
      if (!e.closest(".rs-hb-j")) count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-hb-bark": 1,
      "rs-hb-fem": 2,
      "rs-hb-tib": 2,
      "rs-hb-tar": 3,
      "rs-hb-tuft": 2,
      "rs-hb-dark": 3,
      "rs-hb-case": 1,
      "rs-hb-gloss": 1,
      "rs-hb-spot": 1,
      "rs-hb-eye": 1,
      "rs-hb-glint": 1,
      "rs-hb-shine": 2,
      "rs-hb-fur": 1,
      "rs-hb-seam": 1,
    });
    const { upper, lower } = horns(frame);
    const back = outlineOf(upper);
    const peaks = back.filter((p, i) => {
      const [before, after] = [back[i - 1], back[i + 1]];
      return before && after && p[0] > 36 && p[1] < before[1] && p[1] <= after[1] && p[1] < 36;
    });
    expect(peaks).toHaveLength(1);
    // The lines and marks lie on their own part.
    const [onHead, onBack] = own(frame, ".rs-hb-shine").map(outlineOf) as [Point[], Point[]];
    for (const p of onHead) expect(inside(p, outlineOf(lower)), `${p}`).toBe(true);
    for (const p of onBack) expect(inside(p, back), `${p}`).toBe(true);
    const at = (e: Element): Point => [Number(e.getAttribute("cx")), Number(e.getAttribute("cy"))];
    const [eye, glint] = own(frame, "circle") as [Element, Element];
    expect(inside(at(eye), outlineOf(lower), Number(eye.getAttribute("r")) + 0.5)).toBe(true);
    const off = Math.hypot(at(eye)[0] - at(glint)[0], at(eye)[1] - at(glint)[1]);
    expect(off).toBeLessThan(Number(eye.getAttribute("r")) - Number(glint.getAttribute("r")));
    // The spots: at least five, of uneven size, all on the wing cases.
    const wing = outlineOf(own(frame, ".rs-hb-case")[0] as Element);
    const spots = [
      ...(own(frame, ".rs-hb-spot")[0]?.getAttribute("d") ?? "").matchAll(
        /M([\d.]+) ([\d.]+)a([\d.]+) /g,
      ),
    ].map(([, x, y, r]) => ({ x: Number(x), y: Number(y), r: Number(r) }));
    expect(spots.length).toBeGreaterThanOrEqual(5);
    expect(new Set(spots.map((s) => s.r)).size).toBeGreaterThan(2);
    for (const { x, y, r } of spots) {
      expect(r).toBeGreaterThanOrEqual(0.8);
      expect(inside([x + r, y], wing, r), `spot at ${x} ${y}`).toBe(true);
    }
  });

  it("FR-010: a rim behind the whole animal follows every part and stands out on both backgrounds", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const rim = frame.querySelector(".rs-hb-edge") as Element;
      const key = (e: Element) => `${e.getAttribute("d")} ${motions(e, frame, css).join(" ")}`;
      const copies = [...rim.querySelectorAll("path")].map(key);
      const shapes = own(frame, ".rs-hb-fem,.rs-hb-tib,.rs-hb-tar,.rs-hb-dark,.rs-hb-case");
      expect(shapes.length).toBeGreaterThan(20);
      for (const shape of shapes) expect(copies).toContain(key(shape));
    }
    // The copies are wider than the parts by a visible amount, and all in the color of the rim.
    const { css } = setup();
    const rim = rule(css, ".rs-hb-edge");
    const width = Number(/--rs-hb-w:([\d.]+)px/.exec(rim)?.[1]);
    expect(width).toBeGreaterThanOrEqual(1);
    expect(width).toBeLessThanOrEqual(2);
    for (const name of ["body", "horn", "fur"])
      expect(rim).toContain(`--rs-${name}:var(--rs-edge)`);
    for (const part of ["case", "dark", "fem", "tib", "tar", "tuft"]) {
      expect(rule(css, `.rs-hb-${part}`)).toMatch(/stroke-width:[^;]*var\(--rs-hb-w,0px\)/);
    }
    for (const morph of ["normal", "dark"] as const) {
      const edge = setup({ morph }).frame.style.getPropertyValue("--rs-edge");
      expect(contrast(edge, "#0d1117"), morph).toBeGreaterThanOrEqual(3);
      expect(contrast(edge, "#ffffff"), morph).toBeGreaterThanOrEqual(3);
    }
  });

  it("FR-011, FR-012: mono cuts out the seam, the spots and the eye; the dark morph only darkens the wing cases", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const ink = token({ variant: "mono" }, "body");
    for (const name of ["horn", "edge", "bark", "fur", "shine", "gloss"]) {
      expect(token({ variant: "mono" }, name)).toBe(ink);
    }
    expect(token({ variant: "mono" }, "line")).not.toBe(ink);
    const [olive, dark] = [token({}, "body"), token({ morph: "dark" }, "body")];
    expect(lightness(olive) - lightness(dark)).toBeGreaterThan(200);
    for (const name of ["horn", "edge", "fur", "line", "shine", "bark"]) {
      expect(token({ morph: "dark" }, name)).toBe(token({}, name));
    }
    const { frame, css } = setup();
    // The marks take the color of the cut-outs, and the eye has a ring that stands out on the head.
    for (const part of ["spot", "eye"]) {
      expect(rule(css, `.rs-hb-${part}`)).toContain("fill:var(--rs-line)");
    }
    expect(rule(css, ".rs-hb-seam")).toContain("stroke:var(--rs-line)");
    expect(rule(css, ".rs-hb-eye")).toContain("stroke:var(--rs-shine)");
    expect(contrast(token({}, "shine"), token({}, "horn"))).toBeGreaterThan(2.5);
    // The seam ends inside the shape, so that the silhouette stays in one piece.
    const seam = corners(own(frame, ".rs-hb-seam")[0]?.getAttribute("d") ?? "");
    const back = corners(horns(frame).upper.getAttribute("d") ?? "")[0] as Point;
    expect((seam[0]?.[1] ?? 0) - back[1]).toBeGreaterThan(2);
    expect(seam.at(-1)?.[1]).toBeLessThan(57);
  });
});
