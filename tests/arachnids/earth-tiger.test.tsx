import { describe, expect, it } from "vitest";
import { EARTH_TIGER_INFO, EarthTigerSpinner } from "../../src/arachnids/earth-tiger";
import type { EarthTigerBehavior } from "../../src/arachnids/earth-tiger";
import { describeSpinnerContract } from "../contract";
import { channels, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  distance,
  expectSeamless,
  isOver,
  moments,
  poseOf,
  range,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/037-earth-tiger/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(EarthTigerSpinner);
const BEHAVIORS = EARTH_TIGER_INFO.behaviors;

const LEGS = ["l1", "l2", "l3", "l4"] as const;
const SIDES = ["lt", "rt"] as const;
const FEET = SIDES.flatMap((side) => LEGS.map((leg) => `${side} ${leg}`));
const ANIMAL = ".rs-et-animal";
/** The middle of the carapace. */
const MIDDLE: Point = [50, 49];
/** The upper edge of what can be seen of the animal while it is in its burrow. */
const ROOF = 17;

const endOf = (path: Element) => strokesOf(path)[0]?.at(-1) as Point;

/** Plays a behavior: where the body and each foot are, in the picture. A leg is named "lt l1". */
function play(behavior: EarthTigerBehavior) {
  const { frame } = setup({ behavior });
  const pose = poseOf(frame);
  const partOf = (name: string, part: "shin" | "thigh") => {
    const [side, leg] = name.split(" ");
    return pose.all(`.rs-et-${side} .rs-et-${leg} .rs-et-${part}`)[0] as Element;
  };
  const end = (part: "shin" | "thigh") => {
    const parts = new Map(
      FEET.map((name) => [name, { path: partOf(name, part), at: endOf(partOf(name, part)) }]),
    );
    return (name: string, t: Time) => {
      const { path, at } = parts.get(name) as { path: Element; at: Point };
      return pose.point(path, at, t);
    };
  };
  const leg = (name: string) => partOf(name, "shin").parentElement as Element;
  const swing = (name: string, t: Time) => pose.own(leg(name), t);
  return {
    frame,
    pose,
    leg,
    /** How far the body is from its place outside the burrow. */
    body: (t: Time): Point => {
      const [x, y] = pose.point(ANIMAL, MIDDLE, t);
      return [x - MIDDLE[0], y - MIDDLE[1]];
    },
    eyes: (t: Time) => pose.box(".rs-et-eye", t).y,
    jaws: (t: Time) => pose.box(".rs-et-jaw", t).bottom,
    foot: end("shin"),
    knee: end("thigh"),
    turn: (name: string, t: Time) => turnOf(swing(name, t)),
    /** How far a leg is stretched, 1 as it is drawn. */
    stretch: (name: string, t: Time) => Math.hypot(...(swing(name, t).slice(0, 2) as Point)),
  };
}

describe("Earth tiger", () => {
  describeSpinnerContract(EarthTigerSpinner, EARTH_TIGER_INFO, {
    spec: "037-earth-tiger",
    scientificName: "Melopoeus lividus",
    behaviors: { emerge: 6, dig: 5, walk: 3.2 },
    morphs: ["normal", "mature-male"],
    primary: "leg",
    secondary: "body",
  });

  it("FR-001, FR-002: from above, head down, with eight legs and two short palps", () => {
    const { pose, eyes } = play("walk");
    expect(pose.all(ANIMAL)).toHaveLength(1);
    expect(eyes("rest")).toBeGreaterThan(pose.box(".rs-et-abdomen", "rest").bottom);
    for (const side of SIDES) {
      const names = pose
        .all(`.rs-et-${side} [class^="rs-et-l"]`)
        .map((leg) => leg.getAttribute("class"));
      expect(names.sort()).toEqual(["rs-et-l1", "rs-et-l2", "rs-et-l3", "rs-et-l4", "rs-et-lp"]);
    }
    const reach = (leg: string) =>
      endOf(pose.all(`.rs-et-lt .rs-et-${leg} .rs-et-shin`)[0] as Element)[0];
    expect(reach("lp")).toBeLessThan(reach("l1") * 0.6);
    for (const leg of ["l1", "l2", "l4"]) expect(reach("l3")).toBeLessThan(reach(leg));
  });

  it("FR-003, FR-009: every other part is one the spec names", () => {
    const names = play("walk")
      .pose.all(`${ANIMAL} :is(path,circle,ellipse)`)
      .filter((shape) => !shape.closest(".rs-et-lt,.rs-et-rt"))
      .map((shape) => shape.getAttribute("class"));
    // abdomen, its dark mark, chelicerae, carapace, its grooves, eyes: no fangs, no bald patch
    expect(names).toEqual([
      "rs-et-abdomen",
      "rs-et-line",
      "rs-et-jaw",
      "rs-et-body",
      "rs-et-groove",
      "rs-et-eye",
    ]);
  });

  it("FR-004: the burrow is hidden in walk only, and the rear of the animal is cut off at its roof", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { pose } = play(id);
      const walks = id === "walk";
      const [clip] = pose.all(".rs-et-clip") as [Element];
      const hood = pose.all(".rs-et-hood")[0] as Element;
      expect(pose.value(clip, "overflow", "rest")).toBe(walks ? "visible" : undefined);
      expect(clip.getAttribute("y")).toBe(`${ROOF}`);
      expect(clip.getAttribute("viewBox")).toBe(`0 ${ROOF} 100 ${100 - ROOF}`);
      expect(clip.querySelectorAll(ANIMAL)).toHaveLength(1);
      // The hood of silk covers the line where the animal is cut off
      expect(isOver(hood, clip)).toBe(true);
      for (const part of pose.all(".rs-et-burrow")) {
        for (const t of ["rest" as const, ...moments(cycleSeconds, 0.5)]) {
          expect(pose.opacity(part, t), id).toBe(walks ? 0 : 1);
        }
      }
    }
  });

  it("FR-005, SC-001: it is out at first, goes back until its face looks out, and comes out again", () => {
    const { pose, body, eyes, jaws, foot } = play("emerge");
    for (const t of [...range(0, 0.6, 0.1), ...range(5.4, 6, 0.1)]) {
      expect(Math.hypot(...body(t)), `body at ${t}`).toBeCloseTo(0);
      expect(pose.matrix(ANIMAL, t)[0]).toBeCloseTo(1);
    }
    for (const t of moments(6)) {
      // Never an empty hole: the eyes stay clear of the hood (it ends at 18), and three feet a side show
      expect(eyes(t), `eyes at ${t}`).toBeGreaterThan(22);
      for (const name of FEET.filter((each) => !each.endsWith("l4"))) {
        expect(foot(name, t)[1], `${name} at ${t}`).toBeGreaterThan(28);
      }
      // It only moves one way at a time, and never jumps
      const step = body(t + 0.05)[1] - body(t)[1];
      expect(Math.abs(step)).toBeLessThan(3);
      if (t < 2.99) expect(step).toBeLessThanOrEqual(1e-9);
      else expect(step).toBeGreaterThanOrEqual(-1e-9);
    }
    // In the burrow the whole head is over the hole, which ends at 45.5, and leg IV is out of sight
    expect(jaws(3)).toBeLessThan(43);
    for (const name of ["lt l4", "rt l4"]) expect(foot(name, 3)[1]).toBeLessThan(ROOF);
    const inside = moments(6, 0.02).filter((t) => body(t)[1] < body(3)[1] + 0.5);
    expect(inside.length * 0.02).toBeLessThan(0.75);
  });

  it("FR-006: a leg keeps its length: it swings, and neither folds up nor turns over", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { stretch, turn } = play(id);
      for (const name of FEET) {
        // Leg IV is at its shortest while its end is under the hood
        const least = id === "emerge" && name.endsWith("l4") ? 0.67 : 0.7;
        for (const t of moments(cycleSeconds, 0.02)) {
          expect(stretch(name, t), `${id} ${name} at ${t}`).toBeGreaterThan(least);
          expect(stretch(name, t), `${id} ${name} at ${t}`).toBeLessThan(1.25);
          const step = ((turn(name, t + 0.04) - turn(name, t) + 540) % 360) - 180;
          expect(Math.abs(step), `${id} ${name} turns at ${t}`).toBeLessThan(12);
        }
      }
    }
  });

  it("FR-006: a foot on the ground stays in its place while the body moves over it", () => {
    for (const [behavior, from, to] of [
      ["emerge", 0.6, 2.76],
      ["emerge", 3.24, 5.4],
      ["dig", 0.9, 2],
      ["dig", 3, 4.1],
    ] as const) {
      const { foot } = play(behavior);
      const times = range(from, to, 0.02);
      for (const name of FEET.filter((each) => !each.endsWith("l4"))) {
        // When this foot is within 0.75 of one place for 0.2 s or more; in between it steps
        const standing = new Set<number>();
        let first = 0;
        times.forEach((t, i) => {
          while (distance(foot(name, times[first] ?? NaN), foot(name, t)) > 0.75) first++;
          if (i - first >= 10) for (let k = first; k <= i; k++) standing.add(k);
        });
        const share = standing.size / times.length;
        const least = name.endsWith("l1") ? 0.45 : 0.68;
        expect(share, `${behavior} from ${from}: ${name}`).toBeGreaterThan(least);
      }
    }
  });

  it("FR-006: on the way out the legs step from the front to the back, left before right, and in reverse on the way back", () => {
    const { foot } = play("emerge");
    // When a foot first leaves its place in the burrow, and when it is back there
    const leaves = (name: string) =>
      range(3.24, 5.4, 0.02).find((t) => distance(foot(name, t), foot(name, 3)) > 2.5) ??
      Number.NaN;
    const returns = (name: string) =>
      range(0.6, 2.8, 0.02).find((t) => distance(foot(name, t), foot(name, 3)) < 2.5) ?? Number.NaN;
    for (const side of SIDES) {
      const [first = 0, second = 0, third = 0] = LEGS.map((leg) => leaves(`${side} ${leg}`));
      expect(first).toBeLessThan(second);
      expect(second).toBeLessThan(third);
      expect(returns(`${side} l3`)).toBeLessThan(returns(`${side} l2`));
      expect(returns(`${side} l2`)).toBeLessThan(returns(`${side} l1`));
      // Leg IV appears from under the hood as the last one
      const up = range(3.24, 5.4, 0.02).find((t) => foot(`${side} l4`, t)[1] > ROOF) ?? 0;
      expect(up).toBeGreaterThan(third + 0.5);
    }
    for (const leg of ["l1", "l2", "l3"]) {
      expect(leaves(`lt ${leg}`)).toBeLessThan(leaves(`rt ${leg}`));
    }
  });

  it("FR-007: a ball of soil is gathered in the burrow, comes out before the animal, rolls on and crumbles", () => {
    const { pose, body, eyes, jaws, foot } = play("dig");
    const ball = (t: Time) => pose.point(".rs-et-roll > g", [0, 0], t)[1];
    const lumps = pose.all(".rs-et-lump");
    const local = pose.own;
    /** The size of the lumps, 1 as they are drawn, and how far they are from their places in the ball. */
    const size = (t: Time) => Math.max(...lumps.map((lump) => local(lump, t)[0]));
    const apart = (t: Time) => Math.min(...lumps.map((lump) => local(lump, t)[4]));
    // They come together over the hole, right before the chelicerae, and stay there on the way out
    expect(size(1.75)).toBeCloseTo(0);
    expect(apart(1.75)).toBeGreaterThan(3);
    for (const t of range(2.85, 5, 0.05)) {
      for (const lump of lumps) expect(local(lump, t), `whole at ${t}`).toEqual([1, 0, 0, 1, 0, 0]);
    }
    for (const t of range(1.95, 4.15, 0.05)) {
      expect(ball(t) - jaws(t), `held at ${t}`).toBeGreaterThan(3.5);
      expect(ball(t) - jaws(t), `held at ${t}`).toBeLessThan(8);
      expect(pose.point(".rs-et-roll > g", [0, 0], t)[0], `in the middle at ${t}`).toBeCloseTo(50);
    }
    expect(ball(2.9) + 6.5).toBeLessThan(49); // within the rim
    // The palps push it off across the seam of the cycle, and it stays where it stops
    expect(ball(0.5) - ball(4.2)).toBeGreaterThanOrEqual(15);
    for (const t of range(0.45, 1.7, 0.05)) expect(Math.abs(ball(t) - ball(0.5))).toBeLessThan(0.6);
    expect(ball(0.5) + 7).toBeLessThan(100);
    // It crumbles in its place, and moves back to the burrow only while there is nothing of it
    expect(size(0.6)).toBe(1);
    for (const t of moments(5, 0.01)) {
      const step = Math.abs(ball(t + 0.01) - ball(t));
      if (step > 1) expect(size(t), `the ball jumps at ${t}`).toBeCloseTo(0);
      expect(Math.abs(size(t + 0.01) - size(t)), `all at once at ${t}`).toBeLessThan(0.1);
    }
    // The hole is never empty: the face and three feet a side stay in sight; only the front half comes out
    for (const t of moments(5)) {
      expect(eyes(t)).toBeGreaterThan(22);
      expect(body(t)[1]).toBeLessThanOrEqual(-14);
      for (const name of FEET) {
        if (name.endsWith("l4")) expect(foot(name, t)[1], name).toBeLessThan(ROOF);
        else expect(foot(name, t)[1], name).toBeGreaterThan(28);
      }
    }
    for (const { id } of BEHAVIORS) {
      const other = play(id).pose;
      for (const soil of other.all(".rs-et-dug")) {
        expect(other.opacity(soil, 1), id).toBe(id === "dig" ? 1 : 0);
      }
    }
  });

  it("FR-008: in walk four feet at a time carry it, at the speed of the ground, the other four half a step later", () => {
    const { pose, leg, body, foot, knee } = play("walk");
    for (const t of moments(3.2, 0.2)) expect(body(t)).toEqual([0, 0]);
    const crumb = pose.all(".rs-et-in:not(.rs-et-late)")[0] as Element;
    const speed = pose.point(crumb, [0, 0], 2)[1] - pose.point(crumb, [0, 0], 1)[1];
    expect(speed).toBeLessThan(-8); // the ground moves up: the animal walks down the picture
    const down = new Map<string, number[]>(FEET.map((name) => [name, []]));
    const times = moments(1.6, 0.02);
    for (const t of times) {
      for (const name of FEET) {
        const velocity = (foot(name, t + 0.08)[1] - foot(name, t)[1]) / 0.08;
        if (Math.abs(velocity - speed) < 4) down.get(name)?.push(t);
      }
    }
    for (const [name, on] of down) {
      expect(on.length / times.length, `${name} on the ground`).toBeGreaterThan(0.45);
      expect(on.length / times.length, `${name} on the ground`).toBeLessThan(0.75);
      const drift = on.map((t) => foot(name, t)[0]);
      expect(Math.max(...drift) - Math.min(...drift), `${name} sideways`).toBeLessThan(1.6);
    }
    for (const t of times) {
      const carrying = FEET.filter((name) => down.get(name)?.includes(t));
      expect(carrying.length, `feet down at ${t}`).toBeGreaterThanOrEqual(3);
    }
    // L1 R2 L3 R4 together, then R1 L2 R3 L4
    const apart = (a: string, b: string) => {
      const [m, n] = [a, b].map((name) => pose.motion(leg(name))?.delay ?? NaN) as Point;
      const gap = Math.abs(m - n) % 1.6;
      return Math.min(gap, 1.6 - gap);
    };
    for (const name of ["rt l2", "lt l3", "rt l4"]) {
      expect(apart("lt l1", name)).toBeLessThanOrEqual(0.2);
    }
    for (const each of LEGS) expect(apart(`lt ${each}`, `rt ${each}`)).toBeCloseTo(0.8);
    // Legs II and III of a side never run into each other: their feet and their knees stay apart
    for (const t of times) {
      for (const side of SIDES) {
        const [two, three] = [`${side} l2`, `${side} l3`];
        expect(distance(foot(two, t), foot(three, t)), `${side} at ${t}`).toBeGreaterThan(15);
        // The legs are 5 wide
        expect(distance(knee(two, t), knee(three, t)), `${side} knees at ${t}`).toBeGreaterThan(6);
      }
    }
    // One crumb takes over where the other ends
    for (const late of [":not(.rs-et-late)", ".rs-et-late"]) {
      const [comes, goes] = [`.rs-et-in${late}`, `.rs-et-away${late}`];
      const start = pose.motion(comes)?.delay ?? NaN;
      expect(pose.motion(goes)?.delay).toBe(start);
      const [last, first] = [pose.matrix(comes, start + 3.2 - 1e-6), pose.matrix(goes, start)];
      last.forEach((n, i) => expect(n).toBeCloseTo(first[i] ?? NaN, 3));
      expect(pose.box(comes, start).width).toBeCloseTo(0);
      expect(pose.box(goes, start + 3.2 - 1e-6).width).toBeCloseTo(0, 3);
    }
  });

  it("FR-010, SC-002: nothing leaves the frame, and every pose comes back at the end of the cycle", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { pose } = play(id);
      for (const t of ["rest" as const, ...moments(cycleSeconds)]) {
        const { left, right, top, bottom } = pose.box(ANIMAL, t);
        expect(left, `${id} at ${t}`).toBeGreaterThan(3);
        expect(right, `${id} at ${t}`).toBeLessThan(97);
        expect(bottom, `${id} at ${t}`).toBeLessThan(97.5);
        if (id === "walk") expect(top).toBeGreaterThan(2.5);
      }
      expectSeamless(pose, ".rs-et-in,.rs-et-away"); // the crumbs, see FR-008
    }
  });

  it("FR-011: mono keeps the animal, the silk and the soil in ink and cuts out the hole, the eyes and the mark, with a thin rim", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["leg", "thigh", "body", "abdomen", "joint", "silk", "soil"]) {
      expect(token({ variant: "mono" }, name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["hole", "mark", "lip", "thread"]) {
      expect(token({ variant: "mono" }, name), name).toBe("var(--rs-paper)");
    }
    // In color the inner edge of the rim and the threads are silk
    expect(token({}, "lip")).toBe(token({}, "silk"));
    expect(token({}, "thread")).toBe(token({}, "silk"));
  });

  it("FR-012: the legs of the female are blue and her body gray; the mature male has no blue", () => {
    const rgb = (morph: "normal" | "mature-male", name: string) =>
      channels(setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`));
    for (const name of ["leg", "thigh"]) {
      const [r, g, b] = rgb("normal", name);
      expect(b - Math.max(r, g), name).toBeGreaterThan(60);
    }
    for (const name of ["body", "abdomen"]) {
      const female = rgb("normal", name);
      expect(Math.max(...female) - Math.min(...female), name).toBeLessThan(20);
    }
    for (const name of ["leg", "thigh", "body", "abdomen", "mark", "joint"]) {
      const [r, g, b] = rgb("mature-male", name);
      expect(r, name).toBeGreaterThan(g);
      expect(g, name).toBeGreaterThan(b);
    }
  });
});
