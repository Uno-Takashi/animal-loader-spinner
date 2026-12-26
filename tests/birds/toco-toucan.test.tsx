import { describe, expect, it } from "vitest";
import {
  TOCO_TOUCAN_INFO,
  type TocoToucanBehavior,
  TocoToucanSpinner,
} from "../../src/birds/toco-toucan";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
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

// The requirements in specs/083-toco-toucan/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(TocoToucanSpinner);
const CYCLES = { "berry-toss": 4, sleep: 6 } as const;
const BEHAVIORS = Object.keys(CYCLES) as TocoToucanBehavior[];
const pose = (behavior: TocoToucanBehavior, variant?: "mono"): Pose =>
  poseOf(
    setup({
      behavior,
      variant,
      ...(variant && { color: "#101010", secondaryColor: "#fefefe" }),
    }).frame,
  );

const UPPER = ".rs-tu-up .rs-tu-top";
const LOWER = ".rs-tu-down .rs-tu-low";
const SPOT = ".rs-tu-up .rs-tu-tip";
const TRUNK = ".rs-tu-puff";
const TAIL = ".rs-tu-tail .rs-tu-body";
const CROWN = ".rs-tu-crown";
const HELD = ".rs-tu-held";
const RIPE = ".rs-tu-ripe";
const NEAR = ".rs-tu-near .rs-tu-eye";
const FAR = ".rs-tu-far .rs-tu-eye";
const center = (p: Pose, part: string, t: Time): Point => {
  const { x, y } = p.box(part, t);
  return [x, y];
};
/** The tip of the upper bill, and the corner of the mouth, both in the drawing of the bill. */
const TIP: Point = [46, 9.4];
const MOUTH: Point = [9, 3];
const at = (p: Pose, point: Point, t: Time) => p.point(UPPER, point, t);
/** The angle between the halves of the bill. */
const gape = (p: Pose, t: Time) => turnOf(p.own(".rs-tu-down", t)) - turnOf(p.own(".rs-tu-up", t));
/** How far the tip is to the right of the head. */
const ahead = (p: Pose, t: Time) => at(p, TIP, t)[0] - at(p, [0, 0], t)[0];
const size = (p: Pose, part: string | Element, t: Time) =>
  Math.min(p.box(part, t).width, p.box(part, t).height);
const isOrange = (color: string) => {
  const [r, g, b] = channels(color);
  return r > 200 && g > b + 50 && r > g + 50;
};

