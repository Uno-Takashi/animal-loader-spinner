import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VEILED_CHAMELEON_INFO, VeiledChameleonSpinner } from "../../src/spinners/VeiledChameleon";
import type {
  VeiledChameleonBehavior,
  VeiledChameleonMorph,
} from "../../src/spinners/VeiledChameleon";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/004-veiled-chameleon/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof VeiledChameleonSpinner>[0] = {}) {
  render(<VeiledChameleonSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The times (%) in a keyframes rule at which a given transform or value applies. */
function stops(css: string, name: string, value: string): number[] {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(keyframes(css, name));
  return (match?.[1] ?? "").split(",").map((v) => Number.parseFloat(v));
}

describe("Veiled chameleon", () => {
  it("the species id is veiled-chameleon and the spec is 004", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("veiled-chameleon");
    expect(VEILED_CHAMELEON_INFO.id).toBe("veiled-chameleon");
    expect(VEILED_CHAMELEON_INFO.spec).toBe("004-veiled-chameleon");
  });

  it("follows the conventions shared by all species (cycles: Look around 4 seconds, Tongue strike 3 seconds, Colour display 4 seconds)", () => {
    expectSpinnerConventions(setup().css, "vc", VEILED_CHAMELEON_INFO);
    expect(VEILED_CHAMELEON_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 3, 4]);
  });

  it('the default behavior is "Look around" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("look-around");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-vc-b-look-around")).toBe(true);
    expect(svg?.classList.contains("rs-vc-m-normal")).toBe(true);
  });

  it.each(VEILED_CHAMELEON_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: VeiledChameleonBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-vc-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "camouflage" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("look-around");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it("FR-003: each foot splits into two bundles that straddle the branch (the toes are not spread out one by one). They do not move when the body rocks", () => {
      const { frame } = setup();
      const feet = frame.querySelectorAll(".rs-vc-foot");
      expect(feet.length).toBe(1);
      // 2 feet × 2 bundles = 4 lines
      expect(feet[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(4);
      expect(frame.querySelector(".rs-vc-branch")).not.toBeNull();
      // The feet and the branch are outside the part that rocks
      const rock = frame.querySelector(".rs-vc-rock");
      expect(rock?.contains(feet[0] ?? null)).toBe(false);
      expect(rock?.contains(frame.querySelector(".rs-vc-branch"))).toBe(false);
    });

    it("FR-004: the tail is a spiral of nested segments, thinner toward the tip. It is coiled at rest", () => {
      const { frame, css } = setup();
      const segments = frame.querySelectorAll(".rs-vc-t");
      expect(segments.length).toBe(3);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      const widths = [...segments].map((s) =>
        Number(s.querySelector("path")?.getAttribute("stroke-width")),
      );
      expect([...widths].sort((a, b) => b - a)).toEqual(widths);
      // Segments without animation have no rotation (the spiral as drawn)
      expect(css).not.toMatch(/\n\.rs-vc-t\d?\{[^}]*transform:rotate/);
    });

    it("FR-005: the eye is three parts, a rim (paper), an eyelid (body color) and a small pupil, with a single pupil (a side view, so only the eye on one side)", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-vc-ring").length).toBe(1);
      const pupils = frame.querySelectorAll(".rs-vc-pupil");
      expect(pupils.length).toBe(1);
      const ring = Number(frame.querySelector(".rs-vc-ring")?.getAttribute("r"));
      expect(Number(pupils[0]?.getAttribute("r"))).toBeLessThan(ring / 3);
    });
  });

  describe("Behavior: Look around", () => {
    it("FR-005: only the pupil goes once around the rim of the eye, pausing along the way. The head does not turn", () => {
      const { css } = setup();
      expect(css).toContain(".rs-vc-b-look-around .rs-vc-pupil{animation:rs-vc-look ");
      const look = keyframes(css, "rs-vc-look");
      expect(look).toMatch(/^0%,10%\{transform:rotate\(0deg\)\}/);
      expect(look).toMatch(/90%,100%\{transform:rotate\(360deg\)\}$/);
      // At least 4 pauses (the same angle held across two times)
      expect([...look.matchAll(/[\d.]+%,[\d.]+%\{/g)].length).toBeGreaterThanOrEqual(4);
      // Only the pupil turns (no rule turns the head or the whole eye)
      expect([...css.matchAll(/animation:rs-vc-look /g)].length).toBe(1);
    });

    it("FR-006: the tail spiral loosens (negative angle) and coils back once per cycle", () => {
      const { css } = setup();
      expect(css).toContain(".rs-vc-b-look-around .rs-vc-t{animation:rs-vc-loosen ");
      const loosen = keyframes(css, "rs-vc-loosen");
      expect(loosen).toMatch(/^0%,15%,85%,100%\{transform:rotate\(0deg\)\}/);
      expect(loosen).toMatch(/50%\{transform:rotate\(-\d+deg\)\}/);
    });

    it("FR-007: the body rocks back and forth about the height of the branch (two round trips per cycle)", () => {
      const { css } = setup();
      expect(css).toMatch(
        /\.rs-vc-b-look-around \.rs-vc-rock\{animation:rs-vc-rock calc\(2s \/ var\(--rs-speed\)\)/,
      );
      expect(css).toContain(".rs-vc-rock{transform-origin:50px 80px}");
      expect(keyframes(css, "rs-vc-rock")).toMatch(/skewX\(-[\d.]+deg\).*skewX\([\d.]+deg\)/);
    });

    it("FR-008, FR-009: the band color changes smoothly and slightly, then returns (it does not blink)", () => {
      const { css } = setup();
      expect(css).toContain(".rs-vc-b-look-around .rs-vc-glow{animation:rs-vc-tint ");
      expect(keyframes(css, "rs-vc-tint")).toBe("0%,100%{opacity:0}50%{opacity:.3}");
    });

    it("FR-012: does not stick out the tongue, and does not make the torso look taller", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-vc-b-look-around [^{]*\.rs-vc-(tongue|tip)/);
      expect(css).not.toMatch(/\.rs-vc-b-look-around [^{]*\.rs-vc-torso/);
    });
  });

  describe("Behavior: Tongue strike", () => {
    it("FR-013: the tongue fires once per cycle. Firing takes an instant and pulling back is slower. It is never left out", () => {
      const { frame, css } = setup({ behavior: "tongue-strike" });
      expect(frame.querySelectorAll(".rs-vc-tongue").length).toBe(1);
      // The tongue tip is a lump thicker than the stalk (the line width)
      const tip = Number(frame.querySelector("circle.rs-vc-tip")?.getAttribute("r"));
      expect(tip * 2).toBeGreaterThan(
        Number(/\.rs-vc-tongue\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]),
      );
      expect(css).toContain(".rs-vc-b-tongue-strike .rs-vc-tongue{animation:rs-vc-shoot ");
      const hidden = stops(css, "rs-vc-shoot", "transform:scaleX(0)");
      const out = stops(css, "rs-vc-shoot", "transform:scaleX(1)");
      expect(hidden).toEqual([0, 38, 58, 100]);
      expect(out).toEqual([41, 46]);
      const shoot = (out[0] ?? 0) - (hidden[1] ?? 0);
      const retract = (hidden[2] ?? 0) - (out[1] ?? 0);
      expect(shoot).toBeLessThanOrEqual(3);
      expect(retract).toBeGreaterThanOrEqual(shoot * 3);
      // The tongue is out for less than a quarter of the cycle
      expect((hidden[2] ?? 0) - (hidden[1] ?? 0)).toBeLessThan(25);
      // The tip lump goes out and in at the same times as the stalk (shifted while staying round,
      // not squashed)
      expect(css).toContain(".rs-vc-b-tongue-strike .rs-vc-tip{animation:rs-vc-tip ");
      expect(stops(css, "rs-vc-tip", "transform:translateX(18px)")).toEqual(hidden);
      expect(stops(css, "rs-vc-tip", "transform:translateX(0px)")).toEqual(out);
      // When motion is stopped (no animation), the tongue is retracted (the tip lump is behind the
      // head)
      expect(css).toMatch(/\.rs-vc-tongue\{[^}]*transform:scaleX\(0\)\}/);
      expect(css).toMatch(/\.rs-vc-tip\{[^}]*transform:translateX\(18px\)\}/);
    });

    it("FR-014: leans forward before firing, and keeps the eye pointing ahead without moving it (no looking around)", () => {
      const { css } = setup({ behavior: "tongue-strike" });
      expect(css).toContain(".rs-vc-b-tongue-strike .rs-vc-rock{animation:rs-vc-lean ");
      // It stays leaned forward while the tongue is out (38 to 58 %)
      expect(keyframes(css, "rs-vc-lean")).toMatch(/34%,60%\{transform:skewX\([\d.]+deg\)\}/);
      expect(css).not.toMatch(/\.rs-vc-b-tongue-strike [^{]*\.rs-vc-pupil/);
    });

    it("FR-014: does not change the band color or move the tail (no display or look-around motion is mixed in)", () => {
      const { css } = setup({ behavior: "tongue-strike" });
      expect(css).not.toMatch(/\.rs-vc-b-tongue-strike [^{]*\.rs-vc-(glow|torso|t)[ {]/);
    });
  });

  describe("Behavior: Colour display", () => {
    it("FR-015: the bands brighten and return. They never darken (bright bands are only layered on top, and never fade out fully)", () => {
      const { frame, css } = setup({ behavior: "display" });
      expect(css).toContain(".rs-vc-b-display .rs-vc-glow{animation:rs-vc-flare ");
      expect(keyframes(css, "rs-vc-flare")).toBe("0%,100%{opacity:.1}35%,75%{opacity:1}");
      // The bright bands lie on the same paths as the bands (in mono both are paper, so the color
      // does not change)
      const bands = [...frame.querySelectorAll(".rs-vc-band")].map((e) => e.getAttribute("d"));
      const glows = [...frame.querySelectorAll(".rs-vc-glow")].map((e) => e.getAttribute("d"));
      expect(bands.length).toBe(2);
      expect(glows).toEqual(bands);
      // No color motion darkens the body or the bands (no fill or stroke keyframes)
      expect(css).not.toMatch(/@keyframes [\w-]+\{[^@]*(fill|stroke):/);
    });

    it("FR-016: makes the torso look taller, coils the tail tightly (positive angle), and rocks faster than when looking around", () => {
      const { css } = setup({ behavior: "display" });
      expect(css).toContain(".rs-vc-b-display .rs-vc-torso{animation:rs-vc-flat ");
      expect(keyframes(css, "rs-vc-flat")).toMatch(/scale\(1\.\d+,1\.\d+\)/);
      expect(css).toContain(".rs-vc-b-display .rs-vc-t{animation:rs-vc-curl ");
      expect(keyframes(css, "rs-vc-curl")).toMatch(/35%,75%\{transform:rotate\(\d+deg\)\}/);
      expect(css).toMatch(
        /\.rs-vc-b-display \.rs-vc-rock\{animation:rs-vc-rock calc\(1s \/ var\(--rs-speed\)\)/,
      );
    });

    it("FR-016: does not stick out the tongue or turn the eye", () => {
      const { css } = setup({ behavior: "display" });
      expect(css).not.toMatch(/\.rs-vc-b-display [^{]*\.rs-vc-(tongue|tip|pupil)/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-008: Normal is a green body with yellow bands. The brightened bands are blue-green", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#58a83c");
      expect(frame.style.getPropertyValue("--rs-band")).toBe("#d9b534");
      expect(frame.style.getPropertyValue("--rs-glow")).toBe("#5ff2e0");
    });

    it("FR-010: in mono, the body, branch and tongue are ink, and the bands, bright bands and pupil are paper (the band color does not change)", () => {
      const { frame } = setup({ variant: "mono" });
      for (const token of ["body", "branch", "flesh"]) {
        expect(frame.style.getPropertyValue(`--rs-${token}`), token).toBe("var(--rs-ink)");
      }
      for (const token of ["band", "glow", "eye"]) {
        expect(frame.style.getPropertyValue(`--rs-${token}`), token).toBe("var(--rs-paper)");
      }
    });

    it.each(VEILED_CHAMELEON_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: VeiledChameleonMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-vc-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("FR-017: the depigmented patches (toes up to the lower legs, casque, jaw) take the pigment-free color only in Translucent", () => {
      const { frame, css } = setup();
      // The parts that become patches: the lower legs (2), the feet, and the patches on the casque
      // and the jaw
      expect(frame.querySelector(".rs-vc-shin")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(frame.querySelectorAll(".rs-vc-foot").length).toBe(1);
      expect(frame.querySelector(".rs-vc-patch")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      // By default (Normal) they are the body color. Only the Translucent class switches the patch
      // color
      expect(css).toContain(".rs-vc-patch{fill:var(--rs-vc-p,var(--rs-body))}");
      expect(css).toMatch(
        /\.rs-vc-shin,\.rs-vc-foot\{[^}]*stroke:var\(--rs-vc-p,var\(--rs-body\)\)/,
      );
      expect(css).toContain(".rs-vc-m-translucent{--rs-vc-p:var(--rs-flesh)}");
      expect(css).not.toContain(".rs-vc-m-normal");
    });

    it("FR-018: the body and band colors of Translucent are the same as Normal. The patch color does not change with the behavior", () => {
      const tokens = (morph: VeiledChameleonMorph) => {
        const { frame } = setup({ morph });
        const values = ["body", "band", "glow", "flesh"].map((t) =>
          frame.style.getPropertyValue(`--rs-${t}`),
        );
        document.body.innerHTML = "";
        return values;
      };
      const [body, band, glow, flesh] = tokens("normal");
      const [tBody, tBand, tGlow, tFlesh] = tokens("translucent");
      expect([tBody, tBand, tGlow]).toEqual([body, band, glow]);
      // The patches are a pink that differs from the tongue color and is not too close to white
      // (the outline does not dissolve into a white background)
      expect(tFlesh).not.toBe(flesh);
      const lightness = (hex: string) =>
        [1, 3, 5].reduce((sum, i) => sum + Number.parseInt(hex.slice(i, i + 2), 16), 0);
      expect(lightness(tFlesh ?? "")).toBeLessThan(0xe0 * 3);
      // The patch parts have no rules for motion or color change
      const { css } = setup({ morph: "translucent", behavior: "display" });
      expect(css).not.toMatch(/\.rs-vc-b-[a-z-]+ [^{]*\.rs-vc-(patch|shin|foot)/);
    });

    it("FR-019: there are two morphs, Normal and Translucent (Pied is another name for the same morph, so it is not a separate one)", () => {
      expect(VEILED_CHAMELEON_INFO.morphs.map((m) => m.id)).toEqual(["normal", "translucent"]);
    });

    it("FR-019: morphs do not change the shape or the motion (no rules for motion or for showing and hiding under a morph class)", () => {
      const { css } = setup({ morph: "translucent" });
      expect(css).not.toMatch(/\.rs-vc-m-[a-z-]+ /);
      expect(css).not.toMatch(/\.rs-vc-m-[^{]*\{[^}]*(animation|transform|opacity)/);
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of VEILED_CHAMELEON_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });

  it("FR-003, FR-004, FR-009: nothing that must not be drawn is there (a severed tail, a regenerated tail, splayed toes, a color that matches the background)", () => {
    const { frame, css } = setup();
    // The tail segments connect as one spiral (no segment cut off partway, no segment in another
    // color)
    const tail = [...frame.querySelectorAll(".rs-vc-t path")].map((p) => p.getAttribute("d") ?? "");
    tail.forEach((d, i) => {
      const next = tail[i + 1];
      if (next === undefined) return;
      const end = /([\d.]+) ([\d.]+)$/.exec(d);
      expect(next.startsWith(`M${end?.[1]} ${end?.[2]}`), `${d} → ${next}`).toBe(true);
    });
    // No element draws the toes one by one (a bundle of thin lines)
    expect(frame.querySelector("[class*=toe]")).toBeNull();
    // The background color (the cut-out color, Canvas) is not used for the body
    expect(css).not.toMatch(/Canvas|--rs-paper|currentColor/);
  });
});
