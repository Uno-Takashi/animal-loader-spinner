import { describe, expect, it } from "vitest";
import { HEDGEHOG_INFO, HedgehogSpinner } from "../../src/mammals/hedgehog";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/041-hedgehog/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HedgehogSpinner);
const MORPHS = ["salt-and-pepper", "cinnamon", "albino", "pinto"] as const;
const GROUND = 82;

type Point = [number, number];
type Step = { name: string; args: number[] };

/** `translate(1px,2px) rotate(3deg)` as a list of functions. */
const parse = (transform: string): Step[] =>
  [...transform.matchAll(/([a-zA-Z]+)\(([^)]*)\)/g)].map(([, name = "", args = ""]) => ({
    name,
    args: args.split(/[ ,]+/).map(Number.parseFloat),
  }));

/** Where a list of functions takes a point. The last function comes first, as in CSS. */
function apply(steps: Step[], [px, py]: Point, [ox, oy]: Point = [0, 0]): Point {
  let [x, y] = [px - ox, py - oy];
  for (const { name, args } of [...steps].reverse()) {
    const [a = 0, b] = args;
    const angle = (a * Math.PI) / 180;
    if (name === "translate") [x, y] = [x + a, y + (b ?? 0)];
    else if (name === "translateX") x += a;
    else if (name === "translateY") y += a;
    else if (name === "scale") [x, y] = [x * a, y * (b ?? a)];
    else if (name === "scaleX") x *= a;
    else if (name === "skewX") x += y * Math.tan(angle);
    else if (name === "rotate")
      [x, y] = [
        x * Math.cos(angle) - y * Math.sin(angle),
        x * Math.sin(angle) + y * Math.cos(angle),
      ];
    else throw new Error(`unknown function ${name}`);
  }
  return [x + ox, y + oy];
}

/** The static transform of a class: the rest pose. */
const restOf = (css: string, part: string) =>
  new RegExp(`(?:^|[},\\n])\\.rs-hh-${part}(?:,[^{}]*)?\\{(?:[^}]*;)?transform:([^;}]+)`).exec(
    css,
  )?.[1] ?? "none";

/** The keyframes in order of time, with the rest pose at the ends where they leave them out. */
function frames(css: string, name: string, rest: string): { at: number; value: string }[] {
  const found = [...keyframes(css, name).matchAll(/([\d.%,]+)\{transform:([^}]*)\}/g)].flatMap(
    ([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value })),
  );
  for (const at of [0, 1]) if (!found.some((f) => f.at === at)) found.push({ at, value: rest });
  return found.sort((a, b) => a.at - b.at);
}

/** The pose at a time, on a straight line between two keyframes. */
function poseAt(css: string, name: string, rest: string, time: number): Step[] {
  const all = frames(css, name, rest);
  const next = Math.max(
    all.findIndex((frame) => frame.at >= time),
    1,
  );
  const [from, to] = [all[next - 1], all[next]];
  if (!from || !to) throw new Error(`no keyframe at ${time}`);
  const [a, b] = [parse(from.value), parse(to.value)];
  const part = to.at === from.at ? 1 : (time - from.at) / (to.at - from.at);
  const neutral = (name: string) => (name.startsWith("scale") ? 1 : 0);
  return (a.length > b.length ? a : b).map(({ name: fn, args }, i) => {
    const [s, e] = [a[i], b[i]];
    if (s && e) expect(e.name, `${name} at ${to.at}`).toBe(s.name);
    return {
      name: fn,
      args: args.map((_, k) => {
        const start = s ? (s.args[k] ?? s.args[0] ?? 0) : neutral(fn);
        const end = e ? (e.args[k] ?? e.args[0] ?? 0) : neutral(fn);
        return start + (end - start) * part;
      }),
    };
  });
}

/** What a transform does, however it is written. A part without any width is hidden, wherever it is. */
function effect(transform: string): number[] | "hidden" {
  const steps = parse(transform);
  if (steps.some(({ name, args }) => name.startsWith("scale") && args[0] === 0)) return "hidden";
  return (
    [
      [0, 0],
      [10, 0],
      [0, 10],
    ] as Point[]
  )
    .flatMap((point) => apply(steps, point))
    .map((value) => Math.round(value * 1e4) / 1e4 + 0);
}

