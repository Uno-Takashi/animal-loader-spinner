import { describe, expect, it } from "vitest";
import {
  AMERICAN_FLAMINGO_INFO,
  type AmericanFlamingoBehavior,
  AmericanFlamingoSpinner,
} from "../../src/birds/american-flamingo";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  apply,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isInside,
  isOver,
  paintOf,
  poseOf,
  turnOf,
} from "../pose";

// The requirements in specs/063-american-flamingo/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(AmericanFlamingoSpinner);
const BEHAVIORS = AMERICAN_FLAMINGO_INFO.behaviors.map(({ id }) => id);

/** Points of a leg and of the head, in the coordinates they are drawn in. */
const HIP: Point = [42, 50];
const ANKLE: Point = [42, 72.6];
const SOLE: Point = [42, 95.2];
const TOE: Point = [48, 95.8];
const CROWN: Point = [1.4, -4.3];
const BILL_TIP: Point = [10.4, 11.8];

/** The spinner in one behavior, with times as shares of its cycle. */
function scene(behavior: AmericanFlamingoBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const seconds = AMERICAN_FLAMINGO_INFO.behaviors.find((b) => b.id === behavior)?.cycleSeconds;
  const at = (share: Time) => (share === "rest" ? share : share * (seconds ?? Number.NaN));
  const point = (selector: string, p: Point) => (t: Time) => pose.point(selector, p, at(t));
  const leg = (side: "near" | "far") => ({
    hip: point(`.rs-fg-${side} .rs-fg-thigh`, HIP),
    ankle: point(`.rs-fg-${side} .rs-fg-shank`, ANKLE),
    sole: point(`.rs-fg-${side} .rs-fg-foot`, SOLE),
    toe: point(`.rs-fg-${side} .rs-fg-foot`, TOE),
  });
  return {
    pose,
    at,
    legs: [leg("near"), leg("far")] as const,
    crown: point(".rs-fg-head", CROWN),
    bill: point(".rs-fg-head", BILL_TIP),
    /** The groups of the neck, from the root to the head. */
    neck: pose.all(".rs-fg-root,.rs-fg-n1,.rs-fg-n2,.rs-fg-n3"),
  };
}

const SHARES = Array.from({ length: 100 }, (_, i) => i / 100);
const between = (from: number, to: number) => SHARES.filter((t) => t >= from && t <= to);
/** The colors of the parts of a morph. */
const look = (morph: "adult" | "juvenile") => {
  const pose = poseOf(setup({ morph }).frame);
  return {
    body: paintOf(pose, ".rs-fg-body,.rs-fg-skull"),
    neck: paintOf(pose, ".rs-fg-neck", "stroke"),
    wing: paintOf(pose, ".rs-fg-wing"),
    leg: paintOf(pose, ".rs-fg-near .rs-fg-leg", "stroke"),
    foot: paintOf(pose, ".rs-fg-near .rs-fg-foot"),
    far: paintOf(pose, ".rs-fg-far .rs-fg-leg", "stroke"),
    bill: paintOf(pose, ".rs-fg-bill"),
    mid: paintOf(pose, ".rs-fg-mid"),
    tip: paintOf(pose, ".rs-fg-tip"),
    eye: paintOf(pose, ".rs-fg-iris"),
    pupil: paintOf(pose, ".rs-fg-pupil"),
  };
};
const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
/** The surface of the water, read from the line it is drawn with. */
const surface = () => {
  const { pose } = scene("one-leg");
  return pose.box(".rs-fg-wave", "rest").y;
};

