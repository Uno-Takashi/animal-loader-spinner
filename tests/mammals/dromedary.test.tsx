import { describe, expect, it } from "vitest";
import { DROMEDARY_INFO, type DromedaryMorph, DromedarySpinner } from "../../src/mammals/dromedary";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Box,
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
  turnOf,
} from "../pose";

const setup = spinnerSetup(DromedarySpinner);
const walk = poseOf(setup({ behavior: "walk" }).frame);
const sit = poseOf(setup({ behavior: "sit" }).frame);
const STRIDE = 2;

const [TRUNK, HUMP] = [".rs-dc-k > .rs-dc-f", ".rs-dc-hu > .rs-dc-f"] as const;
const [CROWN, TUFT] = [".rs-dc-hu > .rs-dc-ha", ".rs-dc-t > .rs-dc-ha"] as const;
const [LOW_NECK, NAPE] = [".rs-dc-n1 > .rs-dc-f", ".rs-dc-n2 > .rs-dc-f"] as const;
const [EAR, HEAD] = [".rs-dc-d > .rs-dc-f:first-child", ".rs-dc-d > .rs-dc-f + .rs-dc-f"] as const;
const [EYE, UPPER_LID, SHUT] = [".rs-dc-ey", ".rs-dc-d > .rs-dc-ha", ".rs-dc-ld"] as const;
const FACE = ".rs-dc-d > .rs-dc-ln";
/** The legs of both sides, and the rim behind the near ones. */
const [NEAR, FAR, RIM] = [".rs-dc-near", ".rs-dc-far", ".rs-dc-hem"] as const;

const LEGS = ["near hind", "far hind", "near fore", "far fore"].map((name) => {
  const [side, hind] = [name.startsWith("near") ? NEAR : FAR, name.endsWith("hind")];
  const [upper, lower] = hind ? [".rs-dc-h", ".rs-dc-s"] : [".rs-dc-u", ".rs-dc-e"];
  const top = `${side} ${upper} > .rs-dc-f`;
  const shank = `${side} ${lower} > .rs-dc-f`;
  const cannon = `${side} ${lower} .rs-dc-l`;
  const pad = `${side} ${lower} g g > .rs-dc-f`;
  /** Stifle, hock and fetlock, or elbow, knee and fetlock: the round end of a piece, and both ends of the cannon. */
  const joints = (p: Pose, t: Time) => {
    const round = boxOf(outline(p, shank, t).filter((_, i) => i === 0 || i === 16));
    const [knee, ankle] = outline(p, cannon, t) as [Point, Point];
    return { joint: [round.x, round.y] as Point, knee, ankle };
  };
  /** How far the knee is bent, or the hock, in degrees; less than 0 when it is bent the wrong way. */
  const bend = (p: Pose, t: Time) => {
    const { joint, knee, ankle } = joints(p, t);
    const turned = slopeOf(knee, ankle) - slopeOf(joint, knee);
    return (((hind ? -turned : turned) + 450) % 360) - 90;
  };
  const turn = (p: Pose, t: Time) => turnOf(p.matrix(pad, t));
  const sole = (p: Pose, t: Time): Point => [p.box(pad, t).x, p.box(pad, t).bottom];
  /** The edge of the thigh or of the upper arm. */
  const mark = `${side} ${upper} > .rs-dc-ln`;
  return { name, side, hind, top, shank, cannon, pad, mark, joints, bend, turn, sole };
});
type Leg = (typeof LEGS)[number];
const [NEAR_HIND, FAR_HIND, NEAR_FORE, FAR_FORE] = LEGS as [Leg, Leg, Leg, Leg];
const el = (p: Pose, part: string) => p.all(part)[0] as Element;

const ground = dashesOf(walk, ".rs-dc-gr");
const line = walk.painted(".rs-dc-gr", 0)?.top as number;
/** Whether the pad is on the ground; that of a far leg stands a little higher. */
const down = (p: Pose, leg: Leg, t: Time) =>
  leg.sole(p, t)[1] > line - (leg.side === FAR ? 1.6 : 0.8);
