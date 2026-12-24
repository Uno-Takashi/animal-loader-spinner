import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  BLUE_TONGUED_SKINK_INFO,
  BlueTonguedSkinkSpinner,
} from "../../src/spinners/BlueTonguedSkink";
import type {
  BlueTonguedSkinkBehavior,
  BlueTonguedSkinkMorph,
} from "../../src/spinners/BlueTonguedSkink";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/011-blue-tongued-skink/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof BlueTonguedSkinkSpinner>[0] = {}) {
  render(<BlueTonguedSkinkSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The bounding box of the end points of a path's segments (M, L, C and A commands, absolute). */
function box(element: Element | null) {
  const xs: number[] = [];
  const ys: number[] = [];
  const d = element?.getAttribute("d") ?? "";
  for (const [, command = "", args = ""] of d.matchAll(/([MLCA])([^MLCAZ]*)/g)) {
    const values = [...args.matchAll(/-?\d*\.?\d+/g)].map((m) => Number(m[0]));
    const size = { M: 2, L: 2, C: 6, A: 7 }[command] ?? 2;
    for (let i = size; i <= values.length; i += size) {
      xs.push(values[i - 2] ?? Number.NaN);
      ys.push(values[i - 1] ?? Number.NaN);
    }
  }
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  return { left, right, top, bottom, width: right - left, height: bottom - top };
}

/** The percentages of the keyframe selector that sets `declaration` (as numbers). */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const list = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return list.split(",").map((v) => Number.parseFloat(v));
}

/** The brightest of the three channels of a `#rrggbb` color. */
function brightest(hex: string): number {
  return Math.max(...[1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)));
}

function channels(hex: string): [number, number, number] {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return [r, g, b];
}

