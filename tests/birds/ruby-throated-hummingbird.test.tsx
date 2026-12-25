import { describe, expect, it } from "vitest";
import {
  RUBY_THROATED_HUMMINGBIRD_INFO,
  type RubyThroatedHummingbirdBehavior,
  type RubyThroatedHummingbirdMorph,
  RubyThroatedHummingbirdSpinner,
} from "../../src/birds/ruby-throated-hummingbird";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  apply,
  distance,
  expectInFrame,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/068-ruby-throated-hummingbird/spec.md that can be verified from the structure and
// from where the parts are at a given time. The look is verified with the videos and stills of the PR.

const setup = spinnerSetup(RubyThroatedHummingbirdSpinner);
const BEHAVIORS = ["hover", "perch"] as const;
const CYCLE = { hover: 4, perch: 4.8 };

const scene = (
  behavior: RubyThroatedHummingbirdBehavior,
  morph: RubyThroatedHummingbirdMorph = "male",
) => poseOf(setup({ behavior, morph }).frame);

const TRUNK = ".rs-hu-trunk";
const SKULL = ".rs-hu-head .rs-hu-body";
const TORSO = ".rs-hu-trunk .rs-hu-body:not(.rs-hu-flank)";
const FORK = ".rs-hu-fork";
const FULL = ".rs-hu-flap:not(.rs-hu-w2):not(.rs-hu-w3)";
const across = (values: number[]) => Math.max(...values) - Math.min(...values);

/** The point of a part furthest to the right. */
const front = (pose: Pose, part: string, time: Time): Point =>
  pose
    .strokes(part, time)
    .flat()
    .reduce((a, b) => (b[0] > a[0] ? b : a));
/** Past the whole of the opening, so that the tube hides the tip. */
const inFlower = (pose: Pose, time: Time) =>
  front(pose, ".rs-hu-bill", time)[0] > pose.box(".rs-hu-inside", time).right + 1;

