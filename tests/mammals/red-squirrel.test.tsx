import { describe, expect, it } from "vitest";
import {
  RED_SQUIRREL_INFO,
  type RedSquirrelBehavior,
  type RedSquirrelMorph,
  RedSquirrelSpinner,
} from "../../src/mammals/red-squirrel";
import { describeSpinnerContract } from "../contract";
import { channels, channelSum, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  distance,
  distanceTo,
  farthest,
  isInside,
  isOver,
  middleOf,
  moments,
  outline,
  paintOf,
  painter,
  poseOf,
  quantity,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  strokesOf,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(RedSquirrelSpinner);
const BEHAVIORS = ["strip-cone", "bury"] as const satisfies readonly RedSquirrelBehavior[];
const MORPHS = ["red", "brown", "black"] as const satisfies readonly RedSquirrelMorph[];
/** The page of the catalog in its dark scheme. */
const DARK_PAGE = "#0d1117";
const ALWAYS: Time[] = ["rest", ...moments(5)];

const TRUNK = ".rs-sq-k > path.rs-sq-f";
const BELLY = ".rs-sq-k > .rs-sq-be";
const SKULL = ".rs-sq-n > path.rs-sq-f";
const CHIN = ".rs-sq-ch";
const NOSE = ".rs-sq-n > circle.rs-sq-dk";
const EYE = ".rs-sq-n > .rs-sq-ey";
const NEAR_EAR = ".rs-sq-a > .rs-sq-f";
const TUFTS = [".rs-sq-a > .rs-sq-tu", ".rs-sq-tu.rs-sq-a2"] as const;
const TAIL = [".rs-sq-t1 > path", ".rs-sq-t2 > path", ".rs-sq-t3 > path"] as const;
const THIGH = ".rs-sq-h > ellipse";
const FEET = [
  ".rs-sq-z > .rs-sq-f.rs-sq-ft path:last-child",
  ".rs-sq-ft > .rs-sq-far path",
] as const;
const CONE = ".rs-sq-c .rs-sq-co";
const CORE = ".rs-sq-c .rs-sq-cr";
const ROWS = ".rs-sq-c .rs-sq-sc";
const SCALE = ".rs-sq-fl";
const HEAP = ".rs-sq-hp";
const NUT = ".rs-sq-nu > circle";
const MOUND = ".rs-sq-so > .rs-sq-sl";
const GRAINS = ".rs-sq-gn";
const HAND = ".rs-sq-e > path:not(.rs-sq-hm)";
const SIDES = { near: ".rs-sq-k > g.rs-sq-f", far: ".rs-sq-k > .rs-sq-far" };
type Side = keyof typeof SIDES;

const meets = (line: Point[], area: Point[]) => line.some((p) => isInside(p, area));
/** The sharp corners that stick out of an outline: the ends of hairs and fingers. */
function points(line: Point[]): Point[] {
  const all = line.filter((p, i) => distance(p, line.at(i - 1) as Point) > 1e-6);
  const turns = all.map((p, i) => {
    const [before, after] = [all.at(i - 1) as Point, all[(i + 1) % all.length] as Point];
    return turnBetween(slopeOf(before, p), slopeOf(p, after));
  });
  const way = Math.sign(turns.reduce((sum, turn) => sum + turn, 0));
  return all.filter((_, i) => (turns[i] as number) * way > 100);
}

/** The spinner in one behavior, with what the tests ask for at a second of its cycle, or at rest. */
function scene(behavior: RedSquirrelBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const line = (part: string, time: Time) => outline(pose, part, time);
  const hand = (side: Side, time: Time) => line(`${SIDES[side]} ${HAND}`, time);
  const { y } = pose.box(".rs-sq-gr", "rest");
  const half = strokeWidth(pose, ".rs-sq-gr", "rest") / 2;
  return {
    pose,
    line,
    hand,
    box: (part: string, time: Time) => pose.box(part, time),
    trunk: (time: Time) => pose.box(TRUNK, time),
    skull: (time: Time) => pose.box(SKULL, time),
    /** The tip of the longest finger: the point drawn farthest from the upper arm. */
    paw: (side: Side) => {
      const drawn = (part: string) => strokesOf(pose.all(`${SIDES[side]} ${part}`)[0])[0] ?? [];
      const fingers = drawn(HAND);
      const tip = fingers.indexOf(farthest(fingers, middleOf(drawn(".rs-sq-u > path"))));
      return (time: Time) => hand(side, time)[tip] as Point;
    },
    /** The upper and the lower edge of the line of ground. */
    ground: { top: y - half, bottom: y + half },
    /** How far the head is bent down, in degrees. */
    tilt: (time: Time) => turnOf(pose.own(".rs-sq-n", time)),
    seen: (part: string, time: Time) => pose.opacity(part, time) > 0,
    over: (part: string, other: string) =>
      isOver(pose.all(part)[0] as Element, pose.all(other)[0] as Element),
  };
}

/** Checks both behaviors at rest and at every moment of a cycle, which lasts 5 s in both. */
function always(
  check: (s: ReturnType<typeof scene>, t: Time, behavior: RedSquirrelBehavior) => void,
) {
  for (const behavior of BEHAVIORS) {
    const s = scene(behavior);
    for (const t of ALWAYS) check(s, t, behavior);
  }
}

/** The times at which a value turns from rising to falling, a held top counted once, at its start. */
function tops(times: number[], value: (time: number) => number): number[] {
  const flat = runs(times, (t) => Math.round(value(t) * 20) / 20);
  return flat
    .filter((run, i) => {
      const [before, after] = [flat[i - 1], flat[i + 1]];
      return before && after && run.is > before.is && run.is > after.is;
    })
    .map((run) => run.from);
}

describe("Eurasian red squirrel", () => {
  describeSpinnerContract(RedSquirrelSpinner, RED_SQUIRREL_INFO, {
    spec: "109-red-squirrel",
    scientificName: "Sciurus vulgaris",
    behaviors: { "strip-cone": 5, bury: 5 },
    morphs: ["red", "brown", "black"],
    primary: "body",
    secondary: "belly",
    paper: ["belly", "line", "scale", "hem", "ring"],
  });

  it("FR-001: it sits upright at the cone and leans forward to bury, facing right", () => {
    always((s, t, behavior) => {
      const [trunk, skull, nose] = [s.trunk(t), s.skull(t), s.box(NOSE, t)];
      expect(skull.x).toBeGreaterThan(trunk.x);
      if (behavior === "strip-cone") {
        expect(trunk.height).toBeGreaterThan(1.2 * trunk.width);
        expect(skull.bottom).toBeLessThan(trunk.y);
        expect(nose.x).toBeGreaterThan(skull.x + skull.width / 4);
      } else {
        expect(trunk.width).toBeGreaterThan(1.1 * trunk.height);
        expect(skull.y).toBeGreaterThan(trunk.top + 5);
        expect(nose.x).toBeGreaterThan(skull.x);
        expect(nose.y).toBeGreaterThan(skull.y + skull.height / 4);
      }
    });
  });

  it("FR-001: both hind feet stand on the ground and never move, the thigh between them and the trunk", () => {
    always((s, t) => {
      for (const foot of FEET) {
        expect(Math.abs(s.box(foot, t).bottom - s.ground.top)).toBeLessThan(0.5);
        expect(s.pose.matrix(foot, t)).toEqual(s.pose.matrix(foot, "rest"));
      }
      const [thigh, trunk] = [s.line(THIGH, t), s.line(TRUNK, t)];
      expect(isInside(middleOf(thigh), trunk, 5)).toBe(true);
      const shin = s.line(".rs-sq-z > .rs-sq-f.rs-sq-ft path:first-child", t);
      expect(meets(shin, thigh)).toBe(true);
      expect(meets(s.line(FEET[0], t), shin)).toBe(true);
    });
  });

  it("FR-002: a bushy tail with a loose edge stands behind the back, up to the head, and curls away", () => {
    always((s, t) => {
      const all = TAIL.map((part) => s.line(part, t));
      const [root, shaft, end] = all as [Point[], Point[], Point[]];
      // Widest in the middle: across the shaft it is much more than half as wide as the trunk.
      const across = (part: Point[]) => 2 * distanceTo(part, middleOf(part));
      const trunk = s.trunk(t);
      const least = Math.max(Math.min(trunk.width, trunk.height) / 2, 1.05 * across(root));
      expect(across(shaft)).toBeGreaterThan(least);
      expect(boxOf(end).top).toBeLessThan(s.skull(t).top);
      expect(boxOf(all.flat()).bottom).toBeLessThan(s.ground.top);
      expect(boxOf(shaft).x).toBeLessThan(trunk.x - 5);
      expect(meets(root, s.line(TRUNK, t))).toBe(true);
      // The hairs of the tip point away from the head, well above the back.
      const hairs = points(end);
      expect(hairs.length).toBeGreaterThanOrEqual(3);
      for (const [x, y] of hairs) {
        expect(x).toBeLessThan(boxOf(shaft).x);
        expect(y).toBeLessThan(trunk.top);
      }
      for (const part of [root, shaft]) expect(points(part).length).toBeGreaterThan(0);
    });
  });

  it("FR-003: two ears stand on the head and end in long frayed tufts of another color", () => {
    always((s, t) => {
      const skull = s.line(SKULL, t);
      for (const part of [NEAR_EAR, TUFTS[1]])
        expect(s.line(part, t).filter((p) => isInside(p, skull)).length).toBeGreaterThan(3);
      for (const part of TUFTS) {
        const tuft = s.line(part, t);
        const hairs = points(tuft);
        expect(hairs.length).toBeGreaterThanOrEqual(3);
        const tip = farthest(hairs, middleOf(skull));
        expect(distanceTo(skull, tip)).toBeGreaterThan(s.skull("rest").width / 3);
        expect(tip[1]).toBeLessThan(s.box(EYE, t).top - 5);
      }
      const ear = s.line(NEAR_EAR, t);
      expect(meets(s.line(TUFTS[0], t), ear)).toBe(true);
    });
  });

  it("FR-004: throat, breast and belly are one white patch, seen between chin and forearm and down to the foot", () => {
    for (const morph of MORPHS)
      expect(luminance(painter(setup({ morph }).frame)(BELLY))).toBeGreaterThan(0.8);
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      expect(s.over(BELLY, TRUNK)).toBe(true);
      for (const part of [CONE, SKULL, `${SIDES.near} ${HAND}`])
        expect(s.over(part, BELLY)).toBe(true);
      // No page shows at the throat: head and belly cover the edge of the trunk between them.
      for (const t of ALWAYS) {
        const [[ax, ay], [bx, by]] = s.line(TRUNK, t).slice(-2) as [Point, Point];
        for (const u of range(0, 1, 0.1)) {
          const p: Point = [ax + u * (bx - ax), ay + u * (by - ay)];
          expect([SKULL, BELLY].some((part) => isInside(p, s.line(part, t)))).toBe(true);
        }
      }
    }
    const s = scene("strip-cone");
    for (const t of ALWAYS) {
      const [belly, trunk] = [s.line(BELLY, t), s.trunk(t)];
      expect(boxOf(belly).height).toBeGreaterThan(0.75 * trunk.height);
      // It is the front of the body, not a slot in it.
      expect(boxOf(belly).right).toBeGreaterThan(trunk.right);
      const [a, b] = [middleOf(s.line(CHIN, t)), middleOf(s.hand("near", t))];
      expect(isInside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], belly)).toBe(true);
    }
  });

  it("FR-004: the dark eye is large, in a pale ring, before the middle of the head and above the nose", () => {
    for (const morph of MORPHS) {
      const pose = poseOf(setup({ morph }).frame);
      const [ring, eye] = [paintOf(pose, EYE, "stroke"), paintOf(pose, EYE)];
      expect(channelSum(ring) - channelSum(eye)).toBeGreaterThan(300);
      expect(strokeWidth(pose, EYE, "rest")).toBeGreaterThan(1);
    }
    const s = scene("strip-cone");
    const [eye, skull] = [s.box(EYE, "rest"), s.skull("rest")];
    expect(eye.width).toBeGreaterThan(skull.width / 6);
    expect(isInside([eye.x, eye.y], s.line(SKULL, "rest"), 5)).toBe(true);
    expect(eye.x).toBeGreaterThan(skull.x);
    expect(eye.bottom).toBeLessThan(s.box(NOSE, "rest").y + 1);
  });

  it("FR-005: both forepaws hold the cone, the gnawed end at the mouth and the tip away from it", () => {
    const s = scene("strip-cone");
    for (const t of ALWAYS) {
      const [cone, core] = [s.line(CONE, t), s.line(CORE, t)];
      const tip = farthest(cone, middleOf(core));
      const bare = farthest(core, tip);
      const long = distance(bare, tip);
      expect(distanceTo(s.line(SKULL, t), bare)).toBeLessThan(3.5);
      expect(distanceTo(s.line(SKULL, t), tip)).toBeGreaterThan(long / 2);
      const [near, far] = [s.hand("near", t), s.hand("far", t)];
      const on = (hand: Point[]) =>
        distance(bare, middleOf(hand.filter((p) => isInside(p, cone)))) / long;
      expect(on(near)).toBeLessThan(0.6);
      expect(on(far)).toBeGreaterThan(on(near) + 0.05);
      // The far paw is seen below the cone, not only through it.
      expect(far.some((p) => !isInside(p, cone) && distanceTo(cone, p) > 1)).toBe(true);
    }
  });

  it("FR-006: three times it gnaws, then pulls up with a scale, which falls from the lip to the ground", () => {
    const s = scene("strip-cone");
    const times = moments(5, 0.02);
    const lifts = tops(times, (t) => -s.tilt(t)).filter((t) => s.tilt(t) < -9);
    const flights = runs(times, (t) => s.seen(SCALE, t)).filter((run) => run.is);
    expect(lifts).toHaveLength(3);
    expect(flights).toHaveLength(3);
    for (const [i, { from, to }] of flights.entries()) {
      const high = lifts[i] as number;
      const at = (t: number) => middleOf(s.line(SCALE, t));
      // Two nods into the cone, the last of them over before the scale comes off.
      const nods = tops(range(from - 0.7, from, 0.02), (t) => s.tilt((t + 5) % 5));
      expect(nods).toHaveLength(2);
      const between = range(nods[0] as number, nods[1] as number, 0.02);
      expect(spread(between.map((t) => s.tilt((t + 5) % 5)))).toBeGreaterThan(3);
      expect(from).toBeLessThan(high);
      for (const t of range(from, high, 0.04))
        expect(distanceTo(s.line(CHIN, t), at(t))).toBeLessThan(4);
      // It never hangs in the air.
      const steps = range(high + 0.02, to - 0.06, 0.04).map((t) => distance(at(t), at(t + 0.04)));
      expect(Math.min(...steps)).toBeGreaterThan(2);
      const drop = range(high + 0.1, to - 0.04, 0.04).map((t) => at(t + 0.04)[1] - at(t)[1]);
      expect(Math.min(...drop)).toBeGreaterThan(2);
      // Where it ends lies a scale of the same shape, so that nothing changes when it is hidden.
      const heap = s.pose.strokes(HEAP, to).flat();
      for (const p of s.line(SCALE, to)) expect(distanceTo(heap, p)).toBeLessThan(2);
      expect(s.box(SCALE, to).bottom).toBeGreaterThan(s.ground.top - 1.5);
    }
  });

  it("FR-006, FR-007: after each bite the paws turn the cone by whole scales, and it stays the same cone", () => {
    const s = scene("strip-cone");
    const offset = (t: number) => quantity(s.pose.value(ROWS, "stroke-dashoffset", t) ?? "").n;
    const dashes = (s.pose.value(ROWS, "stroke-dasharray", 0) ?? "").split(" ");
    const repeat = dashes.reduce((sum, dash) => sum + quantity(dash).n, 0);
    const still = runs(moments(5, 0.02), offset).filter((run) => run.to - run.from > 0.3);
    expect(still).toHaveLength(4);
    for (const [i, { from, is }] of still.slice(1).entries()) {
      const { to: start, is: before } = still[i] as (typeof still)[number];
      expect((is - before) / repeat).toBeCloseTo(Math.round((is - before) / repeat), 6);
      expect(is).toBeGreaterThan(before);
      // While it turns the mouth is off it, and both paws move.
      expect(s.tilt(start)).toBeLessThan(-5);
      expect(s.tilt((start + from) / 2)).toBeLessThan(-5);
      for (const paw of [s.paw("near"), s.paw("far")])
        expect(distance(paw(start), paw(from))).toBeGreaterThan(2);
    }
    // In the pause it only chews: the head nods twice, the paws hold still.
    const { from, to } = still.at(-1) as (typeof still)[number];
    expect(to).toBeGreaterThan(4.9);
    const chews = tops(range(from, to, 0.02), s.tilt);
    expect(chews).toHaveLength(2);
    for (const t of chews) expect(s.tilt(t) - s.tilt(t - 0.2)).toBeGreaterThan(2);
    for (const paw of [s.paw("near"), s.paw("far")])
      for (const t of range(chews[0] as number, (chews[1] as number) + 0.1, 0.05))
        expect(distance(paw(t), paw(chews[0] as number))).toBeLessThan(1);
    for (const part of [CONE, CORE]) {
      const size = (line: Point[]) => distance(line[0] as Point, farthest(line, line[0] as Point));
      const first = s.line(part, "rest");
      for (const t of moments(5)) {
        expect(size(s.line(part, t))).toBeCloseTo(size(first), 6);
        expect(distance(middleOf(s.line(part, t)), middleOf(first))).toBeLessThan(3);
        expect(s.pose.opacity(part, t)).toBe(1);
      }
    }
  });

  it("FR-008: it digs with the forepaws in turn, four strokes each; soil heaps up and flies back", () => {
    const s = scene("bury");
    const dig = moments(5, 0.025).filter((t) => t <= 2);
    const back = tops(dig, (t) => -s.paw("near")(t)[0]);
    expect(back).toHaveLength(4);
    for (const t of back) {
      // One paw is forward, on the way back, when the other one is behind.
      expect(s.paw("far")(t)[0] - s.paw("near")(t)[0]).toBeGreaterThan(12);
      expect(s.paw("near")(t + 0.25)[0] - s.paw("far")(t + 0.25)[0]).toBeGreaterThan(10);
      // Low as it scrapes, lifted on the way forward.
      expect(s.paw("near")(t - 0.12)[1] - s.paw("near")(t + 0.12)[1]).toBeGreaterThan(4);
    }
    // Head and tail give with it, and the soil heaps up.
    expect(spread(dig.map((t) => s.box(NOSE, t).y))).toBeGreaterThan(1.5);
    expect(spread(dig.map((t) => s.box(TAIL[2], t).x))).toBeGreaterThan(1);
    expect(s.box(MOUND, 2).height).toBeGreaterThan(2 * s.box(MOUND, 0).height);
    const flights = runs(moments(5, 0.01), (t) => s.seen(GRAINS, t)).filter((run) => run.is);
    expect(flights).toHaveLength(4);
    for (const [i, { from, to }] of flights.entries()) {
      const grains = (t: number) => s.pose.strokes(GRAINS, t).flat();
      expect(Math.abs(from - (back[i] as number))).toBeLessThan(0.04);
      expect(distanceTo(grains(from), s.paw("near")(from))).toBeLessThan(4);
      expect(boxOf(grains(to)).right).toBeLessThan(s.trunk(to).left);
      expect(boxOf(grains(to)).bottom).toBeLessThan(s.ground.bottom);
    }
  });

  it("FR-008: three thrusts of the snout push the nut into the soil, and it takes it up at the end", () => {
    const s = scene("bury");
    const times = moments(5, 0.01);
    // Each time the snout is lowest and in the soil.
    const thrusts = tops(times, (t) => s.box(NOSE, t).y).filter((t) =>
      isInside(middleOf(s.line(NOSE, t)), s.line(MOUND, t)),
    );
    expect(thrusts).toHaveLength(4);
    const [first, , third, last] = thrusts as [number, number, number, number];
    expect(last - third).toBeGreaterThan(1.5);
    const nut = runs(times, (t) => s.seen(NUT, t));
    expect(nut.map((run) => run.is)).toEqual([true, false, true]);
    const [held, gone] = nut as [(typeof nut)[number], (typeof nut)[number]];
    expect(held.to).toBeLessThan(first);
    expect(gone.to).toBeGreaterThan(last);
    // It comes and goes unseen, behind the soil and the muzzle.
    for (const part of [MOUND, SKULL]) expect(s.over(part, NUT)).toBe(true);
    for (const t of [held.to, gone.to + 0.01])
      for (const p of s.line(NUT, t)) {
        const covers = [MOUND, SKULL, CHIN].map((part) => s.line(part, t));
        const soil = p[1] > s.ground.top && p[1] < s.ground.bottom + 0.2;
        expect(soil || covers.some((c) => isInside(p, c) || distanceTo(c, p) < 1)).toBe(true);
      }
    for (const t of ["rest", 0, 1, 4.95] as const) {
      expect(distanceTo(s.line(CHIN, t), middleOf(s.line(NUT, t)))).toBeLessThan(4);
      expect(s.line(NUT, t).filter((p) => !isInside(p, s.line(SKULL, t))).length).toBeGreaterThan(
        16,
      );
    }
    // While it digs, the nut hangs clear of the heap, also when the head gives with a stroke.
    for (const t of ["rest" as const, ...range(0, 2, 0.025)])
      expect(s.box(NUT, t).bottom).toBeLessThan(s.box(MOUND, t).top);
  });

  it("FR-008: then it pushes soil over the place, one paw after the other, and presses with both", () => {
    const s = scene("bury");
    const height = (t: number) => s.box(MOUND, t).height;
    const [near, far] = [s.paw("near"), s.paw("far")];
    const reach = tops(range(3, 4.2, 0.025), (t) => near(t)[0]);
    expect(reach).toHaveLength(2);
    for (const t of reach) {
      expect(near(t)[0] - far(t)[0]).toBeGreaterThan(6);
      expect(far(t - 0.25)[0] - near(t - 0.25)[0]).toBeGreaterThan(6);
      expect(distanceTo(s.line(MOUND, t), near(t))).toBeLessThan(2);
      expect(distanceTo(s.line(MOUND, t - 0.25), far(t - 0.25))).toBeLessThan(3);
    }
    // The way forward is low, along the slope, and the way back is through the air.
    const [out] = reach as [number];
    expect(near(out - 0.12)[1] - near(out + 0.12)[1]).toBeGreaterThan(5);
    expect(far(out + 0.12)[1] - far(out - 0.12)[1]).toBeGreaterThan(3);
    expect(height(4)).toBeGreaterThan(1.3 * height(3.1));
    // Down, up and down again, both together, and the soil is flat again.
    for (const paw of [near, far]) {
      expect(paw(4.25)[1] - paw(4.4)[1]).toBeGreaterThan(4);
      expect(paw(4.55)[1] - paw(4.4)[1]).toBeGreaterThan(4);
      expect(distanceTo(s.line(MOUND, 4.55), paw(4.55))).toBeLessThan(2);
    }
    expect(height(4.55)).toBeLessThan(0.6 * height(4));
  });

  it("FR-009: no paw goes below the ground, and the paws stay put during the thrusts", () => {
    const s = scene("bury");
    for (const side of ["near", "far"] as const) {
      for (const t of ["rest" as const, ...moments(5, 0.02)])
        expect(boxOf(s.hand(side, t)).bottom).toBeLessThan(s.ground.bottom);
      const paw = s.paw(side);
      for (const t of range(2.2, 3, 0.05)) expect(distance(paw(t), paw(2.2))).toBeLessThan(1);
      expect(boxOf(s.hand(side, 2.5)).bottom).toBeGreaterThan(s.ground.top - 2);
    }
  });

  it("FR-010, FR-011: the coats are fox red, brown and nearly black, never gray or striped, and hold on a dark page", () => {
    const of = (morph: RedSquirrelMorph) => {
      const paint = painter(setup({ morph }).frame);
      return [paint(TRUNK, SKULL), paint(...TAIL), paint(...TUFTS), paint(CONE)] as const;
    };
    for (const morph of MORPHS) {
      const [coat, tail, tuft, cone] = of(morph);
      const [r, g, b] = channels(coat);
      expect(r).toBeGreaterThan(g);
      expect(g).toBeGreaterThan(b);
      expect(channelSum(coat)).toBeGreaterThan(channelSum(tail));
      for (const color of [tuft, cone]) expect(contrast(color, coat)).toBeGreaterThan(1.3);
      for (const color of [coat, tail, tuft])
        expect(contrast(color, DARK_PAGE)).toBeGreaterThan(1.9);
    }
    const [red, brown, black] = MORPHS.map((morph) => of(morph)[0]) as [string, string, string];
    expect(chroma(red)).toBeGreaterThan(130);
    expect(chroma(brown)).toBeLessThan(chroma(red) / 1.5);
    expect(chroma(brown)).toBeGreaterThan(50);
    expect(chroma(black)).toBeLessThan(25);
    expect(channelSum(red) - channelSum(brown)).toBeGreaterThan(50);
    expect(channelSum(brown) - channelSum(black)).toBeGreaterThan(40);
    expect(contrast(black, "#ffffff")).toBeGreaterThan(7);
    // No stripes: nothing is painted over the trunk but the belly, the cone, the head and the near arm.
    const pose = poseOf(setup().frame);
    const over = [BELLY, ".rs-sq-c", ".rs-sq-n", SIDES.near].map((part) => pose.all(part)[0]);
    expect(pose.all(`${TRUNK} ~ *`)).toEqual(over);
  });

  it("FR-012: gaps in mono part what overlaps, and the edge of the white belly is ink", () => {
    const paper = "#fedcba";
    const [paw, hand] = [".rs-sq-hm", "path:not(.rs-sq-hm)"].map(
      (part) => `${SIDES.near} .rs-sq-e > ${part}`,
    ) as [string, string];
    // A line, the edge it runs along, and what it is painted over in each behavior.
    const back = [".rs-sq-k > .rs-sq-hm", TRUNK, TAIL] as const;
    const muzzle = ".rs-sq-n > .rs-sq-hm";
    const lines = {
      "strip-cone": [back, [paw, hand, [CONE]], [muzzle, SKULL, [CORE, CONE]]],
      bury: [back, [muzzle, SKULL, [NUT]], [".rs-sq-so > .rs-sq-hm", MOUND, [NOSE, hand]]],
    } as const;
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const pose = poseOf(setup({ behavior, variant: "mono", secondaryColor: paper }).frame);
      const runsAlong = (part: string, edge: string) => {
        expect(paintOf(pose, part, "stroke")).toBe(paper);
        expect(strokeWidth(pose, part, "rest")).toBeGreaterThan(1.2);
        for (const p of s.line(part, "rest"))
          expect(distanceTo(s.line(edge, "rest"), p)).toBeLessThan(2.5);
      };
      for (const [part, edge, below] of lines[behavior]) {
        runsAlong(part, edge);
        expect(s.over(edge, part)).toBe(true);
        for (const other of below) expect(s.over(part, other)).toBe(true);
      }
      runsAlong(".rs-sq-h > .rs-sq-ln", THIGH);
      expect(s.over(".rs-sq-h > .rs-sq-ln", THIGH)).toBe(true);
      expect(pose.value(BELLY, "stroke", "rest")).toBe(pose.value(NOSE, "fill", "rest"));
      expect(strokeWidth(pose, BELLY, "rest")).toBeGreaterThan(0.5);
      if (behavior === "strip-cone") expect(paintOf(pose, SCALE, "stroke", 0.7)).toBe(paper);
      else {
        // All along the edge of the muzzle that lies on the nut, so that the nut is a ball of its own.
        const edge = s.line(SKULL, "rest").filter((p) => isInside(p, s.line(NUT, "rest")));
        expect(edge.length).toBeGreaterThan(5);
        for (const p of edge) expect(distanceTo(s.line(muzzle, "rest"), p)).toBeLessThan(1);
      }
    }
  });

  it("without motion it holds the pose at the start of the cycle: at the cone, or digging with the nut", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const [held, other] = behavior === "bury" ? [NUT, CONE] : [CONE, NUT];
      expect(s.seen(held, "rest")).toBe(true);
      for (const part of [other, SCALE, GRAINS]) expect(s.seen(part, "rest")).toBe(false);
      for (const part of [SKULL, held, `${SIDES.near} ${HAND}`, `${SIDES.far} ${HAND}`])
        expect(distance(middleOf(s.line(part, "rest")), middleOf(s.line(part, 0)))).toBeLessThan(
          1.5,
        );
      expect(s.seen(MOUND, "rest")).toBe(behavior === "bury");
    }
  });
});
