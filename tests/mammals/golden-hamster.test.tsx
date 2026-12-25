import { describe, expect, it } from "vitest";
import { GOLDEN_HAMSTER_INFO, GoldenHamsterSpinner } from "../../src/mammals/golden-hamster";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  expectSeamless,
  isInside,
  isOver,
  moments,
  pathStrokes,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/040-golden-hamster/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GoldenHamsterSpinner);
const MORPHS = ["golden", "cream", "banded", "sable", "white"] as const;
/** The seconds of a cycle, and of one stride in the wheel. */
const SECONDS = { "wheel-run": 2, pouch: 6 };
const STRIDE = 0.5;
const STEPS = moments(STRIDE, 0.0125);
const HUB: Point = [50, 47];

const first = (pose: Pose, selector: string) => pose.all(selector)[0] as Element;
/** The outline of a path as it is drawn, before any transform. */
const outline = (part: Element) => boxOf(strokesOf(part).flat());

/** The hamster in the wheel. */
function runner() {
  const pose = poseOf(setup().frame);
  const disc = first(pose, ".rs-gh-disc");
  const { own } = pose;
  const legs = pose.all(".rs-gh-run .rs-gh-ff").map((foot) => {
    const heel = foot.querySelector(".rs-gh-hh");
    // The leg is drawn before the forefoot and after the turned group of the hind foot
    const leg = (
      heel ? foot.parentElement?.nextElementSibling : foot.previousElementSibling
    ) as Element;
    const place = foot.closest(".rs-gh-shade") ? "far" : "near";
    return {
      name: `${place} ${heel ? "hind" : "fore"}`,
      foot,
      /** The lower end of the leg, and the ankle on the foot. */
      ends: (time: Time) =>
        [
          pose.point(leg, heel ? [38, 79] : [59.5, 80], time),
          pose.point(heel ?? foot, heel ? [47, 83] : [49.4, 84.2], time),
        ] as const,
      /** The upper end of the leg. */
      joint: (time: Time) => pose.point(leg, heel ? [38, 69] : [59.5, 70], time),
      /** How far the foot is turned around the hub. */
      turn: (time: Time) => turnOf(own(foot, time)),
      stands: (time: Time) => Math.hypot(own(foot, time)[0], own(foot, time)[1]) > 0.9999,
      /** How far the sole is from the hub. */
      reach: (time: Time) =>
        Math.max(
          ...pose
            .strokes(foot, time)
            .flat()
            .map((point) => distance(point, HUB)),
        ),
    };
  });
  return {
    pose,
    trunk: first(pose, ".rs-gh-trunk > .rs-gh-body > path"),
    legs,
    leg: (name: string) => legs.find((leg) => leg.name === name) as (typeof legs)[number],
    /** The radius of the running surface: the inner edge of the ring. */
    rim: Number(disc.getAttribute("r")) - Number(pose.value(disc, "stroke-width", 0)) / 2,
    wheel: (time: number) => turnOf(pose.matrix(".rs-gh-spin", time)),
  };
}

/** The hamster at its dish. */
function eater() {
  const pose = poseOf(setup({ behavior: "pouch" }).frame);
  const within = (selector: string) => {
    const part = first(pose, selector);
    return (time: Time) => pose.own(part, time);
  };
  const [p1, p2, head, jaw] = [".rs-gh-p1", ".rs-gh-p2", ".rs-gh-head", ".rs-gh-jaw"].map(
    within,
  ) as [
    ReturnType<typeof within>,
    ReturnType<typeof within>,
    ReturnType<typeof within>,
    ReturnType<typeof within>,
  ];
  return {
    pose,
    all: moments(6, 0.03),
    /** How full the pouches are, 1 at the most. */
    pouches: [(time: Time) => p1(time)[0], (time: Time) => p2(time)[0]] as const,
    lowered: (time: Time) => head(time)[5],
    gape: (time: Time) => jaw(time)[5],
    /** The food in the paws. */
    food: (time: Time) => pose.box(".rs-gh-bite", time),
    /** The middle of each forepaw. */
    paws: (time: Time) => pose.all(".rs-gh-arm").map((arm) => pose.point(arm, [50, 76], time)),
  };
}

