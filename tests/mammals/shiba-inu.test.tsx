import { describe, expect, it } from "vitest";
import { SHIBA_INU_INFO, ShibaInuSpinner } from "../../src/mammals/shiba-inu";
import { describeSpinnerContract } from "../contract";
import {
  appliedMotion,
  expectStrictlyDecreasing,
  keyframes,
  lightness,
  spinnerSetup,
} from "../helpers";

// The requirements in specs/038-shiba-inu/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(ShibaInuSpinner);
const MORPHS = ["red", "black-tan", "sesame", "white"] as const;

type Point = [number, number];
type Track = { at: number; is: number }[];

/** One number of every keyframe, in order of time (0 to 1). Keyframes without it are left out. */
function track(css: string, name: string, pattern: RegExp, rest = Number.NaN): Track {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({
        at: Number.parseFloat(time) / 100,
        is: Number(pattern.exec(value)?.[1] ?? rest),
      })),
    )
    .filter(({ is }) => !Number.isNaN(is))
    .sort((a, b) => a.at - b.at);
}

const TURN = /rotate\((-?[\d.]+)(?:deg)?\)/;
const X = /translate\((-?[\d.]+)(?:px)?,/;
const Y = /translate\(-?[\d.]+(?:px)?,(-?[\d.]+)(?:px)?\)/;
const SHIFT = /translateY\((-?[\d.]+)(?:px)?\)/;

const linear = (x: number) => x;
/** `ease-in-out`: cubic-bezier(.42, 0, .58, 1). */
function easeInOut(x: number): number {
  let [low, high] = [0, 1];
  for (let i = 0; i < 40; i++) {
    const t = (low + high) / 2;
    const at = 3 * t * (1 - t) ** 2 * 0.42 + 3 * t * t * (1 - t) * 0.58 + t ** 3;
    if (at < x) low = t;
    else high = t;
  }
  return 3 * low * low * (1 - low) + low ** 3;
}

/** The value of a track at a time, as the browser eases between two keyframes. */
function valueAt(steps: Track, time: number, ease = linear): number {
  const next = steps.findIndex((step) => step.at >= time);
  const [a, b] = [steps[Math.max(next - 1, 0)], steps[next]];
  if (!a || !b) throw new Error(`no keyframe at ${time}`);
  return a.at === b.at ? b.is : a.is + (b.is - a.is) * ease((time - a.at) / (b.at - a.at));
}

/** How the browser eases a motion, from the rules that use its keyframes. */
function easing(css: string, name: string): (x: number) => number {
  const used = [
    ...css.matchAll(new RegExp(`animation:${name} calc\\([^;}]*\\) ([\\w-]+) infinite`, "g")),
  ];
  const curves = new Set(used.map((rule) => rule[1]));
  expect(curves.size, `easings of ${name}`).toBe(1);
  if (curves.has("linear")) return linear;
  expect([...curves], `easing of ${name}`).toEqual(["ease-in-out"]);
  return easeInOut;
}

/** The motion of a part. Its copies (near and far, the rim, the hem) have to move as one. */
function motionOf(frame: HTMLElement, css: string, selector: string) {
  const [first, ...copies] = [...frame.querySelectorAll(selector)].map((part) =>
    appliedMotion(part, css),
  );
  if (!first) throw new Error(`${selector} does not move`);
  for (const copy of copies) expect(copy, selector).toEqual(first);
  return first;
}

/** Every rule with a `transform` outside keyframes: its selector and the transform. */
const stills = (css: string) =>
  [
    ...css
      .replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "")
      .matchAll(/([^{}]+)\{([^{}]*)\}/g),
  ].flatMap(([, selector = "", body = ""]) => {
    const transform = /(?:^|;)(?:transform|rotate|scale|translate):([^;]*)/.exec(body)?.[1];
    return transform === undefined ? [] : [{ selector: selector.trim(), transform }];
  });

/** The angle at which a part stands when nothing moves. */
function stillTurn(css: string, selector: string): number {
  const found = stills(css).find((still) => still.selector === selector);
  return Number(TURN.exec(found?.transform ?? "")?.[1]);
}

/** A point turned around another, clockwise on the screen. */
function turned([x, y]: Point, [cx, cy]: Point, degrees: number): Point {
  const [dx, dy, a] = [x - cx, y - cy, (degrees * Math.PI) / 180];
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
}

