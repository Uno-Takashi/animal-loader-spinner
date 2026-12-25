import { describe, expect, it } from "vitest";
import { GORILLA_INFO, type GorillaBehavior, GorillaSpinner } from "../../src/mammals/gorilla";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  apply,
  distance,
  expectPlanted,
  expectSeamless,
  moments,
  poseOf,
  turnOf,
} from "../pose";

// The requirements in specs/046-gorilla/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GorillaSpinner);

/** Points of a limb as it is drawn: where it touches the ground, and its joints. */
const KNUCKLES: Point = [60.5, 91.5];
const PALM: Point = [60.5, 86];
const FINGERTIPS: Point = [60.5, 96];
const SOLE: Point = [35, 92];
const HEEL: Point = [23, 92];
const SHOULDER: Point = [60, 49];
const ELBOW: Point = [53.7, 68];
const WRIST: Point = [60.5, 83];
const HIP: Point = [29, 63];
const KNEE: Point = [38.4, 77.2];
const ANKLE: Point = [27.5, 86];

const SIDES = ["near", "far"] as const;
type Side = (typeof SIDES)[number];

/** Points and boxes are in the coordinates of the drawing, in which the ground is at 92. */
function scene(behavior: GorillaBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  /** The part of the near or of the far side. */
  const part = (selector: string, side: Side = "near") => {
    const found = pose.all(selector).filter((e) => !e.closest(".rs-gr-far") === (side === "near"));
    if (found.length !== 1) throw new Error(`${found.length} ${side} parts are ${selector}`);
    return found[0] as Element;
  };
  const at = (element: Element, point: Point) => (t: Time) =>
    apply(pose.matrix(element, t, ".rs-gr-a"), point);
  const limb = (side: Side) => ({
    hand: at(part(".rs-gr-ha", side), KNUCKLES),
    palm: at(part(".rs-gr-hd", side), PALM),
    fingertips: at(part(".rs-gr-fg:not(.rs-gr-tb):not(.rs-gr-hf)", side), FINGERTIPS),
    foot: at(part(".rs-gr-ft", side), SOLE),
    heel: at(part(".rs-gr-ft", side), HEEL),
  });
  return { pose, part, at, near: limb("near"), far: limb("far") };
}

/** Whether a point lies inside a closed line. */
const inside = ([x, y]: Point, line: Point[]) =>
  line.filter(([ax, ay], i) => {
    const [bx, by] = line[(i + 1) % line.length] as Point;
    return ay > y !== by > y && x < ax + ((y - ay) * (bx - ax)) / (by - ay);
  }).length %
    2 ===
  1;

