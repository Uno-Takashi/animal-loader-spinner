import { describe, expect, it } from "vitest";
import { GARDEN_EEL_INFO, GardenEelSpinner } from "../../src/fishes/garden-eel";
import type { GardenEelBehavior } from "../../src/fishes/garden-eel";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/036-garden-eel/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GardenEelSpinner);
type Setup = ReturnType<typeof setup>;

/** Where the sand hides what is below it: the front of the holes. */
const SAND = 86;
const EELS = ["e1", "e2", "e3"] as const;
type Eel = (typeof EELS)[number];

/** A move, then a turn, then a scale: every transform of the artwork is written in this order. */
interface Pose {
  x: number;
  y: number;
  turn: number;
  scale: number;
}

function parse(transform: string): Pose {
  const [, x = "0", y = "0"] = /translate\((-?[\d.]+)(?:px)?[ ,]+(-?[\d.]+)/.exec(transform) ?? [];
  const up = /translateY\((-?[\d.]+)/.exec(transform)?.[1];
  const turn = /rotate\((-?[\d.]+)deg/.exec(transform)?.[1] ?? "0";
  const scale = /scale\((-?[\d.]+)/.exec(transform)?.[1] ?? "1";
  return { x: Number(x), y: Number(up ?? y), turn: Number(turn), scale: Number(scale) };
}

/** The keyframes that set a property, as times (0 to 1) and values, in order of time. */
function track(css: string, name: string, property: string): { at: number; value: string }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", body = ""]) => {
      const value = new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1];
      return value === undefined
        ? []
        : times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value }));
    })
    .sort((a, b) => a.at - b.at);
}

/** What the CSS says about one element: its pivot and its motion, or the pose it stands still in. */
interface Part {
  origin: [number, number];
  still: Pose;
  motion?: { seconds: number; delay: number; eased: boolean; steps: { at: number; pose: Pose }[] };
}
const parts = new WeakMap<Element, Part>();

function partOf(element: Element, css: string): Part {
  const known = parts.get(element);
  if (known) return known;
  const rule = (body: string) =>
    [...element.classList]
      .map((name) => new RegExp(`\\.${name}(?:,[^{}]*)?\\{${body}\\}`).exec(css))
      .find((found) => found !== null);
  const pivot = rule("transform-origin:(-?[\\d.]+)px (-?[\\d.]+)px");
  const applied = appliedMotion(element, css);
  const part: Part = {
    origin: [Number(pivot?.[1] ?? 0), Number(pivot?.[2] ?? 0)],
    still: parse(element.getAttribute("transform") ?? rule("transform:([^}]*)")?.[1] ?? ""),
    motion: applied && {
      ...applied,
      eased: new RegExp(`animation:${applied.name} [^;}]* ease-in-out infinite`).test(css),
      steps: track(css, applied.name, "transform").map(({ at, value }) => ({
        at,
        pose: parse(value),
      })),
    },
  };
  parts.set(element, part);
  return part;
}

/** `ease-in-out`, cubic-bezier(.42, 0, .58, 1): how far the value is at a part of the time. */
function easeInOut(part: number): number {
  const curve = (a: number, b: number, s: number) =>
    3 * a * s * (1 - s) ** 2 + 3 * b * s ** 2 * (1 - s) + s ** 3;
  let [low, high] = [0, 1];
  for (let i = 0; i < 30; i++) {
    const middle = (low + high) / 2;
    if (curve(0.42, 0.58, middle) < part) low = middle;
    else high = middle;
  }
  return curve(0, 1, low);
}

/** The pose of one element at a time, as the browser draws it between two keyframes. */
function poseOf(element: Element, css: string, seconds: number): Pose {
  const { still, motion } = partOf(element, css);
  if (!motion) return still;
  const at = ((((seconds - motion.delay) / motion.seconds) % 1) + 1) % 1;
  const next = motion.steps.findIndex((step) => step.at > at);
  const from = motion.steps[next - 1];
  const to = motion.steps[next];
  if (!from || !to) throw new Error(`no keyframes around ${at}`);
  const time = (at - from.at) / (to.at - from.at);
  const part = motion.eased ? easeInOut(time) : time;
  const mix = (key: keyof Pose) => from.pose[key] + (to.pose[key] - from.pose[key]) * part;
  return { x: mix("x"), y: mix("y"), turn: mix("turn"), scale: mix("scale") };
}

