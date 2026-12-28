import { describe, expect, it } from "vitest";
import {
  WHITE_STORK_INFO,
  type WhiteStorkBehavior,
  type WhiteStorkMorph,
  WhiteStorkSpinner,
} from "../../src/birds/white-stork";
import { describeSpinnerContract } from "../contract";
import { channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  dashesOf,
  dense,
  distance,
  distanceTo,
  expectPlanted,
  farthest,
  gapBetween,
  isInside,
  isOver,
  maxBy,
  middleOf,
  moments,
  outline,
  overhang,
  paintOf,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  turnOf,
} from "../pose";

const setup = spinnerSetup(WhiteStorkSpinner);
const CYCLES = { clatter: 4, walk: 2.4 } as const;
const BEHAVIORS = ["clatter", "walk"] as const;
type Run = ReturnType<typeof runs<string>>[number];
const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
/** A difference of two directions, from -180 to 180. */
const turn = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;
/** The heights at which an outline crosses the vertical at `at`. */
const crossings = (line: Point[], at: number) =>
  line.flatMap((q, i) => {
    const p = line.at(i - 1) as Point;
    if (x(p) > at === x(q) > at) return [];
    return [y(p) + ((y(q) - y(p)) * (at - x(p))) / (x(q) - x(p))];
  });

function scene(behavior: WhiteStorkBehavior, morph: WhiteStorkMorph = "adult") {
  const pose = poseOf(setup({ behavior, morph }).frame);
  const one = (selector: string) => {
    const found = pose.all(selector);
    expect(found, selector).toHaveLength(1);
    return found[0] as Element;
  };
  const begin = (part: Element) => (t: Time) => outline(pose, part, t)[0] as Point;
  const end = (part: Element) => (t: Time) => outline(pose, part, t).at(-1) as Point;
  // The joints of a leg, read from the lines it is drawn with
  const leg = (side: "near" | "far") => {
    const parts = pose
      .all(".rs-wt-leg")
      .filter((part) => Boolean(part.closest(".rs-wt-far")) === (side === "far"));
    expect(parts, side).toHaveLength(3);
    const [tibia, shank, toes] = parts as [Element, Element, Element];
    const [hip, ankle, sole] = [begin(tibia), begin(shank), end(shank)];
    /** How far the ankle is bent, in degrees: 0 is a straight leg, more bends to the rear. */
    const bend = (t: Time) => turn(slopeOf(hip(t), ankle(t)) - slopeOf(ankle(t), sole(t)));
    return { shank, hip, ankle, sole, bend, toe: end(toes) };
  };
  const [near, far] = [leg("near"), leg("far")];
  const [head, skull, upper, lower, eye] = ["head", "skull", "up", "lo", "eye"].map((part) =>
    one(`.rs-wt-neck .rs-wt-${part}`),
  ) as [Element, Element, Element, Element, Element];
  const hinge = begin(upper);
  return {
    pose,
    one,
    near,
    far,
    skull,
    upper,
    lower,
    eye,
    hinge,
    tip: (t: Time) => farthest(outline(pose, upper, t), hinge(t)),
    times: moments(CYCLES[behavior], 0.05),
    /** Where the bill points: 0 to the right, 90 down, -90 up. */
    bill: (t: Time) => turnOf(pose.matrix(head, t)),
    /** How far the bill is open, in degrees. */
    gape: (t: Time) => turnOf(pose.own(lower, t)) - turnOf(pose.own(upper, t)),
    /** The pieces of the neck from the breast to the skull, in one of its two copies. */
    neck: (copy: "neck" | "hem") => pose.all(`.rs-wt-${copy} .rs-wt-body`),
  };
}

const colors = (morph: WhiteStorkMorph) => {
  const { pose } = scene("clatter", morph);
  return {
    body: paintOf(pose, ".rs-wt-coat,.rs-wt-neck .rs-wt-body"),
    wing: paintOf(pose, ".rs-wt-wing"),
    rim: paintOf(pose, ".rs-wt-hem .rs-wt-body", "stroke"),
    bill: paintOf(pose, ".rs-wt-neck .rs-wt-bill"),
    jaw: paintOf(pose, ".rs-wt-neck .rs-wt-jaw"),
    leg: paintOf(pose, "g:not(.rs-wt-far) > .rs-wt-tib .rs-wt-leg:not(.rs-wt-toe)", "stroke"),
    far: paintOf(pose, ".rs-wt-far .rs-wt-leg:not(.rs-wt-toe)", "stroke"),
    eye: paintOf(pose, ".rs-wt-neck .rs-wt-eye"),
  };
};

