import { describe, expect, it } from "vitest";
import { GOLDFISH_INFO, type GoldfishMorph, GoldfishSpinner } from "../../src/fishes/goldfish";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, channelSum, contrast, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  apply,
  boxOf,
  distance,
  expectPlanted,
  isInside,
  isOver,
  minBy,
  moments,
  outline,
  painter,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(GoldfishSpinner);
const CYCLES = { sift: 5, "surface-feed": 4 } as const;
type Behavior = keyof typeof CYCLES;
const BEHAVIORS = Object.keys(CYCLES) as Behavior[];
const scene = (behavior: Behavior, props = {}) => poseOf(setup({ behavior, ...props }).frame);

const [FISH, TRUNK, TAIL] = [".rs-go-fish", ".rs-go-body path", ".rs-go-tail .rs-go-fin"];
const [MOUTH, LIP, FLOOR] = [".rs-go-mouth", ".rs-go-lip", ".rs-go-floor > .rs-go-stone"];
const THROAT = ".rs-go-belly .rs-go-throat";
const GROUPS = [".rs-go-ga", ".rs-go-gb", ".rs-go-gc"];
/** Whether any grain of a group is seen. */
const inSight = (pose: Pose, group: string, time: Time) =>
  pose.seen(`${group} path`, "stroke", time);
/** How far the nose points down, in degrees; up is less than 0. */
const tilt = (pose: Pose, time: Time) => turnOf(pose.matrix(TRUNK, time));
/** How far the lips are drawn back from where they are farthest out. */
const drawnBack = (pose: Pose, time: Time) => -pose.own(".rs-go-snout", time)[4];
/** The outline of a part as it lies on the level fish. */
const onFish = (pose: Pose, part: Element | string, time: Time = "rest") => {
  const [shape, ...more] = typeof part === "string" ? pose.all(part) : [part];
  expect(more).toEqual([]);
  return strokesOf(shape)
    .flat()
    .map((at) => apply(pose.matrix(shape as Element, time, FISH), at));
};
/** The outlines of the two lobes of the tail, the lower one first. */
const lobes = (pose: Pose, time: Time) =>
  pose.all(`${TAIL} path:first-child`).map((lobe) => onFish(pose, lobe, time));
/** How far to the right the eye sits on the level fish. */
const eyeAt = (pose: Pose) => Number(pose.all(".rs-go-iris")[0]?.getAttribute("cx"));
/** How far a point is from the nearest one of an outline. */
const away = (from: Point, outlined: Point[]) =>
  Math.min(...outlined.map((to) => distance(from, to)));
/** How far the points of a part stand out of the trunk, those inside it left out. */
const standingOut = (points: Point[], trunk: Point[]) =>
  points.filter((at) => !isInside(at, trunk)).map((at) => away(at, trunk));
/** The stretches of time in which something is so. */
const stretches = (times: number[], so: (time: number) => boolean) =>
  runs(times, so).filter(({ is }) => is);
const expectBetween = (value: number, from: number, to: number) => {
  expect(value).toBeGreaterThan(from);
  expect(value).toBeLessThan(to);
};
/** How far apart two boxes are on the axis on which they are farther apart; less than 0 where they overlap. */
const gap = (a: Box, b: Box) =>
  Math.max(a.left - b.right, b.left - a.right, a.top - b.bottom, b.top - a.bottom);

