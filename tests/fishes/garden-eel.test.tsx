import { describe, expect, it } from "vitest";
import { GARDEN_EEL_INFO, GardenEelSpinner } from "../../src/fishes/garden-eel";
import type { GardenEelBehavior } from "../../src/fishes/garden-eel";
import { describeSpinnerContract } from "../contract";
import { lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  apply,
  expectSeamless,
  moments,
  poseOf,
  turnOf,
} from "../pose";

// The requirements in specs/036-garden-eel/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GardenEelSpinner);
const posed = (behavior: GardenEelBehavior) => poseOf(setup({ behavior }).frame);

/** Where the sand hides what is below it: the front of the holes. */
const SAND = 86;
/** The group of the head: the one the jaw is in. */
const HEAD = ".rs-ge-k5:has(> .rs-ge-jaw)";
const EELS = ["e1", "e2", "e3"] as const;
type Eel = (typeof EELS)[number];

/** Where a point of an element is in the frame at a time, and how far the element is turned. */
function place(pose: Pose, element: Element | string, time: Time, point: Point) {
  const m = pose.matrix(element, time);
  const [x, y] = apply(m, point);
  return { x, y, turn: turnOf(m) };
}

function eelOf(pose: Pose, eel: Eel) {
  const find = (part: string) => `.rs-ge-${eel} .rs-ge-${part}`;
  const rods = pose.all(find("rod"));
  return {
    eye: (t: Time) => place(pose, find("eye"), t, [1.2, -5.9]),
    mouth: (t: Time) => place(pose, find("mouth"), t, [-3, -10]),
    snout: (t: Time) => place(pose, find("mouth"), t, [0, -11.6]),
    joints: (t: Time) => rods.map((rod) => place(pose, rod, t, [0, 0])),
    tops: (t: Time) => rods.map((rod) => place(pose, rod, t, [0, -5.5])),
    /** How far the jaw is turned in the head. */
    jaw: (t: Time) => turnOf(pose.matrix(find("jaw"), t, `.rs-ge-${eel} ${HEAD}`)),
  };
}

/** Times over one cycle, 0.05 s apart; every behavior takes 6 s. */
const TIMES = moments(6);