/** From when to when a leg carries the walking animal, in seconds. The end may lie in the next stride. */
const stance = (leg: Leg) => {
  const all = runs(range(0, 2 * STRIDE, 0.01), (t) => down(walk, leg, t));
  const [first, ...more] = all.filter(({ is, from }) => is && from > 0);
  expect(more.length, `${leg.name} lands once in a stride`).toBeLessThanOrEqual(1);
  return first as { from: number; to: number };
};
/** The part of that time in which the whole weight is on the sole: until the heel leaves the ground. */
const flat = (leg: Leg) => {
  const from = stance(leg).from + 0.05;
  const [sole] = runs(range(from, from + STRIDE, 0.01), (t) => Math.abs(leg.turn(walk, t)) < 8);
  expect(sole?.is, `${leg.name} lands on its sole`).toBe(true);
  return sole as { from: number; to: number };
};
/** How long after one landing another one follows, as a share of the stride. */
const after = (one: Leg, other: Leg) =>
  ((stance(other).from - stance(one).from + STRIDE) % STRIDE) / STRIDE;

/** The height of the upper or the lower edge of some shapes at a place. */
const edge = (lines: Point[][], x: number, side: "top" | "bottom") => {
  const ys = lines.flatMap((points) =>
    points.flatMap(([bx, by], i) => {
      const [ax, ay] = points.at(i - 1) as Point;
      return ax > x === bx > x ? [] : [ay + ((x - ax) / (bx - ax)) * (by - ay)];
    }),
  );
  return side === "top" ? Math.min(...ys) : Math.max(...ys);
};
/** Whether a color is one of sand, earth and fur. */
const isWarm = (color: string) => {
  const [r, g, b] = channels(color);
  return r > g && g > b;
};
const pitch = (t: Time) => turnOf(sit.matrix(TRUNK, t));
const muzzle = (p: Pose, t: Time) => p.box(HEAD, t).right;
/** From when until 3 s a forefoot stands on its sole while the animal gets up. */
const standing = (leg: Leg) => {
  const onSole = (t: number) => down(sit, leg, t) && Math.abs(leg.turn(sit, t)) < 20;
  const found = runs(range(1, 3, 0.02), onSole);
  expect(
    found.map(({ is }) => is),
    `${leg.name} is set down once`,
  ).toEqual([false, true]);
  const from = found[1]?.from as number;
  const places = range(from, 3, 0.02).map((t) => leg.sole(sit, t)[0]);
  expect(spread(places), `${leg.name} stays there`).toBeLessThan(2);
  return from;
};
/** How much the velocity of a point changes at a time, in units per second. */
const jolt = (at: (t: number) => Point, t: number) => {
  const [a, b, c] = [-0.02, 0, 0.02].map((off) => at((t + off + 6) % 6)) as [Point, Point, Point];
  return distance([2 * b[0] - a[0], 2 * b[1] - a[1]], c) / 0.02;
};

