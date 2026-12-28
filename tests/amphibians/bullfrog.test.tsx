import { describe, expect, it } from "vitest";
import { BULLFROG_INFO, BullfrogSpinner } from "../../src/amphibians/bullfrog";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  dashesOf,
  distance,
  distanceTo,
  expectPlanted,
  farthest,
  isInside,
  isOver,
  jointOf,
  jolt,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
} from "../pose";

const setup = spinnerSetup(BullfrogSpinner);
const CALL = poseOf(setup().frame);
const LEAP = poseOf(setup({ behavior: "leap" }).frame);
const CYCLE = 3.2;
const BOTH = [
  ["call", CALL, moments(6)],
  ["leap", LEAP, moments(CYCLE)],
] as const;

const TRUNK = ".rs-bu-t > .rs-bu-g";
const HEAD = "path.rs-bu-g:has(+ .rs-bu-lip)";
const LIP = ".rs-bu-lip";
const MOUTH = `${LIP} + .rs-bu-ln`;
const BAG = ".rs-bu-bag";
const EAR = ".rs-bu-ear";
/** The line of the water, with two dashes below it. */
const WATER = ".rs-bu-calm";
/** The bumps of the eyes: the far one is drawn first. */
const FAR_EYE = ".rs-bu-d > .rs-bu-o:first-of-type";
const NEAR_EYE = ".rs-bu-d > .rs-bu-o:not(:first-of-type)";
const iris = (eye: string) => `${eye} > .rs-bu-eye`;
const bump = (eye: string) => `${eye} > circle:first-child`;
/** The limbs of the near and of the far side. */
const SIDES = [".rs-bu-y > .rs-bu-k > ", ".rs-bu-far > .rs-bu-k > "];
const SHANK = `${SIDES[0]}.rs-bu-th > .rs-bu-s:last-child > .rs-bu-g`;

/** Hip, knee, ankle and the tip of the longest toe; shoulder, elbow, wrist and finger tip. */
const limb = (parts: string[], toes: string, t: Time) => {
  const joints = parts.map((part) => jointOf(LEAP, part, t));
  const tip = farthest(LEAP.strokes(toes, t).flat(), joints.at(-1)!);
  return [...joints, tip] as [Point, Point, Point, Point];
};
const leg = (side: string, t: Time) => {
  const [thigh, foot] = [`${side}.rs-bu-th`, `${side}.rs-bu-th .rs-bu-f`];
  return limb([thigh, `${thigh} > .rs-bu-s:has(.rs-bu-f)`, foot], `${foot} > .rs-bu-toe`, t);
};
const arm = (side: string, t: Time) => {
  const hand = `${side}.rs-bu-u .rs-bu-h`;
  return limb([`${side}.rs-bu-u`, `${side}.rs-bu-u > .rs-bu-e`, hand], hand, t);
};
/** When a foot or a hand is off the ground: its longest toe is higher than at the beginning. */
const airborne = (part: typeof leg, side: string) => {
  const height = (t: number) => part(side, t)[3][1];
  const found = runs(moments(CYCLE, 0.02), (t) => height(t) < height(0) - 1.2);
  expect(found.map(({ is }) => is)).toEqual([false, true, false]);
  return { from: found[1]!.from, to: found[2]!.from };
};
/** How far the bag hangs below the jaw line of the head. */
const swell = (t: Time, p = CALL) => p.box(BAG, t).bottom - p.box(HEAD, t).bottom;
/** Vent and snout: the hindmost point of the trunk and the foremost of the head as it sits. */
const body = (t: Time) =>
  [TRUNK, HEAD].map((part) => {
    const line = outline(LEAP, part, "rest");
    const end = minBy(line, ([x]) => (part === HEAD ? -x : x));
    return outline(LEAP, part, t)[line.indexOf(end)]!;
  }) as [Point, Point];
const GROUND = dashesOf(LEAP, ".rs-bu-gr");

