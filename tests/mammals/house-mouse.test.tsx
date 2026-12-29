import { describe, expect, it } from "vitest";
import {
  HOUSE_MOUSE_INFO,
  type HouseMouseBehavior as Behavior,
  type HouseMouseMorph as Morph,
  HouseMouseSpinner,
} from "../../src/mammals/house-mouse";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, channelSum, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  dense,
  distance,
  distanceTo,
  isInside,
  isOver,
  jointOf,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  overhang,
  painter,
  poseOf,
  range,
  runs,
  spread,
  strokeWidth,
} from "../pose";

const setup = spinnerSetup(HouseMouseSpinner);
const CYCLE = { wash: 5, sniff: 4 } as const satisfies Record<Behavior, number>;
const BEHAVIORS = ["wash", "sniff"] as const satisfies readonly Behavior[];
const MORPHS: Morph[] = ["normal", "albino", "black", "panda"];
const WHITE: Morph[] = ["albino", "panda"];

const TRUNK = ".rs-ms-k > path:first-child";
const BELLY = ".rs-ms-be";
const SKULL = ".rs-ms-s > path.rs-ms-f";
const NOSE = ".rs-ms-no";
const EYES = ".rs-ms-ey";
const LIDS = ".rs-ms-li";
const EARS = ".rs-ms-er";
const INNER = ".rs-ms-in";
const WHISKERS = ".rs-ms-wh";
const UPPER = ".rs-ms-u > path.rs-ms-hm + path.rs-ms-f";
const FORE = ".rs-ms-e > path.rs-ms-f";
const PAWS = ".rs-ms-e > .rs-ms-to";
const FEET = ":not(.rs-ms-e) > .rs-ms-to";
const TAIL = ".rs-ms-z > path.rs-ms-tl";
const RINGS = ".rs-ms-ri";
const TONGUE = ".rs-ms-tg";
const PATCHES = ".rs-ms-mk";
const GAPS = ".rs-ms-e > .rs-ms-pg";

const [RIGHT, LEFT] = [0, 1] as const;
const SIDES = [RIGHT, LEFT] as const;
type Side = 0 | 1;
/** The outer side of each: to the right in the picture, and to the left. */
const OUT = [1, -1] as const;

/** Checks that two points are less than some units apart. */
const near = (a: Point, b: Point, units: number) => expect(distance(a, b)).toBeLessThan(units);
/** Where an outline is, from left to right, at a height. */
const across = (line: Point[], y: number, room = 1.5) =>
  line.filter((p) => Math.abs(p[1] - y) < room).map(([x]) => x);

/** The spinner in one behavior, with what the tests ask for at a second of its cycle, or at rest. */
function scene(behavior: Behavior, morph?: Morph) {
  const pose = poseOf(setup({ behavior, morph }).frame);
  /** The right and the left one of a part that is there twice, as seen by the viewer. */
  const pair = (selector: string) => {
    const both = pose.all(selector);
    expect(both, selector).toHaveLength(2);
    return both as [Element, Element];
  };
  const middle = (part: Element | string, time: Time) => middleOf(pose.box(part, time));
  return {
    pose,
    pair,
    middle,
    /** The middle of the body: between the two feet. */
    axis: middleOf(pair(FEET).map((foot) => middle(foot, "rest")))[0],
    line: (part: Element | string, time: Time) => outline(pose, part, time),
    /** The stretches of time, in seconds, in which something holds. */
    while: (holds: (t: number) => boolean) =>
      runs(moments(CYCLE[behavior], 0.02), holds).filter((run) => run.is),
    paw: (side: Side, time: Time) => middle(pair(PAWS)[side], time),
    eye: (side: Side, time: Time) => middle(pair(EYES)[side], time),
    ear: (side: Side, time: Time) => pose.box(pair(EARS)[side], time),
    nose: (time: Time) => middle(NOSE, time),
    skull: (time: Time) => pose.box(SKULL, time),
    elbow: (side: Side, time: Time) => jointOf(pose, pair(".rs-ms-e")[side], time),
  };
}

const paint = (morph: Morph, ...parts: string[]) => painter(setup({ morph }).frame)(...parts);
const light = (morph: Morph, ...parts: string[]) => channelSum(paint(morph, ...parts));

