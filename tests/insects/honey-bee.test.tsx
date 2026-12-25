import { describe, expect, it } from "vitest";
import {
  HONEY_BEE_INFO,
  type HoneyBeeBehavior,
  HoneyBeeSpinner,
} from "../../src/insects/honey-bee";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  distance,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/060-honey-bee/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HoneyBeeSpinner);
const posed = (behavior: HoneyBeeBehavior) => poseOf(setup({ behavior }).frame);
const BEHAVIORS = HONEY_BEE_INFO.behaviors;

const THORAX = ".rs-hy-fuzz";
const ABDOMEN = ".rs-hy-body";
const ABDOMEN_JOINT = ".rs-hy-abdomen";
const HEAD_JOINT = ".rs-hy-top";

/** Where the foot of each leg is, and where its hip is. */
const legsOf = (pose: Pose) =>
  pose.all(".rs-hy-leg").map((leg) => {
    const line = leg.querySelector("path") as Element;
    const [hip, foot] = [0, -1].map((i) => strokesOf(line)[0]?.at(i) as Point);
    return {
      hip: (t: Time) => pose.point(line, hip as Point, t),
      foot: (t: Time) => pose.point(line, foot as Point, t),
    };
  });

const thorax = (pose: Pose, t: Time): Point => pose.point(THORAX, [0, 0], t);
/** The way the trunk points without the waggle, clockwise from straight up. */
const heading = (pose: Pose, t: Time) => turnOf(pose.matrix(".rs-hy-go", t));
/** How far the trunk swings to the side of that. */
const swing = (pose: Pose, t: Time) => turnOf(pose.own(".rs-hy-trunk", t));
/** How far the wings of the left side stand off the body, in degrees. */
const spread = (pose: Pose, t: Time) => turnOf(pose.own(pose.all(".rs-hy-wings")[0] as Element, t));

