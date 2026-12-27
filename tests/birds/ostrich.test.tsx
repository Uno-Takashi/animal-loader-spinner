import { describe, expect, it } from "vitest";
import {
  OSTRICH_INFO,
  type OstrichBehavior,
  type OstrichMorph,
  OstrichSpinner,
} from "../../src/birds/ostrich";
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
  moments,
  outline,
  paintOf,
  painter,
  poseOf,
  range,
  runs,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(OstrichSpinner);
const pose = (behavior: OstrichBehavior, morph?: OstrichMorph) =>
  poseOf(setup({ behavior, morph }).frame);
/** The colors of the male and of the female as they run. */
const HE = painter(setup({ morph: "male" }).frame);
const SHE = painter(setup({ morph: "female" }).frame);

/** One stride, and three of them in the cycle. */
const STRIDE = 0.8;
const LEGS = ["near", "far"] as const;
type Leg = (typeof LEGS)[number];
/** When each foot is on the ground. */
const STANCE: Record<Leg, [number, number]> = { near: [0.52, 0.83], far: [0.12, 0.43] };

const BODY = ".rs-os-side .rs-os-body";
const SKULL = ".rs-os-side ellipse";
const BILL = ".rs-os-side .rs-os-bill";
const EYE = ".rs-os-side .rs-os-left .rs-os-eye";
const BARE = ".rs-os-poise > .rs-os-skin";
const RING = ".rs-os-poise > .rs-os-ring";
/** The male from the front. Below his neck and his wings lie wider copies, their paper lines in mono. */
const TRUNK = ".rs-os-roll";
const NECK = ".rs-os-ruff + .rs-os-root";
const FACE = ".rs-os-ruff + .rs-os-root ellipse";
const BEAK = ".rs-os-ruff + .rs-os-root .rs-os-bill";
/** The left and the right wing of the picture. */
const WINGS = [".rs-os-left > .rs-os-arm", ".rs-os-front > .rs-os-arm"] as const;

const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const lengthOf = (line: Point[]) =>
  line.slice(1).reduce((sum, point, i) => sum + distance(point, line[i]!), 0);
/** How long the head is with its bill. */
const headOf = (p: Pose, skull: string, bill: string) =>
  boxOf([...p.strokes(skull, 0), ...p.strokes(bill, 0)].flat()).width;
/** The top of the dashes, and the lowest painted point of a foot. */
const ground = (p: Pose, t: Time) => p.painted(".rs-os-ground", t)!.top;
const sole = (p: Pose, leg: Leg, t: Time) => {
  const parts = p.all(`.rs-os-${leg} .rs-os-foot > :not(g)`);
  return Math.max(...parts.map((part) => p.painted(part, t)!.bottom));
};
const planted = (p: Pose, leg: Leg, t: Time) => sole(p, leg, t) > ground(p, t) - 0.7;

/** The joints of a leg, read from the drawn paths: where one piece ends and where the next one begins. */
function jointsOf(p: Pose, leg: Leg, t: Time) {
  const line = (part: string) => outline(p, `.rs-os-${leg} .rs-os-${part}`, t);
  const shank = line("hock > .rs-os-bone");
  const [inner, outer] = [line("toe"), line("foot > .rs-os-outer")];
  const drawn = strokesOf(p.all(`.rs-os-${leg} .rs-os-skin`)[0])[0]!;
  const [a, b] = line("skin").filter((_, i) => drawn[i]![1] === boxOf(drawn).bottom);
  const origin = p.value(`.rs-os-${leg} .rs-os-leg`, "transform-origin", t)!.split(" ");
  const [knee, shin] = [origin.map(Number.parseFloat) as Point, middle(a!, b!)];
  const [ankle, ball, tip] = [shank[0]!, shank.at(-1)!, inner.at(-1)!];
  return { knee, shin, ankle, ball, inner, outer, tip, nail: line("nail") };
}