/** Checks both behaviors at rest and at every moment of a cycle. */
function always(check: (s: ReturnType<typeof scene>, t: Time, behavior: Behavior) => void) {
  for (const behavior of BEHAVIORS) {
    const s = scene(behavior);
    for (const t of ["rest" as const, ...moments(CYCLE[behavior])]) check(s, t, behavior);
  }
}

/** When the first (0) and the second (1) large stroke begins and ends, in seconds. */
const large = (i: number) => [2.5 + 0.8 * i, 3.3 + 0.8 * i] as const;

describe("House mouse", () => {
  describeSpinnerContract(HouseMouseSpinner, HOUSE_MOUSE_INFO, {
    spec: "127-house-mouse",
    scientificName: "Mus musculus",
    behaviors: CYCLE,
    morphs: MORPHS,
    primary: "body",
    secondary: "belly",
    sameColorAs: { panda: "albino" },
    paper: ["belly", "inner", "line", "gap", "glint", "nose", "tongue"],
    paperOf: {
      albino: ["body", "belly", "inner", "gap", "mark", "glint", "tongue"],
      black: ["inner", "line", "gap", "glint", "nose", "tongue"],
      panda: ["body", "belly", "inner", "gap", "glint", "tongue"],
    },
  });

  it("FR-001, FR-003, FR-011: it sits upright on still feet; a head that narrows to a small nose, whiskers past the body", () => {
    always(({ pose, line, pair, skull, nose, middle, axis }, t) => {
      const trunk = pose.box(TRUNK, t);
      expect(skull(t).top).toBeLessThan(trunk.top - 10);
      expect(Math.abs(trunk.x - axis)).toBeLessThan(3);
      for (const haunch of pair(".rs-ms-be ~ .rs-ms-f, .rs-ms-k > g > .rs-ms-f"))
        expect(pose.seen(haunch, "fill", t)).toBe(true);
      for (const still of [...pair(FEET), ...pose.all(TAIL)])
        expect(pose.matrix(still, t)).toEqual(pose.matrix(still, "rest"));
      const head = line(SKULL, t);
      const { top, bottom, width, height } = skull(t);
      const [snout, cheeks] = [bottom - 0.12 * height, top + 0.4 * height];
      expect(spread(across(head, snout))).toBeLessThan(spread(across(head, cheeks)) / 2);
      expect(nose(t)[1]).toBeGreaterThan(top + 0.8 * height);
      expect(pose.box(NOSE, t).width).toBeLessThan(width / 5);
      for (const eye of pair(EYES)) {
        expect(pose.box(eye, t).width).toBeLessThan(width / 5);
        expect(isInside(middle(eye, t), head, 4)).toBe(true);
      }
      // Bowed down, the snout lies on the belly.
      if (skull(t).top > skull("rest").top + 2) return;
      expect(strokeWidth(pose, WHISKERS, t)).toBeGreaterThan(0.5);
      const whiskers = pose.box(WHISKERS, t);
      const level = across(line(TRUNK, t), whiskers.y, 4);
      expect(whiskers.left).toBeLessThan(Math.min(...level) - 2);
      expect(whiskers.right).toBeGreaterThan(Math.max(...level) + 2);
    });
  });

  it("FR-002: two round ears stand on the corners of the head, more than half as wide as it, lighter inside", () => {
    const { pose, pair, line, skull, ear, axis } = scene("wash");
    for (const side of SIDES) {
      const box = ear(side, 0);
      expect(box.width).toBeGreaterThan(skull(0).width / 2);
      expect(box.width / box.height).toBeGreaterThan(0.8);
      expect(box.bottom).toBeLessThan(skull(0).y);
      expect((box.x - axis) * OUT[side]).toBeGreaterThan(skull(0).width / 3);
      const rim = line(pair(EARS)[side], 0);
      for (const p of line(pair(INNER)[side], 0)) expect(isInside(p, rim, 1.5)).toBe(true);
      expect(pose.seen(pair(INNER)[side], "fill", 0)).toBe(true);
    }
    expect(light("normal", INNER)).toBeGreaterThan(light("normal", EARS) + 150);
  });

  it("FR-004, FR-011: a bare tail as long as the body, thin and tapering, with rings, on the ground to one side", () => {
    const { pose, pair, line, skull } = scene("wash");
    const [tail, trunk] = [line(TAIL, 0), pose.box(TRUNK, 0)];
    expect(Math.abs(lengthOf(tail) / 2 / (trunk.bottom - skull(0).top) - 1)).toBeLessThan(0.15);
    const rings = line(RINGS, 0);
    for (const p of rings) expect(isInside(p, tail, 1.2)).toBe(true);
    const toEdge = (i: number) => distanceTo(tail, rings.at(i) as Point);
    expect(2 * toEdge(2)).toBeLessThan(6);
    expect(toEdge(2)).toBeGreaterThan(1.4 * toEdge(-1));
    expect(strokeWidth(pose, RINGS, 0)).toBeGreaterThan(2);
    const dashes = (pose.value(RINGS, "stroke-dasharray", 0) ?? "").split(" ").map(Number);
    expect(lengthOf(rings) / dashes.reduce((a, b) => a + b)).toBeGreaterThan(12);
    expect(Math.abs(boxOf(tail).bottom - pose.box(pair(FEET)[RIGHT], 0).bottom)).toBeLessThan(3);
    expect(boxOf(tail).top).toBeGreaterThan(trunk.bottom - trunk.height / 3);
    expect(boxOf(tail).right).toBeGreaterThan(trunk.right + 25);
    expect(light("normal", RINGS)).toBeLessThan(light("normal", TAIL) - 100);
    // In the wild coat it is darker and grayer than the pink paws.
    const pink = paint("normal", PAWS, FEET, NOSE);
    expect(light("normal", TAIL)).toBeLessThan(channelSum(pink) - 150);
    expect(chroma(paint("normal", TAIL))).toBeLessThan(chroma(pink) - 20);
  });

  it("FR-005: four digits on each forepaw, parted from each other and joined to the arm, five toes on each foot", () => {
    const { pose, pair, line } = scene("wash");
    for (const [part, count] of Object.entries({ [PAWS]: 4, [FEET]: 5 }))
      for (const limb of pair(part)) {
        const tips = pose.strokes(limb, 0).map((digit) => digit.at(-1) as Point);
        expect(tips).toHaveLength(count);
        const wide = strokeWidth(pose, limb, 0);
        for (const tip of tips)
          expect(tips.filter((other) => distance(tip, other) < wide)).toHaveLength(1);
      }
    for (const side of SIDES) {
      const [paw, gap, arm] = [pair(PAWS)[side], pair(GAPS)[side], line(pair(FORE)[side], 0)];
      const room = strokeWidth(pose, gap, 0);
      expect(room).toBeGreaterThan(strokeWidth(pose, paw, 0) + 1.5);
      expect(isOver(paw, gap)).toBe(true);
      // It lies below every digit and reaches the arm: no hole at the wrist.
      expect(pose.strokes(gap, 0).slice(0, 4)).toEqual(pose.strokes(paw, 0));
      for (const [root] of pose.strokes(paw, 0))
        expect(distanceTo(dense(arm), root as Point)).toBeLessThan(room / 2);
    }
  });

  it("FR-006: first both paws circle at the nose three times, one farther than the other in turn", () => {
    const { paw, nose } = scene("wash");
    const times = range(0, 1.5, 0.025);
    for (const side of SIDES) {
      const rises = (t: number) => paw(side, t + 0.01)[1] < paw(side, t)[1];
      expect(runs(times, rises).filter((run) => run.is)).toHaveLength(3);
      // Up on the outer side and down over the nose, as in the large strokes.
      const x = (up: boolean) =>
        boxOf(times.filter((t) => rises(t) === up).map((t) => paw(side, t))).x;
      expect((x(true) - x(false)) * OUT[side]).toBeGreaterThan(1);
      for (const t of times) near(paw(side, t), nose(t), 13);
    }
    const reach = (side: Side, from: number) =>
      spread(range(from, from + 0.5, 0.025).map((t) => paw(side, t)[1]));
    for (const [i, side] of [RIGHT, LEFT, RIGHT].entries())
      expect(reach(side, i / 2)).toBeGreaterThan(1.3 * reach(side ? RIGHT : LEFT, i / 2));
  });

  it("FR-006, FR-009: one paw, then the other, strokes up to its eye; an eye closes for each stroke over it", () => {
    const { pose, pair, paw, eye, nose, middle, ...s } = scene("wash");
    for (const side of SIDES) {
      const shut = (t: Time) => pose.opacity(pair(EYES)[side], t) === 0;
      const closed = s.while(shut);
      expect(closed).toHaveLength(3);
      closed.forEach(({ from, to }, i) => {
        const [begin, end] = i ? large(i - 1) : [1.5 + side / 2, 2 + side / 2];
        const over = minBy(range(begin, end, 0.02), (t) => distance(paw(side, t), eye(side, t)));
        near(paw(side, over), eye(side, over), 5);
        expect(begin < from && from < over && over < to && to < end, `stroke ${i}`).toBe(true);
        for (const t of [begin, end]) near(paw(side, t), nose(t), 10);
        // The other paw stays at the nose.
        if (i === 0)
          for (const t of range(begin, end, 0.025)) near(paw(side ? RIGHT : LEFT, t), nose(t), 13);
      });
      expect(shut("rest")).toBe(side === RIGHT);
      for (const t of ["rest" as const, ...moments(5)]) {
        expect(pose.opacity(pair(LIDS)[side], t)).toBe(shut(t) ? 1 : 0);
        near(middle(pair(LIDS)[side], t), eye(side, t), 3);
      }
      expect(strokeWidth(pose, pair(LIDS)[side], 3)).toBeGreaterThan(0.8);
    }
  });

  it("FR-006, FR-007: then both, mirrored, go up beside the head and over the ears, which fold as it bows, twice", () => {
    const { pose, pair, line, paw, eye, ear, skull, axis, ...s } = scene("wash");
    for (const t of range(2.5, 4.1, 0.02))
      near(paw(LEFT, t), [2 * axis - paw(RIGHT, t)[0], paw(RIGHT, t)[1]], 1);
    for (const side of SIDES) {
      const share = (t: number) => ear(side, t).height / ear(side, 0).height;
      const folded = s.while((t) => share(t) < 0.85);
      expect(folded).toHaveLength(2);
      expect(isOver(pair(PAWS)[side], pose.all(SKULL)[0] as Element)).toBe(true);
      folded.forEach(({ from, to }, i) => {
        const [begin, end] = large(i);
        const times = range(begin, end, 0.02);
        // Beside the head on the way up, on the folded ear at the top.
        const beside = times.find((t) => paw(side, t)[1] < eye(side, t)[1]) as number;
        const top = minBy(times, (t) => paw(side, t)[1]);
        const out = (paw(side, beside)[0] - skull(beside).x) * OUT[side];
        expect(out).toBeGreaterThan(skull(beside).width / 2 - 2);
        expect(begin < from && beside < top && from < top && top < to).toBe(true);
        expect(isInside(paw(side, top), line(pair(EARS)[side], top))).toBe(true);
        expect(Math.abs(Math.min(...times.map(share)) - 0.5)).toBeLessThan(0.1);
        expect(Math.max(...range(to, end, 0.02).map(share))).toBeGreaterThan(1.03);
        expect(skull(top).bottom - skull(begin).bottom).toBeGreaterThan(8);
      });
    }
  });

  it("FR-006: at last it lifts both paws to the mouth and licks them, three times", () => {
    const { pose, paw, middle, skull, ...s } = scene("wash");
    const licks = s.while((t) => pose.box(TONGUE, t).height > 1);
    expect(licks).toHaveLength(3);
    const below = (side: Side, t: number) => paw(side, t)[1] - skull(t).bottom;
    for (const { from, to } of licks) {
      const t = (from + to) / 2;
      expect(from).toBeGreaterThan(4.1);
      expect(pose.seen(TONGUE, "fill", t)).toBe(true);
      expect(Math.abs(pose.box(TONGUE, t).top - skull(t).bottom)).toBeLessThan(2);
      for (const side of SIDES) {
        near(paw(side, t), middle(TONGUE, t), 6);
        const lowered = range(to, to + 0.1, 0.02).map((later) => below(side, later));
        expect(Math.max(...lowered)).toBeGreaterThan(below(side, t) + 1.5);
      }
    }
    expect(isOver(pose.all(TONGUE)[0] as Element, pose.all(PAWS)[1] as Element)).toBe(true);
  });

  it("FR-007, FR-008: the ears stay rooted in the head, the arms joined at the elbows, the paws at the head", () => {
    always(({ pose, pair, line, paw, elbow, nose, axis }, t, behavior) => {
      const [trunk, head] = [line(TRUNK, t), line(SKULL, t)];
      for (const side of SIDES) {
        const root = maxBy(line(pair(EARS)[side], t), ([, y]) => y);
        expect(isInside(root, head)).toBe(true);
        // The elbow is the middle of the round ends of both.
        const [upper, fore] = [line(pair(UPPER)[side], t), line(pair(FORE)[side], t)];
        for (const part of [upper, fore])
          expect(isInside(elbow(side, t), part, 2.6), `elbow at ${t}`).toBe(true);
        expect(upper.filter((p) => isInside(p, trunk)).length).toBeGreaterThan(3);
        expect((elbow(side, t)[0] - axis) * OUT[side]).toBeGreaterThan(14);
        const [x, y] = paw(side, t);
        if (y < nose(t)[1] - 5) expect((elbow(side, t)[0] - x) * OUT[side]).toBeGreaterThan(0);
        const size = pose.box(pair(PAWS)[side], t);
        if (behavior === "wash" && !isInside([x, y], head))
          expect(distanceTo(head, [x, y])).toBeLessThan(Math.max(size.width, size.height));
      }
    });
  });

  it("FR-010: it crouches, stands up tall and slim, points its quivering snout to both sides, and sits down", () => {
    const { pose, pair, paw, line, nose, ear, axis, ...s } = scene("sniff");
    const sat = pose.box(TRUNK, 0);
    const tall = (t: Time) => pose.box(TRUNK, t).height / sat.height;
    const [{ from, to } = { from: 0, to: 0 }, ...again] = s.while((t) => tall(t) > 1.2);
    expect(again).toHaveLength(0);
    expect(to - from).toBeGreaterThan(1.8);
    expect(Math.min(...range(0, from, 0.05).map(tall))).toBeLessThan(0.9);
    expect(tall(3.9)).toBeCloseTo(1, 1);
    // The snout is raised toward the ears.
    const face = (t: Time) => nose(t)[1] - (ear(RIGHT, t).y + ear(LEFT, t).y) / 2;
    for (const t of ["rest" as const, ...range(from + 0.1, to, 0.1)]) {
      expect(pose.box(TRUNK, t).width).toBeLessThan(0.92 * sat.width);
      expect(face(t)).toBeLessThan(0.9 * face(0));
      for (const side of SIDES) {
        const shank = pair(`${FEET} + path`)[side];
        const [leg, trunk] = [pose.box(shank, t), pose.box(TRUNK, t)];
        expect(pose.seen(shank, "fill", t)).toBe(true);
        expect(leg.bottom).toBeGreaterThan(trunk.bottom + 1);
        expect(leg.top).toBeLessThan(trunk.bottom - 4);
        expect(leg.bottom).toBeGreaterThan(pose.box(pair(FEET)[side], t).top);
        expect(isInside(paw(side, t), line(TRUNK, t))).toBe(true);
        expect(paw(side, t)[1]).toBeLessThan(trunk.top + 0.55 * trunk.height);
      }
    }
    /** How far the snout is to one side, on the page; 0 unless the crown is less far. */
    const turn = (t: Time) => {
      const [snout, crown] = [nose(t)[0] - axis, minBy(line(SKULL, t), ([, y]) => y)[0] - axis];
      return Math.abs(snout) > Math.max(4, Math.abs(crown)) ? Math.sign(snout) : 0;
    };
    const sides = runs(moments(4), turn);
    expect(sides.map((run) => run.is)).toEqual([0, 1, 0, -1, 0]);
    expect(turn("rest")).toBe(1);
    for (const run of sides.filter(({ is }) => is)) expect(run.to - run.from).toBeGreaterThan(0.3);
    for (const [part, i] of [[WHISKERS, 3] as const, [NOSE, 5] as const]) {
      const quiver = (one: Pose) => spread(range(0, 0.4, 0.05).map((t) => one.own(part, t)[i]));
      expect(quiver(pose)).toBeGreaterThan(0.5);
      expect(quiver(scene("wash").pose)).toBe(0);
    }
  });

  it("FR-006, FR-010: at rest it strokes its eye with one paw, or stands with the head turned", () => {
    for (const [s, time] of [[scene("wash"), 1.82] as const, [scene("sniff"), 1.6] as const])
      for (const part of [SKULL, TRUNK, ...s.pair(FORE), ...s.pair(UPPER), ...s.pair(EARS)])
        near(s.middle(part, "rest"), s.middle(part, time), 1.2);
  });

  it("FR-012: brown, white with red eyes and pink ears, black, white with black eyes; all hold on both pages", () => {
    const [r, g, b] = channels(paint("normal", TRUNK, SKULL));
    expect(r > g && g > b).toBe(true);
    expect(chroma(paint("normal", TRUNK))).toBeLessThan(80);
    expect(light("normal", NOSE)).toBeGreaterThan(light("normal", TRUNK));
    expect(light("normal", BELLY)).toBeGreaterThan(light("normal", TRUNK) + 200);
    for (const part of [EARS, INNER, NOSE]) {
      const [red, green, blue] = channels(paint("albino", part));
      expect(red - Math.max(green, blue), part).toBeGreaterThan(30);
    }
    expect(paint("albino", TAIL, NOSE)).toBe(paint("albino", PAWS));
    const [red, green, blue] = channels(paint("albino", EYES));
    expect(red).toBeGreaterThan(2 * Math.max(green, blue));
    for (const morph of MORPHS)
      for (const page of ["#ffffff", "#0d1117"]) {
        const [edge, least] = WHITE.includes(morph) ? [`${TRUNK} ~ .rs-ms-ol`, 2.5] : [TRUNK, 1.9];
        expect(contrast(paint(morph, edge), page), `${morph} on ${page}`).toBeGreaterThan(least);
        expect(contrast(paint(morph, TAIL), page), `tail on ${page}`).toBeGreaterThan(1.6);
      }
    for (const white of WHITE)
      for (const part of [TRUNK, SKULL, FORE, BELLY])
        expect(light(white, part)).toBeGreaterThan(700);
    expect(light("black", TRUNK, SKULL)).toBeLessThan(260);
    expect(chroma(paint("black", TRUNK))).toBeLessThan(15);
    expect(light("black", BELLY)).toBeLessThan(320);
    for (const morph of ["normal", "black", "panda"] as const)
      expect(light(morph, EYES)).toBeLessThan(120);
  });

  it("FR-012: only the panda has patches: at the root of each black ear and on one flank", () => {
    expect(light("panda", PATCHES, EARS)).toBeLessThan(220);
    for (const plain of ["normal", "albino", "black"] as const)
      expect(paint(plain, PATCHES)).toBe(paint(plain, TRUNK));
    const { pose, line, ear } = scene("wash", "panda");
    const patches = pose.all(PATCHES).map((part) => line(part, 0));
    expect(patches).toHaveLength(3);
    expect(boxOf(patches[0] ?? []).left).toBeGreaterThan(pose.box(BELLY, 0).right);
    expect(boxOf(patches[0] ?? []).height).toBeGreaterThan(10);
    for (const [i, patch] of patches.entries()) {
      const place = i ? SKULL : TRUNK;
      // Up to the outline, whose rim is drawn over it.
      expect(overhang(patch, line(place, 0))).toBeLessThan(0.75);
      const rim = pose.all(`${place} ~ .rs-ms-ol`)[0] as Element;
      expect(isOver(rim, pose.all(PATCHES)[i] as Element)).toBe(true);
      if (i === 0) continue;
      const { x, bottom } = ear((i - 1) as Side, 0);
      expect(Math.abs(boxOf(patch).x - x)).toBeLessThan(12);
      expect(boxOf(patch).top).toBeLessThan(bottom);
    }
  });

  it("FR-013: in mono paper lines part arms, digits, haunches and jaw, ink ones outline the white animals", () => {
    for (const morph of MORPHS) {
      const pose = poseOf(setup({ ...MONO, morph }).frame);
      const { color: ink, secondaryColor: paper } = MONO;
      const line = WHITE.includes(morph) ? ink : paper;
      for (const [lines, count, width, color] of [
        [".rs-ms-hm", 5, 1.8, line],
        [".rs-ms-k .rs-ms-ln", 2, 1, line],
        [EYES, 2, 0.9, line],
        [GAPS, 2, 4, paper],
        [PAWS, 2, 2, ink],
        [".rs-ms-ol", 4, 1.2, ink],
        [EARS, 2, 1.2, ink],
      ] as const) {
        expect(pose.all(lines), lines).toHaveLength(count);
        for (const one of pose.all(lines)) {
          expect(pose.value(one, "stroke", 0), `${lines} of ${morph}`).toBe(color);
          expect(strokeWidth(pose, one, 0), lines).toBeGreaterThan(width);
        }
      }
    }
  });
});
