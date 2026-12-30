import { describe, expect, it } from "vitest";
import { DOMESTIC_GOAT_INFO, DomesticGoatSpinner } from "../../src/mammals/domestic-goat";
import { describeSpinnerContract } from "../contract";
import { channelSum, channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  colorAt,
  dense,
  distance,
  distanceTo,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jointOf,
  maxBy,
  middleOf,
  moments,
  outline,
  overhang,
  painter,
  poseOf,
  runs,
  scaleOf,
  slopeOf,
  spread,
  strokeWidth,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(DomesticGoatSpinner);
const up = poseOf(setup({ behavior: "reach-up" }).frame);
const tree = poseOf(setup({ behavior: "feed-in-tree" }).frame);
const MORPHS = ["white", "chamois", "toggenburg", "black"] as const;
// The goat is drawn twice: `.rs-ga-o` holds the copy that makes the outline, and the leaf in the mouth
const near = (part: string) => `${part}:not(.rs-ga-o *):not(.rs-ga-z *)`;
const far = (part: string) => `.rs-ga-z ${part}:not(.rs-ga-o *)`;
const [TRUNK, NECK] = [near(".rs-ga-c > .rs-ga-f"), near(".rs-ga-n1 > .rs-ga-f")];
const [HEAD, JAW] = [near(".rs-ga-hd > .rs-ga-f"), near(".rs-ga-j > .rs-ga-f")];
const [HORN, BEARD, TAIL] = [near(".rs-ga-n"), near(".rs-ga-be"), near(".rs-ga-ta")];
const [EYE, PUPIL] = [near(".rs-ga-y"), near(".rs-ga-pu")];
const [STRIPE, BELLY] = [near(".rs-ga-f + .rs-ga-s"), near(".rs-ga-s + .rs-ga-s")];
const EAR = near(".rs-ga-e > .rs-ga-l");
const [FACE, CHIN] = [near(".rs-ga-hd > .rs-ga-l"), near(".rs-ga-j > .rs-ga-l")];
// The pieces of a leg, for `near` or `far`: thigh and shin, upper and lower foreleg
const [THIGH, SHIN] = [".rs-ga-b > .rs-ga-f", ".rs-ga-a > .rs-ga-l"] as const;
const [ARM, WRIST] = [".rs-ga-u > .rs-ga-f", ".rs-ga-v > .rs-ga-l"] as const;
const HOOVES = "path.rs-ga-h:not(.rs-ga-o *)";
const HIND_HOOVES = `${HOOVES}:not(.rs-ga-v *)`;
const inMouth = (part: string) => `.rs-ga-o ${part}:not(.rs-ga-z *)`;
const HELD = inMouth(".rs-ga-q .rs-ga-le");
const [TREE, LIMB, STEM] = [".rs-ga-tr .rs-ga-tb", ".rs-ga-cl > .rs-ga-t", ".rs-ga-bo > .rs-ga-t"];
const [EATEN, NEIGHBOR] = [".rs-ga-lf .rs-ga-le", ".rs-ga-f2 .rs-ga-le"];
const BOTH = [
  { id: "reach-up", pose: up, cycle: 6, times: ["rest", ...moments(6)] as Time[] },
  { id: "feed-in-tree", pose: tree, cycle: 5, times: ["rest", ...moments(5)] as Time[] },
] as const;

/** Where the outline of a part begins: the stalk of a leaf, the root of a limb. */
const start = (pose: Pose, part: string, t: Time) => outline(pose, part, t)[0] as Point;
const first = (pose: Pose, part: string) => pose.all(part)[0] as Element;
const trunkTurn = (pose: Pose, t: Time) => -turnOf(pose.matrix(TRUNK, t));
const mouth = (pose: Pose, t: Time) => start(pose, near(".rs-ga-mo"), t);
const groundTop = up.painted(up.all(".rs-ga-t").at(-1) as Element, "rest")?.top as number;
/** How much of the held leaf is out of the mouth: the clip ends at its left edge. */
const out = (pose: Pose, t: Time) =>
  pose.own(inMouth(".rs-ga-in"), t)[4] - Number(first(pose, ".rs-ga-q > svg").getAttribute("x"));
/** The first moment the leaf is in the mouth, and the first without it. */
const meal = (pose: Pose, cycle: number) => {
  const held = runs(moments(cycle, 0.01), (t) => out(pose, t) > 0);
  expect(held.map(({ is }) => is)).toEqual([true, false, true]);
  return { taken: held[2]?.from as number, gone: held[1]?.from as number };
};
const stemTurn = (pose: Pose, t: number) =>
  turnBetween(turnOf(pose.own(".rs-ga-bo", 0)), turnOf(pose.own(".rs-ga-bo", t)));

describe("Domestic goat", () => {
  describeSpinnerContract(DomesticGoatSpinner, DOMESTIC_GOAT_INFO, {
    spec: "132-domestic-goat",
    scientificName: "Capra hircus",
    behaviors: { "reach-up": 6, "feed-in-tree": 5 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "horn",
    paper: ["edge", "pink", "eye", "vein"],
  });

  it("FR-001: it faces right, with a horn swept back, a beard under the chin and a tail that stands up", () => {
    for (const { id, pose, times } of BOTH)
      for (const t of times) {
        const eye = middleOf(pose.box(EYE, t));
        expect(mouth(pose, t)[0]).toBeGreaterThan(pose.box(TAIL, t).right + 30);
        const line = outline(pose, HORN, t);
        const root = middleOf([line[0] as Point, line.at(-1) as Point]);
        expect(isInside(root, outline(pose, HEAD, t), 0.5)).toBe(true);
        const ear = jointOf(pose, near(".rs-ga-e"), t);
        expect(distance(root, mouth(pose, t)) - distance(root, ear)).toBeGreaterThan(10);
        const tip = farthest(line, root);
        expect(distance(root, tip)).toBeGreaterThan(pose.box(TAIL, t).width * 1.5);
        // Along the neck, not up, and bowed: it rises over the straight way from root to tip
        const face = slopeOf(eye, mouth(pose, t));
        const straight = slopeOf(root, tip);
        expect(Math.abs(turnBetween(straight, face))).toBeGreaterThan(130);
        const bow = line.map((p) => turnBetween(straight, slopeOf(root, p)));
        expect(Math.max(...bow)).toBeGreaterThan(20);
        const [beard, chin] = [outline(pose, BEARD, t), jointOf(pose, BEARD, t)];
        expect(isInside(chin, outline(pose, JAW, t))).toBe(true);
        expect(distance(chin, mouth(pose, t))).toBeLessThan(distance(chin, eye));
        const hang = slopeOf(chin, farthest(beard, chin));
        expect(Math.abs(hang - 90), `${id} at ${t}`).toBeLessThan(35);
        expect(overhang(beard, outline(pose, JAW, t))).toBeGreaterThan(4);
        const end = farthest(outline(pose, TAIL, t), jointOf(pose, TAIL, t));
        if (trunkTurn(pose, t) < 1) expect(end[1]).toBeLessThan(pose.box(TRUNK, t).top);
        expect(pose.box(TAIL, t).height).toBeLessThan(pose.box(TRUNK, t).width / 3);
      }
  });

  it("FR-002: a yellow eye with a dark, wide pupil that stays level while the head turns", () => {
    const paint = painter(setup({}).frame);
    const [r, g, b] = channels(paint(EYE));
    expect(r > g && g > b + 80).toBe(true);
    expect(contrast(paint(EYE), paint(PUPIL))).toBeGreaterThan(4);
    for (const { id, pose, times } of BOTH) {
      const { width, height } = pose.box(PUPIL, 0);
      expect(turnOf(pose.matrix(PUPIL, 0))).toBeCloseTo(0, 5);
      expect(width).toBeGreaterThan(height * 1.9);
      expect(spread(times.map((t) => turnOf(pose.matrix(HEAD, t))))).toBeGreaterThan(35);
      for (const t of times) {
        expect(Math.abs(turnOf(pose.matrix(PUPIL, t))), `${id} at ${t}`).toBeLessThan(15);
        expect(overhang(outline(pose, PUPIL, t), outline(pose, EYE, t))).toBe(0);
        expect(colorAt(pose, middleOf(pose.box(PUPIL, t)), t)).toBe(paint(PUPIL));
        // The neck, which lies over the head, leaves the eye round
        expect(gapBetween(outline(pose, EYE, t), outline(pose, NECK, t))).toBeGreaterThan(0);
      }
    }
  });

  it("FR-003: the hocks point back in every pose, and every hoof has its cleft", () => {
    const paint = painter(setup({}).frame);
    expect(contrast(paint(HOOVES), paint(`${HOOVES} + .rs-ga-d`))).toBeGreaterThan(2);
    for (const { pose, times } of BOTH) {
      for (const side of [near, far])
        for (const t of times) {
          const joint = (part: string) => pose.point(side(`${part} > path`), [0, 0], t);
          const [fetlock, hock] = [joint(".rs-ga-a"), joint(".rs-ga-b")];
          const hip = farthest(outline(pose, side(THIGH), t), hock);
          // More to the left than the straight way up from the hoof
          const share = (hock[1] - fetlock[1]) / (hip[1] - fetlock[1]);
          expect(fetlock[0] + share * (hip[0] - fetlock[0]) - hock[0]).toBeGreaterThan(2.5);
        }
      expect(pose.all(HOOVES)).toHaveLength(4);
      for (const hoof of pose.all(HOOVES)) {
        const cleft = hoof.nextElementSibling as Element;
        const place = middleOf(outline(pose, cleft, "rest"));
        expect(isInside(place, outline(pose, hoof, "rest"))).toBe(true);
        expect(colorAt(pose, place, "rest")).toBe(pose.inherited(cleft, "stroke", "rest"));
      }
    }
  });

  it("FR-003: all pieces stay joined", () => {
    const jointIn = [
      [near(".rs-ga-n1"), TRUNK, NECK],
      [near(".rs-ga-hd"), NECK, HEAD],
      [near(".rs-ga-e"), HEAD, EAR],
      [near(".rs-ga-c"), near(THIGH), TRUNK],
      ...[near, far].flatMap((side) => [
        [side(".rs-ga-u"), TRUNK, side(ARM)],
        [side(".rs-ga-v"), side(ARM), side(WRIST)],
        [side(".rs-ga-b"), side(SHIN), side(THIGH)],
      ]),
    ] as [string, string, string][];
    for (const { id, pose, times } of BOTH)
      for (const t of times) {
        for (const [joint, ...pieces] of jointIn)
          for (const piece of pieces) {
            const at = jointOf(pose, first(pose, joint), t);
            const text = `${joint} in ${piece}, ${id} at ${t}`;
            expect(isInside(at, outline(pose, piece, t), 0.8), text).toBe(true);
          }
        const gap = (one: string | Element, other: string | Element) =>
          gapBetween(outline(pose, one, t), outline(pose, other, t));
        expect(gap(far(THIGH), TRUNK) + gap(TAIL, TRUNK)).toBe(0);
        const [farHoof, nearHoof] = pose.all(HIND_HOOVES) as [Element, Element];
        expect(gap(far(SHIN), farHoof) + gap(near(SHIN), nearHoof)).toBe(0);
      }
  });

  const forehoof = { near: near(".rs-ga-v .rs-ga-h"), far: far(".rs-ga-v .rs-ga-h") };
  const height = (hoof: string, t: number) => groundTop - up.box(hoof, t).bottom;
  const flight = (hoof: string) => {
    const phases = runs(moments(6, 0.02), (t) => height(hoof, t) > 0.3);
    expect(phases.map(({ is }) => is)).toEqual([false, true, false]);
    return phases[1] as { from: number; to: number };
  };

  it("FR-004: the hind hooves stand, and the forehooves neither slide nor land in another place", () => {
    for (const hoof of up.all(HIND_HOOVES)) {
      for (const t of moments(6)) expect(up.box(hoof, t)).toEqual(up.box(hoof, "rest"));
      expect(Math.abs(up.box(hoof, "rest").bottom - groundTop)).toBeLessThan(0.7);
    }
    const bark = strokeWidth(up, TREE, "rest") / 2;
    const trunk = dense(outline(up, TREE, "rest"));
    for (const hoof of Object.values(forehoof)) {
      const { from, to } = flight(hoof);
      const ground = moments(6, 0.02).filter((t) => t < from || t >= to + 0.1);
      const slide = spread(ground.map((t) => up.box(hoof, t).x));
      expect(slide).toBeLessThan(hoof === forehoof.near ? 0.8 : 1.2);
      // The front of the hoof lies against the bark, in one place
      const toe = (t: Time) => maxBy(outline(up, hoof, t), ([x]) => x);
      for (const t of ["rest", 2.5, 3, 3.3, 3.8, 4.3] as const) {
        expect(distanceTo(trunk, toe(t)) - bark, `at ${t}`).toBeLessThan(0.6);
        expect(distance(toe(t), toe(3))).toBeLessThan(1.3);
      }
      // On its way it is folded clear of the tree: it is not drawn along the bark
      const gap = (t: number) => Math.min(...outline(up, hoof, t).map((p) => distanceTo(trunk, p)));
      const onBark = moments(6, 0.02).filter((t) => gap(t) < bark + 0.5);
      for (const way of [onBark.filter((t) => t < 3), onBark.filter((t) => t > 3)])
        expect(spread(way.map((t) => up.box(hoof, t).y))).toBeLessThan(12);
    }
  });

  const hip = (t: number) => jointOf(up, near(".rs-ga-c"), t)[1];
  const withers = (t: number) => up.point(TRUNK, [24, -10], t)[1];

  it("FR-004: the head goes up first, then the front, one forefoot after the other, and the croup sinks last", () => {
    const lifts = (hoof: string) => moments(6, 0.01).find((t) => height(hoof, t) > 2) as number;
    const [farUp, nearUp] = [lifts(forehoof.far), lifts(forehoof.near)];
    expect(nearUp - farUp).toBeGreaterThan(0.06);
    expect(mouth(up, 0.6)[1] - mouth(up, farUp)[1]).toBeGreaterThan(6);
    for (const t of moments(farUp)) {
      expect(Math.abs(trunkTurn(up, t))).toBeLessThan(2);
      expect(Math.abs(hip(t) - hip(0))).toBeLessThan(0.3);
    }
    const sunk = moments(2, 0.02).find((t) => hip(t) > hip(0) + 1) as number;
    expect(withers(sunk)).toBeLessThan(withers(0) - 1.5);
    for (const t of moments(6).filter((s) => s >= 2.2 && s <= 4.5))
      expect(Math.abs(trunkTurn(up, t) - 55), `at ${t}`).toBeLessThan(5);
  });

  it("FR-004: it comes down with gathering speed, lands with its back sloping, and the front gives", () => {
    const fall = (t: number) => trunkTurn(up, t) - trunkTurn(up, t + 0.15);
    expect(fall(4.75)).toBeGreaterThan(fall(4.55) * 1.3);
    expect(fall(4.95)).toBeGreaterThan(fall(4.75) * 1.2);
    const lands = flight(forehoof.near).to;
    expect(trunkTurn(up, lands)).toBeGreaterThan(8);
    expect(hip(lands) - hip(0)).toBeGreaterThan(2);
    const lowest = maxBy(moments(6, 0.02), withers);
    expect(Math.abs(lowest - lands - 0.2)).toBeLessThan(0.1);
    expect(withers(lowest) - withers(0)).toBeGreaterThan(0.7);
    expect(withers(5.9)).toBeCloseTo(withers(0), 1);
  });

  it("FR-005: the lips take the leaf where it grows, and the branch follows the pull", () => {
    for (const { id, pose, cycle } of BOTH) {
      const { taken } = meal(pose, cycle);
      const [grown, held] = [outline(pose, EATEN, taken - 0.01), outline(pose, HELD, taken)];
      const [node, stalk] = [grown[0] as Point, held[0] as Point];
      expect(isInside(mouth(pose, taken - 0.01), grown), id).toBe(true);
      expect(distance(node, stalk), id).toBeLessThan(1);
      expect(distance(farthest(grown, node), farthest(held, stalk)), id).toBeLessThan(1.5); // in the mouth
      // The stalk stays on the node until the branch is bent the most
      const torn = maxBy(moments(0.5, 0.01), (s) => Math.abs(stemTurn(pose, taken + s))) + taken;
      expect(torn - taken).toBeGreaterThan(0.2);
      for (const t of moments(torn - taken, 0.02).map((s) => s + taken))
        expect(distance(start(pose, HELD, t), start(pose, EATEN, t)), id).toBeLessThan(1);
      const pull = stemTurn(pose, torn);
      expect(Math.abs(pull), id).toBeGreaterThan(5);
      const back = moments(1, 0.02).map((s) => -stemTurn(pose, torn + s) * Math.sign(pull));
      expect(Math.max(...back), id).toBeGreaterThan(3); // past its place
      const wood = outline(pose, pose === up ? TREE : LIMB, "rest");
      expect(gapBetween(outline(pose, STEM, "rest"), wood)).toBeLessThan(3);
    }
  });

  it("FR-005: the leaf stays at the lips, gets shorter bite by bite and is gone before the next one", () => {
    for (const { id, pose, cycle } of BOTH) {
      const { taken, gone } = meal(pose, cycle);
      const eating = moments(cycle - taken + gone, 0.02).map((s) => (taken + s) % cycle);
      const lengths = eating.map((t) => out(pose, t));
      expect(lengths[0]).toBeGreaterThan(10);
      expect(lengths).toEqual([...lengths].sort((a, b) => b - a));
      const jaw = (t: number) => turnOf(pose.own(near(".rs-ga-j"), t));
      const steps = eating.map((_, i) => i).slice(0, -1);
      const bites = runs(steps, (i) => (lengths[i] as number) - (lengths[i + 1] as number) > 0.01);
      for (const { from, to } of bites.filter(({ is }) => is)) {
        const widest = Math.max(...eating.slice(from, to + 1).map(jaw));
        expect(widest, `${id} at ${eating[from]}`).toBeGreaterThan(4);
      }
      const paint = painter(setup({ behavior: id }).frame, taken);
      const leafColors = [paint(HELD), paint(inMouth(".rs-ga-q .rs-ga-ve"))];
      for (const t of eating) {
        const [lips, stalk] = [mouth(pose, t), start(pose, HELD, t)];
        expect(distance(jointOf(pose, inMouth(".rs-ga-q"), t), lips)).toBeLessThan(0.5);
        // What is out of the mouth is seen
        const place = [0, 1].map((i) => stalk[i]! * 0.8 + lips[i]! * 0.2) as Point;
        if (out(pose, t) > 6) expect(leafColors, `at ${t}`).toContain(colorAt(pose, place, t));
      }
    }
  });

  it("FR-006: another leaf comes out from behind the neighbor while the branch springs back, and none grows", () => {
    for (const { id, pose, cycle } of BOTH) {
      const { taken } = meal(pose, cycle);
      expect(isOver(first(pose, NEIGHBOR), first(pose, EATEN)), id).toBe(true);
      const bare = (t: number) => overhang(outline(pose, EATEN, t), outline(pose, NEIGHBOR, t));
      expect(bare(taken - 0.02)).toBeGreaterThan(4);
      const hidden = runs(moments(cycle - taken, 0.01), (s) => bare(taken + s) < 0.6);
      expect(hidden).toHaveLength(2); // behind the neighbor, then out for good
      expect(hidden[0]?.to).toBeGreaterThan(0.25);
      const swings = moments(0.4, 0.05).map((s) => taken + (hidden[0]?.to as number) + s);
      expect(spread(swings.map((t) => stemTurn(pose, t)))).toBeGreaterThan(4);
      const size = (t: number) => (pose.painted(EATEN, t) ? scaleOf(pose.matrix(EATEN, t)) : 0);
      expect(spread(moments(cycle).map(size)), id).toBeLessThan(1e-5);
    }
  });

  it("FR-007: four hooves stand on a thick limb of a trunk that goes on up behind the goat", () => {
    expect(strokeWidth(tree, LIMB, "rest")).toBeGreaterThan(5);
    const mono = poseOf(setup({ behavior: "feed-in-tree", variant: "mono" }).frame);
    for (const pose of [tree, mono]) {
      const half = strokeWidth(pose, LIMB, "rest") / 2;
      const trunk = dense(outline(pose, TREE, "rest"));
      expect(pose.seen(TREE, "stroke", "rest")).toBe(true);
      expect(Math.abs(start(pose, TREE, "rest")[1] - groundTop)).toBeLessThan(1.5);
      const back = pose.box(TRUNK, "rest").top;
      expect(pose.box(TREE, "rest").top).toBeLessThan(back - 15);
      const crown = pose.all(".rs-ga-tr .rs-ga-le").map((leaf) => pose.painted(leaf, "rest"));
      expect(crown.filter((leaf) => leaf && leaf.bottom < back)).toHaveLength(3);
      const { times } = BOTH[1];
      for (const t of times) {
        // It grows out of the trunk, behind the tail
        const root = start(pose, LIMB, t);
        expect(distanceTo(trunk, root)).toBeLessThan(1);
        expect(root[0]).toBeLessThan(pose.box(TAIL, t).left - 5);
      }
      const limbs = times.map((t) => dense(outline(pose, LIMB, t)));
      for (const hoof of pose.all(HOOVES)) {
        const soles = times.map((t) => maxBy(outline(pose, hoof, t), ([, y]) => y));
        const above = soles.map((sole, i) => distanceTo(limbs[i] as Point[], sole) - half);
        expect(Math.max(...above.map(Math.abs))).toBeLessThan(1);
        expect(spread(above)).toBeLessThan(0.35); // goat and limb sway as one
        expect(Math.max(...soles.map(([, y]) => y))).toBeLessThan(groundTop - 20);
      }
    }
  });

  it("FR-007: the head goes below the back and up again, and the limb sways after the pull", () => {
    const { taken } = meal(tree, 5);
    const over = (t: number) => tree.box(TRUNK, t).top - tree.box(EYE, t).y;
    for (const t of [0, 1, 3.9, 4.9]) expect(over(t)).toBeGreaterThan(5);
    expect(over(taken)).toBeLessThan(-5);
    const sway = (t: number) => turnOf(tree.own(".rs-ga-w", t));
    const after = moments(5 - taken, 0.02).map((s) => taken + s);
    expect(spread(after.map(sway))).toBeGreaterThan(2);
    expect(spread(after.filter((t) => t > 4.5).map(sway))).toBeLessThan(0.1);
  });

  it("FR-008: white, brown with black marks, gray-brown with white marks, and black", () => {
    const coat = (morph: (typeof MORPHS)[number]) => {
      const { frame } = setup({ morph });
      const [pose, paint] = [poseOf(frame), painter(frame)];
      for (const part of [STRIPE, BELLY]) {
        const edge = part === STRIPE ? "top" : "bottom";
        const [line, box] = [outline(pose, part, 0), pose.box(part, 0)];
        expect(overhang(line, outline(pose, TRUNK, 0))).toBeLessThan(0.1);
        expect(Math.abs(box[edge] - pose.box(TRUNK, 0)[edge])).toBeLessThan(1);
        const place = middleOf(line.filter(([x]) => Math.abs(x - box.x) < 3));
        expect(colorAt(pose, place, 0)).toBe(paint(part));
      }
      // The mark on the face covers the muzzle: between nostril and lips
      const nostril = middleOf(pose.box(near("circle.rs-ga-h"), 0));
      expect(colorAt(pose, middleOf([nostril, mouth(pose, 0)]), 0)).toBe(paint(FACE));
      return {
        body: paint(TRUNK, NECK, HEAD, BEARD, near(THIGH), near(ARM)),
        marks: paint(FACE, EAR, CHIN, TAIL, near(SHIN), near(WRIST)),
        far: paint(far(THIGH), far(ARM)),
        farMarks: paint(far(SHIN), far(WRIST)),
        stripe: paint(STRIPE, BELLY),
      };
    };
    const [white, black] = [coat("white"), coat("black")];
    const [chamois, toggenburg] = [coat("chamois"), coat("toggenburg")];
    for (const { body, marks, stripe, far: dim, farMarks } of [white, black])
      expect([marks, stripe, farMarks]).toEqual([body, body, dim]);
    expect(channelSum(white.body)).toBeGreaterThan(700);
    expect(channelSum(black.body)).toBeLessThan(230);
    for (const [{ body }, warmth] of [[chamois, 130] as const, [toggenburg, 35] as const]) {
      const [r, g, b] = channels(body);
      expect(r > g && g > b).toBe(true);
      expect(Math.abs(r - b - warmth)).toBeLessThan(30);
    }
    for (const mark of [chamois.marks, chamois.farMarks, chamois.stripe])
      expect(channelSum(mark)).toBeLessThan(180);
    expect(channelSum(toggenburg.marks)).toBeGreaterThan(650);
    expect(channelSum(toggenburg.farMarks)).toBeGreaterThan(550);
    expect(toggenburg.stripe).toBe(toggenburg.body);
  });

  it("FR-009: at rest it stands on its hind legs with its lips at a leaf, or on the limb with a leaf in its mouth", () => {
    expect(Math.abs(trunkTurn(up, "rest") - 55)).toBeLessThan(5);
    expect(isInside(mouth(up, "rest"), outline(up, EATEN, "rest"))).toBe(true);
    expect(trunkTurn(tree, "rest")).toBeCloseTo(0, 5);
    expect(tree.box(EYE, "rest").y).toBeLessThan(tree.box(TRUNK, "rest").top - 5);
    expect(out(tree, "rest")).toBeGreaterThan(6);
    expect(up.opacity(LIMB, "rest")).toBe(0);
  });

  it("FR-010, FR-011: a line parts the goat from the page and the tree, and the near legs from the far ones", () => {
    const monos = BOTH.map(({ id }) => ({ behavior: id, variant: "mono" }) as const);
    for (const look of [...monos, ...MORPHS.map((morph) => ({ morph }))]) {
      const mono = "variant" in look;
      const { frame } = setup(look);
      const [pose, paint] = [poseOf(frame), painter(frame)];
      const rims = pose.all(".rs-ga-o path:not(.rs-ga-d):not(.rs-ga-q *)");
      expect(rims.length).toBeGreaterThan(20);
      for (const rim of rims) {
        const line = Number.parseFloat(pose.inherited(rim, "stroke-width", "rest") as string);
        const outer = (line / 2) * scaleOf(pose.matrix(rim, "rest")); // half of it is hidden
        expect(outer).toBeGreaterThan(mono ? 1 : 0.8);
        const color = pose.inherited(rim, "stroke", "rest") as string;
        for (const page of mono ? [] : ["#ffffff", "#0d1117"])
          expect(contrast(color, page)).toBeGreaterThan(2.8);
      }
      // The leaf in the mouth lies under the line around the head: a line parts them from the bite on
      const held = pose.all(".rs-ga-q .rs-ga-le").filter((leaf) => pose.opacity(leaf, 0) > 0);
      expect(held).toEqual(pose.all(HELD));
      for (const part of [".rs-ga-hd > .rs-ga-f", ".rs-ga-j > .rs-ga-f"])
        expect(isOver(first(pose, inMouth(part)), first(pose, HELD))).toBe(true);
      // Branch, line around the far legs, far legs, line around the goat, goat
      const [farRim, nearRim] = pose.all(".rs-ga-o") as [Element, Element];
      const top = (part: string) => first(pose, part);
      const pile = [top(STEM), farRim, top(far(THIGH)), nearRim, top(TRUNK)];
      pile.slice(1).forEach((part, i) => expect(isOver(part, pile[i] as Element)).toBe(true));
      const wood = pose.all(".rs-ga-t").filter((line) => mono && pose.opacity(line, "rest"));
      for (const line of wood) expect(strokeWidth(pose, line, "rest")).toBeLessThan(3);
      if (mono) continue;
      const light = (...parts: string[]) => channelSum(paint(...parts));
      expect(light(far(THIGH), far(ARM))).toBeLessThan(light(near(THIGH), near(ARM)) - 40);
      expect(light(far(SHIN), far(WRIST))).toBeLessThan(light(near(SHIN), near(WRIST)));
      // On the gray-brown coat a line of the common gray would not be seen
      const line = pose.inherited(nearRim, "stroke", "rest") as string;
      if (look.morph === "toggenburg") expect(contrast(line, paint(TRUNK))).toBeGreaterThan(2);
    }
  });
});