/** The first number of a one-function track at a time. */
const valueAt = (css: string, name: string, rest: string, time: number) =>
  poseAt(css, name, rest, time)[0]?.args[0] ?? 0;

const TIMES = Array.from({ length: 201 }, (_, i) => i / 200);
const HEAD_ORIGIN: Point = [40, 62];
const NOSE: Point = [2.6, 64.4];
const HOLD = [0.38, 0.45, 0.5, 0.6];
const TURNED = TIMES.filter((time) => time >= 0.38 && time <= 0.74);

/** Every part that moves: what it is, its keyframes, its period and its delay. Nothing else moves. */
const MOTIONS: Record<string, [part: string, name: string, seconds: number, delay?: number][]> = {
  curl: [
    ["all", "breathe", 4.8],
    ["s", "up", 4.8],
    ["dome", "dome", 4.8],
    ["skirt", "skirt", 4.8],
    ["cap", "brow", 4.8],
    ["head", "tuck", 4.8],
    ["under", "under", 4.8],
  ],
  anoint: [
    ["turn", "turn", 4],
    ["cap", "capa", 4],
    ["cap .rs-hh-s", "xa", 4],
    ["dome", "bend", 4],
    ["cone", "cone", 4],
    ["n", "nose", 4],
    ["mz", "muz", 4],
    ["ye", "ye", 4],
    ["yf", "yf", 4],
    ["ae", "ae", 4],
    ["af", "af", 4],
    ["tg", "lick", 4],
    ["f1", "fa", 4],
    ["f2", "fb", 4],
    ["f3", "fc", 4],
  ],
  forage: [
    ["nod", "sniff", 2.4],
    ["n", "twitch", 0.6],
    ["leg:not(.rs-hh-g2)", "step", 0.8],
    ["g2", "step", 0.8, -0.4],
  ],
};

const all = (frame: HTMLElement, selector: string) => [...frame.querySelectorAll(selector)];
const one = (frame: HTMLElement, selector: string) => all(frame, selector)[0] as Element;

