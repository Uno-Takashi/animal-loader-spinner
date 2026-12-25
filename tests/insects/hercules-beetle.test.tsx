import { describe, expect, it } from "vitest";
import { HERCULES_BEETLE_INFO, HerculesBeetleSpinner } from "../../src/insects/hercules-beetle";
import type { HerculesBeetleBehavior } from "../../src/insects/hercules-beetle";
import { describeSpinnerContract } from "../contract";
import { contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  apply,
  boxOf,
  distance,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/049-hercules-beetle/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HerculesBeetleSpinner);
const posed = (behavior: HerculesBeetleBehavior) => poseOf(setup({ behavior }).frame);
const BEHAVIORS = HERCULES_BEETLE_INFO.behaviors;

const FRONT = ["n1", "f1"];
const MIDDLE = ["n2", "f2"];
/** The upper side of the log. */
const LOG = 80;

/** The animal on its log; "rear up" draws it a little smaller. */
const SCENE = ".rs-hb-scene";
/** The group that holds the wing case, the head and the thorax. */
const BODY = "g:has(> .rs-hb-seam)";
const HEAD = ".rs-hb-head:not(.rs-hb-edge *)";
const CASE = ".rs-hb-case:not(.rs-hb-edge *)";
const LOWER = `${HEAD} > .rs-hb-dark`;
/** The thorax and its horn, one shape. */
const UPPER = `${BODY} > .rs-hb-dark`;

/** The parts of the animal, without their second copies in the rim behind it. */
const own = (pose: Pose, selector: string) =>
  pose.all(selector).filter((element) => !element.closest(".rs-hb-edge"));
/** The first stroke of a part as it is drawn. */
const outline = (pose: Pose, target: string) => strokesOf(pose.all(target)[0])[0] as Point[];
/** The same with only the ends of its lines and curves. */
const corners = (pose: Pose, target: string) => strokesOf(pose.all(target)[0], 1)[0] as Point[];

/** How far the horn of the head is turned: 0 as it is drawn, with the horns shut. */
const horn = (pose: Pose) => (t: Time) => turnOf(pose.matrix(HEAD, t, BODY));
/** How far the body is turned about its hind legs. */
const lean = (pose: Pose) => (t: Time) =>
  turnOf(pose.matrix(pose.all(BODY)[0]?.parentElement as Element, t, SCENE));

/** Where the ankle and the end of the foot of a leg are, on the log or above it. */
function footOf(pose: Pose, leg: string) {
  const [foot] = own(pose, `.rs-hb-${leg}c > .rs-hb-tar`) as [Element];
  const [ankle, toe] = strokesOf(foot)[0] as [Point, Point];
  const place = (point: Point) => (t: Time) => apply(pose.matrix(foot, t, SCENE), point);
  return { ankle, toe, ankleAt: place(ankle), toeAt: place(toe) };
}