describe("Dromedary camel", () => {
  describeSpinnerContract(DromedarySpinner, DROMEDARY_INFO, {
    spec: "112-dromedary",
    scientificName: "Camelus dromedarius",
    behaviors: { walk: 4, sit: 6 },
    morphs: ["light-brown", "dark-brown", "white", "black"],
    primary: "body",
    secondary: "hair",
    paper: ["line", "eye", "hem"],
    leavesFrame: ".rs-dc-gr", // the ground runs on
  });

  it("FR-001: it faces right on a ground of sand that passes to the left", () => {
    expect(walk.box(HEAD, "rest").left).toBeGreaterThan(walk.box(TUFT, "rest").right + 50);
    expect(ground.at(0.1)).toBeLessThan(ground.at(0) - 1);
    expect(isWarm(painter(setup().frame)(".rs-dc-gr"))).toBe(true);
    for (const p of [walk, sit]) expect(strokeWidth(p, ".rs-dc-gr", "rest")).toBeGreaterThan(1);
  });

  it("FR-002, FR-003: the back rises to one hump, falls to the dip of the neck and rises to the head", () => {
    const walking = moments(STRIDE, 0.2).map((t) => [walk, t] as const);
    for (const [p, t] of [...walking, [sit, 3], [sit, 0]] as const) {
      const lines = [TRUNK, HUMP, LOW_NECK, NAPE].map((part) => outline(p, part, t));
      const trunk = p.box(TRUNK, t);
      const xs = range(trunk.left + 2, p.box(EAR, t).left - 1, 0.5);
      const back = xs.map((x): Point => [x, edge(lines, x, "top")]);
      const top = minBy(back, ([, y]) => y);
      const front = back.filter(([x]) => x > top[0]);
      const dip = maxBy(front, ([, y]) => y);
      // Up to the hump, down to the dip, up again: no second hump, and no neck that goes straight up
      const turns = back.slice(1).map(([x, y], i) => {
        const step = y - (back[i] as Point)[1];
        return (x <= top[0] || x > dip[0] ? -step : step) > -0.12;
      });
      expect(turns, `one hump and one dip at ${t}`).not.toContain(false);
      expect(Math.abs(top[0] - trunk.x), "in the middle").toBeLessThan(0.15 * trunk.width);
      expect(top[1], "the highest point of the back").toBeLessThan(trunk.top - 8);
      expect(dip[0], "in front of the trunk").toBeGreaterThan(trunk.right);
      expect(dip[1] - trunk.top, "below the withers").toBeGreaterThan(8);
      expect(dip[1] - p.box(HEAD, t).top, "the head is carried high").toBeGreaterThan(15);
    }
    const [hump, crown] = [walk.box(HUMP, 0), walk.box(CROWN, 0)];
    expect(crown.top, "longer hair on the crown").toBeCloseTo(hump.top, 1);
    expect(crown.height, "and there only").toBeLessThan(hump.height / 2);
    const throat = edge([outline(walk, LOW_NECK, 0)], walk.box(TRUNK, 0).right + 2, "bottom");
    expect(throat, "the neck leaves low").toBeGreaterThan(walk.box(TRUNK, 0).y + 3);
    const back = [TRUNK, HUMP, LOW_NECK].map((part) => outline(sit, part, 3));
    const withers = line - edge(back, sit.point(NEAR_FORE.top, [53, 33.5], 3)[0], "top");
    expect(withers / (line - sit.box(HUMP, 3).top), "high withers").toBeGreaterThan(0.82);
  });

  it("FR-003: a small head with a lid over the top of the eye, a nostril slit, an ear at the back and a hanging lip", () => {
    for (const p of [walk, sit]) {
      const [head, trunk, eye, lid, ear] = [HEAD, TRUNK, EYE, UPPER_LID, EAR].map((part) =>
        p.box(part, "rest"),
      ) as [Box, Box, Box, Box, Box];
      expect(head.width).toBeLessThan(trunk.width / 2);
      expect(isOver(el(p, UPPER_LID), el(p, EYE))).toBe(true);
      expect(lid.top).toBeLessThan(eye.top);
      expect(lid.bottom, "over the upper part only").toBeGreaterThan(eye.top + 1.5);
      expect(lid.bottom).toBeLessThan(eye.bottom - 1.5);
      expect(lid.left).toBeLessThan(eye.left + 0.1);
      expect(lid.right).toBeGreaterThan(eye.right - 0.1);
      expect(ear.x).toBeLessThan(head.left + 0.25 * head.width);
      expect(ear.height).toBeLessThan(head.height / 2);
      const slits = p.strokes(FACE, "rest");
      const [mouth, nostril] = slits.map(boxOf) as [Box, Box];
      expect(boxOf(slits.flat()).left, "on the muzzle").toBeGreaterThan(eye.right);
      expect(nostril.bottom).toBeLessThan(mouth.top);
      expect(strokeWidth(p, FACE, "rest")).toBeGreaterThan(0.6);
      const inside = slits.flat().map((point) => isInside(point, outline(p, HEAD, "rest"), 0.2));
      expect(inside, "do not cut the lips").not.toContain(false);
      const chin = (x: number) => edge([outline(p, HEAD, "rest")], x, "bottom");
      const lip = Math.max(...range(head.right - 6, head.right - 3, 0.5).map(chin));
      expect(lip - mouth.y, "hangs below the mouth").toBeGreaterThan(3);
      expect(lip - chin(eye.right + 3.5), "and below the chin").toBeGreaterThan(0.3);
    }
  });

  it("FR-004: half of its height is leg, the belly is tucked up, and the feet are flat pads", () => {
    const height = line - sit.box(HUMP, 3).top;
    const [elbowX, elbow] = NEAR_FORE.joints(sit, 3).joint;
    expect(Math.abs((line - elbow) / height - 0.5)).toBeLessThan(0.05);
    const trunk = [outline(sit, TRUNK, 3)];
    const chest = edge(trunk, elbowX, "bottom");
    const flank = edge(trunk, boxOf(outline(sit, NEAR_HIND.top, 3)).right + 1, "bottom");
    expect(chest - flank).toBeGreaterThan(3);
    for (const leg of LEGS) {
      const pad = sit.box(leg.pad, 3);
      expect(pad.width, leg.name).toBeGreaterThan(1.15 * pad.height);
      expect(pad.width).toBeGreaterThan(2 * strokeWidth(sit, leg.cannon, 3));
      expect(pad.width / height, "no slipper").toBeLessThan(0.125);
    }
  });

  it("FR-005, FR-013: the forefoot of a side lands just after its hind foot, and the sides take turns", () => {
    for (const later of [after(NEAR_HIND, NEAR_FORE), after(FAR_HIND, FAR_FORE)]) {
      expect(later).toBeGreaterThan(0.05);
      expect(later).toBeLessThan(0.2);
    }
    expect(after(NEAR_HIND, FAR_HIND)).toBeCloseTo(0.5, 1);
    expect(after(NEAR_FORE, FAR_FORE)).toBeCloseTo(0.5, 1);
    for (const leg of LEGS) {
      const share = (stance(leg).to - stance(leg).from) / STRIDE;
      expect(share, `${leg.name} carries`).toBeGreaterThan(0.5);
      expect(share, `${leg.name} swings`).toBeLessThan(0.75);
    }
  });

  it("FR-005: both legs of a side are in front of those of the other side, then behind them", () => {
    const x = (leg: Leg, t: Time) => leg.sole(walk, t)[0];
    const lead = (t: Time) => [x(NEAR_HIND, t) - x(FAR_HIND, t), x(NEAR_FORE, t) - x(FAR_FORE, t)];
    for (const t of ["rest", 0, 0.1, 1.9] as const)
      for (const by of lead(t)) expect(by, `near side at ${t}`).toBeGreaterThan(14);
    for (const t of [0.9, 1, 1.1])
      for (const by of lead(t)) expect(by, `far side at ${t}`).toBeLessThan(-14);
  });

  it("FR-006: a foot that carries weight moves with the ground, without a twitch, under a straight foreleg", () => {
    for (const leg of LEGS) {
      const sole = (t: number) => leg.sole(walk, t);
      const { from, to } = flat(leg);
      expect(to - from, leg.name).toBeGreaterThan(0.7);
      expectPlanted(sole, ground.at, { from, to, slack: 1.2, repeat: ground.repeat });
      const passed = ground.at(0.02) - ground.at(0);
      for (const t of range(from, to - 0.02, 0.02)) {
        const step = sole(t + 0.02)[0] - sole(t)[0];
        expect(Math.abs(step - passed), `${leg.name} at ${t}`).toBeLessThan(0.45);
      }
      if (leg.hind) continue;
      expect(leg.bend(walk, from), `${leg.name} lands`).toBeLessThan(20);
      for (const t of range(from + 0.15, to - 0.05, 0.02))
        expect(leg.bend(walk, t), `${leg.name} at ${t}`).toBeLessThan(10);
      expect(Math.max(...moments(STRIDE).map((t) => leg.bend(walk, t)))).toBeGreaterThan(50);
    }
  });

  it('FR-006: in "sit" the hind feet, the knees it kneels on and the ground stay where they are', () => {
    for (const leg of [NEAR_HIND, FAR_HIND]) {
      const feet = moments(6).map((t) => leg.sole(sit, t));
      for (const axis of [0, 1] as const)
        expect(spread(feet.map((foot) => foot[axis])), leg.name).toBeLessThan(2.3);
    }
    for (const leg of [NEAR_FORE, FAR_FORE]) {
      const knees = range(0, leg === FAR_FORE ? 2.1 : 1.7, 0.05).flatMap((t) =>
        [t, (6 - t) % 6].map((at) => leg.joints(sit, at).knee),
      );
      expect(spread(knees.map(([x]) => x)), leg.name).toBeLessThan(2);
      expect(Math.min(...knees.map(([, y]) => y)), leg.name).toBeGreaterThan(line - 5);
    }
    expect(sit.motion(".rs-dc-gr")).toBeUndefined();
  });

  it("FR-007: knees point forward, hocks backward, and no joint comes apart", () => {
    for (const p of [walk, sit])
      for (const t of ["rest" as const, ...moments(p === walk ? STRIDE : 6)])
        for (const leg of LEGS) {
          const { joint, knee, ankle } = leg.joints(p, t);
          const at = `${leg.name} at ${t}`;
          expect(leg.bend(p, t), at).toBeGreaterThan(-4);
          expect(leg.bend(p, t), at).toBeLessThan(184);
          const ends = { [leg.top]: joint, [leg.shank]: knee, [leg.pad]: ankle };
          for (const [piece, end] of Object.entries(ends))
            expect(isInside(end, outline(p, piece, t)), `${piece} at ${t}`).toBe(true);
          const upper = outline(p, leg.top, t);
          const trunk = [TRUNK, LOW_NECK].map((part) => outline(p, part, t));
          const rooted = upper.filter((point) => trunk.some((part) => isInside(point, part)));
          expect(rooted.length / upper.length, `${at}, in the trunk`).toBeGreaterThan(0.2);
          expect(leg.sole(p, t)[1], `${at}, not in the ground`).toBeLessThan(line + 0.6);
        }
  });

  it("FR-008: the trunk rocks once in a stride, and the hump sways on it", () => {
    const turns = moments(STRIDE).map((t) => turnOf(walk.matrix(TRUNK, t)));
    expect(spread(turns)).toBeGreaterThan(2);
    const ways = runs(range(1, turns.length - 1, 1), (i) => turns[i]! > turns[i - 1]!);
    expect(ways.length, "one way and back").toBeLessThanOrEqual(3);
    const tips = moments(STRIDE).map((t) => {
      const top = minBy(outline(walk, HUMP, t), ([, y]) => y)[0];
      return top - walk.point(TRUNK, [33, 28], t)[0];
    });
    expect(spread(tips)).toBeGreaterThan(1.5);
  });

  it("FR-008: the head goes forward once with each side, just after the forefoot has landed", () => {
    const reach = (t: number) => muzzle(walk, t) - walk.box(TRUNK, t).right;
    expect(spread(moments(STRIDE, 0.02).map(reach))).toBeGreaterThan(3);
    for (const leg of [NEAR_FORE, FAR_FORE]) {
      const { from } = stance(leg);
      const peak = maxBy(range(from - 0.5, from + 0.48, 0.02), (t) => reach((t + STRIDE) % STRIDE));
      expect(peak - from, leg.name).toBeGreaterThan(-0.05);
      expect(peak - from, leg.name).toBeLessThan(0.35);
    }
  });

  it("FR-008: the eye blinks once, and a line shows the closed lid", () => {
    const [, shut, ...more] = runs(moments(4, 0.02), (t) => walk.opacity(EYE, t) < 0.05);
    expect(more).toHaveLength(1);
    const t = shut?.from as number;
    expect(strokeWidth(walk, SHUT, t)).toBeGreaterThan(0.8);
    expect(walk.opacity(SHUT, t)).toBe(1);
  });

  it("FR-009: it lies on folded legs, comes up on its knees, and lifts the rump first", () => {
    const at = (leg: Leg, t: number) => leg.joints(sit, t);
    const hip = (t: number) => sit.box(NEAR_HIND.top, t).top;
    for (const t of ["rest", 0] as const) {
      expect(sit.box(TRUNK, t).bottom, "the breast is down").toBeGreaterThan(line - 4);
      for (const leg of LEGS) {
        const { joint, knee, ankle } = leg.joints(sit, t);
        expect(knee[1], `${leg.name}, knee or hock is down`).toBeGreaterThan(line - 4);
        expect(leg.hind ? ankle[1] : joint[1], leg.name).toBeGreaterThan(line - 6);
        const long = distance(joint, knee) + distance(knee, ankle);
        expect(distance(joint, ankle) / long, `${leg.name} is folded`).toBeLessThan(0.25);
      }
    }
    // On the knees: the elbows are lifted, the rump is not
    expect(at(NEAR_FORE, 0).joint[1] - at(NEAR_FORE, 1.1).joint[1]).toBeGreaterThan(10);
    expect(hip(0) - hip(1.1)).toBeLessThan(5);
    expect(pitch(1.1)).toBeLessThan(-12);
    // The rump up, still on the knees
    expect(hip(0) - hip(1.9)).toBeGreaterThan(20);
    expect(pitch(1.9)).toBeGreaterThan(18);
  });

  it("FR-009: it sets down one forefoot, rises on it while the other knee kneels, and stands", () => {
    const [first, second] = [standing(NEAR_FORE), standing(FAR_FORE)];
    expect(second - first).toBeGreaterThan(0.3);
    expect(second - first).toBeLessThan(0.8);
    for (const t of [first, 6 - first]) {
      expect(FAR_FORE.joints(sit, t).knee[1], "kneels").toBeGreaterThan(line - 5);
      expect(NEAR_FORE.joints(sit, t).knee[1], "is up").toBeLessThan(line - 12);
      expect(down(sit, NEAR_FORE, t)).toBe(true);
    }
    // Standing on all four, level and stretched
    expect(Math.abs(pitch(3))).toBeLessThan(1);
    for (const leg of LEGS) {
      expect(down(sit, leg, 3), leg.name).toBe(true);
      expect(leg.bend(sit, 3), leg.name).toBeLessThan(leg.hind ? 40 : 15);
    }
  });

  it("FR-009: the way down is the reverse, and the body starts and stops softly", () => {
    for (const t of range(0.2, 2.8, 0.2))
      for (const part of [TRUNK, TUFT, ...LEGS.map((leg) => leg.pad)])
        for (const [i, v] of sit.matrix(part, 6 - t).entries())
          expect(v, `${part} at ${6 - t}`).toBeCloseTo(sit.matrix(part, t)[i] as number, 3);
    const hip = (t: number) => sit.point(NEAR_HIND.top, [21, 35.5], t);
    const hump = (t: number) => sit.point(HUMP, [33, 12.5], t);
    const nose = (t: number) => sit.point(HEAD, [95, 20], t);
    for (const at of [hip, hump, nose])
      for (const t of moments(6, 0.02)) expect(jolt(at, t), `at ${t}`).toBeLessThan(15);
  });

  it("FR-010: the head goes forward before it rises, and is low while the rump is up", () => {
    expect(muzzle(sit, 0.6) - muzzle(sit, 0)).toBeGreaterThan(5);
    expect(sit.box(HEAD, 0.6).top - sit.box(HEAD, 0).top).toBeGreaterThan(2);
    expect(sit.box(TRUNK, 0).top - sit.box(TRUNK, 0.6).top).toBeLessThan(1);
    const below = (t: number) => sit.box(HEAD, t).top - sit.box(HUMP, t).top;
    expect(below(1.2), "stretched forward on the knees").toBeGreaterThan(8);
    for (const t of [2, 4]) {
      expect(below(t), `below the hump at ${t}`).toBeGreaterThan(15);
      expect(sit.box(HEAD, t).bottom).toBeGreaterThan(FAR_FORE.joints(sit, t).joint[1]);
    }
    expect(below(4.9), "up again when the rump is down").toBeLessThan(0);
  });

  it("FR-011: a coat of sand, brown, cream or dark gray, with darker far legs, crown, lid and tail", () => {
    const coat = (morph: DromedaryMorph) => {
      const paint = painter(setup({ morph }).frame);
      const body = paint(TRUNK, HUMP, HEAD, EAR, ...[NEAR_HIND, NEAR_FORE].map(({ pad }) => pad));
      const far = paint(FAR_HIND.pad, FAR_FORE.pad, FAR_HIND.cannon, FAR_FORE.cannon);
      const hair = paint(CROWN, UPPER_LID, TUFT);
      expect([body, far, hair].map(isWarm), morph).toEqual([true, true, true]);
      for (const dark of [far, hair]) {
        expect(contrast(dark, body), morph).toBeGreaterThan(1.4);
        expect(channelSum(dark), morph).toBeLessThan(channelSum(body));
      }
      expect(contrast(hair, "#0d1117"), `${morph} on a dark page`).toBeGreaterThan(1.6);
      if (morph === "white") expect(chroma(hair), "a darker cream").toBeLessThan(60);
      return { sum: channelSum(body), chroma: chroma(body) };
    };
    const [light, dark] = [coat("light-brown"), coat("dark-brown")];
    const [white, black] = [coat("white"), coat("black")];
    expect(light.chroma).toBeGreaterThan(80);
    expect(dark.chroma).toBeGreaterThan(60);
    expect(light.sum - dark.sum).toBeGreaterThan(120);
    expect(white.sum).toBeGreaterThan(600);
    expect(black.sum).toBeLessThan(330);
    for (const pale of [white, black]) expect(pale.chroma).toBeLessThan(40);
  });

  it("FR-012: in mono a rim of paper parts the near legs from the far ones, and lines mark thigh and arm", () => {
    const p = poseOf(setup(MONO).frame);
    for (const paint of ["fill", "stroke"])
      expect(walk.value(el(walk, `${RIM} .rs-dc-f`), paint, 0), "in color").toBe("transparent");
    for (const leg of [NEAR_HIND, NEAR_FORE]) {
      expect(isOver(el(p, leg.mark), el(p, TRUNK))).toBe(true);
      expect(p.value(el(p, leg.mark), "stroke", 0)).toBe(MONO.secondaryColor);
      expect(strokeWidth(p, leg.mark, 0)).toBeGreaterThan(0.8);
      // The edge of the piece below it
      const piece = outline(p, leg.top, 0);
      const off = outline(p, leg.mark, 0).map((point) =>
        Math.min(...piece.map((other) => distance(point, other))),
      );
      expect(Math.max(...off.slice(-6)), `${leg.name}, along its edge`).toBeLessThan(2.5);
      const far = leg.hind ? FAR_HIND : FAR_FORE;
      for (const part of [leg.shank, leg.cannon, leg.pad]) {
        const [rim, near] = [el(p, part.replace(NEAR, RIM)), el(p, part)];
        expect(isOver(rim, el(p, far.pad)), "over the far leg").toBe(true);
        expect(isOver(near, rim), "behind the near leg").toBe(true);
        expect(p.value(rim, "stroke", 0)).toBe(MONO.secondaryColor);
        const wider = strokeWidth(p, rim, 0) - (part === leg.cannon ? strokeWidth(p, near, 0) : 0);
        expect(wider / 2, "seen on both sides").toBeGreaterThan(1);
        for (const t of [0, 0.4, 0.8, 1.4])
          expect(outline(p, rim, t), "goes with the leg").toEqual(outline(p, near, t));
      }
    }
  });
});
