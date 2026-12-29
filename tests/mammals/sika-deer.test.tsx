import { describe, expect, it } from "vitest";
import { SIKA_DEER_INFO, SikaDeerSpinner } from "../../src/mammals/sika-deer";
import { describeSpinnerContract } from "../contract";
import { channelSum, channels, chroma, contrast, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  colorAt,
  crossings,
  dense,
  distance,
  distanceTo,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jolt,
  jointOf,
  lengthOf,
  middleOf,
  minBy,
  moments,
  outline,
  overhang,
  painter,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(SikaDeerSpinner);
const bow = poseOf(setup({ behavior: "bow" }).frame);
const eat = poseOf(setup({ behavior: "eat-leaf" }).frame);
const BOTH = [
  { behavior: "bow", pose: bow, cycle: 5, times: ["rest", ...moments(5)] as Time[] },
  { behavior: "eat-leaf", pose: eat, cycle: 6, times: ["rest", ...moments(6)] as Time[] },
] as const;
const MORPHS = ["male-summer", "female-summer", "male-winter", "female-winter"] as const;

const NOSE = ".rs-sk-h .rs-sk-dk";
const EYE = ".rs-sk-ey";
const HEAD = ".rs-sk-sk";
const JAW = ".rs-sk-j";
const TRUNK = ".rs-sk-tr";
const TAIL = ".rs-sk-ta";
const PATCH = ".rs-sk-ru";
const BORDER = ".rs-sk-bo";
const SPOTS = ".rs-sk-sp";
const NEAR_EAR = ".rs-sk-e:not(.rs-sk-e2)";
const FAR_EAR = ".rs-sk-e2";
const NEAR_ANTLER = ".rs-sk-na .rs-sk-an";
const FAR_ANTLER = ".rs-sk-h .rs-sk-fa .rs-sk-an";
const FAR_LEG = ".rs-sk-fa .rs-sk-lg";
const NEAR_LEG = ".rs-sk-lg:not(.rs-sk-fa *)";
const HOOF = ".rs-sk-dk:not(.rs-sk-k *)";
const FALLING = ".rs-sk-lf .rs-sk-le";
const HELD = ".rs-sk-q .rs-sk-le";

const part = (pose: Pose, selector: string) => pose.all(selector)[0] as Element;
const nose = (pose: Pose, t: Time) => middleOf(pose.box(NOSE, t));
const groundLine = bow.painted(".rs-sk-gr", "rest")?.top as number;
/** Base, middle and nape of the neck: the points its two pieces and the head turn on. */
const joints = (pose: Pose, t: Time) =>
  [".rs-sk-n1", ".rs-sk-n2", ".rs-sk-h"].map((piece) => pose.point(piece, [0, 0], t)) as [
    Point,
    Point,
    Point,
  ];
/** The slope of the neck from its base to the nape: -90 is upright, 0 is level, more is down. */
const neckOf = (pose: Pose, t: Time) => slopeOf(joints(pose, t)[0], joints(pose, t)[2]);
/** The slope of the face from the eye to the nose: 0 is level, 90 straight down, less than 0 above level. */
const faceOf = (pose: Pose, t: Time) => slopeOf(middleOf(pose.box(EYE, t)), nose(pose, t));
/** How far an ear is turned forward from where it is at rest. */
const earOf = (ear: string, t: Time) =>
  turnBetween(turnOf(bow.own(ear, "rest")), turnOf(bow.own(ear, t)));

type Run = { is: boolean; from: number; to: number };
type Coat = { coat: string; spots: string };
type Paint = ReturnType<typeof painter>;

describe("Sika deer", () => {
  describeSpinnerContract(SikaDeerSpinner, SIKA_DEER_INFO, {
    spec: "129-sika-deer",
    scientificName: "Cervus nippon",
    behaviors: { bow: 5, "eat-leaf": 6 },
    morphs: ["male-summer", "female-summer", "male-winter", "female-winter"],
    primary: "body",
    secondary: "spot",
    paper: ["spot", "light", "eye"],
    paperOf: { "male-winter": ["light", "eye"], "female-winter": ["light", "eye"] },
    sameColorAs: { "female-summer": "male-summer" }, // both sexes have the same summer coat
    leavesFrame: ".rs-sk-lf", // the leaf falls in from above
  });

  it("FR-001: it stands from the side, the head to the right and the tail to the left", () => {
    for (const { pose, times } of BOTH)
      for (const t of times) expect(nose(pose, t)[0]).toBeGreaterThan(pose.box(TAIL, t).right + 45);
  });

  it("FR-001: four separate hooves stand on the ground, level, and never move", () => {
    for (const { behavior, pose, times } of BOTH) {
      expect(pose.all(HOOF)).toHaveLength(4);
      for (const hoof of pose.all(HOOF)) {
        const boxes = times.map((t) => pose.box(hoof, t));
        expect(spread(boxes.map(({ x }) => x)), behavior).toBeCloseTo(0, 5);
        expect(spread(boxes.map(({ bottom }) => bottom)), behavior).toBeCloseTo(0, 5);
        const { bottom } = pose.box(hoof, "rest");
        expect(groundLine - bottom).toBeGreaterThanOrEqual(0);
        expect(groundLine - bottom).toBeLessThan(0.8);
        const sole = outline(pose, hoof, "rest").filter(([, y]) => y > bottom - 0.05);
        expect(spread(sole.map(([x]) => x))).toBeGreaterThan(4);
        for (const other of pose.all(HOOF).filter((one) => one !== hoof))
          expect(
            gapBetween(outline(pose, hoof, "rest"), outline(pose, other, "rest")),
          ).toBeGreaterThan(1);
      }
    }
  });

  it("FR-002: slender legs, longer than the trunk is deep, with a hock behind on the hind legs", () => {
    const trunk = bow.box(TRUNK, "rest");
    expect(groundLine - trunk.bottom).toBeGreaterThan(trunk.height * 1.1);
    const legs = bow.all(".rs-sk-lg");
    expect(legs).toHaveLength(4);
    for (const leg of legs) {
      const line = outline(bow, leg, "rest");
      const { bottom } = boxOf(line);
      const shin = boxOf(dense(line).filter(([, y]) => y > bottom - 8 && y < bottom - 1));
      expect(shin.width).toBeLessThan(trunk.height * 0.2);
    }
    const hindLegs = legs.filter((leg) => bow.box(leg, "rest").x < trunk.x);
    expect(hindLegs).toHaveLength(2);
    for (const leg of hindLegs) {
      // The rear edge from the belly to the hoof: in at the thigh, out at the hock, in again at the hoof
      const line = outline(bow, leg, "rest");
      const bottom = boxOf(line).bottom - 1;
      const rear = (y: number) => crossings(line, "y", y)[0] as number;
      const heights = range(trunk.bottom, bottom);
      const hock = minBy(heights, rear);
      expect((bottom - hock) / (groundLine - trunk.top)).toBeGreaterThan(0.25);
      const thigh = Math.max(...heights.filter((y) => y < hock).map(rear));
      expect(thigh - rear(hock)).toBeGreaterThan(2.5);
      expect(rear(bottom) - rear(hock)).toBeGreaterThan(1.5);
    }
  });

  it("FR-002: large ears that stay on the head, and a short tail that stands off in bow and hangs in eat-leaf", () => {
    for (const { pose, times } of BOTH) {
      const head = pose.box(HEAD, 0).width;
      for (const ear of [NEAR_EAR, FAR_EAR]) {
        const flap = ear === FAR_EAR ? ear : `${ear} .rs-sk-f`;
        for (const t of times) {
          const line = outline(pose, flap, t);
          const root = jointOf(pose, ear, t);
          expect(distance(root, farthest(line, root))).toBeGreaterThan(head * 0.5);
          expect(isInside(root, outline(pose, HEAD, t))).toBe(true);
          expect(distanceTo(dense(line), root)).toBeLessThan(2.5);
        }
      }
      for (const t of times) {
        const tail = outline(pose, TAIL, t);
        expect(overhang(tail, outline(pose, TRUNK, t))).toBeGreaterThan(4);
        expect(boxOf(tail).width).toBeLessThan(pose.box(TRUNK, t).width * 0.3);
      }
    }
    // How far the tip of the tail is above (less than 0) or below its root
    const [raised, hanging] = [bow, eat].map((pose) => {
      const root = jointOf(pose, TAIL, "rest");
      return farthest(outline(pose, TAIL, "rest"), root)[1] - root[1];
    }) as [number, number];
    expect(raised).toBeLessThan(-3);
    expect(hanging).toBeGreaterThan(5);
  });

  it("FR-002: the white rump patch reaches the rear edge, over the thigh, in a dark border broader above", () => {
    expect(isOver(part(bow, PATCH), part(bow, NEAR_LEG))).toBe(true);
    for (const { pose, times } of BOTH)
      for (const t of times) {
        const [patch, border] = [outline(pose, PATCH, t), outline(pose, BORDER, t)];
        expect(overhang(patch, border)).toBe(0);
        const [white, dark, trunk] = [boxOf(patch), boxOf(border), pose.box(TRUNK, t)];
        expect(Math.abs(white.left - trunk.left)).toBeLessThan(1.5);
        expect(white.left - dark.left).toBeLessThan(1.6);
        expect(white.top - dark.top).toBeGreaterThan(2.5);
      }
    for (const morph of MORPHS) {
      const pose = poseOf(setup({ morph }).frame);
      const paint = painter(setup({ morph }).frame);
      expect(colorAt(pose, middleOf(outline(pose, PATCH, "rest")), "rest")).toBe(paint(PATCH));
      expect(channelSum(paint(PATCH)), morph).toBeGreaterThan(650);
      expect(channelSum(paint(BORDER)), morph).toBeLessThan(channelSum(paint(TRUNK)));
      expect(contrast(paint(BORDER), paint(TRUNK)), morph).toBeGreaterThan(1.5);
    }
  });

  it("FR-003: a male has two slender antlers of three points each, on the head in every pose", () => {
    for (const { pose, times } of BOTH) {
      const headLength = pose.box(HEAD, 0).width;
      for (const antler of [NEAR_ANTLER, FAR_ANTLER]) {
        expect(strokeWidth(pose, antler, "rest")).toBeLessThan(3.2);
        for (const t of times) {
          const [beam, ...tines] = pose.strokes(antler, t) as [Point[], ...Point[][]];
          expect(lengthOf(beam)).toBeGreaterThan(headLength * 0.9);
          expect(tines).toHaveLength(2); // the tip of the beam is the third point
          for (const tine of tines) {
            expect(distanceTo(dense(beam), tine[0] as Point)).toBeLessThan(1);
            expect(distance(tine[0] as Point, tine.at(-1) as Point)).toBeGreaterThan(5);
          }
          expect(isInside(beam[0] as Point, outline(pose, HEAD, t))).toBe(true);
        }
      }
    }
  });

  it("FR-003: the antlers are laid back from the brow and curve up, with page between the two", () => {
    const [near, far] = [NEAR_ANTLER, FAR_ANTLER].map((antler) => {
      const [beam] = bow.strokes(antler, 0) as [Point[]];
      const [root, middle, tip] = [beam[0], beam[beam.length >> 1], beam.at(-1)] as Point[];
      // From the face, over the brow: 180 would lie flat along the neck
      const back = (to: Point) => turnBetween(slopeOf(root as Point, to), faceOf(bow, 0));
      expect(back(middle as Point) - back(tip as Point)).toBeGreaterThan(5); // it curves up
      return { angle: back(tip as Point), upper: dense(beam).slice(-10) };
    }) as [{ angle: number; upper: Point[] }, { angle: number; upper: Point[] }];
    expect(near.angle).toBeGreaterThan(144); // the range on photographs
    expect(near.angle).toBeLessThan(156);
    expect(far.angle).toBeGreaterThan(125);
    expect(far.angle).toBeLessThan(near.angle);
    expect(gapBetween(near.upper, far.upper)).toBeGreaterThan(12); // two pixels of 16
  });

  it("FR-003: a female has no antlers, in either coat", () => {
    for (const morph of MORPHS) {
      const pose = poseOf(setup({ morph }).frame);
      for (const antler of pose.all(".rs-sk-an"))
        expect(pose.seen(antler, "stroke", "rest"), morph).toBe(morph.startsWith("male"));
    }
  });

  it("FR-004: rows of white spots on the back and the flank in summer, about a pixel wide at 32 px", () => {
    const trunk = outline(bow, TRUNK, "rest");
    const width = strokeWidth(bow, SPOTS, "rest");
    expect((width * 32) / 100).toBeGreaterThan(0.9);
    // Dashes without a length and with a round end are dots
    const dashes = (bow.value(SPOTS, "stroke-dasharray", "rest") ?? "").split(" ").map(Number);
    const gaps = dashes.filter((_, i) => i % 2 === 1);
    expect(dashes.filter((_, i) => i % 2 === 0)).toEqual(gaps.map(() => 0));
    for (const gap of gaps) expect(gap).toBeGreaterThan(width * 2);
    const rows = bow.strokes(SPOTS, "rest");
    expect(rows.length).toBeGreaterThanOrEqual(3);
    const mean = gaps.reduce((sum, gap) => sum + gap) / gaps.length;
    const white = painter(setup({}).frame)(SPOTS);
    for (const row of rows) {
      expect(lengthOf(row) / mean).toBeGreaterThan(2); // three or more in a row
      for (const p of row) {
        expect(isInside(p, trunk, width / 2)).toBe(true);
        expect(colorAt(bow, p, "rest")).toBe(white);
      }
    }
    const middle = middleOf(trunk)[1];
    expect(rows.some((row) => middleOf(row)[1] < middle - 5)).toBe(true);
    expect(rows.some((row) => middleOf(row)[1] > middle + 3)).toBe(true);
    for (const morph of ["male-summer", "female-summer"] as const) {
      const paint = painter(setup({ morph }).frame);
      expect(channelSum(paint(SPOTS)), morph).toBeGreaterThan(channelSum(paint(TRUNK)) + 250);
    }
  });

  it("FR-004: red-brown in summer; plain in winter, dark brown the male and gray-brown the female", () => {
    const [stag, hind, winterStag, winterHind] = MORPHS.map((morph) => {
      const paint = painter(setup({ morph }).frame);
      const [r, g, b] = channels(paint(TRUNK));
      expect(r > g && g > b, `${morph} is brown`).toBe(true);
      return { coat: paint(TRUNK), spots: paint(SPOTS) };
    }) as [Coat, Coat, Coat, Coat];
    for (const { coat } of [stag, hind]) {
      const [r, g, b] = channels(coat);
      expect(r).toBeGreaterThan(g * 1.4);
      expect(g).toBeGreaterThan(b * 1.4);
    }
    for (const winter of [winterStag, winterHind]) {
      expect(winter.spots).toBe(winter.coat);
      for (const summer of [stag, hind])
        expect(chroma(summer.coat)).toBeGreaterThan(chroma(winter.coat) * 2);
    }
    expect(channelSum(winterStag.coat)).toBeLessThan(channelSum(winterHind.coat) - 60);
    expect(chroma(winterStag.coat)).toBeGreaterThan(chroma(winterHind.coat));
  });

  it("FR-005: antlers in brown velvet in summer, paler in winter; a green leaf in summer, a red one in winter", () => {
    const [summer, winter] = MORPHS.map((morph) => {
      const paint = painter(setup({ behavior: "eat-leaf", morph }).frame);
      const [r, g] = channels(paint(FALLING));
      expect(morph.endsWith("summer") ? g - r : r - g, morph).toBeGreaterThan(40);
      return { morph, paint };
    }).flatMap(({ morph, paint }) => (morph.startsWith("male") ? [paint] : [])) as [Paint, Paint];
    for (const antler of [NEAR_ANTLER, FAR_ANTLER]) {
      expect(channelSum(winter(antler))).toBeGreaterThan(channelSum(summer(antler)) + 60);
      const [r, g, b] = channels(summer(antler));
      expect(Math.min(r - g, r - b)).toBeGreaterThan(30);
    }
  });

  it("FR-006: three bows in a cycle, each to a level neck with the face hanging, then a wait", () => {
    const low = runs(moments(5, 0.02), (t) => neckOf(bow, t) > -15);
    const bows = low.filter(({ is }) => is);
    expect(bows).toHaveLength(3);
    const between = low.filter(({ is }) => !is) as Run[];
    const trunkTurn = (t: number) => turnOf(bow.matrix(TRUNK, t));
    for (const [i, { from, to }] of bows.entries()) {
      const t = (from + to) / 2;
      expect(Math.abs(neckOf(bow, t))).toBeLessThan(10);
      expect(faceOf(bow, t)).toBeGreaterThan(85); // the range on film: 85 to 150
      expect(faceOf(bow, t)).toBeLessThan(150);
      expect(nose(bow, t)[1]).toBeGreaterThan(joints(bow, t)[0][1] + 8);
      const pause = between[i + 1] as Run;
      const up = moments(pause.to - pause.from, 0.02).map((s) => pause.from + s);
      const high = minBy(up, (s) => faceOf(bow, s));
      expect(faceOf(bow, high)).toBeLessThan(-15); // above level; on film 15 to 30
      expect(faceOf(bow, high)).toBeGreaterThan(-30);
      expect(Math.min(...up.map((s) => neckOf(bow, s)))).toBeLessThan(-60);
      // FR-007: the shoulders go down with each bow
      expect(trunkTurn(t)).toBeGreaterThan(trunkTurn(high) + 1);
    }
    // The wait is longer than the pause between two bows
    const [, second, , last] = between as [Run, Run, Run, Run];
    expect(5 - last.from).toBeGreaterThan(1.3 * (second.to - second.from));
    for (const t of [0, 4.75]) expect(Math.abs(faceOf(bow, t))).toBeLessThan(25);
  });

  it("FR-006: both ears are forward before the first bow is low, stay so, and turn back in the wait", () => {
    for (const ear of [NEAR_EAR, FAR_EAR]) {
      expect(earOf(ear, 0)).toBeCloseTo(0, 5);
      for (const t of [0.5, 0.8, 1.5, 2.1, 2.8, 3.4, 3.9])
        expect(earOf(ear, t)).toBeGreaterThan(20);
      expect(earOf(ear, 4.5)).toBeLessThan(-10);
    }
  });

  it("FR-006: it is a bow, not a graze or a charge: the muzzle stays well above the ground", () => {
    for (const t of moments(5)) expect(groundLine - bow.box(HEAD, t).bottom).toBeGreaterThan(15);
  });

  it("FR-007: the neck turns at its base in the shoulder, and head and neck stay in one piece", () => {
    for (const { pose, times } of BOTH)
      for (const t of times) {
        const [base, middle, nape] = joints(pose, t);
        expect(isInside(base, outline(pose, TRUNK, t), 5)).toBe(true);
        const [lower, upper] = [".rs-sk-n1", ".rs-sk-n2"].map((piece) =>
          outline(pose, part(pose, `${piece} .rs-sk-f`), t),
        ) as [Point[], Point[]];
        expect(isInside(middle, lower, 5)).toBe(true);
        expect(isInside(nape, upper, 4)).toBe(true);
        expect(isInside(nape, outline(pose, HEAD, t), 4)).toBe(true);
      }
  });

  it("FR-007: the trunk gives only a little, and nothing turns round at full speed", () => {
    expect(spread(moments(5).map((t) => turnOf(bow.matrix(TRUNK, t))))).toBeLessThan(4);
    expect(spread(moments(5).map((t) => bow.box(TRUNK, t).right))).toBeLessThan(2);
    for (const { behavior, pose, cycle } of BOTH)
      for (const t of moments(cycle, 0.02))
        expect(
          jolt((s) => nose(pose, s), t),
          `${behavior} at ${t}`,
        ).toBeLessThan(25);
  });

  const lies = (t: number) => eat.box(FALLING, t).bottom > groundLine - 1.5;
  const stages = runs(moments(6, 0.02), lies) as Run[];
  const { from: landed, to: left } = stages[1] as Run;
  const taken = left + 0.02;
  const isHeld = (t: Time) => eat.seen(HELD, "fill", t);

  it("FR-008: the leaf falls evenly, swings on its way and lies before the head goes down", () => {
    expect(stages.map(({ is }) => is)).toEqual([false, true, false]);
    expect(eat.box(FALLING, 0).bottom).toBeLessThan(0);
    for (const t of moments(landed, 0.1)) expect(neckOf(eat, t)).toBeLessThan(-45);
    const air = moments(landed - 0.1, 0.1).filter((t) => eat.box(FALLING, t + 0.1).bottom > 0);
    expect(air.length).toBeGreaterThan(10);
    const step = (t: number, axis: 0 | 1) =>
      middleOf(eat.box(FALLING, t + 0.1))[axis] - middleOf(eat.box(FALLING, t))[axis];
    for (const t of air) {
      expect(step(t, 1), `down at ${t}`).toBeGreaterThan(4);
      expect(step(t, 1), `down at ${t}`).toBeLessThan(8);
    }
    expect(Math.max(...air.map((t) => step(t, 0)))).toBeGreaterThan(1); // to one side
    expect(Math.min(...air.map((t) => step(t, 0)))).toBeLessThan(-1); // and to the other
  });

  it("FR-008: the lips take the leaf where it lies, by its stalk, and it hangs from them", () => {
    const [before, after] = [eat.box(FALLING, left), eat.box(HELD, taken)];
    expect(distance(middleOf(before), middleOf(after))).toBeLessThan(0.7);
    for (const t of moments(6)) expect(isHeld(t) && lies(t), `one leaf at ${t}`).toBe(false);
    for (const t of [left, taken, 4.4, 4.9, 5.4]) {
      const leaf = outline(eat, t === left ? FALLING : HELD, t);
      const stalk = minBy(leaf, (p) => distanceTo(eat.strokes(".rs-sk-mo", t).flat(), p));
      expect(distanceTo(eat.strokes(".rs-sk-mo", t).flat(), stalk)).toBeLessThan(1.5);
      // The blade is on the side of the chin, clear of the nose
      const tip = farthest(leaf, stalk);
      const blade = leaf.filter((p) => distance(p, tip) < distance(p, stalk));
      expect(gapBetween(blade, outline(eat, NOSE, t)), `nose at ${t}`).toBeGreaterThan(2);
      if (t > 4.8) expect(Math.abs(slopeOf(stalk, tip) - 90), `hangs at ${t}`).toBeLessThan(15);
    }
  });

  it("FR-008: the leaf is drawn in bite by bite while the jaw works, and the jaw rests without a leaf", () => {
    const drawnIn = (t: number) => -eat.own(".rs-sk-in", t)[4];
    const gone = moments(3, 0.02).find((t) => !isHeld(t)) as number;
    const rests = runs(moments(gone, 0.02), (t) => Math.abs(drawnIn(t + 0.01) - drawnIn(t)) < 0.01);
    expect(rests.filter(({ is }) => is).length).toBeGreaterThanOrEqual(2);
    expect(drawnIn(gone - 0.02)).toBeGreaterThan(drawnIn(0) + 10);
    expect(eat.painted(HELD, 0)?.height).toBeGreaterThan(8);
    expect(eat.painted(HELD, gone - 0.02)?.height ?? 0).toBeLessThan(1);
    for (const cover of [HEAD, `${JAW} .rs-sk-w`])
      expect(isOver(part(eat, cover), part(eat, HELD))).toBe(true);
    const jaw = (t: number) => turnOf(eat.own(JAW, t));
    const chews = runs(
      [...moments(1.4, 0.02).map((t) => t + 4.6), ...moments(gone, 0.02)],
      (t) => jaw(t) > 3,
    );
    expect(chews.filter(({ is }) => is)).toHaveLength(4);
    expect(Math.max(...moments(gone, 0.02).map(jaw))).toBeGreaterThan(5);
    expect(Math.min(...moments(6).map(jaw))).toBeGreaterThan(-0.5);
    // Closed from the last bite until the lips are at the next leaf
    for (const t of moments(left - gone - 0.5).map((s) => s + gone)) expect(jaw(t)).toBeLessThan(1);
  });

  it("FR-009: at rest it stands upright in bow and has its muzzle just over the leaf in eat-leaf", () => {
    expect(neckOf(bow, "rest")).toBeLessThan(-55);
    expect(Math.abs(faceOf(bow, "rest"))).toBeLessThan(25);
    expect(bow.seen(FALLING, "fill", "rest")).toBe(false);
    expect(eat.seen(FALLING, "fill", "rest")).toBe(true);
    expect(eat.box(FALLING, "rest").bottom).toBeGreaterThan(groundLine - 1.5);
    expect(isHeld("rest")).toBe(false);
    expect(gapBetween(outline(eat, FALLING, "rest"), outline(eat, HEAD, "rest"))).toBeLessThan(2);
    expect(eat.box(HEAD, "rest").bottom).toBeLessThan(groundLine);
  });

  it("FR-010: coat, far legs, hooves and antlers stand out from a white and from a dark page", () => {
    for (const morph of MORPHS) {
      const paint = painter(setup({ morph }).frame);
      const antlers = morph.startsWith("male") ? [paint(NEAR_ANTLER), paint(FAR_ANTLER)] : [];
      for (const color of [paint(TRUNK), paint(FAR_LEG), paint(HOOF), ...antlers])
        for (const page of ["#ffffff", "#0d1117"])
          expect(contrast(color, page), `${color} of ${morph} on ${page}`).toBeGreaterThan(2);
      expect(contrast(paint(FAR_LEG), paint(NEAR_LEG)), morph).toBeGreaterThan(1.3);
    }
  });
});
