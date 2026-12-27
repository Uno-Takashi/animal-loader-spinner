import { describe, expect, it } from "vitest";
import {
  INDIAN_FLYING_FOX_INFO,
  type IndianFlyingFoxBehavior,
  IndianFlyingFoxSpinner,
} from "../../src/mammals/indian-flying-fox";
import { describeSpinnerContract } from "../contract";
import {
  MONO,
  channelSum,
  channels,
  chroma,
  contrast,
  expectStrictlyDecreasing,
  spinnerSetup,
} from "../helpers";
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

const setup = spinnerSetup(IndianFlyingFoxSpinner);
const pose = (behavior: IndianFlyingFoxBehavior, mono?: boolean): Pose =>
  poseOf(setup({ behavior, ...(mono && MONO) }).frame);
const { behaviors: BEHAVIORS } = INDIAN_FLYING_FOX_INFO;
/** A cycle and the pose at rest. */
const always = (seconds: number, step?: number): Time[] => ["rest", ...moments(seconds, step)];
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);

// st: the wing on the viewer's right. mv: the one on the left, which fans.
const SIDES = ["st", "mv"] as const;
type Side = (typeof SIDES)[number];
const ARM_SKIN = (side: Side) => `.rs-ff-${side} .rs-ff-a .rs-ff-wg`;
const HAND_SKIN = (side: Side) => `.rs-ff-${side} .rs-ff-b .rs-ff-wg`;
const OUTER = (side: Side) => `.rs-ff-${side} .rs-ff-b .rs-ff-ba`;
const FAN_SKIN = ".rs-ff-ov .rs-ff-wg";
/** The skin in front of the belly. */
const FRONT = `.rs-ff-b .rs-ff-wg,${FAN_SKIN}`;
const BODY = ".rs-ff-bd";
const COLLAR = ".rs-ff-ma";
const SKULL = "ellipse.rs-ff-fa";
const MUZZLE = ".rs-ff-mz > .rs-ff-dk";
const EARS = ".rs-ff-er";

type Corners = [Point, Point, Point, Point, Point, ...Point[]];
/** Where the drawn corners of a line or an outline are: its points without those along its curves. */
const corners = (p: Pose, part: string, t: Time) =>
  strokesOf(p.all(part)[0], 1)[0]?.map((point) => p.point(part, point, t)) as Corners;
/** How wide a panel is shown: 1 open, 0 edge-on, below 0 folded over the belly. */
const width = (p: Pose, panel: "a" | "b", side: Side, t: Time) =>
  p.own(`.rs-ff-${side} .rs-ff-${panel}`, t)[0];
/** How far the wings reach from side to side. */
const span = (p: Pose, t: Time) => p.box(HAND_SKIN("st"), t).right - p.box(HAND_SKIN("mv"), t).left;
/** The share of the belly, down to a height, that lies under skin. */
const covered = (p: Pose, t: Time, { by = FRONT, to = 60 } = {}) => {
  const belly = p.strokes(BODY, t).flat();
  const skins = p.all(by).filter((skin) => p.seen(skin, "fill", t));
  const outlines = skins.map((skin) => p.strokes(skin, t).flat());
  const points = range(30, to, 2)
    .flatMap((y) => range(38, 62, 2).map((x): Point => [x, y]))
    .filter((point) => isInside(point, belly));
  expect(points.length).toBeGreaterThan(20);
  return points.filter((q) => outlines.some((line) => isInside(q, line))).length / points.length;
};
const shut = (p: Pose, seconds: number) =>
  moments(seconds).filter((t) => p.all(".rs-ff-li").every((lid) => p.seen(lid, "stroke", t)));
