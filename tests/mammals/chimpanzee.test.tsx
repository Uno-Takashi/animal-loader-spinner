import { describe, expect, it } from "vitest";
import {
  CHIMPANZEE_INFO,
  type ChimpanzeeMorph,
  ChimpanzeeSpinner,
} from "../../src/mammals/chimpanzee";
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

const setup = spinnerSetup(ChimpanzeeSpinner);
const fish = () => poseOf(setup({ behavior: "termite-fish" }).frame);
const walk = () => poseOf(setup({ behavior: "knuckle-walk" }).frame);
const both = () => [[fish(), TRUNK] as const, [walk(), STRIDING] as const];
/** The colors of the parts; the termites are seen at 2.4 s of the default behavior. */
const paint = (morph: ChimpanzeeMorph) => painter(setup({ morph }).frame, 2.4);

const [TRUNK, STRIDING] = [".rs-cp-ts", ".rs-cp-tw"];
const [SKULL, FACE, MUZZLE] = [".rs-cp-h > .rs-cp-f", ".rs-cp-s", ".rs-cp-m"];
const [EAR, BROW, EYE, TUFT] = [".rs-cp-ea", ".rs-cp-br", ".rs-cp-e", ".rs-cp-tu"];
/** The nostrils and the mouth, and the mouth once more over the stem. */
const [LINES, LIPS] = [".rs-cp-br ~ .rs-cp-l", ".rs-cp-fish .rs-cp-h > .rs-cp-l"];
/** The limbs: the near ones without the copy that is their edge. */
const NEAR_ARM = ".rs-cp-sn > .rs-cp-ou + .rs-cp-up";
const FAR_ARM = ".rs-cp-sf > .rs-cp-up";
const NEAR_LEG = ".rs-cp-hn > .rs-cp-ou + .rs-cp-th";
const FAR_LEG = ".rs-cp-hf > .rs-cp-th";
const LIMBS = [NEAR_LEG, FAR_ARM, FAR_LEG, NEAR_ARM];
const PAIRS = [[NEAR_ARM, NEAR_LEG] as const, [FAR_ARM, FAR_LEG] as const];
const upper = (limb: string) => `${limb} > path`;
const lower = (limb: string) => `${limb} > g > path`;
const end = (limb: string) => `${limb} > g > g > .rs-cp-k`;
const [GRIP, FINGERS] = [".rs-cp-hd .rs-cp-k", ".rs-cp-k + .rs-cp-fi"];
const INDEX = ".rs-cp-st + .rs-cp-fh + .rs-cp-fi";
const [STEM, HEM] = [".rs-cp-st > .rs-cp-sm:not(.rs-cp-hs)", ".rs-cp-st > .rs-cp-hs"];
const [TERMITES, HEADS] = [".rs-cp-te > path:not([class])", ".rs-cp-te > .rs-cp-hl"];
const [HOLE, MOUND, GROUND] = ["ellipse.rs-cp-ho", ".rs-cp-mo", ".rs-cp-g"];

/** The points of a path as it is drawn: a limb hangs straight down there. */
const drawn = (p: Pose, part: string) => strokesOf(p.all(part)[0]).flat();
/** The two ends of a bone, from the joint above to the one below. */
const bone = (p: Pose, part: string, t: Time): [Point, Point] => {
  const { top, bottom } = boxOf(drawn(p, part));
  return [p.point(part, [0, top], t), p.point(part, [0, bottom], t)];
};
const over = (p: Pose, part: string, other: string, i = 0) =>
  expect(isOver(p.all(part)[i] as Element, p.all(other)[0] as Element), part).toBe(true);
