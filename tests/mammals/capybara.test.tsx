import { describe, expect, it } from "vitest";
import { CAPYBARA_INFO, type CapybaraBehavior, CapybaraSpinner } from "../../src/mammals/capybara";
import { describeSpinnerContract } from "../contract";
import { spinnerSetup } from "../helpers";
import { type Time, expectSeamless, isOver, moments, poseOf, turnOf } from "../pose";

// The requirements in specs/048-capybara/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(CapybaraSpinner);
const CYCLE = { soak: 6, swim: 2.4, peek: 5 } as const satisfies Record<CapybaraBehavior, number>;
const BEHAVIORS = Object.keys(CYCLE) as CapybaraBehavior[];

const HEAD = ".rs-cb-head > .rs-cb-f:not(.rs-cb-lid)";
const EAR = ".rs-cb-ear > .rs-cb-f";
const FAR_EAR = "path.rs-cb-far";
const EYE = "circle.rs-cb-eye";
const NOSTRIL = "ellipse.rs-cb-eye";
const MOUTH = ".rs-cb-head > .rs-cb-ln";
const LID = ".rs-cb-lid";

function scene(behavior: CapybaraBehavior, variant?: "mono") {
  const pose = poseOf(setup({ behavior, variant }).frame);
  const box = (part: Element | string) => (t: Time) => pose.box(part, t);
  /** How far a part is turned in the part it hangs on. */
  const turn = (part: Element) => (t: number) => turnOf(pose.own(part, t));
  return {
    pose,
    box,
    turn,
    times: moments(CYCLE[behavior], 0.04),
    water: pose.box(".rs-cb-top", 0).y,
    head: box(HEAD),
    eye: box(EYE),
    nostril: box(NOSTRIL),
    mouth: box(MOUTH),
    lid: box(LID),
  };
}

