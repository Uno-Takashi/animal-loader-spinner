import { describe, expect, it } from "vitest";
import {
  BROWN_BEAR_INFO,
  type BrownBearBehavior,
  type BrownBearMorph,
  BrownBearSpinner,
} from "../../src/mammals/brown-bear";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Box,
  type Paint,
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  isInside,
  moments,
  outline,
  poseOf,
  quantity,
  range,
  runs,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const MORPHS = ["brown", "blond", "dark"] as const;
const SIDES = ["near", "far"] as const;
type Side = (typeof SIDES)[number];
const CYCLE = moments(5);
const setup = spinnerSetup(BrownBearSpinner);
const pose = (behavior: BrownBearBehavior, morph: BrownBearMorph = "brown", mono?: boolean): Pose =>
  poseOf(setup({ behavior, morph, ...(mono && MONO) }).frame);

const TORSO = ".rs-bb-b > .rs-bb-f:not(.rs-bb-x)";
const SKULL = ".rs-bb-h > path.rs-bb-f";
const NOSE = ".rs-bb-h > .rs-bb-d";
const FOOT = ".rs-bb-w > .rs-bb-l,.rs-bb-w > g:not(.rs-bb-s) > .rs-bb-l";
const SHANK = ".rs-bb-s > .rs-bb-l";
const THIGH = ".rs-bb-t > .rs-bb-f";
const FOREARM = ".rs-bb-e > .rs-bb-l";
const HIND = FOOT.replaceAll("rs-bb-l", "rs-bb-n");
const PAW = ".rs-bb-e > g > .rs-bb-l";
const CLAWS = ".rs-bb-e > g > .rs-bb-c";
const WADING = ".rs-bb-r > .rs-bb-l";
const TRUNK = ".rs-bb-wood";
const SURFACE = ".rs-bb-top:not(.rs-bb-dr)";
const SALMON = ".rs-bb-sal";

/** Parts in their own color, without the copies for the rim: of the near side, or of the far one. */
const parts = (p: Pose, selector: string, side: Side = "near"): Element[] =>
  p
    .all(selector)
    .filter((e) => !e.closest(".rs-bb-rim") && !!e.closest(".rs-bb-far") === (side === "far"));
const one = (p: Pose, selector: string, side?: Side): Element => {
  const found = parts(p, selector, side);
  expect(found, selector).toHaveLength(1);
  return found[0] as Element;
};
/** The color of a part at rest; fails if nobody sees it. */
const colorOf = (p: Pose, part: string | Element, paint: Paint = "fill") => {
  const e = typeof part === "string" ? one(p, part) : part;
  expect(p.seen(e, paint, "rest"), `${e.getAttribute("class")} is seen`).toBe(true);
  return p.inherited(e, paint, "rest") as string;
};
const drawn = (e: Element): Point[] => strokesOf(e).flat();
const ends = (line: Point[]) => [line[0], line.at(-1)] as [Point, Point];
const highest = (line: Point[]) => line.reduce((a, b) => (b[1] < a[1] ? b : a));
const box = (p: Pose, part: string, t: Time, side?: Side) => p.box(one(p, part, side), t);
/** The ears are round: circles. */
const ears = (p: Pose, t: Time) => parts(p, ".rs-bb-h > circle.rs-bb-f").map((e) => p.box(e, t));

/** The point a joint turns about: t the knee, s the ankle, u the shoulder, b the hip of the trunk. */
const joint = (p: Pose, of: "s" | "t" | "u" | "b", t: Time, side?: Side): Point => {
  const group = parts(p, `.rs-bb-${of}`, side)[0] as Element;
  const pivot = p.value(group, "transform-origin", t)?.split(" ").map(parseFloat);
  return p.point(group, pivot as Point, t);
};
/** The middle of the round upper end of a thigh. */
const hip = (p: Pose, t: Time, side?: Side): Point => {
  const thigh = one(p, THIGH, side);
  const { x, top, width } = boxOf(drawn(thigh));
  return p.point(thigh, [x, top + width / 2], t);
};
/** How far the bear has slid down the tree. */
const slid = (p: Pose, t: number) => hip(p, t)[1] - hip(p, 0)[1];