describe("Hercules beetle", () => {
  describeSpinnerContract(HerculesBeetleSpinner, HERCULES_BEETLE_INFO, {
    spec: "049-hercules-beetle",
    scientificName: "Dynastes hercules",
    behaviors: { pincer: 2.8, "rear-up": 6, bow: 2.4 },
    morphs: ["normal", "dark"],
    primary: "body",
    secondary: "horn",
  });

  it("FR-002: the upper horn belongs to the thorax, is the longer one, curves down, and never moves alone", () => {
    const { frame } = setup();
    const pose = poseOf(frame);
    const shape = corners(pose, UPPER);
    const tip = shape.reduce((a, b) => (b[0] > a[0] ? b : a));
    const top = shape.reduce((a, b) => (b[1] < a[1] ? b : a));
    expect(tip[1] - top[1]).toBeGreaterThan(15);
    const reach = Math.max(...corners(pose, LOWER).map((p) => p[0]));
    expect(tip[0]).toBeGreaterThan(reach + 3);
    // One tooth on its underside: a corner that hangs clearly lower than both of its neighbors, about
    // midway between the rear edge of the thorax and the tip.
    const teeth = shape.filter((p, i) => {
      const [before, after] = [shape[i - 1], shape[i + 1]];
      return (
        before &&
        after &&
        p[0] > 57 &&
        p[0] < tip[0] - 5 &&
        p[1] - Math.max(before[1], after[1]) > 3
      );
    });
    expect(teeth).toHaveLength(1);
    expect(Math.abs((teeth[0]?.[0] ?? 0) - (shape[0]![0] + tip[0]) / 2)).toBeLessThan(6);
    // Its free part makes up at least 40 % of the animal.
    const face = 58; // where the horn leaves the pronotum: the root of the tooth
    expect((tip[0] - face) / (tip[0] - 6)).toBeGreaterThan(0.4);
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const moving = posed(id);
      const thorax = moving.all(BODY)[0]?.parentElement as Element;
      const start = moving.matrix(UPPER, 0, thorax);
      for (const t of moments(cycleSeconds)) {
        expect(moving.matrix(UPPER, t, thorax)).toEqual(start);
      }
    }
    // Rusty fur along its underside, over most of the free part, behind it
    const fur = corners(pose, `${BODY} > .rs-hb-fur`);
    expect((fur.at(-1)?.[0] ?? NaN) - (fur[0]?.[0] ?? NaN)).toBeGreaterThan(25);
    const [behind, front] = [`${BODY} > .rs-hb-fur`, UPPER].map((part) => pose.all(part)[0]);
    expect(isOver(front as Element, behind as Element)).toBe(true);
    expect(pose.value(behind as Element, "stroke", "rest")).toBe(
      frame.style.getPropertyValue("--rs-fur"),
    );
  });

  it("FR-003: the lower horn is on the head, curves up to its tip, with one strong and one small tooth", () => {
    const shape = corners(posed("pincer"), LOWER);
    const low = shape.reduce((a, b) => (b[1] > a[1] ? b : a));
    const tip = shape.filter((p) => p[0] > 80).reduce((a, b) => (b[1] < a[1] ? b : a));
    expect(low[1] - tip[1]).toBeGreaterThan(10);
    // A tooth is a corner that stands higher than both of its neighbors, short of the tip.
    const teeth = shape.filter((p, i) => {
      const [before, after] = [shape[i - 1], shape[i + 1]];
      return before && after && p[0] > 62 && p !== tip && p[1] < before[1] && p[1] < after[1];
    });
    expect(teeth).toHaveLength(2);
  });

  it("FR-004: six legs, each foot with two claws on the log", () => {
    const pose = posed("pincer");
    expect(own(pose, ".rs-hb-fem")).toHaveLength(6);
    expect(own(pose, ".rs-hb-tib")).toHaveLength(6);
    // A foot with its first claw, and the second one; the other lines are the teeth of a shin
    const feet = own(pose, ".rs-hb-tar").filter((foot) => strokesOf(foot)[0]?.length === 3);
    expect(feet).toHaveLength(6);
    for (const foot of feet) {
      const [line = [], claw = [], ...more] = strokesOf(foot);
      expect(more).toEqual([]);
      expect(claw[0]).toEqual(line[1]);
      for (const [, y] of [line[0], line[1]] as Point[]) {
        expect(y).toBeLessThanOrEqual(LOG);
        expect(y).toBeGreaterThan(LOG - 2.5);
      }
    }
    expect(pose.all("rect.rs-hb-bark")[0]?.getAttribute("y")).toBe(`${LOG}`);
  });

  it("FR-005: the hind legs stand still in every behavior, and the body turns about their hip", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const hind = pose.all(".rs-hb-fem:not(.rs-hb-j *)");
      expect(hind).toHaveLength(4); // near and far, each also in the rim
      const body = pose.all(BODY)[0]?.parentElement as Element;
      for (const thigh of hind) {
        const hip = strokesOf(thigh)[0]?.[0] as Point;
        for (const t of ["rest" as const, ...moments(cycleSeconds)]) {
          expect(pose.matrix(thigh, t, SCENE)).toEqual([1, 0, 0, 1, 0, 0]);
          expect(distance(apply(pose.matrix(body, t, SCENE), hip), hip)).toBeLessThan(3);
        }
      }
    }
  });

  it("FR-005: no foot slides while it carries weight, in any behavior", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const body = lean(pose);
      for (const leg of [...FRONT, ...MIDDLE]) {
        const { ankle, toe, ankleAt, toeAt } = footOf(pose, leg);
        // The front feet leave the log when the body is 4 degrees up, the middle ones at 8 degrees
        const free = FRONT.includes(leg) ? -4.01 : -8.01;
        for (const t of moments(cycleSeconds, 0.02).filter((s) => body(s) >= free)) {
          expect(distance(ankleAt(t), ankle), `${id} ${leg} at ${t}`).toBeLessThan(0.7);
          // The foot lies flat: its front end stays where it is, too
          expect(distance(toeAt(t), toe), `toes of ${id} ${leg} at ${t}`).toBeLessThan(0.9);
        }
      }
    }
  });

  it("FR-006, SC-001: the horns open wide, shut fast without crossing, hold, and shut once more", () => {
    const pose = posed("pincer");
    const seconds = moments(2.8, 0.01);
    const turn = horn(pose);
    const rest = turn("rest");
    expect(turn(0)).toBeCloseTo(rest);
    const [wide, shut] = [Math.max(...seconds.map(turn)), Math.min(...seconds.map(turn))];
    expect(wide - rest).toBeGreaterThanOrEqual(12);
    expect(rest - shut).toBeGreaterThanOrEqual(7);
    const states = seconds.map((t) =>
      turn(t) > rest + 10 ? "wide" : turn(t) < rest - 5 ? "shut" : "",
    );
    expect(states.filter((state, i) => state && state !== states[i - 1])).toEqual([
      "wide",
      "shut",
      "shut",
    ]);
    const open = seconds.filter((t) => turn(t) > wide - 1e-6);
    const [from = NaN, to = NaN] = [open[0], open.at(-1)];
    const first = seconds.find((t) => turn(t) < shut + 1e-6) ?? NaN;
    expect(to - from).toBeGreaterThan(0.2);
    expect(first - to).toBeLessThan(from / 1.8); // shuts about twice as fast
    // Until it opens halfway, the grip holds: it does not drift open
    const again = seconds.find((t) => t > first && turn(t) > shut + 2) ?? NaN;
    expect(again - first).toBeGreaterThanOrEqual(0.3);
    const half = Math.max(...seconds.filter((t) => t > first && t < 2.7).map(turn));
    expect(half).toBeGreaterThan(rest);
    expect(half).toBeLessThan((rest + wide) / 2);

    // The two tips: almost touching when shut, clearly apart at rest, never one past the other
    const tip = corners(pose, LOWER)
      .filter(([x]) => x > 86)
      .reduce((a, b) => (b[1] < a[1] ? b : a));
    const upper = outline(pose, UPPER);
    const gap = (t: Time) => {
      const [x, y] = apply(pose.matrix(LOWER, t, BODY), tip);
      const above = upper.flatMap(([bx, by], i) => {
        const [ax, ay] = upper.at(i - 1) as Point;
        return ax > x === bx > x ? [] : [ay + ((x - ax) / (bx - ax)) * (by - ay)];
      });
      return y - Math.max(...above);
    };
    for (const t of seconds) expect(gap(t), `the tips at ${t}`).toBeGreaterThan(0);
    expect(gap(first)).toBeLessThan(2);
    expect(gap("rest")).toBeGreaterThan(4);
    expect(gap(from)).toBeGreaterThan(13);
    // The body rises while the horns open and leans into the grip
    expect(lean(pose)(from)).toBeLessThan(-2);
    expect(lean(pose)(first)).toBeGreaterThan(2);
  });

  it("FR-007: it grips first, rises steeply onto the tip of the abdomen, holds for 2 s, and comes down", () => {
    const pose = posed("rear-up");
    const seconds = moments(6, 0.01);
    const body = lean(pose);
    const up = seconds.filter((t) => body(t) <= -55);
    const [from = NaN, to = NaN] = [up[0], up.at(-1)];
    expect(up).toHaveLength(Math.round((to - from) / 0.01) + 1);
    expect(to - from).toBeGreaterThanOrEqual(2);
    const leaves = seconds.filter((t) => t < from && body(t) >= 0).at(-1) ?? NaN;
    const lands = seconds.find((t) => t > to && body(t) >= 0) ?? NaN;
    for (const t of seconds.filter((s) => s >= leaves && s <= lands)) {
      expect(horn(pose)(t), `the horns at ${t}`).toBeLessThan(2.5);
    }
    // At the top it stands more than 65 degrees steep, the tip of the abdomen down on the log
    const top = seconds.reduce((a, b) => (body(b) < body(a) ? b : a));
    const back = pose.matrix(CASE, top, SCENE);
    expect(turnOf(back)).toBeLessThanOrEqual(-65);
    const rear = boxOf(outline(pose, CASE).map((point) => apply(back, point)));
    expect(Math.abs(rear.bottom - LOG)).toBeLessThan(1.5);
  });

  it("FR-007: the front feet leave first and land last, and no foot dips into the log on its way", () => {
    const pose = posed("rear-up");
    const seconds = moments(6, 0.02);
    const away = (leg: string) => {
      const { ankle, ankleAt, toeAt } = footOf(pose, leg);
      for (const t of seconds) {
        expect(Math.max(ankleAt(t)[1], toeAt(t)[1]), `${leg} at ${t}`).toBeLessThan(LOG + 0.3);
      }
      const free = seconds.filter((t) => distance(ankleAt(t), ankle) > 1);
      return [free[0], free.at(-1)] as [number, number];
    };
    for (const front of FRONT) {
      for (const middle of MIDDLE) {
        expect(away(front)[0]).toBeLessThan(away(middle)[0]);
        expect(away(front)[1]).toBeGreaterThan(away(middle)[1]);
      }
    }
    // At the top all four are stretched out in front of the belly, high above the log
    const top = seconds.reduce((a, b) => (lean(pose)(b) < lean(pose)(a) ? b : a));
    for (const leg of [...FRONT, ...MIDDLE]) {
      const [x, y] = footOf(pose, leg).ankleAt(top);
      expect(LOG - y).toBeGreaterThan(15);
      expect(x).toBeGreaterThan(31 + 15); // the hip of the hind legs is at 31
    }
  });

  it("FR-007: without motion, rear up holds the raised pose with the horns shut", () => {
    const pose = posed("rear-up");
    const top = 0.36 * 6;
    expect(lean(pose)("rest")).toBeLessThan(-55);
    for (const part of [HEAD, BODY, ...pose.all(".rs-hb-j")]) {
      const raised = pose.matrix(part, top);
      pose.matrix(part, "rest").forEach((n, i) => expect(n).toBeCloseTo(raised[i] ?? NaN));
    }
  });

  it("FR-008: it bows three times and pauses, the horns held still", () => {
    const pose = posed("bow");
    const seconds = moments(2.4, 0.012);
    const body = lean(pose);
    const low = Math.max(...seconds.map(body));
    expect(low).toBeGreaterThanOrEqual(7);
    const dips = seconds.filter((t) => body(t) > low - 1e-6);
    expect(dips).toHaveLength(3);
    dips.slice(1).forEach((dip, i) => {
      const before = dips[i] ?? NaN;
      expect(dip - before).toBeGreaterThanOrEqual(0.5); // never faster than twice a second
      expect(body((dip + before) / 2)).toBeLessThan(0);
    });
    const pause = seconds.filter((t) => t > (dips[2] ?? NaN) && body(t) === 0);
    expect(pause.length * 0.012).toBeGreaterThanOrEqual(0.5);
    for (const t of seconds) expect(horn(pose)(t)).toBeCloseTo(horn(pose)("rest"));
  });

  it("SC-002: nothing leaves the frame, and no motion jumps where it begins again", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      expectSeamless(pose);
      for (const t of ["rest" as const, ...moments(cycleSeconds)]) {
        const { left, right, top, bottom } = pose.box(SCENE, t);
        expect(Math.min(left, top), `${id} at ${t}`).toBeGreaterThanOrEqual(1);
        expect(Math.max(right, bottom), `${id} at ${t}`).toBeLessThanOrEqual(99);
      }
    }
  });

  it("FR-009: one male and nothing else: two horns, one eye, no rival", () => {
    const pose = posed("pincer");
    expect(own(pose, ".rs-hb-head")).toHaveLength(1);
    expect(own(pose, ".rs-hb-case")).toHaveLength(1);
    expect(own(pose, ".rs-hb-dark")).toHaveLength(3); // abdomen, head, pronotum
    expect(own(pose, "circle")).toHaveLength(2); // the eye and its glint
    // Nothing but these parts, and the only thing that sticks out of the back is the horn itself.
    const count: Record<string, number> = {};
    for (const e of own(pose, "path,rect,circle")) {
      const name = e.getAttribute("class") ?? "";
      if (!e.closest(".rs-hb-j")) count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-hb-bark": 1,
      "rs-hb-fem": 2,
      "rs-hb-tib": 2,
      "rs-hb-tar": 3,
      "rs-hb-tuft": 2,
      "rs-hb-dark": 3,
      "rs-hb-case": 1,
      "rs-hb-gloss": 1,
      "rs-hb-spot": 1,
      "rs-hb-eye": 1,
      "rs-hb-glint": 1,
      "rs-hb-shine": 2,
      "rs-hb-fur": 1,
      "rs-hb-seam": 1,
    });
    const [back, head, wing] = [UPPER, LOWER, CASE].map((part) => outline(pose, part)) as [
      Point[],
      Point[],
      Point[],
    ];
    const peaks = back.filter((p, i) => {
      const [before, after] = [back[i - 1], back[i + 1]];
      return before && after && p[0] > 36 && p[1] < before[1] && p[1] <= after[1] && p[1] < 36;
    });
    expect(peaks).toHaveLength(1);
    // The lines and marks lie on their own part.
    const [onHead, onBack] = own(pose, ".rs-hb-shine").map((line) => strokesOf(line)[0]) as [
      Point[],
      Point[],
    ];
    for (const p of onHead) expect(isInside(p, head), `${p}`).toBe(true);
    for (const p of onBack) expect(isInside(p, back), `${p}`).toBe(true);
    const at = (e: Element): Point => [Number(e.getAttribute("cx")), Number(e.getAttribute("cy"))];
    const [eye, glint] = own(pose, "circle") as [Element, Element];
    expect(isInside(at(eye), head, Number(eye.getAttribute("r")) + 0.5)).toBe(true);
    expect(distance(at(eye), at(glint))).toBeLessThan(
      Number(eye.getAttribute("r")) - Number(glint.getAttribute("r")),
    );
    // The spots: at least five, of uneven size, all on the wing cases.
    const spots = strokesOf(own(pose, ".rs-hb-spot")[0]).map(boxOf);
    expect(spots.length).toBeGreaterThanOrEqual(5);
    expect(new Set(spots.map(({ width }) => width.toFixed(2))).size).toBeGreaterThan(2);
    for (const { x, y, width } of spots) {
      expect(width).toBeGreaterThanOrEqual(1.6 - 1e-6);
      expect(isInside([x, y], wing, width / 2), `spot at ${x} ${y}`).toBe(true);
    }
  });

  it("FR-010: a rim behind the whole animal follows every part and stands out on both backgrounds", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { frame } = setup({ behavior: id });
      const pose = poseOf(frame);
      const edge = frame.style.getPropertyValue("--rs-edge");
      const place = (element: Element) =>
        JSON.stringify(moments(cycleSeconds, 0.2).map((t) => pose.matrix(element, t)));
      const width = (element: Element) =>
        (pose.value(element, "stroke-width", "rest")?.match(/[\d.]+(?=px)/g) ?? [])
          .map(Number)
          .reduce((a, b) => a + b, 0);
      const copies = pose.all(".rs-hb-edge path");
      const shapes = own(pose, ".rs-hb-fem,.rs-hb-tib,.rs-hb-tar,.rs-hb-dark,.rs-hb-case");
      expect(shapes.length).toBeGreaterThan(20);
      for (const shape of shapes) {
        const copy = copies.find(
          (c) => c.getAttribute("d") === shape.getAttribute("d") && place(c) === place(shape),
        ) as Element;
        expect(copy, `the rim of ${shape.getAttribute("d")}`).toBeDefined();
        expect(width(copy) - width(shape)).toBeGreaterThanOrEqual(1);
        expect(width(copy) - width(shape)).toBeLessThanOrEqual(2);
      }
      for (const copy of copies) expect(pose.value(copy, "stroke", "rest")).toBe(edge);
      expect(isOver(own(pose, ".rs-hb-fem")[0] as Element, copies.at(-1) as Element)).toBe(true);
    }
    for (const morph of ["normal", "dark"] as const) {
      const edge = setup({ morph }).frame.style.getPropertyValue("--rs-edge");
      expect(contrast(edge, "#0d1117"), morph).toBeGreaterThanOrEqual(3);
      expect(contrast(edge, "#ffffff"), morph).toBeGreaterThanOrEqual(3);
    }
  });

  it("FR-011, FR-012: mono cuts out the seam, the spots and the eye; the dark morph only darkens the wing cases", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const ink = token({ variant: "mono" }, "body");
    for (const name of ["horn", "edge", "bark", "fur", "shine", "gloss"]) {
      expect(token({ variant: "mono" }, name)).toBe(ink);
    }
    expect(token({ variant: "mono" }, "line")).not.toBe(ink);
    const [olive, dark] = [token({}, "body"), token({ morph: "dark" }, "body")];
    expect(lightness(olive) - lightness(dark)).toBeGreaterThan(200);
    for (const name of ["horn", "edge", "fur", "line", "shine", "bark"]) {
      expect(token({ morph: "dark" }, name)).toBe(token({}, name));
    }
    // The marks take the color of the cut-outs, and the eye has a ring that stands out on the head
    const pose = posed("pincer");
    for (const [part, property, color] of [
      ["spot", "fill", "line"],
      ["eye", "fill", "line"],
      ["seam", "stroke", "line"],
      ["eye", "stroke", "shine"],
    ] as const) {
      expect(pose.value(`.rs-hb-${part}`, property, "rest")).toBe(token({}, color));
    }
    expect(contrast(token({}, "shine"), token({}, "horn"))).toBeGreaterThan(2.5);
    // The seam ends inside the shape, so that the silhouette stays in one piece
    const shapes = [UPPER, CASE].map((part) => outline(pose, part));
    const seam = outline(pose, ".rs-hb-seam");
    for (const point of seam) {
      expect(
        shapes.some((shape) => isInside(point, shape)),
        `${point}`,
      ).toBe(true);
    }
    expect(boxOf(seam).top).toBeGreaterThan(boxOf(outline(pose, CASE)).top + 2);
    expect(boxOf(seam).bottom).toBeLessThan(boxOf(outline(pose, CASE)).bottom - 2);
  });
});
