import { describe, expect, it } from "vitest";
import { RACCOON_INFO, RaccoonSpinner } from "../../src/mammals/raccoon";
import { DARK } from "../../src/stories/theme";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  expectPlanted,
  isInside,
  isOver,
  maxBy,
  moments,
  outline,
  painter,
  poseOf,
  quantity,
  range,
  runs,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(RaccoonSpinner);
type Behavior = "feel" | "descend";
type Pair<T> = [left: T, right: T];
const BOTH = ["feel", "descend"] as const;
const CYCLE = moments(4, 0.05);
const TIMES: Time[] = ["rest", ...CYCLE];
/** The group of each behavior, the head in it and its trunk. */
const AT = { feel: ".rs-rc-sit", descend: ".rs-rc-down" };
const HEAD = { feel: ".rs-rc-sit .rs-rc-h", descend: ".rs-rc-down .rs-rc-h" };
const FEET = ".rs-rc-sit > .rs-rc-pw, .rs-rc-sit > g > .rs-rc-pw";
const HANDS = ".rs-rc-wt .rs-rc-pw";
const FINGERS = ".rs-rc-wt .rs-rc-fi";
const TRUNK = { feel: ".rs-rc-bo > .rs-rc-f", descend: ".rs-rc-bd > .rs-rc-f" };

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
const middle = (points: Point[]): Point => [boxOf(points).x, boxOf(points).y];
const gap = (some: Point[], others: Point[]) =>
  Math.min(...some.flatMap((p) => others.map((q) => distance(p, q))));
/** How much of an outline lies in another one, from 0 to 1. */
const within = (points: Point[], around: Point[]) =>
  points.filter((p) => isInside(p, around)).length / points.length;

/** A paw: the point its fingers come from, and their tips. */
function pawOf(pose: Pose, fingers: Element) {
  const lines = strokesOf(fingers);
  return {
    long: lines.map((line) => distance(line.at(-1) as Point, [0, 0])),
    root: (t: Time) => pose.point(fingers, [0, 0], t),
    tips: (t: Time) => lines.map((line) => pose.point(fingers, line.at(-1) as Point, t)),
  };
}
type Paw = ReturnType<typeof pawOf>;

function watch(behavior: Behavior, props = {}) {
  const pose = poseOf(setup({ behavior, ...props }).frame);
  /** The two parts a selector finds, the left one first, as seen from the front. */
  const pair = (selector: string) => {
    const parts = pose.all(selector);
    expect(parts, selector).toHaveLength(2);
    return parts.sort((a, b) => pose.box(a, "rest").x - pose.box(b, "rest").x) as Pair<Element>;
  };
  return {
    pose,
    pair,
    skull: (t: Time) => outline(pose, `${HEAD[behavior]} > .rs-rc-f`, t),
    trunk: (t: Time) => outline(pose, TRUNK[behavior], t),
    hands: () => pair(FINGERS).map((fingers) => pawOf(pose, fingers)) as Pair<Paw>,
    /** The forelegs or the hind legs on the tree, each with its paw. */
    legs: (limb: "fo" | "hi") =>
      pair(`.rs-rc-${limb}`).map((leg) => {
        const fingers = leg.parentElement?.querySelector(".rs-rc-fi") as Element;
        return { ...pawOf(pose, fingers), leg };
      }),
    /** Less than 1 inside the pool. */
    share([a, b]: Point) {
      const { x: u, y: v, width, height } = pose.box(".rs-rc-wa", "rest");
      return Math.hypot((a - u) / (width / 2), (b - v) / (height / 2));
    },
  };
}
type Raccoon = ReturnType<typeof watch>;
type Painter = ReturnType<typeof painter>;