describe("Western lowland gorilla", () => {
  describeSpinnerContract(GorillaSpinner, GORILLA_INFO, {
    spec: "046-gorilla",
    scientificName: "Gorilla gorilla",
    behaviors: { "chest-beat": 5, "knuckle-walk": 2 },
    morphs: ["silverback", "female", "albino"],
    primary: "body",
    secondary: "silver",
  });

  it("FR-001, FR-002, FR-010: two arms, two legs, one face with two eyes, and nothing else", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of frame.querySelectorAll("path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-gr-g": 1,
      "rs-gr-f": 2 * 2 + 2 * 2 + 3, // the parts of the limbs, the trunk, its front, the head
      "rs-gr-f rs-gr-cv": 1, // the side of the trunk that hides the far shoulder on the ground
      "rs-gr-p": 1, // the chest
      "rs-gr-f rs-gr-x": 1, // the crest
      "rs-gr-s": 1, // the saddle
      "rs-gr-s rs-gr-fl": 2, // and its hair on the thighs
      "rs-gr-c": 1, // the crown
      "rs-gr-k": 2 + 2, // the feet, the face and the ear
      "rs-gr-k rs-gr-hh": 2, // the palms
      "rs-gr-k rs-gr-bt": 2,
      "rs-gr-fg": 2,
      "rs-gr-fg rs-gr-tb": 2, // the thumbs
      "rs-gr-fg rs-gr-hf": 2, // the edge of the hands in mono
      "rs-gr-ln": 2 + 2 + 1 + 1, // between the fingers and the toes, the nose and the mouth, the chest
      "rs-gr-ln rs-gr-al": 4,
      "rs-gr-br": 1,
      "rs-gr-hm": 1,
      "rs-gr-hm rs-gr-x": 1,
      "rs-gr-e": 2,
    });
  });

  it("FR-003: the arm is longer than the leg, and the shoulder higher than the hip", () => {
    const { part, at } = scene("knuckle-walk");
    const long = (...joints: [string, Point][]) =>
      joints
        .map(([name, point]) => at(part(name), point)("rest"))
        .reduce((sum, point, i, all) => sum + (i ? distance(point, all[i - 1] as Point) : 0), 0);
    const arm = long([".rs-gr-up", SHOULDER], [".rs-gr-fo", ELBOW], [".rs-gr-ha", WRIST]);
    const leg = long([".rs-gr-th", HIP], [".rs-gr-sk", KNEE], [".rs-gr-ft", ANKLE]);
    expect(arm).toBeGreaterThan(leg * 1.1);
    const heights = [
      [".rs-gr-th", HIP],
      [".rs-gr-up", SHOULDER],
    ].map(([name, point]) => at(part(name as string), point as Point)("rest")[1]);
    expect((heights[0] ?? 0) - (heights[1] ?? 0)).toBeGreaterThan(10);
  });

  it("FR-003: no joint comes apart", () => {
    for (const [behavior, seconds] of [
      ["chest-beat", 5],
      ["knuckle-walk", 2],
    ] as const) {
      const { part, at } = scene(behavior);
      for (const side of SIDES)
        for (const [child, parent, joint] of [
          ["fo", "up", ELBOW],
          ["ha", "fo", WRIST],
          ["sk", "th", KNEE],
          ["ft", "sk", ANKLE],
        ] as const) {
          const [a, b] = [child, parent].map((name) => at(part(`.rs-gr-${name}`, side), joint));
          for (const t of moments(seconds))
            expect(
              distance(a?.(t) as Point, b?.(t) as Point),
              `${behavior}: ${side} ${child} at ${t}`,
            ).toBeLessThan(0.1);
        }
    }
  });

  it("FR-004: the fingers are curled on the ground and open at the chest; four of them and four toes show", () => {
    const { pose, part, ...sides } = scene("chest-beat");
    for (const side of SIDES) {
      const fingers = part(".rs-gr-fg:not(.rs-gr-tb):not(.rs-gr-hf)", side);
      const edge = part(".rs-gr-hf", side);
      const thumb = part(".rs-gr-tb", side);
      expect(pose.strokes(fingers, 0)).toHaveLength(4);
      const hand = fingers.parentElement as Element;
      for (const t of moments(5)) {
        const long = pose.matrix(fingers, t, hand)[3];
        const out = pose.matrix(thumb, t, hand)[0];
        expect(pose.matrix(edge, t, hand)[3]).toBe(long);
        if (sides[side].hand(t)[1] > KNUCKLES[1] - 0.3) {
          expect(long, `${side} fingers at ${t}`).toBeLessThan(0.5);
          expect(out, `${side} thumb at ${t}`).toBeCloseTo(0);
        }
        if (t >= 1.5 && t <= 3.8) expect([long, out], `${side} hand at ${t}`).toEqual([1, 1]);
      }
      // The big toe stands apart on the far foot, which shows its inner side
      expect(pose.opacity(part(".rs-gr-bt", side), 0)).toBe(side === "far" ? 1 : 0);
      const walk = scene("knuckle-walk");
      for (const finger of walk.pose.all(".rs-gr-fg")) {
        expect(walk.pose.motion(finger)).toBeUndefined();
        const [wide, , , long] = walk.pose.own(finger, "rest");
        expect(finger.matches(".rs-gr-tb") ? wide : long).toBeLessThan(0.5);
      }
    }
  });

  it("FR-005: it stands up from the hands, and the feet do not move while it does", () => {
    const { pose, near, far } = scene("chest-beat");
    const trunk = moments(5).map((t) => turnOf(pose.matrix(".rs-gr-t", t)));
    expect(trunk[0]).toBe(0);
    expect(Math.min(...trunk)).toBeLessThan(-35);
    expect(Math.min(...trunk)).toBeGreaterThan(-60);
    for (const { foot, heel } of [near, far])
      for (const point of [foot, heel])
        for (const t of moments(5))
          expect(distance(point(t), point("rest")), `the foot at ${t}`).toBeLessThan(0.2);
  });

  it("FR-006, SC-001: eight beats in turn, one hand at the chest while the other is away from it", () => {
    const { pose, near, far } = scene("chest-beat");
    const move = pose.matrix(".rs-gr-a", 0);
    /** The outline of the chest and the height of the chin, in the coordinates of the drawing. */
    const drawn = (selector: string, t: number) =>
      pose
        .strokes(selector, t)
        .flat()
        .map(([x, y]): Point => [(x - move[4]) / move[0], (y - move[5]) / move[3]]);
    /** The hand lies flat on the chest, half a hand and a gap below the chin. */
    const strikes = ({ palm, fingertips }: typeof near, t: number) => {
      const chest = drawn(".rs-gr-p", t);
      const chin = Math.max(...drawn(".rs-gr-h > path.rs-gr-k", t).map(([, y]) => y));
      return [palm(t), fingertips(t)].every((p) => inside(p, chest) && p[1] > chin + 7);
    };
    const beats = Array.from({ length: 8 }, (_, i) => 1.5 + i * 0.25);
    beats.forEach((t, i) => {
      const [on, away] = i % 2 === 0 ? [near, far] : [far, near];
      expect(strikes(on, t), `beat ${i + 1}`).toBe(true);
      // The other one is thrown up and out to its own side, clear of the chest
      const xs = drawn(".rs-gr-p", t).map(([x]) => x);
      const [x, y] = away.hand(t);
      if (away === near) expect(x, `beat ${i + 1}`).toBeLessThan(Math.min(...xs) - 20);
      else expect(x, `beat ${i + 1}`).toBeGreaterThan(Math.max(...xs) + 20);
      expect(y, `beat ${i + 1}`).toBeLessThan(on.hand(t)[1] - 10);
    });
    // No more than these: each hand comes to the chest four times, and the near one again to rest
    const landings = (hand: typeof near) =>
      moments(5, 0.01).filter((t) => strikes(hand, t) && !strikes(hand, t - 0.01)).length;
    expect([landings(near), landings(far)]).toEqual([5, 4]);
    for (const t of [3.5, 3.6, 3.7, 3.8])
      for (const hand of [near, far]) {
        expect(strikes(hand, t), `rest at ${t}`).toBe(true);
        expect(distance(hand.hand(t), hand.hand(3.5))).toBeLessThan(0.01);
      }
  });

  it("FR-005, FR-007: both hands leave the ground at once, and come down on the same place", () => {
    const { near, far } = scene("chest-beat");
    const [left, back] = [near, far].map(({ hand }) => {
      expect(hand("rest")[1]).toBeCloseTo(KNUCKLES[1]);
      for (const t of moments(5)) {
        if (t <= 0.9 || t >= 4.4)
          expect(distance(hand(t), hand("rest")), `hand at ${t}`).toBeLessThan(0.3);
        if (t >= 1.2 && t <= 4.1) expect(hand(t)[1], `hand at ${t}`).toBeLessThan(KNUCKLES[1] - 10);
      }
      const up = moments(5, 0.02).filter((t) => hand(t)[1] < KNUCKLES[1] - 0.5);
      return [up[0] ?? 0, up.at(-1) ?? 0];
    }) as [number[], number[]];
    left.forEach((t, i) => expect(Math.abs(t - (back[i] ?? 9))).toBeLessThan(0.1));
  });

  it("FR-005: the chest turns to the viewer while it stands, and the far arm comes before it", () => {
    const { pose, part } = scene("chest-beat");
    for (const t of [...moments(5), "rest"] as const) {
      const [chest, cover] = [".rs-gr-ch", ".rs-gr-cv"].map((name) => pose.own(name, t)[0]);
      if (t === "rest" || t <= 0.9 || t >= 4.4) expect([chest, cover], `at ${t}`).toEqual([0, 1]);
      else if (t >= 1.5 && t <= 3.8) expect([chest, cover], `at ${t}`).toEqual([1, 0]);
      // Its side hides the shoulder until the chest is there
      expect((chest ?? 0) + (cover ?? 0)).toBeCloseTo(1);
    }
    // The order of drawing: the chest, the far hand, the side of the trunk, the near hand
    const all = pose.all("*");
    const places = [
      part(".rs-gr-p"),
      part(".rs-gr-ha", "far"),
      part(".rs-gr-cv"),
      part(".rs-gr-ha"),
    ].map((element) => all.indexOf(element));
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  it("FR-008, FR-009: in the walk a hand or foot that is down stays on the ground marks, two thirds of the stride", () => {
    const { pose, near, far } = scene("knuckle-walk");
    const ground = (t: number) => pose.matrix(".rs-gr-g", t, ".rs-gr-a")[4];
    const N = 100;
    const time = (i: number) => (i * 2) / N;
    /** For each hundredth of the stride, whether the limb stands. */
    const standing = (limb: (t: number) => Point, level: number) => {
      const down = Array.from(
        { length: N },
        (_, i) => limb(time(i))[1] > level - 0.8 && limb(time(i))[0] > limb(time(i + 1))[0],
      );
      const lands = down.findIndex((d, i) => d && !down.at(i - 1));
      const length = down.filter(Boolean).length;
      expect(length / N).toBeGreaterThan(0.57);
      expect(length / N).toBeLessThan(0.72);
      for (let i = 0; i < length; i++) expect(down[(lands + i) % N], "in one piece").toBe(true);
      expectPlanted(limb, ground, {
        from: time(lands + 2),
        to: time(lands + length - 3),
        slack: 1.2,
        repeat: ground(0) - ground(2 - 1e-6),
      });
      return { down, lands: lands / N };
    };
    const steps = {
      nearHand: standing(near.hand, KNUCKLES[1]),
      farHand: standing(far.hand, KNUCKLES[1]),
      nearFoot: standing(near.foot, SOLE[1]),
      farFoot: standing(far.foot, SOLE[1]),
    };
    const apart = (a: { lands: number }, b: { lands: number }) => {
      const gap = Math.abs(a.lands - b.lands);
      return Math.min(gap, 1 - gap);
    };
    // Diagonal pairs come down together, half a stride apart
    expect(apart(steps.nearHand, steps.farFoot)).toBeLessThanOrEqual(0.06);
    expect(apart(steps.farHand, steps.nearFoot)).toBeLessThanOrEqual(0.06);
    expect(apart(steps.nearHand, steps.farHand)).toBeGreaterThan(0.44);
    // There is always a hand and a foot on the ground
    for (let i = 0; i < N; i++) {
      expect(steps.nearHand.down[i] || steps.farHand.down[i], `a hand at ${i} %`).toBe(true);
      expect(steps.nearFoot.down[i] || steps.farFoot.down[i], `a foot at ${i} %`).toBe(true);
    }
  });

  it("FR-008: the near foot stays behind the near hand without touching it", () => {
    const { pose, part } = scene("knuckle-walk");
    for (const t of moments(2)) {
      const [foot, hand] = [".rs-gr-ft", ".rs-gr-ha"].map((name) =>
        pose.strokes(part(name), t).flat(),
      ) as [Point[], Point[]];
      const gap = Math.min(...foot.map((a) => Math.min(...hand.map((b) => distance(a, b)))));
      expect(gap, `gap at ${t}`).toBeGreaterThan(0.25);
      expect(pose.box(part(".rs-gr-ft"), t).x).toBeLessThan(pose.box(part(".rs-gr-ha"), t).left);
    }
  });

  it("FR-009: the marks on the ground are there in the walk only, and lie on each other at the seam", () => {
    expect(scene("chest-beat").pose.opacity(".rs-gr-g", 0)).toBe(0);
    const { pose } = scene("knuckle-walk");
    expect(pose.opacity(".rs-gr-g", 0)).toBe(1);
    const marks = (t: number) =>
      pose
        .strokes(".rs-gr-g", t)
        .map((line) => [line[0]?.[0] ?? 0, line.at(-1)?.[0] ?? 0] as Point)
        .filter(([from, to]) => to > 0 && from < 100);
    const [before, after] = [marks(2 - 1e-6), marks(0)];
    expect(before.length).toBeGreaterThan(5);
    expect(after).toHaveLength(before.length);
    before.forEach((mark, i) => expect(distance(mark, after[i] as Point)).toBeLessThan(0.1));
  });

  it("SC-002: nothing jumps at the seam", () => {
    // The marks repeat after the way they make, see FR-009
    expectSeamless(scene("chest-beat").pose);
    expectSeamless(scene("knuckle-walk").pose, ".rs-gr-g");
  });

  it("reduced motion: it stands on its knuckles and soles, in the walk with the marks", () => {
    for (const behavior of ["chest-beat", "knuckle-walk"] as const) {
      const { near, far } = scene(behavior);
      for (const { hand, foot, heel } of [near, far]) {
        expect(hand("rest")[1]).toBeCloseTo(KNUCKLES[1]);
        for (const point of [foot, heel]) expect(point("rest")[1]).toBeCloseTo(SOLE[1]);
      }
    }
  });

  it("FR-011: the female has no crest and no edge of the saddle, a lower crown and a smaller body", () => {
    const [male, female, albino] = (["silverback", "female", "albino"] as const).map((morph) =>
      poseOf(setup({ morph }).frame),
    ) as [ReturnType<typeof poseOf>, ReturnType<typeof poseOf>, ReturnType<typeof poseOf>];
    for (const crest of male.all(".rs-gr-x")) expect(male.opacity(crest, 0)).toBe(1);
    for (const crest of female.all(".rs-gr-x")) expect(female.opacity(crest, 0)).toBe(0);
    const size = female.matrix(".rs-gr-a", 0)[0] / male.matrix(".rs-gr-a", 0)[0];
    expect(size).toBeLessThan(0.98);
    expect(size).toBeGreaterThan(0.9);
    const crown = (pose: typeof male) => pose.box(".rs-gr-c", 0).height;
    expect(crown(female)).toBeLessThan(crown(male) * size * 0.8);
    expect(albino.strokes(".rs-gr-a", 0)).toEqual(male.strokes(".rs-gr-a", 0));
  });

  it("FR-011, FR-012: the colors of the three, and what mono cuts out", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const silverback = { morph: "silverback" } as const;
    expect(lightness(token(silverback, "silver"))).toBeGreaterThan(
      2 * lightness(token(silverback, "body")),
    );
    expect(token({ morph: "female" }, "silver")).toBe("var(--rs-body)");
    // White hair, pink skin, blue eyes
    const albino = { morph: "albino" } as const;
    expect(Math.min(...channels(token(albino, "body")))).toBeGreaterThan(0xb0);
    const [red, green, blue] = channels(token(albino, "skin"));
    expect(red).toBeGreaterThan(Math.max(green, blue) + 40);
    const [r, , b] = channels(token(albino, "eye"));
    expect(b).toBeGreaterThan(r + 40);
    const mono = { variant: "mono" } as const;
    const [ink, paper] = [token(mono, "body"), token(mono, "eye")];
    expect(ink).not.toBe(paper);
    for (const name of ["far", "crown", "silver", "chest", "skin", "farskin", "ground"]) {
      expect(token(mono, name)).toBe(ink);
    }
    for (const name of ["line", "hem"]) expect(token(mono, name)).toBe(paper);
  });
});
