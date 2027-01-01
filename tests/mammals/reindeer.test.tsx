import { describe, expect, it } from "vitest";
import { REINDEER_INFO, ReindeerSpinner } from "../../src/mammals/reindeer";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  colorAt,
  crossings,
  dashesOf,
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
  minBy,
  moments,
  outline,
  overhang,
  painter,
  poseOf,
  runs,
  scaleOf,
  slopeOf,
  spread,
  turnOf,
} from "../pose";

const setup = spinnerSetup(ReindeerSpinner);
const dig = poseOf(setup({ behavior: "crater" }).frame);
const trot = poseOf(setup({ behavior: "trot" }).frame);
// The reindeer is drawn twice: `.rs-rd-o` holds the copy that makes the outline
const near = (part: string) => `${part}:not(.rs-rd-o *):not(.rs-rd-z *)`;
const far = (part: string) => `.rs-rd-z ${part}:not(.rs-rd-o *)`;
const SIDES = [near, far] as const;
const [TRUNK, BELLY] = [near(".rs-rd-k > .rs-rd-f"), near(".rs-rd-r")];
const [BAND, SHOULDER] = [near(".rs-rd-k > .rs-rd-l"), near(".rs-rd-k > .rs-rd-p")];
const TAIL = near(".rs-rd-k > g > .rs-rd-p");
const [NECK, MANE] = [near(".rs-rd-n > .rs-rd-p:not(.rs-rd-m)"), near(".rs-rd-m")];
const [JAW, SKULL] = [near(".rs-rd-j"), near(".rs-rd-j + .rs-rd-f")];
const [NOSE, EYE] = [near(".rs-rd-h > .rs-rd-d"), near(".rs-rd-y")];
const GLINT = near(".rs-rd-i");
const EAR = near(".rs-rd-h > .rs-rd-l");
const [BEAM, TINES] = [".rs-rd-a:not(.rs-rd-t)", ".rs-rd-t"] as const;
// The pieces of a leg, for `near` or `far`: of a foreleg and of a hind leg
const [ARM, CAP, CANNON] = [".rs-rd-u > .rs-rd-l", ".rs-rd-up", ".rs-rd-v > .rs-rd-l"] as const;
const [THIGH, SHANK] = [".rs-rd-hu > .rs-rd-f", ".rs-rd-hu > .rs-rd-l"] as const;
const SHIN = ".rs-rd-hv > .rs-rd-l";
const [FORE, HIND] = [".rs-rd-w > .rs-rd-d", ".rs-rd-hw > .rs-rd-d"] as const;
const HOOVES = [near(FORE), far(FORE), near(HIND), far(HIND)] as const;
const FOOT = near(FORE);
// The pale hair above the hooves
const [PASTERN, HEEL] = [".rs-rd-w > .rs-rd-p", ".rs-rd-hw > .rs-rd-p"] as const;
const [GROUND, BANK, DASHES] = [".rs-rd-gc", ".rs-rd-sf", ".rs-rd-gt"];
const MORPHS = ["normal", "white", "dark"] as const;
const PAGES = ["#ffffff", "#0d1117"];
const BOTH = [
  { id: "crater", pose: dig, still: 1.32, times: ["rest", ...moments(6)] as Time[] },
  { id: "trot", pose: trot, still: 0.88, times: ["rest", ...moments(1, 0.02)] as Time[] },
] as const;

const first = (pose: Pose, part: string) => pose.all(part)[0] as Element;
const surface = middleOf(outline(trot, DASHES, "rest"))[1];
const bend = (pose: Pose, part: string, t: Time) => turnOf(pose.own(part, t));
const sole = (pose: Pose, hoof: string, t: Time) => pose.box(hoof, t).bottom;
/** The stretches of times at which something is so. */
const when = (times: number[], is: (t: number) => boolean) =>
  runs(times, is).filter((run) => run.is);
const ALL = moments(6, 0.02);
/** How often the jaw opens wide and closes again between two times. */
const chews = (from: number, to: number) =>
  when(ALL, (t) => t >= from && t <= to && bend(dig, JAW, t) > 3.5).length;

