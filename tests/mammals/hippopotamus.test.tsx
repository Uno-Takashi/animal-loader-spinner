import { describe, expect, it } from "vitest";
import { HIPPOPOTAMUS_INFO, HippopotamusSpinner } from "../../src/mammals/hippopotamus";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Target,
  type Time,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(HippopotamusSpinner);

const SECONDS = { gape: 5, surface: 6 };
const BEHAVIORS = ["gape", "surface"] as const;
const MORPHS = ["normal", "pink"] as const;

/** The joint of the jaws, in the coordinates they are drawn in. */
const JOINT: Point = [46, 58];
/** Mono in two given colors, so that they can be compared. */
const MONO = { variant: "mono", color: "#202020", secondaryColor: "#ffffff" } as const;

const HEAD = ".rs-hi-u > .rs-hi-f:not(.rs-hi-dp)";
/** What the upper jaw is made of when it is raised: the head, the skin of the palate, the filled dip. */
const BLOCK = [HEAD, ".rs-hi-s .rs-hi-f", ".rs-hi-dp"];
const JAW = ".rs-hi-l .rs-hi-jw";
const CHEEK = ".rs-hi-w .rs-hi-f";
const BACK = ".rs-hi-tr .rs-hi-f";
const PALATE = ".rs-hi-pa";
const GUM = ".rs-hi-l .rs-hi-pk";
const THROAT = ".rs-hi-th";
const UPPER_TEETH = ".rs-hi-ut";
const LOWER_TEETH = ".rs-hi-l .rs-hi-tk";
const EYE = ".rs-hi-ey";
const NOSTRIL = "ellipse.rs-hi-dk";
const LIP = ".rs-hi-lp";
const LID = ".rs-hi-ld";
const BREATH = ".rs-hi-br";
const SURFACE = ".rs-hi-rp:not(.rs-hi-rg)";

const poseIn = (behavior: keyof typeof SECONDS, props = {}) =>
  poseOf(setup({ behavior, ...props }).frame);
const outline = (pose: Pose, part: string, time: Time) => pose.strokes(part, time)[0] ?? [];
const waterOf = (pose: Pose) => pose.box(SURFACE, "rest").top;
/** How much redder than green and blue a color is. */
const redness = (color: string) => {
  const [red, green, blue] = channels(color);
  return red - Math.max(green, blue);
};
const widthOf = (pose: Pose, line: string) =>
  Number.parseFloat(pose.value(line, "stroke-width", "rest") ?? "");
/** How far a part has turned clockwise, in degrees. */
const turn = (pose: Pose, part: string, time: Time) => turnOf(pose.matrix(part, time));
/** How far the mouth is open, in degrees. */
const gapeAt = (pose: Pose, time: Time) => turn(pose, JAW, time) - turn(pose, HEAD, time);
/** The points of a part's outline that no skin covers. */
const uncovered = (pose: Pose, part: Target, time: Time, skins = [HEAD, JAW, CHEEK]): Point[] =>
  pose
    .strokes(part, time)
    .flat()
    .filter((point) => !skins.some((skin) => isInside(point, outline(pose, skin, time))));
/** The box around the head between two verticals, as it is drawn. */
const slice = (pose: Pose, from: number, to: number) =>
  boxOf(strokesOf(pose.all(HEAD)[0])[0]!.filter(([x]) => x > from && x < to));

