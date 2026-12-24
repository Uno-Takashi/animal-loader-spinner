import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WATER_MONITOR_INFO, WaterMonitorSpinner } from "../../src/spinners/WaterMonitor";
import type { WaterMonitorBehavior, WaterMonitorMorph } from "../../src/spinners/WaterMonitor";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/030-water-monitor/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion, staying inside the frame) is verified with
// the videos and stills attached to the PR.

function setup(props: Parameters<typeof WaterMonitorSpinner>[0] = {}) {
  render(<WaterMonitorSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The y extent of a vertical line path such as `M50 47V55.5`. */
function span(path: Element): [number, number] {
  const [, from = "", to = ""] = /^M50 ([\d.]+)V([\d.]+)$/.exec(path.getAttribute("d") ?? "") ?? [];
  return [Number(from), Number(to)];
}

describe("Asian water monitor", () => {
  it("the species id is water-monitor and the spec is 030", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("water-monitor");
    expect(WATER_MONITOR_INFO.id).toBe("water-monitor");
    expect(WATER_MONITOR_INFO.spec).toBe("030-water-monitor");
  });

  it("follows the conventions shared by all species (cycles of 2, 4 and 2 seconds)", () => {
    expectSpinnerConventions(setup().css, "wm", WATER_MONITOR_INFO);
    expect(WATER_MONITOR_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([2, 4, 2]);
  });

  it('the default behavior is "Swimming" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("swim");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-wm-b-swim")).toBe(true);
    expect(svg?.classList.contains("rs-wm-m-normal")).toBe(true);
  });

  it.each(WATER_MONITOR_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: WaterMonitorBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-wm-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("swim");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it("FR-001: the whole animal is turned 45 degrees so that it lies along the diagonal of the frame", () => {
      const { svg } = setup();
      const turned = svg?.querySelectorAll("g[transform]") ?? [];
      expect(turned.length).toBe(1);
      expect(turned[0]?.getAttribute("transform")).toBe("rotate(45 50 50)");
      // Everything drawn is inside the turned group
      expect(svg?.querySelectorAll("path,circle").length).toBe(
        turned[0]?.querySelectorAll("path,circle").length,
      );
    });

    it("FR-002: the tail is 6 nested, tapering segments and takes up at least half of the animal's length", () => {
      const { frame } = setup();
      const segments = [...frame.querySelectorAll(".rs-wm-seg")];
      expect(segments.length).toBe(6);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      const lines = segments.map((s) => s.querySelector(":scope > .rs-wm-line"));
      const widths = lines.map((l) => Number(l?.getAttribute("stroke-width")));
      expect([...widths].sort((a, b) => b - a)).toEqual(widths);
      expect(new Set(widths).size).toBe(widths.length);
      // The tip stays thick enough to survive at small sizes
      expect(widths.at(-1)).toBeGreaterThanOrEqual(3);
      // Each segment starts where the previous one ends
      const spans = lines.map((l) => span(l as Element));
      spans.forEach(([from], i) => {
        if (i > 0) expect(from).toBe(spans[i - 1]?.[1]);
      });
      const tailFrom = spans[0]?.[0] ?? Number.NaN;
      const tailTo = spans.at(-1)?.[1] ?? Number.NaN;
      // The snout tip is where the head outline starts (`M50 <y>`)
      const head = frame.querySelector(".rs-wm-head .rs-wm-body")?.getAttribute("d") ?? "";
      const snout = Number(/^M50 (-?[\d.]+)/.exec(head)?.[1]);
      expect(snout).toBeLessThan(0);
      expect((tailTo - tailFrom) / (tailTo - snout)).toBeGreaterThanOrEqual(0.5);
    });

    it("FR-004: the toes are separate thin lines (no webbing), and there is no crest and no fin", () => {
      const { frame, css } = setup();
      const toes = frame.querySelectorAll(".rs-wm-toe");
      // One path per spread limb, and one for the four tucked limbs
      expect(toes.length).toBe(5);
      expect(css).toMatch(/\.rs-wm-toe\{fill:none;[^}]*stroke-width:1\.3/);
      toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
      // The only filled shapes are the trunk, the head and the two eyes
      expect(frame.querySelectorAll(".rs-wm-body").length).toBe(2);
      expect(frame.querySelectorAll("circle").length).toBe(2);
      expect(frame.querySelectorAll("polygon,ellipse,rect").length).toBe(0);
    });
  });

  describe("Behavior: Swimming", () => {
    it("FR-005: the tail segments swing with a delay that grows from base to tip (the wave travels toward the tip)", () => {
      const { css } = setup();
      expect(css).toContain(".rs-wm-b-swim .rs-wm-seg{animation:rs-wm-wag calc(2s ");
      const delays = [
        ...css.matchAll(/\.rs-wm-b-swim \.rs-wm-s\d,[^{]*\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(5);
      // The farther toward the tip, the later the phase (the negative delay is smaller in
      // absolute value)
      expect([...delays].sort((a, b) => b - a)).toEqual(delays);
      expect(new Set(delays).size).toBe(delays.length);
      // The swing goes equally to both sides
      expect(keyframes(css, "rs-wm-wag")).toBe(
        "0%,100%{transform:rotate(calc(var(--rs-wm-a) * -1.3))}50%{transform:rotate(calc(var(--rs-wm-a) * 1.3))}",
      );
    });

    it("FR-006: the limbs are tucked against the body and do not move (the spread limbs are hidden)", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-wm-tuck").length).toBe(1);
      expect(frame.querySelectorAll(".rs-wm-step").length).toBe(4);
      expect(css).toContain(".rs-wm-b-swim .rs-wm-tuck{opacity:1}");
      expect(css).toContain(".rs-wm-b-swim .rs-wm-step{opacity:0}");
      // No limb is animated while swimming, and the tucked limbs are never animated
      expect(css).not.toMatch(
        /\.rs-wm-b-swim [^{]*\.rs-wm-(step|tuck|lf|rf|lh|rh)[^{]*\{animation/,
      );
      expect(css).not.toMatch(/\.rs-wm-tuck[^{]*\{[^}]*animation/);
      // The swap is static, so it also holds when motion is stopped
      expect(css).toContain("\n.rs-wm-tuck{opacity:0}\n");
    });

    it("FR-007: the head and trunk only sway slightly (the trunk is one rigid piece)", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-wm-fore").length).toBe(1);
      expect(frame.querySelector(".rs-wm-fore .rs-wm-seg")).toBeNull();
      expect(css).toContain(".rs-wm-b-swim .rs-wm-fore{animation:rs-wm-bend ");
      const angles = [...keyframes(css, "rs-wm-bend").matchAll(/rotate\((-?[\d.]+)deg\)/g)].map(
        (m) => Math.abs(Number(m[1])),
      );
      expect(angles.length).toBe(2);
      expect(Math.max(...angles)).toBeLessThanOrEqual(2);
    });

    it("FR-010: does not stick out the tongue", () => {
      expect(setup().css).not.toMatch(/\.rs-wm-b-swim [^{]*\.rs-wm-tongue/);
    });
  });

  describe("Behavior: Tongue-flicking walk", () => {
    it("FR-008: the spread limbs step in diagonal pairs", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(".rs-wm-b-tongue-flick .rs-wm-step{animation:rs-wm-step calc(2s ");
      // The hindlimbs are half a step out of phase with the forelimbs. A left and a right limb
      // that share a phase swing in opposite directions (the same rotation moves a limb on the
      // left forward and one on the right backward), so each forelimb moves with the opposite
      // hindlimb.
      expect(css).toContain(
        ".rs-wm-b-tongue-flick .rs-wm-alt{animation-delay:calc(-1s / var(--rs-speed))}",
      );
      for (const limb of ["lf", "rf"]) {
        expect(frame.querySelector(`.rs-wm-${limb}`)?.classList.contains("rs-wm-alt")).toBe(false);
      }
      for (const limb of ["lh", "rh"]) {
        expect(frame.querySelector(`.rs-wm-${limb}`)?.classList.contains("rs-wm-alt")).toBe(true);
      }
      // The spread limbs are not hidden in this behavior
      expect(css).not.toMatch(/\.rs-wm-b-tongue-flick [^{]*\{opacity/);
    });

    it("FR-008: the tail sways gently (less than half the swing of swimming)", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(".rs-wm-b-tongue-flick .rs-wm-seg{animation:rs-wm-sway ");
      expect(keyframes(css, "rs-wm-sway")).toContain("calc(var(--rs-wm-a) * .4)");
      expect(css).not.toMatch(/\.rs-wm-b-tongue-flick [^{]*\{animation:rs-wm-(wag|lash)/);
    });

    it("FR-009: the forked tongue flicks out and back twice per cycle, and never stays out", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      const tongues = frame.querySelectorAll(".rs-wm-tongue");
      expect(tongues.length).toBe(1);
      // A stem that splits into two tips
      expect(tongues[0]?.getAttribute("d")).toMatch(/^M50 [-\d.]+V([-\d.]+)L[^M]+M50 \1L/);
      expect(css).toContain(".rs-wm-b-tongue-flick .rs-wm-tongue{animation:rs-wm-flick calc(4s ");
      const hidden =
        /^([\d%,]+)\{transform:scaleY\(0\)\}/
          .exec(keyframes(css, "rs-wm-flick"))?.[1]
          ?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "18%", "30%", "58%", "70%", "100%"]);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-wm-tongue\{[^}]*transform:scaleY\(0\)\}/);
    });
  });

  describe("Behavior: Tail lash", () => {
    it("FR-011: the tail is drawn to one side, struck across quickly once per cycle, and returns to rest", () => {
      const { css } = setup({ behavior: "tail-lash" });
      expect(css).toContain(".rs-wm-b-tail-lash .rs-wm-seg{animation:rs-wm-lash calc(2s ");
      const lash = keyframes(css, "rs-wm-lash");
      expect(lash).toMatch(/^0%,80%,100%\{transform:rotate\(0deg\)\}/);
      const draw = /([\d%,]+)\{transform:rotate\(calc\(var\(--rs-wm-a\) \* -[\d.]+\)\)\}/.exec(
        lash,
      );
      const strike = /([\d%,]+)\{transform:rotate\(calc\(var\(--rs-wm-a\) \* [\d.]+\)\)\}/.exec(
        lash,
      );
      const drawn = (draw?.[1] ?? "").split(",").map((v) => Number.parseFloat(v));
      const struck = (strike?.[1] ?? "").split(",").map((v) => Number.parseFloat(v));
      // The draw takes much longer than the strike across
      const drawTime = drawn[0] ?? Number.NaN;
      const strikeTime = (struck[0] ?? Number.NaN) - (drawn.at(-1) ?? Number.NaN);
      expect(strikeTime).toBeGreaterThan(0);
      expect(strikeTime).toBeLessThanOrEqual(10);
      expect(drawTime).toBeGreaterThanOrEqual(strikeTime * 3);
      // All segments strike together (no per-segment delay in this behavior)
      expect(css).not.toMatch(/\.rs-wm-b-tail-lash [^{]*\{animation-delay/);
    });

    it("FR-011: the limbs stay spread and planted, and FR-010: the tongue stays in", () => {
      const { css } = setup({ behavior: "tail-lash" });
      expect(css).not.toMatch(/\.rs-wm-b-tail-lash [^{]*\.rs-wm-(step|tuck|alt|tongue)/);
      expect(css).not.toMatch(/\.rs-wm-b-tail-lash [^{]*\{opacity/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: Normal is a dark olive-brown body with yellow ocelli and tail bands", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#62604a");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#e8c95a");
      // Rows of ocelli on the neck and trunk, and bands on every tail segment
      expect(frame.querySelectorAll(".rs-wm-dot").length).toBe(1);
      expect(frame.querySelector(".rs-wm-dot")?.getAttribute("d")?.split("M").length).toBe(8);
      expect(frame.querySelectorAll(".rs-wm-seg > .rs-wm-band").length).toBe(6);
    });

    it("FR-013: in mono, the body is ink, and the ocelli, tail bands and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
    });

    it.each(WATER_MONITOR_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: WaterMonitorMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-wm-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("FR-014: Black Dragon has no yellow markings (not cut out in mono either) and is charcoal, not pure black", () => {
      const color = setup({ morph: "black-dragon" }).frame;
      const body = color.style.getPropertyValue("--rs-body");
      // The markings point at the body token, so they are the body's color whatever it is
      expect(color.style.getPropertyValue("--rs-spot")).toBe("var(--rs-body)");
      const channels = [1, 3, 5].map((i) => Number.parseInt(body.slice(i, i + 2), 16));
      // Dark, but far enough from black to show on a dark background
      expect(Math.max(...channels)).toBeLessThan(0x60);
      expect(Math.min(...channels)).toBeGreaterThan(0x30);
      document.body.innerHTML = "";
      const mono = setup({ morph: "black-dragon", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-spot")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-016: a morph changes nothing but the palette (no morph rules in the CSS)", () => {
      expect(setup({ morph: "black-dragon" }).css).not.toContain(".rs-wm-m-");
    });

    it("the color prop replaces the body color in every morph, and nothing keeps the morph's own body color", () => {
      for (const morph of WATER_MONITOR_INFO.morphs) {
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
      // FR-014: Black Dragon still has no markings. secondaryColor replaces them (the consumer
      // asked for that color)
      document.body.innerHTML = "";
      const dragon = setup({ morph: "black-dragon", color: "#123456" }).frame.style;
      expect(dragon.getPropertyValue("--rs-spot")).toBe("var(--rs-body)");
      document.body.innerHTML = "";
      const asked = setup({ morph: "black-dragon", color: "#123456", secondaryColor: "#654321" })
        .frame.style;
      expect(asked.getPropertyValue("--rs-spot")).toBe("#654321");
    });
  });
});