describe("Ruby-throated hummingbird", () => {
  describeSpinnerContract(RubyThroatedHummingbirdSpinner, RUBY_THROATED_HUMMINGBIRD_INFO, {
    spec: "068-ruby-throated-hummingbird",
    scientificName: "Archilochus colubris",
    behaviors: { hover: 4, perch: 4.8 },
    morphs: ["male", "female"],
    primary: "body",
    secondary: "gorget",
    paper: ["gorget", "dusk", "eye", "inside", "seam"],
    paperOf: { female: ["eye", "inside", "seam"] },
  });

  it("FR-001: the bird faces right and stays in the frame", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      for (const time of moments(CYCLE[behavior], 0.2)) {
        expect(front(pose, ".rs-hu-bill", time)[0]).toBeGreaterThan(pose.box(SKULL, time).right);
        expect(pose.box(FORK, time).left).toBeLessThan(pose.box(TORSO, time).left);
      }
      expectInFrame(pose, CYCLE[behavior]);
    }
  });

  it("FR-002: a straight, needle-thin bill longer than the head", () => {
    const pose = scene("hover");
    const [line] = pose.strokes(".rs-hu-bill", "rest");
    const [root, tip] = [line?.[0] as Point, front(pose, ".rs-hu-bill", "rest")];
    expect(distance(root, tip)).toBeGreaterThan(pose.box(SKULL, "rest").width);
    const [a, b, c, d] = (line as Point[]).filter(
      (p, i, all) => i === 0 || distance(p, all[i - 1] as Point) > 0.1,
    );
    expect(distance(b as Point, c as Point)).toBeLessThan(1.5);
    expect(distance(a as Point, d as Point)).toBeLessThan(distance(a as Point, b as Point) / 5);
  });

  it("FR-002: green above, pale below, a red throat and a black mask on the male", () => {
    const pose = scene("hover");
    const paint = (part: string) => channels(pose.value(part, "fill", "rest") ?? "");
    const [r, g, b] = paint(TORSO);
    expect(g).toBeGreaterThan(1.4 * Math.max(r, b));
    const [red, green, blue] = paint(".rs-hu-gorget");
    expect(red).toBeGreaterThan(3 * Math.max(green, blue));
    expect(lightness(pose.value(".rs-hu-belly", "fill", "rest") ?? "")).toBeGreaterThan(680);
    expect(lightness(pose.value(".rs-hu-mask", "fill", "rest") ?? "")).toBeLessThan(200);
    // The throat below the mask, the belly below the back
    expect(pose.box(".rs-hu-gorget", "rest").bottom).toBeGreaterThan(
      pose.box(".rs-hu-mask", "rest").bottom + 4,
    );
    expect(pose.box(".rs-hu-belly", "rest").x).toBeGreaterThan(pose.box(TORSO, "rest").x);
    // The rim keeps the belly visible on a white page.
    expect(contrast(pose.value(".rs-hu-belly", "stroke", "rest") ?? "", "#ffffff")).toBeGreaterThan(
      1.7,
    );
  });

  it("FR-003: in hover both wings beat 4 times a second and are never out of sight", () => {
    const pose = scene("hover");
    const wings = pose.all(FULL);
    expect(wings).toHaveLength(2);
    for (const wing of wings) {
      expect(pose.motion(wing)?.seconds).toBe(0.25);
      const beat = moments(0.25, 0.01);
      const tips = beat.map((time) => pose.point(wing, [-3, -34], time));
      expect(across(tips.map(([x]) => x))).toBeGreaterThan(30);
      // Raised over the back, clear of the body and of the eye
      for (const [i, tip] of tips.entries())
        expect(tip[1]).toBeLessThan(pose.box(SKULL, beat[i] as number).top + 6);
      const widths = beat.map(
        (time) => Math.abs(pose.own(wing, time)[0]) + Math.abs(pose.own(wing, time)[1]),
      );
      expect(Math.min(...widths)).toBeGreaterThan(0.2);
    }
  });

  it("FR-003: the same edge of the wing leads on the way to the front and on the way back", () => {
    const pose = scene("hover");
    const wing = pose.all(FULL)[1] as Element;
    const steps = moments(0.25, 0.005).map((time) => {
      const [tip, next] = [time, time + 0.004].map((t) => pose.point(wing, [-3, -34], t)) as [
        Point,
        Point,
      ];
      // Which side of the blade its leading edge (x > 0) is on
      const [lead, trail] = [2.5, -8].map((x) => pose.point(wing, [x, -14], time)) as [
        Point,
        Point,
      ];
      return Math.sign(next[0] - tip[0]) === Math.sign(lead[0] - trail[0]);
    });
    // Apart from the turns at both ends of the stroke
    expect(steps.filter(Boolean).length).toBeGreaterThan(steps.length * 0.85);
  });

  it("FR-003: paler copies of each wing follow it", () => {
    const pose = scene("hover");
    for (const copy of pose.all(".rs-hu-w2,.rs-hu-w3")) {
      const wing = copy.parentElement?.lastElementChild as Element;
      expect(pose.opacity(copy, 0)).toBeLessThan(pose.opacity(wing, 0) / 2);
      expect(pose.opacity(copy, 0)).toBeGreaterThan(0.1);
      // Where the wing was a moment before
      const tip = (part: Element, time: number) => apply(pose.own(part, time), [-3, -34]);
      const lag = range(0, 0.06, 0.005).find((late) =>
        [0.1, 0.16, 0.2].every((t) => distance(tip(copy, t), tip(wing, t - late)) < 0.1),
      );
      expect(lag).toBeGreaterThan(0.01);
    }
  });

  it("FR-004: the bill goes into the tube once per cycle, for over a second, and comes out", () => {
    const pose = scene("hover");
    const times = moments(4);
    const stays = runs(times, (time) => inFlower(pose, time));
    expect(stays.map(({ is }) => is)).toEqual([false, true, false]);
    const [, sip] = stays;
    expect((sip?.to ?? 0) - (sip?.from ?? 0)).toBeGreaterThan(1.2);
    for (const time of times) {
      const [x, y] = front(pose, ".rs-hu-bill", time);
      if (!inFlower(pose, time)) continue;
      // Hidden by the tube, and inside it
      const tube = pose.box(".rs-hu-bloom:last-of-type .rs-hu-flower", time);
      expect(x).toBeLessThan(tube.right);
      expect(y).toBeGreaterThan(tube.top);
      expect(y).toBeLessThan(tube.bottom);
    }
    const [tube, bill] = [".rs-hu-bloom:last-of-type .rs-hu-flower", ".rs-hu-bill"].map(
      (part) => pose.all(part)[0] as Element,
    ) as [Element, Element];
    expect(isOver(tube, bill)).toBe(true);
  });

  it("FR-004: while it drinks a third of the bill stays in sight, and no wing crosses the flower", () => {
    const pose = scene("hover");
    const face = (time: Time) => pose.box(".rs-hu-head .rs-hu-gorget", time).right;
    const bill = front(pose, ".rs-hu-bill", "rest")[0] - face("rest");
    const corolla = pose.all(".rs-hu-bloom .rs-hu-flower")[1] as Element;
    for (const time of moments(4, 0.03)) {
      expect(pose.box(corolla, time).x - face(time)).toBeGreaterThan(bill / 3);
      const petals = pose.strokes(corolla, time).flat();
      for (const wing of pose.all(".rs-hu-flap"))
        for (const outline of pose.strokes(wing, time))
          expect(petals.some((point) => isInside(point, outline))).toBe(false);
    }
  });

  it("FR-005: the head stays level; the body lies flatter at the flower and swings below it on the way back", () => {
    const pose = scene("hover");
    const slope = (time: number) => -turnOf(pose.own(TRUNK, time));
    expect(across(moments(4).map((time) => turnOf(pose.matrix(".rs-hu-head", time))))).toBeLessThan(
      1,
    );
    const [waiting, sipping, leaving] = [0, 1.6, 2.7].map(slope) as [number, number, number];
    expect(sipping).toBeLessThan(waiting - 15);
    expect(leaving).toBeGreaterThan(waiting + 10);
    // Backward: the head moves to the left while the bill points to the right.
    expect(pose.box(SKULL, 2.7).x).toBeLessThan(pose.box(SKULL, 2.45).x - 10);
    // The tail takes part
    expect(
      across(moments(4).map((time) => turnOf(pose.own(".rs-hu-rudder", time)))),
    ).toBeGreaterThan(20);
  });

  it("FR-006: in perch the feet stay on the twig, the wings are folded and the flower is gone", () => {
    const pose = scene("perch");
    for (const part of [...pose.all(".rs-hu-open"), ...pose.all(".rs-hu-bloom")])
      expect(pose.opacity(part, 1)).toBe(0);
    expect(pose.opacity(".rs-hu-folded", 1)).toBe(1);
    const feet = ".rs-hu-foot.rs-hu-twig";
    const wood = pose.strokes(".rs-hu-wood", 0).flat();
    for (const [ankle, toe] of pose.strokes(feet, 0) as [Point, Point][]) {
      const [, y] = wood.reduce((a, b) =>
        Math.abs(b[0] - ankle[0]) < Math.abs(a[0] - ankle[0]) ? b : a,
      );
      expect(ankle[1]).toBeLessThan(y);
      expect(toe[1]).toBeGreaterThan(y);
    }
    for (const time of moments(4.8, 0.1)) {
      const toes = pose.box(feet, time);
      expect(toes).toEqual(pose.box(feet, 0));
      // The body reaches down to the feet, however it leans.
      expect(pose.box(TORSO, time).bottom).toBeGreaterThan(toes.top);
      expect(pose.box(TORSO, time).right).toBeGreaterThan(toes.left);
    }
  });

  it("FR-006: it looks up and then down, and the throat goes dark only while it looks down", () => {
    const pose = scene("perch");
    const tilt = (time: number) => turnOf(pose.matrix(".rs-hu-head", time));
    const looks = runs(moments(4.8), (time) =>
      tilt(time) < -25 ? "up" : tilt(time) > 5 ? "down" : "",
    );
    expect(looks.map(({ is }) => is).filter(Boolean)).toEqual(["up", "down"]);
    const throat = (time: number) => lightness(pose.value(".rs-hu-gorget", "fill", time) ?? "");
    expect(throat(1.8)).toBe(throat(0));
    expect(throat(3)).toBeLessThan(throat(0) * 0.85);
    // Hers does not change.
    const hers = scene("perch", "female");
    expect(hers.value(".rs-hu-gorget", "fill", 3)).toBe(hers.value(".rs-hu-gorget", "fill", 0));
  });

  it("FR-007: he has a forked tail; hers has white corners and no notch, and her throat is pale", () => {
    const [male, female] = [scene("hover"), scene("hover", "female")];
    for (const [pose, fork, hen] of [
      [male, 1, 0],
      [female, 0, 1],
    ] as const) {
      expect(pose.opacity(FORK, 1)).toBe(fork);
      expect(pose.opacity(".rs-hu-hen", 1)).toBe(hen);
    }
    for (const part of [".rs-hu-tip", ".rs-hu-gorget"])
      expect(lightness(female.value(part, "fill", 1) ?? "")).toBeGreaterThan(680);
    expect(female.value(".rs-hu-mask", "fill", 1)).toBe(female.value(TORSO, "fill", 1));
    const vivid = (pose: Pose) => across(channels(pose.value(TORSO, "fill", 1) ?? ""));
    expect(vivid(female)).toBeLessThan(vivid(male) * 0.9);
    // His flanks are green
    expect([male, female].map((pose) => pose.opacity(".rs-hu-flank", 1))).toEqual([1, 0]);
    expect(male.value(".rs-hu-flank", "fill", 1)).toBe(male.value(TORSO, "fill", 1));
    // How far the middle of the tail's rear edge lies in front of its corners
    const notch = (tail: Element) => {
      const outline = strokesOf(tail).flat();
      const middle = outline
        .filter(([x]) => x < -10)
        .reduce((a, b) => (Math.abs(b[1]) < Math.abs(a[1]) ? b : a));
      const corners = [-1, 1].map((side) =>
        Math.min(...outline.filter(([, y]) => y * side > 3).map(([x]) => x)),
      );
      return middle[0] - Math.max(...corners);
    };
    expect(notch(male.all(FORK)[0] as Element)).toBeGreaterThan(2);
    expect(notch(female.all(".rs-hu-hen .rs-hu-tail")[0] as Element)).toBeLessThanOrEqual(0);
  });

  it("FR-008: the folded wing has an edge along its lower side", () => {
    const pose = scene("perch");
    const [wing, seam] = [".rs-hu-folded .rs-hu-wing", ".rs-hu-seam"].map(
      (part) => pose.all(part)[0] as Element,
    ) as [Element, Element];
    expect(isOver(seam, wing)).toBe(true);
    const outline = strokesOf(wing).flat();
    for (const lower of outline.slice(outline.findIndex(([x]) => x < -40)).filter(([, y]) => y > 1))
      expect(
        Math.min(
          ...strokesOf(seam)
            .flat()
            .map((p) => distance(p, lower)),
        ),
      ).toBeLessThan(1);
  });

  it("SC-001: no part jumps where the cycle starts again", () => {
    for (const behavior of BEHAVIORS) expectSeamless(scene(behavior));
  });
});