describe("American flamingo", () => {
  describeSpinnerContract(AmericanFlamingoSpinner, AMERICAN_FLAMINGO_INFO, {
    spec: "063-american-flamingo",
    scientificName: "Phoenicopterus ruber",
    behaviors: { "filter-feed": 4, "head-flag": 4, "one-leg": 5 },
    morphs: ["adult", "juvenile"],
    primary: "body",
    secondary: "wing",
    paper: ["eye", "lid", "line", "seam"],
  });

  it("FR-001: the feet stand on the bottom, under the surface, and the body is above it", () => {
    const water = surface();
    for (const behavior of BEHAVIORS) {
      const { pose, legs } = scene(behavior);
      expect(y(legs[1].sole("rest"))).toBeGreaterThan(water + 3);
      expect(pose.box(".rs-fg-body", "rest").bottom).toBeLessThan(water - 25);
    }
  });

  it("FR-002: the ankle bends backward in every pose, and no joint comes apart", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, at, legs } = scene(behavior);
      for (const { hip, ankle, sole } of legs)
        for (const t of SHARES) {
          const [h, a, s] = [hip(t), ankle(t), sole(t)];
          // The bird faces right: the ankle lies to the left of the line from the sole to the hip
          const side = (x(h) - x(s)) * (y(a) - y(s)) - (y(h) - y(s)) * (x(a) - x(s));
          expect(side, `${behavior} at ${t}`).toBeLessThan(0);
          expect(distance(h, a)).toBeCloseTo(distance(a, s), 1);
        }
      // The hips stay inside the trunk
      const trunk = (t: number) => pose.box(".rs-fg-body", at(t));
      for (const t of SHARES)
        for (const { hip } of legs) expect(y(hip(t))).toBeLessThan(trunk(t).bottom - 1);
    }
  });

  it("FR-002: the legs are thin, longer below the belly than the trunk is long, with a broad foot", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, legs } = scene(behavior);
      const trunk = pose.box(".rs-fg-body", "rest");
      const [size] = pose.matrix(".rs-fg-bird", "rest");
      const { hip, ankle, sole } = legs[1];
      expect(y(sole("rest")) - trunk.bottom, behavior).toBeGreaterThan(0.95 * trunk.width);
      const length = distance(hip("rest"), ankle("rest")) + distance(ankle("rest"), sole("rest"));
      const width =
        size *
        Number(pose.value(pose.all(".rs-fg-far .rs-fg-leg")[0] as Element, "stroke-width", 0));
      expect(length / width).toBeGreaterThan(14);
      expect(pose.box(".rs-fg-far .rs-fg-foot", "rest").width).toBeGreaterThan(2.5 * width);
    }
  });

  it("FR-003: the neck is more than twice as long as the trunk is deep, thins out, and has no kink", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, at, neck } = scene(behavior);
      for (const t of SHARES) {
        const places = neck.map((part) => pose.matrix(part, at(t)));
        const turns = places
          .slice(1)
          .map((m, i) => turnOf(m) - turnOf(places[i] as (typeof places)[0]));
        for (const turn of turns)
          expect(Math.abs(((turn + 540) % 360) - 180), `${behavior} at ${t}`).toBeLessThan(16);
      }
      const joints = neck.map((part) => apply(pose.matrix(part, at(0)), [0, 0]));
      const length = joints
        .slice(1)
        .reduce((sum, p, i) => sum + distance(p, joints[i] as Point), 0);
      expect(length).toBeGreaterThan(2 * pose.box(".rs-fg-body", "rest").height);
    }
    const widths = scene("one-leg")
      .pose.all(".rs-fg-neck")
      .map((piece) => Number(piece.getAttribute("stroke-width")));
    for (const [i, width] of widths.slice(1).entries())
      expect(width).toBeLessThanOrEqual(widths[i] as number);
    expect(widths[0]).toBeGreaterThan(1.4 * (widths.at(-1) as number));
  });

  it("FR-004, FR-005: a bill pale at the root, pink in the middle and dark at the tip, and dark flight feathers under a deeper pink wing", () => {
    const color = look("adult");
    expect(contrast(color.bill, color.tip)).toBeGreaterThan(5);
    expect(lightness(color.wing)).toBeLessThan(lightness(color.body));
    expect(contrast(color.mid, color.tip)).toBeGreaterThan(3);
    expect(lightness(color.bill)).toBeGreaterThan(lightness(color.mid) + 60);
    for (const pink of ["body", "neck", "wing", "leg", "foot", "far", "mid"] as const) {
      const [r, g, b] = channels(color[pink]);
      expect(r, pink).toBeGreaterThan(Math.max(g, b) + 60);
    }
    const { pose } = scene("one-leg");
    // The pink lies in front of the root and ends at the tip, in both views of the bill
    for (const view of ["head", "front"]) {
      const [bill, mid, tip] = ["bill", "mid", "tip"].map(
        (part) => pose.all(`.rs-fg-${view} .rs-fg-${part}`)[0] as Element,
      ) as [Element, Element, Element];
      expect(isOver(mid, bill) && isOver(tip, mid), view).toBe(true);
    }
    expect(pose.box(".rs-fg-head .rs-fg-mid", "rest").y).toBeLessThan(
      pose.box(".rs-fg-head .rs-fg-tip", "rest").y,
    );
    // The tip is the lower part of the bill, and the bill bends down, away from the crown
    const [bill, tip] = [
      pose.box(".rs-fg-head .rs-fg-bill", "rest"),
      pose.box(".rs-fg-head .rs-fg-tip", "rest"),
    ];
    expect(tip.top).toBeGreaterThan(bill.y - 2);
    expect(tip.bottom).toBeCloseTo(bill.bottom, 1);
    const outline = (part: string) => pose.strokes(part, "rest").flat();
    const [wing, body] = [outline(".rs-fg-wing"), outline(".rs-fg-body")];
    const seen = outline(".rs-fg-trunk path.rs-fg-tip:not(.rs-fg-root *)").filter(
      (p) => !isInside(p, wing) && !isInside(p, body),
    );
    expect(Math.max(...seen.map(x)) - Math.min(...seen.map(x))).toBeGreaterThan(8);
  });

  it("FR-006: feeding, the head is upside down, the bill in the water and pointing back to the feet", () => {
    const { crown, bill, legs, pose, at } = scene("filter-feed");
    const water = surface();
    for (const t of [...between(0, 0.64), "rest" as const]) {
      const jaw = pose.box(".rs-fg-head .rs-fg-bill", t === "rest" ? t : at(t));
      expect(jaw.bottom, `bill at ${t}`).toBeGreaterThan(water);
      // The bill's forehead side is below its throat side, and its tip is behind the crown
      expect(turnOf(pose.matrix(".rs-fg-head", t === "rest" ? t : at(t)))).toBeGreaterThan(80);
      expect(x(bill(t))).toBeLessThan(x(crown(t)) - 10);
      expect(x(bill(t))).toBeGreaterThan(x(legs[1].toe(0)));
      // The ring goes with the bill, behind it
      const ring = pose.box(".rs-fg-ring", t === "rest" ? t : at(t));
      if (t !== "rest") expect(Math.abs(ring.x - jaw.x), `ring at ${t}`).toBeLessThan(4);
    }
    expect(isOver(...(pose.all(".rs-fg-ring,.rs-fg-bird").reverse() as [Element, Element]))).toBe(
      true,
    );
    // To and fro, twice
    const path = [0, 0.16, 0.34, 0.52, 0.64].map((t) => x(bill(t)));
    const moves = path.slice(1).map((p, i) => p - (path[i] as number));
    expect(moves.map(Math.sign)).toEqual([1, -1, 1, -1]);
    expect(Math.max(...path) - Math.min(...path)).toBeGreaterThan(5);
    // Then out of the water, and back in
    for (const t of between(0.76, 0.82))
      expect(pose.box(".rs-fg-head .rs-fg-bill", at(t)).bottom).toBeLessThan(water - 2);
  });

  it("FR-007: it stamps on the spot: one foot after the other, and one is always planted", () => {
    const { legs } = scene("filter-feed");
    const [near, far] = legs;
    const still = () => 0;
    for (const step of [0, 0.25, 0.5, 0.75]) {
      expectPlanted(near.sole, still, { from: step, to: step + 0.14, slack: 0.1 });
      expectPlanted(far.sole, still, { from: step + 0.125, to: step + 0.265, slack: 0.1 });
      expect(y(near.sole(step)) - y(near.sole(step + 0.1875))).toBeGreaterThan(6);
      expect(y(far.sole(step + 0.125)) - y(far.sole(step + 0.0625))).toBeGreaterThan(6);
    }
    for (const t of SHARES)
      expect(Math.max(y(near.sole(t)), y(far.sole(t)))).toBeGreaterThan(y(near.sole(0)) - 0.1);
  });

  it("FR-008: flagging, the neck is stretched up and only the head changes sides, past the front view", () => {
    const { pose, at, legs, neck } = scene("head-flag");
    for (const t of SHARES) {
      const [root, end] = [neck[0], neck.at(-1)].map((part) =>
        apply(pose.matrix(part as Element, at(t)), [0, 0]),
      ) as [Point, Point];
      const lean = (Math.atan2(x(end) - x(root), y(root) - y(end)) * 180) / Math.PI;
      expect(Math.abs(lean), `neck at ${t}`).toBeLessThan(20);
      for (const { sole } of legs) expect(sole(t)).toEqual(sole(0));
    }
    const side = (t: number) => {
      const box = pose.box(".rs-fg-head .rs-fg-bill", at(t));
      return box.x - x(pose.point(".rs-fg-flip", [0, 0], at(t)));
    };
    expect(side(0.2)).toBeGreaterThan(5);
    expect(side(0.65)).toBeLessThan(-5);
    // One bill at a time: they change places where both are narrow and in the same place
    const front = (t: number) => pose.box(".rs-fg-front .rs-fg-bill", at(t));
    for (const t of SHARES.flatMap((share) => [share, share + 0.005]))
      expect(front(t).width > 1, `bill at ${t}`).toBe(pose.opacity(".rs-fg-head", at(t)) === 0);
    expect(front(0.4).width).toBeGreaterThan(4);
    for (const [before, after] of [
      [0.38, 0.381],
      [0.92, 0.919],
    ] as const) {
      const profile = pose.box(".rs-fg-head .rs-fg-bill", at(before));
      expect(profile.width).toBeLessThan(6);
      expect(Math.abs(profile.x - front(after).x)).toBeLessThan(2);
    }
    const eye = (which: string, t: number) => pose.matrix(`.rs-fg-${which}`, at(t), ".rs-fg-eyes");
    // Both eyes from the front, one from the side
    for (const [t, a, b] of [
      [0.2, true, false],
      [0.4, true, true],
      [0.65, false, true],
    ] as const) {
      expect(eye("ea", t)[0] > 0.5, `near eye at ${t}`).toBe(a);
      expect(eye("eb", t)[0] > 0.5, `far eye at ${t}`).toBe(b);
    }
  });

  it("FR-009: one leg is folded up, held under the body, and set down where it stood", () => {
    const { pose, at, legs } = scene("one-leg");
    const [near, far] = legs;
    for (const t of SHARES) expect(distance(far.sole(t), far.sole(0))).toBeLessThan(0.2);
    for (const t of [...between(0, 0.11), ...between(0.93, 0.99)])
      expect(distance(near.sole(t), near.sole(0)), `foot at ${t}`).toBeLessThan(0.2);
    for (const t of [...between(0.31, 0.73), "rest" as const]) {
      const body = pose.box(".rs-fg-body", t === "rest" ? t : at(t));
      const trunk = pose.strokes(".rs-fg-body", t === "rest" ? t : at(t)).flat();
      for (const part of [near.sole, near.toe])
        expect(isInside(part(t), trunk), `foot at ${t}`).toBe(true);
      expect(y(near.ankle(t))).toBeGreaterThan(body.bottom + 5);
      expect(y(near.ankle(t))).toBeLessThan(surface() - 15);
      expect(x(near.ankle(t))).toBeLessThan(x(near.sole(t)) - 12);
    }
    // The body moves over the leg it stands on before the other one leaves the ground
    expect(x(near.hip(0.12)) - x(near.hip(0))).toBeGreaterThan(1.5);
    // The eye closes in the middle and is open at the seam
    expect([0, 0.2, 0.55, 0.9].map((t) => pose.opacity(".rs-fg-ea", at(t)))).toEqual([1, 1, 0, 1]);
    // Shut, there is the line of the lid, which the open eye covers
    expect(pose.opacity(".rs-fg-lid", at(0.55))).toBe(1);
    const [lid, eye] = pose.all(".rs-fg-lid,.rs-fg-ea .rs-fg-iris");
    expect(isOver(eye as Element, lid as Element)).toBe(true);
    const [line, iris] = [pose.box(".rs-fg-lid", 0), pose.box(".rs-fg-ea .rs-fg-iris", 0)];
    expect(distance([line.x, line.y], [iris.x, iris.y])).toBeLessThan(1);
    expect(line.width).toBeLessThan(iris.width);
  });

  it("FR-010: the juvenile is gray, without any pink, and has a dark eye", () => {
    const { eye, pupil, tip: _, ...gray } = look("juvenile");
    for (const [part, color] of Object.entries(gray)) expect(chroma(color), part).toBeLessThan(20);
    // Its eye is dark and dull, that of the adult is light
    expect(contrast(eye, gray.body)).toBeGreaterThan(2);
    expect(contrast(eye, pupil)).toBeGreaterThan(2);
    expect(lightness(eye)).toBeLessThan(lightness(gray.body));
    const adult = look("adult");
    expect(lightness(adult.eye)).toBeGreaterThan(lightness(adult.body));
  });

  it("FR-011: mono cuts out only the eye, the lines of the wing and the edges of wing and bill", () => {
    const [ink, paper] = ["#112233", "#ddeeff"];
    const pose = poseOf(setup({ variant: "mono", color: ink, secondaryColor: paper }).frame);
    const filled = ["body", "skull", "wing", "web", "ankle", "bill", "mid", "tip", "pupil"];
    expect(paintOf(pose, filled.map((part) => `.rs-fg-${part}`).join())).toBe(ink);
    expect(paintOf(pose, ".rs-fg-neck,.rs-fg-leg,.rs-fg-wave", "stroke")).toBe(ink);
    expect(paintOf(pose, ".rs-fg-iris")).toBe(paper);
    expect(paintOf(pose, ".rs-fg-line,.rs-fg-wing,.rs-fg-seam,.rs-fg-lid", "stroke")).toBe(paper);
    // The water is a line only
    expect(pose.opacity(".rs-fg-water", 0)).toBe(0);
    expect(poseOf(setup().frame).opacity(".rs-fg-water", 0)).toBeGreaterThan(0.2);
  });

  it("FR-012: mud and ripples belong to feeding, and the closed lid to the one-leg stand", () => {
    for (const behavior of ["head-flag", "one-leg"] as const) {
      const { pose } = scene(behavior);
      for (const part of pose.all(".rs-fg-mud,.rs-fg-ring")) {
        expect(pose.motion(part)).toBeUndefined();
        expect(pose.opacity(part, 0)).toBe(0);
      }
    }
    for (const behavior of ["filter-feed", "head-flag"] as const)
      expect(scene(behavior).pose.opacity(".rs-fg-lid", 0)).toBe(0);
  });

  it("SC-002: no motion jumps where it begins again, and everything stays inside the frame", () => {
    for (const { id, cycleSeconds } of AMERICAN_FLAMINGO_INFO.behaviors) {
      const { pose } = scene(id);
      expectSeamless(pose);
      expectInFrame(pose, cycleSeconds, { overshoot: -1.5 });
    }
  });
});
