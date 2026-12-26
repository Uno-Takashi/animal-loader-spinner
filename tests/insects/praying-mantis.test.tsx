import { describe, expect, it } from "vitest";
import { PRAYING_MANTIS_INFO, PrayingMantisSpinner } from "../../src/insects/praying-mantis";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  distance,
  expectInFrame,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/075-praying-mantis/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the stills and videos attached to the PR.

const setup = spinnerSetup(PrayingMantisSpinner);
const CYCLE = 4;
const TIMES = moments(CYCLE, 0.05);
/** While the display is held. */
const HELD = [1, 1.5, 2, 2.5];
/** The prothorax; the base of the wings behind it has its color. */
const PROTHORAX = ".rs-mn-k > .rs-mn-n";

function scene(behavior: "peer" | "threat", more: Parameters<typeof setup>[0] = {}) {
  const { frame } = setup({ behavior, ...more });
  const pose = poseOf(frame);
  const pair = (selector: string) => pose.all(selector) as [Element, Element];
  const coxae = pair(".rs-mn-u:has(.rs-mn-sp)");
  const femora = pair(".rs-mn-e:has(.rs-mn-sn)");
  const claws = pair(".rs-mn-w");
  const [headShape] = pose.all(".rs-mn-d > .rs-mn-f") as [Element];
  return {
    pose,
    pair,
    coxae,
    femora,
    claws,
    headShape,
    /** The middle between the eyes. */
    face: (time: Time): Point => {
      const { x, y } = boxOf(pair(".rs-mn-pu").flatMap((eye) => pose.strokes(eye, time).flat()));
      return [x, y];
    },
    /** The far end of a femur, where the claw is hinged: the highest point of the foreleg. */
    wrist: (i: 0 | 1, time: Time): Point =>
      pose
        .strokes(femora[i], time)
        .flat()
        .reduce((top, p) => (p[1] < top[1] ? p : top)),
  };
}

/** The share of a spot that no claw or femur covers. */
function seen(s: ReturnType<typeof scene>, i: 0 | 1, time: Time): number {
  const spot = s.pose.strokes(s.pair(".rs-mn-sp")[i], time).flat();
  const covers = [s.femora[i].children[0] as Element, s.claws[i]].map((e) =>
    s.pose.strokes(e, time).flat(),
  );
  return spot.filter((p) => !covers.some((cover) => isInside(p, cover))).length / spot.length;
}