describe("Golden hamster", () => {
  describeSpinnerContract(GoldenHamsterSpinner, GOLDEN_HAMSTER_INFO, {
    spec: "040-golden-hamster",
    scientificName: "Mesocricetus auratus",
    behaviors: SECONDS,
    morphs: [...MORPHS],
    primary: "body",
    secondary: "mark",
    sameColorAs: { banded: "golden" },
  });

  it("FR-001: each behavior shows its own drawing and hides the other", () => {
    for (const [behavior, shown, hidden] of [
      ["wheel-run", ".rs-gh-run", ".rs-gh-sit"],
      ["pouch", ".rs-gh-sit", ".rs-gh-run"],
    ] as const) {
      const pose = poseOf(setup({ behavior }).frame);
      expect(pose.opacity(shown, 0)).toBe(1);
      expect(pose.opacity(hidden, 0)).toBe(0);
    }
  });

  it("FR-012: one hamster in each drawing, and nothing unknown", () => {
    const pose = poseOf(setup().frame);
    const count = (drawing: string) => {
      const found: Record<string, number> = {};
      for (const shape of pose.all(`${drawing} :is(path,ellipse,circle,line,polygon,rect,use)`)) {
        if (shape.closest(".rs-gh-edge")) continue;
        const name = shape.getAttribute("class") ?? shape.closest("[class]")?.getAttribute("class");
        const short = (name ?? "").replaceAll("rs-gh-", "");
        found[short] = (found[short] ?? 0) + 1;
      }
      return found;
    };
    expect(count(".rs-gh-run")).toEqual({
      rib: 2, // stand, spokes
      disc: 1,
      prop: 1, // hub
      "j fl": 2,
      "j hh pink": 2, // hind feet
      "j hl": 2,
      pink: 3, // forefeet, nose
      toe: 1, // tail
      body: 1, // trunk
      band: 1,
      light: 1,
      ln: 2, // haunch, mouth
      mark: 1,
      ear: 1,
      inner: 1,
      ring: 1,
      eye: 1,
      glint: 1,
    });
    expect(count(".rs-gh-sit")).toEqual({
      pink: 3, // hind feet, nose
      shade: 1, // torso
      band: 1,
      light: 2, // belly, muzzle
      ear: 2,
      p1: 1,
      p2: 1,
      body: 1, // skull
      mark: 2,
      ln: 5, // edges of the pouches, whiskers, mouth
      inner: 3, // ears, open mouth
      ring: 2,
      eye: 2,
      glint: 2,
      brow: 1,
      "light jaw": 1,
      "food bite": 1,
      food: 2,
      seam: 2,
      fur: 2, // forelegs
      hem: 2,
      toe: 2,
      "prop dish": 1,
    });
  });

  it("SC-002: nothing but the ribs of the wheel is in another place at the seam of the cycle", () => {
    expectSeamless(runner().pose, ".rs-gh-spin");
    expectSeamless(eater().pose);
  });

  it("FR-002, FR-012: the wheel is wide, and the hamster is at its bottom, upright, with a straight back", () => {
    const { pose, trunk, rim } = runner();
    const { width, height } = outline(trunk);
    expect((2 * rim) / width).toBeGreaterThan(1.7);
    expect(width / height).toBeGreaterThan(1.6); // long and low, not arched up
    for (const time of STEPS) {
      const box = pose.box(trunk, time);
      expect(box.top).toBeGreaterThan(HUB[1] + 5);
      expect(box.y).toBeGreaterThan(HUB[1] + 15);
      expect(Math.abs(box.x - HUB[0])).toBeLessThan(8);
      for (const point of pose.strokes(trunk, time).flat())
        expect(distance(point, HUB)).toBeLessThan(rim);
      // The eye is above the middle of the trunk, toward the nose on the right
      const eye = pose.box(".rs-gh-run .rs-gh-eye", time);
      expect(eye.y).toBeLessThan(box.y);
      expect(eye.x).toBeGreaterThan(box.x + 10);
    }
  });

  it("FR-003, SC-001: the wheel turns evenly under the feet, half a turn, by a whole number of ribs", () => {
    const { pose, wheel } = runner();
    const times = moments(2);
    const steps = times.map((time) => (wheel(time + 0.05 - 1e-6) - wheel(time) + 360) % 360);
    // The nose is on the right, so the bottom of the wheel goes left: clockwise
    for (const step of steps) expect(step).toBeCloseTo(steps[0] ?? Number.NaN, 4);
    const turn = steps.reduce((sum, step) => sum + step, 0);
    expect(turn).toBeCloseTo(180, 1);
    const ribs = 2 * strokesOf(first(pose, ".rs-gh-spin > path")).length;
    expect(ribs).toBe(6);
    expect(Math.round(turn) % (360 / ribs)).toBe(0);
  });

  it("FR-004: a foot that stands turns with the wheel, on its rim, and is lifted on the way forward", () => {
    const { legs, rim, wheel } = runner();
    expect(legs).toHaveLength(4);
    for (const { name, turn, stands, reach } of legs) {
      let stood = 0;
      for (const time of STEPS) {
        const next = time + 0.0125 - 1e-6;
        expect(reach(time), `${name} at ${time}`).toBeLessThan(rim + 1);
        if (!stands(time)) {
          expect(turn(next), `${name} goes forward at ${time}`).toBeLessThan(turn(time));
          continue;
        }
        expect(reach(time), `${name} at ${time}`).toBeGreaterThan(rim - 0.6);
        if (!stands(next)) continue;
        stood++;
        expect(turn(next) - turn(time), `${name} at ${time}`).toBeCloseTo(
          wheel(next) - wheel(time),
          3,
        );
      }
      expect((stood * 0.0125) / STRIDE).toBeCloseTo(0.4, 1);
      expect(Math.min(...STEPS.map(reach))).toBeLessThan(rim - 2);
    }
  });

  it("FR-004: the legs reach from the trunk to their feet through the whole stride", () => {
    const { pose, legs, trunk } = runner();
    for (const time of STEPS) {
      const outline = pose.strokes(trunk, time)[0] as Point[];
      for (const { name, ends, joint } of legs) {
        expect(distance(...ends(time)), `${name} at ${time}`).toBeLessThan(1.8);
        expect(isInside(joint(time), outline), `joint of ${name} at ${time}`).toBe(true);
      }
    }
  });

  it("FR-005: a forefoot and the hind foot of the other side go together, half a stride apart", () => {
    const { leg } = runner();
    const [fore, hind] = [leg("near fore"), leg("near hind")];
    for (const time of STEPS) {
      expect(leg("far hind").turn(time)).toBeCloseTo(fore.turn(time), 6);
      expect(leg("far fore").turn(time)).toBeCloseTo(hind.turn(time), 6);
      expect(hind.turn(time + STRIDE / 2)).toBeCloseTo(fore.turn(time), 6);
    }
  });

  it("FR-002: the trunk hardly moves while it runs, and all that is drawn of it moves as one", () => {
    const { pose } = runner();
    const [rim, ...others] = pose.all(".rs-gh-trunk") as [Element, ...Element[]];
    expect(others).toHaveLength(2);
    const heights = STEPS.map((time) => pose.matrix(rim, time)[5]);
    expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(0.5);
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(2);
    for (const other of others)
      for (const time of STEPS) expect(pose.matrix(other, time)).toEqual(pose.matrix(rim, time));
  });

  it("FR-006: the pouches fill one after the other, stay full together and empty together, slowly", () => {
    const { pose, all, pouches, lowered } = eater();
    const [one, two] = pouches;
    // The rim, the fur and the stripe of a pouch swell as one
    for (const [name, size] of [
      ["p1", one],
      ["p2", two],
    ] as const) {
      const parts = pose.all(`.rs-gh-${name}`);
      expect(parts).toHaveLength(3);
      for (const part of parts)
        for (const time of all) expect(pose.own(part, time)[0]).toBe(size(time));
      expect(size(0)).toBeLessThan(0.75);
    }
    const phases = ([full]: (typeof pouches)[number][]) =>
      runs(all, (time) => {
        if (full?.(time) === 1) return "full";
        return full?.(time) === full?.(0) ? "empty" : "between";
      });
    const [left, right] = [phases([one]), phases([two])];
    for (const phase of [left, right])
      expect(phase.map(({ is }) => is)).toEqual(["empty", "between", "full", "between", "empty"]);
    expect(right[1]?.from).toBeGreaterThan(left[2]?.from ?? Number.NaN);
    expect(right[3]).toEqual(left[3]);
    const { from = Number.NaN, to = Number.NaN } = left[3] ?? {};
    expect(to - from).toBeGreaterThan(0.5);
    // Each only grows until it is full
    for (const size of [one, two]) {
      const sizes = all.filter((time) => time < from).map(size);
      expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
    }
    // They empty only while the head is lowered to the dish
    expect(lowered(from)).toBeGreaterThan(2);
    expect(lowered(to)).toBeGreaterThan(5);
  });

  it("FR-006: a full pouch bulges from the head and reaches from the mouth to below the chin, on each side", () => {
    const { pose, all, pouches } = eater();
    const full = all.find((time) => pouches.every((size) => size(time) === 1)) ?? Number.NaN;
    const [left, right] = [1, 2].map((side) =>
      pose.box(`.rs-gh-body .rs-gh-p${side} path`, full),
    ) as [ReturnType<Pose["box"]>, ReturnType<Pose["box"]>];
    const skull = pose.box(".rs-gh-head > .rs-gh-body > path", full);
    const mouth = pose.box(".rs-gh-face > .rs-gh-jaw", full);
    expect(left.left).toBeLessThan(skull.left - 8);
    expect(left.right).toBeGreaterThan(mouth.left);
    expect(left.top).toBeLessThan(mouth.top);
    expect(left.bottom).toBeGreaterThan(skull.bottom + 8);
    // The other side is its mirror image
    expect(right.right).toBeCloseTo(100 - left.left, 5);
    expect(right.left).toBeCloseTo(100 - left.right, 5);
    expect(right.bottom).toBeCloseTo(left.bottom, 5);
  });

  it("FR-007: the paws bring the food to the mouth, the jaw is open while it goes in, and then it is gone", () => {
    const { pose, all, food, gape, paws } = eater();
    const pile = Math.min(
      ...pose.all(".rs-gh-food:not(.rs-gh-bite)").map((piece) => pose.box(piece, 0).top),
    );
    const held = runs(all, (time) => food(time).height > 0.01 && food(time).top < pile);
    const meals = held.filter(({ is }) => is);
    expect(meals).toHaveLength(2);
    for (const { from, to } of meals) {
      const times = all.filter((time) => time >= from && time <= to);
      const mouth = Math.min(...times.map((time) => food(time).top));
      const whole = food(from).height;
      const pushed = times.filter((time) => food(time).height < whole - 0.1 && time > from + 0.3);
      const start = pushed[0] ?? Number.NaN;
      expect(mouth).toBeLessThan(pose.box(".rs-gh-face > .rs-gh-jaw", from).bottom);
      for (const time of times) {
        // Both paws hold it: they are close to its middle on the way up and at the mouth
        if (time <= start) {
          for (const [, y] of paws(time))
            expect(Math.abs(y - food(time).y), `paws at ${time}`).toBeLessThan(6);
        } else if (food(time).height > 1) expect(gape(time), `jaw at ${time}`).toBeGreaterThan(1.5);
      }
      // Three pushes, the jaw wide open in each
      expect(runs(pushed, (time) => gape(time) > 3).filter(({ is }) => is)).toHaveLength(3);
      // It is gone before the paws leave the mouth, and the jaw shuts
      for (const [i, [, y]] of paws(to + 0.03).entries())
        expect(y).toBeLessThan(paws(start)[i]?.[1] ?? Number.NaN);
      expect(gape(to + 0.12)).toBeLessThan(0.5);
    }
    // It does not appear: it grows only behind the dish and the pile
    for (const [i, time] of all.slice(1).entries())
      if (food(time).height > food(all[i] ?? 0).height + 0.01 && food(time).top < pile)
        expect(food(time).height).toBeGreaterThan(14);
    const dish = first(pose, ".rs-gh-dish");
    for (const part of pose.all(".rs-gh-arm,.rs-gh-food")) expect(isOver(dish, part)).toBe(true);
  });

  it("FR-008: four toes on a forepaw, a tail that is a stub, and eyes that never close", () => {
    const { pose, trunk } = runner();
    for (const arm of pose.all(".rs-gh-arm"))
      expect(arm.querySelector(".rs-gh-toe")?.getAttribute("d")?.match(/M/g)).toHaveLength(4);
    const [tail] = pathStrokes(
      pose.all(".rs-gh-run .rs-gh-toe").map((part) => part.getAttribute("d"))[0] ?? "",
    ) as [Point[]];
    const [root, tip] = [tail[0], tail.at(-1)] as [Point, Point];
    const length = Math.max(...tail.map((point) => distance(point, root)));
    expect(length).toBeGreaterThan(3);
    expect(length).toBeLessThan(8);
    // At the rear: it starts inside the trunk and ends outside
    expect(root[0]).toBeGreaterThan(outline(trunk).left);
    expect(tip[0]).toBeLessThan(outline(trunk).left);
    const sitting = eater();
    for (const eye of sitting.pose.all(".rs-gh-sit .rs-gh-eye"))
      for (const time of sitting.all) expect(sitting.pose.box(eye, time).height).toBeCloseTo(8, 5);
    expect(pose.motion(".rs-gh-run .rs-gh-eye")).toBeUndefined();
  });

  it("FR-009: under reduced motion all four feet stand on the wheel", () => {
    const { pose, legs, leg, rim } = runner();
    for (const { name, foot, ends, stands, reach } of legs) {
      expect(stands("rest")).toBe(true);
      expect(Math.abs(reach("rest") - rim), name).toBeLessThan(0.6);
      expect(distance(...ends("rest")), name).toBeLessThan(1.8);
      expect(pose.box(foot, "rest").y).toBeGreaterThan(HUB[1] + 30);
    }
    for (const side of ["near", "far"]) {
      const [fore, hind] = ["fore", "hind"].map(
        (end) => pose.box(leg(`${side} ${end}`).foot, "rest").x,
      );
      expect((fore ?? 0) - (hind ?? 0)).toBeGreaterThan(15);
    }
  });

  it("FR-009: under reduced motion both cheeks are full and the paws are at the mouth", () => {
    const { pose, pouches, food, paws } = eater();
    expect(pouches.map((size) => size("rest"))).toEqual([1, 1]);
    expect(food("rest").height).toBe(0);
    const mouth = pose.box(".rs-gh-face > .rs-gh-jaw", "rest");
    for (const paw of paws("rest")) expect(distance(paw, [mouth.x, mouth.y])).toBeLessThan(10);
  });

  it("FR-010, FR-011: the colors of the morphs, and what mono cuts out", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token({ variant: "mono" }, "body"), token({ variant: "mono" }, "eye")];
    expect(ink).not.toBe(paper);
    for (const morph of MORPHS) {
      const agouti = morph === "golden" || morph === "banded";
      expect(token({ morph }, "mark") === "var(--rs-body)", morph).toBe(!agouti);
      expect(token({ morph }, "brow") === "var(--rs-body)", morph).toBe(!agouti);
      expect(token({ morph, variant: "mono" }, "mark")).toBe(agouti ? paper : ink);
      expect(token({ morph }, "band") === "transparent", morph).toBe(morph !== "banded");
      expect(token({ morph }, "ring") === "transparent", morph).toBe(morph !== "sable");
      // A band across the whole body would cut the silhouette in two.
      for (const name of ["band", "light", "shade", "pink", "ear", "wheel"]) {
        expect(token({ morph, variant: "mono" }, name), `${morph} ${name}`).toBe(ink);
      }
      const sable = morph === "sable";
      for (const [name, cut] of [
        ["eye", !sable],
        ["ring", sable],
        ["inner", true],
        ["line", true],
        ["edge", true],
        ["disc", true],
        ["food", false],
        ["brow", false],
      ] as const) {
        const value = token({ morph, variant: "mono" }, name);
        expect(value, `${morph} ${name}`).toBe(cut ? paper : ink);
      }
      const [red, green] = channels(token({ morph }, "eye"));
      expect(red - green > 80, morph).toBe(morph === "white");
    }
    expect(lightness(token({ morph: "sable" }, "body"))).toBeLessThan(260);
    // The belly of the sable is dark too: only the rings are pale.
    const pale = (name: string) => lightness(token({ morph: "sable" }, name));
    expect(pale("light") - pale("body")).toBeLessThan(60);
    expect(pale("ring") - pale("body")).toBeGreaterThan(300);
    expect(lightness(token({ morph: "white" }, "body"))).toBeGreaterThan(720);
    expect(token({ morph: "white" }, "edge")).toMatch(/^#/);
  });
});
