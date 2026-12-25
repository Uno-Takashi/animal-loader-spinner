import { describe, expect, it } from "vitest";
import {
  HUMBOLDT_PENGUIN_INFO,
  type HumboldtPenguinBehavior,
  HumboldtPenguinSpinner,
} from "../../src/birds/humboldt-penguin";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, spinnerSetup } from "../helpers";

// The requirements in specs/035-humboldt-penguin/spec.md that can be verified from the structure. The
// look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HumboldtPenguinSpinner);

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

/** The number in `<fn>(…)` of a declaration, NaN if it is not there. */
function amount(step: Step | undefined, fn: string): number {
  return Number(new RegExp(`${fn}\\((-?[\\d.]+)`).exec(step?.value ?? "")?.[1]);
}

/** The times of the first and the last keyframe that is away from the value of the first one. */
function away(
  steps: Step[],
  fn: string,
): { from: number; first: number; last: number; to: number } {
  const rest = amount(steps[0], fn);
  const moved = steps.flatMap((step, i) => (amount(step, fn) === rest ? [] : [i]));
  expect(moved.length).toBeGreaterThan(0);
  const [i, j] = [moved[0] ?? 0, moved.at(-1) ?? 0];
  const at = (index: number) => steps[index]?.at ?? Number.NaN;
  return { from: at(i - 1), first: at(i), last: at(j), to: at(j + 1) };
}

/** The path mirrored at the middle of the picture (absolute commands with coordinates in pairs). */
function mirrored(d: string): number[] {
  return (d.match(/[\d.]+/g) ?? []).map((n, i) => (i % 2 === 0 ? 100 - Number(n) : Number(n)));
}

/** The keyframes each part runs in a behavior. */
function motions(behavior: HumboldtPenguinBehavior): Record<string, string | undefined> {
  const { frame, css } = setup({ behavior });
  return Object.fromEntries(
    ["over-r", "over-l", "left", "right", "fl", "fr", "head", "jaw", "chest", "trunk", "bird"].map(
      (part) => {
        const element = frame.querySelector(`.rs-hp-${part}`);
        expect(element, part).not.toBeNull();
        return [part, appliedMotion(element as Element, css)?.name];
      },
    ),
  );
}