describe("Blue-tongued skink", () => {
  it("the species id is blue-tongued-skink and the spec is 011", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("blue-tongued-skink");
    expect(BLUE_TONGUED_SKINK_INFO.id).toBe("blue-tongued-skink");
    expect(BLUE_TONGUED_SKINK_INFO.spec).toBe("011-blue-tongued-skink");
  });

  it("follows the conventions shared by all species (FR-015: cycles of 4, 4 and 2 seconds)", () => {
    expectSpinnerConventions(setup().css, "bt", BLUE_TONGUED_SKINK_INFO);
    expect(BLUE_TONGUED_SKINK_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 2]);
  });

  it('the default behavior is "Tongue display" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tongue-display");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-bt-b-tongue-display")).toBe(true);
    expect(svg?.classList.contains("rs-bt-m-normal")).toBe(true);
  });

  it.each(BLUE_TONGUED_SKINK_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: BlueTonguedSkinkBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-bt-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("tongue-display");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it("FR-002: four limbs, each shorter than the trunk is tall, and a belly close to the ground", () => {
      const { frame } = setup();
      const legs = frame.querySelectorAll(".rs-bt-leg");
      expect(legs.length).toBe(4);
      const trunk = box(frame.querySelector(".rs-bt-torso .rs-bt-body"));
      expect(trunk.width).toBeGreaterThan(trunk.height * 1.5);
      let soles = 0;
      legs.forEach((leg) => {
        const limb = box(leg.querySelector(".rs-bt-limb"));
        expect(limb.height).toBeLessThan(trunk.height / 2);
        soles = Math.max(soles, limb.bottom);
      });
      // The belly is no more than a few units above the soles of the feet
      expect(soles - trunk.bottom).toBeGreaterThan(0);
      expect(soles - trunk.bottom).toBeLessThan(4);
      // Each near limb is drawn twice, the wide rim first and the limb on top: both are the same
      // path (the far limbs have no rim)
      const rims = frame.querySelectorAll("path.rs-bt-rim");
      expect(rims.length).toBe(2);
      rims.forEach((rim) => {
        expect(rim.nextElementSibling?.classList.contains("rs-bt-limb")).toBe(true);
        expect(rim.nextElementSibling?.getAttribute("d")).toBe(rim.getAttribute("d"));
      });
    });

    it("FR-003: the tail is shorter than the head and trunk together and tapers to the tip", () => {
      const { frame } = setup();
      const tail = box(frame.querySelector(".rs-bt-tail"));
      const head = box(frame.querySelector(".rs-bt-head > .rs-bt-body"));
      expect(tail.width).toBeLessThan(head.right - tail.right);
      // Head to the right (FR-001): the tail starts at the left edge and the head ends at the right
      expect(tail.left).toBeLessThan(10);
      expect(head.right).toBeGreaterThan(85);
      // The head is about as tall as the trunk (a large head)
      const trunk = box(frame.querySelector(".rs-bt-torso .rs-bt-body"));
      const jaw = box(frame.querySelector(".rs-bt-jaw .rs-bt-body"));
      expect(jaw.bottom - head.top).toBeGreaterThan(trunk.height * 0.85);
    });

    it("FR-004: nothing but the smooth body parts is drawn (no spines, frill, beard, casque or crest)", () => {
      const { frame } = setup();
      const used = new Set<string>();
      frame.querySelectorAll("svg [class]").forEach((el) => {
        el.classList.forEach((name) => used.add(name));
      });
      expect([...used].sort()).toEqual(
        [
          "rs-bt-band",
          "rs-bt-body",
          "rs-bt-eye",
          "rs-bt-ff",
          "rs-bt-fh",
          "rs-bt-head",
          "rs-bt-jaw",
          "rs-bt-leg",
          "rs-bt-limb",
          "rs-bt-lip",
          "rs-bt-mouth",
          "rs-bt-nf",
          "rs-bt-nh",
          "rs-bt-rim",
          "rs-bt-streak",
          "rs-bt-tail",
          "rs-bt-tip",
          "rs-bt-tongue",
          "rs-bt-torso",
        ].sort(),
      );
      // The body is made of four filled shapes only: tail, trunk, jaw and upper head
      expect(frame.querySelectorAll(".rs-bt-body").length).toBe(4);
    });

    it("FR-005: cross bands on the back and the tail (taller than wide), and one streak behind the eye", () => {
      const { frame } = setup();
      const bands = frame.querySelectorAll(".rs-bt-band");
      expect(bands.length).toBe(8);
      expect(frame.querySelectorAll(".rs-bt-torso .rs-bt-band").length).toBe(4);
      bands.forEach((band) => {
        const { width, height } = box(band);
        expect(height).toBeGreaterThan(width);
      });
      const streaks = frame.querySelectorAll(".rs-bt-head .rs-bt-streak");
      expect(streaks.length).toBe(1);
      const eye = frame.querySelector(".rs-bt-head .rs-bt-eye");
      expect(box(streaks[0] ?? null).right).toBeLessThan(Number(eye?.getAttribute("cx")));
    });

    it("FR-012: the tail is not part of any moving group and has no motion in any behavior", () => {
      const { frame, css } = setup();
      const tail = frame.querySelector(".rs-bt-tail");
      expect(tail).not.toBeNull();
      expect(tail?.closest(".rs-bt-torso, .rs-bt-head, .rs-bt-leg")).toBeNull();
      expect(css).not.toContain(".rs-bt-tail");
    });
  });

  describe("Behavior: Tongue display", () => {
    it("FR-006: the mouth opens, then the tongue comes out, stays out, goes back in, and then the mouth closes", () => {
      const { frame, css } = setup();
      expect(frame.querySelector(".rs-bt-head .rs-bt-jaw .rs-bt-tongue")).not.toBeNull();
      expect(css).toContain(".rs-bt-b-tongue-display .rs-bt-head{animation:rs-bt-rear ");
      expect(css).toContain(".rs-bt-b-tongue-display .rs-bt-jaw{animation:rs-bt-gape ");
      expect(css).toContain(".rs-bt-b-tongue-display .rs-bt-tongue{animation:rs-bt-show ");

      const gape = keyframes(css, "rs-bt-gape");
      const closed = stops(gape, "transform:rotate(0deg)");
      const open = stops(gape, "transform:rotate(38deg)");
      const show = keyframes(css, "rs-bt-show");
      const hidden = stops(show, "transform:scale(0)");
      const out = stops(show, "transform:scale(1)");
      expect(closed).toEqual([0, 8, 88, 100]);
      expect(open).toEqual([20, 76]);
      expect(hidden).toEqual([0, 20, 76, 100]);
      expect(out).toEqual([30, 66]);

      const [openFrom = Number.NaN, openTo = Number.NaN] = open;
      const [outFrom = Number.NaN, outTo = Number.NaN] = out;
      // The tongue starts to come out only once the mouth is fully open
      expect(hidden[1]).toBeGreaterThanOrEqual(openFrom);
      // The tongue is fully out for at least 30 % of the cycle
      expect(outTo - outFrom).toBeGreaterThanOrEqual(30);
      // The tongue is fully back in before the mouth starts to close
      expect(hidden[2]).toBeLessThanOrEqual(openTo);
      // The head rises (rotates counterclockwise) while the mouth is open
      expect(stops(keyframes(css, "rs-bt-rear"), "transform:rotate(-18deg)")).toEqual([20, 74]);
    });

    it("FR-007: the threat tongue is one broad shape, not a thin fork", () => {
      const { frame, css } = setup();
      const tongues = frame.querySelectorAll(".rs-bt-tongue");
      expect(tongues.length).toBe(1);
      const d = tongues[0]?.getAttribute("d") ?? "";
      // A single closed outline (a fork would need a second tip)
      expect(d.match(/M/g)?.length).toBe(1);
      expect(d.endsWith("Z")).toBe(true);
      const { width, height } = box(tongues[0] ?? null);
      expect(height).toBeGreaterThanOrEqual(4);
      expect(width).toBeGreaterThan(height);
      // Filled with the tongue color, and retracted when motion is stopped
      expect(css).toMatch(/\.rs-bt-tongue\{fill:var\(--rs-tongue\);[^}]*transform:scale\(0\)\}/);
    });

    it("FR-008: the trunk is inflated for the whole time the tongue is out", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bt-b-tongue-display .rs-bt-torso{animation:rs-bt-puff ");
      const puff = keyframes(css, "rs-bt-puff");
      expect(stops(puff, "transform:scaleY(1)")).toEqual([0, 10, 88, 100]);
      const full = stops(puff, "transform:scaleY(1.1)");
      expect(full[0]).toBeLessThanOrEqual(30);
      expect(full.at(-1)).toBeGreaterThanOrEqual(66);
      // Between those it never goes back to the resting height
      for (const [, scale = ""] of puff.matchAll(
        /(?:2[89]|[3-6]\d)%[\d%,]*\{transform:scaleY\(([\d.]+)\)/g,
      )) {
        expect(Number(scale)).toBeGreaterThan(1.05);
      }
    });

    it("FR-009: the mouth gapes only in the behavior that shows the tongue", () => {
      const { css } = setup();
      const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
      expect(rules.match(/animation:rs-bt-gape /g)?.length).toBe(1);
      expect(rules.match(/animation:rs-bt-show /g)?.length).toBe(1);
      // When motion is stopped (no animation), the mouth is closed: the jaw has no transform
      expect(css).toMatch(/\.rs-bt-jaw\{transform-origin:[^;}]+\}/);
    });

    it("does not flick the scenting tongue tip and does not walk", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-bt-b-tongue-display [^{]*\.rs-bt-(tip|leg)[{,]/);
    });
  });

  describe("Behavior: Tongue flick", () => {
    it("FR-010: flicks the tongue tip out and back twice per cycle, and never leaves it out", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      expect(frame.querySelectorAll(".rs-bt-tip").length).toBe(1);
      // The tip belongs to the head, not to the jaw (the mouth stays closed)
      expect(frame.querySelector(".rs-bt-jaw .rs-bt-tip")).toBeNull();
      expect(css).toContain(".rs-bt-b-tongue-flick .rs-bt-tip{animation:rs-bt-flick ");
      const flick = keyframes(css, "rs-bt-flick");
      expect(stops(flick, "transform:scaleX(0)")).toEqual([0, 18, 30, 58, 70, 100]);
      expect(stops(flick, "transform:scaleX(1)")).toEqual([21, 27, 61, 67]);
      // When motion is stopped (no animation), the tongue tip is retracted
      expect(css).toMatch(/\.rs-bt-tip\{[^}]*transform:scaleX\(0\)\}/);
    });

    it("FR-010: does not gape, show the threat tongue, inflate the trunk or walk", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).not.toMatch(/\.rs-bt-b-tongue-flick [^{]*\.rs-bt-(jaw|tongue|torso|leg)[{,]/);
    });
  });

  describe("Behavior: Belly walk", () => {
    it("FR-011: the four limbs swing in diagonal pairs, half a cycle apart", () => {
      const { frame, css } = setup({ behavior: "walk" });
      for (const name of ["nf", "nh", "ff", "fh"]) {
        expect(frame.querySelectorAll(`.rs-bt-leg.rs-bt-${name}`).length).toBe(1);
      }
      expect(css).toContain(
        ".rs-bt-b-walk .rs-bt-leg{animation:rs-bt-step calc(2s / var(--rs-speed)) ",
      );
      // Far fore + near hind are delayed by half of the 2-second cycle; near fore + far hind are
      // not delayed
      const delays = [...css.matchAll(/([^{}]+)\{animation-delay:calc\(-([\d.]+)s/g)];
      expect(delays.length).toBe(1);
      expect(delays[0]?.[1]?.trim()).toBe(".rs-bt-b-walk .rs-bt-ff,.rs-bt-b-walk .rs-bt-nh");
      expect(Number(delays[0]?.[2])).toBe(1);
      // A step: the foot goes back on the ground, and is lifted only on the way forward
      const step = keyframes(css, "rs-bt-step");
      expect(step).toMatch(/^0%,100%\{transform:translateY\(0px\) rotate\(-22deg\)\}/);
      expect(step).toContain("60%{transform:translateY(0px) rotate(22deg)}");
      expect(step).toContain("80%{transform:translateY(-1.6px) rotate(0deg)}");
    });

    it("FR-011: the trunk is not lifted, the mouth does not open and no tongue comes out", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).not.toMatch(/\.rs-bt-b-walk [^{]*\.rs-bt-(jaw|tongue|tip|torso)[{,]/);
    });
  });

  it("the trunk breathes in every behavior (a rule without a behavior class)", () => {
    const { css } = setup();
    expect(css).toMatch(
      /\n\.rs-bt-torso\{[^}]*animation:rs-bt-breathe calc\(2s \/ var\(--rs-speed\)\)/,
    );
  });

  describe("Colors and morphs", () => {
    it("FR-013: Normal is grayish brown with dark brown bands, a pink mouth and a blue tongue", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#ab9a80");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#54443a");
      expect(frame.style.getPropertyValue("--rs-mouth")).toBe("#f09aa5");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("#3a66d6");
      const [r, g, b] = channels(frame.style.getPropertyValue("--rs-tongue"));
      expect(b).toBeGreaterThan(r);
      expect(b).toBeGreaterThan(g);
    });

    it("FR-014: in mono, the body and the tongue are ink, and the bands, edges, eye and mouth are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      for (const token of ["--rs-spot", "--rs-shade", "--rs-eye", "--rs-mouth"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
    });

    it.each(BLUE_TONGUED_SKINK_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: BlueTonguedSkinkMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-bt-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const colors = BLUE_TONGUED_SKINK_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("FR-016: Albino uses no black pigment, has a red eye, and its tongue is pink instead of blue", () => {
      const { frame } = setup({ morph: "albino" });
      for (const token of ["--rs-body", "--rs-spot", "--rs-shade", "--rs-eye"]) {
        const hex = frame.style.getPropertyValue(token);
        expect(brightest(hex), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      const [eyeR, eyeG, eyeB] = channels(frame.style.getPropertyValue("--rs-eye"));
      expect(eyeR).toBeGreaterThan(eyeG * 2);
      expect(eyeR).toBeGreaterThan(eyeB * 2);
      const [r, , b] = channels(frame.style.getPropertyValue("--rs-tongue"));
      expect(r).toBeGreaterThan(b);
    });

    it("FR-017: Hypermelanistic is close to black all over, eye included, but not pure black", () => {
      const { frame } = setup({ morph: "hypermelanistic" });
      for (const token of ["--rs-body", "--rs-spot", "--rs-eye"]) {
        const hex = frame.style.getPropertyValue(token);
        expect(brightest(hex), `${token} ${hex}`).toBeLessThan(0x60);
      }
      expect(brightest(frame.style.getPropertyValue("--rs-body"))).toBeGreaterThan(0x30);
      // The tongue keeps the default blue
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("#3a66d6");
    });

    it("FR-018: a morph changes only the colors (no morph-specific shape or motion rules)", () => {
      expect(setup().css).not.toContain(".rs-bt-m-");
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of BLUE_TONGUED_SKINK_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