/** The color of the outer face of a hand: a gray over the skin. */
const outerFace = (p: Pose, side: Side, t: Time) => {
  const gray = channels(paintOf(p, OUTER(side), "fill", t));
  const mixed = channels(paintOf(p, HAND_SKIN(side), "fill", t)).map((c, i) =>
    Math.round(c + ((gray[i] as number) - c) * p.opacity(OUTER(side), t)),
  );
  return `#${mixed.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
};

describe("Indian flying fox", () => {
  describeSpinnerContract(IndianFlyingFoxSpinner, INDIAN_FLYING_FOX_INFO, {
    spec: "099-indian-flying-fox",
    scientificName: "Pteropus medius",
    behaviors: { "wing-spread": 5, fan: 4, rest: 6 },
    morphs: ["normal"],
    primary: "wing",
    secondary: "mantle",
    paper: ["mantle", "line", "nose", "eye", "glint", "mouth"],
  });

  it("FR-001: it hangs head down from a branch at the top, the face to the viewer and upside down", () => {
    for (const { id } of BEHAVIORS) {
      const p = pose(id);
      for (const t of ["rest" as const, 0, 1.5, 3.3]) {
        const [body, skull] = [p.box(BODY, t), p.box(SKULL, t)];
        expect(p.box(".rs-ff-br", t).bottom).toBeLessThan(Math.min(20, body.top));
        expect(skull.y).toBeGreaterThan(body.bottom);
        for (const eye of p.all(".rs-ff-ey"))
          expect(p.box(eye, t).y).toBeGreaterThan(p.box(".rs-ff-no", t).y + 8);
        for (const ear of p.all(EARS))
          expect(p.box(ear, t).bottom).toBeGreaterThan(skull.bottom + 3);
      }
    }
  });

  it("FR-002: two feet of five toes each hold the branch, in front of it, and the legs stay joined to them", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const p = pose(id);
      const [branch] = p.all(".rs-ff-br") as [Element];
      const feet = p.all(".rs-ff-to:not(.rs-ff-ed)");
      expect(feet).toHaveLength(2);
      for (const foot of feet) {
        expect(strokesOf(foot)).toHaveLength(5);
        expect(isOver(foot, branch)).toBe(true);
        for (const t of always(cycleSeconds, 0.25)) {
          const { left, right, top, bottom, x } = p.box(foot, t);
          const { y } = p.box(branch, t);
          expect(top < y - 2 && bottom > y + 2).toBe(true);
          const legs = p.strokes(".rs-ff-wg:not(.rs-ff-ed)", t).flat();
          const ankle = legs.filter((q) => q[0] > left && q[0] < right && q[1] < bottom);
          expect(Math.abs(boxOf(ankle).x - x), `${id} at ${t}`).toBeLessThan(1);
          expect(boxOf(ankle).width).toBeGreaterThan(3);
        }
      }
    }
  });

  it("FR-003: a wing is a bent arm, a thumb and four fingers with skin between them, the third the longest", () => {
    const p = pose("wing-spread");
    for (const side of SIDES) {
      const out = side === "st" ? 1 : -1;
      const [shoulder, elbow, end] = corners(p, `.rs-ff-${side} .rs-ff-am`, "rest");
      const [wrist, ...rest] = corners(p, HAND_SKIN(side), "rest");
      expect(distance(end, wrist)).toBeLessThan(0.5);
      expect(elbow[1]).toBeLessThan(Math.min(wrist[1] - 20, shoulder[1] - 10));
      expect((wrist[0] - elbow[0]) * out).toBeGreaterThan(10);
      expect(Math.abs(wrist[1] - p.box(BODY, "rest").bottom)).toBeLessThan(8);
      expect(p.box(`.rs-ff-${side} .rs-ff-th`, "rest").bottom).toBeGreaterThan(wrist[1] + 4);
      // Fifth, fourth, third and second finger: each a line from the wrist to its corner of the skin
      const tips = rest.slice(0, 4);
      const bones = ["h > .rs-ff-bn", "b > .rs-ff-bn", "b > .rs-ff-ii"].flatMap((bone) =>
        p.strokes(`.rs-ff-${side} .rs-ff-${bone}`, "rest"),
      );
      expect(bones).toHaveLength(4);
      bones.forEach((bone, i) => {
        expect(distance(bone[0] as Point, wrist)).toBeLessThan(0.1);
        expect(distance(bone.at(-1) as Point, tips[i] as Point)).toBeLessThan(3.5);
      });
      const angles = tips.map(([x, y]) => Math.atan2(wrist[1] - y, (x - wrist[0]) * out));
      expectStrictlyDecreasing(angles);
      const reach = tips.map((tip) => distance(tip, wrist));
      expect(Math.max(...reach)).toBe(reach[2]);
      // The skin is cut in between the tips and runs on to the ankle
      const [fifth, fourth, third] = rest;
      const outline = p.strokes(HAND_SKIN(side), "rest").flat();
      for (const tip of [fifth, third]) {
        expect(Math.max(tip[1], fourth[1])).toBeLessThan(wrist[1] - 40);
        const middle = boxOf([tip, fourth]);
        expect(isInside([middle.x, middle.y], outline)).toBe(false);
      }
      const [ankle, joint] = corners(p, ARM_SKIN(side), "rest");
      expect(distance(joint, fifth)).toBeLessThan(1);
      expect(distance(ankle, [50 + 5 * out, 10])).toBeLessThan(1);
    }
  });

  it("FR-004: a fox's face with a muzzle, large brown eyes, and two pointed ears without a nose leaf", () => {
    const p = pose("wing-spread");
    const skull = p.box(SKULL, "rest");
    const wedge = p.strokes(MUZZLE, "rest").flat();
    const outside = boxOf(wedge.filter(([, y]) => y <= skull.top));
    expect(outside.height).toBeGreaterThan(4);
    expect(outside.width).toBeLessThan(skull.width / 2);
    const [red, green, blue] = channels(paintOf(p, ".rs-ff-ey"));
    expect(red > green + 40 && green > blue + 40).toBe(true);
    expect(contrast(paintOf(p, ".rs-ff-ey"), paintOf(p, ".rs-ff-pu"))).toBeGreaterThan(4);
    for (const eye of p.all(".rs-ff-ey"))
      expect(p.box(eye, "rest").width).toBeGreaterThan(skull.width / 4);
    expect(p.all(EARS)).toHaveLength(2);
    for (const ear of p.all(EARS)) {
      const { bottom } = p.box(ear, "rest");
      const line = p.strokes(ear, "rest").flat();
      expect(bottom).toBeGreaterThan(skull.bottom + 5);
      expect(boxOf(line.filter(([, y]) => y > bottom - 3)).width).toBeLessThan(6);
    }
    expect(p.box(".rs-ff-no", "rest").height, "a nose, no leaf").toBeLessThan(5);
  });

  it("FR-005: rufous belly, golden collar, grayish brown wings, gray outside, dark ears and muzzle", () => {
    const p = pose("wing-spread");
    const [belly, collar] = [paintOf(p, BODY), paintOf(p, COLLAR)];
    const wing = paintOf(p, ARM_SKIN("st"));
    for (const warm of [belly, collar]) {
      const [red, green, blue] = channels(warm);
      expect(red > green + 40 && green > blue + 60).toBe(true);
    }
    for (const other of [belly, wing, paintOf(p, SKULL)])
      expect(channelSum(collar)).toBeGreaterThan(channelSum(other) + 100);
    const [red, green, blue] = channels(wing);
    expect(red).toBeGreaterThan(Math.max(green, blue) + 15);
    expect(chroma(wing)).toBeLessThan(45);
    for (const dark of [EARS, MUZZLE])
      expect(channelSum(paintOf(p, dark))).toBeLessThan(channelSum(wing) - 80);
    for (const side of SIDES) {
      expect(chroma(outerFace(p, side, 3))).toBeLessThan(chroma(wing) / 2);
      for (const t of moments(5))
        expect(p.seen(OUTER(side), "fill", t), `at ${t}`).toBe(width(p, "b", side, t) < 0);
    }
  });

  it("FR-006: both wings open over nearly the whole width, beat twice, wrap the body and open again", () => {
    const p = pose("wing-spread");
    for (const t of always(5))
      for (const panel of ["a", "b"] as const)
        expect(width(p, panel, "st", t)).toBeCloseTo(width(p, panel, "mv", t), 5);
    for (const t of ["rest" as const, 0, 4.3]) expect(span(p, t)).toBeGreaterThan(90);
    const open = (t: Time) => width(p, "b", "st", t);
    const beating = range(0, 1.8, 0.05);
    expect(Math.min(...beating.map(open)), "never closed in a beat").toBeGreaterThan(0.4);
    expect(runs(beating, (t) => open(t) < 0.75).filter(({ is }) => is)).toHaveLength(2);
    for (const t of range(2.85, 3.4, 0.05)) {
      expect(covered(p, t)).toBeGreaterThan(0.75);
      expect(span(p, t)).toBeLessThan(50);
    }
  });

  it("FR-007: arm and hand stay joined at the wrist; the arm leads as a wing opens, the hand as it closes", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const p = pose(id);
      for (const t of always(cycleSeconds))
        for (const side of SIDES) {
          const skin = id === "fan" && side === "mv" ? FAN_SKIN : ARM_SKIN(side);
          expect(p.seen(skin, "fill", t)).toBe(true);
          const [wrist] = corners(p, HAND_SKIN(side), t);
          const gaps = corners(p, skin, t).map((corner) => distance(corner, wrist));
          expect(Math.min(...gaps), `${id} at ${t}`).toBeLessThan(0.5);
        }
    }
    const p = pose("wing-spread");
    const opened = (["a", "b"] as const).map((panel) =>
      range(3.4, 5, 0.02).find((t) => width(p, panel, "st", t) > 0.97),
    ) as [number, number];
    expect(opened[1]).toBeGreaterThan(opened[0] + 0.1);
    const folded = range(1.8, 3, 0.02).find((t) => width(p, "b", "st", t) < 0) as number;
    expect(width(p, "a", "st", folded), "the arm is still spread").toBeGreaterThan(0.95);
  });

  it("FR-008: in fan one wing stays folded; the other lies across the belly, its tip past the folded one", () => {
    const p = pose("fan");
    for (const t of always(4)) {
      expect(width(p, "a", "st", t)).toBeLessThan(0.5);
      expect(covered(p, t, { by: HAND_SKIN("st") }), "by the folded hand").toBeLessThan(0.1);
      expect(covered(p, t, { to: 38 }), "the upper belly").toBeGreaterThan(0.95);
      const [, , , [x, y]] = corners(p, HAND_SKIN("mv"), t);
      const [, top, low] = corners(p, ARM_SKIN("st"), t);
      const folded = top[0] + ((low[0] - top[0]) * (y - top[1])) / (low[1] - top[1]);
      expect(x, `the tip at ${t}`).toBeGreaterThan(folded + 7);
    }
    expect(covered(p, "rest")).toBeGreaterThan(0.7);
  });

  it("FR-008: once a second the lower edge of the hand goes from the chin to mid-belly and back", () => {
    const p = pose("fan");
    const edge = (t: Time) => {
      const outline = p.strokes(HAND_SKIN("mv"), t).flat();
      return Math.max(...range(25, 75, 0.5).filter((y) => isInside([50, y], outline)));
    };
    const middle = p.box(BODY, "rest").y;
    for (const t of range(0, 3)) {
      expect(edge(t)).toBeGreaterThan(p.box(MUZZLE, t).top);
      expect(edge(t + 0.5)).toBeLessThan(middle + 5);
    }
    const raised = runs(moments(4), (t) => edge(t) < middle + 10).filter(({ is }) => is);
    expect(raised).toHaveLength(4);
  });

  it("FR-009: at rest both wings hide the belly, one over the other, and leave the head and both wrists out", () => {
    const p = pose("rest");
    const layers = [BODY, HAND_SKIN("st"), HAND_SKIN("mv"), SKULL].flatMap((part) => p.all(part));
    layers.slice(1).forEach((part, i) => expect(isOver(part, layers[i] as Element)).toBe(true));
    for (const t of always(6, 0.5)) {
      expect(covered(p, t)).toBeGreaterThan(0.75);
      expect(p.box(HAND_SKIN("mv"), t).right).toBeGreaterThan(p.box(HAND_SKIN("st"), t).left + 10);
      for (const [wrist] of SIDES.map((side) => corners(p, HAND_SKIN(side), t)))
        expect(Math.abs(wrist[0] - p.box(SKULL, t).x)).toBeGreaterThan(17);
    }
  });

  it("FR-010: at rest it swings, looks aside with the muzzle ahead, moves its ears, then yawns with its eyes shut", () => {
    const p = pose("rest");
    const times = moments(6);
    const swing = spread(times.map((t) => turnOf(p.own(".rs-ff-sw", t))));
    expect(swing > 2 && swing < 5).toBe(true);
    const aside = (part: string, t: Time) => p.box(SKULL, t).x - p.box(part, t).x;
    const looks = times.filter((t) => aside(MUZZLE, t) > 4);
    expect(looks.length * 0.05).toBeGreaterThan(1);
    for (const t of looks) expect(aside(MUZZLE, t)).toBeGreaterThan(aside(".rs-ff-fc", t) + 1);
    for (const ear of p.all(EARS))
      expect(spread(looks.map((t) => turnOf(p.own(ear, t))))).toBeGreaterThan(12);
    const mouth = (q: Pose, t: Time) => q.box(MUZZLE, t).top - q.box(".rs-ff-mo", t).top;
    const yawn = times.filter((t) => mouth(p, t) > 3);
    expect(yawn.length * 0.05).toBeGreaterThan(0.7);
    expect(yawn[0]).toBeGreaterThan(looks.at(-1) as number);
    const closed = shut(p, 6);
    expect(yawn.filter((t) => closed.includes(t)).length).toBeGreaterThan(yawn.length * 0.8);
    for (const id of ["wing-spread", "fan"] as const)
      for (const t of moments(4, 0.5)) expect(mouth(pose(id), t)).toBeLessThan(0);
  });

  it("FR-011: once a cycle both eyes are lines for over half a second, wrapped up in wing-spread", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const p = pose(id);
      const closed: Time[] = shut(p, cycleSeconds);
      expect(closed.length * 0.05).toBeGreaterThan(0.5);
      expect(runs(moments(cycleSeconds), (t) => closed.includes(t))).toHaveLength(3);
      for (const t of always(cycleSeconds))
        for (const eye of p.all(".rs-ff-ey,.rs-ff-pu,.rs-ff-gl"))
          expect(p.seen(eye, "fill", t), `${id} at ${t}`).toBe(!closed.includes(t));
      if (id === "wing-spread") for (const t of closed) expect(covered(p, t)).toBeGreaterThan(0.4);
    }
  });

  it("FR-012: both faces of the wings, the belly and the rim of the ears hold on a white and on a dark page", () => {
    const p = pose("wing-spread");
    const skins = [HAND_SKIN("st"), HAND_SKIN("mv"), ARM_SKIN("st"), ARM_SKIN("mv"), BODY];
    const colors = [...skins.map((part) => paintOf(p, part)), outerFace(p, "st", 3)];
    for (const color of [...colors, paintOf(p, EARS, "stroke")])
      for (const page of ["#ffffff", "#0d1117"]) expect(contrast(color, page)).toBeGreaterThan(3);
    for (const ear of p.all(EARS))
      expect(Number(p.value(ear, "stroke-width", 0))).toBeGreaterThan(1);
  });

  it("FR-013: in mono paper lines draw arm, fingers and edges, a collar parts the head, a hem muzzle and jaw", () => {
    for (const { id } of BEHAVIORS) {
      const p = pose(id, true);
      const lines = { ".rs-ff-bn": 1, ".rs-ff-am": 2, ".rs-ff-ed": 2 };
      for (const [part, least] of Object.entries(lines))
        for (const line of p.all(part)) {
          expect(p.value(line, "stroke", 0)).toBe(MONO.secondaryColor);
          expect(Number(p.value(line, "stroke-width", 0))).toBeGreaterThanOrEqual(least);
        }
      expect(p.all(".rs-ff-bn")).toHaveLength(6);
      // Five skins, the body, the toes of two feet
      expect(p.all(".rs-ff-ed:not(.rs-ff-mz *)")).toHaveLength(8);
      const [jaw, muzzle] = p.all(".rs-ff-mz .rs-ff-ed") as [Element, Element];
      for (const skin of p.all(FRONT)) expect(isOver(jaw, skin) && isOver(muzzle, jaw)).toBe(true);
      expect(paintOf(p, COLLAR)).toBe(MONO.secondaryColor);
      expect(p.box(COLLAR, 0).width).toBeGreaterThan(p.box(SKULL, 0).width + 4);
      for (const ink of [BODY, SKULL, MUZZLE, HAND_SKIN("st"), HAND_SKIN("mv")])
        expect(paintOf(p, ink)).toBe(MONO.color);
    }
  });
});
