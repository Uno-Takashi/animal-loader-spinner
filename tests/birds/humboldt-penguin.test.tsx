import { describe, expect, it } from "vitest";
import { HUMBOLDT_PENGUIN_INFO, HumboldtPenguinSpinner } from "../../src/birds/humboldt-penguin";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  distance,
  expectPlanted,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/035-humboldt-penguin/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HumboldtPenguinSpinner);

/** The behaviors with the seconds after which everything but the blink repeats. */
const PERIODS = { hurdle: 3.8, bray: 6, waddle: 0.75 };
const BEHAVIORS = ["hurdle", "bray", "waddle"] as const;
const TRAVELLING = ["hurdle", "waddle"] as const;

/** The bird, the hurdle and the ground of a behavior. Times are in seconds. */
function scene(behavior: keyof typeof PERIODS) {
  const pose = poseOf(setup({ behavior }).frame);
  const times = moments(PERIODS[behavior], 0.01);
  const foot = (name: string) => {
    const toe = (t: Time) => pose.point(`.rs-hp-${name}`, [52.6, 90], t);
    const level = Math.max(...times.map((t) => toe(t)[1]));
    // A foot turns around its toes as it leaves the ground
    return { name, toe, level, isDown: (t: number) => level - toe(t)[1] < 0.15 };
  };
  const feet = [foot("p"), foot("q")] as const;
  return {
    pose,
    times,
    feet,
    /** The stretches of time in which no foot is on the ground. */
    air: runs(times, (t) => !feet.some(({ isDown }) => isDown(t))).filter(({ is }) => is),
    ground: (t: number) => pose.matrix(".rs-hp-mark", t)[4],
    hip: (t: number) => pose.point(".rs-hp-k", [40, 76], t)[1],
    bird: (t: Time) => pose.strokes(".rs-hp-h", t).flat(),
    /** How far a part is turned in the frame, and by its own motion alone. */
    turn: (part: string, t: Time) => turnOf(pose.matrix(`.rs-hp-${part}`, t)),
    own: (part: string, t: Time) => turnOf(pose.own(`.rs-hp-${part}`, t)),
  };
}

/** Fails unless a value lies between two others. */
function expectBetween(value: number | undefined, low: number, high: number, where?: string) {
  expect(value, where).toBeGreaterThan(low);
  expect(value, where).toBeLessThan(high);
}
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
const token = (props: Parameters<typeof setup>[0], name: string) =>
  setup(props).frame.style.getPropertyValue(`--rs-${name}`);

