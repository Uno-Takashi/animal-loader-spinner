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

  it("follows the conventions shared by all species (cycles of 6, 6 and 2 seconds)", () => {
    expectSpinnerConventions(setup().css, "js", JAPANESE_SKINK_INFO);
    expect(JAPANESE_SKINK_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([6, 6, 2]);
  });

  it('the default behavior is "Tail autotomy" and the default morph is "Juvenile"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tail-autotomy");
    expect(frame.getAttribute("data-morph")).toBe("juvenile");
    expect(svg?.classList.contains("rs-js-b-tail-autotomy")).toBe(true);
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
    expect(frame.getAttribute("data-behavior")).toBe("tail-autotomy");
    expect(frame.getAttribute("data-morph")).toBe("juvenile");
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

    it("FR-014: nothing that must not be drawn (keels, toe pads, tongue, crest, predator, wound)", () => {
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

  describe("Behavior: Tail autotomy", () => {
    it("FR-007: the body darts forward while the shed tail stays where it was", () => {
      const { css } = setup();
      expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-all{animation:rs-js-flee ");
      expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-shed{animation:rs-js-shed ");
      const flee = keyframes(css, "rs-js-flee");
      const shed = keyframes(css, "rs-js-shed");
      // Both are still until 12 % and have moved 8 in opposite directions by 15 %
      expect(flee).toMatch(/^0%,12%\{transform:translateY\(0\);opacity:1\}/);
      expect(shed).toMatch(/^0%,12%\{transform:translate\(0,0\) rotate\(0deg\);opacity:1\}/);
      expect(stops(flee, "translateY(-8px);opacity:1")).toEqual([15, 90]);
      expect(stops(shed, "translate(0,8px)")).toEqual([15]);
      // Both use the same timing function, so the two moves cancel at every moment
      expect(css).toMatch(/rs-js-flee calc\(6s \/ var\(--rs-speed\)\) linear infinite/);
      expect(css).toMatch(/rs-js-shed calc\(6s \/ var\(--rs-speed\)\) linear infinite/);
    });

    it("FR-008: the shed segments thrash only after the separation, later toward the tip, and die down", () => {
      const { css } = setup();
      expect(css).toContain(".rs-js-b-tail-autotomy .rs-js-seg{animation:rs-js-thrash ");
      const thrash = keyframes(css, "rs-js-thrash");
      // Still before the separation and after the thrashing
      expect(thrash).toMatch(/^0%,12%,60%,100%\{transform:rotate\(0deg\)\}/);
      const right = stops(thrash, "rotate(var(--rs-js-a))");
      const left = stops(thrash, "rotate(calc(var(--rs-js-a) * -1))");
      expect(right.length).toBe(6);
      expect(left.length).toBe(6);
      expect(Math.min(...right, ...left)).toBeGreaterThan(12);
      // The last swings get smaller
      expect(thrash).toMatch(/51%\{[^}]*\* \.6\)\)\}54%\{[^}]*\* -\.4\)\)\}57%\{[^}]*\* \.2\)\)\}/);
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
      // The shed tail has faded out after the thrashing has died down
      expect(stops(keyframes(css, "rs-js-shed"), "opacity:0")).toEqual([66, 93]);
    });

    it("FR-009: a regrown tail in the body color grows from the stump after the shed tail is gone", () => {
      const { frame, css } = setup();
      const regrown = frame.querySelectorAll(".rs-js-regen");
      expect(regrown.length).toBe(1);
      // In the body color, not the tail color, with no lines and no gloss
      expect(css).toMatch(/\.rs-js-regen\{fill:var\(--rs-body\)/);
      expect(regrown[0]?.classList.contains("rs-js-tail")).toBe(false);
      expect(regrown[0]?.tagName.toLowerCase()).toBe("path");
      // Not part of what is shed
      expect(frame.querySelector(".rs-js-shed")?.contains(regrown[0] ?? null)).toBe(false);
      // Hidden when motion is stopped, and until the shed tail has started to fade
      expect(css).toMatch(/\.rs-js-regen\{[^}]*transform:scaleY\(0\)\}/);
      const regrow = keyframes(css, "rs-js-regrow");
      expect(regrow).toMatch(/^0%,64%\{transform:scaleY\(0\)\}86%,93%\{transform:scaleY\(1\)\}/);
      // Shorter than the original: it ends at y 77.1, the original at about y 95
      expect(regrown[0]?.getAttribute("d")).toBe(
        "M44.4 61L47.4 74.5A2.6 2.6 0 0 0 52.6 74.5L55.6 61Z",
      );
    });

    it("FR-010: everything is put back only while the whole figure is invisible", () => {
      const { css } = setup();
      const flee = keyframes(css, "rs-js-flee");
      // Invisible from 93 % to 95 %; the body returns in that window
      expect(flee).toContain("93%{transform:translateY(-8px);opacity:0}");
      expect(flee).toContain("95%{transform:translateY(0);opacity:0}");
      expect(flee).toMatch(/100%\{transform:translateY\(0\);opacity:1\}$/);
      // The shed tail and the regrown tail change between the same two moments
      expect(keyframes(css, "rs-js-shed")).toMatch(
        /66%,93%\{[^}]*opacity:0\}95%,100%\{transform:translate\(0,0\) rotate\(0deg\);opacity:1\}$/,
      );
      expect(keyframes(css, "rs-js-regrow")).toMatch(
        /86%,93%\{transform:scaleY\(1\)\}95%,100%\{transform:scaleY\(0\)\}$/,
      );
    });

    it("does not turn the head, curl the tail or swing the limbs", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-js-b-tail-autotomy [^{]*\.rs-js-(head|leg|s1)[,{]/);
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

    it("does not shed the tail, regrow it, fade or move the limbs", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).not.toMatch(/\.rs-js-b-bask [^{]*\.rs-js-(all|shed|regen|leg)[,{]/);
    });
  });

  describe("Behavior: Dart for cover", () => {
    it("FR-012: a burst of swings travels from the head to the tail tip, then everything stops", () => {
      const { css } = setup({ behavior: "dart" });
      expect(css).toContain(
        ".rs-js-b-dart .rs-js-head,.rs-js-b-dart .rs-js-all,.rs-js-b-dart .rs-js-leg,.rs-js-b-dart .rs-js-s1,.rs-js-b-dart .rs-js-seg{animation:rs-js-wig ",
      );
      const wig = keyframes(css, "rs-js-wig");
      // Still for the last 40 % of the cycle
      expect(wig).toMatch(/^0%,60%,100%\{transform:rotate\(0deg\)\}/);
      expect(stops(wig, "* .5))").length).toBe(4);
      expect(stops(wig, "* -.5))").length).toBe(3);
      // The head leads (no delay); the body and limbs, then each tail part, follow 0.05 s apart
      expect(css).not.toMatch(/\.rs-js-b-dart \.rs-js-head\{animation-delay/);
      expect(css).toContain(
        ".rs-js-b-dart .rs-js-all,.rs-js-b-dart .rs-js-leg{animation-delay:calc(-1.95s / var(--rs-speed))}",
      );
      const delays = [
        ...css.matchAll(/\.rs-js-b-dart \.rs-js-s\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays).toEqual([1.9, 1.85, 1.8, 1.75]);
    });

    it("FR-012: the fore and hind limbs swing in opposite directions (diagonal pairs together)", () => {
      const { css } = setup({ behavior: "dart" });
      const amplitude = (name: string) =>
        Number(new RegExp(`\\.rs-js-${name}\\{[^}]*--rs-js-a:(-?\\d+)deg`).exec(css)?.[1]);
      // Seen from above, the same rotation moves the left foot forward and the right foot back
      expect(amplitude("fl")).toBe(40);
      expect(amplitude("fr")).toBe(40);
      expect(amplitude("hl")).toBe(-40);
      expect(amplitude("hr")).toBe(-40);
    });

    it("does not shed the tail, regrow it or fade", () => {
      const { css } = setup({ behavior: "dart" });
      expect(css).not.toMatch(/\.rs-js-b-dart [^{]*\.rs-js-(shed|regen)[,{]/);
      expect(keyframes(css, "rs-js-wig")).not.toContain("opacity");
    });
  });

  it("FR-013: the trunk breathes in every behavior (a rule without a behavior class)", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-js-torso").length).toBe(1);
    expect(css).toMatch(
      /\n\.rs-js-torso\{[^}]*animation:rs-js-breathe calc\(2s \/ var\(--rs-speed\)\)/,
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
      expect(color.style.getPropertyValue("--rs-stripe")).toBe(
        color.style.getPropertyValue("--rs-body"),
      );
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
      expect(juvenile.style.getPropertyValue("--rs-side")).toBe(
        juvenile.style.getPropertyValue("--rs-body"),
      );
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

    it("the color prop replaces the body color in every morph", () => {
      const { frame } = setup({ morph: "adult-female", color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
