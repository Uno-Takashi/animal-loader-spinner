import { describe, expect, it } from "vitest";
import { ORCA_INFO, OrcaSpinner } from "../../src/mammals/orca";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  boxOf,
  expectInFrame,
  expectSeamless,
  isInside,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/072-orca/spec.md that can be verified from the structure and from where the parts are at
// a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(OrcaSpinner);
const CYCLE = 5;
/** One cycle from the moment the orca is under water, in both behaviors. */
const TIMES = moments(CYCLE, 0.05).map((t) => t + 3.85);
/** The surface of the sea: the inner svg cuts the orca off there. */
const SURFACE = Number(setup().svg?.querySelector("svg")?.getAttribute("height"));
const y = (p: Point) => p[1];

/** Points of the artwork, in the coordinates they are drawn in. */
const HEAD_TOP: Point = [0, -70];
const FIN_TIP: Point = [-6, -35];
const FIN_BASE: Point = [0, 0];
const SNOUT: Point = [47.5, 10];
const BLOWHOLE: Point = [30, -1.4];
const MARKS = [".rs-or-throat", ".rs-or-el .rs-or-belly", ".rs-or-er .rs-or-belly"];

function spyHop() {
  const pose = poseOf(setup().frame);
  const [body] = pose.all(".rs-or-up > path.rs-or-body:not(.rs-or-far)");
  const top = (t: Time) => y(pose.point(body as Element, HEAD_TOP, t));
  const eye = (side: "l" | "r") => pose.all(`.rs-or-e${side} .rs-or-eye`)[0] as Element;
  return {
    pose,
    body: body as Element,
    top,
    eye,
    /** The width at which an eye with its patch is seen: 0 on the far side. */
    seen: (side: "l" | "r", t: Time) => pose.own(`.rs-or-e${side}`, t)[0],
    up: TIMES.filter((t) => top(t) < 20),
    under: TIMES.filter((t) => top(t) > SURFACE),
  };
}

function surfacing() {
  const pose = poseOf(setup({ behavior: "surface" }).frame);
  const fin = (p: Point) => (t: Time) => y(pose.point(".rs-or-fin", p, t));
  const head = pose.all(".rs-or-nod .rs-or-body")[0] as Element;
  const snout = (t: Time) => y(pose.point(head, SNOUT, t));
  const out = (at: (t: Time) => number) => TIMES.filter((t) => at(t) < SURFACE);
  return { pose, head, tip: fin(FIN_TIP), base: fin(FIN_BASE), snout, out };
}

const color = (frame: HTMLElement, token: string) => frame.style.getPropertyValue(`--rs-${token}`);

/** The darkest channel of the color painted on a part: near 255 is white. */
const darkest = (pose: Pose, part: string) =>
  Math.min(...channels(pose.value(part, "fill", 0) as string));

