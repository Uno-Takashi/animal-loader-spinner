import { describe, expect, it } from "vitest";
import {
  EMPEROR_DRAGONFLY_INFO,
  type EmperorDragonflyBehavior,
  type EmperorDragonflyMorph,
  EmperorDragonflySpinner,
} from "../../src/insects/emperor-dragonfly";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(EmperorDragonflySpinner);
const pose = (
  behavior: EmperorDragonflyBehavior,
  morph: EmperorDragonflyMorph = "male",
  variant?: "mono",
): Pose =>
  poseOf(
    setup({
      behavior,
      morph,
      variant,
      ...(variant && { color: "#101010", secondaryColor: "#fefefe" }),
    }).frame,
  );

const FORE = ".rs-df-fore .rs-df-wing";
const HIND = ".rs-df-hind .rs-df-wing";
const HEAD = ".rs-df-head ellipse.rs-df-thorax";
const THORAX = "path.rs-df-thorax";
const BODY = ".rs-df-body";
const EYES = ".rs-df-eye";
const STEM = ".rs-df-stem";
/** The size of a part as it is drawn, before anything turns it. */
const size = (part: Element) => boxOf(strokesOf(part).flat());
/** The two of a pair, the right one of the insect first. */
const pair = (p: Pose, selector: string) => {
  const both = p.all(selector);
  expect(both).toHaveLength(2);
  return both as [Element, Element];
};
/** Points along a straight line, which has only its two ends in `strokes`. */
const along = ([a, b]: Point[]): Point[] =>
  range(0, 1, 0.05).map((k) => [
    (a?.[0] ?? 0) * (1 - k) + (b?.[0] ?? 0) * k,
    (a?.[1] ?? 0) * (1 - k) + (b?.[1] ?? 0) * k,
  ]);
const nearest = (points: Point[], to: Point) =>
  Math.min(...points.map((point) => distance(point, to)));
/** Where the root of the wings is, and which way the head points: 0 is up, 90 to the right. */
const place = (p: Pose, t: Time) => p.point(".rs-df-bank", [0, 0], t);
const heading = (p: Pose, t: Time) => turnOf(p.matrix(".rs-df-yaw", t));
const middle = (p: Pose, part: Element, t: Time): Point => {
  const { x, y } = p.box(part, t);
  return [x, y];
};
/** The foot of a foreleg: the free end of its shin. */
const foot = (p: Pose, shin: Element, t: Time) => p.point(shin, [1.2, -26.5], t);
const shins = (p: Pose) => pair(p, ".rs-df-shin path");
const widthOf = (p: Pose, part: Element) =>
  Number.parseFloat(p.value(part, "stroke-width", "rest") ?? "");
