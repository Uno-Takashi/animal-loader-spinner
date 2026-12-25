import { describe, expect, it } from "vitest";
import { LION_INFO, type LionMorph, LionSpinner } from "../../src/mammals/lion";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  expectPlanted,
  expectSeamless,
  isInside,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/056-lion/spec.md that can be verified from the structure and from where the parts are at
// a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(LionSpinner);

const SECONDS = { roar: 6, walk: 2, yawn: 5 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];

function body(behavior: Behavior) {
  const seconds = SECONDS[behavior];
  const pose = poseOf(setup({ behavior }).frame);
  const [lower] = pose.all(".rs-li-j");
  const cover = pose.all(".rs-li-d .rs-li-f, .rs-li-d .rs-li-lt");
  const head = ".rs-li-d";
  return {
    pose,
    seconds,
    /** How far the mouth is open, in degrees. */
    gape: (t: number) => turnOf(pose.matrix(lower as Element, t, pose.all(head)[0])),
    /** Whether any of the inside of the mouth is seen beside the face and the jaw. */
    insideShows: (t: Time) => {
      const outlines = cover.flatMap((part) => pose.strokes(part, t));
      const inside = pose.all(".rs-li-mo").flatMap((part) => pose.strokes(part, t).flat());
      return inside.some((point) => !outlines.some((outline) => isInside(point, outline)));
    },
    /** How far the muzzle is raised above the level, in degrees. */
    rise: (t: Time) => -turnOf(pose.matrix(head, t)),
    /** How far the lid is down over the eye, from 0 to 1. */
    lid: (t: number) => pose.matrix(".rs-li-y", t, pose.all(head)[0])[3],
    /** A leg: its group, by side and end of the body. */
    leg: (side: "near" | "far", part: string) => {
      const found = pose.all(part).filter((e) => !e.closest(".rs-li-far") === (side === "near"));
      if (found.length !== 1) throw new Error(`${found.length} ${side} parts are ${part}`);
      return found[0] as Element;
    },
  };
}

/** The openings of the mouth by more than 8 degrees: from when to when, and when and how wide at most. */
function calls({ gape, seconds }: ReturnType<typeof body>) {
  const times = moments(seconds, 0.02);
  const open = runs(times, (t) => gape(t) > 8).filter(({ is }) => is);
  return open.map(({ from, to }) => {
    const during = times.filter((t) => t >= from && t <= to);
    const at = during.reduce((widest, t) => (gape(t) > gape(widest) ? t : widest));
    return { from, to, at, peak: gape(at) };
  });
}

