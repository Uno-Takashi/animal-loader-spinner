import { describe, expect, it } from "vitest";
import { OCEAN_SUNFISH_INFO, OceanSunfishSpinner } from "../../src/fishes/ocean-sunfish";
import { describeSpinnerContract } from "../contract";
import {
  channels,
  channelSum,
  chroma,
  contrast,
  expectStrictlyDecreasing,
  spinnerSetup,
} from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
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
  strokesOf,
  strokeWidth,
} from "../pose";

const setup = spinnerSetup(OceanSunfishSpinner);
const swim = () => poseOf(setup({ behavior: "swim" }).frame);
const bask = () => poseOf(setup({ behavior: "bask" }).frame);
const both = () => [
  { id: "swim", pose: swim(), times: moments(3.2, 0.1) },
  { id: "bask", pose: bask(), times: moments(5, 0.1) },
];
/** Runs a check at rest and at every moment of both behaviors. */
function always(check: (pose: Pose, time: Time, name: string) => void) {
  for (const { id, pose, times } of both())
    for (const t of ["rest", ...times] as Time[]) check(pose, t, `${id} at ${t}`);
}

const [DORSAL, ANAL] = [".rs-sf-dorsal", ".rs-sf-anal"] as const;
const FINS = [DORSAL, ANAL] as const;
const [ROOT, MIDDLE, TIP] = [
  ".rs-sf-sway > .rs-sf-fin",
  ".rs-sf-mid > .rs-sf-fin",
  ".rs-sf-tip > .rs-sf-fin",
] as const;
const DISC = ".rs-sf-disc .rs-sf-body";
const MOUTH = ".rs-sf-snout .rs-sf-mouth";
/** The first element a selector finds. */
const one = (pose: Pose, selector: string) => pose.all(selector)[0] as Element;

/** The left and the right corner of a drawn piece of a fin, at its edge toward the body or at the other one. */
function corners(pose: Pose, fin: string, piece: string, time: Time, edge: "near" | "far") {
  const part = one(pose, `${fin} ${piece}`);
  const points = strokesOf(part)[0] as Point[];
  const level = (edge === "near" ? Math.max : Math.min)(...points.map(([, y]) => y));
  const xs = points.filter(([, y]) => y === level).map(([x]) => x);
  return [Math.min(...xs), Math.max(...xs)].map((x) => pose.point(part, [x, level], time)) as [
    Point,
    Point,
  ];
}
const tip = (pose: Pose, fin: string, time: Time) => corners(pose, fin, TIP, time, "far")[0];
/** How far a fin reaches up or down from the middle of the disc. */
const reach = (pose: Pose, fin: string, time: Time) =>
  Math.abs(tip(pose, fin, time)[1] - pose.box(DISC, time).y);
/** How broad a fin is at a share of its length, measured from the root. */
function breadth(pose: Pose, fin: string, share: number, time: Time) {
  const [root, end] = [corners(pose, fin, ROOT, time, "near")[0], tip(pose, fin, time)];
  const level = root[1] + share * (end[1] - root[1]);
  const across = pose
    .strokes(fin, time)
    .flat()
    .filter(([, y]) => Math.abs(y - level) < 1);
  return spread(across.map(([x]) => x));
}
/** The way from the middle of the clavus to the mouth. */
function axis(pose: Pose, time: Time): [tail: Point, mouth: Point] {
  const [tail, mouth] = [pose.box(".rs-sf-clavus", time), pose.box(MOUTH, time)];
  return [
    [tail.x, tail.y],
    [mouth.x, mouth.y],
  ];
}
/** How far a tip lies before its root (below 0: behind it), along the fish from its tail to its mouth. */
function lean(pose: Pose, fin: string, time: Time) {
  const [tail, mouth] = axis(pose, time);
  const [root, end] = [corners(pose, fin, ROOT, time, "near")[0], tip(pose, fin, time)];
  const [x, y] = [mouth[0] - tail[0], mouth[1] - tail[1]];
  return ((end[0] - root[0]) * x + (end[1] - root[1]) * y) / Math.hypot(x, y);
}
/** How well the dorsal fin is seen: 1 in the air, less under water. */
const clear = (pose: Pose, time: Time) => pose.opacity(`${DORSAL} ${TIP}`, time);

