import { describe, expect, it } from "vitest";
import {
  BALD_EAGLE_INFO,
  type BaldEagleBehavior,
  type BaldEagleMorph,
  BaldEagleSpinner,
} from "../../src/birds/bald-eagle";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, spinnerSetup } from "../helpers";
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
  gapBetween,
  isInside,
  isOver,
  jointOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  paintOf,
  poseOf,
  range,
  runs,
  strokeWidth,
  strokesOf,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(BaldEagleSpinner);
const see = (behavior: BaldEagleBehavior, morph: BaldEagleMorph = "adult", more = {}) =>
  poseOf(setup({ behavior, morph, ...more }).frame);
const STICKS = see("arrange-sticks");
const EGGS = see("settle");
const BOTH = [STICKS, EGGS];
const ALWAYS: Time[] = ["rest", ...moments(6, 0.05)];
const SITTING: Time[] = ["rest", ...range(2.7, 5, 0.1)];

type Run = ReturnType<typeof runs<string>>[number];
const [BODY, WING] = [".rs-be-trunk > .rs-be-body", ".rs-be-wing > :not(.rs-be-edge)"];
const NECK = ".rs-be-neck:not(.rs-be-hem) > .rs-be-white:not(.rs-be-head)";
const SKULL = ".rs-be-neck:not(.rs-be-hem) > .rs-be-white.rs-be-head";
const HEM = ".rs-be-hem > .rs-be-white";
const COLLAR = `${HEM}:not(.rs-be-head)`;
const [TAIL, BILL, JAW, BROW] = [".rs-be-fan", ".rs-be-bill", ".rs-be-jaw", ".rs-be-brow"];
const [EYE, IRIS] = [".rs-be-eye", ".rs-be-iris"];
const [HELD, LAID, HOLD] = [".rs-be-held", ".rs-be-laid", ".rs-be-hold"];
const [EGG, ROLLED] = [".rs-be-egg", ".rs-be-roll"];
const [TOES, FISTS] = [".rs-be-foot:not(.rs-be-fist)", ".rs-be-fist"];
const [STICK, TWIG, STRAW] = [".rs-be-stick", ".rs-be-twig", ".rs-be-straw"];
const [LEG, BRIM, MASS] = [".rs-be-leg", ".rs-be-brim", ".rs-be-mass"];

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];
/** Where the two halves of the bill meet, and the point of the hook. */
const gape = (p: Pose, t: Time) => p.point(BILL, [37.6, -11.4], t);
const hook = (p: Pose, t: Time) => p.point(BILL, maxBy(drawn(p, BILL), y), t);
const open = (p: Pose, t: Time) => turnOf(p.own(JAW, t));
/** How far a part is turned in the frame: 0 for level, more with the front down. */
const tilt = (p: Pose, name: string, t: Time) => turnOf(p.matrix(name, t));
const breast = (p: Pose, t: Time) => p.point(BODY, [27.4, 0], t);
const colors = (p: Pose) => ({
  body: paintOf(p, `${BODY},.rs-be-leg`),
  wing: p.inherited(WING, "fill", 0)!,
  head: paintOf(p, `${NECK},${SKULL}`),
  tail: paintOf(p, TAIL),
  rim: paintOf(p, `${TAIL},${HEM}`, "stroke"),
  bill: paintOf(p, BILL),
  jaw: paintOf(p, JAW),
  iris: paintOf(p, IRIS),
  eye: paintOf(p, EYE),
});
const isYellow = (color: string) => {
  const [r, g, b] = channels(color);
  return r > 200 && g > 130 && g < r && b < 0.6 * g;
};
const isBrown = (color: string) => {
  const [r, g, b] = channels(color);
  return r > g + 15 && g > b + 5 && r < 1.6 * g;
};
/** The outline of a part as it is drawn, before the head or the neck turns it. */
const drawn = (p: Pose, name: string) => strokesOf(p.all(name)[0]).flat();
/** The sticks of the near rim, before the eagle. */
const nearRim = (p: Pose) =>
  [STICK, TWIG].flatMap((name) => p.strokes(p.all(name).at(-1)!, 0).map(dense));
