import { describe, expect, it } from "vitest";
import { EGG_EATING_SNAKE_INFO, EggEatingSnakeSpinner } from "../../src/reptiles/egg-eating-snake";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  maxBy,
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

const setup = spinnerSetup(EggEatingSnakeSpinner);
const EAT = poseOf(setup({ behavior: "eat-egg" }).frame);
const SMELL = poseOf(setup({ behavior: "smell-egg" }).frame);
const MORPHS = EGG_EATING_SNAKE_INFO.morphs.map(({ id }) => id);

const [EGG, SHELL] = [".rs-ee-e > .rs-ee-eg", ".rs-ee-p > .rs-ee-eg"];
const [SKIN, BANDS, BULGE] = [".rs-ee-v > .rs-ee-sk", ".rs-ee-bd", ".rs-ee-g"];
const [LIP, GUM, LINING, WEDGE] = [".rs-ee-lp", ".rs-ee-lg", ".rs-ee-gu", ".rs-ee-r > .rs-ee-f"];
const [SKULL, UPPER] = [".rs-ee-h > .rs-ee-f", ".rs-ee-h:has(> .rs-ee-f)"];
const [JAW, CHIN] = [".rs-ee-j", ".rs-ee-j > .rs-ee-pl"];
const [IRIS, PUPIL, TONGUE] = [".rs-ee-ir:has(+ .rs-ee-pu)", ".rs-ee-pu", ".rs-ee-t"];
const [BARS, GAPS, SADDLES] = [".rs-ee-ba", ".rs-ee-pa", ".rs-ee-sa"];
const [STRIP, STRIP_SADDLES] = [".rs-ee-tp:not(.rs-ee-ts)", ".rs-ee-ts"];
const [MARKS, LIP_BARS, UPPER_LIP] = [".rs-ee-dk", ".rs-ee-lb", ".rs-ee-h > .rs-ee-f + .rs-ee-pl"];
const LINES = ".rs-ee-l > path";
const TRUNK = '.rs-ee-l > [class^="rs-ee-l"]';

/** The jaws are on their way over the egg. */
const WALK = range(0.8, 2.7, 0.02);
/** The mouth is shut behind the egg and the head lies level. */
const SHUT = 2.94;
/** Every moment of a behavior, and the pose for reduced motion. */
const always = (p: Pose): Time[] => ["rest", ...moments(p === EAT ? 6 : 5, 0.04)];

/** Where the skin over the egg ends on the right: the mouth. */
const edge = (t: Time) => EAT.painted(SKIN, t)?.right ?? 0;
const gape = (p: Pose, t: Time) => turnOf(p.own(JAW, t));
/** How high the bulge is, 1 as long as the egg is whole. */
const thickness = (t: Time) => Math.hypot(EAT.own(BULGE, t)[2], EAT.own(BULGE, t)[3]);
const headX = (t: Time) => EAT.own(UPPER, t)[4];
const tongueOut = (p: Pose, t: Time) => p.seen(TONGUE, "stroke", t);
/** The head with the mouth shut, as it is drawn. */
const HEAD = boxOf([SKULL, CHIN].flatMap((part) => strokesOf(EAT.all(part)[0]).flat()));

/** The body from its end at the head on: the first dash of the thinnest line starts there. */
function body(p: Pose, t: Time): Point[] {
  const group = p.all(".rs-ee-l")[0] as Element;
  let left = -Number.parseFloat(p.value(group, "stroke-dashoffset", t) ?? "");
  const line = outline(p, ".rs-ee-l14", t);
  return line.slice(
    line.findIndex((point, i) => i > 0 && (left -= distance(point, line[i - 1]!)) < 0),
  );
}
const nape = (p: Pose, t: Time) => body(p, t)[0]!;
/** How far the head is turned against the end of the neck. */
function bend(p: Pose, t: Time) {
  const [end, ...neck] = body(p, t) as [Point, ...Point[]];
  const behind = neck.find((point) => distance(point, end) > 6)!;
  return turnOf(p.own(UPPER, t)) - slopeOf(behind, end);
}
/** The dashes of a line that are drawn, and the gaps between them. */
function dashes(line: Element | string) {
  const all = (EAT.value(line, "stroke-dasharray", 0) ?? "").split(" ").map(Number);
  const gaps = all.slice(2, -1).filter((_, i) => i % 2 === 1);
  return { drawn: all.filter((_, i) => i % 2 === 0), gaps, end: sum(all.slice(0, -1)) };
}
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const forks = (p: Pose, t: Time) => p.strokes(TONGUE, t).map((stroke) => stroke.at(-1)!);
/** The first time from `from` on at which something is so. */
const first = (is: (t: number) => boolean, from = 0) =>
  moments(6, 0.02).find((t) => t >= from && is(t)) ?? Number.NaN;

