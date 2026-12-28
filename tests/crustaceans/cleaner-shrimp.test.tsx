import { describe, expect, it } from "vitest";
import { CLEANER_SHRIMP_INFO, CleanerShrimpSpinner } from "../../src/crustaceans/cleaner-shrimp";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  dense,
  distance,
  distanceTo,
  expectPlanted,
  farthest,
  gapBetween,
  isInside,
  isOver,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  painter,
  poseOf,
  slopeOf,
  spread,
  strokeWidth,
  turnOf,
} from "../pose";

const setup = spinnerSetup(CleanerShrimpSpinner);
const [SIGNAL_FRAME, CLEAN_FRAME] = [setup({ behavior: "signal" }), setup({ behavior: "clean" })];
const SIGNAL = poseOf(SIGNAL_FRAME.frame);
const CLEAN = poseOf(CLEAN_FRAME.frame);
const BOTH = [SIGNAL, CLEAN];
const CYCLE = moments(4, 0.1);
const ALWAYS: Time[] = ["rest", ...CYCLE];

const [BODY, BELLY, STRIPE, BAR] = [
  ".rs-lp-sway > .rs-lp-body",
  ".rs-lp-belly",
  ".rs-lp-stripe",
  ".rs-lp-bar",
];
const [LEGS, FAR_LEGS] = [".rs-lp-sway > .rs-lp-leg", ".rs-lp-sway > .rs-lp-far"];
const [CLAW, FAR_CLAW] = [".rs-lp-fore .rs-lp-leg", ".rs-lp-far.rs-lp-fore"];
const [FRONT, BASE, WHITE] = [
  ".rs-lp-front",
  ".rs-lp-front > .rs-lp-leg",
  ".rs-lp-front > .rs-lp-core",
];
const [REEF, HOLE] = [".rs-lp-reef", ".rs-lp-moray > .rs-lp-rock"];
const [HEAD, JAW, IRIS] = [".rs-lp-moray > .rs-lp-eel", ".rs-lp-jaw > .rs-lp-eel", ".rs-lp-iris"];

const snout = (p: Pose, t: Time) => maxBy(outline(p, BODY, t), ([x]) => x);
const length = (p: Pose, t: Time) =>
  distance(
    minBy(outline(p, BODY, t), ([x]) => x),
    snout(p, t),
  );
/** Whether a point lies in the trunk, the red or the amber of it. */
const inTrunk = (p: Pose, at: Point, t: Time) =>
  [BODY, BELLY].some((part) => isInside(at, outline(p, part, t)));
/** The root, the tip and the length of each whisker, from the back to the front. */
const whiskers = (p: Pose, t: Time) =>
  p.all(".rs-lp-wave").map((wave) => {
    const root = p.point(wave, [0, 0], t);
    const tip = farthest(p.strokes(wave, t).flat(), root);
    return { wave, root, tip, long: distance(root, tip), to: slopeOf(root, tip) };
  });
/** The end of every leg behind the claws: the standing ones first, on the near side the folded one last. */
const toes = (p: Pose, legs: string, t: Time) => p.strokes(legs, t).map((leg) => leg.at(-1)!);
const feet = (p: Pose, t: Time) => [LEGS, FAR_LEGS].flatMap((legs) => toes(p, legs, t).slice(0, 3));
/** The end of an arm, where its two fingers begin. */
const claw = (p: Pose, arm: string, t: Time) => outline(p, arm, t).at(-2)!;
/** The mouth: between the bases of the two mouthparts. */
const mouth = (p: Pose, t: Time) => middleOf(p.strokes(BASE, t).flat());
/** How far a point is above the skin of the fish, 0 if it lies on it. */
const aboveSkin = (at: Point, t: Time) => {
  const skin = outline(CLEAN, HEAD, t);
  return isInside(at, skin) ? 0 : distanceTo(dense(skin), at);
};

