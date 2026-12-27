import { describe, expect, it } from "vitest";
import { EMPEROR_PENGUIN_INFO, EmperorPenguinSpinner } from "../../src/birds/emperor-penguin";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  dashesOf,
  distance,
  expectPlanted,
  farthest,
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

const setup = spinnerSetup(EmperorPenguinSpinner);
const FEED = poseOf(setup({ behavior: "feed-chick" }).frame);
const SLIDE = poseOf(setup({ behavior: "toboggan" }).frame);
const PAINT = painter(setup({}).frame);
const PAINT_SLIDE = painter(setup({ behavior: "toboggan" }).frame);

/** A part of the standing or of the sliding figure, not of the wider copies below that make the outline. */
const own = (part: string) => `${part}:not(.rs-ep-hem *,.rs-ep-gap *)`;
const stand = (part: string) => `.rs-ep-stand ${own(part)}`;
const prone = (part: string) => `.rs-ep-prone ${own(part)}`;
const FIGURES = [
  [FEED, stand, PAINT],
  [SLIDE, prone, PAINT_SLIDE],
] as const;

const SKULL = ".rs-ep-j + .rs-ep-head";
const TRUNK = stand(".rs-ep-u > path.rs-ep-body");
/** What turns: the trunk on the hip, the neck, the head. */
const [BOW, BEND, NOD] = [stand(".rs-ep-u:has(.rs-ep-n)"), stand(".rs-ep-n"), stand(".rs-ep-h")];
const [TAIL, FEET] = [stand(".rs-ep-tail"), stand(".rs-ep-foot")];
const [DOWN, FOLD] = [stand(".rs-ep-c"), stand(".rs-ep-fold")];
const BREAST = stand(".rs-ep-b > .rs-ep-belly");
const [CAP, FACE, NIB] = [stand(".rs-ep-cap"), stand(".rs-ep-face"), stand(".rs-ep-nib")];
const BEAK = stand(".rs-ep-k > path");
const SNOW = ".rs-ep-run:not(.rs-ep-lump)";
const DROPS = ".rs-ep-kick";
const [BLADE, BACK] = [prone(".rs-ep-blade"), prone(".rs-ep-surge > .rs-ep-body")];
const LYING = prone(".rs-ep-surge > .rs-ep-belly:not(.rs-ep-t ~ *)");
const [NEAR, FAR] = [prone(".rs-ep-surge > .rs-ep-t > path"), prone(".rs-ep-far path")];
/** The near foot with its outline. */
const SOLE = ".rs-ep-surge > .rs-ep-gap path";

/** How far a part has turned within the group around it, and the point it turns on. */
const turned = (p: Pose, part: string, t: Time) => turnOf(p.own(part, t));
function joint(p: Pose, part: string, t: Time) {
  const origin = p.value(part, "transform-origin", 0)!.split(" ").map(Number.parseFloat);
  return p.point(part, origin as Point, t);
}
/** The gape and the tips of the upper and the lower bill. */
function billOf(p: Pose, t: Time, figure = stand) {
  const gape = joint(p, figure(".rs-ep-j"), t);
  const [upper, lower] = [SKULL, ".rs-ep-j > .rs-ep-head"].map((part) =>
    farthest(outline(p, figure(part), t), gape),
  ) as [Point, Point];
  return { gape, upper, lower, open: distance(upper, lower) };
}
const chickTip = (t: Time) =>
  farthest(outline(FEED, NIB, t), [FEED.box(FACE, t).x, FEED.box(FACE, t).y]);
/** The upper end of a leg, and the middle of its toes. */
const legOf = (leg: string, t: Time) => {
  const { x, top, bottom } = boxOf(strokesOf(SLIDE.all(leg)[0])[0]!);
  return { hip: SLIDE.point(leg, [x, top + 1], t), toe: SLIDE.point(leg, [x, bottom], t) };
};
/** The color on top at a place of a figure at 0 s, curved lines included. */
function colorAt(p: Pose, place: Point) {
  const isLine = (e: Element) => p.inherited(e, "fill", 0) === "none";
  const covers = (e: Element) =>
    isLine(e)
      ? outline(p, e, 0).some((q) => distance(q, place) < strokeWidth(p, e, 0) / 2)
      : isInside(place, outline(p, e, 0));
  const top = [...p.all("path,circle")].reverse().find((e) => p.opacity(e, 0) === 1 && covers(e));
  return top && p.value(top, isLine(top) ? "stroke" : "fill", 0);
}
/** The colors met on the way through some places, each once. */
const met = (p: Pose, places: Point[]) =>
  runs(range(0, places.length - 1), (i) => colorAt(p, places[i]!) ?? "page").map(({ is }) => is);