describe("Spotted garden eel", () => {
  describeSpinnerContract(GardenEelSpinner, GARDEN_EEL_INFO, {
    spec: "036-garden-eel",
    scientificName: "Heteroconger hassi",
    behaviors: { retreat: 6, feed: 6, brace: 6 },
    morphs: ["normal", "juvenile"],
    primary: "body",
    secondary: "spot",
  });

  it("FR-001, FR-003, FR-009: three eels with one eye, a small mouth and two big spots each, and no fins", () => {
    const { frame, svg } = setup();
    for (const eel of EELS) {
      const count = (part: string) => frame.querySelectorAll(`.rs-ge-${eel} .rs-ge-${part}`).length;
      expect([count("eye"), count("iris"), count("mouth"), count("lip")]).toEqual([1, 1, 1, 1]);
      expect(count("spot")).toBe(2);
      expect(count("dots")).toBeGreaterThanOrEqual(5);
    }
    const known =
      /^rs-ge-(rod|dots|spot|body|mouth|lip|iris|eye|sand|hole|grain|bite|food rs-ge-p[123])$/;
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      expect(shape.getAttribute("class")).toMatch(known);
    }
    expect(frame.querySelectorAll(".rs-ge-hole")).toHaveLength(3);
  });

  it("FR-002: a rod of even width, 7 to 9 times as long as wide, with the head as wide as the body", () => {
    const rendered = setup();
    const width = Number(/\.rs-ge-rod\{[^}]*stroke-width:([\d.]+)/.exec(rendered.css)?.[1]);
    const head = rendered.frame.querySelector(".rs-ge-e1 .rs-ge-body")?.getAttribute("d") ?? "";
    expect(head).toMatch(new RegExp(`^M-${width / 2} 0V`));
    expect(head).toMatch(new RegExp(` ${width / 2} -[\\d.]+V0Z$`));
    expect(rendered.css.match(/stroke-width:11/g)).toHaveLength(1);
    // The pieces above the sand, one after the other, and the head
    const { joints, snout } = eelOf(poseOf(rendered.frame), "e1");
    const line = [...joints(0).filter((joint) => joint.y < SAND), snout(0)];
    const length = line
      .slice(1)
      .reduce((sum, p, i) => sum + Math.hypot(p.x - (line[i]?.x ?? 0), p.y - (line[i]?.y ?? 0)), 0);
    const ratio = length / (width * 0.92); // the scale of the tallest eel
    expect(ratio).toBeGreaterThan(7);
    expect(ratio).toBeLessThan(9);
  });

  it("FR-002: the pieces of a body never come apart, whatever it does", () => {
    for (const { id } of GARDEN_EEL_INFO.behaviors) {
      const pose = posed(id);
      for (const eel of EELS) {
        const { joints, tops } = eelOf(pose, eel);
        for (const t of ["rest" as const, ...TIMES]) {
          const below = tops(t);
          for (const [i, base] of joints(t).slice(1).entries()) {
            const top = below[i] as (typeof below)[0];
            expect(Math.hypot(base.x - top.x, base.y - top.y), `${id} ${eel} ${t}`).toBeLessThan(
              0.01,
            );
            expect(Math.abs(base.turn - top.turn)).toBeLessThan(20);
          }
        }
      }
    }
  });

  it("FR-004: at any time all three face left, stay in the frame and keep the tail in the sand", () => {
    for (const { id } of GARDEN_EEL_INFO.behaviors) {
      const pose = posed(id);
      for (const eel of EELS) {
        const { eye, joints, snout } = eelOf(pose, eel);
        const base = joints(0)[0];
        for (const t of ["rest" as const, ...TIMES]) {
          const [tail] = joints(t);
          expect(tail?.y, `${id} ${eel} ${t}`).toBeGreaterThan(SAND);
          expect(tail?.x).toBeCloseTo(base?.x ?? 0, 5);
          expect(snout(t).turn).toBeLessThanOrEqual(0.01);
          expect(snout(t).turn).toBeGreaterThan(-100);
          expect(snout(t).x).toBeGreaterThan(1.5);
          expect(eye(t).x).toBeGreaterThan(5);
          expect(eye(t).y).toBeGreaterThan(5);
          expect(eye(t).y).toBeLessThan(SAND);
        }
      }
    }
  });

  it("FR-005: each goes straight down fast, holds with the eyes out, looks, and comes up slowly", () => {
    const pose = posed("retreat");
    const seconds = TIMES;
    for (const eel of EELS) {
      const { eye, joints, jaw } = eelOf(pose, eel);
      const height = (t: number) => SAND - eye(t).y;
      const all = seconds.map(height);
      const [low, top] = [Math.min(...all), Math.max(...all)];
      expect(low).toBeGreaterThan(2);
      expect(low).toBeLessThan(8);
      // From a moment at which it stands, one cycle on: each eel has its own time
      const from = seconds[all.indexOf(top)] ?? Number.NaN;
      const cycle = seconds.map((t) => from + t);
      const first = (found: (t: number) => boolean) => cycle.find(found) ?? Number.NaN;
      const down = first((t) => height(t) <= low + 0.1);
      const start = cycle.filter((t) => t < down && height(t) > top - 3).at(-1) ?? Number.NaN;
      expect(down - start).toBeGreaterThan(0.2);
      expect(down - start).toBeLessThanOrEqual(0.5);
      const rise = first((t) => t > down && height(t) > low + 0.1);
      expect(rise - down).toBeGreaterThan(0.5);
      const back = first((t) => t > rise && height(t) >= top - 3);
      expect(back - rise).toBeGreaterThan(1.2);
      // It stops when only the head is out
      const stop = cycle.filter((t) => t > rise && height(t) > low + 5 && height(t) < low + 12);
      expect(stop.length).toBeGreaterThanOrEqual(6);
      // Whatever slides through the hole is upright and in the middle of it
      const base = joints(0)[0]?.x ?? 0;
      for (const t of cycle.filter((s) => s >= start + 0.1 && s <= rise)) {
        for (const joint of joints(t).filter((j) => j.y > SAND - 4)) {
          expect(Math.abs(joint.x - base), `${eel} ${t}`).toBeLessThan(1);
          expect(Math.abs(joint.turn)).toBeLessThan(12);
        }
        expect(jaw(t)).toBe(0);
      }
    }
  });

  it("FR-005: they hide one after the other from the left, and one always stands out of the sand", () => {
    const pose = posed("retreat");
    const seconds = TIMES;
    const heights = EELS.map((eel) => seconds.map((t) => SAND - eelOf(pose, eel).eye(t).y));
    const lowest = heights.map((h) => seconds[h.findIndex((y) => y < Math.min(...h) + 0.1)] ?? 0);
    const [tallest = 0, left = 0, right = 0] = lowest;
    expect(tallest - left).toBeGreaterThan(0.7);
    expect(right - tallest).toBeGreaterThan(0.7);
    seconds.forEach((t, i) => {
      expect(Math.max(...heights.map((h) => h[i] ?? 0)), `${t}`).toBeGreaterThan(22);
    });
    // All three hide, and all three stand together again before the next round
    expect(seconds.some((_, i) => heights.every((h) => (h[i] ?? 0) > Math.max(...h) - 5))).toBe(
      true,
    );
  });

  it("FR-006: in feeding all sway, and only the tallest strikes, forward and back more slowly", () => {
    const pose = posed("feed");
    for (const eel of EELS) {
      const { eye, jaw } = eelOf(pose, eel);
      const x = TIMES.map((t) => eye(t).x);
      expect(Math.max(...x) - Math.min(...x)).toBeGreaterThan(5);
      if (eel !== "e1") for (const t of TIMES) expect(jaw(t)).toBe(0);
    }
    const { mouth } = eelOf(pose, "e1");
    for (const t of [1.8, 4.2]) {
      const from = mouth(t - 0.2);
      expect(from.x - mouth(t).x).toBeGreaterThan(6);
      expect(Math.hypot(from.x - mouth(t).x, from.y - mouth(t).y)).toBeGreaterThan(7);
      expect(mouth(t + 0.2).x).toBeLessThan(from.x - 1);
      expect(mouth(t + 0.4).x - mouth(t).x).toBeGreaterThan(4);
    }
  });

  it("FR-006: the plankton is opaque until it is in the open mouth, and goes behind the closed jaw", () => {
    const pose = posed("feed");
    const { jaw } = eelOf(pose, "e1");
    // It is painted over the inside of the mouth and under the jaw
    const [bite] = pose.all(".rs-ge-e1 .rs-ge-bite") as [Element];
    expect(bite.previousElementSibling?.getAttribute("class")).toBe("rs-ge-mouth");
    expect(bite.nextElementSibling?.getAttribute("class")).toBe("rs-ge-jaw");
    const { opacity } = pose;
    for (const [name, t] of [
      ["p1", 1.8],
      ["p2", 4.2],
    ] as const) {
      const food = `.rs-ge-${name}`;
      // One grain is seen at any time, never none and never a pale one, and it does not jump
      for (let s = t - 0.6; s < t + 0.2; s += 0.013) {
        expect(opacity(food, s) + opacity(bite, s), `${name} ${s}`).toBeCloseTo(1, 5);
      }
      expect(opacity(food, t - 0.01)).toBe(1);
      expect(opacity(bite, t + 0.01)).toBe(1);
      const [drifting, held] = [place(pose, food, t, [0, 0]), place(pose, bite, t, [0, 0])];
      expect(Math.hypot(drifting.x - held.x, drifting.y - held.y), name).toBeLessThan(0.3);
      // The mouth stays open around it for a moment
      for (const s of [t - 0.05, t, t + 0.05]) expect(jaw(s)).toBeLessThan(-35);
      // When it is taken away the jaw is closed, and it lies within the jaw but for its rim
      const gone = t + 0.21;
      expect(opacity(bite, gone - 0.001)).toBeCloseTo(1, 1);
      expect(opacity(bite, gone + 0.01)).toBe(0);
      expect(jaw(gone)).toBeCloseTo(0, 1);
      const [, , , , x, y] = pose.matrix(bite, gone, `.rs-ge-e1 ${HEAD}`);
      const radius = Number(bite.getAttribute("r"));
      expect(x - radius).toBeGreaterThanOrEqual(-5.5);
      expect(x + radius).toBeLessThan(-2.25);
      expect(y).toBeLessThan(-5);
      expect(y).toBeGreaterThan(-9);
    }
    for (const eel of ["e2", "e3"])
      for (const t of TIMES) expect(opacity(`.rs-ge-${eel} .rs-ge-bite`, t)).toBe(0);
  });

  it("FR-006: whatever drifts goes from left to right, with the current", () => {
    for (const behavior of ["feed", "brace"] as const) {
      const pose = posed(behavior);
      for (const food of pose.all(".rs-ge-food")) {
        const x = TIMES.map((t) => pose.point(food, [0, 0], t)[0]);
        expect(x.at(-1)).toBeGreaterThan((x[0] ?? 0) + 10);
        expect(x).toEqual([...x].sort((a, b) => a - b));
      }
    }
    const pose = posed("retreat");
    for (const food of pose.all(".rs-ge-food"))
      for (const t of TIMES) expect(pose.opacity(food, t)).toBe(0);
  });

  it("FR-007: in a strong current each sinks to about 60 %, bends further, holds, and does not feed", () => {
    const pose = posed("brace");
    for (const eel of EELS) {
      const { eye, snout, jaw } = eelOf(pose, eel);
      const heights = TIMES.map((t) => SAND - eye(t).y);
      const ratio = Math.min(...heights) / (heights[0] ?? 0);
      expect(ratio).toBeGreaterThan(0.45);
      expect(ratio).toBeLessThan(0.7);
      const [rest, bent] = [snout(0).turn, snout(3).turn];
      expect(rest).toBeGreaterThan(-65);
      expect(bent).toBeLessThan(-75);
      expect(heights.filter((h) => h < Math.min(...heights) + 2).length / 20).toBeGreaterThan(1);
      for (const t of TIMES) expect(jaw(t)).toBe(0);
    }
  });

  it("SC-002: no motion jumps where it begins again", () => {
    for (const { id } of GARDEN_EEL_INFO.behaviors) expectSeamless(posed(id));
  });

  it("FR-008: mono cuts the pattern, the eye ring, the mouth and the holes out of one silhouette", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    expect(token("body")).not.toBe(token("spot"));
    for (const name of ["sand", "eye", "plankton"]) expect(token(name)).toBe(token("body"));
    for (const name of ["iris", "line", "mouth", "hole"]) expect(token(name)).toBe(token("spot"));
  });

  it("FR-010: black on a pale body as an adult, dark without a visible pattern as a juvenile", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    expect(lightness(token({}, "body"))).toBeGreaterThan(3 * 0xc0);
    expect(lightness(token({}, "spot"))).toBeLessThan(3 * 0x40);
    expect(lightness(token({ morph: "juvenile" }, "body"))).toBeLessThan(3 * 0x60);
    expect(token({ morph: "juvenile" }, "spot")).toBe("var(--rs-body)");
    const mono = { morph: "juvenile", variant: "mono" } as const;
    expect(token(mono, "spot")).toBe(token(mono, "body"));
  });
});
