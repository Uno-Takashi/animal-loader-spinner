import { describe, expect, it } from "vitest";
import { THREE_TOED_SLOTH_INFO, ThreeToedSlothSpinner } from "../../src/mammals/three-toed-sloth";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  boxOf,
  dashesOf,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/074-three-toed-sloth/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(ThreeToedSlothSpinner);

const BEHAVIORS = ["travel", "look-around"] as const;
const SECONDS = 6;
const TIMES = moments(SECONDS);

const poseIn = (behavior: (typeof BEHAVIORS)[number]) => poseOf(setup({ behavior }).frame);
type Pose = ReturnType<typeof poseIn>;

/** The four limbs in the order in which they are to take hold. */
const LIMBS = [
  ".rs-sl-le:not(.rs-sl-fa)",
  ".rs-sl-ar:not(.rs-sl-fa)",
  ".rs-sl-fa.rs-sl-le",
  ".rs-sl-fa.rs-sl-ar",
];

const limbsOf = (pose: Pose) =>
  LIMBS.map((name) => {
    const arm = name.includes(".rs-sl-ar");
    const length = arm ? 24.5 : 20;
    const at = (part: string, y: number, copy = 0) => {
      const element = pose.all(`${name} ${part}`).at(copy) as Element;
      return (time: number) => pose.point(element, [0, y], time);
    };
    return {
      name,
      arm,
      paw: at(".rs-sl-h", 0),
      joint: at(".rs-sl-w", length),
      root: at(".rs-sl-e", 2 * length),
      // The claws are drawn after everything else, with a paw of their own
      claw: at(".rs-sl-h", 0, -1),
      claws: pose.all(`${name} .rs-sl-cl`)[0] as Element,
    };
  });
type Limb = ReturnType<typeof limbsOf>[number];

const HOLD = 27;
const holds = (limb: Limb, time: number) => limb.paw(time)[1] > HOLD - 0.05;

