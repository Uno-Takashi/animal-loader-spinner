import { describe, expect, it } from "vitest";
import {
  FRESHWATER_ANGELFISH_INFO,
  type FreshwaterAngelfishMorph,
  FreshwaterAngelfishSpinner,
} from "../../src/fishes/freshwater-angelfish";
import { describeSpinnerContract } from "../contract";
import {
  MONO,
  channelSum,
  channels,
  chroma,
  contrast,
  expectStrictlyDecreasing,
  spinnerSetup,
} from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  colorAt,
  dense,
  distance,
  distanceTo,
  gapBetween,
  isInside,
  isOver,
  jolt,
  maxBy,
  minBy,
  moments,
  outline,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
  spread,
} from "../pose";

const setup = spinnerSetup(FreshwaterAngelfishSpinner);
const CYCLES = { turn: 6, "tend-eggs": 6 } as const;
type Behavior = keyof typeof CYCLES;
const MORPHS: FreshwaterAngelfishMorph[] = ["silver", "gold", "black", "marble", "koi"];
const scene = (behavior: Behavior = "turn", props = {}) =>
  poseOf(setup({ behavior, ...props }).frame);
const TIMES = moments(6, 0.05);

const [HEAD, REAR, TAIL, CORE] = [".rs-an-head", ".rs-an-rear", ".rs-an-tail", ".rs-an-core"];
const [BODY, FIN, MASK] = [".rs-an-body", ".rs-an-fin", ".rs-an-mask"];
const BAR = ".rs-an-bar:not(.rs-an-mask)";
const [IRIS, PUPIL, GLINT, PEC] = [".rs-an-iris", ".rs-an-pupil", ".rs-an-glint", ".rs-an-pec"];
const [LIP, CROWN] = [".rs-an-lip", ".rs-an-crown"];
const [VEIN, BLOT, DAB] = [".rs-an-vein", ".rs-an-blot", ".rs-an-dab"];
/** The shapes the body is made of without its fins. */
const TRUNK = [HEAD, REAR, CORE].map((part) => `${part} ${BODY}`);

const must = <T,>(value: T | undefined): T => {
  expect(value).toBeDefined();
  return value as T;
};
/** The boxes of the parts that are painted, from left to right; a part drawn twice at one place counts once. */
const seenOf = (pose: Pose, selector: string, time: Time) => {
  const boxes = pose.all(selector).flatMap((part) => pose.painted(part, time) ?? []);
  const places = new Map(boxes.map((box) => [JSON.stringify(box), box]));
  return [...places.values()].sort((a, b) => a.x - b.x);
};
/** The box around everything a selector finds that is painted. */
const shown = (pose: Pose, selector: string, time: Time) => {
  const boxes = seenOf(pose, selector, time);
  expect(boxes, `${selector} at ${time}`).not.toEqual([]);
  const corners = [
    boxes.map((b): Point => [b.left, b.top]),
    boxes.map((b): Point => [b.right, b.bottom]),
  ];
  return boxOf(corners.flat());
};
const trunkOf = (pose: Pose, time: Time) => shown(pose, TRUNK.join(), time);
const inTrunk = (pose: Pose, point: Point, time: Time) =>
  TRUNK.flatMap((part) => pose.strokes(part, time)).some((shape) => isInside(point, shape));
/** How far a part has turned: 1 it lies to the right as at rest, 0 it is seen from its edge, -1 to the left. */
const turned = (pose: Pose, part: string, time: Time) => pose.own(part, time)[0];
/** The first time from `from` on at which something is so. */
const first = (from: number, is: (time: number) => boolean) =>
  range(from, from + 3, 0.02).find(is) ?? Number.NaN;
/** The two threads, each as its pieces from the root to the tip. */
const threadsOf = (pose: Pose) =>
  [0, 4].map((from) => pose.all(".rs-an-thread").slice(from, from + 4));
/** The top or the bottom edge of a piece of a thread. */
const edgeOf = (pose: Pose, piece: Element | undefined, end: "top" | "bottom", time: Time) => {
  const points = outline(pose, must(piece), time);
  const y = boxOf(points)[end];
  return [boxOf(points.filter((p) => Math.abs(p[1] - y) < 0.1)).x, y] as Point;
};
const expectBetween = (value: number, from: number, to: number, what = "") => {
  expect(value, what).toBeGreaterThan(from);
  expect(value, what).toBeLessThan(to);
};

