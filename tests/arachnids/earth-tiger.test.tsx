import { describe, expect, it } from "vitest";
import { EARTH_TIGER_INFO, EarthTigerSpinner } from "../../src/arachnids/earth-tiger";
import type { EarthTigerBehavior } from "../../src/arachnids/earth-tiger";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, spinnerSetup } from "../helpers";

// The requirements in specs/037-earth-tiger/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.
//
// The motion is played here: where a foot is on the ground follows from the keyframes of the body and
// those of the leg together, so a change to one of them without the other fails.

const setup = spinnerSetup(EarthTigerSpinner);

type Point = [x: number, y: number];
type Numbers = number[];

const numbers = (value: string): Numbers =>
  (value.match(/-?\d*\.?\d+(?=px|deg|[,)])/g) ?? []).map(Number);

/** The keyframes as a list of times (0 to 1) and the numbers of their transform, in order of time. */
function timeline(css: string, name: string): { at: number; values: Numbers }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({
        at: Number.parseFloat(time) / 100,
        values: numbers(value),
      })),
    )
    .sort((a, b) => a.at - b.at);
}

/** The numbers of an element's transform at a time in seconds (straight lines between keyframes). */
type Player = (element: Element, seconds: number) => Numbers | undefined;

function player(css: string): Player {
  // The cascade and the keyframes are read once per element: the tests ask for hundreds of times
  const read = (element: Element) => {
    const motion = appliedMotion(element, css);
    return motion && { ...motion, steps: timeline(css, motion.name) };
  };
  const known = new Map<Element, ReturnType<typeof read>>();
  return (element, seconds) => {
    if (!known.has(element)) known.set(element, read(element));
    const motion = known.get(element);
    if (!motion) return undefined;
    const at = ((seconds - motion.delay) / motion.seconds) % 1;
    const next = motion.steps.findIndex((step) => step.at >= at);
    const [a, b] = [motion.steps[Math.max(0, next - 1)], motion.steps[next]];
    if (!a || !b) throw new Error(`${motion.name} has no keyframe at ${at}`);
    const part = b.at === a.at ? 0 : (at - a.at) / (b.at - a.at);
    return a.values.map((value, i) => value + ((b.values[i] ?? Number.NaN) - value) * part);
  };
}

const LEGS = ["l1", "l2", "l3", "l4"] as const;
const SIDES = ["lt", "rt"] as const;
const FEET = SIDES.flatMap((side) => LEGS.map((leg) => `${side} ${leg}`));
const MIDDLE: Point = [50, 49];

/** Plays a behavior: where each foot and the middle of the carapace are, in the picture. */
function play(behavior: EarthTigerBehavior) {
  const { frame, css } = setup({ behavior });
  const played = player(css);
  const animal = frame.querySelector(".rs-et-animal") as Element;
  const [originX, originY] = MIDDLE;
  expect(css).toContain(`.rs-et-animal{transform-origin:${originX}px ${originY}px}`);
  const body = (t: number): { x: number; y: number; scale: number } => {
    const values = played(animal, t) ?? [0, 0, 1];
    const [x = 0, y = 0, scale = 1] = values.length === 2 ? [0, ...values] : values;
    return { x, y, scale };
  };
  const foot = (name: string, t: number): Point => {
    const [side, leg] = name.split(" ");
    const element = animal.querySelector(`.rs-et-${side} .rs-et-${leg}`) as Element;
    const hip = /translate\((\S+) (\S+)\)/.exec(
      element.parentElement?.getAttribute("transform") ?? "",
    );
    const tip = /L([\d.]+) 0$/.exec(
      element.querySelector(".rs-et-shin")?.getAttribute("d") ?? "",
    )?.[1];
    const still = new RegExp(`\\n\\.rs-et-${leg}\\{transform:([^}]*)\\}`).exec(css)?.[1] ?? "";
    const [turn = 0, stretch = 1] = played(element, t) ?? numbers(still);
    const length = Number(tip) * stretch;
    const angle = (turn * Math.PI) / 180;
    const x = Number(hip?.[1]) + length * Math.cos(angle);
    const y = Number(hip?.[2]) + length * Math.sin(angle);
    const at = body(t);
    return [
      originX + at.x + at.scale * ((side === "rt" ? 100 - x : x) - originX),
      originY + at.y + at.scale * (y - originY),
    ];
  };
  /** How far a leg is stretched, 1 as it is drawn. */
  const stretch = (name: string, t: number) => {
    const [side, leg] = name.split(" ");
    return played(animal.querySelector(`.rs-et-${side} .rs-et-${leg}`) as Element, t)?.[1] ?? 1;
  };
  return { frame, css, played, body, foot, stretch };
}

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

