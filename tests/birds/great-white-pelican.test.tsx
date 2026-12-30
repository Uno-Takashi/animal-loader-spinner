import { describe, expect, it } from "vitest";
import {
  GREAT_WHITE_PELICAN_INFO,
  GreatWhitePelicanSpinner,
} from "../../src/birds/great-white-pelican";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  colorAt,
  crossings,
  dense,
  distance,
  distanceTo,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jointOf,
  jolt,
  lengthOf,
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
  strokesOf,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(GreatWhitePelicanSpinner);
const SCOOP = poseOf(setup({}).frame);
const YAWN = poseOf(setup({ behavior: "yawn" }).frame);
const BOTH = [SCOOP, YAWN] as const;
const CYCLE = moments(5);
const ALWAYS: Time[] = ["rest", ...CYCLE];

/** The bird is drawn as a rim, in its colors above the water, and paler below it. */
const BIRD = ".rs-pl-rim + .rs-pl-q";
const part = (name: string) => `${BIRD} .rs-pl-${name}`;
const LID = part("h > .rs-pl-li");
const JAW = part("j > .rs-pl-li");
const HINGE = part("j");
const POUCH = part("po");
const INSIDE = part("in");
const HOOK = part("na");
/** The red edge of the upper half. */
const EDGE = part("h > .rs-pl-gr");

const EYE = part("ey");
const HEAD = part("h > .rs-pl-bo:not(.rs-pl-cr)");
const TRUNK = part("tr");
const TAIL = part("ta");
/** The neck without its base, which is apart from it. */
const NECK = `${BIRD} > .rs-pl-br + .rs-pl-n1`;
const STREAMS = ".rs-pl-st";
const SPLASH = ".rs-pl-dr";
const WATER = SCOOP.box(".rs-pl-su", 0).y;

const hinge = (p: Pose, t: Time) => jointOf(p, HINGE, t);
/** The end of the upper or the lower half of the bill. */
const tip = (p: Pose, half: string, t: Time) => farthest(outline(p, half, t), hinge(p, t));
/** Which way a half of the bill points: 0 is level, 90 straight down. */
const aim = (p: Pose, half: string, t: Time) => slopeOf(hinge(p, t), tip(p, half, t));
const gape = (p: Pose, t: Time) => turnBetween(aim(p, LID, t), aim(p, JAW, t));
/** How far the pouch or the inside of the mouth reaches from the lower half of the bill. */
const depth = (p: Pose, bag: string, t: Time) => {
  const line = dense([hinge(p, t), tip(p, JAW, t)]);
  return Math.max(...outline(p, bag, t).map((q) => distanceTo(line, q)));
};
const deepest = (p: Pose, bag: string, t: Time) =>
  maxBy(outline(p, bag, t), (q) => distanceTo(dense([hinge(p, t), tip(p, JAW, t)]), q));
/** The joints of the neck from its base to the head. */
const neck = (p: Pose, t: Time): Point[] =>
  p.all([NECK, part("n"), part("h")].join()).map((e) => jointOf(p, e, t));
const SWELL = Math.max(...CYCLE.map((t) => depth(SCOOP, POUCH, t)));
/** The first moment at which the pouch is full. */
const FULL = CYCLE.find((t) => depth(SCOOP, POUCH, t) > 0.99 * SWELL)!;
/** While the water runs out. */
const DRAIN = moments(5, 0.02).filter((t) => SCOOP.opacity(STREAMS, t) > 0.05);
const between = (value: number, least: number, most: number, what?: string) => {
  expect(value, what).toBeGreaterThan(least);
  expect(value, what).toBeLessThan(most);
};