describe("Four-toed hedgehog", () => {
  describeSpinnerContract(HedgehogSpinner, HEDGEHOG_INFO, {
    spec: "041-hedgehog",
    scientificName: "Atelerix albiventris",
    behaviors: { curl: 4.8, anoint: 4, forage: 2.4 },
    morphs: [...MORPHS],
    primary: "spine",
    secondary: "fur",
    sameColorAs: { pinto: "salt-and-pepper" },
  });

  it("FR-001, FR-002: one animal: four feet, one tail, a face with one eye and one ear to the viewer", () => {
    const { frame, css } = setup();
    // Every shape but the spines and the second head, which is a copy of the first (see below)
    const count: Record<string, number> = {};
    for (const shape of all(frame, "path,ellipse,circle,line,polygon,rect,use")) {
      if (shape.closest(".rs-hh-s,.rs-hh-out")) continue;
      const name = (shape.getAttribute("class") ?? "").replaceAll("rs-hh-", "");
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      l: 3, // tail, near forefoot, near hind foot
      "fl leg": 1,
      "fl leg g2": 1,
      ln: 3, // toes of the two near feet, mouth
      w: 2, // trunk, head
      "w v cone": 1, // snout
      c: 1, // the head once more, over the root of the snout
      jaw: 1,
      "z mz": 1,
      z: 1, // muzzle on the snout
      n: 1,
      e: 2, // near eye, far eye
      h: 2,
      ear: 2, // near ear, far ear
      i: 2,
      tg: 1,
      m: 3, // back, hem, crown
      pb: 1, // skin of the patch of a pinto
      "foam f1": 1,
      "foam f2": 1,
      "foam f3": 1,
    });
    for (const [part, ...shapes] of [
      ["ye", "e", "h"],
      ["yf", "e", "h"],
      ["ae", "ear", "i"],
      ["af", "ear", "i"],
    ]) {
      for (const shape of shapes) {
        expect(all(frame, `.rs-hh-in .rs-hh-${part} .rs-hh-${shape}`), part).toHaveLength(1);
      }
    }
    // The tail is behind the trunk, the snout reaches the front
    expect(one(frame, ".rs-hh-under > .rs-hh-l").getAttribute("d")).toMatch(/^M90 /);
    expect(restOf(css, "ye")).toBe("none");
    expect(restOf(css, "ae")).toBe("none");
    expect(all(frame, ".rs-hh-leg")).toHaveLength(4);
    expect(all(frame, ".rs-hh-leg.rs-hh-fl")).toHaveLength(2);
    const heads = all(frame, ".rs-hh-n").map((nose) => nose.parentElement as Element);
    // The same head twice, under the hem of the mantle and over it, and only one of the two is shown
    expect(heads).toHaveLength(2);
    expect(heads[0]?.innerHTML).toBe(
      heads[1]?.closest(".rs-hh-out")?.innerHTML.slice(0, heads[0]?.innerHTML.length),
    );
    expect(css).toContain(".rs-hh-out,.rs-hh-b-anoint .rs-hh-in{display:none}");
    expect(css).toContain(".rs-hh-b-anoint .rs-hh-out{display:inline}");
    // The far eye and the far ear are hidden at rest
    expect(css).toContain(".rs-hh-yf,.rs-hh-af{transform:scaleX(0)}");
    expect(restOf(css, "tg")).toBe("scaleX(0)");
    expect(restOf(css, "foam")).toBe("scale(0)");
  });

  it("FR-005 to FR-010: each part has the motion of its behavior, once per cycle, and nothing else moves", () => {
    for (const [behavior, motions] of Object.entries(MOTIONS)) {
      const { frame, css } = setup({ behavior: behavior as "curl" });
      const moving = new Set(all(frame, "svg *").filter((e) => appliedMotion(e, css)));
      for (const [part, name, seconds, delay = 0] of motions) {
        const parts = all(frame, `.rs-hh-${part}`);
        expect(parts.length, `${behavior}: ${part}`).toBeGreaterThan(0);
        for (const element of parts) {
          expect(appliedMotion(element, css), `${behavior}: ${part}`).toEqual({
            name: `rs-hh-${name}`,
            seconds,
            delay,
          });
          moving.delete(element);
        }
      }
      expect([...moving].map((e) => e.getAttribute("class"))).toEqual([]);
    }
  });

  it("FR-003: five toes on the forefoot and four on the hind foot", () => {
    const { frame } = setup();
    const toes = all(frame, ".rs-hh-leg .rs-hh-ln").map(
      (line) => (line.getAttribute("d")?.match(/M/g)?.length ?? 0) + 1,
    );
    expect(toes).toEqual([5, 4]);
  });

  it("FR-002, FR-004: spines only on the back and the crown, short ones that lie backward at rest", () => {
    const { frame, css } = setup();
    const spines = all(frame, ".rs-hh-s");
    expect(spines.length).toBeGreaterThan(80);
    for (const spine of spines) {
      expect(spine.closest(".rs-hh-dome,.rs-hh-skirt,.rs-hh-cap"), "on the mantle").toBeTruthy();
      const tip = spine.querySelector(".rs-hh-t,.rs-hh-q")?.getAttribute("d") ?? "";
      expect(Number(/^M\S+ \S+L0 -([\d.]+)L/.exec(tip)?.[1])).toBeLessThan(10);
      // A dark band below the pale end
      expect(spine.querySelector(".rs-hh-d")).toBeTruthy();
    }
    const [lie] = parse(restOf(css, "s"));
    expect(lie?.args[0]).toBeGreaterThan(45);
    expect(lie?.args[0]).toBeLessThan(75);
  });

  it("FR-005: the spines rise and the body crouches before the mantle closes", () => {
    const { css } = setup({ behavior: "curl" });
    const upright = TIMES.filter((t) => valueAt(css, "rs-hh-up", restOf(css, "s"), t) === 0);
    const at = (time: number) => poseAt(css, "rs-hh-dome", restOf(css, "dome"), time);
    const flat = parse(restOf(css, "dome"));
    const closed = TIMES.filter((t) => at(t)[2]?.args[0] === 1);
    expect(Math.min(...upright)).toBeLessThan(Math.min(...closed) - 0.05);
    // It sinks first, while it is still long
    expect(at(0.22)[0]?.args[1]).toBeGreaterThan(flat[0]?.args[1] ?? Number.NaN);
    expect(at(0.22)[2]?.args[0]).toBeGreaterThan(1.2);
    // The spines sink last
    expect(Math.max(...upright)).toBeGreaterThan(Math.max(...closed));
    // Held for more than a second and a half of the 4.8
    expect((Math.max(...closed) - Math.min(...closed)) * 4.8).toBeGreaterThan(1.5);
  });

  it("FR-005: back and hem become the two halves of one disc that stands on the ground", () => {
    const { frame, css } = setup({ behavior: "curl" });
    const half = (part: string) =>
      one(frame, `.rs-hh-${part} .rs-hh-m`)
        .getAttribute("d")
        ?.match(/-?[\d.]+/g)
        ?.map(Number) ?? [];
    expect(half("dome")[0]).toBe(half("skirt")[0]);
    const radius = Math.abs(half("dome")[0] ?? 0);
    for (const time of HOLD) {
      const [dome, hem] = ["dome", "skirt"].map((part) =>
        poseAt(css, `rs-hh-${part}`, restOf(css, part), time),
      ) as [Step[], Step[]];
      for (const point of [
        [0, 0],
        [radius, 0],
        [-radius, 0],
        [0, radius],
      ] as Point[]) {
        const [a, b] = [apply(dome, point), apply(hem, point)];
        expect(a[0]).toBeCloseTo(b[0], 5);
        expect(a[1]).toBeCloseTo(b[1], 5);
      }
      const bottom = apply(hem, [0, 23 + 8.8])[1]; // the tip of the lowest spine
      expect(Math.abs(bottom - GROUND)).toBeLessThan(1.5);
    }
  });

  /** The head and the feet while the animal is a ball: how far from its center. */
  function ball(css: string, time: number) {
    const [x, y] = apply(poseAt(css, "rs-hh-skirt", restOf(css, "skirt"), time), [0, 0]);
    const head = poseAt(css, "rs-hh-tuck", "none", time);
    const under = poseAt(css, "rs-hh-under", "none", time);
    const reach = ([px, py]: Point) => Math.hypot(px - x, py - y);
    return {
      nose: reach(apply(head, NOSE, HEAD_ORIGIN)),
      noseY: apply(head, NOSE, HEAD_ORIGIN)[1],
      eye: reach(apply(head, [20.8, 58], HEAD_ORIGIN)),
      feet: (
        [
          [28, 82],
          [50, 82],
          [64, 82],
          [88, 82],
          [96, 68],
        ] as Point[]
      ).map((foot) => reach(apply(under, foot, [55, 80]))),
    };
  }

  it("FR-005: no head, foot or tail shows while it is a ball", () => {
    const { css } = setup({ behavior: "curl" });
    for (const time of HOLD) {
      const { nose, eye, feet } = ball(css, time);
      expect(nose, `nose at ${time}`).toBeLessThan(25);
      expect(eye).toBeLessThan(25);
      for (const foot of feet) expect(foot).toBeLessThan(27);
    }
  });

  it("FR-006: the nose comes out first, low at the front, and waits; then the head, then the feet", () => {
    const { css } = setup({ behavior: "curl" });
    const wait = [0.69, 0.71, 0.74].map((time) => ball(css, time));
    for (const { nose, noseY, eye } of wait) {
      expect(nose).toBeGreaterThan(27);
      expect(noseY).toBeGreaterThan(70);
      expect(noseY).toBeLessThan(GROUND + 1);
      expect(eye).toBeLessThan(25);
    }
    expect(wait[0]?.nose).toBeCloseTo(wait[2]?.nose ?? Number.NaN, 5);
    for (const foot of ball(css, 0.74).feet) expect(foot).toBeLessThan(27);
  });

  it("FR-007: it does not roll away: nothing turns the body, and the ball stays where it is", () => {
    const { css } = setup({ behavior: "curl" });
    expect(keyframes(css, "rs-hh-breathe")).not.toMatch(/rotate|translate/);
    expect(keyframes(css, "rs-hh-dome")).not.toContain("rotate");
    const places = HOLD.map(
      (time) => poseAt(css, "rs-hh-dome", restOf(css, "dome"), time)[0]?.args,
    );
    expect(new Set(places.map(String)).size).toBe(1);
  });

  it("SC-002: every motion begins and ends in the rest pose", () => {
    const { css } = setup();
    // The part each keyframes moves, read from the rules
    const used = [...css.matchAll(/\.rs-hh-([\w-]+)\{animation:rs-hh-([\w-]+) /g)];
    const defined = [...css.matchAll(/@keyframes rs-hh-([\w-]+)/g)].map((m) => m[1]);
    expect(new Set(used.map((m) => m[2]))).toEqual(new Set(defined));
    for (const [, part = "", name = ""] of used) {
      const rest = restOf(css, /^f\d$/.test(part) ? "foam" : part);
      const steps = frames(css, `rs-hh-${name}`, rest).map((frame) => effect(frame.value));
      expect(steps.at(-1), name).toEqual(steps[0]);
      // Walking has no pose at rest: the feet and the head are on their way at both ends
      if (name === "step" || name === "sniff") continue;
      expect(steps[0], name).toEqual(effect(rest));
      // At rest until the first keyframe, and from the last one on
      if (name === "turn" || name === "twitch") continue;
      expect(steps[1], name).toEqual(effect(rest));
      expect(steps.at(-2), name).toEqual(effect(rest));
    }
  });

  it("FR-008: the head turns past the viewer: the snout shortens and lengthens on the other side", () => {
    const { css } = setup({ behavior: "anoint" });
    const snout = (time: number) => valueAt(css, "rs-hh-cone", "scaleX(1)", time);
    const nose = (time: number) => 5.8 + valueAt(css, "rs-hh-nose", "translateX(0px)", time);
    for (const time of TIMES) {
      // The nose stays at the tip of the cone, all the way round
      expect(nose(time), `nose at ${time}`).toBeGreaterThan(29 - 23.2 * snout(time) - 1.2);
      expect(nose(time), `nose at ${time}`).toBeLessThan(29 - 23.2 * snout(time) + 1.2);
    }
    for (const time of TURNED) expect(snout(time)).toBeLessThan(-0.8);
    // Real poses on the way: seen from the front it has two eyes, two ears and no profile
    const front = [0.29, 0.83];
    for (const time of front) {
      expect(snout(time)).toBeCloseTo(0, 5);
      for (const part of ["ye", "yf", "ae", "af"]) {
        const [, width] = poseAt(css, `rs-hh-${part}`, "none", time);
        expect(width?.args[0], `${part} at ${time}`).toBeGreaterThan(0.5);
      }
      const [near, far] = ["ye", "yf"].map(
        (part) => 20.8 + (poseAt(css, `rs-hh-${part}`, "none", time)[0]?.args[0] ?? 0) - 29,
      );
      expect(near).toBeCloseTo(-(far ?? 0), 0);
    }
    // At the end one eye and one ear are left: those of the other side
    for (const [part, shown] of [
      ["ye", false],
      ["yf", true],
      ["ae", false],
      ["af", true],
    ] as const) {
      const width = poseAt(css, `rs-hh-${part}`, "none", 0.5)[1]?.args[0] ?? Number.NaN;
      expect(width > 0.8, part).toBe(shown);
      if (!shown) expect(width).toBe(0);
    }
  });

  it("FR-009: the tongue comes out three times, to the back, and only while the head is turned", () => {
    const { frame, css } = setup({ behavior: "anoint" });
    const out = (time: number) => valueAt(css, "rs-hh-lick", "scaleX(0)", time);
    const peaks = frames(css, "rs-hh-lick", "scaleX(0)").filter((f) => f.value === "scaleX(1)");
    expect(peaks).toHaveLength(3);
    for (const time of TIMES) {
      if (out(time) > 0) expect(TURNED).toContain(time);
    }
    // Pink: red well above green and blue, and light
    expect(css).toMatch(/\.rs-hh-tg\{stroke:var\(--rs-tongue\)/);
    for (const morph of MORPHS) {
      const [r, g, b] = channels(
        setup({ morph }).frame.style.getPropertyValue("--rs-tongue").trim(),
      );
      expect(r - Math.max(g, b), morph).toBeGreaterThan(60);
      expect(Math.min(g, b), morph).toBeGreaterThan(100);
    }
    // Each stroke ends on the spines of the back and leaves its foam there
    const tip = (/(\S+) (\S+)$/.exec(one(frame, ".rs-hh-tg").getAttribute("d") ?? "") ?? [])
      .slice(1)
      .map(Number) as Point;
    for (const [i, name] of ["fa", "fb", "fc"].entries()) {
      const stroke = peaks[i]?.at ?? Number.NaN;
      const turn = poseAt(css, "rs-hh-turn", "none", stroke);
      const [x, y] = apply(turn, tip, [29, 60]);
      const place = one(frame, `.rs-hh-f${i + 1}`).parentElement?.getAttribute("transform") ?? "";
      const [fx, fy] = apply(parse(place), [0, 0]);
      expect(Math.hypot(x - fx, y - fy), `stroke ${i + 1}`).toBeLessThan(6);
      const size = (time: number) => valueAt(css, `rs-hh-${name}`, "scale(0)", time);
      expect(size(stroke - 0.03)).toBe(0);
      expect(size(stroke + 0.05)).toBe(1);
      expect(size(0.96)).toBe(0);
    }
    // A few small bubbles, none at the mouth
    expect(all(frame, ".rs-hh-foam")).toHaveLength(3);
    for (const bubble of all(frame, ".rs-hh-foam")) {
      expect(Number(bubble.getAttribute("r"))).toBeLessThan(3);
      expect(bubble.closest(".rs-hh-turn")).toBeNull();
    }
  });

  it("FR-009: the feet stay where they are, and no paw is used", () => {
    const { frame, css } = setup({ behavior: "anoint" });
    for (const part of all(frame, ".rs-hh-under *")) {
      for (let e: Element | null = part; e && e.tagName !== "svg"; e = e.parentElement) {
        expect(appliedMotion(e, css)).toBeUndefined();
      }
    }
  });

  it("FR-010: a foot on the ground moves back at one speed, and a lifted one swings forward", () => {
    const { css } = setup({ behavior: "forage" });
    expect(css).toMatch(/animation:rs-hh-step calc\([^;]*\) linear infinite/);
    const foot = (time: number) => apply(poseAt(css, "rs-hh-step", "missing", time), [0, 0]);
    const down = TIMES.filter((time) => foot(time)[1] === 0);
    const stance = down.filter((time) => time < 0.9);
    expect(stance.length / TIMES.length).toBeGreaterThan(0.5); // so that two feet always carry it
    const speeds = stance.slice(1).map((time, i) => {
      const before = stance[i] ?? 0;
      return (foot(time)[0] - foot(before)[0]) / (time - before);
    });
    for (const speed of speeds) {
      expect(speed).toBeGreaterThan(0); // it faces left, so back is to the right
      expect(speed).toBeCloseTo(speeds[0] ?? Number.NaN, 5);
    }
    for (const time of TIMES.filter((t) => t > 0.62 && t < 0.98)) {
      expect(foot(time)[1]).toBeLessThan(0);
    }
    // Nothing lifts the feet that carry it
    expect(css).not.toMatch(/\.rs-hh-b-forage \.rs-hh-(all|under)\{/);
  });

  it("FR-010: diagonal feet step together, half a step apart from the other two", () => {
    const { frame, css } = setup({ behavior: "forage" });
    const legs = all(frame, ".rs-hh-leg").map((leg) => {
      const far = leg.matches(".rs-hh-fl");
      const path = far ? leg : (leg.querySelector(".rs-hh-l") as Element);
      return {
        far,
        fore: Number(/^M(\S+)/.exec(path.getAttribute("d") ?? "")?.[1]) < 60,
        ...appliedMotion(leg, css),
      };
    });
    for (const leg of legs) {
      expect(leg.name).toBe("rs-hh-step");
      expect(Math.abs(leg.delay ?? Number.NaN)).toBe(leg.far === leg.fore ? 0.4 : 0);
    }
    expect(legs[0]?.seconds).toBe(0.8);
  });

  it("FR-010: the nose stays close to the ground without touching it", () => {
    const { frame, css } = setup({ behavior: "forage" });
    // The head and the spines on its crown go together
    const parts = all(frame, ".rs-hh-in").map((part) => appliedMotion(part, css));
    expect(parts).toEqual(Array(2).fill({ name: "rs-hh-sniff", seconds: 2.4, delay: 0 }));
    const ys = TIMES.map(
      (time) => apply(poseAt(css, "rs-hh-sniff", "missing", time), [5.8, 67.1], HEAD_ORIGIN)[1],
    );
    expect(Math.max(...ys)).toBeLessThan(GROUND - 1);
    expect(Math.min(...ys)).toBeGreaterThan(GROUND - 14);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(3);
  });

  it("SC-002: spines and nose stay inside the frame", () => {
    const { frame, css } = setup();
    // The tips of the spines on the edge of the mantle, as a chain of the transforms of their groups
    const tips = (part: string) =>
      all(frame, `.rs-hh-${part} .rs-hh-t`).map((tip) => {
        const spine = tip.parentElement as Element;
        const outer = spine.parentElement as Element;
        const mirrored = outer.parentElement?.getAttribute("transform") === "scale(-1 1)";
        return (lie: number): Point => {
          const local = apply(parse(`rotate(${lie}deg)`), [0, -8.8]);
          const [x, y] = apply(parse(outer.getAttribute("transform") ?? ""), local);
          return [mirrored ? -x : x, y];
        };
      });
    for (const [part, name, spines] of [
      ["dome", "dome", "up"],
      ["skirt", "skirt", "up"],
      ["dome", "bend", null],
    ] as const) {
      const edge = tips(part);
      expect(edge.length).toBeGreaterThan(10);
      for (const time of TIMES) {
        const rest = Number.parseFloat(restOf(css, "s").slice(7));
        const lie = spines ? valueAt(css, `rs-hh-${spines}`, restOf(css, "s"), time) : rest;
        const pose = poseAt(css, `rs-hh-${name}`, restOf(css, part), time);
        for (const tip of edge) {
          const [x, y] = apply(pose, tip(lie));
          expect(x, `${name} at ${time}`).toBeGreaterThan(0);
          expect(x, `${name} at ${time}`).toBeLessThan(100);
          expect(y, `${name} at ${time}`).toBeGreaterThan(0);
        }
      }
    }
    for (const [name, origin] of [
      ["tuck", HEAD_ORIGIN],
      ["sniff", HEAD_ORIGIN],
      ["turn", [29, 60]],
    ] as [string, Point][]) {
      for (const time of TIMES) {
        expect(apply(poseAt(css, `rs-hh-${name}`, "none", time), NOSE, origin)[0]).toBeGreaterThan(
          0,
        );
      }
    }
  });

  it("FR-012: mono keeps the silhouette in ink, and its paper lines end inside it", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of MORPHS) {
      const mono = { morph, variant: "mono" } as const;
      for (const name of ["spine", "tip", "mantle", "fur", "rim", "skin", "far", "nose", "patch"]) {
        expect(token(mono, name), name).toBe("var(--rs-ink)");
      }
      for (const name of ["fleck", "eye", "ear", "hem", "line", "foam"]) {
        expect(token(mono, name), name).toBe("var(--rs-paper)");
      }
    }
    const { frame } = setup({ variant: "mono" });
    // The line behind the cheek starts below the crown and stops at the chin: the head is not cut off
    const jaw =
      one(frame, ".rs-hh-jaw")
        .getAttribute("d")
        ?.match(/-?[\d.]+/g)
        ?.map(Number) ?? [];
    expect(jaw[1]).toBeGreaterThan(58);
    // Spines on the outline have ink ends, those over the mantle paper ones
    for (const row of all(frame, ".rs-hh-t")) {
      const mantle = row.closest(".rs-hh-dome,.rs-hh-skirt,.rs-hh-cap")?.querySelector(".rs-hh-m");
      expect(
        row.compareDocumentPosition(mantle as Element) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
  });

  it("FR-011: the morphs: dark, light brown, white with red eyes, and a white patch", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    const [normal, cinnamon, albino] = MORPHS.map((morph) => lightness(color(morph, "spine")));
    expect(cinnamon).toBeGreaterThan((normal ?? 0) + 100);
    expect(albino).toBeGreaterThan((cinnamon ?? 0) + 100);
    // Red eyes in the albino only; pink noses in the pale ones
    const redness = (hex: string) =>
      Number.parseInt(hex.slice(1, 3), 16) - Number.parseInt(hex.slice(3, 5), 16);
    for (const morph of MORPHS) {
      expect(redness(color(morph, "eye")) > 80, morph).toBe(morph === "albino");
      expect(redness(color(morph, "nose")) > 40, morph).toBe(
        morph === "albino" || morph === "cinnamon",
      );
      expect(color(morph, "patch") === "var(--rs-spine)", morph).toBe(morph !== "pinto");
      expect(color(morph, "patchb") === "var(--rs-mantle)", morph).toBe(morph !== "pinto");
    }
    // The patch is on the back, not on the crown or the hem
    const { frame } = setup({ morph: "pinto" });
    const patched = all(frame, ".rs-hh-p");
    expect(patched.length).toBeGreaterThan(8);
    for (const part of [...patched, one(frame, ".rs-hh-pb")]) {
      expect(part.closest(".rs-hh-dome")).toBeTruthy();
    }
  });
});
