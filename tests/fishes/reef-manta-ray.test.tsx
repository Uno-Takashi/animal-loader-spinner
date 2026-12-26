import { describe, expect, it } from "vitest";
import {
  REEF_MANTA_RAY_INFO,
  type ReefMantaRayBehavior,
  type ReefMantaRayMorph,
  ReefMantaRaySpinner,
} from "../../src/fishes/reef-manta-ray";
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
  distance,
  isInside,
  moments,
  poseOf,
  range,
  runs,
} from "../pose";

// The requirements in specs/077-reef-manta-ray/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(ReefMantaRaySpinner);
const BEHAVIORS = ["somersault", "cruise"] as const satisfies readonly ReefMantaRayBehavior[];
const scene = (
  behavior: ReefMantaRayBehavior,
  morph: ReefMantaRayMorph = "normal",
  variant: "color" | "mono" = "color",
) => poseOf(setup({ behavior, morph, variant }).frame);

const DISC = ".rs-mr-body.rs-mr-fl, .rs-mr-fl > .rs-mr-body";
const EDGE = ".rs-mr-edge";
const BELLY = ".rs-mr-ven .rs-mr-belly";
const BACK = ".rs-mr-dor";
const LOBE = ".rs-mr-lobe";
const ROLL = ".rs-mr-roll";
const TRUNK = ".rs-mr-near > .rs-mr-body";
const EYE = ".rs-mr-eye";
const TAIL = ".rs-mr-tail";
const RIM = ".rs-mr-gape > .rs-mr-rim";
/** One of the five pieces of the right wing, from the base to the tip; the right wing is drawn first. */
const right = (pose: Pose, piece: 1 | 3 | 5) =>
  pose.all(`.rs-mr-w${piece} > .rs-mr-body.rs-mr-fl`)[0] as Element;
const TIP: Point = [96, 51.7];

/** The box around every part a selector finds. */
const around = (pose: Pose, part: string, time: Time) =>
  boxOf(pose.all(part).flatMap((element) => pose.strokes(element, time).flat()));
const shows = (pose: Pose, part: string, time: Time) =>
  pose.all(part).every((element) => pose.opacity(element, time) === 1);
const fillOf = (pose: Pose, part: string) =>
  pose.value(pose.all(part)[0] as Element, "fill", "rest") as string;