describe("Orca", () => {
  describeSpinnerContract(OrcaSpinner, ORCA_INFO, {
    spec: "072-orca",
    scientificName: "Orcinus orca",
    behaviors: { "spy-hop": 5, surface: 5 },
    morphs: ["normal", "white"],
    primary: "body",
    secondary: "belly",
    paper: ["belly", "eye", "saddle", "seam"],
  });

  it("FR-001: nothing of the orca is painted under the surface", () => {
    expect(SURFACE).toBeLessThan(86);
    for (const pose of [spyHop().pose, surfacing().pose])
      for (const shape of pose.all(".rs-or-up *, .rs-or-roll *").filter((e) => e.tagName !== "g"))
        for (const t of TIMES)
          expect(pose.painted(shape, t)?.bottom ?? 0).toBeLessThanOrEqual(SURFACE);
  });

  it("FR-002: the chin is white, and so is a long oval patch right behind each eye", () => {
    const { pose, eye } = spyHop();
    for (const part of MARKS) expect(darkest(pose, part)).toBeGreaterThan(235);
    const patch = pose.box(".rs-or-el .rs-or-belly", 0.5);
    expect(patch.height).toBeGreaterThan(1.8 * patch.width);
    // Behind is down when the head points up
    expect(pose.box(eye("l"), 0.5).bottom).toBeLessThan(patch.top + 1);

    const { pose: level } = surfacing();
    const flank = ".rs-or-nod .rs-or-belly:not(.rs-or-jaw)";
    const [side, front] = [level.box(flank, "rest"), level.box(".rs-or-nod .rs-or-eye", "rest")];
    expect(side.width).toBeGreaterThan(1.5 * side.height);
    expect(front.left).toBeGreaterThan(side.right);
    expect(front.left).toBeLessThan(side.right + 4);
    for (const part of [".rs-or-jaw", flank]) expect(darkest(level, part)).toBeGreaterThan(235);
  });

  it("FR-003, FR-007: the head rises straight up once, stays with both eyes over the water, and sinks", () => {
    const { pose, top, eye, up, under } = spyHop();
    expect(runs(TIMES, (t) => top(t) < SURFACE).map(({ is }) => is)).toEqual([false, true, false]);
    expect(up.length * 0.05).toBeGreaterThan(2);
    expect(under.length * 0.05).toBeLessThan(0.9);
    for (const t of TIMES) {
      const m = pose.matrix(".rs-or-up", t);
      expect(Math.abs(turnOf(m))).toBeLessThan(6);
      expect(m[4]).toBeCloseTo(50, 1);
    }
    for (const t of up)
      for (const side of ["l", "r"] as const)
        expect(pose.box(eye(side), t).bottom).toBeLessThan(SURFACE - 30);
  });

  it("FR-004: it looks to one side, then to the other, and the white chin passes the front between", () => {
    const { pose, seen, top, up } = spyHop();
    const [first, last] = [up[0], up.at(-1)] as [number, number];
    expect(seen("l", first)).toBeGreaterThan(0.8);
    expect(seen("r", first)).toBe(0);
    expect(seen("l", last)).toBe(0);
    expect(seen("r", last)).toBeGreaterThan(0.75);
    const chin = up.map((t) => pose.box(".rs-or-throat", t).x);
    expect(chin[0]).toBeGreaterThan(58);
    expect(chin.at(-1)).toBeLessThan(42);
    chin.slice(1).forEach((x, i) => expect(x).toBeLessThan((chin[i] as number) + 0.8));
    // It faces the other way again only while it is under water
    const back = TIMES.filter((t) => t > last && seen("l", t) > 0);
    expect(back.length).toBeGreaterThan(0);
    for (const t of back) expect(top(t)).toBeGreaterThan(SURFACE);
  });

  it("FR-004: the markings stay on the body while it turns", () => {
    const { pose, body, up } = spyHop();
    for (const t of up) {
      const outline = pose.strokes(body, t)[0] as Point[];
      const box = boxOf(outline);
      const wider = outline.map(([px, py]): Point => [box.x + (px - box.x) * 1.045, py - 0.8]);
      for (const part of MARKS)
        for (const p of pose.strokes(part, t).flat())
          if (y(p) < 80) expect(isInside(p, wider), `${part} at ${t}: ${p}`).toBe(true);
    }
  });

  it("FR-005: two flippers; a line shows the one on the near side, and both stand out from the front", () => {
    const { pose } = spyHop();
    const flipper = (side: "l" | "r", t: Time) => ({
      line: pose.opacity(`.rs-or-n${side} .rs-or-seam`, t),
      box: pose.box(`.rs-or-far.rs-or-f${side}`, t),
    });
    expect([flipper("l", 0.5).line, flipper("r", 0.5).line]).toEqual([1, 0]);
    expect([flipper("l", 2.3).line, flipper("r", 2.3).line]).toEqual([0, 1]);
    expect(flipper("l", 1.4).box.left).toBeLessThan(15);
    expect(flipper("r", 1.4).box.right).toBeGreaterThan(85);
  });

  it("FR-006: rings spread around the body where it comes up and where it goes down, and fade", () => {
    const { pose, top } = spyHop();
    const rings = pose.all(".rs-or-ring");
    const seen = (t: Time) => rings.filter((ring) => pose.opacity(ring, t) > 0.3);
    const over = runs(TIMES, (t) => top(t) < SURFACE)[1];
    for (const t of [(over?.from as number) + 0.1, (over?.to as number) + 0.1]) {
      const [ring] = seen(t);
      expect(ring, `a ring at ${t}`).toBeDefined();
      expect(pose.box(ring as Element, t).x).toBeCloseTo(50, 0);
      const later = pose.box(ring as Element, t + 0.8);
      expect(later.width).toBeGreaterThan(1.2 * pose.box(ring as Element, t).width);
      expect(pose.opacity(ring as Element, t + 0.8)).toBeLessThan(pose.opacity(ring as Element, t));
    }
  });

  it("FR-008: the tip of the fin comes first and goes last, the head between them", () => {
    const { tip, snout, base, out } = surfacing();
    const [tips, heads, backs] = [out(tip), out(snout), out(base)];
    const [first, last] = [(a: number[]) => a[0] as number, (a: number[]) => a.at(-1) as number];
    expect(first(tips)).toBeLessThan(first(heads));
    expect(last(heads)).toBeLessThan(last(backs));
    expect(last(backs)).toBeLessThan(last(tips));
    expect(runs(TIMES, (t) => snout(t) < SURFACE)).toHaveLength(3);
  });

  it("FR-008: the snout points up when the head comes out and down when it goes in", () => {
    const { pose, head, snout, out } = surfacing();
    const heads = out(snout);
    expect(turnOf(pose.matrix(head, heads[0] as number))).toBeLessThan(-10);
    expect(turnOf(pose.matrix(head, heads.at(-1) as number))).toBeGreaterThan(8);
  });

  it("FR-009: the blow starts at the blowhole once the head is out, rises, drifts back and fades", () => {
    const { pose, head, snout } = surfacing();
    const cloud = (t: number) => pose.box(".rs-or-puff", t);
    const seen = TIMES.filter((t) => pose.opacity(".rs-or-puff", t) > 0.02);
    const start = seen[0] as number;
    expect(snout(start)).toBeLessThan(SURFACE);
    const [x, top] = pose.point(head, BLOWHOLE, start + 0.05);
    expect(Math.abs(cloud(start + 0.05).x - x)).toBeLessThan(5);
    expect(Math.abs(cloud(start + 0.05).bottom - top)).toBeLessThan(5);
    expect(cloud(start + 0.3).top).toBeLessThan(cloud(start + 0.05).top - 10);
    expect(cloud(start + 1.3).y).toBeLessThan(cloud(start + 0.6).y - 3);
    expect(cloud(start + 1.3).x).toBeLessThan(cloud(start + 0.6).x - 3);
    expect((seen.at(-1) as number) - start).toBeLessThan(2.2);
  });

  it("FR-010: one dorsal fin, tall and triangular, with the grey saddle behind it", () => {
    const { pose } = surfacing();
    const [fin, saddle] = [pose.box(".rs-or-fin", "rest"), pose.box(".rs-or-saddle", "rest")];
    expect(fin.height).toBeGreaterThan(1.6 * fin.width);
    // Nothing else stands up from the back
    for (const shape of pose.all(".rs-or-roll path:not(.rs-or-fin)"))
      expect(pose.box(shape, "rest").top).toBeGreaterThan(fin.bottom - 0.25 * fin.height);
    expect(saddle.x).toBeLessThan(fin.left);
    const [r, g, b] = channels(pose.value(".rs-or-saddle", "fill", 0) as string);
    expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThan(30);
  });

  it("FR-011: normal is dark with white marks; white is pale and keeps a darker saddle", () => {
    const normal = setup().frame;
    expect(contrast(color(normal, "body"), color(normal, "belly"))).toBeGreaterThan(8);
    const white = setup({ morph: "white" }).frame;
    expect(Math.min(...channels(color(white, "body")))).toBeGreaterThan(190);
    expect(lightness(color(white, "saddle"))).toBeLessThan(lightness(color(white, "body")));
    // The line that keeps it apart from a white page
    expect(contrast(color(white, "edge"), "#ffffff")).toBeGreaterThan(2);
  });

  it("FR-012: in mono the sea is only lines, always there and closing the cut body", () => {
    const mono = (behavior: "spy-hop" | "surface") =>
      poseOf(setup({ behavior, variant: "mono" }).frame);
    for (const behavior of ["spy-hop", "surface"] as const) {
      const pose = mono(behavior);
      for (const sea of pose.all(".rs-or-sea")) expect(pose.opacity(sea, 1)).toBe(0);
      const lines = pose.all(".rs-or-line, .rs-or-ring, .rs-or-wave");
      for (const line of lines) expect(pose.value(line, "fill", 0)).toBe("none");
      for (const t of TIMES)
        expect(Math.max(...lines.map((line) => pose.opacity(line, t))), `${t}`).toBeGreaterThan(
          0.2,
        );
    }
    const { pose: figure, body, top } = spyHop();
    const pose = mono("spy-hop");
    const line = pose.painted(".rs-or-line", 0) as Box;
    expect(line.top).toBeLessThan(SURFACE);
    expect(line.bottom).toBeGreaterThan(SURFACE);
    for (const t of TIMES.filter((t) => top(t) < SURFACE - 8)) {
      const cut = figure.painted(body, t) as Box;
      expect(line.left).toBeLessThan(cut.left);
      expect(line.right).toBeGreaterThan(cut.right);
      expect(pose.opacity(".rs-or-line", t), `${t}`).toBe(1);
    }
  });

  it("FR-012: in mono a line of paper parts each near flipper, and the flipper lies over it", () => {
    const pose = poseOf(setup({ variant: "mono" }).frame);
    for (const [side, t] of Object.entries({ l: 0.5, r: 2.3 })) {
      const [seam, flipper] = pose.all(`.rs-or-n${side} path`) as [Element, Element];
      const width = (part: Element) => Number(pose.value(part, "stroke-width", t));
      expect(pose.value(seam, "stroke", t)).toBe("Canvas");
      expect(width(seam)).toBeGreaterThan(width(flipper) + 1);
    }
  });

  it("SC-002: the whole head is out when the spinner starts", () => {
    const { top } = spyHop();
    expect(top(0)).toBeLessThan(20);
    const { snout, pose } = surfacing();
    expect(snout(0)).toBeLessThan(SURFACE);
    expect(pose.box(".rs-or-nod .rs-or-eye", 0).bottom).toBeLessThan(SURFACE);
  });

  it("SC-003: all of it is in the frame at any time and nothing jumps at the seam", () => {
    for (const behavior of ["spy-hop", "surface"] as const) {
      const pose = poseOf(setup({ behavior }).frame);
      expectInFrame(pose, CYCLE);
      expectSeamless(pose, ".rs-or-wave");
    }
    // The wave has moved by whole waves: it has the same height everywhere
    const { pose } = surfacing();
    const [end, start] = [2.5 - 1e-7, 0].map((t) => pose.strokes(".rs-or-wave", t)[0] as Point[]);
    const repeats = ([x, height]: Point) =>
      end?.some(([u, v]) => Math.hypot(u - x, v - height) < 0.01);
    expect(start?.filter(([x]) => x > 5 && x < 95).every(repeats)).toBe(true);
  });
});
