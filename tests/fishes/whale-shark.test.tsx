import { describe, expect, it } from "vitest";
import {
  WHALE_SHARK_INFO,
  type WhaleSharkBehavior,
  WhaleSharkSpinner,
} from "../../src/fishes/whale-shark";
import { describeSpinnerContract } from "../contract";
import { channelSum, channels, contrast, spinnerSetup } from "../helpers";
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

// The requirements in specs/082-whale-shark/spec.md that can be verified from where the parts are.

const setup = spinnerSetup(WhaleSharkSpinner);
const BEHAVIORS = ["vertical-feeding", "swim"] as const;
const pose = (behavior: WhaleSharkBehavior, variant?: "mono"): Pose =>
  poseOf(setup({ behavior, variant }).frame);

/** The group whose coordinates are those of the animal: x from the midline, y from the head to the tail. */
const SHARK = ".rs-wk-r";
const HEAD = ".rs-wk-head";
const HEAD_DOTS = ".rs-wk-h .rs-wk-small";
const LIP = ".rs-wk-lip";
const MOUTH = ".rs-wk-mouth";
const DORSAL = ".rs-wk-dorsal";
const OUTFLOW = ".rs-wk-out:not(.rs-wk-draw)";
const TAIL = ".rs-wk-caudal";
const nth = (p: Pose, part: string, i: number): Element => p.all(part)[i] as Element;
const numberOf = (p: Pose, part: Element, property: string, t: Time): number =>
  Number.parseFloat(p.value(part, property, t) ?? "");
/** On which side of the midline each of these parts lies: -1 and 1 for a pair. */
const sidesOf = (p: Pose, part: string): number[] =>
  p
    .all(part)
    .map((one) => Math.sign(p.box(one, "rest").x - 50))
    .sort();
/** The box of a part in the coordinates it is drawn in, a mirror image and all motion left out. */
const drawn = (p: Pose, part: string, i = 0) => boxOf(strokesOf(nth(p, part, i)).flat());
/** How much of the opening of the mouth is seen in front of the upper jaw, in the feeding pose. */
const gape = (p: Pose, t: Time): number => p.box(HEAD, t).top - p.box(MOUTH, t).top;
/** How far the rear end of a gill flap stands out from the midline. */
const flare = (p: Pose, side: number, t: Time): number => {
  const flap = nth(p, ".rs-wk-g", side);
  return Math.abs(p.point(flap, [16.4, 50], t)[0] - p.point(HEAD, [0, 50], t)[0]);
};
/** Where the dash of a stream is on its line, from 0 at its start; undefined if none of it is seen. */
const dash = (p: Pose, line: Element, t: Time): number | undefined => {
  const at = -numberOf(p, line, "stroke-dashoffset", t);
  const stroke = strokesOf(line)[0] ?? [];
  const length = stroke
    .slice(1)
    .reduce((sum, point, i) => sum + distance(point, stroke[i] as typeof point), 0);
  return at > -8 && at < length ? at : undefined;
};