describe("White stork", () => {
  describeSpinnerContract(WhiteStorkSpinner, WHITE_STORK_INFO, {
    spec: "118-white-stork",
    scientificName: "Ciconia ciconia",
    behaviors: CYCLES,
    morphs: ["adult", "juvenile"],
    primary: "body",
    secondary: "wing",
    sameColorAs: { juvenile: "adult" },
    paper: ["body", "glint"],
    leavesFrame: ".rs-wt-ground", // the meadow runs on
    jumps: ".rs-wt-ground", // it has moved on by one length of its pattern, see FR-007
  });

  it("FR-001: from the side, facing right, both feet in a nest wider than the trunk", () => {
    const { pose, one, near, far, tip } = scene("clatter");
    const [nest, coat] = [pose.box(".rs-wt-nest", 0), pose.box(".rs-wt-coat", 0)];
    expect(nest.width).toBeGreaterThan(1.6 * coat.width);
    const sticks = pose.box(".rs-wt-stick", 0);
    for (const { ankle, sole, shank } of [near, far]) {
      expect(y(ankle(0))).toBeLessThan(nest.top - 2);
      expect(x(sole(0))).toBeGreaterThan(nest.left + 20);
      expect(x(sole(0))).toBeLessThan(nest.right - 20);
      // The leg ends in the upper sticks: nothing of it shows between those further down
      const seen = parseFloat(pose.value(shank, "stroke-dasharray", 0) ?? "");
      const end = y(ankle(0)) + (seen * (y(sole(0)) - y(ankle(0)))) / distance(ankle(0), sole(0));
      expect(end).toBeGreaterThan(sticks.top);
      expect(end).toBeLessThan(sticks.top + 4);
    }
    expect(isOver(one(".rs-wt-nest"), one(".rs-wt-bird"))).toBe(true);
    expect(x(tip(0.9))).toBeGreaterThan(pose.box(".rs-wt-coat", 0.9).right + 10);
  });

  it("FR-002: white, black on the rear and lower part of the folded wing, red bill, long red legs, black skin round the eye", () => {
    const { body, wing, bill, jaw, leg, far, eye } = colors("adult");
    expect(Math.min(...channels(body))).toBeGreaterThan(235);
    expect(Math.max(...channels(wing))).toBeLessThan(70);
    expect(Math.max(...channels(eye))).toBeLessThan(60);
    for (const red of [bill, jaw, leg, far]) {
      const [r, g, b] = channels(red);
      expect(r).toBeGreaterThan(2.4 * Math.max(g, b));
    }
    const { pose, one, near, skull } = scene("walk");
    expect(isOver(one(".rs-wt-wing"), one(".rs-wt-neck"))).toBe(true);
    // With the trunk level, the black takes the rear and the lower edge, and the upper front stays white
    const level = scene("clatter").pose;
    const [black, coat] = [level.box(".rs-wt-wing", 0), level.box(".rs-wt-coat", 0)];
    expect(black.width).toBeGreaterThan(0.6 * coat.width);
    expect(black.left).toBeLessThan(coat.left - 3);
    expect(black.right).toBeLessThan(coat.right - 5);
    const upperBack: Point = [coat.left + 0.5 * coat.width, coat.top + 0.25 * coat.height];
    expect(isInside(upperBack, outline(level, ".rs-wt-coat", 0))).toBe(true);
    expect(isInside(upperBack, outline(level, ".rs-wt-wing", 0))).toBe(false);
    const [belly, ground] = [pose.box(".rs-wt-coat", 0).bottom, y(near.sole(0))];
    expect(ground - belly).toBeGreaterThan(0.24 * (ground - pose.box(skull, 0).top));
  });

  it("FR-002, FR-011: the bill is straight, pointed and longer than the head, and the eye skin reaches it", () => {
    const { pose, skull, upper, lower, eye, hinge, tip } = scene("walk");
    const root = hinge("rest");
    for (const half of [upper, lower]) {
      const line = outline(pose, half, "rest");
      const end = farthest(line, root);
      const axis = slopeOf(root, end);
      const off = (p: Point) =>
        distance(root, p) * Math.sin((turn(slopeOf(root, p) - axis) * Math.PI) / 180);
      const depth = spread(line.map(off));
      // One side of each half is the line from the hinge to the tip, the other tapers to it
      expect(
        Math.min(...[-1, 1].map((side) => Math.max(...line.map((p) => side * off(p))))),
      ).toBeLessThan(0.2);
      expect(depth).toBeLessThan(0.18 * distance(root, end));
      const front = line.filter((p) => distance(p, end) < 0.3 * distance(root, end));
      expect(spread(front.map(off))).toBeLessThan(0.5 * depth);
    }
    const crown = outline(pose, skull, "rest");
    const front = maxBy(crown, (p) => -distance(p, tip("rest")));
    expect(distance(front, tip("rest"))).toBeGreaterThan(distance(farthest(crown, front), front));
    expect(distanceTo(outline(pose, eye, "rest"), front)).toBeLessThan(1.5);
    expect(overhang(outline(pose, eye, "rest"), crown)).toBeLessThan(0.8);
  });

  it("FR-003: the head comes forward and down, goes back onto the white back, and lies there", () => {
    const { pose, bill, tip, skull, eye, times } = scene("clatter");
    const trunk = (t: number) => outline(pose, ".rs-wt-coat", t);
    const place = (t: number) => {
      const touches = gapBetween(outline(pose, skull, t), trunk(t)) < 1;
      return touches ? "back" : bill(t) > 40 ? "low" : "between";
    };
    const order = runs(times, place);
    expect(order.map((run) => run.is)).toEqual(["between", "low", "between", "back", "between"]);
    const [forward, , thrown, back, rising] = order as [Run, Run, Run, Run, Run];
    const lasts = (run: Run) => run.to - run.from + 0.05;
    expect(lasts(forward) + lasts(rising)).toBeGreaterThan(1.5 * lasts(thrown));
    // As long as in the clips
    expect(lasts(back)).toBeGreaterThan(1.2);
    expect(lasts(back)).toBeLessThan(3.5);
    for (const t of range(back.from, back.to, 0.05)) {
      // From the front of the breast to the tip of the wing
      const [front, rear] = [pose.box(".rs-wt-coat", t).right, pose.box(".rs-wt-wing", t).left];
      const along = (at: number) => (front - at) / (front - rear);
      expect(along(pose.box(eye, t).x), `eye at ${t}`).toBeGreaterThan(0.35);
      expect(along(pose.box(eye, t).x), `eye at ${t}`).toBeLessThan(0.65);
      expect(along(x(tip(t))), `bill at ${t}`).toBeLessThan(1.01);
      expect(Math.abs(turn(bill(t) - 180)), `bill at ${t}`).toBeLessThan(40);
    }
    // On the back, not in it
    for (const t of times)
      for (const p of outline(pose, skull, t).filter((p) => isInside(p, trunk(t))))
        expect(distanceTo(trunk(t), p), `crown at ${t}`).toBeLessThan(0.5);
    // Over the vertical on the way there and on the way forward
    for (const way of [forward, thrown])
      expect(range(way.from, way.to, 0.05).some((t) => Math.abs(bill(t) + 90) < 30)).toBe(true);
    expect(bill(1)).toBeGreaterThan(60);
  });

  it("FR-004: both halves turn at the base, the lower one more, and clap 4 times a second all the time", () => {
    const { pose, gape, upper, lower, hinge } = scene("clatter");
    for (const t of [...moments(4, 0.25), "rest" as const]) {
      const [up, down] = [-turnOf(pose.own(upper, t)), turnOf(pose.own(lower, t))];
      expect(up, `upper at ${t}`).toBeGreaterThan(6);
      expect(down, `lower at ${t}`).toBeGreaterThan(1.5 * up);
      if (t !== "rest") expect(gape(t + 0.125), `shut after ${t}`).toBeLessThan(1);
    }
    const steps = moments(4, 0.01);
    // The first and the last are one, over the seam
    expect(runs(steps, (t) => gape(t) > 13).filter((run) => run.is)).toHaveLength(4 * 4 + 1);
    for (const t of steps) {
      expect(gape(t), `at ${t}`).toBeGreaterThan(-0.01);
      expect(distance(outline(pose, lower, t)[0] as Point, hinge(t))).toBeLessThan(0.2);
    }
  });

  it("FR-005: the neck keeps its length and stays joined, without a kink, in the walk also at the back, and is an S on the way forward", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, neck, times, skull } = scene(behavior);
      const [pieces, hem] = [neck("neck"), neck("hem")];
      const steps = (t: Time) => {
        const joints = pieces.map((piece) => pose.point(piece, [0, 0], t));
        return joints.slice(1).map((joint, i) => distance(joint, joints[i] as Point));
      };
      const lengths = steps(0);
      expect(Math.min(...lengths)).toBeGreaterThan(2);
      for (const t of [...times, "rest" as const]) {
        const at = `${behavior} at ${t}`;
        expect(steps(t)).toEqual(lengths.map((length) => expect.closeTo(length, 5)));
        const places = pieces.map((piece) => pose.matrix(piece, t));
        // The outline under it goes with it
        expect(hem.map((piece) => pose.matrix(piece, t))).toEqual(places);
        for (const [i, place] of places.slice(1).entries()) {
          const bend = turn(turnOf(place) - turnOf(places[i] as (typeof places)[0]));
          expect(Math.abs(bend), at).toBeLessThan(35);
        }
        // On both sides the first piece begins on the line of the round breast, and each goes on where one before it is
        const coat = outline(pose, ".rs-wt-coat", t);
        const shapes = hem.slice(0, -1).map((piece) => outline(pose, piece, t));
        for (const [i, shape] of shapes.entries())
          for (const start of [shape[0], shape.at(-1)] as Point[]) {
            const out = [coat, ...shapes.slice(0, i)].map((before) => overhang([start], before));
            expect(Math.min(...out), at).toBeLessThan(0.5);
            if (i === 0) expect(distanceTo(dense(coat), start), at).toBeLessThan(1);
          }
        // The head is as wide where it begins as the neck where it ends
        const crown = dense(outline(pose, skull, t));
        const ends = [1, -2].map((i) => shapes.at(-1)?.at(i) as Point);
        expect(Math.max(...ends.map((p) => overhang([p], crown))), at).toBeLessThan(0.3);
        expect(Math.min(...ends.map((p) => distanceTo(crown, p))), at).toBeLessThan(0.8);
        if (behavior === "clatter") continue; // the raised neck stands at an angle on the back
        // In the walk the nape runs into the back in a curve, not in a corner
        const whites = [coat, ...shapes];
        const upper = range(30, pose.box(skull, t).left).map((at): Point => {
          return [at, Math.min(...whites.flatMap((shape) => crossings(shape, at)))];
        });
        const slopes = upper.slice(1).map((p, i) => slopeOf(upper[i] as Point, p));
        for (const [i, slope] of slopes.slice(2).entries())
          expect(Math.abs(turn(slope - (slopes[i] as number))), at).toBeLessThan(45);
      }
    }
    const { pose } = scene("clatter");
    for (const t of [0, 0.1, 0.2]) {
      const bend = (link: string) =>
        turnOf(pose.own(pose.all(`.rs-wt-neck .rs-wt-${link}`)[0] as Element, t));
      expect(bend("l"), `lower half at ${t}`).toBeLessThan(-8);
      expect(bend("u"), `upper half at ${t}`).toBeGreaterThan(8);
    }
  });

  it("FR-006: the breast rises as the head goes back and sinks as it comes down; legs, feet and nest stay", () => {
    const { pose, near, far, times } = scene("clatter");
    const coat = pose.all(".rs-wt-coat")[0] as Element;
    const breast = (t: number) => y(maxBy(outline(pose, coat, t), x));
    expect(breast(1) - breast(2.8)).toBeGreaterThan(3);
    for (const t of [...times, "rest" as const])
      for (const { sole, hip, bend } of [near, far]) {
        expect(sole(t)).toEqual(sole(0));
        expect(isInside(hip(t), outline(pose, coat, t)), `hip at ${t}`).toBe(true);
        expect(bend(t), `almost straight at ${t}`).toBeGreaterThan(0);
        expect(bend(t), `almost straight at ${t}`).toBeLessThan(20);
      }
    for (const part of pose.all(".rs-wt-nest,.rs-wt-nest *"))
      expect(pose.motion(part)).toBeUndefined();
  });

  it("FR-007: the feet take turns, one always stands, and the standing one moves with the meadow", () => {
    const { pose, near, far, times } = scene("walk");
    const meadow = dashesOf(pose, ".rs-wt-line");
    const options = { slack: 0.2, repeat: meadow.repeat };
    expectPlanted(near.sole, meadow.at, { from: 0, to: 1.44, ...options });
    expectPlanted(far.sole, meadow.at, { from: 1.2, to: 2.4, ...options });
    // Tufts and dashes look the same after a stride
    const tufts = pose.all(".rs-wt-ground path")[1] as Element;
    const seen = (t: number) =>
      pose
        .strokes(tufts, t)
        .map((blade) => x(blade[0] as Point).toFixed(2))
        .filter((at) => Number(at) > 0 && Number(at) < 100)
        .sort();
    expect(seen(0).length).toBeGreaterThan(8);
    expect(seen(2.4 - 1e-7)).toEqual(seen(0));
    const repeats = (2 * (meadow.at(0) - meadow.at(1.2))) / meadow.repeat;
    expect(repeats).toBeCloseTo(Math.round(repeats), 5);
    const ground = y(near.sole(0));
    for (const t of times) {
      expect(Math.max(y(near.sole(t)), y(far.sole(t))), `at ${t}`).toBeGreaterThan(ground - 0.2);
      const half = (t + 1.2) % 2.4;
      expect(y(far.sole(t))).toBeCloseTo(y(near.sole(half)), 5);
      expect(x(near.sole(half)) - x(far.sole(t))).toBeCloseTo(x(near.hip(0)) - x(far.hip(0)), 5);
      // Almost straight while it stands, and the ankle always bends to the rear
      for (const { sole, bend } of [near, far]) {
        expect(bend(t), `at ${t}`).toBeGreaterThan(0);
        if (y(sole(t)) > ground - 0.2) expect(bend(t), `at ${t}`).toBeLessThan(25);
      }
    }
    // The foot comes up to almost half of the leg that is seen, with hanging toes
    const high = maxBy(times, (t) => -y(near.sole(t)));
    const belly = Math.max(...crossings(outline(pose, ".rs-wt-coat", high), x(near.hip(high))));
    expect(ground - y(near.sole(high))).toBeGreaterThan(0.4 * (ground - belly));
    expect(y(near.toe(high)) - y(near.sole(high)), "hanging toes").toBeGreaterThan(2);
    expect(Math.abs(y(near.toe(0.7)) - y(near.sole(0.7)))).toBeLessThan(2.5);
  });

  it("FR-007: the bill stays shut in the walk and points at the ground", () => {
    const { bill, gape, times } = scene("walk");
    for (const t of [...times, "rest" as const]) {
      expect(bill(t), `bill at ${t}`).toBeGreaterThan(35);
      expect(bill(t), `bill at ${t}`).toBeLessThan(65);
      expect(gape(t)).toBe(0);
    }
  });

  it("edge cases: at rest it stands on the near leg with the far foot lifted, or has the open bill up, as at 0 s", () => {
    const walk = scene("walk");
    const lift = y(walk.near.sole("rest")) - y(walk.far.sole("rest"));
    expect(lift).toBeGreaterThan(8);
    expect(walk.near.bend("rest")).toBeLessThan(25);
    expect(x(walk.near.toe("rest")) - x(walk.far.toe("rest")), "a gap").toBeGreaterThan(5);
    const { pose, bill, gape, skull } = scene("clatter");
    for (const t of ["rest", 0] as const) {
      expect(Math.abs(bill(t) + 90), `the bill at ${t}`).toBeLessThan(40);
      expect(gape(t)).toBeGreaterThan(20);
      const trunk = outline(pose, ".rs-wt-coat", t);
      expect(gapBetween(outline(pose, skull, t), trunk)).toBeGreaterThan(4);
    }
    expect(bill("rest")).toBeCloseTo(bill(0), 0);
  });

  it("FR-008: the nest belongs to clattering, the meadow to the walk", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = scene(behavior);
      for (const t of [0, 1, "rest" as const]) {
        expect(pose.opacity(".rs-wt-nest", t)).toBe(behavior === "clatter" ? 1 : 0);
        expect(pose.opacity(".rs-wt-meadow", t)).toBe(behavior === "walk" ? 1 : 0);
      }
    }
  });

  it("FR-009: the juvenile has a dark gray-brown bill, duller legs and a brown tinge on the wing", () => {
    const [adult, juvenile] = [colors("adult"), colors("juvenile")];
    for (const half of ["bill", "jaw"] as const) {
      const [red, , blue] = channels(juvenile[half]);
      expect(red).toBeGreaterThan(blue + 12);
      expect(chroma(juvenile[half])).toBeLessThan(40);
      expect(channelSum(juvenile[half])).toBeLessThan(0.85 * channelSum(adult[half]));
    }
    expect(contrast(juvenile.bill, adult.bill)).toBeGreaterThan(1.5);
    for (const page of ["#ffffff", "#0d1117"])
      expect(contrast(juvenile.bill, page)).toBeGreaterThan(2.5);
    for (const side of ["leg", "far"] as const) {
      expect(chroma(juvenile[side])).toBeLessThan(0.7 * chroma(adult[side]));
      const [r, , b] = channels(juvenile[side]);
      expect(r).toBeGreaterThan(b + 60);
    }
    const [red, , blue] = channels(juvenile.wing);
    expect(red).toBeGreaterThan(blue + 8);
    expect(channelSum(juvenile.wing)).toBeLessThan(200);
    for (const same of ["body", "rim", "eye"] as const) expect(juvenile[same]).toBe(adult[same]);
  });

  it("FR-010, FR-012: an outline holds the white feathers and the wing on every page, a wider one in mono", () => {
    const { body, rim, wing } = colors("adult");
    for (const color of ["#ffffff", "#0d1117", body, wing])
      expect(contrast(rim, color), color).toBeGreaterThan(2.5);
    const { pose, one } = scene("clatter");
    expect(isOver(one(".rs-wt-neck"), one(".rs-wt-hem"))).toBe(true);
    expect(pose.value(".rs-wt-coat", "paint-order", 0)).toBe("stroke");
    expect(paintOf(pose, ".rs-wt-coat,.rs-wt-wing", "stroke")).toBe(rim);
    expect(strokeWidth(pose, ".rs-wt-wing", 0)).toBeGreaterThan(1);
    const mono = poseOf(setup({ variant: "mono" }).frame);
    for (const part of [".rs-wt-coat", ".rs-wt-hem .rs-wt-skull"]) {
      expect(strokeWidth(pose, part, 0)).toBeGreaterThan(4);
      // Half of it lies under the white; what is left is heavier than the sticks of the nest
      const width = strokeWidth(mono, part, 0);
      expect(width).toBeGreaterThan(strokeWidth(pose, part, 0));
      for (const line of [".rs-wt-stick", ".rs-wt-twig"])
        expect(strokeWidth(mono, line, 0)).toBeLessThan(0.6 * (width / 2));
    }
  });

  it("FR-011: nothing else is drawn, such as a tail or plumes, and wing and tail stay on the trunk", () => {
    const { pose, neck, times } = scene("clatter");
    const parts = (group: string) =>
      pose.all(`${group} > *`).map((part) => part.getAttribute("class")?.split("rs-wt-").at(-1));
    expect(parts(".rs-wt-bird")).toEqual(["far", undefined, "trunk"]);
    expect(parts(".rs-wt-trunk")).toEqual(["coat", "hem", "neck", "wing", "quill"]);
    // One path for each piece of the neck, and the head
    expect(pose.all(".rs-wt-neck path")).toHaveLength(neck("neck").length + 4);
    for (const face of pose.all(".rs-wt-hem .rs-wt-face")) expect(pose.opacity(face, 0)).toBe(0);
    const wing = (t: number) => outline(pose, ".rs-wt-wing", t);
    for (const t of times) {
      // No pumping wings, and the rear end stays low: no threat display
      const on = pose.matrix(".rs-wt-wing", t, ".rs-wt-trunk");
      expect(on).toEqual(pose.matrix(".rs-wt-wing", 0, ".rs-wt-trunk"));
      const end = farthest(wing(t), maxBy(wing(t), x));
      expect(y(end), `tail at ${t}`).toBeGreaterThan(middleOf(wing(t))[1] + 3);
    }
  });
});
