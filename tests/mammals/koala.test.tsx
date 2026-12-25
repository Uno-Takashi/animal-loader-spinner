import { describe, expect, it } from "vitest";
import {
  KOALA_INFO,
  type KoalaBehavior,
  type KoalaMorph,
  KoalaSpinner,
} from "../../src/mammals/koala";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  distance,
  expectInFrame,
  expectSeamless,
  isOver,
  moments,
  poseOf,
  runs,
} from "../pose";

// The requirements in specs/069-koala/spec.md that can be verified from the structure and from where the parts
// are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(KoalaSpinner);
const BEHAVIORS = ["sleep", "eat"] as const satisfies readonly KoalaBehavior[];
const CYCLE = { sleep: 6, eat: 4.8 } as const;

const SKULL = ".rs-ko-skull";
const NOSE = ".rs-ko-nose";
const TREE = ".rs-ko-wood";
const HAND = ".rs-ko-hand";
const FOOT = ".rs-ko-foot";
const TORSO = ".rs-ko-torso .rs-ko-f";
const BITE = ".rs-ko-bite .rs-ko-leaf";
const HELD = ".rs-ko-held .rs-ko-leaf";

const scene = (behavior: KoalaBehavior) => poseOf(setup({ behavior }).frame);
const times = (behavior: KoalaBehavior) => moments(CYCLE[behavior]);

/** How far the values of a cycle spread. */
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
const first = (pose: ReturnType<typeof scene>, part: string) => pose.all(part)[0] as Element;