/** Where a point of an element is in the frame at a time, and how far the element is turned. */
function place(element: Element, css: string, seconds: number, point: [number, number]) {
  let [x, y] = point;
  let turn = 0;
  for (let at: Element | null = element; at && at.tagName !== "svg"; at = at.parentElement) {
    const pose = poseOf(at, css, seconds);
    const [ox, oy] = partOf(at, css).origin;
    const angle = (pose.turn * Math.PI) / 180;
    const [dx, dy] = [(x - ox) * pose.scale, (y - oy) * pose.scale];
    x = pose.x + ox + dx * Math.cos(angle) - dy * Math.sin(angle);
    y = pose.y + oy + dx * Math.sin(angle) + dy * Math.cos(angle);
    turn += pose.turn;
  }
  return { x, y, turn };
}

function eelOf({ frame, css }: Setup, eel: Eel) {
  const find = (part: string) => {
    const found = [...frame.querySelectorAll(`.rs-ge-${eel} .rs-ge-${part}`)];
    if (found.length === 0) throw new Error(`${eel} has no ${part}`);
    return found;
  };
  const [eye, mouth, rods] = [find("eye")[0], find("mouth")[0], find("rod")] as const;
  return {
    eye: (t: number) => place(eye as Element, css, t, [1.2, -5.9]),
    mouth: (t: number) => place(mouth as Element, css, t, [-3, -10]),
    snout: (t: number) => place(mouth as Element, css, t, [0, -11.6]),
    joints: (t: number) => rods.map((rod) => place(rod, css, t, [0, 0])),
    jaw: (t: number) => poseOf(find("jaw")[0] as Element, css, t).turn,
  };
}

const cycleOf = (behavior: GardenEelBehavior) =>
  GARDEN_EEL_INFO.behaviors.find((b) => b.id === behavior)?.cycleSeconds ?? Number.NaN;

/** Times over one cycle, 0.05 s apart. */
const times = (behavior: GardenEelBehavior) =>
  Array.from({ length: cycleOf(behavior) * 20 }, (_, i) => i / 20);