/** The stem from the end behind the hand to the tip, and how far a point is from its line. */
const stem = (p: Pose, t: Time) => outline(p, STEM, t) as [Point, Point];
const tip = (p: Pose, t: Time) => stem(p, t)[1];
const beside = (p: Pose, [x, y]: Point, t: Time) => {
  const [[a, b], [c, d]] = stem(p, t);
  return Math.abs((c - a) * (b - y) - (a - x) * (d - b)) / Math.hypot(c - a, d - b);
};
/** How much the velocity of a point changes at a time, in units per second. */
const jolt = (at: (t: number) => Point, t: number) => {
  const [a, b, c] = [-0.02, 0, 0.02].map((off) => at(t + off)) as [Point, Point, Point];
  return distance([2 * b[0] - a[0], 2 * b[1] - a[1]], c) / 0.02;
};
/** Where the stem crosses the line of the mouth. */
const mouth = (p: Pose, t: Time) => minBy(outline(p, LIPS, t), (q) => beside(p, q, t));
/** Where a hand or foot touches the ground: under the knuckles, or the front of the sole. */
const touch = (p: Pose, limb: string, t: Time): Point => {
  const points = drawn(p, end(limb));
  const { bottom } = boxOf(points);
  const sole = boxOf(points.filter(([, y]) => y > bottom - 0.05));
  return p.point(end(limb), [limb.endsWith("up") ? sole.x : sole.right - 2, bottom], t);
};
/** The color of the area that lies on top at a point. */
const colorAt = (p: Pose, q: Point, t: Time) => {
  const areas = p.all("path, circle, ellipse").filter((part) => p.seen(part, "fill", t));
  const top = areas.filter((part) => p.strokes(part, t).some((line) => isInside(q, line))).at(-1);
  return p.inherited(top as Element, "fill", t);
};