describe("Rhombic egg-eater", () => {
  describeSpinnerContract(EggEatingSnakeSpinner, EGG_EATING_SNAKE_INFO, {
    spec: "122-egg-eating-snake",
    scientificName: "Dasypeltis scabra",
    behaviors: { "eat-egg": 6, "smell-egg": 5 },
    morphs: ["rhombic", "striped", "plain", "red-brown"],
    primary: "body",
    secondary: "saddle",
    paper: ["band", "egg", "iris"],
    // The view moves on to the next egg: it comes in from the right, and the shell waits out of sight on the left
    leavesFrame: ".rs-ee-b-eat-egg .rs-ee-e,.rs-ee-p",
  });

  it("FR-001: the neck rises in an arch over an egg that lies against the slender body", () => {
    const [head, egg] = [EAT.box(SKULL, 0), EAT.box(EGG, 0)];
    const line = body(EAT, 0);
    const arch = minBy(line, ([, y]) => y);
    expect(arch[1]).toBeLessThan(head.top);
    expect(arch[0]).toBeLessThan(head.left);
    expect(head.right).toBeLessThan(egg.x);
    expect(head.bottom).toBeLessThan(egg.y);
    const below = line.filter(([x, y]) => Math.abs(x - egg.x) < 6 && y > egg.y).map(([, y]) => y);
    expect(Math.min(...below) - strokeWidth(EAT, ".rs-ee-l5", 0) / 2).toBeLessThan(egg.bottom + 3);
    expect(Math.min(...below)).toBeGreaterThan(egg.bottom);
  });

  it("FR-001: the body tapers in small steps to a thin tail", () => {
    // From the thinnest line to the widest: each ends before the one before it
    const lines = EAT.all(TRUNK).map((line) => ({
      width: strokeWidth(EAT, line, 0),
      end: dashes(line).end,
    }));
    expect(lines.length).toBeGreaterThan(10);
    lines.slice(1).forEach(({ width, end }, i) => {
      expect(width - lines[i]!.width).toBeGreaterThan(0);
      expect(width - lines[i]!.width).toBeLessThan(0.8);
      expect(end).toBeLessThan(lines[i]!.end);
    });
    expect(lines[0]!.width).toBeLessThan(2.5);
    expect(lines.at(-1)!.width).toBeLessThan(lines[0]!.end / 18);
  });

  it("FR-002: a small blunt head with a big eye and a vertical pupil", () => {
    expect(HEAD.height).toBeLessThan(2 * strokeWidth(EAT, ".rs-ee-l0", 0));
    const [skull, iris, pupil] = [SKULL, IRIS, PUPIL].map((part) => EAT.box(part, SHUT));
    // Blunt: still high just behind the snout
    const front = outline(EAT, SKULL, SHUT).filter(([x]) => Math.abs(skull!.right - x - 2.7) < 1.3);
    expect(spread(front.map(([, y]) => y))).toBeGreaterThan(HEAD.height / 2);
    expect(iris!.height).toBeGreaterThan(HEAD.height / 3);
    expect(isInside([iris!.x, iris!.y], outline(EAT, SKULL, SHUT))).toBe(true);
    expect(pupil!.height).toBeGreaterThan(1.4 * pupil!.width);
    expect(distance([iris!.x, iris!.y], [pupil!.x, pupil!.y])).toBeLessThan(1);
    expect(isOver(EAT.all(PUPIL)[0]!, EAT.all(IRIS)[0]!)).toBe(true);
    const paint = painter(setup().frame);
    expect(contrast(paint(IRIS), paint(PUPIL))).toBeGreaterThan(7);
  });

  it("FR-002: two dark V marks on the back of the head, bars on the lip where the flanks have bars", () => {
    const skull = outline(EAT, SKULL, SHUT);
    const marks = EAT.strokes(MARKS, SHUT);
    expect(marks).toHaveLength(2);
    for (const mark of marks) {
      for (const point of mark) expect(isInside(point, skull)).toBe(true);
      expect(boxOf(mark).right).toBeLessThan(EAT.box(IRIS, SHUT).left);
    }
    const bars = EAT.strokes(LIP_BARS, SHUT).map(boxOf);
    expect(bars).toHaveLength(2);
    const lip = outline(EAT, UPPER_LIP, SHUT);
    for (const { x, y } of bars)
      expect(Math.min(...lip.map((point) => distance(point, [x, y]))), "on it").toBeLessThan(1.2);
    for (const morph of ["rhombic", "striped"] as const) {
      const paint = painter(setup({ morph }).frame);
      expect(contrast(paint(LIP_BARS), paint(UPPER_LIP)), morph).toBeGreaterThan(3);
      expect(contrast(paint(MARKS), paint(SKULL)), morph).toBeGreaterThan(2.5);
      expect(channelSum(paint(MARKS)), morph).toBeLessThan(channelSum(paint(SKULL)));
    }
  });

  it("FR-003: an oval egg, the small end toward the snake, over twice as high as the head", () => {
    const [egg, line] = [EAT.box(EGG, 0), outline(EAT, EGG, 0)];
    expect(egg.width).toBeGreaterThan(1.1 * egg.height);
    expect(egg.height).toBeGreaterThan(2 * HEAD.height);
    const heightAt = (x: number) =>
      spread(line.filter((point) => Math.abs(point[0] - x) < 2).map(([, y]) => y));
    expect(heightAt(egg.left + 5)).toBeLessThan(0.8 * heightAt(egg.right - 5));
  });

  it.each(MORPHS)("FR-003, FR-006: a bright egg, rows of scales and a dark rim in %s", (morph) => {
    const paint = painter(setup({ morph }).frame);
    for (const part of [".rs-ee-l0", SADDLES, GAPS, SKIN, SKULL, LIP, GUM, IRIS])
      expect(channelSum(paint(EGG)) - channelSum(paint(part)), part).toBeGreaterThan(60);
    expect(contrast(paint(BANDS), paint(SKIN))).toBeGreaterThan(1.8);
    expect(channelSum(paint(GUM, LINING))).toBeLessThan(250);
    for (const pale of [LIP, EGG]) expect(contrast(paint(GUM), paint(pale))).toBeGreaterThan(4.5);
  });

  it("FR-004: flick, gape, bite, walk, close, slide back, flat, draw back, gape, shell", () => {
    const back = (t: Time) => EAT.own(BULGE, t)[5];
    const events = [
      first((t) => tongueOut(EAT, t)),
      first((t) => gape(EAT, t) > 50),
      first((t) => EAT.seen(LIP, "stroke", t)),
      first((t) => edge(t) > EAT.box(EGG, 0).x),
      first((t) => edge(t) > EAT.box(EGG, 0).right && gape(EAT, t) < 1, 1),
      first((t) => back(t) < -2.5),
      first((t) => thickness(t) < 0.5, 3),
      first((t) => nape(EAT, t)[0] < 40, 3),
      first((t) => gape(EAT, t) > 50, 3),
      first((t) => EAT.box(SHELL, t).left > 0),
    ];
    expect(events).not.toContain(Number.NaN);
    expect(events).toEqual([...new Set(events)].sort((a, b) => a - b));
    for (const tip of forks(EAT, 0.2)) expect(isInside(tip, outline(EAT, EGG, 0))).toBe(true);
    // The first gape is at its widest around the small end of the egg
    const [bite, egg] = [EAT.box(JAW, 0.76), EAT.box(EGG, 0)];
    expect(gape(EAT, 0.76)).toBeGreaterThan(90);
    expect(bite.right).toBeGreaterThan(egg.left);
    expect(bite.bottom).toBeGreaterThan(egg.y);
    expect(EAT.box(SKULL, 0.76).right).toBeGreaterThan(egg.left + 5);
    // Its black lining ends under the upper jaw, in both gapes: it does not stand out as a thorn
    for (const t of [0.6, 0.76, 4.6]) {
      const tip = maxBy(outline(EAT, LINING, t), ([x]) => x);
      expect(isInside(tip, outline(EAT, SKULL, t)), `lining at ${t}`).toBe(true);
    }
  });

  it("FR-005: the upper and the lower jaw go forward in turn, one resting on the egg", () => {
    const steps = WALK.slice(1).map((t, i) => {
      const [upper, lower] = [headX, edge].map((at) => at(t) - at(WALK[i]!)) as [number, number];
      expect(Math.min(upper, lower), `one rests at ${t}`).toBeLessThan(0.1);
      expect(Math.min(upper, lower), `none goes back at ${t}`).toBeGreaterThan(-0.01);
      return { upper, lower };
    });
    const moving = steps.filter(({ upper, lower }) => Math.max(upper, lower) > 0.1);
    const turns = runs(range(0, moving.length - 1), (i) => moving[i]!.upper > moving[i]!.lower);
    expect(turns.length).toBeGreaterThanOrEqual(10);
    expect(headX(2.7) - headX(0.8)).toBeGreaterThan(30);
    expect(edge(2.7) - edge(0.8)).toBeGreaterThan(25);
  });

  it("FR-005, FR-006: the head sits on the egg like a cap, and the skin runs on into its back", () => {
    for (const t of WALK) {
      const [egg, head, box] = [outline(EAT, EGG, t), outline(EAT, SKULL, t), EAT.box(SKULL, t)];
      const nearest = Math.min(...head.map((p) => Math.min(...egg.map((q) => distance(p, q)))));
      expect(nearest, `on the shell at ${t}`).toBeLessThan(1.5);
      expect(isInside([box.x, box.y], egg), `outside the egg at ${t}`).toBe(false);
      expect(box.y, `on top at ${t}`).toBeLessThan(EAT.box(EGG, t).y);
      // No knob: how far the outline rises where the head begins, from the third step on
      const line = [SKIN, WEDGE].flatMap((part) => outline(EAT, part, t)).concat(head);
      const top = (at: number) => boxOf(line.filter(([x]) => Math.abs(x - at) < 1)).top;
      const step = t < 1.79 ? 0 : top(box.left - 1) - top(box.left + 2.5);
      expect(step, `no knob at ${t}`).toBeLessThan(t < 1.86 || t > 2.1 ? 4.2 : 5.6);
    }
    expect(EAT.seen(WEDGE, "fill", 1.8)).toBe(true);
  });

  it("FR-006: skin with rows of scales covers what the jaws have passed, up to the dark rim", () => {
    const [skin, egg] = [outline(EAT, SKIN, 0), outline(EAT, EGG, 0)];
    expect(isOver(EAT.all(SKIN)[0]!, EAT.all(EGG)[0]!)).toBe(true);
    for (const point of egg) expect(isInside(point, skin)).toBe(true);
    for (const t of WALK) {
      const seen = [EAT.seen(EGG, "fill", t), ...[LIP, GUM].map((p) => EAT.seen(p, "stroke", t))];
      expect(seen, `egg, lip and gum at ${t}`).not.toContain(false);
      const rim = EAT.box(LIP, t);
      expect(Math.abs(rim.left - edge(t)), `at the edge at ${t}`).toBeLessThan(1.5);
      const there = skin.filter(([x]) => Math.abs(x - edge(t)) < 2.5).map(([, y]) => y);
      expect(Math.abs(rim.height - spread(there)), `as high at ${t}`).toBeLessThan(6);
    }
    expect(isOver(EAT.all(BANDS)[0]!, EAT.all(SKIN)[0]!)).toBe(true);
    const rows = EAT.strokes(BANDS, 0);
    expect(rows.length).toBeGreaterThanOrEqual(5);
    for (const point of rows.flat()) expect(isInside(point, skin), "on the skin").toBe(true);
    expect(EAT.seen(LIP, "stroke", 3), "no rim when the mouth is shut").toBe(false);
  });

  it("FR-007: the bulge moves away from the head, is squeezed, breaks and gets flat", () => {
    const gap = (t: number) => EAT.point(UPPER, [0, 0], t)[0] - EAT.box(SKIN, t).x;
    expect(gap(3.18) - gap(SHUT)).toBeGreaterThan(2.5);
    expect(thickness(3.18)).toBeCloseTo(1, 2);
    expect(thickness(3.9)).toBeLessThan(0.5);
    // The break: a third of the height is gone within a tenth of a second, after a squeeze that takes little of it
    expect(thickness(3.5)).toBeGreaterThan(0.9);
    expect(thickness(3.5) - thickness(3.6)).toBeGreaterThan(0.25);
    // The head comes down as the bulge gets flat
    expect(EAT.box(SKULL, 3.9).bottom - EAT.box(SKULL, SHUT).bottom).toBeGreaterThan(7);
    // It is the neck getting thicker: it starts where the neck ends, with no heel beside it
    for (const t of range(SHUT, 3.9, 0.12)) {
      const rear = minBy(outline(EAT, SKIN, t), ([x]) => x);
      const off = outline(EAT, ".rs-ee-l14", t).map((point) => distance(point, rear));
      expect(Math.min(...off), `no heel at ${t}`).toBeLessThan(6.3);
    }
  });

  it("FR-008: the folded shell comes out of the open mouth and falls to the ground", () => {
    const out = first((t) => EAT.box(SHELL, t).left > 0);
    const [shell, skull, chin] = [SHELL, SKULL, CHIN].map((part) => EAT.box(part, out));
    // Between the jaws, on both axes, and below the head
    expect(shell!.x).toBeGreaterThan(chin!.left);
    expect(shell!.x).toBeLessThan(skull!.right);
    expect(shell!.y).toBeGreaterThan(skull!.y);
    expect(shell!.y).toBeLessThan(chin!.bottom);
    expect(isOver(EAT.all(SKULL)[0]!, EAT.all(SHELL)[0]!)).toBe(true);
    // The mouth stays open and the neck thick until it is out, and it goes away from the snake
    const free = first((t) => EAT.box(SHELL, t).top > EAT.box(SKULL, t).bottom, out);
    expect(free - out).toBeGreaterThan(0.2);
    expect(Math.min(...range(out, free, 0.02).map((t) => gape(EAT, t)))).toBeGreaterThan(50);
    for (const t of range(4, (out + free) / 2, 0.04)) {
      const [lump, end] = [EAT.box(SKIN, t), nape(EAT, t)];
      expect(Math.min(lump.width, lump.height), `a lump at ${t}`).toBeGreaterThan(8);
      expect(distance([lump.x, lump.y], end), `behind the head at ${t}`).toBeLessThan(26);
    }
    expect(EAT.box(SHELL, free).x).toBeGreaterThan(EAT.box(SHELL, out).x + 5);
    const fall = range(out, 5, 0.04).map((t) => EAT.box(SHELL, t).y);
    fall.slice(1).forEach((y, i) => expect(y).toBeGreaterThan(fall[i]! - 0.3));
    expect(Math.abs(EAT.box(SHELL, 5.14).bottom - EAT.box(EGG, 0).bottom)).toBeLessThan(2);
  });

  it("FR-008: the packet is the same egg pressed flat, nearly as long, with a jagged edge", () => {
    const [flat, egg] = [EAT.box(SHELL, 5.14), EAT.box(EGG, 0)];
    expect(flat.width).toBeGreaterThan(0.75 * egg.width);
    expect(flat.height).toBeLessThan(0.4 * egg.height);
    const paint = painter(setup().frame, 5.14);
    expect(paint(SHELL)).toBe(paint(EGG));
    const line = outline(EAT, SHELL, 5.14);
    const spots = EAT.strokes(".rs-ee-p > .rs-ee-dt", 5.14);
    expect(spots.length).toBeGreaterThanOrEqual(3);
    for (const point of spots.flat()) expect(isInside(point, line)).toBe(true);
    const edgeY = line.filter(([, y]) => y < flat.y).map(([, y]) => y);
    const ways = runs(range(1, edgeY.length - 1), (i) => Math.sign(edgeY[i]! - edgeY[i - 1]!));
    expect(ways.filter(({ is }) => is !== 0).length).toBeGreaterThanOrEqual(6);
  });

  it("FR-009: the shell leaves on the left as the next egg comes in, and the snake moves", () => {
    const [start, end] = [5.17, 5.96];
    expect(EAT.box(SHELL, end).right).toBeLessThan(0);
    for (const t of range(start, end, 0.05)) {
      const [egg, shell] = [EGG, SHELL].map((part) => EAT.box(part, t).x - EAT.box(part, start).x);
      expect(egg, `together at ${t}`).toBeCloseTo(shell!, 1);
    }
    const along = range(start, end, 0.05).map((t) => body(EAT, t).length);
    expect(spread(along)).toBeGreaterThan(4);
    // No second egg while the first is in the throat
    for (const t of range(3, 5.1, 0.1)) expect(EAT.box(EGG, t).left).toBeGreaterThan(100);
  });

  it("FR-010: smell-egg lowers the head to the egg, raises it above it, and flicks at both", () => {
    const flicks = runs(moments(5, 0.04), (t) => tongueOut(SMELL, t)).filter(({ is }) => is);
    const egg = SMELL.box(EGG, 0);
    const heads = flicks.map(({ from, to }) => SMELL.box(SKULL, (from + to) / 2));
    expect(heads.map(({ bottom }) => bottom > egg.top)).toEqual([true, true, false, false]);
    for (const [i, { from, to }] of flicks.entries()) {
      expect(to - from).toBeLessThan(0.4);
      const tips = forks(SMELL, (from + to) / 2);
      expect(distance(tips[0]!, tips[1]!)).toBeGreaterThan(2);
      for (const tip of tips)
        expect(isInside(tip, outline(SMELL, EGG, 0)), `flick ${i} on the egg`).toBe(i < 2);
    }
    expect(heads[0]!.y - heads[3]!.y).toBeGreaterThan(10);
    const paint = painter(setup({ behavior: "smell-egg" }).frame);
    expect(contrast(paint(TONGUE), paint(EGG))).toBeGreaterThan(4.5);
    expect(spread(channels(paint(TONGUE))), "not red").toBeLessThan(40);
  });

  it("FR-011: body and pattern lie on one line and run along it, the head at its end", () => {
    const lines = [...EAT.all(LINES)];
    expect(lines.length).toBeGreaterThan(15);
    expect(new Set(lines.map((line) => line.getAttribute("d"))).size).toBe(1);
    for (const pose of [EAT, SMELL]) {
      expect(pose.motion(".rs-ee-l")?.keyframes[0]?.set).toHaveProperty("stroke-dashoffset");
      for (const line of pose.all(LINES))
        expect(pose.motion(line) ?? pose.value(line, "stroke-dashoffset", 0)).toBeUndefined();
      // The round end of the neck lies in the head or under the skin, or at least touches the head
      for (const t of always(pose)) {
        const end = nape(pose, t);
        const under = end[0] < (pose.painted(SKIN, t)?.right ?? 0) ? [SKULL, SKIN] : [SKULL];
        const hidden = under.some((part) => isInside(end, outline(pose, part, t)));
        const apart = Math.min(...outline(pose, SKULL, t).map((point) => distance(point, end)));
        expect(hidden ? 0 : apart, `joined at ${t}`).toBeLessThan(1);
      }
    }
  });

  it("FR-011: the neck runs into the back of the head, not into the top of it", () => {
    // Except where the head lies on the egg
    const onEgg = (p: Pose, t: Time) => p === EAT && (t === "rest" || (t >= 0.6 && t <= 2.9));
    for (const pose of [EAT, SMELL])
      for (const t of always(pose).filter((time) => !onEgg(pose, time)))
        expect(Math.abs(bend(pose, t)), `at ${t}`).toBeLessThan(45);
  });

  it.each(MORPHS)("FR-012: ground, saddles, gaps and bars of the %s form", (morph) => {
    const paint = painter(setup({ morph }).frame);
    const ground = paint(".rs-ee-l0");
    // The same colors on the back and over the bulge
    const [gap, saddle] = [paint(GAPS, STRIP), paint(SADDLES, STRIP_SADDLES)];
    expect(channelSum(saddle)).toBeLessThan(channelSum(ground));
    // Plain: the back is a little darker, no more
    const [from, to] = morph === "plain" ? [1.3, 2] : [2.3, 21];
    expect(contrast(saddle, ground)).toBeGreaterThan(from);
    expect(contrast(saddle, ground)).toBeLessThan(to);
    const spotted = morph === "rhombic" || morph === "red-brown";
    expect(channelSum(gap) - channelSum(ground) > 100).toBe(spotted);
    expect(gap === saddle).toBe(!spotted);
    const barred = morph === "rhombic" || morph === "striped";
    expect(contrast(paint(BARS), ground) > 1.8).toBe(barred);
    expect(paint(BARS) === ground).toBe(!barred);
    const [r, g, b] = channels(ground);
    expect(r - (g + b) / 2 > 60).toBe(morph === "red-brown");
  });

  it("FR-012: the pattern lies along the back and over the bulge, the saddles as separate ovals", () => {
    const skin = outline(EAT, SKIN, 0);
    for (const strip of [STRIP, STRIP_SADDLES]) {
      const line = outline(EAT, strip, 0);
      for (const point of line) expect(isInside(point, skin), `${strip} on the skin`).toBe(true);
      expect(boxOf(line).width).toBeGreaterThan(0.8 * boxOf(skin).width);
      expect(boxOf(line).bottom).toBeLessThan(boxOf(skin).y);
    }
    for (const line of [BARS, GAPS, BANDS, STRIP_SADDLES])
      expect(sum(dashes(line).drawn), line).toBeGreaterThan(4);
    const width = strokeWidth(EAT, SADDLES, 0);
    const { drawn, gaps } = dashes(SADDLES);
    expect(drawn.length).toBeGreaterThan(10);
    for (const gap of gaps) expect(gap).toBeGreaterThan(width);
    expect(EAT.inherited(SADDLES, "stroke-linecap", 0)).toBe("round");
    expect(isOver(EAT.all(SADDLES)[0]!, EAT.all(GAPS)[0]!)).toBe(true);
    expect(width).toBeLessThanOrEqual(strokeWidth(EAT, GAPS, 0));
  });

  it("FR-013: in mono a solid snake, a paper egg and shell in a ring of ink, paper bands", () => {
    const { frame } = setup(MONO);
    const [paint, mono] = [painter(frame), poseOf(frame)];
    expect(paint(LINES, SKULL, CHIN, SKIN, LIP, ".rs-ee-tp", MARKS)).toBe(MONO.color);
    for (const part of [EGG, SHELL]) {
      expect(mono.value(part, "stroke", 0)).toBe(MONO.color);
      expect(strokeWidth(mono, part, 5)).toBeGreaterThan(1.5);
    }
    expect(strokeWidth(mono, BANDS, 3)).toBeGreaterThan(2);
  });

  it("FR-014: the body lies beside the egg, never around it", () => {
    for (const pose of [EAT, SMELL])
      for (const t of [0, ...(pose === SMELL ? [1.2, 3.4] : [])])
        for (const point of body(pose, t))
          expect(isInside(point, outline(pose, EGG, t)), `at ${t}`).toBe(false);
  });

  it("rests with the jaws half-way over the egg, or with the tongue on it", () => {
    const [egg, head] = [EAT.box(EGG, "rest"), EAT.box(SKULL, "rest")];
    const passed = (edge("rest") - egg.left) / egg.width;
    expect(passed).toBeGreaterThan(0.3);
    expect(passed).toBeLessThan(0.6);
    expect(EAT.seen(GUM, "stroke", "rest")).toBe(true);
    expect(Math.abs(head.x - edge("rest"))).toBeLessThan(8);
    expect(Math.abs(head.bottom - egg.top)).toBeLessThan(5);
    expect(tongueOut(SMELL, "rest")).toBe(true);
    for (const tip of forks(SMELL, "rest"))
      expect(isInside(tip, outline(SMELL, EGG, "rest"))).toBe(true);
    expect(SMELL.painted(SKIN, "rest")).toBeUndefined();
  });
});
