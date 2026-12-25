import { describe, expect, it } from "vitest";
import {
  RHINOCEROS_BEETLE_INFO,
  RhinocerosBeetleSpinner,
} from "../../src/insects/rhinoceros-beetle";
import type { RhinocerosBeetleBehavior } from "../../src/insects/rhinoceros-beetle";
import { describeSpinnerContract } from "../contract";
import { contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Target,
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

// The requirements in specs/034-rhinoceros-beetle/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RhinocerosBeetleSpinner);
const posed = (behavior: RhinocerosBeetleBehavior) => poseOf(setup({ behavior }).frame);
const BEHAVIORS = RHINOCEROS_BEETLE_INFO.behaviors;

/** The artwork, turned so that the trunk of the tree lies level: "up" here is away from the bark. */
const LEVEL = "svg > g";
/** The part of the animal itself, not its second copy in the rim behind it. */
const own = (part: string) => `${part}:not(.rs-rb-edge *)`;
const HEAD = own(".rs-rb-head");
const TRUNK = ".rs-rb-trunk:has(> .rs-rb-head):not(.rs-rb-edge *)";

const ends = (strokes: Point[][]) => strokes.map((stroke) => stroke.at(-1) as Point);

/** How far an element is turned in the group around it that is given. */
const turn = (pose: Pose, target: Target, within: Target) => (t: Time) =>
  turnOf(pose.matrix(target, t, within));

/** Where the outline of an element is, with the trunk of the tree level. */
const level = (pose: Pose, element: Element, t: Time): Point[] =>
  strokesOf(element)
    .flat()
    .map((point) => apply(pose.matrix(element, t, LEVEL), point));

const barkOf = (pose: Pose) => {
  const [bark] = pose.all("rect.rs-rb-bark") as [Element];
  const [x = NaN, top = NaN, width = NaN, height = NaN] = ["x", "y", "width", "height"].map((n) =>
    Number(bark.getAttribute(n)),
  );
  return { left: x, right: x + width, top, bottom: top + height };
};

describe("Japanese rhinoceros beetle", () => {
  describeSpinnerContract(RhinocerosBeetleSpinner, RHINOCEROS_BEETLE_INFO, {
    spec: "034-rhinoceros-beetle",
    scientificName: "Trypoxylus dichotomus",
    behaviors: { "horn-pry": 3.2, "sap-feed": 2.4, "wing-spread": 5 },
    morphs: ["normal", "red", "black"],
    primary: "body",
    secondary: "horn",
  });

  it("FR-002: the horn of the head forks twice into four tips and is what reaches farthest", () => {
    const pose = posed("horn-pry");
    const [arm] = pose.all(`${HEAD} .rs-rb-arm`);
    const [tip] = pose.all(`${HEAD} .rs-rb-tip`);
    const arms = strokesOf(arm);
    const tips = strokesOf(tip);
    expect(arms).toHaveLength(2);
    expect(arms[0]?.[0]).toEqual(arms[1]?.[0]);
    expect(tips).toHaveLength(4);
    for (const end of ends(arms))
      expect(tips.filter(([from]) => distance(from as Point, end) === 0)).toHaveLength(2);
    expect(pose.box(tip as Element, "rest").right).toBe(pose.box(".rs-rb-edge", "rest").right);
  });

  it("FR-003: the horn of the thorax is fixed, less than half as long, with one fork", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const [crest] = pose.all(own(".rs-rb-crest")) as [Element];
      for (const t of moments(cycleSeconds)) {
        expect(pose.matrix(crest, t, TRUNK)).toEqual([1, 0, 0, 1, 0, 0]);
      }
    }
    const pose = posed("horn-pry");
    const crest = strokesOf(pose.all(own(".rs-rb-crest"))[0]);
    expect(crest).toHaveLength(2);
    const joint: Point = [64, 61.5]; // of the head
    const root: Point = [64, 45]; // the top of the pronotum, where the horn leaves it
    const long = ends(strokesOf(pose.all(`${HEAD} .rs-rb-tip`)[0])).map((p) => distance(p, joint));
    const short = ends(crest).map((p) => distance(p, root));
    expect(Math.max(...short)).toBeLessThan(Math.max(...long) / 2);
  });

  it("FR-004: six legs, each foot on the bark, two claws on each foot of the near side", () => {
    const pose = posed("horn-pry");
    const { top, bottom } = barkOf(pose);
    const shins = pose.all(own(".rs-rb-tib"));
    expect(shins).toHaveLength(6);
    expect(pose.all(own(".rs-rb-fem"))).toHaveLength(6);
    for (const shin of shins) {
      const ankle = strokesOf(shin)[0]?.[0]?.[1];
      expect(ankle).toBeGreaterThan(top - 1);
      expect(ankle).toBeLessThan(bottom);
    }
    const near = strokesOf(pose.all(`${own("g")} > .rs-rb-tar`)[1]);
    expect(near).toHaveLength(6); // foot with one claw, second claw, three times
    for (const i of [0, 2, 4]) expect(near[i + 1]?.[0]).toEqual(near[i]?.[1]);
  });

  it("FR-005: no foot slides, and every leg stays joined to the body, in all behaviors", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const feet = pose.all(".rs-rb-tar:not(.rs-rb-j *,.rs-rb-head *)");
      expect(feet).toHaveLength(4); // near and far, each also in the rim
      const legs = pose.all(".rs-rb-j.rs-rb-fem").map((thigh) => {
        const shin = thigh.parentElement?.querySelector(".rs-rb-tib") as Element;
        return {
          thigh,
          shin,
          hip: strokesOf(thigh)[0]?.at(-1) as Point,
          ankle: strokesOf(shin)[0]?.[0] as Point,
        };
      });
      expect(legs).toHaveLength(12);
      for (const t of ["rest" as const, ...moments(cycleSeconds)]) {
        for (const foot of feet) {
          expect(pose.matrix(foot, t, LEVEL)).toEqual([1, 0, 0, 1, 0, 0]);
        }
        for (const { thigh, shin, hip, ankle } of legs) {
          const slip = distance(pose.point(shin, ankle, t), pose.point(LEVEL, ankle, t));
          expect(slip, `${id} ankle at ${t}`).toBeLessThan(1e-6);
          const gap = distance(pose.point(thigh, hip, t), pose.point(TRUNK, hip, t));
          expect(gap, `${id} ${shin.parentElement?.getAttribute("class")} at ${t}`).toBeLessThan(
            1.6, // half the width of a thigh
          );
        }
      }
    }
  });

  it("FR-006, SC-001: the horn dips slowly to the bark, is pushed forward, swings up fast, holds, and sinks", () => {
    const pose = posed("horn-pry");
    const seconds = moments(3.2, 0.01);
    const head = turn(pose, HEAD, TRUNK);
    const body = turn(pose, TRUNK, LEVEL);
    const low = Math.max(...seconds.map(head));
    const high = Math.min(...seconds.map(head));
    expect(low - high).toBeGreaterThanOrEqual(40);
    const dip = seconds.filter((t) => head(t) > low - 1e-6);
    const [down = NaN, off = NaN] = [dip[0], dip.at(-1)];
    const top = seconds.find((t) => head(t) < high + 1e-6) ?? NaN;
    const start = seconds.filter((t) => t < down && head(t) === 0).at(-1) ?? NaN;
    const rest = seconds.find((t) => t > top && head(t) === 0) ?? NaN;
    expect(top - off).toBeGreaterThan(0);
    expect(top - off).toBeLessThan(0.5);
    expect(down - start).toBeGreaterThan(1.5 * (top - off));
    const held = seconds.filter((t) => t >= top && head(t) < high + 5.1);
    const sinks = held.at(-1) ?? NaN;
    expect(held).toHaveLength(Math.round((sinks - top) / 0.01) + 1);
    expect(sinks - top).toBeGreaterThan(0.4);
    expect(rest - sinks).toBeGreaterThan(1.5 * (top - off));
    // While it is down, its lowest tip lies on the bark (not in it, not above it) and slides forward
    const [tip] = pose.all(`${HEAD} .rs-rb-tip`) as [Element];
    const lowest = (t: Time) => level(pose, tip, t).reduce((a, b) => (b[1] > a[1] ? b : a));
    const bark = barkOf(pose).top;
    for (const t of dip) {
      expect(Math.abs(lowest(t)[1] + 1.6 - bark), `the tip at ${t}`).toBeLessThan(1);
    }
    expect(lowest(off)[0] - lowest(down)[0]).toBeGreaterThan(2);
    // The front of the body rises with the horn
    expect(body(top)).toBeLessThan(-4);
  });

  it("FR-007: while it feeds, the head stays down at the wound and the brush works in the sap", () => {
    const pose = posed("sap-feed");
    const seconds = moments(2.4);
    const bark = barkOf(pose).top;
    const nod = turn(pose, HEAD, TRUNK);
    const press = turn(pose, TRUNK, LEVEL);
    const [low, high] = [0, 0.6]; // the head goes down and up twice in a cycle
    expect(nod(low) - nod(high)).toBeGreaterThanOrEqual(10);
    expect(press(low) - press(high)).toBeGreaterThan(4);
    const [tip] = pose.all(`${HEAD} .rs-rb-tip`) as [Element];
    const [brush] = pose.all(".rs-rb-brush") as [Element];
    for (const t of seconds) {
      expect(nod(t)).toBeGreaterThan(3);
      expect(nod(t)).toBeLessThanOrEqual(nod(low) + 1e-9);
      expect(nod(t)).toBeGreaterThanOrEqual(nod(high) - 1e-9);
      expect(boxOf(level(pose, tip, t)).bottom + 1, `the horn at ${t}`).toBeLessThan(bark);
      expect(pose.opacity(".rs-rb-wound", t)).toBe(1);
    }
    // The brush reaches below the edge of the bark, goes in halfway, and sweeps to both sides
    expect(boxOf(level(pose, brush, low)).bottom).toBeGreaterThan(bark);
    const size = (t: Time) => Math.hypot(...(pose.matrix(brush, t, HEAD).slice(0, 2) as Point));
    expect(size(low)).toBeCloseTo(1);
    expect(size(high)).toBeGreaterThan(0.2);
    expect(size(high)).toBeLessThan(0.6);
    const sides = seconds.map(turn(pose, brush, HEAD));
    expect(Math.max(...sides)).toBeGreaterThan(15);
    expect(Math.min(...sides)).toBeLessThan(-15);
    // Without motion it is in the pose in which the brush is out
    for (const part of [HEAD, TRUNK, brush, ...pose.all(".rs-rb-j")]) {
      const start = pose.matrix(part, 0);
      pose.matrix(part, "rest").forEach((n, i) => expect(n).toBeCloseTo(start[i] ?? NaN));
    }

    for (const behavior of ["horn-pry", "wing-spread"] as const) {
      const other = posed(behavior);
      for (const t of ["rest" as const, ...moments(5)]) {
        expect(other.opacity(".rs-rb-wound", t)).toBe(0);
        expect(other.box(".rs-rb-brush", t).width).toBe(0);
      }
    }
  });

  it("FR-007: a drop of sap swells at the wound, runs down the trunk, and is gone before it starts anew", () => {
    const pose = posed("sap-feed");
    const [drop] = pose.all(".rs-rb-wound .rs-rb-drop") as [Element];
    const bark = barkOf(pose);
    const seconds = moments(2.4, 0.01);
    const size = (t: Time) => pose.matrix(drop, t, LEVEL)[0];
    const box = (t: Time) => boxOf(level(pose, drop, t));
    expect(size("rest")).toBe(0);
    expect(size(0)).toBe(0);
    // Downhill is to the left on the level ground of the artwork. It runs more than a third of the trunk.
    const whole = seconds.filter((t) => size(t) > 0.999);
    expect(box(whole[0] ?? NaN).x - box(whole.at(-1) ?? NaN).x).toBeGreaterThan(
      (bark.right - bark.left) / 3,
    );
    for (const [i, t] of seconds.entries()) {
      const before = seconds[i - 1] ?? 0;
      expect(Math.abs(size(t) - size(before)), `it swells and shrinks at ${t}`).toBeLessThan(0.1);
      if (size(t) === 0) continue;
      const { left, right, top, bottom, x } = box(t);
      expect(left, `${t}`).toBeGreaterThan(bark.left);
      expect(right).toBeLessThan(bark.right);
      expect(top).toBeGreaterThan(bark.top);
      expect(bottom).toBeLessThan(bark.bottom);
      if (size(before) > 0) expect(x - box(before).x, `${t}`).toBeLessThan(0.1);
    }
  });

  it("FR-008: the cases rise first, the wings unfold; the cases close first, the wings are tucked in slowly", () => {
    const pose = posed("wing-spread");
    const seconds = moments(5, 0.01);
    const inTrunk = (part: string) => {
      const [element] = pose.all(own(part)) as [Element];
      return turn(pose, element, element.parentElement as Element);
    };
    const [near, far, pump] = [".rs-rb-e1", ".rs-rb-e2", ".rs-rb-abd"].map(inTrunk) as [
      (t: Time) => number,
      (t: Time) => number,
      (t: Time) => number,
    ];
    const wing = turn(pose, ".rs-rb-w1", TRUNK);
    const [fold] = pose.all(".rs-rb-w1 .rs-rb-fold") as [Element];
    const tipIn = (t: Time) => pose.matrix(fold, t, ".rs-rb-w1");
    /** How far the tip is folded under, from 186 degrees to 0. */
    const folded = (t: Time) => (turnOf(tipIn(t)) + 360) % 360;
    /** How far the tip is drawn in under the wing case. */
    const drawn = (t: Time) => apply(tipIn(t), [24, 48])[0] - 24;
    const first = (found: (t: number) => boolean) => seconds.find(found) ?? NaN;
    const last = (found: (t: number) => boolean) => seconds.filter(found).at(-1) ?? NaN;

    const widest = Math.max(...seconds.map(near));
    expect(widest).toBeGreaterThan(90);
    const [open, closes] = [
      first((t) => near(t) > widest - 1e-6),
      last((t) => near(t) > widest - 1e-6),
    ];
    for (const t of seconds.filter((s) => s >= open && s <= closes)) {
      expect(near(t), `the case at ${t}`).toBeCloseTo(widest);
      expect(far(t)).toBeCloseTo(far(open));
      expect(wing(t), `the wing at ${t}`).toBeGreaterThan(30);
    }
    // Opening: the case starts, then the wing leaves the back, and its tip unfolds last
    const leaves = last((t) => t < open && near(t) === 0);
    const flat = first((t) => folded(t) === 0);
    expect(leaves).toBeLessThan(last((t) => t < open && wing(t) === 0));
    expect(flat).toBeGreaterThan(open);
    // The wing fans while the case is up, never faster than once in 0.6 s, and lies down before it closes
    const turns = seconds.filter(
      (t) => t > open && t < closes && (wing(t) - wing(t - 0.01)) * (wing(t + 0.01) - wing(t)) < 0,
    );
    expect(turns.length).toBeGreaterThanOrEqual(4);
    turns.slice(1).forEach((t, i) => expect(t - (turns[i] ?? NaN)).toBeGreaterThanOrEqual(0.3));
    const shut = first((t) => t > closes && near(t) === 0);
    expect(first((t) => t > closes && wing(t) === 0)).toBeLessThan(shut);
    // Closing: the tip is still out when the case is shut, and is drawn in while the abdomen pumps
    const tucked = last((t) => pose.opacity(".rs-rb-w1", t) > 0);
    const pulls = seconds.filter((t) => t >= shut && t < tucked);
    expect(drawn(shut)).toBe(0);
    for (const t of pulls) {
      expect(folded(t)).toBe(0);
      expect(drawn(t + 0.01)).toBeGreaterThanOrEqual(drawn(t) - 1e-9);
    }
    expect(drawn(tucked)).toBeGreaterThan(20);
    expect(tucked - last((t) => t < tucked && drawn(t) === 0)).toBeGreaterThan(2 * (open - leaves));
    const pumps = seconds.filter((t) => t > closes && pump(t) > 3 - 1e-6);
    expect(pumps).toHaveLength(3);
    for (const t of pumps) {
      expect(t).toBeGreaterThan(shut);
      expect(t).toBeLessThan(tucked);
    }
    // The veins of the tip show only once it has turned out, and until it is tucked in
    const [veins] = pose.all(".rs-rb-w1 .rs-rb-far") as [Element];
    for (const t of seconds) {
      const shown = Number(pose.value(veins, "opacity", t));
      if (folded(t) > 93) expect(shown, `the veins at ${t}`).toBe(0);
      if (t >= flat && t <= tucked) expect(shown, `the veins at ${t}`).toBe(1);
    }
    // The near case covers the near wing, and the near wing the abdomen
    const order = [".rs-rb-e2", ".rs-rb-w2", ".rs-rb-abd", ".rs-rb-w1", ".rs-rb-e1"].map(
      (part) => pose.all(own(part))[0] as Element,
    );
    order.slice(1).forEach((part, i) => expect(isOver(part, order[i] as Element)).toBe(true));
  });

  it("SC-002: every motion ends where it began, and a wing appears and goes only under the closed case", () => {
    for (const { id } of BEHAVIORS) expectSeamless(posed(id), ".rs-rb-w1,.rs-rb-w2");
    const pose = posed("wing-spread");
    const cover = [own(".rs-rb-e1 path:first-child"), `${TRUNK} > .rs-rb-body`].map(
      (part) => pose.strokes(part, 0)[0] as Point[],
    );
    for (const wing of [".rs-rb-w1", ".rs-rb-w2"]) {
      expect(pose.opacity(wing, "rest")).toBe(0);
      expect(pose.opacity(wing, 4.3)).toBe(0);
      expect(pose.opacity(wing, 5 - 1e-6)).toBe(0);
      const [wide, tight] = [0, 4.2].map((t) =>
        pose
          .strokes(wing, t)
          .flat()
          .filter((point) => !cover.some((shape) => isInside(point, shape))),
      );
      expect(wide).toEqual([]);
      expect(tight).toEqual([]);
    }
  });

  it("FR-009: the parts of the plan and nothing else: no rival, no eyelid, one eye", () => {
    const { frame } = setup();
    const count = (selector: string) => frame.querySelectorAll(selector).length;
    expect(count(".rs-rb-eye")).toBe(1);
    expect(count(HEAD)).toBe(1);
    expect(count(own(".rs-rb-e1"))).toBe(1);
    expect(count(own(".rs-rb-e2"))).toBe(1);
    expect(count(".rs-rb-w1,.rs-rb-w2")).toBe(2);
    expect(count("circle")).toBe(2); // the eye and its glint
  });

  it("FR-013: the texts call the horn pry a move of a fight, not a display or a threat", () => {
    const { descriptionEn, descriptionJa } = BEHAVIORS[0];
    expect(descriptionEn).toMatch(/fight/);
    expect(descriptionEn).not.toMatch(/display|threat/i);
    expect(descriptionJa).toMatch(/争い/);
    expect(descriptionJa).not.toMatch(/威嚇|誇示/);
  });

  it("FR-014: a rim behind the whole animal follows every part and stands out on a dark page", () => {
    const OUTLINE =
      ".rs-rb-j path,.rs-rb-head > .rs-rb-dark,.rs-rb-arm,.rs-rb-tip,.rs-rb-crest,.rs-rb-e1 .rs-rb-body path,.rs-rb-abd > .rs-rb-dark";
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { frame } = setup({ behavior: id });
      const pose = poseOf(frame);
      const edge = frame.style.getPropertyValue("--rs-edge");
      const copies = pose.all(".rs-rb-edge path");
      const shapes = pose.all(OUTLINE).filter((shape) => !shape.closest(".rs-rb-edge"));
      expect(shapes.length).toBeGreaterThan(15);
      for (const shape of shapes) {
        const place = (element: Element) =>
          moments(cycleSeconds, 0.2).map((t) => pose.matrix(element, t));
        const copy = copies.find(
          (c) =>
            c.getAttribute("d") === shape.getAttribute("d") &&
            JSON.stringify(place(c)) === JSON.stringify(place(shape)),
        );
        expect(copy, `the rim of ${shape.getAttribute("d")}`).toBeDefined();
        // The case takes its colors from the group around it
        const [wide, narrow] = [copy as Element, shape].map((e) =>
          e.hasAttribute("class") ? e : (e.parentElement as Element),
        ) as [Element, Element];
        expect(pose.value(wide, "stroke", "rest")).toBe(edge);
        const width = (e: Element) =>
          (pose.value(e, "stroke-width", "rest")?.match(/[\d.]+(?=px)/g) ?? [])
            .map(Number)
            .reduce((a, b) => a + b, 0);
        expect(width(wide) - width(narrow)).toBeGreaterThanOrEqual(1);
        expect(width(wide) - width(narrow)).toBeLessThan(2);
      }
      expect(isOver(pose.all(TRUNK)[0] as Element, pose.all(".rs-rb-edge")[0] as Element)).toBe(
        true,
      );
    }
    for (const morph of ["normal", "red", "black"] as const) {
      const edge = setup({ morph }).frame.style.getPropertyValue("--rs-edge");
      expect(contrast(edge, "#0d1117"), morph).toBeGreaterThanOrEqual(3);
      expect(contrast(edge, "#ffffff"), morph).toBeGreaterThanOrEqual(3);
    }
  });

  it("FR-010: the seam behind the pronotum ends inside the shape", () => {
    const pose = posed("horn-pry");
    const seam = pose.all(`${TRUNK} > .rs-rb-seam`)[0] as Element;
    const shapes = [
      own(".rs-rb-e1 path:first-child"),
      `${TRUNK} > .rs-rb-body`,
      own(".rs-rb-abd > .rs-rb-dark"),
    ].map((part) => pose.strokes(part, "rest")[0] as Point[]);
    for (const point of pose.strokes(seam, "rest").flat()) {
      expect(
        shapes.some((shape) => isInside(point, shape)),
        `${point}`,
      ).toBe(true);
    }
  });

  it("FR-010, FR-011: mono cuts out the seam, the eye and the sap; the morphs differ in lightness", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const ink = token({ variant: "mono" }, "body");
    for (const name of ["horn", "edge", "bark", "wing", "brush", "shine"]) {
      expect(token({ variant: "mono" }, name)).toBe(ink);
    }
    for (const name of ["line", "sap"]) expect(token({ variant: "mono" }, name)).not.toBe(ink);
    for (const morph of ["normal", "red", "black"] as const) {
      // Dark, but none so dark that it is lost on the dark background (#0d1117)
      expect(lightness(token({ morph }, "horn"))).toBeGreaterThan(lightness("#0d1117") + 90);
      expect(lightness(token({ morph }, "horn"))).toBeLessThan(lightness(token({ morph }, "body")));
    }
    expect(lightness(token({ morph: "black" }, "body"))).toBeLessThan(lightness(token({}, "body")));
  });
});