describe("Common ostrich", () => {
  describeSpinnerContract(OstrichSpinner, OSTRICH_INFO, {
    spec: "100-ostrich",
    scientificName: "Struthio camelus",
    behaviors: { run: 2.4, kantling: 2.4 },
    morphs: ["male", "female"],
    primary: "body",
    secondary: "plume",
    paper: ["rim", "seam", "eye"],
  });

  it("FR-001: in profile to the right, from the head to the toes, over two thirds of the frame", () => {
    const p = pose("run");
    const [all, body, skull] = [".rs-os-side", BODY, SKULL].map((part) => p.box(part, 0));
    expect(Math.min(all!.width, all!.height)).toBeGreaterThan(67);
    expect(p.box(BILL, 0).right).toBeGreaterThan(skull!.right + 3);
    expect(skull!.left > body!.x && p.box(".rs-os-tail", 0).left < body!.left).toBe(true);
  });

  it("FR-002: the bare neck is over 1.3 times as long as the head with the bill, and slender", () => {
    const p = pose("run");
    // Down one side and up the other one: the line in the middle, from the skull to the ring
    const side = strokesOf(p.all(BARE)[0], 64)[0]!;
    const pairs = side.slice(0, 65).map((point, i) => [point, side[129 - i]!] as const);
    const [chin, ring] = [p.box(SKULL, "rest").bottom, p.painted(RING, "rest")!.top];
    const line = pairs.map(([a, b]) => middle(a, b));
    const bare = lengthOf(line.filter(([, y]) => y > chin && y < ring));
    expect(bare).toBeGreaterThan(1.3 * headOf(p, SKULL, BILL));
    const thick = pairs.reduce((sum, [a, b]) => sum + distance(a, b), 0) / pairs.length;
    expect(bare).toBeGreaterThan(4.5 * thick);
    // In the display too, from joint to joint
    const front = pose("kantling");
    const bones = front.all(`${NECK} .rs-os-bone:not(.rs-os-nape)`);
    const joints = [...bones, front.all(FACE)[0]!].map((part) => front.point(part, [0, 0], 0));
    expect(lengthOf(joints)).toBeGreaterThan(1.3 * headOf(front, FACE, BEAK));
    for (const bone of bones)
      expect(strokeWidth(front, bone, 0)).toBeLessThan(lengthOf(joints) / 6);
  });

  it("FR-002: a small flat head, a short blunt bill with a straight gape, a big dark eye with lashes", () => {
    const p = pose("run");
    const [skull, bill, eye] = [SKULL, BILL, EYE].map((part) => p.box(part, 0));
    expect(headOf(p, SKULL, BILL)).toBeLessThan(p.box(BODY, 0).width / 3.5);
    expect(skull!.width).toBeGreaterThan(1.3 * skull!.height);
    const shown = bill!.right - skull!.right;
    expect(shown < skull!.width && bill!.height > 0.8 * shown).toBe(true);
    expect(p.box(".rs-os-side .rs-os-look > .rs-os-lash", 0).height).toBe(0);
    expect(eye!.height).toBeGreaterThan(0.4 * skull!.height);
    const lash = ".rs-os-side .rs-os-left .rs-os-lash";
    expect(p.box(lash, 0).top).toBeLessThan(eye!.top - 1);
    for (const paint of [HE, SHE]) {
      expect(luminance(paint(EYE))).toBeLessThan(0.03);
      expect(contrast(paint(lash), paint(SKULL))).toBeGreaterThan(4);
    }
    // The other eye is on the far side
    expect(p.all(".rs-os-side .rs-os-eye").map((part) => p.opacity(part, 0))).toEqual([1, 0]);
  });

  it("FR-003, FR-009: two toes on each foot, the inner one longer and thicker, with the only nail", () => {
    const p = pose("run");
    for (const leg of LEGS) {
      const toes = p
        .all(`.rs-os-${leg} .rs-os-foot > .rs-os-bone`)
        .map((toe) => strokeWidth(p, toe, 0));
      expect(toes).toHaveLength(2);
      expect(toes[0]).toBeGreaterThan(toes[1]!);
      const { inner, outer, ball, tip, nail } = jointsOf(p, leg, "rest");
      for (const toe of [inner, outer]) expect(distance(toe[0]!, ball)).toBeLessThan(0.1);
      expect(lengthOf(inner)).toBeGreaterThan(1.3 * lengthOf(outer));
      expect([isInside(tip, nail), isInside(outer.at(-1)!, nail)]).toEqual([true, false]);
    }
    const [nail, toe] = [".rs-os-near .rs-os-nail", ".rs-os-near .rs-os-toe"];
    for (const paint of [HE, SHE]) expect(contrast(paint(nail), paint(toe))).toBeGreaterThan(1.5);
    // From the front as well: a nail and an outer toe for each of the two feet
    const front = pose("kantling");
    for (const part of ["toe", "outer", "nail"])
      expect(front.strokes(`.rs-os-front > .rs-os-${part}`, 0), part).toHaveLength(2);
  });

  it("FR-003: the pieces of a leg meet, its ankle bends backward only, and it leaves the body at the flank", () => {
    const p = pose("run");
    for (const leg of LEGS)
      for (const t of ["rest" as const, ...moments(STRIDE, 0.01)]) {
        const { knee, shin, ankle, ball } = jointsOf(p, leg, t);
        const knob = p.box(`.rs-os-${leg} .rs-os-joint`, t);
        for (const end of [shin, [knob.x, knob.y] as Point])
          expect(distance(end, ankle), `${leg} at ${t}`).toBeLessThan(0.5);
        // To the left of the way from the knee to the toes: behind it, the bird runs to the right
        const side =
          (ball[0] - knee[0]) * (ankle[1] - knee[1]) - (ball[1] - knee[1]) * (ankle[0] - knee[0]);
        expect(side, `${leg} at ${t}`).toBeGreaterThan(0);
        expect(isInside(knee, outline(p, BODY, t))).toBe(true);
        expect(ankle[1]).toBeGreaterThan(p.box(BODY, t).bottom);
      }
    const [near, body, far] = [".rs-os-near", BODY, ".rs-os-far"].map((part) => p.all(part)[0]!);
    expect(isOver(near!, body!) && isOver(body!, far!)).toBe(true);
  });

  it("FR-004: each foot stands for 40 % of the stride and goes back with the ground, both in the air twice", () => {
    const p = pose("run");
    const { at, repeat } = dashesOf(p, ".rs-os-ground");
    const times = moments(STRIDE, 0.01).map((t) => t + 0.2);
    for (const leg of LEGS) {
      const [from, to] = STANCE[leg];
      const tip = (t: number) => jointsOf(p, leg, t).tip;
      expectPlanted(tip, at, { from, to, slack: 0.6, repeat });
      expect(tip(from)[0] - tip(to)[0]).toBeGreaterThan(30);
      for (const t of range(from, to, 0.01))
        expect(Math.abs(sole(p, leg, t) - ground(p, t)), `${leg} at ${t}`).toBeLessThan(0.9);
      const down = times.filter((t) => planted(p, leg, t)).length / times.length;
      expect(down > 0.36 && down < 0.46, `${leg}: ${down}`).toBe(true);
    }
    const steps = runs(times, (t) => LEGS.some((leg) => planted(p, leg, t)));
    const air = steps.filter((run) => !run.is).map((run) => run.to - run.from > 0.04);
    expect(air).toEqual([true, true]);
  });

  it("FR-004: in the air the ankle rises behind, the foot drawn up under it, then the leg reaches forward", () => {
    const p = pose("run");
    const near = (t: Time) => jointsOf(p, "near", t);
    const swing = range(STANCE.near[1] + 0.02, STANCE.near[0] + STRIDE - 0.02, 0.01);
    const folded = swing.reduce((a, b) => (near(b).ball[1] < near(a).ball[1] ? b : a));
    expect(folded - swing[0]!).toBeLessThan(0.6 * (swing.at(-1)! - swing[0]!));
    const { knee, ankle, ball } = near(folded);
    expect(ground(p, folded) - ball[1]).toBeGreaterThan(17);
    expect(ankle[0]).toBeLessThan(knee[0] - 8);
    expect(ankle[1]).toBeLessThan(near(STANCE.near[0] + 0.15).ankle[1] - 3);
    expect(near(swing.at(-1)!).tip[0]).toBeGreaterThan(knee[0] + 14);
    // The far leg does the same half a stride later
    for (const t of moments(STRIDE))
      expect(distance(near(t).tip, jointsOf(p, "far", t + STRIDE / 2).tip)).toBeLessThan(0.01);
    // At rest as at 0 s one foot pushes off while the other leg reaches forward
    expect(near("rest").tip[0]).toBeLessThan(knee[0] - 14);
    expect(planted(p, "near", "rest")).toBe(true);
    expect(jointsOf(p, "far", "rest").tip[0]).toBeGreaterThan(knee[0] + 14);
    expect(distance(near("rest").tip, near(0).tip)).toBeLessThan(0.1);
  });

  it("FR-005, FR-009: head and body nearly level, the neck upright, wing and tail that only give", () => {
    const p = pose("run");
    const all = moments(2.4, 0.02);
    const travel = (part: string) => spread(all.map((t) => p.box(part, t).y));
    expect(travel(BODY) > 1 && travel(BODY) < 2.5).toBe(true);
    expect(travel(SKULL)).toBeLessThan(0.6);
    for (const t of ["rest" as const, ...all]) {
      const [body, neck, wing] = [BODY, BARE, ".rs-os-wing"].map((part) => p.box(part, t));
      expect(turnOf(p.matrix(BODY, t))).toBe(0);
      expect(neck!.width).toBeLessThan(0.6 * neck!.height);
      expect(body!.top - p.box(SKULL, t).top).toBeGreaterThan(28);
      for (const part of [".rs-os-wing", ".rs-os-tail"])
        expect(Math.abs(turnOf(p.own(part, t))), `${part} at ${t}`).toBeLessThan(5);
      // The tail is up, the wing at the flank
      expect(p.box(".rs-os-tail", t).top).toBeLessThan(body!.top);
      expect(wing!.left > body!.left && wing!.right < body!.right).toBe(true);
      expect(wing!.top).toBeGreaterThan(body!.top);
    }
  });

  it("FR-006: he sits wide and low on his hocks, the belly off the ground, the head upright by the height of the back", () => {
    const p = pose("kantling");
    const shank = ".rs-os-front > .rs-os-bone:not(.rs-os-toe,.rs-os-outer)";
    for (const t of ["rest" as const, ...moments(2.4, 0.04)]) {
      const [trunk, line] = [p.box(TRUNK, t), ground(p, t)];
      const [left, right] = WINGS.map((wing) => p.box(wing, t));
      expect(right!.right - left!.left).toBeGreaterThan(1.45 * (line - trunk.top));
      expect(line - trunk.bottom).toBeGreaterThan(12);
      const hocks = p.all(".rs-os-front > .rs-os-joint").map((hock) => p.box(hock, t));
      expect(hocks).toHaveLength(2);
      for (const [i, hock] of hocks.entries()) {
        const [top, end] = p.strokes(shank, t)[i]!;
        expect(top![1]).toBeLessThan(trunk.bottom);
        expect(distance(end!, [hock.x, hock.y])).toBeLessThan(1);
        expect(line - hock.bottom).toBeLessThan(5);
      }
      expect(Math.abs(turnOf(p.matrix(FACE, t))), `head at ${t}`).toBeLessThan(20);
      expect(Math.abs(trunk.top - p.box(FACE, t).top), `head at ${t}`).toBeLessThan(11);
    }
  });

  it("FR-006: the neck swings to both sides, the wing on the side of the head low, the other one up", () => {
    const p = pose("kantling");
    const face = (t: Time) => p.box(FACE, t).x;
    const above = (wing: string, t: Time) => ground(p, t) - p.box(wing, t).bottom;
    const eyes = (t: Time) => p.all(`${NECK} .rs-os-eye`).filter((eye) => p.opacity(eye, t)).length;
    for (const [side, times] of [
      [1, ["rest", ...range(2.3, 2.5, 0.02)]],
      [-1, range(1.1, 1.3, 0.02)],
    ] as const)
      for (const t of times) {
        expect(side * (face(t) - 50), `at ${t}`).toBeGreaterThan(30);
        // In profile there, the bill outward
        expect(side * (p.box(BEAK, t).x - face(t))).toBeGreaterThan(5);
        expect(eyes(t)).toBe(1);
        const [other, near] = side > 0 ? WINGS : [WINGS[1], WINGS[0]];
        expect(above(near, t)).toBeLessThan(3);
        expect(above(other, t)).toBeGreaterThan(20);
        expect(p.box(other, t).top - p.box(TRUNK, t).top).toBeLessThan(5);
      }
    // As the head crosses the middle the raised wing comes down; both lie on the ground, then the other one rises
    const sides = runs(moments(2.4, 0.02), (t) => face(t) > 50);
    expect(sides.map((run) => run.is)).toEqual([true, false, true]);
    for (const [i, { to }] of sides.slice(0, 2).entries()) {
      const [sinking, waiting] = [WINGS[i]!, WINGS[1 - i]!];
      expect(eyes(to)).toBe(2);
      expect(above(sinking, to)).toBeLessThan(above(sinking, to - 0.2) - 5);
      for (const wing of WINGS) expect(above(wing, to + 0.23)).toBeLessThan(3);
      expect(above(waiting, to + 0.5)).toBeGreaterThan(15);
    }
  });

  it("FR-002, FR-009: he is black, white and pink with a white ring, she gray-brown and duller without one", () => {
    expect(luminance(HE(BODY))).toBeLessThan(0.06);
    for (const part of [".rs-os-side .rs-os-plume", RING])
      expect(luminance(HE(part)), part).toBeGreaterThan(0.8);
    const [r, g, b] = channels(SHE(BODY));
    expect(r > g && g > b && r - b < 60).toBe(true);
    expect(luminance(SHE(BODY))).toBeGreaterThan(3 * luminance(HE(BODY)));
    expect(chroma(SHE(SKULL))).toBeLessThan(0.6 * chroma(HE(SKULL)));
    expect(SHE(RING)).toBe(SHE(BARE));
    // Where the feathers begin
    const p = pose("run");
    const [{ top, bottom }, feathers] = [
      p.painted(RING, 0)!,
      p.box(".rs-os-side .rs-os-ruff", 0).top,
    ];
    expect(top < feathers && feathers < bottom).toBe(true);
    // Never blue
    for (const paint of [HE, SHE])
      for (const part of [SKULL, BARE, ".rs-os-near .rs-os-skin", ".rs-os-far .rs-os-skin"]) {
        const [red, green, blue] = channels(paint(part));
        expect(red > green + 20 && red > blue + 20, part).toBe(true);
      }
  });

  it("FR-007: only the male displays, and `color` and `secondaryColor` change him in every morph", () => {
    const feathers = [TRUNK, ".rs-os-front .rs-os-ruff", `${WINGS[1]} > .rs-os-plume`];
    const parts = [...feathers, `${NECK} .rs-os-ring`, FACE, BEAK];
    const colors = (props: Parameters<typeof setup>[0]) =>
      parts.map((part) => painter(setup({ behavior: "kantling", ...props }).frame, 0)(part));
    const he = [BODY, BODY, ".rs-os-tail .rs-os-plume", RING, SKULL, BILL];
    const [a, b] = ["#336699", "#ffcc00"];
    for (const morph of ["male", "female"] as const) {
      expect(colors({ morph })).toEqual(he.map((part) => HE(part)));
      const own = colors({ morph, color: a, secondaryColor: b });
      expect(own.slice(0, 4)).toEqual([a, a, b, b]);
    }
  });

  it("FR-008: in mono ink, with paper lines between the parts and paper eyes", () => {
    const [run, display] = (["run", "kantling"] as const).map((behavior) =>
      poseOf(setup({ ...MONO, behavior, morph: "female" }).frame),
    ) as [Pose, Pose];
    const [near, far] = [".rs-os-near .rs-os-skin", ".rs-os-far .rs-os-skin"];
    const plumes = WINGS.map((wing) => `${wing} > .rs-os-plume`);
    for (const [p, lined, plain, eye] of [
      [run, [BODY, ".rs-os-side .rs-os-plume", near], [SKULL, far], EYE],
      [display, [TRUNK, ...plumes], [FACE], `${NECK} .rs-os-left .rs-os-eye`],
    ] as const) {
      for (const part of [...lined, ...plain]) expect(paintOf(p, part), part).toBe(MONO.color);
      for (const part of lined) {
        expect(paintOf(p, part, "stroke"), part).toBe(MONO.secondaryColor);
        for (const line of p.all(part))
          expect(strokeWidth(p, line, 0), part).toBeGreaterThanOrEqual(1);
      }
      expect(paintOf(p, eye)).toBe(MONO.secondaryColor);
      expect(paintOf(p, `${eye} + .rs-os-glint`)).toBe(MONO.color);
    }
    // Wider paper lines lie below the near shank and its toes, where the legs cross, and below the neck and the wings
    for (const [p, group, part, gap] of [
      [run, ".rs-os-near .rs-os-hock", "bone", 1],
      [run, ".rs-os-near .rs-os-foot", "bone", 1],
      [display, ".rs-os-crop > g", "bone:not(.rs-os-nape)", 2],
      [display, ".rs-os-front", "body", 1],
    ] as const) {
      const below = `${group} > .rs-os-hem .rs-os-${part}`;
      const above = `${group} > .rs-os-hem ~ * .rs-os-${part},${group} > .rs-os-hem ~ .rs-os-${part}`;
      expect(paintOf(p, below, "stroke", 0.2), below).toBe(MONO.secondaryColor);
      const [hem, line] = [p.all(below)[0]!, p.all(above).at(-1)!];
      expect(isOver(line, hem), below).toBe(true);
      expect(strokeWidth(p, hem, 0) - strokeWidth(p, line, 0), below).toBeGreaterThanOrEqual(
        2 * gap,
      );
    }
  });

  it("FR-010: what forms the outline is seen on white and on dark pages", () => {
    for (const page of ["#ffffff", "#0d1117"]) {
      for (const morph of ["male", "female"] as const)
        for (const part of [BODY, ".rs-os-side .rs-os-plume"])
          expect(contrast(paintOf(pose("run", morph), part, "stroke"), page)).toBeGreaterThan(2.9);
      for (const paint of [HE, SHE])
        for (const part of [SKULL, BARE, ".rs-os-near .rs-os-skin"])
          expect(contrast(paint(part), page), `${part} on ${page}`).toBeGreaterThan(1.8);
    }
  });
});
