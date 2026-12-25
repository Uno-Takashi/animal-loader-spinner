import { describe, expect, it } from "vitest";
import { RED_PANDA_INFO, RedPandaSpinner } from "../../src/mammals/red-panda";
import type { RedPandaBehavior } from "../../src/mammals/red-panda";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/044-red-panda/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.
//
// The poses are worked out from the CSS: `follow` says where a point of a part is at a time of the motion,
// following every group around it. A foot that slides, or a paw that does not reach the ears, fails here.

const setup = spinnerSetup(RedPandaSpinner);

type Point = [number, number];
/** Every transform of this species is a translation, then a turn, then a scale, each of them optional. */
interface Turn {
  x: number;
  y: number;
  r: number;
  sx: number;
  sy: number;
}

function parse(transform: string): Turn {
  const turn: Turn = { x: 0, y: 0, r: 0, sx: 1, sy: 1 };
  for (const [, name = "", args = ""] of transform.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const [a = 0, b] = args.split(/[ ,]+/).map(Number.parseFloat);
    if (name === "translate") Object.assign(turn, { x: a, y: b ?? 0 });
    else if (name === "translateX") turn.x = a;
    else if (name === "translateY") turn.y = a;
    else if (name === "rotate") turn.r = a;
    else if (name === "scale") Object.assign(turn, { sx: a, sy: b ?? a });
    else if (name === "scaleY") turn.sy = a;
    else throw new Error(`${name} is not known here`);
  }
  return turn;
}

function apply({ x, y, r, sx, sy }: Turn, [px, py]: Point, [ox, oy]: Point): Point {
  const [dx, dy, a] = [(px - ox) * sx, (py - oy) * sy, (r * Math.PI) / 180];
  return [
    ox + x + dx * Math.cos(a) - dy * Math.sin(a),
    oy + y + dx * Math.sin(a) + dy * Math.cos(a),
  ];
}

/** The value of a property outside keyframes that the cascade leaves on an element. */
function declared(element: Element, css: string, property: string): string | undefined {
  let found: { value: string; classes: number } | undefined;
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  for (const [, selectors = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const value = new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1];
    if (value === undefined) continue;
    for (const selector of selectors.split(",").map((s) => s.trim())) {
      const classes = selector.split(".").length - 1;
      if (element.matches(selector) && classes >= (found?.classes ?? 0)) found = { value, classes };
    }
  }
  return found?.value;
}

const BEZIER: Record<string, [number, number]> = {
  linear: [1 / 3, 2 / 3],
  "ease-in-out": [0.42, 0.58],
};

function eased(easing: string, t: number): number {
  const [x1, x2] = BEZIER[easing] ?? [Number.NaN, Number.NaN];
  const [y1, y2] = easing === "linear" ? [x1, x2] : [0, 1];
  const curve = (a: number, b: number, s: number) =>
    3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3;
  let [low, high] = [0, 1];
  for (let i = 0; i < 30; i++) {
    const middle = (low + high) / 2;
    if (curve(x1, x2, middle) < t) low = middle;
    else high = middle;
  }
  return curve(y1, y2, low);
}

/** How an element moves: what stays the same over time, and the turn at a time. */
interface Mover {
  origin: Point;
  placed: Turn;
  turnAt: (seconds: number) => Turn;
}