describe("Freshwater angelfish", () => {
  describeSpinnerContract(FreshwaterAngelfishSpinner, FRESHWATER_ANGELFISH_INFO, {
    spec: "134-freshwater-angelfish",
    scientificName: "Pterophyllum scalare",
    behaviors: CYCLES,
    morphs: MORPHS,
    primary: "body",
    secondary: "bar",
    sameColorAs: { marble: "silver" }, // silver with streaks instead of bars
    paper: ["bar", "iris", "glint", "hem"],
    paperOf: { black: ["iris", "glint", "hem"] },
  });

  it("FR-001: a body longer than high with swept sails, taller than long with them, facing right", () => {
    for (const behavior of Object.keys(CYCLES) as Behavior[])
      for (const time of [0, "rest"] as Time[]) {
        const pose = scene(behavior);
        const fish = shown(pose, `.rs-an-fish ${FIN},.rs-an-fish ${BODY}`, time);
        expectBetween(fish.height / fish.width, 1.2, 1.6);
        const trunk = trunkOf(pose, time);
        expectBetween(trunk.height / trunk.width, 0.8, 0.95);
        // The snout is the foremost point, half way up and narrow; mouth and eye are level with it
        const head = outline(pose, `${HEAD} ${BODY}`, time);
        const snout = maxBy(head, ([x]) => x);
        expect(snout[0]).toBeCloseTo(fish.right, 0);
        expectBetween((snout[1] - trunk.top) / trunk.height, 0.4, 0.6);
        expect(boxOf(head.filter(([x]) => x > snout[0] - 2)).height).toBeLessThan(6);
        const eye = must(seenOf(pose, IRIS, time)[0]);
        for (const { y } of [eye, must(pose.painted(`${HEAD} ${LIP}`, time))])
          expect(Math.abs(y - snout[1])).toBeLessThan(2.5);
        expect(isInside([eye.x, eye.top - 2], head), "a forehead above the eye").toBe(true);
        // The sails reach above and below the body, their tips behind it but not behind the tail fin
        const tail = shown(pose, `${TAIL} ${FIN}`, time);
        const sails = pose.strokes(`${REAR} ${FIN}`, time).flat();
        for (const tip of [minBy(sails, ([, y]) => y), maxBy(sails, ([, y]) => y)]) {
          expect(Math.abs(tip[1] - trunk.y)).toBeGreaterThan(trunk.height * 0.75);
          expectBetween(tip[0], tail.left + 3, trunk.left);
        }
        expect(tail.left).toBeLessThan(trunk.left - 15);
      }
  });

  it("FR-002: two threads hang from the breast, in one piece, thinner to the tip, as low as the anal fin", () => {
    for (const behavior of Object.keys(CYCLES) as Behavior[]) {
      const pose = scene(behavior);
      const ends = (time: Time) =>
        threadsOf(pose).map((thread) => edgeOf(pose, thread[3], "bottom", time)[0]);
      for (const time of [0, "rest"] as Time[])
        expect(spread(ends(time)), `two threads at ${time}`).toBeGreaterThan(5);
      for (const thread of threadsOf(pose)) {
        expect(thread).toHaveLength(4);
        for (const time of [0, 1.4, 3, 4.4]) {
          expect(inTrunk(pose, edgeOf(pose, thread[0], "top", time), time), `${time}`).toBe(true);
          const anal = boxOf(must(pose.strokes(`${REAR} ${FIN}`, time)[1]));
          const [, tip] = edgeOf(pose, thread[3], "bottom", time);
          expectBetween((tip - anal.top) / anal.height, 0.9, 1.15, `tip at ${time}`);
        }
        for (const time of TIMES)
          for (const [i, piece] of thread.slice(1).entries()) {
            const end = edgeOf(pose, thread[i], "bottom", time);
            expect(distance(edgeOf(pose, piece, "top", time), end)).toBeLessThan(0.6);
          }
        const [root, , , tip] = thread.map((piece) => {
          const line = outline(pose, piece, "rest");
          return boxOf(line.filter(([, y]) => y < boxOf(line).top + 0.1)).width;
        });
        expect(must(root)).toBeLessThan(4);
        expect(must(tip)).toBeLessThan(must(root) * 0.7);
      }
    }
  });

  it("FR-003: four dark bars on top, from the eye to the root of the tail, and a red eye", () => {
    const { frame } = setup();
    const [pose, paint] = [poseOf(frame), painter(frame, 0)];
    const bar = paint(BAR);
    /** The dark stretches on a level line, left to right. */
    const dark = (y: number) =>
      runs(range(5, 85, 0.25), (x) => colorAt(pose, [x, y], 0) === bar)
        .filter(({ is }) => is)
        .map((bar): Point => [bar.from, bar.to]);
    const trunk = trunkOf(pose, 0);
    const [from, to] = must(dark(41)[0]);
    expect(Math.abs(to - trunk.left)).toBeLessThan(3);
    expect(to - from).toBeGreaterThan(1);
    const [third, second, ...more] = dark(33) as [Point, Point, Point];
    expect(more).toHaveLength(1);
    expectBetween(second[0], trunk.x - 5, trunk.x + 5);
    expectBetween(third[1], trunk.left + 4, second[0] - 5);
    // The first one is seen above and below the eye, the third one into both sails
    const eye = must(seenOf(pose, IRIS, 0)[0]);
    const crosses = (y: number, [left, right]: Point) =>
      dark(y).some((bar) => bar[1] > left && bar[0] < right);
    for (const y of [eye.top - 3, eye.bottom + 3])
      expect(crosses(y, [eye.left - 4, eye.right]), `${y}`).toBe(true);
    for (const y of [trunk.top - 4, trunk.bottom + 5]) expect(crosses(y, third), `${y}`).toBe(true);
    const [red, ...others] = channels(paint(IRIS));
    expect(red).toBeGreaterThan(2 * Math.max(...others));
    expect(colorAt(pose, [eye.x, eye.bottom - 1], 0)).toBe(paint(IRIS));
  });

  it("FR-004: the head turns first, then the rear, and the tail fin opens last; the threads trail", () => {
    const pose = scene();
    for (const start of [0, 3]) {
      const side = start === 0 ? 1 : -1;
      for (const share of [0.9, 0, -0.95]) {
        const when = (part: string) =>
          first(start, (now) => turned(pose, part, now) * side < share);
        expect(when(REAR) - when(HEAD), `${share}`).toBeGreaterThan(0.19);
        expect(when(TAIL) - when(REAR), `${share}`).toBeGreaterThan(0.09);
      }
      // The tail fin is behind the body until that is four fifths open
      const out = (time: number) =>
        seenOf(pose, `${TAIL} ${FIN}`, time).some((fin) => fin.width > 0.5);
      const gone = first(start + 1.3, (time) => !out(time));
      const back = first(gone, out);
      expect(back - gone).toBeGreaterThan(0.4);
      expect(trunkOf(pose, back).width).toBeGreaterThan(trunkOf(pose, 0).width * 0.8);
    }
    // Each piece of a thread leans back most a little after the one before it
    for (const thread of threadsOf(pose)) {
      const late = thread.map((piece) =>
        minBy(range(2, 7.98, 0.02), (time) => pose.own(piece.parentElement as Element, time)[2]),
      );
      expectStrictlyDecreasing([...late].reverse());
      expectBetween(must(late[3]) - must(late[0]), 0.45, 1);
    }
  });

  it("FR-005: it shows a narrow face with two eyes and both pectoral fins, and never vanishes", () => {
    const pose = scene();
    for (const start of [0, 3]) {
      const time = start + 1.32;
      expectBetween(trunkOf(pose, time).width, 12, trunkOf(pose, 0).width * 0.4);
      const eyes = seenOf(pose, IRIS, time);
      expect(eyes).toHaveLength(2);
      expectBetween(spread(eyes.map(({ x }) => x)), 7, 14);
      const mouth = shown(pose, LIP, time);
      expect(mouth.x).toBeCloseTo(boxOf(eyes.map(({ x, y }) => [x, y])).x, 0);
      for (const eye of eyes) expectBetween(mouth.y, eye.y, eye.bottom);
      // The bars belong to the sides: none is seen in the face
      const bar = painter(setup().frame)(BAR);
      for (const y of range(28, 56, 4))
        for (const x of range(mouth.x - 2, mouth.x + 2))
          expect(colorAt(pose, [x, y], time), `${x}, ${y}`).not.toBe(bar);
      // The second eye comes and goes at the far edge of the head
      for (const now of range(start + 1, start + 1.7, 0.02)) {
        const places = seenOf(pose, IRIS, now).map(({ x }) => x);
        if (places.length > 1) expect(spread(places), `${now}`).toBeGreaterThan(5);
      }
      // Both fins are held out around the front view: the far one past the head, painted behind it
      for (const now of range(start + 1.04, start + 1.64, 0.1)) {
        const fins = seenOf(pose, PEC, now);
        expect(fins, `${now}`).toHaveLength(2);
        for (const fin of fins) expect(fin.width, `${now}`).toBeGreaterThan(11);
        const [trunk, both] = [trunkOf(pose, now), shown(pose, PEC, now)];
        const past = [both.right - trunk.right, trunk.left - both.left];
        expect(past[now < time === (start === 0) ? 0 : 1], `${now}`).toBeGreaterThan(8);
      }
    }
    for (const time of TIMES) expect(trunkOf(pose, time).width, `${time}`).toBeGreaterThan(12);
    // A fin on the far side folds away behind the body, its root covered, not in the open water
    const far = pose.all(`.rs-an-back ${PEC}`);
    expect(far).toHaveLength(2);
    for (const fin of far) {
      expect(isOver(must(pose.all(`${HEAD} ${BODY}`)[0]), fin)).toBe(true);
      const folding = TIMES.filter((time) => (pose.painted(fin, time)?.width ?? 99) < 11);
      expect(folding.length).toBeGreaterThan(3);
      for (const at of folding) expect(inTrunk(pose, pose.point(fin, [0, 0], at), at)).toBe(true);
    }
  });

  it("FR-006: on the other side everything is on its right side, lit from above, with one eye", () => {
    const pose = scene();
    const order = (time: number) =>
      [LIP, IRIS, PEC, `${REAR} ${BAR}`, `${TAIL} ${MASK}`, `${TAIL} ${FIN}`].map((part) => {
        const boxes = seenOf(pose, part, time);
        expect(boxes, `${part} at ${time}`).toHaveLength(1);
        return must(boxes[0]).x;
      });
    const [right, left] = [order(0), order(3)];
    expectStrictlyDecreasing(right);
    expectStrictlyDecreasing([...left].reverse());
    for (const [i, x] of right.entries()) expect(x + must(left[i])).toBeCloseTo(100, 0);
    for (const time of [0, 3]) {
      const fin = shown(pose, PEC, time);
      expect(colorAt(pose, [fin.x, fin.y], time)).toBe(painter(setup().frame)(PEC));
    }
    for (const eye of pose.all(".rs-an-eye")) {
      const [iris, pupil, glint] = [...eye.children] as [Element, Element, Element];
      for (const time of TIMES) {
        const [dark, light] = [pose.box(pupil, time), pose.box(glint, time)];
        expect(light.y, `${time}`).toBeLessThan(dark.y - 1);
        expect(light.x, `${time}`).toBeCloseTo(dark.x, 1);
      }
      expect(isOver(pupil, iris) && isOver(glint, pupil)).toBe(true);
      // It stays on its bar while the head turns, and comes to rest softly
      const mask = eye.closest(".rs-an-side")?.querySelector(MASK);
      if (!mask) continue;
      for (const time of TIMES) {
        const [bar, [x]] = [pose.painted(mask, time), pose.point(eye, [0, 0], time)];
        if (bar && bar.width > 2.5) expectBetween(x, bar.left - 0.5, bar.right + 0.5, `${time}`);
      }
      const still = (time: number) => Math.abs(turned(pose, HEAD, time)) === 1;
      const stop = first(eye.closest(".rs-an-far") ? 2 : 5, still);
      expect(jolt((time) => pose.point(eye, [0, 0], time), stop)).toBeLessThan(6);
    }
  });

  it("FR-007: back as it came, from the side for more than half of the time, sails never doubled", () => {
    const pose = scene();
    for (const time of moments(3, 0.15))
      for (const part of [HEAD, REAR, TAIL]) {
        const there = turned(pose, part, time);
        expect(turned(pose, part, time + 3), `${part} at ${time}`).toBeCloseTo(-there, 1);
      }
    const side = TIMES.filter((time) => trunkOf(pose, time).width > 0.75 * trunkOf(pose, 0).width);
    expect(side.length / TIMES.length).toBeGreaterThan(0.5);
    for (const blade of pose.all(".rs-an-blade")) {
      expect(pose.motion(blade)?.seconds).toBeLessThan(1);
      const tilt = moments(1, 0.05).map((time) => pose.own(blade, time)[1]);
      expect(spread(tilt)).toBeGreaterThan(0.3);
    }
    const sail = [FIN, BAR, ".rs-an-ray"].map((part) => painter(setup().frame)(part));
    for (const time of [1.4, 1.5, 1.56, 1.6, 1.64, 1.7, 1.8, 4.5, 4.56, 4.64])
      for (const y of [10, 84]) {
        const color = (x: number) => colorAt(pose, [x, y], time) ?? "";
        const sails = runs(range(30, 70, 0.4), (x) => sail.includes(color(x))).filter((s) => s.is);
        expect(sails, `${y} at ${time}`).toHaveLength(1);
      }
  });

  it("FR-008: it fans the eggs on an upright leaf and stays at them with its mouth, twice", () => {
    const pose = scene("tend-eggs");
    const [LEAF, EGGS] = [".rs-an-leaf", ".rs-an-egg"];
    const leaf = must(pose.painted(LEAF, 0));
    expect(leaf.height).toBeGreaterThan(3 * leaf.width);
    const rows = pose.strokes(EGGS, 0);
    expect(rows).toHaveLength(2);
    const blade = must(pose.strokes(LEAF, 0)[0]);
    for (const row of rows) for (const egg of dense(row)) expect(isInside(egg, blade)).toBe(true);
    expect(pose.value(EGGS, "stroke-dasharray", 0)).toMatch(/^0 /);
    for (const part of pose.all(".rs-an-plant,.rs-an-plant *"))
      expect(pose.motion(part)).toBeUndefined();
    // The mouth stays at the eggs for a second and more and moves along them; in between it keeps off the leaf
    const head = (time: number) => outline(pose, `${HEAD} ${BODY}`, time);
    const snout = (time: number) => maxBy(head(time), ([x]) => x);
    const near = (time: number) =>
      Math.min(...rows.map((row) => distanceTo(dense(row), snout(time)))) < 2;
    const visits = runs(TIMES, near).filter(({ is }) => is);
    expect(visits).toHaveLength(2);
    for (const { from, to } of visits) {
      expect(to - from).toBeGreaterThan(1);
      expect(snout(to)[1] - snout(from)[1]).toBeGreaterThan(2);
    }
    for (const time of [0, 1, 3.4, 5.7])
      expect(gapBetween(head(time), blade), `${time}`).toBeGreaterThan(2);
    for (const time of TIMES) expect(seenOf(pose, IRIS, time), `${time}`).toHaveLength(1);
    // The fin swings on its root from behind it to in front of it, in one rhythm, and is never a needle
    const [fin, oar] = [must(pose.all(PEC).at(-1)), must(pose.all(".rs-an-oar").at(-1))];
    const sweep = moments(0.75, 0.05).map((time) => {
      const box = must(pose.painted(fin, time));
      expect(Math.min(box.width, box.height), `${time}`).toBeGreaterThan(6);
      const [root] = pose.point(oar, [0, 0], time);
      return [box.left - root, box.right - root] as const;
    });
    expect(sweep.some(([left]) => left < -9) && sweep.some(([, right]) => right > 5)).toBe(true);
    expect(pose.motion(oar)?.seconds).toBe(0.75);
    expect(pose.motion(oar.firstElementChild as Element)).toBeUndefined();
  });

  it("FR-009: the morphs differ in pattern and color, and show on light and dark pages", () => {
    const shows = MORPHS.map((morph) => {
      const { frame } = setup({ morph });
      for (const page of ["#ffffff", "#0d1117"])
        expect(contrast(painter(frame)(BODY), page), morph).toBeGreaterThan(2);
      return [BAR, MASK, VEIN, BLOT].map((mark) => seenOf(poseOf(frame), mark, 0).length).join();
    });
    expect(shows).toEqual(["2,2,0,0", "0,0,0,0", "2,2,0,0", "0,0,2,0", "0,0,0,2"]);
    const of = (morph: FreshwaterAngelfishMorph) => painter(setup({ morph }).frame);
    const warm = (color: string) => channels(color)[0] - channels(color)[2];
    const yellow = (color: string) => channels(color)[1] / channels(color)[0];
    expect(warm(of("silver")(CROWN))).toBeGreaterThan(warm(of("silver")(BODY)) + 30);
    expect(warm(of("gold")(BODY))).toBeGreaterThan(120);
    expect(yellow(of("gold")(BODY))).toBeGreaterThan(yellow(of("gold")(CROWN)) + 0.1);
    for (const morph of ["gold", "koi"] as const)
      expect(warm(of(morph)(CROWN)), morph).toBeGreaterThan(180);
    for (const part of [BODY, BLOT]) expect(chroma(of("koi")(part)), part).toBeLessThan(30);
    const [black, bars] = [of("black")(BODY), of("black")(BAR)];
    expectBetween(channelSum(black), channelSum(bars), 260);
    expectBetween(contrast(black, bars), 1.3, 2);
    const marks = { silver: BAR, marble: VEIN, koi: BLOT } as const;
    for (const [morph, mark] of Object.entries(marks) as ["silver", string][])
      expect(contrast(of(morph)(BODY), of(morph)(mark)), morph).toBeGreaterThan(4.5);
    // The streaks run into each other, and on into the sails and the tail fin
    const marble = scene("turn", { morph: "marble" });
    const [rear, front] = [`${REAR} ${VEIN}`, `.rs-an-near ${VEIN}`];
    expect(gapBetween(outline(marble, rear, 0), outline(marble, front, 0))).toBe(0);
    for (const part of [REAR, TAIL])
      expect(marble.painted(`${part} ${DAB}`, 0), part).toBeDefined();
  });

  it("FR-010: mono is ink with paper marks inside the outline; the leaf is only a line", () => {
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    for (const morph of MORPHS) {
      const { frame } = setup({ ...MONO, morph });
      const [pose, paint] = [poseOf(frame), painter(frame, 0)];
      expect(paint(BODY, FIN, CROWN, ".rs-an-thread", PEC, PUPIL)).toBe(ink);
      expect(paint(IRIS, GLINT, LIP)).toBe(paper);
      expect(paintOf(pose, PEC, "stroke")).toBe(paper);
      for (const part of pose.all(`${MASK},${DAB}`))
        expect(pose.seen(part, "fill", 0), morph).toBe(false);
      const eye = must(seenOf(pose, IRIS, 0)[0]);
      expect(colorAt(pose, [eye.x, eye.bottom + 3], 0), morph).toBe(ink);
      // No line across the root of the fin
      const root = pose.point(must(pose.all(PEC).at(-1)), [0, 0], 0);
      expect(colorAt(pose, root, 0), morph).toBe(ink);
    }
    for (const [morph, mark] of Object.entries({ silver: BAR, marble: VEIN, koi: BLOT }))
      expect(painter(setup({ ...MONO, morph: morph as "silver" }).frame)(mark)).toBe(paper);
    const marble = scene("turn", { ...MONO, morph: "marble" });
    const [streaks, trunk] = [shown(marble, VEIN, 0), trunkOf(marble, 0)];
    expectBetween(streaks.left, trunk.left + 2, trunk.right);
    expectBetween(streaks.top, trunk.top - 0.5, trunk.y);
    expectBetween(streaks.bottom, trunk.y, trunk.bottom + 0.5);
    const black = scene("turn", { ...MONO, morph: "black" });
    const { x, y } = must(black.painted(`${REAR} ${BAR}`, 0));
    expect(colorAt(black, [x, y], 0)).toBe(ink);
    const leaves = [MONO, {}].map((props) => scene("tend-eggs", props));
    expect(leaves.map((pose) => pose.seen(".rs-an-leaf", "fill", 0))).toEqual([false, true]);
    expect(must(leaves[0]).seen(".rs-an-leaf", "stroke", 0)).toBe(true);
  });

  it("FR-011: one fish and nothing that comes and goes", () => {
    const scenery = { turn: [], "tend-eggs": ["rs-an-leaf", "rs-an-rib", "rs-an-egg"] };
    for (const behavior of Object.keys(CYCLES) as Behavior[]) {
      const pose = scene(behavior);
      expect(pose.all(`.rs-an-fish,${TAIL},${HEAD}`)).toHaveLength(3);
      const rest = pose.all("path,circle").filter((part) => !part.closest(".rs-an-fish"));
      const seen = rest.filter((part) => TIMES.some((time) => pose.painted(part, time)));
      expect(seen.map((part) => part.getAttribute("class"))).toEqual(scenery[behavior]);
      // Not the veil form: the tail fin is shorter than the body
      const tail = must(pose.painted(`${TAIL} ${FIN}`, 0));
      expect(tail.width).toBeLessThan(trunkOf(pose, 0).width * 0.7);
    }
  });
});