describe("Capybara", () => {
  describeSpinnerContract(CapybaraSpinner, CAPYBARA_INFO, {
    spec: "048-capybara",
    scientificName: "Hydrochoerus hydrochaeris",
    behaviors: { soak: 6, swim: 2.4, peek: 5 },
    morphs: ["normal"],
    primary: "body",
    secondary: "mark",
  });

  it("FR-002, FR-010: the parts of the plan and nothing else, so no tail, no towel and no teeth", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      if (shape.closest(".rs-cb-leg")) continue;
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-cb-water": 1,
      "rs-cb-water rs-cb-veil": 1,
      "rs-cb-foam rs-cb-flow": 1,
      "rs-cb-foam rs-cb-top": 1,
      "rs-cb-foam rs-cb-wave rs-cb-w1": 1,
      "rs-cb-foam rs-cb-wave rs-cb-w2": 1,
      "rs-cb-foam rs-cb-ring": 1,
      "rs-cb-steam": 1,
      "rs-cb-steam rs-cb-s2": 1,
      "rs-cb-yuzu": 2,
      "rs-cb-yuzu rs-cb-leaf": 2,
      "rs-cb-rim": 3, // head, far ear, trunk
      "rs-cb-rim rs-cb-ear": 1,
      "rs-cb-f": 3, // trunk, head, ear
      "rs-cb-far": 1, // the ear of the far side
      "rs-cb-ln rs-cb-fur": 1,
      "rs-cb-mk": 2, // muzzle, inside of the ear
      "rs-cb-ln": 1, // mouth
      "rs-cb-eye": 2, // nostril, eye
      "rs-cb-dot": 1,
      "rs-cb-f rs-cb-lid": 1,
    });
  });

  it("FR-003: nostril, eye and ear lie high on the head, the eye behind its middle", () => {
    const { pose, head, eye, nostril } = scene("soak");
    const [skull, own, nose, ear] = [head(0), eye(0), nostril(0), pose.box(EAR, 0)];
    expect(own.y).toBeLessThan(skull.y);
    expect(nose.y).toBeLessThan(skull.y);
    expect(ear.bottom).toBeLessThan(skull.y);
    expect(Math.abs(own.y - nose.y)).toBeLessThan(2);
    expect(own.x).toBeLessThan(skull.x);
    expect(nose.x).toBeGreaterThan(skull.right - skull.width / 4);
    expect(ear.height).toBeLessThan(skull.height / 2);
  });

  it("FR-004: four legs, with four toes on each forefoot and three on each hind foot", () => {
    const { frame } = setup();
    for (const side of [".rs-cb-near.rs-cb-leg", ".rs-cb-far.rs-cb-leg"]) {
      const legs = [...frame.querySelectorAll(side)];
      expect(legs).toHaveLength(2); // the edge, and the legs on it
      for (const leg of legs) {
        const toes = (limb: string) =>
          leg.querySelector(`${limb} .rs-cb-toe`)?.getAttribute("d")?.match(/M/g)?.length;
        expect(toes(".rs-cb-fore")).toBe(4);
        expect(toes(".rs-cb-hind")).toBe(3);
      }
    }
  });

  it("FR-005, SC-001: in the bath the eyes close once and slowly, and rest for two seconds or more", () => {
    const { eye, lid, times } = scene("soak");
    /** The height of what the lid leaves of the eye. */
    const open = times.map((t) => eye(t).bottom - Math.max(eye(t).top, lid(t).bottom));
    const [most, least] = [Math.max(...open), Math.min(...open)];
    const closed = times.filter((_, i) => (open[i] as number) < least + 0.05);
    const [shut, opens] = [closed[0] as number, closed.at(-1) as number];
    expect(opens - shut).toBeGreaterThan(1.95);
    expect(
      shut - Math.max(...times.filter((t, i) => t < shut && open[i] === most)),
    ).toBeGreaterThan(1);
    // Once down and once up
    times.slice(1).forEach((t, i) => {
      const change = (open[i + 1] as number) - (open[i] as number);
      if (t < (shut + opens) / 2) expect(change, `closing at ${t}`).toBeLessThan(0.01);
      else expect(change, `opening at ${t}`).toBeGreaterThan(-0.01);
    });
    // What is left is a line
    expect(least).toBeGreaterThan(1);
    expect(least).toBeLessThan(eye(shut).width / 4);
  });

  it("FR-005: the ears turn back and the chin comes down to the water together with the eyes", () => {
    const { pose, turn, times, eye, lid, head, mouth, water } = scene("soak");
    const ear = turn(pose.all("g.rs-cb-ear")[0] as Element);
    const covered = times.filter((t) => lid(t).bottom > eye(t).top + 1);
    expect(covered.length).toBeGreaterThan(0);
    // Back, but not flat
    const back = times.filter((t) => ear(t) < -25);
    const low = times.filter((t) => head(t).bottom > water);
    for (const [name, moved] of Object.entries({ back, low })) {
      expect(Math.abs((moved[0] ?? 0) - (covered[0] ?? 9)), name).toBeLessThan(0.5);
      expect(Math.abs((moved.at(-1) ?? 0) - (covered.at(-1) ?? 9)), name).toBeLessThan(0.5);
    }
    for (const t of times) {
      expect(ear(t)).toBeGreaterThan(-40);
      expect(mouth(t).bottom).toBeLessThan(water);
    }
    expect(ear(0)).toBeCloseTo(0);
    expect(head(0).bottom).toBeLessThan(water - 1.5);
    // The rings on the water start where and when the chin reaches it
    const ring = times.find(
      (t) => pose.box(".rs-cb-ring", t).width > 0 && pose.opacity(".rs-cb-ring", t) > 0,
    ) as number;
    expect(Math.abs(head(ring).bottom - water)).toBeLessThan(1);
  });

  it("FR-005: the eye is a slit without a glint before the lid reaches it, and the lid has a rounded edge", () => {
    const { pose, times, eye, lid } = scene("soak");
    expect(lid(0).bottom).toBeLessThan(eye(0).top);
    const covered = times.filter((t) => lid(t).bottom > eye(t).top);
    expect(covered.length).toBeGreaterThan(0);
    for (const t of covered) {
      expect(eye(t).height, `eye at ${t}`).toBeLessThan(eye(0).height * 0.6);
      expect(pose.box(".rs-cb-dot", t).width, `glint at ${t}`).toBeLessThan(0.1);
      // The lower edge of the lid is as wide as the eye, and its ends lie higher than its middle
      const edge = pose
        .strokes(LID, t)
        .flat()
        .filter(([, y]) => y > lid(t).y);
      const sides = edge.filter(([x]) => x < lid(t).left + 0.1 || x > lid(t).right - 0.1);
      expect(sides.length).toBeGreaterThan(1);
      for (const [, y] of sides) expect(y).toBeLessThan(lid(t).bottom - 1);
    }
  });

  it("FR-006: the yuzu float at the surface, only in the bath, clear of the head and out of step", () => {
    const { pose, box, times, water, head } = scene("soak");
    const slab = pose.box(".rs-cb-veil", 0);
    const fruit = pose.all("circle.rs-cb-yuzu").map(box);
    expect(fruit).toHaveLength(2);
    for (const t of times) {
      const outline = pose.strokes(HEAD, t).flat();
      for (const yuzu of fruit) {
        const { x, y, width, left, right } = yuzu(t);
        expect(Math.abs(y - water), `height at ${t}`).toBeLessThan(width / 2);
        const gap = Math.min(...outline.map(([u, v]) => Math.hypot(u - x, v - y))) - width / 2;
        expect(gap, `gap to the head at ${t}`).toBeGreaterThan(0.6); // the outline in mono
        expect(left).toBeGreaterThan(slab.left);
        expect(right).toBeLessThanOrEqual(slab.right);
      }
      expect(fruit[0]?.(t).right).toBeLessThan(head(t).left);
      expect(fruit[1]?.(t).left).toBeGreaterThan(head(t).x);
    }
    const opposite = times.filter((t) => {
      const [a = 0, b = 0] = fruit.map((yuzu) => yuzu(t + 0.04).y - yuzu(t).y);
      return a * b < 0;
    });
    expect(opposite.length).toBeGreaterThan(0);

    for (const behavior of BEHAVIORS) {
      const other = scene(behavior).pose;
      for (const yuzu of other.all(".rs-cb-yuzu"))
        expect(other.opacity(yuzu, 0), behavior).toBe(behavior === "soak" ? 1 : 0);
    }
  });

  it("FR-007: all four legs paddle, the near and the far leg of a pair half a stroke apart", () => {
    const { pose, turn, times } = scene("swim");
    const STROKE = 1.2;
    const limb = (side: string, part: string) => {
      const [edge, leg] = pose.all(`.rs-cb-${side}.rs-cb-leg .rs-cb-${part}`).map(turn);
      if (!edge || !leg) throw new Error(`no ${side} ${part}`);
      for (const t of times) expect(edge(t), `the edge of the ${side} ${part}`).toBe(leg(t));
      return leg;
    };
    for (const leg of pose.all(".rs-cb-leg")) expect(pose.opacity(leg, 0)).toBe(1);
    for (const part of ["fore", "arm", "paw", "hind", "shin", "heel"]) {
      const [near, far] = [limb("near", part), limb("far", part)];
      const turns = times.map(near);
      expect(Math.max(...turns) - Math.min(...turns), part).toBeGreaterThan(40);
      for (const t of times) {
        expect(near(t + STROKE), part).toBeCloseTo(near(t));
        expect(far(t + STROKE / 2), part).toBeCloseTo(near(t));
      }
    }
    const furthest = (part: (t: number) => number, pick: "max" | "min") => {
      const turns = moments(STROKE, 0.02).map(part);
      return turns.indexOf(Math[pick](...turns)) * 0.02;
    };
    // The diagonal legs move together
    expect(furthest(limb("near", "fore"), "min")).toBeCloseTo(furthest(limb("far", "hind"), "min"));
    // The elbow folds forward and the knee backward, most while the leg is brought forward
    for (const side of ["near", "far"])
      for (const [upper, joint, fold] of [
        ["fore", "arm", "min"],
        ["hind", "shin", "max"],
      ] as const) {
        const [leg, bend] = [limb(side, upper), limb(side, joint)];
        for (const t of times) expect(bend(t) * (fold === "min" ? -1 : 1)).toBeGreaterThan(0);
        const folded = furthest(bend, fold);
        expect(leg(folded + 0.15), `${side} ${upper}`).toBeLessThan(leg(folded - 0.15) - 5);
      }
  });

  it("FR-007: it swims with the nostril, the eye and the ears above the water and the chin below", () => {
    const { pose, times, water, eye, nostril, head } = scene("swim");
    for (const t of times) {
      for (const part of [eye(t), nostril(t), pose.box(EAR, t), pose.box(FAR_EAR, t)])
        expect(part.bottom, `face at ${t}`).toBeLessThan(water);
      expect(head(t).bottom, `chin at ${t}`).toBeGreaterThan(water + 5);
    }
  });

  it("FR-008: ears, eye and nostril come out together, stay out longer than hidden, and the mouth stays under", () => {
    const { pose, turn, times, water, eye, nostril, mouth } = scene("peek");
    for (const t of times) {
      expect(mouth(t).top, `mouth at ${t}`).toBeGreaterThan(water);
      for (const ear of [EAR, FAR_EAR])
        expect(pose.box(ear, t).top, `ear at ${t}`).toBeLessThan(water - 4);
    }
    const out = times.filter((t) => Math.max(eye(t).bottom, nostril(t).bottom) < water);
    const under = times.filter((t) => Math.min(eye(t).top, nostril(t).top) > water);
    expect(under.length).toBeGreaterThan(0);
    expect(out.length).toBeGreaterThan(times.length / 2);
    // It turns an ear only while it is out
    const ear = turn(pose.all("g.rs-cb-ear")[0] as Element);
    const listens = times.filter((t) => Math.abs(ear(t)) > 0.1);
    expect(Math.min(...listens.map(ear))).toBeLessThan(-20);
    for (const t of listens) expect(out).toContain(t);
  });

  it("FR-009: no wave crosses the face, and the bath has none", () => {
    for (const behavior of ["swim", "peek"] as const) {
      const { pose, times, head, eye } = scene(behavior);
      for (const wave of pose.all(".rs-cb-wave")) {
        const boxes = times.map((t) => ({ t, ...pose.box(wave, t) }));
        expect(Math.max(...boxes.map(({ width }) => width))).toBeGreaterThan(5);
        for (const { t, left, right } of boxes)
          expect(
            right < eye(t).x - 5 || left > head(t).right - 0.5,
            `${behavior}: ${left} to ${right} at ${t}`,
          ).toBe(true);
      }
    }
    const { pose } = scene("soak");
    for (const wave of pose.all(".rs-cb-wave")) expect(pose.opacity(wave, 0)).toBe(0);
  });

  it("FR-009: the water reaches from the surface to below the animal, behind it and dimming it in front", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, times, water } = scene(behavior);
      const [behind, veil] = pose.all(".rs-cb-water") as [Element, Element];
      const animal = pose.all(".rs-cb-all")[0] as Element;
      expect(isOver(animal, behind)).toBe(true);
      expect(isOver(veil, animal)).toBe(true);
      const slab = pose.box(veil, 0);
      expect(pose.box(behind, 0)).toEqual(slab);
      expect(Math.abs(slab.top - water)).toBeLessThan(0.1);
      for (const t of times) {
        const { left, right, bottom } = pose.box(animal, t);
        expect(left, `${behavior} at ${t}`).toBeGreaterThan(slab.left);
        expect(right, `${behavior} at ${t}`).toBeLessThan(slab.right);
        expect(bottom, `${behavior} at ${t}`).toBeLessThan(slab.bottom);
      }
      expect(pose.opacity(veil, 0)).toBeGreaterThan(0.3);
      expect(pose.opacity(veil, 0)).toBeLessThan(0.8);
      // Mono has no second tone, so nothing is laid over the outline there
      expect(scene(behavior, "mono").pose.opacity(".rs-cb-veil", 0)).toBe(0);
    }
  });

  it("SC-002: nothing jumps at the seam", () => {
    // A wave starts again where it has shrunk to nothing
    for (const behavior of BEHAVIORS) {
      const { pose } = scene(behavior);
      expectSeamless(pose, ".rs-cb-wave");
      for (const wave of behavior === "soak" ? [] : pose.all(".rs-cb-wave")) {
        const { delay = 0, seconds = 0 } = pose.motion(wave) ?? {};
        for (const t of [delay, delay + seconds - 1e-6])
          expect(pose.box(wave, t).width, behavior).toBeLessThan(0.01);
      }
    }
  });

  it("FR-011: mono draws the animal and the water in ink and cuts out the face, the edges and the surface", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("body"), token("eye")];
    expect(ink).not.toBe(paper);
    for (const name of ["far", "mark", "water", "rind", "glint", "steam"])
      expect(token(name)).toBe(ink);
    for (const name of ["edge", "line", "foam", "yuzu", "leaf"]) expect(token(name)).toBe(paper);
  });

  it("FR-012: at rest it is awake in the bath, and swims and peeks with its face out of the water", () => {
    const bath = scene("soak");
    expect(bath.lid("rest").bottom).toBeLessThan(bath.eye("rest").top);
    expect(bath.eye("rest").height).toBeCloseTo(bath.eye("rest").width);
    expect(bath.pose.opacity(".rs-cb-s2", "rest")).toBeGreaterThan(0.2);
    for (const behavior of ["swim", "peek"] as const) {
      const { pose, eye, nostril, head, water } = scene(behavior);
      expect(Math.max(eye("rest").bottom, nostril("rest").bottom), behavior).toBeLessThan(water);
      expect(head("rest").bottom, behavior).toBeGreaterThan(water);
      for (const wave of pose.all(".rs-cb-wave")) expect(pose.box(wave, "rest").width).toBe(0);
    }
  });
});
