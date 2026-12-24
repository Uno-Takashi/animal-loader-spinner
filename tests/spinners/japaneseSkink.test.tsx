import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { JAPANESE_SKINK_INFO, JapaneseSkinkSpinner } from "../../src/spinners/JapaneseSkink";
import type { JapaneseSkinkBehavior, JapaneseSkinkMorph } from "../../src/spinners/JapaneseSkink";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/017-japanese-skink/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with stills captured at fixed
// times and with the videos and stills attached to the PR.

function setup(props: Parameters<typeof JapaneseSkinkSpinner>[0] = {}) {
  render(<JapaneseSkinkSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The percentages of the keyframe whose declarations contain `needle`. */
function stops(body: string, needle: string): number[] {
  for (const [, selector = "", declarations = ""] of body.matchAll(/([\d.%,]+)\{([^{}]*)\}/g)) {
    if (declarations.includes(needle)) return selector.split(",").map((v) => Number.parseFloat(v));
  }
  return [];
}

describe("Japanese five-lined skink", () => {
  it("the species id is japanese-skink and the spec is 017", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("japanese-skink");
    expect(JAPANESE_SKINK_INFO.id).toBe("japanese-skink");
    expect(JAPANESE_SKINK_INFO.spec).toBe("017-japanese-skink");
    expect(JAPANESE_SKINK_INFO.scientificName).toBe("Plestiodon japonicus");
  });

  it("follows the conventions shared by all species (cycles of 3, 6 and 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "js", JAPANESE_SKINK_INFO);
    expect(JAPANESE_SKINK_INFO.behaviors.map((b) => b.id)).toEqual([
      "dart",
      "tail-autotomy",
      "bask",
    ]);
    expect(JAPANESE_SKINK_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([3, 6, 6]);
  });

  it('the default behavior is "Dart for cover" and the default morph is "Juvenile"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("dart");
    expect(frame.getAttribute("data-morph")).toBe("juvenile");
    expect(svg?.classList.contains("rs-js-b-dart")).toBe(true);
    expect(svg?.classList.contains("rs-js-m-juvenile")).toBe(true);
  });

  it.each(JAPANESE_SKINK_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: JapaneseSkinkBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-js-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("dart");
    expect(frame.getAttribute("data-morph")).toBe("juvenile");
  });

  it("FR-021: no behavior fades the figure as a whole; only the shed tail ever changes opacity", () => {
    const { frame, css } = setup();
    const fading = [...css.matchAll(/@keyframes (rs-js-[\w-]+)\{((?:[^{}]*\{[^{}]*\})*)\}/g)]
      .filter(([, , body = ""]) => body.includes("opacity"))
      .map(([, name]) => name);
    expect(fading).toEqual(["rs-js-fade"]);
    // That keyframes rule is used by one group alone, and only in "Tail autotomy"
    expect(css.match(/animation:rs-js-fade /g)?.length).toBe(1);
    expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-fade{animation:rs-js-fade ");
    // That group is inside the shed tail, which is a part of the figure, not the figure
    const groups = frame.querySelectorAll(".rs-js-fade");
    expect(groups.length).toBe(1);
    expect(frame.querySelector(".rs-js-shed")?.contains(groups[0] ?? null)).toBe(true);
    expect(frame.querySelector(".rs-js-shed")?.querySelector(".rs-js-body")).toBeNull();
    expect(frame.querySelectorAll(".rs-js-all").length).toBe(1);
    expect(frame.querySelector(".rs-js-all")?.querySelector(".rs-js-torso")).not.toBeNull();
  });

  it("every behavior and morph has a Japanese and an English name", () => {
    for (const behavior of JAPANESE_SKINK_INFO.behaviors) {
      expect(behavior.nameJa.length).toBeGreaterThan(0);
      expect(behavior.nameEn).toMatch(/^[A-Z][A-Za-z -]+$/);
      expect(behavior.descriptionJa.length).toBeGreaterThan(0);
      expect(behavior.descriptionEn).toMatch(/^[A-Z]/);
    }
    for (const morph of JAPANESE_SKINK_INFO.morphs) {
      expect(morph.nameJa.length).toBeGreaterThan(0);
      expect(morph.nameEn).toMatch(/^[A-Z][A-Za-z -]+$/);
    }
  });

  describe("Shape", () => {
    it("FR-003/FR-007: the tail is a stump on the body plus a shed part of 3 nested segments", () => {
      const { frame } = setup();
      const stump = frame.querySelector(".rs-js-s1");
      const shed = frame.querySelector(".rs-js-shed");
      expect(stump).not.toBeNull();
      expect(shed).not.toBeNull();
      // The shed part hangs from the stump, and the stump itself is not part of it
      expect(stump?.contains(shed)).toBe(true);
      expect(stump?.classList.contains("rs-js-seg")).toBe(false);
      const segments = frame.querySelectorAll(".rs-js-seg");
      expect(segments.length).toBe(3);
      segments.forEach((segment, i) => {
        expect(shed?.contains(segment)).toBe(true);
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      // Stump and segments are all in the tail color
      expect(frame.querySelectorAll(".rs-js-tail").length).toBe(4);
    });

    it("FR-004: the toes are thin lines whose tips do not widen (no adhesive toe pads)", () => {
      const { frame, css } = setup();
      const toes = frame.querySelectorAll(".rs-js-toe");
      expect(toes.length).toBe(4);
      expect(css).toMatch(/\.rs-js-toe\{fill:none;[^}]*stroke-width:1\.2/);
      toes.forEach((toe) => {
        expect(toe.tagName.toLowerCase()).toBe("path");
        // Five toes on each foot
        expect(toe.getAttribute("d")?.match(/M/g)?.length).toBe(5);
      });
      // The limbs are four groups that can swing
      expect(frame.querySelectorAll(".rs-js-leg").length).toBe(4);
    });

    it("FR-005: the gloss is small highlights on the snout and along the tail", () => {
      const { frame, css } = setup();
      const highlights = frame.querySelectorAll(".rs-js-shine");
      expect(highlights.length).toBe(3);
      expect(frame.querySelector(".rs-js-head .rs-js-shine")).not.toBeNull();
      expect(frame.querySelectorAll(".rs-js-seg .rs-js-shine").length).toBe(2);
      expect(css).toMatch(/\.rs-js-shine\{fill:none;stroke:var\(--rs-shine\)/);
    });

    it("FR-006: five lines run along the trunk, and the inner two continue onto the head", () => {
      const { frame } = setup();
      const trunk = frame.querySelector(".rs-js-torso .rs-js-stripe");
      expect(trunk?.getAttribute("d")?.match(/M/g)?.length).toBe(5);
      const head = frame.querySelector(".rs-js-head .rs-js-stripe");
      expect(head?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      // No lines on the tail
      expect(frame.querySelector(".rs-js-s1 .rs-js-stripe")).toBeNull();
    });

    it("FR-014: nothing that must not be drawn (keels, toe pads, tongue, crest, predator, wound, regrowth)", () => {
      const { frame, css } = setup();
      for (const name of [
        "keel",
        "pad",
        "tongue",
        "crest",
        "frill",
        "blood",
        "wound",
        "predator",
        // No tail grows back within the scene
        "regen",
        "regrow",
      ]) {
        expect(frame.querySelector(`[class*="rs-js-${name}"]`), name).toBeNull();
        expect(css, name).not.toContain(`rs-js-${name}`);
      }
      // The only circles are the two eyes (no round toe tips)
      const circles = frame.querySelectorAll("circle");
      expect(circles.length).toBe(2);
      circles.forEach((circle) => expect(circle.classList.contains("rs-js-eye")).toBe(true));
      expect(frame.querySelectorAll("ellipse").length).toBe(0);
    });
  });

  describe("Behavior: Dart for cover (default)", () => {
    it("FR-012: goes once round a circle per cycle, at a constant speed, without a stop", () => {
      const { css } = setup();
      expect(css).toContain(
        ".rs-js-b-dart .rs-js-all{animation:rs-js-lap calc(3s / var(--rs-speed)) linear infinite}",
      );
      // One full turn about the middle of the frame, with nothing between the two ends (no pause)
      expect(css).toContain(".rs-js-all{transform-origin:50px 50px}");
      expect(keyframes(css, "rs-js-lap")).toBe(
        "0%{transform:rotate(0deg) translateX(-30px) rotate(10deg) scale(-.66,.66)}100%{transform:rotate(360deg) translateX(-30px) rotate(10deg) scale(-.66,.66)}",
      );
    });

    it("FR-012: a winding travels from the head to the tail tip, all the time", () => {
      const { css } = setup();
      expect(css).toContain(
        ".rs-js-b-dart .rs-js-head,.rs-js-b-dart .rs-js-bod,.rs-js-b-dart .rs-js-leg{animation:rs-js-wig calc(.2s / var(--rs-speed)) ease-in-out infinite}",
      );
      expect(css).toContain(
        ".rs-js-b-dart .rs-js-s1,.rs-js-b-dart .rs-js-seg{animation:rs-js-sway calc(.2s / var(--rs-speed)) ease-in-out infinite}",
      );
      // A plain swing with no rest in it
      expect(keyframes(css, "rs-js-wig")).toBe(
        "0%,100%{transform:rotate(calc(var(--rs-js-a) * .5))}50%{transform:rotate(calc(var(--rs-js-a) * -.5))}",
      );
      // The tail swings less, about a curve that is deeper toward the inside of the circle
      expect(keyframes(css, "rs-js-sway")).toBe(
        "0%,100%{transform:rotate(calc(var(--rs-js-a) * .4))}50%{transform:rotate(0deg)}",
      );
      // The head leads (no delay); the body and limbs, then each tail part, follow 0.025 s apart
      expect(css).not.toMatch(/\.rs-js-b-dart \.rs-js-head\{animation-delay/);
      expect(css).toContain(
        ".rs-js-b-dart .rs-js-bod,.rs-js-b-dart .rs-js-leg{animation-delay:calc(-.175s / var(--rs-speed))}",
      );
      const delays = [
        ...css.matchAll(/\.rs-js-b-dart \.rs-js-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays).toEqual([0.15, 0.125, 0.1, 0.075]);
    });

    it("FR-012: the stride matches the travel, so that the feet do not slide", () => {
      const { css } = setup();
      const lap = Number(/rs-js-lap calc\(([\d.]+)s/.exec(css)?.[1]);
      const stride = Number(/rs-js-wig calc\(([\d.]+)s/.exec(css)?.[1]);
      const swing = Number(/\.rs-js-fl\{[^}]*--rs-js-a:(\d+)deg/.exec(css)?.[1]);
      // The figure covers this much of the circle (radius 30) during one step (half a stride)
      const travel = (2 * Math.PI * 30 * stride) / lap / 2;
      // A foot, 11 from the shoulder at 0.66 of its size, sweeps this much in one step
      const sweep = 2 * 11 * 0.66 * Math.sin(((swing / 2) * Math.PI) / 180);
      expect(sweep / travel).toBeGreaterThan(0.9);
      expect(sweep / travel).toBeLessThan(1.1);
    });

    it("FR-012: the fore and hind limbs swing in opposite directions (diagonal pairs together)", () => {
      const { css } = setup();
      const amplitude = (name: string) =>
        Number(new RegExp(`\\.rs-js-${name}\\{[^}]*--rs-js-a:(-?\\d+)deg`).exec(css)?.[1]);
      // Seen from above, the same rotation moves the left foot forward and the right foot back
      expect(amplitude("fl")).toBe(52);
      expect(amplitude("fr")).toBe(52);
      expect(amplitude("hl")).toBe(-52);
      expect(amplitude("hr")).toBe(-52);
    });

    it("the whole figure is one group for the travel, with the winding on a group inside it", () => {
      const { frame } = setup();
      const all = frame.querySelector(".rs-js-all");
      const body = frame.querySelector(".rs-js-bod");
      expect(body?.parentElement).toBe(all);
      for (const part of [".rs-js-head", ".rs-js-torso", ".rs-js-s1", ".rs-js-leg"]) {
        expect(body?.querySelector(part), part).not.toBeNull();
      }
    });

    it("does not shed the tail", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-js-b-dart [^{]*\.rs-js-shed[,{]/);
      expect(keyframes(css, "rs-js-lap")).not.toContain("opacity");
      expect(keyframes(css, "rs-js-wig")).not.toContain("opacity");
      expect(keyframes(css, "rs-js-sway")).not.toContain("opacity");
    });
  });

  describe("Behavior: Tail autotomy", () => {
    it("FR-007: the body darts out of the frame while the shed tail stays where it was", () => {
      const { css } = setup({ behavior: "tail-autotomy" });
      expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-all{animation:rs-js-pass ");
      expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-shed{animation:rs-js-shed ");
      const pass = keyframes(css, "rs-js-pass");
      const shed = keyframes(css, "rs-js-shed");
      // The figure stands from 93 % through 14 % (1.26 s), and has moved 54 up on screen by 20 %
      expect(stops(pass, "translateY(-12px) scale(.75)")).toEqual([0, 14, 93, 100]);
      expect(stops(pass, "translateY(-66px) scale(.75)")).toEqual([20]);
      // The shed tail is attached until 14 % and has moved 72 down inside the figure by 20 %:
      // 72 × 0.75 = 54, so on screen it has not moved
      expect(shed).toMatch(/^0%,14%,84\.5%,100%\{transform:translate\(0,0\) rotate\(0deg\)\}/);
      expect(stops(shed, "translate(0,72px) rotate(-12deg)")).toEqual([20]);
      expect(72 * 0.75).toBe(66 - 12);
      // Both use the same timing function, so the two moves cancel at every moment
      expect(css).toMatch(/rs-js-pass calc\(6s \/ var\(--rs-speed\)\) linear infinite/);
      expect(css).toMatch(/rs-js-shed calc\(6s \/ var\(--rs-speed\)\) linear infinite/);
      // By then the whole figure is above the frame: its lowest part, the end of the stump
      // (y 63.2), is at 50 + (63.2 - 50) × 0.75 - 66 on screen
      expect(50 + (63.2 - 50) * 0.75 - 66).toBeLessThan(0);
    });

    it("FR-008: the shed segments thrash only after the separation, later toward the tip, and die down", () => {
      const { css } = setup({ behavior: "tail-autotomy" });
      expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-seg{animation:rs-js-thrash ");
      const thrash = keyframes(css, "rs-js-thrash");
      // Still while the figure stands, and once the thrashing and the last twitch are over
      expect(thrash).toMatch(/^0%,14%,62%,66%,72%,85%,93%,100%\{transform:rotate\(0deg\)\}/);
      const right = stops(thrash, "rotate(var(--rs-js-a))");
      const left = stops(thrash, "rotate(calc(var(--rs-js-a) * -1))");
      expect(right.length).toBe(6);
      expect(left.length).toBe(6);
      expect(Math.min(...right, ...left)).toBeGreaterThan(14);
      expect(Math.max(...right, ...left)).toBeLessThan(62);
      // The last swings get smaller, and one small twitch follows after a rest
      expect(thrash).toMatch(/53%\{[^}]*\* \.6\)\)\}56%\{[^}]*\* -\.4\)\)\}59%\{[^}]*\* \.2\)\)\}/);
      expect(stops(thrash, "* .3))")).toEqual([69]);
      // While the figure runs in, the attached tail only winds gently (0.15 of the thrash)
      expect(stops(thrash, "* .15))")).toEqual([87, 91]);
      expect(stops(thrash, "* -.15))")).toEqual([89]);
      // Delay: the farther toward the tip, the later (a negative delay just under one cycle)
      const delays = [
        ...css.matchAll(/\.rs-js-b-tail-autotomy \.rs-js-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays).toEqual([5.97, 5.94]);
      // The swing grows toward the tip
      const amplitudes = [2, 3, 4].map((n) =>
        Number(new RegExp(`\\.rs-js-s${n}\\{[^}]*--rs-js-a:(\\d+)deg`).exec(css)?.[1]),
      );
      expect([...amplitudes].sort((a, b) => a - b)).toEqual(amplitudes);
      // The shed tail comes to rest (60 %; the last twitch ends at 72 %), and only then fades
      // (78–84 %)
      const shed = keyframes(css, "rs-js-shed");
      expect(shed).toContain(
        "60%{transform:translate(0,72px) rotate(-3deg);animation-timing-function:steps(1)}",
      );
      expect(shed).not.toContain("opacity");
      expect(keyframes(css, "rs-js-fade")).toBe(
        "0%,78%,85%,100%{opacity:1}84%{opacity:0;animation-timing-function:steps(1)}",
      );
    });

    it("FR-009: one pass per cycle: in from the bottom, a stop, out through the top", () => {
      const { frame, css } = setup({ behavior: "tail-autotomy" });
      const pass = keyframes(css, "rs-js-pass");
      // Enters from below the frame: the head top (y 10) starts at 50 - 40 × 0.75 + 82
      expect(stops(pass, "translateY(82px) scale(.75)")).toEqual([81]);
      expect(50 + (10 - 50) * 0.75 + 82).toBeGreaterThan(100);
      // The head and the limbs move only while the figure travels, one step per 1 % (0.06 s)
      expect(css).toContain(
        ".rs-js-b-tail-autotomy .rs-js-head,.rs-js-b-tail-autotomy .rs-js-leg{animation:rs-js-scurry ",
      );
      const scurry = keyframes(css, "rs-js-scurry");
      expect(scurry).toMatch(/^0%,14%,20%,81%,93%,100%\{transform:rotate\(0deg\)\}/);
      expect(stops(scurry, "* .5))")).toEqual([15, 17, 19, 82, 84, 86, 88, 90, 92]);
      expect(stops(scurry, "* -.5))")).toEqual([16, 18, 83, 85, 87, 89, 91]);
      // The steps are about as long as the sweep of a foot (11 from the shoulder at 0.75 of its
      // size, ±26°), so the feet do not slide: 94 in 12 steps coming in, 54 in 6 steps going out
      const sweep = 2 * 11 * 0.75 * Math.sin((26 * Math.PI) / 180);
      expect(94 / 12 / sweep).toBeGreaterThan(0.8);
      expect(94 / 12 / sweep).toBeLessThan(1.3);
      expect(54 / 6 / sweep).toBeLessThan(1.3);
      // No tail grows back
      expect(frame.querySelector(".rs-js-regen")).toBeNull();
      expect(css).not.toContain("scaleY");
    });

    it("FR-010: repeats without a whole-figure fade, and the shed tail is never seen reattaching", () => {
      const { css } = setup({ behavior: "tail-autotomy" });
      const pass = keyframes(css, "rs-js-pass");
      // The figure never changes opacity
      expect(pass).not.toContain("opacity");
      // From the top it goes below the frame in one step, at 81 %, not by moving through the frame
      expect(pass).toContain(
        "20%{transform:translateY(-66px) scale(.75);animation-timing-function:steps(1)}81%{",
      );
      // The frame is never empty: the shed tail is still fading (78–84 %) when the head of the
      // next pass crosses the bottom edge (81 %). Meanwhile the shed tail keeps its place on
      // screen: the figure is 66 + 82 lower than when it left, and the shed tail that much higher
      // inside it (÷ 0.75); three steps later the figure has come up 94 × 3 / 12
      const shed = keyframes(css, "rs-js-shed");
      expect(shed).toContain(
        "81%{transform:translate(0,-125.33px) rotate(-3deg)}84%{transform:translate(0,-94px) rotate(-3deg);animation-timing-function:steps(1)}",
      );
      expect(72 - (66 + 82) / 0.75).toBeCloseTo(-125.33, 2);
      expect(-125.33 + (94 * 3) / 12 / 0.75).toBeCloseTo(-94, 1);
      // The shed tail is put back on the stump (84.5 %) while it is invisible (84–85 %)
      const fade = keyframes(css, "rs-js-fade");
      expect(stops(fade, "opacity:0")).toEqual([84]);
      expect(stops(fade, "opacity:1")).toContain(85);
      expect(stops(shed, "translate(0,0) rotate(0deg)")).toContain(84.5);
      // When it shows again, at 85 %, the figure has come up 94 × 4 / 12 from 82: the top of the
      // shed part (y 58.8) is still below the bottom edge of the frame
      const y = 82 - (94 * 4) / 12;
      expect(50 + (58.8 - 50) * 0.75 + y).toBeGreaterThan(100);
    });

    it("does not go round the circle, wind the body or curl the tail", () => {
      const { css } = setup({ behavior: "tail-autotomy" });
      expect(css).not.toMatch(/\.rs-js-b-tail-autotomy [^{]*\.rs-js-(bod|s1)[,{]/);
      expect(css).not.toMatch(
        /\.rs-js-b-tail-autotomy [^{]*animation:rs-js-(lap|wig|sway|look|curl) /,
      );
    });
  });

  describe("Behavior: Bask", () => {
    it("FR-011: turns the head to each side once and curls the tail slowly", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).toContain(".rs-js-b-bask .rs-js-head{animation:rs-js-look ");
      const look = keyframes(css, "rs-js-look");
      expect(look).toMatch(/^0%,15%,85%,100%\{transform:rotate\(0deg\)\}/);
      expect(look).toContain("{transform:rotate(-14deg)}");
      expect(look).toContain("{transform:rotate(12deg)}");
      expect(css).toContain(
        ".rs-js-b-bask .rs-js-s1,.rs-js-b-bask .rs-js-seg{animation:rs-js-curl ",
      );
      // A fraction of the thrash amplitude (it straightens the resting curve, then deepens it),
      // later toward the tip
      expect(keyframes(css, "rs-js-curl")).toBe(
        "0%,100%{transform:rotate(calc(var(--rs-js-a) * -.35))}50%{transform:rotate(calc(var(--rs-js-a) * .2))}",
      );
      const delays = [
        ...css.matchAll(/\.rs-js-b-bask \.rs-js-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays).toEqual([5.6, 5.2, 4.8]);
    });

    it("does not travel, shed the tail, fade or move the limbs", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).not.toMatch(/\.rs-js-b-bask [^{]*\.rs-js-(all|bod|shed|leg)[,{]/);
    });
  });

  it("FR-013: the trunk breathes in every behavior (a rule without a behavior class)", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-js-torso").length).toBe(1);
    expect(css).toMatch(
      /\n\.rs-js-torso\{[^}]*animation:rs-js-breathe calc\(3s \/ var\(--rs-speed\)\)/,
    );
  });

  describe("Colors and morphs", () => {
    it("FR-015: the juvenile is dark brown-black with golden lines and a blue tail", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#54433a");
      expect(frame.style.getPropertyValue("--rs-stripe")).toBe("#ecc65c");
      expect(frame.style.getPropertyValue("--rs-tail")).toBe("#2c8fe8");
      // Blue: the blue channel is the strongest
      const tail = frame.style.getPropertyValue("--rs-tail");
      const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(tail.slice(i, i + 2), 16));
      expect(b).toBeGreaterThan(r);
      expect(b).toBeGreaterThan(g);
    });

    it("FR-016: in mono, the body, tail and flank band are ink; the lines, eyes and gloss are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tail")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-side")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-shine")).toBe("var(--rs-paper)");
    });

    it.each(JAPANESE_SKINK_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: JapaneseSkinkMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-js-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const colors = JAPANESE_SKINK_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("FR-018: the adult male has no lines (not cut out in mono either) and no blue tail", () => {
      const color = setup({ morph: "adult-male" }).frame;
      // The lines point at the body token, so they are the body's color whatever it is
      expect(color.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-body)");
      const tail = color.style.getPropertyValue("--rs-tail");
      const [r = 0, , b = 0] = [1, 3, 5].map((i) => Number.parseInt(tail.slice(i, i + 2), 16));
      expect(r).toBeGreaterThan(b);
      document.body.innerHTML = "";
      const mono = setup({ morph: "adult-male", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-018: the adult female keeps the lines, and the blue of her tail has faded", () => {
      const color = setup({ morph: "adult-female" }).frame;
      expect(color.style.getPropertyValue("--rs-stripe")).not.toBe(
        color.style.getPropertyValue("--rs-body"),
      );
      const tail = color.style.getPropertyValue("--rs-tail");
      const [r = 0, , b = 0] = [1, 3, 5].map((i) => Number.parseInt(tail.slice(i, i + 2), 16));
      expect(r).toBeGreaterThan(b);
      document.body.innerHTML = "";
      const mono = setup({ morph: "adult-female", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-paper)");
    });

    it("FR-019: the adults have a dark band along each flank; the juvenile's flanks are the body color", () => {
      const juvenile = setup().frame;
      expect(juvenile.querySelectorAll(".rs-js-torso .rs-js-side").length).toBe(1);
      // The band points at the body token, so it is the body's color whatever it is
      expect(juvenile.style.getPropertyValue("--rs-side")).toBe("var(--rs-body)");
      for (const morph of ["adult-female", "adult-male"] as const) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph });
        expect(frame.style.getPropertyValue("--rs-side")).toBe("#5f4230");
        expect(frame.style.getPropertyValue("--rs-side")).not.toBe(
          frame.style.getPropertyValue("--rs-body"),
        );
      }
    });

    it("FR-020: a morph changes neither the shape nor the motion", () => {
      const markup = JAPANESE_SKINK_INFO.morphs.map((m) => {
        const { svg, css } = setup({ morph: m.id });
        const shape = [...(svg?.querySelectorAll("path,circle") ?? [])]
          .map(
            (el) => `${el.getAttribute("class")}:${el.getAttribute("d") ?? el.getAttribute("r")}`,
          )
          .join("|");
        document.body.innerHTML = "";
        return `${shape}\n${css}`;
      });
      expect(new Set(markup).size).toBe(1);
      // No rule depends on the morph
      expect(markup[0]).not.toContain("rs-js-m-");
    });

    it("the color prop replaces the body color in every morph, and nothing keeps the morph's own body color", () => {
      for (const morph of JAPANESE_SKINK_INFO.morphs) {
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
      // FR-019: the juvenile still has no flank band. FR-018: the adult male still has no lines;
      // secondaryColor replaces them (the consumer asked for that color)
      document.body.innerHTML = "";
      const juvenile = setup({ color: "#123456" }).frame.style;
      expect(juvenile.getPropertyValue("--rs-side")).toBe("var(--rs-body)");
      document.body.innerHTML = "";
      const male = setup({ morph: "adult-male", color: "#123456" }).frame.style;
      expect(male.getPropertyValue("--rs-stripe")).toBe("var(--rs-body)");
      document.body.innerHTML = "";
      const asked = setup({ morph: "adult-male", color: "#123456", secondaryColor: "#654321" })
        .frame.style;
      expect(asked.getPropertyValue("--rs-stripe")).toBe("#654321");
    });
  });
});
