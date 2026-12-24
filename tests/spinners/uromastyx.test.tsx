import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { UROMASTYX_INFO, UromastyxSpinner } from "../../src/spinners/Uromastyx";
import type { UromastyxBehavior, UromastyxMorph } from "../../src/spinners/Uromastyx";
import {
  expectSpinnerConventions,
  expectStrictlyDecreasing,
  keyframes,
  speciesCss,
} from "./helpers";

// The requirements in specs/023-uromastyx/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof UromastyxSpinner>[0] = {}) {
  render(<UromastyxSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** Relative brightness of a `#rrggbb` color (0–255). */
function brightness(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

describe("Spiny-tailed lizard", () => {
  it("the species id is uromastyx, the species is Uromastyx geyri and the spec is 023", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("uromastyx");
    expect(UROMASTYX_INFO.id).toBe("uromastyx");
    expect(UROMASTYX_INFO.scientificName).toBe("Uromastyx geyri");
    expect(UROMASTYX_INFO.spec).toBe("023-uromastyx");
  });

  it("follows the conventions shared by all species (cycles of 4 and 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "um", UROMASTYX_INFO);
    expect(UROMASTYX_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 6]);
  });

  it('the default behavior is "Tail lash" and the default morph is "Red"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tail-lash");
    expect(frame.getAttribute("data-morph")).toBe("red");
    expect(svg?.classList.contains("rs-um-b-tail-lash")).toBe(true);
    expect(svg?.classList.contains("rs-um-m-red")).toBe(true);
  });

  it.each(UROMASTYX_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: UromastyxBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-um-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "burrow" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("tail-lash");
    expect(frame.getAttribute("data-morph")).toBe("red");
  });

  describe("Shape", () => {
    it("FR-002: the tail is ten whorls (within the real range of 10 to 30), each a six-cornered shape with a spine on both sides, plus a tip", () => {
      const { frame } = setup();
      const shapes = [...frame.querySelectorAll(".rs-um-seg path.rs-um-body")].flatMap((path) =>
        (path.getAttribute("d") ?? "").split("Z").filter(Boolean),
      );
      const corners = shapes.map((shape) => shape.split("L").length);
      const whorls = corners.filter((n) => n === 6).length;
      expect(whorls).toBe(10);
      expect(whorls).toBeGreaterThanOrEqual(10);
      expect(whorls).toBeLessThanOrEqual(30);
      // The only other shape is the pointed tip
      expect(corners.filter((n) => n !== 6)).toEqual([3]);
      // A whorl: its spines (3rd and 6th corners) stick out beyond its top edge on both sides
      for (const shape of shapes.filter((s) => s.split("L").length === 6)) {
        const xs = shape
          .replace("M", "")
          .split("L")
          .map((point) => Number(point.split(" ")[0]));
        expect(xs[2]).toBeGreaterThan(xs[1] ?? Number.NaN);
        expect(xs[5]).toBeLessThan(xs[0] ?? Number.NaN);
      }
    });

    it("FR-002: the seams between the whorls are thin lines in their own token", () => {
      const { frame, css } = setup();
      const seams = [...frame.querySelectorAll(".rs-um-ring")].flatMap((path) =>
        (path.getAttribute("d") ?? "").split("M").filter(Boolean),
      );
      expect(seams.length).toBe(9);
      expect(css).toMatch(/\.rs-um-ring\{fill:none;stroke:var\(--rs-ring\);stroke-width:\.6/);
    });

    it("FR-003: one eye on each side of the head", () => {
      const eyes = [...setup().frame.querySelectorAll(".rs-um-eye")];
      expect(eyes.length).toBe(2);
      const [left = Number.NaN, right = Number.NaN] = eyes.map((eye) =>
        Number(eye.getAttribute("cx")),
      );
      expect(left).toBeLessThan(50);
      expect(left + right).toBeCloseTo(100);
    });

    it("FR-004: the limbs are stout lines and the toes are thin lines whose tips do not widen", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-um-limb").length).toBe(4);
      const toes = frame.querySelectorAll(".rs-um-toe");
      expect(toes.length).toBe(4);
      toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
      expect(css).toMatch(/\.rs-um-limb\{fill:none;[^}]*stroke-width:6\.2/);
      expect(css).toMatch(/\.rs-um-toe\{fill:none;[^}]*stroke-width:1\.7/);
    });

    it("FR-011: draws nothing but the lizard (no scenery, crest, beard, mouth or tongue; spines only on the tail)", () => {
      const { svg } = setup();
      const allowed = new Set([
        "rs-um-limb",
        "rs-um-toe",
        "rs-um-seg",
        "rs-um-s1",
        "rs-um-s2",
        "rs-um-s3",
        "rs-um-s4",
        "rs-um-body",
        "rs-um-ring",
        "rs-um-torso",
        "rs-um-spot",
        "rs-um-eye",
      ]);
      const used = [...(svg?.querySelectorAll("g, path, circle, ellipse, rect, polygon") ?? [])]
        .filter((el) => el.closest("svg") === svg)
        .flatMap((el) => [...el.classList]);
      expect(used.length).toBeGreaterThan(0);
      for (const name of used) expect(allowed.has(name), name).toBe(true);
      // The pointed shapes (whorls) exist only inside the tail segments; the torso and the head
      // are smooth curves
      const smooth = [...(svg?.querySelectorAll("path.rs-um-body") ?? [])].filter(
        (path) => !path.closest(".rs-um-seg"),
      );
      expect(smooth.length).toBe(2);
      for (const path of smooth) expect(path.getAttribute("d")).not.toContain("L");
    });
  });

  describe("Behavior: Tail lash", () => {
    it("FR-005: the tail is nested segments that swing with a growing delay from base to tip (a whip)", () => {
      const { frame, css } = setup();
      const segments = frame.querySelectorAll(".rs-um-seg");
      expect(segments.length).toBe(4);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      // Delay: the farther toward the tip, the later the phase (the negative delay is smaller in
      // absolute value)
      const delays = [
        ...css.matchAll(/\.rs-um-b-tail-lash \.rs-um-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(segments.length - 1);
      expectStrictlyDecreasing(delays);
      expect(css).toContain(".rs-um-b-tail-lash .rs-um-seg{animation:rs-um-lash calc(4s ");
    });

    it("FR-005: two bursts of lashes to both sides per cycle, with the tail straight in between", () => {
      const lash = keyframes(setup().css, "rs-um-lash");
      expect(lash).toMatch(/^0%,38%,50%,88%,100%\{transform:rotate\(0deg\)\}/);
      const oneSide = /([\d%,]+)\{transform:rotate\(var\(--rs-um-a\)\)\}/.exec(lash)?.[1];
      const otherSide = /([\d%,]+)\{transform:rotate\(calc\(var\(--rs-um-a\) \* -1\)\)\}/.exec(
        lash,
      )?.[1];
      expect(oneSide?.split(",")).toEqual(["6%", "22%", "64%", "80%"]);
      expect(otherSide?.split(",")).toEqual(["14%", "30%", "56%", "72%"]);
    });

    it("the swing angles add up to no more than 50 degrees (checked in the plan to keep the tail inside the frame)", () => {
      const angles = [...setup().css.matchAll(/--rs-um-a:([\d.]+)deg/g)].map((m) => Number(m[1]));
      expect(angles.length).toBe(4);
      expect(angles.reduce((sum, a) => sum + a, 0)).toBeLessThanOrEqual(50);
    });

    it("FR-006: the body color does not change and the spots do not fade", () => {
      expect(setup().css).not.toMatch(
        /\.rs-um-b-tail-lash [^{]*\.rs-um-(body|limb|toe|spot|ring)[,{]/,
      );
    });
  });

  describe("Behavior: Basking", () => {
    it("FR-007: the body goes from the dull shade to the body color, stays bright, and returns to dull at the end", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).toContain(".rs-um-b-bask .rs-um-body{animation:rs-um-warm calc(6s ");
      expect(css).toContain(
        ".rs-um-b-bask .rs-um-limb,.rs-um-b-bask .rs-um-toe{animation:rs-um-warm-line calc(6s ",
      );
      expect(keyframes(css, "rs-um-warm")).toBe(
        "0%,100%{fill:var(--rs-cool)}45%,82%{fill:var(--rs-body)}",
      );
      expect(keyframes(css, "rs-um-warm-line")).toBe(
        "0%,100%{stroke:var(--rs-cool)}45%,82%{stroke:var(--rs-body)}",
      );
    });

    it("FR-008: the spots and the tail seams are faint while it is dull and fully visible while it is bright", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).toContain(
        ".rs-um-b-bask .rs-um-spot,.rs-um-b-bask .rs-um-ring{animation:rs-um-vivid calc(6s ",
      );
      expect(keyframes(css, "rs-um-vivid")).toBe("0%,100%{opacity:.15}45%,82%{opacity:1}");
      // When motion is stopped (no animation), the spots are fully visible and the body is bright
      expect(css).not.toMatch(/\n\.rs-um-(spot|ring)\{[^}]*opacity/);
      expect(css).toMatch(/\n\.rs-um-body\{fill:var\(--rs-body\)\}/);
    });

    it("FR-009: the tail does not move", () => {
      expect(setup({ behavior: "bask" }).css).not.toMatch(/\.rs-um-b-bask [^{]*\.rs-um-s(eg|\d)/);
    });
  });

  it("FR-010: the torso breathes in every behavior", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-um-torso").length).toBe(1);
    // A rule that does not depend on the behavior (it has no behavior class)
    expect(css).toMatch(
      /\n\.rs-um-torso\{[^}]*animation:rs-um-breathe calc\(2s \/ var\(--rs-speed\)\)/,
    );
  });

  describe("Colors and morphs", () => {
    it("FR-012: Red is a red-orange body with lighter spots and darker tail seams", () => {
      const { frame } = setup();
      const body = frame.style.getPropertyValue("--rs-body");
      const spot = frame.style.getPropertyValue("--rs-spot");
      const ring = frame.style.getPropertyValue("--rs-ring");
      expect(body).toBe("#e0652b");
      expect(spot).toBe("#f8cf7a");
      expect(brightness(spot)).toBeGreaterThan(brightness(body));
      expect(brightness(ring)).toBeLessThan(brightness(body));
    });

    it("FR-013: in mono, the body is ink, and the spots, tail seams and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-cool")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-ring")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(UROMASTYX_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected, and its dull shade for basking is darker than its body color",
      (morph: UromastyxMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-um-m-${morph}`)).toBe(true);
        const body = frame.style.getPropertyValue("--rs-body");
        const cool = frame.style.getPropertyValue("--rs-cool");
        expect(body).toMatch(/^#[0-9a-f]{6}$/);
        expect(cool).toMatch(/^#[0-9a-f]{6}$/);
        expect(brightness(cool)).toBeLessThan(brightness(body));
      },
    );

    it("FR-015: each morph has a different body color and a different dull shade, and no morph changes the shape", () => {
      const seen = UROMASTYX_INFO.morphs.map((m) => {
        const { frame, css } = setup({ morph: m.id });
        const result = {
          body: frame.style.getPropertyValue("--rs-body"),
          cool: frame.style.getPropertyValue("--rs-cool"),
          css,
        };
        document.body.innerHTML = "";
        return result;
      });
      expect(new Set(seen.map((s) => s.body)).size).toBe(seen.length);
      expect(new Set(seen.map((s) => s.cool)).size).toBe(seen.length);
      // No morph class in the CSS: a morph is a palette difference only
      expect(seen[0]?.css).not.toMatch(/\.rs-um-m-/);
    });

    it("FR-014: Yellow is a bright yellow body with lighter spots", () => {
      const { frame } = setup({ morph: "yellow" });
      const body = frame.style.getPropertyValue("--rs-body");
      expect(body).toBe("#e8b923");
      expect(brightness(frame.style.getPropertyValue("--rs-spot"))).toBeGreaterThan(
        brightness(body),
      );
    });

    it("FR-014: Tan is a pale tan body with darker freckles instead of lighter spots", () => {
      const { frame } = setup({ morph: "tan" });
      const body = frame.style.getPropertyValue("--rs-body");
      expect(body).toBe("#cfab80");
      expect(brightness(frame.style.getPropertyValue("--rs-spot"))).toBeLessThan(brightness(body));
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of UROMASTYX_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