/** The upper edge of what can be seen of the animal while it is in its burrow. */
const ROOF = 17;

describe("Earth tiger", () => {
  describeSpinnerContract(EarthTigerSpinner, EARTH_TIGER_INFO, {
    spec: "037-earth-tiger",
    scientificName: "Melopoeus lividus",
    behaviors: { emerge: 6, dig: 5, walk: 3.2 },
    morphs: ["normal", "mature-male"],
    primary: "leg",
    secondary: "body",
  });

  it("FR-002: eight legs and two short palps", () => {
    const { frame } = setup();
    const animals = frame.querySelectorAll(".rs-et-animal");
    expect(animals).toHaveLength(1);
    for (const side of SIDES) {
      const names = [...frame.querySelectorAll(`.rs-et-${side} [class^="rs-et-l"]`)].map((leg) =>
        leg.getAttribute("class"),
      );
      expect(names.sort()).toEqual(["rs-et-l1", "rs-et-l2", "rs-et-l3", "rs-et-l4", "rs-et-lp"]);
    }
    const reach = (leg: string) =>
      Number(
        / ([\d.]+) 0$/.exec(
          (frame.querySelector(`.rs-et-${leg} .rs-et-shin`)?.getAttribute("d") ?? "").replace(
            /L/g,
            " ",
          ),
        )?.[1],
      );
    expect(reach("lp")).toBeLessThan(reach("l1") * 0.6);
    // The third leg is the shortest of the eight
    for (const leg of ["l1", "l2", "l4"]) expect(reach("l3")).toBeLessThan(reach(leg));
  });

  it("FR-003, FR-009: every other part is one the spec names", () => {
    const { frame } = setup();
    const animal = [...frame.querySelectorAll(".rs-et-animal")].at(-1);
    const names = [...(animal?.querySelectorAll("path,circle,ellipse") ?? [])]
      .filter((shape) => !shape.closest(".rs-et-lt,.rs-et-rt"))
      .map((shape) => shape.getAttribute("class"));
    // abdomen, its dark mark, chelicerae, carapace, its grooves, eyes: no fangs, no bald patch
    expect(names).toEqual([
      "rs-et-abdomen",
      "rs-et-line",
      "rs-et-jaw",
      "rs-et-body",
      "rs-et-groove",
      "rs-et-eye",
    ]);
  });

  it("FR-004: the burrow is hidden in walk only, and the rear of the animal is cut off at its roof", () => {
    const { frame, css } = setup();
    const clip = frame.querySelector(".rs-et-clip");
    expect(Number(clip?.getAttribute("y"))).toBe(ROOF);
    expect(clip?.getAttribute("viewBox")).toBe(`0 ${ROOF} 100 ${100 - ROOF}`);
    expect(clip?.querySelectorAll(".rs-et-animal")).toHaveLength(1);
    expect(css).toContain(".rs-et-b-walk .rs-et-burrow{opacity:0}");
    expect(css).toContain(".rs-et-b-walk .rs-et-clip{overflow:visible}");
    expect(css.match(/rs-et-burrow\{/g)).toHaveLength(1);
    // The hood of silk covers the line where the animal is cut off
    const hood = frame.querySelector(".rs-et-hood") as Element;
    expect(
      (clip as Element).compareDocumentPosition(hood) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("FR-005: it is out at first, goes back until its face looks out of the burrow, and comes out again", () => {
    const { body, foot } = play("emerge");
    for (const t of [...range(0, 0.6, 0.1), ...range(5.4, 6, 0.1)]) {
      const { x, y, scale } = body(t);
      expect(Math.hypot(x, y), `body at ${t}`).toBeCloseTo(0);
      expect(scale).toBeCloseTo(1);
    }
    // The eyes are drawn 8 below the middle of the carapace, and the chelicerae end 21 below it
    const down = (part: number, t: number) => MIDDLE[1] + body(t).y + part * body(t).scale;
    for (const t of range(0, 6, 0.05)) {
      // Never an empty hole: the eyes stay clear of the hood (it ends at 18), and three feet a side show
      expect(down(8, t), `eyes at ${t}`).toBeGreaterThan(22);
      for (const name of FEET.filter((each) => !each.endsWith("l4"))) {
        expect(foot(name, t)[1], `${name} at ${t}`).toBeGreaterThan(28);
      }
    }
    // In the burrow the whole head is over the hole, which ends at 45.5, and leg IV is out of sight
    expect(down(21, 3)).toBeLessThan(45);
    for (const name of ["lt l4", "rt l4"]) expect(foot(name, 3)[1]).toBeLessThan(ROOF);
    const inside = range(0, 6, 0.02).filter((t) => body(t).y < body(3).y + 0.5);
    expect(inside.length * 0.02).toBeLessThan(0.75);
    // It only moves one way at a time, and never jumps
    for (const t of range(0, 5.95, 0.05)) {
      const step = body(t + 0.05).y - body(t).y;
      expect(Math.abs(step)).toBeLessThan(3);
      if (t < 2.99) expect(step).toBeLessThanOrEqual(1e-9);
      else expect(step).toBeGreaterThanOrEqual(-1e-9);
    }
  });

  it("FR-006: a leg keeps its length: it swings, and neither folds up nor turns over", () => {
    for (const [behavior, cycle] of [
      ["emerge", 6],
      ["dig", 5],
      ["walk", 3.2],
    ] as const) {
      const { frame, css, played, stretch } = play(behavior);
      for (const name of FEET) {
        const [side, leg] = name.split(" ");
        const element = frame.querySelector(`.rs-et-${side} .rs-et-${leg}`) as Element;
        expect(appliedMotion(element, css), name).toBeDefined();
        for (const t of range(0, cycle - 0.05, 0.02)) {
          // Leg IV is at its shortest while its end is under the hood
          const least = behavior === "emerge" && leg === "l4" ? 0.67 : 0.7;
          expect(stretch(name, t), `${behavior} ${name} at ${t}`).toBeGreaterThan(least);
          expect(stretch(name, t), `${behavior} ${name} at ${t}`).toBeLessThan(1.25);
          const turn = (played(element, t + 0.04)?.[0] ?? 0) - (played(element, t)?.[0] ?? 0);
          expect(Math.abs(turn), `${behavior} ${name} turns at ${t}`).toBeLessThan(12);
        }
      }
    }
  });

  it("FR-006: a foot on the ground stays in its place while the body moves over it", () => {
    for (const [behavior, from, to, least] of [
      ["emerge", 0.6, 2.76, 6],
      ["emerge", 3.24, 5.4, 6],
      ["dig", 0.9, 2, 6],
      ["dig", 3, 4.1, 6],
    ] as const) {
      const { foot } = play(behavior);
      const longest = new Map<string, number>();
      for (const name of FEET) {
        // The longest time this foot stays within 0.75 of one place, in the picture
        let start = from;
        for (const t of range(from, to, 0.02)) {
          while (distance(foot(name, start), foot(name, t)) > 0.75) start += 0.02;
          longest.set(name, Math.max(longest.get(name) ?? 0, t - start));
        }
      }
      const planted = [...longest].filter(([, time]) => time >= 0.3).map(([name]) => name);
      expect(planted.length, `${behavior}: ${[...longest].join(" · ")}`).toBeGreaterThanOrEqual(
        least,
      );
      for (const name of FEET.filter((each) => !each.endsWith("l4"))) {
        expect(planted, `${behavior} from ${from}`).toContain(name);
      }
    }
  });

  it("FR-006: on the way out the legs step from the front to the back, left before right, and in reverse on the way back", () => {
    const { foot } = play("emerge");
    // When a foot first leaves its place in the burrow, and when it is back there
    const leaves = (name: string) =>
      range(3.24, 5.4, 0.02).find((t) => distance(foot(name, t), foot(name, 3)) > 2.5) ??
      Number.NaN;
    const returns = (name: string) =>
      range(0.6, 2.8, 0.02).find((t) => distance(foot(name, t), foot(name, 3)) < 2.5) ?? Number.NaN;
    for (const side of SIDES) {
      const [first = 0, second = 0, third = 0] = LEGS.map((leg) => leaves(`${side} ${leg}`));
      expect(first).toBeLessThan(second);
      expect(second).toBeLessThan(third);
      expect(returns(`${side} l3`)).toBeLessThan(returns(`${side} l2`));
      expect(returns(`${side} l2`)).toBeLessThan(returns(`${side} l1`));
      // Leg IV appears from under the hood as the last one
      const up = range(3.24, 5.4, 0.02).find((t) => foot(`${side} l4`, t)[1] > ROOF) ?? 0;
      expect(up).toBeGreaterThan(third + 0.5);
    }
    for (const leg of ["l1", "l2", "l3"]) {
      expect(leaves(`lt ${leg}`)).toBeLessThan(leaves(`rt ${leg}`));
    }
  });

  it("FR-007: a ball of soil is gathered in the burrow, comes out before the animal, rolls on and crumbles", () => {
    const { frame, css, played, body, foot } = play("dig");
    const roll = frame.querySelector(".rs-et-roll") as Element;
    const drawn = Number(
      /translate\(50 (\d+)\)/.exec(roll.firstElementChild?.getAttribute("transform") ?? "")?.[1],
    );
    const ball = (t: number) => drawn + (played(roll, t)?.[0] ?? Number.NaN);
    const jaws = (t: number) => MIDDLE[1] + body(t).y + 21 * body(t).scale;
    const lump = frame.querySelector(".rs-et-lump") as Element;
    const size = (t: number) => played(lump, t)?.at(-1) ?? Number.NaN;
    const apart = (t: number) => played(lump, t)?.[0] ?? Number.NaN;
    // The lumps come together over the hole, right before the chelicerae, and stay there on the way out
    expect(size(1.75)).toBeCloseTo(0);
    expect(apart(1.75)).toBeGreaterThan(3);
    expect(size(2.85)).toBeCloseTo(1);
    expect(apart(2.85)).toBeCloseTo(0);
    for (const t of range(1.95, 4.15, 0.05)) {
      expect(ball(t) - jaws(t), `held at ${t}`).toBeGreaterThan(1.5);
      expect(ball(t) - jaws(t), `held at ${t}`).toBeLessThan(6);
    }
    expect(ball(2.9) + 6.5).toBeLessThan(49); // within the rim
    // The palps push it off across the seam of the cycle, and it stays where it stops
    expect(ball(0.5) - ball(4.2)).toBeGreaterThanOrEqual(15);
    for (const t of range(0.45, 1.7, 0.05)) expect(Math.abs(ball(t) - ball(0.5))).toBeLessThan(0.6);
    expect(ball(0.5) + 7).toBeLessThan(100);
    // It crumbles in its place, and moves back to the burrow only while there is nothing of it
    expect(size(0.6)).toBe(1);
    for (const t of range(0, 4.98, 0.01)) {
      const step = Math.abs(ball(t + 0.01) - ball(t));
      if (step > 1) expect(size(t), `the ball jumps at ${t}`).toBeCloseTo(0);
    }
    // The hole is never empty: the face and three feet a side stay in sight; only the front half comes out
    for (const t of range(0, 5, 0.05)) {
      expect(MIDDLE[1] + body(t).y + 8 * body(t).scale).toBeGreaterThan(22);
      expect(body(t).y).toBeLessThanOrEqual(-14);
      for (const name of FEET) {
        if (name.endsWith("l4")) expect(foot(name, t)[1], name).toBeLessThan(ROOF);
        else expect(foot(name, t)[1], name).toBeGreaterThan(28);
      }
    }
    expect(css).toContain(".rs-et-dug{opacity:0}");
  });

  it("FR-008: in walk four feet at a time carry it, at the speed of the ground, the other four half a step later", () => {
    const { frame, css, played, body, foot } = play("walk");
    expect(body(0.7)).toEqual({ x: 0, y: 0, scale: 1 });
    const crumb = frame.querySelector(".rs-et-in") as Element;
    const speed = ((played(crumb, 2)?.[0] ?? 0) - (played(crumb, 1)?.[0] ?? 0)) / 1;
    expect(speed).toBeLessThan(-8); // the ground moves up: the animal walks down the picture
    const down = new Map<string, number[]>(FEET.map((name) => [name, []]));
    const times = range(0, 1.58, 0.02);
    for (const t of times) {
      for (const name of FEET) {
        const velocity = (foot(name, t + 0.08)[1] - foot(name, t)[1]) / 0.08;
        if (Math.abs(velocity - speed) < 4) down.get(name)?.push(t);
      }
    }
    for (const [name, on] of down) {
      expect(on.length / times.length, `${name} on the ground`).toBeGreaterThan(0.45);
      expect(on.length / times.length, `${name} on the ground`).toBeLessThan(0.75);
      const drift = on.map((t) => foot(name, t)[0]);
      expect(Math.max(...drift) - Math.min(...drift), `${name} sideways`).toBeLessThan(1.6);
    }
    for (const t of times) {
      const carrying = [...down].filter(([, on]) => on.includes(t)).map(([name]) => name);
      expect(carrying.length, `feet down at ${t}`).toBeGreaterThanOrEqual(3);
    }
    // L1 R2 L3 R4 together, then R1 L2 R3 L4
    const delay = (name: string) => {
      const [side, leg] = name.split(" ");
      const all = frame.querySelectorAll(`.rs-et-${side} .rs-et-${leg}`);
      return (appliedMotion(all[0] as Element, css)?.delay ?? Number.NaN) % 1.6;
    };
    const apart = (a: string, b: string) => {
      const gap = Math.abs(delay(a) - delay(b)) % 1.6;
      return Math.min(gap, 1.6 - gap);
    };
    for (const name of ["rt l2", "lt l3", "rt l4"]) {
      expect(apart("lt l1", name)).toBeLessThanOrEqual(0.2);
    }
    for (const leg of LEGS) expect(apart(`lt ${leg}`, `rt ${leg}`)).toBeCloseTo(0.8);
    // Legs II and III of a side never run into each other: their feet and their knees stay apart
    for (const t of times) {
      for (const side of SIDES) {
        const [two, three] = [`${side} l2`, `${side} l3`];
        expect(distance(foot(two, t), foot(three, t)), `${side} at ${t}`).toBeGreaterThan(15);
        const bend = (name: string) => {
          const [, leg] = name.split(" ");
          const element = frame.querySelector(`.rs-et-${side} .rs-et-${leg}`) as Element;
          const hip = numbers(
            (element.parentElement?.getAttribute("transform") ?? "").replace(" ", ","),
          );
          const [knee = 0, off = 0] = (
            /L(\S+ \S+)$/.exec(
              element.querySelector(".rs-et-thigh")?.getAttribute("d") ?? "",
            )?.[1] ?? ""
          )
            .split(" ")
            .map(Number);
          const [turn = 0, stretch = 1] = played(element, t) ?? [];
          const angle = (turn * Math.PI) / 180;
          return [
            (hip[0] ?? 0) + knee * stretch * Math.cos(angle) - off * Math.sin(angle),
            (hip[1] ?? 0) + knee * stretch * Math.sin(angle) + off * Math.cos(angle),
          ] as Point;
        };
        // The legs are 5 wide
        expect(distance(bend(two), bend(three)), `${side} knees at ${t}`).toBeGreaterThan(6);
      }
    }
    // One crumb takes over where the other ends
    for (const side of [5, 95]) {
      const y = [...frame.querySelectorAll(`[transform^="translate(${side} "] .rs-et-crumb`)].map(
        (each) => Number(/ (\d+)\)/.exec(each.parentElement?.getAttribute("transform") ?? "")?.[1]),
      );
      const end = timeline(css, "rs-et-in").at(-1)?.values[0] ?? 0;
      expect((y[0] ?? 0) + end).toBe(y[1]);
    }
  });

  it("FR-010: nothing leaves the frame, and every pose comes back at the end of the cycle", () => {
    for (const [behavior, cycle] of [
      ["emerge", 6],
      ["dig", 5],
      ["walk", 3.2],
    ] as const) {
      const { css, foot } = play(behavior);
      for (const t of range(0, cycle, 0.05)) {
        for (const name of FEET) {
          const [x, y] = foot(name, t);
          expect(x, `${behavior} ${name} at ${t}`).toBeGreaterThan(3);
          expect(x, `${behavior} ${name} at ${t}`).toBeLessThan(97);
          expect(y, `${behavior} ${name} at ${t}`).toBeLessThan(97.5);
          if (behavior === "walk") expect(y).toBeGreaterThan(2.5);
        }
      }
      for (const [, name = ""] of css.matchAll(/@keyframes ([\w-]+)/g)) {
        if (/-(?:in|away)$/.test(name)) continue; // the crumbs, checked under FR-008
        const steps = timeline(css, name);
        expect(steps[0]?.at, name).toBe(0);
        expect(steps.at(-1), name).toEqual({ at: 1, values: steps[0]?.values });
      }
    }
  });

  it("FR-011: mono keeps the animal, the silk and the soil in ink and cuts out the hole, the eyes and the mark, with a thin rim", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["leg", "thigh", "body", "abdomen", "joint", "silk", "soil"]) {
      expect(token({ variant: "mono" }, name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["hole", "mark", "lip", "thread"]) {
      expect(token({ variant: "mono" }, name), name).toBe("var(--rs-paper)");
    }
    // In color the inner edge of the rim and the threads are silk
    expect(token({}, "lip")).toBe(token({}, "silk"));
    expect(token({}, "thread")).toBe(token({}, "silk"));
  });

  it("FR-012: the legs of the female are blue and her body gray; the mature male has no blue", () => {
    const rgb = (morph: "normal" | "mature-male", name: string) =>
      channels(setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`));
    for (const name of ["leg", "thigh"]) {
      const [r, g, b] = rgb("normal", name);
      expect(b - Math.max(r, g), name).toBeGreaterThan(60);
    }
    for (const name of ["body", "abdomen"]) {
      const female = rgb("normal", name);
      expect(Math.max(...female) - Math.min(...female), name).toBeLessThan(20);
    }
    for (const name of ["leg", "thigh", "body", "abdomen", "mark", "joint"]) {
      const [r, g, b] = rgb("mature-male", name);
      expect(r, name).toBeGreaterThan(g);
      expect(g, name).toBeGreaterThan(b);
    }
  });
});
