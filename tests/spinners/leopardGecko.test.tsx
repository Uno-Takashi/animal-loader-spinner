import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LEOPARD_GECKO_INFO, LeopardGeckoSpinner } from "../../src/spinners/LeopardGecko";
import type { LeopardGeckoBehavior, LeopardGeckoMorph } from "../../src/spinners/LeopardGecko";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/002-leopard-gecko/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof LeopardGeckoSpinner>[0] = {}) {
  render(<LeopardGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

describe("Leopard gecko", () => {
  it("the species id is leopard-gecko and the spec is 002", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("leopard-gecko");
    expect(LEOPARD_GECKO_INFO.id).toBe("leopard-gecko");
    expect(LEOPARD_GECKO_INFO.spec).toBe("002-leopard-gecko");
  });

  it("follows the conventions shared by all species (every behavior has a 4-second cycle)", () => {
    expectSpinnerConventions(setup().css, "lg", LEOPARD_GECKO_INFO);
    expect(LEOPARD_GECKO_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4]);
  });

  it('the default behavior is "Tail wave" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tail-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-lg-b-tail-wave")).toBe(true);
    expect(svg?.classList.contains("rs-lg-m-normal")).toBe(true);
  });

  it.each(LEOPARD_GECKO_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: LeopardGeckoBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-lg-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("tail-wave");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Tail wave", () => {
    it("FR-005: the tail is nested segments that sway with a growing delay from base to tip (the wave travels toward the tip)", () => {
      const { frame, css } = setup();
      const segments = frame.querySelectorAll(".rs-lg-seg");
      expect(segments.length).toBeGreaterThanOrEqual(4);
      // Nested: every segment is inside the previous one
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      // Delay: the farther toward the tip, the later the phase (the negative delay is smaller in
      // absolute value)
      const delays = [
        ...css.matchAll(/\.rs-lg-b-tail-wave \.rs-lg-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(segments.length - 1);
      expect([...delays].sort((a, b) => b - a)).toEqual(delays);
      expect(css).toContain(".rs-lg-b-tail-wave .rs-lg-seg{animation:rs-lg-wag ");
    });

    it("FR-007: the tail tip quivers only for a short time near the end of the cycle", () => {
      const { frame, css } = setup();
      expect(frame.querySelector(".rs-lg-rattle")).not.toBeNull();
      expect(css).toContain(".rs-lg-b-tail-wave .rs-lg-rattle{animation:rs-lg-rattle ");
      expect(keyframes(css, "rs-lg-rattle")).toMatch(
        /^0%,78%,94%,100%\{transform:rotate\(0deg\)\}/,
      );
    });

    it("does not stick out the tongue", () => {
      expect(setup().css).not.toMatch(/\.rs-lg-b-tail-wave [^{]*\.rs-lg-tongue/);
    });
  });

  describe("Behavior: Tongue flick", () => {
    it("FR-012: flicks the tongue out and back twice per cycle, and never leaves it out", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      expect(frame.querySelectorAll(".rs-lg-tongue").length).toBe(1);
      expect(css).toContain(".rs-lg-b-tongue-flick .rs-lg-tongue{animation:rs-lg-flick ");
      const flick = keyframes(css, "rs-lg-flick");
      // The time retracted (scaleY(0)) is longer than the time extended
      const hidden = /^([\d%,]+)\{transform:scaleY\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "18%", "30%", "58%", "70%", "100%"]);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-lg-tongue\{[^}]*transform:scaleY\(0\)\}/);
    });

    it("does not wave the tail but sways it gently (the tail tip does not quiver either)", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(".rs-lg-b-tongue-flick .rs-lg-seg{animation:rs-lg-sway ");
      expect(css).not.toMatch(/\.rs-lg-b-tongue-flick [^{]*\.rs-lg-rattle/);
    });
  });

  it("FR-006: both eyes have eyelids, which close just once per cycle in every behavior", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-lg-lid").length).toBe(2);
    // A rule that does not depend on the behavior (it has no behavior class)
    expect(css).toMatch(
      /\n\.rs-lg-lid\{[^}]*animation:rs-lg-blink calc\(4s \/ var\(--rs-speed\)\)/,
    );
    // Closed (scaleX(1)) for only a tiny part of the cycle
    const closed = /([\d%,]+)\{transform:scaleX\(1\)/.exec(keyframes(css, "rs-lg-blink"))?.[1];
    const [from = Number.NaN, to = Number.NaN] = (closed ?? "")
      .split(",")
      .map((v) => Number.parseFloat(v));
    expect(to - from).toBeGreaterThan(0);
    expect(to - from).toBeLessThanOrEqual(5);
    // When motion is stopped (no animation), the eyes are open
    expect(css).toMatch(/\.rs-lg-lid\{transform:scaleX\(0\)/);
  });

  it("FR-004: the toes are thin lines whose tips do not widen (no adhesive toe pads (lamellae))", () => {
    const { frame, css } = setup();
    const toes = frame.querySelectorAll(".rs-lg-toe");
    expect(toes.length).toBe(4);
    // Only thin lines with no fill. No circles or ellipses (sucker-like shapes) at the toe tips
    expect(css).toMatch(/\.rs-lg-toe\{fill:none;[^}]*stroke-width:1\.5/);
    toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
  });

  describe("Colors and morphs", () => {
    it("FR-009: Normal is a yellow body with dark spots", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#f0be3c");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#3a2a1c");
    });

    it("FR-010: in mono, the body and tail are ink, and the spots and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tail")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(LEOPARD_GECKO_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: LeopardGeckoMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-lg-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const colors = LEOPARD_GECKO_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("FR-014: Blizzard has no pattern (the spots and tail bands are the body color; the spots are not cut out even in mono)", () => {
      const color = setup({ morph: "blizzard" }).frame;
      expect(color.style.getPropertyValue("--rs-spot")).toBe(
        color.style.getPropertyValue("--rs-body"),
      );
      expect(color.style.getPropertyValue("--rs-tail")).toBe(
        color.style.getPropertyValue("--rs-body"),
      );
      document.body.innerHTML = "";
      const mono = setup({ morph: "blizzard", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-spot")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-015: Albino uses no black pigment (the spots and eyes are not close to black)", () => {
      const { frame } = setup({ morph: "albino" });
      for (const token of ["--rs-spot", "--rs-eye"]) {
        const hex = frame.style.getPropertyValue(token);
        const brightest = Math.max(
          ...[1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)),
        );
        expect(brightest, `${token} ${hex}`).toBeGreaterThan(0x90);
      }
    });

    it("the color prop replaces the body color in every morph", () => {
      const { frame } = setup({ morph: "tangerine", color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
