import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BEARDED_DRAGON_INFO, BeardedDragonSpinner } from "../../src/spinners/BeardedDragon";
import type { BeardedDragonBehavior, BeardedDragonMorph } from "../../src/spinners/BeardedDragon";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/003-bearded-dragon/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof BeardedDragonSpinner>[0] = {}) {
  render(<BeardedDragonSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** A rough measure of the brightness of a color (#rrggbb): the sum of its three components. */
function brightness(hex: string): number {
  return [1, 3, 5].reduce((sum, i) => sum + Number.parseInt(hex.slice(i, i + 2), 16), 0);
}

/** The points (x, y) in a path's d. This species' artwork uses only absolute M, L, C and Z. */
function points(d: string | null | undefined): [number, number][] {
  const values = (d ?? "").match(/-?[\d.]+/g)?.map(Number) ?? [];
  const result: [number, number][] = [];
  for (let i = 0; i + 1 < values.length; i += 2) result.push([values[i] ?? 0, values[i + 1] ?? 0]);
  return result;
}

/** The body of the rule without a behavior class, which determines the rest pose. */
function baseRule(css: string, name: string): string {
  return new RegExp(`\\n\\.${name}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
}

describe("Central bearded dragon", () => {
  it("the species id is bearded-dragon and the spec is 003", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("bearded-dragon");
    expect(BEARDED_DRAGON_INFO.id).toBe("bearded-dragon");
    expect(BEARDED_DRAGON_INFO.spec).toBe("003-bearded-dragon");
  });

  it("follows the conventions shared by all species (FR-009: every behavior has a 4-second cycle)", () => {
    expectSpinnerConventions(setup().css, "bd", BEARDED_DRAGON_INFO);
    expect(BEARDED_DRAGON_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 4]);
  });

  it('the default behavior is "Arm wave" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("arm-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-bd-b-arm-wave")).toBe(true);
    expect(svg?.classList.contains("rs-bd-m-normal")).toBe(true);
  });

  it.each(BEARDED_DRAGON_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: BeardedDragonBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-bd-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "frill" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("arm-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it('FR-002, FR-013: there is one "beard", a part under the throat that moves with the lower jaw (not a collar around the neck)', () => {
      const { frame } = setup();
      const beards = frame.querySelectorAll(".rs-bd-beard");
      expect(beards.length).toBe(1);
      expect(frame.querySelector(".rs-bd-head .rs-bd-jaw .rs-bd-beard")).not.toBeNull();
      // The center it inflates from is under the lower jaw (inside the head). It is not placed on
      // the neck or the torso
      expect(frame.querySelector(".rs-bd-torso .rs-bd-beard")).toBeNull();
    });

    it("FR-017: the tail is about as long as the head and torso together (0.85 times or more), and not too long", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-bd-tail").length).toBe(1);
      const tail = points(frame.querySelector(".rs-bd-tail")?.getAttribute("d"));
      // The base of the tail (the hip) is midway between the start and end points of the path. The
      // tail tip is the leftmost point
      const first = tail[0] ?? [0, 0];
      const last = tail[tail.length - 1] ?? [0, 0];
      const hip: [number, number] = [(first[0] + last[0]) / 2, (first[1] + last[1]) / 2];
      const tip = tail.reduce((a, b) => (b[0] < a[0] ? b : a), first);
      // The snout is the rightmost point of the head parts
      const snout = [...frame.querySelectorAll(".rs-bd-head path.rs-bd-body")]
        .flatMap((path) => points(path.getAttribute("d")))
        .reduce((a, b) => (b[0] > a[0] ? b : a), hip);
      const tailLength = Math.hypot(hip[0] - tip[0], hip[1] - tip[1]);
      const headAndBody = Math.hypot(snout[0] - hip[0], snout[1] - hip[1]);
      // It fits inside the frame (0 to 100)
      expect(tip[0]).toBeGreaterThanOrEqual(0);
      expect(snout[0]).toBeLessThanOrEqual(100);
      expect(tailLength / headAndBody).toBeGreaterThanOrEqual(0.85);
      expect(tailLength / headAndBody).toBeLessThanOrEqual(1.3);
    });

    it("FR-004: there are four limbs, and only one, the near foreleg, turns", () => {
      const { frame, css } = setup();
      // The near foreleg is two lines: the upper arm and the part below the elbow. The other three
      // limbs are one line each
      expect(frame.querySelectorAll(".rs-bd-limb").length).toBe(5);
      expect(frame.querySelectorAll(".rs-bd-arm").length).toBe(1);
      expect(frame.querySelectorAll(".rs-bd-arm .rs-bd-limb").length).toBe(2);
      expect(frame.querySelectorAll(".rs-bd-arm .rs-bd-fore .rs-bd-limb").length).toBe(1);
      // No rule moves the limbs themselves (the other three)
      expect(css).not.toMatch(/\.rs-bd-limb\{[^}]*animation/);
      // Each near-side limb is drawn twice, the wide rim first and the limb on top: both are the
      // same path (the two far-side limbs, drawn first, have no rim)
      const paths = (selector: string) =>
        [...frame.querySelectorAll(selector)].map((path) => path.getAttribute("d"));
      const rims = paths("path.rs-bd-rim");
      expect(rims.length).toBe(3);
      expect(paths("path.rs-bd-limb").slice(2)).toEqual(rims);
    });

    it('FR-012: the rest pose has all four limbs on the ground, the mouth closed, and the "beard" pale and deflated', () => {
      const { css } = setup();
      // The default rules of the moving parts hold only the center of rotation (no rotation, no
      // scaling)
      for (const part of ["rs-bd-arm", "rs-bd-fore", "rs-bd-head", "rs-bd-jaw"]) {
        expect(baseRule(css, part), part).toMatch(/^transform-origin:[\d.]+px [\d.]+px$/);
      }
      expect(baseRule(css, "rs-bd-beard")).toMatch(
        /^fill:var\(--rs-beard\);transform-origin:[\d.]+px [\d.]+px$/,
      );
    });
  });

  describe("Behavior: Arm wave", () => {
    it("FR-003: turns the near foreleg around the shoulder, two full turns per cycle", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bd-b-arm-wave .rs-bd-arm{animation:rs-bd-wave calc(4s / ");
      expect(keyframes(css, "rs-bd-wave")).toBe(
        "0%{transform:rotate(0deg)}32%{transform:rotate(360deg)}64%,100%{transform:rotate(720deg)}",
      );
    });

    it("FR-003: the elbow bends only while the leg is turning, and is straight when the leg is set down on the ground", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bd-b-arm-wave .rs-bd-fore{animation:rs-bd-flex calc(4s / ");
      // Straight at the start and end of each turn (0, 32, 64 %), and most bent midway (16, 48 %)
      expect(keyframes(css, "rs-bd-flex")).toBe(
        "0%,32%,64%,100%{transform:rotate(0deg)}16%,48%{transform:rotate(-40deg)}",
      );
    });

    it("FR-005: after the foreleg is set down, the head slowly lowers just once and comes back", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bd-b-arm-wave .rs-bd-head{animation:rs-bd-bow calc(4s / ");
      const bow = keyframes(css, "rs-bd-bow");
      // The head starts moving at 68 % (after the foreleg is down at 64 %)
      expect(bow).toMatch(/^0%,68%,100%\{transform:rotate\(0deg\)\}/);
      // It lowers only once (a single stop with a non-zero angle)
      expect([...bow.matchAll(/\{transform:rotate\(([\d.-]+)deg\)\}/g)].map((m) => m[1])).toEqual([
        "0",
        "10",
      ]);
    });

    it('FR-006: no fast head bobbing, and the "beard" neither turns black nor inflates', () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-bd-b-arm-wave [^{]*\.rs-bd-beard/);
      expect(css).not.toMatch(/\.rs-bd-b-arm-wave [^{]*\{[^}]*rs-bd-(bob|flare)/);
      expect(keyframes(css, "rs-bd-bow")).not.toContain("--rs-flare");
    });
  });

  describe("Behavior: Head bob", () => {
    it("FR-010: bobs the head up and down quickly (three bobs, twice)", () => {
      const { css } = setup({ behavior: "head-bob" });
      expect(css).toContain(".rs-bd-b-head-bob .rs-bd-head{animation:rs-bd-bob calc(4s / ");
      const bob = keyframes(css, "rs-bd-bob");
      const down = /([\d%,]+)\{transform:rotate\(9deg\)\}/.exec(bob)?.[1]?.split(",") ?? [];
      expect(down).toEqual(["6%", "18%", "30%", "56%", "68%", "80%"]);
      // One bob takes 12 % (0.48 seconds of a 4-second cycle). Faster than the bow in the arm wave
      // (1 second or more to lower and come back)
      expect(bob).toContain("12%,24%,62%,74%{transform:rotate(-5deg)}");
    });

    it('FR-010: while bobbing, the "beard" is inflated and black', () => {
      const { css } = setup({ behavior: "head-bob" });
      expect(css).toContain(".rs-bd-b-head-bob .rs-bd-beard{animation:rs-bd-flare calc(2s / ");
      const stops = [...keyframes(css, "rs-bd-flare").matchAll(/\{([^}]*)\}/g)].map((m) => m[1]);
      expect(stops.length).toBeGreaterThan(0);
      for (const stop of stops) {
        // Black, and larger than the original, at every point in time
        expect(stop).toContain("fill:var(--rs-flare)");
        const [x = 0, y = 0] = (/scale\(([\d.,]+)\)/.exec(stop ?? "")?.[1] ?? "")
          .split(",")
          .map(Number);
        expect(x).toBeGreaterThan(1);
        expect(y).toBeGreaterThan(1);
      }
    });

    it("FR-010: does not turn the foreleg and does not open the mouth", () => {
      const { css } = setup({ behavior: "head-bob" });
      expect(css).not.toMatch(/\.rs-bd-b-head-bob [^{]*\.rs-bd-(arm|fore|jaw)/);
    });
  });

  describe("Behavior: Gaping", () => {
    it("FR-011: opens the mouth, keeps it open for 30 % of the cycle or more, then closes it", () => {
      const { frame, css } = setup({ behavior: "gaping" });
      expect(frame.querySelectorAll(".rs-bd-jaw").length).toBe(1);
      expect(frame.querySelectorAll(".rs-bd-mouth").length).toBeGreaterThan(0);
      expect(css).toContain(".rs-bd-b-gaping .rs-bd-jaw{animation:rs-bd-gape calc(4s / ");
      const gape = keyframes(css, "rs-bd-gape");
      expect(gape).toMatch(/^0%,8%,84%,100%\{transform:rotate\(0deg\)\}/);
      const [from = Number.NaN, to = Number.NaN] = (
        /([\d%,]+)\{transform:rotate\(27deg\)\}/.exec(gape)?.[1] ?? ""
      )
        .split(",")
        .map((v) => Number.parseFloat(v));
      expect(to - from).toBeGreaterThanOrEqual(30);
    });

    it('FR-011: does not inflate or blacken the "beard", does not bob the head, and does not turn the foreleg', () => {
      const { css } = setup({ behavior: "gaping" });
      expect(css).not.toMatch(/\.rs-bd-b-gaping [^{]*\.rs-bd-(beard|head|arm|fore)/);
      expect(keyframes(css, "rs-bd-gape")).not.toContain("--rs-flare");
    });
  });

  describe("Colors and morphs", () => {
    it("FR-007: Normal is a sand-colored body with a darker pattern and a pale throat", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#c9a063");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#8f6a3e");
      expect(frame.style.getPropertyValue("--rs-beard")).toBe("#dfc38c");
    });

    it('FR-008: in mono, the body and "beard" are ink, and the pattern, the rim of the foreleg, the eye and the inside of the mouth are paper', () => {
      const { frame, css } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-beard")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-flare")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("var(--rs-paper)");
      // A thick line in the pattern color (paper in mono) lies under the turning foreleg to set it
      // apart from the torso
      expect(frame.querySelector(".rs-bd-arm .rs-bd-rim")).not.toBeNull();
      expect(css).toMatch(/\.rs-bd-rim\{fill:none;stroke:var\(--rs-spot\)/);
    });

    it.each(BEARDED_DRAGON_INFO.morphs.map((m) => [m.id] as const))(
      'morph %s can be selected (the "beard" is pale by default in every morph)',
      (morph: BeardedDragonMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-bd-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
        expect(brightness(frame.style.getPropertyValue("--rs-beard"))).toBeGreaterThan(
          brightness(frame.style.getPropertyValue("--rs-body")),
        );
      },
    );

    it("each morph has a different body color", () => {
      const colors = BEARDED_DRAGON_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("FR-014: Zero has no pattern on the back (the pattern is painted in the body color; it is not cut out even in mono)", () => {
      const { frame, css } = setup({ morph: "zero" });
      expect(frame.querySelectorAll(".rs-bd-pat").length).toBeGreaterThanOrEqual(4);
      expect(css).toContain(".rs-bd-m-zero .rs-bd-pat{fill:var(--rs-body)}");
      // The other morphs have no rule that removes the pattern
      expect([...css.matchAll(/\.rs-bd-m-([a-z-]+)/g)].map((m) => m[1])).toEqual(["zero"]);
    });

    it("FR-015: Hypo has a lighter body and pattern than Normal", () => {
      const normal = setup().frame;
      const body = normal.style.getPropertyValue("--rs-body");
      const spot = normal.style.getPropertyValue("--rs-spot");
      document.body.innerHTML = "";
      const hypo = setup({ morph: "hypo" }).frame;
      expect(brightness(hypo.style.getPropertyValue("--rs-body"))).toBeGreaterThan(
        brightness(body),
      );
      expect(brightness(hypo.style.getPropertyValue("--rs-spot"))).toBeGreaterThan(
        brightness(spot),
      );
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of BEARDED_DRAGON_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
