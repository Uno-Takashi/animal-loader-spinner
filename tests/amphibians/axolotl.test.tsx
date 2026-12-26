import { describe, expect, it } from "vitest";
import { AXOLOTL_INFO, AxolotlSpinner } from "../../src/amphibians/axolotl";
import type { AxolotlBehavior } from "../../src/amphibians/axolotl";
import { describeSpinnerContract } from "../contract";
import { channels, spinnerSetup } from "../helpers";
import { type Time, isOver, moments, paintOf, painter, poseOf, turnOf } from "../pose";

// The requirements in specs/032-axolotl/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(AxolotlSpinner);
const posed = (behavior: AxolotlBehavior) => poseOf(setup({ behavior }).frame);

/** The head is drawn over the trunk and the throat. */
const HEAD = "path.rs-ax-body:not(.rs-ax-throat *)";

describe("Axolotl", () => {
  describeSpinnerContract(AxolotlSpinner, AXOLOTL_INFO, {
    spec: "032-axolotl",
    scientificName: "Ambystoma mexicanum",
    behaviors: { "gill-flick": 5, "suction-feed": 3 },
    morphs: ["leucistic", "wild", "golden-albino", "melanoid", "copper"],
    primary: "body",
    secondary: "gill",
    paper: ["eye", "iris", "line", "mouth"],
    paperOf: {
      wild: ["eye", "iris", "line", "mouth", "spot"],
      copper: ["eye", "iris", "line", "mouth", "spot"],
    },
  });

  it("FR-001, FR-003, FR-008: the artwork has the parts of the plan and nothing else", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      const name =
        (shape.getAttribute("class") ?? shape.parentElement?.getAttribute("class")) || "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-ax-stalk": 6,
      "rs-ax-feather": 6,
      "rs-ax-body": 3, // trunk, throat, head
      "rs-ax-limb": 2,
      "rs-ax-toe": 2,
      "rs-ax-fold": 1,
      "rs-ax-spot": 6,
      "rs-ax-eye": 2,
      "rs-ax-lip": 1,
      "rs-ax-mouth": 1,
    });
  });

  it("FR-002: three feathery gills on each side, behind the head and off the crown, spread at rest", () => {
    const pose = posed("gill-flick");
    const gills = pose.all(".rs-ax-gill");
    const [head] = pose.all(HEAD) as [Element];
    const joints = gills.map((gill) => pose.point(gill, [0, 0], "rest")[0]);
    expect(joints.filter((x) => x < 50)).toHaveLength(3);
    expect(joints.filter((x) => x > 50)).toHaveLength(3);
    for (const gill of gills) {
      const [joint, tip] = [0, -26].map((y) => Math.abs(pose.point(gill, [0, y], "rest")[0] - 50));
      expect(joint).toBeGreaterThanOrEqual(18); // at the side of the head, which is 60 wide
      expect(tip).toBeGreaterThan((joint ?? NaN) + 7);
      expect(isOver(head, gill)).toBe(true);
      const feather = gill.querySelector(".rs-ax-feather")?.getAttribute("d") ?? "";
      const left = feather.match(/l-/g)?.length ?? 0;
      expect(left).toBeGreaterThanOrEqual(4);
      expect(feather.match(/l\d/g)).toHaveLength(left);
    }
  });

  it("FR-003: a broad head, wider than the trunk, with small eyes far apart that never move or close", () => {
    for (const { id, cycleSeconds } of AXOLOTL_INFO.behaviors) {
      const pose = posed(id);
      const head = pose.box(HEAD, "rest");
      expect(head.width).toBeGreaterThan(1.4 * head.height);
      expect(head.width).toBeGreaterThan(1.4 * pose.box("ellipse.rs-ax-body", "rest").width);
      const eyes = pose.all(".rs-ax-eye");
      const [left, right] = eyes.map((eye) => pose.box(eye, "rest"));
      expect((right?.x ?? NaN) - (left?.x ?? NaN)).toBeGreaterThanOrEqual(30);
      for (const eye of eyes) {
        const rest = pose.box(eye, "rest");
        expect(rest.width).toBeLessThanOrEqual(8);
        for (const t of moments(cycleSeconds)) {
          expect(pose.box(eye, t), `${id} at ${t}`).toEqual(rest);
          expect(pose.opacity(eye, t)).toBe(1);
        }
      }
    }
  });

  it("FR-004: each forefoot has four toes", () => {
    const pose = posed("gill-flick");
    for (const foot of pose.all(".rs-ax-toe")) expect(pose.strokes(foot, "rest")).toHaveLength(4);
  });

  it("FR-005, FR-006, SC-001: two flicks: all gills fold fast and together, spread slowly, and rest", () => {
    const pose = posed("gill-flick");
    const cycle = 5;
    const seconds = moments(cycle, 0.01);
    const gills = pose.all(".rs-ax-gill").map((gill) => {
      const local = (t: Time) => pose.own(gill, t);
      const tip = (t: Time) => {
        const [[x, y], [u, v]] = [pose.point(gill, [0, 0], t), pose.point(gill, [0, -26], t)];
        return { out: x < 50 ? x - u : u - x, up: y - v };
      };
      return {
        joint: (t: Time) => pose.point(gill, [0, 0], t).map((n) => Math.round(n * 1e6)),
        fold: (t: Time) => turnOf(local(t)),
        /** How long it is seen, 1 as it is drawn. */
        length: (t: Time) => Math.hypot(local(t)[2], local(t)[3]),
        tip,
        /** How far it leans outward from upright, in degrees. */
        lean: (t: Time) => (Math.atan2(tip(t).out, tip(t).up) * 180) / Math.PI,
      };
    });
    const top = gills[0] as (typeof gills)[0];
    const most = Math.max(...seconds.map(top.fold));
    const flicks = seconds.filter((t) => top.fold(t) > most - 1e-6);
    expect(flicks).toHaveLength(2);
    const [first = NaN, second = NaN] = flicks;
    for (const t of seconds) {
      for (const { fold, joint } of gills) {
        expect(joint(t)).toEqual(joint(0));
        expect(fold(t) / fold(first), `at ${t}`).toBeCloseTo(top.fold(t) / most, 5);
      }
    }

    const still = seconds.filter((t) => top.fold(t) === 0);
    for (const t of still) for (const { length } of gills) expect(length(t)).toBeCloseTo(1);
    for (const flick of flicks) {
      const start = still.filter((t) => t < flick).at(-1) ?? NaN;
      expect(flick - start).toBeGreaterThanOrEqual(0.2);
      expect(flick - start).toBeLessThanOrEqual(0.3);
      expect((still.find((t) => t > flick) ?? NaN) - flick).toBeGreaterThan(1);
      for (const { lean, tip } of gills) {
        expect(lean(flick)).toBeLessThan(lean(0) - 15);
        expect(tip(flick).out).toBeGreaterThanOrEqual(0); // not over the crown
      }
      for (const side of [gills.slice(0, 3), gills.slice(3)]) {
        const [upper = NaN, middle = NaN, lowest = NaN] = side.map(({ length }) => length(flick));
        expect(upper).toBeGreaterThanOrEqual(0.8);
        expect(middle).toBeLessThan(upper);
        expect(lowest).toBeLessThan(middle);
        expect(lowest).toBeGreaterThan(0);
      }
    }
    expect(second - first).toBeGreaterThanOrEqual(1.1);
    expect(cycle - second + first).toBeGreaterThanOrEqual(1.1);
    expect(still.filter((t) => t > first && t < second).length * 0.01).toBeGreaterThan(0.3);
  });

  it("FR-007: the mouth opens, the throat is lowest once it has started to close, and rises after it", () => {
    const pose = posed("suction-feed");
    const seconds = moments(3, 0.01);
    const mouth = (t: Time) => pose.box(".rs-ax-mouth", t);
    const lip = (t: Time) => pose.box(".rs-ax-lip", t);
    const throat = (t: Time) => pose.point(".rs-ax-throat", [0, 0], t)[1];
    const wide = Math.max(...seconds.map((t) => mouth(t).height));
    expect(wide).toBeGreaterThan(12);
    const open = seconds.filter((t) => mouth(t).height > wide - 0.01);
    // The lip is the upper edge of the mouth while it is open, and the smile while it is closed
    for (const t of open) {
      for (const edge of ["top", "left", "right"] as const) {
        expect(Math.abs(lip(t)[edge] - mouth(t)[edge]), `${edge} at ${t}`).toBeLessThan(0.3);
      }
    }
    const closed = seconds.filter((t) => mouth(t).height < 1e-6);
    for (const t of ["rest" as const, 0, ...closed]) {
      expect(mouth(t).height).toBeCloseTo(0);
      expect(lip(t).bottom).toBeGreaterThan(lip(t).top + 3);
      expect(lip(t).top).toBeCloseTo(60);
    }

    const last = open.at(-1) ?? NaN;
    const shut = closed.find((t) => t > last) ?? NaN;
    const deepest = Math.max(...seconds.map(throat));
    expect(deepest).toBeGreaterThanOrEqual(3);
    expect(throat(last)).toBeGreaterThan(deepest / 2);
    const low = seconds.find((t) => throat(t) > deepest - 1e-6) ?? NaN;
    expect(low).toBeGreaterThan(last);
    expect(low).toBeLessThan(shut);
    expect(throat(shut)).toBeGreaterThan(deepest / 2);
    expect(throat(0)).toBe(0);

    expect(isOver(pose.all(".rs-ax-mouth")[0] as Element, pose.all(HEAD)[0] as Element)).toBe(true);
    const moving = pose.all("*").filter((element) => pose.motion(element));
    expect(moving.map((element) => element.getAttribute("class"))).toEqual([
      "rs-ax-throat",
      "rs-ax-mouth",
      "rs-ax-lip",
    ]);
  });

  it("FR-010: speckles and a shiny iris only where they belong, red eyes and gills where the spec has them", () => {
    for (const { id: morph } of AXOLOTL_INFO.morphs) {
      const { frame } = setup({ morph });
      const paint = painter(frame);
      const body = paint(".rs-ax-body", ".rs-ax-limb", ".rs-ax-toe");
      const eye = paint(".rs-ax-eye");
      expect(paint(".rs-ax-spot circle") === body, morph).toBe(
        morph !== "wild" && morph !== "copper",
      );
      const iris = paintOf(poseOf(frame), ".rs-ax-eye", "stroke");
      expect(iris === eye, morph).toBe(morph === "melanoid");
      // Only an animal without melanin has red eyes.
      const isRed = (hex: string) => {
        const [r, g, b] = channels(hex);
        return r > 0x90 && r > Math.max(g, b) + 0x40;
      };
      expect(isRed(eye), morph).toBe(morph === "golden-albino");
      // The gills differ from the head (User Story 2), and are red where the spec says so.
      const gills = paint(".rs-ax-stalk", ".rs-ax-feather");
      expect([body, eye], morph).not.toContain(gills);
      if (morph !== "melanoid" && morph !== "copper") expect(isRed(gills), morph).toBe(true);
    }
  });
});
