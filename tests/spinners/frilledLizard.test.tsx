import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FRILLED_LIZARD_INFO, FrilledLizardSpinner } from "../../src/spinners/FrilledLizard";
import type { FrilledLizardBehavior } from "../../src/spinners/FrilledLizard";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/012-frilled-lizard/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof FrilledLizardSpinner>[0] = {}) {
  render(<FrilledLizardSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The points (x, y) in a path's d. This species' artwork uses only absolute M, L, C, Q and Z. */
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

/** The stops of a keyframes rule: the times in % and the number in the transform at those times. */
function stops(css: string, name: string): { at: number[]; value: number }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{transform:[a-zA-Z]+\(([\d.-]+)/g)].map(
    (m) => ({ at: (m[1] ?? "").split(",").map((v) => Number.parseFloat(v)), value: Number(m[2]) }),
  );
}

/** The times in % at which the keyframes hold the given value. */
function timesAt(css: string, name: string, test: (value: number) => boolean): number[] {
  return stops(css, name)
    .filter((s) => test(s.value))
    .flatMap((s) => s.at)
    .sort((a, b) => a - b);
}

/** The selectors of the rules that play the given keyframes. */
function users(css: string, name: string): string[] {
  return [...css.matchAll(new RegExp(`([^{}]+)\\{animation:${name} `, "g"))].map((m) =>
    (m[1] ?? "").trim(),
  );
}

describe("Frilled lizard", () => {
  it("the species id is frilled-lizard and the spec is 012", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("frilled-lizard");
    expect(FRILLED_LIZARD_INFO.id).toBe("frilled-lizard");
    expect(FRILLED_LIZARD_INFO.spec).toBe("012-frilled-lizard");
  });

  it("follows the conventions shared by all species (FR-014: cycles of 4, 2 and 4 seconds)", () => {
    expectSpinnerConventions(setup().css, "fl", FRILLED_LIZARD_INFO);
    expect(FRILLED_LIZARD_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 2, 4]);
  });

  it('the default behavior is "Frill display" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("frill-display");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-fl-b-frill-display")).toBe(true);
    expect(svg?.classList.contains("rs-fl-m-normal")).toBe(true);
  });

  it.each(FRILLED_LIZARD_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: FrilledLizardBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-fl-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "arm-wave" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("frill-display");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it("FR-002: the tail is longer than the head and body together, and stays inside the frame", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-fl-tail").length).toBe(1);
      const tail = points(frame.querySelector(".rs-fl-tail")?.getAttribute("d"));
      // The base of the tail (the hip) is midway between the start and end points of the path. The
      // tail tip is the leftmost point
      const first = tail[0] ?? [0, 0];
      const last = tail[tail.length - 1] ?? [0, 0];
      const hip: [number, number] = [(first[0] + last[0]) / 2, (first[1] + last[1]) / 2];
      const tip = tail.reduce((a, b) => (b[0] < a[0] ? b : a), first);
      // The snout is the rightmost point of the front of the body
      const snout = [...frame.querySelectorAll(".rs-fl-front path.rs-fl-body")]
        .flatMap((path) => points(path.getAttribute("d")))
        .reduce((a, b) => (b[0] > a[0] ? b : a), hip);
      expect(tip[0]).toBeGreaterThanOrEqual(0);
      expect(snout[0]).toBeLessThanOrEqual(100);
      const tailLength = Math.hypot(hip[0] - tip[0], hip[1] - tip[1]);
      const headAndBody = Math.hypot(snout[0] - hip[0], snout[1] - hip[1]);
      expect(tailLength / headAndBody).toBeGreaterThan(1);
    });

    it("FR-002: there are four slender limbs, two hind legs and two forelimbs", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-fl-limb").length).toBe(4);
      expect(frame.querySelectorAll(".rs-fl-leg .rs-fl-limb").length).toBe(2);
      expect(frame.querySelectorAll(".rs-fl-arms .rs-fl-hang .rs-fl-limb").length).toBe(2);
      // Lines, thinner than the torso is deep
      expect(baseRule(css, "rs-fl-limb")).toMatch(
        /^fill:none;stroke:var\(--rs-body\);stroke-width:3\.2;/,
      );
    });

    it("FR-003: in the rest pose the frill is not erected, the mouth is closed and nothing is turned", () => {
      const { frame, css } = setup();
      // The spread frill is hidden by default; only the frill display brings it out
      expect(frame.querySelectorAll(".rs-fl-frill").length).toBe(1);
      expect(baseRule(css, "rs-fl-frill")).toMatch(
        /^transform-origin:[\d.]+px [\d.]+px;transform:scale\(0\)$/,
      );
      // The default rules of the moving parts hold only the center of rotation
      for (const part of ["rs-fl-jaw", "rs-fl-tail", "rs-fl-leg", "rs-fl-hang"]) {
        expect(baseRule(css, part), part).toMatch(/^transform-origin:[\d.]+px [\d.]+px$/);
      }
      expect(css).toMatch(/\n\.rs-fl-front,\.rs-fl-arms\{transform-origin:[\d.]+px [\d.]+px\}/);
    });

    it("FR-005: the erected frill is at least twice as tall as the head is long, with radiating ridges", () => {
      const { frame } = setup();
      const ruff = points(frame.querySelector(".rs-fl-frill .rs-fl-ruff")?.getAttribute("d"));
      const ys = ruff.map((p) => p[1]);
      const head = points(frame.querySelector(".rs-fl-front > path.rs-fl-rim")?.getAttribute("d"));
      const xs = head.map((p) => p[0]);
      const frillHeight = Math.max(...ys) - Math.min(...ys);
      const headLength = Math.max(...xs) - Math.min(...xs);
      expect(headLength).toBeGreaterThan(10);
      expect(frillHeight / headLength).toBeGreaterThanOrEqual(2);
      // It stays inside the frame
      expect(Math.min(...ys)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...ruff.map((p) => p[0]))).toBeLessThanOrEqual(100);
      // Ten ridges, all starting at the neck
      const ridges = frame.querySelector(".rs-fl-frill .rs-fl-line")?.getAttribute("d") ?? "";
      expect(ridges.match(/M80 57L/g)?.length).toBe(10);
      expect(ridges.match(/M/g)?.length).toBe(10);
    });

    it("FR-011: only the lizard is drawn (every shape is one of its parts)", () => {
      const { svg } = setup();
      const shapes = [...(svg?.querySelectorAll("path,circle,ellipse,rect,line") ?? [])];
      expect(shapes.length).toBeGreaterThan(0);
      for (const shape of shapes) {
        expect(shape.getAttribute("class")).toMatch(/^rs-fl-(body|limb|line|ruff|mouth|eye)\b/);
      }
      expect(svg?.querySelectorAll("rect,line,ellipse").length).toBe(0);
    });
  });

  describe("Behavior: Frill display", () => {
    it("FR-004: the mouth opens once per cycle and stays open for half of the cycle", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-fl-jaw").length).toBe(1);
      expect(frame.querySelector(".rs-fl-jaw .rs-fl-mouth")).not.toBeNull();
      expect(css).toContain(".rs-fl-b-frill-display .rs-fl-jaw{animation:rs-fl-gape calc(4s / ");
      expect(keyframes(css, "rs-fl-gape")).toBe(
        "0%,8%,84%,100%{transform:rotate(0deg)}20%,72%{transform:rotate(38deg)}",
      );
    });

    it("FR-004, FR-009: the frill spreads after the mouth starts to open and is folded before the mouth closes", () => {
      const { css } = setup();
      expect(css).toContain(
        ".rs-fl-b-frill-display .rs-fl-frill{animation:rs-fl-spread calc(4s / ",
      );
      const closed = timesAt(css, "rs-fl-gape", (v) => v === 0);
      const folded = timesAt(css, "rs-fl-spread", (v) => v === 0);
      expect(closed).toEqual([0, 8, 84, 100]);
      expect(folded).toEqual([0, 12, 80, 100]);
      // Whenever the mouth is closed (0–8 % and 84–100 %), the frill is folded
      expect(folded[1]).toBeGreaterThan(closed[1] ?? Number.NaN);
      expect(folded[2]).toBeLessThan(closed[2] ?? Number.NaN);
      // The frill is fully spread only while the mouth is fully open (20–72 %)
      const spread = timesAt(css, "rs-fl-spread", (v) => v >= 1);
      const open = timesAt(css, "rs-fl-gape", (v) => v > 0);
      expect(open).toEqual([20, 72]);
      expect(Math.min(...spread)).toBeGreaterThanOrEqual(20);
      expect(Math.max(...spread)).toBeLessThanOrEqual(72);
    });

    it("FR-006: the tail lashes three times, only while the frill is fully spread", () => {
      const { css } = setup();
      expect(css).toContain(".rs-fl-b-frill-display .rs-fl-tail{animation:rs-fl-lash calc(4s / ");
      const still = timesAt(css, "rs-fl-lash", (v) => v === 0);
      const up = timesAt(css, "rs-fl-lash", (v) => v === 6);
      const spread = timesAt(css, "rs-fl-spread", (v) => v === 1);
      expect(still).toEqual([0, 28, 64, 100]);
      expect(up.length).toBe(3);
      expect(spread).toEqual([28, 70]);
      expect(still[1]).toBeGreaterThanOrEqual(spread[0] ?? Number.NaN);
      expect(still[2]).toBeLessThanOrEqual(spread[1] ?? Number.NaN);
    });

    it("the lizard stays on four legs (no rearing, striding or crouching)", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-fl-b-frill-display [^{]*\.rs-fl-(front|arms|hang|leg)/);
    });
  });

  describe("Behavior: Bipedal run", () => {
    it("FR-007: the front of the body is raised for the whole cycle, with the forelimbs off the ground", () => {
      const { css } = setup({ behavior: "bipedal-run" });
      expect(css).toContain(
        ".rs-fl-b-bipedal-run .rs-fl-front,.rs-fl-b-bipedal-run .rs-fl-arms{animation:rs-fl-rear calc(2s / ",
      );
      const angles = stops(css, "rs-fl-rear").map((s) => s.value);
      expect(angles.length).toBeGreaterThan(0);
      // Counter-clockwise (the head goes up) at every point in time
      for (const angle of angles) expect(angle).toBeLessThanOrEqual(-30);
      // The forelimbs hang from the shoulder instead of reaching for the ground
      expect(css).toContain(".rs-fl-b-bipedal-run .rs-fl-hang{animation:rs-fl-dangle calc(0.5s / ");
      for (const s of stops(css, "rs-fl-dangle")) expect(s.value).toBeGreaterThanOrEqual(30);
    });

    it("FR-007: the two hind legs swing alternately, four strides per cycle", () => {
      const { frame, css } = setup({ behavior: "bipedal-run" });
      expect(frame.querySelectorAll(".rs-fl-leg").length).toBe(2);
      expect(frame.querySelectorAll(".rs-fl-leg.rs-fl-far").length).toBe(1);
      expect(css).toContain(".rs-fl-b-bipedal-run .rs-fl-leg{animation:rs-fl-stride calc(0.5s / ");
      // The far leg is half a stride behind
      expect(css).toContain(
        ".rs-fl-b-bipedal-run .rs-fl-far{animation-delay:calc(-0.25s / var(--rs-speed))}",
      );
      const swing = stops(css, "rs-fl-stride").map((s) => s.value);
      expect(Math.min(...swing)).toBeLessThan(0);
      expect(Math.max(...swing)).toBeGreaterThan(0);
    });

    it("FR-007, FR-010: the frill stays folded and the mouth closed", () => {
      const { css } = setup({ behavior: "bipedal-run" });
      expect(css).not.toMatch(/\.rs-fl-b-bipedal-run [^{]*\.rs-fl-(frill|jaw)/);
      expect(users(css, "rs-fl-lash")).toEqual([".rs-fl-b-frill-display .rs-fl-tail"]);
    });
  });

  describe("Behavior: Freeze", () => {
    it("FR-008: the front of the body sinks, stays still for more than half of the cycle and rises", () => {
      const { css } = setup({ behavior: "freeze" });
      expect(css).toContain(".rs-fl-b-freeze .rs-fl-front{animation:rs-fl-crouch calc(4s / ");
      const crouch = stops(css, "rs-fl-crouch");
      expect(crouch.map((s) => s.value)).toEqual([0, 12]);
      const [from = Number.NaN, to = Number.NaN] = crouch[1]?.at ?? [];
      expect(to - from).toBeGreaterThan(50);
      // It is back up at the seam of the cycle
      expect(crouch[0]?.at).toEqual([0, 100]);
    });

    it("FR-008, FR-010: no frill, no gaping, no tail lash, no stride", () => {
      const { css } = setup({ behavior: "freeze" });
      expect(css).not.toMatch(/\.rs-fl-b-freeze [^{]*\.rs-fl-(frill|jaw|tail|leg|arms|hang)/);
    });
  });

  describe("What must not be drawn", () => {
    it("FR-009, FR-010: only the frill display spreads the frill and opens the mouth", () => {
      const { css } = setup();
      expect(users(css, "rs-fl-spread")).toEqual([".rs-fl-b-frill-display .rs-fl-frill"]);
      expect(users(css, "rs-fl-gape")).toEqual([".rs-fl-b-frill-display .rs-fl-jaw"]);
      // No other rule shows the spread frill
      expect(css.match(/\.rs-fl-frill\{/g)?.length).toBe(2);
    });
  });

  describe("Colors and morph", () => {
    it("FR-012: a grey-brown body, an orange-red frill with darker ridges, a yellow mouth, a dark eye", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#8c7a64");
      expect(frame.style.getPropertyValue("--rs-frill")).toBe("#dd6a35");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#4a3626");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("#f1c93f");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#21170f");
      // The separating edge is not visible in color
      expect(frame.style.getPropertyValue("--rs-rim")).toBe("transparent");
    });

    it("FR-013: in mono the body and the frill are ink; the ridges, the mouth, the eye and the edges are paper", () => {
      const { frame, css } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-frill")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-rim")).toBe("var(--rs-paper)");
      // An edge separates the spread frill from the body, and the head and the jaw from the frill
      expect(css).toMatch(/\.rs-fl-rim\{stroke:var\(--rs-rim\)/);
      expect(frame.querySelector(".rs-fl-frill .rs-fl-ruff.rs-fl-rim")).not.toBeNull();
      expect(frame.querySelector(".rs-fl-jaw .rs-fl-body.rs-fl-rim")).not.toBeNull();
      expect(frame.querySelector(".rs-fl-front > .rs-fl-body.rs-fl-rim")).not.toBeNull();
    });

    it("FR-015: there is one morph, the wild type", () => {
      expect(FRILLED_LIZARD_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      const { frame, svg, css } = setup({ morph: "normal" });
      expect(frame.getAttribute("data-morph")).toBe("normal");
      expect(svg?.classList.contains("rs-fl-m-normal")).toBe(true);
      // No morph changes the pattern
      expect(css).not.toContain(".rs-fl-m-");
    });

    it("the color prop replaces the body color", () => {
      const { frame } = setup({ color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
