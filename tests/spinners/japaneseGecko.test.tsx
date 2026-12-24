import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { JAPANESE_GECKO_INFO, JapaneseGeckoSpinner } from "../../src/spinners/JapaneseGecko";
import type { JapaneseGeckoBehavior } from "../../src/spinners/JapaneseGecko";
import {
  expectSpinnerConventions,
  expectStrictlyDecreasing,
  keyframes,
  speciesCss,
} from "./helpers";

// The requirements in specs/007-japanese-gecko/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof JapaneseGeckoSpinner>[0] = {}) {
  render(<JapaneseGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The swing amplitude of each part (`--rs-jg-a`). The sign is the direction of the swing. */
function swing(css: string, part: string): number {
  const value = new RegExp(`\\.rs-jg-${part}\\{[^}]*--rs-jg-a:(-?[\\d.]+)deg`).exec(css)?.[1];
  return Number(value ?? Number.NaN);
}

/** The duration in seconds of the motion rule `selector{animation:<name> calc(<s>s / …) …}`. */
function seconds(css: string, selector: string, name: string): number {
  const at = css.indexOf(`${selector}{animation:${name} calc(`);
  if (at < 0) return Number.NaN;
  return Number.parseFloat(css.slice(at + `${selector}{animation:${name} calc(`.length));
}

/** The four limbs in document order: left fore, right fore, left hind, right hind. */
const LIMBS = ["fl", "fr", "hl", "hr"] as const;

/** A rough measure of how vivid a color is (the largest RGB value minus the smallest). */
function chroma(hex: string): number {
  const channels = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return Math.max(...channels) - Math.min(...channels);
}

describe("Schlegel's Japanese gecko", () => {
  it("the species id is japanese-gecko and the spec is 007", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("japanese-gecko");
    expect(JAPANESE_GECKO_INFO.id).toBe("japanese-gecko");
    expect(JAPANESE_GECKO_INFO.spec).toBe("007-japanese-gecko");
  });

  it("FR-011: follows the conventions shared by all species (every behavior has a 4-second cycle)", () => {
    expectSpinnerConventions(setup().css, "jg", JAPANESE_GECKO_INFO);
    expect(JAPANESE_GECKO_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 4]);
  });

  it('the default behavior is "Wall walk" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("wall-walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-jg-b-wall-walk")).toBe(true);
    expect(svg?.classList.contains("rs-jg-m-normal")).toBe(true);
  });

  it.each(JAPANESE_GECKO_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: JapaneseGeckoBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-jg-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("wall-walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Wall walk", () => {
    it("FR-004: goes once around the circle per cycle (at a constant speed)", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-jg-orbit").length).toBe(1);
      expect(css).toContain(
        ".rs-jg-b-wall-walk .rs-jg-orbit{animation:rs-jg-lap calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-jg-lap")).toBe(
        "0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}",
      );
      // The center of rotation is the center of the frame
      expect(css).toMatch(/\.rs-jg-orbit[^{]*\{transform-origin:50px 50px\}/);
    });

    it("FR-005, FR-008: diagonal limbs step together, and the two pairs are half a stride apart", () => {
      const { frame, css } = setup();
      const limbs = [...frame.querySelectorAll(".rs-jg-st")];
      expect(limbs.length).toBe(4);
      LIMBS.forEach((limb, i) => {
        // Two segments (lower, then upper nested in it) and one foot with its toes
        const lower = limbs[i]?.querySelector(`.rs-jg-ik.rs-jg-${limb}1`);
        expect(lower?.querySelector(`.rs-jg-ik.rs-jg-${limb}2`), limb).not.toBeNull();
        expect(limbs[i]?.querySelectorAll(".rs-jg-leg").length, limb).toBe(2);
        expect(limbs[i]?.querySelectorAll(".rs-jg-pad").length, limb).toBe(1);
      });
      // Left fore + right hind are one pair; right fore + left hind are the other (rs-jg-p2)
      expect(limbs.map((limb) => limb.classList.contains("rs-jg-p2"))).toEqual([
        false,
        true,
        true,
        false,
      ]);
      const stride = seconds(css, ".rs-jg-b-wall-walk .rs-jg-st", "rs-jg-plant");
      expect(css).toContain(
        ".rs-jg-b-wall-walk .rs-jg-p2,.rs-jg-b-wall-walk .rs-jg-p2 .rs-jg-ik{animation-delay:calc(-.25s / var(--rs-speed))}",
      );
      expect(stride / 2).toBe(0.25);
      // The segments keep time with their foot
      expect(seconds(css, ".rs-jg-b-wall-walk .rs-jg-ik", "rs-jg-reach")).toBe(stride);
    });

    it("FR-018: a planted foot stays at one place on the wall while the body passes it", () => {
      const { frame, css } = setup();
      const lap = seconds(css, ".rs-jg-b-wall-walk .rs-jg-orbit", "rs-jg-lap");
      const stride = seconds(css, ".rs-jg-b-wall-walk .rs-jg-st", "rs-jg-plant");
      expect(css).toContain(
        ".rs-jg-b-wall-walk .rs-jg-st{animation:rs-jg-plant calc(.5s / var(--rs-speed)) linear infinite}",
      );
      // Planted from 70 % through 100 % = 0 % to 30 % of the stride (60 %), swinging for the rest
      expect(keyframes(css, "rs-jg-plant")).toBe(
        "0%,100%{transform:rotate(0deg)}30%{transform:rotate(-13.5deg);animation-timing-function:ease-in-out}70%{transform:rotate(13.5deg)}",
      );
      // While planted the foot turns backward about the center of the circle exactly as fast as the
      // body goes forward (both linear): 27° in 60 % of a stride = 360° in a lap
      expect(27 / (0.6 * stride)).toBeCloseTo(360 / lap, 9);
      // …so one stride of every foot covers the distance the body travels in one stride
      expect(360 / (lap / stride)).toBe(45);
      // The feet turn about the center of the circle (the frame center seen through rs-jg-pose)
      const pose =
        /\.rs-jg-b-wall-walk \.rs-jg-pose\{transform:translate\(([\d.-]+)px,([\d.-]+)px\) scale\(([\d.]+)\)\}/.exec(
          css,
        );
      const origin = /\.rs-jg-st\{transform-origin:([\d.]+)px ([\d.]+)px\}/.exec(css);
      const [tx, ty, scale] = [Number(pose?.[1]), Number(pose?.[2]), Number(pose?.[3])];
      expect(Number(origin?.[1]) * scale + tx).toBeCloseTo(50, 1);
      expect(Number(origin?.[2]) * scale + ty).toBeCloseTo(50, 1);
      // The toes do not turn with the limb segments, and no limb hangs from a part that swings
      expect(frame.querySelectorAll(".rs-jg-ik .rs-jg-pad").length).toBe(0);
      expect(frame.querySelectorAll(".rs-jg-sw .rs-jg-st, .rs-jg-sw .rs-jg-leg").length).toBe(0);
      expect(frame.querySelectorAll(".rs-jg-st .rs-jg-sw").length).toBe(0);
      // The limbs are drawn under the trunk, which hides where they join it
      const order = [...frame.querySelectorAll(".rs-jg-pose > *")].map((el) => el.classList[0]);
      expect(order).toEqual(["rs-jg-st", "rs-jg-st", "rs-jg-st", "rs-jg-st", "rs-jg-bod"]);
    });

    it("FR-018: each limb segment has a pose for lifting off and one for touching down", () => {
      const { css } = setup();
      expect(keyframes(css, "rs-jg-reach")).toBe(
        "0%,100%{transform:rotate(0deg)}30%{transform:rotate(var(--rs-jg-a));animation-timing-function:ease-in-out}70%{transform:rotate(var(--rs-jg-b))}",
      );
      for (const limb of LIMBS) {
        for (const segment of ["1", "2"]) {
          expect(css, limb + segment).toMatch(
            new RegExp(
              `\\.rs-jg-${limb}${segment}\\{transform-origin:[\\d.]+px [\\d.]+px;--rs-jg-a:-?[\\d.]+deg;--rs-jg-b:-?[\\d.]+deg\\}`,
            ),
          );
        }
      }
    });

    it("SC-001: 8 strides per lap (the stride period is 0.5 seconds), in time with the trunk", () => {
      const { css } = setup();
      expect(css).toContain(
        ".rs-jg-b-wall-walk .rs-jg-sw{animation:rs-jg-step calc(.5s / var(--rs-speed)) ease-in-out infinite;animation-delay:calc(-.375s / var(--rs-speed))}",
      );
      expect(
        seconds(css, ".rs-jg-b-wall-walk .rs-jg-orbit", "rs-jg-lap") /
          seconds(css, ".rs-jg-b-wall-walk .rs-jg-st", "rs-jg-plant"),
      ).toBe(8);
    });

    it("FR-006: the front and rear halves of the body swing in opposite directions (the trunk undulates), and the tail is nested segments that lag more toward the tip", () => {
      const { frame, css } = setup();
      expect(swing(css, "front")).toBe(-swing(css, "rear"));
      const segments = ["t1", "t2", "t3"].map((name) => frame.querySelector(`.rs-jg-${name}`));
      segments.forEach((segment, i) => {
        expect(segment?.classList.contains("rs-jg-sw")).toBe(true);
        if (i > 0) expect(segments[i - 1]?.contains(segment ?? null)).toBe(true);
      });
      const delays = [
        ...css.matchAll(/\.rs-jg-b-wall-walk \.rs-jg-t\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(3);
      expectStrictlyDecreasing(delays);
    });

    it("FR-015: shows neither the tongue nor the prey", () => {
      expect(setup().css).not.toMatch(/\.rs-jg-b-wall-walk [^{]*\.rs-jg-(tongue|moth|wing)/);
    });
  });

  describe("Behavior: Eye lick", () => {
    it("FR-012: licks the left and right eyes once each, half a cycle apart, and never leaves the tongue out", () => {
      const { frame, css } = setup({ behavior: "eye-lick" });
      expect(frame.querySelectorAll(".rs-jg-tongue").length).toBe(2);
      expect(frame.querySelectorAll(".rs-jg-tongue-l, .rs-jg-tongue-r").length).toBe(2);
      expect(css).toContain(".rs-jg-b-eye-lick .rs-jg-tongue{animation:rs-jg-lick calc(4s / ");
      expect(css).toContain(
        ".rs-jg-b-eye-lick .rs-jg-tongue-l{animation-delay:calc(-2s / var(--rs-speed))}",
      );
      // The tongue is out from 12 to 34 % (less than half the cycle)
      const lick = keyframes(css, "rs-jg-lick");
      const hidden =
        /^([\d%,]+)\{transform:scale\(0\) rotate\(0deg\)\}/.exec(lick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "12%", "34%", "100%"]);
      // Every frame writes the same two functions, so each step is interpolated function by function
      const lists = [...lick.matchAll(/transform:([^;}]+)/g)].map((match) => match[1] ?? "");
      expect(lists.length).toBe(3);
      for (const list of lists) expect(list).toMatch(/^scale\([^)]+\) rotate\([^)]+\)$/);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-jg-tongue\{[^}]*transform:scale\(0\)\}/);
    });

    it("FR-012, FR-015: does not go around the circle, does not move the limbs, and does not show the prey", () => {
      const { css } = setup({ behavior: "eye-lick" });
      expect(css).not.toMatch(/\.rs-jg-b-eye-lick [^{]*\.rs-jg-(orbit|sw|moth|wing)/);
      expect(css).not.toMatch(/\.rs-jg-b-eye-lick [^{]*\.rs-jg-(st|ik|bod)\b/);
    });

    it("FR-012: only the part from the neck forward turns toward the side being licked (the front and rear halves that carry the limbs do not rotate)", () => {
      const { frame, css } = setup({ behavior: "eye-lick" });
      // Only the tongue and the head move
      const animated = [...css.matchAll(/\.rs-jg-b-eye-lick ([^{]+)\{animation:/g)].flatMap((m) =>
        (m[1] ?? "").split(",").map((selector) => selector.replace(".rs-jg-b-eye-lick ", "")),
      );
      expect(animated.sort()).toEqual([".rs-jg-head", ".rs-jg-tongue"]);
      // There are no limbs inside the head segment (turning the head does not slide the feet on the
      // wall)
      expect(frame.querySelectorAll(".rs-jg-head .rs-jg-leg, .rs-jg-head .rs-jg-pad").length).toBe(
        0,
      );
      expect(css).toContain(
        ".rs-jg-b-eye-lick .rs-jg-head{animation:rs-jg-turn calc(4s / var(--rs-speed)) ease-in-out infinite}",
      );
    });
  });

  describe("Behavior: Ambush", () => {
    it("FR-013: waits motionless for 70 % of the cycle or more, and pounces just once near the end", () => {
      const { css } = setup({ behavior: "ambush" });
      expect(css).toContain(".rs-jg-b-ambush .rs-jg-bod{animation:rs-jg-pounce calc(4s / ");
      const pounce = keyframes(css, "rs-jg-pounce");
      expect(pounce).toMatch(/^0%,72%,96%,100%\{transform:rotate\(0deg\)\}/);
      // The pounced pose appears in only one place
      expect([...pounce.matchAll(/rotate\((?!0deg)/g)].length).toBe(1);
      // It does not walk while waiting
      expect(css).not.toMatch(/\.rs-jg-b-ambush [^{]*\.rs-jg-(sw|orbit)/);
    });

    it("FR-019: the feet stay on the wall during the pounce, and the limbs follow the body", () => {
      const { frame, css } = setup({ behavior: "ambush" });
      // Only the trunk, head and tail lunge. The limbs are outside that group
      expect(frame.querySelectorAll(".rs-jg-bod").length).toBe(1);
      expect(frame.querySelectorAll(".rs-jg-bod .rs-jg-leg, .rs-jg-bod .rs-jg-pad").length).toBe(0);
      expect(frame.querySelectorAll(".rs-jg-bod .rs-jg-eye").length).toBe(2);
      // Nothing moves the feet
      expect(css).not.toMatch(/\.rs-jg-b-ambush [^{]*\.rs-jg-(st|pad)\b/);
      // The limb segments bend at the same moments as the body lunges
      expect(css).toContain(
        ".rs-jg-b-ambush .rs-jg-ik{animation:rs-jg-lunge calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(css).toContain(
        ".rs-jg-b-ambush .rs-jg-bod{animation:rs-jg-pounce calc(4s / var(--rs-speed)) linear infinite}",
      );
      const stops = (name: string) =>
        [...keyframes(css, name).matchAll(/([\d%,]+)\{/g)].map((m) => m[1]);
      expect(stops("rs-jg-lunge")).toEqual(stops("rs-jg-pounce"));
      expect(keyframes(css, "rs-jg-lunge")).toContain("76%,80%{transform:rotate(var(--rs-jg-a))}");
    });

    it("FR-013: the moth, its prey, appears only in this behavior and disappears at the pounce", () => {
      const { frame, css } = setup({ behavior: "ambush" });
      expect(frame.querySelectorAll(".rs-jg-moth").length).toBe(1);
      // When motion is stopped (no animation), the moth is not shown
      expect(css).toMatch(/\.rs-jg-moth\{opacity:0\}/);
      expect(css).toContain(".rs-jg-b-ambush .rs-jg-moth{animation:rs-jg-flit calc(4s / ");
      const flit = keyframes(css, "rs-jg-flit");
      expect(flit).toMatch(/74%\{opacity:1;/);
      expect(flit).toMatch(/76%,90%\{opacity:0;/);
    });

    it("FR-014: does not catch the prey by extending the tongue", () => {
      expect(setup({ behavior: "ambush" }).css).not.toMatch(/\.rs-jg-b-ambush [^{]*\.rs-jg-tongue/);
    });
  });

  it("FR-007: there are no eyelids and no blinking (the eyes stay two circles and do not move)", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll("circle.rs-jg-eye").length).toBe(2);
    expect(frame.querySelectorAll("[class*='lid']").length).toBe(0);
    expect(css).not.toMatch(/lid|blink/);
    // No motion rule is attached to the eyes themselves
    expect(css).not.toMatch(/\.rs-jg-eye\{[^}]*animation/);
    expect(css).not.toMatch(/\.rs-jg-b-[a-z-]+ [^{]*\.rs-jg-eye/);
  });

  it("FR-002, FR-016: the toes are five wide lines spread in a fan (no sucker-like discs)", () => {
    const { frame, css } = setup();
    const pads = frame.querySelectorAll(".rs-jg-pad");
    expect(pads.length).toBe(4);
    pads.forEach((pad) => {
      expect(pad.tagName.toLowerCase()).toBe("path");
      expect((pad.getAttribute("d") ?? "").match(/M/g)?.length).toBe(5);
    });
    expect(css).toMatch(/\.rs-jg-pad\{fill:none;[^}]*stroke-width:2\.2/);
    // The only circles are the eyes and their bulges (inside the head). No circles or ellipses on
    // the limbs
    const circles = frame.querySelectorAll("svg circle");
    expect(circles.length).toBe(4);
    circles.forEach((circle) => expect(circle.closest(".rs-jg-head")).not.toBeNull());
    expect(frame.querySelectorAll("svg ellipse").length).toBe(0);
  });

  it("FR-016: no wall, window or light is drawn (there is no artwork other than the body and the prey)", () => {
    const { frame } = setup();
    const outside = [...frame.querySelectorAll("svg path, svg circle, svg rect, svg line")].filter(
      (el) => !el.closest(".rs-jg-orbit") && !el.closest(".rs-jg-moth"),
    );
    expect(outside).toEqual([]);
  });

  describe("Colors and morphs", () => {
    it("FR-009: a gray-brown body with a slightly darker pattern (no vivid colors)", () => {
      const { frame } = setup();
      const body = frame.style.getPropertyValue("--rs-body");
      const spot = frame.style.getPropertyValue("--rs-spot");
      expect(body).toBe("#a09382");
      expect(spot).toBe("#7d7162");
      expect(chroma(body)).toBeLessThan(0x30);
      expect(chroma(spot)).toBeLessThan(0x30);
    });

    it("FR-010: in mono, the body is ink, and the pattern and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-017: there is only one morph, the wild type (it has no per-morph rules)", () => {
      const { frame, svg, css } = setup({ morph: "normal" });
      expect(JAPANESE_GECKO_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(frame.getAttribute("data-morph")).toBe("normal");
      expect(svg?.classList.contains("rs-jg-m-normal")).toBe(true);
      expect(css).not.toContain(".rs-jg-m-");
    });

    it("the color prop replaces the body color", () => {
      const { frame } = setup({ color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
