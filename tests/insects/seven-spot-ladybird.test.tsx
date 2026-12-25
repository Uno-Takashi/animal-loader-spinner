import { describe, expect, it } from "vitest";
import {
  SEVEN_SPOT_LADYBIRD_INFO,
  SevenSpotLadybirdSpinner,
} from "../../src/insects/seven-spot-ladybird";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  boxOf,
  distance,
  expectPlanted,
  expectSeamless,
  isInside,
  isOver,
  pathStrokes,
  poseOf,
  range,
  turnOf,
} from "../pose";

// The requirements in specs/064-seven-spot-ladybird/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(SevenSpotLadybirdSpinner);
const CYCLE = 6;
const TIMES = range(0, CYCLE, 0.05);

/** The spinner in one behavior. The first of a pair of parts is the right one. */
function scene(behavior: "take-off" | "walk") {
  const { frame } = setup({ behavior });
  const pose = poseOf(frame);
  const pair = (selector: string) => pose.all(selector) as [Element, Element];
  const tips = pair(".rs-ld-tip");
  const trunk = pose.all(".rs-ld-trunk")[0] as Element;
  /** The middle of the animal in the frame. */
  const middle = (time: number) => pose.point(trunk, [0, 0], time);
  const legs = pose.all(".rs-ld-leg").map((leg) => ({
    tripod: leg.closest(".rs-ld-a") ? "a" : "b",
    foot: (time: number) => pose.strokes(leg, time).flat().at(-1) as Point,
  }));
  return {
    pose,
    legs,
    trunk,
    wings: pair(".rs-ld-hind"),
    tips,
    cases: pair(".rs-ld-elytron"),
    /** How far a case or a wing is turned out from the back of the animal, in degrees. */
    spread: (part: Element, time: number) => Math.abs(turnOf(pose.own(part, time))),
    /** 1: the tip of the wing continues the wing. -1: it is folded back over it. */
    tip: (time: number) => pose.own(tips[0], time)[3],
    middle,
    /** 1: it moves the way its head points. 0: sideways. */
    headFirst: (time: number) => {
      const [[x, y], [u, v]] = [middle(time), middle(time + 0.05)];
      const [p, q] = pose.point(trunk, [0, -20], time);
      const ahead = (u - x) * (p - x) + (v - y) * (q - y);
      return ahead / Math.hypot(u - x, v - y) / Math.hypot(p - x, q - y);
    },
    /** A point of the frame in the coordinates of the leaf, which is moved and scaled but never turned. */
    onLeaf: ([x, y]: Point, time: number): Point => {
      const [a, , , d, e, f] = pose.matrix(".rs-ld-land", time);
      return [(x - e) / a, (y - f) / d];
    },
  };
}

/** The first time from `from` on when something is true. */
const first = (from: number, is: (time: number) => boolean) =>
  range(from, CYCLE, 0.02).find(is) ?? Number.NaN;

/** The flight, and the times at which its stages begin. */
function flight() {
  const s = scene("take-off");
  const { spread, cases, tip } = s;
  // While it stands, leaf and animal change their size alike
  const ground = s.pose.matrix(".rs-ld-go", 0)[0];
  const nearer = (t: number) => {
    const [a, b] = s.pose.matrix(".rs-ld-go", t);
    return Math.hypot(a, b) / s.pose.matrix(".rs-ld-land", t)[0] / ground;
  };
  const opens = first(0, (t) => spread(cases[0], t) > 1);
  const unfolds = first(0, (t) => tip(t) > -0.98);
  const unfolded = first(unfolds, (t) => tip(t) > 0.99);
  const leaves = first(unfolded, (t) => nearer(t) > 1.01);
  const lands = first(leaves + 0.5, (t) => nearer(t) < 1.01);
  const closed = first(lands, (t) => spread(cases[0], t) < 1);
  const folded = first(closed, (t) => tip(t) < -0.98);
  return { ...s, nearer, opens, unfolds, unfolded, leaves, lands, closed, folded };
}

