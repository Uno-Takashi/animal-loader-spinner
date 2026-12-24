import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LEOPARD_GECKO_INFO, LeopardGeckoSpinner } from "../../src/spinners/LeopardGecko";
import type { LeopardGeckoBehavior, LeopardGeckoMorph } from "../../src/spinners/LeopardGecko";
import {
  expectSpinnerConventions,
  expectStrictlyDecreasing,
  keyframes,
  speciesCss,
} from "./helpers";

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
      expectStrictlyDecreasing(delays);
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

  describe("Blink", () => {
    it("FR-006: both eyes narrow from both sides to nothing and widen again, just once per cycle in every behavior", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-lg-eye").length).toBe(2);
      // A rule that does not depend on the behavior (it has no behavior class)
      expect(css).toMatch(
        /\n\.rs-lg-eye\{[^}]*animation:rs-lg-blink calc\(4s \/ var\(--rs-speed\)\)/,
      );
      // Each eye narrows about its own center (so it closes from both sides, along the head)
      expect(css).toContain(".rs-lg-eye-l{transform-origin:41.6px 19.5px}");
      expect(css).toContain(".rs-lg-eye-r{transform-origin:58.4px 19.5px}");
      expect(frame.querySelector(".rs-lg-eye-l")?.getAttribute("cx")).toBe("41.6");
      expect(frame.querySelector(".rs-lg-eye-r")?.getAttribute("cx")).toBe("58.4");
      const blink = keyframes(css, "rs-lg-blink");
      // Open for the rest of the cycle, including the seam
      expect(blink).toMatch(/^0%,43%,54%,100%\{transform:scaleX\(1\)\}/);
      // Closed (scaleX(0)) for only a tiny part of the cycle
      const closed = /([\d%,]+)\{transform:scaleX\(0\)/.exec(blink)?.[1];
      const [from = Number.NaN, to = Number.NaN] = (closed ?? "")
        .split(",")
        .map((v) => Number.parseFloat(v));
      expect(to - from).toBeGreaterThan(0);
      expect(to - from).toBeLessThanOrEqual(5);
      // When motion is stopped (no animation), the eyes are open: no transform of their own
      expect(css).not.toMatch(/\.rs-lg-eye[\w-]*\{[^}]*transform:/);
    });

    it("FR-017: a closed eye is not a cover over an eye that is still there (nothing in the eye color is left)", () => {
      const { frame, css } = setup();
      // The eye color is painted by the two eyes only, and they are what the blink scales to zero
      expect([...css.matchAll(/var\(--rs-eye\)/g)].length).toBe(1);
      expect(css).toMatch(/\.rs-lg-eye\{fill:var\(--rs-eye\);animation:rs-lg-blink /);
      expect(keyframes(css, "rs-lg-blink")).toContain("46%,49%{transform:scaleX(0)}");
      // Nothing is drawn on top of the eyes: they are the last things in the head
      const head = frame.querySelector(".rs-lg-head");
      const last = [...(head?.children ?? [])].slice(-2);
      expect(last.map((el) => el.getAttribute("class"))).toEqual([
        "rs-lg-eye rs-lg-eye-l",
        "rs-lg-eye rs-lg-eye-r",
      ]);
    });

    it("FR-018: the line where the lids meet lies under the eye and is a shade of the body, never black", () => {
      const { frame, css } = setup();
      const lids = [...frame.querySelectorAll(".rs-lg-lid")];
      const eyes = [...frame.querySelectorAll(".rs-lg-eye")];
      expect(lids.length).toBe(2);
      // Drawn before (under) the eyes, so an open eye hides it
      for (const lid of lids) {
        for (const eye of eyes) {
          expect(lid.compareDocumentPosition(eye) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        }
      }
      expect(css).toMatch(/\.rs-lg-lid\{fill:none;stroke:var\(--rs-lid\);/);
      for (const morph of LEOPARD_GECKO_INFO.morphs) {
        document.body.innerHTML = "";
        const style = setup({ morph: morph.id }).frame.style;
        const lid = style.getPropertyValue("--rs-lid");
        expect(lid, morph.id).toMatch(/^#[0-9a-f]{6}$/);
        const brightest = Math.max(
          ...[1, 3, 5].map((i) => Number.parseInt(lid.slice(i, i + 2), 16)),
        );
        expect(brightest, `${morph.id} ${lid}`).toBeGreaterThan(0x60);
        expect(lid, morph.id).not.toBe(style.getPropertyValue("--rs-eye"));
        expect(lid, morph.id).not.toBe(style.getPropertyValue("--rs-spot"));
        expect(lid, morph.id).not.toBe(style.getPropertyValue("--rs-body"));
      }
      // Mono: the line is ink like the body, so a closed eye is plain silhouette
      document.body.innerHTML = "";
      const mono = setup({ variant: "mono" }).frame.style;
      expect(mono.getPropertyValue("--rs-lid")).toBe("var(--rs-ink)");
      expect(mono.getPropertyValue("--rs-lid")).toBe(mono.getPropertyValue("--rs-body"));
    });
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
      // They point at the body token, so they are the body's color whatever it is
      expect(color.style.getPropertyValue("--rs-spot")).toBe("var(--rs-body)");
      expect(color.style.getPropertyValue("--rs-tail")).toBe("var(--rs-body)");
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

    it("the color prop replaces the body color in every morph, and nothing keeps the morph's own body color", () => {
      for (const morph of LEOPARD_GECKO_INFO.morphs) {
        document.body.innerHTML = "";
        const own = setup({ morph: morph.id }).frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
        // A token that is the body's color points at the body token: none repeats its hex
        const tokens = (frame.getAttribute("style") ?? "").match(/--rs-[a-z]+(?=:)/g) ?? [];
        expect(tokens.length, morph.id).toBeGreaterThan(3);
        for (const token of tokens) {
          expect(frame.style.getPropertyValue(token), `${morph.id} ${token}`).not.toBe(own);
        }
      }
      // FR-014: Blizzard still has no spots and no tail bands. secondaryColor replaces the spots
      // (the consumer asked for that color); the tail stays the body's
      document.body.innerHTML = "";
      const blizzard = setup({ morph: "blizzard", color: "#123456" }).frame.style;
      expect(blizzard.getPropertyValue("--rs-spot")).toBe("var(--rs-body)");
      expect(blizzard.getPropertyValue("--rs-tail")).toBe("var(--rs-body)");
      document.body.innerHTML = "";
      const asked = setup({ morph: "blizzard", color: "#123456", secondaryColor: "#654321" }).frame
        .style;
      expect(asked.getPropertyValue("--rs-spot")).toBe("#654321");
      expect(asked.getPropertyValue("--rs-tail")).toBe("var(--rs-body)");
    });
  });
});