describe("Humboldt penguin", () => {
  describeSpinnerContract(HumboldtPenguinSpinner, HUMBOLDT_PENGUIN_INFO, {
    spec: "035-humboldt-penguin",
    scientificName: "Spheniscus humboldti",
    behaviors: { hurdle: 3.8, bray: 6, waddle: 3 },
    morphs: ["normal", "juvenile"],
    primary: "body",
    secondary: "belly",
  });

  it("FR-001, FR-002, FR-004: trunk and tail in one piece, one band down the flank, spots, stiff flippers", () => {
    const { pose } = scene("hurdle");
    const outline = pose.strokes(".rs-hp-k > .rs-hp-f", "rest").flat();
    const tail = outline.reduce((a, b) => (b[0] < a[0] ? b : a));
    expect(tail[0]).toBeLessThan(pose.box(".rs-hp-p", "rest").left - 10);
    expect(tail[1]).toBeGreaterThan(pose.point(".rs-hp-k", [40, 76], "rest")[1]);
    // One band, not the two of the Magellanic penguin, from the front of the breast to the thigh
    const [front, band] = [".rs-hp-k > .rs-hp-w", ".rs-hp-band"].map((s) => pose.box(s, "rest"));
    expect(band?.top).toBeLessThan((front?.top ?? 0) + 10);
    expect(band?.bottom).toBeGreaterThan((front?.bottom ?? 0) - 5);
    expect(band?.right).toBeGreaterThan((front?.right ?? 0) - 1);
    expect(pose.strokes(".rs-hp-dots", "rest").length).toBeGreaterThanOrEqual(4);
    for (const wing of ["l", "r"]) expect(pose.all(`.rs-hp-${wing} .rs-hp-f`)).toHaveLength(1);
  });

  it("FR-003: a white border around the face, bare skin at the base of a dark bill with a pale bar", () => {
    const { pose } = scene("hurdle");
    const face = (selector: string) => {
      const found = pose.all(`.rs-hp-d ${selector}`).filter((e) => !e.closest(".rs-hp-j"));
      return found.map((e) => boxOf(strokesOf(e).flat()));
    };
    const [border, ...borders] = face(".rs-hp-pale:not(.rs-hp-thin)");
    const [skin, ...skins] = face(".rs-hp-skin");
    const [bar, ...bars] = face(".rs-hp-thin");
    expect([...borders, ...skins, ...bars]).toHaveLength(0);
    expect(border?.left).toBeLessThan((skin?.left ?? 0) - 3);
    expect(bar?.left).toBeGreaterThan(skin?.right ?? 100);
    expect(face(".rs-hp-f").filter(({ right }) => right > (bar?.right ?? 100) + 2)).toHaveLength(1);
  });

  it.each(BEHAVIORS)("FR-006: in %s a foot on the ground moves exactly with it", (behavior) => {
    const { pose, times, feet, air, ground } = scene(behavior);
    for (const { name, toe, level, isDown } of feet) {
      const stands = runs(times, isDown).filter(({ is }) => is);
      // Without the instants in which it is set down and leaves
      for (const { from, to } of stands.filter(({ from, to }) => to - from > 0.03))
        expectPlanted(toe, ground, { from: from + 0.01, to: to - 0.02, slack: 0.3 });
      const seconds = stands.reduce((sum, { from, to }) => sum + to - from, 0);
      expect(seconds / PERIODS[behavior]).toBeGreaterThan(0.5);
      for (const t of times)
        expect(pose.box(`.rs-hp-${name}`, t).bottom - level, `sinks at ${t}`).toBeLessThan(0.3);
    }
    expect(air).toHaveLength(behavior === "hurdle" ? 1 : 0);
    // The ground never stops or runs backward
    if (behavior !== "bray")
      for (const t of times.slice(1)) expect(ground(t)).toBeLessThan(ground(t - 0.01) - 0.05);
  });

  it.each(BEHAVIORS)("FR-004: in %s the legs always end in the body", (behavior) => {
    const { pose, times } = scene(behavior);
    const drawn = strokesOf(pose.all(".rs-hp-foot")[0]).flat();
    const corners = drawn.filter(([, y]) => y === boxOf(drawn).top);
    expect(spread(corners.map(([x]) => x))).toBeGreaterThan(3);
    for (const t of times) {
      const trunk = pose.strokes(".rs-hp-k > .rs-hp-f", t).flat();
      for (const foot of pose.all(".rs-hp-foot"))
        for (const corner of corners)
          expect(isInside(pose.point(foot, corner, t), trunk), `at ${t}`).toBe(true);
    }
  });

  it("FR-005, SC-001: one hop, off both feet and onto both, up and down like a thrown body", () => {
    const { pose, times, feet, air } = scene("hurdle");
    const { from, to } = air[0] as (typeof air)[0];
    expectBetween(to - from, 0.3, 0.45);
    // Side by side from the crouch until after the landing
    const apart = (t: number) => feet[1].toe(t)[0] - feet[0].toe(t)[0];
    for (const t of times.filter((t) => t > from - 0.4 && t < to + 0.2))
      expect(apart(t), `at ${t}`).toBeCloseTo(apart(from), 1);
    const height = (share: number) =>
      -pose.own(".rs-hp-h", from - 0.005 + share * (to - from + 0.01))[5];
    expect(height(0.5)).toBeGreaterThan(20);
    for (const share of [0.1, 0.3, 0.4, 0.6, 0.7, 0.9])
      expect(height(share) / height(0.5)).toBeCloseTo(4 * share * (1 - share), 1);
  });

  it("FR-005: it crouches, gets more upright in the air and gives way, with still flippers", () => {
    const { times, hip, turn, own } = scene("hurdle");
    expect(turn("k", 2.65)).toBeGreaterThan(turn("k", 1) + 20);
    expect(hip(2.65)).toBeGreaterThan(hip(1) + 2);
    expect(turn("k", 3.2)).toBeLessThan(turn("k", 2.88) - 5);
    expect(hip(3.4)).toBeGreaterThan(hip(1) + 2);
    // It looks down at the bar before it crouches, but never up or straight down
    expect(turn("j", 2.24)).toBeGreaterThan(turn("j", 1.8) + 5);
    for (const t of times) expectBetween(turn("j", t), 0, 35, `bill at ${t}`);
    // The near flipper trails behind the flank, the far one shows in front of the belly
    const held = { l: own("l", 2.87), r: own("r", 2.87) };
    expectBetween(held.l, 10, 30);
    expectBetween(held.r, -60, -25);
    for (const t of times.filter((t) => t > 2.6 && t < 3.3))
      for (const wing of ["l", "r"] as const) expect(own(wing, t)).toBeCloseTo(held[wing], 5);
  });

  it("FR-007: a low striped bar between two posts, of which only the near one is before the bird", () => {
    const { pose, bird, feet } = scene("hurdle");
    const [behind, front] = pose.all(".rs-hp-hu") as [Element, Element];
    const box = (half: Element, name: string) =>
      pose.box(half.querySelector(`.rs-hp-${name}`) as Element, 0);
    const [bar, far, near] = [box(behind, "bar"), box(behind, "post"), box(front, "post")];
    expect(distance([bar.left, bar.bottom], [near.x, near.top])).toBeLessThan(3);
    expect(Math.abs(bar.top - far.top)).toBeLessThan(3);
    const [{ level }] = feet;
    expectBetween((level - bar.y) / (level - boxOf(bird(1.9)).top), 0.18, 0.27);
    expect(pose.value(pose.all(".rs-hp-bar")[0] as Element, "stroke-dasharray", 0)).toBeDefined();
    expect(token({}, "stripe")).not.toBe(token({}, "post"));
    const [body] = pose.all(".rs-hp-h") as [Element];
    expect(isOver(body, behind)).toBe(true);
    expect(isOver(front, body)).toBe(true);
    expect(front.querySelector(".rs-hp-bar")).toBeNull();
  });

  it("FR-007: feet, belly and tail pass over the bar and never touch it", () => {
    const { pose, times, bird } = scene("hurdle");
    const over: number[] = [];
    for (const t of times)
      for (const bar of pose.all(".rs-hp-bar")) {
        // The bird walks in the middle of the path, and so meets the middle of the slanting bar
        const { x, y } = pose.box(bar, t);
        const above = bird(t).filter((p) => Math.abs(p[0] - x) < 2.1);
        if (above.length === 0) continue;
        over.push(t);
        // 1.6 is half the width of the bar
        expect(y - 1.6 - boxOf(above).bottom, `at ${t}`).toBeGreaterThan(1);
      }
    // From before it takes off, when the breast reaches over it, until the tail is past it
    expect(over[0]).toBeLessThan(2.87);
    expectBetween(over.at(-1), 3.15, 3.4);
  });

  it("FR-007, SC-002: the hurdle comes and goes through the edges of the frame", () => {
    const { pose } = scene("hurdle");
    const shown = (t: number) => {
      const boxes = pose.all(".rs-hp-hu path").map((path) => pose.box(path, t));
      return boxes.filter((b) => b.right > -2 && b.left < 102).map((b) => b.left);
    };
    // The two hurdles are one travel apart: the second has taken the place of the first
    const [first, last] = [shown(0), shown(PERIODS.hurdle - 1e-6)];
    expect(first.length).toBeGreaterThan(0);
    expect(last).toHaveLength(first.length);
    first.forEach((left, i) => expect(last[i]).toBeCloseTo(left, 1));
  });

  it.each(TRAVELLING)("SC-002: in %s the marks and the fence close without a jump", (behavior) => {
    const { pose, ground } = scene(behavior);
    const end = PERIODS[behavior] - 1e-6;
    for (const line of [".rs-hp-mark", ".rs-hp-picket"]) {
      const dashes = (pose.value(line, "stroke-dasharray", 0) ?? "").split(" ").map(Number);
      const length = dashes.reduce((a, b) => a + b) * pose.matrix(line, 0)[0];
      const count = (ground(0) - ground(end)) / length;
      expect(Math.round(count)).toBeGreaterThan(0);
      expect(count).toBeCloseTo(Math.round(count), 3);
      expect(pose.box(line, 0).left).toBeLessThan(-4);
      expect(pose.box(line, end).right).toBeGreaterThan(104);
    }
  });

  it.each(BEHAVIORS)("SC-002: in %s the bird stays in the frame and never jumps", (behavior) => {
    const { pose, times, bird } = scene(behavior);
    expectSeamless(pose, ".rs-hp-g");
    let before = bird(0);
    for (const t of times) {
      const now = bird(t);
      const { left, right, top, bottom } = boxOf(now);
      expect(Math.min(left, top, 100 - right, 100 - bottom), `at ${t}`).toBeGreaterThan(1);
      const step = Math.max(...now.map((p, i) => distance(p, before[i] as Point)));
      expect(step, `at ${t}`).toBeLessThan(5);
      before = now;
    }
  });

  it("FR-008: bill to the sky, flippers out, three calls, flippers down, bill down", () => {
    const { pose, times, turn, own } = scene("bray");
    /** From when to when a part is out of its rest. */
    const away = (part: string) => {
      const least = spread(times.map((t) => own(part, t))) / 100;
      const moved = times.filter((t) => Math.abs(own(part, t) - own(part, 0)) > least);
      return [moved[0] as number, moved.at(-1) as number] as const;
    };
    const [head, jaw] = [away("d:last-child"), away("j")];
    for (const wing of [away("l"), away("r")]) {
      const order = [head[0], wing[0], jaw[0], jaw[1], wing[1], head[1]];
      expect(order).toEqual([...new Set(order)].sort((a, b) => a - b));
    }
    // The near flipper to the back, the far one to the front
    expect(own("l", 2)).toBeGreaterThan(own("l", 0) + 15);
    expect(own("r", 2)).toBeLessThan(own("r", 0) - 15);
    const calls = runs(times, (t) => own("j", t) >= 20).filter(({ is }) => is);
    expect(calls).toHaveLength(3);
    for (const { from, to } of calls) {
      expectBetween(turn("d:last-child", from), -90, -60);
      expect(pose.own(".rs-hp-n", from)[3]).toBeGreaterThan(1.05); // stretched
      const call = times.filter((t) => t > from - 0.2 && t < to + 0.2);
      expect(Math.max(...call.map((t) => own("j", t)))).toBeGreaterThanOrEqual(28);
      for (const wing of ["l", "r"])
        expect(spread(call.map((t) => own(wing, t))), `${wing} at ${from}`).toBeGreaterThan(8);
    }
    // The pink inside fills the open bill, but ends before its tip
    const [mouth, lower] = [".rs-hp-skin", ".rs-hp-f"].map((selector) =>
      boxOf(strokesOf(pose.all(`.rs-hp-j ${selector}`)[0]).flat()),
    );
    expect(mouth?.top).toBeLessThan((lower?.top ?? 0) - 4);
    expect(mouth?.right).toBeLessThan((lower?.right ?? 0) - 1);
  });

  it.each(["bray", "waddle"] as const)("FR-008, FR-009: %s has no hurdle, no hop", (behavior) => {
    const { pose } = scene(behavior);
    for (const half of pose.all(".rs-hp-hu")) expect(pose.opacity(half, 0)).toBe(0);
    expect(pose.motion(".rs-hp-h")).toBeUndefined();
  });

  it.each(TRAVELLING)("FR-009: in %s the body rises and rocks with each step", (behavior) => {
    const { times, turn, own, hip } = scene(behavior);
    const step = times.filter((t) => t < 0.375);
    expectBetween(spread(step.map((t) => turn("k", t))), 3, 7);
    expect(spread(step.map(hip))).toBeGreaterThan(1.5);
    // The head goes with the body, without bobbing like a pigeon's
    for (const part of ["n", "d:last-child"])
      expect(spread(step.map((t) => own(part, t)))).toBeLessThan(1);
  });

  it("FR-013: it blinks once per cycle in every behavior", () => {
    for (const { id, cycleSeconds } of HUMBOLDT_PENGUIN_INFO.behaviors) {
      const { pose } = scene(id);
      const lids = runs(moments(cycleSeconds, 0.01), (t) => pose.own(".rs-hp-eye", t)[3] < 0.25);
      expect(lids.filter(({ is }) => is)).toHaveLength(1);
    }
  });

  it("under reduced motion it stands upright with the bill closed, in front of the hurdle", () => {
    const { pose, bird, turn, own } = scene("hurdle");
    expect(own("j", "rest")).toBe(0);
    expectBetween(turn("k", "rest"), -1, 15);
    const parts = pose.all(".rs-hp-hu path").map((path) => pose.box(path, "rest"));
    const shown = parts.filter(({ right }) => right > 0);
    expect(shown).toHaveLength(3);
    for (const { left } of shown) expect(left).toBeGreaterThan(boxOf(bird("rest")).right - 5);
  });

  it("FR-007, FR-010: neither path nor fence in mono", () => {
    const scenery = ".rs-hp-path, .rs-hp-rail, .rs-hp-picket";
    expect(setup().frame.querySelectorAll(scenery)).toHaveLength(3);
    expect(setup({ variant: "mono" }).frame.querySelectorAll(scenery)).toHaveLength(0);
  });

  it.each([
    ["normal", "body", "belly"],
    ["juvenile", "belly", "body"],
  ] as const)("FR-003, FR-010 to FR-012: the colors of %s", (morph, band, throat) => {
    const mono = (name: string) => token({ morph, variant: "mono" }, name);
    expect(token({ morph }, "band")).toBe(`var(--rs-${band})`);
    expect([mono("band"), mono("throat")]).toEqual([mono(band), mono(throat)]);
    expect(mono("body")).not.toBe(mono("belly"));
    for (const name of ["rim", "foot", "far", "eye", "post", "mark"])
      expect(mono(name), name).toBe(mono("body"));
    for (const name of ["pale", "skin", "stripe"]) expect(mono(name), name).toBe(mono("belly"));
    // Dark feet, not orange ones, and pink skin
    expect(Math.max(...channels(token({ morph }, "foot")))).toBeLessThan(0x80);
    const [red, green, blue] = channels(token({ morph }, "skin"));
    expect(red).toBeGreaterThan(Math.max(0xa0, green));
    expect(Math.abs(green - blue)).toBeLessThan(0x20);
  });

  it("FR-003, FR-011: the throat and the border of the face are white, in the juvenile dull", () => {
    const young = { morph: "juvenile" } as const;
    expect(token({}, "throat")).toBe("var(--rs-belly)");
    expect(lightness(token(young, "throat"))).toBeLessThan(lightness(token({}, "belly")) - 0x100);
    const border = (props: Parameters<typeof setup>[0]) =>
      lightness(token(props, "pale")) - lightness(token(props, "body"));
    expectBetween(border(young), 0x40, border({}) / 3);
  });
});