describe("Pacific cleaner shrimp", () => {
  describeSpinnerContract(CleanerShrimpSpinner, CLEANER_SHRIMP_INFO, {
    spec: "120-cleaner-shrimp",
    scientificName: "Lysmata amboinensis",
    behaviors: { signal: 4, clean: 4 },
    morphs: ["normal"],
    primary: "body",
    secondary: "stripe",
    paper: ["stripe", "eye", "eel", "iris"],
  });

  it("FR-001: from the side and a little above, the head up, the abdomen bending down to the tail", () => {
    for (const p of BOTH) {
      const body = outline(p, BODY, 0);
      const tail = minBy(body, ([x]) => x);
      expect(snout(p, 0)[1]).toBeLessThan(tail[1] - 15);
      expect(p.box(".rs-lp-tail", 0).left).toBeLessThan(tail[0]);
      // The back falls more and more steeply toward the tail
      const back = outline(p, STRIPE, 0);
      const middle = back[Math.floor(back.length / 2)]!;
      const [front, rear] = [slopeOf(middle, back[0]!), slopeOf(back.at(-1)!, back.at(-9)!)];
      expect(Math.abs(rear)).toBeGreaterThan(Math.abs(front) + 15);
      // From above, the far eye looks over the back
      const [far, near] = p.all(".rs-lp-eye").map((eye) => middleOf(p.box(eye, 0)));
      expect([far!, near!].map((eye) => isInside(eye, body))).toEqual([false, true]);
      expect(distanceTo(dense(body), far!)).toBeLessThan(2);
    }
    expect(SIGNAL.seen(REEF, "stroke", 0)).toBe(true);
    expect(CLEAN.seen(REEF, "stroke", 0)).toBe(false);
  });

  it("FR-002: a white stripe between two red bands down to a crossbar, amber below", () => {
    const paint = painter(SIGNAL_FRAME.frame);
    const [red, white, amber] = [channels(paint(BODY)), paint(STRIPE, BAR), channels(paint(BELLY))];
    expect(red[0] > red[1] + 120 && red[0] > red[2] + 120, "red").toBe(true);
    expect(channelSum(white)).toBeGreaterThan(720);
    expect(amber[0] > amber[1] + 40 && amber[1] > amber[2] + 60, "amber").toBe(true);
    const stripe = outline(SIGNAL, STRIPE, 0);
    const half = (strokeWidth(SIGNAL, STRIPE, 0) / 2) * SIGNAL.matrix(STRIPE, 0)[3];
    // Red on both sides of it, and in front of its end in the head
    const [body, belly] = [BODY, BELLY].map((part) => dense(outline(SIGNAL, part, 0)));
    for (const p of stripe.slice(0, -2)) {
      expect(isInside(p, body!)).toBe(true);
      expect(distanceTo(body!, p)).toBeGreaterThan(half + 0.8);
      expect(isInside(p, belly!)).toBe(false);
      expect(distanceTo(belly!, p)).toBeGreaterThan(half + 0.8);
    }
    expect(distance(stripe[0]!, stripe.at(-1)!)).toBeGreaterThan(0.75 * length(SIGNAL, 0));
    const bar = outline(SIGNAL, BAR, 0);
    expect(distance(stripe.at(-1)!, middleOf(bar))).toBeLessThan(half);
    expect(distance(bar[0]!, bar.at(-1)!)).toBeGreaterThan(2 * half);
    for (const end of [bar[0]!, bar.at(-1)!]) expect(isInside(end, body!)).toBe(true);
  });

  it("FR-003: a red tail fan of three blades, white along the middle one, two spots on the others", () => {
    const paint = painter(SIGNAL_FRAME.frame);
    expect(paint(".rs-lp-tail .rs-lp-body")).toBe(paint(BODY));
    expect(paint(".rs-lp-tail .rs-lp-mark")).toBe(paint(STRIPE));
    const blades = SIGNAL.all(".rs-lp-tail > g").map((blade) => {
      const root = SIGNAL.point(blade, [0, 0], 0);
      const [red, marks] = [".rs-lp-body", ".rs-lp-mark"].map((part) =>
        SIGNAL.strokes(blade.querySelector(part)!, 0),
      );
      for (const mark of marks!.flat()) expect(isInside(mark, red![0]!)).toBe(true);
      const tip = farthest(red![0]!, root);
      const reach = marks!.map((mark) => mark.map((p) => distance(p, root) / distance(tip, root)));
      return { to: slopeOf(root, tip), red: red![0]!, marks: marks!, reach };
    });
    const [below, middle, above] = blades.sort((a, b) => a.to - b.to);
    expect(blades).toHaveLength(3);
    for (const gap of [middle!.to - below!.to, above!.to - middle!.to])
      expect(gap).toBeGreaterThan(20);
    expect(middle!.reach).toHaveLength(1);
    expect(spread(middle!.reach[0]!)).toBeGreaterThan(0.4);
    // The stripe of the back does not run on into it (FR-014)
    expect(Math.min(...middle!.reach[0]!)).toBeGreaterThan(0.3);
    for (const { reach, marks } of [below!, above!]) {
      expect(reach).toHaveLength(2);
      expect(Math.max(...reach[0]!)).toBeLessThan(0.45);
      expect(Math.min(...reach[1]!)).toBeGreaterThan(0.65);
      // The middle blade, which lies on top, does not cover them
      for (const p of marks.flat()) expect(isInside(p, middle!.red)).toBe(false);
    }
  });

  it("FR-004: four white whiskers from the tip of the head, two longer ones from below the eyes", () => {
    for (const [p, { frame }] of [
      [SIGNAL, SIGNAL_FRAME],
      [CLEAN, CLEAN_FRAME],
    ] as const) {
      expect(channelSum(painter(frame, 0)(".rs-lp-wave .rs-lp-core"))).toBeGreaterThan(720);
      const all = whiskers(p, 0);
      const eyes = p.all(".rs-lp-eye").map((eye) => middleOf(p.box(eye, 0)));
      const front = all.filter(({ root }) => distance(root, snout(p, 0)) < 10);
      const long = all.filter((whisker) => !front.includes(whisker));
      expect([front.length, long.length]).toEqual([4, 2]);
      for (const { root } of long) expect(distanceTo(eyes, root)).toBeLessThan(8);
      const shortest = Math.min(...long.map((w) => w.long));
      for (const w of front) expect(w.long).toBeLessThan(shortest);
      for (const w of all) expect(w.long).toBeGreaterThan(length(p, 0) / 3);
      // Like a star: over more than half a circle
      expect(spread(all.map(({ to }) => to))).toBeGreaterThan(150);
    }
  });

  it("FR-005: three pairs of legs stand, two are held in front, the first of them with small claws", () => {
    const paint = painter(SIGNAL_FRAME.frame);
    for (const [r, g, b] of [paint(LEGS, CLAW, BASE), paint(FAR_LEGS, FAR_CLAW)].map(channels))
      expect(r > g + 50 && g > b + 50, "amber").toBe(true);
    for (const p of BOTH) {
      expect([LEGS, FAR_LEGS].map((legs) => p.strokes(legs, 0).length)).toEqual([4, 3]);
      const ground = Math.min(...feet(p, 0).map(([, y]) => y));
      expect(toes(p, LEGS, 0)[3]![1]).toBeLessThan(ground - 5);
      for (const leg of [LEGS, FAR_LEGS].flatMap((legs) => p.strokes(legs, 0)))
        expect(inTrunk(p, leg[0]!, 0)).toBe(true);
      for (const [arm, upper] of [
        [CLAW, ".rs-lp-arm > .rs-lp-leg"],
        [FAR_CLAW, ".rs-lp-arm > .rs-lp-far:not(.rs-lp-fore)"],
      ] as const) {
        for (const t of ALWAYS)
          expect(distance(outline(p, arm, t)[0]!, outline(p, upper, t).at(-1)!)).toBeLessThan(0.1);
        const [first, ...tips] = p.strokes(arm, 0);
        // Two short fingers: no lobster
        for (const finger of [first!, ...tips])
          expect(distance(claw(p, arm, 0), finger.at(-1)!)).toBeLessThan(0.08 * length(p, 0));
        expect(tips).toHaveLength(1);
      }
    }
    // While the shrimp signals, its claws are in the air
    for (const arm of [CLAW, FAR_CLAW])
      for (const [, y] of SIGNAL.strokes(arm, 0).flat())
        expect(y).toBeLessThan(SIGNAL.box(REEF, 0).top - 4);
  });

  it("FR-005: two mouthparts in front of the legs, amber to the bend, then white; five swimmerets", () => {
    const paint = painter(SIGNAL_FRAME.frame);
    expect(paint(WHITE)).toBe(paint(".rs-lp-wave .rs-lp-core"));
    for (const p of BOTH)
      for (const t of ALWAYS) {
        const [bases, whites] = [BASE, WHITE].map((part) => p.strokes(part, t));
        expect([bases!.length, whites!.length]).toEqual([2, 2]);
        const legs = Math.max(...toes(p, LEGS, t).map(([x]) => x));
        for (const [i, white] of whites!.entries()) {
          const [root, bend] = [bases![i]![0]!, bases![i]!.at(-1)!];
          expect(inTrunk(p, root, t), `joined to the body at ${t}`).toBe(true);
          expect(inTrunk(p, bend, t)).toBe(false);
          expect(distance(bend, white[0]!)).toBeLessThan(0.5);
          expect(white.at(-1)![1]).toBeGreaterThan(bend[1] + 4);
          expect(white.at(-1)![0]).toBeGreaterThan(legs);
        }
      }
    expect(paint(".rs-lp-swim")).toBe(paint(BELLY));
    const swim = SIGNAL.strokes(".rs-lp-swim", 0);
    expect(swim).toHaveLength(5);
    for (const [root, tip] of swim.map((one) => [one[0]!, one.at(-1)!] as const)) {
      expect(isInside(root, outline(SIGNAL, BELLY, 0))).toBe(true);
      expect(inTrunk(SIGNAL, tip, 0)).toBe(false);
      expect(tip[1]).toBeGreaterThan(root[1] + 2);
    }
  });

  it("FR-006: in signal the whiskers swing in turn from the front to the back, the tip after the root", () => {
    const at = CYCLE.map((t) => whiskers(SIGNAL, t));
    const peaks = at[0]!.map(({ wave }, i) => {
      const end = wave.querySelector(".rs-lp-lag .rs-lp-lag .rs-lp-lag")!;
      const [first, last] = [wave, end].map((piece) =>
        maxBy(CYCLE, (t) => turnOf(SIGNAL.matrix(piece, t, ".rs-lp-sway"))),
      );
      expect(spread(at.map((all) => all[i]!.to))).toBeGreaterThan(20);
      const later = (last! - first! + 4) % 4;
      expect(later > 0.1 && later < 1, `the tip comes ${later} s after the root`).toBe(true);
      return first!;
    });
    // From the front to the back, evenly over the cycle
    const inTurn = peaks.reverse();
    for (const [i, peak] of inTurn.slice(1).entries()) {
      const step = (peak - inTurn[i]! + 4) % 4;
      expect(step > 0.4 && step < 0.9, `${step} s after the whisker in front of it`).toBe(true);
    }
  });

  it("FR-007: in signal the body rocks, and the two white mouthparts rock together", () => {
    expect(spread(CYCLE.map((t) => snout(SIGNAL, t)[0]))).toBeGreaterThan(6);
    const rock = CYCLE.map((t) => turnOf(SIGNAL.own(FRONT, t)));
    expect(spread(rock)).toBeGreaterThan(15);
    expect(SIGNAL.motion(FRONT)!.seconds).toBeLessThan(SIGNAL.motion(".rs-lp-sway")!.seconds);
    expect(CLEAN.motion(FRONT)).toBeUndefined();
  });

  it("FR-008: six feet hold on to what they stand on, while the body moves", () => {
    const reef = outline(SIGNAL, REEF, 0);
    const top = SIGNAL.box(REEF, 0).top;
    const level = reef.filter(([, y]) => y < top + 0.5).map(([x]) => x);
    for (const [x, y] of feet(SIGNAL, 0)) {
      expect(x).toBeGreaterThan(Math.min(...level) - 0.5);
      expect(x).toBeLessThan(Math.max(...level) + 0.5);
      expect(Math.abs(y - top)).toBeLessThan(1.8);
    }
    const skin = dense(outline(CLEAN, HEAD, 0));
    for (const foot of feet(CLEAN, 0)) {
      expect(isInside(foot, skin)).toBe(true);
      expect(distanceTo(skin, foot)).toBeLessThan(4);
    }
    for (const p of BOTH) {
      expect(feet(p, 0)).toHaveLength(6);
      const still = { from: 0, to: 4, slack: 0.01 };
      for (const i of feet(p, 0).keys())
        expectPlanted(
          (t) => feet(p, t)[i]!,
          () => 0,
          still,
        );
      expect(spread(CYCLE.map((t) => snout(p, t)[0]))).toBeGreaterThan(2);
    }
  });

  it("FR-009: a spotted moray eel reaches out of a hole and slowly opens and closes its mouth", () => {
    const [paint, skin] = [painter(CLEAN_FRAME.frame, 2), outline(CLEAN, HEAD, 0)];
    expect(CLEAN.box(HEAD, 0).width).toBeGreaterThan(1.5 * length(CLEAN, 0));
    // Its body ends behind the rock, not in the water
    const rock = dense(outline(CLEAN, HOLE, 0));
    const rear = dense([...skin, skin[0]!]).filter(([x]) => x < CLEAN.box(HEAD, 0).left + 0.8);
    expect(spread(rear.map(([, y]) => y))).toBeGreaterThan(15);
    for (const p of rear) expect(distanceTo(rock, p)).toBeLessThan(2.4);
    const eye = middleOf(CLEAN.box(IRIS, 0));
    const spots = CLEAN.all(".rs-lp-spot").flatMap((part) => CLEAN.strokes(part, 0));
    expect(spots.length).toBeGreaterThan(12);
    for (const [spot] of spots) {
      expect(isInside(spot!, skin)).toBe(true);
      expect(distance(spot!, eye)).toBeGreaterThan(8);
    }
    expect(contrast(paint(".rs-lp-spot"), paint(HEAD))).toBeGreaterThan(2);
    // The color of the stripe is not that of its eye
    const tinted = setup({ behavior: "clean", secondaryColor: "#123456" });
    expect(painter(tinted.frame)(IRIS)).toBe(paint(IRIS));
    // The gill opening lies behind the corner of the mouth and is larger than a spot
    const [gill, corner] = [
      CLEAN.box(".rs-lp-gill", 0),
      minBy(outline(CLEAN, ".rs-lp-mouth", 0), ([x]) => x),
    ];
    expect(gill.right).toBeLessThan(corner[0]);
    expect(isInside(middleOf(gill), skin)).toBe(true);
    expect(gill.width).toBeGreaterThan(1.3 * strokeWidth(CLEAN, CLEAN.all(".rs-lp-spot")[0]!, 0));
    const turn = CYCLE.map((t) => turnOf(CLEAN.own(".rs-lp-jaw", t)));
    expect(Math.min(...turn)).toBeCloseTo(0, 1);
    expect(Math.max(...turn)).toBeGreaterThan(5);
    // Red between the lips
    const [upper, lower] = [HEAD, JAW].map((lip) => dense(outline(CLEAN, lip, 2)));
    const under = maxBy(
      upper!.filter(([x]) => x > 84 && x < 88),
      ([, y]) => y,
    );
    const over = minBy(
      lower!.filter(([x]) => x > 84 && x < 88),
      ([, y]) => y,
    );
    expect(over[1]).toBeGreaterThan(under[1] + 2);
    expect(isInside(middleOf([under, over]), outline(CLEAN, ".rs-lp-mouth", 2))).toBe(true);
    expect(chroma(paint(".rs-lp-mouth"))).toBeGreaterThan(100);
    expect(SIGNAL.opacity(".rs-lp-moray", 0)).toBe(0);
  });

  it("FR-010: in clean the claws pick in turn, and go from the skin of the fish to the mouth", () => {
    const onSkin = (arm: string, t: Time) =>
      CLEAN.strokes(arm, t).some((finger) => aboveSkin(finger.at(-1)!, t) < 1.5);
    const atMouth = (arm: string, t: Time) => distance(claw(CLEAN, arm, t), mouth(CLEAN, t)) < 5;
    for (const [arm, other] of [
      [CLAW, FAR_CLAW],
      [FAR_CLAW, CLAW],
    ] as const) {
      const [skin, eats] = [onSkin, atMouth].map((is) => CYCLE.filter((t) => is(arm, t)));
      expect(skin!.length).toBeGreaterThan(3);
      expect(eats!.length).toBeGreaterThan(3);
      expect(skin!.some((t) => atMouth(other, t))).toBe(true);
      expect(eats!.some((t) => atMouth(other, t))).toBe(false);
    }
    for (const part of SIGNAL.all(".rs-lp-arm,.rs-lp-fore,.rs-lp-jaw"))
      expect(SIGNAL.motion(part)).toBeUndefined();
    // The near claw is seen at the mouth: the mouthparts are painted behind it
    for (const part of CLEAN.all(`${FRONT} > path`))
      expect(isOver(CLEAN.all(CLAW)[0]!, part)).toBe(true);
  });

  it("FR-011: in clean one antenna comes down onto the fish, clear of its eye, the others wave above it", () => {
    const tips = ALWAYS.map((t) => whiskers(CLEAN, t).map(({ tip }) => aboveSkin(tip, t)));
    const closest = tips[0]!.map((_, i) => Math.min(...tips.map((all) => all[i]!)));
    expect(closest.filter((gap) => gap === 0)).toHaveLength(1);
    expect(closest.filter((gap) => gap > 10)).toHaveLength(5);
    const near = closest.indexOf(0);
    expect(Math.max(...tips.map((all) => all[near]!))).toBeGreaterThan(2);
    // The first is the pose at rest
    expect(tips[0]![near]!).toBeLessThan(1.5);
    for (const t of ALWAYS) {
      const eye = outline(CLEAN, IRIS, t);
      expect(gapBetween([whiskers(CLEAN, t)[near]!.tip], eye), `${t}`).toBeGreaterThan(2);
    }
  });

  it("FR-012: in mono the head is closed around stripe and eye, and paper lines part what lies in front", () => {
    const { frame } = setup({ ...MONO, behavior: "clean" });
    const [paint, mono] = [painter(frame), poseOf(frame)];
    const [ink, paper] = [paint(BODY), paint(STRIPE)];
    expect(paper).not.toBe(ink);
    expect(paint(HEAD, JAW)).toBe(paper);
    for (const edge of [".rs-lp-moray > .rs-lp-edge", ".rs-lp-jaw > .rs-lp-edge"]) {
      expect(paint(edge)).toBe(ink);
      expect(strokeWidth(mono, edge, 0)).toBeGreaterThan(1);
    }
    expect(paint(".rs-lp-wave .rs-lp-core", ".rs-lp-wave .rs-lp-rim", WHITE, CLAW)).toBe(ink);
    // The eye is a ring of its own beside the stripe
    const [eye, stripe] = [mono.all(".rs-lp-eye")[1]!, dense(outline(mono, STRIPE, 0))];
    const half = (strokeWidth(mono, STRIPE, 0) / 2) * mono.matrix(STRIPE, 0)[3];
    for (const p of outline(mono, eye, 0)) {
      expect(inTrunk(mono, p, 0)).toBe(true);
      expect(distanceTo(stripe, p)).toBeGreaterThan(half + 0.2);
    }
    for (const [hem, line] of [
      [`${FRONT} > .rs-lp-rim`, WHITE],
      [".rs-lp-fore > .rs-lp-hem", CLAW],
    ] as const) {
      expect(paint(hem)).toBe(paper);
      expect(mono.strokes(hem, 1)).toEqual(mono.strokes(line, 1));
      expect(isOver(mono.all(line)[0]!, mono.all(hem)[0]!)).toBe(true);
      expect(strokeWidth(mono, hem, 0)).toBeGreaterThan(strokeWidth(mono, line, 0) + 1.5);
    }
    // The paper line does not cut them off their own first joint
    for (const [root, hem] of [
      [BASE, `${FRONT} > .rs-lp-rim`],
      [".rs-lp-arm > .rs-lp-leg", ".rs-lp-fore > .rs-lp-hem"],
    ] as const)
      expect(isOver(mono.all(root)[0]!, mono.all(hem)[0]!)).toBe(true);
  });

  it("FR-013: a rim in a middle tone holds the white whiskers on white and on dark pages", () => {
    const rim = painter(SIGNAL_FRAME.frame)(".rs-lp-rim");
    for (const page of ["#ffffff", "#0d1117"]) expect(contrast(rim, page)).toBeGreaterThan(4);
    const [rims, cores] = [".rs-lp-rim", ".rs-lp-core"].map((line) => SIGNAL.all(line));
    expect(rims!.length).toBe(cores!.length);
    for (const line of rims!) {
      const core = cores!.find(
        (one) =>
          one.parentElement === line.parentElement &&
          one.getAttribute("d") === line.getAttribute("d"),
      )!;
      expect(isOver(core, line)).toBe(true);
      expect(strokeWidth(SIGNAL, line, 0)).toBeGreaterThan(strokeWidth(SIGNAL, core, 0) + 0.8);
    }
  });

  it("Edge cases: at rest the shrimp stands upright; one claw is on the fish, one at the mouth", () => {
    expect(SIGNAL.matrix(BODY, "rest", ".rs-lp-all")[2]).toBeCloseTo(0);
    expect(spread(whiskers(SIGNAL, "rest").map(({ to }) => to))).toBeGreaterThan(150);
    expect(aboveSkin(claw(CLEAN, CLAW, "rest"), "rest")).toBeLessThan(1.5);
    expect(distance(claw(CLEAN, FAR_CLAW, "rest"), mouth(CLEAN, "rest"))).toBeLessThan(5);
    expect(turnOf(CLEAN.own(".rs-lp-jaw", "rest"))).toBeGreaterThan(2);
  });
});
