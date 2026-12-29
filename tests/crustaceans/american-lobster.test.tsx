import { describe, expect, it } from "vitest";
import {
  AMERICAN_LOBSTER_INFO,
  AmericanLobsterSpinner,
} from "../../src/crustaceans/american-lobster";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  crossings,
  dense,
  distance,
  distanceTo,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jointOf,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  painter,
  poseOf,
  range,
  slopeOf,
  spread,
  strokeWidth,
  turnBetween,
} from "../pose";

const setup = spinnerSetup(AmericanLobsterSpinner);
const PUSH = poseOf(setup({ behavior: "bulldoze" }).frame);
const SPREAD = poseOf(setup({ behavior: "claw-spread" }).frame);
const BOTH = [PUSH, SPREAD];
const CYCLE = moments(5, 0.1);
const ALWAYS: Time[] = ["rest", ...CYCLE];
/** The heap has sunk flat; the animal is back at its shelter. */
const [FLAT, BACK] = [1.8, 3.4];

const [LEFT, RIGHT] = [".rs-lo-go > .rs-lo-body", ".rs-lo-go > .rs-lo-r > .rs-lo-body"];
const [TAIL, TAIL_RIGHT] = [".rs-lo-tail > .rs-lo-body", ".rs-lo-tail > .rs-lo-r > .rs-lo-body"];
const [PALM, FINGER] = [".rs-lo-claw > .rs-lo-body", ".rs-lo-finger"];
const LEG = ":is(.rs-lo-s,.rs-lo-t) .rs-lo-leg";
/** The antennae: laid back, and pointing ahead. */
const [LAID, AHEAD] = [".rs-lo-back", ".rs-lo-ahead"];
/** The fan, and its left half. */
const [FAN, HALF] = [".rs-lo-fan", ".rs-lo-fin > .rs-lo-fan"];
const [HEAP, GROUND] = [".rs-lo-pile > .rs-lo-heap", ".rs-lo-strewn > .rs-lo-heap"];
const [ROCK, HOLE, SPOT] = [".rs-lo-rock", ".rs-lo-hole", ".rs-lo-spot"];

/** The tip of the snout, and how long and wide the shell behind it is. */
const snout = (p: Pose, t: Time) => minBy(outline(p, LEFT, t), ([, y]) => y);
const shell = (p: Pose, t: Time) => ({
  long: p.box(LEFT, t).height,
  wide: p.box(RIGHT, t).right - p.box(LEFT, t).left,
});
/** Both claws, the broad one first: the box around palm and finger, and the two tips. */
const claws = (p: Pose, t: Time) =>
  p.all(".rs-lo-claw").map((claw) => {
    const [finger, palm] = [FINGER, ":scope > .rs-lo-body"].map((part) =>
      outline(p, claw.querySelector(part)!, t),
    ) as [Point[], Point[]];
    const hinge = p.point(claw, [0, 0], t);
    const tips = [farthest(palm, hinge), farthest(finger, hinge)] as const;
    return { claw, hinge, palm, finger, tips, gape: distance(...tips) };
  });
/** The eight feet: of every group of two legs the end of the front and of the rear one. */
const feet = (p: Pose, t: Time) =>
  p.all(LEG).flatMap((legs) => {
    const [front, , rear] = p.strokes(legs, t);
    return [front!.at(-1)!, rear!.at(-1)!];
  });

