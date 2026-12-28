import { describe, expect, it } from "vitest";
import { ATLANTIC_PUFFIN_INFO, AtlanticPuffinSpinner } from "../../src/birds/atlantic-puffin";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  farthest,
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

const setup = spinnerSetup(AtlanticPuffinSpinner);
const PAIR = poseOf(setup({}).frame);
const FLIGHT = poseOf(setup({ behavior: "flight" }).frame);

/** The trunk of each bird, with neck, head and bill; the head of the left bird once more, over the right one; the flyer. */
const LEFT = ".rs-pu-pair > g:not(.rs-pu-top) > .rs-pu-t";
const RIGHT = ".rs-pu-mate > g:last-child > .rs-pu-t";
const TOP = ".rs-pu-top > .rs-pu-t";
const FLYER = ".rs-pu-bob > g:nth-child(4)";
const [NEAR, FAR] = [":last-child", ":nth-child(2)"].map(
  (place) => `.rs-pu-bob > g${place} > .rs-pu-arm`,
) as [string, string];
/** The two rows of waves. */
const SEA = [1, 2].map((row) => `.rs-pu-solo > g:nth-child(${row}) > .rs-pu-sea`);
/** Bill, skull and cheek of a bird, not the wider copies that make its outline. */
const bill = (bird: string) => `${bird} .rs-pu-k > .rs-pu-bill:not(.rs-pu-hem *)`;
const skull = (bird: string) => `${bird} .rs-pu-body:has(+ .rs-pu-f)`;
const cheek = (bird: string) => `${bird} .rs-pu-f > .rs-pu-cheek`;
const skin = (bird: string) => `${bird} .rs-pu-f > .rs-pu-slate`;
const eye = (bird: string) => `${bird} .rs-pu-eye`;
const CYCLE = moments(4, 0.02);
const ALWAYS = ["rest" as const, ...moments(4)];

/** Every bird: its behavior, its head at a time it lies in front, and the whole of it. */
const BIRDS = [
  ["the left bird", "billing", TOP, 1, LEFT],
  ["the right bird", "billing", RIGHT, 3, RIGHT],
  ["the flyer", "flight", FLYER, 0, ".rs-pu-bob"],
] as const;
const FEET = "path.rs-pu-foot:not(.rs-pu-hem *)";

/** Where a part turns, by its `transform-origin`. */
const joint = (p: Pose, part: string, t: Time) =>
  p.point(part, p.value(part, "transform-origin", 0)!.split(" ").map(parseFloat) as Point, t);
/** Shoulder and tip of a wing. */
const wing = (arm: string, t: Time) => ({
  root: FLIGHT.point(arm, [0, 0], t),
  end: farthest(outline(FLIGHT, `${arm} > .rs-pu-hand > path`, t), FLIGHT.point(arm, [0, 0], t)),
});
/** The tip of a bill. */
const tip = (p: Pose, bird: string, t: Time) => {
  const { x, y } = p.box(skull(bird), t);
  return farthest(outline(p, bill(bird), t), [x, y]);
};
/** Whether the bills cross: the tip of the right one, which is held higher, lies on the left one. */
const crossed = (t: Time) => isInside(tip(PAIR, RIGHT, t), outline(PAIR, bill(LEFT), t));
/** How wide the gap between the bills is. */
const gap = (t: Time) => PAIR.box(bill(RIGHT), t).left - PAIR.box(bill(LEFT), t).right;
/** The bird whose bill is painted last at a place where both are. */
function front(t: Time) {
  const [x, y] = tip(PAIR, RIGHT, t);
  const head = PAIR.box(skull(RIGHT), t);
  // Just behind the tip of the right one
  const place: Point = [x + (head.x - x) / 20, y + (head.y - y) / 20];
  const there = PAIR.all(".rs-pu-bill:not(.rs-pu-hem *)").filter(
    (e) => PAIR.opacity(e, t) === 1 && isInside(place, outline(PAIR, e, t)),
  );
  expect(there.length).toBeGreaterThan(1);
  return there.at(-1)!.closest(".rs-pu-mate") ? "right" : "left";
}
/** The color on top at a place: of a line, of an outline or of an area. */
function colorAt(p: Pose, place: Point, t: Time) {
  const parts = p.all("path:not(.rs-pu-gap,.rs-pu-ground,.rs-pu-sea),circle");
  for (const e of parts.reverse()) {
    if (p.opacity(e, t) < 1) continue;
    const line = outline(p, e, t);
    const on = p.inherited(e, "stroke", t) && strokeWidth(p, e, t) / 2;
    if (on && line.some((q) => distance(q, place) < on)) return p.inherited(e, "stroke", t)!;
    if (p.inherited(e, "fill", t) !== "none" && isInside(place, line))
      return p.value(e, "fill", t)!;
  }
  return "nothing";
}