describe("Goldfish", () => {
  describeSpinnerContract(GoldfishSpinner, GOLDFISH_INFO, {
    spec: "113-goldfish",
    scientificName: "Carassius auratus",
    behaviors: CYCLES,
    morphs: ["orange", "red-and-white", "calico", "wild"],
    primary: "body",
    secondary: "belly",
    paper: ["ray", "mouth", "iris", "glint"],
    paperOf: {
      "red-and-white": ["ray", "mouth", "iris", "glint", "mark"],
      calico: ["ray", "mouth", "iris", "glint", "speck"],
    },
    leavesFrame: ".rs-go-floor,.rs-go-pond", // the gravel and the water run on
    // They have moved on by one length of their pattern, and the next flake is where the eaten one was
    jumps: ".rs-go-floor,.rs-go-pond,.rs-go-f1",
  });

  it("FR-001: it faces right, and covers more than half of the width", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      for (const time of [...moments(CYCLES[behavior], 0.25), "rest" as const]) {
        const [tail, mouth] = [pose.box(TAIL, time), pose.box(MOUTH, time)];
        expectBetween(pose.box(TRUNK, time).x, tail.x, mouth.x);
        expect(mouth.right - tail.left, `width at ${time}`).toBeGreaterThan(50);
        expect(Math.abs(tilt(pose, time))).toBeLessThan(60);
      }
    }
  });

  it("FR-002: a deep body, one dorsal fin from the middle of the back, a forked tail, the other fins low", () => {
    const pose = scene("sift");
    const back = onFish(pose, TRUNK);
    const trunk = boxOf(back);
    expectBetween(trunk.width / trunk.height, 1.9, 2.3);
    // Where a fin leaves the trunk in front, as a share of the way from the snout to the tail
    for (const [fin, from, to] of [
      ["dorsal", 0.42, 0.55],
      ["pelvic", 0.42, 0.55],
      ["anal", 0.7, 0.8],
    ] as const) {
      const free = boxOf(onFish(pose, `.rs-go-${fin}`).filter((at) => !isInside(at, back)));
      expectBetween((trunk.right - free.right) / trunk.width, from, to);
      if (fin !== "dorsal") expect(free.bottom).toBeGreaterThan(trunk.bottom + 3);
      else {
        expect(free.width / trunk.width).toBeGreaterThan(0.38);
        expect(free.top).toBeLessThan(trunk.top - 8);
        // Highest in front
        const top = minBy(onFish(pose, ".rs-go-dorsal"), (at) => at[1]);
        expect(top[0]).toBeGreaterThan(free.x + 3);
      }
    }
    // The pectoral fin starts low on the body, just behind the gill cover
    const pectoral = onFish(pose, ".rs-go-pec");
    const [x, y] = pectoral[0] as Point;
    const gill = minBy(onFish(pose, ".rs-go-lid"), (at) => Math.abs(at[1] - y));
    expectBetween(x, gill[0] - 4, gill[0]);
    expect(boxOf(pectoral).top).toBeGreaterThan(trunk.y);
    expect(boxOf(pectoral).width).toBeGreaterThan(trunk.width / 5);
    for (const part of ["dorsal", "anal", "pelvic", "pec", "belly .rs-go-throat"])
      expect(pose.seen(`.rs-go-${part}`, "fill", "rest"), part).toBe(true);
    const tail = lobes(pose, "rest");
    expect(tail).toHaveLength(2);
    const [low, up] = tail.map(boxOf) as [Box, Box];
    expect(up.top).toBeLessThan(trunk.top);
    expect(low.bottom).toBeGreaterThan(trunk.bottom);
    // The fork: at the middle the tail ends well in front of the two tips
    const middle = tail.flat().filter((at) => Math.abs(at[1] - (up.top + low.bottom) / 2) < 1);
    const end = Math.min(...middle.map((at) => at[0]));
    for (const { left } of [low, up]) expect(left).toBeLessThan(end - 7);
  });

  it("FR-003: a large round eye with a light ring, a gill cover behind it, and small pale lips", () => {
    const pose = scene("sift");
    const paint = painter(setup().frame);
    const trunk = boxOf(onFish(pose, TRUNK));
    const [eye, pupil] = [pose.box(".rs-go-iris", 1), pose.box(".rs-go-pupil", 1)];
    expect(eye.width).toBeCloseTo(eye.height, 1);
    expect(eye.width / trunk.width).toBeGreaterThan(0.13);
    expect(isInside([eye.x, eye.y], outline(pose, TRUNK, 1), eye.width / 2)).toBe(true);
    expect(contrast(paint(".rs-go-iris"), paint(".rs-go-pupil"))).toBeGreaterThan(8);
    // The ring goes all the way round the pupil
    for (const ring of [pupil.left - eye.left, eye.right - pupil.right])
      expect(ring).toBeGreaterThan(0.7);
    for (const ring of [pupil.top - eye.top, eye.bottom - pupil.bottom])
      expect(ring).toBeGreaterThan(0.7);
    const gill = boxOf(onFish(pose, ".rs-go-lid"));
    expect(gill.height).toBeGreaterThan(trunk.height / 2);
    expect(eyeAt(pose)).toBeGreaterThan(gill.right);
    expect(channelSum(paint(LIP))).toBeGreaterThan(channelSum(paint(".rs-go-body")) + 150);
    expect(boxOf(onFish(pose, LIP)).height).toBeLessThan(trunk.height / 2.5);
    // The lips are out to suck and to spit, or for the bite, and only for a moment
    for (const [behavior, times] of [
      ["sift", 2],
      ["surface-feed", 1],
    ] as const) {
      const fish = scene(behavior);
      const out = stretches(moments(CYCLES[behavior], 0.02), (t) => drawnBack(fish, t) < 1);
      expect(out).toHaveLength(times);
      for (const { from, to } of out) expect(to - from).toBeLessThan(0.8);
    }
  });

  it("FR-011: no barbels, no second fin or tail, and no bars", () => {
    const pose = scene("sift");
    const trunk = outline(pose, TRUNK, 1);
    const shapes = pose.all(`${FISH} path, ${FISH} circle, ${FISH} ellipse`);
    const namesOf = (parts: Element[]) =>
      parts.map((part) => part.getAttribute("class")?.split("rs-go-").at(-1));
    // What stands out of the trunk but for the tail and the throat: one of each fin, the rays of one, and the lips
    const out = shapes
      .filter((part) => !part.matches(".rs-go-tail *, .rs-go-throat"))
      .filter((part) => Math.max(0, ...standingOut(pose.strokes(part, 1).flat(), trunk)) > 1.5);
    expect(namesOf(out)).toEqual(["anal", "dorsal", "back", "lip", "mouth", "pelvic", "pec"]);
    expect(pose.box(".rs-go-web", "rest")).toEqual(pose.box(TAIL, "rest"));
    // What is painted on the trunk behind the head
    const [snout, end] = [MOUTH, TAIL].map((part) => pose.box(part, 1)) as [Box, Box];
    const behind = (at: Point) =>
      distance(at, [snout.x, snout.y]) > distance([end.x, end.y], [snout.x, snout.y]) / 4;
    const onFlank = shapes
      .filter((part) => isOver(part, pose.all(TRUNK)[0] as Element) && !part.matches(THROAT))
      .filter((part) =>
        pose
          .strokes(part, 1)
          .flat()
          .some((at) => isInside(at, trunk) && behind(at)),
      );
    expect(namesOf(onFlank)).toEqual(["belly", "scale", "mark", "speck", "lid", "pelvic", "pec"]);
  });

  it("FR-004: sift: head down it pushes its lips into the gravel and sucks the grains in", () => {
    const pose = scene("sift");
    const ground = pose.box(FLOOR, 0).top;
    for (const time of range(0.6, 1.1, 0.1)) {
      expect(tilt(pose, time)).toBeGreaterThan(43);
      expect(drawnBack(pose, time)).toBeCloseTo(0, 1);
      expect(Math.abs(pose.box(LIP, time).bottom - ground)).toBeLessThan(2.5);
    }
    for (const group of GROUPS) {
      expect(inSight(pose, group, 0)).toBe(true);
      expect(Math.abs(pose.box(group, 0).bottom - ground)).toBeLessThan(2.5);
      const last = moments(2, 0.01)
        .filter((time) => inSight(pose, group, time))
        .at(-1) as number;
      expect(last).toBeGreaterThan(0.8);
      expect(gap(pose.box(group, last), pose.box(LIP, last))).toBeLessThan(0);
      expect(pose.box(group, last).width).toBeLessThan(pose.box(group, 0).width / 2);
    }
  });

  it("FR-005: sift: level above the ground it works the mouthful, mouth shut, throat and gill cover moving", () => {
    const pose = scene("sift");
    const body = onFish(pose, TRUNK);
    const swell = (time: number) => Math.max(0, ...standingOut(onFish(pose, THROAT, time), body));
    const open = (time: number) => boxOf(onFish(pose, ".rs-go-lid", time)).width;
    for (const time of range(1.75, 2.9, 0.05)) {
      expect(tilt(pose, time)).toBeLessThan(20);
      expect(drawnBack(pose, time)).toBeGreaterThan(3);
      expect(pose.box(MOUTH, time).bottom).toBeLessThan(pose.box(MOUTH, 1).top - 15);
      for (const group of GROUPS) expect(inSight(pose, group, time)).toBe(false);
    }
    const chewing = range(1.2, 3.1, 0.02);
    expect(stretches(chewing, (time) => swell(time) > 2.5).length).toBeGreaterThanOrEqual(3);
    expect(stretches(chewing, (time) => open(time) > open(0) + 2).length).toBeGreaterThanOrEqual(3);
    // It swells out of the outline: at both ends it stays in the trunk
    for (const time of range(1.2, 3.1, 0.1)) {
      const bag = onFish(pose, THROAT, time);
      for (const end of [bag[0], bag.at(-2)] as Point[])
        expect(isInside(end, body) || away(end, body) < 0.6).toBe(true);
    }
  });

  it("FR-006: sift: the gravel leaves the open mouth as a cloud and sinks, and the fish swims on", () => {
    const pose = scene("sift");
    const cloud = (time: Time) =>
      boxOf(GROUPS.flatMap((group) => pose.strokes(group, time).flat()));
    const starts = GROUPS.map((group) => {
      const first = moments(5, 0.01).find((t) => t > 2 && inSight(pose, group, t)) as number;
      expect(drawnBack(pose, first)).toBeCloseTo(0, 1);
      const [grains, mouth] = [pose.box(group, first), pose.box(MOUTH, first)];
      expect(gap(grains, pose.box(LIP, first))).toBeLessThan(1);
      expect(Math.abs(grains.y - mouth.y)).toBeLessThan(2);
      return first;
    });
    expect(spread(starts)).toBeGreaterThan(0.05);
    // It begins at the lips, and is about as high as the head at the eye
    const [wide, lips] = [cloud(3.4), pose.box(LIP, 3.4)];
    expectBetween(wide.left, lips.right, lips.right + 4);
    const head = spread(
      onFish(pose, TRUNK)
        .filter(([x]) => Math.abs(x - eyeAt(pose)) < 2)
        .map(([, y]) => y),
    );
    const high = wide.height + strokeWidth(pose, ".rs-go-big", 3.4);
    expectBetween(high, head * 0.75, head * 1.25);
    const heights = range(3.5, 4, 0.05).map((time) => cloud(time).y);
    for (const [i, y] of heights.slice(1).entries())
      expect(y).toBeGreaterThan(heights[i] as number);
    // The larger grains are down first
    expect(strokeWidth(pose, ".rs-go-big", 3.8)).toBeGreaterThan(
      strokeWidth(pose, ".rs-go-gb path", 3.8) + 0.5,
    );
    for (const group of GROUPS.slice(1))
      expect(pose.box(GROUPS[0] as string, 3.8).y).toBeGreaterThan(pose.box(group, 3.8).y + 4);
    expect(cloud(4.1).bottom).toBeCloseTo(cloud(0).bottom, 0);
    expect(cloud(4.1).height).toBeLessThan(7);
    // The heap lies on the gravel and goes back with it
    for (const group of GROUPS)
      expectPlanted(
        (time) => pose.point(group, [0, 0], time),
        (time) => pose.point(FLOOR, [0, 0], time)[0],
        { from: 4.1, to: 4.99, slack: 0.1 },
      );
    expect(pose.point(FLOOR, [0, 0], 4.99)[0]).toBeLessThan(pose.point(FLOOR, [0, 0], 4)[0] - 15);
  });

  it("FR-007: surface-feed: it rises nose up to a flake on the water, takes it, and sinks back level", () => {
    const pose = scene("surface-feed");
    const [flake, WATER] = [".rs-go-f1", ".rs-go-water"];
    const last = moments(4, 0.01)
      .filter((t) => t < 3.9 && pose.seen(flake, "fill", t))
      .at(-1) as number;
    for (const time of range(0, 1.5, 0.1))
      expect(Math.abs(pose.box(flake, time).y - pose.box(WATER, time).y)).toBeLessThan(1);
    expect(tilt(pose, 0)).toBeGreaterThan(-25);
    expect(tilt(pose, last)).toBeLessThan(-42);
    expect(drawnBack(pose, last)).toBeLessThan(1);
    // The flake ends in the opening of the mouth, and small openings follow
    const [eaten, mouth] = [pose.box(flake, last), pose.box(MOUTH, last)];
    expect(distance([eaten.x, eaten.y], [mouth.x, mouth.y])).toBeLessThan(1.5);
    const chews = stretches(range(1.9, 3.5, 0.02), (time) => drawnBack(pose, time) < 2.5);
    expect(chews.length).toBeGreaterThanOrEqual(3);
    for (const time of range(2.7, 3.3, 0.1)) {
      expect(Math.abs(tilt(pose, time))).toBeLessThan(15);
      expect(pose.box(LIP, time).top).toBeGreaterThan(pose.box(WATER, time).bottom + 15);
    }
    // At the surface only for the bite: it does not gasp there
    const near = moments(4, 0.05).filter(
      (time) => pose.box(LIP, time).top < pose.box(WATER, time).bottom + 3,
    );
    expect(spread(near)).toBeLessThan(0.8);
    const others = pose.all(".rs-go-food").filter((part) => !part.matches(flake));
    for (const time of moments(4, 0.25)) {
      const starts = others.flatMap((part) =>
        pose.strokes(part, time).map(([first]) => first?.[0]),
      );
      expect(Math.min(...(starts as number[]))).toBeLessThan(98);
    }
  });

  it("FR-008: the tail sweeps to the side once a second, and every fin stays at its root", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      const times = moments(1, 0.05);
      expect(pose.motion(".rs-go-tail")?.seconds).toBe(1);
      expect(spread(times.map((time) => boxOf(lobes(pose, time).flat()).width))).toBeGreaterThan(4);
      expect(spread(times.map((time) => turnOf(pose.own(".rs-go-pec", time))))).toBeGreaterThan(30);
      const trunk = onFish(pose, TRUNK);
      const pectoral = strokesOf(pose.all(".rs-go-pec")[0])[0]?.[0] as Point;
      for (const time of [...moments(CYCLES[behavior], 0.05), "rest" as const]) {
        for (const [root] of lobes(pose, time))
          expect(isInside(root as Point, trunk), `tail at ${time}`).toBe(true);
        const root = apply(pose.matrix(".rs-go-pec", time, FISH), pectoral);
        expect(distance(root, pectoral)).toBeLessThan(0.3);
      }
    }
  });

  it("FR-009: orange with a golden belly; red and white; blue-gray with orange and black; olive bronze", () => {
    const look = (morph: GoldfishMorph, props = {}) => painter(setup({ morph, ...props }).frame);
    const [body, belly] = [".rs-go-body", ".rs-go-belly"];
    const paler = (paint: ReturnType<typeof look>, part: string) =>
      channelSum(paint(part)) - channelSum(paint(body));
    const orange = look("orange");
    for (const part of [body, belly, ".rs-go-fin"]) {
      const [r, g, b] = channels(orange(part));
      expect(r - g, part).toBeGreaterThan(part === body ? 100 : 50);
      expect(g - b, part).toBeGreaterThan(50);
    }
    expect(paler(orange, belly)).toBeGreaterThan(60);
    const pied = look("red-and-white");
    const [red, ...others] = channels(pied(body));
    expect(red - Math.max(...others)).toBeGreaterThan(150);
    expect(channelSum(pied(".rs-go-fin"))).toBeGreaterThan(600);
    expect(spread(channels(pied(".rs-go-iris")))).toBeLessThan(20);
    // One white from the flank to the belly, also in another color
    expect(channelSum(pied(`path${belly}`, ".rs-go-mark"))).toBeGreaterThan(700);
    const blue = "#7ec8ff";
    expect(look("red-and-white", { secondaryColor: blue })(belly, ".rs-go-mark")).toBe(blue);
    const calico = look("calico");
    const [warm, , cold] = channels(calico(body));
    expectBetween(cold - warm, 40, 80);
    const [cr, cg, cb] = channels(calico(".rs-go-mark"));
    expect(cr - cb).toBeGreaterThan(150);
    expect(cg).toBeLessThan(160);
    const black = calico(".rs-go-speck", ".rs-go-back", ".rs-go-fin .rs-go-ray");
    expect(channelSum(black)).toBeLessThan(150);
    const wild = look("wild");
    const [wr, wg, wb] = channels(wild(body));
    expect(Math.abs(wr - wg)).toBeLessThan(25);
    expect(wg - wb).toBeGreaterThan(60);
    expect(channelSum(wild(body))).toBeLessThan(channelSum(orange(body)));
    expect(paler(wild, belly)).toBeGreaterThan(60);
  });

  it("FR-009: patches and specks lie on the body, only in the morphs that have them", () => {
    for (const [morph, marks, specks] of [
      ["orange", false, false],
      ["red-and-white", true, false],
      ["calico", true, true],
      ["wild", false, false],
    ] as const) {
      const pose = scene("sift", { morph });
      expect(pose.seen(".rs-go-mark", "fill", "rest"), morph).toBe(marks);
      expect(pose.seen(".rs-go-mark", "stroke", "rest"), morph).toBe(false);
      expect(pose.seen(".rs-go-speck", "stroke", "rest"), morph).toBe(specks);
      // Scales only where no patch would cut them
      const paint = painter(setup({ morph }).frame);
      expect(contrast(paint(".rs-go-scale"), paint(".rs-go-body")) > 1.2, morph).toBe(!marks);
      if (specks) expect(strokeWidth(pose, ".rs-go-speck", "rest")).toBeGreaterThan(2);
      const trunk = onFish(pose, TRUNK);
      const [dots, patch] = [onFish(pose, ".rs-go-speck"), onFish(pose, ".rs-go-mark")];
      expect(dots.length).toBeGreaterThan(11);
      for (const point of [...dots, ...patch]) expect(isInside(point, trunk)).toBe(true);
      // More of the patch lies on the flank than on the back above it
      const { x, y, left, right } = boxOf(trunk);
      const share = (height: number) =>
        range(left, right).filter((at) => isInside([at, height], patch)).length;
      expect(isInside([x - 8, y], patch)).toBe(true);
      expect(share(y + 5)).toBeGreaterThan(2 * share(y - 7));
    }
  });

  it("FR-010: in mono paper lines part the fins and the gill cover, and ink stays around the patch", () => {
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior, MONO);
      for (const line of [".rs-go-pec", ".rs-go-pelvic", ".rs-go-lid"]) {
        expect(pose.inherited(line, "stroke", "rest")).toBe(paper);
        expect(strokeWidth(pose, line, "rest")).toBeGreaterThan(1);
      }
      const paint = painter(setup({ behavior, ...MONO }).frame);
      expect(paint(".rs-go-iris", ".rs-go-gill", MOUTH)).toBe(paper);
      expect(paint(".rs-go-body", ".rs-go-fin", ".rs-go-pupil", ".rs-go-scale", LIP)).toBe(ink);
    }
    const pied = scene("sift", { morph: "red-and-white", ...MONO });
    const [patch, trunk] = [onFish(pied, ".rs-go-mark"), onFish(pied, TRUNK)];
    expect(boxOf(patch).width).toBeGreaterThan(boxOf(trunk).width / 4);
    for (const at of patch) expect(isInside(at, trunk, 4)).toBe(true);
  });

  it("Edge Cases: at rest it spits out the cloud; or the flake lies before its open mouth, nose up", () => {
    const sift = scene("sift");
    expect(tilt(sift, "rest")).toBeCloseTo(20, 0);
    expect(drawnBack(sift, "rest")).toBeLessThan(1);
    const [lips, mouth] = [sift.box(LIP, "rest"), sift.box(MOUTH, "rest")];
    for (const group of GROUPS) {
      expect(inSight(sift, group, "rest")).toBe(true);
      const grains = sift.box(group, "rest");
      expect(grains.x).toBeGreaterThan(lips.right);
      expect(Math.abs(grains.y - mouth.y)).toBeLessThan(7);
      expect(grains.bottom).toBeLessThan(sift.box(FLOOR, "rest").top - 15);
    }
    const surface = scene("surface-feed");
    expect(drawnBack(surface, "rest")).toBeLessThan(1);
    expect(surface.seen(".rs-go-f1", "fill", "rest")).toBe(true);
    const [flake, open] = [surface.box(".rs-go-f1", "rest"), surface.box(MOUTH, "rest")];
    expect(gap(flake, open)).toBeLessThan(2);
    // The nose, 45 to 60 degrees up, points at the flake
    const nose = tilt(surface, "rest");
    expectBetween(nose, -60, -45);
    expect(Math.abs(slopeOf([open.x, open.y], [flake.x, flake.y]) - nose)).toBeLessThan(20);
  });
});