const width = (p: Pose, part: string) => widthOf(p, p.all(part)[0] as Element);
/** Both of a pair, or all four of the wings, are painted: a line of some width, or a fill. */
const expectLines = (p: Pose, selector: string, count: number, t: Time) => {
  expect(p.all(selector)).toHaveLength(count);
  for (const part of p.all(selector)) {
    expect(p.opacity(part, t)).toBe(1);
    expect(widthOf(p, part)).toBeGreaterThan(0.7);
    expect(p.value(part, "stroke", t)).toMatch(/^#/);
  }
};

describe("Emperor dragonfly", () => {
  describeSpinnerContract(EmperorDragonflySpinner, EMPEROR_DRAGONFLY_INFO, {
    spec: "085-emperor-dragonfly",
    scientificName: "Anax imperator",
    behaviors: { patrol: 4, groom: 5 },
    morphs: ["male", "female"],
    primary: "body",
    secondary: "stripe",
    paper: ["stripe", "seam", "eye", "glint"],
    leavesFrame: ".rs-df-stem", // it runs on above and below
  });

  it("FR-001: from above, over more than half of the frame, both sides alike", () => {
    const p = pose("groom");
    const boxes = [...p.all(".rs-df-wing"), ...p.all(BODY), ...p.all(EYES)].map((part) =>
      p.box(part, "rest"),
    );
    const across =
      Math.max(...boxes.map((box) => box.right)) - Math.min(...boxes.map((box) => box.left));
    expect(across).toBeGreaterThan(65);
    for (const part of [FORE, HIND, EYES]) {
      const [right, left] = pair(p, part).map((side) =>
        p.strokes(side, "rest")[0]?.map((point) => distance(point, place(p, "rest"))),
      );
      right?.forEach((d, i) => expect(d).toBeCloseTo(left?.[i] ?? 0, 1));
    }
  });

  it("FR-002: four long wings, the hind pair broader, each with a yellow front edge and a dark mark near its tip", () => {
    const p = pose("groom");
    for (const [part, name] of [
      [FORE, "fore"],
      [HIND, "hind"],
    ] as const)
      for (const [i, wing] of pair(p, part).entries()) {
        const { width: long, height: deep } = size(wing);
        expect(long).toBeGreaterThan(3 * deep * 0.8);
        const mark = pair(p, `.rs-df-${name} .rs-df-stigma`)[i] as Element;
        const tip = strokesOf(mark)[0]?.[0]?.[0] ?? 0;
        expect(tip).toBeGreaterThan(long * 0.65);
      }
    const [fore, hind] = [FORE, HIND].map((part) => size(p.all(part)[0] as Element));
    expect(hind?.height).toBeGreaterThan((fore?.height ?? 0) * 1.2);
    const [r, g, b] = channels(paintOf(p, ".rs-df-costa", "stroke"));
    expect(Math.min(r, g)).toBeGreaterThan(b + 80);
    expect(contrast(paintOf(p, ".rs-df-stigma", "stroke"), paintOf(p, FORE))).toBeGreaterThan(2.5);
  });

  it("FR-003: a stick of an abdomen, longer than head and thorax, with two claspers at its end", () => {
    const p = pose("groom");
    const pieces = p.all(BODY);
    expect(pieces).toHaveLength(4);
    const ends = p.strokes(".rs-df-clasp", "rest").map((stroke) => stroke.at(-1) as Point);
    expect(ends).toHaveLength(2);
    expectLines(p, ".rs-df-clasp", 1, "rest");
    const last = p.strokes(p.all(BODY)[3] as Element, "rest")[0] as Point[];
    for (const end of ends) expect(isInside(end, last, 1)).toBe(false);
    const [front, waist] = [p.point(HEAD, [0, -22.6], "rest"), p.point(THORAX, [0, 8], "rest")];
    const long = distance(waist, ends[0] as Point);
    expect(long).toBeGreaterThan(distance(front, waist));
    const thick = Math.max(...pieces.slice(1).map((piece) => size(piece).width));
    expect(long).toBeGreaterThan(5 * thick);
  });

  it("FR-004: two large eyes that meet along the midline, neither over the other", () => {
    const p = pose("groom");
    const [right, left] = pair(p, EYES).map((eye) => p.box(eye, "rest"));
    // As drawn, the right one keeps to x above 0 and touches 0 over a length, and the left one is its mirror image
    for (const eye of pair(p, EYES)) {
      const outline = strokesOf(eye)[0] as Point[];
      expect(Math.min(...outline.map(([x]) => x))).toBeCloseTo(0, 1);
      const seam = outline.filter(([x]) => x < 0.05).map(([, y]) => y);
      expect(Math.max(...seam) - Math.min(...seam)).toBeGreaterThan(5);
    }
    expect((right?.right ?? 0) - (left?.left ?? 0)).toBeGreaterThan(p.box(HEAD, "rest").width);
  });

  it("FR-005: a green thorax; the male's abdomen and eyes are blue, the female's green, with a wider brown band", () => {
    const widths: number[] = [];
    for (const morph of ["male", "female"] as const) {
      const p = pose("groom", morph);
      const [r, g, b] = channels(paintOf(p, THORAX));
      expect(g).toBeGreaterThan(Math.max(r, b) + 40);
      for (const part of [BODY, EYES]) {
        const [, green, blue] = channels(paintOf(p, part));
        if (morph === "male") expect(blue).toBeGreaterThan(green + 40);
        else expect(green).toBeGreaterThan(blue + 40);
      }
      const band = channels(paintOf(p, ".rs-df-stripe", "stroke"));
      if (morph === "male") expect(Math.max(...band)).toBeLessThan(110);
      else expect(band[0]).toBeGreaterThan(band[2] + 60);
      expect(contrast(paintOf(p, ".rs-df-stripe", "stroke"), paintOf(p, BODY))).toBeGreaterThan(
        2.5,
      );
      widths.push(width(p, ".rs-df-stripe"));
    }
    const across = size(pose("groom").all(BODY)[1] as Element).width;
    expect(widths[0]).toBeLessThan(across / 3);
    expect(widths[1]).toBeGreaterThan(across / 2);
    expect(widths[1]).toBeLessThan(across * 0.7);
  });

  it("FR-005: the band runs on over every joint, also in a turn, with a tooth on both sides of every segment", () => {
    const p = pose("patrol");
    const bands = p.all(".rs-df-stripe");
    const pieces = p.all(BODY);
    expect(bands).toHaveLength(4);
    expect(pieces).toHaveLength(4);
    for (const t of [0, 1.7, 1.8, 3.8])
      bands.slice(1).forEach((band, i) => {
        // What the next piece leaves of the band before it, and where the next band starts
        const before = along(p.strokes(bands[i] as Element, t)[0] as Point[]);
        const next = p.strokes(pieces[i + 1] as Element, t)[0] as Point[];
        const start = p.strokes(band, t)[0]?.[0] as Point;
        expect(before.some((point) => isInside(point, next))).toBe(true);
        expect(nearest(before, start)).toBeLessThan(0.75);
        expect(isInside(start, next)).toBe(false);
      });
    const teeth = bands.map((band) => strokesOf(band).slice(1).map(boxOf));
    expect(teeth.map((of) => of.length)).toEqual([1, 2, 2, 2]);
    for (const tooth of teeth.flat()) {
      expect(tooth.width).toBeGreaterThan(1.5);
      expect(tooth.left).toBeCloseTo(-tooth.right, 1);
    }
  });

  it("FR-006: it hovers, darts to one side, hovers, turns and darts back", () => {
    const p = pose("patrol");
    const times = moments(4, 0.02);
    /** How fast it flies ahead, to the right or, below 0, to the left; 0 in a turn. */
    const speed = (t: number) =>
      Math.abs(heading(p, t)) > 89 ? (place(p, t + 0.02)[0] - place(p, t)[0]) / 0.02 : 0;
    const darts = runs(times, (t) => Math.sign(Math.round(speed(t) / 45))).filter((run) => run.is);
    expect(darts.map((run) => run.is)).toEqual([1, -1]);
    for (const { is, from, to } of darts) {
      expect(to - from).toBeLessThan(0.6);
      expect(Math.abs(place(p, to)[0] - place(p, from)[0])).toBeGreaterThan(20);
      for (const t of [from, to]) expect(heading(p, t)).toBeCloseTo(90 * is, 1);
      // It hangs in one place before and after
      for (const rest of [
        [from - 0.3, from - 0.1],
        [to + 0.15, to + 0.5],
      ] as const) {
        const [a, b] = rest.map((t) => place(p, (t + 4) % 4)) as [Point, Point];
        expect(distance(a, b)).toBeLessThan(4);
      }
    }
    // Each turn is one swing past "up", never by the tail side
    for (const t of times) expect(Math.abs(heading(p, t))).toBeLessThan(90.01);
    const turns = runs(times, (t) => Math.abs(heading(p, t)) < 85).filter((run) => run.is);
    expect(turns).toHaveLength(2);
    for (const { from, to } of turns) expect(to - from).toBeLessThan(0.8);
  });

  it("FR-007: in a turn the abdomen trails behind and bends the other way for the turn back", () => {
    const p = pose("patrol");
    const pieces = p.all(".rs-df-ring");
    const bend = (t: number) => pieces.reduce((sum, piece) => sum + turnOf(p.own(piece, t)), 0);
    const first = Math.max(...range(1.4, 2, 0.02).map(bend));
    const second = Math.min(...range(3.4, 4, 0.02).map(bend));
    expect(first).toBeGreaterThan(25);
    expect(second).toBeCloseTo(-first, 0);
    // The end of the abdomen last
    const peaks = pieces.map((piece) =>
      range(1.4, 2.1, 0.01).reduce((a, t) =>
        turnOf(p.own(piece, t)) > turnOf(p.own(piece, a)) ? t : a,
      ),
    );
    peaks.slice(1).forEach((t, i) => expect(t).toBeGreaterThan(peaks[i] as number));
    expect(bend(0.6)).toBeCloseTo(0, 1);
  });

  it("FR-008: the wings beat many times a second, the hind pair against the fore pair", () => {
    const p = pose("patrol");
    const [fore, hind] = [".rs-df-fore", ".rs-df-hind"].map((part) => pair(p, part)[0]);
    const swing = (part: Element | undefined, t: number) => turnOf(p.own(part as Element, t));
    for (const part of [fore, hind]) {
      const ups = runs(range(0.005, 0.995, 0.01), (t) => swing(part, t + 0.005) > swing(part, t));
      expect(ups.filter((run) => run.is).length).toBeGreaterThanOrEqual(4);
    }
    for (const t of [0.03, 0.06, 0.09, 0.16, 0.19, 0.22]) {
      const way = (part: Element | undefined) => Math.sign(swing(part, t + 0.01) - swing(part, t));
      expect(way(fore)).toBe(-way(hind));
    }
    const still = pose("groom");
    for (const wing of still.all(".rs-df-fore, .rs-df-hind"))
      expect(still.motion(wing)).toBeUndefined();
  });

  it("FR-009: hangs on a stem behind it, head up, six legs, wings spread flat", () => {
    const p = pose("groom");
    const [stem] = p.all(STEM) as [Element];
    expect(isOver(p.all(THORAX)[0] as Element, stem)).toBe(true);
    for (const t of ["rest", 0, 1, 3] as const) {
      expect(p.opacity(stem, t)).toBe(1);
      expect(Math.abs(turnOf(p.matrix(THORAX, t)))).toBeLessThan(10);
      expect(p.box(HEAD, t).y).toBeLessThan(p.box(THORAX, t).y);
      for (const wing of p.all(".rs-df-wing")) expect(p.box(wing, t).width).toBeGreaterThan(33);
    }
    const legs = p.all(".rs-df-grip").flatMap((leg) => p.strokes(leg, "rest"));
    expect(legs).toHaveLength(4);
    // All six are seen, and hold the stem
    expectLines(p, ".rs-df-grip", 2, "rest");
    expectLines(p, ".rs-df-arm path", 4, "rest");
    const curve = p.strokes(stem, "rest")[0] as Point[];
    const line = curve.slice(1).flatMap((end, i) => along([curve[i] as Point, end]));
    for (const at of [
      ...legs.map((leg) => leg.at(-1) as Point),
      ...shins(p).map((shin) => foot(p, shin, "rest")),
    ])
      expect(nearest(line, at)).toBeLessThan(2.8);
    const flying = pose("patrol");
    for (const part of flying.all(".rs-df-stem, .rs-df-arm, .rs-df-grip"))
      expect(flying.opacity(part, 0)).toBe(0);
  });

  it("FR-010: one foreleg after the other wipes the eye of its side, and the head tilts to it", () => {
    const p = pose("groom");
    const eyes = pair(p, EYES);
    const tilt = (t: number) => turnOf(p.own(".rs-df-head", t));
    for (const [i, shin] of shins(p).entries()) {
      const eye = eyes[i] as Element;
      const on = (t: number) => isInside(foot(p, shin, t), p.strokes(eye, t)[0] ?? [], 1);
      const start = i * 2.5;
      const wiping = moments(5).filter(on);
      expect(wiping.length).toBeGreaterThan(10);
      for (const t of wiping) {
        expect(t).toBeGreaterThan(start);
        expect(t).toBeLessThan(start + 2.4);
        // The other foreleg holds on
        const other = shins(p)[1 - i] as Element;
        expect(distance(foot(p, other, t), foot(p, other, "rest"))).toBeLessThan(0.5);
      }
      // Three strokes from the back of the eye to its front
      const ahead = (t: number) => middle(p, eye, t)[1] - foot(p, shin, t)[1];
      const strokes = runs(
        range(start + 0.6, start + 1.9, 0.02),
        (t) => ahead(t + 0.02) > ahead(t),
      );
      expect(strokes.filter((run) => run.is)).toHaveLength(3);
      expect(tilt(start + 1.2) * (i ? -1 : 1)).toBeGreaterThan(10);
    }
    // The leg keeps clear of the pupil: in mono both are ink
    const pupils = pair(p, ".rs-df-pupil");
    for (const t of moments(5))
      shins(p).forEach((shin, i) => {
        const pupil = p.strokes(pupils[i] as Element, t)[0] as Point[];
        const leg = along(p.strokes(shin, t)[0] as Point[]);
        const gap = Math.min(...pupil.map((point) => nearest(leg, point)));
        expect(gap - (widthOf(p, shin) * 1.1) / 2).toBeGreaterThan(0.5);
      });
    expect(tilt(0)).toBe(0);
    expect(tilt(2.5)).toBeCloseTo(0, 1);
  });

  it("FR-010: a foreleg stays in one piece while it moves", () => {
    const p = pose("groom");
    const thighs = pair(p, ".rs-df-arm > path");
    for (const t of moments(5, 0.1))
      shins(p).forEach((shin, i) => {
        const thigh = p.strokes(thighs[i] as Element, t)[0] as Point[];
        expect(distance(p.point(shin, [13, -15], t), thigh.at(-1) as Point)).toBeLessThan(0.01);
        expect(isInside(thigh[0] as Point, p.strokes(THORAX, t)[0] ?? [], 0.5)).toBe(true);
      });
  });

  it("FR-011: in mono the band, the eyes and the lines on the thorax are paper, the pupils ink, the wings see-through", () => {
    const p = pose("patrol", "male", "mono");
    const paper = paintOf(p, EYES);
    expect(paintOf(p, THORAX)).not.toBe(paper);
    for (const pupil of pair(p, ".rs-df-pupil")) {
      expect(p.value(pupil, "fill", 0)).toBe(paintOf(p, HEAD));
      expect(p.opacity(pupil, 0)).toBe(1);
    }
    expect(paintOf(p, ".rs-df-stripe", "stroke")).toBe("#fefefe");
    expect(paintOf(p, "path.rs-df-seam", "stroke")).toBe(paper);
    expect(width(p, "path.rs-df-seam")).toBeGreaterThan(0.8);
    // The wings are see-through, and keep a solid outline
    expectLines(p, ".rs-df-wing", 4, 0);
    for (const wing of p.all(".rs-df-wing")) {
      expect(Number(p.value(wing, "fill-opacity", 0))).toBeLessThan(0.8);
      expect(p.value(wing, "stroke", 0)).toBe(paintOf(p, HEAD));
    }
  });
});
