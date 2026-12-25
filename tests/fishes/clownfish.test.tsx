import { describe, expect, it } from "vitest";
import {
  CLOWNFISH_INFO,
  type ClownfishBehavior,
  type ClownfishMorph,
  ClownfishSpinner,
} from "../../src/fishes/clownfish";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Target,
  type Time,
  expectSeamless,
  isOver,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/059-clownfish/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(ClownfishSpinner);
const BEHAVIORS = ["nestle", "fan"] as const satisfies readonly ClownfishBehavior[];
const scene = (behavior: ClownfishBehavior, morph: ClownfishMorph = "normal") =>
  poseOf(setup({ behavior, morph }).frame);
const TIMES = moments(4, 0.1);

const TRUNK = ".rs-cl-swim > .rs-cl-body";
const REAR = ".rs-cl-hind > .rs-cl-body";
const TAIL = ".rs-cl-tail > .rs-cl-fin";
const PECTORAL = ".rs-cl-pec > .rs-cl-fin";

/** The bars that are displayed, from the head to the tail. */
const bars = (pose: Pose) =>
  pose
    .all(".rs-cl-bar")
    .filter((bar) => pose.opacity(bar, "rest") > 0)
    .sort((a, b) => pose.box(b, "rest").x - pose.box(a, "rest").x);
/** The front end of the mouth. */
const mouth = (pose: Pose, time: Time) => pose.strokes(".rs-cl-lip", time)[0]?.[0] ?? [NaN, NaN];
const across = (values: number[]) => Math.max(...values) - Math.min(...values);