describe("Chimpanzee", () => {
  describeSpinnerContract(ChimpanzeeSpinner, CHIMPANZEE_INFO, {
    spec: "107-chimpanzee",
    scientificName: "Pan troglodytes",
    behaviors: { "termite-fish": 5, "knuckle-walk": 2 },
    morphs: ["adult", "infant"],
    primary: "body",
    secondary: "skin",
    sameColorAs: { infant: "adult" }, // the face, the hands and the tuft differ
    paper: ["edge", "ear", "line", "eye", "tuft", "clay"],
    leavesFrame: GROUND, // the ground runs on
  });

  it("FR-001, FR-002: from the side, facing right, both eyes in sight and a round ear on each side of the head", () => {
    for (const [p, trunk] of both())
      for (const t of ["rest" as const, ...moments(5, 0.5)]) {
        const skull = p.box(SKULL, t);
        expect(p.box(MUZZLE, t).x - p.box(trunk, t).x, "the head in front").toBeGreaterThan(20);
        expect(p.all(EYE)).toHaveLength(2);
        for (const eye of p.all(EYE)) {
          expect(p.seen(eye, "fill", t)).toBe(true);
          const { x, y } = p.box(eye, t);
          expect(isInside([x, y], outline(p, FACE, t))).toBe(true);
        }
        const [far, near] = p.all(EAR).map((ear) => p.box(ear, t));
        if (!far || !near) throw new Error("two ears");
        expect(near.width / near.height, "round").toBeCloseTo(1, 1);
        expect(near.height).toBeGreaterThan(skull.height / 4);
        expect(skull.left - near.left, "the near ear stands out").toBeGreaterThan(1);
        expect(far.right - skull.right, "the far ear stands out").toBeGreaterThan(3);
      }
    expect(luminance(paint("adult")(EAR))).toBeGreaterThan(luminance(paint("adult")(SKULL)) * 3);
    over(walk(), EAR, upper(NEAR_ARM), 1);
  });

  it("FR-003: a bare face with one heavy brow over both eyes, two nostrils, a paler muzzle and a long closed mouth", () => {
    const [p, color] = [walk(), paint("adult")];
    const [fur, face, muzzle] = [color(SKULL), color(FACE), color(MUZZLE)].map(luminance);
    expect(face).toBeGreaterThan((fur ?? 1) * 3);
    expect(muzzle).toBeGreaterThan((face ?? 1) * 1.2);
    expect(p.strokes(BROW, "rest"), "one brow").toHaveLength(1);
    const [brow, eyes] = [p.box(BROW, "rest"), p.all(EYE).map((eye) => p.box(eye, "rest"))];
    expect(brow.left).toBeLessThan(Math.min(...eyes.map(({ left }) => left)));
    expect(brow.right).toBeGreaterThan(Math.max(...eyes.map(({ right }) => right)));
    expect(brow.y).toBeLessThan(Math.min(...eyes.map(({ top }) => top)));
    expect(strokeWidth(p, BROW, "rest"), "heavy").toBeGreaterThan(2.4);
    const lines = p.strokes(LINES, "rest");
    const [left, right, lips] = lines.map(boxOf);
    if (!left || !right || !lips) throw new Error("two nostrils and the mouth");
    expect(Math.max(left.bottom, right.bottom)).toBeLessThan(lips.top - 3);
    expect(right.left).toBeGreaterThan(left.right);
    expect(lips.width).toBeGreaterThan(p.box(MUZZLE, "rest").width * 0.7);
    const on = lines.flat().filter((q) => isInside(q, outline(p, MUZZLE, "rest")));
    expect(on.length / lines.flat().length, "on the muzzle").toBeGreaterThan(0.9);
  });

  it("FR-004: dark brown fur, bare and paler hands and feet, the arm longer than the leg", () => {
    const p = walk();
    const color = painter(setup({ behavior: "knuckle-walk" }).frame);
    const [near, far] = [
      [upper, lower].map((part) => part(NEAR_ARM)),
      [upper, lower].map((part) => part(FAR_LEG)),
    ];
    for (const fur of [color(STRIDING, SKULL, ...near), color(...far)]) {
      expect(luminance(fur)).toBeLessThan(0.1);
      const [red, green, blue] = channels(fur);
      expect(red, "brown").toBeGreaterThan(green + 4);
      expect(green, "brown").toBeGreaterThan(blue + 2);
    }
    for (const limb of LIMBS)
      expect(luminance(color(end(limb)))).toBeGreaterThan(luminance(color(lower(limb))) * 1.6);
    const length = (limb: string) =>
      boxOf(drawn(p, lower(limb))).bottom - boxOf(drawn(p, upper(limb))).top;
    for (const [arm, leg] of PAIRS) expect(length(arm)).toBeGreaterThan(length(leg) + 1.5);
  });

  it("FR-005: sits in front of a lumpy mound as high as itself, with a hole, the knee drawn up, the soles flat", () => {
    const p = fish();
    const line = outline(p, MOUND, 0).map(([x]) => x);
    const lumps = runs(range(1, line.length - 1), (i) => line[i]! > line[i - 1]!);
    expect(lumps.length, "in and out").toBeGreaterThan(6);
    for (const t of ["rest" as const, ...moments(5, 0.5)]) {
      const mound = p.box(MOUND, t);
      expect(Math.abs(mound.top - p.box(SKULL, t).top)).toBeLessThan(6);
      expect(Math.abs(mound.bottom - p.box(TRUNK, t).bottom), "sits").toBeLessThan(2);
      expect(mound.left).toBeGreaterThan(p.box(end(FAR_LEG), t).right);
      const { left, right, y } = p.box(HOLE, t);
      const edge = [left, right].map((x) => isInside([x, y], outline(p, MOUND, t)));
      expect(edge, "a hole in the side of the mound").toEqual([false, true]);
      for (const leg of [NEAR_LEG, FAR_LEG]) {
        expect(p.box(upper(leg), t).top, "the knee").toBeLessThan(p.box(TRUNK, t).y + 5);
        const { bottom } = p.box(end(leg), t);
        const sole = boxOf(outline(p, end(leg), t).filter(([, y]) => y > bottom - 0.3));
        expect(sole.width, "flat").toBeGreaterThan(15);
        expect(Math.abs(bottom - mound.bottom)).toBeLessThan(2);
      }
    }
  });

  it("FR-006: the stem stays in the hand, under the index finger and over the others", () => {
    const p = fish();
    over(p, STEM, FINGERS);
    over(p, INDEX, STEM);
    const HAND = ".rs-cp-fish .rs-cp-hd";
    const [x, y] = p.matrix(STEM, "rest", HAND).slice(4) as Point;
    for (const t of ["rest" as const, ...moments(5, 0.1)]) {
      expect(distance(p.matrix(STEM, t, HAND).slice(4) as Point, [x, y])).toBeLessThan(0.01);
      for (const part of [INDEX, GRIP, FINGERS])
        expect(Math.min(...outline(p, part, t).map((q) => beside(p, q, t)))).toBeLessThan(2);
      const { x: a, y: b } = p.box(".rs-cp-hd circle", t);
      const wrist = bone(p, lower(NEAR_ARM), t)[1];
      expect(distance([a, b], wrist), `the hand on the arm at ${t}`).toBeLessThan(3);
    }
  });

  it("FR-007: in the hole, twice to and fro, out, steeply up into the closed lips, out through them, and back in, the arm turning softly", () => {
    const p = fish();
    const inside = (t: Time) => {
      const { x, y, right } = p.box(HOLE, t);
      return tip(p, t)[0] > right && beside(p, [x, y], t) < 1;
    };
    for (const t of ["rest" as const, ...range(0, 1.8, 0.1), 4.6, 4.8])
      expect(inside(t), `through the hole at ${t}`).toBe(true);
    const steps = runs(moments(1.6), (t) => (tip(p, t + 0.05)[0] > tip(p, t)[0] ? "in" : "back"));
    expect(steps.map(({ is }) => is)).toEqual(["back", "in", "back", "in"]);
    for (const { from, to } of steps)
      expect(distance(tip(p, from), tip(p, to + 0.05))).toBeGreaterThan(3);
    expect(tip(p, 2.1)[0], "out").toBeLessThan(p.box(MOUND, 2.1).left + 12);

    over(p, LIPS, STEM);
    const depth = (t: number) => mouth(p, t)[1] - tip(p, t)[1];
    for (const t of range(2.65, 3.7, 0.05)) {
      const [lips, line] = [p.box(LIPS, t), boxOf(p.strokes(LINES, t)[2] as Point[])];
      expect(distance([lips.x, lips.y], [line.x, line.y]), "one mouth").toBeLessThan(0.1);
      expect(beside(p, mouth(p, t), t), `between the lips at ${t}`).toBeLessThan(1);
      const seen = p.painted(STEM, t)?.top ?? 0;
      expect(Math.abs(seen - mouth(p, t)[1]), `ends at the lips at ${t}`).toBeLessThan(1.5);
      expect(slopeOf(...stem(p, t)), "steep").toBeLessThan(-40);
      if (t > 3) expect(depth(t), "drawn out").toBeLessThan(depth(t - 0.05));
    }
    expect(depth(3)).toBeGreaterThan(8);
    expect(depth(3.75)).toBeLessThan(2.5);
    const joints = [upper, lower].map((part) => (t: number) => bone(p, part(NEAR_ARM), t)[1]);
    for (const t of moments(5)) {
      const [arm, forearm] = [upper, lower].map((part) => slopeOf(...bone(p, part(NEAR_ARM), t)));
      expect(Math.abs(arm! - forearm!), `the elbow at ${t}`).toBeLessThan(145);
      expect(distance(tip(p, t), tip(p, t + 0.05)), `no jump at ${t}`).toBeLessThan(7);
      for (const at of [...joints, (time: number) => tip(p, time)])
        expect(jolt(at, t + 0.05), `turns round softly at ${t + 0.05}`).toBeLessThan(70);
    }
  });

  it("FR-008: three termites come out of the hole on the stem, each is gone at the lips, and the stem goes back bare", () => {
    const p = fish();
    const each = (t: number) => p.strokes(TERMITES, t).map(boxOf);
    expect(each(2.4)).toHaveLength(3);
    expect(p.strokes(HEADS, 2.4)).toHaveLength(3);
    const seen = runs(moments(5), (t) => p.seen(TERMITES, "stroke", t));
    expect(seen.map(({ is }) => is)).toEqual([false, true, false]);
    for (const { left } of each(seen[1]?.from ?? 0))
      expect(left, "hidden in the mound at first").toBeGreaterThan(p.box(HOLE, 0).x);
    for (const t of [2.1, 2.4, 2.7])
      for (const { x, y } of each(t)) expect(beside(p, [x, y], t), "on the stem").toBeLessThan(2.5);
    for (const t of range(2.4, 2.95, 0.05))
      expect(p.painted(TERMITES, t)?.top ?? 99, `cut off at the lips at ${t}`).toBeGreaterThan(
        mouth(p, t)[1] - 1.5,
      );
    expect(p.painted(TERMITES, 3), "all eaten").toBeUndefined();
    expect(contrast(paint("adult")(TERMITES), paint("adult")(HEADS))).toBeGreaterThan(2);
  });

  it("FR-009: trunk and head lean toward the mound with the stem in it, give with each move, and straighten up for the mouth", () => {
    const p = fish();
    for (const part of [TRUNK, ".rs-cp-hp > .rs-cp-h:has(.rs-cp-s)"]) {
      const lean = (t: Time) => turnOf(p.matrix(part, t)) - turnOf(p.matrix(part, 3));
      for (const t of ["rest" as const, 0.8, 1.6]) {
        expect(lean(t)).toBeGreaterThan(2);
        expect(lean(t)).toBeLessThan(8);
      }
      for (const t of [0.4, 1.2]) expect(lean(0.8) - lean(t), "gives").toBeGreaterThan(0.8);
    }
  });

  it("FR-010: walks on all fours, the shoulder higher than the hip, on the bend of folded fingers, their tips behind", () => {
    const p = walk();
    for (const t of ["rest" as const, ...moments(2, 0.25)]) {
      for (const [arm, leg] of PAIRS) {
        const [[, shoulder], [, hip]] = [bone(p, upper(arm), t)[0], bone(p, upper(leg), t)[0]];
        expect(hip - shoulder).toBeGreaterThan(3);
      }
      expect(LIMBS.filter((limb) => touch(p, limb, t)[1] > 92).length).toBeGreaterThan(1);
      for (const arm of [NEAR_ARM, FAR_ARM].filter((limb) => touch(p, limb, t)[1] > 92.3))
        expect(Math.abs(turnOf(p.matrix(end(arm), t))), "upright").toBeLessThan(15);
    }
    const hand = drawn(p, end(NEAR_ARM));
    const { top, bottom, height } = boxOf(hand);
    const back = boxOf(hand.filter(([, y]) => y > top + height * 0.4 && y < bottom - 4));
    const folded = boxOf(hand.filter(([, y]) => y > bottom - 3));
    expect(folded.left, "the fingertips behind the hand").toBeLessThan(back.left - 1.5);
    const bend = maxBy(hand, ([x, y]) => x + y);
    expect(bottom - bend[1], "the bend lowest and foremost").toBeLessThan(1.5);
    expect(boxOf(hand).right - bend[0]).toBeLessThan(2.5);
  });

  it("FR-011, FR-012: each limb stands without sliding and clears the ground; near foot, far hand, far foot, near hand", () => {
    const p = walk();
    const ground = dashesOf(p, GROUND);
    LIMBS.forEach((limb, i) => {
      const due = [0, 0.16, 1, 1.16][i] as number;
      const from = range(due - 0.4, due + 0.3, 0.02).find((t) => touch(p, limb, t)[1] > 92.2) ?? 9;
      expect(Math.abs(from - due), `${limb} at ${from}`).toBeLessThan(0.07);
      const stand = { from: due + 0.04, to: due + 1.3, slack: 0.9, repeat: ground.repeat };
      expectPlanted((t) => touch(p, limb, t), ground.at, stand);
      if (limb.endsWith("th")) {
        for (const t of [due + 0.2, due + 0.8]) {
          const { bottom } = p.box(end(limb), t);
          const sole = boxOf(outline(p, end(limb), t).filter(([, y]) => y > bottom - 0.8));
          expect(sole.width, `flat at ${t}`).toBeGreaterThan(15);
        }
        const [hip, ankle] = [upper(limb), lower(limb)].map((part) => bone(p, part, due + 1.3));
        expect(hip![0][0] - ankle![1][0], "the heel behind the hip").toBeGreaterThan(12);
      }
      const lift = Math.min(...moments(2).map((t) => p.box(end(limb), t).bottom));
      expect(lift, "clears the ground").toBeLessThan(90);
    });
  });

  it("FR-013: the trunk rises and falls twice a cycle, by under two units", () => {
    const p = walk();
    const height = (t: number) => p.matrix(".rs-cp-r", t)[5];
    expect(spread(moments(2).map(height))).toBeGreaterThan(1);
    expect(spread(moments(2).map(height))).toBeLessThan(2);
    const turns = runs(moments(2), (t) => height(t + 0.02) > height(t));
    expect([4, 5]).toContain(turns.length);
  });

  it("with reduced motion it rests in a pose of its cycle: the stem in the hole, and in the middle of a step", () => {
    const joints = [NEAR_ARM, NEAR_LEG, FAR_LEG].flatMap((limb) => [upper(limb), lower(limb)]);
    for (const [p, t, parts] of [
      [fish(), 0, [...joints, GRIP, STEM, SKULL]] as const,
      [walk(), 0.24, [...joints, ...LIMBS.map(end), upper(FAR_ARM)]] as const,
    ])
      for (const part of parts) {
        const [still, moving] = [outline(p, part, "rest"), outline(p, part, t)];
        const off = still.map((q, i) => distance(q, moving[i] as Point));
        expect(Math.max(...off), part).toBeLessThan(1.5);
      }
  });

  it("FR-014: in mono ink, with paper ears in a ring, a paper face and paper lines around limbs, fingers and stem", () => {
    const { frame } = setup({ morph: "infant", ...MONO });
    const [p, color] = [poseOf(frame), painter(frame, 2.4)];
    const limbs = [upper(NEAR_ARM), lower(NEAR_LEG), GRIP, FINGERS, INDEX];
    const ink = [TRUNK, SKULL, FACE, MUZZLE, ".rs-cp-ec", STEM, TERMITES, HOLE];
    expect(color(...ink, ...limbs)).toBe(MONO.color);
    const [LIMB, FINGER] = [".rs-cp-ou path", ".rs-cp-fh"];
    expect(color(BROW, EYE, LINES, LIPS, TUFT, LIMB, FINGER, HEM, MOUND, EAR)).toBe(
      MONO.secondaryColor,
    );
    for (const part of [...p.all(EAR), ...p.all(MOUND)]) {
      expect(p.value(part, "stroke", 0)).toBe(MONO.color);
      expect(strokeWidth(p, part, 0)).toBeGreaterThan(1.2);
      expect(strokeWidth(p, part, 0), "thin").toBeLessThan(2);
    }
    for (const edge of p.all(LIMB).filter((e) => p.seen(e, "stroke", 0)))
      expect(strokeWidth(p, edge, 0)).toBeGreaterThan(2.5);
    for (const edge of p.all(FINGER))
      expect(strokeWidth(p, edge, 0) - strokeWidth(p, FINGERS, 0)).toBeGreaterThan(1.5);
    expect(strokeWidth(p, HEM, 0) - strokeWidth(p, STEM, 0)).toBeGreaterThan(1.5);
    over(p, STEM, HEM);
    for (const t of moments(5))
      outline(p, HEM, t).forEach((q, i) =>
        expect(distance(q, outline(p, STEM, t)[i] as Point), `all along at ${t}`).toBeLessThan(0.1),
      );
  });

  it("FR-015: the infant has a paler face, ears, hands and feet, the same fur, and a white tuft on the rump", () => {
    const [adult, infant] = [paint("adult"), paint("infant")];
    for (const part of [FACE, MUZZLE, EAR, GRIP, end(NEAR_LEG)])
      expect(luminance(infant(part)), part).toBeGreaterThan(luminance(adult(part)) * 1.3);
    expect(infant(SKULL, TRUNK)).toBe(adult(SKULL, TRUNK));
    expect(luminance(infant(TUFT))).toBeGreaterThan(0.85);
    expect(chroma(infant(TUFT))).toBeLessThan(20);
    for (const [behavior, trunk, low] of [
      ["termite-fish", TRUNK, 2 / 3],
      ["knuckle-walk", STRIDING, 1 / 3],
    ] as const) {
      const p = poseOf(setup({ behavior, morph: "infant" }).frame);
      for (const t of ["rest" as const, ...moments(2, 0.25)]) {
        expect(p.seen(TUFT, "fill", t)).toBe(true);
        const [tuft, body] = [p.box(TUFT, t), p.box(trunk, t)];
        expect(tuft.y, "on the rump").toBeGreaterThan(body.top + body.height * low);
        expect(tuft.left, "sticks out behind").toBeLessThan(body.left - 0.5);
        expect(tuft.right, "joined to the body").toBeGreaterThan(body.left + 2);
      }
      const plain = poseOf(setup({ behavior, morph: "adult" }).frame);
      expect(plain.seen(TUFT, "fill", "rest")).toBe(false);
    }
  });

  it("FR-016: no crest, silver back, clothes, teeth or tail: fur on skull and back, two nostrils and one closed line on the muzzle", () => {
    const [fur, skin] = [paint("adult")(SKULL), paint("adult")(MUZZLE)];
    for (const [p, trunk] of both())
      for (const t of ["rest" as const, 1, 3]) {
        const [back, { x, y, left }] = [outline(p, trunk, t), p.box(trunk, t)];
        for (const i of [6, 14, 22]) {
          const [a, b] = back[i] as Point;
          expect(colorAt(p, [a + (x - a) / 5, b + (y - b) / 5], t), "fur on the back").toBe(fur);
        }
        const [crown, brow, ear] = [p.box(SKULL, t), p.box(BROW, t), p.box(p.all(EAR)[1]!, t)];
        expect(colorAt(p, [crown.x, crown.top + 2], t), "fur on the skull").toBe(fur);
        expect(p.strokes(LINES, t), "two nostrils and the mouth").toHaveLength(3);
        for (const [a, b] of p.strokes(LINES, t)[2]!.slice(3, -3))
          for (const side of [-1.5, 1.5])
            expect(colorAt(p, [a, b + side], t), "no teeth").toBe(skin);
        for (const part of p.all("path, circle, ellipse")) {
          const seen = p.painted(part, t);
          if (!part.matches(MOUND))
            expect(brow.top - (seen?.top ?? 99), "no crest").toBeLessThan(ear.height * 0.75);
          if (!part.matches(".rs-cp-th *, .rs-cp-g"))
            expect(seen?.left ?? 99, "nothing behind it").toBeGreaterThan(left - 2);
        }
      }
  });
});