describe("Reef manta ray", () => {
  describeSpinnerContract(ReefMantaRaySpinner, REEF_MANTA_RAY_INFO, {
    spec: "077-reef-manta-ray",
    scientificName: "Mobula alfredi",
    behaviors: { somersault: 4, cruise: 3 },
    morphs: ["normal", "black"],
    primary: "body",
    secondary: "belly",
    paper: ["belly", "mark", "rim"],
    paperOf: { black: ["blaze", "gill", "rim"] },
  });

  it("FR-001: it starts with its back to the viewer and its head up, and stays in the frame", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      for (const time of ["rest", 0] as const) {
        expect(shows(pose, BACK, time)).toBe(true);
        expect(pose.all(BELLY).some((part) => pose.opacity(part, time) > 0)).toBe(false);
        const disc = around(pose, DISC, time);
        expect(around(pose, behavior === "cruise" ? ROLL : LOBE, time).top).toBeLessThan(
          disc.top - 5,
        );
        expect(around(pose, TAIL, time).bottom).toBeGreaterThan(disc.bottom + 10);
      }
      expectInFrame(pose, behavior === "cruise" ? 3 : 4);
    }
  });

  it("FR-002: a wide disc with pointed, hollow-edged wings, and a thin tail no longer than its width", () => {
    const pose = scene("cruise");
    const disc = around(pose, DISC, "rest");
    expect(disc.width).toBeGreaterThan(disc.height * 2);
    expect(disc.width).toBeGreaterThan(80);
    // The trailing edge runs above the straight line from the tip to the corner beside the tail
    const outlines = pose.all(DISC).map((part) => pose.strokes(part, "rest").flat());
    const covered = (x: number, y: number) => outlines.some((o) => isInside([x, y], o));
    expect(covered(78, 45)).toBe(true);
    expect(covered(78, 55)).toBe(false);
    // The tip narrows to a point
    expect(covered(92, 48)).toBe(true);
    expect(covered(92, 45)).toBe(false);
    const tail = pose.strokes(TAIL, "rest").flat();
    const length = tail
      .slice(1)
      .reduce(
        (sum, [x, y], i) => sum + Math.hypot(x - (tail[i]?.[0] ?? x), y - (tail[i]?.[1] ?? y)),
        0,
      );
    expect(length).toBeLessThan(disc.width);
    expect(Number(pose.value(TAIL, "stroke-width", "rest"))).toBeLessThan(2);
  });

  it("FR-003: two head fins, two eyes, five gill slits on each side and a mark for the dorsal fin", () => {
    const pose = scene("somersault");
    expect(pose.all(LOBE)).toHaveLength(2);
    const eyes = pose.all(EYE).map((eye) => pose.box(eye, "rest"));
    expect(eyes).toHaveLength(2);
    const head = around(pose, RIM, 1);
    expect(eyes[0]?.left).toBeGreaterThan(50 + head.width / 2 - 1);
    expect(eyes[1]?.right).toBeLessThan(50 - head.width / 2 + 1);
    const slits = pose.all(".rs-mr-ven .rs-mr-gill").map((part) => pose.strokes(part, 2));
    expect(slits.map((side) => side.length)).toEqual([5, 5]);
    expect(slits[0]?.flat().every(([x]) => x > 50)).toBe(true);
    expect(slits[1]?.flat().every(([x]) => x < 50)).toBe(true);
    const fin = pose.box(".rs-mr-dor .rs-mr-gill", "rest");
    expect(fin.top).toBeGreaterThan(around(pose, DISC, "rest").y);
    expect(fin.bottom).toBeLessThan(around(pose, DISC, "rest").bottom);
  });

  it("FR-003, FR-011: the head fins stay at the corners of the head and close over the mouth before the belly is seen", () => {
    const pose = scene("somersault");
    const [lobe, eye] = [pose.all(LOBE)[0] as Element, pose.all(EYE)[0] as Element];
    const rim = pose.all(RIM)[0] as Element;
    expect(rim.compareDocumentPosition(lobe)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    for (const time of range(0, 2.6, 0.05)) {
      const box = pose.box(lobe, time);
      expect(Math.min(box.width, box.height), `at ${time}`).toBeGreaterThan(4);
      const at = pose.box(eye, time);
      const gaps = pose
        .strokes(lobe, time)
        .flat()
        .map((p) => distance(p, [at.x, at.y]));
      expect(Math.min(...gaps), `at ${time}`).toBeLessThan(5);
    }
    const open = around(pose, RIM, 1).height;
    expect(around(pose, RIM, 1.3).height).toBeLessThan(open / 2);
    // They meet in front of what is left of the mouth
    const outlines = pose.all(LOBE).map((part) => pose.strokes(part, 1.35).flat());
    const inside = around(pose, ".rs-mr-in", 1.35);
    for (const x of [44, 47, 53, 56])
      expect(
        outlines.some((o) => isInside([x, inside.y], o)),
        `at ${x}`,
      ).toBe(true);
  });

  it("FR-004: back, open mouth, belly with the head down, tail end: a backward loop", () => {
    const pose = scene("somersault");
    // Head up, back seen; then the mouth towards the viewer while the tail hangs below it
    expect(around(pose, RIM, 1).height).toBeGreaterThan(12);
    expect(around(pose, TAIL, 1).bottom).toBeGreaterThan(around(pose, RIM, 1).bottom + 5);
    // Then the belly, head down, tail up
    const disc = around(pose, DISC, 2);
    expect(around(pose, LOBE, 2).bottom).toBeGreaterThan(disc.bottom + 5);
    expect(around(pose, TAIL, 2).top).toBeLessThan(disc.top - 10);
    expect(around(pose, EYE, 2).top).toBeGreaterThan(disc.y);
    // Then the tail end: neither mouth, eyes nor head fins
    for (const part of [RIM, EYE, LOBE]) expect(around(pose, part, 3).height).toBeLessThan(0.1);
    expectSeamless(pose);
  });

  it("FR-004: one face at a time, and they change while the disc is edge-on", () => {
    const pose = scene("somersault");
    let before = false;
    for (const time of moments(4)) {
      const belly = shows(pose, BELLY, time);
      expect(shows(pose, BACK, time)).toBe(!belly);
      expect(belly).toBe(time >= 1 && time < 3);
      if (belly !== before) {
        const turned = pose.matrix(right(pose, 1), time)[3];
        expect(Math.abs(turned)).toBeLessThan(0.15);
      }
      before = belly;
    }
  });

  it("FR-005: the loop is narrower than the disc", () => {
    const pose = scene("somersault");
    const heights = moments(4).map((time) => pose.point(".rs-mr-near", [50, 50], time)[1]);
    const path = Math.max(...heights) - Math.min(...heights);
    expect(path).toBeGreaterThan(15);
    expect(path).toBeLessThan(around(pose, DISC, "rest").width / 2);
    // Highest with the mouth to the viewer, lowest with the tail end
    expect(pose.point(".rs-mr-near", [50, 50], 1)[1]).toBeLessThan(Math.min(...heights) + 2);
    expect(pose.point(".rs-mr-near", [50, 50], 3)[1]).toBeGreaterThan(Math.max(...heights) - 2);
  });

  it("FR-006: the mouth is open only while the head points to the viewer, and gray inside", () => {
    const pose = scene("somersault");
    for (const time of range(1.55, 4, 0.05))
      expect(around(pose, RIM, time).height).toBeLessThan(0.1);
    expect(around(pose, RIM, "rest").height).toBeLessThan(0.1);
    for (const morph of ["normal", "black"] as const) {
      const inside = fillOf(scene("somersault", morph), ".rs-mr-in");
      expect(contrast(inside, "#000000")).toBeGreaterThan(2);
      const plates = scene("somersault", morph).value(
        ".rs-mr-gape > .rs-mr-bars",
        "stroke",
        1,
      ) as string;
      expect(contrast(plates, inside)).toBeGreaterThan(3);
    }
  });

  it("FR-007: edge-on, a thick body and wings that hang under the mouth and rise at the tail end", () => {
    const pose = scene("somersault");
    for (const time of [1, 3]) {
      const edges = pose.all(EDGE).map((part) => pose.box(part, time));
      expect(Math.max(...edges.map((box) => box.height))).toBeGreaterThan(5);
      expect(pose.box(TRUNK, time).height).toBeGreaterThan(8);
    }
    // The tail points at the viewer: only its root is seen, with the dorsal fin above it
    expect(pose.box(TAIL, 3).height).toBeLessThan(1);
    const [fin, root] = [".rs-mr-end > .rs-mr-body", ".rs-mr-root"].map((p) => pose.box(p, 3));
    expect(fin?.top).toBeLessThan(pose.box(TRUNK, 3).top - 3);
    expect(root?.height).toBeGreaterThan(3);
    const drop = (time: Time) =>
      pose.point(right(pose, 5), TIP, time)[1] - pose.point(right(pose, 1), [61, 50], time)[1];
    expect(drop(1)).toBeGreaterThan(8);
    expect(drop(3)).toBeLessThan(-8);
  });

  it("FR-008: in cruise the wings beat together, base before tip, with a pause at the top", () => {
    const pose = scene("cruise");
    const tips = pose.all(".rs-mr-w5 > .rs-mr-body.rs-mr-fl");
    const slopes = (piece: 1 | 3 | 5) =>
      moments(3).map((time) => pose.own(pose.all(`.rs-mr-w${piece}`)[0] as Element, time)[1]);
    for (const time of moments(3)) {
      const [a, b] = tips.map((tip) => pose.point(tip, TIP, time)) as [Point, Point];
      expect(a[1]).toBeCloseTo(b[1], 5);
      expect(a[0] + b[0]).toBeCloseTo(100, 5);
    }
    const lowest = ([1, 3, 5] as const).map((piece) =>
      slopes(piece).indexOf(Math.max(...slopes(piece))),
    );
    expect(lowest[1]).toBeGreaterThan(lowest[0] as number);
    expect(lowest[2]).toBeGreaterThan(lowest[1] as number);
    for (const piece of [1, 5] as const) {
      const slope = (time: number) => pose.own(pose.all(`.rs-mr-w${piece}`)[0] as Element, time)[1];
      const top = Math.min(...slopes(piece));
      // Two cycles, so that a pause over the seam is one stretch
      const pauses = runs(range(0, 6, 0.05), (time) => slope(time % 3) - top < 0.001);
      expect(Math.max(...pauses.map((p) => (p.is ? p.to - p.from : 0)))).toBeGreaterThan(0.3);
    }
    const heights = moments(3).map((time) => pose.point(tips[0] as Element, TIP, time)[1]);
    expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(12);
    expectSeamless(pose);
  });

  it("FR-008: in cruise the head fins are rolled up, and neither mouth nor belly is seen", () => {
    const [cruise, feeding] = [scene("cruise"), scene("somersault")];
    const wide = (pose: Pose, fin: string) => pose.box(pose.all(fin)[0] as Element, "rest").width;
    expect(wide(cruise, ROLL)).toBeLessThan(wide(feeding, LOBE) * 0.8);
    expect([shows(cruise, ROLL, "rest"), shows(cruise, LOBE, "rest")]).toEqual([true, false]);
    expect([shows(feeding, ROLL, "rest"), shows(feeding, LOBE, "rest")]).toEqual([false, true]);
    for (const time of moments(3, 0.25)) {
      expect(around(cruise, RIM, time).height).toBeLessThan(0.1);
      expect(shows(cruise, BELLY, time)).toBe(false);
    }
  });

  it("FR-009: the normal form is dark above and white below; the black one is black on both sides", () => {
    const normal = scene("somersault");
    const [red, , blue] = channels(fillOf(normal, DISC));
    expect(blue).toBeGreaterThan(red + 30);
    expect(contrast(fillOf(normal, BELLY), "#ffffff")).toBeLessThan(1.2);
    expect(contrast(fillOf(normal, ".rs-mr-mark"), fillOf(normal, DISC))).toBeGreaterThan(3);
    expect(contrast(fillOf(normal, ".rs-mr-spot"), fillOf(normal, BELLY))).toBeGreaterThan(3);
    const black = scene("somersault", "black");
    for (const part of [DISC, BELLY, ".rs-mr-mark", ".rs-mr-spot"]) {
      const color = channels(fillOf(black, part));
      expect(lightness(fillOf(black, part))).toBeLessThan(300);
      expect(Math.max(...color) - Math.min(...color)).toBeLessThan(25);
    }
    for (const pose of [normal, black]) {
      const slit = pose.value(pose.all(".rs-mr-gill")[0] as Element, "stroke", "rest") as string;
      expect(contrast(slit, fillOf(pose, BELLY))).toBeGreaterThan(2.5);
      expect(lightness(fillOf(pose, EYE))).toBeLessThan(150);
    }
    expect(fillOf(black, ".rs-mr-mark")).toBe(fillOf(black, DISC));
    expect(fillOf(black, ".rs-mr-spot")).toBe(fillOf(black, BELLY));
    expect(contrast(fillOf(black, ".rs-mr-blaze"), fillOf(black, BELLY))).toBeGreaterThan(7);
  });

  it("FR-009: both forms stand out from a white and a dark page", () => {
    for (const morph of ["normal", "black"] as const) {
      const body = fillOf(scene("somersault", morph), DISC);
      expect(contrast(body, "#ffffff")).toBeGreaterThan(4);
      expect(contrast(body, "#0d1117")).toBeGreaterThan(3);
    }
  });

  it("FR-010: in mono an ink rim is left around the paper belly, and a paper one around eyes and mouth", () => {
    const pose = scene("somersault", "normal", "mono");
    const [disc, belly] = [around(pose, DISC, 2), around(pose, BELLY, 2)];
    expect(belly.top - disc.top).toBeGreaterThan(1.5);
    expect(disc.bottom - belly.bottom).toBeGreaterThan(1.5);
    expect(disc.width - belly.width).toBeGreaterThan(4);
    const [ring, pupil] = [".rs-mr-look > .rs-mr-rim", EYE].map((p) =>
      pose.box(pose.all(p)[0] as Element, "rest"),
    ) as [Box, Box];
    // Half of the stroke in the body color lies on the ring
    expect(pupil.left - ring.left - 0.6).toBeGreaterThan(0.4);
    expect(ring.right - pupil.right - 0.6).toBeGreaterThan(0.1);
    const [rim, inside] = [around(pose, RIM, 1), around(pose, ".rs-mr-in", 1)];
    expect(rim.width - inside.width).toBeGreaterThan(3);
    expect(rim.height - inside.height).toBeGreaterThan(3);
  });
});