describe("Ocean sunfish", () => {
  describeSpinnerContract(OceanSunfishSpinner, OCEAN_SUNFISH_INFO, {
    spec: "108-ocean-sunfish",
    scientificName: "Mola mola",
    behaviors: { swim: 3.2, bask: 5 },
    morphs: ["normal"],
    primary: "body",
    secondary: "belly",
    paper: ["edge", "mouth", "ring"],
  });

  it("FR-001: it faces right, covers more than half of the width, and is higher than long from tip to tip", () => {
    for (const { pose } of both()) {
      const body = pose.box(".rs-sf-disc", "rest");
      expect(body.width).toBeGreaterThan(55);
      expect(pose.box(".rs-sf-lip", "rest").right).toBeCloseTo(body.right, 0);
      expect(pose.box(".rs-sf-clavus", "rest").left).toBeCloseTo(body.left, 0);
    }
    const whole = swim().box(".rs-sf-fish", "rest");
    expect(whole.height).toBeGreaterThan(whole.width * 1.3);
  });

  it("FR-002: a deep disc, cut off behind by the clavus, as high as the disc is there and with eight lobes", () => {
    const pose = swim();
    const [disc, clavus] = [pose.box(DISC, "rest"), pose.box(".rs-sf-clavus", "rest")];
    expect(disc.height / disc.width).toBeGreaterThan(0.85);
    expect(clavus.height / disc.height).toBeGreaterThan(0.85);
    // Nothing of the fish lies behind it: no tail fin
    expect(pose.box(".rs-sf-fish", "rest").left).toBeCloseTo(clavus.left, 1);
    // Along its edge the distance from the disc rises and falls once for each lobe
    const edge = outline(pose, ".rs-sf-clavus", "rest").filter(([x]) => x < disc.left + 3);
    const away = edge.map((point) => distance(point, [disc.x, disc.y]));
    const crests = away.filter((d, i) => d > (away[i - 1] ?? 0) && d >= (away[i + 1] ?? 0));
    expect(crests).toHaveLength(8);
  });

  it("FR-003: two equal blades far back, each longer than half the depth of the disc, that taper to the tip", () => {
    const pose = swim();
    const disc = pose.box(DISC, "rest");
    const [above, below] = FINS.map((fin) => pose.box(fin, "rest")) as [typeof disc, typeof disc];
    expect(disc.top - above.top).toBeGreaterThan(disc.height / 2);
    expect(below.bottom - disc.bottom).toBeCloseTo(disc.top - above.top, 1);
    for (const fin of [above, below]) expect(fin.x).toBeLessThan(disc.x - disc.width / 5);
    for (const fin of FINS) {
      const widths = [0.4, 0.65, 0.8, 0.95].map((share) => breadth(pose, fin, share, "rest"));
      expectStrictlyDecreasing(widths);
      expect(widths.at(-1), fin).toBeLessThan((widths[0] as number) / 2);
    }
  });

  it("FR-003: one small pectoral fin behind the eye, and the dark gill opening directly in front of it", () => {
    const { frame } = setup();
    const [pose, paint] = [poseOf(frame), painter(frame)];
    const disc = pose.box(DISC, "rest");
    expect(pose.all(".rs-sf-pec, .rs-sf-gill")).toHaveLength(2);
    const [fan, gill, eye] = [".rs-sf-pec", ".rs-sf-gill", ".rs-sf-ring"].map((part) =>
      pose.box(part, "rest"),
    ) as [typeof disc, typeof disc, typeof disc];
    expect(fan.right).toBeLessThan(gill.left);
    expect(gill.left - fan.right).toBeLessThan(3);
    expect(gill.right).toBeLessThan(eye.left);
    expect(fan.width).toBeLessThan(disc.width / 3);
    for (const part of [fan, gill]) expect(Math.abs(part.y - disc.y)).toBeLessThan(disc.height / 8);
    expect(channelSum(paint(".rs-sf-gill"))).toBeLessThan(channelSum(paint(DISC)) - 120);
  });

  it("FR-004: the mouth is small and round, at the front end, between two plates of teeth, and never shuts", () => {
    always((pose, t, name) => {
      const box = (part: string) => pose.box(`.rs-sf-snout .rs-sf-${part}`, t);
      const [mouth, beak, lip] = [box("mouth"), box("beak"), box("lip")];
      expect(Math.abs(mouth.width / mouth.height - 1), name).toBeLessThan(0.2);
      expect(mouth.height, name).toBeGreaterThan(3.3);
      expect(mouth.height, name).toBeLessThan(pose.box(".rs-sf-ring", t).height * 0.6);
      for (const side of ["top", "bottom"] as const) {
        expect(Math.abs(beak[side] - mouth[side]), name).toBeGreaterThan(0.6);
        expect(Math.abs(lip[side] - beak[side]), name).toBeGreaterThan(0.7);
      }
      const front = farthest(outline(pose, DISC, t), axis(pose, t)[0]);
      expect(distance([lip.x, lip.y], front), name).toBeLessThan(6);
    });
    const pose = swim();
    const part = (name: string) => one(pose, `.rs-sf-snout .rs-sf-${name}`);
    expect(isOver(part("mouth"), part("beak"))).toBe(true);
    expect(isOver(part("beak"), part("lip"))).toBe(true);
  });

  it("FR-004: the eye is round and open, and its pupil moves without leaving it", () => {
    always((pose, t, name) => {
      const eye = pose.box(".rs-sf-ring", t);
      expect(Math.abs(eye.width / eye.height - 1), name).toBeLessThan(0.1);
      expect(pose.box(".rs-sf-pupil", t).height, name).toBeGreaterThan(5);
      for (const point of pose.strokes(".rs-sf-pupil", t).flat())
        expect(isInside(point, outline(pose, ".rs-sf-ring", t)), name).toBe(true);
    });
    for (const { id, pose, times } of both()) {
      const look = times.map((t) => pose.box(".rs-sf-pupil", t).x - pose.box(".rs-sf-ring", t).x);
      expect(spread(look), id).toBeGreaterThan(0.8);
    }
  });

  it("FR-005: gray, with darker blades, a pale belly with pale spots along its border, and red only inside the mouth", () => {
    const { frame } = setup();
    const [pose, paint] = [poseOf(frame), painter(frame)];
    const [body, fin, belly] = [paint(DISC), paint(".rs-sf-fin"), paint(".rs-sf-belly")];
    expect(chroma(body)).toBeLessThan(50);
    expect(channelSum(fin)).toBeLessThan(channelSum(body) - 60);
    expect(channelSum(belly)).toBeGreaterThan(channelSum(body) + 120);
    expect(paint(".rs-sf-spot")).toBe(belly);
    expect(pose.box(".rs-sf-belly", "rest").bottom).toBeCloseTo(pose.box(DISC, "rest").bottom, 0);
    const pale = outline(pose, ".rs-sf-belly", "rest");
    const spots = pose.strokes(".rs-sf-spot", "rest").map(([start]) => start as Point);
    for (const spot of spots) {
      expect(isInside(spot, outline(pose, DISC, "rest"), 1.2)).toBe(true);
      expect(isInside(spot, pale)).toBe(false);
      expect(Math.min(...pale.map((point) => distance(point, spot)))).toBeLessThan(14);
    }
    expect(spread(spots.map(([x]) => x))).toBeGreaterThan(pose.box(DISC, "rest").width / 3);
    expect(chroma(paint(".rs-sf-lip"))).toBeLessThan(30);
    const [red, green, blue] = channels(paint(MOUTH));
    expect(red).toBeGreaterThan(Math.max(green, blue) + 30);
    expect(contrast(paint(MOUTH), paint(".rs-sf-lip"))).toBeGreaterThan(3);
  });

  it("FR-006: both fins swing to the same side at the same time, once in a cycle, and far", () => {
    const pose = swim();
    const times = moments(3.2, 0.05);
    const x = (fin: string) => (t: number) => tip(pose, fin, t)[0];
    for (const fin of FINS) expect(spread(times.map(x(fin))), fin).toBeGreaterThan(20);
    for (const t of times) {
      expect(Math.abs(x(DORSAL)(t) - x(ANAL)(t)), `at ${t}`).toBeLessThan(2.5);
      const way = FINS.map((fin) => x(fin)(t + 0.05) - x(fin)(t)) as [number, number];
      if (Math.abs(way[0]) > 0.3) expect(way[0] * way[1], `at ${t}`).toBeGreaterThan(0);
    }
    const ways = runs(times, (t) => x(DORSAL)(t + 0.05) > x(DORSAL)(t));
    expect(ways.length).toBeLessThanOrEqual(3);
  });

  it("FR-006: near, the tips point back and the dorsal fin is the shorter one; far, forward, and the anal fin is", () => {
    const pose = swim();
    const [near, far] = [2.4, 0.8];
    for (const fin of FINS)
      expect(lean(pose, fin, far) - lean(pose, fin, near), fin).toBeGreaterThan(15);
    expect(reach(pose, ANAL, near) - reach(pose, DORSAL, near)).toBeGreaterThan(4);
    expect(reach(pose, DORSAL, far) - reach(pose, ANAL, far)).toBeGreaterThan(4);
  });

  it("FR-007: the tip follows the root, and the blade is slimmer on the way back", () => {
    const pose = swim();
    const times = moments(3.2, 0.02);
    for (const fin of FINS) {
      const slant = (piece: string) => (t: number) => {
        const front = (edge: "near" | "far") => corners(pose, fin, piece, t, edge)[1][0];
        return front("far") - front("near");
      };
      const [root, end] = [maxBy(times, slant(ROOT)), maxBy(times, slant(TIP))];
      expect(end - root, fin).toBeGreaterThan(0.1);
      expect(end - root, fin).toBeLessThan(0.8);
      expect(breadth(pose, fin, 0.7, 0), fin).toBeGreaterThan(breadth(pose, fin, 0.7, 1.6) * 1.25);
    }
  });

  it("FR-007: the pieces of a blade stay joined, and its root stays under the body", () => {
    always((pose, t, name) => {
      const covers = [DISC, ".rs-sf-clavus"].map((part) => outline(pose, part, t));
      for (const fin of FINS) {
        const joints = [
          [ROOT, MIDDLE],
          [MIDDLE, TIP],
        ] as const;
        for (const [below, above] of joints) {
          const [end, start] = [
            corners(pose, fin, below, t, "far"),
            corners(pose, fin, above, t, "near"),
          ];
          expect(distance(end[0], start[0]), `${name}, ${fin}`).toBeLessThan(0.1);
          expect(distance(end[1], start[1]), `${name}, ${fin}`).toBeLessThan(0.1);
          // The strip that makes the blade broad and slim starts at the rear corner of its piece
          const strip = one(pose, `${fin} ${above.replace("> .rs-sf-fin", "> g > .rs-sf-fold")}`);
          const hinge = pose.point(strip, [0, 0], t);
          expect(distance(hinge, start[0]), `${name}, ${fin}`).toBeLessThan(0.1);
        }
        for (const corner of corners(pose, fin, ROOT, t, "near")) {
          const covered = covers.some((cover) => isInside(corner, cover));
          expect(covered, `${name}, ${fin}`).toBe(true);
        }
      }
    });
    const pose = swim();
    for (const cover of [DISC, ".rs-sf-clavus"])
      for (const part of pose.all(".rs-sf-fin"))
        expect(isOver(pose.all(cover)[0] as Element, part)).toBe(true);
  });

  it("FR-008: the pectoral fin flaps twice as often about its front end, and the disc only sways", () => {
    always((pose, t, name) => {
      const fan = one(pose, ".rs-sf-pec > path");
      const root = maxBy(strokesOf(fan)[0] as Point[], ([x]) => x);
      const place = pose.point(one(pose, DISC), root, t);
      expect(distance(pose.point(fan, root, t), place), name).toBeLessThan(0.1);
    });
    const pose = swim();
    const height = (t: number) => pose.box(".rs-sf-pec > path:first-child", t).height;
    const flaps = runs(moments(3.2, 0.05), (t) => height(t) > 9).filter(({ is }) => !is);
    expect(flaps).toHaveLength(2);
    const middle = moments(3.2, 0.1).map((t) => pose.box(DISC, t).x);
    expect(spread(middle)).toBeGreaterThan(1);
    expect(spread(middle)).toBeLessThan(4);
  });

  it("FR-009: on its side its disc is flatter, its head up and its eye toward the sky; it turns slowly and bobs", () => {
    const pose = bask();
    const upright = swim().box(DISC, "rest").height;
    const slope = (t: Time) => slopeOf(...axis(pose, t));
    const times = moments(5, 0.1);
    for (const t of ["rest", ...times] as Time[]) {
      expect(pose.box(DISC, t).height, `at ${t}`).toBeLessThan(upright * 0.92);
      expect(slope(t), `at ${t}`).toBeLessThan(-8);
      expect(slope(t), `at ${t}`).toBeGreaterThan(-35);
      const [pupil, eye] = [pose.box(".rs-sf-pupil", t), pose.box(".rs-sf-ring", t)];
      expect(pupil.y, `at ${t}`).toBeLessThan(eye.y - 0.1);
    }
    expect(spread(times.map(slope))).toBeGreaterThan(8);
    expect(runs(times, (t) => slope(t + 0.1) > slope(t)).length).toBeLessThanOrEqual(3);
    expect(spread(times.map((t) => pose.box(DISC, t).y))).toBeGreaterThan(2);
    expect(spread(times.map((t) => pose.box(".rs-sf-pec", t).height))).toBeGreaterThan(1.5);
  });

  it("FR-009: both fins come up and go down together, the anal fin ahead; the dorsal fin stands in the air, then is under water", () => {
    const pose = bask();
    const times = moments(5, 0.05);
    const out = runs(times, (t) => clear(pose, t) > 0.99);
    // In the air at first, then under water, then in the air again
    expect(out.map(({ is }) => is)).toEqual([true, false, true]);
    const under = out[1] as (typeof out)[number];
    expect(under.to - under.from).toBeGreaterThan(1);
    expect(under.to - under.from).toBeLessThan(2);
    const deep = (under.from + under.to) / 2;
    expect(clear(pose, deep)).toBeLessThan(0.6);
    const above = (t: number) => pose.box(DISC, t).top - tip(pose, DORSAL, t)[1];
    expect(above(0)).toBeGreaterThan(12);
    expect(above(deep)).toBeLessThan(above(0) * 0.7);
    const long = (fin: string) => (t: number) =>
      distance(corners(pose, fin, ROOT, t, "near")[0], tip(pose, fin, t));
    // It goes through the surface in one move, without a stop before or after
    for (const at of [under.from, under.to]) {
      const pace = range(at - 0.25, at + 0.25, 0.05).map((t) =>
        Math.abs(long(DORSAL)(t + 0.05) - long(DORSAL)(t)),
      );
      expect(Math.max(...pace), `at ${at}`).toBeLessThan(Math.min(...pace) * 3);
    }
    // The fins swing against each other only while one has turned and the other is about to
    const against = (t: number) => {
      const [dorsal, anal] = FINS.map((fin) => lean(pose, fin, t + 0.05) > lean(pose, fin, t));
      return dorsal !== anal;
    };
    for (const { is, from, to } of runs(times, against))
      if (is) expect(to - from, `from ${from}`).toBeLessThan(0.4);
    for (const fin of FINS) {
      expect(long(fin)(0), fin).toBeGreaterThan(long(fin)(deep) * 1.12);
      expect(lean(pose, fin, 0) - lean(pose, fin, deep), fin).toBeGreaterThan(2);
      // It never vanishes
      expect(Math.min(...times.map(long(fin))), fin).toBeGreaterThan(20);
      const faint = times.map((t) => pose.opacity(one(pose, `${fin} ${TIP}`), t));
      expect(Math.min(...faint), fin).toBeGreaterThan(0.5);
    }
    const [dorsal, anal] = FINS.map((fin) => minBy(times, long(fin))) as [number, number];
    expect(dorsal - anal).toBeGreaterThan(0.1);
    expect(dorsal - anal).toBeLessThan(1.2);
  });

  it("FR-010: a waterline runs behind the fish and laps over it, eye and mouth above, the anal fin below", () => {
    const pose = bask();
    const [wave, lap] = [one(pose, ".rs-sf-wave"), one(pose, ".rs-sf-lap")];
    for (const part of pose.all(".rs-sf-fish path")) {
      expect(isOver(part, wave)).toBe(true);
      expect(isOver(lap, part)).toBe(true);
    }
    const [behind, front] = pose.all(".rs-sf-pool") as [Element, Element];
    for (const t of ["rest", ...moments(5, 0.2)] as Time[]) {
      const line = pose.box(wave, t);
      expect(line.width, `at ${t}`).toBeGreaterThan(85);
      // The two lines are one
      const points = outline(pose, wave, t);
      for (const point of outline(pose, lap, t))
        expect(Math.min(...points.map((p) => distance(p, point))), `at ${t}`).toBeLessThan(0.1);
      for (const part of [".rs-sf-ring", ".rs-sf-lip"])
        expect(pose.box(part, t).bottom, `${part} at ${t}`).toBeLessThan(line.top);
      expect(pose.box(DISC, t).bottom, `at ${t}`).toBeGreaterThan(line.bottom);
      // In color the front layer of water tints the anal fin
      for (const point of outline(pose, `${ANAL} ${MIDDLE}`, t))
        expect(isInside(point, outline(pose, front, t)), `at ${t}`).toBe(true);
      expect(isInside(tip(pose, ANAL, t), outline(pose, behind, t)), `at ${t}`).toBe(true);
      for (const layer of [behind, front]) expect(pose.seen(layer, "fill", t)).toBe(true);
    }
    expect(isOver(front, one(pose, `${ANAL} .rs-sf-fin`))).toBe(true);
    expect(isOver(one(pose, `${ANAL} .rs-sf-fin`), behind)).toBe(true);
    const dry = swim();
    expect(dry.all(".rs-sf-sea > *").length).toBeGreaterThan(6);
    for (const t of ["rest", ...moments(3.2, 0.4)] as Time[])
      for (const water of dry.all(".rs-sf-sea > *")) expect(dry.opacity(water, t)).toBe(0);
  });

  it("FR-010: a ring starts at the dorsal fin when it goes under and when it comes out, and spreads", () => {
    const pose = bask();
    const starts = pose.all(".rs-sf-ripple").map((ring) => {
      const times = moments(5, 0.05).filter((t) => pose.opacity(ring, t) > 0.02);
      const width = (t: number) => pose.box(ring, t).width;
      const start = minBy(times, width);
      const [water, root] = [pose.box(ring, start), pose.box(`${DORSAL} ${ROOT}`, start)];
      expect(water.width).toBeLessThan(20);
      expect(distance([water.x, water.y], [root.x, root.y])).toBeLessThan(7);
      for (const t of times)
        if (t !== maxBy(times, width)) expect(width(t + 0.05), `at ${t}`).toBeGreaterThan(width(t));
      const beside = times.filter(
        (t) => pose.box(ring, t).left < pose.box(".rs-sf-clavus", t).left,
      );
      expect(Math.max(...beside.map((t) => pose.opacity(ring, t)))).toBeGreaterThan(0.6);
      expect(isOver(one(pose, `${DORSAL} .rs-sf-fin`), ring)).toBe(true);
      return start;
    });
    expect(starts).toHaveLength(2);
    // Within a quarter of a second the fin crosses the surface: down at one start, up at the other
    const ways = starts.map((t) => Math.sign(clear(pose, t + 0.25) - clear(pose, t - 0.25)));
    expect(new Set(ways)).toEqual(new Set([-1, 1]));
  });

  it("FR-010: a small yellow sun stands above, clear of the fish", () => {
    const { frame } = setup({ behavior: "bask" });
    const [pose, paint] = [poseOf(frame), painter(frame)];
    const [red, green, blue] = channels(paint(".rs-sf-sun"));
    expect(Math.min(red, green)).toBeGreaterThan(blue + 60);
    for (const t of ["rest", ...moments(5, 0.1)] as Time[]) {
      const [disk, rays] = pose.all(".rs-sf-sun").map((part) => pose.box(part, t)) as [Box, Box];
      expect(rays.width, `at ${t}`).toBeGreaterThan(disk.width * 1.5);
      expect(rays.width, `at ${t}`).toBeLessThan(25);
      expect(rays.bottom + 2, `at ${t}`).toBeLessThan(pose.box(DISC, t).top);
      expect(rays.left - 2, `at ${t}`).toBeGreaterThan(pose.box(`${DORSAL} ${TIP}`, t).right);
    }
  });

  it("FR-011: at rest the blades stand upright and broad, and on its side the dorsal fin is in the air", () => {
    const upright = swim();
    for (const fin of FINS) {
      expect(reach(upright, fin, "rest")).toBeGreaterThan(44);
      expect(breadth(upright, fin, 0.7, "rest")).toBeGreaterThan(9);
    }
    const lying = bask();
    expect(lying.box(DISC, "rest").top - tip(lying, DORSAL, "rest")[1]).toBeGreaterThan(12);
    expect(tip(lying, ANAL, "rest")[1] - lying.box(DISC, "rest").bottom).toBeGreaterThan(12);
    for (const fin of FINS) expect(lying.opacity(`${fin} ${TIP}`, "rest")).toBe(1);
    const lines = lying.all(".rs-sf-ripple, .rs-sf-wave, .rs-sf-lap");
    expect(lines).toHaveLength(4);
    for (const line of lines) expect(lying.seen(line, "stroke", "rest")).toBe(true);
  });

  it("FR-012: in mono the groove, the waterline on the fish and the hem of the pectoral fin are paper, in their places", () => {
    for (const { id: behavior, cycleSeconds } of OCEAN_SUNFISH_INFO.behaviors) {
      const pose = poseOf(setup({ variant: "mono", behavior }).frame);
      const lines = [".rs-sf-groove", ".rs-sf-hem", ...(behavior === "bask" ? [".rs-sf-lap"] : [])];
      for (const t of ["rest", ...moments(cycleSeconds, 0.2)] as Time[]) {
        const name = `${behavior} at ${t}`;
        const paper = pose.value(MOUTH, "fill", t);
        for (const line of lines) {
          expect(pose.value(line, "stroke", t), name).toBe(paper);
          expect(strokeWidth(pose, line, t), name).toBeGreaterThan(1.2);
        }
        const body = [DISC, ".rs-sf-clavus"].map((part) => outline(pose, part, t));
        for (const line of lines.filter((each) => each !== ".rs-sf-hem"))
          for (const point of outline(pose, line, t)) {
            const inside = body.some((shape) => isInside(point, shape, 0.8));
            expect(inside, `${line}, ${name}`).toBe(true);
          }
        const fan = outline(pose, ".rs-sf-pec > path:first-child", t);
        for (const point of outline(pose, ".rs-sf-hem", t))
          expect(Math.min(...fan.map((edge) => distance(edge, point))), name).toBeLessThan(1.2);
      }
      expect(pose.value(".rs-sf-pupil", "fill", "rest")).toBe(pose.value(DISC, "fill", "rest"));
    }
    const upright = swim();
    const groove = upright.box(".rs-sf-groove", "rest");
    expect(Math.abs(groove.x - upright.box(DISC, "rest").left)).toBeLessThan(3);
  });

  it("FR-012: in mono water and sun are thin ink lines", () => {
    const pose = poseOf(setup({ variant: "mono", behavior: "bask" }).frame);
    const ink = pose.value(DISC, "fill", "rest");
    const lines = pose.all(".rs-sf-wave, .rs-sf-ripple, .rs-sf-sun");
    expect(lines).toHaveLength(5);
    for (const line of lines) {
      expect(pose.value(line, "stroke", "rest")).toBe(ink);
      expect(strokeWidth(pose, line, "rest")).toBeLessThan(3.5);
      for (const t of moments(5, 0.2)) expect(pose.seen(line, "fill", t)).toBe(false);
    }
    for (const layer of pose.all(".rs-sf-pool"))
      for (const t of moments(5, 0.2)) expect(pose.seen(layer, "fill", t)).toBe(false);
  });
});