describe("Ocellaris clownfish", () => {
  describeSpinnerContract(ClownfishSpinner, CLOWNFISH_INFO, {
    spec: "059-clownfish",
    scientificName: "Amphiprion ocellaris",
    behaviors: { nestle: 4, fan: 4 },
    morphs: ["normal", "black", "snowflake", "naked"],
    primary: "body",
    secondary: "bar",
  });

  it("FR-001: it faces right, and everything stays in the frame", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      expect(pose.box(".rs-cl-eye", "rest").x).toBeGreaterThan(pose.box(TAIL, "rest").right + 25);
      for (const part of pose.all("path,circle")) {
        if (pose.opacity(part, "rest") === 0) continue;
        const width = Number.parseFloat(pose.value(part, "stroke-width", "rest") ?? "0");
        for (const time of ["rest" as const, ...moments(4, 0.2)]) {
          const [a, b] = pose.matrix(part, time);
          const edge = (width / 2) * Math.hypot(a, b);
          const { left, right, top, bottom } = pose.box(part, time);
          const room = Math.min(left, top, 100 - right, 100 - bottom) - edge;
          expect(room, `${behavior} ${part.getAttribute("class")} at ${time}`).toBeGreaterThan(
            -0.3,
          );
        }
      }
    }
  });

  it("FR-002: three bars: behind the eye, on the body with a bulge to the front, and before the tail", () => {
    const pose = scene("nestle");
    const [head, middle, last] = bars(pose);
    expect(bars(pose)).toHaveLength(3);
    const at = (part: Target) => pose.box(part, "rest");
    expect(at(head as Element).right).toBeLessThan(at(".rs-cl-eye").x);
    expect(at(last as Element).left).toBeGreaterThan(at(TAIL).left + 10);
    expect(at(last as Element).right).toBeLessThan(at(REAR).x);
    // From the back to the belly
    for (const bar of [head, middle] as Element[])
      expect(at(bar).height).toBeGreaterThan(at(TRUNK).height * 0.75);
    const points = pose.strokes(middle as Element, "rest").flat();
    const front = points.reduce((a, b) => (b[0] > a[0] ? b : a));
    const { y, height } = at(middle as Element);
    expect(Math.abs(front[1] - y)).toBeLessThan(height / 4);
    // White, with a thin dark line: a thick one is the mark of A. percula (FR-011).
    for (const bar of bars(pose)) {
      const paint = (property: string) => pose.value(bar, property, "rest") ?? "";
      expect(lightness(paint("fill"))).toBeGreaterThan(700);
      expect(lightness(paint("stroke"))).toBeLessThan(130);
      expect(Number(paint("stroke-width"))).toBeLessThan(2);
    }
  });

  it("FR-003: a dorsal fin in two parts, an anal, a pelvic, a pectoral and a round tail fin, with black margins", () => {
    const pose = scene("nestle");
    const at = (part: Target) => pose.box(part, "rest");
    const [spiny, pelvic] = pose.all(".rs-cl-swim > .rs-cl-fin").map(at);
    const [soft, anal] = pose.all(".rs-cl-hind > .rs-cl-fin").map(at);
    if (!spiny || !pelvic || !soft || !anal) throw new Error("a fin is missing");
    expect(pose.all(".rs-cl-fin")).toHaveLength(6);
    expect(spiny.top).toBeLessThan(at(TRUNK).top - 3);
    expect(soft.top).toBeLessThan(at(REAR).top - 3);
    expect(spiny.x).toBeGreaterThan(soft.right);
    expect(anal.bottom).toBeGreaterThan(at(REAR).bottom + 3);
    expect(pelvic.bottom).toBeGreaterThan(at(TRUNK).bottom + 3);
    expect(pelvic.x).toBeGreaterThan(anal.x);
    // Convex at its end, not forked: the point furthest back is at the middle of its height.
    const end = pose
      .strokes(TAIL, "rest")
      .flat()
      .reduce((a, b) => (b[0] < a[0] ? b : a));
    expect(Math.abs(end[1] - at(TAIL).y)).toBeLessThan(at(TAIL).height / 6);
    for (const fin of pose.all(".rs-cl-fin"))
      expect(lightness(pose.value(fin, "stroke", "rest") ?? "")).toBeLessThan(130);
    const pectoral = pose.all(PECTORAL)[0] as Element;
    for (const bar of pose.all(".rs-cl-bar")) expect(isOver(pectoral, bar)).toBe(true);
  });

  it("FR-004, FR-011: the pectoral fin beats twice a second; tail and rear sweep to the side, not up or down", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      expect(pose.motion(".rs-cl-pec")?.seconds).toBe(0.5);
      const turns = moments(0.5, 0.05).map((time) => turnOf(pose.own(".rs-cl-pec", time)));
      expect(across(turns)).toBeGreaterThan(50);
      for (const part of [".rs-cl-tail", ".rs-cl-hind"]) {
        expect(pose.motion(part)?.seconds).toBe(1);
        const all = TIMES.map((time) => pose.own(part, time));
        expect(Math.min(...all.map(([a]) => a))).toBeGreaterThan(0.5);
        expect(across(all.map(([a]) => a))).toBeGreaterThan(0.1);
        for (const matrix of all) expect(turnOf(matrix)).toBeCloseTo(0, 6);
      }
      // The two halves of the body overlap, however far the rear turns.
      for (const time of TIMES)
        expect(pose.box(REAR, time).right).toBeGreaterThan(pose.box(TRUNK, time).left + 1);
    }
  });

  it("FR-005: it sinks once into the tentacles, wriggles there, and comes up again", () => {
    const pose = scene("nestle");
    const height = (time: number) => pose.point(TRUNK, [54, 42], time)[1];
    const heights = TIMES.map(height);
    expect(across(heights)).toBeGreaterThan(12);
    const isDeep = (time: number) => height(time) > Math.max(...heights) - across(heights) / 2;
    expect(runs(TIMES, isDeep).map(({ is }) => is)).toEqual([false, true, false]);
    // The nose goes up and down at least twice while it is deep.
    const inside = TIMES.filter(isDeep);
    const tilts = runs(inside, (time) => turnOf(pose.own(".rs-cl-swim", time)) > 0);
    expect(tilts.length).toBeGreaterThanOrEqual(4);
  });

  it("FR-006: tentacles stand behind and in front of it; those in front give way when it sinks", () => {
    const pose = scene("nestle");
    const trunk = pose.all(TRUNK)[0] as Element;
    const arms = pose.all(".rs-cl-home .rs-cl-tip");
    const front = arms.filter((arm) => isOver(arm, trunk));
    expect(front.length).toBeGreaterThanOrEqual(5);
    expect(arms.length - front.length).toBeGreaterThanOrEqual(5);
    const top = Math.min(...front.map((arm) => pose.box(arm, 1.8).top));
    expect(pose.box(TRUNK, 1.8).bottom).toBeGreaterThan(top + 12);
    const lean = (side: string, time: number) => pose.own(`.rs-cl-${side}`, time)[2];
    // skewX moves what is above the foot: a positive one to the left.
    expect(lean("left", 1.8) - lean("left", 0)).toBeGreaterThan(0.05);
    expect(lean("right", 1.8) - lean("right", 0)).toBeLessThan(-0.05);
  });

  it("FR-006: the tentacles sway, neighbours out of step", () => {
    for (const [behavior, group] of [
      ["nestle", ".rs-cl-rear"],
      ["fan", ".rs-cl-nest"],
    ] as const) {
      const pose = scene(behavior);
      const paths = pose.all(`${group} .rs-cl-tip`).map((tip) => {
        const xs = TIMES.map((time) => pose.box(tip, time).x);
        expect(across(xs)).toBeGreaterThan(5);
        return xs.indexOf(Math.max(...xs));
      });
      paths.slice(1).forEach((at, i) => expect(at, behavior).not.toBe(paths[i]));
    }
  });

  it("FR-006: no tentacle hides the eye", () => {
    const pose = scene("nestle");
    const front = pose.all(".rs-cl-left .rs-cl-seam,.rs-cl-right .rs-cl-seam");
    for (const time of TIMES) {
      const eye = pose.box(".rs-cl-eye", time);
      for (const arm of front) {
        const [a, b] = pose.matrix(arm, time);
        // Half of the seam's width, and the pupil
        const room = Math.hypot(a, b) * 3.9 + 2.8;
        for (const [x, y] of pose.strokes(arm, time).flat())
          expect(Math.hypot(x - eye.x, y - eye.y), `at ${time}`).toBeGreaterThan(room);
      }
    }
  });

  it("FR-007: the eggs stand on the rock beside the anemone, and only in fan", () => {
    const nestle = scene("nestle");
    for (const egg of nestle.all(".rs-cl-egg")) expect(nestle.opacity(egg, "rest")).toBe(0);
    const pose = scene("fan");
    const rock = pose.box(".rs-cl-rock", "rest");
    const eggs = pose.all(".rs-cl-egg").flatMap((row) => pose.strokes(row, "rest"));
    expect(eggs.length).toBeGreaterThan(8);
    for (const [x, y] of eggs.map(([foot]) => foot as Point)) {
      expect(x).toBeGreaterThan(pose.box(".rs-cl-nest > .rs-cl-foot", "rest").right);
      expect(x).toBeLessThan(rock.right);
      // The end of an egg is round, 2.6 units further down.
      expect(y + 2.6).toBeGreaterThan(rock.top);
      expect(y).toBeLessThan(rock.bottom);
    }
  });

  it("FR-008: head down, he beats a fin towards the eggs, which bend, and then mouths them twice", () => {
    const pose = scene("fan");
    const eggs = pose.box(".rs-cl-r1 .rs-cl-egg", "rest").top - 3.6;
    for (const time of TIMES) {
      const tilt = turnOf(pose.matrix(TRUNK, time));
      expect(tilt).toBeGreaterThan(40);
      expect(tilt).toBeLessThan(60);
    }
    const near = runs(TIMES, (time) => eggs - mouth(pose, time)[1] < 2);
    expect(near.map(({ is }) => is)).toEqual([false, true, false, true, false]);
    expect(near[0]?.to).toBeGreaterThan(2);
    // The fin comes out below the head at every stroke.
    const isLow = (time: number) =>
      pose.box(PECTORAL, time).bottom > pose.box(TRUNK, time).bottom + 4;
    expect(runs(moments(2), isLow).filter(({ is }) => is)).toHaveLength(4);
    for (const row of pose.all(".rs-cl-row")) {
      expect(pose.motion(row)?.seconds).toBe(pose.motion(".rs-cl-pec")?.seconds);
      const bend = moments(0.5, 0.05).map((time) => pose.own(row, time)[2]);
      expect(across(bend)).toBeGreaterThan(0.6);
    }
  });

  it("FR-009: the morphs: orange or black, wider and irregular bars, and no bars", () => {
    const body = (morph: ClownfishMorph) =>
      setup({ morph }).frame.style.getPropertyValue("--rs-body");
    for (const morph of ["normal", "snowflake", "naked"] as const) {
      const [red, green, blue] = channels(body(morph));
      expect(red, morph).toBeGreaterThan(1.5 * green);
      expect(green, morph).toBeGreaterThan(1.5 * blue);
    }
    expect(lightness(body("black"))).toBeLessThan(lightness(body("normal")) / 1.5);
    expect(contrast(body("black"), "#0d1117")).toBeGreaterThan(1.8);
    /** How wide each bar is, and how often its edge turns back between left and right. */
    const shapes = (morph: ClownfishMorph) => {
      const pose = scene("nestle", morph);
      return bars(pose).map((bar) => {
        const points = pose.strokes(bar, "rest").flat();
        const steps = points.slice(1).map(([x], i) => Math.sign(x - (points[i]?.[0] ?? x)));
        const turns = steps.filter((step, i) => i > 0 && step !== steps[i - 1]).length;
        return { width: pose.box(bar, "rest").width, turns };
      });
    };
    const normal = shapes("normal");
    expect(shapes("black")).toEqual(normal);
    expect(shapes("naked")).toEqual([]);
    const snowflake = shapes("snowflake");
    expect(snowflake).toHaveLength(3);
    for (const i of [0, 1]) {
      expect(snowflake[i]?.width).toBeGreaterThan((normal[i]?.width ?? NaN) * 1.1);
      expect(snowflake[i]?.turns).toBeGreaterThan((normal[i]?.turns ?? NaN) + 5);
    }
  });

  it("FR-010: in mono the fish and the anemone are ink, and the bars, the mouth, the eggs and the seams paper", () => {
    const { style } = setup({ variant: "mono" }).frame;
    const role = (token: string) => style.getPropertyValue(`--rs-${token}`);
    for (const token of ["body", "edge", "arm", "back", "tip", "foot", "rock"])
      expect(role(token), token).toBe("var(--rs-ink)");
    for (const token of ["bar", "seam", "egg", "iris", "line", "halo"])
      expect(role(token), token).toBe("var(--rs-paper)");
  });

  it("SC-001: no part jumps where the cycle starts again", () => {
    for (const behavior of BEHAVIORS) expectSeamless(scene(behavior));
  });
});