describe("Seven-spot ladybird", () => {
  describeSpinnerContract(SevenSpotLadybirdSpinner, SEVEN_SPOT_LADYBIRD_INFO, {
    spec: "064-seven-spot-ladybird",
    scientificName: "Coccinella septempunctata",
    behaviors: { "take-off": 6, walk: 6 },
    morphs: ["normal"],
    primary: "body",
    secondary: "spot",
  });

  it("FR-002: three spots on each wing case, and a seventh shared by the two at the front of the seam", () => {
    const S = scene("take-off");
    const spots = S.pose.all(".rs-ld-spot").map((e) => boxOf(S.pose.strokes(e, "rest").flat()));
    const seam = S.pose.point(S.trunk, [0, 0], "rest")[0];
    const halves = spots.filter(
      (b) => Math.min(...[b.left, b.right].map((x) => Math.abs(x - seam))) < 0.01,
    );
    const whole = spots.filter((b) => !halves.includes(b));
    expect(halves).toHaveLength(2);
    expect(whole.filter((b) => b.x < seam)).toHaveLength(3);
    expect(whole.filter((b) => b.x > seam)).toHaveLength(3);
    for (const half of halves) {
      for (const spot of whole) expect(half.top).toBeLessThan(spot.top);
    }
  });

  it("FR-003: a dark pronotum with a white patch in each front corner, and a small head with short antennae", () => {
    const S = scene("take-off");
    const outline = (e: Element) => S.pose.strokes(e, "rest").flat();
    const [head = [], pronotum = []] = S.pose.all(".rs-ld-trunk > .rs-ld-dark").map(outline);
    const plate = boxOf(pronotum);
    const patches = S.pose
      .all(".rs-ld-trunk > .rs-ld-white, .rs-ld-trunk > g:not([class]) > .rs-ld-white")
      .map(outline);
    const corners = patches.filter((points) => points.every((p) => isInside(p, pronotum)));
    expect(corners.map((p) => boxOf(p).x > plate.x)).toEqual([true, false]);
    for (const points of corners) {
      expect(Math.abs(boxOf(points).x - plate.x)).toBeGreaterThan(plate.width / 4);
      expect(boxOf(points).y).toBeLessThan(plate.y);
    }
    const back = S.pose.box(S.cases[0], "rest").width * 2;
    expect(boxOf(head).width).toBeLessThan(plate.width);
    expect(plate.width).toBeLessThan(back);
    const antennae = S.pose.all(".rs-ld-ant");
    expect(antennae).toHaveLength(2);
    for (const a of antennae) expect(S.pose.box(a, "rest").height).toBeLessThan(back / 4);
  });

  it("FR-004: six legs, three to each side of the body, that reach out from under the wing cases", () => {
    const S = scene("take-off");
    expect(S.legs.filter((leg) => leg.tripod === "a")).toHaveLength(3);
    expect(S.legs).toHaveLength(6);
    const backs = S.cases.map((c) => S.pose.strokes(c.querySelector(".rs-ld-case") ?? c, 0).flat());
    const feet = S.legs.map((leg) => leg.foot(0));
    for (const foot of feet) expect(backs.some((back) => isInside(foot, back))).toBe(false);
    const { width, x } = boxOf(backs.flat());
    expect(feet.filter((foot) => foot[0] > x + width / 4)).toHaveLength(3);
    expect(feet.filter((foot) => foot[0] < x - width / 4)).toHaveLength(3);
    // Short: shorter than the back is wide, from the middle on
    for (const foot of feet) expect(distance(foot, S.middle(0))).toBeLessThan(width);
  });

  it("FR-005: it climbs with closed wings, and three legs stand still while the other three step", () => {
    const s = flight();
    expect(s.middle(0)[1] - s.middle(s.opens)[1]).toBeGreaterThan(15);
    for (const [i, from] of [0, 0.3, 0.6, 0.9].entries()) {
      for (const { tripod, foot } of s.legs) {
        const stands = (tripod === "b") === (i % 2 === 0);
        if (stands) expectPlanted(foot, () => 0, { from, to: from + 0.3, slack: 0.05 });
        else expect(foot(from)[1] - foot(from + 0.3)[1]).toBeGreaterThan(8);
      }
    }
    // From the tip on until it leaves, every foot stands on the leaf, and so it does after the landing.
    for (const { foot } of s.legs) {
      const place = (t: number) => s.onLeaf(foot(t), t);
      expectPlanted(place, () => 0, { from: 1.2, to: 2.28, slack: 0.05 });
      expectPlanted(place, () => 0, { from: 4.44, to: CYCLE - 1e-6, slack: 0.05 });
    }
  });

  it("FR-006: cases, hindwings, take-off, landing, cases, hindwings, in this order", () => {
    const s = flight();
    const { opens, unfolds, unfolded, leaves, lands, closed, folded } = s;
    const order = [opens, unfolds, unfolded, leaves, lands, closed, folded];
    expect(order.every(Number.isFinite), `${order}`).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(unfolded - unfolds).toBeLessThan(0.6);
    expect(folded - closed).toBeGreaterThan(0.6);
    // The tips stick out behind the closed cases, and are drawn in step by step.
    const below = (t: number) =>
      Math.max(0, s.pose.box(s.tips[0], t).bottom - s.pose.box(s.cases[0], t).bottom);
    const out = [closed, 5.1, 5.4, folded].map(below);
    expect(out[0]).toBeGreaterThan(8);
    for (const [i, step] of out.entries())
      if (i) expect(step).toBeLessThan((out[i - 1] ?? 0) + 1e-6);
  });

  it("FR-006: folded, the hindwings are out of sight under the wing cases", () => {
    const s = flight();
    for (const elytron of s.cases)
      for (const wing of s.wings) expect(isOver(elytron, wing)).toBe(true);
    const outlines = s.cases.map((e) => e.querySelector(".rs-ld-case") as Element);
    for (const t of [0, s.opens - 0.1, s.folded + 0.05, CYCLE - 0.05]) {
      const backs = outlines.map((e) => s.pose.strokes(e, t).flat());
      const seam = s.middle(t)[0];
      for (const p of s.wings.flatMap((wing) => s.pose.strokes(wing, t).flat())) {
        // On the seam a point is on the line of both cases
        const hidden = Math.abs(p[0] - seam) < 0.3 || backs.some((back) => isInside(p, back));
        expect(hidden, `${p} at ${t}`).toBe(true);
      }
    }
  });

  it("FR-007: in flight the hindwings beat, the cases are held open, and it flies one round to the right", () => {
    const s = flight();
    const times = range(s.leaves, s.lands, 0.02);
    const wing = times.map((t) => s.spread(s.wings[0], t));
    const strokes = wing.filter((w, i) => i && w > 77 !== (wing[i - 1] ?? 0) > 77).length;
    expect(strokes).toBeGreaterThanOrEqual(8);
    for (const t of times) {
      expect(s.spread(s.cases[0], t)).toBeGreaterThan(75);
      expect(s.spread(s.wings[0], t)).toBeCloseTo(s.spread(s.wings[1], t));
    }
    const heading = times.map((t) => turnOf(s.pose.own(".rs-ld-go", t)));
    const turns = heading.map((h, i) => ((h - (heading[i - 1] ?? h) + 540) % 360) - 180);
    expect(Math.min(...turns)).toBeGreaterThan(-0.01);
    expect(turns.reduce((sum, turn) => sum + turn, 0)).toBeGreaterThan(330);
    // A round about a place beside it, not a spin on the spot; and it comes nearer to the viewer.
    const path = boxOf(times.map(s.middle));
    expect(Math.min(path.width, path.height)).toBeGreaterThan(18);
    expect(Math.max(...times.map(s.nearer))).toBeGreaterThan(1.15);
    for (const t of range(2.8, 3.9, 0.1)) expect(s.headFirst(t), `${t}`).toBeGreaterThan(0.8);
  });

  it("FR-008: walking, it goes round the leaf head first, and every foot keeps its place while it stands", () => {
    const s = scene("walk");
    for (const t of range(0, 5.5, 0.5)) {
      expect(s.headFirst(t)).toBeGreaterThan(0.95);
      expect(distance(s.middle(t), [50, 50])).toBeCloseTo(14, 0);
    }
    for (const { tripod, foot } of s.legs) {
      const from = tripod === "b" ? 0.2 : 0;
      for (const start of [from, from + 2]) {
        expectPlanted(foot, () => 0, { from: start, to: start + 0.2 - 1e-6, slack: 0.05 });
      }
    }
    for (const t of TIMES) {
      expect(s.spread(s.cases[0], t)).toBe(0);
      expect(s.tip(t)).toBe(-1);
    }
  });

  it("FR-009: feet that stand are on the leaf, and nothing leaves the frame", () => {
    const f = flight();
    for (const s of [f, scene("walk")]) {
      const leaf = pathStrokes(s.pose.all(".rs-ld-line")[0]?.getAttribute("d") ?? "")[0] ?? [];
      const stands = s === f ? [...range(0, f.leaves, 0.1), ...range(4.5, CYCLE, 0.1)] : TIMES;
      for (const t of stands) {
        for (const { foot } of s.legs)
          expect(isInside(s.onLeaf(foot(t), t), leaf, 0.5), `${t}`).toBe(true);
      }
      for (const t of TIMES) {
        const box = s.pose.box(".rs-ld-go", t);
        expect(Math.min(box.left, box.top), `${t}`).toBeGreaterThan(0.6);
        expect(Math.max(box.right, box.bottom), `${t}`).toBeLessThan(99.4);
      }
    }
  });

  it("FR-010: red cases, near-black spots, white patches, a dark front, and legs that show on the leaf", () => {
    const { pose } = scene("take-off");
    const colors = (selector: string, property = "fill") =>
      pose.all(selector).map((e) => pose.value(e, property, "rest") ?? "");
    const leaf = colors(".rs-ld-leaf")[0] ?? "";
    for (const red of colors(".rs-ld-case")) {
      const [r, g, b] = channels(red);
      expect(r).toBeGreaterThan(200);
      expect(Math.max(g, b)).toBeLessThan(80);
      for (const spot of colors(".rs-ld-spot")) expect(contrast(red, spot)).toBeGreaterThan(3);
    }
    for (const dark of [...colors(".rs-ld-dark"), ...colors(".rs-ld-leg", "stroke")]) {
      expect(Math.max(...channels(dark))).toBeLessThan(80);
      expect(contrast(leaf, dark)).toBeGreaterThan(3);
      for (const patch of colors(".rs-ld-white")) expect(contrast(patch, dark)).toBeGreaterThan(7);
    }
  });

  it("FR-011: mono is ink with paper spots, on the bare outline of a leaf that fades in flight", () => {
    const { frame } = setup({ variant: "mono", color: "#112233", secondaryColor: "#ddeeff" });
    const pose = poseOf(frame);
    const paint = (selector: string, property: string, color: string) => {
      for (const e of pose.all(selector))
        expect(pose.value(e, property, "rest"), selector).toBe(color);
    };
    for (const part of [".rs-ld-case", ".rs-ld-dark", ".rs-ld-back", ".rs-ld-belly", ".rs-ld-wing"])
      paint(part, "fill", "#112233");
    for (const line of [".rs-ld-leg", ".rs-ld-ant", ".rs-ld-line"])
      paint(line, "stroke", "#112233");
    for (const part of [".rs-ld-spot", ".rs-ld-white"]) paint(part, "fill", "#ddeeff");
    for (const part of [".rs-ld-case", ".rs-ld-dark", ".rs-ld-wing"])
      paint(part, "stroke", "#ddeeff");
    paint(".rs-ld-line", "fill", "none");
    expect(frame.querySelector(".rs-ld-leaf, .rs-ld-rib")).toBeNull();
    expect(pose.opacity(".rs-ld-line", 0)).toBe(1);
    expect(pose.opacity(".rs-ld-line", 3)).toBeLessThan(0.4);
  });

  it("FR-013: every motion closes without a jump", () => {
    expectSeamless(scene("take-off").pose);
    expectSeamless(scene("walk").pose);
  });
});