describe("Raccoon", () => {
  describeSpinnerContract(RaccoonSpinner, RACCOON_INFO, {
    spec: "116-raccoon",
    scientificName: "Procyon lotor",
    behaviors: { feel: 4, descend: 4 },
    morphs: ["gray", "dark", "blond", "albino"],
    primary: "body",
    secondary: "pale",
    paper: ["pale", "band", "iris", "edge", "shell", "rim"],
    leavesFrame: ".rs-rc-tr,.rs-rc-bk", // the tree and its bark run on
  });

  it("FR-001: a broad head with cheek tufts, seen from the front, the same in both behaviors", () => {
    const { pose, skull, trunk } = watch("feel");
    const points = skull("rest");
    const box = boxOf(points);
    expect(box.width / boxOf(trunk("rest")).width).toBeGreaterThan(0.85);
    expect(box.width / box.height).toBeGreaterThan(1.2);
    // The same on both sides: every point of the outline has one across the middle line
    const axis = pose.box(`${HEAD.feel} > .rs-rc-no`, "rest").x;
    for (const [u, v] of points) expect(gap([[2 * axis - u, v]], points)).toBeLessThan(1);
    // A tuft is a corner that stands out farther than what is above and below it
    const right = points.filter((p) => x(p) > axis && y(p) > box.y);
    const tufts = right.filter((p, i) => {
      const [before, after] = [right[i - 1], right[i + 1]];
      return before && after && x(p) > x(before) && x(p) > x(after);
    });
    expect(tufts.length).toBeGreaterThanOrEqual(2);
    const [one, other] = BOTH.map((behavior) => pose.all(HEAD[behavior])[0]?.innerHTML);
    expect(one).toBe(other);
  });

  it("FR-001, FR-012: round ears apart from each other, a dark middle in a pale rim", () => {
    const { pose, pair, skull } = watch("feel");
    const ears = ["f", "pa", "er"].map((ring) => pair(`${HEAD.feel} ellipse.rs-rc-${ring}`));
    const [left, right] = (ears[0] as Pair<Element>).map((ear) => pose.box(ear, "rest"));
    expect((right?.left as number) - (left?.right as number)).toBeGreaterThan(left?.width ?? 99);
    const [back, rim, inner] = ears.map((ear) => ear[0]) as [Element, Element, Element];
    expect(isOver(rim, back) && isOver(inner, rim)).toBe(true);
    for (const side of [0, 1] as const) {
      const [ear = [], pale = [], dark = []] = ears.map((e) => outline(pose, e[side], "rest"));
      expect(boxOf(ear).width / boxOf(ear).height).toBeGreaterThan(0.75);
      expect(boxOf(ear).top).toBeLessThan(boxOf(skull("rest")).top - 4);
      expect([within(pale, ear), within(dark, pale)]).toEqual([1, 1]);
    }
    const paint = painter(setup().frame);
    expect(contrast(paint("ellipse.rs-rc-pa"), paint(".rs-rc-er"))).toBeGreaterThan(4.5);
  });

  it("FR-002: a dark mask over both eyes and up the forehead, between pale brows and a pale muzzle", () => {
    const { pose, skull, pair } = watch("feel");
    const [face, muzzle] = pose.all(`${HEAD.feel} > .rs-rc-pa`) as Pair<Element>;
    const [mask, nose] = ["mk", "no"].map(
      (part) => pose.all(`${HEAD.feel} > .rs-rc-${part}`)[0],
    ) as Pair<Element>;
    const { top } = boxOf(skull("rest"));
    const area = outline(pose, mask, "rest");
    for (const eye of pair(`${HEAD.feel} .rs-rc-ir`)) {
      const box = pose.box(eye, "rest");
      expect(within(outline(pose, eye, "rest"), area)).toBe(1);
      // Upward from the eye: the mask, then the brow, then the fur
      const [paleTop, maskTop] = [outline(pose, face, "rest"), area].map((line) =>
        Math.min(...line.filter((p) => Math.abs(x(p) - box.x) < 1).map(y)),
      ) as Pair<number>;
      expect(maskTop - paleTop).toBeGreaterThan(4);
      expect(paleTop).toBeGreaterThan(top);
    }
    const stripe = area.filter((p) => y(p) < top + 3);
    expect(stripe.length).toBeGreaterThan(1);
    expect(spread(stripe.map(x))).toBeLessThan(6);
    expect(isOver(mask, face) && isOver(muzzle, mask) && isOver(nose, muzzle)).toBe(true);
    // The mask runs down to the nose
    expect(within(outline(pose, nose, "rest"), outline(pose, muzzle, "rest"))).toBeGreaterThan(0.7);
    const paint = painter(setup().frame);
    const [dark, pale, fur] = [paint(".rs-rc-mk"), paint(".rs-rc-pa"), paint(".rs-rc-f")];
    for (const mark of [dark, paint(".rs-rc-no")]) expect(channelSum(mark)).toBeLessThan(180);
    expect(channelSum(pale)).toBeGreaterThan(channelSum(fur) + 200);
    expect(contrast(dark, fur)).toBeGreaterThan(3);
  });

  it.each(BOTH)("FR-003: %s: five to seven dark rings in sight, a thick tail", (behavior) => {
    const { pose } = watch(behavior);
    const [dark, pale, rims, fur] = ["tl", "bn", "ri", "f"].map((name) =>
      pose.all(`${AT[behavior]} .rs-rc-${name}`),
    ) as [Element[], Element[], Element[], Element[]];
    const tip = dark.at(-1) as Element;
    for (const ring of [...dark, ...pale]) expect(pose.seen(ring, "fill", "rest")).toBe(true);
    // The bands from the root to the tip, each over the next dark ring
    pale.reverse();
    for (const [i, band] of pale.entries()) expect(isOver(band, dark[i + 1] as Element)).toBe(true);
    const feet = behavior === "feel" ? pose.all(FEET) : [];
    const covers = [...fur, ...feet].filter((part) => isOver(part, tip));
    for (const t of TIMES) {
      const end = outline(pose, tip, t);
      const bands = pale.map((band) => middle(outline(pose, band, t)));
      const rings = bands.map((band, i) => middle([band, bands[i + 1] ?? middle(end)]));
      const seen = (spots: Point[]) =>
        spots.filter((p) => !covers.some((part) => isInside(p, outline(pose, part, t)))).length;
      expect(seen(rings), `${t}`).toBeGreaterThanOrEqual(5);
      expect(seen(rings), `${t}`).toBeLessThanOrEqual(7);
      // One band fewer: dark both at the back and at the tip
      expect(seen(bands), `${t}`).toBe(seen(rings) - 1);
      const clear = Math.min(...rims.map((rim) => gap(end, pose.strokes(rim, t).flat())));
      expect(clear, `${t}`).toBeGreaterThan(strokeWidth(pose, rims[0] as Element, t) / 2);
    }
    expect(spread(CYCLE.map((t) => pose.box(tip, t).x))).toBeGreaterThan(3);
    const [a, b] = pose.matrix(dark[0] as Element, 0);
    expect(boxOf(strokesOf(dark[0])[0] as Point[]).height * Math.hypot(a, b)).toBeGreaterThan(9);
  });

  it("FR-004: sits on two hind feet on the bank, at the far edge of the water", () => {
    const { pose, trunk, pair, share } = watch("feel");
    const body = boxOf(trunk("rest"));
    expect(Math.abs(body.bottom - pose.box(".rs-rc-wa", "rest").top)).toBeLessThan(3);
    for (const [i, foot] of pair(FEET).entries()) {
      const box = pose.box(foot, 0);
      for (const t of CYCLE) expect(pose.box(foot, t)).toEqual(box);
      expect(box.bottom).toBeGreaterThan(body.bottom);
      expect(i ? box.left - body.x : body.x - box.right).toBeGreaterThan(0);
      // The toes at most reach over the edge
      for (const p of outline(pose, foot, 0)) expect(share(p)).toBeGreaterThan(0.7);
    }
  });

  it("FR-004: forelegs from the trunk, five long fingers on each hand, under the surface and seen in it", () => {
    const { pose, pair, trunk, hands, share } = watch("feel");
    for (const { long, tips } of hands()) {
      expect(long).toHaveLength(5);
      expect(Math.min(...long)).toBeGreaterThan(6);
      for (const t of TIMES) for (const p of tips(t)) expect(share(p), `${t}`).toBeLessThan(1);
    }
    for (const arm of pair(".rs-rc-arm > .rs-rc-f"))
      for (const t of TIMES) {
        const line = outline(pose, arm, t);
        const { top } = boxOf(line);
        const upper = line.filter((p) => y(p) > top + 6 && y(p) < top + 16);
        expect(isInside(middle(upper), trunk(t)), `${t}`).toBe(true);
      }
    const [water] = pose.all(".rs-rc-wa") as [Element];
    for (const hand of pair(FINGERS)) expect(isOver(hand, water)).toBe(true);
    for (const { id: morph } of RACCOON_INFO.morphs) {
      const paint = painter(setup({ morph }).frame);
      const hand = paint(HANDS);
      expect(contrast(hand, paint(".rs-rc-wt .rs-rc-ri")), morph).toBeGreaterThan(1.8);
      // Under water no lighter than the feet on the bank
      expect(channelSum(hand)).toBeLessThan(channelSum(paint(FEET)));
    }
  });

  it("FR-005: three rubs, one hand up while the other goes down, then the hands part, search and come back", () => {
    const [left, right] = watch("feel").hands();
    const apart = (t: number) => x(right.root(t)) - x(left.root(t));
    // From the first rub on, when both hands are back
    const cycle = range(0.3, 4.25, 0.05);
    const phases = runs(cycle, (t) => apart(t % 4) > 13);
    expect(phases.map(({ is }) => is)).toEqual([false, true, false]);
    expect(Math.max(...CYCLE.map(apart))).toBeGreaterThan(18);
    // Each hand is ahead of the other three times before they part, by a good part of its length
    const lead = (t: number) => {
      const ahead = y(left.root(t % 4)) - y(right.root(t % 4));
      return Math.abs(ahead) < 4 ? 0 : Math.sign(ahead);
    };
    const turns = runs(cycle, lead).filter(({ is, to }) => is && to < (phases[1]?.from ?? 0));
    expect(turns.map(({ is }) => is)).toEqual([1, -1, 1, -1, 1, -1]);
    for (const [{ root, tips }, from] of [
      [left, 2.8],
      [right, 3.2],
    ] as const) {
      // Drawn in for the rubs, spread while they are apart, and never still
      const open = (t: number) => boxOf(tips(t)).width;
      const widest = maxBy(CYCLE, open);
      expect(open(widest)).toBeGreaterThan(1.15 * Math.max(...range(0.4, 2, 0.1).map(open)));
      expect(apart(widest)).toBeGreaterThan(13);
      expect(spread(range(from, from + 0.64, 0.08).map((t) => y(root(t))))).toBeGreaterThan(2);
    }
  });

  it("FR-005: a find in the water between the hands, over one and under the other, never covered", () => {
    const { pose, pair, hands, share } = watch("feel");
    const [left, right] = hands();
    const [find] = pose.all(".rs-rc-sh") as [Element];
    const [under, over] = pair(FINGERS);
    expect(isOver(find, under) && isOver(over, find)).toBe(true);
    for (const t of TIMES) {
      const shell = outline(pose, find, t);
      expect(share(middle(shell)), `${t}`).toBeLessThan(1);
      expect(x(middle(shell)), `${t}`).toBeGreaterThan(x(left.root(t)) - 3);
      expect(x(middle(shell)), `${t}`).toBeLessThan(x(right.root(t)));
      const free = shell.filter((p) => gap([p], pose.strokes(over, t).flat()) > 3);
      expect(free.length / shell.length, `${t}`).toBeGreaterThan(0.25);
      // In touch with both hands while they rub
      if (t === "rest" || t < 2.2)
        for (const hand of [under, over])
          expect(gap(shell, pose.strokes(hand, t).flat()), `${t}`).toBeLessThan(2.5);
    }
    const paint = painter(setup().frame);
    expect(contrast(paint(".rs-rc-sh"), paint(".rs-rc-wt .rs-rc-ri"))).toBeGreaterThan(1.4);
    const turn = (t: number) => Math.sign(Math.round(turnOf(pose.matrix(find, t)) / 4));
    expect([0, 0.4, 0.8, 1.2, 1.6, 2, 3.2].map(turn)).toEqual([-1, 1, -1, 1, -1, 1, 0]);
  });

  it("FR-006: the eyes stay level, the head tilts, the eyes blink once behind lines for lids", () => {
    const { pose, pair, skull } = watch("feel");
    const [irises, pupils] = [pair(`${HEAD.feel} .rs-rc-ir`), pair(`${HEAD.feel} .rs-rc-pu`)];
    for (const [i, iris] of irises.entries())
      for (const t of TIMES) {
        const pupil = pupils[i] as Element;
        // In the coordinates of the head the pupil stays as high as the middle of the eye at rest
        const [, , , , , dy] = pose.matrix(pupil, t, HEAD.feel);
        expect(Number(pupil.getAttribute("cy")) + dy).toBeCloseTo(Number(iris.getAttribute("cy")));
        expect(within(outline(pose, pupil, t), outline(pose, iris, t))).toBe(1);
      }
    const tilt = CYCLE.map((t) => turnOf(pose.matrix(HEAD.feel, t)));
    expect(Math.min(...tilt)).toBeLessThan(-3);
    expect(Math.max(...tilt)).toBeGreaterThan(3);
    // The face stays up: the head does not sink
    expect(spread(CYCLE.map((t) => boxOf(skull(t)).y))).toBeLessThan(4);
    const lids = `${HEAD.feel} > .rs-rc-li`;
    const fine = moments(4, 0.02);
    const isOpen = (t: Time) => pose.opacity(`${HEAD.feel} .rs-rc-ey`, t) > 0.5;
    const phases = runs(fine, isOpen);
    expect(phases.map(({ is }) => is)).toEqual([true, false, true]);
    for (const t of ["rest" as const, ...fine])
      expect(pose.seen(lids, "stroke", t), `${t}`).toBe(!isOpen(t));
    const shut = phases[1]?.from as number;
    const eyes = irises.map((iris) => middle(outline(pose, iris, shut)));
    const lines = pose.strokes(lids, shut).map(middle);
    expect(lines).toHaveLength(2);
    for (const [i, lid] of lines.entries()) expect(distance(lid, eyes[i] as Point)).toBeLessThan(3);
  });

  it("FR-007: every second a ring starts where a foreleg enters the water, spreads and fades", () => {
    const { pose, pair, share } = watch("feel");
    // The lines of the water around the two wrists
    const wrists = pair(".rs-rc-ws");
    for (const line of wrists) expect(pose.seen(line, "stroke", 0)).toBe(true);
    const births = pose.all(".rs-rc-rp").flatMap((ring, i) => {
      const width = (t: number) => pose.box(ring, t % 4).width;
      const clear = (t: number) => pose.opacity(ring, t % 4);
      // A ring that is narrower than just before is a new one
      const starts = CYCLE.filter((t) => width(t) < width(t + 3.95));
      for (const t of starts) {
        expect(clear(t)).toBeLessThan(0.3);
        expect(clear(t + 0.5)).toBeGreaterThan(0.9);
        expect(clear(t + 1.9)).toBeLessThan(0.3);
        expect(width(t + 1.9)).toBeGreaterThan(2.5 * width(t));
        for (const p of outline(pose, ring, (t + 1.9) % 4)) expect(share(p)).toBeLessThan(1);
        const [born, wrist] = [pose.box(ring, t), pose.box(wrists[i as 0 | 1], t)];
        expect(Math.abs(wrist.x - born.x), `${t}`).toBeLessThan(born.width / 5);
        expect(Math.abs(wrist.y - born.y), `${t}`).toBeLessThan(born.height);
      }
      return starts;
    });
    expect(births.sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
  });

  it("FR-008: head below and upright, rump and tail above, forepaws down, toes of the hind feet up", () => {
    const { pose, skull, trunk, legs } = watch("descend");
    const tip = pose.all(".rs-rc-down .rs-rc-tl").at(-1) as Element;
    const [fore, hind] = [legs("fo"), legs("hi")];
    for (const t of TIMES) {
      const [face, body] = [boxOf(skull(t)), boxOf(trunk(t))];
      const eyes = pose.box(`${HEAD.descend} .rs-rc-ey`, t);
      expect(face.bottom).toBeGreaterThan(body.bottom + 5);
      expect(eyes.y).toBeLessThan(pose.box(`${HEAD.descend} > .rs-rc-no`, t).y);
      expect(pose.box(tip, t).y).toBeLessThan(body.top - 10);
      for (const { tips, root } of fore)
        expect(Math.min(...tips(t).map(y))).toBeGreaterThan(Math.max(y(root(t)), face.y + 10));
      for (const { tips, root } of hind)
        expect(Math.max(...tips(t).map(y))).toBeLessThan(Math.min(y(root(t)), body.top + 3));
    }
  });

  it("FR-009: one paw steps at a time, left and right in turn, the others hold on to the passing bark", () => {
    const { pose, trunk, legs } = watch("descend");
    const paws = [...legs("fo"), ...legs("hi")];
    const steps = (paw: Paw, t: number) => y(paw.root((t + 0.05) % 4)) > y(paw.root(t)) + 0.01;
    for (const t of CYCLE)
      expect(paws.filter((paw) => steps(paw, t)).length).toBeLessThanOrEqual(1);
    const offset = (t: number) => quantity(pose.value(".rs-rc-bk", "stroke-dashoffset", t) ?? "").n;
    expect(offset(2)).toBeGreaterThan(offset(0) + 10);
    const lows = paws.map((paw) => {
      const holds = runs(CYCLE, (t) => steps(paw, t)).filter(({ is }) => !is);
      const hold = maxBy(holds, ({ from, to }) => to - from);
      expect(hold.to - hold.from).toBeGreaterThan(1.3);
      // The bark moves up: `expectPlanted` reads the first coordinate
      const foot = (t: number): Point => [y(paw.root(t)), x(paw.root(t))];
      expectPlanted(foot, (t) => -offset(t), { ...hold, slack: 0.1 });
      return hold.from % 2;
    }) as [number, number, number, number];
    const [foreLeft, foreRight, hindLeft, hindRight] = lows;
    expect(Math.abs(foreLeft - foreRight)).toBeCloseTo(1);
    expect(Math.abs(hindLeft - hindRight)).toBeCloseTo(1);
    // The shoulder goes down with the forepaw that has just stepped
    const tilt = (t: number) => turnOf(pose.matrix(TRUNK.descend, t));
    expect(tilt(foreRight)).toBeGreaterThan(1);
    expect(tilt(foreLeft)).toBeLessThan(-1);
    // The back is bunched when a hind paw has come down, stretched when a forepaw has
    const back = (t: number) => boxOf(trunk(t)).top;
    const [bunched, stretched] = [lows.slice(2), lows.slice(0, 2)].map((ends) => ends.map(back));
    expect(Math.min(...(bunched ?? []))).toBeGreaterThan(Math.max(...(stretched ?? [])) + 1.5);
  });

  it("FR-009: the paws are on the tree, at the ends of legs that stretch and bend", () => {
    const { pose, legs } = watch("descend");
    const tree = pose.box(".rs-rc-tr", "rest");
    const backs = pose.all(`${AT.descend} ellipse.rs-rc-pw`);
    expect(backs).toHaveLength(2);
    for (const { root, leg } of [...legs("fo"), ...legs("hi")]) {
      const back = backs.filter((part) => leg.parentElement?.contains(part));
      const long = TIMES.map((t) => {
        const [wrist, line] = [root(t), outline(pose, leg, t)];
        expect(Math.abs(x(wrist) - tree.x), `${t}`).toBeLessThan(tree.width / 2);
        const { top, bottom, height } = boxOf(line);
        const end = y(wrist) > 50 ? bottom : top;
        const ankle = boxOf(line.filter((p) => Math.abs(y(p) - end) < 3));
        expect(distance(wrist, [ankle.x, ankle.y]), `${t}`).toBeLessThan(3);
        // The long back of a hind paw goes on behind the leg, not beside it: the line around the leg hides its edge
        const low = back.flatMap((part) => outline(pose, part, t)).filter((p) => y(p) > top);
        for (const p of low)
          expect(Math.abs(x(p) - ankle.x), `${t}`).toBeLessThan(ankle.width / 2 + 0.1);
        return height;
      });
      expect(spread(long)).toBeGreaterThan(4);
    }
  });

  it("FR-010, FR-012: gray fur, darker in dark, sand with a brown mask in blond, no dark mark in albino", () => {
    const [gray, dark, blond, albino] = RACCOON_INFO.morphs.map(({ id: morph }) =>
      painter(setup({ morph }).frame),
    ) as [Painter, Painter, Painter, Painter];
    const [fur, belly, mask, pale] = [".rs-rc-f", ".rs-rc-be", ".rs-rc-mk", ".rs-rc-pa"] as const;
    const [ring, band, ear] = [".rs-rc-tl", ".rs-rc-bn", ".rs-rc-er"] as const;
    const [iris, pupil, nose] = [".rs-rc-ir", ".rs-rc-pu", ".rs-rc-no"] as const;
    for (const of of [gray, dark]) {
      for (const part of [fur, ring, ear]) expect(chroma(of(part)), part).toBeLessThan(15);
      for (const part of [belly, FEET, HANDS]) expect(chroma(of(part)), part).toBeLessThan(28);
      // The bands are buff, between the white of the face and the dark rings
      expect(channelSum(of(band))).toBeLessThan(channelSum(of(pale)) - 100);
      expect(contrast(of(ring), of(band))).toBeGreaterThan(4.5);
    }
    expect(channelSum(dark(fur))).toBeLessThan(0.65 * channelSum(gray(fur)));
    expect(channelSum(dark(belly))).toBeGreaterThan(channelSum(dark(fur)) + 80);
    // Brown and sand: red over green over blue
    for (const part of [fur, mask, ring]) {
      const [r, g, b] = channels(blond(part));
      expect(r, part).toBeGreaterThan(g + 15);
      expect(g, part).toBeGreaterThan(b + 25);
      if (part !== fur) expect(r + g + b).toBeLessThan(channelSum(blond(fur)) - 150);
    }
    expect(channelSum(blond(pupil))).toBeLessThan(120);
    for (const part of [fur, belly, mask, ring, band, pale])
      expect(channelSum(albino(part)), part).toBeGreaterThan(600);
    const pink = [iris, pupil, nose, ear, FEET, HANDS].map((part) => albino(part));
    for (const color of [...pink, blond(nose)]) {
      const [r, g, b] = channels(color);
      expect(r, color).toBeGreaterThan(Math.max(g + 25, b + 20));
      expect(r + g + b, color).toBeGreaterThan(300);
    }
    // The dark rings on a dark page
    for (const of of [gray, dark, blond, albino])
      expect(contrast(of(ring), DARK.background)).toBeGreaterThan(1.5);
  });

  it("FR-011: in mono, paper lines part limbs, hands and trunk, and water and tree are thin lines", () => {
    const paper = MONO.secondaryColor;
    const [feel, climb] = [watch("feel", MONO), watch("descend", MONO)];
    for (const [{ pose }, selector, width] of [
      [feel, ".rs-rc-arm > .rs-rc-f", 1.2],
      [feel, ".rs-rc-sit .rs-rc-ri", 3],
      [climb, `${TRUNK.descend}, .rs-rc-fo, .rs-rc-hi`, 1.2],
      [climb, ".rs-rc-down .rs-rc-ri", 3],
    ] as const)
      for (const part of pose.all(selector)) {
        expect(pose.value(part, "stroke", 0), selector).toBe(paper);
        expect(strokeWidth(pose, part, 0), selector).toBeGreaterThanOrEqual(width);
      }
    for (const fingers of feel.pose.all(".rs-rc-fi")) {
      const rim = fingers.previousElementSibling as Element;
      expect(rim.matches(".rs-rc-ri")).toBe(true);
      expect(strokesOf(rim)).toEqual(strokesOf(fingers));
    }
    const inked = ({ pose }: Raccoon, selector: string, fill?: string) => {
      const [part] = pose.all(selector) as [Element];
      expect(pose.seen(part, "fill", "rest"), selector).toBe(fill !== undefined);
      if (fill) expect(pose.value(part, "fill", "rest"), selector).toBe(fill);
      expect(pose.value(part, "stroke", "rest"), selector).toBe(MONO.color);
      expect(strokeWidth(pose, part, "rest"), selector).toBeLessThanOrEqual(2.5);
    };
    inked(feel, ".rs-rc-sh", paper);
    inked(feel, ".rs-rc-rp");
    inked(climb, ".rs-rc-tr");
    // The head in front of the ink back: paper in a line of ink, ears and all
    inked(climb, `${HEAD.descend} > .rs-rc-f`, paper);
    inked(climb, `${HEAD.descend} ellipse.rs-rc-f`, paper);
    // No line beside a hand to be taken for a finger, no specks of bark or fur, no ground
    for (const [{ pose }, part, paint] of [
      [feel, ".rs-rc-ws", "stroke"],
      [feel, ".rs-rc-wa", "fill"],
      [climb, ".rs-rc-bk", "stroke"],
      [climb, ".rs-rc-ti", "stroke"],
    ] as const)
      for (const line of pose.all(part)) expect(pose.seen(line, paint, 0), part).toBe(false);
  });
});