describe("European mantis", () => {
  describeSpinnerContract(PrayingMantisSpinner, PRAYING_MANTIS_INFO, {
    spec: "075-praying-mantis",
    scientificName: "Mantis religiosa",
    behaviors: { peer: 4, threat: 4 },
    morphs: ["green", "brown", "yellow"],
    primary: "body",
    secondary: "wing",
    paper: ["edge", "gap", "fan", "spine", "spot", "eye"],
  });

  it("FR-001: the face is over the forelegs, and the abdomen runs back to one side", () => {
    const { pose, face } = scene("peer");
    const [x, y] = face("rest");
    const abdomen = pose.box(".rs-mn-ab", "rest");
    expect(y).toBeLessThan(pose.box(PROTHORAX, "rest").top);
    expect(abdomen.left).toBeGreaterThan(x);
    expect(abdomen.right - x).toBeGreaterThan(40);
  });

  it("FR-002: a head like a triangle on its tip, an eye in each upper corner, two long antennae", () => {
    const { pose, pair, headShape } = scene("peer");
    const head = pose.strokes(headShape, "rest").flat();
    const box = boxOf(head);
    const widthAt = (from: number, to: number) =>
      boxOf(
        head.filter(([, y]) => y >= box.top + from * box.height && y <= box.top + to * box.height),
      ).width;
    expect(widthAt(0, 0.35)).toBeGreaterThan(2 * widthAt(0.8, 1));
    const eyes = pair(".rs-mn-ey").map((eye) => pose.box(eye, "rest"));
    expect(eyes[0]?.left).toBeLessThan(box.left);
    expect(eyes[1]?.right).toBeGreaterThan(box.right);
    for (const eye of eyes) {
      expect(eye.y).toBeLessThan(box.y);
      expect(eye.height).toBeGreaterThan(box.height / 3);
    }
    const antennae = pose.strokes(".rs-mn-an", "rest");
    expect(antennae).toHaveLength(2);
    for (const line of antennae)
      expect(distance(line[0] as Point, line.at(-1) as Point)).toBeGreaterThan(box.height / 2);
  });

  it("FR-003: two forelegs of coxa, spined femur and claw, folded in front of the prothorax", () => {
    const { pose, pair, coxae, femora, claws, wrist, headShape } = scene("peer");
    const prothorax = pose.all(PROTHORAX)[0] as Element;
    for (const i of [0, 1] as const) {
      expect(coxae[i].contains(femora[i]) && femora[i].contains(claws[i])).toBe(true);
      const [spines, femurColor] = [
        pose.value(pair(".rs-mn-sn")[i], "stroke", "rest"),
        pose.value(femora[i].children[0] as Element, "fill", "rest"),
      ];
      expect(contrast(spines ?? "", femurColor ?? "")).toBeGreaterThan(2);
      expect(isOver(coxae[i], prothorax)).toBe(true);
      // The claw is folded back down along the femur, and the femur up along the coxa
      const claw = pose.box(claws[i], "rest");
      const femur = pose.box(femora[i], "rest");
      expect(claw.top - wrist(i, "rest")[1]).toBeLessThan(2);
      expect(claw.bottom).toBeLessThan(femur.bottom);
      expect(Math.abs(femur.x - pose.box(coxae[i].children[0] as Element, "rest").x)).toBeLessThan(
        4,
      );
    }
    // "Praying": the hands are held side by side below the chin
    const [left, right] = [wrist(0, "rest"), wrist(1, "rest")];
    expect(right[0] - left[0]).toBeLessThan(18);
    expect(Math.min(left[1], right[1])).toBeGreaterThan(pose.box(headShape, "rest").bottom - 1);
  });

  it("FR-004: a black spot with a pale center on each coxa, half covered at rest and open in the display", () => {
    const s = scene("threat");
    for (const [i, spot] of s.pair(".rs-mn-sp").entries()) {
      const at = i as 0 | 1;
      expect(s.coxae[at].contains(spot) && !s.femora[at].contains(spot)).toBe(true);
      const dot = s.pose.box(s.pair(".rs-mn-do")[at], 1.5);
      expect(isInside([dot.x, dot.y], s.pose.strokes(spot, 1.5).flat())).toBe(true);
      expect(lightness(s.pose.value(spot, "fill", 1.5) ?? "")).toBeLessThan(150);
      expect(lightness(s.pose.value(s.pair(".rs-mn-do")[at], "fill", 1.5) ?? "")).toBeGreaterThan(
        690,
      );
      expect(seen(s, at, 0)).toBeLessThan(0.5);
      for (const t of HELD) expect(seen(s, at, t)).toBe(1);
    }
  });

  it("FR-005: four thin walking legs that stand on the twig and never move", () => {
    for (const behavior of ["peer", "threat"] as const) {
      const { pose } = scene(behavior);
      const legs = pose.all(".rs-mn-l");
      const twig = pose.painted(".rs-mn-tw", "rest");
      expect(legs.flatMap((leg) => pose.strokes(leg, "rest"))).toHaveLength(4);
      for (const leg of legs) {
        for (const line of pose.strokes(leg, "rest"))
          expect(Math.abs((line.at(-1)?.[1] ?? 0) - (twig?.top ?? 0))).toBeLessThan(1);
        for (const t of [0.7, 1.24, 3]) expect(pose.box(leg, t)).toEqual(pose.box(leg, "rest"));
      }
    }
  });

  it("FR-006: folded, the wings lie along the abdomen, reach over its end and hide the hindwing", () => {
    const { pose } = scene("threat");
    const abdomen = pose.box(".rs-mn-ab", 0);
    const wing = pose.box(".rs-mn-g1", 0);
    expect(wing.right).toBeGreaterThan(abdomen.right);
    expect(wing.top).toBeGreaterThan(pose.box(PROTHORAX, 0).y);
    expect(Math.abs(wing.y - abdomen.y)).toBeLessThan(abdomen.height / 3);
    const cover = pose.strokes(".rs-mn-g1 .rs-mn-wi", 0).flat();
    for (const p of pose
      .strokes(".rs-mn-fan", 0)
      .flat()
      .filter(([x]) => x > wing.left + 6))
      expect(isInside(p, cover), `${p}`).toBe(true);
  });

  it("FR-007: it sways to both sides twice, then holds still for a second or more", () => {
    const { pose, face } = scene("peer");
    const middle = face(0)[0];
    const sides = runs(TIMES, (t) => {
      const x = face(t)[0] - middle;
      return x < -4 ? "left" : x > 4 ? "right" : "middle";
    }).filter(({ is }) => is !== "middle");
    expect(sides.map(({ is }) => is)).toEqual(["left", "right", "left", "right"]);
    for (const t of moments(1, 0.1)) expect(face(3 + t)[0]).toBeCloseTo(middle, 2);
    // Only the upper body moves, and it never bares the root of the wing
    const root = pose
      .strokes(".rs-mn-g1 .rs-mn-wi", "rest")
      .flat()
      .reduce((left, p) => (p[0] < left[0] ? p : left));
    expect(isInside(root, pose.strokes(".rs-mn-j", "rest").flat())).toBe(true);
    for (const part of [".rs-mn-ab", ".rs-mn-g1"])
      for (const t of [0.7, 1.24]) expect(pose.box(part, t)).toEqual(pose.box(part, 0));
  });

  it("FR-007: the head stays level and upright while the prothorax leans under it", () => {
    const { pose, face } = scene("peer");
    const leans = TIMES.map((t) => turnOf(pose.matrix(".rs-mn-k", t)));
    expect(Math.min(...leans)).toBeLessThan(-10);
    expect(Math.max(...leans)).toBeGreaterThan(10);
    for (const t of TIMES) {
      expect(Math.abs(turnOf(pose.matrix(".rs-mn-d", t))), `tilt at ${t}`).toBeLessThan(0.1);
      expect(Math.abs(face(t)[1] - face(0)[1]), `height at ${t}`).toBeLessThan(0.8);
    }
  });

  it("FR-008: the forelegs open to both sides with the claws raised and off the femora, and are held", () => {
    const s = scene("threat");
    const reach = (t: Time) => s.wrist(1, t)[0] - s.wrist(0, t)[0];
    for (const t of [...HELD, "rest" as const]) {
      expect(reach(t)).toBeGreaterThan(1.8 * reach(0));
      for (const i of [0, 1] as const) {
        const [wrist, elbow] = [s.wrist(i, t), s.pose.box(s.coxae[i], t).bottom];
        expect(wrist[1]).toBeLessThan(elbow - 15);
        // The point of the claw: below its hinge, high over the elbow, and clear of the femur on the inner side
        const tip = s.pose
          .strokes(s.claws[i], t)
          .flat()
          .reduce((far, p) => (distance(p, wrist) > distance(far, wrist) ? p : far), wrist);
        expect(tip[1]).toBeGreaterThan(wrist[1]);
        expect(tip[1]).toBeLessThan(elbow - 10);
        const femur = s.pose.box(s.femora[i].children[0] as Element, t);
        expect(i === 0 ? tip[0] - femur.right : femur.left - tip[0]).toBeGreaterThan(3);
      }
    }
    expect(reach(3.9)).toBeCloseTo(reach(0), 1);
  });

  it("FR-008: the forewings rise from the back and the pale hindwing opens as a fan between them", () => {
    const { pose } = scene("threat");
    const turned = (part: string, t: Time) => -turnOf(pose.own(part, t));
    // How much of the page it covers: its scale both ways
    const area = (t: Time) => {
      const [a, b, c, d] = pose.own(".rs-mn-h", t);
      return a * d - b * c;
    };
    for (const t of [...HELD, "rest" as const]) {
      expect(turned(".rs-mn-g1", t)).toBeGreaterThan(60);
      expect(turned(".rs-mn-g2", t)).toBeGreaterThan(turned(".rs-mn-g1", t) + 15);
      expect(area(t)).toBeGreaterThan(5 * area(0));
      expect(pose.box(".rs-mn-g2", t).top).toBeLessThan(pose.box(PROTHORAX, t).y);
    }
    const fan = pose.value(".rs-mn-fan", "fill", 1) ?? "";
    expect(lightness(fan)).toBeGreaterThan(
      lightness(pose.value(pose.all(".rs-mn-wi")[0] as Element, "fill", 1) ?? "") + 150,
    );
  });

  it("FR-008: the abdomen rubs up and down while the wings are held", () => {
    const { pose } = scene("threat");
    const up = runs(
      moments(CYCLE, 0.02).filter((t) => t > 1 && t < 2.8),
      (t) => turnOf(pose.own(".rs-mn-ab", t)) < -2.5,
    );
    expect(up.filter(({ is }) => is).length).toBeGreaterThan(2);
    const wing = pose.matrix(".rs-mn-g1", 1.2);
    expect(pose.matrix(".rs-mn-g1", 2.4)).toEqual(wing);
  });

  it("FR-009, FR-012: every pose stays in the frame, and the cycle closes", () => {
    for (const behavior of ["peer", "threat"] as const) {
      const { pose } = scene(behavior);
      expectInFrame(pose, CYCLE);
      expectSeamless(pose);
    }
  });

  it("FR-010: green with orange claws, brown or yellow all over, on white and on dark pages", () => {
    const HUES = {
      green: (r: number, g: number, b: number) => g - Math.max(r, b) > 15,
      brown: (r: number, g: number, b: number) => r - g > 20 && g - b > 20,
      yellow: (r: number, g: number, b: number) => r > g && r - g < 45 && g - b > 60,
    };
    const colors = (morph: keyof typeof HUES, ...parts: string[]) => {
      const { pose } = scene("peer", { morph });
      return parts.flatMap((part) => pose.all(part).map((e) => `${pose.value(e, "fill", "rest")}`));
    };
    for (const morph of ["green", "brown", "yellow"] as const) {
      const [body = ""] = colors(morph, ".rs-mn-f");
      expect(contrast(body, "#ffffff")).toBeGreaterThan(1.7);
      expect(contrast(body, "#0d1117")).toBeGreaterThan(3);
      for (const color of colors(morph, ".rs-mn-f", ".rs-mn-wi", ".rs-mn-n", ".rs-mn-ey"))
        expect(HUES[morph](...channels(color)), `${color} of ${morph}`).toBe(true);
    }
    for (const eye of colors("brown", ".rs-mn-ey")) expect(lightness(eye)).toBeGreaterThan(500);
    for (const claw of colors("green", ".rs-mn-w")) {
      const [r, g, b] = channels(claw);
      expect(Math.min(r - g, g - b)).toBeGreaterThan(50);
    }
  });

  it("FR-011: in mono paper lines part the folded forelegs and the hind leg from the body", () => {
    const s = scene("peer", { variant: "mono" });
    const paper = s.pose.value(s.pair(".rs-mn-sp")[0], "fill", "rest");
    const [under, between, elbow] = s.pose.all(".rs-mn-gap") as [Element, Element, Element];
    const leg = s.pose.all(".rs-mn-l")[1] as Element;
    const width = (e: Element) => Number(s.pose.value(e, "stroke-width", "rest"));
    for (const gap of [under, between, elbow])
      expect(s.pose.value(gap, "stroke", "rest")).toBe(paper);
    expect(isOver(leg, under) && isOver(s.coxae[0], between)).toBe(true);
    expect(isOver(s.coxae[1], elbow)).toBe(true);
    expect(width(under)).toBeGreaterThan(width(leg) + 2);
    for (const gap of [between, elbow]) expect(width(gap)).toBeGreaterThan(2);
    // In the display they are gone, and never hang half faded over what has moved away
    const { pose } = scene("threat", { variant: "mono" });
    for (const gap of pose.all(".rs-mn-gap")) {
      for (const t of [...HELD, "rest" as const]) expect(pose.opacity(gap, t)).toBe(0);
      for (const t of TIMES) expect([0, 1]).toContain(pose.opacity(gap, t));
    }
  });

  it("FR-011: in mono the hindwing is an outline with veins", () => {
    const { pose } = scene("threat", { variant: "mono" });
    const fan = pose.value(".rs-mn-fan", "fill", 1.5);
    const lines = pose.all(".rs-mn-ve");
    expect(lines.flatMap((line) => pose.strokes(line, 1.5)).length).toBeGreaterThan(3);
    for (const line of lines) {
      expect(pose.value(line, "stroke", 1.5)).not.toBe(fan);
      expect(Number(pose.value(line, "stroke-width", 1.5))).toBeGreaterThanOrEqual(0.8);
    }
  });
});
