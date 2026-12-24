import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CORN_SNAKE_INFO, CornSnakeSpinner } from "../../src/spinners/CornSnake";
import type { CornSnakeBehavior, CornSnakeMorph } from "../../src/spinners/CornSnake";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/005-corn-snake/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof CornSnakeSpinner>[0] = {}) {
  render(<CornSnakeSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** Turns `#rrggbb` into three numbers: red, green and blue. */
function channels(hex: string): [number, number, number] {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/**
 * For the lines on the track (body and blotches), the length from the head backward (`--rs-cs-o`)
 * and the width. In the order written in the CSS.
 */
function lines(css: string, name: string): { width: number; length: number }[] {
  return [
    ...css.matchAll(
      new RegExp(`\\.rs-cs-${name}\\{stroke-width:([\\d.]+);--rs-cs-o:([\\d.]+)px\\}`, "g"),
    ),
  ].map((m) => ({ width: Number(m[1]), length: Number(m[2]) }));
}

const TOKENS = ["--rs-body", "--rs-blotch", "--rs-edge", "--rs-eye", "--rs-tongue"] as const;

describe("Corn snake", () => {
  it("the species id is corn-snake and the spec is 005", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("corn-snake");
    expect(CORN_SNAKE_INFO.id).toBe("corn-snake");
    expect(CORN_SNAKE_INFO.spec).toBe("005-corn-snake");
  });

  it("follows the conventions shared by all species (every behavior has a 4-second cycle)", () => {
    expectSpinnerConventions(setup().css, "cs", CORN_SNAKE_INFO);
    expect(CORN_SNAKE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4]);
  });

  it('the default behavior is "Slither" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("slither");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-cs-b-slither")).toBe(true);
    expect(svg?.classList.contains("rs-cs-m-normal")).toBe(true);
  });

  it.each(CORN_SNAKE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: CornSnakeBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-cs-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("slither");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it("FR-004: the body, blotches, head and tail tip share one track", () => {
      const { frame, css } = setup();
      const onTrack = [...frame.querySelectorAll(".rs-cs-ln")];
      expect(onTrack.length).toBeGreaterThanOrEqual(10);
      const track = onTrack[0]?.getAttribute("d") ?? "";
      expect(track.endsWith("Z")).toBe(true);
      for (const line of onTrack) {
        expect(line.getAttribute("d")).toBe(track);
        // The length is normalized to 100 (line lengths and offsets can be written as a fraction of
        // the track)
        expect(line.getAttribute("pathLength")).toBe("100");
      }
      // The head and the tail tip ride on the same track
      expect(css).toContain(`.rs-cs-on{offset-path:path("${track}");offset-rotate:auto}`);
      expect(frame.querySelectorAll(".rs-cs-on").length).toBe(2);
      expect(frame.querySelector(".rs-cs-on.rs-cs-head")).not.toBeNull();
      expect(frame.querySelector(".rs-cs-on.rs-cs-tail")).not.toBeNull();
    });

    it("FR-002, FR-014: the tail thins toward the tip in small steps", () => {
      const taper = lines(setup().css, "t\\d+");
      expect(taper.length).toBeGreaterThanOrEqual(10);
      // In the order written in the CSS (from the tail tip), the lines get thicker and shorter
      taper.forEach((line, i) => {
        const next = taper[i + 1];
        if (!next) return;
        expect(next.width).toBeGreaterThan(line.width);
        expect(next.length).toBeLessThan(line.length);
        // One step is less than 1 (with large steps the tail looks segmented)
        expect(next.width - line.width).toBeLessThan(1);
      });
      expect(taper[0]?.width).toBeLessThanOrEqual(1.5);
    });

    it("FR-008: the body does not close into a ring (the head does not reach its own tail)", () => {
      const { css } = setup();
      const longest = Math.max(...lines(css, "t\\d+").map((l) => l.length));
      // The whole track is 100 long. Even with the triangle of the tail tip added, about 30 % stays
      // open between it and the head
      expect(longest).toBeLessThanOrEqual(70);
      // The tail tip sits at the end of the longest line
      expect(css).toContain(`.rs-cs-tail{offset-distance:${100 - longest}%}`);
    });

    it("FR-014: the tail tip is thin and pointed, with no rattle (sound-producing organ), no segments and no bulge", () => {
      const { frame } = setup();
      // The tail tip is a single triangle
      const tip = frame.querySelectorAll(".rs-cs-tail *");
      expect(tip.length).toBe(1);
      expect(tip[0]?.tagName.toLowerCase()).toBe("path");
      expect(tip[0]?.getAttribute("d")).toMatch(/^M[^MCQA]+Z$/);
      // The only circles and ellipses are the two eyes (no round segments on the tail)
      expect(frame.querySelectorAll("svg ellipse").length).toBe(0);
      expect(frame.querySelectorAll("svg circle").length).toBe(2);
      expect(frame.querySelector("[class*=rattle-seg],[class*=bead],[class*=button]")).toBeNull();
    });

    it("FR-002, FR-015: the eyes are one round pupil on each side. On top of the head is a spearhead-shaped blotch", () => {
      const { frame } = setup();
      const eyes = [...frame.querySelectorAll(".rs-cs-head .rs-cs-eye")];
      expect(eyes.length).toBe(2);
      for (const eye of eyes) expect(eye.tagName.toLowerCase()).toBe("circle");
      // Symmetric left and right across the center line of the head (y = 0)
      const [left, right] = eyes.map((eye) => Number(eye.getAttribute("cy")));
      expect(left).toBe(-(right ?? Number.NaN));
      expect(eyes[0]?.getAttribute("cx")).toBe(eyes[1]?.getAttribute("cx"));
      expect(frame.querySelectorAll(".rs-cs-head .rs-cs-blotch").length).toBe(1);
      // No fangs and no open mouth are drawn
      expect(frame.querySelector("[class*=fang],[class*=mouth],[class*=hood]")).toBeNull();
    });

    it("FR-007: there are no eyelids and no blinking", () => {
      const { frame, css } = setup();
      expect(frame.querySelector("[class*=lid],[class*=blink]")).toBeNull();
      const names = [...css.matchAll(/@keyframes rs-cs-([\w-]+)/g)].map((m) => m[1]);
      expect(names.sort()).toEqual(["flick", "go", "lead", "rattle", "reach", "strike"]);
      // No rule moves the eyes
      expect(css).not.toMatch(/\.rs-cs-eye\{[^}]*(animation|transform)/);
    });
  });

  describe("Behavior: Slither", () => {
    it("FR-003, FR-005: the body and blotches go once around the track with the same motion, at a constant speed", () => {
      const { frame, css } = setup();
      // Body and blotches are both rs-cs-ln. One rule moves them, so the blotches do not slide over
      // the body
      expect(frame.querySelectorAll(".rs-cs-ln.rs-cs-mk").length).toBe(3);
      expect(css).toContain(
        ".rs-cs-b-slither .rs-cs-ln{animation:rs-cs-go calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-cs-go")).toBe(
        "0%{stroke-dashoffset:var(--rs-cs-o)}100%{stroke-dashoffset:calc(var(--rs-cs-o) - 100px)}",
      );
      // The head and the tail tip also go around once in the same 4 seconds
      expect(css).toContain(
        ".rs-cs-b-slither .rs-cs-on{animation:rs-cs-lead calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-cs-lead")).toBe("0%{offset-distance:0%}100%{offset-distance:100%}");
    });

    it("FR-004: the tail tip follows the same track, delayed by its position at rest", () => {
      const { css } = setup();
      const at = Number(/\.rs-cs-tail\{offset-distance:([\d.]+)%\}/.exec(css)?.[1]);
      const delay = Number(
        /\.rs-cs-b-slither \.rs-cs-tail\{animation-delay:calc\(-([\d.]+)s/.exec(css)?.[1],
      );
      expect(delay).toBeCloseTo((4 * at) / 100, 5);
    });

    it("FR-006: the tongue is forked, comes out just twice per cycle, and is never left out", () => {
      const { frame, css } = setup();
      const tongues = frame.querySelectorAll(".rs-cs-tongue");
      expect(tongues.length).toBe(1);
      // One stalk splits into two tips (two M commands = two branches)
      expect(tongues[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(css).toContain(".rs-cs-b-slither .rs-cs-tongue{animation:rs-cs-flick ");
      const flick = keyframes(css, "rs-cs-flick");
      const hidden = /^([\d%,]+)\{transform:scaleX\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "27%", "39%", "77%", "89%", "100%"]);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-cs-tongue\{[^}]*transform:scaleX\(0\)\}/);
    });

    it("FR-013: does not vibrate the tail or thrust the head (locomotion and threat display are not mixed)", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-cs-b-slither [^{]*\.rs-cs-(rt|nk)\b/);
      expect(css).not.toMatch(/\.rs-cs-b-slither [^{]*\{[^}]*rs-cs-(rattle|strike|reach)/);
      // The vibrating tail is hidden by default
      expect(css).toMatch(/\.rs-cs-rt\{opacity:0;/);
    });
  });

  describe("Behavior: Tail rattle", () => {
    it("FR-012: the body does not move forward", () => {
      const { css } = setup({ behavior: "tail-rattle" });
      expect(css).not.toMatch(/\.rs-cs-b-tail-rattle [^{]*\{[^}]*rs-cs-(go|lead)/);
      expect(css).not.toMatch(/\.rs-cs-b-tail-rattle \.rs-cs-(ln|on)\{/);
    });

    it("FR-012: keeps vibrating the tail tip finely from its base", () => {
      const { frame, css } = setup({ behavior: "tail-rattle" });
      // The tail drawn with lines (the thin lines and the tip) is hidden and swapped for a single
      // fill of the same shape in the same position
      expect(frame.querySelectorAll(".rs-cs-rt").length).toBe(1);
      expect(frame.querySelectorAll(".rs-cs-a").length).toBeGreaterThanOrEqual(4);
      expect(frame.querySelector(".rs-cs-tail.rs-cs-a")).not.toBeNull();
      expect(css).toContain(".rs-cs-b-tail-rattle .rs-cs-a{opacity:0}");
      const rule =
        /\.rs-cs-b-tail-rattle \.rs-cs-rt\{opacity:1;animation:rs-cs-rattle calc\(([\d.]+)s /.exec(
          css,
        );
      // Without a break, 4 times a second or more
      expect(Number(rule?.[1])).toBeLessThanOrEqual(0.25);
      expect(keyframes(css, "rs-cs-rattle")).toMatch(
        /^0%,100%\{transform:rotate\(-(\d+)deg\)\}50%\{transform:rotate\(\1deg\)\}$/,
      );
      // The center of rotation (the base of the tail) is set
      expect(css).toMatch(/\.rs-cs-rt\{opacity:0;transform-origin:[\d.]+px [\d.]+px\}/);
    });

    it("FR-012: once per cycle, the head thrusts out briefly and comes back. The neck fills the gap", () => {
      const { frame, css } = setup({ behavior: "tail-rattle" });
      expect(css).toContain(".rs-cs-b-tail-rattle .rs-cs-head{animation:rs-cs-strike calc(4s ");
      expect(css).toContain(".rs-cs-b-tail-rattle .rs-cs-nk{animation:rs-cs-reach calc(4s ");
      expect(frame.querySelectorAll(".rs-cs-nk").length).toBe(1);
      // It is still for longer than it moves, and it thrusts only once
      const strike = keyframes(css, "rs-cs-strike");
      expect(strike).toMatch(
        /^0%,50%,82%,100%\{offset-distance:0%\}56%\{offset-distance:[\d.]+%\}$/,
      );
      const reach = Number(/56%\{offset-distance:([\d.]+)%\}/.exec(strike)?.[1]);
      expect(reach).toBeGreaterThan(0);
      // Shorter than the neck can stretch (length 6). The head and body do not come apart
      expect(reach).toBeLessThan(6);
      expect(keyframes(css, "rs-cs-reach")).toBe(
        `0%,50%,82%,100%{stroke-dashoffset:6px}56%{stroke-dashoffset:${6 - reach}px}`,
      );
    });

    it("does not stick out the tongue", () => {
      expect(setup({ behavior: "tail-rattle" }).css).not.toMatch(
        /\.rs-cs-b-tail-rattle [^{]*\.rs-cs-tongue/,
      );
    });
  });

  describe("Colors and morphs", () => {
    it("FR-009: Normal is an orange body with red-brown blotches edged in a dark color", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#e8872b");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("#b3361c");
      expect(frame.style.getPropertyValue("--rs-edge")).toBe("#3a1c14");
    });

    it("FR-010: in mono, the body and the blotch edges are ink, and the blotches and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-edge")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(CORN_SNAKE_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: CornSnakeMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-cs-m-${morph}`)).toBe(true);
        for (const token of TOKENS) {
          expect(frame.style.getPropertyValue(token), token).toMatch(/^#[0-9a-f]{6}$/);
        }
      },
    );

    it("each morph has a different body color and blotch color", () => {
      for (const token of ["--rs-body", "--rs-blotch"]) {
        const colors = CORN_SNAKE_INFO.morphs.map((m) => {
          const { frame } = setup({ morph: m.id });
          const color = frame.style.getPropertyValue(token);
          document.body.innerHTML = "";
          return color;
        });
        expect(new Set(colors).size, token).toBe(colors.length);
      }
    });

    it("FR-016: Amelanistic uses no black pigment. The blotch edges are whitish and the eyes are red", () => {
      const { frame } = setup({ morph: "amelanistic" });
      for (const token of TOKENS) {
        const hex = frame.style.getPropertyValue(token);
        expect(Math.max(...channels(hex)), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      const edge = channels(frame.style.getPropertyValue("--rs-edge"));
      expect(Math.min(...edge)).toBeGreaterThan(0xd0);
      const [red, green, blue] = channels(frame.style.getPropertyValue("--rs-eye"));
      expect(red).toBeGreaterThan(green + 0x40);
      expect(red).toBeGreaterThan(blue + 0x40);
    });

    it("FR-017: Anerythristic uses no red or orange (gray, black and gray-brown)", () => {
      const { frame } = setup({ morph: "anerythristic" });
      for (const token of TOKENS) {
        const hex = frame.style.getPropertyValue(token);
        const rgb = channels(hex);
        // Low saturation (the difference between red and the other colors is small)
        expect(Math.max(...rgb) - Math.min(...rgb), `${token} ${hex}`).toBeLessThanOrEqual(0x18);
      }
    });

    it("FR-018: morphs change only the colors (no per-morph rules for shape or motion)", () => {
      const { css } = setup({ morph: "lavender" });
      expect(css).not.toMatch(/\.rs-cs-m-/);
      // In mono, every morph gets the same assignment
      document.body.innerHTML = "";
      const mono = setup({ morph: "lavender", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-blotch")).toBe("var(--rs-paper)");
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of CORN_SNAKE_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