describe("Brown-throated sloth", () => {
  describeSpinnerContract(ThreeToedSlothSpinner, THREE_TOED_SLOTH_INFO, {
    spec: "074-three-toed-sloth",
    scientificName: "Bradypus variegatus",
    behaviors: { travel: 6, "look-around": 6 },
    morphs: ["normal", "algae", "male"],
    primary: "body",
    secondary: "face",
    paper: ["bark", "edge", "face", "glint", "line", "rim"],
    paperOf: { male: ["bark", "edge", "face", "glint", "line", "patch", "rim"] },
  });

  it.each(BEHAVIORS)("FR-001, FR-002: %s hangs under the branch, the face upright", (behavior) => {
    const pose = poseIn(behavior);
    const branch = pose.painted(pose.all(".rs-sl-br")[0] as Element, 0) as Box;
    for (const time of TIMES) {
      const trunk = pose.box(".rs-sl-tr", time);
      expect(trunk.top).toBeGreaterThan(branch.bottom + 10);
      expect(pose.box(".rs-sl-ho", time).x).toBeGreaterThan(trunk.right - 5);
      expect(Math.abs(turnOf(pose.matrix(".rs-sl-hd", time)))).toBeLessThan(15);
      const mouth = pose.box(".rs-sl-sm", time).top;
      for (const eye of pose.all(".rs-sl-gl"))
        expect(pose.box(eye, time).bottom).toBeLessThan(mouth);
    }
  });

  it("FR-002: a pale face with a dark stripe behind each eye, a dark nose and a darker crown", () => {
    const pose = poseIn("travel");
    const fill = (part: Element | string) => pose.value(part, "fill", 0) as string;
    const face = fill(".rs-sl-fc");
    expect(lightness(fill(".rs-sl-ho"))).toBeLessThan(lightness(fill(".rs-sl-tr")));
    expect(contrast(face, fill(".rs-sl-ho"))).toBeGreaterThan(3);
    expect(contrast(face, fill("ellipse"))).toBeGreaterThan(7);
    const eyes = pose.all("circle.rs-sl-ey");
    expect(eyes).toHaveLength(2);
    for (const [i, eye] of eyes.entries()) {
      const stripe = pose.all(".rs-sl-ma")[i] as Element;
      expect(contrast(face, fill(stripe))).toBeGreaterThan(5);
      expect(isOver(eye, stripe)).toBe(true);
      expect(pose.box(stripe, 0).width).toBeGreaterThan(1.8 * pose.box(eye, 0).width);
    }
  });

  it("FR-003: longer arms, elbows toward the tail, knees toward the head, three claws in front", () => {
    const pose = poseIn("travel");
    const limbs = limbsOf(pose);
    const length = ({ paw, joint, root }: Limb) =>
      distance(paw(0), joint(0)) + distance(joint(0), root(0));
    const [leg, arm] = limbs.map(length) as [number, number];
    expect(arm).toBeGreaterThan(leg * 1.15);
    const branch = pose.all(".rs-sl-br").at(-1) as Element;
    for (const limb of limbs) {
      expect(pose.strokes(limb.claws, 0), limb.name).toHaveLength(3);
      expect(isOver(limb.claws, branch)).toBe(true);
      for (const time of TIMES) {
        const [[px, py], [jx, jy], [rx, ry]] = [limb.paw(time), limb.joint(time), limb.root(time)];
        const forward = jx - px - ((rx - px) * (jy - py)) / (ry - py);
        expect(limb.arm ? -forward : forward, `${limb.name} at ${time}`).toBeGreaterThan(0);
        expect(distance([px, py], limb.claw(time))).toBeLessThan(0.1);
      }
    }
  });

  it("FR-004, FR-011: hind and fore of one side take hold, then of the other; no pair is off", () => {
    const limbs = limbsOf(poseIn("travel"));
    // The near leg takes hold at the beginning of the cycle
    const starts = limbs.map((limb) => {
      const on = TIMES.filter((time) => holds(limb, time));
      expect(on.length / TIMES.length).toBeGreaterThan(0.75);
      return on.find((time) => !holds(limb, (time + 5.95) % SECONDS)) ?? NaN;
    });
    expect(starts[0]).toBe(0);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
    // Two of a kind are never off together, so that at least two limbs hold
    for (const time of TIMES) {
      const off = limbs.filter((limb) => !holds(limb, time));
      expect(new Set(off.map((limb) => limb.arm)).size, `at ${time}`).toBe(off.length);
    }
  });

  it("FR-005: a paw keeps its place on the branch, then rises over it before it goes forward", () => {
    const pose = poseIn("travel");
    const cracks = dashesOf(pose, ".rs-sl-ba");
    const knots = dashesOf(pose, ".rs-sl-kn");
    for (const time of TIMES) expect(knots.at(time)).toBeCloseTo(cracks.at(time), 5);
    const crack = (time: number) => cracks.at(time % SECONDS);
    for (const [i, limb] of limbsOf(pose).entries()) {
      const paw = (time: number) => limb.paw(time % SECONDS);
      const from = [0, 2.1, 3, 5.1][i] as number;
      expectPlanted(paw, crack, { from, to: from + 4.79, slack: 0.15, repeat: cracks.repeat });
      const off = TIMES.filter((time) => !holds(limb, time));
      for (const time of off)
        if (paw(time + 0.05)[0] - paw(time)[0] > 1.2)
          expect(paw(time)[1], `${limb.name} at ${time}`).toBeLessThan(HOLD - 4);
      expect(Math.min(...off.map((time) => paw(time)[1]))).toBeLessThan(HOLD - 6);
      expect(runs(TIMES, (time) => holds(limb, time)).filter((run) => !run.is)).toHaveLength(1);
    }
  });

  it.each(BEHAVIORS)("FR-006: in %s every limb ends inside the trunk", (behavior) => {
    const pose = poseIn(behavior);
    for (const time of TIMES) {
      const trunk = pose.strokes(".rs-sl-tr", time)[0] as Point[];
      for (const limb of limbsOf(pose))
        expect(isInside(limb.root(time), trunk), `${limb.name} at ${time}`).toBe(true);
    }
  });

  it("FR-006: in travel the trunk sways forward, up and around", () => {
    const pose = poseIn("travel");
    const trunk = pose.all(".rs-sl-bo")[0] as Element;
    const sway = boxOf(TIMES.map((time) => pose.point(trunk, [42, 60], time)));
    expect(sway.width).toBeGreaterThan(1.5);
    expect(sway.height).toBeGreaterThan(1);
    const turns = TIMES.map((time) => turnOf(pose.matrix(trunk, time)));
    expect(Math.max(...turns) - Math.min(...turns)).toBeGreaterThan(2);
  });

  it("FR-007: in look-around the paws hold still and the face turns to the back and returns", () => {
    const pose = poseIn("look-around");
    for (const { name, paw } of limbsOf(pose))
      for (const time of TIMES) expect(distance(paw(time), paw(0)), name).toBeLessThan(0.3);
    const x = (part: string, time: number) => pose.box(part, time).x;
    const side = (time: number) => {
      const off = x(".rs-sl-fc", time) - x(".rs-sl-ho", time);
      if (Math.abs(off) < 4) return "viewer";
      return off > 0 ? "ahead" : "back";
    };
    const states = runs(TIMES, side).map((state) => state.is);
    expect(states).toEqual(["ahead", "viewer", "back", "viewer", "ahead"]);
    // The nose stands out: it goes further than the face
    expect(x("ellipse", 0) - x(".rs-sl-fc", 0)).toBeGreaterThan(1);
    expect(x("ellipse", 3.5) - x(".rs-sl-fc", 3.5)).toBeLessThan(-1);
    // The head pauses at both ends
    const turn = (time: number) => pose.own(".rs-sl-tu", time % SECONDS)[4];
    const still = TIMES.filter((time) => Math.abs(turn(time) - turn(time + 0.05)) < 0.001);
    for (const end of ["ahead", "back"])
      expect(still.filter((time) => side(time) === end).length * 0.05, end).toBeGreaterThan(0.8);
  });

  it.each(BEHAVIORS)("FR-008: in %s a lid line stands for the eye in a blink, only then", (b) => {
    const pose = poseIn(b);
    const [eyes, lids] = [pose.all(".rs-sl-op"), pose.all(".rs-sl-li")];
    expect([eyes.length, lids.length]).toEqual([2, 2]);
    for (const [i, eye] of eyes.entries()) {
      const open = (time: number) => pose.opacity(eye, time);
      const lid = (time: number) => pose.opacity(lids[i] as Element, time);
      const shut = TIMES.filter((time) => open(time) < 0.01).length;
      expect(shut).toBeGreaterThan(2);
      expect(shut).toBeLessThan(TIMES.length / 8);
      for (const time of TIMES) expect(open(time) + lid(time)).toBeCloseTo(1, 3);
      expect(pose.opacity(eye, "rest")).toBe(1);
    }
  });

  it("FR-009: algae is green, on the near and on the far side", () => {
    const pose = poseOf(setup({ morph: "algae" }).frame);
    for (const part of [".rs-sl-tr", ...pose.all(".rs-sl-fa .rs-sl-f")]) {
      const [red, green, blue] = channels(pose.value(part, "fill", 0) as string);
      expect(green).toBeGreaterThan(red + 5);
      expect(red).toBeGreaterThan(blue + 20);
    }
  });

  it("FR-009: only the male has an orange patch, with a dark stripe along the lower outline", () => {
    const paint = (morph: "normal" | "algae" | "male") => {
      const pose = poseOf(setup({ morph }).frame);
      return [".rs-sl-tr", ".rs-sl-pa", ".rs-sl-mk"].map((part) => pose.value(part, "fill", 0));
    };
    for (const morph of ["normal", "algae"] as const) expect(new Set(paint(morph)).size).toBe(1);
    const [body, patch, mark] = paint("male") as [string, string, string];
    const [red, green, blue] = channels(patch);
    expect(red).toBeGreaterThan(green + 50);
    expect(green).toBeGreaterThan(blue + 50);
    expect(contrast(patch, mark)).toBeGreaterThan(4);
    expect(lightness(mark)).toBeLessThan(lightness(body) / 2);
    // The back is the lower side. The patch is nearer to the head than to the tail, the stripe under it
    const pose = poseIn("travel");
    const [trunk, orange] = [pose.box(".rs-sl-tr", 0), pose.box(".rs-sl-pa", 0)];
    const stripe = pose.box(".rs-sl-mk", 0);
    expect(orange.top).toBeGreaterThan(trunk.y - 2);
    expect(orange.x).toBeGreaterThan(trunk.x + 5);
    expect(stripe.bottom).toBeCloseTo(trunk.bottom, 1);
    expect(stripe.y).toBeGreaterThan(orange.y + 3);
    expect(Math.abs(stripe.x - orange.x)).toBeLessThan(1);
    expect(Math.abs(stripe.width - orange.width)).toBeLessThan(2);
  });

  it("FR-010: a paper edge parts the near limbs, the head and every claw from what is behind them", () => {
    const pose = poseOf(setup({ variant: "mono" }).frame);
    const [ink, paper] = [pose.value(".rs-sl-tr", "fill", 0), pose.value(".rs-sl-fc", "fill", 0)];
    expect(ink).not.toBe(paper);
    const width = (part: Element) => Number.parseFloat(pose.value(part, "stroke-width", 0) ?? "");
    const edges = pose.all(".rs-sl-ou .rs-sl-f");
    // Paw, forearm and upper arm of two limbs, over the far limbs and under the limb, which hides half the line
    expect(edges).toHaveLength(6);
    for (const edge of edges) {
      expect(pose.value(edge, "stroke", 0)).toBe(paper);
      expect(width(edge)).toBeGreaterThan(2);
      for (const far of pose.all(".rs-sl-fa .rs-sl-f")) expect(isOver(edge, far)).toBe(true);
      const limb = edge.closest(".rs-sl-ou")?.nextElementSibling as Element;
      expect(pose.value(limb.querySelector(".rs-sl-f") as Element, "fill", 0)).toBe(ink);
    }
    expect(pose.value(".rs-sl-ed", "stroke", 0)).toBe(paper);
    expect(width(pose.all(".rs-sl-ed")[0] as Element)).toBeGreaterThan(1);
    for (const claw of pose.all(".rs-sl-cl")) {
      const rim = claw.previousElementSibling as Element;
      expect(pose.value(claw, "stroke", 0)).toBe(ink);
      expect(pose.value(rim, "stroke", 0)).toBe(paper);
      expect(width(rim)).toBeGreaterThan(width(claw) + 1);
      expect(rim.getAttribute("d")).toBe(claw.getAttribute("d"));
    }
  });

  it.each(BEHAVIORS)("SC-001: %s has no jump, and only the branch leaves the frame", (behavior) => {
    const pose = poseIn(behavior);
    expectSeamless(pose);
    expectInFrame(pose, SECONDS, { except: ".rs-sl-br,.rs-sl-ba" });
  });
});