describe("Koala", () => {
  describeSpinnerContract(KoalaSpinner, KOALA_INFO, {
    spec: "069-koala",
    scientificName: "Phascolarctos cinereus",
    behaviors: { sleep: 6, eat: 4.8 },
    morphs: ["northern", "southern", "albino"],
    primary: "body",
    secondary: "fluff",
    paper: ["edge", "fluff", "nose", "eye", "lid", "mouth", "bark", "vein"],
  });

  it("FR-001, FR-012: it faces left, stays in the frame and loops without a jump", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      expect(pose.box(NOSE, "rest").x).toBeLessThan(pose.box(SKULL, "rest").x - 3);
      expect(pose.box(SKULL, "rest").x).toBeLessThan(pose.box(TORSO, "rest").x);
      expectInFrame(pose, CYCLE[behavior]);
      expectSeamless(pose);
    }
  });

  it("FR-002: a large round head with a large ear on each side, each with a pale fringe", () => {
    const pose = scene("eat");
    const [skull, torso] = [pose.box(SKULL, "rest"), pose.box(TORSO, "rest")];
    expect(skull.width / torso.width).toBeGreaterThan(0.6);
    expect(skull.width / skull.height).toBeGreaterThan(0.9);
    expect(skull.width / skull.height).toBeLessThan(1.25);
    for (const [group, side] of [
      [".rs-ko-far", -1],
      [".rs-ko-ear", 1],
    ] as const) {
      const box = pose.box(`${group} .rs-ko-f`, "rest");
      expect(box.width).toBeGreaterThan(skull.width * 0.45);
      expect(side * (box.x - skull.x)).toBeGreaterThan(skull.width * 0.4);
      expect(box.y).toBeLessThan(skull.y);
      const fringe = pose.box(`${group} .rs-ko-w`, "rest");
      expect(fringe.width).toBeGreaterThan(box.width * 0.5);
      expect(fringe.left).toBeGreaterThan(box.left);
      expect(fringe.right).toBeLessThan(box.right);
    }
  });

  it("FR-003: a tall dark nose between two small eyes, with nothing drawn around them", () => {
    const pose = scene("eat");
    const nose = pose.box(NOSE, "rest");
    expect(nose.height / nose.width).toBeGreaterThan(1.3);
    const eyes = pose.all(".rs-ko-eye").map((eye) => pose.box(eye, "rest"));
    expect(eyes.map((eye) => Math.sign(eye.x - nose.x))).toEqual([-1, 1]);
    for (const eye of eyes) {
      expect(Math.abs(eye.x - nose.x)).toBeGreaterThan((eye.width + nose.width) / 2);
      expect(eye.width).toBeLessThan(nose.width / 2);
    }
    // Eyes, their glints, and no ring (FR-011).
    expect(pose.all(".rs-ko-open > *")).toHaveLength(4);
    expect(pose.value(".rs-ko-eye:first-child", "stroke", "rest")).toBeUndefined();
    for (const morph of ["northern", "southern"] as const) {
      const p = poseOf(setup({ morph }).frame);
      const fill = (part: string) => p.value(part, "fill", "rest") as string;
      expect(contrast(fill(NOSE), fill(SKULL))).toBeGreaterThan(2.5);
    }
  });

  it("FR-004: the rump sits in the fork, hand and foot hold the upright stem, and they never slip", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      const [tree, torso] = [pose.box(TREE, "rest"), pose.box(TORSO, "rest")];
      expect(tree.left).toBeLessThan(torso.left);
      expect(tree.right).toBeGreaterThan(torso.right);
      expect(tree.bottom).toBeGreaterThan(torso.bottom);
      expect(tree.top).toBeLessThan(pose.box(SKULL, "rest").top);
      // The claws are on the stem, in front of it, and stay where they are.
      for (const part of behavior === "sleep" ? [HAND, FOOT] : [FOOT]) {
        expect(pose.box(part, "rest").left).toBeGreaterThan(tree.left - 2);
        expect(pose.box(part, "rest").left).toBeLessThan(tree.left + 14);
        expect(isOver(first(pose, part), first(pose, TREE))).toBe(true);
        const held = pose.matrix(part, "rest");
        for (const t of times(behavior)) expect(pose.matrix(part, t)).toEqual(held);
      }
      // The far arm goes behind the stem.
      const far = first(pose, ".rs-ko-limb");
      expect(isOver(first(pose, TREE), far)).toBe(true);
      expect(pose.box(far, "rest").left).toBeLessThan(torso.left);
    }
  });

  it("FR-005: a forepaw of five clawed digits, two of them set against the other three", () => {
    const pose = scene("sleep");
    const digits = pose.strokes(".rs-ko-finger", "rest");
    const claws = pose.strokes(HAND, "rest");
    expect(digits).toHaveLength(5);
    expect(claws).toHaveLength(5);
    const heading = digits.map((line, i) => {
      const [root, tip] = [line[0] as Point, line.at(-1) as Point];
      expect(distance(tip, claws[i]?.[0] as Point)).toBeLessThan(1);
      return (Math.atan2(tip[1] - root[1], root[0] - tip[0]) * 180) / Math.PI;
    });
    const gaps = heading.slice(1).map((angle, i) => angle - (heading[i] as number));
    expect(Math.max(...gaps)).toBe(gaps[2]);
  });

  it("FR-006: pale chest, chin and spots on the rump", () => {
    const pose = scene("eat");
    const fur = pose.value(TORSO, "fill", "rest") as string;
    for (const part of [".rs-ko-chest", ".rs-ko-chin", ".rs-ko-spots"])
      expect(contrast(pose.value(part, "fill", "rest") as string, fur)).toBeGreaterThan(2);
    expect(pose.box(".rs-ko-spots", "rest").left).toBeGreaterThan(pose.box(TORSO, "rest").x);
    expect(pose.strokes(".rs-ko-spots", "rest").length).toBeGreaterThanOrEqual(4);
  });

  it("FR-007: asleep, the head sinks onto the forearm once and rises, over two slow breaths", () => {
    const pose = scene("sleep");
    const at = times("sleep");
    for (const t of ["rest" as const, ...at]) {
      expect(pose.opacity(".rs-ko-shut", t)).toBe(1);
      expect(pose.opacity(".rs-ko-open", t)).toBe(0);
    }
    const nose = at.map((t) => pose.box(NOSE, t).y);
    expect(spread(nose)).toBeGreaterThan(7);
    const low = Math.max(...nose);
    const bouts = runs(at, (t) => pose.box(NOSE, t).y > low - 1.5).filter((r) => r.is);
    expect(bouts).toHaveLength(1);
    const [down] = bouts;
    if (!down) throw new Error("the head never sinks");
    expect(down.to - down.from).toBeGreaterThan(CYCLE.sleep / 4);
    // The chin is then under the forearm, which is drawn over it.
    const arm = pose.all(".rs-ko-a2 > .rs-ko-limb").at(-1) as Element;
    expect(isOver(arm, first(pose, ".rs-ko-chin"))).toBe(true);
    expect(pose.box(".rs-ko-chin", down.from).bottom).toBeGreaterThan(pose.box(arm, down.from).top);
    // The ear moves in the head only while it is down.
    const twitch = at.filter((t) => Math.abs(pose.own(".rs-ko-ear", t)[1]) > 1e-6);
    expect(twitch.length).toBeGreaterThan(3);
    expect(twitch.every((t) => t > down.from && t < down.to)).toBe(true);
    const breath = pose.motion(".rs-ko-torso");
    expect(CYCLE.sleep / (breath?.seconds ?? 0)).toBeCloseTo(2);
    expect(spread(at.map((t) => pose.box(TORSO, t).right))).toBeGreaterThan(1);
  });

  it("FR-008: it opens its mouth for a leaf from its hand, keeps the leaf and chews it up", () => {
    const pose = scene("eat");
    const at = times("eat");
    const size = (t: Time) => Math.hypot(pose.box(BITE, t).width, pose.box(BITE, t).height);
    const lips = pose.box(".rs-ko-mouth", 0);
    const twin = pose.strokes(HELD, 0).flat();
    expect(Math.min(...twin.map((p) => distance(p, [lips.x, lips.y])))).toBeLessThan(4);
    // The mouth is open only while the twig comes up.
    const gape = at.filter((t) => pose.box(".rs-ko-mouth", t).height > 2);
    expect(gape.length).toBeGreaterThan(3);
    expect(gape[0]).toBeGreaterThan(CYCLE.eat * 0.8);
    // What is bitten off lies exactly where the leaf of the twig was, which is gone in that moment.
    const start = at.find((t) => size(t) > 1) as number;
    expect(start).toBeLessThan(CYCLE.eat * 0.05);
    for (const [i, p] of pose.strokes(BITE, start).flat().entries())
      expect(distance(p, twin[i] as Point)).toBeLessThan(0.2);
    // Until the mouth is empty the twig has one leaf less: it is under the fist, which is drawn over it.
    const fist = first(pose, ".rs-ko-a2 > .rs-ko-limb");
    expect(isOver(fist, first(pose, HELD))).toBe(true);
    const shown = at.filter((t) => {
      const [[ax, ay], [bx, by]] = [pose.point(fist, [44, 67], t), pose.point(fist, [21, 61], t)];
      const off = ([x, y]: Point) => (bx - ax) * (y - ay) - (by - ay) * (x - ax);
      const leaf = pose.strokes(HELD, t).flat();
      // 6 is half the width of the forearm
      return leaf.some((p) => Math.abs(off(p)) > 6 * Math.hypot(bx - ax, by - ay));
    });
    expect(shown.every((t) => t < start || size(t) < 0.01)).toBe(true);
    expect(shown.at(-1)).toBeGreaterThan(CYCLE.eat * 0.95);
    // The hand goes down, the leaf stays and only gets shorter, until it is gone.
    expect(spread(at.map((t) => pose.box(HAND, t).y))).toBeGreaterThan(7);
    const left = at.filter((t) => t >= start + 0.05).map((t) => size(t));
    for (const [i, now] of left.entries())
      if (i) expect(now).toBeLessThan((left[i - 1] as number) + 0.6);
    expect(left.at(-1)).toBeLessThan(0.01);
    // At least six chews, to one side and the other in turn, while there is something to chew.
    const side = (t: Time) => pose.own(".rs-ko-jaw", t)[4];
    const chews = at.filter((t) => Math.abs(side(t)) > 0.8 && size(t) > 1.5);
    expect(runs(chews, (t) => Math.sign(side(t))).length).toBeGreaterThanOrEqual(6);
    const shut = runs(at, (t) => pose.opacity(".rs-ko-open", t) < 0.5).filter((r) => r.is);
    expect(shut).toHaveLength(1);
    expect(pose.opacity(".rs-ko-food", "rest")).toBe(1);
    expect(scene("sleep").opacity(".rs-ko-food", "rest")).toBe(0);
  });

  it("FR-009: gray in the north, brown in the south, white with a pink nose in the albino", () => {
    const color = (morph: KoalaMorph, part: string) =>
      channels(poseOf(setup({ morph }).frame).value(part, "fill", "rest") as string);
    const [r, , b] = color("northern", TORSO);
    expect(Math.abs(r - b)).toBeLessThan(25);
    const [sr, sg, sb] = color("southern", TORSO);
    expect(sr).toBeGreaterThan(sg + 15);
    expect(sg).toBeGreaterThan(sb + 10);
    expect(sr + sg + sb).toBeLessThan(color("northern", TORSO).reduce((x, y) => x + y));
    for (const c of color("albino", TORSO)) expect(c).toBeGreaterThan(210);
    const [nr, ng, nb] = color("albino", NOSE);
    expect(nr).toBeGreaterThan(200);
    expect(nr - Math.max(ng, nb)).toBeGreaterThan(50);
  });

  it("FR-010: mono has a line in paper around every part and the tree as a mere outline in ink", () => {
    const pose = poseOf(
      setup({ variant: "mono", color: "#112233", secondaryColor: "#ffeedd" }).frame,
    );
    const paint = (part: Element, property: string) => pose.value(part, property, "rest");
    for (const part of pose.all(".rs-ko-f"))
      expect([paint(part, "fill"), paint(part, "stroke")]).toEqual(["#112233", "#ffeedd"]);
    // A limb is a thick line; its edge is a wider one of the same shape, painted before it.
    const width = (part: Element) => Number.parseFloat(paint(part, "stroke-width") as string);
    for (const limb of pose.all(".rs-ko-limb")) {
      const hem = first(pose, `.rs-ko-hem[d="${limb.getAttribute("d")}"]`);
      expect(isOver(limb, hem)).toBe(true);
      expect(width(hem)).toBeGreaterThan(width(limb) + 2);
      expect([paint(limb, "stroke"), paint(hem, "stroke")]).toEqual(["#112233", "#ffeedd"]);
    }
    expect(() => pose.all(`${TREE},.rs-ko-bark`)).toThrow();
    const tree = first(pose, ".rs-ko-stem");
    expect(pose.box(tree, "rest").height).toBeGreaterThan(85);
    expect([paint(tree, "fill"), paint(tree, "stroke")]).toEqual(["none", "#112233"]);
    expect(width(tree)).toBeLessThan(2.5);
    // The pupil is ink in the eye of paper.
    expect(paint(first(pose, ".rs-ko-glint"), "fill")).toBe("#112233");
  });

  it("FR-011: no part of the animal reaches beyond the rump: no tail", () => {
    const scenery = ".rs-ko-wood,.rs-ko-bark,.rs-ko-leaf,.rs-ko-stem";
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      const right = pose.box(TORSO, "rest").right;
      for (const part of pose.all("path,circle,ellipse").filter((e) => !e.matches(scenery)))
        expect(pose.box(part, "rest").right).toBeLessThan(right + 0.01);
    }
  });
});
