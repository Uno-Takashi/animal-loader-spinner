import { describe, expect, it } from "vitest";
import {
  GARDEN_SNAIL_INFO,
  type GardenSnailBehavior,
  type GardenSnailMorph,
  GardenSnailSpinner,
} from "../../src/mollusks/garden-snail";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  dashesOf,
  distance,
  isOver,
  paintOf,
  poseOf,
  range,
} from "../pose";

// The requirements in specs/084-garden-snail/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the stills attached to the PR.

const setup = spinnerSetup(GardenSnailSpinner);
const BEHAVIORS = ["glide", "hide"] as const satisfies readonly GardenSnailBehavior[];
const MORPHS = ["normal", "yellow", "uniform", "albino", "white-body"] as const;
const pose = (
  behavior: GardenSnailBehavior,
  morph?: GardenSnailMorph,
  variant?: "color" | "mono",
): Pose => poseOf(setup({ behavior, morph, variant }).frame);

const SHELL = ".rs-gs-shell";
const FRONT = ".rs-gs-front > .rs-gs-body";
const TAIL = ".rs-gs-tail > .rs-gs-body";
const FAR = ".rs-gs-far .rs-gs-sway";
const NEAR = ".rs-gs-sway:not(.rs-gs-far *)";
const CYCLE = range(0, 6, 0.05);

/** How long an eye tentacle is: from its root to the middle of its tip. */
const reach = (p: Pose, tentacle: string, t: Time): number => {
  const root = p.all(tentacle)[0] as Element;
  const tip = root.querySelector(".rs-gs-tip circle") as Element;
  return distance(p.point(root, [0, 0], t), p.point(tip, [0, -25], t));
};
const eyeSize = (p: Pose, tentacle: string, t: Time): number =>
  Math.abs(p.own(p.all(`${tentacle} .rs-gs-eye`)[0] as Element, t)[0]);