const origin = (css: string, part: string): Point => {
  const found = new RegExp(`\\.rs-si-${part}\\{[^}]*transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(
    css,
  );
  if (!found) throw new Error(`no origin of ${part}`);
  return [Number(found[1]), Number(found[2])];
};

const placed = (element: Element | null | undefined): Point => {
  const found = /^translate\((-?[\d.]+) (-?[\d.]+)\)/.exec(
    element?.getAttribute("transform") ?? "",
  );
  if (!found) throw new Error("an element without a place");
  return [Number(found[1]), Number(found[2])];
};

/** The artwork without the rim and the hem that are drawn under it. */
const drawn = (frame: HTMLElement, selector: string) =>
  [...frame.querySelectorAll(selector)].filter((part) => !part.closest(".rs-si-edge,.rs-si-hem"));

/** The four legs. `foot` and `hip` are where they stand and hang when nothing moves. */
function legs(frame: HTMLElement) {
  return drawn(frame, ".rs-si-fo,.rs-si-ho").map((leg) => ({
    leg,
    fore: leg.matches(".rs-si-fo"),
    far: leg.closest(".rs-si-far") !== null,
    foot: placed(leg.parentElement),
    lower: -placed(leg.querySelector(".rs-si-fl > g,.rs-si-hl > g"))[1],
  }));
}

/** The middle joint of a leg, and the direction of its upper part, from what turns it. */
function chain(foot: Point, lower: number, turn: number, bend: number) {
  const middle = turned([foot[0], foot[1] - lower], foot, turn);
  /** A point of the upper part, `length` above the middle joint. */
  const end = (length: number) => turned([middle[0], middle[1] - length], middle, turn + bend);
  return { middle, end };
}

const GROUND = 92;
/** The lengths of the upper parts, from the joint to the point that stays under the trunk. */
const UPPER = { fore: 10.6, hind: 11.6 };
const TIMES = Array.from({ length: 101 }, (_, i) => i / 100);

describe("Shiba Inu", () => {
  describeSpinnerContract(ShibaInuSpinner, SHIBA_INU_INFO, {
    spec: "038-shiba-inu",
    scientificName: "Canis familiaris",
    behaviors: { "play-bow": 3, "shake-off": 3.6, "sniff-trail": 2.6 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "light",
  });

  it("FR-001 to FR-003: two ears, one eye, one nose, one tail, four legs with four toes each", () => {
    const { frame } = setup();
    for (const [part, count] of [
      [".rs-si-ear", 2],
      [".rs-si-ey", 1],
      [".rs-si-no", 1],
      [".rs-si-tl", 1],
      [".rs-si-fo", 2],
      [".rs-si-ho", 2],
    ] as const) {
      expect(drawn(frame, part), part).toHaveLength(count);
    }
    for (const { leg, foot } of legs(frame)) {
      const toes = [...leg.children].at(-1);
      expect(toes?.getAttribute("d")?.match(/M/g)).toHaveLength(3);
      expect(foot[1] + 5).toBeGreaterThanOrEqual(GROUND - 1);
    }
  });

  it("FR-001, FR-008: every part of the body is there, and nothing else: no tongue, no teeth", () => {
    const { frame, css } = setup();
    const count = (shapes: Element[]) => {
      const counted: Record<string, number> = {};
      for (const shape of shapes) {
        const name = shape.getAttribute("class") ?? "";
        counted[name] = (counted[name] ?? 0) + 1;
      }
      return counted;
    };
    const SHAPES = "path,ellipse,circle,line,polygon,polyline,rect,use";
    const dog = {
      "rs-si-f": 3, // neck, skull, near ear
      "rs-si-f rs-si-coat": 1,
      "rs-si-f rs-si-ear rs-si-e2": 1, // the far ear
      "rs-si-f rs-si-lg": 8, // the four paws and lower legs
      "rs-si-f rs-si-fu": 2,
      "rs-si-f rs-si-th": 2,
      "rs-si-tl": 1,
      "rs-si-lt": 2, // underside of the trunk, inside of the curl
      "rs-si-lt rs-si-ck": 2, // chest, cheek
      "rs-si-tn": 1, // the spot above the eye
      "rs-si-er": 1, // the inside of the near ear
      "rs-si-ey": 1,
      "rs-si-no": 1,
      "rs-si-ln rs-si-mo": 1,
      "rs-si-ln": 6, // the toes, the contour of the thighs
      "rs-si-tip": 5, // tail, neck, head, thighs
      "rs-si-tip rs-si-coat": 1,
    };
    expect(count(drawn(frame, SHAPES))).toEqual({
      ...dog,
      "rs-si-gr": 1,
      "rs-si-gr rs-si-g2": 1,
      "rs-si-dr": 8,
    });
    const under = [...frame.querySelectorAll(".rs-si-edge *")].filter(
      (shape) => shape.matches(SHAPES) && !shape.closest(".rs-si-hem"),
    );
    expect(count(under), "the rim").toEqual(dog);
    expect(frame.querySelectorAll(".rs-si-hem .rs-si-f")).toHaveLength(2 * 6); // of the near legs
    // Nothing is turned or flipped at rest, except what is known here: the paths can be read as drawn
    expect(drawn(frame, ".rs-si-trunk[transform],.rs-si-trunk [transform]")).toEqual([]);
    expect(stills(css).map((still) => still.selector)).toEqual([
      ".rs-si-far .rs-si-th,.rs-si-hem .rs-si-th",
      ".rs-si-b-sniff-trail .rs-si-e2",
      ".rs-si-fl",
      ".rs-si-fu",
      ".rs-si-hl",
      ".rs-si-hu",
      ".rs-si-b-sniff-trail .rs-si-trunk",
      ".rs-si-b-sniff-trail .rs-si-neck",
      ".rs-si-b-sniff-trail .rs-si-dog",
      ".rs-si-b-sniff-trail .rs-si-head",
    ]);
  });

  it("FR-001: without motion the legs reach the shoulder and the hip", () => {
    const { frame, css } = setup({ behavior: "shake-off" });
    const near = legs(frame).find((leg) => !leg.fore && !leg.far);
    const hip = origin(css, "trunk");
    for (const { fore, foot, lower } of legs(frame)) {
      const [low, high] = fore ? [".rs-si-fl", ".rs-si-fu"] : [".rs-si-hl", ".rs-si-hu"];
      const pose = chain(foot, lower, stillTurn(css, low), stillTurn(css, high));
      // The far hind leg hangs as far from the near one as its paw stands from it
      const joint: Point = fore
        ? chain(
            foot,
            lower,
            valueAt(track(css, "rs-si-fore", TURN), 0),
            valueAt(track(css, "rs-si-arm", TURN), 0),
          ).end(UPPER.fore)
        : [hip[0] + foot[0] - (near?.foot[0] ?? 0), hip[1] + foot[1] - (near?.foot[1] ?? 0)];
      const [ex, ey] = pose.end(fore ? UPPER.fore : UPPER.hind);
      expect(Math.hypot(ex - joint[0], ey - joint[1]), `${low}`).toBeLessThan(0.5);
    }
  });

  it("SC-002: every motion ends in the pose it begins in", () => {
    const { css } = setup();
    const names = [...css.matchAll(/@keyframes ([\w-]+)/g)].map((found) => found[1] ?? "");
    expect(names.length).toBeGreaterThan(10);
    for (const name of names) {
      // The dashes of the ground begin again after one repeat of their pattern: see FR-007
      if (name === "rs-si-ground") continue;
      const poses = [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)];
      const at = (time: string) =>
        poses.filter(([, times = ""]) => times.split(",").includes(time)).map((pose) => pose[2]);
      expect(at("0%"), name).toHaveLength(1);
      expect(at("100%"), name).toEqual(at("0%"));
    }
  });

  it("FR-002: the ears stand up, and the tail curls over the back", () => {
    const { frame } = setup();
    const numbers = (part?: Element | null) =>
      (part?.getAttribute("d")?.match(/-?[\d.]+/g) ?? []).map(Number);
    const ys = (part?: Element | null) => numbers(part).filter((_, i) => i % 2 === 1);
    const skull = drawn(frame, ".rs-si-head .rs-si-f").find((part) => !part.closest(".rs-si-ear"));
    const ears = drawn(frame, ".rs-si-ear").map((ear) => ear.querySelector("path") ?? ear);
    for (const ear of ears) {
      expect(Math.min(...ys(ear))).toBeLessThan(Math.min(...ys(skull)) - 5);
    }
    const tail = numbers(drawn(frame, ".rs-si-tl")[0]);
    const xs = tail.filter((_, i) => i % 2 === 0);
    const [root = 0, tip = 0] = [xs[0], xs.at(-1)];
    const heights = tail.filter((_, i) => i % 2 === 1);
    // Up from the root, forward, and back in: the tip lies inside the curl
    expect(Math.max(...xs)).toBeGreaterThan(root + 12);
    expect(tip).toBeLessThan(Math.max(...xs) - 5);
    expect(tip).toBeGreaterThan(Math.min(...xs) + 5);
    expect(heights.at(-1)).toBeGreaterThan(Math.min(...heights) + 5);
    expect(heights.at(-1)).toBeLessThan((heights[0] ?? 0) - 5);
  });

  it("FR-004: in the bow the front goes down while the hindquarters stay, and it is held", () => {
    const { frame, css } = setup();
    const motion = motionOf(frame, css, ".rs-si-trunk");
    expect(motion).toEqual({ name: "rs-si-bow", seconds: 3, delay: 0 });
    // The neck and the tail keep the time of the trunk
    for (const [part, name] of [
      [".rs-si-neck", "rs-si-nape"],
      [".rs-si-tail", "rs-si-sway"],
    ] as const) {
      expect(motionOf(frame, css, part)).toEqual({ ...motion, name });
    }
    const trunk = track(css, motion.name, TURN);
    const at = (time: number) => valueAt(trunk, time, easing(css, motion.name));
    expect(at(0)).toBe(0);
    expect(at(1)).toBe(0);
    const low = TIMES.filter((time) => at(time) >= 28);
    expect((Math.max(...low) - Math.min(...low)) * motion.seconds).toBeGreaterThan(1);
    expect(low).toHaveLength(Math.round((Math.max(...low) - Math.min(...low)) * 100) + 1);
    // It turns about the hips, and the hind legs do not move at all
    for (const part of drawn(frame, ".rs-si-ho,.rs-si-ho *")) {
      expect(appliedMotion(part, css)).toBeUndefined();
    }
    const [hind] = legs(frame).filter((leg) => !leg.fore && !leg.far);
    const hip = origin(css, "trunk");
    expect(hip[1]).toBeLessThan((hind?.foot[1] ?? 0) - 20);
    // The head stays up: the neck gives back most of the slope
    const neck = track(css, "rs-si-nape", TURN);
    for (const time of TIMES) {
      expect(
        Math.abs(at(time) + valueAt(neck, time, easing(css, "rs-si-nape"))),
        `at ${time}`,
      ).toBeLessThan(15);
    }
  });

  it("FR-004: the elbows come down to the ground, and straighten again before the dog stands", () => {
    const { frame, css } = setup();
    // The trunk and the three parts of the legs run in the same time
    for (const [part, name] of [
      [".rs-si-trunk", "rs-si-bow"],
      [".rs-si-fo", "rs-si-step"],
      [".rs-si-fl", "rs-si-fore"],
      [".rs-si-fu", "rs-si-arm"],
    ] as const) {
      expect(motionOf(frame, css, part)).toEqual({ name, seconds: 3, delay: 0 });
      expect(easing(css, name)).toBe(part === ".rs-si-trunk" ? easeInOut : linear);
    }
    const [turn, bend, x, y] = [
      track(css, "rs-si-fore", TURN),
      track(css, "rs-si-arm", TURN),
      track(css, "rs-si-step", X),
      track(css, "rs-si-step", Y),
    ];
    const hip = origin(css, "trunk");
    const trunk = track(css, "rs-si-bow", TURN);
    for (const { foot, lower } of legs(frame).filter((leg) => leg.fore)) {
      const pose = (time: number) =>
        chain(
          [foot[0] + valueAt(x, time), foot[1] + valueAt(y, time)],
          lower,
          valueAt(turn, time),
          valueAt(bend, time),
        );
      const elbow = (time: number) => pose(time).middle[1] + 3.2;
      expect(elbow(0)).toBeLessThan(GROUND - 12);
      for (const time of TIMES.filter((t) => t >= 0.31 && t <= 0.62)) {
        expect(elbow(time), `elbow at ${time}`).toBeGreaterThan(GROUND - 2);
        expect(elbow(time), `elbow at ${time}`).toBeLessThan(GROUND + 0.5);
      }
      // The upper arm stays in the shoulder, which goes with the trunk (its end is 5 wide and has no edge)
      const shoulder = pose(0).end(UPPER.fore);
      for (const time of TIMES) {
        const [sx, sy] = turned(shoulder, hip, valueAt(trunk, time, easing(css, "rs-si-bow")));
        const [ex, ey] = pose(time).end(UPPER.fore);
        expect(Math.hypot(ex - sx, ey - sy), `shoulder at ${time}`).toBeLessThan(4);
      }
    }
  });

  it("FR-005: the forepaws hop, and never slide along the ground", () => {
    const { frame, css } = setup();
    const [x, y] = [track(css, "rs-si-step", X), track(css, "rs-si-step", Y)];
    let hops = 0;
    for (const [i, time] of TIMES.entries()) {
      const before = TIMES[i - 1];
      if (before === undefined) continue;
      if (Math.abs(valueAt(x, time) - valueAt(x, before)) < 0.01) continue;
      hops++;
      expect(Math.min(valueAt(y, time), valueAt(y, before)), `at ${time}`).toBeLessThan(-0.3);
    }
    expect(hops).toBeGreaterThan(5);
    const paw = motionOf(frame, css, ".rs-si-fo");
    expect(paw).toEqual({ name: "rs-si-step", seconds: 3, delay: 0 });
    expect(motionOf(frame, css, ".rs-si-trunk")).toEqual({ ...paw, name: "rs-si-bow" });
    // The trunk is still going down when they land, and they are off again only after it has come up
    const trunk = track(css, "rs-si-bow", TURN);
    const moved = x.filter((step) => step.is === Math.max(...x.map((s) => s.is)));
    expect(valueAt(trunk, moved[0]?.at ?? 0, easing(css, "rs-si-bow"))).toBeLessThan(28);
    expect(valueAt(trunk, moved.at(-1)?.at ?? 0, easing(css, "rs-si-bow"))).toBeLessThan(5);
  });

  it("FR-006: the shake starts at the head, runs to the tail, and ends in the same order", () => {
    const { frame, css } = setup({ behavior: "shake-off" });
    const spans = [".rs-si-head", ".rs-si-ear", ".rs-si-coat", ".rs-si-tail"].map((part) => {
      const motion = motionOf(frame, css, part);
      expect(motion.seconds, part).toBe(3.6);
      const steps = track(css, motion.name, part === ".rs-si-coat" ? SHIFT : TURN);
      const turns = steps.filter((step) => step.is !== 0);
      // From side to side, slowly enough not to flicker
      for (const [i, step] of turns.entries()) {
        const next = turns[i + 1];
        if (!next) continue;
        expect(Math.sign(next.is)).toBe(-Math.sign(step.is));
        expect((next.at - step.at) * motion.seconds).toBeGreaterThan(0.19);
      }
      expect(turns.length).toBeGreaterThanOrEqual(6);
      const late = motion.delay ? motion.seconds + motion.delay : 0;
      const still = steps
        .filter((step) => step.is === 0)
        .map((step) => step.at * motion.seconds + late);
      return { from: still[1] ?? Number.NaN, to: still[2] ?? Number.NaN };
    });
    for (const [i, span] of spans.entries()) {
      const before = spans[i - 1];
      if (before) {
        expect(span.from).toBeGreaterThan(before.from);
        expect(span.to).toBeGreaterThan(before.to);
      }
      // All of it within one cycle, with a rest at the end
      expect(span.to).toBeLessThan(3.3);
    }
    // The face shifts with the head, and the eye stays narrow until the head is still again
    const [head] = spans;
    const face = motionOf(frame, css, ".rs-si-face");
    expect(face).toEqual({ name: "rs-si-skin", seconds: 3.6, delay: 0 });
    expect((track(css, face.name, SHIFT)[1]?.at ?? 0) * face.seconds).toBeCloseTo(head?.from ?? 0);
    const eye = motionOf(frame, css, ".rs-si-ey");
    expect(eye).toEqual({ name: "rs-si-squint", seconds: 3.6, delay: 0 });
    const narrow = track(css, eye.name, /scaleY\(([\d.]+)\)/).filter((step) => step.is < 0.5);
    expect((narrow[0]?.at ?? 1) * eye.seconds).toBeLessThan((head?.from ?? 0) + 0.3);
    expect((narrow.at(-1)?.at ?? 0) * eye.seconds).toBeGreaterThan((head?.to ?? 0) - 0.3);
    // The paws stay planted
    for (const part of drawn(frame, ".rs-si-fo,.rs-si-fo *,.rs-si-ho,.rs-si-ho *,.rs-si-trunk")) {
      if (part.closest(".rs-si-trunk") && !part.matches(".rs-si-trunk")) continue;
      expect(appliedMotion(part, css)).toBeUndefined();
    }
  });

  it("FR-006: the drops leave in arcs, fade inside the frame, and are there only in the shake", () => {
    const { frame, css } = setup({ behavior: "shake-off" });
    const [x, y] = [track(css, "rs-si-fly", X), track(css, "rs-si-fly", Y)];
    const seen = track(css, "rs-si-fly", /opacity:([\d.]+)/);
    expect(css).toMatch(/\.rs-si-dr\{[^}]*opacity:0\}/);
    const top = Math.min(...y.map((step) => step.is));
    expect(top).toBeLessThan(-8);
    const drops = drawn(frame, ".rs-si-dr");
    expect(drops.length).toBeGreaterThanOrEqual(6);
    for (const drop of drops) {
      const [left, start] = placed(drop.parentElement);
      const way = drop.parentElement?.getAttribute("transform")?.includes("scale(-1") ? -1 : 1;
      const r = Number(drop.getAttribute("r"));
      for (const time of TIMES.filter((t) => valueAt(seen, t) > 0)) {
        const [px, py] = [left + way * valueAt(x, time), start + valueAt(y, time)];
        expect(Math.min(px, py) - r).toBeGreaterThan(0);
        expect(Math.max(px, py) + r).toBeLessThan(100);
      }
    }
    // It comes back to its place only while it cannot be seen
    const flight = x.filter((step) => step.is > 0);
    expect(valueAt(seen, flight.at(-1)?.at ?? 0)).toBe(0);
    for (const behavior of ["play-bow", "sniff-trail"] as const) {
      const other = setup({ behavior });
      const drop = drawn(other.frame, ".rs-si-dr")[0] as Element;
      expect(appliedMotion(drop, other.css)).toBeUndefined();
    }
  });

  it("FR-006: the drops leave the head first, then the neck, the chest, the back and the rump", () => {
    const { frame, css } = setup({ behavior: "shake-off" });
    const bursts = new Map<number, number[]>();
    for (const drop of drawn(frame, ".rs-si-dr")) {
      const motion = appliedMotion(drop, css);
      expect(motion).toMatchObject({ name: "rs-si-fly", seconds: 3.6 });
      const { seconds = 0, delay = 0 } = motion ?? {};
      const late = delay ? seconds + delay : 0;
      bursts.set(late, [...(bursts.get(late) ?? []), placed(drop.parentElement)[0]]);
    }
    // Later is further back
    const order = [...bursts].sort(([a], [b]) => a - b);
    expect(order).toHaveLength(5);
    expectStrictlyDecreasing(order.map(([, xs]) => xs.reduce((sum, x) => sum + x, 0) / xs.length));
    // The first leave when the head has begun to shake, the last before the tail has ended
    const seen = track(css, "rs-si-fly", /opacity:([\d.]+)/);
    const leaves = (seen[seen.findIndex((step) => step.is > 0) - 1]?.at ?? 0) * 3.6;
    const swing = (part: string) => {
      const { name, seconds, delay } = motionOf(frame, css, part);
      const turns = track(css, name, TURN).filter((step) => step.is !== 0);
      const late = delay ? seconds + delay : 0;
      return [turns[0], turns.at(-1)].map((step) => (step?.at ?? Number.NaN) * seconds + late);
    };
    expect(order[0]?.[0]).toBe(0);
    expect(leaves).toBeGreaterThan((swing(".rs-si-head")[0] ?? 0) - 0.1);
    expect((order.at(-1)?.[0] ?? 0) + leaves).toBeLessThan(swing(".rs-si-tail")[1] ?? 0);
  });

  it("FR-007: in the walk a paw on the ground moves exactly with the footprints", () => {
    const { frame, css } = setup({ behavior: "sniff-trail" });
    const [x, y] = [track(css, "rs-si-walk", X), track(css, "rs-si-walk", Y)];
    const lifted = x[1]; // the end of the stance
    if (!lifted) throw new Error("no stance");
    const paw = motionOf(frame, css, ".rs-si-hem .rs-si-fo");
    expect(paw.name).toBe("rs-si-walk");
    expect(easing(css, paw.name)).toBe(linear);
    // To the right is ahead, so both speeds are negative
    const speed = (lifted.is - (x[0]?.is ?? 0)) / (lifted.at * paw.seconds);
    const [row, second] = drawn(frame, ".rs-si-gr").map((prints) => {
      // Drawn from left to right: a growing offset moves the dashes to the left
      const [, from, to] = /^M([\d.]+) [\d.]+H([\d.]+)$/.exec(prints.getAttribute("d") ?? "") ?? [];
      expect(Number(from)).toBeLessThan(Number(to));
      const motion = appliedMotion(prints, css);
      expect(motion?.name).toBe("rs-si-ground");
      return motion;
    });
    const offsets = track(css, "rs-si-ground", /stroke-dashoffset:(-?[\d.]+)/);
    expect(offsets.map((step) => step.at)).toEqual([0, 1]);
    expect(easing(css, "rs-si-ground")).toBe(linear);
    const way = (offsets[1]?.is ?? 0) - (offsets[0]?.is ?? 0);
    expect(-way / (row?.seconds ?? 0)).toBeCloseTo(speed, 1);
    // The two rows of prints alternate
    expect(row?.delay).toBe(0);
    expect(second?.seconds).toBe(row?.seconds);
    expect(second?.delay).toBeCloseTo(-(row?.seconds ?? 0) / 2, 5);
    expect(speed).toBeLessThan(-10);
    // Flat on the ground all that time, lifted all the rest
    expect(valueAt(y, 0)).toBe(0);
    expect(valueAt(y, lifted.at)).toBe(0);
    for (const step of y.filter((s) => s.at > lifted.at && s.at < 1))
      expect(step.is).toBeLessThan(-1);
    // The dashes of the prints repeat after the same way: no jump at the seam
    const dashes = /stroke-dasharray:([\d. ]+);display:none/.exec(css)?.[1]?.split(" ").map(Number);
    expect(dashes?.reduce((sum, dash) => sum + dash, 0)).toBeCloseTo(way, 5);
  });

  it("FR-007: the paws land a quarter of a stride apart: hind, then fore, on one side, then the other", () => {
    const { frame, css } = setup({ behavior: "sniff-trail" });
    const landing = legs(frame).map(({ leg, fore, far }) => {
      const motion = appliedMotion(leg, css);
      expect(motion).toMatchObject({ name: "rs-si-walk", seconds: 1.3 });
      // Every part of a leg keeps the time of its paw
      for (const [part, name] of fore
        ? ([
            [".rs-si-fl", "rs-si-shin"],
            [".rs-si-fu", "rs-si-elbow"],
          ] as const)
        : ([
            [".rs-si-hl", "rs-si-hock"],
            [".rs-si-hu", "rs-si-thigh"],
          ] as const)) {
        expect(appliedMotion(leg.querySelector(part) as Element, css)).toEqual({ ...motion, name });
      }
      return {
        name: `${far ? "far" : "near"} ${fore ? "fore" : "hind"}`,
        at: -(motion?.delay ?? 0),
      };
    });
    // A paw lands when its cycle begins again: now for a delay of 0, then the one furthest into its cycle
    const order = [...landing].sort((a, b) => (b.at || 1.3) - (a.at || 1.3));
    expect(order.map((leg) => leg.name)).toEqual([
      "near hind",
      "near fore",
      "far hind",
      "far fore",
    ]);
    for (const [i, leg] of order.entries()) {
      expect((leg.at || 1.3) / 1.3).toBeCloseTo(1 - i / 4, 5);
    }
  });

  it("FR-007: the legs stay in the shoulder and the hip while they walk", () => {
    const { frame, css } = setup({ behavior: "sniff-trail" });
    const [x, y] = [track(css, "rs-si-walk", X), track(css, "rs-si-walk", Y)];
    const tilt = track(css, "rs-si-walk", TURN, 0);
    for (const { fore, foot, lower } of legs(frame)) {
      const turn = track(css, fore ? "rs-si-shin" : "rs-si-hock", TURN);
      const bend = track(css, fore ? "rs-si-elbow" : "rs-si-thigh", TURN);
      const ends = TIMES.map((time) =>
        chain(
          [foot[0] + valueAt(x, time), foot[1] + valueAt(y, time)],
          lower,
          valueAt(tilt, time) + valueAt(turn, time),
          valueAt(bend, time),
        ),
      );
      const hangs = ends.map((end) => end.end(fore ? UPPER.fore : UPPER.hind));
      const [cx, cy] = [0, 1].map(
        (axis) => hangs.reduce((sum, end) => sum + (end[axis] ?? 0), 0) / hangs.length,
      ) as Point;
      for (const [i, [ex, ey]] of hangs.entries()) {
        expect(Math.hypot(ex - cx, ey - cy), `${fore} at ${i}`).toBeLessThan(2.5);
      }
      // That place is where the leg hangs when it stands, turned with the trunk
      const [low, high] = fore ? [".rs-si-fl", ".rs-si-fu"] : [".rs-si-hl", ".rs-si-hu"];
      const stand = chain(foot, lower, stillTurn(css, low), stillTurn(css, high));
      const [hx, hy] = turned(
        stand.end(fore ? UPPER.fore : UPPER.hind),
        origin(css, "trunk"),
        stillTurn(css, ".rs-si-b-sniff-trail .rs-si-trunk"),
      );
      expect(Math.hypot(cx - hx, cy - hy), `${low} under the trunk`).toBeLessThan(3);
      // The elbow bends backward, the knee forward
      for (const [i, end] of ends.entries()) {
        const hang = hangs[i] as Point;
        const paw = foot[0] + valueAt(x, i / 100);
        const between = (paw + hang[0]) / 2;
        if (fore) expect(end.middle[0]).toBeLessThan(between + 1);
        else expect(end.middle[0]).toBeGreaterThan(between - 1);
      }
    }
  });

  it("FR-007: the nose is just above the ground, and bobs only a little", () => {
    const { frame, css } = setup({ behavior: "sniff-trail" });
    expect(motionOf(frame, css, ".rs-si-head").name).toBe("rs-si-sniff");
    const turn = (part: string) =>
      Number(
        new RegExp(`b-sniff-trail \\.rs-si-${part}\\{transform:rotate\\((-?[\\d.]+)deg`).exec(
          css,
        )?.[1],
      );
    const nose: Point = [91, 38];
    const height = (head: number) => {
      const inNeck = turned(nose, origin(css, "head"), head);
      const inTrunk = turned(inNeck, origin(css, "neck"), turn("neck"));
      return turned(inTrunk, origin(css, "trunk"), turn("trunk"))[1];
    };
    const bobs = track(css, "rs-si-sniff", TURN).map((step) => height(step.is));
    for (const y of bobs) {
      expect(y).toBeGreaterThan(GROUND - 8);
      expect(y).toBeLessThan(GROUND - 1);
    }
    expect(Math.max(...bobs) - Math.min(...bobs)).toBeLessThan(2.5);
    expect(css).toContain(`.rs-si-head{transform:rotate(${turn("head")}deg)`);
    expect(turn("head")).toBe(track(css, "rs-si-sniff", TURN)[0]?.is);
  });

  it("FR-008: the mouth is closed, and there is nothing on the ground outside the walk", () => {
    const { frame, css } = setup();
    expect(css).toMatch(/\.rs-si-gr\{[^}]*display:none\}/);
    expect(css.match(/display:inline/g)).toHaveLength(1);
    expect(css).toContain(".rs-si-b-sniff-trail .rs-si-gr{display:inline");
    // The mouth is one closed line
    const mouth = drawn(frame, ".rs-si-mo");
    expect(mouth).toHaveLength(1);
    expect(mouth[0]?.getAttribute("d")).not.toMatch(/z/i);
  });

  it("FR-009: mono keeps the outline in ink and cuts out the eye, the cheek and the chest", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "leg", "far", "edge", "tan", "nose", "tips", "water", "trail"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["light", "ear", "eye", "line", "hem"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
    // The pale parts have a rim of ink under them, wider than they are
    expect(frame.querySelectorAll(".rs-si-edge .rs-si-lt").length).toBe(
      drawn(frame, ".rs-si-lt").length,
    );
    expect(setup().css).toMatch(
      /\.rs-si-edge \.rs-si-lt\{fill:var\(--rs-edge\);stroke:var\(--rs-edge\)/,
    );
  });

  it("FR-010: the coats", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of MORPHS) {
      // Pale below in every coat, and dark eyes
      expect(lightness(color(morph, "light"))).toBeGreaterThan(lightness(color(morph, "body")));
      expect(lightness(color(morph, "eye"))).toBeLessThan(150);
      // Black tips in the sesame only; tan legs in the black and tan only
      expect(color(morph, "tips") !== "transparent").toBe(morph === "sesame");
      expect(color(morph, "leg") !== "var(--rs-body)").toBe(morph === "black-tan");
      expect(color(morph, "edge") !== "transparent").toBe(["black-tan", "white"].includes(morph));
    }
    expect(color("black-tan", "tan")).toBe(color("black-tan", "leg"));
    const mono = setup({ morph: "sesame", variant: "mono" }).frame.style;
    expect(mono.getPropertyValue("--rs-tips")).toBe("var(--rs-paper)");
  });
});
