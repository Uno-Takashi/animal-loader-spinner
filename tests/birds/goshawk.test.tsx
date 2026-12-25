import { describe, expect, it } from "vitest";
import { GOSHAWK_INFO, type GoshawkBehavior, GoshawkSpinner } from "../../src/birds/goshawk";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/054-goshawk/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GoshawkSpinner);

interface Step {
  /** Percent of the period. */
  at: number;
  value: string;
}

/** The keyframes as a list of times and declarations, in order of time. */
function timeline(css: string, name: string): Step[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time), value })),
    )
    .sort((a, b) => a.at - b.at);
}

/** The first number in `<fn>(…)` of a declaration. Fails if it is not there. */
function amount(value: string, fn: string): number {
  const number = Number(new RegExp(`${fn}\\((-?[\\d.]+)`).exec(value)?.[1]);
  expect(number, `${fn} in ${value}`).not.toBeNaN();
  return number;
}

/** The motion of a part in a behavior: its name, and the value of one function over the cycle. */
function motion(behavior: GoshawkBehavior, part: string, fn: string) {
  const { frame, css } = setup({ behavior });
  const element = frame.querySelector(`.rs-gk-${part}`);
  expect(element, part).not.toBeNull();
  const applied = appliedMotion(element as Element, css);
  expect(applied, `${part} in ${behavior}`).toBeDefined();
  const steps = timeline(css, applied?.name ?? "").map((s) => ({
    at: s.at,
    n: amount(s.value, fn),
  }));
  return { seconds: applied?.seconds ?? Number.NaN, steps };
}

const BEHAVIORS: GoshawkBehavior[] = ["flap-glide", "soar", "sky-dance"];