describe("Spotted garden eel", () => {
  describeSpinnerContract(GardenEelSpinner, GARDEN_EEL_INFO, {
    spec: "036-garden-eel",
    scientificName: "Heteroconger hassi",
    behaviors: { retreat: 6, feed: 6, brace: 6 },
    morphs: ["normal", "juvenile"],
    primary: "body",
    secondary: "spot",
  });

  it("FR-001, FR-003, FR-009: three eels with one eye, a small mouth and two big spots each, and no fins", () => {
    const { frame, svg } = setup();
    for (const eel of EELS) {
      const count = (part: string) => frame.querySelectorAll(`.rs-ge-${eel} .rs-ge-${part}`).length;
      expect([count("eye"), count("iris"), count("mouth"), count("lip")]).toEqual([1, 1, 1, 1]);
      expect(count("spot")).toBe(2);
      expect(count("dots")).toBeGreaterThanOrEqual(5);
    }
    const known =
      /^rs-ge-(rod|dots|spot|body|mouth|lip|iris|eye|sand|hole|grain|bite|food rs-ge-p[123])$/;
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      expect(shape.getAttribute("class")).toMatch(known);
    }
    expect(frame.querySelectorAll(".rs-ge-hole")).toHaveLength(3);
  });

  it("FR-002: a rod of even width, 7 to 9 times as long as wide, with the head as wide as the body", () => {
    const rendered = setup();
    const width = Number(/\.rs-ge-rod\{[^}]*stroke-width:([\d.]+)/.exec(rendered.css)?.[1]);
    const head = rendered.frame.querySelector(".rs-ge-e1 .rs-ge-body")?.getAttribute("d") ?? "";
    expect(head).toMatch(new RegExp(`^M-${width / 2} 0V`));
    expect(head).toMatch(new RegExp(` ${width / 2} -[\\d.]+V0Z$`));
    expect(rendered.css.match(/stroke-width:11/g)).toHaveLength(1);
    // The pieces above the sand, one after the other, and the head
    const { joints, snout } = eelOf(rendered, "e1");
    const line = [...joints(0).filter((joint) => joint.y < SAND), snout(0)];
    const length = line
      .slice(1)
      .reduce((sum, p, i) => sum + Math.hypot(p.x - (line[i]?.x ?? 0), p.y - (line[i]?.y ?? 0)), 0);
    const ratio = length / (width * 0.92); // the scale of the tallest eel
    expect(ratio).toBeGreaterThan(7);
    expect(ratio).toBeLessThan(9);
  });

  it("FR-002: the pieces of a body never come apart, whatever it does", () => {
    for (const { id } of GARDEN_EEL_INFO.behaviors) {
      const { frame, css } = setup({ behavior: id });
      for (const eel of EELS) {
        const rods = [...frame.querySelectorAll(`.rs-ge-${eel} .rs-ge-rod`)];
        for (const t of times(id)) {
          rods.slice(1).forEach((rod, i) => {
            const base = place(rod, css, t, [0, 0]);
            const top = place(rods[i] as Element, css, t, [0, -5.5]);
            expect(Math.hypot(base.x - top.x, base.y - top.y), `${id} ${eel} ${t}`).toBeLessThan(
              0.01,
            );
            expect(Math.abs(base.turn - top.turn)).toBeLessThan(20);
          });
        }
      }
    }
  });

  it("FR-004: at any time all three face left, stay in the frame and keep the tail in the sand", () => {
    for (const { id } of GARDEN_EEL_INFO.behaviors) {
      const rendered = setup({ behavior: id });
      for (const eel of EELS) {
        const { eye, joints, snout } = eelOf(rendered, eel);
        const base = joints(0)[0];
        for (const t of times(id)) {
          const [tail] = joints(t);
          expect(tail?.y, `${id} ${eel} ${t}`).toBeGreaterThan(SAND);
          expect(tail?.x).toBeCloseTo(base?.x ?? 0, 5);
          expect(snout(t).turn).toBeLessThanOrEqual(0.01);
          expect(snout(t).turn).toBeGreaterThan(-100);
          expect(snout(t).x).toBeGreaterThan(1.5);
          expect(eye(t).x).toBeGreaterThan(5);
          expect(eye(t).y).toBeGreaterThan(5);
          expect(eye(t).y).toBeLessThan(SAND);
        }
      }
    }
  });

  it("FR-005: each goes straight down fast, holds with the eyes out, looks, and comes up slowly", () => {
    const rendered = setup({ behavior: "retreat" });
    const seconds = times("retreat");
    for (const eel of EELS) {
      const { eye, joints, jaw } = eelOf(rendered, eel);
      const height = (t: number) => SAND - eye(t).y;
      const all = seconds.map(height);
      const [low, top] = [Math.min(...all), Math.max(...all)];
      expect(low).toBeGreaterThan(2);
      expect(low).toBeLessThan(8);
      // From a moment at which it stands, one cycle on: each eel has its own time
      const from = seconds[all.indexOf(top)] ?? Number.NaN;
      const cycle = seconds.map((t) => from + t);
      const first = (found: (t: number) => boolean) => cycle.find(found) ?? Number.NaN;
      const down = first((t) => height(t) <= low + 0.1);
      const start = cycle.filter((t) => t < down && height(t) > top - 3).at(-1) ?? Number.NaN;
      expect(down - start).toBeGreaterThan(0.2);
      expect(down - start).toBeLessThanOrEqual(0.5);
      const rise = first((t) => t > down && height(t) > low + 0.1);
      expect(rise - down).toBeGreaterThan(0.5);
      const back = first((t) => t > rise && height(t) >= top - 3);
      expect(back - rise).toBeGreaterThan(1.2);
      // It stops when only the head is out
      const stop = cycle.filter((t) => t > rise && height(t) > low + 5 && height(t) < low + 12);
      expect(stop.length).toBeGreaterThanOrEqual(6);
      // Whatever slides through the hole is upright and in the middle of it
      const base = joints(0)[0]?.x ?? 0;
      for (const t of cycle.filter((s) => s >= start + 0.1 && s <= rise)) {
        for (const joint of joints(t).filter((j) => j.y > SAND - 4)) {
          expect(Math.abs(joint.x - base), `${eel} ${t}`).toBeLessThan(1);
          expect(Math.abs(joint.turn)).toBeLessThan(12);
        }
        expect(jaw(t)).toBe(0);
      }
    }
  });

  it("FR-005: they hide one after the other from the left, and one always stands out of the sand", () => {
    const rendered = setup({ behavior: "retreat" });
    const seconds = times("retreat");
    const heights = EELS.map((eel) => seconds.map((t) => SAND - eelOf(rendered, eel).eye(t).y));
    const lowest = heights.map((h) => seconds[h.findIndex((y) => y < Math.min(...h) + 0.1)] ?? 0);
    const [tallest = 0, left = 0, right = 0] = lowest;
    expect(tallest - left).toBeGreaterThan(0.7);
    expect(right - tallest).toBeGreaterThan(0.7);
    seconds.forEach((t, i) => {
      expect(Math.max(...heights.map((h) => h[i] ?? 0)), `${t}`).toBeGreaterThan(22);
    });
    // All three hide, and all three stand together again before the next round
    expect(seconds.some((_, i) => heights.every((h) => (h[i] ?? 0) > Math.max(...h) - 5))).toBe(
      true,
    );
  });

  it("FR-006: in feeding all sway, and only the tallest strikes, forward and back more slowly", () => {
    const rendered = setup({ behavior: "feed" });
    for (const eel of EELS) {
      const { eye, jaw } = eelOf(rendered, eel);
      const x = times("feed").map((t) => eye(t).x);
      expect(Math.max(...x) - Math.min(...x)).toBeGreaterThan(5);
      if (eel !== "e1") for (const t of times("feed")) expect(jaw(t)).toBe(0);
    }
    const { mouth } = eelOf(rendered, "e1");
    for (const t of [1.8, 4.2]) {
      const from = mouth(t - 0.2);
      expect(from.x - mouth(t).x).toBeGreaterThan(6);
      expect(Math.hypot(from.x - mouth(t).x, from.y - mouth(t).y)).toBeGreaterThan(7);
      expect(mouth(t + 0.2).x).toBeLessThan(from.x - 1);
      expect(mouth(t + 0.4).x - mouth(t).x).toBeGreaterThan(4);
    }
  });

  it("FR-006: the plankton is opaque until it is in the open mouth, and goes behind the closed jaw", () => {
    const { css, frame } = setup({ behavior: "feed" });
    const { jaw } = eelOf(setup({ behavior: "feed" }), "e1");
    const bite = frame.querySelector(".rs-ge-e1 .rs-ge-bite") as Element;
    // It is painted over the inside of the mouth and under the jaw
    expect(bite.previousElementSibling?.getAttribute("class")).toBe("rs-ge-mouth");
    expect(bite.nextElementSibling?.getAttribute("class")).toBe("rs-ge-jaw");
    const opacity = (element: Element, t: number) => {
      const steps = track(css, appliedMotion(element, css)?.name ?? "", "opacity");
      const at = t / cycleOf("feed");
      const next = steps.findIndex((step) => step.at > at);
      const [from, to] = [steps[next - 1], steps[next]];
      if (!from || !to) throw new Error(`no opacity around ${t}`);
      const part = (at - from.at) / (to.at - from.at);
      return Number(from.value) + (Number(to.value) - Number(from.value)) * part;
    };
    for (const [name, t] of [
      ["p1", 1.8],
      ["p2", 4.2],
    ] as const) {
      const food = frame.querySelector(`.rs-ge-${name}`) as Element;
      // One grain is seen at any time, never none and never a pale one, and it does not jump
      for (let s = t - 0.6; s < t + 0.2; s += 0.013) {
        expect(opacity(food, s) + opacity(bite, s), `${name} ${s}`).toBeCloseTo(1, 5);
      }
      expect(opacity(food, t - 0.01)).toBe(1);
      expect(opacity(bite, t + 0.01)).toBe(1);
      const [drifting, held] = [place(food, css, t, [0, 0]), place(bite, css, t, [0, 0])];
      expect(Math.hypot(drifting.x - held.x, drifting.y - held.y), name).toBeLessThan(0.3);
      // The mouth stays open around it for a moment
      for (const s of [t - 0.05, t, t + 0.05]) expect(jaw(s)).toBeLessThan(-35);
      // When it is taken away the jaw is closed, and it lies within the jaw but for its rim
      const gone = t + 0.21;
      expect(opacity(bite, gone - 0.001)).toBeCloseTo(1, 1);
      expect(opacity(bite, gone + 0.01)).toBe(0);
      expect(jaw(gone)).toBeCloseTo(0, 1);
      const inside = poseOf(bite, css, gone);
      const radius = Number(bite.getAttribute("r"));
      expect(inside.x - radius).toBeGreaterThanOrEqual(-5.5);
      expect(inside.x + radius).toBeLessThan(-2.25);
      expect(inside.y).toBeLessThan(-5);
      expect(inside.y).toBeGreaterThan(-9);
    }
    for (const eel of ["e2", "e3"]) {
      const other = frame.querySelector(`.rs-ge-${eel} .rs-ge-bite`) as Element;
      expect(appliedMotion(other, css)).toBeUndefined();
    }
    expect(css).toMatch(/\.rs-ge-bite\{[^}]*opacity:0\}/);
  });

  it("FR-006: whatever drifts goes from left to right, with the current", () => {
    for (const behavior of ["feed", "brace"] as const) {
      const { frame, css } = setup({ behavior });
      for (const food of frame.querySelectorAll(".rs-ge-food")) {
        const path = track(css, appliedMotion(food, css)?.name ?? "", "transform");
        const x = path.map((step) => parse(step.value).x);
        expect(x.at(-1)).toBeGreaterThan((x[0] ?? 0) + 10);
        expect(x).toEqual([...x].sort((a, b) => a - b));
      }
    }
    expect(appliedMotion(setup().frame.querySelector(".rs-ge-food") as Element, setup().css)).toBe(
      undefined,
    );
  });

  it("FR-007: in a strong current each sinks to about 60 %, bends further, holds, and does not feed", () => {
    const rendered = setup({ behavior: "brace" });
    for (const eel of EELS) {
      const { eye, snout, jaw } = eelOf(rendered, eel);
      const heights = times("brace").map((t) => SAND - eye(t).y);
      const ratio = Math.min(...heights) / (heights[0] ?? 0);
      expect(ratio).toBeGreaterThan(0.45);
      expect(ratio).toBeLessThan(0.7);
      const [rest, bent] = [snout(0).turn, snout(3).turn];
      expect(rest).toBeGreaterThan(-65);
      expect(bent).toBeLessThan(-75);
      expect(heights.filter((h) => h < Math.min(...heights) + 2).length / 20).toBeGreaterThan(1);
      for (const t of times("brace")) expect(jaw(t)).toBe(0);
    }
  });

  it("FR-008: mono cuts the pattern, the eye ring, the mouth and the holes out of one silhouette", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    expect(token("body")).not.toBe(token("spot"));
    for (const name of ["sand", "eye", "plankton"]) expect(token(name)).toBe(token("body"));
    for (const name of ["iris", "line", "mouth", "hole"]) expect(token(name)).toBe(token("spot"));
  });

  it("FR-010: black on a pale body as an adult, dark without a visible pattern as a juvenile", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    expect(lightness(token({}, "body"))).toBeGreaterThan(3 * 0xc0);
    expect(lightness(token({}, "spot"))).toBeLessThan(3 * 0x40);
    expect(lightness(token({ morph: "juvenile" }, "body"))).toBeLessThan(3 * 0x60);
    expect(token({ morph: "juvenile" }, "spot")).toBe("var(--rs-body)");
    const mono = { morph: "juvenile", variant: "mono" } as const;
    expect(token(mono, "spot")).toBe(token(mono, "body"));
  });
});