describe("Humboldt penguin", () => {
  describeSpinnerContract(HumboldtPenguinSpinner, HUMBOLDT_PENGUIN_INFO, {
    spec: "035-humboldt-penguin",
    scientificName: "Spheniscus humboldti",
    behaviors: { waddle: 2.5, bray: 6, jump: 3 },
    morphs: ["normal", "juvenile"],
    primary: "body",
    secondary: "belly",
  });

  it("FR-001 to FR-004, FR-012: the artwork has the parts of the plan and nothing else", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      const name = shape.getAttribute("class") ?? shape.parentElement?.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-hp-foot rs-hp-left": 1,
      "rs-hp-foot rs-hp-right": 1,
      "rs-hp-flipper rs-hp-fl": 1, // one stiff piece each: no elbow
      "rs-hp-flipper rs-hp-fr": 1,
      "rs-hp-body rs-hp-chest": 1,
      "rs-hp-body rs-hp-throat": 1,
      "rs-hp-body": 3, // lower bill, head, upper bill
      "rs-hp-belly rs-hp-chest": 1,
      "rs-hp-neck rs-hp-throat": 1,
      "rs-hp-band": 1, // one band, not the two of the Magellanic penguin
      "rs-hp-dot": 7,
      "rs-hp-mouth": 1,
      "rs-hp-gape": 1,
      "rs-hp-border": 1,
      "rs-hp-skin": 1,
      "rs-hp-bar": 1,
      "rs-hp-eye": 1,
    });
  });

  it("FR-004: the flippers and the feet are pairs, and the feet stand outside the turning body", () => {
    const { frame } = setup();
    const path = (part: string) => frame.querySelector(`.rs-hp-${part}`)?.getAttribute("d") ?? "";
    for (const [one, other] of [
      ["fl", "fr"],
      ["left", "right"],
    ] as const) {
      const numbers = (path(other).match(/[\d.]+/g) ?? []).map(Number);
      expect(numbers.length).toBeGreaterThan(10);
      mirrored(path(one)).forEach((n, i) => expect(n).toBeCloseTo(numbers[i] ?? Number.NaN, 5));
    }
    for (const foot of frame.querySelectorAll(".rs-hp-foot")) {
      expect(foot.closest(".rs-hp-over-r, .rs-hp-over-l, .rs-hp-trunk")).toBeNull();
    }
    for (const flipper of frame.querySelectorAll(".rs-hp-flipper")) {
      expect(flipper.closest(".rs-hp-over-r .rs-hp-over-l")).not.toBeNull();
    }
  });

  it("FR-005: the body tips over one foot and then the other, and changes foot only when upright", () => {
    const { css } = setup();
    const overRight = timeline(css, "rs-hp-tip-r");
    const overLeft = timeline(css, "rs-hp-tip-l");
    const right = away(overRight, "rotate");
    const left = away(overLeft, "rotate");
    expect(right).toMatchObject({ from: 0, to: 50 });
    expect(left).toMatchObject({ from: 50, to: 100 });
    const peak = (steps: Step[], at: number) =>
      amount(
        steps.find((step) => step.at === at),
        "rotate",
      );
    expect(peak(overRight, right.first)).toBeGreaterThanOrEqual(6);
    expect(peak(overRight, right.first)).toBeLessThanOrEqual(12);
    expect(peak(overLeft, left.first)).toBe(-peak(overRight, right.first));
    // Each pivot is on the ground under the foot it is named after.
    const pivot = (name: string) =>
      Number(new RegExp(`\\.rs-hp-${name}\\{transform-origin:([\\d.]+)px`).exec(css)?.[1]);
    expect(pivot("over-r")).toBe(pivot("right"));
    expect(pivot("over-l")).toBe(pivot("left"));
    expect(pivot("over-r")).toBeGreaterThan(pivot("over-l"));
  });

  it("FR-005, FR-006: a foot is up only while the other carries the body, and is down before it is upright", () => {
    const { css } = setup();
    for (const [foot, tip] of [
      ["step-l", "tip-r"], // the left foot is lifted while the body is over the right one
      ["step-r", "tip-l"],
    ] as const) {
      const step = away(timeline(css, `rs-hp-${foot}`), "translateY");
      const lean = away(timeline(css, `rs-hp-${tip}`), "rotate");
      expect(step.from).toBeGreaterThan(lean.from); // the body leans first
      expect(step.to).toBeLessThanOrEqual(lean.to);
      expect(lean.to - step.to).toBeLessThanOrEqual(5);
      const steps = timeline(css, `rs-hp-${foot}`);
      expect(Math.min(...steps.map((s) => amount(s, "translateY")))).toBeLessThanOrEqual(-4);
      // Everywhere else the foot is exactly in its place: it does not slide.
      for (const s of steps.filter(({ at }) => at <= step.from || at >= step.to)) {
        expect(s.value).toBe("transform:translateY(0) rotate(0deg) scale(1)");
      }
    }
  });

  it("FR-006: the head turns against the body, and the flipper of the lifted side is farther out", () => {
    const { frame, css } = setup();
    const at = (part: string, time: number) => {
      const motion = appliedMotion(frame.querySelector(`.rs-hp-${part}`) as Element, css);
      const steps = timeline(css, motion?.name ?? "");
      const seconds = motion?.seconds ?? Number.NaN;
      const phase = ((time * seconds - (motion?.delay ?? 0)) / seconds) % 1;
      // The nearest keyframe is enough: these swing between two poses.
      const nearest = [...steps].sort(
        (a, b) => Math.abs(a.at / 100 - phase) - Math.abs(b.at / 100 - phase),
      )[0];
      return amount(nearest, "rotate");
    };
    expect(at("head", 0.25)).toBeLessThan(0); // the body is over the right foot, turned clockwise
    expect(at("head", 0.75)).toBeGreaterThan(0);
    expect(Math.abs(at("head", 0.25))).toBeLessThan(9);
    expect(at("fl", 0.25)).toBeGreaterThan(-at("fr", 0.25));
    expect(-at("fr", 0.75)).toBeGreaterThan(at("fl", 0.75));
    expect(at("fl", 0.75)).toBeGreaterThanOrEqual(15); // never folded to the body
  });

  it("FR-007: bill up, then flippers out, calls with the bill up, flippers down, bill down", () => {
    const { css } = setup({ behavior: "bray" });
    const head = away(timeline(css, "rs-hp-skyward"), "rotate");
    const neck = away(timeline(css, "rs-hp-stretch"), "scale");
    const flippers = away(timeline(css, "rs-hp-spread-l"), "rotate");
    const calls = away(timeline(css, "rs-hp-call"), "rotate");
    expect(neck).toEqual(head);
    expect(head.from).toBeLessThan(flippers.from);
    expect(head.first).toBeLessThan(flippers.first);
    expect(calls.from).toBeGreaterThanOrEqual(flippers.first);
    expect(calls.to).toBeLessThanOrEqual(flippers.last + 1);
    expect(flippers.last).toBeLessThan(head.last);
    expect(flippers.to).toBeLessThan(head.to);
    const bill = timeline(css, "rs-hp-skyward").map((step) => amount(step, "rotate"));
    expect(Math.min(...bill)).toBeGreaterThanOrEqual(-100);
    expect(Math.min(...bill)).toBeLessThanOrEqual(-80);
  });

  it("FR-007, FR-009: the open mouth has a hollow front edge, and ink in its corner in mono", () => {
    const edge = (part: string) => {
      const { frame } = setup({ behavior: "bray" });
      const shape = frame.querySelector(`.rs-hp-${part}`);
      expect(shape?.closest(".rs-hp-jaw"), part).not.toBeNull(); // opens with the lower bill
      const d = shape?.getAttribute("d") ?? "";
      const [, start = "", curve = ""] = /([\d. ]+)C([\d. ]+)/.exec(d) ?? [];
      const [x0 = Number.NaN] = start.trim().split(" ").map(Number);
      const [x1 = Number.NaN, , x2 = Number.NaN, , x3 = Number.NaN] = curve.split(" ").map(Number);
      return { tips: Math.min(x0, x3), middle: (x0 + 3 * x1 + 3 * x2 + x3) / 8 };
    };
    const [mouth, gape] = [edge("mouth"), edge("gape")];
    expect(mouth.middle).toBeLessThan(mouth.tips - 1.5);
    expect(gape.middle).toBeGreaterThan(62.4); // past the bare skin, which ends at x 62
    expect(gape.middle).toBeLessThan(mouth.middle - 1); // and mouth is left in front of it
    for (const morph of ["normal", "juvenile"] as const) {
      const color = setup({ morph }).frame.style;
      expect(color.getPropertyValue("--rs-gape")).toBe("var(--rs-skin)");
      const mono = setup({ morph, variant: "mono" }).frame.style;
      expect(mono.getPropertyValue("--rs-gape")).toBe("var(--rs-ink)");
      expect(mono.getPropertyValue("--rs-skin")).toBe("var(--rs-paper)");
    }
  });

  it("FR-007: three calls; at each the bill opens, the chest falls in and the flippers beat down", () => {
    const { css } = setup({ behavior: "bray" });
    const jaw = timeline(css, "rs-hp-call");
    const open = jaw.filter((step) => amount(step, "rotate") > 0).map((step) => step.at);
    expect(open).toHaveLength(6);
    const chest = timeline(css, "rs-hp-heave");
    const flipper = timeline(css, "rs-hp-spread-l");
    const other = timeline(css, "rs-hp-spread-r");
    const out = Math.max(...flipper.map((step) => amount(step, "rotate")));
    expect(out).toBeGreaterThanOrEqual(80);
    expect(out).toBeLessThanOrEqual(90);
    for (let i = 0; i < open.length; i += 2) {
      const during = (step: Step) => step.at >= (open[i] ?? 0) && step.at <= (open[i + 1] ?? 0);
      expect(chest.filter(during).map((step) => amount(step, "scaleX") < 1)).toEqual([true]);
      const beat = flipper.filter(during).map((step) => amount(step, "rotate"));
      expect(beat).toHaveLength(1);
      expect(beat[0]).toBeLessThan(out);
      expect(beat[0]).toBeGreaterThan(out - 30); // slow, small beats: no flapping
    }
    expect(other.map((step) => [step.at, -amount(step, "rotate")])).toEqual(
      flipper.map((step) => [step.at, amount(step, "rotate")]),
    );
  });

  it("FR-008: one jump, with the feet together and the flippers still, between two crouches", () => {
    expect(motions("jump")).toEqual({
      "over-r": undefined,
      "over-l": undefined,
      left: undefined,
      right: undefined,
      fl: undefined,
      fr: undefined,
      head: "rs-hp-look",
      jaw: undefined,
      chest: undefined,
      trunk: "rs-hp-crouch",
      bird: "rs-hp-fly",
    });
    const { css } = setup({ behavior: "jump" });
    const flight = timeline(css, "rs-hp-fly");
    const air = away(flight, "translateY");
    expect(air.first).toBe(air.last); // one peak
    expect(air.first - air.from).toBeCloseTo(air.to - air.first, 5);
    const down = timeline(css, "rs-hp-crouch").filter((step) => amount(step, "translateY") > 0);
    const before = down.filter((step) => step.at < air.from);
    const after = down.filter((step) => step.at > air.to);
    expect(before.length).toBeGreaterThan(0);
    expect(after.length).toBeGreaterThan(0);
    expect(before.length + after.length).toBe(down.length); // never crouched in the air
    // Legs stretched from the moment the feet leave the ground until they are back on it.
    for (const at of [air.from, air.to]) {
      const step = timeline(css, "rs-hp-crouch").find((s) => s.at === at);
      expect(amount(step, "translateY")).toBeLessThan(0);
    }
  });

  it("FR-005 to FR-008: each behavior moves only its own parts", () => {
    const moved = (behavior: HumboldtPenguinBehavior) =>
      Object.entries(motions(behavior))
        .filter(([, name]) => name !== undefined)
        .map(([part]) => part);
    expect(moved("waddle")).toEqual(["over-r", "over-l", "left", "right", "fl", "fr", "head"]);
    expect(moved("bray")).toEqual(["fl", "fr", "head", "jaw", "chest"]);
  });

  it("FR-009, FR-010: only the adult has the breast band; mono keeps it and cuts out the white", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const mono = { variant: "mono" } as const;
    const [ink, paper] = [token(mono, "body"), token(mono, "belly")];
    expect(ink).not.toBe(paper);
    for (const name of ["band", "foot", "eye"]) expect(token(mono, name)).toBe(ink);
    for (const name of ["collar", "skin"]) expect(token(mono, name)).toBe(paper);
    expect(token({}, "band")).toBe("var(--rs-body)");
    expect(token({ morph: "juvenile" }, "band")).toBe("var(--rs-belly)");
    expect(token({ ...mono, morph: "juvenile" }, "band")).toBe(paper);
  });

  it("FR-003, FR-012: the feet are dark, not orange, and the bare skin is pink", () => {
    for (const morph of ["normal", "juvenile"] as const) {
      const style = setup({ morph }).frame.style;
      const rgb = (name: string) =>
        [1, 3, 5].map((i) =>
          Number.parseInt(style.getPropertyValue(`--rs-${name}`).slice(i, i + 2), 16),
        );
      const foot = rgb("foot");
      expect(Math.max(...foot)).toBeLessThan(0x80);
      expect(Math.max(...foot) - Math.min(...foot)).toBeLessThan(0x20);
      const [red = 0, green = 0, blue = 0] = rgb("skin");
      expect(red).toBeGreaterThan(green);
      expect(Math.abs(green - blue)).toBeLessThan(0x20);
    }
  });
});