describe("Garden snail", () => {
  describeSpinnerContract(GardenSnailSpinner, GARDEN_SNAIL_INFO, {
    spec: "084-garden-snail",
    scientificName: "Cornu aspersum",
    behaviors: { glide: 6, hide: 6 },
    morphs: ["normal", "yellow", "uniform", "albino", "white-body"],
    primary: "shell",
    secondary: "band",
    sameColorAs: { "white-body": "normal" },
    paper: ["band", "suture", "skin", "eye"],
    paperOf: {
      yellow: ["suture", "skin", "eye"],
      uniform: ["suture", "skin", "eye"],
      albino: ["suture", "skin", "eye"],
    },
  });

  it("FR-001: it faces right, and the body fills most of the width", () => {
    const p = pose("glide");
    expect(p.box(FRONT, "rest").right - p.box(TAIL, "rest").left).toBeGreaterThan(80);
    expect(p.box(FRONT, "rest").right).toBeGreaterThan(p.box(SHELL, "rest").right + 10);
    expect(p.box(TAIL, "rest").left).toBeLessThan(p.box(SHELL, "rest").left - 10);
  });

  it("FR-002: the shell coils to the right: clockwise from the tip to the opening", () => {
    const p = pose("glide");
    // The line is written from the opening to the tip, so it has to wind the other way.
    const line = p.strokes(".rs-gs-suture", "rest")[0] as Point[];
    const [x, y] = p.point(SHELL, [0, 0], "rest");
    let turned = 0;
    const angles = line.slice(0, -2).map(([a, b]) => Math.atan2(b - y, a - x));
    for (const [i, angle] of angles.slice(1).entries()) {
      let step = angle - (angles[i] as number);
      if (step > Math.PI) step -= 2 * Math.PI;
      if (step < -Math.PI) step += 2 * Math.PI;
      expect(step).toBeLessThan(0);
      turned -= step;
    }
    const outer = p.strokes(SHELL, "rest")[0] as Point[];
    expect(turned / (2 * Math.PI)).toBeGreaterThan(1.5);
    // Its last turn, the outline, is widest at the opening, low in front.
    const far = outer.reduce((a, b) => (distance(b, [x, y]) > distance(a, [x, y]) ? b : a));
    expect(far[0]).toBeGreaterThan(x + 20);
    expect(far[1]).toBeGreaterThan(y);
    expect(distance(line[0] as Point, [x, y])).toBeLessThan(0.6 * distance(far, [x, y]));
  });

  it("FR-002: a pale rim on the opening, over the foot, and a dark line above it", () => {
    for (const morph of MORPHS) {
      const p = pose("glide", morph);
      const [rim, shell, seam] = [".rs-gs-lip", SHELL, ".rs-gs-seam"].map((part) =>
        paintOf(p, part, part === SHELL ? "fill" : "stroke"),
      );
      expect(luminance(rim as string)).toBeGreaterThan(luminance(shell as string));
      expect(contrast(rim as string, shell as string), morph).toBeGreaterThan(1.3);
      expect(luminance(seam as string)).toBeLessThan(luminance(shell as string));
      expect(isOver(p.all(".rs-gs-lip")[0] as Element, p.all(FRONT)[0] as Element)).toBe(true);
    }
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of ["rest", 2] as const) {
        const [rim, seam] = [p.box(".rs-gs-lip", t), p.box(".rs-gs-seam", t)];
        for (const above of [rim.y - seam.y, rim.bottom - seam.bottom]) {
          expect(above, `${behavior} at ${t}`).toBeGreaterThan(1);
          expect(above, `${behavior} at ${t}`).toBeLessThan(3);
        }
      }
    }
  });

  it("FR-003: four tentacles, the upper pair long with an eye on the tip, the lower pair short without", () => {
    const p = pose("glide");
    expect(p.all(".rs-gs-stalk")).toHaveLength(2);
    expect(p.all(".rs-gs-eye")).toHaveLength(2);
    expect(p.all(".rs-gs-feel")).toHaveLength(2);
    for (const side of [NEAR, FAR]) {
      expect(reach(p, side, "rest")).toBeGreaterThan(20);
      const eye = p.box(`${side} .rs-gs-eye`, "rest");
      expect(eye.bottom).toBeLessThan(p.box(FRONT, "rest").top - 10);
      expect(contrast(paintOf(p, ".rs-gs-eye"), paintOf(p, FRONT))).toBeGreaterThan(3);
    }
    for (const feeler of p.all(".rs-gs-feel")) {
      const { width, height, y } = p.box(feeler, "rest");
      expect(Math.hypot(width, height)).toBeLessThan(12);
      const head = p.box(FRONT, "rest");
      expect(y).toBeGreaterThan(head.top + 8);
      expect(p.box(feeler, "rest").right).toBeGreaterThan(head.right);
    }
  });

  it("FR-004: gliding, one eye tentacle after the other draws in, and stretches out more slowly", () => {
    const p = pose("glide");
    const long = reach(p, NEAR, 0);
    for (const side of [NEAR, FAR]) {
      const lengths = CYCLE.map((t) => reach(p, side, t));
      expect(Math.min(...lengths)).toBeLessThan(0.2 * long);
    }
    for (const t of CYCLE)
      expect(Math.max(reach(p, NEAR, t), reach(p, FAR, t)), `at ${t}`).toBeGreaterThan(0.95 * long);
    const moving = (from: number, to: number) =>
      range(from, to, 0.05).filter((t) => reach(p, NEAR, t) < 0.95 * long && reach(p, NEAR, t) > 5);
    expect(moving(1.7, 5.9).length).toBeGreaterThan(1.8 * moving(0, 1.6).length);
  });

  it("FR-004: in both behaviors a short tentacle has no eye, nor one that is less than half stretched out", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      const long = reach(p, NEAR, 0);
      for (const side of [NEAR, FAR]) {
        const growing = CYCLE.filter((t) => reach(p, side, t + 0.01) > reach(p, side, t) + 0.001);
        const first = growing.filter((t) => reach(p, side, t) < 0.55 * long);
        expect(first.length).toBeGreaterThan(5);
        const short = CYCLE.filter((t) => reach(p, side, t) < 0.2 * long);
        for (const t of [...short, ...first])
          expect(eyeSize(p, side, t), `${behavior} at ${t}`).toBeLessThan(0.01);
        expect(Math.max(...growing.map((t) => eyeSize(p, side, t)))).toBeCloseTo(1);
      }
    }
  });

  it("FR-005: light waves run forward along the foot, faster than the ground passes backward", () => {
    const p = pose("glide");
    const ground = dashesOf(p, ".rs-gs-ground");
    expect(ground.at(1) - ground.at(0)).toBeLessThan(-2);
    for (const wave of p.all(".rs-gs-wave")) {
      const offset = (t: number) =>
        Number.parseFloat(p.value(wave, "stroke-dashoffset", t) as string);
      expect(offset(0.1) - offset(0.5)).toBeGreaterThan(-(ground.at(0.5) - ground.at(0.1)));
    }
    // Tail and front have a line each; they meet under the shell and reach from the tail to the head.
    const [back, front] = p.all(".rs-gs-wave").map((wave) => p.box(wave, "rest"));
    expect(p.all(".rs-gs-wave")).toHaveLength(2);
    expect(back?.left).toBeLessThan(p.box(SHELL, "rest").left + 5);
    expect(front?.left).toBeLessThan((back?.right ?? 0) + 1);
    expect(front?.right).toBeGreaterThan(p.box(FRONT, "rest").right - 8);
    for (const morph of MORPHS) {
      const of = pose("glide", morph);
      const [wave, body] = [paintOf(of, ".rs-gs-wave", "stroke"), paintOf(of, FRONT)];
      expect(luminance(wave), morph).toBeGreaterThan(luminance(body));
      expect(contrast(wave, body), morph).toBeGreaterThan(1.5);
    }
  });

  it("FR-005: while the head leans, the sole stays level on its line, just above the slime", () => {
    const p = pose("glide");
    const sole = p.box(FRONT, 0).bottom;
    const heads = CYCLE.map((t) => p.point(".rs-gs-front", [83, 60.5], t)[0]);
    expect(Math.max(...heads) - Math.min(...heads)).toBeGreaterThan(1);
    for (const t of CYCLE) {
      expect(p.box(FRONT, t).bottom).toBeCloseTo(sole);
      expect(p.box(TAIL, t).bottom).toBeCloseTo(sole);
    }
    expect(p.box(".rs-gs-trail", 0).y - sole).toBeLessThan(2);
    expect(p.box(".rs-gs-trail", 0).left).toBeLessThan(p.box(TAIL, 0).left + 1);
    expect(p.box(".rs-gs-trail", 0).right).toBeLessThan(p.box(FRONT, 0).right - 10);
  });

  it("FR-006: hiding, tentacles go first, then head and foot, until only the shell is left on the ground", () => {
    const p = pose("hide");
    const long = reach(p, NEAR, 0);
    const width = (t: number) => p.box(FRONT, t).right - p.box(TAIL, t).left;
    expect(reach(p, NEAR, 0.72)).toBeLessThan(0.1 * long);
    expect(reach(p, FAR, 0.72)).toBeLessThan(0.1 * long);
    expect(p.all(".rs-gs-feel")).toHaveLength(2);
    for (const feeler of p.all(".rs-gs-feel")) expect(p.own(feeler, 0.72)[0]).toBeLessThan(0.2);
    expect(width(0.5)).toBeCloseTo(width(0));
    const sunk = p.box(SHELL, 0).y;
    for (const t of range(1.6, 2.8, 0.1)) {
      const shell = p.box(SHELL, t);
      for (const part of [FRONT, TAIL]) {
        expect(p.box(part, t).left).toBeGreaterThan(shell.left);
        expect(p.box(part, t).right).toBeLessThan(shell.right);
        expect(p.box(part, t).height).toBeLessThan(1.5);
      }
      expect(shell.y).toBeGreaterThan(sunk + 11);
      const ground = p.box(".rs-gs-ground", t).y;
      expect(Math.abs((p.painted(".rs-gs-lip", t)?.bottom ?? 0) - ground)).toBeLessThan(1.5);
    }
  });

  it("FR-006: the shell never floats: the body always fills the way from the opening to the ground", () => {
    const p = pose("hide");
    for (const t of CYCLE) {
      const [x, y] = p.point(".rs-gs-lip", [6, 17.8], t);
      const top = Math.min(
        ...[...(p.strokes(FRONT, t)[0] ?? []), ...(p.strokes(TAIL, t)[0] ?? [])]
          .filter(([a]) => Math.abs(a - x) < 14)
          .map(([, b]) => b),
      );
      expect(top, `at ${t}`).toBeLessThan(y + 2.5);
    }
  });

  it("FR-006: coming out, foot and head are first and the tentacles last, slower than it went in", () => {
    const p = pose("hide");
    const long = reach(p, NEAR, 0);
    const right = (t: number) => p.box(FRONT, t).right;
    const out = CYCLE.find((t) => t > 2.5 && right(t) > right(0) - 1) as number;
    expect(reach(p, NEAR, out)).toBeLessThan(0.2 * long);
    for (const feeler of p.all(".rs-gs-feel")) expect(p.own(feeler, out)[0]).toBeLessThan(0.2);
    const stretched = CYCLE.find((t) => t > out && reach(p, NEAR, t) > 0.98 * long) as number;
    expect(stretched).toBeGreaterThan(out + 0.5);
    // How long the front and the tentacle take to draw in and to come out again
    for (const size of [right, (t: number) => reach(p, NEAR, t)]) {
      const steps = (sign: number) =>
        CYCLE.filter((t) => sign * (size(t + 0.05) - size(t)) > 0.05).length;
      expect(steps(-1)).toBeGreaterThan(5);
      expect(steps(1)).toBeGreaterThan(1.3 * steps(-1));
    }
  });

  it("FR-006: while it hides the ground stands still, and so do the waves of the foot", () => {
    const p = pose("hide");
    expect(p.motion(".rs-gs-ground")).toBeUndefined();
    for (const wave of p.all(".rs-gs-wave"))
      for (const t of [1, 3, 5])
        expect(p.value(wave, "stroke-dashoffset", t)).toBe(p.value(wave, "stroke-dashoffset", 0));
  });

  it("FR-006: the marks of the skin are gone while the body is drawn smaller", () => {
    const p = pose("hide");
    const marks = [...p.all(".rs-gs-wave"), ...p.all(".rs-gs-grain")];
    expect(marks).toHaveLength(4);
    for (const mark of marks) {
      expect(p.opacity(mark, 0)).toBe(1);
      const small = CYCLE.filter((t) => p.own(mark.parentElement as Element, t)[0] < 0.9);
      expect(small.length).toBeGreaterThan(20);
      for (const t of small) expect(p.opacity(mark, t), `at ${t}`).toBeLessThan(0.05);
    }
  });

  it("FR-007: normal is yellow-brown with four dark bands that light streaks interrupt", () => {
    for (const morph of ["normal", "white-body"] as const) {
      const p = pose("glide", morph);
      const [shell, band] = [paintOf(p, SHELL), paintOf(p, ".rs-gs-band")];
      const [r, g, b] = channels(shell);
      expect(r).toBeGreaterThan(g);
      expect(g).toBeGreaterThan(1.5 * b);
      expect(contrast(shell, band)).toBeGreaterThan(3);
      expect(p.strokes(".rs-gs-band", "rest")).toHaveLength(4);
      expect(paintOf(p, ".rs-gs-fleck", "stroke")).toBe(shell);
      expect(p.strokes(".rs-gs-fleck", "rest").length).toBeGreaterThanOrEqual(6);
      expect(isOver(p.all(".rs-gs-fleck")[0] as Element, p.all(".rs-gs-band")[0] as Element)).toBe(
        true,
      );
    }
  });

  it("FR-007: the other shells have no bands: yellow, red-brown, or nearly white; only one body is white", () => {
    const of = (morph: GardenSnailMorph) => pose("glide", morph);
    for (const morph of ["yellow", "uniform", "albino"] as const)
      expect(paintOf(of(morph), ".rs-gs-band")).toBe(paintOf(of(morph), SHELL));
    const [r, g, b] = channels(paintOf(of("yellow"), SHELL));
    expect(Math.min(r, g)).toBeGreaterThan(3 * b);
    const [red, green, blue] = channels(paintOf(of("uniform"), SHELL));
    expect(red).toBeGreaterThan(2 * green);
    expect(red).toBeGreaterThan(2 * blue);
    expect(luminance(paintOf(of("uniform"), SHELL))).toBeLessThan(0.12);
    expect(luminance(paintOf(of("albino"), SHELL))).toBeGreaterThan(0.65);
    for (const morph of MORPHS) {
      const body = paintOf(of(morph), FRONT);
      if (morph === "white-body") {
        expect(luminance(body)).toBeGreaterThan(0.6);
        expect(luminance(paintOf(of(morph), ".rs-gs-far .rs-gs-body"))).toBeGreaterThan(0.4);
      } else expect(luminance(body)).toBeLessThan(0.3);
      expect(chroma(body)).toBeLessThan(50);
    }
  });

  it("FR-008: in mono a paper line over the whole opening parts the shell from the foot", () => {
    for (const morph of MORPHS)
      for (const behavior of BEHAVIORS) {
        const p = pose(behavior, morph, "mono");
        const [seam, rim] = [".rs-gs-seam", ".rs-gs-lip"].map((part) => p.box(part, "rest"));
        expect(seam?.width).toBeGreaterThan(0.95 * ((rim?.width ?? 0) - 2));
        expect(Number(p.value(".rs-gs-seam", "stroke-width", "rest"))).toBeGreaterThan(1);
        const shell = p.value(SHELL, "fill", "rest");
        expect(p.value(".rs-gs-seam", "stroke", "rest")).not.toBe(shell);
        expect(p.value(".rs-gs-lip", "stroke", "rest")).toBe(shell);
      }
  });

  it("Edge case: at rest it is out of its shell in both behaviors", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const side of [NEAR, FAR]) {
        expect(reach(p, side, "rest")).toBeGreaterThan(20);
        expect(eyeSize(p, side, "rest")).toBe(1);
      }
      expect(p.box(FRONT, "rest").right).toBeGreaterThan(p.box(SHELL, "rest").right + 10);
    }
  });
});
