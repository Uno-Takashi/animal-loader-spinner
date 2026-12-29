import { describe, expect, it } from "vitest";
import { KOI_INFO, type KoiMorph, KoiSpinner } from "../../src/fishes/koi";
import { describeSpinnerContract } from "../contract";
import {
  MONO,
  channelSum,
  channels,
  contrast,
  expectStrictlyDecreasing,
  spinnerSetup,
} from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  crossings,
  dense,
  distance,
  distanceTo,
  farthest,
  isInside,
  isOver,
  jointOf,
  jolt,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  painter,
  poseOf,
  range,
  runs,
  scaleOf,
  slopeOf,
  spread,
  strokesOf,
  strokeWidth,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(KoiSpinner);
const CYCLES = { "swim-round": 6, hover: 4.8 } as const;
type Behavior = keyof typeof CYCLES;
const BEHAVIORS = Object.keys(CYCLES) as Behavior[];
const scene = (behavior: Behavior, props = {}) => poseOf(setup({ behavior, ...props }).frame);
const timesOf = (id: Behavior, step: number): Time[] => [...moments(CYCLES[id], step), "rest"];

const [KOI, TAIL] = [".rs-ki-turn", ".rs-ki-body .rs-ki-tail"];
const [HEAD, TRUNK] = [".rs-ki-body > path", ".rs-ki-body path:not(.rs-ki-tail)"];
const PATTERNS =
  ".rs-ki-hi path,.rs-ki-sumi,.rs-ki-shiro,.rs-ki-disc,.rs-ki-net,.rs-ki-pale,.rs-ki-dorsal";

/** Every point of the parts a selector finds as they lie on the koi, drawn head up. */
const onKoi = (pose: Pose, part: Element | string, time: Time = "rest"): Point[] => {
  const [a, b, c, d, e, f] = pose.matrix(KOI, time);
  const size = a * d - b * c;
  return (typeof part === "string" ? pose.all(part) : [part])
    .flatMap((shape) => pose.strokes(shape, time).flat())
    .map(([x, y]) => [(d * (x - e) - c * (y - f)) / size, (a * (y - f) - b * (x - e)) / size]);
};
/** The way the nose points, in degrees: 0 is up, and less is to the left. */
const heading = (pose: Pose, time: Time) => turnOf(pose.matrix(KOI, time));
/** The joints of the trunk and the tail, from the head on. */
const jointsOf = (pose: Pose) => pose.all(".rs-ki-body g");
const bendAt = (pose: Pose, joint: Element, time: Time) => turnOf(pose.own(joint, time));
/** How far the tail is bent out of line with the head. */
const bend = (pose: Pose, time: Time) =>
  jointsOf(pose).reduce((sum, joint) => sum + bendAt(pose, joint, time), 0);
/** Whether a shape or a line is seen. */
const isSeen = (pose: Pose, part: Element, time: Time = "rest") =>
  pose.seen(part, "fill", time) || pose.seen(part, "stroke", time);
/** The pectoral fins that are seen on the koi: the left one, then the right one. */
const finsOf = (pose: Pose, time: Time) =>
  pose
    .all(".rs-ki-fin")
    .flatMap((fin) => (isSeen(pose, fin, time) ? [onKoi(pose, fin, time)] : []));
/** The two ends of each fin at the trunk. */
const rootsOf = (pose: Pose, time: Time) =>
  finsOf(pose, time).map((fin) => [fin[0], fin.at(-2)] as Point[]);
/** How far each fin stands out to the side of the trunk. */
const reach = (pose: Pose, time: Time) => {
  const trunk = boxOf(onKoi(pose, HEAD, time));
  const [left, right] = finsOf(pose, time).map(boxOf);
  return [trunk.left - (left?.left ?? 0), (right?.right ?? 0) - trunk.right];
};
/** How broad a fin is across the line from its root to its tip. */
const breadth = (fin: Point[]) => {
  const root = fin[0] as Point;
  const along = (slopeOf(root, farthest(fin, root)) * Math.PI) / 180;
  return spread(fin.map(([x, y]) => y * Math.cos(along) - x * Math.sin(along)));
};
/** Each time is later than the one before. */
const expectInOrder = (times: number[]) => expectStrictlyDecreasing([...times].reverse());
const expectBetween = (value: number, from: number, to: number) => {
  expect(value).toBeGreaterThan(from);
  expect(value).toBeLessThan(to);
};