const isGreen = ([red, green, blue]: number[]) => green! > red! + 20 && green! > blue! + 50;
const isYellow = ([red, green, blue]: number[]) => Math.min(red!, green!) > blue! + 100;
const isBrown = ([red, green, blue]: number[]) => red! > green! + 25 && green! > blue! + 25;
const isBlue = ([red, green, blue]: number[]) => blue! > green! + 25 && green! > red! + 25;

describe("American bullfrog", () => {
  describeSpinnerContract(BullfrogSpinner, BULLFROG_INFO, {
    spec: "119-bullfrog",
    scientificName: "Lithobates catesbeianus",
    behaviors: { call: 6, leap: 3.2 },
    morphs: ["normal", "brown", "blue", "albino"],
    primary: "body",
    secondary: "throat",
    paper: ["edge", "rim", "eye", "glint"],
    leavesFrame: ".rs-bu-b-leap .rs-bu-gr", // the ground runs on
    jumps: ".rs-bu-b-leap .rs-bu-gr", // by whole lengths of its dashes
  });

  it("FR-001: it faces right, both eyes stand out above the head, the far one behind the near one", () => {
    for (const [, p, times] of BOTH)
      for (const t of ["rest" as const, ...times]) {
        const [near, far] = [p.box(bump(NEAR_EYE), t), p.box(bump(FAR_EYE), t)];
        const head = p.box(HEAD, t);
        expect(head.x, `${t}`).toBeGreaterThan(p.box(TRUNK, t).x + 10);
        expect(far.x > near.x + 5 && far.width < near.width).toBe(true);
        if (p.own(NEAR_EYE, t)[5] > 2) continue; // sunk
        expect(Math.max(near.top, far.top)).toBeLessThan(head.top - 0.5);
      }
    const [near, far, head] = [NEAR_EYE, FAR_EYE, HEAD].map((part) => CALL.all(part)[0]!);
    expect(isOver(head!, far!) && isOver(near!, head!)).toBe(true);
  });

  it("FR-002: the eardrum is a disk behind the near eye, larger than it, with a lighter center and a fold round it", () => {
    const MIDDLE = `${EAR} + .rs-bu-g`;
    for (const [, p] of BOTH) {
      const [ear, eye, mid] = [EAR, iris(NEAR_EYE), MIDDLE].map((part) => p.box(part, 0));
      expect(ear!.width).toBeCloseTo(ear!.height, 1);
      const times = ear!.width / eye!.width;
      expect(times > 1.05 && times < 1.7 && ear!.right < eye!.left, `${times}`).toBe(true);
      expect(distance(middleOf(ear!), middleOf(mid!))).toBeLessThan(0.1);
      // From the eye over the disk and behind it, down toward the arm
      const fold = outline(p, ".rs-bu-fold", 0);
      expect(strokeWidth(p, ".rs-bu-fold", 0)).toBeGreaterThan(1);
      for (const at of fold) expect(distance(at, middleOf(ear!))).toBeGreaterThan(ear!.width / 2);
      expect(distanceTo(outline(p, bump(NEAR_EYE), 0), fold[0]!)).toBeLessThan(1);
      expect(boxOf(fold).top < ear!.top && boxOf(fold).left < ear!.left).toBe(true);
      expect(fold.at(-1)![1]).toBeGreaterThan(ear!.bottom);
    }
    for (const morph of BULLFROG_INFO.morphs.map(({ id }) => id)) {
      const sum = (part: string) => channelSum(painter(setup({ morph }).frame)(part));
      expect(sum(MIDDLE), morph).toBeGreaterThan(sum(EAR) + 20);
      expect(sum(".rs-bu-fold"), morph).toBeLessThan(sum(HEAD) - 60);
      // The mouth: a pale lower lip under the green one
      expect(sum(LIP), morph).toBeGreaterThan(sum(HEAD) + 60);
    }
  });

  it("FR-002: the back has a hump and dark blotches, the shank dark bars", () => {
    const back = outline(CALL, TRUNK, 0);
    const hump = minBy(back, ([, y]) => y);
    // In front of the hip, well behind the head; from there the back falls toward the head
    expect(Math.abs(hump[0] - jointOf(CALL, `${SIDES[0]}.rs-bu-th`, 0)[0])).toBeLessThan(18);
    const nape = minBy(back, (q) => Math.abs(q[0] - CALL.box(EAR, 0).left) + q[1] / 100);
    expect(nape[1]).toBeGreaterThan(hump[1] + 1.5);
    const paint = painter(setup().frame);
    expect(channelSum(paint(".rs-bu-spot"))).toBeLessThan(channelSum(paint(TRUNK)) - 80);
    const blotches = CALL.strokes(".rs-bu-t .rs-bu-spot", 0);
    expect(blotches.length).toBeGreaterThan(3);
    // Blotches, no ridges along the back
    for (const spot of blotches) {
      expect(isInside(spot[0]!, back, 1)).toBe(true);
      expect(boxOf(spot).width).toBeLessThan(4);
    }
    const bars = LEAP.strokes(`${SHANK} ~ .rs-bu-spot`, 0);
    expect(bars.length).toBe(2);
    for (const end of bars.flat()) expect(isInside(end, outline(LEAP, SHANK, 0))).toBe(true);
  });

  it("FR-003: it floats: an uneven line of water lies over trunk, leg and full throat, and ends them", () => {
    for (const t of ["rest" as const, ...moments(6, 0.1)]) {
      const line = outline(CALL, WATER, t);
      const half = strokeWidth(CALL, WATER, t) / 2;
      expect(spread(line.map(([, y]) => y))).toBeGreaterThan(1.4);
      for (const part of [TRUNK, SHANK, ...(swell(t) > 14 ? [BAG] : [])]) {
        const [seen, whole] = [CALL.painted(part, t)!, CALL.box(part, t)];
        expect(whole.bottom, `${part} under water at ${t}`).toBeGreaterThan(seen.bottom + 1);
        expect(seen.left > line[0]![0] - half && seen.right < line.at(-1)![0] + half).toBe(true);
        for (const [, y] of line) expect(Math.abs(y - seen.bottom)).toBeLessThan(half + 0.05);
      }
    }
    // The shank is the last part of the frog
    expect(isOver(CALL.all(WATER)[0]!, CALL.all(SHANK)[0]!)).toBe(true);
    for (const part of SIDES.flatMap((side) => [`${side}.rs-bu-u`, `${side}.rs-bu-th .rs-bu-f`]))
      expect([CALL, LEAP].map((p) => p.opacity(part, 0))).toEqual([0, 1]);
    // On land there is no water, and nothing is cut
    expect(Math.max(...LEAP.all(".rs-bu-pool, .rs-bu-w").map((q) => LEAP.opacity(q, 0)))).toBe(0);
    for (const t of ["rest" as const, ...moments(CYCLE)])
      for (const part of [TRUNK, SHANK, `${SIDES[0]}.rs-bu-th .rs-bu-toe`])
        expect(LEAP.painted(part, t)!.bottom).toBeGreaterThan(LEAP.box(part, t).bottom - 0.01);
  });

  it("FR-003, FR-008, FR-013: one yellow bag from behind the corner of the mouth to the snout fills and shrinks to a strip", () => {
    const throat = paintOf(CALL, BAG);
    expect(isYellow(channels(throat))).toBe(true);
    for (const shape of CALL.all("path, ellipse, circle"))
      if (CALL.seen(shape, "fill", 0) && CALL.value(shape, "fill", 0) === throat)
        expect(shape).toBe(CALL.all(BAG)[0]);
    const [full, empty] = [maxBy(moments(6), (t) => swell(t)), minBy(moments(6), (t) => swell(t))];
    for (const t of [full, empty]) {
      const [bag, head] = [CALL.box(BAG, t), CALL.box(HEAD, t)];
      const corner = minBy(outline(CALL, MOUTH, t), ([x]) => x);
      expect(bag.left).toBeLessThan(corner[0]);
      expect(Math.abs(bag.right - head.right), "no balloon before the chin").toBeLessThan(4);
      expect(bag.top).toBeLessThan(head.bottom);
    }
    expect(swell("rest")).toBeCloseTo(swell(full), 0);
    // On land it stays the strip
    const strip = ["rest" as const, ...moments(CYCLE)].map((t) => swell(t, LEAP));
    for (const by of [swell(empty), ...strip]) expect(by > 0.5 && by < 4, `${by}`).toBe(true);
  });

  it("FR-004: three even notes, then a pause longer than a beat, with the mouth shut", () => {
    const full = (t: number) => swell(t) > 0.9 * swell("rest");
    const notes = runs(range(4.5, 10.45, 0.05), full).filter(({ is }) => is);
    expect(notes).toHaveLength(3);
    const [first, second, third] = notes.map(({ from }) => from) as [number, number, number];
    expect(Math.abs(second - first - (third - second))).toBeLessThan(0.11);
    expect(first + 6 - third).toBeGreaterThan(1.8 * (second - first));
    // In between the bag is empty, and the jaw keeps its place in the head
    for (const at of [(first + second) / 2 + 0.15, (second + third) / 2 + 0.15, third + 2])
      expect(swell(at), `${at}`).toBeLessThan(5);
    for (const t of moments(6))
      for (const part of [LIP, MOUTH]) expect(CALL.own(part, t)).toEqual([1, 0, 0, 1, 0, 0]);
    // Nothing is painted over the lower lip: no gap, no tongue
    const middle: Point = [CALL.box(LIP, 0).x, CALL.box(LIP, 0).y + 1];
    expect(isInside(middle, outline(CALL, LIP, 0))).toBe(true);
    for (const shape of CALL.all("path, ellipse, circle"))
      if (isOver(shape, CALL.all(LIP)[0]!) && CALL.seen(shape, "fill", 0))
        expect(isInside(middle, outline(CALL, shape, 0))).toBe(false);
  });

  it("FR-005: the trunk is flatter while the throat is full and higher while it is empty", () => {
    const height = (t: number) => CALL.box(TRUNK, t).height;
    const full = moments(6).filter((t) => swell(t) > 0.95 * swell("rest"));
    const empty = moments(6).filter((t) => swell(t) < 3);
    expect(Math.min(...empty.map(height))).toBeGreaterThan(Math.max(...full.map(height)) + 3);
  });

  it("FR-006: with every note a ring starts at the water line under the filling throat, runs outward and fades", () => {
    const rings = CALL.all(".rs-bu-r");
    expect(rings).toHaveLength(3);
    const times = moments(6, 0.02);
    const [bag, line] = [CALL.box(BAG, "rest"), outline(CALL, WATER, "rest")];
    const underThroat = (ring: Element, t: Time) => {
      const box = CALL.box(ring, t);
      expect(box.left > bag.left && box.right < bag.right, "under the bag").toBe(true);
      expect(distanceTo(line, [box.x, box.top])).toBeLessThan(1.5);
    };
    const starts = rings.map((ring) => {
      const seen = (t: number) => CALL.opacity(ring, t) > 0.02;
      const from = times.find((t) => seen(t) && !seen(t - 0.02 < 0 ? t + 5.98 : t - 0.02))!;
      underThroat(ring, from);
      const run = range(0, 2.4, 0.1).map((s) => CALL.box(ring, from + s).width);
      for (const [i, wide] of run.slice(1).entries()) expect(wide).toBeGreaterThan(run[i]!);
      expect(run.at(-1)! / run[0]!).toBeGreaterThan(1.5);
      expect(CALL.opacity(ring, from + 0.6)).toBeCloseTo(1, 1);
      expect(CALL.opacity(ring, from + 2.2)).toBeLessThan(0.5);
      // It starts while the throat fills
      expect(swell(from + 0.1)).toBeGreaterThan(swell(from - 0.1) + 1);
      return from;
    });
    const [a, b, c] = starts.sort((one, other) => one - other) as [number, number, number];
    expect(Math.min(b - a, c - b), "a ring for every note").toBeGreaterThan(1.3);
    expect(rings.map((ring) => CALL.opacity(ring, "rest"))).toEqual([1, 0, 0]);
    underThroat(rings[0]!, "rest");
    const paint = painter(setup().frame);
    expect(channelSum(paint(".rs-bu-w"))).toBeGreaterThan(channelSum(paint(".rs-bu-pool")) + 80);
  });

  it.each(SIDES)(
    "FR-007, FR-008: %s it crouches, rises on the arms, leaves with the hands first, and lands on them",
    (side) => {
      const [hand, foot] = [airborne(arm, side), airborne(leg, side)];
      expect(hand.from).toBeLessThan(foot.from - 0.3);
      expect(hand.to > foot.from + 0.2 && hand.to < foot.to - 0.2, `${hand.to}`).toBe(true);
      const [x, y] = leg(side, 0)[0];
      const low = moments(hand.from).map((t) => leg(side, t)[0]);
      const crouch = maxBy(low, ([, down]) => down);
      expect(crouch[1] > y + 2 && crouch[0] < x - 2, `${crouch}`).toBe(true);
      // Thigh, shank and foot together are longer than the frog from vent to snout
      expect(lengthOf(leg(side, 0))).toBeGreaterThan(1.15 * distance(...body(0)));
      // How far a leg is stretched: 1 is straight
      const reach = (t: number) => {
        const [from, knee, ankle] = leg(side, t);
        return distance(from, ankle) / lengthOf([from, knee, ankle]);
      };
      expect(reach(0)).toBeLessThan(0.3);
      expect(reach(foot.from)).toBeGreaterThan(0.9);
      for (const t of range(foot.from + 0.05, hand.to - 0.05, 0.05)) {
        const [from, , ankle, toe] = leg(side, t);
        expect(reach(t), `${t}`).toBeGreaterThan(0.88);
        expect(from[0] - ankle[0], `${t}`).toBeGreaterThan(30);
        expect(toe[0]).toBeLessThan(ankle[0] + 16);
      }
      // It sits as it began, at rest too
      for (const t of ["rest", 2.9] as const)
        for (const part of [leg, arm])
          for (const [i, place] of part(side, t).entries())
            expect(distance(place, part(side, 0)[i]!)).toBeLessThan(0.3);
    },
  );

  it("FR-007, FR-008: the front is up by 20 to 25° as the hands leave, the body level in the air, on an even arc", () => {
    const { from: handsOff, to: handsDown } = airborne(arm, SIDES[0]!);
    const { from: toesOff } = airborne(leg, SIDES[0]!);
    const slope = (t: number) => -slopeOf(...body(t));
    const steepest = maxBy(moments(CYCLE, 0.02), slope);
    expect(Math.abs(steepest - handsOff)).toBeLessThan(0.1);
    expect(slope(steepest) > 20 && slope(steepest) < 25, `${slope(steepest)}`).toBe(true);
    const flight = range(toesOff, handsDown - 0.06, 0.02);
    for (const t of flight) expect(Math.abs(slope(t)), `${t}`).toBeLessThan(9);
    // Against the ground the hip goes on at one speed, and falls evenly: a parabola
    const hip = (t: number): Point => {
      const [x, y] = leg(SIDES[0]!, t)[0];
      return [x - GROUND.at(t), y];
    };
    const speed = (t: number) => (hip(t + 0.02)[0] - hip(t)[0]) / 0.02;
    expect(spread(flight.map(speed)) / speed(toesOff)).toBeLessThan(0.03);
    expect(speed(toesOff - 0.1)).toBeGreaterThan(0.75 * speed(toesOff));
    const falls = flight.slice(1).map((t) => jolt(hip, t));
    expect(Math.min(...falls)).toBeGreaterThan(5);
    expect(spread(falls)).toBeLessThan(1.5);
  });

  it.each(SIDES)(
    "FR-009: %s feet and hands stand on the passing ground and keep their place on it, no knee sinks",
    (side) => {
      const line = LEAP.box(".rs-bu-gr", 0).y;
      for (const part of [".rs-bu-th .rs-bu-toe", ".rs-bu-u .rs-bu-h"])
        expect(Math.abs(LEAP.box(side + part, 0).bottom - line), part).toBeLessThan(1.6);
      const stands = (foot: (t: number) => Point, from: number, to: number) =>
        expectPlanted(foot, GROUND.at, { from, to, slack: 0.9, repeat: GROUND.repeat });
      const toe = (t: number) => leg(side, t)[3];
      const palm = (t: number) => arm(side, t)[2];
      stands(toe, 0, 1.6);
      stands(toe, 2.4, CYCLE);
      stands(palm, 0, 1.08);
      stands(palm, 2.06, CYCLE);
      // The ground does pass, by whole lengths
      expect((GROUND.at(0) - GROUND.at(CYCLE - 0.01)) / GROUND.repeat).toBeCloseTo(3, 1);
      for (const t of moments(CYCLE))
        for (const part of [".rs-bu-s:last-child > .rs-bu-g", ".rs-bu-s:first-child ~ .rs-bu-g"])
          expect(LEAP.box(`${side}.rs-bu-th > ${part}`, t).bottom, `${t}`).toBeLessThan(line + 0.5);
    },
  );

  it("FR-010: four toes in front, five behind with web between them, no pads", () => {
    for (const side of SIDES) {
      const web = `${side}.rs-bu-th .rs-bu-f > .rs-bu-g`;
      expect(LEAP.seen(web, "fill", 0)).toBe(true);
      for (const count of [4, 5]) {
        const part = side + (count === 4 ? ".rs-bu-u .rs-bu-h" : ".rs-bu-th .rs-bu-f > .rs-bu-toe");
        const toes = LEAP.strokes(part, 0);
        expect(toes).toHaveLength(count);
        expect(LEAP.seen(part, "stroke", 0)).toBe(true);
        for (const toe of toes) expect(distance(toe[0]!, toes[0]![0]!)).toBeLessThan(0.1);
        const tips = toes.map((toe) => toe.at(-1)!);
        for (const [i, end] of tips.slice(1).entries()) {
          expect(distance(end, tips[i]!)).toBeGreaterThan(1.5);
          if (count === 4) continue;
          // Between two toes, near their root
          const between = middleOf([toes[i]![0]!, middleOf([end, tips[i]!, toes[i]![0]!])]);
          expect(isInside(between, outline(LEAP, web, 0)), `web after toe ${i}`).toBe(true);
        }
      }
      // Bone, web and toes; forearm and toes: nothing at the tips
      expect(LEAP.all(`${side}.rs-bu-th .rs-bu-f > *`)).toHaveLength(3);
      expect(LEAP.all(`${side}.rs-bu-u .rs-bu-e > *`)).toHaveLength(2);
    }
  });

  it("FR-011: the eyes sink and close in the pause between the calls, and from the push-off to the landing", () => {
    for (const [behavior, p, times] of BOTH) {
      const shut = runs([...times], (t) => p.opacity(`${NEAR_EYE} > .rs-bu-lid`, t) > 0.5);
      expect(shut.map(({ is }) => is)).toEqual([false, true, false]);
      const { from, to } = shut[1]!;
      for (const eye of [NEAR_EYE, FAR_EYE]) {
        const lid = `${eye} > .rs-bu-lid`;
        const depth = (t: number) => p.own(eye, t)[5];
        expect([from, 0, "rest" as const].map((t) => p.opacity(lid, t))).toEqual([1, 0, 0]);
        expect(isOver(p.all(lid)[0]!, p.all(iris(eye))[0]!)).toBe(true);
        const cover = outline(p, `${lid} > circle`, from);
        for (const at of outline(p, iris(eye), from)) expect(isInside(at, cover)).toBe(true);
        expect(depth(from + 0.05)).toBeGreaterThan(depth(0) + 3);
        expect(strokeWidth(p, `${lid} > .rs-bu-ln`, from)).toBeGreaterThan(1);
      }
      if (behavior === "call")
        for (const t of range(from, to, 0.05)) expect(swell(t), `${t}`).toBeLessThan(4);
      else {
        // Before the hands leave, and until they have touched down
        const { from: off, to: down } = airborne(arm, SIDES[0]!);
        expect(from < off + 0.02 && from > off - 0.2, `${from} ${off}`).toBe(true);
        expect(to > down && to < down + 0.2, `${to} ${down}`).toBe(true);
      }
    }
  });

  it("FR-012: in mono lines part mouth, eardrum, leg and throat, and the water is thin lines without a pool", () => {
    const mono = poseOf(setup(MONO).frame);
    for (const t of [0, 0.6]) {
      for (const line of [EAR, MOUTH, BAG, ...mono.all(`${SIDES[0]}.rs-bu-th .rs-bu-ln`)]) {
        expect(mono.inherited(line, "stroke", t)).toBe(MONO.secondaryColor);
        expect(strokeWidth(mono, line, t)).toBeGreaterThan(1.2);
      }
      // A ring, not a second eye
      expect(mono.value(`${EAR} + .rs-bu-g`, "fill", t)).toBe(mono.value(EAR, "fill", t));
    }
    // The bag lies over the trunk, the near leg over both
    const [bag, trunk, thigh] = [BAG, TRUNK, `${SIDES[0]}.rs-bu-th`].map((s) => mono.all(s)[0]!);
    expect(isOver(bag!, trunk!) && isOver(thigh!, bag!)).toBe(true);
    // Under the chin there is frog only while the throat is full
    const chin: Point = [CALL.box(HEAD, 0).right - 8, CALL.painted(BAG, 0)!.bottom - 3];
    const frog = (t: Time) => [BAG, HEAD, TRUNK].some((s) => isInside(chin, outline(mono, s, t)));
    expect([frog(0), frog(0.6)]).toEqual([true, false]);
    expect([CALL, mono].map((p) => p.opacity(".rs-bu-pool", 0))).toEqual([1, 0]);
    expect(mono.value(WATER, "stroke", 0)).toBe(MONO.color);
    expect(strokeWidth(mono, WATER, 0)).toBeLessThan(2.1);
  });

  it("morphs: green, brown and blue with a yellow throat, and a pale yellow albino with a red eye", () => {
    const of = (morph: "normal" | "brown" | "blue" | "albino") => {
      const paint = painter(setup({ morph }).frame);
      const [body, spot] = [paint(TRUNK), paint(".rs-bu-spot")];
      expect(channelSum(spot)).toBeLessThan(channelSum(body));
      const [ear, throat, line] = [paint(EAR), paint(BAG), paint(MOUTH)];
      const [eye, pupil] = [paint(iris(NEAR_EYE)), paint(`${NEAR_EYE} > .rs-bu-pupil`)];
      return { body, spot, ear, throat, eye, pupil, line };
    };
    const [normal, brown, blue, albino] = [of("normal"), of("brown"), of("blue"), of("albino")];
    expect(isGreen(channels(normal.body))).toBe(true);
    expect(isBrown(channels(brown.body))).toBe(true);
    expect(isBlue(channels(blue.body))).toBe(true);
    for (const color of [normal.throat, brown.throat, blue.throat, normal.eye, brown.eye])
      expect(isYellow(channels(color))).toBe(true);
    for (const { ear, body } of [normal, brown, blue])
      expect(channelSum(ear)).toBeLessThan(channelSum(body) - 40);
    const [red, green, low] = channels(blue.eye);
    expect(green >= red - 10 && red > low + 60, "yellowish green").toBe(true);
    // The albino has no dark pigment
    for (const color of [albino.body, albino.spot, albino.ear, albino.line])
      expect(channelSum(color)).toBeGreaterThan(350);
    const [r, g, b] = channels(albino.body);
    expect(r > g && g > b + 60, "pale yellow").toBe(true);
    for (const [most, ...others] of [channels(albino.eye), channels(albino.pupil)])
      expect(most).toBeGreaterThan(2 * Math.max(...others));
    const violet = channels(albino.ear);
    expect(Math.min(violet[0], violet[2])).toBeGreaterThan(violet[1] + 15);
  });
});