/** The transform of an element at a time: that of its motion, or the one it has without. */
function mover(element: Element, css: string): Mover {
  const origin = (declared(element, css, "transform-origin") ?? "0px 0px")
    .split(" ")
    .map(Number.parseFloat) as Point;
  const placed = parse(element.getAttribute("transform") ?? "");
  const motion = appliedMotion(element, css);
  if (!motion) {
    const still = parse(declared(element, css, "transform") ?? "");
    return { origin, placed, turnAt: () => still };
  }
  const easing =
    new RegExp(`animation:${motion.name} calc\\([^)]*\\)\\) (\\S+) infinite`).exec(css)?.[1] ?? "";
  const steps = [...keyframes(css, motion.name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({
        at: Number.parseFloat(time) / 100,
        turn: parse(/transform:([^;]+)/.exec(value)?.[1] ?? ""),
        easing: /timing-function:([^;]+)/.exec(value)?.[1] ?? easing,
      })),
    )
    .sort((a, b) => a.at - b.at);
  const turnAt = (seconds: number) => {
    const time = ((seconds - motion.delay) / motion.seconds) % 1;
    const next = steps.findIndex((step) => step.at > time);
    const [a, b] = [steps[next - 1], steps[next]];
    if (!a || !b) throw new Error(`no keyframe around ${time}`);
    const t = eased(a.easing, (time - a.at) / (b.at - a.at));
    const mix = (key: keyof Turn) => a.turn[key] + (b.turn[key] - a.turn[key]) * t;
    return { x: mix("x"), y: mix("y"), r: mix("r"), sx: mix("sx"), sy: mix("sy") };
  };
  return { origin, placed, turnAt };
}

/** Follows a point of a part through every group around it: where it is in the frame at a time. */
function follow(part: Element | undefined, css: string, point: Point): (seconds: number) => Point {
  if (!part) throw new Error("the part is missing");
  const chain: Mover[] = [];
  for (let e: Element | null = part; e && e.tagName !== "svg"; e = e.parentElement) {
    chain.push(mover(e, css));
  }
  return (seconds) =>
    chain.reduce<Point>(
      (at, { origin, placed, turnAt }) => apply(placed, apply(turnAt(seconds), at, origin), [0, 0]),
      point,
    );
}

/** The middle of the sole and the tip of the toes, in the drawing of a paw. */
const SOLE: Point = [4, 3];
const TOES: Point = [0.8, 8.6];

/** The points of an outline that is written with M, C, Q, L and Z in absolute coordinates. */
function outline(path: Element | undefined): Point[] {
  const points: Point[] = [];
  for (const [, command = "", args = ""] of (path?.getAttribute("d") ?? "").matchAll(
    /([A-Za-z])([^A-Za-z]*)/g,
  )) {
    if (!"MCQLZ".includes(command)) throw new Error(`${command} is not known here`);
    const n = (args.match(/-?[\d.]+/g) ?? []).map(Number);
    const given = n.flatMap<Point>((x, i) => (i % 2 ? [] : [[x, n[i + 1] ?? Number.NaN]]));
    const size = { C: 3, Q: 2 }[command] ?? 1;
    for (let i = 0; i < given.length; i += size) {
      const curve = [...points.slice(-1), ...given.slice(i, i + size)];
      if (command === "M") points.push(...given);
      else for (let t = 0.05; t < 1.01; t += 0.05) points.push(along(curve, t));
    }
  }
  return points;
}