/** The first time from `from` on at which something is so. */
const first = (is: (t: number) => boolean, from: number) => range(from, 6, 0.01).find(is)!;

describe("Bald eagle", () => {
  describeSpinnerContract(BaldEagleSpinner, BALD_EAGLE_INFO, {
    spec: "133-bald-eagle",
    scientificName: "Haliaeetus leucocephalus",
    behaviors: { "arrange-sticks": 6, settle: 6 },
    morphs: ["adult", "juvenile"],
    primary: "body",
    secondary: "head",
    sameColorAs: { juvenile: "adult" },
    paper: ["edge", "head", "tail", "straw", "mass", "egg", "seam"],
    paperOf: { juvenile: ["edge", "rim", "eye", "straw", "mass", "egg", "seam"] },
  });

  it("FR-001: from the side, facing right, the white tail in sight in every pose", () => {
    const { body, wing, head, tail } = colors(STICKS);
    for (const white of [head, tail]) expect(Math.min(...channels(white))).toBeGreaterThan(235);
    for (const brown of [body, wing]) {
      expect(channelSum(brown)).toBeLessThan(300);
      expect(isBrown(brown)).toBe(true);
    }
    const own = colors(see("arrange-sticks", "adult", { secondaryColor: "#ffcc55" }));
    expect([own.head, own.tail]).toEqual(["#ffcc55", "#ffcc55"]);
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const [end, trunk] = [p.point(TAIL, [-39.4, 2], t), p.box(BODY, t)];
        expect(x(hook(p, t)), `bill at ${t}`).toBeGreaterThan(trunk.x + 10);
        expect(x(end), `tail at ${t}`).toBeLessThan(trunk.left);
        expect(colorAt(p, end, t), `tail at ${t}`).toBe(tail);
      }
  });

  it("FR-001: a ragged white neck without a gap to head and breast", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const [neck, skull] = [outline(p, NECK, t), outline(p, SKULL, t)];
        const trunk = outline(p, BODY, t);
        expect(isInside(jointOf(p, SKULL, t), neck), `head at ${t}`).toBe(true);
        expect(isInside(jointOf(p, SKULL, t), skull, 3), `head at ${t}`).toBe(true);
        expect(isInside(jointOf(p, p.all(".rs-be-neck")[1]!, t), trunk, 3)).toBe(true);
      }
    // The points of the feathers hang over the brown breast
    const neck = outline(STICKS, NECK, "rest");
    const points = neck.filter((at, i) => {
      const beside = Math.max(y(neck[i - 1] ?? at), y(neck[i + 1] ?? at));
      return y(at) > beside + 0.5 && isInside(at, outline(STICKS, BODY, "rest"));
    });
    expect(points.length).toBeGreaterThanOrEqual(3);
  });

  it("FR-002: a long, hooked, yellow bill, a pale eye with a dark pupil under a brow, yellow feet", () => {
    const { bill, jaw, iris, eye } = colors(STICKS);
    for (const p of BOTH) {
      expect([bill, jaw, iris].every(isYellow)).toBe(true);
      expect(isYellow(paintOf(p, p === EGGS ? FISTS : TOES, "stroke"))).toBe(true);
      expect(channelSum(iris)).toBeGreaterThan(channelSum(bill));
    }
    const [upper, skull] = [boxOf(drawn(STICKS, BILL)), boxOf(drawn(STICKS, SKULL))];
    expect(STICKS.box(BROW, 0).y, "over the eye").toBeLessThan(STICKS.box(IRIS, 0).top);
    expect(channelSum(paintOf(STICKS, BROW, "stroke"))).toBeLessThan(150);
    expect(gapBetween(outline(EGGS, BILL, 0), outline(EGGS, JAW, 0)), "shut").toBeLessThan(0.3);
    const share = (upper.right - skull.right) / (upper.right - skull.left);
    expect([share > 0.28, share < 0.38], `a third, not ${share}`).toEqual([true, true]);
    for (const p of BOTH) {
      // Level at 0 s, shut or round the stick: the hook hangs well below the lower half
      const [top, low] = [p.box(BILL, 0), p.box(JAW, 0)];
      expect(top.bottom - low.bottom).toBeGreaterThan(0.18 * (low.bottom - top.top));
      for (const t of ALWAYS) {
        expect(colorAt(p, middleOf(p.box(p.all(EYE)[1]!, t)), t), `pupil at ${t}`).toBe(eye);
        expect(colorAt(p, p.point(IRIS, [26.5, -16.4], t), t), `iris at ${t}`).toBe(iris);
        expect(gapBetween(outline(p, BROW, t), outline(p, IRIS, t))).toBeLessThan(2);
      }
    }
  });

  it("FR-003: in a nest of straight, crossing sticks, wider than the eagle is long, on straw", () => {
    for (const p of BOTH) {
      const [far, near] = p.all(STICK) as [Element, Element];
      const twigs = p.all(TWIG).at(-1)!;
      const lines = [far, near, twigs].flatMap((line) => p.strokes(line, 0));
      expect(lines.every((line) => line.length === 2)).toBe(true);
      const front = nearRim(p);
      const crossed = front.filter((a) => front.some((b) => a !== b && gapBetween(a, b) < 0.5));
      expect(crossed).toHaveLength(front.length);
      const nest = boxOf(lines.flat());
      const feet = p.all(`${TOES},${FISTS}`).flatMap((foot) => p.strokes(foot, 0));
      for (const toe of feet) expect(isInside(toe.at(-1)!, outline(p, STRAW, 0))).toBe(true);
      expect(Math.min(...feet.map((toe) => gapBetween(toe, outline(p, LEG, 0))))).toBe(0);
      expect(channelSum(paintOf(p, STRAW))).toBeGreaterThan(channelSum(paintOf(p, TWIG, "stroke")));
      const [r, , b] = channels(paintOf(p, STRAW));
      expect(r).toBeGreaterThan(b + 60);
      for (const t of ALWAYS) {
        const eagle = boxOf([BILL, TAIL, BODY].flatMap((name) => outline(p, name, t)));
        expect(nest.width, `at ${t}`).toBeGreaterThan(1.05 * eagle.width);
        expect(gapBetween(outline(p, LEG, t), outline(p, BODY, t)), `on its legs at ${t}`).toBe(0);
      }
      const trunk = p.all(".rs-be-trunk");
      expect(trunk.every((group) => isOver(group, far) && isOver(near, group))).toBe(true);
      for (const line of [far, near, twigs]) expect(p.motion(line)).toBeUndefined();
    }
    // Sitting, it is sunk in behind the near rim
    const sitting = outline(EGGS, BODY, "rest");
    const over = nearRim(EGGS).filter((line) => line.some((at) => isInside(at, sitting)));
    expect(over.length).toBeGreaterThanOrEqual(2);
  });

  it("FR-004: head first, down to the rim, three times, clear of the nest between, lets go, up, and back", () => {
    const p = STICKS;
    const low = Math.max(...moments(6).map((t) => y(gape(p, t))));
    const nest = p.box(p.all(STICK)[0]!, 0).top;
    const place = (t: number) =>
      y(gape(p, t)) > low - 1 ? "rim" : y(gape(p, t)) < 45 ? "up" : "-";
    const order = runs(moments(6, 0.02), place).filter((run) => run.is !== "-");
    expect(order.map((run) => run.is)).toEqual(["up", "rim", "rim", "rim", "up", "rim", "up"]);
    const [, one, two, three, above, again] = order as [Run, Run, Run, Run, Run, Run, Run];
    for (const lift of [range(one.to, two.from, 0.02), range(two.to, three.from, 0.02)])
      expect(Math.min(...lift.map((t) => y(hook(p, t))))).toBeLessThan(nest - 5);
    // For well over half of the cycle the bill stands out against the page
    const free = moments(6, 0.02).filter((t) => y(hook(p, t)) < nest);
    expect(free.length).toBeGreaterThan(0.6 * moments(6, 0.02).length);
    // The head is on its way down before the trunk is
    const halfway = (turn: (t: number) => number) =>
      first((t) => turn(t) - turn(0.7) > (turn(one.from) - turn(0.7)) / 2, 0.7);
    const neck = p.all(".rs-be-neck")[1]!;
    expect(halfway((t) => turnOf(p.own(neck, t)))).toBeLessThan(
      halfway((t) => tilt(p, BODY, t)) - 0.15,
    );
    // The bill opens wide on the rim, is shut while the eagle looks down at the stick, and opens again for it
    expect(open(p, three.to)).toBeGreaterThan(15);
    for (const t of range(above.from + 0.1, above.to - 0.1, 0.05)) {
      expect(open(p, t), `at ${t}`).toBeLessThan(8);
      expect(tilt(p, BILL, t)).toBeGreaterThan(10);
    }
    expect(open(p, again.from)).toBeGreaterThan(15);
    expect(tilt(p, BODY, 0)).toBeLessThan(-25);
    expect(Math.abs(tilt(p, BILL, 0))).toBeLessThan(10);
  });

  it("FR-005: one stick, between the halves of the bill or still on the rim, never a jump", () => {
    const p = STICKS;
    const [held, laid] = [p.all(HELD)[0]!, p.all(LAID)[0]!];
    for (const stick of [held, laid])
      expect(isOver(p.all(BILL)[0]!, stick) && isOver(stick, p.all(JAW)[0]!)).toBe(true);
    expect(strokeWidth(p, laid, 4)).toBe(strokeWidth(p, held, 0));
    expect(p.value(laid, "stroke", 4)).toBe(paintOf(p, HELD, "stroke"));
    const seen = (t: number) => (p.opacity(held, t) === 1 ? "bill" : "rim");
    for (const t of moments(6, 0.01))
      expect([p.opacity(held, t), p.opacity(laid, t)].sort(), `one at ${t}`).toEqual([0, 1]);
    const order = runs(moments(6, 0.01), seen);
    expect(order.map((run) => run.is)).toEqual(["bill", "rim", "bill"]);
    for (const swap of [order[1]!.from, order[2]!.from]) {
      const [one, other] = [p.strokes(held, swap).flat(), p.strokes(laid, swap).flat()];
      const apart = one.map((at, i) => distance(at, other[i]!));
      expect(Math.max(...apart), `at ${swap}`).toBeLessThan(0.2);
    }
    expect(p.motion(laid)?.keyframes.every((frame) => !("transform" in frame.set))).toBe(true);
    // It lies on the sticks of the far rim
    const rim = p.strokes(p.all(STICK)[0]!, 0).map(dense);
    expect(Math.min(...rim.map((line) => gapBetween(line, dense(p.strokes(laid, 4)[0]!))))).toBe(0);
    for (const t of moments(6).filter((at) => seen(at) === "bill")) {
      const stick = dense(p.strokes(held, t)[0]!);
      expect(distanceTo(stick, gape(p, t)), `at ${t}`).toBeLessThan(1);
      expect(open(p, t)).toBeGreaterThan(5);
    }
  });

  it("FR-006: pulls an egg toward itself with the bill, and the egg turns as it moves", () => {
    const p = EGGS;
    const at = (t: number) => middleOf(outline(p, ROLLED, t));
    const moves = (t: number) => distance(at(t), at(t + 0.02)) > 0.005;
    const pulls = runs(moments(3, 0.02), moves).filter((run) => run.is);
    expect(pulls).toHaveLength(2);
    for (const { from, to } of pulls) {
      expect(x(at(from)) - x(at(to + 0.02))).toBeGreaterThan(1.5);
      const turned = turnBetween(tilt(p, ROLLED, from), tilt(p, ROLLED, to + 0.02));
      expect(turned).toBeLessThan(-20);
      for (const t of range(from, to, 0.02)) {
        const [egg, bill] = [outline(p, ROLLED, t), outline(p, BILL, t)];
        expect(gapBetween(egg, bill), `touches at ${t}`).toBeLessThan(0.6);
        expect(x(hook(p, t))).toBeGreaterThan(x(at(t)));
      }
    }
    // It goes back to its place unseen
    const back = range(pulls[1]!.to + 0.04, 5.98, 0.02).filter(moves);
    expect(back.length).toBeGreaterThan(0);
    for (const t of back) expect(colorAt(p, at(t), t), `at ${t}`).not.toBe(paintOf(p, EGG));
  });

  it("FR-006: breast first as the tail rises, ever smaller rocks, then up with the head, sits, rises", () => {
    const p = EGGS;
    const down = first((t) => y(breast(p, t)) > 70, 2.2);
    expect(tilt(p, BODY, down)).toBeGreaterThan(12);
    // The tail rises with the back as the breast goes down, and sinks only while it rocks
    const tail = (t: number) => tilt(p, TAIL, t);
    expect(tail(2.7)).toBeGreaterThan(Math.max(...range(0, 2.1, 0.1).map(tail)) + 5);
    const sinking = [2.7, 3.2, 3.7, 4.1, 4.6].map(tail);
    for (const i of [1, 2, 3, 4]) expect(sinking[i]!).toBeLessThan(sinking[i - 1]! - 2);
    for (const t of range(down, 4.1, 0.05))
      expect(Math.abs(turnOf(p.own(TAIL, t)))).toBeLessThan(9);
    // The trunk rises and sinks: the times at which it turns round
    const height = (t: number) => y(jointOf(p, BODY, t));
    const ways = runs(range(2.7, 4.06, 0.02), (t) =>
      Math.sign(height(t + 0.01) - height(t - 0.01)),
    );
    const sinks = ways.filter((run) => run.is > 0);
    expect(sinks.length).toBeGreaterThanOrEqual(3);
    const swings = ways.slice(1, -1).map((run) => Math.abs(height(run.to) - height(run.from)));
    for (const i of [0, 1]) expect(swings[i + 2]!).toBeLessThan(0.8 * swings[i]!);
    expect(height(sinks.at(-1)!.to)).toBeGreaterThan(height(sinks[0]!.to) + 0.5);
    // The wing rolls with it, three times to either side, and lies still before and after
    const roll = (t: number) => turnOf(p.own(".rs-be-wing", t));
    const sides = runs(moments(6, 0.02), (t) => (Math.abs(roll(t)) > 1 ? Math.sign(roll(t)) : 0));
    expect(sides.map((run) => run.is).filter(Boolean)).toEqual([1, -1, 1, -1, 1, -1]);
    expect([sides[0]!.to > 2.4, sides.at(-1)!.from < 4.4]).toEqual([true, true]);
    const far = sides
      .filter((run) => run.is)
      .map((run) => Math.max(...range(run.from, run.to, 0.02).map((t) => Math.abs(roll(t)))));
    for (const i of [0, 1]) expect(far[i + 4]!).toBeLessThan(0.7 * far[i]!);
    // Sits and looks ahead, then stands
    for (const t of [4.6, 4.9]) {
      expect(y(gape(p, t))).toBeLessThan(y(gape(p, 3.5)) - 10);
      expect(y(breast(p, t))).toBeGreaterThan(58);
      expect(Math.abs(tilt(p, BILL, t))).toBeLessThan(10);
    }
    expect(y(breast(p, 5.95))).toBeLessThan(40);
  });

  it("FR-007: the bill stays on a branch of the nest while the body rocks, and leaves it", () => {
    const p = EGGS;
    const [hold, bill, jaw] = [HOLD, BILL, JAW].map((name) => p.all(name)[0]!) as Element[];
    expect(isOver(bill!, hold!) && isOver(hold!, jaw!)).toBe(true);
    const branch = dense(p.strokes(hold!, 3)[0]!);
    for (const t of range(2.7, 4.08, 0.02)) {
      expect(distanceTo(branch, gape(p, t)), `at ${t}`).toBeLessThan(1.3);
      expect(distance(gape(p, t), gape(p, 2.7)), `at ${t}`).toBeLessThan(1.3);
      expect(open(p, t)).toBeGreaterThan(5);
    }
    expect(p.motion(hold!)).toBeUndefined();
    expect(gapBetween(branch, outline(p, BILL, "rest")), "free at rest").toBeGreaterThan(4);
    expect(y(maxBy(branch, y))).toBeGreaterThan(p.box(STRAW, 0).top + 5);
  });

  it("FR-008: two plain eggs before the closed feet, all covered by the sitting eagle", () => {
    const p = EGGS;
    const eggs = p.all(EGG);
    expect(eggs).toHaveLength(2);
    expect(Math.min(...channels(paintOf(p, EGG)))).toBeGreaterThan(215);
    const toes = Math.max(...p.strokes(FISTS, 0).flat().map(x));
    // Sitting, the body lies over the feet and the eggs with their edge, or a stick of the near rim does
    const rim = [STICK, TWIG].map((name) => paintOf(p, name, "stroke"));
    const shown = (at: Point, t: Time) =>
      !isInside(at, outline(p, BODY, t), 0.6) && !rim.includes(colorAt(p, at, t)!);
    for (const t of SITTING) {
      const heels = p.strokes(FISTS, t).flat();
      const edges = eggs.flatMap((egg) => outline(p, egg, t));
      const hidden = [...heels.map(([px, py]): Point => [px - 1.6, py]), ...edges];
      expect(hidden.filter((at) => shown(at, t))).toEqual([]);
    }
    for (const egg of eggs) {
      expect(p.box(egg, 0).x).toBeGreaterThan(toes + 2);
      expect(isInside(middleOf(p.box(egg, 0)), outline(p, STRAW, 0))).toBe(true);
      expect(colorAt(p, middleOf(p.box(egg, 0)), 0)).toBe(paintOf(p, EGG));
      expect(STICKS.opacity(STICKS.all(EGG)[0]!, 0)).toBe(0);
    }
    const feet = [p, STICKS].map((pose) => [pose.opacity(FISTS, 0), pose.opacity(TOES, 0)]);
    expect(feet.flat()).toEqual([1, 0, 0, 1]);
    // Three toes on each foot, apart
    const lines = STICKS.strokes(TOES, 0);
    expect(lines).toHaveLength(6);
    for (const foot of [lines.slice(0, 3), lines.slice(3)]) {
      const tips = foot.map((line) => line.at(-1)!).sort((a, b) => a[0] - b[0]);
      expect(Math.min(tips[1]![0] - tips[0]![0], tips[2]![0] - tips[1]![0])).toBeGreaterThan(3);
    }
  });

  it("FR-009: the juvenile is dark all over with yellow feet, and only adults sit on eggs", () => {
    const [adult, young] = [colors(STICKS), colors(see("arrange-sticks", "juvenile"))];
    for (const brown of [young.head, young.tail]) {
      expect(contrast(brown, young.body)).toBeLessThan(1.4);
      expect(channelSum(brown)).toBeLessThanOrEqual(channelSum(young.body));
      expect(isBrown(brown)).toBe(true);
    }
    const [r, g, b] = channels(young.bill);
    expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThan(20);
    expect(channelSum(young.bill)).toBeLessThan(0.8 * channelSum(adult.bill));
    expect(channelSum(young.iris)).toBeLessThan(0.5 * channelSum(adult.iris));
    expect(isBrown(young.iris)).toBe(true);
    expect(isYellow(paintOf(see("arrange-sticks", "juvenile"), TOES, "stroke"))).toBe(true);
    expect(colors(see("settle", "juvenile"))).toEqual(adult);
  });

  it("FR-010: in mono a white head and tail in an outline, or a dark head with a line round it", () => {
    const [works, sits] = [see("arrange-sticks", "adult", MONO), see("settle", "adult", MONO)];
    const young = see("arrange-sticks", "juvenile", MONO);
    for (const p of [works, sits]) {
      const { body, head, tail, rim, bill } = colors(p);
      expect([body, rim, bill]).toEqual([MONO.color, MONO.color, MONO.color]);
      expect([head, tail]).toEqual([MONO.secondaryColor, MONO.secondaryColor]);
      expect(paintOf(p, `${STICK},${TWIG}`, "stroke")).toBe(MONO.color);
      for (const name of [STRAW, MASS]) expect(p.value(name, "fill", 0)).toBe("none");
      for (const t of ALWAYS) {
        expect(colorAt(p, p.point(SKULL, [25, -9], t), t)).toBe(MONO.secondaryColor);
        // The outline over the crown
        expect(colorAt(p, p.point(SKULL, [25.6, -24.6], t), t), `crown at ${t}`).toBe(MONO.color);
      }
      for (const line of [COLLAR, TAIL]) expect(strokeWidth(p, line, 0)).toBeGreaterThan(2);
    }
    // A gap of paper round the bill parts it from breast, nest and stick at any time
    for (const p of [works, sits, young]) {
      for (const half of [BILL, JAW]) {
        expect(p.value(half, "paint-order", 0)).toBe("stroke");
        expect(strokeWidth(p, half, 0)).toBeGreaterThanOrEqual(2);
        expect(paintOf(p, half, "stroke")).toBe(MONO.secondaryColor);
      }
      for (const t of ALWAYS)
        for (const edge of outline(p, BILL, t).filter((_, i) => i % 9 === 0))
          expect(colorAt(p, edge, t), `round the bill at ${t}`).toBe(MONO.secondaryColor);
    }
    // And one under the sticks of the near rim ends the sitting bird there
    const below = SITTING.flatMap((t) =>
      outline(sits, BODY, t)
        .map(([px, py]): Point => [px, py - 0.5])
        .filter((at) => y(at) > 84 && nearRim(sits).every((line) => distanceTo(line, at) > 0.7))
        .map((at) => colorAt(sits, at, t)),
    );
    expect(new Set(below)).toEqual(new Set([MONO.secondaryColor]));
    expect(EGGS.seen(BRIM, "stroke", 0)).toBe(false);
    expect([colors(young).head, colors(young).tail]).toEqual([MONO.color, MONO.color]);
    expect(colors(young).rim).toBe(MONO.secondaryColor);
    expect(strokeWidth(young, COLLAR, 0)).toBeGreaterThan(2);
    expect(isOver(young.all(COLLAR)[0]!, young.all(WING)[0]!)).toBe(true);
  });

  it("FR-011: nothing else is drawn, and the bill is shut while it does nothing", () => {
    for (const p of BOTH) {
      expect(p.all("path,circle,ellipse,rect,line,polygon,polyline,text,use")).toHaveLength(28);
      // The crown is smooth: one bow from the bill to the nape, without a crest
      for (const line of [drawn(p, NECK), drawn(p, SKULL)])
        for (const level of range(y(minBy(line, y)) + 1, -9))
          expect(crossings(line, "y", level), `at ${level}`).toHaveLength(2);
    }
    for (const t of ALWAYS.filter((at) => at === "rest" || at < 2.1 || at > 4.4))
      expect(open(EGGS, t), `at ${t}`).toBe(0);
  });

  it("edge cases: at rest upright with the stick in the bill, or on the eggs looking ahead", () => {
    expect(tilt(STICKS, BODY, "rest")).toBeLessThan(-25);
    for (const p of BOTH) expect(Math.abs(tilt(p, BILL, "rest"))).toBeLessThan(10);
    const sticks = BOTH.flatMap((p) => [p.opacity(HELD, "rest"), p.opacity(LAID, "rest")]);
    expect(sticks).toEqual([1, 0, 0, 0]);
    expect(open(STICKS, "rest")).toBeGreaterThan(5);
    expect(y(breast(EGGS, "rest"))).toBeGreaterThan(58);
  });
});
