import { describe, expect, it } from "vitest";
import {
  BOTTLENOSE_DOLPHIN_INFO,
  BottlenoseDolphinSpinner,
} from "../../src/mammals/bottlenose-dolphin";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  distance,
  expectPlanted,
  expectSeamless,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/058-bottlenose-dolphin/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(BottlenoseDolphinSpinner);

const SECONDS = { leap: 3.2, swim: 3.2, "spy-hop": 4 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];

/** Points of the artwork, in the coordinates they are drawn in. */
const BEAK: Point = [29.7, 1.7];
const FLUKE: Point = [-52.6, 0.8];
const NEAR_FLUKE = ".rs-dl-body.rs-dl-fluke";

function dolphin(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const surface = pose.box(".rs-dl-top", "rest");
  return {
    pose,
    times: moments(SECONDS[behavior], 0.04),
    beak: (t: Time) => pose.point(".rs-dl-head", BEAK, t),
    fluke: (t: Time) => pose.point(NEAR_FLUKE, FLUKE, t),
    body: (t: Time) => pose.box(".rs-dl-r", t),
    /** The direction the chest points in; negative is up. */
    pitch: (t: Time) => turnOf(pose.matrix(".rs-dl-r", t)),
    /** How far the tail is bent against the chest; negative is an arched back. */
    bend: (t: Time) => turnOf(pose.matrix(NEAR_FLUKE, t, ".rs-dl-r")),
    /** How far the lines of the water have moved, to the right. */
    water: (t: number) =>
      -Number.parseFloat(
        pose.value(behavior === "swim" ? ".rs-dl-deep" : ".rs-dl-rip", "stroke-dashoffset", t) ??
          "",
      ),
    surface: (surface.top + surface.bottom) / 2,
  };
}
const height = (p: Point) => p[1];
const color = (frame: HTMLElement, token: string) => frame.style.getPropertyValue(`--rs-${token}`);