describe("Hippopotamus", () => {
  describeSpinnerContract(HippopotamusSpinner, HIPPOPOTAMUS_INFO, {
    spec: "087-hippopotamus",
    scientificName: "Hippopotamus amphibius",
    behaviors: { gape: 5, surface: 6 },
    morphs: ["normal", "pink"],
    primary: "body",
    secondary: "jaw",
    paper: ["line", "mouth", "throat", "eye"],
    paperOf: { pink: ["line", "mouth", "throat", "eye", "spot"] },
  });

  it("FR-001: it faces right, is wider than half of the frame and is cut off at a line of water", () => {
    const pose = poseIn("surface");
    const [back, muzzle, line] = [BACK, HEAD, SURFACE].map((part) => pose.painted(part, 0)!);
    expect(muzzle!.right - back!.left).toBeGreaterThan(50);
    expect(pose.box(NOSTRIL, 0).left).toBeGreaterThan(pose.box(EYE, 0).right);
    // The back runs on below the water, and none of it is painted there
    expect(pose.box(BACK, 0).bottom).toBeGreaterThan(line!.bottom + 5);
    expect(back!.bottom).toBeGreaterThanOrEqual(line!.top);
    expect(back!.bottom).toBeLessThanOrEqual(line!.bottom);
    for (const props of [{}, MONO]) expect(poseIn("surface", props).opacity(SURFACE, 0)).toBe(1);
    expect(line!.left).toBeLessThanOrEqual(back!.left + 1);
    expect(line!.right).toBeGreaterThanOrEqual(muzzle!.right - 1.5);
  });

  it("FR-002: two small round ears that stay on the head, eye and nostril high, a dip, a deep muzzle", () => {
    const pose = poseIn("surface");
    const { top, height } = pose.box(HEAD, "rest");
    for (const ear of [".rs-hi-e1 .rs-hi-f", ".rs-hi-e2"]) {
      const box = pose.box(ear, "rest");
      expect(box.top).toBeLessThan(top);
      expect(box.height).toBeLessThan(height / 2.5);
      expect(box.x).toBeLessThan(pose.box(EYE, "rest").x);
      const tip = outline(pose, ear, "rest").filter(([, y]) => y < box.top + box.height / 5);
      expect(boxOf(tip).width, "round at the tip").toBeGreaterThan(box.width / 2);
      const [base = []] = strokesOf(pose.all(ear)[0]);
      const [[a, b], [c, d]] = [base[0]!, base.at(-2)!];
      for (const behavior of BEHAVIORS) {
        const moving = poseIn(behavior);
        for (const t of [...moments(SECONDS[behavior], 0.1), "rest"] as const) {
          const root = moving.point(ear, [(a + c) / 2, (b + d) / 2], t);
          expect(isInside(root, outline(moving, HEAD, t)), `${ear} at ${t}`).toBe(true);
        }
      }
    }
    for (const part of [EYE, NOSTRIL])
      expect(pose.box(part, "rest").bottom).toBeLessThan(top + height / 3);
    const [brow, dip, muzzle] = [slice(pose, 48, 56), slice(pose, 61, 66), slice(pose, 78, 96)];
    expect(dip.top).toBeGreaterThan(Math.max(brow.top, muzzle.top) + 3);
    expect(muzzle.height).toBeGreaterThan(dip.height);
  });

  it("FR-003: the jaws part, then the head tilts back and rises; wide open for long, shut at a snap", () => {
    const pose = poseIn("gape");
    const times = moments(SECONDS.gape, 0.02);
    const widest = Math.max(...times.map((t) => gapeAt(pose, t)));
    const peak = times.find((t) => gapeAt(pose, t) === widest)!;
    expect(widest).toBeGreaterThan(80);
    expect(widest).toBeLessThan(100);
    const stages = runs(times, (t) => Math.max(0, Math.ceil((gapeAt(pose, t) - 5) / 70)));
    expect(stages.map((stage) => stage.is)).toEqual([0, 1, 2, 1, 0]);
    const [, opens, wide, closes] = stages; // from 5 to 75 degrees, more, and back
    expect(wide!.to - wide!.from).toBeGreaterThan(SECONDS.gape / 5);
    expect(opens!.to - opens!.from).toBeGreaterThan(2 * (closes!.to - closes!.from));
    const [tilt, drop] = [-turn(pose, HEAD, peak), turn(pose, JAW, peak)];
    expect(tilt).toBeGreaterThan(2 * drop);
    // When the lower jaw is nearly down, most of the tilt and all of the rise are still to come
    const parted = times.find((t) => turn(pose, JAW, t) > drop * 0.75)!;
    expect(-turn(pose, HEAD, parted)).toBeLessThan(tilt / 2);
    const height = (t: Time) => pose.point(HEAD, JOINT, t)[1];
    expect(height(parted)).toBeGreaterThan(height(peak) + 3);
    expect(gapeAt(pose, "rest"), "under reduced motion").toBeGreaterThan(80);
    expect(poseIn("surface").motion(".rs-hi-l")).toBeUndefined();
  });

  it("FR-004, FR-012: open, it shows pink gums, a darker throat and ivory teeth, a tusk the longest", () => {
    for (const morph of MORPHS) {
      const pose = poseIn("gape", { morph });
      for (const part of [PALATE, GUM, THROAT, UPPER_TEETH, LOWER_TEETH])
        for (const t of [2.8, "rest"] as const) {
          expect(uncovered(pose, part, t).length, `${part} at ${t}`).toBeGreaterThan(5);
          expect(pose.opacity(part, t)).toBe(1);
        }
      const [gum, throat] = [paintOf(pose, `${PALATE},${GUM}`), paintOf(pose, THROAT)];
      expect(Math.min(redness(gum), redness(throat))).toBeGreaterThan(50);
      expect(luminance(throat)).toBeLessThan(luminance(gum));
      const [red, , blue] = channels(paintOf(pose, `${UPPER_TEETH},${LOWER_TEETH}`));
      expect(blue).toBeGreaterThan(180);
      expect(red).toBeGreaterThan(blue + 15);
    }
    // From the joint forward: the near tusk, the far one, an incisor whose tip lies well in front of its base
    const teeth = (part: string) =>
      strokesOf(poseIn("gape").all(part)[0]).map((tooth) => {
        const box = boxOf(tooth);
        return { ...box, tip: tooth.find(([, y]) => y === box.top)![0] };
      });
    const [near, far, incisor, ...more] = teeth(LOWER_TEETH).sort((a, b) => a.left - b.left);
    expect(more).toEqual([]);
    for (const tooth of [far!, incisor!, ...teeth(UPPER_TEETH)])
      expect(near!.height).toBeGreaterThan(tooth.height + 5);
    expect(far!.left).toBeGreaterThan(near!.x);
    expect(incisor!.tip - incisor!.left).toBeGreaterThan(incisor!.height * 0.7);
  });

  it("FR-004: closed, the skin of the jaws covers everything in the mouth", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseIn(behavior);
      const parts = pose.all(
        ".rs-hi-s path, .rs-hi-dp, .rs-hi-l path:not(.rs-hi-jw), .rs-hi-w path, path.rs-hi-w",
      );
      expect(parts).toHaveLength(10);
      for (const part of parts) {
        // The upper ones are painted over the lower jaw, so that only the head can cover them
        const skins = [HEAD, JAW].filter((skin) => isOver(pose.all(skin)[0]!, part));
        for (const t of [0, behavior === "gape" ? 4.3 : "rest"] as const)
          expect(uncovered(pose, part, t, skins), `${behavior} ${t}`).toEqual([]);
      }
    }
  });

  it("FR-005: it sinks until eye, ears and nostril are left, stays, and comes up", () => {
    const pose = poseIn("surface");
    const water = waterOf(pose);
    const low = runs(moments(SECONDS.surface), (t) => {
      const out = [EYE, NOSTRIL].every((part) => pose.box(part, t).bottom < water);
      const ears = pose.all(".rs-hi-er").every((ear) => pose.box(ear, t).top < water - 8);
      return out && ears && pose.box(LIP, t).top > water + 5;
    }).filter((run) => run.is);
    expect(Math.max(...low.map((run) => run.to - run.from))).toBeGreaterThan(SECONDS.surface / 5);
    for (const t of [0, 5.9, "rest"] as const) expect(pose.box(LIP, t).bottom).toBeLessThan(water);
  });

  it("FR-006: the nostril goes under once, and the breath bursts from it after it is out again", () => {
    const pose = poseIn("surface");
    const water = waterOf(pose);
    const times = moments(SECONDS.surface, 0.02);
    const under = runs(times, (t) => pose.box(NOSTRIL, t).top > water).filter((run) => run.is);
    expect(under).toHaveLength(1);
    const seen = times.filter((t) => pose.painted(BREATH, t) && pose.opacity(BREATH, t) > 0.05);
    expect(seen.length).toBeGreaterThan(10);
    expect(widthOf(pose, BREATH)).toBeGreaterThan(1);
    expect(seen[0]).toBeGreaterThan(under[0]!.to);
    expect(pose.box(NOSTRIL, seen[0]!).bottom).toBeLessThan(water);
    const [first, full] = [pose.box(BREATH, seen[0]!), pose.box(BREATH, 5.1)];
    const [from, nostril] = [pose.box(NOSTRIL, seen[0]!), pose.box(NOSTRIL, 5.1)];
    expect(distance([first.x, first.y], [from.x, from.y])).toBeLessThan(2.5);
    // Upward and forward
    expect(full.top).toBeLessThan(nostril.top - 12);
    expect(nostril.top - full.bottom).toBeLessThan(4);
    expect(full.x).toBeGreaterThan(nostril.x + 1);
    expect(poseIn("gape").motion(BREATH)).toBeUndefined();
  });

  it("FR-007: both ears wag at least three times after it has come up, and not in the gape", () => {
    /** How often an ear goes back by 20 degrees or more in a part of the cycle. */
    const wags = (behavior: keyof typeof SECONDS, from: number) => {
      const pose = poseIn(behavior);
      const times = moments(SECONDS[behavior], 0.02).filter((t) => t >= from);
      const back = (ear: Element) => runs(times, (t) => turnOf(pose.own(ear, t)) < -20);
      return pose.all(".rs-hi-er").map((ear) => back(ear).filter((run) => run.is).length);
    };
    const [near, far] = wags("surface", 4.7);
    expect(Math.min(near!, far!)).toBeGreaterThanOrEqual(3);
    expect(wags("gape", 0)).toEqual([0, 0]);
  });

  it("FR-008: the eye blinks for a moment: a lid with a line covers it", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseIn(behavior);
      const [skin, line] = [`${LID} ellipse`, `${LID} path`];
      const [first, ...later] = runs(moments(SECONDS[behavior], 0.02), (t) =>
        pose.opacity(line, t),
      );
      const shut = later.filter((run) => run.is === 1);
      expect(first?.is).toBe(0);
      expect(shut.length).toBeGreaterThan(0);
      for (const run of shut) expect(run.to - run.from).toBeLessThan(0.6);
      expect(uncovered(pose, EYE, "rest", [skin])).toEqual([]);
      expect(isOver(pose.all(LID)[0]!, pose.all(EYE)[0]!)).toBe(true);
      const [lid, crease] = [
        paintOf(pose, skin, "fill", shut[0]!.from),
        paintOf(pose, line, "stroke", shut[0]!.from),
      ];
      expect(contrast(lid, crease)).toBeGreaterThan(2);
      expect(widthOf(pose, line)).toBeGreaterThan(1);
    }
  });

  it("FR-009: the jaws share one joint, and the skin of the cheek spans them", () => {
    for (const behavior of BEHAVIORS) {
      const pose = poseIn(behavior);
      const parts = pose.all(".rs-hi-u,.rs-hi-l,.rs-hi-w");
      for (const t of [...moments(SECONDS[behavior], 0.1), "rest"] as const) {
        const at = pose.point(HEAD, JOINT, t);
        for (const part of parts)
          expect(distance(pose.point(part, JOINT, t), at)).toBeLessThan(0.01);
        expect(isInside(at, outline(pose, HEAD, t), 10)).toBe(true);
      }
    }
    const pose = poseIn("gape");
    for (const t of [2.4, 3.3, "rest"] as const) {
      const isSkin = (part: string, x: number, y: number) => {
        const point = pose.point(part, [x, y], t);
        return [HEAD, JAW, CHEEK].some((skin) => isInside(point, outline(pose, skin, t)));
      };
      // Around the joint, half of the way from either lip to the other, and further out along the lips
      for (const lip of [HEAD, JAW])
        for (const [along, down] of [...range(0, 9, 3).map((n) => [13 - n / 2, n]), [17, 2.5]])
          expect(isSkin(lip, 46 + along!, 58 + (lip === HEAD ? down! : -down!)), lip).toBe(true);
    }
  });

  it("FR-009: raised, the upper jaw is one block, not a beak on a neck, with the palate inside", () => {
    const pose = poseIn("gape");
    for (const t of [2.4, 3.3, "rest"] as const) {
      const shapes = BLOCK.flatMap((part) => pose.strokes(part, t));
      const isBlock = (point: Point) => shapes.some((shape) => isInside(point, shape));
      /** Where the jaw begins and ends at a distance from the ears, in the coordinates of the head. */
      const across = (x: number) => {
        const skin = range(24, 80, 0.25).filter((y) => isBlock(pose.point(HEAD, [x, y], t)));
        const [back, inner] = [skin[0]!, skin.at(-1)!];
        expect(skin.length, `no gap at ${x}`).toBe((inner - back) * 4 + 1);
        return { back, inner, depth: inner - back };
      };
      const [brow, root, muzzle] = [across(52), across(63), across(86)];
      expect(root.depth, `at ${t}`).toBeGreaterThan(muzzle.depth * 0.8);
      for (const x of range(56, 80, 3)) expect(across(x).back - brow.back).toBeLessThan(5);
      for (const x of range(63, 86, 3)) {
        const straight = root.inner + ((muzzle.inner - root.inner) * (x - 63)) / 23;
        expect(Math.abs(across(x).inner - straight), `${x}`).toBeLessThan(1.5);
      }
      // Half a unit of play for the edge it shares with the skin
      for (const [x, y] of outline(pose, PALATE, t))
        expect(isBlock([x - 0.5, y - 0.5]), `${x} ${y}`).toBe(true);
    }
  });

  it("FR-010: purplish grey with a pinker jaw and eye rim, or pink with grey freckles and a dark eye", () => {
    const [normal, pink] = MORPHS.map((morph) => poseIn("gape", { morph })) as [Pose, Pose];
    const [skin, far] = [`${HEAD},${BACK},${CHEEK},.rs-hi-e1 .rs-hi-f`, ".rs-hi-fa"];
    for (const part of [skin, far]) {
      const [red, green, blue] = channels(paintOf(normal, part));
      expect(chroma(paintOf(normal, part)), part).toBeLessThan(40);
      expect(green, part).toBeLessThan(Math.min(red, blue));
      expect(redness(paintOf(pink, part)), part).toBeGreaterThan(30);
    }
    for (const part of [JAW, ".rs-hi-u ellipse.rs-hi-jw:not(.rs-hi-ld *)"])
      expect(redness(paintOf(normal, part))).toBeGreaterThan(redness(paintOf(normal, HEAD)) + 20);
    expect(luminance(paintOf(pink, HEAD))).toBeGreaterThan(0.4);
    for (const pose of [normal, pink]) expect(luminance(paintOf(pose, EYE))).toBeLessThan(0.05);
    const grey = paintOf(pink, ".rs-hi-sp", "stroke");
    expect(chroma(grey)).toBeLessThan(40);
    expect(contrast(grey, paintOf(pink, HEAD))).toBeGreaterThan(1.8);
    expect(paintOf(normal, ".rs-hi-sp", "stroke")).toBe(paintOf(normal, HEAD));
    const freckles = pink.all(".rs-hi-sp").flatMap((line) => {
      const skin = strokesOf(pink.all(line.closest(".rs-hi-u") ? HEAD : BACK)[0])[0]!;
      const spots = strokesOf(line).map(([spot]) => spot!);
      for (const spot of spots) expect(isInside(spot, skin, 1.2), `${spot}`).toBe(true);
      const width = Number.parseFloat(pink.value(line, "stroke-width", "rest")!);
      expect(Math.abs(width - 1.8), "small, and there").toBeLessThan(0.7);
      expect(pink.opacity(line, "rest")).toBe(1);
      return spots;
    });
    expect(freckles.length).toBeGreaterThanOrEqual(10);
    expect(pink.strokes(".rs-hi-tr .rs-hi-sp", "rest").length).toBeGreaterThanOrEqual(3);
  });

  it("FR-011: mono parts the closed jaws by a line, leaves the upper teeth out and draws thin water", () => {
    for (const morph of MORPHS) {
      const pose = poseIn("surface", { ...MONO, morph });
      const [ink, paper] = [paintOf(pose, HEAD), paintOf(pose, LIP, "stroke")];
      expect(ink).not.toBe(paper);
      for (const part of [JAW, BACK, PALATE, LOWER_TEETH]) expect(paintOf(pose, part)).toBe(ink);
      for (const part of [EYE, NOSTRIL]) expect(paintOf(pose, part)).toBe(paper);
      expect(pose.value(UPPER_TEETH, "fill", 0)).toBe("none");
      expect(paintOf(pose, ".rs-hi-sp", "stroke")).toBe(morph === "pink" ? paper : ink);
      const folds = ".rs-hi-tr .rs-hi-ln";
      expect(paintOf(pose, folds, "stroke")).toBe(paper);
      expect(pose.strokes(folds, 0)).toHaveLength(2);
      for (const line of [LIP, folds]) expect(pose.opacity(line, 0)).toBe(1);
      expect(widthOf(pose, folds)).toBeGreaterThan(1);
      // The head covers the upper half of the line, the lower one lies on the jaw
      expect(isOver(pose.all(LIP)[0]!, pose.all(JAW)[0]!)).toBe(true);
      expect(widthOf(pose, LIP) / 2).toBeGreaterThan(1);
      const [line, jaw] = [outline(pose, LIP, 0), pose.box(JAW, 0)];
      for (const [x, y] of line.slice(2, -2)) {
        expect(isInside([x, y + 0.7], outline(pose, HEAD, 0)), `${x}`).toBe(false);
        expect(isInside([x, y + 0.7], outline(pose, JAW, 0)), `${x}`).toBe(true);
      }
      expect(boxOf(line).right).toBeGreaterThan(jaw.right - 6);
      expect(boxOf(line).width).toBeGreaterThan(30);
      expect(pose.opacity(".rs-hi-pool", 0)).toBe(0);
      for (const water of [SURFACE, ".rs-hi-rg"]) {
        expect(pose.value(water, "fill", 0)).toBe("none");
        expect(widthOf(pose, water)).toBeLessThan(2.5);
      }
    }
  });
});