describe("Koi", () => {
  describeSpinnerContract(KoiSpinner, KOI_INFO, {
    spec: "126-koi",
    scientificName: "Cyprinus rubrofuscus",
    behaviors: CYCLES,
    morphs: ["kohaku", "sanke", "showa", "tancho", "ogon", "asagi"],
    primary: "body",
    secondary: "hi",
    sameColorAs: { sanke: "kohaku", tancho: "kohaku" }, // the same white, other patches
    paper: ["hi", "iris"],
    paperOf: { ogon: ["iris"], asagi: ["mark", "iris"] },
  });

  it("FR-001: a spindle from above, about four times as long as wide, over more than half of the frame", () => {
    const pose = scene("swim-round");
    const all = onKoi(pose, ".rs-ki-body path");
    const { left, right, x, y, width, height } = boxOf(all);
    expectBetween(height / width, 3.6, 4.8);
    // The same on both sides, and widest in front of the middle
    expect(x).toBeCloseTo(50, 1);
    for (const side of [left, right])
      expect(minBy(all, (at) => Math.abs(at[0] - side))[1]).toBeLessThan(y - height / 10);
    for (const behavior of BEHAVIORS) {
      const swimmer = scene(behavior);
      for (const time of timesOf(behavior, 0.1)) {
        const fish = swimmer.box(KOI, time);
        expect(Math.max(fish.width, fish.height), `${behavior} at ${time}`).toBeGreaterThan(50);
      }
    }
  });

  it("FR-002: round pectoral fins, eyes at the sides, two pairs of barbels, a thin dorsal fin, a notched tail", () => {
    const pose = scene("swim-round");
    const body = boxOf(onKoi(pose, ".rs-ki-body path"));
    const share = (y: number) => (y - body.top) / body.height;
    const fins = finsOf(pose, "rest");
    expect(fins).toHaveLength(2);
    for (const [i, fin] of fins.entries()) {
      const { width, height, x, y } = boxOf(fin);
      expect(Math.sign(x - 50)).toBe(i === 0 ? -1 : 1);
      expectBetween(share(y), 0.2, 0.35);
      expectBetween(width / height, 0.8, 1.4);
    }
    // An eye at each side of the head, near its edge
    const head = onKoi(pose, HEAD);
    const eyes = pose.all(".rs-ki-pupil").map((eye) => boxOf(onKoi(pose, eye)));
    expect(eyes.map(({ x }) => Math.sign(x - 50))).toEqual([-1, 1]);
    for (const eye of pose.all(".rs-ki-iris,.rs-ki-pupil"))
      for (const part of pose.all(".rs-ki-body path,.rs-ki-pale,.rs-ki-hi path"))
        expect(isOver(eye, part)).toBe(true);
    for (const { x, y } of eyes) {
      expectBetween(share(y), 0.06, 0.14);
      const edge = head.filter((at) => Math.sign(at[0] - 50) === Math.sign(x - 50));
      expect(distanceTo(edge, [x, y])).toBeLessThan(2.5);
    }
    // The barbels: two on each side of the mouth, short, that stand out forward and to the side
    const barbels = strokesOf(pose.all(".rs-ki-barbel")[0]);
    expect(pose.seen(".rs-ki-barbel", "stroke", "rest")).toBe(true);
    const ends = barbels.map((line) => [line[0], line.at(-1)] as [Point, Point]);
    expect(ends.map(([, tip]) => Math.sign(tip[0] - 50))).toEqual([-1, 1, -1, 1]);
    for (const [root, tip] of ends) {
      expect([isInside(root, head), isInside(tip, head)]).toEqual([true, false]);
      expect(distanceTo(head, tip)).toBeGreaterThan(2);
      expect(distance(root, tip)).toBeLessThan(body.height / 12);
      expect(tip[1]).toBeLessThan(root[1]);
      expect(Math.abs(tip[0] - 50)).toBeGreaterThan(Math.abs(root[0] - 50) + 1.5);
    }
    const back = boxOf(onKoi(pose, ".rs-ki-dorsal"));
    const thick = strokeWidth(pose, pose.all(".rs-ki-dorsal")[0] as Element, "rest");
    expect(back.x).toBeCloseTo(50, 1);
    expect(back.width + thick).toBeLessThan(body.width / 8);
    expectBetween(share(back.top), 0.35, 0.45);
    expectBetween(share(back.bottom), 0.6, 0.75);
    // The tail: narrower than the trunk, also in the beats, and at its middle shorter than at its two tips
    const tail = onKoi(pose, TAIL);
    const drawn = boxOf(strokesOf(pose.all(TAIL)[0]).flat()).width;
    for (const time of timesOf("swim-round", 0.1))
      expect(drawn * scaleOf(pose.own(TAIL, time))).toBeLessThan(body.width * 0.6);
    const notch = crossings(tail, "x", 50).at(-1) as number;
    for (const at of [47, 53]) expect(crossings(tail, "x", at).at(-1)).toBeGreaterThan(notch + 4);
  });

  it("FR-003: swim-round: it glides with a straight body, and both fins stay spread, also at rest", () => {
    const pose = scene("swim-round");
    for (const time of [...range(0.2, 0.6, 0.05), ...range(3.2, 3.6, 0.05), "rest" as const])
      for (const joint of jointsOf(pose))
        expect(Math.abs(bendAt(pose, joint, time)), `at ${time}`).toBeLessThan(1);
    for (const time of timesOf("swim-round", 0.1))
      for (const side of reach(pose, time)) expect(side, `at ${time}`).toBeGreaterThan(11);
    const [from, to] = [0.2, 0.6].map((time) => pose.point(KOI, [50, 48], time));
    expect(distance(from as Point, to as Point)).toBeGreaterThan(3);
    for (const ring of pose.all(".rs-ki-ring circle")) expect(isSeen(pose, ring)).toBe(false);
  });

  it("FR-004: swim-round: the head turns first, the C runs back to the tail, and the tail flips past the middle", () => {
    const pose = scene("swim-round");
    for (const start of [0, 3]) {
      const turn = range(start + 0.6, start + 2.2, 0.02);
      const peaks = jointsOf(pose).map((joint) => maxBy(turn, (t) => bendAt(pose, joint, t)));
      expectInOrder(peaks);
      // A C: all joints bent to one side, a quarter turn and more in all
      const most = maxBy(turn, (t) => bend(pose, t));
      expect(bend(pose, most)).toBeGreaterThan(100);
      for (const joint of jointsOf(pose)) expect(bendAt(pose, joint, most)).toBeGreaterThan(5);
      // When the head has turned by a quarter, the tail still points along the old line
      const old = heading(pose, start + 0.6);
      const quarter = turn.find((t) => turnBetween(old, heading(pose, t)) < -90) as number;
      const tail = heading(pose, quarter) + bend(pose, quarter);
      expect(Math.abs(turnBetween(old, tail))).toBeLessThan(30);
      expect(Math.min(...turn.map((t) => bend(pose, t)))).toBeLessThan(-20);
    }
  });

  it("FR-005: swim-round: the tail beats to both sides, less and less", () => {
    const pose = scene("swim-round");
    for (const start of [0, 3]) {
      const beats = range(start + 2.05, start + 3.2, 0.01);
      const side = (t: number) => Math.sign(Math.round(bend(pose, t) / 2));
      const sides = runs(beats, side).filter(({ is }) => is !== 0);
      expect(sides.map(({ is }) => is)).toEqual([-1, 1, -1]);
      const most = ({ from, to }: { from: number; to: number }) =>
        Math.max(...range(from, to, 0.01).map((t) => Math.abs(bend(pose, t))));
      expectStrictlyDecreasing(sides.map(most));
      // The wave runs to the tail
      const tail = jointsOf(pose).slice(4);
      expectInOrder(tail.map((joint) => minBy(beats, (t) => bendAt(pose, joint, t))));
    }
  });

  it("FR-006: swim-round: two like halves make one round to the left, nose first and through the bend", () => {
    const pose = scene("swim-round");
    const shoulder = (time: number) => pose.point(KOI, [50, 48], time);
    let turned = 0;
    for (const time of moments(6, 0.05)) {
      const step = turnBetween(heading(pose, time), heading(pose, time + 0.05));
      expect(step, `turn at ${time}`).toBeLessThan(0.01);
      turned += step;
      const [there, opposite] = [shoulder(time), shoulder((time + 3) % 6)];
      expect(distance(there, [100 - opposite[0], 100 - opposite[1]])).toBeLessThan(0.5);
      const course = slopeOf(there, shoulder(time + 0.02)) + 90;
      const slip = Math.abs(turnBetween(heading(pose, time + 0.01), course));
      expect(slip, `on its course at ${time}`).toBeLessThan(6);
      expect(jolt(shoulder, time), `no corner at ${time}`).toBeLessThan(1.5);
    }
    expect(turned).toBeCloseTo(-360, 0);
  });

  it("FR-007: swim-round: rings spread and fade where the tail swept in the bend, clear of the koi", () => {
    const pose = scene("swim-round");
    const rings = pose.all(".rs-ki-ring");
    expect(rings).toHaveLength(2);
    for (const [i, ring] of rings.entries()) {
      const clear = (t: number) => pose.opacity(ring, t);
      // Six seconds from the start of a bend, also over the end of the cycle
      const seen = range(i * 3 + 0.6, i * 3 + 6.55, 0.05).filter((t) => clear(t) > 0.05);
      const [first, last] = [seen[0], seen.at(-1)] as [number, number];
      expectBetween(first - i * 3, 1.4, 1.6);
      const start = pose.box(ring, first);
      const past = range(first - 0.2, first, 0.02).flatMap((t) => outline(pose, TAIL, t));
      expect(distanceTo(past, middleOf(start))).toBeLessThan(5);
      expect(pose.box(ring, last).width).toBeGreaterThan(start.width + 15);
      expect(Math.max(...seen.map(clear))).toBeCloseTo(1);
      expect(clear(last)).toBeLessThan(0.2);
      for (const time of seen) {
        const { x, y, width } = pose.box(ring, time);
        const gap = distanceTo(pose.strokes(KOI, time).flat(), [x, y]) - width / 2;
        expect(gap, `at ${time}`).toBeGreaterThan(3);
      }
    }
  });

  it("FR-008: hover: it stays in place, both fins open and turn edge-on together, and the tail sways", () => {
    const pose = scene("hover");
    const times = moments(4.8, 0.05);
    const places = boxOf(times.map((time) => pose.point(KOI, [50, 48], time)));
    const { height } = boxOf(onKoi(pose, ".rs-ki-body path"));
    expect(Math.max(places.width, places.height)).toBeLessThan(height / 10);
    const broad = (time: number) => finsOf(pose, time % 4.8).map(breadth);
    /** How far back the tip of each fin is. */
    const tips = (time: number) =>
      finsOf(pose, time % 4.8).map((fin) => farthest(fin, fin[0] as Point)[1]);
    for (const time of times)
      for (const [left, right] of [broad(time), tips(time)])
        expect(left, `at ${time}`).toBeCloseTo(right as number, 1);
    // Open while they go back, edge-on while they come forward
    const step = (time: number) => (tips(time + 0.05)[0] as number) - (tips(time)[0] as number);
    const [back, forward] = [times.filter((t) => step(t) > 1), times.filter((t) => step(t) < -1)];
    expect(Math.min(back.length, forward.length)).toBeGreaterThan(5);
    const mean = (some: number[]) =>
      some.reduce((sum, t) => sum + (broad(t)[0] as number), 0) / some.length;
    expect(mean(back)).toBeGreaterThan(1.5 * mean(forward));
    expect(Math.min(...times.map((t) => broad(t)[0] as number))).toBeLessThan(4.5);
    const tail = times.map((t) => boxOf(onKoi(pose, TAIL, t)).x);
    expect(Math.min(...tail)).toBeLessThan(47);
    expect(Math.max(...tail)).toBeGreaterThan(53);
    expect(runs(tail, (x) => x > 50).length).toBeLessThan(6);
    // At rest: straight, the fins spread, pointing another way than in the round
    for (const joint of jointsOf(pose)) expect(bendAt(pose, joint, "rest")).toBeCloseTo(0);
    for (const side of reach(pose, "rest")) expect(side).toBeGreaterThan(11);
    expect(heading(pose, "rest")).toBeLessThan(heading(scene("swim-round"), "rest") - 60);
  });

  it("FR-009: the pieces of the trunk stay joined in every bend, and the fins at their roots", () => {
    for (const behavior of BEHAVIORS) {
      const pose = scene(behavior);
      const pieces = pose.all(TRUNK);
      expect(pieces).toHaveLength(8);
      const { x, top } = boxOf(strokesOf(pose.all(TAIL)[0]).flat());
      const roots = rootsOf(pose, "rest");
      for (const time of timesOf(behavior, 0.1)) {
        const lines = pieces.map((piece) => outline(pose, piece, time));
        for (const [i, piece] of pieces.slice(1).entries()) {
          // The corners at the end of the piece before stay on the half circle this one begins with
          const [left, y] = (strokesOf(piece)[0] as Point[])[0] as Point;
          for (const side of [left, 100 - left]) {
            const corner = pose.point(pieces[i] as Element, [side, y], time);
            for (const line of [lines[i], lines[i + 1]] as Point[][])
              expect(distanceTo(dense(line), corner), `joint ${i} at ${time}`).toBeLessThan(0.55);
          }
        }
        expect(isInside(pose.point(TAIL, [x, top], time), lines.at(-1) as Point[])).toBe(true);
        const front = onKoi(pose, HEAD, time);
        const now = rootsOf(pose, time);
        expect(now).toHaveLength(2);
        for (const [side, root] of now.entries()) {
          for (const end of root) expect(isInside(end, front), `fin at ${time}`).toBe(true);
          expect(distance(middleOf(root), middleOf(roots[side] as Point[]))).toBeLessThan(1);
        }
      }
    }
  });

  it("FR-010: each variety has its ground and its patches, all of them, and no other's", () => {
    const parts = ["hi path:not([class])", "sumi", "shiro", "disc", "net", "pale", "base"];
    // What is seen, and what of it is red
    const shown = [
      ["kohaku", /^hi/, ".rs-ki-hi path"],
      ["sanke", /^hi|sumi/, ".rs-ki-hi path"],
      ["showa", /^hi|shiro|base/, ".rs-ki-hi path"],
      ["tancho", /disc/, ".rs-ki-disc"],
      ["ogon", /net/, ""],
      ["asagi", /net|pale|base/, ".rs-ki-base"],
    ] as const;
    const look = (morph: string) => painter(setup({ morph: morph as KoiMorph }).frame);
    for (const [morph, kinds, red] of shown) {
      const pose = scene("swim-round", { morph });
      const paint = look(morph);
      for (const part of parts)
        for (const one of pose.all(`.rs-ki-${part}`))
          expect(isSeen(pose, one), `${part} of ${morph}`).toBe(kinds.test(part));
      for (const line of pose.all(".rs-ki-dorsal")) expect(isSeen(pose, line), morph).toBe(true);
      expect(channelSum(paint(".rs-ki-dorsal")), morph).toBeGreaterThan(550);
      // The outline is seen on a white and on a dark page
      for (const page of ["#ffffff", "#0d1117"])
        expect(contrast(paint(".rs-ki-rim"), page)).toBeGreaterThan(3);
      if (!red) continue;
      const [r, g, b] = channels(paint(red));
      expect(r - Math.max(g, b), morph).toBeGreaterThan(150);
    }
    const sum = (morph: string, ...on: string[]) => channelSum(look(morph)(...on));
    for (const morph of ["kohaku", "sanke", "tancho"])
      expect(sum(morph, ".rs-ki-body"), morph).toBeGreaterThan(700);
    expect(sum("showa", ".rs-ki-shiro")).toBeGreaterThan(700);
    expect(sum("showa", ".rs-ki-body", ".rs-ki-base")).toBeLessThan(150);
    expect(sum("sanke", ".rs-ki-sumi")).toBeLessThan(150);
    const [r, g, b] = channels(look("ogon")(".rs-ki-body"));
    expectStrictlyDecreasing([r, g + 40, b + 140]);
    const [cold, , blue] = channels(look("asagi")(".rs-ki-body"));
    expect(blue - cold).toBeGreaterThan(60);
    expect(sum("ogon", ".rs-ki-net")).toBeGreaterThan(sum("ogon", ".rs-ki-body") + 80);
    for (const part of [".rs-ki-net", ".rs-ki-pale"])
      expect(sum("asagi", part)).toBeGreaterThan(sum("asagi", ".rs-ki-body") + 150);
    // The bases of the fins lie in the fins, or under the head
    const pose = scene("swim-round", { morph: "asagi" });
    for (const [side, root] of pose.all(".rs-ki-base").entries())
      for (const at of onKoi(pose, root)) {
        const on = [finsOf(pose, "rest")[side] as Point[], onKoi(pose, HEAD)];
        expect(on.some((shape) => isInside(at, shape))).toBe(true);
      }
    // The disc of the tancho: round, in the middle of the head, as wide as the space between the eyes
    const spot = boxOf(onKoi(scene("swim-round", { morph: "tancho" }), ".rs-ki-disc"));
    const eyes = boxOf(pose.all(".rs-ki-iris").map((eye) => middleOf(onKoi(pose, eye))));
    expect(spot.width).toBeCloseTo(spot.height, 1);
    expect(spot.x).toBeCloseTo(50, 1);
    expectBetween(spot.width / eyes.width, 0.8, 1.1);
    expectBetween(eyes.y, spot.top + 1, spot.y);
  });

  it("FR-010: patches, disc and net lie on the trunk in every bend, and the dorsal fin bends at its joints", () => {
    const looks = ["kohaku", "sanke", "showa", "tancho", "asagi"].map((morph) => ({ morph }));
    for (const props of [...looks, { morph: "showa", ...MONO }])
      for (const behavior of BEHAVIORS) {
        const pose = scene(behavior, props);
        const parts = pose.all(PATTERNS).filter((part) => isSeen(pose, part));
        expect(parts.length).toBeGreaterThan(0);
        for (const part of parts)
          expect(pose.all(TRUNK).every((piece) => isOver(part, piece))).toBe(true);
        for (const time of timesOf(behavior, 0.3)) {
          const pieces = pose.all(TRUNK).map((piece) => outline(pose, piece, time));
          const lies = (at: Point) =>
            pieces.some((piece) => isInside(at, piece) || distanceTo(piece, at) < 0.6);
          for (const part of parts)
            expect(pose.strokes(part, time).flat().every(lies), `at ${time}`).toBe(true);
          const back = pose.all(".rs-ki-dorsal").map((line) => outline(pose, line, time));
          for (const [i, joint] of jointsOf(pose).slice(1, 4).entries())
            expect(distance(back[i]?.at(-1) as Point, jointOf(pose, joint, time))).toBeCloseTo(0);
        }
      }
  });

  it("FR-011: in mono an ink koi with few, short paper patches inside it, and rings around the eyes", () => {
    const looks = [
      ["kohaku", ".rs-ki-hi path", 1],
      ["sanke", ".rs-ki-hi path", 1],
      ["showa", ".rs-ki-hi path", 2],
      ["tancho", ".rs-ki-disc", 1],
      ["asagi", ".rs-ki-net", 8],
      ["ogon", ".rs-ki-net", 8],
    ] as const;
    for (const [morph, patches, count] of looks) {
      const pose = scene("swim-round", { morph, ...MONO });
      const paint = painter(setup({ morph, ...MONO }).frame);
      expect(paint(".rs-ki-body", ".rs-ki-rim", ".rs-ki-fin", ".rs-ki-pupil")).toBe(MONO.color);
      expect(paint(".rs-ki-iris")).toBe(MONO.secondaryColor);
      expect(paint(patches)).toBe(morph === "ogon" ? MONO.color : MONO.secondaryColor);
      for (const [i, pupil] of pose.all(".rs-ki-pupil").entries()) {
        const ring = onKoi(pose, pose.all(".rs-ki-iris")[i] as Element);
        for (const at of onKoi(pose, pupil)) expect(isInside(at, ring, 0.3)).toBe(true);
      }
      // No other patch is seen, and no dorsal fin
      const seen = pose.all(PATTERNS).filter((part) => isSeen(pose, part));
      expect(seen.filter((part) => !part.matches(".rs-ki-pale"))).toHaveLength(count);
      const kind = seen.filter((part) => part.matches(patches));
      expect(kind, morph).toHaveLength(count);
      if (count > 2) continue;
      const pieces = pose.all(TRUNK).map((piece) => onKoi(pose, piece));
      for (const part of seen) {
        const patch = onKoi(pose, part);
        expect(boxOf(patch).height).toBeLessThan(boxOf(onKoi(pose, ".rs-ki-body path")).height / 8);
        // Ink on both sides of it, nearly half of the trunk or more
        for (const [x, y] of patch) {
          const edges = pieces.flatMap((piece) => crossings(piece, "y", y));
          const half = Math.max(...edges) - 50;
          expect(Math.abs(x - 50), `${morph} at ${y}`).toBeLessThan(half * 0.55);
        }
      }
    }
  });
});