describe("Brown bear", () => {
  describeSpinnerContract(BrownBearSpinner, BROWN_BEAR_INFO, {
    spec: "102-brown-bear",
    scientificName: "Ursus arctos",
    behaviors: { rub: 5, fish: 5 },
    morphs: ["brown", "blond", "dark"],
    primary: "body",
    secondary: "face",
    paper: ["edge", "eye", "claw", "bark"],
  });

  it("FR-001, FR-002, FR-006: upright on short bent legs that hold together, on still soles, its back on the tree", () => {
    const p = pose("rub");
    const { top } = box(p, SKULL, "rest");
    expect(box(p, NOSE, "rest").x).toBeGreaterThan(box(p, TORSO, "rest").x + 10);
    for (const side of SIDES) {
      const foot = box(p, FOOT, "rest", side);
      const [, y] = hip(p, "rest", side);
      expect(foot.bottom - top).toBeGreaterThan(85);
      expect(foot.bottom - y).toBeLessThan((y - top) * 0.6);
      const sole = outline(p, one(p, FOOT, side), "rest").filter((at) => at[1] > foot.bottom - 0.2);
      expect(boxOf(sole).width).toBeGreaterThan(foot.width * 0.8);
      for (const t of CYCLE) {
        const [knee, ankle, end] = [
          joint(p, "t", t, side),
          joint(p, "s", t, side),
          hip(p, t, side),
        ];
        expect(knee[0], `knee at ${t}`).toBeGreaterThan(Math.max(ankle[0] + 1, end[0] + 5));
        expect(isInside(ankle, outline(p, one(p, FOOT, side), t)), `ankle at ${t}`).toBe(true);
        expect(isInside(end, outline(p, one(p, TORSO), t), 2), `${side} hip at ${t}`).toBe(true);
        for (const part of [SHANK, THIGH])
          expect(isInside(knee, outline(p, one(p, part, side), t), 2)).toBe(true);
        expect(outline(p, one(p, FOOT, side), t)).toEqual(outline(p, one(p, FOOT, side), "rest"));
      }
    }
    const tree = box(p, TRUNK, "rest");
    for (const t of CYCLE) {
      expect(box(p, TRUNK, t)).toEqual(tree);
      expect(distance(hip(p, t), joint(p, "b", t)), `hip at ${t}`).toBeLessThan(1);
      expect(box(p, TORSO, t).left, `back at ${t}`).toBeLessThan(tree.right - 4);
      expect(box(p, TORSO, t).left, `back at ${t}`).toBeGreaterThan(tree.x);
    }
  });

  it("FR-002: the paws of both forelegs hang in front of the belly, claws down", () => {
    const p = pose("rub");
    for (const side of SIDES)
      for (const t of CYCLE) {
        const paw = box(p, PAW, t, side);
        expect(paw.x, `paw at ${t}`).toBeGreaterThan(box(p, TORSO, t).x + 10);
        expect(paw.y).toBeGreaterThan(joint(p, "u", t, side)[1] + 5);
        expect(box(p, CLAWS, t, side).bottom).toBeGreaterThan(paw.bottom);
      }
  });

  it("FR-003: five long light claws on each forepaw, short dark ones on each hind foot, in every coat", () => {
    for (const morph of MORPHS) {
      const p = pose("rub", morph);
      const lengths = (e: Element) => p.strokes(e, 0).map((claw) => distance(...ends(claw)));
      for (const side of SIDES) {
        const [fore, hind] = [one(p, CLAWS, side), one(p, HIND, side)];
        expect(channelSum(colorOf(p, fore, "stroke"))).toBeGreaterThan(620);
        expect(lengths(fore)).toHaveLength(5);
        const dark = luminance(colorOf(p, hind, "stroke"));
        expect(dark).toBeLessThan(luminance(colorOf(p, one(p, FOOT, side))) * 0.5);
        expect(dark).toBeLessThan(0.02);
        for (const claw of lengths(hind)) {
          expect(claw).toBeGreaterThan(1.5);
          expect(claw).toBeLessThan(Math.min(...lengths(fore)) * 0.8);
        }
      }
    }
  });

  it("FR-004: the hump is the highest part of the back, the profile is hollow, the ears are small and round", () => {
    const p = pose("fish");
    const back = outline(p, one(p, TORSO), 0);
    const [hump, rump] = [highest(back), highest(back.filter(([x]) => x < boxOf(back).left + 20))];
    expect(hump[1]).toBeLessThan(rump[1] - 5);
    expect(Math.abs(hump[0] - p.box(parts(p, WADING)[1] as Element, 0).x)).toBeLessThan(8);
    // Between forehead and nose the profile lies below the straight line from one to the other
    const profile = drawn(one(p, SKULL));
    const [a, b] = [highest(profile), highest(drawn(one(p, NOSE)))];
    const slope = (b[1] - a[1]) / (b[0] - a[0]);
    const between = profile.filter(([x, y]) => x > a[0] && x < b[0] && y < b[1]);
    expect(Math.max(...between.map(([x, y]) => y - a[1] - (x - a[0]) * slope))).toBeGreaterThan(2);
    const skull = box(p, SKULL, "rest");
    expect(ears(p, "rest")).toHaveLength(2);
    for (const { width, top } of ears(p, "rest")) {
      expect(width).toBeLessThan(skull.width * 0.3);
      expect(top).toBeLessThan(skull.top + 1);
    }
  });

  it("FR-005: two bobs, a long slide, shoulders that roll over still hips, and a quicker push up", () => {
    const p = pose("rub");
    for (const up of [1, 1.95, 4.7]) expect(Math.abs(slid(p, up))).toBeLessThan(0.5);
    const deepest = Math.max(...CYCLE.map((t) => slid(p, t)));
    for (const t of [0.5, 1.5]) {
      expect(slid(p, t)).toBeGreaterThan(4);
      expect(deepest).toBeGreaterThan(slid(p, t) * 3);
    }
    const ways = runs(range(0.05, 4.6, 0.05), (t) => slid(p, t) > slid(p, t - 0.05));
    expect(ways.filter(({ is, from }) => is && from < 2.2)).toHaveLength(3);
    const low = CYCLE.filter((t) => slid(p, t) > deepest - 0.5);
    const [from, to] = [low[0] as number, low.at(-1) as number];
    expect(low).toHaveLength(Math.round((to - from) / 0.05) + 1);
    expect(to - from).toBeGreaterThan(1);
    const shoulder = (t: number) => turnOf(p.matrix(one(p, TORSO), t));
    expect(spread(low.map(shoulder))).toBeGreaterThan(5);
    expect(runs(low.slice(1), (t) => shoulder(t) > shoulder(t - 0.05)).length).toBeGreaterThan(2);
    expect(slid(p, to + (to - from) / 2), "up again").toBeLessThan(5);
  });

  it("FR-007: short fur leans up on the way down and down on the way up; the forelegs swing half a second apart", () => {
    const p = pose("rub");
    const fur = parts(p, ".rs-bb-x").map((e) => [e, highest(drawn(e))] as const);
    expect(fur).toHaveLength(2);
    for (const [e, tip] of fur) {
      const lean = (t: number) => p.point(e, tip, t)[1] - p.point(one(p, TORSO), tip, t)[1];
      for (const down of [0.4, 1.45, 2.4]) expect(lean(down)).toBeLessThan(-0.4);
      for (const up of [0.9, 1.9, 4.3]) expect(lean(up)).toBeGreaterThan(0.4);
      for (const t of CYCLE) {
        const [at, back] = [p.point(e, tip, t), outline(p, one(p, TORSO), t)];
        expect(p.seen(e, "fill", t) && !isInside(at, back), `fur at ${t}`).toBe(true);
        expect(Math.min(...back.map((b) => distance(at, b))), "short").toBeLessThan(2.5);
      }
    }
    for (const part of [".rs-bb-u", ".rs-bb-e"]) {
      const turn = (side: Side, t: number) => turnOf(p.own(one(p, part, side), t));
      expect(spread(CYCLE.map((t) => turn("near", t)))).toBeGreaterThan(10);
      for (const t of range(0, 4, 0.25))
        expect(turn("far", t)).toBeCloseTo(turn("near", t + 0.5), 3);
    }
  });

  it("FR-008, FR-009: a closed line for an eye in the rub, two short blinks in the river, no smile", () => {
    for (const [behavior, closed] of [["rub", 1] as const, ["fish", 2] as const]) {
      const p = pose(behavior);
      const lid = (t: Time) => p.seen(one(p, ".rs-bb-k"), "stroke", t);
      const times = moments(5, 0.02);
      for (const t of ["rest" as const, ...times])
        expect(p.seen(one(p, ".rs-bb-y > .rs-bb-o"), "fill", t)).toBe(!lid(t));
      const shut = runs(times, lid).filter(({ is }) => is);
      expect(shut).toHaveLength(closed);
      for (const { from, to } of shut) {
        if (behavior === "rub") expect(to - from).toBeGreaterThan(4.9);
        else expect(to - from).toBeLessThan(0.25);
      }
      const mouth = one(p, ".rs-bb-h > .rs-bb-n:not(.rs-bb-k)");
      expect(p.seen(mouth, "stroke", 0)).toBe(true);
      const [front, corner] = ends(drawn(mouth));
      expect(front[0]).toBeGreaterThan(corner[0] + 5);
      expect(corner[1]).toBeGreaterThan(front[1] + 3);
    }
  });

  it("FR-009: four still legs in the stream above the drop; the ears below the hump while it waits", () => {
    const p = pose("fish");
    const [surface, below] = ends(drawn(one(p, SURFACE))).map(([, y]) => y) as [number, number];
    expect(below).toBeGreaterThan(surface + 10);
    const legs = SIDES.flatMap((side) => parts(p, WADING, side));
    expect(legs).toHaveLength(4);
    const at = legs.map((leg) => Math.round(p.box(leg, 0).x / 6));
    expect(new Set(at).size, "apart").toBe(4);
    for (const leg of legs) {
      expect(Math.abs(p.box(leg, 0).bottom - surface)).toBeLessThan(2);
      for (const t of CYCLE) expect(p.box(leg, t)).toEqual(p.box(leg, 0));
    }
    const { top, height } = box(p, TORSO, 0);
    const low = CYCLE.filter((t) => ears(p, t).every((ear) => ear.top > top + 6));
    for (const t of low) expect(box(p, NOSE, t).y).toBeGreaterThan(top + height * 0.7);
    expect(low.length).toBeGreaterThan(CYCLE.length * 0.7);
  });

  it("FR-010: one salmon leaps headfirst above the bear, turns, falls back headfirst, and never touches it", () => {
    const p = pose("fish");
    const times = (shown: (t: number) => boolean) =>
      runs(moments(5, 0.02), shown).flatMap(({ is, from, to }) => (is ? [[from, to]] : []));
    const leaps = times((t) => !!p.painted(SALMON, t));
    expect(leaps).toHaveLength(1);
    const [from, to] = leaps[0] as Point;
    expect(to - from).toBeLessThan(1.5);
    const { left, right } = boxOf(drawn(one(p, SALMON)));
    const tailBelow = (t: number) =>
      p.point(SALMON, [right, 0], t)[1] - p.point(SALMON, [left, 0], t)[1];
    expect(tailBelow(from + 0.1)).toBeGreaterThan(15);
    expect(tailBelow(to - 0.1)).toBeLessThan(-15);
    const air = range(from, to, 0.05);
    const height = Math.min(...air.map((t) => p.box(SALMON, t).y));
    expect(height).toBeLessThan(box(p, TORSO, 0).top - 5);
    for (const t of ["rest" as const, ...air]) {
      const bear = [SKULL, NOSE].flatMap((part) => outline(p, one(p, part), t));
      const gaps = p
        .strokes(SALMON, t)
        .flat()
        .flatMap((a) => bear.map((b) => distance(a, b)));
      expect(Math.min(...gaps), `gap at ${t}`).toBeGreaterThan(1.8);
    }
    const splashes = times((t) => p.seen(".rs-bb-dr", "stroke", t));
    expect(splashes).toHaveLength(2);
    splashes.forEach((splash, i) => {
      const [[begin, end], moment] = [splash as Point, i ? to : from];
      expect(Math.abs(begin - moment)).toBeLessThan(0.1);
      expect(end - begin).toBeLessThan(0.7);
      const drops = boxOf(range(begin, end, 0.02).flatMap((t) => p.strokes(".rs-bb-dr", t).flat()));
      expect(drops.width).toBeGreaterThan(7);
      expect(Math.abs(drops.x - p.box(SALMON, moment).x), "beside the salmon").toBeLessThan(3);
      expect(Math.abs(drops.bottom - box(p, SURFACE, 0).bottom)).toBeLessThan(4);
    });
  });

  it("FR-011: the head goes up after the salmon and down with it; the water flows evenly to the drop", () => {
    const p = pose("fish");
    const air = CYCLE.filter((t) => p.painted(SALMON, t));
    const [out, gone] = [air[0] as number, air.at(-1) as number];
    const nose = (t: number) => box(p, NOSE, t).y;
    const waiting = nose(out);
    expect(Math.abs(waiting - nose(out - 0.2))).toBeLessThan(1.5);
    const highestAt = (y: (t: number) => number) => air.reduce((a, b) => (y(b) < y(a) ? b : a));
    const top = highestAt(nose);
    expect(Math.abs(top - highestAt((t) => p.box(SALMON, t).y))).toBeLessThan(0.11);
    expect(waiting - nose(top)).toBeGreaterThan(25);
    expect(turnOf(p.matrix(one(p, SKULL), top))).toBeLessThan(-15);
    for (const t of range(top + 0.1, gone, 0.1)) expect(nose(t)).toBeGreaterThan(nose(t - 0.1));
    expect(nose(gone)).toBeGreaterThan(waiting - 3);
    // Seen from the eye the nose points at the salmon, a little late on the way up
    const seenAt = (part: string, t: number) => {
      const [eye, to] = [box(p, ".rs-bb-y > .rs-bb-o", t), box(p, part, t)];
      return turnOf([to.x - eye.x, to.y - eye.y, 0, 0, 0, 0]);
    };
    for (const t of air)
      expect(Math.abs(seenAt(NOSE, t) - seenAt(SALMON, t)), `at ${t}`).toBeLessThan(
        t < top ? 40 : 28,
      );
    const offset = (t: number) =>
      quantity(p.value(".rs-bb-foam", "stroke-dashoffset", t) as string).n;
    for (const t of range(0, 1, 0.1)) expect(offset(t + 0.1) - offset(t)).toBeCloseTo(-2.4, 3);
    for (const line of strokesOf(one(p, ".rs-bb-foam"))) {
      const [begin, end] = ends(line);
      expect(end[1], "a smaller offset moves the dashes to the drop").toBeGreaterThan(begin[1] + 5);
    }
  });

  it("FR-013: in mono tree and water are lines of ink, wide paper lines part the near legs, the eye has a pupil", () => {
    const [rub, fish] = [pose("rub", "brown", true), pose("fish", "brown", true)];
    expect(rub.seen(TRUNK, "fill", 0) || fish.seen(".rs-bb-wat", "fill", 0)).toBe(false);
    const sides = rub.strokes(".rs-bb-tree", 0).filter((line) => boxOf(line).height > 85);
    expect(sides, "both sides of the trunk").toHaveLength(2);
    expect(colorOf(rub, ".rs-bb-tree", "stroke")).toBe(MONO.color);
    for (const line of [SURFACE, ".rs-bb-foam"])
      expect(colorOf(fish, line, "stroke")).toBe(MONO.color);
    const parting = (p: Pose, line: Element) => {
      expect(colorOf(p, line, "stroke")).toBe(MONO.secondaryColor);
      expect(strokeWidth(p, line, 0)).toBeGreaterThan(2.4);
    };
    for (const part of [SHANK, THIGH, FOREARM]) {
      const line = one(rub, `${part.split(" ")[0]} > .rs-bb-ln`);
      parting(rub, line);
      const [on, limb] = [line, one(rub, part)].map((e) => boxOf(drawn(e))) as [Box, Box];
      expect(on.height, part).toBeGreaterThan(limb.height * 0.5);
      expect(on.right, part).toBeGreaterThan(limb.right - 2);
    }
    const legs = parts(fish, WADING).map((leg) => fish.box(leg, 0));
    const fronts = parts(fish, ".rs-bb-r > .rs-bb-ln");
    expect(fronts).toHaveLength(legs.length);
    fronts.forEach((line, i) => {
      parting(fish, line);
      const { right, bottom, top } = legs[i] as Box;
      const [upper, lower] = ends(outline(fish, line, 0));
      expect(distance(lower, [right, bottom])).toBeLessThan(2);
      expect(upper[1], "up into the trunk").toBeLessThan(top - 5);
    });
    const [eye, pupil] = [one(fish, ".rs-bb-y > .rs-bb-o"), one(fish, ".rs-bb-g")];
    expect([colorOf(fish, eye), colorOf(fish, pupil)]).toEqual([MONO.secondaryColor, MONO.color]);
    const { x, y } = fish.box(pupil, "rest");
    expect(isInside([x, y], outline(fish, eye, "rest"), 0.8)).toBe(true);
  });

  it("FR-012, FR-014: dark legs in every coat, and a coat or a rim that stands out from tree and pages", () => {
    const light: Record<string, number> = {};
    for (const morph of MORPHS) {
      const [rub, fish] = [pose("rub", morph), pose("fish", morph)];
      const coat = colorOf(rub, TORSO);
      const body = (light[morph] = luminance(coat));
      const legs = SIDES.flatMap((side) => [
        ...[SHANK, FOREARM, PAW].map((part) => colorOf(rub, one(rub, part, side))),
        ...parts(fish, WADING, side).map((leg) => colorOf(fish, leg)),
      ]);
      expect(legs).toHaveLength(6 + 4);
      for (const leg of legs) expect(luminance(leg), morph).toBeLessThan(body * 0.7);
      const [red, green, blue] = channels(coat);
      expect(Math.min(red - green, green - blue - (morph === "brown" ? 40 : 0))).toBeGreaterThan(0);
      if (morph === "blond")
        expect(luminance(colorOf(rub, ".rs-bb-h > path.rs-bb-m"))).toBeLessThan(body * 0.85);
      const rim = rub.all(".rs-bb-rim .rs-bb-f,.rs-bb-rim .rs-bb-l");
      expect(rim).toHaveLength(rub.all(".rs-bb-f,.rs-bb-l").length / 2);
      for (const e of rim) expect(Number(rub.inherited(e, "stroke-width", 0))).toBeGreaterThan(2);
      const lines = new Set(rim.map((e) => rub.inherited(e, "stroke", 0) as string));
      const holds = (behind: string) =>
        Math.max(...[...lines, coat].map((color) => contrast(color, behind)));
      expect(Math.min(holds("#ffffff"), holds("#0d1117")), morph).toBeGreaterThan(3);
      expect(holds(colorOf(rub, TRUNK)), morph).toBeGreaterThan(2.2);
    }
    expect(light.blond).toBeGreaterThan(0.45);
    expect(light.dark).toBeLessThan(Math.min((light.brown as number) / 2, 0.07));
  });

  it("rests upright on the tree as at 0 s, and with the head raised to the salmon as at 2.35 s", () => {
    for (const [p, t] of [[pose("rub"), 0] as const, [pose("fish"), 2.35] as const])
      for (const e of p.all("path,circle").filter((e) => p.painted(e, "rest")))
        p.matrix(e, "rest").forEach((n, i) =>
          expect(n).toBeCloseTo(p.matrix(e, t)[i] as number, 3),
        );
  });
});