describe("Great white pelican", () => {
  describeSpinnerContract(GreatWhitePelicanSpinner, GREAT_WHITE_PELICAN_INFO, {
    spec: "130-great-white-pelican",
    scientificName: "Pelecanus onocrotalus",
    behaviors: { scoop: 5, yawn: 5 },
    morphs: ["adult", "breeding", "juvenile"],
    primary: "body",
    secondary: "pouch",
    paper: ["line", "lip", "skin", "inside", "pouch", "foam"],
  });

  it("FR-001: afloat from the side, facing right, paddling with one webbed foot after the other", () => {
    for (const p of BOTH) {
      for (const t of ALWAYS) {
        const { right, top, bottom, width, height } = p.box(TRUNK, t);
        expect(top).toBeLessThan(WATER - 15);
        between(bottom, WATER + 5, WATER + 15);
        expect(width).toBeGreaterThan(1.3 * height);
        expect(tip(p, HOOK, t)[0], "facing right").toBeGreaterThan(right + 5);
        for (const foot of p.all(".rs-pl-under .rs-pl-l2"))
          expect(p.painted(foot, t)?.top, "a foot in the water").toBeGreaterThan(WATER);
      }
      const feet = p.all(part("l2"));
      expect(feet).toHaveLength(2);
      const swing = (foot: Element, t: Time) =>
        turnOf(p.matrix(foot, t)) - turnOf(p.matrix(BIRD, t));
      for (const foot of feet)
        expect(spread(moments(1).map((t) => swing(foot, t)))).toBeGreaterThan(60);
      for (const t of [0, 0.5]) expect(swing(feet[0]!, t) * swing(feet[1]!, t)).toBeLessThan(0);
      expect(
        distance(...(feet.map((foot) => jointOf(p, foot, "rest")) as [Point, Point])),
      ).toBeGreaterThan(3);
      expect(p.box(feet[1]!, 0.25).width, "webbed").toBeGreaterThan(8);
    }
  });

  it("FR-002: a bill 0.6 to 0.8 times as long as the body, flat above, with a red hook at its end", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const length = distance(hinge(p, t), tip(p, HOOK, t));
        const body = p.box(TRUNK, "rest").right - p.box(TAIL, "rest").left;
        between(length / body, 0.6, 0.8);
        expect(distance(tip(p, HOOK, t), tip(p, LID, t))).toBeLessThan(5);
      }
    const lid = strokesOf(SCOOP.all(LID)[0])[0]!;
    const { left, width } = boxOf(lid);
    for (const share of [0.3, 0.45, 0.6, 0.75, 0.9])
      expect(spread(crossings(lid, "x", left + share * width)), "flat").toBeLessThan(4.6);
    const nail = boxOf(strokesOf(SCOOP.all(HOOK)[0])[0]!);
    expect(nail.bottom, "hooked").toBeGreaterThan(
      Math.max(...crossings(lid, "x", left + 0.85 * width)) + 1,
    );
    const [red, green, blue] = channels(paintOf(SCOOP, HOOK));
    expect(red! - Math.max(green!, blue!)).toBeGreaterThan(80);
  });

  it("FR-002: the pouch hangs from the whole lower half of the bill, below it, at every time", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        expect(p.seen(POUCH, "fill", t)).toBe(true);
        const bag = dense(outline(p, POUCH, t));
        for (const share of [0.15, 0.5, 0.95]) {
          const [[x, y], [a, b]] = [hinge(p, t), tip(p, JAW, t)];
          expect(distanceTo(bag, [x + share * (a - x), y + share * (b - y)])).toBeLessThan(4.5);
        }
        between(turnBetween(aim(p, JAW, t), slopeOf(hinge(p, t), deepest(p, POUCH, t))), 3, 90);
        expect(distance(jointOf(p, part("p"), t), hinge(p, t))).toBeLessThan(3);
      }
  });

  it("FR-004: scoop goes under with an opening bill, fills the pouch there, comes up and drains it, then swallows", () => {
    const [low, up] = [WATER + 25, WATER - 25];
    const label = (t: number) => {
      const y = tip(SCOOP, HOOK, t)[1];
      return y > low ? "under" : y < up ? "raised" : "";
    };
    const spells = runs(CYCLE, label).filter(({ is }) => is);
    expect(spells.map(({ is }) => is)).toEqual(["under", "raised"]);
    const under = spells[0]!;
    between(under.to - under.from, 0.7, 1.6);
    // It opens on the way down and closes under water
    const widest = maxBy(CYCLE, (t) => gape(SCOOP, t));
    between(gape(SCOOP, widest), 28, 45);
    between(widest, under.from - 0.3, under.to);
    expect(gape(SCOOP, under.from)).toBeGreaterThan(20);
    for (const t of ["rest", 0, 0.5, ...range(under.to, 4.95, 0.05)] as Time[])
      expect(gape(SCOOP, t)).toBeLessThan(5);
    // The pouch swells only under water
    between(FULL, widest, under.to);
    for (const t of [0, 0.5, widest - 0.2])
      expect(depth(SCOOP, POUCH, t)).toBeLessThan(0.7 * SWELL);
    // It comes up full, and shrinks while the bill hangs steeply with its tip just above the water
    const [first, last] = [DRAIN[0]!, DRAIN.at(-1)!];
    expect(depth(SCOOP, POUCH, first)).toBeGreaterThan(0.95 * SWELL);
    expect(depth(SCOOP, POUCH, last)).toBeLessThan(0.5 * SWELL);
    between(depth(SCOOP, POUCH, "rest") / SWELL, 0.6, 0.95);
    for (const t of [...DRAIN, "rest"] as Time[]) {
      between(aim(SCOOP, LID, t), 45, 65);
      between(tip(SCOOP, HOOK, t)[1], WATER - 6, WATER);
    }
    // Then up to swallow, and down again until the bill hangs beside the neck
    const swallow = maxBy(CYCLE, (t) => -aim(SCOOP, LID, t));
    between(aim(SCOOP, LID, swallow), -30, -8);
    between(swallow - last, 0.3, 1);
    between(aim(SCOOP, LID, 0), 40, 65);
    expect(tip(SCOOP, HOOK, 0)[1]).toBeGreaterThan(WATER - 4);
  });

  it("FR-004: the neck reaches forward and down while the rump rises", () => {
    const [from, to] = [neck(SCOOP, 0).at(-1)!, neck(SCOOP, FULL).at(-1)!];
    expect(to[0] - from[0]).toBeGreaterThan(20);
    expect(to[1] - from[1]).toBeGreaterThan(15);
    expect(SCOOP.box(TAIL, 0).y - SCOOP.box(TAIL, FULL).y).toBeGreaterThan(3);
  });

  it("FR-005: water runs from the edge of the bill while the pouch shrinks, and stops before the swallow", () => {
    const [first, last] = [DRAIN[0]!, DRAIN.at(-1)!];
    expect(DRAIN).toHaveLength(Math.round((last - first) / 0.02) + 1);
    between(last - first, 0.6, 1.3);
    const cover = [POUCH, JAW, LID, HOOK];
    for (const shape of cover)
      expect(isOver(SCOOP.all(shape)[0]!, SCOOP.all(STREAMS)[0]!)).toBe(true);
    for (const t of [...DRAIN, "rest"] as Time[]) {
      const lines = SCOOP.strokes(STREAMS, t);
      expect(lines).toHaveLength(3);
      const near = cover.map((shape) => outline(SCOOP, shape, t));
      const lengths = lines.map((line) => {
        const [from, to] = [line[0]!, line.at(-1)!];
        // Its beginning is behind the bill or right under it, near the end
        const edges = near.flatMap((shape) => crossings(shape, "x", from[0]));
        between(from[1], Math.min(...edges) + 1, Math.max(...edges) + 1.6, `at ${t}`);
        expect(distance(from, tip(SCOOP, HOOK, t))).toBeLessThan(16);
        expect(Math.abs(to[1] - WATER)).toBeLessThan(1.6);
        return WATER - Math.max(from[1], ...edges);
      });
      expect(Math.max(...lengths), `seen at ${t}`).toBeGreaterThan(t === "rest" ? 4 : 2);
    }
    expect(strokeWidth(SCOOP, STREAMS, "rest")).toBeGreaterThan(1);
    expect(YAWN.opacity(STREAMS, 3)).toBe(0);
    // It falls, and a ring spreads under it
    const offset = (t: number) => Number.parseFloat(SCOOP.value(STREAMS, "stroke-dashoffset", t)!);
    expect(offset(0.3)).toBeLessThan(offset(0.1));
    const ring = (t: Time) => SCOOP.box(".rs-pl-rg", t);
    expect(ring(0.9).width).toBeGreaterThan(2 * ring(0.1).width);
    expect(strokeWidth(SCOOP, ".rs-pl-rg", 3.1)).toBeGreaterThan(1);
    expect(distance(middleOf(ring(0.5)), [SCOOP.box(STREAMS, 0.5).x, WATER])).toBeLessThan(5);
  });

  it("FR-005: drops fly up from the water where the bill goes in, and fall back, clear of the head", () => {
    const seen = moments(5, 0.02).filter((t) => SCOOP.opacity(SPLASH, t) > 0.05);
    const drops = (t: Time) => SCOOP.strokes(SPLASH, t).map(middleOf);
    expect(Math.min(...seen.map((t) => SCOOP.box(SPLASH, t).top))).toBeLessThan(WATER - 15);
    for (const t of [seen[0]!, seen.at(-1)!])
      for (const [, y] of drops(t)) between(y, WATER - 3, WATER + 0.5, `at ${t}`);
    const bill = dense(outline(SCOOP, LID, seen[0]!));
    for (const drop of drops(seen[0]!)) expect(distanceTo(bill, drop)).toBeLessThan(6);
    for (const t of seen) {
      expect(tip(SCOOP, HOOK, t)[1]).toBeGreaterThan(WATER);
      for (const drop of SCOOP.strokes(SPLASH, t))
        expect(gapBetween(drop, outline(SCOOP, HEAD, t)), `at ${t}`).toBeGreaterThan(0.5);
    }
  });

  it("FR-006: yawn draws the head back, turns the pouch up between the halves of the bill, then opens again with the pouch hanging", () => {
    const wide = runs(CYCLE, (t) => gape(YAWN, t) > 30).filter(({ is }) => is);
    expect(wide).toHaveLength(2);
    const [one, two] = wide.map(({ from, to }) => (from + to) / 2) as [number, number];
    // First: head back, upper half raised, lower half level, the inside high above it, hardly any bag below
    for (const t of [1.6, "rest"] as Time[]) {
      expect(neck(YAWN, 0).at(-1)![0] - neck(YAWN, t).at(-1)![0]).toBeGreaterThan(15);
      expect(YAWN.box(HEAD, t).bottom, "on the back").toBeGreaterThan(YAWN.box(TRUNK, t).top + 2);
      between(aim(YAWN, LID, t), -45, -25);
      between(aim(YAWN, JAW, t), -5, 20);
      // The lower half rests on the breast, and only its end is free of the inside
      const [[x, y], [a, b]] = [hinge(YAWN, t), tip(YAWN, JAW, t)];
      const breast = outline(YAWN, TRUNK, t);
      expect(gapBetween(outline(YAWN, POUCH, t), breast)).toBe(0);
      for (const share of [0.25, 0.5])
        expect(distanceTo(dense(breast), [x + share * (a - x), y + share * (b - y)])).toBeLessThan(
          4,
        );
      expect(distanceTo(dense(outline(YAWN, INSIDE, t)), [a, b])).toBeGreaterThan(6);
      expect(depth(YAWN, INSIDE, t)).toBeGreaterThan(9);
      expect(depth(YAWN, POUCH, t)).toBeLessThan(6);
      const arch = slopeOf(hinge(YAWN, t), deepest(YAWN, INSIDE, t));
      between(turnBetween(arch, aim(YAWN, JAW, t)), 15, gape(YAWN, t), "between the halves");
      expect(isOver(YAWN.all(LID)[0]!, YAWN.all(INSIDE)[0]!)).toBe(true);
    }
    expect(aim(YAWN, JAW, wide[0]!.from), "hangs, then swings up").toBeGreaterThan(30);
    const [red, green, blue] = channels(paintOf(YAWN, INSIDE));
    expect(red! - Math.max(green!, blue!), "pink").toBeGreaterThan(50);
    between(one, 0.5, 2);
    // It closes in between, then the bag hangs and no inside is seen
    expect(Math.min(...range(one, two, 0.05).map((t) => gape(YAWN, t)))).toBeLessThan(3);
    between(aim(YAWN, LID, two), -25, 0);
    between(aim(YAWN, JAW, two), 25, 50);
    expect(depth(YAWN, POUCH, two)).toBeGreaterThan(15);
    expect(YAWN.seen(INSIDE, "fill", two)).toBe(false);
    for (const t of ALWAYS) expect(SCOOP.seen(INSIDE, "fill", t)).toBe(false);
  });

  it("FR-007: the neck keeps its length, bends along all of it, stays joined to trunk and head, and moves without a jolt", () => {
    for (const p of BOTH) {
      const links = p.all(part("nk"));
      expect(links).toHaveLength(5);
      for (const link of links) expect(strokeWidth(p, link, "rest")).toBeGreaterThan(8);
      expect(paintOf(p, part("nk"), "stroke")).toBe(paintOf(p, TRUNK));
      const long = lengthOf(neck(p, "rest"));
      const bends: number[] = [];
      for (const t of ALWAYS) {
        const line = neck(p, t);
        expect(lengthOf(line)).toBeCloseTo(long, 1);
        expect(isInside(line[0]!, outline(p, TRUNK, t))).toBe(true);
        expect(isInside(line[1]!, outline(p, part("n1 > .rs-pl-bo"), t), 4)).toBe(true);
        const turns = line.slice(2).map((to, i) => slopeOf(line[i + 1]!, to));
        for (const [i, turn] of turns.slice(1).entries())
          expect(Math.abs(turnBetween(turns[i]!, turn))).toBeLessThan(20);
        bends.push(Math.abs(turnBetween(turns[0]!, turns.at(-1)!)));
        // Each piece is a round line from joint to joint
        for (const [i, link] of links.entries()) {
          const [from, to] = [outline(p, link, t)[0]!, outline(p, link, t).at(-1)!];
          expect(distance(from, line[i + 1]!) + distance(to, line[i + 2]!)).toBeLessThan(0.1);
        }
        expect(isInside(line.at(-1)!, outline(p, HEAD, t))).toBe(true);
      }
      expect(Math.max(...bends), "bends").toBeGreaterThan(55);
      const moves = (t: number) => tip(p, HOOK, (t + 5) % 5);
      for (const t of CYCLE) expect(jolt(moves, t), `at ${t}`).toBeLessThan(25);
    }
  });

  it("FR-003, FR-008: the colors of the adult, of the breeding bird and of the juvenile", () => {
    const look = (morph: "adult" | "breeding" | "juvenile") => {
      const p = poseOf(setup({ morph }).frame);
      const yellow = (name: string) => {
        const [red, green, blue] = channels(paintOf(p, name));
        return red! > green! && green! > blue! + 60;
      };
      const crest = overhang(outline(p, part("cr"), "rest"), outline(p, HEAD, "rest"));
      return { p, yellow, crest, of: (name: string) => paintOf(p, name) };
    };
    const [adult, breeding, juvenile] = [look("adult"), look("breeding"), look("juvenile")];
    // White, a grayer wing, yellow pouch, blue-gray bill, pink skin round a dark eye
    expect(Math.min(...channels(adult.of(TRUNK)))).toBeGreaterThan(230);
    expect(channelSum(adult.of(part("wi")))).toBeLessThan(channelSum(adult.of(TRUNK)) - 40);
    const [red, green, blue] = channels(adult.of(part("sk")));
    expect(red! - green!).toBeGreaterThan(50);
    expect(blue!).toBeGreaterThan(green!);
    // The crest leaves the head at the nape only, not at the throat, and does not lie on the wing
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const [crest, head, wing] = ["cr", "h > .rs-pl-bo", "wi"].map((name) =>
          outline(p, part(name), t),
        ) as [Point[], Point[], Point[]];
        for (const q of dense(crest).filter((place) => !isInside(place, head))) {
          expect(distance(q, hinge(p, t)), `at ${t}`).toBeGreaterThan(11);
          const deep = isInside(q, wing) ? distanceTo(dense(wing), q) : 0;
          expect(deep, `at ${t}`).toBeLessThan(2);
        }
      }
    for (const { p, of } of [adult, breeding, juvenile]) {
      expect(channelSum(of(part("dk")))).toBeLessThan(200);
      expect(channelSum(of(EYE))).toBeLessThan(150);
      const at = p.box(EYE, 0);
      expect(isInside([at.x, at.y], outline(p, part("sk"), 0), 2)).toBe(true);
      expect(colorAt(p, [at.x, at.y], 0), "the eye is on top").toBe(of(EYE));
      const { left, top } = p.box(part("dk"), 0);
      expect(colorAt(p, [left + 3, top + 3], 0), "black at the end").toBe(of(part("dk")));
      expect(of(part("cr"))).toBe(of(TRUNK));
      expect(strokeWidth(p, p.all(".rs-pl-rim path")[0]!, 0)).toBeGreaterThan(1.5);
      expect(p.box(part("dk"), 0).left).toBeLessThan(p.box(part("wi"), 0).left + 5);
      expect(p.box(part("cr"), 0).left).toBeLessThan(p.box(part("sk"), 0).left - 8);
    }
    for (const { yellow, of } of [adult, breeding]) {
      expect(yellow(POUCH)).toBe(true);
      const [r, , b] = channels(of(LID));
      expect(b!).toBeGreaterThan(r! + 20);
    }
    // Breeding: rosy, a yellow breast, orange skin, a longer crest
    const [rose, , rest] = channels(breeding.of(TRUNK));
    expect(rose! - rest!).toBeGreaterThan(35);
    expect(breeding.yellow(part("br"))).toBe(true);
    // At the front, and seen while the bill is up
    const patch = breeding.p.box(part("br"), 4);
    expect(breeding.p.box(TRUNK, 4).right - patch.right).toBeLessThan(2);
    expect(colorAt(breeding.p, middleOf(patch), 4)).toBe(breeding.of(part("br")));
    expect(chroma(breeding.of(POUCH))).toBeGreaterThan(chroma(adult.of(POUCH)) + 10);
    expect(adult.of(part("br"))).toBe(adult.of(TRUNK));
    expect(breeding.yellow(part("sk"))).toBe(true);
    expect(breeding.crest).toBeGreaterThan(1.4 * adult.crest);
    // Juvenile: brown, darker wings, breast and belly pale, bill, pouch, skin and feet gray, a shorter crest
    const [r, g, b] = channels(juvenile.of(TRUNK));
    expect(r! > g! + 15 && g! > b! + 15).toBe(true);
    expect(channelSum(juvenile.of(part("wi")))).toBeLessThan(channelSum(juvenile.of(TRUNK)));
    for (const pale of [part("be"), part("br")])
      expect(channelSum(juvenile.of(pale))).toBeGreaterThan(channelSum(juvenile.of(TRUNK)) + 150);
    const feet = [`${BIRD} > .rs-pl-l1 .rs-pl-l2`, part("fa .rs-pl-l2")];
    for (const gray of [LID, POUCH, part("sk"), HOOK, ...feet])
      expect(chroma(juvenile.of(gray)), gray).toBeLessThan(25);
    expect(juvenile.crest).toBeLessThan(0.8 * adult.crest);
  });

  it("FR-009: below the water the same bird is seen, paler, and the water is blue in color, a line in mono", () => {
    for (const mono of [false, true]) {
      const p = poseOf(setup(mono ? MONO : {}).frame);
      for (const t of [0, FULL, 3]) {
        const painted = (group: string) =>
          p.all(`${group} path`).flatMap((e) => p.painted(e, t) ?? []);
        expect(Math.max(...painted(BIRD).map(({ bottom }) => bottom))).toBeCloseTo(WATER, 0);
        expect(Math.min(...painted(".rs-pl-under").map(({ top }) => top))).toBeCloseTo(WATER, 0);
        expect(p.box(".rs-pl-under .rs-pl-po", t)).toEqual(p.box(POUCH, t));
      }
      between(p.opacity(".rs-pl-under", 0), 0.5, 0.9);
      expect(p.seen(".rs-pl-wa", "fill", 0)).toBe(!mono);
      expect(strokeWidth(p, ".rs-pl-su", 0)).toBeLessThan(2);
    }
    expect(SCOOP.box(".rs-pl-wa", 0).top).toBeCloseTo(WATER);
    const [red, , blue] = channels(paintOf(SCOOP, ".rs-pl-wa"));
    expect(blue! - red!).toBeGreaterThan(60);
    const bill = paintOf(SCOOP, ".rs-pl-under .rs-pl-li");
    expect(contrast(bill, paintOf(SCOOP, ".rs-pl-wa")), "the bill is seen").toBeGreaterThan(2);
  });

  it("FR-010: in mono an ink outline holds the paper pouch, and the inside of the mouth", () => {
    for (const [behavior, bag, times] of [
      ["scoop", POUCH, [0, FULL, 3, "rest"]],
      ["yawn", INSIDE, [1.6, "rest"]],
    ] as const) {
      const p = poseOf(setup({ ...MONO, behavior }).frame);
      for (const t of times) {
        expect(paintOf(p, bag, "fill", t)).toBe(MONO.secondaryColor);
        expect(paintOf(p, bag, "stroke", t)).toBe(MONO.color);
        expect(strokeWidth(p, bag, t)).toBeGreaterThan(2);
      }
      // The red edge of the bill is a line of paper that ends before the hook
      expect(paintOf(p, EDGE, "stroke")).toBe(MONO.secondaryColor);
      expect(paintOf(p, HOOK)).toBe(MONO.color);
      expect(gapBetween(outline(p, EDGE, 0), outline(p, HOOK, 0))).toBeGreaterThan(1);
      // Under water it would cut the thin bill in two, and paper skin would cut it off
      expect(p.seen(EDGE.replace(BIRD, ".rs-pl-under"), "stroke", 1.4)).toBe(false);
      expect(p.value(".rs-pl-under .rs-pl-sk", "fill", 1.4)).toBe(MONO.color);
    }
    expect(contrast(paintOf(SCOOP, POUCH), paintOf(SCOOP, TRUNK))).toBeGreaterThan(1.4);
  });

  it("FR-011: the wing stays folded on the back", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const [wing, trunk] = [p.box(part("wi"), t), p.box(TRUNK, t)];
        expect(trunk.top - wing.top).toBeLessThan(6);
        expect(wing.width).toBeLessThan(1.2 * trunk.width);
      }
  });
});
