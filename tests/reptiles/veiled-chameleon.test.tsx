import { describe, expect, it } from "vitest";
import { VEILED_CHAMELEON_INFO, VeiledChameleonSpinner } from "../../src/reptiles/veiled-chameleon";
import type { VeiledChameleonMorph } from "../../src/reptiles/veiled-chameleon";
import { describeSpinnerContract } from "../contract";
import { keyframes, channelSum, spinnerSetup } from "../helpers";
import { painter } from "../pose";

// The requirements in specs/004-veiled-chameleon/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

const setup = spinnerSetup(VeiledChameleonSpinner);
/** The torso, the head and the eyelid, and the upper limbs with the tail. */
const BODY = [".rs-vc-body", ".rs-vc-limb"];
/** What loses its pigment in Translucent: on the casque and the jaw, the lower legs and the feet. */
const PATCHES = [".rs-vc-patch", ".rs-vc-shin", ".rs-vc-foot"];
/** When the bands are at their brightest in "look-around", in seconds. */
const BRIGHT = 2;

/** The times (%) in a keyframes rule at which a given transform or value applies. */
function stops(css: string, name: string, value: string): number[] {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(keyframes(css, name));
  return (match?.[1] ?? "").split(",").map((v) => Number.parseFloat(v));
}

describe("Veiled chameleon", () => {
  describeSpinnerContract(VeiledChameleonSpinner, VEILED_CHAMELEON_INFO, {
    spec: "004-veiled-chameleon",
    scientificName: "Chamaeleo calyptratus",
    behaviors: { "look-around": 4, "tongue-strike": 3, display: 4 },
    morphs: ["normal", "translucent"],
    primary: "body",
    secondary: "band",
    sameColorAs: { translucent: "normal" },
    paper: ["band", "glow", "eye"],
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
      const paint = painter(setup().frame, BRIGHT);
      expect(paint(...BODY)).toBe("#58a83c");
      expect(paint(".rs-vc-band")).toBe("#d9b534");
      expect(paint(".rs-vc-glow")).toBe("#5ff2e0");
    });

    it("FR-017: the depigmented patches (toes up to the lower legs, casque, jaw) take the pigment-free color only in Translucent", () => {
      const { frame, css } = setup();
      // The parts that become patches: the lower legs (2), the feet, and the patches on the casque
      // and the jaw
      expect(frame.querySelector(".rs-vc-shin")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(frame.querySelectorAll(".rs-vc-foot").length).toBe(1);
      expect(frame.querySelector(".rs-vc-patch")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      // In Normal they are the body color
      expect(painter(frame)(...PATCHES, ...BODY)).toBe("#58a83c");
      const translucent = painter(setup({ morph: "translucent" }).frame);
      expect(translucent(...PATCHES)).toBe("#eeaaa6");
      expect(translucent(...BODY)).toBe("#58a83c");
      expect(css).not.toContain(".rs-vc-m-normal");
    });

    it("FR-018: the body and band colors of Translucent are the same as Normal. The patch color does not change with the behavior", () => {
      const colorsOf = (morph: VeiledChameleonMorph) => {
        const paint = painter(setup({ morph }).frame, BRIGHT);
        return [paint(...BODY), paint(".rs-vc-band"), paint(".rs-vc-glow")];
      };
      expect(colorsOf("translucent")).toEqual(colorsOf("normal"));
      // The patches are a pink that differs from the tongue color of Normal and is not too close to white
      // (the outline does not dissolve into a white background)
      const patches = painter(setup({ morph: "translucent" }).frame)(...PATCHES);
      const strike = painter(setup({ behavior: "tongue-strike" }).frame, 1.3);
      expect(patches).not.toBe(strike(".rs-vc-tongue", ".rs-vc-tip"));
      expect(channelSum(patches)).toBeLessThan(0xe0 * 3);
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