/** The point of a Bézier curve of any degree. */
function along(curve: Point[], t: number): Point {
  if (curve.length === 1) return curve[0] as Point;
  const [a, b] = [along(curve.slice(0, -1), t), along(curve.slice(1), t)];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/** With `reduced`, the animations are taken away, as the frame does under reduced motion. */
function animal(behavior: RedPandaBehavior, reduced = false) {
  const rendered = setup({ behavior });
  const { frame } = rendered;
  const css = reduced
    ? rendered.css.replace(/(?<=[{;])animation(?:-delay)?:[^;}]+;?/g, "")
    : rendered.css;
  const all = (selector: string) => [...frame.querySelectorAll(selector)];
  const [farHind, nearHind] = all(".rs-rp-q");
  const [farFore, nearFore] = all(".rs-rp-w");
  const at = (part: Element | undefined, point: Point) => follow(part, css, point);
  return {
    css,
    frame,
    all,
    at,
    hind: [at(farHind, SOLE), at(nearHind, SOLE)],
    fore: [at(farFore, SOLE), at(nearFore, SOLE)],
    hands: [at(farFore, TOES), at(nearFore, TOES)],
    eyes: at(all(".rs-rp-eye")[0], [-7.4, 0]),
    ear: at(all(".rs-rp-head .rs-rp-f")[0], [-16.6, -20.4]),
    neck: at(all(".rs-rp-back .rs-rp-f")[0], [24, 69]),
    rump: at(all(".rs-rp-back .rs-rp-f")[0], [66, 68]),
    tail: at(all(".rs-rp-ring").at(-1), [5.4, 0]),
    tailBelow: at(all(".rs-rp-ring").at(-1), [-1.2, 5]),
  };
}

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

const GROUND = 92;

describe("Red panda", () => {
  describeSpinnerContract(RedPandaSpinner, RED_PANDA_INFO, {
    spec: "044-red-panda",
    scientificName: "Ailurus fulgens",
    behaviors: { "stand-up": 4.2, "branch-rest": 5, walk: 2.8 },
    morphs: ["styani", "fulgens"],
    primary: "body",
    secondary: "ring",
  });

  it("FR-001: it faces left, and the face stays level and turned to the viewer", () => {
    for (const { id, cycleSeconds } of RED_PANDA_INFO.behaviors) {
      const { all, at, eyes, rump } = animal(id);
      const otherEye = at(all(".rs-rp-eye")[1], [-7.4, 0]);
      expect(eyes(0)[0]).toBeLessThan(rump(0)[0] - 30);
      for (const time of range(0, cycleSeconds, 0.05)) {
        const [a, b] = [eyes(time), otherEye(time)];
        const tilt = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        expect(Math.abs(tilt), `${id} at ${time}`).toBeLessThan(7);
      }
    }
  });

  it("FR-001: standing, the front turns to the viewer: a wider belly, the shoulders apart", () => {
    const { css, all, at } = animal("stand-up");
    const belly = mover(all(".rs-rp-belly")[0] as Element, css);
    const shoulders = all(".rs-rp-p").map((shoulder) => at(shoulder, [0, 0]));
    expect(shoulders).toHaveLength(2);
    const between = (time: number) => {
      const [far = 0, near = 0] = shoulders.map((shoulder) => shoulder(time)[0]);
      return near - far;
    };
    for (const time of range(1.4, 2.9, 0.1)) {
      expect(belly.turnAt(time).sy, `belly at ${time}`).toBeGreaterThan(belly.turnAt(0).sy * 1.5);
      expect(between(time), `shoulders at ${time}`).toBeGreaterThan(between(0) * 2.5);
    }
    // Both shoulders move, each to its side of the trunk
    const [far, near] = all(".rs-rp-p").map((shoulder) => mover(shoulder, css).turnAt(2).y);
    expect(far).toBeGreaterThan(2);
    expect(near).toBeLessThan(-2);
  });

  it("FR-002: the tail has twelve rings, pale and dark in turn, and its tip is dark", () => {
    const { all } = animal("stand-up");
    const rings = all(".rs-rp-ring,.rs-rp-pale").map((ring) => ring.getAttribute("class"));
    expect(rings).toEqual(
      Array.from({ length: 12 }, (_, i) => (i % 2 ? "rs-rp-ring" : "rs-rp-pale")),
    );
  });

  it("FR-002: the tail is about two thirds as long as the head and the body, and thick", () => {
    const { all, at, tail, rump } = animal("walk");
    const root = at(all(".rs-rp-pale")[0], [0, 0])(0);
    const long = Math.hypot(tail(0)[0] - root[0], tail(0)[1] - root[1]);
    const nose = at(all(".rs-rp-face")[0], [-17.4, 4])(0);
    const ratio = long / (rump(0)[0] - nose[0]);
    expect(ratio).toBeGreaterThan(0.5);
    expect(ratio).toBeLessThan(0.75);
    const ring = all(".rs-rp-pale")[2]?.getAttribute("d") ?? "";
    const half = Math.max(...(ring.match(/-?[\d.]+/g) ?? []).map(Number));
    expect(half * 2).toBeGreaterThanOrEqual(12);
  });

  it("FR-003: four legs in the dark color, the belly in the same, the back in the body color", () => {
    const { all } = animal("walk");
    expect(all(".rs-rp-th")).toHaveLength(2);
    expect(all(".rs-rp-up")).toHaveLength(2);
    expect(all(".rs-rp-q,.rs-rp-w")).toHaveLength(4);
    for (const leg of all(".rs-rp-h,.rs-rp-s")) {
      expect(leg.closest(".rs-rp-limb,.rs-rp-far")).toBeTruthy();
    }
    for (const belly of all(".rs-rp-back .rs-rp-solid")) {
      expect(belly.closest(".rs-rp-limb")).toBeTruthy();
    }
    const { css, frame } = setup();
    expect(css).toContain(".rs-rp-limb{fill:var(--rs-limb);stroke:var(--rs-limb)}");
    expect(lightness(frame.style.getPropertyValue("--rs-limb"))).toBeLessThan(
      lightness(frame.style.getPropertyValue("--rs-body")) / 1.5,
    );
  });

  it("FR-004: two ears, two eyes, and on each side a brow, a cheek and a stripe below the eye", () => {
    const { all } = animal("stand-up");
    const head = all(".rs-rp-head")[0];
    const count = (selector: string) => head?.querySelectorAll(selector).length;
    expect(count(".rs-rp-f")).toBe(2); // the ears
    expect(count(".rs-rp-eye")).toBe(2);
    expect(count(".rs-rp-mk")).toBe(2);
    expect(count(".rs-rp-lt")).toBe(7); // inside of the ears, cheeks, brows, muzzle
    // The stripe begins at the eye and ends beside the mouth, below it
    const stripe = head?.querySelector(".rs-rp-mk")?.getAttribute("d") ?? "";
    const heights = [...stripe.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map((m) => Number(m[1]));
    const eye = Number(head?.querySelector(".rs-rp-eye")?.getAttribute("r"));
    expect(Math.min(...heights)).toBeLessThan(eye);
    expect(Math.max(...heights)).toBeGreaterThan(8);
  });

  it("FR-004, FR-009: the ears are pointed triangles that rise above the skull and stand apart", () => {
    const { all } = animal("stand-up");
    const skull = Math.min(...outline(all(".rs-rp-face")[0]).map(([, y]) => y));
    for (const ear of [".rs-rp-f", ".rs-rp-lt"].map((name) => all(`.rs-rp-head ${name}`)[0])) {
      const points = outline(ear);
      const heights = points.map(([, y]) => y);
      const [top, bottom] = [Math.min(...heights), Math.max(...heights)];
      expect(top).toBeLessThan(skull - 5);
      expect(Math.max(...points.map(([x]) => x))).toBeLessThan(-2); // the other one is its mirror image
      /** The width of the ear down to a share of its height. A round ear is wide right below its top. */
      const width = (share: number) => {
        const above = points.filter(([, y]) => y <= top + (bottom - top) * share);
        return Math.max(...above.map(([x]) => x)) - Math.min(...above.map(([x]) => x));
      };
      expect(width(0.15) / width(1)).toBeLessThan(0.55);
    }
  });

  it("FR-009: nothing is in the head or on the legs but what the spec names", () => {
    const { css, all } = animal("stand-up");
    const shapes = (root: Element | undefined) => {
      const counts: Record<string, number> = {};
      for (const shape of root?.querySelectorAll("path,ellipse,circle,rect,line,polygon") ?? []) {
        const name = shape.getAttribute("class") ?? "none";
        counts[name] = (counts[name] ?? 0) + 1;
      }
      return counts;
    };
    // No patch around the eyes, no mask over the nose
    expect(shapes(all(".rs-rp-head")[0])).toEqual({
      "rs-rp-f": 2,
      "rs-rp-face": 1,
      "rs-rp-lt": 7,
      "rs-rp-mk": 2,
      "rs-rp-eye": 2,
      "rs-rp-lash": 2,
      "rs-rp-nose": 1,
      "rs-rp-ln": 1,
    });
    for (const eye of all(".rs-rp-eye")) expect(Number(eye.getAttribute("r"))).toBeLessThan(3);
    // The mouth is a line, not an opening
    expect(declared(all(".rs-rp-ln")[0] as Element, css, "fill")).toBe("none");
    // Two bones and a round paw in each leg, without toes
    const leg = { "rs-rp-rest rs-rp-hem": 1, "rs-rp-fold": 1, "rs-rp-sh": 1 };
    for (const hind of all(".rs-rp-h")) {
      expect(shapes(hind)).toEqual({ ...leg, "rs-rp-th": 1, "rs-rp-solid rs-rp-q": 1 });
    }
    for (const fore of all(".rs-rp-s")) {
      expect(shapes(fore)).toEqual({ ...leg, "rs-rp-up": 1, "rs-rp-solid rs-rp-w": 1 });
    }
  });

  it("FR-005: standing up, the hind feet stay where they are, flat on the ground", () => {
    const { hind } = animal("stand-up");
    for (const foot of hind) {
      const [x, y] = foot(0);
      for (const time of range(0, 4.2, 0.05)) {
        expect(Math.abs(foot(time)[0] - x), `x at ${time}`).toBeLessThan(0.5);
        expect(Math.abs(foot(time)[1] - y), `y at ${time}`).toBeLessThan(0.5);
      }
    }
  });

  it("FR-005: on all fours at first and at the end, upright for more than a second in between", () => {
    const { neck, rump } = animal("stand-up");
    const lean = (time: number) => {
      const [a, b] = [neck(time), rump(time)];
      return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    };
    expect(Math.abs(lean(0))).toBeLessThan(5);
    const upright = range(0, 4.2, 0.05).filter((time) => lean(time) > 80);
    expect((upright.at(-1) ?? 0) - (upright[0] ?? 0)).toBeGreaterThan(1.2);
    expect(upright).toHaveLength(
      Math.round(((upright.at(-1) ?? 0) - (upright[0] ?? 0)) / 0.05) + 1, // once, without a break
    );
  });

  it("FR-005: the forepaws leave the ground together and come back to the same place", () => {
    const { fore } = animal("stand-up");
    for (const paw of fore) {
      const start = paw(0);
      for (const time of [...range(0, 0.6, 0.05), ...range(3.75, 4.2, 0.05)]) {
        expect(Math.abs(paw(time)[0] - start[0]), `x at ${time}`).toBeLessThan(0.7);
        expect(Math.abs(paw(time)[1] - start[1]), `y at ${time}`).toBeLessThan(0.7);
      }
      for (const time of range(0, 4.2, 0.05)) {
        expect(paw(time)[1], `below the ground at ${time}`).toBeLessThan(GROUND + 0.8);
      }
    }
    const [far, near] = fore.map((paw) => range(0, 2, 0.05).find((t) => paw(t)[1] < GROUND - 3));
    expect(Math.abs((far ?? 0) - (near ?? 9))).toBeLessThanOrEqual(0.1);
  });

  it("FR-005: the arms arrive at the ears after the trunk is up, and sink before it leans forward", () => {
    const { hands, eyes, ear, neck } = animal("stand-up");
    const raised = range(0, 4.2, 0.05).filter((t) =>
      hands.every((hand) => hand(t)[1] < eyes(t)[1] && hand(t)[1] > ear(t)[1]),
    );
    const [first = 0, last = 0] = [raised[0], raised.at(-1)];
    expect(last - first).toBeGreaterThan(1);
    const top = Math.min(...range(0, 4.2, 0.05).map((t) => neck(t)[1]));
    const up = range(0, 4.2, 0.05).filter((t) => neck(t)[1] < top + 1.5);
    expect(first).toBeGreaterThan((up[0] ?? 9) + 0.2);
    expect(last).toBeLessThan(up.at(-1) ?? 0);
    // One on each side of the head
    const [far, near] = hands.map((hand) => hand(2)[0]);
    expect(far).toBeLessThan(eyes(2)[0]);
    expect(near).toBeGreaterThan(eyes(2)[0] + 14);
  });

  it("FR-006: the tail is level on all fours and lies on the ground while the animal stands", () => {
    const { tail, tailBelow, all, at } = animal("stand-up");
    const root = at(all(".rs-rp-pale")[0], [0, 0]);
    expect(Math.abs(tail(0)[1] - root(0)[1])).toBeLessThan(6);
    for (const time of range(1.4, 2.95, 0.05)) {
      expect(Math.abs(tailBelow(time)[1] - GROUND), `at ${time}`).toBeLessThan(2);
    }
    for (const time of range(0, 4.2, 0.05)) {
      expect(tailBelow(time)[1], `below the ground at ${time}`).toBeLessThan(GROUND + 1);
      expect(tail(time)[0], `right edge at ${time}`).toBeLessThan(100);
    }
  });

  it("FR-006, FR-009: the tail stays level while it walks, and is never held up", () => {
    const { tail, all, at } = animal("walk");
    const root = at(all(".rs-rp-pale")[0], [0, 0]);
    for (const time of range(0, 2.8, 0.1)) {
      expect(Math.abs(tail(time)[1] - root(time)[1]), `at ${time}`).toBeLessThan(6);
    }
  });

  it("FR-007: resting, the four legs hang below the branch and the chin lies on it, eyes closed", () => {
    const { css, all, at, hands, hind } = animal("branch-rest");
    const bough = all(".rs-rp-bough")[0];
    const [top, bottom] = [at(bough, [21, 76.4])(0)[1], at(bough, [50, 87])(0)[1]];
    for (const paw of [...hands, ...hind]) {
      for (const time of range(0, 5, 0.25)) expect(paw(time)[1]).toBeGreaterThan(bottom + 3);
    }
    const chin = at(all(".rs-rp-face")[0], [0, 13])(0)[1];
    expect(Math.abs(chin - top)).toBeLessThan(2);
    // The tail hangs off to the side
    expect(at(all(".rs-rp-ring").at(-1), [5.4, 0])(0)[1]).toBeGreaterThan(bottom);
    // Far legs and tail behind the branch, near legs in front of it
    const order = (part: Element | undefined) =>
      (bough?.compareDocumentPosition(part as Element) ?? 0) & Node.DOCUMENT_POSITION_FOLLOWING;
    expect(all(".rs-rp-th,.rs-rp-up").map((leg) => Boolean(order(leg)))).toEqual([
      false,
      false,
      true,
      true,
    ]);
    expect(all(".rs-rp-pale").some(order)).toBe(false);
    expect(declared(all(".rs-rp-lash")[0] as Element, css, "display")).toBe("inline");
    expect(declared(all(".rs-rp-eye")[0] as Element, css, "display")).toBe("none");
  });

  it("FR-007: the branch and the closed eyes belong to the rest, the ground to the walk", () => {
    const shown = (behavior: RedPandaBehavior) => {
      const { css, all } = animal(behavior);
      return [".rs-rp-bough", ".rs-rp-lash", ".rs-rp-ground"].filter((part) => {
        const element = all(part)[0];
        const box = element?.closest(".rs-rp-rest") ?? element;
        return declared(box as Element, css, "display") !== "none";
      });
    };
    expect(shown("stand-up")).toEqual([]);
    expect(shown("branch-rest")).toEqual([".rs-rp-bough", ".rs-rp-lash"]);
    expect(shown("walk")).toEqual([".rs-rp-ground"]);
  });

  it("FR-008: a hind foot is followed soon by the forefoot of its side, then the other side", () => {
    const { hind, fore } = animal("walk");
    const stride = 1.4;
    /** The time at which a foot touches the ground: it was in the air before and is not after. */
    const landing = (foot: (seconds: number) => Point) =>
      range(0, stride - 0.01, 0.01).find(
        (t) => foot(t)[1] < GROUND - 1.1 && foot(t + 0.03)[1] >= GROUND - 1.1,
      ) ?? Number.NaN;
    const start = landing(hind[1] as (seconds: number) => Point);
    const order = [hind[1], fore[1], hind[0], fore[0]].map(
      (foot) =>
        ((landing(foot as (seconds: number) => Point) - start + stride + 0.001) % stride) / stride,
    );
    expect(order[1]).toBeGreaterThan(0.08);
    expect(order[1]).toBeLessThan(0.25);
    expect(order[2]).toBeCloseTo(0.5, 1);
    expect((order[3] ?? 0) - (order[2] ?? 0)).toBeCloseTo(order[1] ?? 0, 1);
  });

  it("FR-008: a foot on the ground moves with the ground, and two or more carry the body", () => {
    const { css, all, at, hind, fore } = animal("walk");
    const ground = all(".rs-rp-ground")[0] as Element;
    const motion = appliedMotion(ground, css);
    expect(motion?.name).toBe("rs-rp-ground");
    expect(css).toMatch(/animation:rs-rp-ground calc\([^)]*\)\) linear infinite/);
    // The dashes move against the offset. The scene is scaled, so a unit of the ground is not one of the frame
    const [from, to] = ["0%", "100%"].map((stop) =>
      Number(
        new RegExp(`(?:^|\\})${stop}\\{stroke-dashoffset:(-?[\\d.]+)\\}`).exec(
          keyframes(css, "rs-rp-ground"),
        )?.[1],
      ),
    );
    const unit = at(ground, [1, 0])(0)[0] - at(ground, [0, 0])(0)[0];
    const speed = (((from ?? Number.NaN) - (to ?? Number.NaN)) * unit) / (motion?.seconds ?? 0);
    expect(speed).toBeGreaterThan(0); // to the right: it walks to the left
    const step = 0.05;
    for (const time of range(0, 1.35, step)) {
      const standing = [...hind, ...fore].filter(
        (foot) => Math.min(foot(time)[1], foot(time + step)[1]) > GROUND - 0.35,
      );
      expect(standing.length, `feet on the ground at ${time}`).toBeGreaterThanOrEqual(2);
      for (const foot of standing) {
        const moved = (foot(time + step)[0] - foot(time)[0]) / step;
        expect(Math.abs(moved - speed), `at ${time}`).toBeLessThan(speed * 0.25);
      }
    }
  });

  it("reduced motion: standing up stops upright, every part as in the hold with the arms up", () => {
    const moving = animal("stand-up");
    const still = animal("stand-up", true);
    // Where the hold ends: for the arms at 67 %, for everything else at 70 % of the cycle
    const parts = moving.all("*").filter((part) => appliedMotion(part, moving.css));
    expect(parts.length).toBeGreaterThan(20);
    for (const part of parts) {
      const hold = part.matches(".rs-rp-s,.rs-rp-e,.rs-rp-w") ? 0.67 : 0.7;
      const held = mover(part, moving.css).turnAt(hold * 4.2);
      const stopped = mover(part, still.css).turnAt(0);
      for (const key of ["x", "y", "r", "sx", "sy"] as const) {
        expect(stopped[key], `${key} of ${part.getAttribute("class")}`).toBeCloseTo(held[key], 2);
      }
    }
    for (const foot of still.hind) expect(Math.abs(foot(0)[1] - GROUND)).toBeLessThan(1);
    for (const hand of still.hands) expect(hand(0)[1]).toBeLessThan(still.eyes(0)[1]);
    expect(Math.abs(still.tailBelow(0)[1] - GROUND)).toBeLessThan(2);
  });

  it("reduced motion: walking stops on all fours, the four feet on the ground, the tail level", () => {
    const { all, at, hind, fore, hands, tail, eyes } = animal("walk", true);
    const start = animal("stand-up");
    // The pose from which it stands up, too
    const apart = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    for (const foot of [...hind, ...fore]) expect(Math.abs(foot(0)[1] - GROUND)).toBeLessThan(1);
    for (const [i, foot] of [...hind, ...fore, ...hands].entries()) {
      const standing = [...start.hind, ...start.fore, ...start.hands][i];
      expect(apart(foot(0), standing?.(0) ?? [Number.NaN, 0]), `foot ${i}`).toBeLessThan(0.5);
    }
    expect(apart(tail(0), start.tail(0))).toBeLessThan(0.5);
    expect(Math.abs(tail(0)[1] - at(all(".rs-rp-pale")[0], [0, 0])(0)[1])).toBeLessThan(6);
    expect(eyes(0)[1]).toBeCloseTo(start.eyes(0)[1], 1);
  });

  it("reduced motion: resting stops with the legs and the tail hanging, the chin on the branch", () => {
    const { all, at, hands, hind, tail } = animal("branch-rest", true);
    const bough = all(".rs-rp-bough")[0];
    const [top, bottom] = [at(bough, [21, 76.4])(0)[1], at(bough, [50, 87])(0)[1]];
    for (const paw of [...hands, ...hind]) expect(paw(0)[1]).toBeGreaterThan(bottom + 3);
    // As they hang when the swing is at its start
    const moving = animal("branch-rest");
    const swinging = [...moving.hands, ...moving.hind];
    for (const [i, paw] of [...hands, ...hind].entries()) {
      const sideways = paw(0)[0] - (swinging[i]?.(0)[0] ?? Number.NaN);
      expect(Math.abs(sideways), `paw ${i}`).toBeLessThan(4);
    }
    expect(tail(0)[1]).toBeGreaterThan(bottom);
    expect(Math.abs(at(all(".rs-rp-face")[0], [0, 13])(0)[1] - top)).toBeLessThan(2);
  });

  it("SC-002: every motion ends where it begins", () => {
    const { css } = setup();
    for (const [, name = ""] of css.matchAll(/@keyframes (rs-rp-[\w-]+)/g)) {
      if (name === "rs-rp-ground") continue; // moves on by one dash and one gap, as tested below
      expect(keyframes(css, name), name).toMatch(/^0%,(?:[\d.]+%,)*100%\{/);
    }
    const [dash = 0, gap = 0] = (/stroke-dasharray:([\d.]+) ([\d.]+)/.exec(css) ?? [])
      .slice(1)
      .map(Number);
    expect(keyframes(css, "rs-rp-ground")).toContain(
      `stroke-dashoffset:-${Math.round((dash + gap) * 100) / 100}}`,
    );
  });

  it("FR-010: mono cuts the pale rings and the light parts of the face out of one ink shape", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "limb", "far", "ring", "face", "mark", "eye", "bough"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["pale", "light", "lash", "edge"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
  });

  it("FR-011: the Chinese form is darker, with a darker face and a stronger contrast in the tail", () => {
    const tokens = (morph: "styani" | "fulgens") => {
      const { frame } = setup({ morph });
      const light = (name: string) => lightness(frame.style.getPropertyValue(`--rs-${name}`));
      return { body: light("body"), face: light("face"), rings: light("pale") - light("ring") };
    };
    const [chinese, himalayan] = [tokens("styani"), tokens("fulgens")];
    expect(chinese.body).toBeLessThan(himalayan.body);
    expect(chinese.face).toBeLessThan(himalayan.face);
    expect(chinese.rings).toBeGreaterThan(himalayan.rings);
  });
});