describe("Western honey bee", () => {
  describeSpinnerContract(HoneyBeeSpinner, HONEY_BEE_INFO, {
    spec: "060-honey-bee",
    scientificName: "Apis mellifera",
    behaviors: { "waggle-dance": 6, "flower-visit": 5 },
    morphs: ["italian", "carniolan", "dark"],
    primary: "body",
    secondary: "band",
  });

  it("FR-001: six legs from the thorax, four wings, two elbowed antennae, an eye on each side", () => {
    const pose = posed("waggle-dance");
    const legs = legsOf(pose);
    expect(legs).toHaveLength(6);
    const furry = pose.box(THORAX, "rest").width / 2;
    for (const { hip } of legs)
      expect(distance(hip("rest"), thorax(pose, "rest"))).toBeLessThan(furry);
    expect(pose.all(".rs-hy-wing")).toHaveLength(4);
    const feelers = pose.all(".rs-hy-feeler");
    expect(feelers).toHaveLength(2);
    for (const feeler of feelers) {
      const [root, elbow, tip] = strokesOf(feeler)[0] as [Point, Point, Point];
      const way = (a: Point, b: Point) => Math.atan2(b[1] - a[1], b[0] - a[0]) * (180 / Math.PI);
      expect(Math.abs(way(root, elbow) - way(elbow, tip))).toBeGreaterThan(20);
    }
    const eyes = pose.all(".rs-hy-eye");
    const head = pose.box(".rs-hy-head", "rest");
    const sides = eyes.map((eye) => {
      expect(pose.opacity(eye, "rest")).toBe(1);
      const { x, width } = pose.box(eye, "rest");
      expect(Math.abs(x - head.x)).toBeGreaterThan(width / 2);
      return Math.sign(x - head.x);
    });
    expect(sides).toEqual([-1, 1]);
  });

  it("FR-002: the abdomen has rings in front and a dark end with pale hair, left open by the wings", () => {
    const pose = posed("waggle-dance");
    const [abdomen, tail] = [pose.box(ABDOMEN, "rest"), pose.box(".rs-hy-tail", "rest")];
    const lines = (part: string) => pose.strokes(part, "rest");
    expect(lines(".rs-hy-band")).toHaveLength(2);
    expect(lines(".rs-hy-hair")).toHaveLength(2);
    for (const [, y] of lines(".rs-hy-band").flat()) expect(y).toBeLessThan(tail.top + 1);
    for (const [, y] of lines(".rs-hy-hair").flat()) expect(y).toBeGreaterThan(tail.top);
    expect(abdomen.height).toBeGreaterThan(1.4 * abdomen.width);
    const middle = pose.all(".rs-hy-wing").flatMap((wing) => pose.strokes(wing, "rest").flat());
    for (const [x, y] of middle)
      if (y > tail.top) expect(Math.abs(x - abdomen.x)).toBeGreaterThan(3);
  });

  it("FR-003: she runs up the middle twice, and circles back to the right, then to the left", () => {
    const pose = posed("waggle-dance");
    for (const start of [0, 3]) {
      const [from, to] = [thorax(pose, start), thorax(pose, start + 1.2)];
      expect(from[1] - to[1]).toBeGreaterThan(15);
      for (const t of moments(1.2).map((s) => start + s)) {
        expect(heading(pose, t)).toBeCloseTo(0);
        expect(pose.point(".rs-hy-go", [0, 0], t)[0]).toBeCloseTo(50, 1);
      }
      const side = start === 0 ? 1 : -1;
      const back = moments(1.8).map((s) => start + 1.2 + s);
      const out = back.map((t) => (thorax(pose, t)[0] - 50) * side);
      expect(Math.min(...out)).toBeGreaterThan(-1);
      expect(Math.max(...out)).toBeGreaterThan(15);
      // Once round, always the same way: right on the right side, left on the left
      const turns = back.map((t) => {
        const step = heading(pose, t + 0.05) - heading(pose, t);
        return side * (step - 360 * Math.round(step / 360));
      });
      for (const turn of turns) expect(turn).toBeGreaterThan(0);
      expect(turns.reduce((a, b) => a + b, 0)).toBeCloseTo(360, 0);
    }
  });

  it("FR-012: no wasp waist: the abdomen leaves the thorax at half its width or more", () => {
    const pose = posed("waggle-dance");
    const furry = pose.box(THORAX, "rest");
    const [outline = []] = pose.strokes(ABDOMEN, "rest");
    for (const y of [furry.bottom - 1, furry.bottom, furry.bottom + 2]) {
      const near = outline.filter(([, at]) => Math.abs(at - y) < 1.2).map(([x]) => x - furry.x);
      for (const side of [-1, 1])
        expect(Math.max(...near.map((x) => x * side)), `at ${y}`).toBeGreaterThan(furry.width / 4);
    }
  });

  it("FR-004: the whole trunk swings in the run only, five times to each side, about the head", () => {
    const pose = posed("waggle-dance");
    const sides = (from: number, to: number) =>
      runs(
        moments(to - from, 0.01)
          .map((t) => from + t)
          .filter((t) => Math.abs(swing(pose, t)) > 5),
        (t) => Math.sign(swing(pose, t)),
      );
    for (const start of [0, 3]) {
      expect(sides(start, start + 1.2)).toHaveLength(10);
      expect(sides(start + 1.2, start + 3)).toHaveLength(0);
      // The end of the abdomen goes far to both sides, the head hardly
      const reach = (part: string) => {
        const xs = moments(1.2, 0.03).map((t) => pose.box(part, start + t).x);
        return Math.max(...xs) - Math.min(...xs);
      };
      expect(reach(".rs-hy-tail")).toBeGreaterThan(8);
      expect(reach(".rs-hy-head")).toBeLessThan(4);
      // As one stiff piece: nothing in it bends in the run, and on the way back only along the curve
      for (const part of [ABDOMEN_JOINT, HEAD_JOINT]) {
        const bend = (t: number) => Math.abs(turnOf(pose.own(part, start + t)));
        for (const t of moments(1.2, 0.02)) expect(bend(t), `${part} at ${t}`).toBeLessThan(0.1);
        for (const t of moments(1.8)) expect(bend(1.2 + t)).toBeLessThan(12);
      }
    }
  });

  it("FR-005: a foot stays on its spot of the comb, and three feet always hold on", () => {
    const pose = posed("waggle-dance");
    const legs = legsOf(pose);
    const times = moments(6, 0.05);
    // A foot that rode along with her would move by 0.9 or more in this time, one that steps by over 2
    const holds = legs.map(({ foot }) => times.map((t) => distance(foot(t), foot(t + 0.05)) < 0.8));
    for (const [i, t] of times.entries())
      expect(holds.filter((hold) => hold[i]).length, `at ${t}`).toBeGreaterThanOrEqual(3);
    for (const [leg, { hip, foot }] of legs.entries()) {
      const stands = runs(times, (t) => holds[leg]?.[times.indexOf(t)]).filter(({ is }) => is);
      expect(stands.length).toBeGreaterThan(12);
      for (const { from, to } of stands)
        for (const t of times.filter((s) => s >= from && s <= to))
          expect(distance(foot(from), foot(t)), `leg ${leg} at ${t}`).toBeLessThan(1);
      // It bends and turns, but does not wither
      const [length, ...others] = ["rest" as const, ...times].map((t) => distance(hip(t), foot(t)));
      for (const other of others) {
        expect(other / (length as number)).toBeGreaterThan(0.85);
        expect(other / (length as number)).toBeLessThan(1.2);
      }
      // Under the thorax also when the trunk swings away over it
      for (const t of times)
        expect(distance(hip(t), thorax(pose, t)), `leg ${leg} at ${t}`).toBeLessThan(10);
    }
  });

  it("FR-006: the wings buzz in the run and are held still on most of the way back", () => {
    const pose = posed("waggle-dance");
    const moves = (from: number, to: number) => {
      const times = moments(to - from, 0.03).map((t) => from + t);
      return times.filter((t) => Math.abs(spread(pose, t + 0.03) - spread(pose, t)) > 1).length;
    };
    expect(moves(0, 1.2)).toBeGreaterThan(3 * moves(1.4, 3));
    for (const t of moments(6)) {
      expect(spread(pose, t)).toBeGreaterThan(20);
      expect(spread(pose, t)).toBeLessThan(40);
    }
  });

  it("FR-007: she hovers, puts the hind legs down first, folds the wings, works, and flies up again", () => {
    const pose = posed("flower-visit");
    const size = (t: Time) => pose.box(THORAX, t).width / pose.box(THORAX, "rest").width;
    const beats = (from: number, to: number) => {
      const times = moments(to - from, 0.02).map((t) => from + t);
      return runs(times, (t) => Math.sign(spread(pose, t) - 78)).length;
    };
    expect(size(0)).toBeGreaterThan(1.05);
    expect(beats(0, 1)).toBeGreaterThanOrEqual(9);
    expect(beats(4, 5)).toBeGreaterThanOrEqual(9);
    // On the flower: closer to the ground, with folded wings, on feet that do not move
    const seated = moments(5).filter((t) => t >= 1.5 && t <= 3.5);
    const standing = legsOf(pose).filter((_, i) => i % 3 !== 0);
    for (const t of seated) {
      expect(size(t)).toBeCloseTo(1);
      expect(spread(pose, t)).toBeLessThan(30);
      for (const { foot } of standing) expect(distance(foot(t), foot("rest"))).toBeLessThan(0.01);
    }
    const worked = seated.map((t) => swing(pose, t));
    expect(Math.max(...worked) - Math.min(...worked)).toBeGreaterThan(8);
    const down = (leg: string) => {
      const [part] = pose.all(leg);
      return moments(1.5, 0.01).find(
        (t) => Math.hypot(...pose.own(part as Element, t).slice(0, 2)) > 0.999,
      );
    };
    expect(down(".rs-hy-c")).toBeLessThan((down(".rs-hy-a") ?? 0) - 0.05);
    expect(down(".rs-hy-c")).toBeLessThan((down(".rs-hy-b") ?? 0) - 0.05);
  });

  it("FR-008: a pollen load on each hind leg, on the flower only; the comb in the dance only", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const loads = pose.all(".rs-hy-pollen");
      expect(loads.map((load) => load.parentElement?.classList.contains("rs-hy-c"))).toEqual([
        true,
        true,
      ]);
      const flower = id === "flower-visit";
      for (const t of ["rest" as const, ...moments(cycleSeconds, 0.5)]) {
        for (const load of loads) expect(pose.opacity(load, t)).toBe(flower ? 1 : 0);
        expect(pose.opacity(".rs-hy-bloom", t) > 0).toBe(flower);
        expect(pose.opacity(".rs-hy-comb", t) > 0).toBe(!flower);
      }
    }
  });

  it("FR-008: the folded wings leave the pollen loads open while she sits", () => {
    const pose = posed("flower-visit");
    const wings = pose.all(".rs-hy-wing").map((wing) => (t: Time) => pose.strokes(wing, t).flat());
    for (const t of ["rest" as const, ...moments(5).filter((s) => s >= 1.6 && s <= 3.4)])
      for (const load of pose.all(".rs-hy-pollen")) {
        const outline = pose.strokes(load, t).flat();
        const open = outline.filter((point) => !wings.some((wing) => isInside(point, wing(t))));
        expect(open.length / outline.length, `at ${t}`).toBeGreaterThan(0.6);
      }
  });

  it("FR-009: the wings lie over the body, the body over the legs, and the scenery under all of it", () => {
    const pose = posed("flower-visit");
    const [wing, leg] = [pose.all(".rs-hy-wing")[0], pose.all(".rs-hy-leg").at(-1)];
    const body = pose.all(ABDOMEN)[0] as Element;
    expect(isOver(wing as Element, body)).toBe(true);
    expect(isOver(body, leg as Element)).toBe(true);
    for (const scenery of pose.all(".rs-hy-comb,.rs-hy-petal,.rs-hy-disc"))
      expect(isOver(pose.all(".rs-hy-leg")[0] as Element, scenery)).toBe(true);
  });

  it("SC-002: everything is inside the frame at any time, and no motion jumps at the seam", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      expectSeamless(pose);
      for (const shape of pose.all("path,ellipse,circle")) {
        // Every drawing is made larger by 1.08 to 1.19
        const line = (Number(pose.value(shape, "stroke-width", "rest") ?? 0) / 2) * 1.19;
        for (const t of ["rest" as const, ...moments(cycleSeconds)]) {
          if (pose.opacity(shape, t) === 0) continue;
          const { left, right, top, bottom } = pose.box(shape, t);
          const where = `${id} at ${t}: ${shape.getAttribute("class")}`;
          expect(Math.min(left, top) - line, where).toBeGreaterThan(0);
          expect(Math.max(right, bottom) + line, where).toBeLessThan(100);
        }
      }
    }
  });

  it("FR-010: mono draws bee and scenery in ink, and cuts out eyes, rings and the edges of the wings", () => {
    const { frame } = setup({ variant: "mono", behavior: "flower-visit" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "tail", "fuzz", "back", "dark", "wing", "pollen", "comb", "petal"])
      expect(token(name), name).toBe("var(--rs-ink)");
    for (const name of ["band", "hair", "eye", "vein"])
      expect(token(name), name).toBe("var(--rs-paper)");
    // The flower is pale under her
    const pose = poseOf(frame);
    const petals = Number(pose.value(".rs-hy-petal", "fill-opacity", "rest"));
    expect(petals * pose.opacity(".rs-hy-petal", "rest")).toBeLessThan(0.25);
  });

  it("FR-011, FR-002: every abdomen has a dark end with pale hair; Italian is yellow, Carniolan a gray brown, the dark bee the darkest", () => {
    const look = (morph: "italian" | "carniolan" | "dark") => {
      const { frame } = setup({ morph });
      return (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    };
    const [italian, carniolan, dark] = [look("italian"), look("carniolan"), look("dark")];
    const range = (hex: string) => Math.max(...channels(hex)) - Math.min(...channels(hex));
    const [red, green, blue] = channels(italian("body"));
    expect(Math.min(red, green) - blue).toBeGreaterThan(100);
    expect(range(carniolan("body"))).toBeLessThan(60);
    for (const part of ["body", "fuzz"]) {
      expect(lightness(dark(part))).toBeLessThan(lightness(carniolan(part)));
      expect(lightness(carniolan(part))).toBeLessThan(lightness(italian(part)));
    }
    for (const morph of [italian, carniolan, dark]) {
      expect(contrast(morph("band"), morph("body"))).toBeGreaterThan(1.8);
      expect(lightness(morph("tail"))).toBeLessThan(lightness(morph("body")));
      expect(contrast(morph("hair"), morph("tail"))).toBeGreaterThan(3);
      for (const page of ["#ffffff", "#0d1117"])
        for (const part of ["body", "dark"])
          expect(contrast(morph(part), page), `${part} on ${page}`).toBeGreaterThan(1.9);
      expect(contrast(morph("dark"), "#0d1117"), "head and legs").toBeGreaterThan(2.8);
    }
  });
});