describe("Emperor penguin", () => {
  describeSpinnerContract(EmperorPenguinSpinner, EMPEROR_PENGUIN_INFO, {
    spec: "106-emperor-penguin",
    scientificName: "Aptenodytes forsteri",
    behaviors: { "feed-chick": 6, toboggan: 3 },
    morphs: ["normal"],
    primary: "body",
    secondary: "belly",
    paper: ["belly", "patch", "fade", "down", "edge", "gap"],
    // The snow runs on, and what a foot throws up stays behind on it
    leavesFrame: ".rs-ep-run,.rs-ep-kick",
  });

  it("FR-001: from the side, facing right, on its feet and on the tail behind the heels", () => {
    const [skull, trunk, tail] = [stand(SKULL), TRUNK, TAIL].map((part) => FEED.box(part, 0));
    const feet = FEED.all(FEET).map((foot) => FEED.box(foot, 0));
    const ground = FEED.painted(".rs-ep-stand > .rs-ep-snow", 0)!;
    expect(billOf(FEED, 0).upper[0]).toBe(skull!.right);
    expect(tail!.left).toBeLessThan(trunk!.left - 5);
    // The tip of the tail lies on the ground too. The outline around them is 1.1 wide
    const tip = boxOf(outline(FEED, TAIL, 0).filter(([x]) => x < trunk!.left));
    expect(feet).toHaveLength(2);
    for (const { bottom } of [tip, ...feet])
      expect(bottom > ground.top - 2.1 && bottom < ground.bottom).toBe(true);
    const front = FEED.box(BREAST, 0).right;
    const shape = (feet.at(-1)!.bottom - skull!.top) / (front - trunk!.left);
    expect(shape > 1.8 && shape < 2.2, `${shape} times as high as wide`).toBe(true);
  });

  it.each(FIGURES)(
    "FR-002: black head, patch from orange to yellow, yellow neck, white belly",
    (p, figure, paint) => {
      const [head, belly] = [paint(figure(SKULL)), paint(figure(".rs-ep-belly"))];
      const [patch, fade] = [paint(figure(".rs-ep-patch")), paint(figure(".rs-ep-fade"))];
      expect(luminance(head)).toBeLessThan(0.05);
      const [red, green, blue] = channels(patch);
      expect(red > green + 60 && green > blue + 60, "orange").toBe(true);
      const [r, g, b] = channels(fade);
      expect(Math.min(r, g) > b + 40 && Math.abs(r - g) < 40, "yellow").toBe(true);
      expect(luminance(belly) > 0.9 && chroma(belly) < 20, "white").toBe(true);
      // From the shoulder forward, then from the crown down
      const [skull, spot] = [p.box(figure(SKULL), 0), p.box(figure(".rs-ep-patch"), 0)];
      const level = range(spot.left - 3, spot.right + 1, 0.25).map((x): Point => [x, spot.y]);
      expect(met(p, level).slice(-3)).toEqual([fade, patch, head]);
      const upright = range(skull.top + 1, skull.top + 60, 0.5).map((y): Point => [
        spot.right + 0.5,
        y,
      ]);
      expect(met(p, upright).slice(0, 3)).toEqual([head, fade, belly]);
    },
  );

  it("FR-002: a slender bill that curves down, with an orange-pink stripe on the lower half only", () => {
    const [skull, lower, stripe] = [SKULL, ".rs-ep-j > .rs-ep-head", ".rs-ep-stripe"].map((part) =>
      FEED.box(stand(part), 0),
    );
    const { gape, upper } = billOf(FEED, 0);
    expect(upper[0] - gape[0]).toBeGreaterThan((2 / 3) * (gape[0] - skull!.left));
    const ridge = outline(FEED, stand(SKULL), 0).filter(
      ([x, y]) => x > stripe!.left && y < upper[1],
    );
    const jaw = outline(FEED, stand(".rs-ep-j > .rs-ep-head"), 0).filter(([x]) => x > stripe!.left);
    const [deep, long] = [boxOf(jaw).bottom - ridge[0]![1], upper[0] - ridge[0]![0]];
    expect(deep / long).toBeLessThan(0.55);
    const slope = [0, ridge.length - 2].map((i) => slopeOf(ridge[i]!, ridge[i + 1]!));
    expect(slope[1]).toBeGreaterThan(slope[0]! + 10);
    expect(stripe!.top >= lower!.top && stripe!.bottom < lower!.bottom).toBe(true);
    const [red, green, blue] = channels(PAINT(stand(".rs-ep-stripe")));
    expect(red > green + 60 && green > blue && blue > 70, "orange-pink").toBe(true);
  });

  it("FR-003, FR-011: the chick sits on the feet, not on the ground, its back under the fold", () => {
    const foot = FEED.all(FEET).at(-1)!;
    const [down, toes, fold] = [DOWN, foot, FOLD].map((part) => FEED.box(part, 0));
    expect(isOver(FEED.all(DOWN)[0]!, foot)).toBe(true);
    expect(isInside([down!.x, down!.bottom - 0.5], outline(FEED, foot, 0))).toBe(true);
    expect(down!.bottom < toes!.bottom - 2 && down!.right < toes!.right).toBe(true);
    expect(isOver(FEED.all(FOLD)[0]!, FEED.all(DOWN)[0]!)).toBe(true);
    expect(isOver(FEED.all(FACE)[0]!, FEED.all(FOLD)[0]!)).toBe(true);
    // The back is covered from the head to the feet, the breast is not
    for (const y of [79, 84]) {
      expect(isInside([down!.left + 2, y], outline(FEED, FOLD, 0)), `the back at ${y}`).toBe(true);
      expect(colorAt(FEED, [down!.right - 3, y])).toBe(PAINT(DOWN));
    }
    expect(fold!.top).toBeGreaterThan(FEED.box(CAP, 0).top);
    expect(chickTip(0)[0]).toBeGreaterThan(FEED.box(FACE, 0).right + 2);
    const parent = toes!.bottom - FEED.box(stand(SKULL), 0).top;
    for (const t of moments(6))
      expect(down!.bottom - FEED.box(CAP, t).top).toBeLessThan(parent / 2);
  });

  it("FR-003: the chick has gray down, a white face, a black cap and a black bill", () => {
    expect(chroma(PAINT(DOWN))).toBeLessThan(30);
    expect(contrast(PAINT(DOWN), "#ffffff")).toBeGreaterThan(1.5);
    expect(luminance(PAINT(CAP, BEAK, NIB))).toBeLessThan(0.05);
    expect(luminance(PAINT(FACE))).toBeGreaterThan(0.9);
    const face = FEED.box(FACE, 0);
    // Black above and behind the face, white around the eye, on the cheek and on the chin
    for (const place of [
      [face.x, face.top + 1],
      [face.left + 1, face.y],
    ] as Point[])
      expect(colorAt(FEED, place)).toBe(PAINT(CAP));
    for (const place of [
      [face.x, face.y + 3],
      [face.x + 2, face.bottom - 1],
    ] as Point[])
      expect(colorAt(FEED, place)).toBe(PAINT(FACE));
  });

  it("FR-004: the chick waves its head with open bill, the parent glances down, then bows", () => {
    const times = moments(6);
    const y = times.map((t) => FEED.box(FACE, t).y);
    const raised = times.filter((_, i) => y[i]! < (y[i - 1] ?? 0) && y[i]! <= (y[i + 1] ?? 0));
    const when = (part: string, angle: number) => times.find((t) => turned(FEED, part, t) > angle)!;
    const [glance, trunk, neck] = [when(NOD, 7.5), when(BOW, 20), when(BEND, 20)];
    expect(glance < trunk && trunk <= neck).toBe(true);
    expect(turned(FEED, BOW, glance)).toBeLessThan(1);
    expect(raised[0]).toBeLessThan(when(BOW, 1));
    expect(raised.filter((t) => t < neck + 0.3).length).toBeGreaterThanOrEqual(2);
    for (const t of raised) expect(turned(FEED, stand(".rs-ep-k"), t)).toBeGreaterThan(15);
  });

  it("FR-004: twice the chick reaches between the parent's mandibles, and at rest it does", () => {
    const depth = (t: Time) => {
      const { gape, upper, lower, open } = billOf(FEED, t);
      const tip = chickTip(t);
      const inside = distance(gape, upper) - distance(gape, tip);
      // Asked first: in a bill that snaps shut the tip would count as outside
      if (inside > 1) expect(open, `open at ${t}`).toBeGreaterThan(5);
      if (!isInside(tip, [gape, upper, lower])) return 0;
      expect(Math.abs(slopeOf(gape, upper) - 90), `down at ${t}`).toBeLessThan(15);
      return inside;
    };
    const reaches = runs(moments(6, 0.04), (t) => depth(t) > 0).filter(({ is }) => is);
    expect(reaches).toHaveLength(2);
    // The parent dips its head toward the chick each time, and lifts it between
    const gape = (t: Time) => billOf(FEED, t).gape[1];
    const between = (reaches[0]!.to + reaches[1]!.from) / 2;
    for (const t of [...reaches.map(({ from, to }) => (from + to) / 2), "rest" as const]) {
      expect(depth(t)).toBeGreaterThan(6);
      expect(gape(t)).toBeGreaterThan(gape(between) + 1);
      expect(turned(FEED, BEND, t), "the neck too").toBeGreaterThan(
        turned(FEED, BEND, between) + 3,
      );
    }
    expect(turned(FEED, stand(".rs-ep-k"), "rest"), "both bills open at rest").toBeGreaterThan(15);
    for (const t of moments(6).filter((t) => turned(FEED, BOW, t) < 20))
      expect(billOf(FEED, t).open, `closed at ${t}`).toBeLessThan(4);
    for (const t of [0, 5.6]) {
      const { gape, upper } = billOf(FEED, t);
      expect(Math.abs(slopeOf(gape, upper)), "level").toBeLessThan(10);
    }
  });

  it("FR-004: feet, tail and the seat of the chick stay, and nothing comes apart", () => {
    for (const part of [...FEED.all(FEET), ...FEED.all(TAIL)])
      expect(spread(moments(6).map((t) => FEED.box(part, t).x + FEED.box(part, t).y))).toBe(0);
    const { bottom } = FEED.box(DOWN, 0);
    const seat = boxOf(outline(FEED, DOWN, 0).filter(([, y]) => y === bottom)).x;
    const hip = FEED.box(".rs-ep-stand > circle", 0);
    for (const t of ["rest" as const, ...moments(6)]) {
      const chick = outline(FEED, DOWN, t);
      expect(boxOf(chick).bottom).toBeCloseTo(bottom);
      expect(boxOf(chick.filter(([, y]) => y > bottom - 1e-6)).x).toBeCloseTo(seat);
      expect(distance(joint(FEED, BOW, t), [hip.x, hip.y])).toBeLessThan(0.1);
      expect(isInside(joint(FEED, BEND, t), outline(FEED, TRUNK, t))).toBe(true);
      expect(isInside(joint(FEED, NOD, t), outline(FEED, `${BEND} > .rs-ep-body`, t))).toBe(true);
      // The upper end of the chick's body stays in its head
      const neck = minBy(chick, ([, y]) => y);
      expect(isInside(neck, outline(FEED, FACE, t)), `the neck of the chick at ${t}`).toBe(true);
    }
  });

  it("FR-005, FR-011: the sliding bird lies on the snow, long and low, its bill closed and level", () => {
    const drawn = SLIDE.all(`${prone(".rs-ep-surge path")},${prone("circle")}`);
    const { width, height } = boxOf(drawn.flatMap((part) => SLIDE.strokes(part, 0)).flat());
    expect(width).toBeGreaterThan(2 * height);
    const snow = SLIDE.painted(SNOW, 0)!;
    const belly = SLIDE.all(".rs-ep-prone .rs-ep-hem > .rs-ep-belly")[0]!;
    expect(SLIDE.box(prone(SKULL), 0).top).toBeLessThan(SLIDE.box(BACK, 0).top);
    for (const t of ["rest" as const, ...moments(3)]) {
      const { bottom } = SLIDE.painted(belly, t)!;
      expect(bottom > snow.top && bottom < snow.bottom, `on the snow at ${t}`).toBe(true);
      const { gape, upper, open } = billOf(SLIDE, t, prone);
      expect(Math.abs(slopeOf(gape, upper)), "level").toBeLessThan(10);
      expect(open, "closed").toBeLessThan(4);
    }
  });

  it("FR-006: a foot moves with the snow, then trails behind on it and comes forward low", () => {
    const [ground, snow] = [dashesOf(SLIDE, SNOW), SLIDE.painted(SNOW, 0)!];
    const [near, far] = [NEAR, FAR].map((leg) => (t: Time) => legOf(leg, t).toe);
    const sole = (t: Time) => SLIDE.painted(SOLE, t)!.bottom;
    const push = { from: 0, to: 0.28, slack: 0.6, repeat: ground.repeat };
    expectPlanted((t) => [near!(t)[0], sole(t)], ground.at, push);
    for (const t of range(0, 0.6, 0.02))
      expect(sole(t) > snow.top && sole(t) < snow.bottom, `on the snow at ${t}`).toBe(true);
    for (const t of range(0.6, 1, 0.02)) expect(sole(t)).toBeGreaterThan(snow.top - 2);
    const [start, end, trail] = [0, 0.28, 0.45].map((t) => near!(t)[0]) as [number, number, number];
    expect(end - trail).toBeGreaterThan(2);
    expect(start - trail).toBeGreaterThan(15);
    expect(near!("rest")[0] - far!("rest")[0], "one foot forward, one back").toBeGreaterThan(15);
    for (const t of moments(1)) {
      expect(distance(near!(t), far!(t + 0.5)), "half a stride later").toBeLessThan(0.01);
      expect(isInside(legOf(NEAR, t).hip, outline(SLIDE, LYING, t)), `hip at ${t}`).toBe(true);
    }
  });

  it("FR-007: the flipper works in turn with its foot, upright to 60 degrees back, fixed at the shoulder", () => {
    const snow = SLIDE.painted(SNOW, 0)!;
    const root = (t: Time) => joint(SLIDE, prone(".rs-ep-w"), t);
    const angle = (t: Time) => slopeOf(root(t), farthest(outline(SLIDE, BLADE, t), root(t))) - 90;
    const times = moments(1, 0.01);
    const down = minBy(times, angle);
    expect(down > 0.4 && down < 0.55 && Math.abs(angle(down)) < 5, `down at ${down}`).toBe(true);
    expect(SLIDE.painted(BLADE, down)!.bottom).toBeGreaterThan(snow.top);
    // Farthest back as the foot of its side is set down, at 0 s
    for (const t of times) expect(angle(t)).toBeLessThan(angle(0) + 1.5);
    for (const t of [0, "rest"] as const) expect(Math.abs(angle(t) - 60)).toBeLessThan(5);
    for (const body of [...SLIDE.all(LYING), ...SLIDE.all(BACK)])
      expect(isOver(SLIDE.all(BLADE)[0]!, body)).toBe(true);
    for (const t of times) {
      expect(SLIDE.painted(BLADE, t)!.bottom).toBeLessThan(snow.bottom);
      expect(isInside(root(t), outline(SLIDE, BACK, t))).toBe(true);
    }
  });

  it("FR-008: snow flies up from the near foot as its push ends, and stays behind", () => {
    const seen = runs(moments(1, 0.01), (t) => SLIDE.opacity(DROPS, t) > 0.5);
    const flying = seen.filter(({ is }) => is);
    expect(flying).toHaveLength(1);
    const { from, to } = flying[0]!;
    expect(from > 0.15 && from <= 0.28 && to > 0.35, `from ${from} to ${to}`).toBe(true);
    const [snow, ground] = [SLIDE.painted(SNOW, 0)!, dashesOf(SLIDE, SNOW)];
    const [begin, high] = [SLIDE.box(DROPS, from), SLIDE.box(DROPS, 0.35)];
    expect(Math.abs(begin.x - legOf(NEAR, from).toe[0]), "at the toes").toBeLessThan(3);
    expect(begin.bottom > snow.top && begin.bottom < snow.bottom, "on the snow").toBe(true);
    expect(high.bottom).toBeLessThan(snow.top - 2);
    const origin = (t: Time) => joint(SLIDE, DROPS, t)[0];
    expect(origin(0.38) - origin(from)).toBeCloseTo(ground.at(0.38) - ground.at(from), 0);
    expect([SLIDE.opacity(DROPS, "rest"), FEED.opacity(DROPS, 0.25)]).toEqual([0, 0]);
  });

  it.each(FIGURES)("FR-009: the eye blinks, and a line stands in its place", (p, figure, paint) => {
    const [eye, line] = [figure(".rs-ep-eye"), figure(".rs-ep-j ~ .rs-ep-edge")];
    const closed = runs(moments(3, 0.02), (t) => p.opacity(eye, t) === 0).filter(({ is }) => is);
    expect(closed).toHaveLength(1);
    expect(closed[0]!.to - closed[0]!.from).toBeLessThan(0.3);
    const [open, shut] = [p.box(eye, 0), p.box(line, 0)];
    expect(isOver(p.all(eye)[0]!, p.all(line)[0]!)).toBe(true);
    expect(isInside([shut.left, shut.y], outline(p, `${eye} > .rs-ep-belly`, 0))).toBe(true);
    expect(shut.width).toBeGreaterThan(open.width / 3);
    expect(contrast(paint(line), paint(figure(SKULL)))).toBeGreaterThan(4);
  });

  it.each(FIGURES)(
    "FR-010: a line, paper in mono, runs along the hind edge of the flipper",
    (p, figure) => {
      const flipper = figure(":is(.rs-ep-f,.rs-ep-w) > .rs-ep-body");
      const edge = `${figure(".rs-ep-body")} + .rs-ep-edge`;
      const [line, around] = [outline(p, edge, 0), outline(p, flipper, 0)];
      expect(isOver(p.all(edge)[0]!, p.all(flipper)[0]!)).toBe(true);
      for (const point of line)
        expect(Math.min(...around.map((q) => distance(q, point)))).toBeLessThan(2);
      expect(boxOf(line).x).toBeLessThan(boxOf(around).x - 1);
      expect(boxOf(line).height).toBeGreaterThan(boxOf(around).height * 0.6);
      expect(strokeWidth(p, edge, 0)).toBeGreaterThan(1);
    },
  );

  /** The color of the wider copy that makes the outline of a part: below it, in the same place, and seen. */
  function hemOf(p: Pose, part: string) {
    const [shape] = p.all(part) as [Element];
    const copies = p
      .all(".rs-ep-hem *,.rs-ep-gap *")
      .filter((e) => e.outerHTML === shape.outerHTML);
    const [hem, ...more] = copies.filter(
      (e) =>
        distance(p.point(e, [0, 0], "rest"), p.point(shape, [0, 0], "rest")) === 0 &&
        p.opacity(e, 0) === 1,
    );
    expect([hem !== undefined, more], part).toEqual([true, []]);
    expect(strokeWidth(p, hem!, 0) >= 2 && isOver(shape, hem!), part).toBe(true);
    return p.value(hem!, "stroke", 0)!;
  }
  /** The parts that make the outlines, and those that move over the same black. */
  const AROUND = [
    [
      FEED,
      "feed-chick",
      [TRUNK, TAIL, `${BEND} > .rs-ep-body`, BREAST, stand(SKULL), DOWN, FACE, CAP],
      [NIB, BEAK],
    ],
    [SLIDE, "toboggan", [BACK, LYING, prone(SKULL), FAR], [NEAR]],
  ] as const;

  it("FR-010: in mono an ink outline, and paper around the chick's bill and the near foot", () => {
    for (const [, behavior, parts, over] of AROUND) {
      const p = poseOf(setup({ ...MONO, behavior }).frame);
      for (const part of parts) expect(hemOf(p, part), part).toBe(MONO.color);
      for (const part of over) {
        expect(p.value(part, "fill", 0)).toBe(MONO.color);
        expect(hemOf(p, part), part).toBe(MONO.secondaryColor);
      }
    }
  });

  it("FR-012: an outline that holds on white and on dark pages, around every figure and the fold", () => {
    const edge = `${FOLD} + .rs-ep-line`;
    const rims = AROUND.flatMap(([p, , parts, over]) =>
      [...parts, ...over].map((part) => hemOf(p, part)),
    );
    const [rim, ...others] = new Set([...rims, PAINT(edge)]);
    expect(others).toEqual([]);
    for (const page of ["#ffffff", "#0d1117"]) expect(contrast(rim!, page)).toBeGreaterThan(2.5);
    // The line of the fold parts its white from the gray of the chick
    expect(strokeWidth(FEED, edge, 0)).toBeGreaterThan(1);
    const middle = outline(FEED, edge, 0).filter(([, y]) => y > 79 && y < 88);
    expect(middle.length).toBeGreaterThan(5);
    for (const [x, y] of middle)
      expect(
        met(
          FEED,
          [-1.5, 0, 1.5].map((off): Point => [x + off, y]),
        ),
      ).toEqual([PAINT(FOLD), rim, PAINT(DOWN)]);
  });

  it("FR-011: no band across the breast", () => {
    for (const y of range(38, 56, 2))
      for (const x of range(46, 64, 3))
        expect(luminance(colorAt(FEED, [x, y])!), `${x}, ${y}`).toBeGreaterThan(0.75);
  });
});