describe("Whale shark", () => {
  describeSpinnerContract(WhaleSharkSpinner, WHALE_SHARK_INFO, {
    spec: "082-whale-shark",
    scientificName: "Rhincodon typus",
    behaviors: { "vertical-feeding": 3.6, swim: 3 },
    morphs: ["normal"],
    primary: "body",
    secondary: "spot",
    paper: ["spot", "mouth", "gill", "eye", "edge"],
  });

  it("FR-001: from the back, mouth, spots and fins together, over more than two thirds of the frame", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      expect(p.box(SHARK, "rest").width).toBeGreaterThan(67);
      // From the back: the dorsal fin and the spots lie over the body
      expect(isOver(nth(p, DORSAL, 0), nth(p, ".rs-wk-body", 0))).toBe(true);
      expect(isOver(nth(p, HEAD_DOTS, 0), nth(p, HEAD, 0))).toBe(true);
    }
  });

  it("FR-002: a broad blunt head, the mouth across its front edge, an eye at each side behind it", () => {
    const p = pose("vertical-feeding");
    const front = strokesOf(nth(p, HEAD, 0))
      .flat()
      .filter(([, y]) => y <= 20.5);
    const widest = drawn(p, HEAD).width;
    // Within two units of its front edge it has most of its width
    expect(boxOf(front).width).toBeGreaterThan(widest * 0.7);
    for (const piece of p.all(".rs-wk-j .rs-wk-body"))
      expect(boxOf(strokesOf(piece).flat()).width).toBeLessThan(widest * 0.8);
    expect(drawn(p, MOUTH).width).toBeGreaterThan(widest * 0.75);
    const { top } = p.box(HEAD, "rest");
    expect(p.box(LIP, "rest").top).toBeLessThan(top);
    expect(sidesOf(p, ".rs-wk-eye")).toEqual([-1, 1]);
    for (const eye of p.all(".rs-wk-eye").map((one) => p.box(one, "rest"))) {
      expect(Math.abs(eye.x - 50)).toBeGreaterThan(widest * 0.4);
      expect(eye.width).toBeLessThan(widest / 8);
      expect(eye.y).toBeGreaterThan(top);
      expect(eye.y).toBeLessThan(top + 10);
    }
    expect(contrast(paintOf(p, ".rs-wk-eye"), paintOf(p, HEAD))).toBeGreaterThan(2);
  });

  it("FR-003: five gill slits on each side, none of them behind the base of the pectoral fin", () => {
    const p = pose("vertical-feeding");
    expect(sidesOf(p, ".rs-wk-slits")).toEqual([-1, 1]);
    const base = p.point(nth(p, ".rs-wk-pectoral", 1), [12, 56.4], "rest")[1];
    for (const slits of p.all(".rs-wk-slits").map((side) => p.strokes(side, "rest"))) {
      expect(slits).toHaveLength(5);
      for (const slit of slits) expect(boxOf(slit).bottom).toBeLessThan(base);
    }
    expect(contrast(paintOf(p, ".rs-wk-slits", "stroke"), paintOf(p, HEAD))).toBeGreaterThan(1.5);
  });

  it("FR-004: large pectoral fins, a dorsal fin set back, a small second one, small pelvic fins", () => {
    const p = pose("vertical-feeding");
    const [first, second] = [drawn(p, DORSAL), drawn(p, ".rs-wk-dorsal2")];
    const pectoral = drawn(p, ".rs-wk-pectoral");
    expect(sidesOf(p, ".rs-wk-pectoral")).toEqual([-1, 1]);
    expect(pectoral.height).toBeGreaterThan(first.height * 1.5);
    expect(first.top).toBeGreaterThan(pectoral.top + 8);
    expect(second.top).toBeGreaterThan(first.bottom);
    expect(second.width * second.height).toBeLessThan((first.width * first.height) / 2);
    const pelvic = strokesOf(nth(p, ".rs-wk-pelvic", 0)).map(boxOf);
    expect(pelvic.map(({ x }) => Math.sign(x)).sort()).toEqual([-1, 1]);
    for (const fin of pelvic) {
      expect(fin.height).toBeLessThan(pectoral.height / 3);
      expect(fin.top).toBeGreaterThan(first.top);
    }
  });

  it("FR-004, FR-005: the dorsal fins and the longer upper lobe of the tail point to the same side", () => {
    const p = pose("vertical-feeding");
    const tail = drawn(p, TAIL);
    for (const fin of [drawn(p, DORSAL), drawn(p, ".rs-wk-dorsal2"), tail])
      expect(-fin.left).toBeGreaterThan(fin.right * 2);
    // The lower lobe is there, and between the two is a fork
    const edge = strokesOf(nth(p, TAIL, 0))
      .flat()
      .filter(([, y]) => y > 88);
    const deepest = (from: number, to: number) =>
      Math.max(...edge.filter(([x]) => x > from && x < to).map(([, y]) => y));
    expect(deepest(4, 9)).toBeGreaterThan(deepest(-1.5, 0) + 2);
    expect(deepest(-20, -12)).toBeGreaterThan(deepest(-1.5, 0) + 2);
  });

  it("FR-006, FR-009: blue-gray with pale spots, smaller on the head, stripes between their rows, and a warm mouth", () => {
    const p = pose("vertical-feeding");
    const [red, green, blue] = channels(paintOf(p, HEAD));
    expect(blue).toBeGreaterThan(green);
    expect(green).toBeGreaterThan(red);
    expect(blue - red).toBeLessThan(90);
    for (const page of ["#ffffff", "#0d1117"])
      expect(contrast(paintOf(p, HEAD), page)).toBeGreaterThan(3);
    for (const marks of [".rs-wk-dots", ".rs-wk-bars"])
      expect(channelSum(paintOf(p, marks, "stroke"))).toBeGreaterThan(650);
    expect(p.opacity(".rs-wk-bars", 0)).toBeGreaterThan(0.5);
    const [warm, ...cold] = channels(paintOf(p, MOUTH)) as [number, number, number];
    expect(warm).toBeGreaterThan(Math.max(...cold));
    expect(channelSum(paintOf(p, MOUTH))).toBeGreaterThan(200);
    for (const side of [0, 1]) {
      const fin = p.strokes(nth(p, ".rs-wk-pectoral", side), 0).flat();
      const dots = p.strokes(nth(p, ".rs-wk-p .rs-wk-dots", side), 0).flat();
      expect(dots.every((point) => isInside(point, fin))).toBe(true);
    }
    const dot = (part: string) => {
      expect(p.value(nth(p, part, 0), "stroke-dasharray", 0)).toMatch(/^0 /);
      return numberOf(p, nth(p, part, 0), "stroke-width", 0);
    };
    expect(dot(".rs-wk-small")).toBeLessThan(dot(".rs-wk-large"));
    const rows = strokesOf(nth(p, ".rs-wk-large", -1 + p.all(".rs-wk-large").length));
    const heights = rows.map((row) => boxOf(row).y);
    expect(boxOf(strokesOf(nth(p, HEAD_DOTS, 0)).flat()).bottom).toBeLessThan(Math.min(...heights));
    strokesOf(nth(p, ".rs-wk-bars", 0)).forEach((bar, i) => {
      expect(boxOf(bar).y).toBeGreaterThan(heights[i] as number);
      expect(boxOf(bar).y).toBeLessThan(heights[i + 1] as number);
    });
  });

  it("FR-007: upright in one place, it opens its mouth once a cycle, wide, and closes it again", () => {
    const p = pose("vertical-feeding");
    for (const t of ["rest" as const, ...moments(3.6)]) {
      expect(turnOf(p.matrix(HEAD, t))).toBeCloseTo(0);
      expect(distance(p.point(HEAD, [0, 34], t), p.point(HEAD, [0, 34], 0))).toBeLessThan(4);
      expect(p.box(TAIL, t).top).toBeGreaterThan(p.box(HEAD, t).bottom);
    }
    const open = runs(moments(3.6), (t) => gape(p, t) > 7).filter(({ is }) => is);
    expect(open).toHaveLength(1);
    expect((open[0]?.to ?? 0) - (open[0]?.from ?? 0)).toBeGreaterThan(0.7);
    expect(gape(p, 0)).toBeLessThan(1);
    expect(gape(p, "rest")).toBeGreaterThan(7);
  });

  it("FR-007: the food crosses the lip while the mouth is open and is gone before it closes", () => {
    const p = pose("vertical-feeding");
    const food = p.all(".rs-wk-food");
    expect(food).toHaveLength(5);
    for (const bit of food) {
      const seen = moments(3.6).filter((t) => p.opacity(bit, t) > 0.5);
      // It starts outside, and ends under the head, which is painted over it
      const outline = (part: string, t: Time) => p.strokes(part, t).flat();
      const at = (t: Time): Point => [p.box(bit, t).x, p.box(bit, t).y];
      const [first = 0, last = 0] = [seen[0], seen.at(-1)];
      expect(isInside(at(first), outline(LIP, first))).toBe(false);
      expect(isInside(at(last), outline(HEAD, last))).toBe(true);
      expect(isOver(nth(p, HEAD, 0), bit)).toBe(true);
      expect(isInside(at("rest"), outline(MOUTH, "rest"))).toBe(true);
      const crossing = seen.filter((t) => isInside(at(t), outline(MOUTH, t)));
      expect(crossing.length).toBeGreaterThan(3);
      for (const t of [...crossing, last]) expect(gape(p, t)).toBeGreaterThan(5);
    }
  });

  it("FR-007: water runs to the mouth while it opens; the gills flare and let it out while it closes", () => {
    const p = pose("vertical-feeding");
    const [into, out] = [p.all(".rs-wk-draw"), p.all(OUTFLOW)];
    expect(sidesOf(p, OUTFLOW)).toEqual([-1, 1]);
    const times = moments(3.6);
    const when = (line: Element) => times.filter((t) => dash(p, line, t) !== undefined);
    const drawing = when(into[0] as Element);
    const letting = when(out[0] as Element);
    expect(Math.min(drawing.length, letting.length)).toBeGreaterThan(10);
    expect(Math.max(...drawing)).toBeLessThan(Math.min(...letting));
    // Until the mouth begins to close, the gills lie on the body; water leaves once it is narrower
    const widestGape = Math.max(...times.map((t) => gape(p, t)));
    const closing = times.filter((t) => gape(p, t) > widestGape * 0.99).at(-1) ?? 0;
    expect(flare(p, 0, closing) - flare(p, 0, 1.2)).toBeLessThan(0.5);
    expect(gape(p, Math.min(...letting))).toBeLessThan(widestGape * 0.9);
    const widest = times.reduce((a, b) => (flare(p, 0, b) > flare(p, 0, a) ? b : a));
    expect(letting).toContain(widest);
    expect(gape(p, widest)).toBeLessThan(gape(p, 1.2) / 3);
    for (const side of [0, 1]) {
      expect(flare(p, side, widest) - flare(p, side, 1.2)).toBeGreaterThan(2);
      expect(flare(p, side, 0.6)).toBeLessThan(flare(p, side, 1.2));
    }
    // The dash only ever runs on, and what comes out leads away from the midline
    for (const line of [...into, ...out]) {
      const seen = when(line).map((t) => dash(p, line, t) as number);
      seen.slice(1).forEach((at, i) => expect(at).toBeGreaterThan(seen[i] as number));
    }
    for (const line of out)
      for (const stroke of p.strokes(line, "rest")) {
        const out = stroke.map(([x]) => Math.abs(x - 50));
        expect(out.at(-1)).toBeGreaterThan((out[0] ?? 50) + 5);
      }
  });

  it("FR-008: in a swim a wave runs to the tail, larger towards its end and last at the tip of its fin, with the mouth closed", () => {
    const p = pose("swim");
    const times = moments(3, 0.02);
    // How far a point on the midline is off the axis of the head end, over one cycle
    const off = (part: string, y: number) =>
      times.map((t) => p.matrix(nth(p, part, 0), t, SHARK)).map(([, , c, , e]) => c * y + e);
    const [trunk, rear] = [off(".rs-wk-j1 .rs-wk-body", 60), off(".rs-wk-j3 .rs-wk-body", 74)];
    const wave = [off(HEAD, 20), trunk, rear, off(TAIL, 83), off(TAIL, 95)];
    const size = wave.map((path) => Math.max(...path) - Math.min(...path));
    size.slice(1).forEach((s, i) => expect(s).toBeGreaterThan(size[i] as number));
    expect(size.at(-1)).toBeGreaterThan(12);
    for (const path of wave) expect(Math.min(...path) * Math.max(...path)).toBeLessThan(0);
    const peaks = wave.slice(1).map((path) => times[path.indexOf(Math.max(...path))] as number);
    peaks.slice(1).forEach((t, i) => {
      const later = (t - (peaks[i] as number) + 3) % 3;
      expect(later).toBeGreaterThan(0);
      expect(later).toBeLessThan(1);
    });
    for (const t of ["rest" as const, ...moments(3, 0.25)]) {
      // The head leads to the upper right
      expect(turnOf(p.matrix(HEAD, t))).toBeGreaterThan(45);
      expect(turnOf(p.matrix(HEAD, t))).toBeLessThan(60);
      expect(p.own(".rs-wk-jaw", t)[3]).toBeLessThan(0.5);
      for (const part of [...p.all(".rs-wk-food"), ...p.all(".rs-wk-out")])
        expect(p.opacity(part, t)).toBe(0);
    }
  });

  it("FR-008: specks pass from front to back, in a swim alone", () => {
    const p = pose("swim");
    const at = (t: number) => numberOf(p, nth(p, ".rs-wk-pass", 0), "stroke-dashoffset", t);
    for (const t of range(0, 2.5, 0.5)) expect(at(t + 0.4)).toBeLessThan(at(t));
    for (const row of p.strokes(".rs-wk-pass", 0)) {
      const [[x, y] = [0, 0], [u, v] = [0, 0]] = [row[0], row.at(-1)];
      expect(u).toBeLessThan(x);
      expect(v).toBeGreaterThan(y);
    }
    expect(p.opacity(".rs-wk-pass", 0)).toBe(1);
    expect(pose("vertical-feeding").opacity(".rs-wk-pass", 0)).toBe(0);
  });

  it("FR-010: in mono a paper line parts the dorsal fin from the body and ends at the outline", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior, "mono");
      const edge = nth(p, ".rs-wk-edge", 0);
      const paper = p.value(nth(p, ".rs-wk-dots", 0), "stroke", 0);
      expect(p.value(edge, "stroke", 0)).toBe(paper);
      expect(p.value(DORSAL, "fill", 0)).not.toBe(paper);
      expect(edge.nextElementSibling).toBe(nth(p, DORSAL, 0));
      // Half of the line lies under the fin
      expect(numberOf(p, edge, "stroke-width", 0)).toBeGreaterThan(1.4);
      const body = [HEAD, ".rs-wk-j1 .rs-wk-body", ".rs-wk-j2 .rs-wk-body"].map((part) =>
        strokesOf(nth(p, part, 0)).flat(),
      );
      for (const point of strokesOf(edge).flat())
        expect(body.some((outline) => isInside(point, outline))).toBe(true);
      expect(p.opacity(".rs-wk-pass", 0)).toBe(0);
    }
  });
});
