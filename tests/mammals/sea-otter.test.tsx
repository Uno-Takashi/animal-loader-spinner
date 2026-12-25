import { describe, expect, it } from "vitest";
import { SEA_OTTER_INFO, SeaOtterSpinner } from "../../src/mammals/sea-otter";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/043-sea-otter/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(SeaOtterSpinner);
const BEHAVIORS = ["crack-shell", "roll", "back-paddle"] as const;
const MORPHS = ["normal", "white-headed", "dark"] as const;

type Point = [x: number, y: number];

/** The keyframes as a list of times (0 to 1) and declarations, in order of time. */
function timeline(css: string, name: string): { at: number; value: string }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value })),
    )
    .sort((a, b) => a.at - b.at);
}

/** One number of a declaration, or what it is when the function is not written. */
function read(value: string, pattern: RegExp, otherwise: number): number {
  const found = pattern.exec(value)?.[1];
  return found === undefined ? otherwise : Number(found);
}

const ROTATE = /rotate\((-?[\d.]+)/;
const SCALE_X = /scaleX\((-?[\d.]+)/;
const SCALE_Y = /scaleY\((-?[\d.]+)/;
const SCALE = /scale\((-?[\d.]+)/;
const SHIFT_X = /translateX\((-?[\d.]+)/;
const SHIFT_Y = /translateY\((-?[\d.]+)/;

/** The value of a track at a time, on a straight line between two keyframes. */
function valueAt(css: string, name: string, time: number, pattern: RegExp, otherwise = 0): number {
  const steps = timeline(css, name);
  const next = steps.findIndex((step) => step.at >= time);
  const [a, b] = [steps[Math.max(next - 1, 0)], steps[next]];
  if (!a || !b) throw new Error(`no keyframe of ${name} at ${time}`);
  const [from, to] = [read(a.value, pattern, otherwise), read(b.value, pattern, otherwise)];
  return a.at === b.at ? to : from + ((to - from) * (time - a.at)) / (b.at - a.at);
}

/** A point turned around another, clockwise on the screen. */
function turned([x, y]: Point, [cx, cy]: Point, degrees: number): Point {
  const [dx, dy, a] = [x - cx, y - cy, (degrees * Math.PI) / 180];
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
}

/** What the rules outside the keyframes leave on an element: the pose it has under reduced motion. */
function resting(element: Element, css: string, property: string): string {
  let [weight, found] = [0, ""];
  for (const [, selectors = "", body = ""] of css
    .replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "")
    .matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const value = body.split(";").find((declaration) => declaration.startsWith(`${property}:`));
    if (value === undefined) continue;
    for (const selector of selectors.trim().split(",")) {
      const classes = selector.split(".").length - 1;
      if (classes >= weight && element.matches(selector)) {
        [weight, found] = [classes, value.slice(property.length + 1)];
      }
    }
  }
  return found;
}

function part(frame: HTMLElement, name: string): Element {
  const found = frame.querySelector(`.rs-so-${name}`);
  if (!found) throw new Error(`no ${name}`);
  return found;
}

/** The keyframes that move a part, read from the cascade. */
function track(frame: HTMLElement, css: string, name: string): string {
  const motion = appliedMotion(part(frame, name), css);
  if (!motion) throw new Error(`${name} does not move`);
  return motion.name;
}

function pivot(frame: HTMLElement, css: string, name: string): Point {
  const [x, y] = resting(part(frame, name), css, "transform-origin")
    .split(" ")
    .map((n) => Number.parseFloat(n));
  if (x === undefined || y === undefined) throw new Error(`no pivot of ${name}`);
  return [x, y];
}

const JOINTS = ["u1", "e1", "w1", "u2", "e2"] as const;
type Joint = (typeof JOINTS)[number];

/** Where the paws and the shell are for the angles of the joints. */
function pawsWith(frame: HTMLElement, css: string, angle: (joint: Joint) => number) {
  const carried = (point: Point, side: 1 | 2): Point =>
    turned(
      turned(point, pivot(frame, css, `e${side}`), angle(`e${side}`)),
      pivot(frame, css, `u${side}`),
      angle(`u${side}`),
    );
  const wrist = pivot(frame, css, "w1");
  return {
    near: carried(wrist, 1),
    far: carried([71, 57.5], 2),
    shell: carried(turned([71.5, 55.5], wrist, angle("w1")), 1),
    bottom: carried(turned([71.5, 60.3], wrist, angle("w1")), 1),
    tilt: angle("u1") + angle("e1") + angle("w1"),
  };
}

/** The cracking on the chest as a function of time, with the keyframes the joints really have. */
function cracking(frame: HTMLElement, css: string) {
  const names = Object.fromEntries(JOINTS.map((joint) => [joint, track(frame, css, joint)]));
  return (time: number) =>
    pawsWith(frame, css, (joint) => valueAt(css, names[joint] ?? "", time, ROTATE));
}

/** The outline of a path of absolute M, L, C, Q and Z as a polygon. */
function outlineOf(d: string): Point[] {
  const points: Point[] = [];
  for (const [, command = "", numbers = ""] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    expect("MLCQZ").toContain(command);
    const all = (numbers.match(/-?[\d.]+/g) ?? []).map(Number);
    const steps = { M: 2, L: 2, Q: 4, C: 6 }[command] ?? 0;
    for (let i = 0; steps > 0 && i < all.length; i += steps) {
      let curve: Point[] = [];
      for (let k = i; k < i + steps; k += 2) curve.push([all[k] ?? 0, all[k + 1] ?? 0]);
      const from = points.at(-1);
      if (command === "M" || !from) {
        points.push(...curve);
        continue;
      }
      curve = [from, ...curve];
      for (let t = 0.1; t < 1.05; t += 0.1) {
        let left = curve;
        while (left.length > 1) {
          left = left.slice(1).map(([x, y], k): Point => {
            const [px, py] = left[k] ?? [0, 0];
            return [px + (x - px) * t, py + (y - py) * t];
          });
        }
        if (left[0]) points.push(left[0]);
      }
    }
  }
  return points;
}

const distance = ([ax, ay]: Point, [bx, by]: Point) => Math.hypot(ax - bx, ay - by);

/** The times at which the shell is on the stone and at the top of a lift. */
function strikes(frame: HTMLElement, css: string) {
  const pawsAt = cracking(frame, css);
  const times = timeline(css, track(frame, css, "u1")).map(({ at }) => at);
  const height = times.map((at) => ({ at, y: pawsAt(at).shell[1] }));
  const eating = Math.min(...times.filter((at) => pawsAt(at).shell[0] < 35));
  const pounding = height.filter(({ at }) => at < eating);
  const middle =
    (Math.min(...pounding.map((s) => s.y)) + Math.max(...pounding.map((s) => s.y))) / 2;
  const lifts: number[][] = [];
  let up = false;
  for (const { at, y } of pounding) {
    if (y < middle && !up) lifts.push([]);
    up = y < middle;
    if (up) lifts.at(-1)?.push(at);
  }
  const hits = lifts.map((lift) => {
    const last = lift.at(-1) ?? 0;
    return pounding.find((s) => s.at > last)?.at ?? Number.NaN;
  });
  return { lifts, hits, eating, pawsAt, times };
}

describe("Sea otter", () => {
  describeSpinnerContract(SeaOtterSpinner, SEA_OTTER_INFO, {
    spec: "043-sea-otter",
    scientificName: "Enhydra lutris",
    behaviors: { "crack-shell": 4.4, roll: 5, "back-paddle": 3.2 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "head",
  });

  /** The artwork without the edges that are drawn under it. */
  const drawn = (frame: HTMLElement, selector: string) =>
    [...frame.querySelectorAll(selector)].filter((part) => !part.closest(".rs-so-hem"));

  it("FR-001 to FR-005, FR-013: the artwork has the parts of the plan and nothing else", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of drawn(frame, "path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-so-sea": 3, // behind the animal, in front of it, and what hides the depth in mono
      "rs-so-top": 1,
      "rs-so-rip": 1,
      "rs-so-body": 2, // tail, trunk
      "rs-so-belly rs-so-bel": 1,
      "rs-so-foot": 2,
      "rs-so-toe": 2,
      "rs-so-head": 4, // throat, two ears, head
      "rs-so-ln": 2, // ears, mouth
      "rs-so-jaw": 1,
      "rs-so-ear": 1,
      "rs-so-wh": 1,
      "rs-so-dark": 3, // two eyes, nose
      "rs-so-light": 2, // muzzle
      "rs-so-arm": 2,
      "rs-so-arm rs-so-au": 2,
      "rs-so-paw": 2,
      "rs-so-stone": 1,
      "rs-so-shell": 1,
      "rs-so-rim": 1,
    });
  });

  it("FR-003: small ears low on the head: not above the level of the eyes", () => {
    const { frame } = setup();
    const eye = frame.querySelector(".rs-so-eye circle");
    const ears = [...frame.querySelectorAll(".rs-so-ears circle")];
    expect(ears).toHaveLength(2);
    for (const ear of ears) {
      expect(Number(ear.getAttribute("cy"))).toBeGreaterThanOrEqual(
        Number(eye?.getAttribute("cy")),
      );
      expect(Number(ear.getAttribute("r"))).toBeLessThan(5);
    }
  });

  it("FR-004: five toes on each hind foot, the outer one the longest, and the two feet mirrored", () => {
    const { frame } = setup();
    for (const foot of drawn(frame, ".rs-so-foot")) {
      // The tips: the ends of the curves between the ankle and the inner side.
      const outline = foot.getAttribute("d") ?? "";
      const tips = [...outline.matchAll(/(-?[\d.]+) (-?[\d.]+)(?=Q|C7)/g)].map(
        ([, x, y]) => [Number(x), Number(y)] as Point,
      );
      expect(tips).toHaveLength(5);
      const lengths = tips.map(([x, y]) => Math.hypot(x, y));
      for (const [i, length] of lengths.entries()) {
        if (i > 0) expect(length).toBeGreaterThan(lengths[i - 1] ?? 0);
      }
    }
    // The outer side of the near foot is to the right, that of the far foot to the left.
    const place = (name: string) =>
      frame.querySelector(`.rs-so-${name} > g`)?.getAttribute("transform") ?? "";
    expect(place("h1")).toMatch(/scale\(\.92\)$/);
    expect(place("h2")).toMatch(/scale\(-\.92 \.92\)$/);
  });

  it("FR-005: a short tail of even width with a blunt end", () => {
    const { frame } = setup();
    const [tail, trunk] = drawn(frame, ".rs-so-body").map((shape) =>
      outlineOf(shape.getAttribute("d") ?? ""),
    );
    const face = outlineOf(frame.querySelector(".rs-so-face > path")?.getAttribute("d") ?? "");
    const xs = (points: Point[] = []) => points.map(([x]) => x);
    const [root, tip] = [Math.min(...xs(tail)), Math.max(...xs(tail))];
    const width = (x: number) => {
      const ys = (tail ?? []).flatMap(([ax, ay], i, all) => {
        const [bx, by] = all[(i + 1) % all.length] ?? [ax, ay];
        const crosses = (ax <= x && bx > x) || (bx <= x && ax > x);
        return crosses ? [ay + ((by - ay) * (x - ax)) / (bx - ax)] : [];
      });
      return Math.max(...ys) - Math.min(...ys);
    };
    const near = width(root + (tip - root) * 0.05);
    expect(near).toBeGreaterThan(5);
    expect(width(root + (tip - root) * 0.5)).toBeGreaterThan(near * 0.75);
    expect(width(root + (tip - root) * 0.9)).toBeGreaterThan(near * 0.5);
    // Less than a third of the head and the trunk, and only what is behind the trunk shows.
    expect(tip - root).toBeLessThan((Math.max(...xs(trunk)) - Math.min(...xs(face))) / 3);
    expect(tip).toBeGreaterThan(Math.max(...xs(trunk)) + 10);
  });

  it("FR-006: the shell is lifted and struck on the stone four times, level, down faster than up", () => {
    const { css, frame } = setup();
    const { lifts, hits, eating, pawsAt, times } = strikes(frame, css);
    expect(lifts).toHaveLength(4);
    const stone = 47.2; // the top of the stone in the artwork
    expect(frame.querySelector(".rs-so-stone")?.getAttribute("d")).toContain(` ${stone}C`);
    for (const [i, hit] of hits.entries()) {
      const [first = 0, last = 0] = [lifts[i]?.[0], lifts[i]?.at(-1)];
      const [up, down] = [pawsAt(last), pawsAt(hit)];
      expect(down.shell[1] - up.shell[1]).toBeGreaterThan(8);
      expect(Math.abs(down.shell[0] - up.shell[0])).toBeLessThan(1.5); // straight down
      expect(Math.abs(down.bottom[1] - stone)).toBeLessThan(1.5); // onto the stone
      expect(down.shell[0]).toBeGreaterThan(47);
      expect(down.shell[0]).toBeLessThan(63);
      expect(Math.abs(up.tilt)).toBeLessThan(2);
      expect(Math.abs(down.tilt)).toBeLessThan(2);
      const before = i === 0 ? 0 : (times.filter((at) => at < first).at(-1) ?? 0);
      expect(hit - last).toBeLessThan(first - before);
    }
    const seconds = appliedMotion(part(frame, "u1"), css)?.seconds ?? Number.NaN;
    const gaps = hits.slice(1).map((hit, i) => (hit - (hits[i] ?? 0)) * seconds);
    for (const gap of gaps) {
      expect(gap).toBeGreaterThan(0.5); // calmer than the two blows a second of the animal
      expect(gap).toBeLessThan(0.9);
    }
    expect(eating).toBeGreaterThan(hits.at(-1) ?? 1);
  });

  it("FR-006: both paws hold the shell all the time", () => {
    const { frame, css } = setup();
    const pawsAt = cracking(frame, css);
    for (let i = 0; i <= 100; i++) {
      const { near, far, shell } = pawsAt(i / 100);
      expect(distance(near, shell), `near paw at ${i}%`).toBeLessThan(7);
      expect(distance(far, shell), `far paw at ${i}%`).toBeLessThan(10);
    }
  });

  it("FR-007: then the shell goes to the mouth, the head bends to it and tugs twice, and it returns", () => {
    const { frame, css } = setup();
    const { eating, pawsAt } = strikes(frame, css);
    expect(distance(pawsAt(eating).shell, [24, 57])).toBeLessThan(6);
    const bends = timeline(css, track(frame, css, "face")).map(({ at, value }) => ({
      at,
      is: read(value, ROTATE, 0),
    }));
    const bent = Math.max(...bends.map((step) => step.is));
    expect(bent).toBeGreaterThan(8);
    const tugs = bends.filter((step, i) => {
      const [a, b] = [bends[i - 1]?.is, bends[i + 1]?.is];
      return a === bent && b === bent && step.is < bent;
    });
    expect(tugs).toHaveLength(2);
    for (const tug of tugs) expect(tug.at).toBeGreaterThan(eating);
    expect(distance(pawsAt(1).shell, pawsAt(0).shell)).toBeLessThan(0.01);
  });

  it("FR-006, FR-013: stone and shell only while a shell is cracked, and the stone does not move by itself", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const tools = [...frame.querySelectorAll(".rs-so-stone,.rs-so-shell")];
      expect(tools.length).toBeGreaterThan(0);
      for (const tool of tools) {
        expect(tool.closest(".rs-so-tool")).not.toBeNull();
      }
      const hiding = /([^{}]*)\{display:none\}/g;
      const hidden = [...css.matchAll(hiding)].some(([, selectors = ""]) =>
        selectors.trim().split(",").includes(`.rs-so-b-${behavior} .rs-so-tool`),
      );
      expect(hidden, behavior).toBe(behavior !== "crack-shell");
      for (let part = frame.querySelector(".rs-so-stone"); part; part = part.parentElement) {
        const name = appliedMotion(part, css)?.name;
        if (behavior === "crack-shell" && name) expect(name).toBe("rs-so-dip");
      }
    }
  });

  it("FR-008: the roll goes once around in one direction, and does not come back the way it went", () => {
    const { frame, css } = setup({ behavior: "roll" });
    const x = (at: number) => valueAt(css, track(frame, css, "muz"), at, SHIFT_X);
    const open = (at: number) => valueAt(css, track(frame, css, "muz"), at, SCALE_X, 1);
    const times = Array.from({ length: 101 }, (_, i) => i / 100);
    const shown = times.filter((at) => open(at) > 0.05);
    const hidden = times.filter((at) => at > 0.5 && open(at) <= 0.05);
    expect(hidden.length).toBeGreaterThan(5);
    const [gone, back] = [Math.min(...hidden), Math.max(...hidden)];
    // It leaves over one side (down, with the head lying) and appears again over the other (up).
    for (const at of shown) {
      if (at < gone) expect(x(at)).toBeLessThanOrEqual(0);
      if (at > back) expect(x(at)).toBeGreaterThanOrEqual(0);
    }
    for (const [moved, pattern] of [
      ["muz", SHIFT_X],
      ["mask", SHIFT_X],
    ] as const) {
      const name = track(frame, css, moved);
      const on = timeline(css, name).map(({ at, value }) => ({ at, is: read(value, pattern, 0) }));
      const turn = on.findIndex((step, i) => step.is > 0 && (on[i - 1]?.is ?? 0) < 0);
      const parts = [on.slice(0, turn), on.slice(turn)];
      for (const part of parts) {
        for (const [i, step] of part.entries()) {
          if (i > 0)
            expect(step.is, `${name} at ${step.at}`).toBeLessThanOrEqual(part[i - 1]?.is ?? 0);
        }
      }
      // The jump to the other side is made while nothing is to be seen.
      const [a = 0, b = 0] = [on[turn - 1]?.at, on[turn]?.at];
      expect(valueAt(css, name, a, SCALE_X, 1)).toBe(0);
      expect(valueAt(css, name, b, SCALE_X, 1)).toBe(0);
    }
  });

  it("FR-008: the ear that crosses the head travels the same way both times", () => {
    const { frame, css } = setup({ behavior: "roll" });
    const steps = timeline(css, track(frame, css, "ear")).map(({ at, value }) => ({
      at,
      x: read(value, SHIFT_X, 0),
      open: read(value, SCALE_X, 1),
    }));
    let crossings = 0;
    for (const [i, step] of steps.entries()) {
      const before = steps[i - 1];
      if (!before) continue;
      if (step.x > before.x) expect(step.open + before.open).toBe(0);
      if (step.x < 0 && before.x > 0) crossings++;
    }
    expect(crossings).toBe(2);
  });

  it("FR-009: the head goes down first, the paws follow and the hind feet last; they come up so too", () => {
    const { frame, css } = setup({ behavior: "roll" });
    const first = (name: string, pattern: RegExp, rest: number, reached: (v: number) => boolean) =>
      Array.from({ length: 101 }, (_, i) => i / 100).find((at) =>
        reached(valueAt(css, track(frame, css, name), at, pattern, rest)),
      ) ?? Number.NaN;
    const head = first("face", ROTATE, 0, (v) => v < -20);
    const paws = first("arms", SHIFT_Y, 0, (v) => v > 3);
    const feet = first("feet", SCALE_Y, 1, (v) => v < 0.6);
    expect(paws).toBeGreaterThan(head);
    expect(feet).toBeGreaterThan(paws);
    const last = (name: string, pattern: RegExp, rest: number) =>
      Array.from({ length: 101 }, (_, i) => 1 - i / 100).find(
        (at) => valueAt(css, track(frame, css, name), at, pattern, rest) <= 0.05,
      ) ?? Number.NaN;
    expect(last("arms", SCALE, 1)).toBeGreaterThan(last("muz", SCALE_X, 1));
    expect(last("feet", SCALE_Y, 1)).toBeGreaterThan(last("muz", SCALE_X, 1));
  });

  it("FR-009: with the back up neither belly nor paws are on the side of the viewer, and the feet point down", () => {
    const { frame, css } = setup({ behavior: "roll" });
    for (const at of [0.52, 0.58, 0.64]) {
      expect(valueAt(css, track(frame, css, "arms"), at, SCALE, 1)).toBeLessThanOrEqual(0.05);
      expect(valueAt(css, track(frame, css, "feet"), at, SCALE_Y, 1)).toBeLessThan(-0.2);
      // What is left of the belly is far below the waterline (y 66).
      expect(57.5 + valueAt(css, track(frame, css, "bel"), at, SHIFT_Y)).toBeGreaterThan(74);
    }
    // For almost half of the cycle it lies on its back, the paws on the chest.
    const still = Array.from({ length: 100 }, (_, i) => i / 100).filter(
      (at) =>
        valueAt(css, track(frame, css, "arms"), at, SCALE, 1) === 1 &&
        valueAt(css, track(frame, css, "arms"), at, SHIFT_Y) === 0,
    );
    expect(still.length).toBeGreaterThan(42);
  });

  it("FR-010: each hind foot pushes toward the tail in the water, the outer toe deepest, and returns folded in the air", () => {
    const { frame, css } = setup({ behavior: "back-paddle" });
    const WATER = 66;
    expect(frame.querySelector(".rs-so-top")?.getAttribute("d")).toMatch(/^M7 66/);
    const [near, far] = ["h1", "h2"].map((name) => appliedMotion(part(frame, name), css));
    expect(Math.abs((near?.delay ?? 0) - (far?.delay ?? 0))).toBeCloseTo((near?.seconds ?? 0) / 2);
    for (const name of ["h1", "h2"]) {
      const kick = track(frame, css, name);
      const ankle = pivot(frame, css, name);
      const place = part(frame, name).firstElementChild as Element;
      // A static rule rolls the far foot over in this behavior; the near one keeps its attribute.
      const at0 = resting(place, css, "transform") || (place.getAttribute("transform") ?? "");
      const [dx, dy] = (/translate\(([^)]*)\)/.exec(at0)?.[1] ?? "").split(/[ ,]+/);
      expect([Number.parseFloat(dx ?? ""), Number.parseFloat(dy ?? "")]).toEqual(ankle);
      const size = /scale\((-?[\d.]+)(?: (-?[\d.]+))?\)/.exec(at0) ?? [];
      const outline = part(frame, name).querySelector(".rs-so-foot")?.getAttribute("d") ?? "";
      const toes = [...outline.matchAll(/(-?[\d.]+) (-?[\d.]+)(?=Q|C7)/g)].map(([, x, y]) =>
        turned(
          [Number(x) * Number(size[1]), Number(y) * Number(size[2] ?? size[1])],
          [0, 0],
          read(at0, ROTATE, 0),
        ),
      );
      expect(toes).toHaveLength(5);
      const pose = (at: number) => {
        const get = (pattern: RegExp, rest = 0) => valueAt(css, kick, at, pattern, rest);
        const wide = get(SCALE_X, 1);
        const tips = toes.map(([x, y]): Point => {
          const [tx, ty] = turned([x * wide, y], [0, 0], get(ROTATE));
          return [
            ankle[0] + tx + get(/translate\((-?[\d.]+)/),
            ankle[1] + ty + get(/translate\([^,]*,(-?[\d.]+)/),
          ];
        });
        return { at, wide, tips, outer: tips[4] ?? ([Number.NaN, Number.NaN] as Point) };
      };
      const poses = Array.from({ length: 101 }, (_, i) => pose(i / 100));
      const wet = poses.filter(({ outer }) => outer[1] > WATER);
      // In the water for a good part of the stroke, without a break, spread but for the way out.
      expect(wet.length, name).toBeGreaterThan(35);
      expect(Math.round(((wet.at(-1)?.at ?? 0) - (wet[0]?.at ?? 0)) * 100)).toBe(wet.length - 1);
      expect(Math.max(...wet.map(({ tips }) => tips.filter(([, y]) => y > WATER).length))).toBe(4);
      for (const { tips, outer } of wet) {
        expect(outer[1]).toBe(Math.max(...tips.map(([, y]) => y)));
      }
      const deepest = wet.reduce((a, b) => (b.outer[1] > a.outer[1] ? b : a));
      expect(deepest.outer[1]).toBeGreaterThan(WATER + 6);
      const push = wet.filter(({ at, wide }) => at >= deepest.at && wide === 1);
      expect(push.length).toBeGreaterThan(25);
      for (const [i, step] of push.entries()) {
        if (i > 0) expect(step.outer[0]).toBeGreaterThan(push[i - 1]?.outer[0] ?? 0);
      }
      expect((push.at(-1)?.outer[0] ?? 0) - deepest.outer[0]).toBeGreaterThan(6);
      // Back again above the water, narrowed, toward the head.
      const back = poses.filter(({ at }) => at >= 0.66 && at <= 0.9);
      for (const [i, { tips, wide, outer }] of back.entries()) {
        expect(wide).toBeLessThan(0.75);
        for (const [, y] of tips) expect(y).toBeLessThan(WATER);
        if (i > 0) expect(outer[0]).toBeLessThan(back[i - 1]?.outer[0] ?? 0);
      }
    }
  });

  it("FR-010: the forepaws rest, and the ripples drift toward the feet", () => {
    const { frame, css } = setup({ behavior: "back-paddle" });
    for (const name of ["u1", "e1", "w1", "u2", "e2", "arms", "paw"]) {
      for (const still of frame.querySelectorAll(`.rs-so-${name}`)) {
        expect(appliedMotion(still, css), name).toBeUndefined();
      }
    }
    // It swims head first, to the left, so the ripples go to the right.
    const [start, end] = timeline(css, track(frame, css, "rip")).map((step) =>
      Number(/dashoffset:([\d.]+)/.exec(step.value)?.[1]),
    );
    const dash = /stroke-dasharray:([\d.]+) ([\d.]+)/.exec(css) ?? [];
    expect(start).toBeGreaterThan(end ?? Number.NaN);
    expect(((start ?? 0) - (end ?? 0)) % (Number(dash[1]) + Number(dash[2]))).toBe(0);
  });

  it("FR-006 to FR-010: every moving part has its own keyframes, over the whole cycle and in step", () => {
    const whole = (cycle: number, names: Record<string, string>) =>
      Object.fromEntries(
        Object.entries(names).map(([moved, name]) => [
          moved,
          { name: `rs-so-${name}`, seconds: cycle, delay: 0 },
        ]),
      );
    const joints = { u1: "u1", e1: "e1", w1: "w1", u2: "u2", e2: "e2" };
    const expected = {
      "crack-shell": whole(4.4, {
        ...joints,
        face: "bite",
        otter: "dip",
        eye: "blink",
        rip: "sway",
      }),
      roll: whole(5, {
        mask: "mask",
        muz: "muz",
        ears: "ears",
        ear: "ear",
        face: "lay",
        bel: "bel",
        arms: "arms",
        feet: "feet",
        otter: "heave",
        eye: "blink",
        rip: "sway",
      }),
      "back-paddle": {
        ...whole(3.2, { eye: "blink", rip: "drift" }),
        h1: { name: "rs-so-kick", seconds: 1.6, delay: 0 },
        h2: { name: "rs-so-kick", seconds: 1.6, delay: -0.8 },
        otter: { name: "rs-so-surge", seconds: 0.8, delay: -0.56 },
      },
    };
    for (const behavior of BEHAVIORS) {
      const { frame, svg, css } = setup({ behavior });
      const found: Record<string, unknown> = {};
      for (const element of svg?.querySelectorAll('[class^="rs-so"]') ?? []) {
        const motion = appliedMotion(element, css);
        const name = [...element.classList].at(-1)?.replace("rs-so-", "") ?? "";
        if (!motion) continue;
        found[name] = motion;
        // The edges drawn under a part move with it.
        for (const copy of frame.querySelectorAll(`.rs-so-${name}`)) {
          expect(appliedMotion(copy, css), `${behavior}: ${name}`).toEqual(motion);
        }
      }
      expect(found, behavior).toEqual(expected[behavior]);
    }
  });

  it("SC-002: every motion ends where it begins", () => {
    const { css } = setup();
    const names = [...css.matchAll(/@keyframes ([\w-]+)/g)].map(([, name = ""]) => name);
    expect(names.length).toBeGreaterThan(15);
    for (const name of names) {
      const steps = timeline(css, name);
      expect([steps[0]?.at, steps.at(-1)?.at], name).toEqual([0, 1]);
      if (name === "rs-so-drift") continue; // moves on by whole dashes (FR-010)
      expect(steps.at(-1)?.value, name).toBe(steps[0]?.value);
    }
  });

  it("Edge Cases: at rest the shell is raised over the stone, or both paws lie on the chest", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      const angle = (joint: Joint) =>
        read(resting(part(frame, joint), css, "transform"), ROTATE, 0);
      const rest = pawsWith(frame, css, angle);
      if (behavior === "crack-shell") {
        for (const joint of JOINTS) {
          expect(angle(joint), joint).toBe(valueAt(css, track(frame, css, joint), 0.07, ROTATE));
        }
        expect(rest.bottom[1]).toBeLessThan(47.2 - 8);
      } else {
        // The top of the chest is at y 50.4; the paws have a radius of 4.1.
        for (const paw of [rest.near, rest.far]) {
          expect(paw[0], behavior).toBeGreaterThan(40);
          expect(paw[0], behavior).toBeLessThan(56);
          expect(Math.abs(paw[1] - 50.4), behavior).toBeLessThan(3);
        }
        expect(distance(rest.near, rest.far), behavior).toBeLessThan(8);
      }
    }
  });

  it("every part that turns or is scaled has a pivot of its own", () => {
    for (const behavior of BEHAVIORS) {
      const { svg, css } = setup({ behavior });
      for (const part of svg?.querySelectorAll('[class^="rs-so"]') ?? []) {
        const motion = appliedMotion(part, css);
        if (!motion || !/rotate|scale/.test(keyframes(css, motion.name))) continue;
        const own = [...part.classList].some((name) =>
          new RegExp(`\\.${name}(,[^{]*)?\\{transform-origin`).test(css),
        );
        expect(own, `${behavior}: ${part.getAttribute("class")}`).toBe(true);
      }
    }
  });

  it("FR-011: mono is one silhouette with the face cut out, and hides what is under water", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("body"), token("dark")];
    expect(ink).not.toBe(paper);
    for (const name of ["head", "far", "foot", "stone", "shell", "water", "deep", "light"]) {
      expect(token(name), name).toBe(ink);
    }
    for (const name of ["line", "edge", "foam", "rim"]) expect(token(name), name).toBe(paper);
  });

  it("FR-012: the head is paler than the body in every morph, palest in the white-headed one", () => {
    const token = (morph: (typeof MORPHS)[number], name: string) =>
      lightness(setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`));
    for (const morph of MORPHS) {
      expect(token(morph, "head")).toBeGreaterThan(token(morph, "body"));
      expect(token(morph, "foot")).toBeLessThan(token(morph, "body"));
    }
    expect(token("white-headed", "head")).toBeGreaterThan(token("normal", "head"));
    expect(token("dark", "head")).toBeLessThan(token("normal", "head"));
    expect(token("dark", "body")).toBeLessThan(token("normal", "body"));
  });
});