describe("American lobster", () => {
  describeSpinnerContract(AmericanLobsterSpinner, AMERICAN_LOBSTER_INFO, {
    spec: "131-american-lobster",
    scientificName: "Homarus americanus",
    behaviors: { bulldoze: 5, "claw-spread": 5 },
    morphs: ["normal", "blue", "yellow", "calico", "split"],
    primary: "body",
    secondary: "trim",
    paper: ["seam", "glint"],
    paperOf: { calico: ["seam", "glint", "spot"] },
  });

  it("FR-001: from above, the claws ahead, the tail toward a rock on both sides of a dark entrance", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        for (const { tips } of claws(p, t))
          for (const tip of tips) expect(tip[1]).toBeLessThan(snout(p, t)[1]);
        expect(p.box(HALF, t).bottom).toBeGreaterThan(p.box(TAIL, t).bottom);
        expect(p.box(LEFT, t).bottom).toBeLessThan(p.painted(HOLE, t)!.bottom);
        // Both halves of the body meet on one line
        expect(p.box(LEFT, t).right).toBeGreaterThan(p.box(RIGHT, t).left);
      }
    // The rock is low before the entrance and rises beside it; the end of the tail goes under its low edge
    const edge = PUSH.painted(HOLE, 0)!.bottom;
    const rock = outline(PUSH, ROCK, 0);
    const [low, ...sides] = [50, 12, 88].map((x) => crossings(rock, "x", x)[0]!);
    expect(Math.abs(low! - edge)).toBeLessThan(1);
    for (const side of sides) expect(side).toBeLessThan(edge - 8);
    expect(PUSH.painted(HALF, 1)!.bottom).toBeLessThan(edge);
    expect(PUSH.box(HALF, BACK).bottom).toBeGreaterThan(edge + 8);
    expect(PUSH.painted(HALF, BACK)?.bottom ?? 0).toBeLessThan(edge + 0.1);
    expect(isOver(PUSH.all(TAIL)[0]!, PUSH.all(HOLE)[0]!)).toBe(true);
    expect(PUSH.box(HOLE, 0).top).toBeLessThan(edge - 8);
    const paint = painter(setup().frame);
    expect(channelSum(paint(HOLE))).toBeLessThan(0.6 * channelSum(paint(ROCK)));
  });

  it("FR-002: two big claws, the left one broad, the right one slim, their fingers on the inside", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const [crusher, cutter] = claws(p, t);
        expect(claws(p, t)).toHaveLength(2);
        const middle = snout(p, t)[0];
        expect(crusher!.hinge[0]).toBeLessThan(middle);
        expect(cutter!.hinge[0]).toBeGreaterThan(middle);
        const width = ({ palm, hinge, tips }: typeof crusher & object) => {
          const along = (slopeOf(hinge, tips[0]) * Math.PI) / 180;
          return spread(palm.map(([x, y]) => -x * Math.sin(along) + y * Math.cos(along)));
        };
        expect(width(crusher!)).toBeGreaterThan(1.3 * width(cutter!));
        for (const { hinge, tips, finger, palm, gape } of [crusher!, cutter!]) {
          expect(distance(hinge, tips[0])).toBeGreaterThan(0.85 * shell(p, t).long);
          expect(Math.abs(tips[1][0] - middle)).toBeLessThan(Math.abs(tips[0][0] - middle));
          expect(gapBetween(finger, palm), `the finger is joined to the palm at ${t}`).toBe(0);
          expect(gape).toBeGreaterThan(1);
        }
        // Palm, arm and shell hold together
        for (const [i, arm] of p.all(".rs-lo-arm > .rs-lo-body").entries()) {
          expect(gapBetween(outline(p, arm, t), claws(p, t)[i]!.palm)).toBe(0);
          expect(gapBetween(outline(p, arm, t), outline(p, [LEFT, RIGHT][i]!, t))).toBe(0);
        }
      }
  });

  it("FR-003: four pairs of walking legs under the shell, small pincers on the first two only", () => {
    for (const p of BOTH)
      for (const t of ALWAYS) {
        expect(feet(p, t)).toHaveLength(8);
        const [left, right] = [LEFT, RIGHT].map((half) => outline(p, half, t));
        for (const legs of p.all(LEG)) {
          const [front, pincer, rear] = p.strokes(legs, t);
          expect(p.strokes(legs, t)).toHaveLength(3);
          for (const root of [front![0]!, rear![0]!])
            expect(isInside(root, left!) || isInside(root, right!), `a root at ${t}`).toBe(true);
          // The second finger starts on the front leg and is as short as the last joint
          expect(distanceTo(front!, pincer![0]!)).toBeLessThan(0.1);
          expect(lengthOf(pincer!)).toBeGreaterThan(2);
          expect(lengthOf(pincer!)).toBeLessThan(0.25 * lengthOf(front!));
          for (const half of [LEFT, RIGHT]) expect(isOver(p.all(half)[0]!, legs)).toBe(true);
          expect(rear!.at(-1)![1]).toBeGreaterThan(front!.at(-1)![1] + 5);
        }
      }
  });

  it("FR-004: an abdomen of six rings, a little narrower than the shell, and a fan of five blades, twice as wide", () => {
    for (const p of BOTH) {
      const tail = p.box(TAIL_RIGHT, 0).right - p.box(TAIL, 0).left;
      expect(tail).toBeLessThan(shell(p, 0).wide);
      const fan = p.all(FAN).map((half) => p.box(half, 0));
      expect(fan[1]!.right - fan[0]!.left).toBeGreaterThan(1.8 * shell(p, 0).wide);
      expect(p.box(HALF, 0).bottom - p.box(LEFT, 0).bottom).toBeGreaterThan(shell(p, 0).long);
      const [rings, blades] = [".rs-lo-tail > .rs-lo-seam", ".rs-lo-fin > .rs-lo-seam"].map((s) =>
        p.strokes(s, 0),
      );
      expect([rings!.length + 1, blades!.length + 1]).toEqual([6, 5]);
      for (const [i, ring] of rings!.entries()) {
        const [left, right] = [TAIL, TAIL_RIGHT].map((half) =>
          crossings(outline(p, half, 0), "y", middleOf(ring)[1]),
        );
        const share = (right!.at(-1)! - left![0]!) / shell(p, 0).wide;
        expect(share > 0.7 && share < 0.95, `ring ${i} is ${share} of the shell`).toBe(true);
        expect(spread(ring.map(([x]) => x))).toBeGreaterThan(0.5 * shell(p, 0).wide);
        const before = i ? middleOf(rings![i - 1]!)[1] : p.box(LEFT, 0).bottom;
        expect(middleOf(ring)[1] - before, `ring ${i}`).toBeGreaterThan(2);
      }
      const halves = p.all(FAN).map((half) => outline(p, half, 0));
      for (const point of blades!.flat())
        expect(halves.some((half) => isInside(point, half))).toBe(true);
    }
    for (const t of ALWAYS)
      expect(gapBetween(outline(PUSH, TAIL, t), outline(PUSH, LEFT, t))).toBe(0);
  });

  it("FR-005: two long antennae, laid back or pointing ahead, move in turn; four feelers, two dark eyes", () => {
    for (const [p, seen, hidden, from, to] of [
      [PUSH, LAID, AHEAD, 100, 135],
      [SPREAD, AHEAD, LAID, 10, 45],
    ] as const) {
      const turns = ALWAYS.map((t) =>
        p.all(seen).map((line, i) => {
          const [root, tip] = [outline(p, line, t)[0]!, outline(p, line, t).at(-1)!];
          expect(distance(root, tip)).toBeGreaterThan(1.2 * shell(p, t).long);
          expect(p.opacity(line, t)).toBe(1);
          // From straight ahead, out to its own side
          const out = turnBetween(-90, slopeOf(root, tip)) * Math.sign(root[0] - snout(p, t)[0]);
          expect(out > from && out < to, `${seen} ${i} at ${t}: ${out}`).toBe(true);
          return out;
        }),
      );
      expect(turns[0]).toHaveLength(2);
      const widest = [0, 1].map((i) => maxBy(CYCLE, (t) => turns[ALWAYS.indexOf(t)]![i]!));
      expect(Math.abs(widest[0]! - widest[1]!)).toBeGreaterThan(0.25);
      for (const i of [0, 1]) expect(spread(turns.map((all) => all[i]!))).toBeGreaterThan(8);
      for (const line of p.all(seen)) expect(p.motion(line)!.seconds).toBeGreaterThan(2);
      for (const line of p.all(hidden)) expect(p.opacity(line, "rest")).toBe(0);
      const short = p.all(".rs-lo-feel > path:first-child").flatMap((f) => p.strokes(f, 0));
      expect(short).toHaveLength(4);
      for (const line of short) {
        expect(lengthOf(line)).toBeLessThan(0.5 * shell(p, 0).long);
        expect(line.at(-1)![1]).toBeLessThan(snout(p, 0)[1]);
      }
      const eyes = p.all(".rs-lo-eye").map((eye) => {
        for (const half of [LEFT, RIGHT]) expect(isOver(eye, p.all(half)[0]!)).toBe(true);
        expect(p.box(eye, 0).y).toBeGreaterThan(snout(p, 0)[1] + 4);
        return Math.sign(p.box(eye, 0).x - snout(p, 0)[0]);
      });
      expect(eyes).toEqual([-1, 1]);
    }
  });

  it("FR-006: sand comes from under the rock to the head, it walks out, opens the claws, the heap sinks, it backs in", () => {
    const top = (t: Time) => snout(PUSH, t)[1];
    const size = (t: Time) => PUSH.box(HEAP, t).width * PUSH.box(HEAP, t).height;
    const each = (times: number[], check: (now: number, before: number) => void) => {
      for (const [i, t] of times.slice(1).entries()) check(t, times[i]!);
    };
    // From below the tail, under the animal, to before the head
    expect(PUSH.box(HEAP, 3.2).bottom).toBeGreaterThan(PUSH.painted(HOLE, 0)!.bottom);
    each(range(3.1, 4.1, 0.1), (now, before) => {
      expect(PUSH.box(HEAP, now).y).toBeLessThan(PUSH.box(HEAP, before).y - 2);
      expect(Math.abs(PUSH.box(HEAP, now).x - 50)).toBeLessThan(1);
    });
    for (const part of [LEFT, PALM])
      expect(isOver(PUSH.all(part)[0]!, PUSH.all(HEAP)[0]!)).toBe(true);
    each([...range(4.3, 4.9, 0.1), ...range(0, 0.7, 0.1)], (now, before) => {
      expect(top(now)).toBeLessThan(top(before));
      expect(size(now)).toBeGreaterThan(size(before));
    });
    // It stands, and the claws are open before the heap sinks
    expect(spread(range(0.8, 1.7, 0.1).map(top))).toBeLessThan(0.1);
    const room = (t: Time) => claws(PUSH, t)[1]!.tips[1][0] - claws(PUSH, t)[0]!.tips[1][0];
    expect(size(1.1)).toBeCloseTo(size(0.8));
    expect(room(1.1)).toBeGreaterThan(room(0.8) + 5);
    expect(PUSH.box(HEAP, FLAT).height).toBeLessThan(0.65 * PUSH.box(HEAP, 1.1).height);
    each(range(1.8, 3.1, 0.1), (now, before) => expect(top(now)).toBeGreaterThan(top(before)));
    expect(spread(CYCLE.map(top))).toBeGreaterThan(15);
  });

  it("FR-007: the heap lies between the claws; let go, it stays as a flat patch, and no sand comes or goes in view", () => {
    // It reaches under the fingers, not past them into the openings
    for (const t of ["rest", ...range(4.4, 4.9, 0.1), ...range(0, 2, 0.1)] as Time[]) {
      const heap = outline(PUSH, HEAP, t);
      expect(middleOf(heap)[1]).toBeLessThan(snout(PUSH, t)[1]);
      if (t === "rest" || t > 4 || t < 1)
        expect(PUSH.box(HEAP, t).bottom).toBeGreaterThan(snout(PUSH, t)[1] - 3);
      const [left, right] = [minBy(heap, ([x]) => x), maxBy(heap, ([x]) => x)];
      const [crusher, cutter] = claws(PUSH, t).map(({ finger }) => finger);
      expect(left[0]).toBeGreaterThan(crossings(crusher!, "y", left[1])[0]!);
      expect(right[0]).toBeLessThan(crossings(cutter!, "y", right[1]).at(-1)!);
    }
    const [patch, edge] = [PUSH.box(GROUND, 0), PUSH.painted(HOLE, 0)!.bottom];
    expect(patch.width).toBeGreaterThan(2.5 * patch.height);
    for (const t of ALWAYS) {
      expect(PUSH.box(GROUND, t)).toEqual(patch);
      expect(PUSH.opacity(GROUND, t)).toBeGreaterThan(0.6);
    }
    // The heap is one with the patch while it fades and while it is gone, and starts again under the rock
    const same = (t: number) =>
      outline(PUSH, HEAP, t).every((at, i) => distance(at, outline(PUSH, GROUND, 0)[i]!) < 0.1);
    let fading = 0;
    for (const t of range(0, 5, 0.01)) {
      const [now, next] = [PUSH.box(HEAP, t), PUSH.box(HEAP, (t + 0.01) % 5)];
      if (PUSH.opacity(HEAP, t) < 1) fading++;
      if (PUSH.opacity(HEAP, t) < 1 || Math.abs(now.y - next.y) > 1.5)
        expect(same(t) || now.top > edge, `the sand comes or goes in view at ${t}`).toBe(true);
      if (same(t) && !same((t + 0.01) % 5)) expect(next.top).toBeGreaterThan(edge);
    }
    expect(fading).toBeGreaterThan(80);
    // Loose grains around it
    const grains = PUSH.strokes(".rs-lo-strewn > .rs-lo-grain:last-child", 0).map(([at]) => at!);
    expect(grains.length).toBeGreaterThan(5);
    for (const grain of grains) expect(isInside(grain, outline(PUSH, GROUND, 0))).toBe(false);
  });

  it("FR-008: while it walks, four feet stand and the other four step ahead of the body", () => {
    const fine = moments(5, 0.05);
    let walked = 0;
    for (const [i, t] of fine.entries()) {
      const next = fine[(i + 1) % fine.length]!;
      const [now, then] = [feet(PUSH, t), feet(PUSH, next)];
      const way = snout(PUSH, next)[1] - snout(PUSH, t)[1];
      if (Math.abs(way) < 0.1) continue;
      walked++;
      const moved = now.map(([, y], foot) => (then[foot]![1] - y) / way);
      // Legs 1 and 3 of one side together with 2 and 4 of the other
      const [one, other] = [
        [0, 1, 6, 7],
        [2, 3, 4, 5],
      ].map((set) => set.map((foot) => moved[foot]!));
      const [stand, swing] =
        Math.abs(one![0]!) < Math.abs(other![0]!) ? [one, other] : [other, one];
      for (const share of stand!)
        expect(Math.abs(share), `a foot stands at ${t}`).toBeLessThan(0.15);
      for (const share of swing!) expect(share, `a foot steps at ${t}`).toBeGreaterThan(1.05);
    }
    expect(walked).toBeGreaterThan(50);
    for (const foot of feet(SPREAD, 0).keys())
      expect(spread(CYCLE.map((t) => feet(SPREAD, t)[foot]![1]))).toBeLessThan(0.5);
  });

  it("FR-009: in claw-spread both claws go wide apart and open, stay there, and come together again", () => {
    /** How far each claw is turned out from straight ahead, from the root of the arm to its tip. */
    const out = (p: Pose, t: Time) =>
      p.all(".rs-lo-arm").map((arm, i) => {
        const turn = turnBetween(-90, slopeOf(jointOf(p, arm, t), claws(p, t)[i]!.tips[0]));
        return turn * [-1, 1][i]!;
      });
    const isWide = (t: Time) => Math.min(...out(SPREAD, t)) > 45;
    expect(spread(CYCLE.filter(isWide))).toBeGreaterThan(1.3);
    expect(isWide("rest")).toBe(true);
    expect(Math.max(...out(SPREAD, 4))).toBeLessThan(15);
    for (const t of ALWAYS) {
      expect(Math.max(...out(SPREAD, t))).toBeLessThan(90);
      expect(Math.max(...out(PUSH, t))).toBeLessThan(35);
    }
    for (const i of [0, 1]) {
      const gape = (t: Time) => claws(SPREAD, t)[i]!.gape;
      for (const t of ["rest", 1, 2] as Time[]) expect(gape(t)).toBeGreaterThan(gape(4) + 5);
    }
    // It comes forward for it, and there is no sand
    expect(snout(SPREAD, 1.5)[1]).toBeLessThan(snout(SPREAD, 4)[1] - 2);
    for (const t of ALWAYS)
      expect([SPREAD.opacity(HEAP, t), SPREAD.opacity(GROUND, t)]).toEqual([0, 0]);
  });

  it("FR-010, FR-013: olive brown, not the red of a cooked lobster, with orange along the inside of the claws", () => {
    const paint = painter(setup().frame);
    const [r, g, b] = channels(paint(LEFT, RIGHT, TAIL, TAIL_RIGHT, PALM, FINGER));
    expect(Math.abs(r - g)).toBeLessThan(20);
    expect(g).toBeGreaterThan(b + 40);
    for (const part of [LEG, FAN]) {
      const [red, green, blue] = channels(paint(part));
      expect(red - green < 60 && green > blue + 40, `${part} is tan`).toBe(true);
    }
    expect(channelSum(paint(".rs-lo-eye"))).toBeLessThan(120);
    const trim = channels(paint(".rs-lo-trim"));
    expect(trim[0] > trim[1] + 80 && trim[1] > trim[2] + 40, "orange").toBe(true);
    expect(channelSum(paint(SPOT))).toBeLessThan(channelSum(paint(LEFT)));
    for (const page of ["#ffffff", "#0d1117"])
      for (const part of [LEFT, LEG, FAN, ROCK])
        expect(contrast(paint(part), page), `${part} on ${page}`).toBeGreaterThan(2.4);
    // The line runs along the opening of each claw
    for (const { claw, palm, finger } of claws(PUSH, 1)) {
      const line = outline(PUSH, claw.querySelector(".rs-lo-trim")!, 1);
      for (const p of line) expect(distanceTo(dense(palm), p)).toBeLessThan(1.6);
      expect(Math.min(...line.map((p) => distanceTo(finger, p)))).toBeLessThan(4);
    }
  });

  it("FR-011: blue, yellow, orange with dark blotches, and one half dark, the other orange", () => {
    const of = (morph: "blue" | "yellow" | "calico" | "split") => painter(setup({ morph }).frame);
    for (const part of [LEFT, RIGHT, TAIL, PALM, FINGER, LEG, FAN]) {
      const [blue, yellow, calico] = (["blue", "yellow", "calico"] as const).map((morph) =>
        channels(of(morph)(part)),
      );
      expect(blue![2], `${part} blue`).toBeGreaterThan(Math.max(blue![0], blue![1]) + 60);
      expect(
        yellow![0] > yellow![1] + 20 && yellow![1] > 160 && yellow![2] < 100,
        `${part} yellow`,
      ).toBe(true);
      expect(calico![0] > calico![1] + 60 && calico![1] > calico![2] + 40, part).toBe(true);
    }
    const calico = of("calico");
    expect(contrast(calico(SPOT), calico(LEFT))).toBeGreaterThan(4);
    const spots = PUSH.all(SPOT).flatMap((s) => PUSH.strokes(s, 0));
    expect(spots.length).toBeGreaterThan(12);
    expect(PUSH.opacity(".rs-lo-tail > .rs-lo-spot", 0)).toBe(1);
    // Every blotch lies on the shell of a claw, the back or the tail, not beside it
    const skin = [LEFT, RIGHT, TAIL, TAIL_RIGHT, PALM, FINGER].flatMap((part) =>
      PUSH.all(part).map((one) => outline(PUSH, one, 0)),
    );
    for (const p of spots.flat()) expect(skin.some((one) => isInside(p, one))).toBe(true);
    const split = of("split");
    expect(split(RIGHT)).toBe(split(TAIL_RIGHT));
    const [red, green, blue] = channels(split(RIGHT));
    expect(red > green + 60 && green > blue + 40, "orange").toBe(true);
    expect(contrast(split(RIGHT), split(LEFT))).toBeGreaterThan(2);
    for (const part of [PALM, LEG, FAN]) {
      const pose = poseOf(setup({ morph: "split" }).frame);
      const paint = part === LEG ? "stroke" : "fill";
      const sides = pose.all(part).map((one) => {
        const color = pose.inherited(one, paint, 0)!;
        return one.closest(".rs-lo-r") ? color === split(RIGHT) : channelSum(color) < 330;
      });
      expect(sides, part).toEqual(sides.map(() => true));
    }
  });

  it("FR-012: in mono paper lines part groove, rings and blades; sand is dots and the rock a line", () => {
    const { frame } = setup(MONO);
    const [mono, paint] = [poseOf(frame), painter(frame)];
    const [ink, paper] = [paint(LEFT), paint(".rs-lo-seam")];
    expect(paper).not.toBe(ink);
    expect(
      paint(TAIL, PALM, LEG, FAN, LAID, HEAP, ".rs-lo-pile > .rs-lo-grain", ROCK, ".rs-lo-eye"),
    ).toBe(ink);
    for (const seam of mono.all(".rs-lo-seam")) {
      expect(strokeWidth(mono, seam, 0)).toBeGreaterThan(1);
      const under = mono.all(`${LEFT},${TAIL},${FAN}`);
      expect(under.some((part) => isOver(seam, part))).toBe(true);
    }
    for (const part of [HEAP, ROCK, HOLE]) expect(mono.seen(part, "fill", 0)).toBe(false);
    expect(mono.value(HEAP, "stroke-dasharray", 0)).toMatch(/^0 /);
    expect(strokeWidth(mono, ROCK, 0)).toBeLessThan(2.4);
    const [groove] = mono.strokes(".rs-lo-go > .rs-lo-seam", 0);
    expect(spread(groove!.map(([x]) => x))).toBeGreaterThan(0.7 * shell(mono, 0).wide);
    // The blotches of calico leave the outline of the claws and the rings of the tail whole
    const calico = poseOf(setup({ ...MONO, morph: "calico" }).frame);
    expect(calico.opacity(".rs-lo-tail > .rs-lo-spot", 0)).toBe(0);
    for (const claw of calico.all(".rs-lo-claw")) {
      const [blots, palm] = [SPOT, ":scope > .rs-lo-body"].map((q) => claw.querySelector(q)!);
      const [edge, room] = [outline(calico, palm!, 1), strokeWidth(calico, blots!, 1) / 2 + 0.4];
      expect(calico.strokes(blots!, 1).length).toBe(4);
      for (const at of calico.strokes(blots!, 1).flat())
        expect(distanceTo(dense(edge), at), `a blot by the edge ${at}`).toBeGreaterThan(room);
    }
    // A glint makes the eye in the dark head
    expect(paint(".rs-lo-glint")).toBe(paper);
    const glints = mono.all(".rs-lo-glint").map((glint) => middleOf(mono.box(glint, 0)));
    const eyes = mono.all(".rs-lo-eye").map((eye) => outline(mono, eye, 0));
    expect(glints.map((glint, i) => isInside(glint, eyes[i]!))).toEqual([true, true]);
  });

  it("Edge cases: at rest it is on its way out with the heap, in the middle of a step", () => {
    expect(PUSH.box(HEAP, "rest").width).toBeGreaterThan(25);
    expect(PUSH.seen(HEAP, "fill", "rest")).toBe(true);
    // The legs of a step, not all alike
    const [left, right] = [feet(PUSH, "rest").slice(0, 4), feet(PUSH, "rest").slice(4)];
    const ys = (side: Point[]) => side.map(([, y]) => y).sort((a, b) => a - b);
    expect(Math.abs(ys(left)[0]! - ys(right)[0]!)).toBeGreaterThan(2);
  });
});