const isOrange = ([red, green, blue]: number[]) => red! > green! + 60 && green! > blue! + 60;
const isRed = ([red, green, blue]: number[]) => red! > 200 && red! > 2.5 * Math.max(green!, blue!);
const isYellow = ([red, green, blue]: number[]) => Math.min(red!, green!) > blue! + 100;
const isDark = (color: string) => luminance(color) < 0.04;
const isSlate = ([red, green, blue]: number[]) =>
  blue! > green! && green! > red! && blue! > 90 && blue! < 170;

describe("Atlantic puffin", () => {
  describeSpinnerContract(AtlanticPuffinSpinner, ATLANTIC_PUFFIN_INFO, {
    spec: "111-atlantic-puffin",
    scientificName: "Fratercula arctica",
    behaviors: { billing: 4, flight: 2.4 },
    morphs: ["normal", "white"],
    primary: "body",
    secondary: "bill",
    paper: ["belly", "cheek", "yellow", "gap", "seam"],
    paperOf: { white: ["body", "belly", "cheek", "yellow", "gap"] },
    leavesFrame: ".rs-pu-sea", // the sea runs on
    jumps: ".rs-pu-sea", // by one whole length of its waves
  });

  it("FR-001, FR-002, FR-006: two birds face to face on orange feet, which stay on one line below the belly", () => {
    const ground = PAIR.painted(".rs-pu-ground", 0)!;
    const feet = PAIR.all(`.rs-pu-pair ${FEET}`);
    const whose = feet.map((foot) => (foot.closest(".rs-pu-mate") ? "right" : "left"));
    expect(whose.join()).toBe("left,left,right,right");
    const paint = painter(setup({}).frame);
    for (const who of [".rs-pu-pair > g", ".rs-pu-mate > g"])
      expect(isOrange(channels(paint(`${who} > ${FEET}`)))).toBe(true);
    // Two legs apart, not one post
    const legs = feet.map((foot) => {
      const line = outline(PAIR, foot, 0);
      return boxOf(line.filter(([, y]) => y < boxOf(line).top + 8));
    });
    for (const i of [0, 2])
      expect(Math.abs(legs[i]!.x - legs[i + 1]!.x)).toBeGreaterThan(2 * legs[i]!.width);
    for (const [i, foot] of feet.entries()) {
      const bird = i < 2 ? LEFT : RIGHT;
      const belly = `${bird} > .rs-pu-belly`;
      const leg = minBy(outline(PAIR, foot, 0), ([, y]) => y);
      expect(spread(ALWAYS.map((t) => PAIR.box(foot, t).x + PAIR.box(foot, t).y))).toBe(0);
      expect(PAIR.box(foot, 0).bottom > ground.bottom - 2 && ground.bottom > 90).toBe(true);
      for (const t of ALWAYS) {
        // The trunk turns above the legs and never lets go of them
        expect(isInside(leg, outline(PAIR, belly, t)), `leg ${i} at ${t}`).toBe(true);
        const height = PAIR.box(foot, t).bottom - PAIR.box(skull(bird), t).top;
        const seen = (PAIR.box(foot, t).bottom - PAIR.box(belly, t).bottom) / height;
        expect(seen > 0.09 && seen < 0.16, `${seen}`).toBe(true);
      }
    }
    for (const t of ALWAYS) {
      expect(tip(PAIR, LEFT, t)[0]).toBeGreaterThan(PAIR.box(skull(LEFT), t).right);
      expect(tip(PAIR, RIGHT, t)[0]).toBeLessThan(PAIR.box(skull(RIGHT), t).left);
    }
  });

  it.each(BIRDS)(
    "FR-002, FR-012: %s is black above, white below, pale gray in the face, without a horn",
    (_, behavior, bird, t, all) => {
      const { frame } = setup({ behavior });
      const [p, paint] = [poseOf(frame), painter(frame, t)];
      expect(isDark(paint(`${all} .rs-pu-body`, skull(bird)))).toBe(true);
      const white = paint(`${all} .rs-pu-belly`);
      expect(luminance(white) > 0.9 && chroma(white) < 20, "white").toBe(true);
      const gray = paint(cheek(bird));
      expect(chroma(gray) < 20 && channelSum(gray) < channelSum(white), "gray").toBe(true);
      expect(luminance(gray)).toBeGreaterThan(0.7);
      // Black over and behind the cheek
      const [hood, face] = [p.box(skull(bird), t), p.box(cheek(bird), t)];
      expect(face.top > hood.top + hood.height / 15 && face.bottom < hood.bottom + 0.5).toBe(true);
      expect(face.width / hood.width > 0.6 && face.width < hood.width).toBe(true);
      // The dark skin makes a triangle with its point up, the eye with its red ring in it
      const [patch, round] = [outline(p, skin(bird), t), p.box(eye(bird), t)];
      const { top, bottom, height } = boxOf(patch);
      const wide = (from: number, to: number) =>
        boxOf(patch.filter(([, y]) => y >= from && y <= to)).width;
      expect(wide(top, top + height / 4)).toBeLessThan(wide(bottom - height / 4, bottom) / 2);
      expect(top).toBeLessThan(round.top - height / 10);
      expect(isInside([round.x, round.y], patch)).toBe(true);
      expect(isDark(colorAt(p, [round.x, round.y], t)), "the eye is seen").toBe(true);
      for (const corner of patch)
        expect(isInside(corner, outline(p, cheek(bird), t), height / 10)).toBe(true);
      expect(isSlate(channels(paint(skin(bird))))).toBe(true);
      expect(isRed(channels(paint(`${bird} .rs-pu-ring`)))).toBe(true);
    },
  );

  it.each(BIRDS)(
    "FR-003, FR-012: %s has a short triangular bill: yellow, slate, yellow, red",
    (_, behavior, bird, t) => {
      const p = poseOf(setup({ behavior }).frame);
      const [from, to] = [
        joint(p, `${bird} .rs-pu-k:has(> .rs-pu-bill):not(.rs-pu-hem *)`, t),
        tip(p, bird, t),
      ];
      const long = distance(from, to);
      // How deep the bill is at a share of its length, as it is drawn: level and in full view
      const shape = strokesOf(p.all(bill(bird))[0])[0]!;
      const { left, width } = boxOf(shape);
      const near = (share: number) =>
        shape.filter(([x]) => Math.abs((x - left) / width - share) < 0.12);
      const deep = (share: number) => boxOf(near(share)).height / width;
      expect(deep(0) > 0.85 && deep(0) < 1.15, `${deep(0)}`).toBe(true);
      expect(deep(0.5)).toBeLessThan(deep(0));
      expect(deep(0.85)).toBeLessThan(deep(0) * 0.65);
      expect(long).toBeLessThan(distance(from, farthest(outline(p, skull(bird), t), from)));
      // Along the upper half of the bill, over the line between its halves
      const up = long / 5;
      const along = range(0, 0.8, 0.02).map((share): Point => [
        from[0] + (to[0] - from[0]) * share,
        from[1] + (to[1] - from[1]) * share - up,
      ]);
      const met = runs(range(0, along.length - 1), (i) => {
        const c = channels(colorAt(p, along[i]!, t));
        return isYellow(c) ? "yellow" : isSlate(c) ? "slate" : isRed(c) ? "red" : "other";
      });
      expect(met.map(({ is }) => is).slice(-4)).toEqual(["yellow", "slate", "yellow", "red"]);
      // That line runs from the gape to the tip, the yellow rosette lies behind it on the cheek
      const [mouth] = p.strokes(`${bird} .rs-pu-k > .rs-pu-mouth:not(.rs-pu-hem *)`, t);
      const middle = mouth![Math.round(mouth!.length / 3)]!;
      expect(isDark(colorAt(p, middle, t)), "dark").toBe(true);
      expect(distance(mouth!.at(-1)!, to)).toBeLessThan(long / 8);
      const { x, y } = p.box(`${bird} .rs-pu-gape`, t);
      expect(isYellow(channels(colorAt(p, [x, y], t))), "rosette").toBe(true);
      expect(isInside([x, y], outline(p, cheek(bird), t))).toBe(true);
      expect(distance([x, y], mouth![0]!)).toBeLessThan(long / 5);
      expect(Math.abs(x - to[0])).toBeGreaterThan(Math.abs(from[0] - to[0]));
    },
  );

  it("FR-004: three taps with the left bill in front, the last one held, then three with the right", () => {
    const all = runs(CYCLE, crossed);
    const taps = all.filter(({ is }) => is);
    // The first tap begins before the seam
    expect([taps[0]!.from, taps.at(-1)!.to]).toEqual([0, CYCLE.at(-1)]);
    const each = [{ ...taps[0]!, from: taps.at(-1)!.from - 4 }, ...taps.slice(1, -1)];
    const inFront = each.map(({ from, to }) => front(Math.max(0, (from + to) / 2)));
    expect(inFront.join()).toBe("left,left,left,right,right,right");
    const long = each.map(({ from, to }) => to - from);
    for (const [held, quick] of [
      [2, [0, 1]],
      [5, [3, 4]],
    ] as const)
      for (const i of quick) expect(long[held]).toBeGreaterThan(long[i]! + 0.25);
    const apart = all.filter(({ is }) => !is);
    expect(apart).toHaveLength(6);
    for (const { from, to } of apart)
      expect(gap(maxBy(range(from, to, 0.02), gap)), `from ${from}`).toBeGreaterThan(5);
    // The left bill does not stick out under the right one like a second jaw
    for (const { from, to } of each.slice(3))
      for (const t of range(from, to, 0.02)) {
        const [low, over] = [PAIR.box(bill(LEFT), t), PAIR.box(bill(RIGHT), t)];
        expect(low.bottom - over.bottom, `at ${t}`).toBeLessThan(low.height / 4);
      }
    // The other bill comes to the front while they are apart
    const change = runs(CYCLE, (t) => PAIR.opacity(".rs-pu-top", t));
    expect(change.map(({ is }) => is)).toEqual([1, 0, 1]);
    for (const { from } of change.slice(1)) expect(gap(from)).toBeGreaterThan(5);
    // At rest the bills cross, the left one in front, as at 0 s
    expect([crossed("rest"), front("rest")]).toEqual([true, "left"]);
    expect(distance(tip(PAIR, LEFT, "rest"), tip(PAIR, LEFT, 0))).toBeLessThan(0.5);
  });

  it("FR-004: the heads swing: a head between two taps is drawn back and turned", () => {
    for (const [bird, tap, between] of [
      [LEFT, 0.4, 0.6],
      [RIGHT, 0.48, 0.68],
    ] as const) {
      const at = (t: number) => PAIR.box(skull(bird), t).x;
      expect(Math.abs(at(between) - at(tap)), "the head goes back").toBeGreaterThan(3);
      const width = (t: number) => outline(PAIR, bill(bird), t);
      expect(boxOf(width(between)).width).toBeLessThan(boxOf(width(tap)).width - 1);
    }
  });

  it("FR-005: the left bird leans forward, lower, and moves first; the right one answers", () => {
    const lean = (bird: string, t: Time) =>
      90 -
      Math.abs(90 - Math.abs(slopeOf(joint(PAIR, bird, t), joint(PAIR, `${bird} > .rs-pu-n`, t))));
    for (const t of ALWAYS) {
      expect(lean(LEFT, t)).toBeLessThan(lean(RIGHT, t) - 8);
      expect(PAIR.box(skull(LEFT), t).top).toBeGreaterThan(PAIR.box(skull(RIGHT), t).top + 1);
    }
    // Drawn back furthest between the taps, on both sides
    for (const from of [0.05, 2.05]) {
      const span = range(from, from + 0.3, 0.01);
      const first = minBy(span, (t) => PAIR.box(skull(LEFT), t).x);
      const later = maxBy(span, (t) => PAIR.box(skull(RIGHT), t).x) - first;
      expect(later > 0.05 && later < 0.15, `${later} s later`).toBe(true);
    }
  });

  it("FR-006: the trunks turn only a few degrees, and neck and head stay joined to them", () => {
    for (const bird of [LEFT, RIGHT]) {
      const turn = spread(ALWAYS.map((t) => turnOf(PAIR.own(bird, t))));
      expect(turn > 1 && turn < 5, `${turn} degrees`).toBe(true);
      const neck = `${bird} > .rs-pu-n > .rs-pu-body`;
      const [low, high] = [maxBy, minBy].map((by) =>
        by(strokesOf(PAIR.all(neck)[0])[0]!, ([, y]) => y),
      );
      for (const t of ALWAYS) {
        const trunk = PAIR.all(`${bird} > .rs-pu-body,${bird} > .rs-pu-belly`);
        const seated = trunk.some((e) => isInside(PAIR.point(neck, low!, t), outline(PAIR, e, t)));
        expect(seated, `neck at ${t}`).toBe(true);
        expect(isInside(PAIR.point(neck, high!, t), outline(PAIR, skull(bird), t), 1)).toBe(true);
      }
    }
  });

  it("FR-002, FR-007: one bird, long and level, low over the sea, its orange feet back under the tail", () => {
    expect([FLIGHT.opacity(".rs-pu-pair", 0), PAIR.opacity(".rs-pu-solo", 0)]).toEqual([0, 0]);
    const sea = FLIGHT.painted(SEA[0]!, 0)!;
    const body = boxOf(FLIGHT.strokes(FLYER, 0).flat());
    const belly = FLIGHT.box(`${FLYER} > .rs-pu-belly`, 0);
    const foot = FLIGHT.box(`${FLYER} > path.rs-pu-foot`, 0);
    expect(body.width).toBeGreaterThan(2 * body.height);
    expect(foot.left).toBeLessThan(belly.left - body.width / 40);
    const paint = painter(setup({ behavior: "flight" }).frame);
    expect(isOrange(channels(paint(`${FLYER} > ${FEET}`)))).toBe(true);
    const tail = minBy(outline(FLIGHT, `${FLYER} > .rs-pu-belly + .rs-pu-body`, 0), ([x]) => x);
    expect(distance([foot.left, foot.top], tail)).toBeLessThan(8);
    expect(foot.y).toBeGreaterThan(tail[1]);
    const face = joint(FLIGHT, `${FLYER} .rs-pu-k:has(> .rs-pu-bill):not(.rs-pu-hem *)`, 0);
    expect(slopeOf(face, tip(FLIGHT, FLYER, 0))).toBeLessThan(25);
    // The wings nearly touch the water, and leave the white flank in sight
    const low = (t: Time) => Math.max(wing(NEAR, t).end[1], wing(FAR, t).end[1]);
    const beat = moments(0.4, 0.02);
    const reach = sea.top - low(maxBy(beat, low));
    expect(reach > 2 && reach < 8, `${reach} over the water`).toBe(true);
    for (const t of beat) {
      const { x, y, height } = FLIGHT.box(`${FLYER} > .rs-pu-belly`, t);
      const flank = colorAt(FLIGHT, [x, y + height / 6], t);
      expect(luminance(flank), `flank at ${t}`).toBeGreaterThan(0.9);
    }
  });

  it("FR-007: broken waves pass backward under the bird, by whole lengths", () => {
    for (const row of SEA) {
      const crests = (t: number) =>
        FLIGHT.strokes(row, t)
          .map(boxOf)
          .filter(({ left, right }) => left > 0 && right < 100);
      const [first, second, third] = crests(0);
      expect(Math.min(first!.height, second!.height, third!.height)).toBeGreaterThan(0.8);
      expect(second!.left - first!.right, "a gap in the line").toBeGreaterThan(3);
      expect(crests(0.05)[1]!.left).toBeLessThan(second!.left - 1);
      const places = [0, 0.79999].map((t) => crests(t).map(({ left }) => left.toFixed(1)));
      expect(places[1]).toEqual(places[0]);
    }
  });

  it.each([
    ["near", NEAR, -1],
    ["far", FAR, 1],
  ] as const)("FR-008: the %s wing beats from a V down to an inverted V", (_, arm, side) => {
    const body = (t: Time) => boxOf(FLIGHT.strokes(FLYER, t).flat());
    const long = body(0).width;
    /** How far the tip is over the back and below the belly, against the length of the bird. */
    const over = (t: Time) => (body(t).top - wing(arm, t).end[1]) / long;
    const below = (t: Time) => (wing(arm, t).end[1] - body(t).bottom) / long;
    const place = (t: number) => (over(t) > 0.3 ? "over" : below(t) > 0.1 ? "below" : "level");
    const beats = runs(moments(2.4, 0.02), place).filter(({ is }) => is === "below");
    expect(beats).toHaveLength(6);
    for (const t of [0, "rest"] as const) expect(over(t)).toBeGreaterThan(0.3);
    // The near wing slants back, the far one forward: together a V, and an inverted one
    const beat = moments(0.4, 0.02);
    const [up, down] = [maxBy(beat, over), maxBy(beat, below)];
    for (const t of [up, down, "rest"] as const) {
      const { root, end } = wing(arm, t);
      expect((end[0] - root[0]) * side, `at ${t}`).toBeGreaterThan(long / 4);
    }
    // It rests at the turning points, not in between
    const way = (t: number) => distance(wing(arm, t).end, wing(arm, t + 0.01).end);
    for (const t of [...range(up + 0.06, down - 0.06, 0.02), ...range(down + 0.06, 0.38, 0.02)])
      expect(way(t), `at ${t}`).toBeGreaterThan(2 * Math.max(way(up), way(down)));
    // The hand trails: its tip above the wrist on the way down, folded below it on the way up
    const bend = (t: number) => turnOf(FLIGHT.own(`${arm} > .rs-pu-hand`, t));
    expect(bend(0.1)).toBeGreaterThan(10);
    expect(bend(0.3)).toBeLessThan(-30);
    const flat = `${arm} > .rs-pu-body`;
    const base = maxBy(strokesOf(FLIGHT.all(`${arm} > .rs-pu-hand > path`)[0])[0]!, ([, y]) => y);
    const trunk = FLIGHT.all(`${FLYER} > .rs-pu-body,${FLYER} > .rs-pu-belly`);
    for (const t of ["rest" as const, ...beat]) {
      const { root } = wing(arm, t);
      const held = trunk.some((e) => isInside(root, outline(FLIGHT, e, t)));
      expect(held, `shoulder at ${t}`).toBe(true);
      const hand = FLIGHT.point(`${arm} > .rs-pu-hand > path`, base, t);
      expect(isInside(hand, outline(FLIGHT, flat, t)), `wrist at ${t}`).toBe(true);
    }
  });

  it.each(["normal", "white"] as const)(
    "FR-009: %s in mono: paper round the front bill, a line at the wing",
    (morph) => {
      const pair = poseOf(setup({ ...MONO, morph }).frame);
      const flight = poseOf(setup({ ...MONO, morph, behavior: "flight" }).frame);
      for (const [p, inColor, bird, behind, t] of [
        [pair, PAIR, TOP, bill(RIGHT), 1],
        [pair, PAIR, ".rs-pu-mate > g:first-child", bill(LEFT), 3],
        [flight, FLIGHT, FLYER, `${FAR} > .rs-pu-body`, 0.12],
      ] as const) {
        const [line, own] = [`${bird} .rs-pu-gap`, bill(bird)];
        expect(p.value(line, "stroke", t)).toBe(MONO.secondaryColor);
        expect(strokeWidth(p, line, t)).toBeGreaterThan(4);
        expect(isOver(p.all(line)[0]!, p.all(behind)[0]!)).toBe(true);
        expect(isOver(p.all(own)[0]!, p.all(line)[0]!)).toBe(true);
        // In color its outline does the same
        const rim = inColor.all(`${bird} .rs-pu-hem .rs-pu-bill`)[0]!;
        expect(isOver(rim, inColor.all(behind)[0]!) && strokeWidth(inColor, rim, t) > 2).toBe(true);
        const edge = outline(p, own, t);
        for (const point of outline(p, line, t))
          expect(Math.min(...edge.map((q) => distance(q, point)))).toBeLessThan(1.2);
      }
      expect(FLIGHT.value(".rs-pu-hem .rs-pu-gap", "stroke", 0), "no second outline").toBe("none");
      const seam = ".rs-pu-near .rs-pu-arm > path";
      expect(flight.value(seam, "stroke", 0)).toBe(
        morph === "white" ? MONO.color : MONO.secondaryColor,
      );
      expect(strokeWidth(flight, seam, 0)).toBeGreaterThan(2);
      // The wing grows out of the back: no line is seen round its root, where the back lies over it
      const cap = maxBy(strokesOf(flight.all(`${NEAR} > path`)[0])[0]!, ([, y]) => y);
      const [root, end] = [[0, 0], cap].map((q) => flight.point(NEAR, q as Point, 0)) as [
        Point,
        Point,
      ];
      const far = distance(root, end) + strokeWidth(flight, seam, 0) / 4;
      const back = outline(flight, `${FLYER} > .rs-pu-belly + .rs-pu-body`, 0);
      const round = range(0, 350, 10)
        .map((a) => (a * Math.PI) / 180)
        .map((a): Point => [root[0] + far * Math.cos(a), root[1] + far * Math.sin(a)])
        .filter((q) => isInside(q, back, 0.5));
      expect(round.length).toBeGreaterThan(15);
      for (const q of round)
        expect(colorAt(flight, q, 0)).toBe(flight.value(`${NEAR} > path`, "fill", 0));
      expect(isOver(flight.all(seam)[0]!, flight.all(`${FLYER} > .rs-pu-body`)[0]!)).toBe(true);
      expect(isOver(flight.all(`${NEAR} > path`)[0]!, flight.all(seam)[0]!)).toBe(true);
    },
  );

  it("FR-010: an outline that holds on white and on dark pages lies round every part", () => {
    for (const morph of ["normal", "white"] as const)
      for (const behavior of ["billing", "flight"] as const) {
        const p = poseOf(setup({ morph, behavior }).frame);
        const copies = p.all(".rs-pu-hem *").filter((e) => p.opacity(e, 0) === 1);
        const birds = behavior === "billing" ? [LEFT, RIGHT] : [FLYER, FAR, NEAR];
        const parts = birds.flatMap((bird) => p.all(`${bird} .rs-pu-body,${bird} > .rs-pu-belly`));
        const feet = p.all(FEET).filter((e) => p.opacity(e, 0));
        expect(feet).toHaveLength(behavior === "billing" ? 4 : 1);
        parts.push(...feet);
        expect(parts.length).toBeGreaterThan(5);
        for (const part of [...parts, ...birds.slice(0, 1).flatMap((bird) => p.all(bill(bird)))]) {
          const hem = copies.find(
            (e) =>
              e.outerHTML === part.outerHTML &&
              isOver(part, e) &&
              distance(p.point(e, [0, 0], 0), p.point(part, [0, 0], 0)) < 0.01,
          );
          expect(hem, part.outerHTML).toBeDefined();
          expect(strokeWidth(p, hem!, 0)).toBeGreaterThan(2);
          for (const page of ["#ffffff", "#0d1117"])
            expect(contrast(p.value(hem!, "stroke", 0)!, page)).toBeGreaterThan(2.5);
        }
      }
  });

  it("FR-011: white has white plumage and keeps the colors of bill, skin and feet", () => {
    for (const [, behavior, bird, t, all] of BIRDS) {
      const [white, normal] = (["white", "normal"] as const).map((morph) =>
        painter(setup({ morph, behavior }).frame, t),
      );
      const pale = white!(`${all} .rs-pu-body`, skull(bird));
      expect(luminance(pale) > 0.8 && chroma(pale) < 20, pale).toBe(true);
      expect(luminance(white!(cheek(bird)))).toBeGreaterThan(0.9);
      for (const part of [bill(bird), skin(bird), eye(bird), FEET])
        expect(white!(part), part).toBe(normal!(part));
      const mono = painter(setup({ ...MONO, morph: "white", behavior }).frame, t);
      expect(mono(`${all} .rs-pu-body`, skull(bird))).toBe(MONO.secondaryColor);
      expect(mono(bill(bird))).toBe(MONO.color);
    }
    // The outline is all that is left of its body in mono
    for (const behavior of ["billing", "flight"] as const) {
      const p = poseOf(setup({ ...MONO, morph: "white", behavior }).frame);
      const hems = p.all(".rs-pu-hem .rs-pu-body").filter((e) => p.opacity(e, 0) === 1);
      expect(hems.length).toBeGreaterThan(5);
      for (const hem of hems) {
        expect(p.inherited(hem, "stroke", 0)).toBe(MONO.color);
        expect(strokeWidth(p, hem, 0)).toBeGreaterThan(2);
      }
    }
  });
});