describe("Reindeer", () => {
  describeSpinnerContract(ReindeerSpinner, REINDEER_INFO, {
    spec: "135-reindeer",
    scientificName: "Rangifer tarandus",
    behaviors: { crater: 6, trot: 2 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "pale",
    paper: ["edge", "eye"],
    leavesFrame: DASHES, // the ground runs on
  });

  it("FR-001: it faces right, trunk and leg alike, with a deep level neck with a mane, and broad hooves", () => {
    for (const { pose, times } of BOTH)
      for (const t of times) {
        expect(pose.box(NOSE, t).x).toBeGreaterThan(pose.box(TAIL, t).right + 50);
        expect(Math.abs(turnOf(pose.matrix(MANE, t))), `mane at ${t}`).toBeLessThan(20);
        expect(overhang(outline(pose, MANE, t), outline(pose, NECK, t))).toBeGreaterThan(3.5);
      }
    const tufts = crossings(outline(dig, MANE, 0), "y", dig.box(MANE, 0).bottom - 1.5);
    expect(tufts.length).toBeGreaterThan(2);
    const trunk = dig.box(TRUNK, 0);
    const leg = surface - trunk.bottom;
    expect(Math.abs(leg / trunk.height - 1)).toBeLessThan(0.1);
    const [root, nape] = [jointOf(dig, near(".rs-rd-n"), 0), jointOf(dig, near(".rs-rd-h"), 0)];
    expect(Math.abs(slopeOf(root, nape))).toBeLessThan(12);
    const depth = spread(crossings(outline(dig, NECK, 0), "x", middleOf([root, nape])[0]));
    expect(depth).toBeGreaterThan(trunk.height * 0.6);
    // Blunt: where the nose begins to round off, the muzzle is half as deep as the head
    const face = outline(trot, SKULL, 0);
    const deep = (x: number) => spread(crossings(face, "x", x));
    const { left, right } = trot.box(SKULL, 0);
    expect(deep(right - 3)).toBeGreaterThan(deep(left + 8) / 2);
    for (const side of SIDES)
      expect(dig.box(side(FORE), 0).width).toBeGreaterThan(dig.box(side(CANNON), 0).width * 1.15);
  });

  it("FR-002: both antlers run back, bow forward and bear tines, the one over the face branched; an ear behind them", () => {
    const [nape, lips] = [jointOf(dig, near(".rs-rd-h"), 0), dig.box(NOSE, 0).right];
    const head = distance(farthest(outline(dig, SKULL, 0), nape), nape);
    for (const side of SIDES) {
      const beam = outline(dig, side(BEAM), 0);
      const [root, tip, back] = [beam[0] as Point, beam.at(-1) as Point, minBy(beam, ([x]) => x)];
      expect(distance(root, tip)).toBeGreaterThan(head);
      expect(root[0] - back[0]).toBeGreaterThan(8);
      expect(tip[0] - back[0]).toBeGreaterThan(8);
      expect(back[1] - tip[1]).toBeGreaterThan(10);
      const tines = dig.strokes(side(TINES), 0);
      expect(tines).toHaveLength(4);
      const [brow, fork] = tines.slice(2) as [Point[], Point[]];
      for (const tine of tines.slice(0, 2)) {
        expect(distanceTo(dense(beam), tine[0] as Point)).toBeLessThan(1.5);
        expect(distanceTo(dense(beam), tine.at(-1) as Point)).toBeGreaterThan(3.5);
      }
      expect(distance(brow[0] as Point, root)).toBeLessThan(1.5);
      const end = brow.at(-1) as Point;
      expect(end[0]).toBeGreaterThan(dig.box(EYE, 0).right + 3);
      expect(end[0]).toBeLessThan(lips);
      expect(distanceTo(dense(brow), fork[0] as Point)).toBeLessThan(1);
      expect(distance(fork.at(-1) as Point, end)).toBeGreaterThan(5);
    }
    for (const { id, pose, times } of BOTH) {
      const paint = painter(setup({ behavior: id }).frame);
      for (const side of SIDES) expect(paint(side(TINES))).toBe(paint(side(BEAM)));
      expect(contrast(paint(EAR), paint(NECK))).toBeGreaterThan(2);
      for (const t of times) {
        const ear = pose.point(EAR, [-10, -2], t);
        expect(colorAt(pose, ear, t), `ear, ${id} at ${t}`).toBe(paint(EAR));
        expect(isInside(ear, outline(pose, SKULL, t))).toBe(false);
        for (const side of SIDES) {
          const root = outline(pose, side(BEAM), t)[0] as Point;
          expect(isInside(root, outline(pose, SKULL, t))).toBe(true);
          for (const line of [BEAM, TINES].flatMap((part) => pose.strokes(side(part), t))) {
            expect(gapBetween(line, outline(pose, TRUNK, t)), `${id} at ${t}`).toBeGreaterThan(15);
            expect(surface - maxBy(line, ([, y]) => y)[1]).toBeGreaterThan(5);
          }
          const tip = outline(pose, side(BEAM), t).at(-1) as Point;
          expect(colorAt(pose, tip, t)).toBe(paint(side(BEAM)));
        }
      }
    }
  });

  it("FR-003: wrists bend forward, hocks back, and all pieces stay joined", () => {
    const head = [near(".rs-rd-h"), NECK, SKULL];
    const legs = SIDES.flatMap((side) => [
      [side(".rs-rd-v"), side(ARM), side(CANNON)],
      [side(".rs-rd-w"), side(CANNON), side(PASTERN)],
      [side(".rs-rd-hv"), side(SHANK), side(SHIN)],
      [side(".rs-rd-hw"), side(SHIN), side(HEEL)],
      [side(".rs-rd-u"), side(CAP), side(ARM)],
      [side(".rs-rd-hu"), side(THIGH), TRUNK],
    ]);
    for (const { id, pose, times } of BOTH) {
      for (const t of times) {
        const gap = (one: string, other: string) =>
          gapBetween(outline(pose, one, t), outline(pose, other, t));
        for (const side of SIDES) {
          const [wrist, hock] = [bend(pose, side(".rs-rd-v"), t), bend(pose, side(".rs-rd-hv"), t)];
          expect(wrist > 0 && wrist < 130, `wrist ${wrist}, ${id} at ${t}`).toBe(true);
          expect(hock < 0 && hock > -100, `hock ${hock}, ${id} at ${t}`).toBe(true);
          const joined = gap(side(FORE), side(PASTERN)) + gap(side(HIND), side(HEEL));
          expect(joined + gap(side(CAP), TRUNK), `${id} at ${t}`).toBe(0);
        }
        for (const [at, ...pieces] of [head, ...legs] as [string, ...string[]][])
          for (const piece of pieces) {
            const inside = isInside(pose.point(at, [0, 0.6], t), outline(pose, piece, t));
            expect(inside, `${at} in ${piece}, ${id} at ${t}`).toBe(true);
          }
        expect(gap(NECK, TRUNK) + gap(SHOULDER, NECK) + gap(TAIL, TRUNK)).toBe(0);
        expect(gap(JAW, SKULL) + gap(EAR, SKULL)).toBe(0);
      }
    }
  });

  // The snow line of "crater", its middle stroke, with the heap and the hollow; the sole stands on its upper edge
  const snow = dig.strokes(GROUND, 0)[1] as Point[];
  const [floor, heap] = [maxBy(snow, ([, y]) => y)[1], minBy(snow, ([, y]) => y)];
  const expectOnSnow = (hoof: string, t: number) => {
    const { left, right } = dig.box(hoof, t);
    for (const x of [left + 0.5, right - 0.5]) {
      const line = Math.max(...crossings(snow, "x", x));
      expect(Math.abs(line - 0.6 - sole(dig, hoof, t)), `${hoof} at ${t}`).toBeLessThan(0.4);
    }
  };
  // The near forefoot comes down on the floor of the hollow, which is lower than the snow it stands on otherwise
  const landings = when(ALL, (t) => sole(dig, FOOT, t) > surface + 1).map(({ from }) => from);
  const stands = sole(dig, FOOT, 0);
  const lifts = ALL.find((t) => sole(dig, FOOT, t) < stands - 1) as number;
  const withers = (t: number) => dig.point(TRUNK, [44, 46], t)[1];
  const gapTo = (part: string, t: number) =>
    gapBetween(outline(dig, FOOT, t), outline(dig, part, t));

  it("FR-004: the front sinks, then the near forefoot strokes three times from the muzzle back under the chest", () => {
    expect(landings).toHaveLength(3);
    const pauses = landings.slice(1).map((at, i) => at - (landings[i] as number));
    for (const pause of pauses) expect(Math.abs(1 / pause - 1.75)).toBeLessThan(0.25);
    expect(withers(lifts - 0.04) - withers(0)).toBeGreaterThan(0.9);
    for (const at of landings) {
      const foot = dig.box(FOOT, at);
      expectOnSnow(FOOT, at);
      expect(foot.x).toBeGreaterThan(dig.box(TRUNK, at).right + 8);
      expect(Math.min(gapTo(SKULL, at), gapTo(JAW, at))).toBeLessThan(foot.width);
      const stroke = moments(0.56, 0.02).map((s) => at + s);
      const back = minBy(stroke, (t) => dig.box(FOOT, t).x);
      expect(Math.abs(back - at - 0.28)).toBeLessThan(0.08);
      expect(dig.box(FOOT, back).right).toBeLessThan(dig.box(TRUNK, back).right - 2);
      expect(turnOf(dig.matrix(FOOT, back))).toBeGreaterThan(65); // the sole is turned back
      for (const t of stroke) {
        expect(turnOf(dig.matrix(near(ARM), t)), `forearm at ${t}`).toBeLessThan(-20);
        expect(Math.abs(turnOf(dig.matrix(near(CANNON), t))), `at ${t}`).toBeLessThan(40);
      }
      // It goes back low, through the snow, and comes forward high
      const passing = stroke.filter((t) => Math.abs(dig.box(FOOT, t).x - 50) < 4);
      const out = passing.filter((t) => t < back).map((t) => sole(dig, FOOT, t));
      const home = passing.filter((t) => t > back).map((t) => sole(dig, FOOT, t));
      expect(home.length).toBeGreaterThan(0);
      expect(Math.min(...out)).toBeGreaterThan(Math.max(...home) + 3);
    }
  });

  it("FR-004: the other three hooves stay, and so does the near forefoot when it stands", () => {
    const still = (hoof: string, all: number[]) => {
      const boxes = all.map((t) => dig.box(hoof, t));
      for (const t of all) expect(Math.abs(turnOf(dig.matrix(hoof, t))), hoof).toBeLessThan(5);
      expect(spread(boxes.map(({ x }) => x)), hoof).toBeLessThan(0.6);
      expect(spread(boxes.map(({ bottom }) => bottom)), hoof).toBeLessThan(0.5);
    };
    for (const hoof of HOOVES.slice(1)) still(hoof, moments(6));
    const [home, edge] = [ALL.filter((t) => t >= 4.1 || t < 0.58), ALL.slice(136, 185)];
    for (const times of [home, edge]) still(FOOT, times);
    for (const hoof of HOOVES) expectOnSnow(hoof, 0);
  });

  const muzzle = (t: number) => maxBy(outline(dig, SKULL, t), ([, y]) => y);

  it("FR-005: the foot beside it, the muzzle eats in the hollow; the foot steps back, then the head rises", () => {
    const eats = when(ALL, (t) => muzzle(t)[1] > surface + 1.5);
    expect(eats).toHaveLength(1);
    const { from, to } = eats[0] as { from: number; to: number };
    expect(to - from).toBeGreaterThan(1.3);
    expect(from).toBeGreaterThan((landings[2] as number) + 0.3);
    expectOnSnow(FOOT, 3.3);
    const paint = painter(setup().frame);
    for (const t of moments(6).filter((s) => s >= from + 0.02 && s <= to)) {
      const [x, y] = muzzle(t);
      expect(y).toBeLessThan(floor + 0.5);
      expect(Math.abs(x - 64)).toBeLessThan(5);
      expect(gapTo(SKULL, t), `at ${t}`).toBeGreaterThan(2);
      const jaw = dig.point(JAW, [12, 6.4], t); // the foot does not hide that it chews
      expect(colorAt(dig, jaw, t), `jaw at ${t}`).toBe(paint(JAW));
    }
    expect(chews(from, to)).toBeGreaterThan(1);
    const after = ALL.filter((t) => t > 3.3);
    const leaves = after.find((t) => sole(dig, FOOT, t) < stands - 1.5) as number;
    const back = after.find((t) => t > leaves && sole(dig, FOOT, t) > stands - 0.1) as number;
    expect(dig.box(FOOT, 3.3).x - dig.box(FOOT, back).x).toBeGreaterThan(6);
    const crown = (t: number) => jointOf(dig, near(".rs-rd-h"), t)[1];
    expect(after.find((t) => crown(t) < crown(3.3) - 1.5)).toBeGreaterThan(back);
    for (const t of moments(6).filter((s) => s > 4.95))
      expect(dig.box(SKULL, t).top, `at ${t}`).toBeLessThan(dig.box(TRUNK, t).top + 1.5);
    expect(chews(4.95, 6)).toBeGreaterThan(1);
  });

  it("FR-006: each stroke throws snow ahead of the foot in an arc, and it sinks in at a heap; the ground is snow", () => {
    const lumps = dig.all(".rs-rd-s");
    expect(lumps).toHaveLength(4);
    const legs = [...HOOVES, near(PASTERN), near(CANNON), far(CANNON), far(SHIN)];
    for (const lump of lumps) {
      const seen = (t: Time) => dig.opacity(lump, t) > 0 && dig.painted(lump, t) !== undefined;
      const flights = when(ALL, seen);
      expect(flights).toHaveLength(3);
      for (const [i, { from, to }] of flights.entries()) {
        const at = landings[i] as number;
        expect(from - at).toBeGreaterThan(0.1);
        expect(from - at).toBeLessThan(0.3);
        expect(to).toBeLessThan(at + 0.58);
        const flight = moments(to - from, 0.02).map((s) => from + s);
        for (const t of flight) {
          const [edges, top] = [outline(dig, lump, t), dig.painted(lump, t)?.top as number];
          expect(dig.box(lump, t).x, `at ${t}`).toBeLessThan(dig.box(FOOT, t).left);
          for (const leg of top < surface - 1.5 ? legs : [])
            expect(gapBetween(edges, outline(dig, leg, t)), `${leg} at ${t}`).toBeGreaterThan(0);
        }
        expect(gapBetween(outline(dig, lump, from), outline(dig, FOOT, from))).toBeLessThan(8);
        const path = flight.map((t) => middleOf(dig.box(lump, t)));
        const [start, end] = [path[0] as Point, path.at(-1) as Point];
        expect(start[0] - end[0]).toBeGreaterThan(5);
        const top = minBy(path, ([, y]) => y);
        expect(top[1]).toBeLessThan(surface - 3);
        expect(top[1]).toBeGreaterThan(dig.box(TRUNK, from).bottom);
        expect(top[0] < start[0] && top[0] > end[0] - 0.1).toBe(true);
        expect(Math.abs(end[0] - heap[0])).toBeLessThan(6);
      }
      for (const t of ALL) expect([0, 1]).toContain(dig.opacity(lump, t));
    }
    // An uneven line, broken at both ends, over a paler mass
    expect([floor - surface > 2.5, surface - heap[1] > 2.5]).toEqual([true, true]);
    expect(dig.strokes(GROUND, 0)).toHaveLength(3);
    expect(Math.min(...snow.map(([x]) => x)) > 6 && Math.max(...snow.map(([x]) => x)) < 88).toBe(
      true,
    );
    const light = (part: string) => channelSum(painter(setup().frame)(part));
    expect(light(BANK) - light(GROUND)).toBeGreaterThan(150);
    expect(light(GROUND)).toBeGreaterThan(light(TRUNK));
    expect(dig.box(BANK, 0).top).toBeGreaterThan(heap[1] - 0.1);
    expect(dig.box(BANK, 0).bottom).toBeGreaterThan(floor + 3);
    // Hollow and flying snow belong to this behavior, the dashes that run by to the other
    const scenery = (pose: Pose) =>
      [GROUND, BANK, ".rs-rd-s", DASHES].map((part) => pose.opacity(first(pose, part), "rest"));
    expect([...scenery(dig), ...scenery(trot)]).toEqual([1, 1, 1, 0, 0, 0, 0, 1]);
  });

  it("FR-007: diagonal hooves go together and stay with the ground, and all four are in the air twice", () => {
    const stride = moments(1, 0.02);
    const toe = (hoof: string, t: Time) => trot.point(hoof, [4.6, 7.2], t);
    const ground = dashesOf(trot, DASHES);
    const stands = (hoof: string, t: number) => surface - toe(hoof, t)[1] < 1.2;
    // The near forefoot and the far hind foot go together, the other pair half a stride later
    const late = (hoof: string) => ([HOOVES[0], HOOVES[3]].includes(hoof as never) ? 0 : 0.5);
    for (const hoof of HOOVES) {
      const contact = when(stride, (s) => stands(hoof, (s + late(hoof) + 0.5) % 1));
      expect(contact, hoof).toHaveLength(1);
      expect(Math.abs((contact[0]?.from as number) - 0.5), hoof).toBeLessThan(0.05);
      expect(Math.abs((contact[0]?.to as number) - 0.9), hoof).toBeLessThan(0.05);
      const on = moments(0.4, 0.02).map((s) => s + late(hoof));
      expect(spread(on.map((s) => toe(hoof, s)[0] - ground.at(s))), hoof).toBeLessThan(0.8);
    }
    const air = (t: number) => HOOVES.every((hoof) => !stands(hoof, t));
    expect(when(stride, air)).toHaveLength(2);
    for (const t of stride) {
      const [root, nape] = [jointOf(trot, near(".rs-rd-n"), t), jointOf(trot, near(".rs-rd-h"), t)];
      expect(Math.abs(slopeOf(root, nape) + 20)).toBeLessThan(5);
      for (const side of SIDES)
        expect(trot.box(side(TINES), t).bottom).toBeLessThan(trot.box(TRUNK, t).top);
    }
  });

  it("FR-008, FR-012: gray-brown with a pale neck, white, and blackish brown with a dark belly; no red nose", () => {
    const coat = (morph: (typeof MORPHS)[number]) => {
      const { frame } = setup({ morph });
      const [pose, paint] = [poseOf(frame), painter(frame)];
      const shown = (part: string, place: Point, t = 0) => {
        expect(colorAt(pose, place, t), part).toBe(paint(part));
        return channelSum(paint(part));
      };
      const middle = (part: string) => middleOf(pose.box(part, 0));
      const [red, green] = channels(paint(NOSE));
      expect(red - green).toBeLessThan(40);
      for (const part of [TRUNK, NECK, BELLY, near(ARM), near(BEAM), FOOT]) {
        const [r, g, b] = channels(paint(part));
        expect(r > g && g > b, `${part}, ${morph}`).toBe(true);
      }
      const [belly, band] = [pose.box(BELLY, 0), pose.box(BAND, 0)];
      return {
        // No spots: the flank has one color
        body: Math.max(...[11, 17, 22, 28].map((x) => shown(TRUNK, [x, 51]))),
        neck: shown(NECK, middle(NECK)),
        shoulder: shown(SHOULDER, pose.point(SHOULDER, [39.6, 55.6], 2.9), 2.9),
        belly: shown(BELLY, [belly.x - 2, belly.bottom - 1]),
        band: shown(BAND, [band.x, band.y + 0.5]),
        leg: channelSum(paint(near(ARM), near(SHANK), near(CANNON), near(SHIN))),
        antler: channelSum(paint(near(BEAM))),
        hoof: channelSum(paint(FOOT)),
        feet: channelSum(paint(near(PASTERN), near(HEEL))),
        eye: shown(EYE, middleOf([middle(EYE), [pose.box(EYE, 0).left, middle(EYE)[1]]])),
      };
    };
    const [normal, white, dark] = [coat("normal"), coat("white"), coat("dark")];
    for (const part of ["neck", "shoulder", "belly"] as const)
      expect(normal[part] - normal.body).toBeGreaterThan(200);
    expect(normal.body - normal.band).toBeGreaterThan(80);
    expect(normal.body - normal.leg).toBeGreaterThan(80);
    expect(normal.feet - normal.leg).toBeGreaterThan(300);
    for (const part of ["body", "neck", "belly", "leg"] as const)
      expect(white[part]).toBeGreaterThan(620);
    expect(white.antler).toBeLessThan(450);
    expect(white.eye).toBeLessThan(100);
    expect(Math.abs(white.hoof - 400)).toBeLessThan(80);
    expect(Math.max(dark.body, dark.belly, dark.leg)).toBeLessThan(220);
    expect(dark.neck).toBeGreaterThan(400);
  });

  it("FR-009: at rest it is in the middle of a stroke, or reaches forward with a diagonal pair", () => {
    for (const { pose, still } of BOTH)
      for (const shape of pose.all("path, circle")) {
        const cycle = outline(pose, shape, still);
        const off = outline(pose, shape, "rest").map((p, i) => distance(p, cycle[i] as Point));
        expect(Math.max(...off), shape.getAttribute("class") ?? "").toBeLessThan(1.3);
      }
    expect(stands - sole(dig, FOOT, "rest")).toBeGreaterThan(4);
    expect(turnOf(dig.matrix(FOOT, "rest"))).toBeGreaterThan(45);
    for (const lump of dig.all(".rs-rd-s"))
      expect(surface - dig.box(lump, "rest").top).toBeGreaterThan(3);
    const ahead = (hoof: string, root: string) =>
      trot.box(hoof, "rest").x - jointOf(trot, root, "rest")[0];
    expect(ahead(FOOT, near(".rs-rd-u"))).toBeGreaterThan(6);
    expect(ahead(far(HIND), far(".rs-rd-hu"))).toBeGreaterThan(4);
    expect(ahead(far(FORE), far(".rs-rd-u"))).toBeLessThan(-3);
    expect(ahead(near(HIND), near(".rs-rd-hu"))).toBeLessThan(-6);
  });

  it("FR-010, FR-011: lines part the reindeer from the page, and the near legs from what is behind them", () => {
    const monos = BOTH.map(({ id }) => ({ ...MONO, behavior: id }));
    for (const look of [...monos, ...MORPHS.map((morph) => ({ morph }))]) {
      const mono = "variant" in look;
      const { frame } = setup(look);
      const [pose, paint] = [poseOf(frame), painter(frame)];
      const rims = pose.all(`.rs-rd-o path:not(.rs-rd-a):not(.rs-rd-up)`);
      expect(rims.length).toBeGreaterThan(20);
      for (const rim of rims) {
        const line = Number.parseFloat(pose.inherited(rim, "stroke-width", "rest") as string);
        expect((line / 2) * scaleOf(pose.matrix(rim, "rest"))).toBeGreaterThan(mono ? 0.9 : 0.65);
        const color = pose.inherited(rim, "stroke", "rest") as string;
        for (const page of mono ? [] : PAGES) expect(contrast(color, page)).toBeGreaterThan(2);
      }
      for (const rim of pose.all(".rs-rd-o .rs-rd-a"))
        expect(pose.seen(rim, "stroke", "rest")).toBe(false);
      // Line around the far parts, far parts, line around the near ones, near ones, line around the foreleg, foreleg
      const [farRim, nearRim, legRim] = pose.all(".rs-rd-o") as [Element, Element, Element];
      const top = (part: string) => first(pose, part);
      const pile = [farRim, top(far(ARM)), nearRim, top(SKULL), legRim, top(near(ARM))];
      pile.slice(1).forEach((part, i) => expect(isOver(part, pile[i] as Element)).toBe(true));
      expect(legRim.querySelectorAll(".rs-rd-w")).toHaveLength(1);
      if (mono) {
        const snow = (part: string) => pose.inherited(first(pose, ".rs-rd-s"), part, 1.3);
        expect([snow("fill"), snow("stroke")]).toEqual([MONO.color, MONO.secondaryColor]);
        expect([paint(EYE), paint(GLINT)]).toEqual([MONO.secondaryColor, MONO.color]);
        expect(overhang(outline(pose, GLINT, 0), outline(pose, EYE, 0))).toBe(0);
        expect(pose.seen(BANK, "fill", 0)).toBe(false);
        continue;
      }
      for (const page of PAGES)
        for (const part of [near(BEAM), far(BEAM), GROUND])
          expect(contrast(paint(part), page), `${part} on ${page}`).toBeGreaterThan(2);
      const light = (part: string) => channelSum(paint(part));
      for (const part of [BEAM, ARM, CANNON, SHANK, SHIN])
        expect(light(far(part))).toBeLessThan(light(near(part)) - 20);
    }
  });
});