describe("Toco toucan", () => {
  describeSpinnerContract(TocoToucanSpinner, TOCO_TOUCAN_INFO, {
    spec: "083-toco-toucan",
    scientificName: "Ramphastos toco",
    behaviors: { "berry-toss": 4, sleep: 6 },
    morphs: ["normal"],
    primary: "body",
    secondary: "bill",
    paper: ["line", "bib", "edge", "seam", "tip", "skin"],
  });

  it("FR-001: from the side, facing right, on a branch, over more than three quarters of the frame", () => {
    const p = pose("berry-toss");
    const [tail, bill, branch] = [TAIL, UPPER, ".rs-tu-wood"].map((part) => p.box(part, "rest"));
    expect((bill?.right ?? 0) - (tail?.left ?? 0)).toBeGreaterThan(75);
    expect(bill?.left).toBeGreaterThan(p.box(CROWN, "rest").x);
    expect(branch?.y).toBeGreaterThan(p.box(TRUNK, "rest").bottom);
  });

  it("FR-002: a long, deep, orange bill bent down at the tip, with a dark spot there and a dark band at the base", () => {
    const p = pose("berry-toss");
    const bill = p.box(UPPER, "rest");
    const deep = p.box(LOWER, "rest").bottom - bill.top;
    expect(bill.width).toBeGreaterThan(3 * p.box(".rs-tu-near .rs-tu-skin", "rest").width);
    expect(bill.width).toBeGreaterThan((bill.right - p.box(TAIL, "rest").left) / 3);
    expect(deep).toBeGreaterThan(bill.width / 3);
    expect(at(p, TIP, "rest")[1]).toBeGreaterThan(at(p, MOUTH, "rest")[1] + 4);
    for (const part of [UPPER, LOWER]) expect(isOrange(paintOf(p, part))).toBe(true);
    const [spot, band] = [p.box(SPOT, "rest"), p.box(".rs-tu-band", "rest")];
    expect(spot.x).toBeGreaterThan(bill.left + bill.width * 0.8);
    expect(band.x).toBeLessThan(bill.left + 2);
    expect(band.height).toBeGreaterThan(deep * 0.7);
    for (const dark of [paintOf(p, SPOT), paintOf(p, ".rs-tu-band", "stroke")]) {
      expect(luminance(dark)).toBeLessThan(0.05);
      expect(contrast(dark, paintOf(p, UPPER))).toBeGreaterThan(4);
    }
  });

  it("FR-003: blackish, with a white throat in a rim, white above the tail and red under it", () => {
    const p = pose("berry-toss");
    const body = paintOf(p, TRUNK);
    expect(luminance(body)).toBeLessThan(0.1);
    expect(chroma(body)).toBeLessThan(40);
    expect(contrast(body, "#ffffff")).toBeGreaterThan(5);
    expect(contrast(body, "#0d1117")).toBeGreaterThan(2);
    for (const white of [".rs-tu-throat .rs-tu-bib", ".rs-tu-rump"])
      expect(luminance(paintOf(p, white))).toBeGreaterThan(0.9);
    expect(contrast(paintOf(p, ".rs-tu-rim"), "#ffffff")).toBeGreaterThan(1.4);
    // Under each white part the same outline, with a line that shows around it
    for (const patch of [".rs-tu-throat .rs-tu-", ".rs-tu-cheek.rs-tu-"]) {
      const [rim, white] = [p.all(`${patch}rim`)[0], p.all(`${patch}bib`)[0]] as [Element, Element];
      expect(isOver(white, rim)).toBe(true);
      expect(p.strokes(rim, "rest")).toEqual(p.strokes(white, "rest"));
      expect(Number.parseFloat(p.value(rim, "stroke-width", "rest") ?? "")).toBeGreaterThan(1);
    }
    const [r, g, b] = channels(paintOf(p, ".rs-tu-vent"));
    expect(r).toBeGreaterThan(2 * Math.max(g, b));
    const [rump, vent, tail] = [".rs-tu-rump", ".rs-tu-vent", TAIL].map((part) =>
      p.box(part, "rest"),
    );
    expect(rump?.bottom).toBeLessThan(vent?.bottom ?? 0);
    for (const part of [rump, vent]) expect(part?.left).toBeLessThan(tail?.right ?? 0);
    expect(p.box(".rs-tu-throat .rs-tu-bib", "rest").top).toBeLessThan(p.box(CROWN, "rest").bottom);
  });

  it("FR-004: a dark eye in a narrow blue ring in orange skin", () => {
    const p = pose("berry-toss");
    const [r, g, b] = channels(paintOf(p, ".rs-tu-ring"));
    expect(b).toBeGreaterThan(Math.max(r, g) + 40);
    expect(luminance(paintOf(p, ".rs-tu-eye"))).toBeLessThan(0.03);
    expect(isOrange(paintOf(p, ".rs-tu-skin"))).toBe(true);
    const [eye, ring, skin] = [NEAR, ".rs-tu-near .rs-tu-ring", ".rs-tu-near .rs-tu-skin"].map(
      (part) => p.box(part, "rest").width,
    ) as [number, number, number];
    expect(ring).toBeGreaterThan(eye);
    expect(ring - eye).toBeLessThan(eye / 2);
    expect(skin).toBeGreaterThan(ring * 1.4);
  });

  it("FR-005: blue-gray legs, two toes forward and two back on each foot, that never move", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      const [shanks, feet] = p.all(".rs-tu-leg") as [Element, Element];
      const [r, , b] = channels(paintOf(p, ".rs-tu-leg", "stroke"));
      expect(b).toBeGreaterThan(r + 60);
      const strokes = strokesOf(feet);
      for (const ankle of strokesOf(shanks).map((leg) => leg.at(-1) as Point)) {
        const toes = strokes
          .filter((stroke) => stroke.some((point) => distance(point, ankle) < 0.1))
          .flatMap((stroke) => [stroke[0] as Point, stroke.at(-1) as Point])
          .filter((end) => distance(end, ankle) > 1);
        expect(toes.filter(([x]) => x > ankle[0])).toHaveLength(2);
        expect(toes.filter(([x]) => x < ankle[0])).toHaveLength(2);
      }
      for (const t of moments(CYCLES[behavior], 0.2))
        for (const part of [shanks, feet]) expect(p.matrix(part, t)).toEqual([1, 0, 0, 1, 0, 0]);
    }
  });

  it("FR-006: it bends to the berry, comes up with it, and throws the head up with the bill open", () => {
    const p = pose("berry-toss");
    const times = moments(4);
    /** How far the bill points up. */
    const lift = (t: Time) => at(p, MOUTH, t)[1] - at(p, TIP, t)[1];
    const low = times.reduce((a, b) => (lift(b) < lift(a) ? b : a));
    const high = times.reduce((a, b) => (lift(b) > lift(a) ? b : a));
    expect(low).toBeLessThan(high);
    expect(distance(at(p, TIP, low), center(p, RIPE, 0))).toBeLessThan(5);
    // Hips, neck and head all take part, and turn the other way for the throw
    for (const joint of [".rs-tu-trunk .rs-tu-neck", CROWN]) {
      expect(turnOf(p.own(joint, low))).toBeGreaterThan(5);
      expect(turnOf(p.own(joint, high))).toBeLessThan(-5);
    }
    expect(p.box(CROWN, low).x).toBeGreaterThan(p.box(CROWN, "rest").x + 5);
    expect(gape(p, high)).toBeGreaterThan(15);
    // Under reduced motion it is upright, the bill closed, with both berries on the twig
    expect(turnOf(p.matrix(UPPER, "rest"))).toBe(0);
    expect(gape(p, "rest")).toBe(0);
    expect(p.opacity(HELD, "rest")).toBe(0);
    const berries = p.all(".rs-tu-sprig .rs-tu-berry");
    expect(berries).toHaveLength(2);
    const stems = p.strokes(".rs-tu-stem", "rest").map((stroke) => stroke.at(-1) as Point);
    for (const berry of berries) {
      expect(size(p, berry, "rest") * p.opacity(berry, "rest")).toBeGreaterThan(5);
      const { x, y } = p.box(berry, "rest");
      expect(Math.min(...stems.map((end) => distance(end, [x, y])))).toBeLessThan(3.5);
    }
    // The throw is much faster than the way up from the twig
    const speed = (from: number, to: number) => (lift(to) - lift(from)) / (to - from);
    expect(speed(1.92, 2.16)).toBeGreaterThan(2 * speed(1.2, 1.7));
  });

  it("FR-007: the berry goes from the twig to the tip, between the open halves to the mouth, and grows again", () => {
    const p = pose("berry-toss");
    const seen = (t: number) => p.opacity(HELD, t) > 0;
    const [before, held, after] = runs(moments(4, 0.01), seen);
    expect([before, held, after].map((run) => run?.is)).toEqual([false, true, false]);
    const { from = 0, to = 0 } = held ?? {};
    // It changes from the twig to the bill in one place, and never hangs on both
    expect(distance(center(p, RIPE, from - 0.02), center(p, HELD, from))).toBeLessThan(0.8);
    expect(size(p, RIPE, from + 0.01)).toBeLessThan(0.01);
    /** From the throat, behind the cheek. */
    const inBill = (t: number) => distance(p.point(CROWN, [51, 45], t), center(p, HELD, t));
    const flight = runs(range(from, to, 0.02), (t) => inBill(t) > 43).at(-1);
    expect(flight?.is).toBe(false);
    const start = flight?.from ?? 0;
    expect(start - from).toBeGreaterThan(0.7);
    for (const t of range(from, start - 0.04, 0.05))
      expect(distance(at(p, TIP, t), center(p, HELD, t))).toBeLessThan(6);
    for (const t of range(start, to - 0.02, 0.02)) {
      expect(inBill(t + 0.02)).toBeLessThan(inBill(t));
      expect(gape(p, t)).toBeGreaterThan(9);
      // Between the halves, as long as they are far enough apart to see it
      const berry = center(p, HELD, t);
      if (inBill(t) > 21)
        for (const half of [UPPER, LOWER])
          expect(isInside(berry, p.strokes(half, t)[0] ?? []), `${half} at ${t}`).toBe(false);
    }
    expect(inBill(to)).toBeLessThan(5);
    const [cheek] = p.all(".rs-tu-bib.rs-tu-cheek");
    expect(isOver(cheek as Element, p.all(HELD)[0] as Element)).toBe(true);
    // Only then the bill closes, the swelling runs down and the next berry grows
    expect(gape(p, to + 0.4)).toBe(0);
    const swelling = runs(moments(4), (t) => size(p, ".rs-tu-gulp", t) > 1).filter((run) => run.is);
    expect(swelling).toHaveLength(1);
    expect(swelling[0]?.from).toBeGreaterThan(to);
    expect(center(p, ".rs-tu-gulp", 2.9)[1]).toBeGreaterThan(center(p, ".rs-tu-gulp", 2.6)[1] + 4);
    expect(size(p, RIPE, to)).toBeLessThan(0.01);
    expect(size(p, RIPE, 3.4)).toBeGreaterThan(2);
  });

  it("FR-008: the head turns past the viewer until the bill points backward, and back the same way", () => {
    const p = pose("sleep");
    const views = runs(moments(6, 0.01), (t) => ahead(p, t) < 0);
    expect(views.map((view) => view.is)).toEqual([false, true, false]);
    // Both times it passes the viewer: both eyes, one on each side of a bill that is as deep as ever
    for (const front of views.slice(1).map((view) => view.from)) {
      const face = p.box(".rs-tu-base .rs-tu-top", front);
      expect(face.width).toBeGreaterThan(8);
      expect(face.height).toBeGreaterThan(15);
      expect(p.opacity(".rs-tu-base .rs-tu-top", front)).toBe(1);
      expect(p.box(NEAR, front).right).toBeLessThan(face.left);
      expect(p.box(FAR, front).left).toBeGreaterThan(face.right);
      for (const eye of [NEAR, FAR]) expect(size(p, eye, front)).toBeGreaterThan(1);
    }
    // Never without a bill, from the side or from the front
    const seen = (part: string, t: Time) => p.box(part, t).width * p.opacity(part, t);
    for (const t of moments(6, 0.02))
      expect(
        Math.max(seen(UPPER, t), seen(".rs-tu-base .rs-tu-top", t)),
        `at ${t}`,
      ).toBeGreaterThan(8);
  });

  it("FR-008: asleep, the bill lies along the back, the tail leans over it, and the eyes are closed", () => {
    const p = pose("sleep");
    for (const t of ["rest" as const, 2.5, 3, 4]) {
      expect(ahead(p, t)).toBeLessThan(-30);
      // It lies along the back: the tip above the rump, the lower edge on the body, the flank free below it
      const [tip, rump, trunk] = [at(p, TIP, t), p.box(".rs-tu-rump", t), p.box(TRUNK, t)];
      expect(tip[1]).toBeLessThan(rump.y);
      expect(Math.abs(tip[0] - rump.x)).toBeLessThan(12);
      const outline = p.strokes(TRUNK, t)[0] ?? [];
      const edge = range(16, 36, 4).map((x) => p.point(LOWER, [x, 10], t));
      expect(edge.filter((point) => isInside(point, outline)).length).toBeGreaterThan(3);
      expect(p.box(LOWER, t).bottom).toBeLessThan(trunk.top + trunk.height / 3);
      // The tail rises behind the bill and leans over it to the head
      const [root, end] = [p.point(TAIL, [23, 79], t), p.point(TAIL, [9.4, 93], t)];
      expect(end[1]).toBeLessThan(p.box(UPPER, t).top);
      expect(end[0]).toBeGreaterThan(root[0] + 5);
      expect(isOver(p.all(UPPER)[0] as Element, p.all(TAIL)[0] as Element)).toBe(true);
      expect(size(p, ".rs-tu-far .rs-tu-lid circle", t)).toBeGreaterThan(5.5);
      expect(p.own(".rs-tu-near", t)[0]).toBe(0);
    }
    expect(size(p, ".rs-tu-far .rs-tu-lid circle", 0.1)).toBeLessThan(0.01);
    // Three breaths
    const wide = (t: number) => p.box(TRUNK, t).width;
    const asleep = range(2, 4.4, 0.05);
    const breaths = runs(asleep, (t) => wide(t + 0.05) > wide(t)).filter((run) => run.is);
    expect(breaths.length).toBeGreaterThanOrEqual(3);
  });

  it("FR-009: all the bill is orange, dark or a line, and only the head that sleeps turns", () => {
    const p = pose("berry-toss");
    const paints = [".rs-tu-up", ".rs-tu-down", ".rs-tu-base", ".rs-tu-end"].flatMap((half) =>
      p.all(`${half} path, ${half} ellipse, ellipse${half}`).map((part) => {
        const fill = p.value(part, "fill", 0) ?? "";
        return fill === "none" ? (p.value(part, "stroke", 0) ?? "") : fill;
      }),
    );
    for (const paint of paints) {
      const [r, , b] = channels(paint);
      expect(r > b + 100 || luminance(paint) < 0.05, paint).toBe(true);
    }
    for (const t of moments(4, 0.25)) expect(p.own(".rs-tu-near", t)[0]).toBe(1);
  });

  it("FR-010: in mono paper lines part the bill from body and tail while it lies on the back", () => {
    const p = pose("sleep", "mono");
    const paper = paintOf(p, ".rs-tu-throat .rs-tu-bib");
    expect(paintOf(p, TRUNK)).toBe(paintOf(p, UPPER));
    expect(paintOf(p, TRUNK)).not.toBe(paper);
    for (const line of [".rs-tu-down .rs-tu-hem", ".rs-tu-ridge"]) {
      expect(paintOf(p, line, "stroke")).toBe(paper);
      expect(Number.parseFloat(p.value(line, "stroke-width", 3) ?? "")).toBeGreaterThan(0.8);
      expect(p.box(line, 3).width).toBeGreaterThan(20);
      for (const t of ["rest" as const, 2, 3, 4]) expect(p.opacity(line, t)).toBe(1);
      expect(p.opacity(line, 0)).toBe(0);
      expect(pose("berry-toss", "mono").opacity(line, 1)).toBe(0);
    }
  });
});
