import { describe, expect, it } from "vitest";
import { GIRAFFE_INFO, GiraffeSpinner } from "../../src/mammals/giraffe";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  boxOf,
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

// The requirements in specs/062-giraffe/spec.md that can be verified from the structure and from where the parts
// are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GiraffeSpinner);

const BEHAVIORS = ["browse", "drink"] as const;
const MORPHS = ["nubian", "reticulated", "masai"] as const;
const SECONDS = 5;
const TIMES = moments(SECONDS);

/** The tip of the muzzle, in the coordinates of the head. */
const MUZZLE: Point = [22.4, 2];

const poseIn = (behavior: (typeof BEHAVIORS)[number]) => poseOf(setup({ behavior }).frame);
const muzzleOf = (pose: ReturnType<typeof poseIn>) => (time: number) =>
  pose.point(".rs-gc-h", MUZZLE, time);
/** How much of the tongue is out, from 0 to 1. */
const tongueOf = (pose: ReturnType<typeof poseIn>) => {
  const offset = (time: number) =>
    Number.parseFloat(pose.value(".rs-gc-to", "stroke-dashoffset", time) ?? "");
  const hidden = Math.max(...TIMES.map(offset));
  return (time: number) => 1 - offset(time) / hidden;
};

describe("Giraffe", () => {
  describeSpinnerContract(GiraffeSpinner, GIRAFFE_INFO, {
    spec: "062-giraffe",
    scientificName: "Giraffa camelopardalis",
    behaviors: { browse: 5, drink: 5 },
    morphs: ["nubian", "reticulated", "masai"],
    primary: "body",
    secondary: "patch",
    paper: ["ear", "eye", "lip", "patch", "wave"],
  });

  it("FR-002: the neck is long, and its three pieces and the head all move", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseIn(behavior);
      const base = pose.point(".rs-gc-n1", [0, 0], 0);
      const poll = pose.point(".rs-gc-h", [0, 0], 0);
      expect(distance(base, poll), behavior).toBeGreaterThan(35);
      for (const part of ["n1", "n2", "n3", "h"])
        expect(pose.motion(`.rs-gc-${part}`), `${behavior}: ${part}`).toBeDefined();
    }
  });

  it("FR-003: four legs with a dark hoof each, two ossicones with dark tufts, one tail with a tuft", () => {
    const pose = poseIn("browse");
    const hooves = pose.all(".rs-gc-hd .rs-gc-dk,.rs-gc-fn .rs-gc-dk,.rs-gc-ff .rs-gc-dk");
    expect(hooves).toHaveLength(4);
    for (const hoof of hooves) expect(pose.box(hoof, "rest").bottom).toBeGreaterThan(93);
    const head = pose.all(".rs-gc-h .rs-gc-dk").map((part) => pose.box(part, "rest"));
    const eye = pose.box(".rs-gc-ey", "rest");
    expect(head.filter((box) => box.bottom < eye.top - 3)).toHaveLength(2);
    expect(pose.all(".rs-gc-ta .rs-gc-dk")).toHaveLength(1);
    for (const morph of MORPHS) {
      const color = (name: string) => setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
      expect(contrast(color("dark"), color("body")), morph).toBeGreaterThan(3);
      expect(lightness(color("dark")), morph).toBeLessThan(lightness(color("body")) / 2);
    }
  });

  it("FR-003: the mane runs along the back of all three pieces of the neck, without a step at a joint", () => {
    const pose = poseIn("browse");
    let lower: Point[] = [];
    for (const part of [".rs-gc-n1", ".rs-gc-n2", ".rs-gc-n3"]) {
      const mane = pose.all(`${part} .rs-gc-ma`)[0] as Element;
      const neck = pose.all(`${part} .rs-gc-f`)[0] as Element;
      expect(pose.painted(mane, 0), part).toBeDefined();
      // The piece is drawn upright, with its back to the left
      const back = boxOf(strokesOf(mane).flat()).left;
      expect(back, part).toBeLessThan(boxOf(strokesOf(neck).flat()).left);
      // The back edge begins on that of the piece below
      const joint = pose.point(part, [back, 0], 0);
      if (lower.length > 0)
        expect(Math.min(...lower.map((point) => distance(point, joint))), part).toBeLessThan(1);
      lower = pose.strokes(mane, 0).flat();
    }
  });

  it("FR-004: in every behavior the hooves stand on one line and never move", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseIn(behavior);
      const hooves = pose
        .all(".rs-gc-dk")
        .filter((part) => part.closest(".rs-gc-hd,.rs-gc-fn,.rs-gc-ff"));
      expect(hooves).toHaveLength(4);
      for (const hoof of hooves) {
        const start = pose.box(hoof, 0);
        expect(Math.abs(start.bottom - 94.7), behavior).toBeLessThan(0.8);
        for (const time of TIMES) {
          const box = pose.box(hoof, time);
          expect(box.left).toBeCloseTo(start.left, 5);
          expect(box.bottom).toBeCloseTo(start.bottom, 5);
        }
      }
    }
  });

  it("FR-005: the neck stretches up to the twig, the tongue comes out, and the neck comes down again", () => {
    const pose = poseIn("browse");
    const muzzle = muzzleOf(pose);
    const tongue = tongueOf(pose);
    const out = TIMES.filter((time) => tongue(time) > 0.99);
    expect(out.length).toBeGreaterThan(2);
    // While the tongue is out, the muzzle is at its highest
    const highest = Math.min(...TIMES.map((time) => muzzle(time)[1]));
    for (const time of out) expect(muzzle(time)[1]).toBeLessThan(highest + 0.5);
    expect(muzzle(0)[1]).toBeGreaterThan(highest + 15);
    // Once a cycle, and only near the twig
    expect(runs(TIMES, (time) => tongue(time) > 0.4).filter((run) => run.is)).toHaveLength(1);
    for (const time of TIMES.filter((t) => tongue(t) > 0.4))
      expect(muzzle(time)[1]).toBeLessThan(highest + 5);
  });

  it("FR-005: the tongue is drawn from inside the mouth, dark and bluish violet, and never in drink", () => {
    const pose = poseIn("browse");
    const tongue = pose.all(".rs-gc-to")[0] as Element;
    const start = pose.strokes(tongue, "rest")[0]?.[0] as Point;
    const lips = pose.point(".rs-gc-h", MUZZLE, "rest");
    expect(distance(start, lips)).toBeGreaterThan(5);
    expect(isOver(pose.all(".rs-gc-h .rs-gc-mo")[0] as Element, tongue)).toBe(true);
    const [red, green, blue] = channels(setup().frame.style.getPropertyValue("--rs-tongue"));
    expect(blue).toBeGreaterThan(red);
    expect(red).toBeGreaterThan(green);
    expect(red + green + blue).toBeLessThan(300);
    expect(poseIn("drink").motion(".rs-gc-to")).toBeUndefined();
  });

  it("FR-006: the sprig leaves the twig where the tongue holds it, goes between the jaws and is drawn in", () => {
    const pose = poseIn("browse");
    const [onTwig, held] = [".rs-gc-s .rs-gc-le", ".rs-gc-q .rs-gc-le"] as const;
    const size = (part: string) => (time: number) => {
      const m = pose.matrix(part, time);
      return Math.hypot(m[0], m[1]);
    };
    const picked = TIMES.find((time) => size(held)(time) > 0.5) as number;
    // The same sprig at the same place: seen on the twig just before, held by the tongue just after
    for (const end of [
      [-1, 1],
      [10, -4],
    ] as Point[])
      expect(
        distance(pose.point(onTwig, end, picked - 0.002), pose.point(held, end, picked)),
      ).toBeLessThan(0.3);
    for (const time of moments(SECONDS, 0.02))
      expect(size(onTwig)(time) > 0.02 && size(held)(time) > 0.02, `two at ${time}`).toBe(false);
    // The stalk is between the jaws when the tongue is in, and every part of the sprig before it is gone
    const jaw = pose.all(".rs-gc-j")[0] as Element;
    const face = pose.all(".rs-gc-j + .rs-gc-f")[0] as Element;
    const hidden = (point: Point, time: number) =>
      [face, jaw].some((part) => pose.strokes(part, time).some((edge) => isInside(point, edge)));
    expect(hidden(pose.point(held, [-1, 1], 2.8), 2.8)).toBe(true);
    const shown = (time: number) => {
      const leaf = pose.strokes(held, time).flat();
      return leaf.filter((point) => !hidden(point, time)).length;
    };
    expect(shown(2.8)).toBeGreaterThan(0);
    expect(shown(3.5)).toBeLessThan(shown(2.8));
    expect(size(held)(4.2)).toBeGreaterThan(0.5);
    expect(shown(4.2)).toBe(0);
    for (const cover of [face, jaw]) expect(isOver(cover, pose.all(held)[0] as Element)).toBe(true);
  });

  it("FR-006: the twig is pulled toward the giraffe, springs back and comes to rest", () => {
    const pose = poseIn("browse");
    const turn = (time: number) => turnOf(pose.matrix(".rs-gc-tw", time));
    const turns = range(2.25, 4.4, 0.05).map(turn);
    expect(Math.min(...turns)).toBeLessThan(-10);
    expect(Math.max(...turns)).toBeGreaterThan(5);
    for (const time of [0, 1, 2, 4.5]) expect(turn(time)).toBeCloseTo(0, 5);
  });

  it("FR-007: with the neck down the jaw chews at least four times, and the mouth is shut in between", () => {
    const pose = poseIn("browse");
    const jaw = (time: number) => turnOf(pose.matrix(".rs-gc-j", time, ".rs-gc-h"));
    const chews = runs(
      moments(SECONDS, 0.02).filter((time) => time > 3),
      (time) => jaw(time) > 4,
    );
    expect(chews.filter((run) => run.is).length).toBeGreaterThanOrEqual(4);
    expect(chews.filter((run) => !run.is).length).toBeGreaterThanOrEqual(4);
  });

  it("FR-008: to drink, the forelegs slant forward and back from the chest, clear of the hind legs", () => {
    const pose = poseIn("drink");
    const [far, near] = [pose.box(".rs-gc-ff .rs-gc-dk", 0), pose.box(".rs-gc-fn .rs-gc-dk", 0)];
    const chest = pose.point(".rs-gc-k", [41, 60], 0)[0];
    expect(chest - near.right).toBeGreaterThan(5);
    expect(far.left - chest).toBeGreaterThan(5);
    const hind = Math.max(
      ...pose.all(".rs-gc-hd .rs-gc-dk").map((hoof) => pose.box(hoof, 0).right),
    );
    expect(near.left - hind).toBeGreaterThan(3);
  });

  it("FR-008: to drink, the shoulders are low and rise a little with the head, and the legs stay under them", () => {
    const pose = poseIn("drink");
    const shoulder = (of: typeof pose, time: number) => of.point(".rs-gc-k", [38, 45], time)[1];
    expect(shoulder(pose, 0)).toBeGreaterThan(shoulder(poseIn("browse"), 0) + 4);
    const rise = shoulder(pose, 0) - shoulder(pose, 3.6);
    expect(rise).toBeGreaterThan(0.4);
    expect(rise).toBeLessThan(2);
    const trunk = pose.all(".rs-gc-k .rs-gc-f").at(-1) as Element;
    for (const time of TIMES)
      for (const leg of [".rs-gc-fn", ".rs-gc-ff"]) {
        const top = pose.point(`${leg} .rs-gc-f`, [37, 55.5], time);
        expect(
          pose.strokes(trunk, time).some((edge) => isInside(top, edge)),
          `${leg} at ${time}`,
        ).toBe(true);
      }
  });

  it("FR-009: the muzzle stays at the water, is raised above the back once, and goes down again", () => {
    const pose = poseIn("drink");
    const muzzle = muzzleOf(pose);
    const water = pose.box(".rs-gc-pd", 0);
    const states = runs(TIMES, (time) => {
      const [x, y] = muzzle(time);
      if (y > water.top - 2 && x > water.left && x < water.right) return "drinks";
      return y < pose.point(".rs-gc-k", [30, 44], time)[1] ? "looks" : "between";
    }).map((run) => run.is);
    expect(states.filter((state) => state === "looks")).toHaveLength(1);
    expect(states[0]).toBe("drinks");
    const drinking = TIMES.filter((time) => muzzle(time)[1] > water.top - 2);
    expect(drinking.length / TIMES.length).toBeGreaterThan(0.45);
    // One drop falls while the head is up
    const falls = runs(TIMES, (time) => pose.opacity(".rs-gc-dr", time) > 0.5);
    expect(falls.filter((run) => run.is)).toHaveLength(1);
  });

  it("FR-010: the twig is drawn in browse only, the water in drink only", () => {
    // What of a part is painted at any time of the cycle, or at rest
    const seen = (behavior: (typeof BEHAVIORS)[number], part: string) => {
      const pose = poseIn(behavior);
      return (["rest", ...TIMES] as const).some((time) =>
        pose.all(part).some((shape) => pose.painted(shape, time)),
      );
    };
    for (const part of [".rs-gc-ba", ".rs-gc-tw .rs-gc-le"]) {
      expect(seen("browse", part), part).toBe(true);
      expect(seen("drink", part), part).toBe(false);
    }
    for (const part of [".rs-gc-pd", ".rs-gc-ri", ".rs-gc-dr"]) {
      expect(seen("browse", part), part).toBe(false);
      expect(seen("drink", part), part).toBe(true);
    }
  });

  it("FR-011: patches reach the lower legs except in the Nubian giraffe, and their edges differ", () => {
    const edges = MORPHS.map((morph) => {
      const { frame } = setup({ morph });
      const pose = poseOf(frame);
      const low = pose.all(".rs-gc-hd .rs-gc-lo,.rs-gc-fn .rs-gc-lo");
      expect(
        low.some((part) => pose.opacity(part, "rest") > 0),
        morph,
      ).toBe(morph !== "nubian");
      const patch = pose.all(".rs-gc-k .rs-gc-p")[0] as Element;
      const color = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
      expect(contrast(color("body"), color("patch")), morph).toBeGreaterThan(2);
      return {
        width: Number.parseFloat(pose.value(patch, "stroke-width", "rest") ?? ""),
        jagged: /\d/.test(pose.value(patch, "stroke-dasharray", "rest") ?? ""),
        light: lightness(color("patch")),
      };
    });
    type Edge = (typeof edges)[0];
    const [nubian, reticulated, masai] = edges as [Edge, Edge, Edge];
    // The edge has the color of the patch: a wider one leaves narrower lines between the patches
    expect(reticulated.width).toBeGreaterThan(nubian.width);
    expect(edges.map((edge) => edge.jagged)).toEqual([false, false, true]);
    expect(masai.light).toBeLessThan(Math.min(nubian.light, reticulated.light));
  });

  it("SC-001: no motion jumps where it begins again, and the head moves smoothly", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseIn(behavior);
      expectSeamless(pose);
      const muzzle = muzzleOf(pose);
      for (const time of TIMES)
        expect(
          distance(muzzle(time), muzzle((time + 0.05) % SECONDS)),
          `${behavior} at ${time}`,
        ).toBeLessThan(7);
    }
  });

  it.each(BEHAVIORS)("SC-001: nothing leaves the frame in %s", (behavior) => {
    // In drink the tongue stays in the mouth (FR-005)
    const except = behavior === "drink" ? ".rs-gc-to" : undefined;
    expectInFrame(poseIn(behavior), SECONDS, { except });
  });
});
