import { describe, expect, it } from "vitest";
import {
  MOON_JELLYFISH_INFO,
  type MoonJellyfishBehavior,
  type MoonJellyfishMorph,
  MoonJellyfishSpinner,
} from "../../src/jellyfishes/moon-jellyfish";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  apply,
  boxOf,
  distance,
  expectInFrame,
  expectSeamless,
  moments,
  poseOf,
  range,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/066-moon-jellyfish/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(MoonJellyfishSpinner);
const CYCLES = { pulse: 3, turn: 6 } as const;
const BEHAVIORS = ["pulse", "turn"] as const satisfies readonly MoonJellyfishBehavior[];
const pose = (behavior: MoonJellyfishBehavior, morph?: MoonJellyfishMorph): Pose =>
  poseOf(setup({ behavior, morph }).frame);

const BODY = ".rs-mj-al";
const BELL = ".rs-mj-ta";
const ARMS = [1, 2, 3, 4].map((n) => `.rs-mj-a${n}`);
const CROWN = ".rs-mj-cr";
const MARGIN = ".rs-mj-sk";
type Side = "left" | "right";

/** One half of the crown or the margin: the left ones are drawn first. */
const half = (p: Pose, part: string, side: Side): Element =>
  p.all(part)[side === "left" ? 0 : 1] as Element;
/** How far a half of the bell reaches from the axis of the bell. */
const reach = (p: Pose, part: string, side: Side, t: Time): number => {
  const matrix = p.matrix(half(p, part, side), t, BELL);
  const points = strokesOf(half(p, part, side)).flat();
  return Math.max(...points.map((point) => Math.abs(apply(matrix, point)[0])));
};
/** The first moment at which a half has come most of the way in, from `from` on. */
const closed = (p: Pose, part: string, side: Side, from: number): number => {
  const span = range(from, from + 3, 0.02);
  const widths = span.map((t) => reach(p, part, side, t));
  const middle = (Math.max(...widths) + Math.min(...widths)) / 2;
  return span[widths.findIndex((width) => width < middle)] as number;
};
/** Where a row of numbers turns from falling to rising (`low`) or back. */
const turningPoints = (values: number[]): { low: boolean }[] => {
  const steps = values.slice(1).map((value, i) => value - (values[i] as number));
  const moves = steps.filter((step) => Math.abs(step) > 1e-6);
  return moves
    .slice(1)
    .flatMap((step, i) => (step > 0 === (moves[i] as number) > 0 ? [] : [{ low: step > 0 }]));
};
const tilt = (p: Pose, t: Time): number => turnOf(p.matrix(BODY, t));