describe("Goshawk", () => {
  describeSpinnerContract(GoshawkSpinner, GOSHAWK_INFO, {
    spec: "054-goshawk",
    scientificName: "Astur gentilis",
    behaviors: { "flap-glide": 3, soar: 6, "sky-dance": 4 },
    morphs: ["normal", "juvenile", "white"],
    primary: "body",
    secondary: "mark",
  });

  it("FR-002, FR-011: the artwork has the parts of the plan and nothing else", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-gk-cov rs-gk-puff": 1,
      "rs-gk-q": 21, // nine feathers in each hand, the feathers of each arm, and the tail
      "rs-gk-b": 12, // bars on the six fingers of each hand
      "rs-gk-line": 1,
      "rs-gk-bars": 1,
      "rs-gk-bend": 2,
      "rs-gk-body": 7, // body, and the lining of each arm, wrist and hand
      "rs-gk-m": 4,
      "rs-gk-cov": 1,
      "rs-gk-foot": 2, // the two feet are one path, the cere the other
      "rs-gk-hem": 1,
      "rs-gk-m rs-gk-cross": 1,
      "rs-gk-m rs-gk-streak": 1,
      "rs-gk-bill": 2, // bill and pupil
      "rs-gk-throat": 1,
      "rs-gk-cap": 1,
      "rs-gk-iris": 1,
      "rs-gk-l": 1,
    });
  });

  it("FR-002: the tail reaches far behind the wings, has four bars, and the wing tips are the widest point", () => {
    const { frame } = setup();
    const ys = (part: string) => {
      const d = frame.querySelector(`.rs-gk-${part}`)?.getAttribute("d") ?? "";
      return [...d.matchAll(/[\d.]+ ([\d.]+)/g)].map((m) => Number(m[1]));
    };
    const tail = frame.querySelector(".rs-gk-tail .rs-gk-q")?.getAttribute("d") ?? "";
    const end = Math.max(...[...tail.matchAll(/[\d.]+ ([\d.]+)/g)].map((m) => Number(m[1])));
    const wing = Math.max(...ys("lift .rs-gk-q"));
    const front = Math.min(...ys("throat"));
    expect((end - wing) / (end - front)).toBeGreaterThan(0.35);
    const bars = (frame.querySelector(".rs-gk-bars")?.getAttribute("d") ?? "").split("M").slice(1);
    expect(bars).toHaveLength(4);
    // All four clear the feet, and end inside the tail, so that in mono they do not cut it into pieces.
    const feet = Math.max(...ys("foot"));
    const [, x = "0", y = "0"] = /H53\.4L([\d.]+) ([\d.]+)/.exec(tail) ?? [];
    for (const bar of bars) {
      const [, top = 0, ...rest] = (bar.match(/[\d.]+/g) ?? []).map(Number);
      const side = 53.4 + ((Number(x) - 53.4) * (top - 52)) / (Number(y) - 52);
      expect(top).toBeGreaterThanOrEqual(feet + 1);
      expect(rest.at(-2)).toBeLessThan(side - 1);
    }
  });

  it("FR-003: the wings are mirror images and move alike in the beats", () => {
    for (const behavior of ["flap-glide", "sky-dance"] as const) {
      const { frame, css } = setup({ behavior });
      const [left, right] = [...frame.querySelectorAll(".rs-gk-lift")];
      expect(left?.outerHTML).toBe(right?.outerHTML);
      expect(left?.parentElement?.getAttribute("transform")).toBe("matrix(-1 0 0 1 100 0)");
      const parts = (wing?: Element) =>
        [...(wing?.querySelectorAll("*") ?? [])].map((part) => appliedMotion(part, css));
      expect(parts(left)).toEqual(parts(right));
    }
  });

  it("FR-004: three beats, then a glide with still wings for more than a third of the cycle", () => {
    const { steps, seconds } = motion("flap-glide", "lift", "scaleX");
    const open = steps.filter((s) => s.n > 1).map((s) => s.at);
    expect(open).toHaveLength(3);
    const [first = 0, second = 0, third = 0] = open;
    expect(second - first).toBeCloseTo(third - second, 1);
    for (const [part, fn] of [
      ["lift", "scaleX"],
      ["lift", "rotate"],
      ["hand", "rotate"],
      ["f", "rotate"],
    ] as const) {
      const curve = motion("flap-glide", part, fn).steps;
      const last = curve.at(-1);
      const still = curve.filter((s) => s.n !== last?.n).at(-1);
      const from = curve.find((s) => s.at > (still?.at ?? 0));
      expect(from?.n, part).toBe(last?.n);
      expect(((100 - (from?.at ?? 100)) / 100) * seconds, part).toBeGreaterThanOrEqual(1.1);
      expect(curve[0]?.n, part).toBe(last?.n);
    }
  });

  it("FR-005: in every beat the wing folds at its joints on the way up and opens on the way down", () => {
    for (const [behavior, beats] of [
      ["flap-glide", 3],
      ["sky-dance", 2],
    ] as const) {
      const arm = motion(behavior, "lift", "rotate").steps;
      const span = motion(behavior, "lift", "scaleX").steps;
      const hand = motion(behavior, "hand", "rotate").steps;
      const fan = motion(behavior, "f", "rotate").steps;
      const at = (steps: typeof arm, time: number) => {
        const found = steps.filter((s) => s.at === time);
        expect(found, `${behavior} ${time}%`).toHaveLength(1);
        return found[0]?.n ?? Number.NaN;
      };
      const folds = arm.filter((s) => s.n === Math.min(...arm.map((step) => step.n)));
      const opens = span.filter((s) => s.n > 1);
      expect(folds, behavior).toHaveLength(beats);
      expect(opens, behavior).toHaveLength(beats);
      const rest = { hand: hand[0]?.n ?? Number.NaN, fan: fan[0]?.n ?? Number.NaN };
      folds.forEach(({ at: up, n }, i) => {
        // Folded: the arm turned forward, the hand swept back against it, its feathers closed.
        expect(n).toBeLessThanOrEqual(-20);
        expect(at(hand, up)).toBeGreaterThan(rest.hand + 20);
        expect(Math.abs(at(fan, up))).toBeLessThan(Math.abs(rest.fan) / 2);
        // Then open, wider than in the glide, and forward again at the bottom of the stroke.
        const open = opens[i]?.at ?? Number.NaN;
        expect(open).toBeGreaterThan(up);
        expect(open).toBeLessThan(folds[i + 1]?.at ?? 100);
        expect(at(hand, open)).toBeLessThan(rest.hand);
        expect(at(fan, open)).toBeLessThan(rest.fan);
        const bottom = arm.find((s) => s.at > open);
        expect(bottom?.n).toBeLessThan(at(arm, open) - 8);
        expect(bottom?.n).toBeGreaterThan(n);
      });
      // The joints do it: the wing is never squeezed to look short.
      expect(Math.min(...span.map((s) => s.n))).toBeGreaterThanOrEqual(0.85);
    }
  });

  it("FR-006: soaring is one full circle, flown forwards, without beats", () => {
    const { frame, css } = setup({ behavior: "soar" });
    const [start, end, ...rest] = timeline(css, "rs-gk-circle");
    expect(rest).toEqual([]);
    expect(amount(end?.value ?? "", "rotate") - amount(start?.value ?? "", "rotate")).toBe(360);
    // Flying up the frame and turning clockwise: the center of the circle is on the bird's right.
    const x = amount(start?.value ?? "", "translate");
    expect(x).toBeLessThanOrEqual(-10);
    expect(end?.value.split(" ").slice(1)).toEqual(start?.value.split(" ").slice(1));
    // The inner wing is the right one: always shorter than the outer, and drawn in at the wrist.
    const both = (part: string, fn: string) =>
      [...frame.querySelectorAll(`.rs-gk-${part}`)].map((wing) =>
        timeline(css, appliedMotion(wing, css)?.name ?? "").map((s) => amount(s.value, fn)),
      );
    const [left = [], right = []] = both("lift", "scaleX"); // the first is the left wing
    expect(Math.max(...right)).toBeLessThan(Math.min(...left) - 0.1);
    const [reach = [], tuck = []] = both("hand", "rotate");
    expect(Math.min(...tuck)).toBeGreaterThan(Math.max(...reach));
    // Neither beats: no joint turns by more than 10 degrees.
    for (const turn of [...both("lift", "rotate"), reach, tuck]) {
      expect(Math.max(...turn) - Math.min(...turn)).toBeLessThan(10);
    }
    // The fingers of the outer wing bend up under the load, and the tail twists to both sides.
    const splay = motion("soar", "left .rs-gk-f", "rotate").steps.map((s) => s.n);
    expect(8 * (Math.max(...splay) - Math.min(...splay))).toBeGreaterThan(10);
    const twist = motion("soar", "tail", "rotate").steps.map((s) => s.n);
    expect(Math.min(...twist)).toBeLessThan(-5);
    expect(Math.max(...twist)).toBeGreaterThan(5);
    // The wing tips stay in the frame all the way round.
    const scale = amount(start?.value ?? "", "scale");
    expect(scale).toBeGreaterThanOrEqual(0.8);
    const tip = (97.4 - 53) * Math.max(...left) + 3;
    const [, y = "0"] = /translate\([^,]+,([\d.]+)px/.exec(start?.value ?? "") ?? [];
    expect(Math.hypot(tip * scale - x, -15 * scale + Number(y))).toBeLessThan(50);
    // The tail is fanned wider than in the other behaviors.
    const fan = (behavior: GoshawkBehavior) =>
      motion(behavior, "tail", "scaleX").steps.map((s) => s.n);
    expect(Math.min(...fan("soar"))).toBeGreaterThan(
      Math.max(...fan("flap-glide"), ...fan("sky-dance")),
    );
  });

  it("FR-007: the coverts are out and the tail is closed before the first beat and until after the last", () => {
    const puff = motion("sky-dance", "puff", "scale").steps;
    const tail = motion("sky-dance", "tail", "scaleX").steps;
    const wing = motion("sky-dance", "lift", "rotate").steps;
    const beating = wing.filter((s) => s.n !== wing[0]?.n).map((s) => s.at);
    const full = puff.filter((s) => s.n > 1).map((s) => s.at);
    const closed = tail.filter((s) => s.n <= 0.5).map((s) => s.at);
    for (const held of [full, closed]) {
      expect(held).toHaveLength(2);
      expect(held[0]).toBeLessThan(beating[0] ?? 0);
      expect(held[1]).toBeGreaterThan(beating.at(-1) ?? 100);
    }
  });

  it("FR-007: its beats are slower and deeper than those of the ordinary flight", () => {
    const beat = (behavior: GoshawkBehavior) => {
      const { seconds, steps } = motion(behavior, "lift", "scaleX");
      const open = steps.filter((s) => s.n > 1).map((s) => s.at);
      const sweep = motion(behavior, "lift", "rotate").steps.map((s) => s.n);
      return {
        period: (((open[1] ?? 0) - (open[0] ?? 0)) / 100) * seconds,
        depth: Math.max(...sweep) - Math.min(...sweep),
        fold: Math.max(...motion(behavior, "hand", "rotate").steps.map((s) => s.n)),
      };
    };
    const [flight, dance] = [beat("flap-glide"), beat("sky-dance")];
    expect(dance.period).toBeGreaterThanOrEqual(flight.period * 1.5);
    expect(dance.depth).toBeGreaterThan(flight.depth * 1.2);
    expect(dance.fold).toBeGreaterThan(flight.fold);
    expect(1 / flight.period).toBeLessThan(2.5); // calm: slower than in life
  });

  it("FR-007, FR-011: the coverts stay folded in the other behaviors", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      for (const puff of frame.querySelectorAll(".rs-gk-puff")) {
        const moves = appliedMotion(puff, css) !== undefined;
        expect(moves).toBe(behavior === "sky-dance");
      }
      expect(css).toMatch(/\.rs-gk-puff\{[^}]*transform:scale\(\.2,\.5\)\}/);
    }
  });

  it("FR-008: the juvenile is streaked lengthwise, the others are barred across", () => {
    const { frame, css } = setup();
    expect(css).toContain(".rs-gk-streak,.rs-gk-m-juvenile .rs-gk-cross{display:none}");
    expect(css).toMatch(/\.rs-gk-m-juvenile \.rs-gk-streak\{display:inline/);
    const d = (part: string) => frame.querySelector(`.rs-gk-${part}`)?.getAttribute("d") ?? "";
    // The streaks are vertical lines; every bar runs from one side to the other at one height.
    expect(d("streak")).toMatch(/^(M[\d.]+ [\d.]+V[\d.]+)+$/);
    for (const bar of d("cross").split("M").slice(1)) {
      const [x0 = 0, y0 = 0, ...rest] = (bar.match(/[\d.]+/g) ?? []).map(Number);
      expect(rest.at(-1)).toBe(y0);
      expect(x0 + (rest.at(-2) ?? 0)).toBeCloseTo(100, 5);
    }
  });

  it("FR-009, FR-011: gray bars without rust in the adult, white coverts, yellow feet and eyes", () => {
    const color = (morph: "normal" | "juvenile" | "white", name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["mark", "bar", "tail", "wing"]) {
      const [red, , blue] = channels(color("normal", name));
      expect(Math.abs(red - blue), name).toBeLessThan(0x18);
    }
    for (const morph of ["normal", "juvenile", "white"] as const) {
      expect(lightness(color(morph, "covert"))).toBeGreaterThan(lightness(color(morph, "wing")));
      for (const name of ["iris", "gold"]) {
        const [red, green, blue] = channels(color(morph, name));
        expect(Math.min(red, green)).toBeGreaterThan(blue + 0x40);
      }
    }
    expect(lightness(color("white", "cap"))).toBeGreaterThan(lightness(color("normal", "body")));
    expect(lightness(color("normal", "cap"))).toBeLessThan(lightness(color("juvenile", "cap")));
  });

  it("the white form keeps a dark edge and dark flight feathers for a white page", () => {
    const { frame, css } = setup({ morph: "white" });
    const light = (name: string) => lightness(frame.style.getPropertyValue(`--rs-${name}`));
    expect(light("edge")).toBeLessThan(light("body") - 300);
    expect(light("wing")).toBeLessThan(light("body") - 150);
    expect(css).toMatch(/\.rs-gk-m-white \.rs-gk-q[^}]*\{stroke-width:1\.2\}/);
  });

  it("FR-010: mono closes the outline in ink and cuts out the pattern", () => {
    for (const morph of ["normal", "juvenile", "white"] as const) {
      const { style } = setup({ morph, variant: "mono" }).frame;
      const ink = ["body", "wing", "edge", "bar", "cap", "throat", "gold", "bill"];
      for (const name of ink) {
        expect(style.getPropertyValue(`--rs-${name}`), name).toBe("var(--rs-ink)");
      }
      for (const name of ["mark", "brow", "tail", "covert", "hem", "iris"]) {
        expect(style.getPropertyValue(`--rs-${name}`), name).toBe("var(--rs-paper)");
      }
    }
    // The paper edge of the body is open at the end, so that the tail stays joined to it.
    const hem = setup().frame.querySelector(".rs-gk-hem")?.getAttribute("d") ?? "";
    expect(hem).not.toContain("Z");
    // The white coverts have a rim of ink, so that they join the body and the tail.
    expect(setup().css).toMatch(/\.rs-gk-cov\{stroke:var\(--rs-edge\)/);
    const ends = hem
      .split("M")
      .slice(1)
      .map((side) => Number((side.match(/[\d.]+/g) ?? []).at(-2)));
    expect((ends[1] ?? 0) - (ends[0] ?? 0)).toBeGreaterThan(2);
  });
});