const colorOf = (morph: LionMorph, token: string) =>
  setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`);

describe("Lion", () => {
  describeSpinnerContract(LionSpinner, LION_INFO, {
    spec: "056-lion",
    scientificName: "Panthera leo",
    behaviors: SECONDS,
    morphs: ["male", "dark-mane", "female", "white"],
    primary: "body",
    secondary: "mane",
  });

  it.each(BEHAVIORS)("SC-002: %s goes on without a jump", (behavior) => {
    expectSeamless(body(behavior).pose);
  });

  it.each(BEHAVIORS)("SC-004: %s stays inside the frame", (behavior) => {
    const { pose, seconds } = body(behavior);
    for (const part of [".rs-li-o", ".rs-li-d", ".rs-li-t0"]) {
      for (const t of moments(seconds, 0.1)) {
        const { left, right, top, bottom } = pose.box(part, t);
        expect(Math.min(left, top), `${part} at ${t}`).toBeGreaterThan(0.5);
        expect(Math.max(right, bottom), `${part} at ${t}`).toBeLessThan(99.5);
      }
    }
  });

  it("FR-001: the head is to the right of the tail, and the mouth in front of the mane", () => {
    const { pose } = body("roar");
    expect(pose.box(".rs-li-t0", "rest").right).toBeLessThan(pose.box(".rs-li-o", "rest").left);
    expect(pose.box(".rs-li-d", "rest").right).toBeGreaterThan(pose.box(".rs-li-o", "rest").right);
  });

  describe("roar", () => {
    const lion = body("roar");
    const { pose, rise, lid } = lion;
    const bout = calls(lion);

    it("FR-003: one moan, two full roars and three grunts, in this order", () => {
      expect(bout).toHaveLength(6);
      const [moan, ...rest] = bout;
      const [roars, grunts] = [rest.slice(0, 2), rest.slice(2)];
      for (const roar of roars) {
        expect(roar.peak).toBeGreaterThan(2 * (moan?.peak ?? 0));
        for (const grunt of grunts) {
          expect(roar.peak).toBeGreaterThan(1.5 * grunt.peak);
          expect(roar.to - roar.from).toBeGreaterThan(3 * (grunt.to - grunt.from));
        }
      }
    });

    it("FR-003: the muzzle is higher in a call than between two calls", () => {
      for (const [i, call] of bout.entries()) {
        const next = bout[i + 1];
        if (next) expect(rise(call.at)).toBeGreaterThan(rise((call.to + next.from) / 2) + 3);
      }
    });

    it("FR-003: a full roar follows a breath, draws the belly in and closes the eyes", () => {
      const depth = (t: number) => pose.box(".rs-li-k", t).bottom;
      for (const { at, from } of bout.slice(1, 3)) {
        expect(depth(from - 0.1)).toBeGreaterThan(depth(0));
        expect(depth(at)).toBeLessThan(depth(0) - 1);
        expect(lid(from - 0.06)).toBeLessThan(0.2);
        expect(lid(at)).toBeGreaterThan(0.9);
      }
    });
  });

  it.each(["roar", "yawn"] as const)("FR-004: in %s all four feet stay in place", (behavior) => {
    const { pose } = body(behavior);
    for (const bone of pose.all(".rs-li-w")) expect(pose.motion(bone)).toBeUndefined();
  });

  describe("walk", () => {
    const { pose, leg, rise, seconds } = body("walk");
    const ground = (t: number) => {
      const offset = Number.parseFloat(pose.value(".rs-li-gr", "stroke-dashoffset", t) ?? "");
      return -offset * pose.matrix(".rs-li-gr", t)[0];
    };

    // The ball of a foot, in the coordinates it is drawn in
    it.each([
      ["near", "hind", 0, ".rs-li-r", [33, 91]],
      ["near", "fore", 0.44, ".rs-li-p", [67, 91]],
      ["far", "hind", 1, ".rs-li-r", [33, 91]],
      ["far", "fore", 1.44, ".rs-li-p", [67, 91]],
    ] as [side: "near" | "far", end: string, landing: number, part: string, ball: Point][])(
      "FR-005: the %s %s foot lands at %d s, carries weight for 1.3 s without sliding, and is lifted",
      (side, _, landing, part, ball) => {
        const place = (t: number) => pose.point(leg(side, part), ball, t);
        // A dash moves by whole patterns at the seam
        const repeat = 38 * pose.matrix(".rs-li-gr", 0)[0];
        expectPlanted(place, ground, {
          from: landing + 0.02,
          to: landing + 1.3,
          slack: 0.3,
          repeat,
        });
        expect(place(landing + 1.66)[1]).toBeLessThan(place(landing + 0.5)[1] - 2);
      },
    );

    it("FR-005: the head is carried low, with reduced motion too", () => {
      for (const t of ["rest" as const, ...moments(seconds)]) expect(rise(t)).toBeLessThan(-2);
    });

    it("FR-006: no thigh stands out above the back", () => {
      for (const t of moments(seconds)) {
        const trunk = pose.strokes(".rs-li-k", t).flat();
        const back = boxOf(trunk.filter(([x]) => x < 45)).top;
        for (const thigh of pose.all(".rs-li-th"))
          expect(pose.box(thigh, t).top, `at ${t}`).toBeGreaterThan(back + 0.5);
      }
    });

    // The hip stays; the shoulder blade glides forward and back with the foreleg
    it.each([
      ["thighs", ".rs-li-h", [27, 51], 1.2],
      ["upper arms", ".rs-li-a", [62, 51], 5],
    ] as [name: string, part: string, joint: Point, glide: number][])(
      "FR-006: the %s end inside the body at every time",
      (_, part, joint, glide) => {
        for (const side of ["near", "far"] as const) {
          const [x, y] = pose.point(leg(side, part), joint, "rest");
          for (const t of moments(seconds, 0.02)) {
            const [u, v] = pose.point(leg(side, part), joint, t);
            expect(Math.abs(u - x), `${side} at ${t}`).toBeLessThan(glide);
            expect(Math.abs(v - y), `${side} at ${t}`).toBeLessThan(1.2);
          }
        }
      },
    );
  });

  it("FR-007: one yawn, wider and with the head further back than in a roar, the eyes closed", () => {
    const [yawn, roar] = [body("yawn"), body("roar")];
    const [only, ...others] = calls(yawn);
    expect(others).toHaveLength(0);
    const { at = 0, peak = 0 } = only ?? {};
    const times = moments(roar.seconds);
    expect(peak).toBeGreaterThan(1.3 * Math.max(...times.map(roar.gape)));
    expect(yawn.rise(at)).toBeGreaterThan(1.3 * Math.max(...times.map(roar.rise)));
    expect(yawn.lid(at)).toBeGreaterThan(0.9);
    expect(yawn.lid(0)).toBe(0);
  });

  it("FR-008: the inside of the mouth is dark red, and seen only while the mouth is open", () => {
    for (const behavior of BEHAVIORS) {
      const lion = body(behavior);
      for (const t of ["rest", 0] as const) expect(lion.insideShows(t), behavior).toBe(false);
      for (const { at, peak } of calls(lion))
        if (peak > 15) expect(lion.insideShows(at), `${behavior} at ${at}`).toBe(true);
    }
    const [red, green, blue] = channels(colorOf("male", "mouth"));
    expect(red).toBeGreaterThan(2 * Math.max(green, blue));
  });

  it("FR-002: only the female is without a mane; all have the tuft on the tail", () => {
    for (const { id: morph } of LION_INFO.morphs) {
      const pose = poseOf(setup({ morph }).frame);
      const shown = (selector: string) => pose.value(selector, "display", "rest") !== "none";
      expect(shown(".rs-li-mn"), morph).toBe(morph !== "female");
      expect(shown(".rs-li-rf"), morph).toBe(morph !== "female");
      expect(shown(".rs-li-c"), morph).toBe(morph === "female");
      expect(shown(".rs-li-t0 .rs-li-dk"), morph).toBe(true);
    }
  });

  it("FR-002: the ears are round, not pointed", () => {
    const ear = body("roar").pose.strokes(".rs-li-q .rs-li-f", "rest").flat();
    const { top, width, height } = boxOf(ear);
    const tip = boxOf(ear.filter(([, y]) => y < top + height / 4));
    expect(tip.width).toBeGreaterThan(width / 2);
  });

  it("FR-009: the colors of the morphs", () => {
    const light = (morph: LionMorph, token: string) => lightness(colorOf(morph, token));
    expect(light("dark-mane", "mane")).toBeLessThan(0.8 * light("male", "mane"));
    expect(light("white", "body")).toBeGreaterThan(light("male", "body"));
    // Leucism, not albinism: nose, eye and mouth keep their pigment
    const [red, green, blue] = channels(colorOf("white", "eye"));
    expect(red).toBeGreaterThan(green);
    expect(green).toBeGreaterThan(2 * blue);
    expect(contrast(colorOf("white", "dark"), colorOf("white", "body"))).toBeGreaterThan(3);
  });

  it("FR-010: the lines that part mane, ruff and face lie inside the shape", () => {
    const { pose } = body("roar");
    const outlines = pose
      .all(".rs-li-mn, .rs-li-rf, .rs-li-d .rs-li-f")
      .flatMap((part) => pose.strokes(part, "rest"));
    const lines = pose.all(".rs-li-ed, .rs-li-lk").filter((line) => pose.opacity(line, "rest") > 0);
    const outside = lines
      .flatMap((line) => pose.strokes(line, "rest").flat())
      .filter((point) => !outlines.some((outline) => isInside(point, outline, 0.3)));
    expect(outside).toEqual([]);
  });

  it("FR-010: in mono the outline is ink, and the lines, the eye and the open mouth are paper", () => {
    const { style } = setup({ variant: "mono" }).frame;
    const tokens = (value: string) =>
      [...style].filter((name) => style.getPropertyValue(name) === `var(--rs-${value})`).sort();
    const paper = ["edge", "eye", "line", "lock", "mouth", "tongue", "tooth"];
    expect(tokens("paper")).toEqual(paper.map((token) => `--rs-${token}`));
    expect(tokens("ink")).toEqual(
      expect.arrayContaining(["--rs-body", "--rs-mane", "--rs-ruff", "--rs-far", "--rs-dark"]),
    );
  });
});