describe("Moon jellyfish", () => {
  describeSpinnerContract(MoonJellyfishSpinner, MOON_JELLYFISH_INFO, {
    spec: "066-moon-jellyfish",
    scientificName: "Aurelia aurita",
    behaviors: { pulse: 3, turn: 6 },
    morphs: ["normal", "colorless", "red", "blue"],
    primary: "body",
    secondary: "ring",
    paper: ["ring", "rim"],
  });

  it("FR-001: the bell is on top, wider than high at rest, and fills most of the frame", () => {
    const p = pose("pulse");
    const bell = boxOf([...p.all(CROWN), ...p.all(MARGIN)].flatMap((e) => p.strokes(e, 0).flat()));
    expect(bell.width).toBeGreaterThan(80);
    expect(bell.width).toBeGreaterThan(bell.height * 1.5);
    for (const arm of ARMS) expect(p.box(arm, 0).bottom).toBeGreaterThan(bell.bottom + 20);
  });

  it("FR-002: four rings two by two on the crown, each with one gap that faces the middle", () => {
    const p = pose("pulse");
    const rings = p.all(".rs-mj-ho");
    expect(rings).toHaveLength(4);
    const boxes = rings.map((ring) => p.box(ring, 0));
    const middle: Point = [
      boxes.reduce((sum, { x }) => sum + x / 4, 0),
      boxes.reduce((sum, { y }) => sum + y / 4, 0),
    ];
    expect(new Set(boxes.map(({ x, y }) => `${x < middle[0]} ${y < middle[1]}`)).size).toBe(4);
    for (const [i, ring] of rings.entries()) {
      const [line = []] = p.strokes(ring, 0);
      const [from, to] = [line[0], line.at(-1)] as [Point, Point];
      expect(distance(from, to)).toBeGreaterThan(2);
      const gap: Point = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
      const { x, y } = boxes[i] as (typeof boxes)[number];
      expect(distance(gap, middle)).toBeLessThan(distance([x, y], middle));
    }
  });

  it("FR-003: four tapering arms, each one chain that stays under the middle of the bell", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      expect(p.all(".rs-mj-a")).toHaveLength(4);
      for (const t of ["rest" as const, ...range(0, CYCLES[behavior], 0.2)]) {
        for (const arm of ARMS) {
          const pieces = p.all(`${arm} .rs-mj-se`);
          const root = apply(p.matrix(pieces[0] as Element, t, BODY), [0, 0]);
          expect(Math.abs(root[0])).toBeLessThan(reach(p, CROWN, "right", t) / 2);
          expect(root[1]).toBeLessThan(9);
          for (const [i, piece] of pieces.slice(1).entries()) {
            const end = p.point(pieces[i] as Element, [0, 11], t);
            expect(distance(p.point(piece, [0, 0], t), end)).toBeLessThan(1e-6);
          }
        }
      }
      const widths = p
        .all(`${ARMS[0]} .rs-mj-se`)
        .map((piece) => Math.hypot(...p.matrix(piece, 0).slice(0, 2)));
      expect(widths.at(-1)).toBeLessThan((widths[0] as number) * 0.6);
    }
  });

  it("FR-003: the edges of an arm are frilled, in and out on both sides", () => {
    const p = pose("pulse");
    const outline = strokesOf(p.all(".rs-mj-se")[0] as Element).flat();
    for (const side of [-1, 1]) {
      const edge = outline.filter(([x, y]) => x * side > 0 && y > 0 && y < 11);
      expect(turningPoints(edge.map(([x]) => x)).length).toBeGreaterThanOrEqual(2);
    }
  });

  it("FR-004, FR-008: a fringe of short tentacles along the whole margin, none as long as an arm", () => {
    const p = pose("pulse");
    const strands = p.all(".rs-mj-fr").flatMap((fringe) => p.strokes(fringe, 0));
    expect(strands.length).toBeGreaterThanOrEqual(20);
    const margin = boxOf(p.all(MARGIN).flatMap((e) => p.strokes(e, 0).flat()));
    const roots = strands.map(([root]) => (root as Point)[0]).sort((a, b) => a - b);
    expect((roots[0] as number) - margin.left).toBeLessThan(4);
    expect(margin.right - (roots.at(-1) as number)).toBeLessThan(4);
    roots.slice(1).forEach((x, i) => expect(x - (roots[i] as number)).toBeLessThan(6));
    for (const arm of ARMS) {
      for (const strand of strands)
        expect(boxOf(strand).height).toBeLessThan(p.box(arm, 0).height / 2);
    }
  });

  it("FR-005: the edge of the margin has shallow lobes", () => {
    const p = pose("pulse");
    // The outline of the bell, and the line that follows it: both go up between two lobes
    for (const part of [MARGIN, ".rs-mj-rm"]) {
      const edge = strokesOf(half(p, part, "right"))
        .flat()
        .filter(([, y]) => y > 0);
      const dips = turningPoints(edge.map(([, y]) => y)).filter(({ low }) => low);
      expect(dips.length).toBeGreaterThan(0);
    }
  });

  it("FR-006: the crown contracts, the margin follows and tucks in, and the recoil is slower", () => {
    const p = pose("pulse");
    const crown = (t: number) => reach(p, CROWN, "right", t);
    const margin = (t: number) => reach(p, MARGIN, "right", t);
    for (const t of moments(3)) {
      expect(reach(p, CROWN, "left", t)).toBeCloseTo(crown(t), 6);
      expect(reach(p, MARGIN, "left", t)).toBeCloseTo(margin(t), 6);
    }
    expect(closed(p, MARGIN, "right", 0)).toBeGreaterThan(closed(p, CROWN, "right", 0));
    // It stands out like a brim on the way in, and is hidden under the crown when it is tucked in
    expect(margin(0.4) / crown(0.4)).toBeGreaterThan((margin(0) / crown(0)) * 1.1);
    expect(margin(0.8)).toBeLessThan(crown(0.8));
    expect(crown(0.8)).toBeLessThan(crown(0) * 0.8);

    const times = moments(3, 0.02);
    const narrow = times.filter((t) => crown(t) < crown(0) * 0.76);
    const [first, last] = [narrow[0] as number, narrow.at(-1) as number];
    const open = times.find((t) => t > last && crown(t) > crown(0) * 0.99) as number;
    expect(open - last).toBeGreaterThan(first * 1.4);
    // The pause: the last quarter of the cycle, in which the bell keeps its shape
    for (const part of [crown, margin]) {
      const widths = range(2.25, 3, 0.05).map(part);
      expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(part(0) * 0.02);
    }

    const height = (t: number) => p.matrix(BODY, t)[5];
    expect(height(0.8)).toBeLessThan(height(0) - 5);
    expect(height(2.99)).toBeGreaterThan(height(1.8) + 5);
  });

  it("FR-007: in a turn the inside of the bell contracts first and opens last", () => {
    const p = pose("turn");
    const turns: [start: number, inside: Side, outside: Side][] = [
      [0, "left", "right"],
      [3, "right", "left"],
    ];
    for (const [start, inside, outside] of turns) {
      for (const part of [CROWN, MARGIN])
        expect(closed(p, part, inside, start)).toBeLessThan(closed(p, part, outside, start) - 0.15);
      expect(reach(p, CROWN, inside, start + 1.4)).toBeLessThan(
        reach(p, CROWN, outside, start + 1.4) - 2,
      );
    }
  });

  it("FR-007: it first tips back a little, then turns, most of it while it contracts, and swims where it points", () => {
    const p = pose("turn");
    for (const [start, sign] of [
      [0, 1],
      [3, -1],
    ] as const) {
      const at = (t: number) => sign * tilt(p, start + t);
      expect(at(0)).toBeGreaterThan(20);
      expect(at(0.24)).toBeGreaterThan(at(0) + 1);
      expect(at(2)).toBeCloseTo(-at(0), 0);
      expect(at(0) - at(1)).toBeGreaterThan((at(0) - at(2)) / 2);
      const [from, to] = [start, start + 1].map((t) => p.point(BODY, [0, 0], t)) as [Point, Point];
      expect(sign * (to[0] - from[0])).toBeGreaterThan(3);
      expect(to[1]).toBeLessThan(from[1] - 3);
    }
  });

  it("FR-009: the normal form is a pale bluish gray with violet rings and arms; the others red, blue, and gray and white", () => {
    const paint = (morph: MoonJellyfishMorph) => {
      const p = pose("pulse", morph);
      return {
        body: channels(p.value(half(p, CROWN, "left"), "fill", 0) ?? ""),
        ring: channels(p.value(p.all(".rs-mj-ho")[0] as Element, "stroke", 0) ?? ""),
        arms: p.all(".rs-mj-se").map((piece) => channels(p.value(piece, "fill", 0) ?? "")),
      };
    };
    const normal = paint("normal");
    expect(normal.body[2]).toBeGreaterThan(normal.body[0] + 15);
    expect(normal.body[2]).toBeLessThan(normal.body[0] + 50);
    expect(Math.min(...normal.body)).toBeGreaterThan(170);
    for (const [r, g, b] of [normal.ring, ...normal.arms])
      expect(Math.min(r, b)).toBeGreaterThan(g + 30);
    const red = paint("red");
    for (const [r, g, b] of [red.body, red.ring]) expect(r).toBeGreaterThan(Math.max(g, b) + 40);
    const blue = paint("blue");
    for (const [r, g, b] of [blue.body, blue.ring]) expect(b).toBeGreaterThan(Math.max(r, g) + 40);
    const colorless = paint("colorless");
    for (const color of [colorless.body, colorless.ring])
      expect(Math.max(...color) - Math.min(...color)).toBeLessThan(25);
    expect(Math.min(...colorless.body)).toBeGreaterThan(160);
    expect(Math.min(...colorless.ring)).toBeGreaterThan(230);
  });

  it("FR-009: the rings stand out from the bell in every morph", () => {
    for (const { id } of MOON_JELLYFISH_INFO.morphs) {
      const p = pose("pulse", id);
      const ring = p.value(p.all(".rs-mj-ho")[0] as Element, "stroke", 0) ?? "";
      expect(contrast(ring, p.value(half(p, CROWN, "left"), "fill", 0) ?? "")).toBeGreaterThan(1.6);
    }
  });

  it("FR-011: nothing jumps at the seam and nothing leaves the frame", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      expectSeamless(p);
      expectInFrame(p, CYCLES[behavior]);
    }
  });
});
