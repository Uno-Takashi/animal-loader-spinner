import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TOKAY_GECKO_INFO, TokayGeckoSpinner } from "../../src/spinners/TokayGecko";
import type { TokayGeckoBehavior, TokayGeckoMorph } from "../../src/spinners/TokayGecko";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/031-tokay-gecko/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof TokayGeckoSpinner>[0] = {}) {
  render(<TokayGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The times (in %) of the keyframe selector that holds the given declaration. */
function timesOf(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const selector = new RegExp(`([\\d%,.]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return selector
    .split(",")
    .filter(Boolean)
    .map((t) => Number.parseFloat(t));
}

/** The value of `--rs-tg-a` (degrees) set on the given class. */
function angleOf(css: string, name: string): number {
  return Number(new RegExp(`\\.rs-tg-${name}\\{[^}]*--rs-tg-a:(-?[\\d.]+)deg`).exec(css)?.[1]);
}

/** The selectors of the rules written under a behavior class. */
function rulesUnder(css: string, behavior: string): string[] {
  return [...css.matchAll(new RegExp(`\\.rs-tg-b-${behavior} ([^{]+)\\{`, "g"))].map(
    (m) => m[1] ?? "",
  );
}

describe("Tokay gecko", () => {
  it("the species id is tokay-gecko and the spec is 031", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("tokay-gecko");
    expect(TOKAY_GECKO_INFO.id).toBe("tokay-gecko");
    expect(TOKAY_GECKO_INFO.spec).toBe("031-tokay-gecko");
  });

  it("follows the conventions shared by all species (cycles of 4, 2 and 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "tg", TOKAY_GECKO_INFO);
    expect(TOKAY_GECKO_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 2, 6]);
  });

  it('the default behavior is "Threat gape" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("gape");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-tg-b-gape")).toBe(true);
    expect(svg?.classList.contains("rs-tg-m-normal")).toBe(true);
  });

  it.each(TOKAY_GECKO_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: TokayGeckoBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-tg-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("gape");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and morph has a Japanese and an English name", () => {
    for (const item of [...TOKAY_GECKO_INFO.behaviors, ...TOKAY_GECKO_INFO.morphs]) {
      expect(item.nameJa.length).toBeGreaterThan(0);
      expect(item.nameEn.length).toBeGreaterThan(0);
    }
  });

  describe("Behavior: Threat gape", () => {
    it("FR-005: the upper head and the lower jaw swing apart around the corner of the mouth", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-tg-hinge").length).toBe(2);
      expect(frame.querySelector(".rs-tg-hinge.rs-tg-head")).not.toBeNull();
      expect(frame.querySelector(".rs-tg-hinge.rs-tg-jaw")).not.toBeNull();
      // The same hinge, opposite directions: the head tips up, the jaw drops
      expect(css).toMatch(/\.rs-tg-head\{transform-origin:68px 45px;/);
      expect(css).toMatch(/\.rs-tg-jaw\{transform-origin:68px 45px;/);
      expect(angleOf(css, "head")).toBeLessThan(0);
      expect(angleOf(css, "jaw")).toBeGreaterThan(0);
      // A wide gape: 40° or more between the jaws
      expect(angleOf(css, "jaw") - angleOf(css, "head")).toBeGreaterThanOrEqual(40);
      expect(css).toContain(".rs-tg-b-gape .rs-tg-hinge{animation:rs-tg-bite ");
    });

    it("FR-005: the mouth is open for more than half of the cycle and closed at the seam", () => {
      const bite = keyframes(setup().css, "rs-tg-bite");
      expect(timesOf(bite, "transform:rotate(0deg)")).toEqual([0, 8, 92, 100]);
      const open = timesOf(bite, "transform:rotate(var(--rs-tg-a))");
      expect(Math.max(...open) - Math.min(...open)).toBeGreaterThan(50);
    });

    it("FR-005: the inside of the mouth is flat until the jaws open, and opens with them", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-tg-maw").length).toBe(1);
      // When motion is stopped (no animation), the mouth is closed
      expect(css).toMatch(/\.rs-tg-maw\{[^}]*transform:scaleY\(0\)\}/);
      const show = keyframes(css, "rs-tg-show");
      expect(timesOf(show, "transform:scaleY(0)")).toEqual([0, 8, 92, 100]);
      expect(css).toContain(".rs-tg-b-gape .rs-tg-maw{animation:rs-tg-show ");
    });

    it("FR-006: it barks twice with the mouth open (the jaws snap wider, the head jerks forward) and raises its front", () => {
      const { frame, css } = setup();
      const barks = [45, 65];
      expect(
        timesOf(keyframes(css, "rs-tg-bite"), "transform:rotate(calc(var(--rs-tg-a) * 1.2))"),
      ).toEqual(barks);
      expect(timesOf(keyframes(css, "rs-tg-show"), "transform:scaleY(1)")).toEqual(barks);
      expect(frame.querySelector(".rs-tg-fore")).not.toBeNull();
      expect(css).toContain(".rs-tg-b-gape .rs-tg-fore{animation:rs-tg-rear ");
      const rear = keyframes(css, "rs-tg-rear");
      expect(timesOf(rear, "transform:rotate(-5deg) translate(2px,0px)")).toEqual(barks);
      expect(timesOf(rear, "transform:rotate(0deg) translate(0px,0px)")).toEqual([0, 8, 92, 100]);
    });

    it("FR-006, FR-010: it does not walk, the throat does not pulse and no sound marks appear", () => {
      const rules = rulesUnder(setup().css, "gape").join(" ");
      expect(rules).not.toMatch(/rs-tg-(leg|wall|stage|throat|sound)/);
    });
  });

  describe("Behavior: Wall walk", () => {
    it("FR-001: the figure is turned upright, with the head at the top", () => {
      expect(setup({ behavior: "wall-walk" }).css).toMatch(
        /\.rs-tg-b-wall-walk \.rs-tg-stage\{transform:[^}]*rotate\(-90deg\)\}/,
      );
    });

    it("FR-007: diagonal limbs move together and the two pairs alternate", () => {
      const { frame, css } = setup({ behavior: "wall-walk" });
      expect(frame.querySelectorAll(".rs-tg-leg").length).toBe(4);
      expect(css).toContain(".rs-tg-b-wall-walk .rs-tg-leg{animation:rs-tg-step ");
      // nf = near fore, fh = far hind, ff = far fore, nh = near hind
      expect(angleOf(css, "nf")).toBe(angleOf(css, "fh"));
      expect(angleOf(css, "ff")).toBe(angleOf(css, "nh"));
      expect(angleOf(css, "nf")).toBe(-angleOf(css, "ff"));
      expect(Math.abs(angleOf(css, "nf"))).toBeGreaterThanOrEqual(15);
    });

    it("FR-008: the fore and hind limbs on the same side do not move together", () => {
      const { css } = setup({ behavior: "wall-walk" });
      expect(angleOf(css, "nf")).not.toBe(angleOf(css, "nh"));
      expect(angleOf(css, "ff")).not.toBe(angleOf(css, "fh"));
    });

    it("FR-007: the wall marks are drawn only here and slide toward the tail", () => {
      const { frame, css } = setup({ behavior: "wall-walk" });
      expect(frame.querySelectorAll(".rs-tg-wall").length).toBe(1);
      // Hidden unless the behavior shows it
      expect(css).toMatch(/\n\.rs-tg-wall\{[^}]*opacity:0\}/);
      expect(css).toContain(".rs-tg-b-wall-walk .rs-tg-wall{opacity:1;animation:rs-tg-scroll ");
      expect(css.match(/rs-tg-wall\{/g)?.length).toBe(2);
      // The line runs from the tail end to the head end, so a growing offset moves the marks
      // toward the tail. One dash period per stride keeps the seam invisible
      expect(frame.querySelector(".rs-tg-wall")?.getAttribute("d")).toBe("M3 75H97");
      expect(css).toMatch(/\.rs-tg-wall\{[^}]*stroke-dasharray:9 7\.5;/);
      expect(keyframes(css, "rs-tg-scroll")).toBe(
        "0%{stroke-dashoffset:0}100%{stroke-dashoffset:16.5}",
      );
    });

    it("FR-007, FR-010: the mouth stays closed, the throat does not pulse and no sound marks appear", () => {
      const rules = rulesUnder(setup({ behavior: "wall-walk" }).css, "wall-walk").join(" ");
      expect(rules).not.toMatch(/rs-tg-(hinge|maw|fore|throat|sound)/);
    });
  });

  describe("Behavior: Call", () => {
    it("FR-009: the throat quivers three times (the cackle), then pulses twice for each of four cries", () => {
      const { frame, css } = setup({ behavior: "call" });
      expect(frame.querySelectorAll(".rs-tg-throat").length).toBe(1);
      expect(css).toContain(".rs-tg-b-call .rs-tg-throat{animation:rs-tg-croak ");
      const croak = keyframes(css, "rs-tg-croak");
      const small = timesOf(croak, "transform:scaleY(1.4)");
      const large = timesOf(croak, "transform:scaleY(1.7)");
      // The cackle comes first, and is smaller than the cries
      expect(small.filter((t) => t < 20)).toEqual([3, 7, 11]);
      expect(large).toEqual([25, 31, 43, 49, 61, 67, 79, 85]);
      expect(Math.min(...large)).toBeGreaterThan(11);
      // Between the two notes of a cry the throat only half relaxes
      expect(small.filter((t) => t > 20)).toEqual([28, 46, 64, 82]);
      // Flat at the seam and between the cries
      expect(timesOf(croak, "transform:scaleY(1)")).toEqual(
        expect.arrayContaining([0, 22, 36, 40, 54, 58, 72, 76, 90, 100]),
      );
    });

    it("FR-009: the mouth opens only slightly at each cry", () => {
      const { css } = setup({ behavior: "call" });
      expect(css).toContain(".rs-tg-b-call .rs-tg-hinge{animation:rs-tg-cry ");
      const cry = keyframes(css, "rs-tg-cry");
      expect(timesOf(cry, "transform:rotate(calc(var(--rs-tg-a) * .25))")).toEqual([
        25, 31, 43, 49, 61, 67, 79, 85,
      ]);
      // During the cackle the jaws only quiver
      expect(timesOf(cry, "transform:rotate(calc(var(--rs-tg-a) * .1))")).toEqual([3, 7, 11]);
      // Never the full gape
      expect(cry).not.toContain("rotate(var(--rs-tg-a))");
      expect(keyframes(css, "rs-tg-peep")).not.toMatch(/scaleY\((1|\.[3-9])/);
    });

    it("FR-009: the sound marks fade in only at the four cries", () => {
      const { frame, css } = setup({ behavior: "call" });
      expect(frame.querySelectorAll(".rs-tg-sound").length).toBe(1);
      // When motion is stopped (no animation), there are no sound marks
      expect(css).toMatch(/\n\.rs-tg-sound\{[^}]*opacity:0\}/);
      expect(css).toContain(".rs-tg-b-call .rs-tg-sound{animation:rs-tg-ring ");
      const ring = keyframes(css, "rs-tg-ring");
      expect(timesOf(ring, "opacity:0;transform:scale(.6)")).toEqual([0, 22, 40, 58, 76]);
      expect(timesOf(ring, "opacity:0;transform:scale(1.15)")).toEqual([36, 54, 72, 90, 100]);
    });

    it("FR-010: the mouth does not gape, the front is not raised and it does not walk", () => {
      const { css } = setup({ behavior: "call" });
      const rules = rulesUnder(css, "call").join(" ");
      expect(rules).not.toMatch(/rs-tg-(fore|leg|wall|stage)/);
      expect(css).not.toMatch(/\.rs-tg-b-call [^{]*\{animation:rs-tg-(bite|show|rear)/);
    });
  });

  it("FR-004: a large eye with a vertical slit pupil, no eyelids and no blinking in any behavior", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-tg-eye").length).toBe(1);
    const pupil = frame.querySelector("ellipse.rs-tg-pupil");
    expect(Number(pupil?.getAttribute("ry"))).toBeGreaterThan(
      Number(pupil?.getAttribute("rx")) * 2,
    );
    expect(frame.querySelector('[class*="lid"]')).toBeNull();
    expect(css).not.toMatch(/lid|blink/);
    // Nothing animates the eye
    expect(css).not.toMatch(/\.rs-tg-(eye|pupil)\{[^}]*animation/);
    expect(css).not.toMatch(/\.rs-tg-b-[a-z-]+ \.rs-tg-(eye|pupil)/);
  });

  it("FR-003: every foot has five wide toes that fan out from one joint (adhesive toe pads, not suckers)", () => {
    const { frame, css } = setup();
    const feet = frame.querySelectorAll(".rs-tg-toe");
    expect(feet.length).toBe(4);
    expect(css).toMatch(/\.rs-tg-toe\{fill:none;[^}]*stroke-width:2\.3;stroke-linecap:round\}/);
    feet.forEach((foot) => {
      expect(foot.tagName.toLowerCase()).toBe("path");
      // Five strokes, each starting again from the joint
      expect(foot.getAttribute("d")?.match(/l/g)?.length).toBe(5);
    });
    // No discs on the toe tips: the only circles are the eye and its socket
    expect(frame.querySelectorAll("circle").length).toBe(2);
  });

  it("FR-011: no tongue, no prey and no other animal is drawn", () => {
    const { frame, css } = setup();
    expect(frame.querySelector('[class*="tongue"]')).toBeNull();
    expect(frame.querySelector('[class*="prey"]')).toBeNull();
    expect(css).not.toMatch(/tongue|prey/);
  });

  describe("Colors and morphs", () => {
    it("FR-012: Normal is a blue-gray body with orange spots", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#6c8cb0");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#ec6a2c");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#d9c46a");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("#e0647a");
    });

    it("FR-013: in mono, the body is ink, the spots, eye and mouth are paper, and the pupil is ink", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-wall")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-pupil")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("var(--rs-paper)");
    });

    it.each(TOKAY_GECKO_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: TokayGeckoMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-tg-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const colors = TOKAY_GECKO_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it.each([["powder-blue"], ["leucistic"]] as const)(
      "FR-015: %s has no spots (they take the body color; in mono they are not cut out)",
      (morph) => {
        const color = setup({ morph }).frame;
        // The spots point at the body token, so they are the body's color whatever it is
        expect(color.style.getPropertyValue("--rs-spot")).toBe("var(--rs-body)");
        document.body.innerHTML = "";
        const mono = setup({ morph, variant: "mono" }).frame;
        expect(mono.style.getPropertyValue("--rs-spot")).toBe("var(--rs-ink)");
        expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      },
    );

    it("FR-016: Granite has near-black spots on gray, with no orange", () => {
      const { frame } = setup({ morph: "granite" });
      const channels = (token: string) => {
        const hex = frame.style.getPropertyValue(token);
        return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
      };
      expect(Math.max(...channels("--rs-spot"))).toBeLessThan(0x50);
      // Gray: the three channels of the body are close to each other
      const body = channels("--rs-body");
      expect(Math.max(...body) - Math.min(...body)).toBeLessThan(0x18);
    });

    it("FR-017: Leucistic has solid dark eyes and an off-white body", () => {
      const { frame } = setup({ morph: "leucistic" });
      expect(frame.style.getPropertyValue("--rs-eye")).toBe(
        frame.style.getPropertyValue("--rs-pupil"),
      );
      const body = frame.style.getPropertyValue("--rs-body");
      expect(body).not.toBe("#ffffff");
      const channels = [1, 3, 5].map((i) => Number.parseInt(body.slice(i, i + 2), 16));
      expect(Math.min(...channels)).toBeGreaterThan(0xc0);
      expect(Math.max(...channels)).toBeLessThan(0xe8);
    });

    it("FR-018: morphs change only the palette (no morph rules in the CSS)", () => {
      expect(setup().css).not.toMatch(/rs-tg-m-/);
    });

    it("the color prop replaces the body color in every morph, and nothing keeps the morph's own body color", () => {
      for (const morph of TOKAY_GECKO_INFO.morphs) {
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
      // FR-015: Powder Blue and Leucistic still have no spots. secondaryColor replaces them (the
      // consumer asked for that color)
      for (const morph of ["powder-blue", "leucistic"] as const) {
        document.body.innerHTML = "";
        const plain = setup({ morph, color: "#123456" }).frame.style;
        expect(plain.getPropertyValue("--rs-spot"), morph).toBe("var(--rs-body)");
        document.body.innerHTML = "";
        const asked = setup({ morph, color: "#123456", secondaryColor: "#654321" }).frame.style;
        expect(asked.getPropertyValue("--rs-spot"), morph).toBe("#654321");
      }
    });
  });
});