describe("Bottlenose dolphin", () => {
  describeSpinnerContract(BottlenoseDolphinSpinner, BOTTLENOSE_DOLPHIN_INFO, {
    spec: "058-bottlenose-dolphin",
    scientificName: "Tursiops truncatus",
    behaviors: SECONDS,
    morphs: ["normal", "albino"],
    primary: "body",
    secondary: "belly",
  });

  it("FR-001: it faces right, and the water with its surface passes to the left while it travels", () => {
    for (const behavior of ["leap", "swim"] as const) {
      const { pose, times, beak, fluke, water } = dolphin(behavior);
      times.slice(1).forEach((t, i) => {
        expect(water(t)).toBeLessThan(water(times[i] as number));
        expect(beak(t)[0]).toBeGreaterThan(fluke(t)[0] + 40);
      });
      const surface = (t: number) => pose.matrix(".rs-dl-top", t);
      const wave = surface(0)[4] - surface(0.4 - 1e-6)[4];
      expectPlanted((t) => [surface(t)[4], 0], water, { from: 0, to: 3, slack: 0.1, repeat: wave });
      // The surface starts again where its waves lie on each other
      const [before, after] = [0.4 - 1e-6, 0].map((t) => pose.strokes(".rs-dl-top", t).flat());
      for (const p of (before ?? []).filter(([x]) => x > 3 && x < 97))
        expect(Math.min(...(after ?? []).map((q) => distance(p, q)))).toBeLessThan(0.1);
    }
  });

  it("FR-002: one dorsal fin, two flippers and two flukes; the fin leans back from the middle of the back", () => {
    const { pose } = dolphin("swim");
    const fins = [".rs-dl-dorsal", ".rs-dl-pn .rs-dl-fin", ".rs-dl-pf path", ".rs-dl-j7 path"];
    expect(fins.map((part) => pose.all(part).length)).toEqual([1, 1, 1, 2]);

    // The flukes lie flat: both sweep back from the end of the tail, with a small angle between them
    const root = pose.point(".rs-dl-j7", [-43, 0], "rest");
    const [far, near] = pose.all(".rs-dl-j7 path").map((lobe) => {
      const outline = pose.strokes(lobe, "rest").flat();
      const tip = outline.reduce((a, b) => (b[0] < a[0] ? b : a));
      expect(tip[0]).toBeLessThan(pose.point(NEAR_FLUKE, FLUKE, "rest")[0] - 1);
      return (Math.atan2(tip[1] - root[1], root[0] - tip[0]) * 180) / Math.PI;
    }) as [number, number];
    expect(near - far).toBeGreaterThan(15);
    expect(near - far).toBeLessThan(40);
    const { frame } = setup();
    expect(lightness(color(frame, "far"))).toBeLessThan(lightness(color(frame, "body")) - 60);

    const fin = pose.strokes(".rs-dl-dorsal", "rest").flat();
    const tip = fin.reduce((a, b) => (b[1] < a[1] ? b : a));
    const base = fin.filter(([, y]) => y > tip[1] + 11).map(([x]) => x);
    const body = pose.box(".rs-dl-r", "rest");
    const middle = (Math.min(...base) + Math.max(...base)) / 2;
    expect(tip[0]).toBeLessThan(middle - 3);
    expect((middle - body.left) / body.width).toBeCloseTo(0.5, 1);
  });

  it("FR-003: the beak is short, and the eye is just behind the corner of the mouth", () => {
    const { pose } = dolphin("swim");
    const mouth = pose.box(".rs-dl-mouth", "rest");
    const eye = pose.box(".rs-dl-eye", "rest");
    const body = pose.box(".rs-dl-r", "rest");
    // The beak is what of the head lies in front of the forehead, the part higher than the top of the beak
    const head = pose.strokes(".rs-dl-head", "rest").flat();
    const front = Math.max(...head.map(([x]) => x));
    const top = Math.min(...head.filter(([x]) => x > front - 3).map(height));
    const forehead = Math.max(...head.filter(([, y]) => y < top - 1.5).map(([x]) => x));
    expect((front - forehead) / body.width).toBeGreaterThan(0.06);
    expect((front - forehead) / body.width).toBeLessThan(0.15);
    expect(eye.right).toBeLessThan(mouth.left + 1);
    expect(mouth.left - eye.right).toBeLessThan(3);
  });

  it("FR-004: at every joint the outline of a piece goes on where the one before it ends", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = dolphin(behavior);
      const chain = (part: string) =>
        pose.all(`.rs-dl-size .rs-dl-${part}`).filter((e) => !e.closest(".rs-dl-n"));
      const [grey, belly] = [chain("body"), chain("belly")];
      expect([grey.length, belly.length]).toEqual([8, 6]);
      for (const t of moments(SECONDS[behavior], 0.1)) {
        for (const pieces of [grey, belly]) {
          const outlines = pieces.map((piece) => pose.strokes(piece, t).flat());
          outlines.slice(1).forEach((own, i) => {
            // A path starts at the front end of its upper edge; the lower edge of the grey ends on the front too
            for (const corner of pieces === grey ? [own[0], own.at(-3)] : [own[0]]) {
              const gap = outlines[i]?.map((p) => distance(p, corner as Point)) ?? [];
              expect(Math.min(...gap), `${behavior} at ${t}, joint ${i + 1}`).toBeLessThan(1);
            }
          });
        }
        const [fin, back] = [".rs-dl-dorsal", grey[2] as Element].map((e) => pose.matrix(e, t));
        expect(fin, "the dorsal fin keeps its place on the back").toEqual(back);
      }
    }
  });

  it("FR-005: the leap clears the water once per cycle: beak first out, beak first in", () => {
    const { times, beak, fluke, body, surface, pitch } = dolphin("leap");
    const clear = runs(
      [...times, ...times.map((t) => t + SECONDS.leap)],
      (t) => body(t).bottom < surface,
    );
    // The cycle starts in the air, so the two cycles show one whole flight between two halves
    expect(clear.map(({ is }) => is)).toEqual([true, false, true, false, true]);

    const crossing = (point: (t: Time) => Point) => {
      const wet = runs(times, (t) => height(point(t)) > surface);
      expect(wet.map(({ is }) => is)).toEqual([false, true, false]);
      return { enters: wet[1]?.from as number, leaves: wet[2]?.from as number };
    };
    const [head, tail] = [crossing(beak), crossing(fluke)];
    expect(head.enters).toBeLessThan(tail.enters - 0.2);
    expect(head.leaves).toBeLessThan(tail.leaves - 0.2);
    expect(pitch(head.enters)).toBeGreaterThan(25);
    expect(pitch(head.leaves)).toBeLessThan(-20);
  });

  it("FR-005: the back is arched in the air, and the way back is swum under the surface", () => {
    const { times, bend, body, beak, surface } = dolphin("leap");
    expect(bend(0)).toBeLessThan(-45);
    const under = times.filter((t) => height(beak(t)) > surface + 8 && t > 1.2);
    expect(under.length).toBeGreaterThan(10);
    for (const t of under) expect(body(t).width, `length at ${t}`).toBeGreaterThan(55);
  });

  it("FR-006: a splash starts where the beak meets the surface, both ways, and stays in the water that passes", () => {
    const { pose, times, beak, surface, water } = dolphin("leap");
    const [entry, exit] = pose.all(".rs-dl-sp") as [Element, Element];
    const size = (e: Element, t: number) => pose.matrix(e, t)[0];
    const [, wet, dry] = runs(times, (t) => height(beak(t)) > surface);
    for (const [splash, from] of [
      [entry, wet?.from],
      [exit, dry?.from],
    ] as [Element, number][]) {
      const [x, y] = pose.point(splash, [0, 0], from);
      expect(Math.abs(x - beak(from)[0])).toBeLessThan(10);
      expect(y).toBeCloseTo(surface, 0);
      expect(size(splash, from)).toBeLessThan(0.6);
      expect(size(splash, from + 0.3)).toBeGreaterThan(0.9);
      const place = (t: number) => pose.point(splash, [0, 0], t);
      expectPlanted(place, water, { from, to: from + 0.7, slack: 0.2 });
      expect(size(splash, from + 1)).toBe(0);
    }
  });

  it("FR-007: swimming is an up and down beat, twice per cycle, that grows and comes later toward the tail", () => {
    const { pose, times, fluke, beak } = dolphin("swim");
    const travel = (p: (t: Time) => Point) => {
      const y = times.map((t) => height(p(t)));
      return Math.max(...y) - Math.min(...y);
    };
    expect(travel(fluke)).toBeGreaterThan(3 * travel(beak));
    expect(travel(fluke)).toBeGreaterThan(12);
    for (const t of times) expect(height(fluke(t + 1.6))).toBeCloseTo(height(fluke(t)));
    const delays = [1, 2, 3, 4, 5, 6, 7].map(
      (i) => pose.motion(pose.all(`.rs-dl-j${i}`)[0] as Element)?.delay ?? 0,
    );
    const lags = delays.map((d) => (d + 1.6) % 1.6);
    for (const [i, lag] of lags.slice(1).entries()) expect(lag).toBeGreaterThan(lags[i] as number);
    expect(pose.opacity(pose.all(".rs-dl-sp")[0] as Element, 0)).toBe(0);
  });

  it("FR-008: in the spy-hop the head rises upright to the flippers, stays, and goes back in", () => {
    const { pose, times, pitch, body, surface } = dolphin("spy-hop");
    const eye = runs(times, (t) => (pose.box(".rs-dl-eye", t).bottom < surface ? "out" : "in"));
    expect(eye.map(({ is }) => is)).toEqual(["in", "out", "in"]);
    const up = eye[1] as { from: number; to: number };
    expect(up.to - up.from).toBeGreaterThan(1.5);
    const middle = (up.from + up.to) / 2;
    expect(Math.abs(pitch(middle) + 90)).toBeLessThan(10);
    const bottom = pose.box(pose.all(".rs-dl-sea")[0] as Element, "rest").bottom;
    for (const t of times) {
      for (const fin of [".rs-dl-dorsal", ".rs-dl-pn .rs-dl-fin", ".rs-dl-pf .rs-dl-far"])
        expect(pose.box(fin, t).y, `${fin} at ${t}`).toBeGreaterThan(surface + 1);
      expect(bottom - body(t).bottom, `water under the tail at ${t}`).toBeGreaterThan(2.5);
    }
  });

  it("FR-009: white below and grey above; the albino is pale all over with a reddish eye", () => {
    const { frame } = setup();
    const albino = setup({ morph: "albino" }).frame;
    expect(contrast(color(frame, "belly"), color(frame, "body"))).toBeGreaterThan(2);
    expect(lightness(color(frame, "belly"))).toBeGreaterThan(lightness(color(frame, "body")));
    for (const token of ["body", "belly", "fin", "far"])
      expect(lightness(color(albino, token)), token).toBeGreaterThan(
        lightness(color(frame, "body")),
      );
    const [red, green, blue] = channels(color(albino, "eye"));
    expect(red).toBeGreaterThan(1.5 * Math.max(green, blue));
  });

  it("User Story 2: under water the body still stands out from the sea", () => {
    const { frame } = setup();
    const veil = Number(poseOf(frame).value(".rs-dl-veil", "opacity", 0));
    const [body, water] = [channels(color(frame, "body")), channels(color(frame, "water"))];
    const seen = body.map((c, i) => Math.round(c * (1 - veil) + (water[i] as number) * veil));
    const hex = `#${seen.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
    expect(contrast(hex, color(frame, "water"))).toBeGreaterThan(1.8);
  });

  it("FR-010: mono has the line of the surface, but neither a slab of water nor lumps of splash", () => {
    const pose = poseOf(setup({ variant: "mono" }).frame);
    for (const part of ["body", "belly", "fin", "far"])
      for (const element of pose.all(`.rs-dl-${part}`))
        expect(pose.value(element, "fill", 0), part).toBe(pose.value(".rs-dl-dorsal", "fill", 0));
    for (const part of [".rs-dl-sea", ".rs-dl-crown", ".rs-dl-dr"])
      for (const element of pose.all(part)) expect(pose.opacity(element, 0), part).toBe(0);
    for (const arc of pose.all(".rs-dl-arc")) expect(pose.opacity(arc, 0)).toBe(1);
    expect(pose.opacity(".rs-dl-top", 0)).toBe(1);
  });

  it("SC-002: the dolphin stays in the frame and nothing jumps at the seam", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, times, body } = dolphin(behavior);
      for (const t of times) {
        const { left, right, top, bottom } = body(t);
        expect(Math.min(left, top), `${behavior} at ${t}`).toBeGreaterThan(1);
        expect(Math.max(right, bottom), `${behavior} at ${t}`).toBeLessThan(99);
      }
      // FR-001 looks at the seam of the surface
      expectSeamless(pose, ".rs-dl-top");
    }
  });

  it("Edge cases: at rest it leaps above the water, swims level, or looks out of the water", () => {
    const leap = dolphin("leap");
    expect(leap.body("rest").bottom).toBeLessThan(leap.surface);
    expect(leap.bend("rest")).toBeLessThan(-45);
    expect(Math.abs(dolphin("swim").pitch("rest"))).toBeLessThan(5);
    const spy = dolphin("spy-hop");
    expect(height(spy.beak("rest"))).toBeLessThan(spy.surface - 15);
  });
});
