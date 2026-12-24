import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  JAPANESE_RAT_SNAKE_INFO,
  JapaneseRatSnakeSpinner,
} from "../../src/spinners/JapaneseRatSnake";
import type {
  JapaneseRatSnakeBehavior,
  JapaneseRatSnakeMorph,
} from "../../src/spinners/JapaneseRatSnake";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/018-japanese-rat-snake/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof JapaneseRatSnakeSpinner>[0] = {}) {
  render(<JapaneseRatSnakeSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The value of a token, following a reference to another token (`var(--rs-body)`). */
function resolved(style: CSSStyleDeclaration, token: string): string {
  const value = style.getPropertyValue(token);
  const target = /^var\((--rs-[a-z]+)\)$/.exec(value)?.[1];
  return target ? style.getPropertyValue(target) : value;
}

/** Turns `#rrggbb` into three numbers: red, green and blue. */
function channels(hex: string): [number, number, number] {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/**
 * For the body lines on the track, the width and the length from the head backward
 * (`--rs-jr-o`). In the order written in the CSS (from the tail tip).
 */
function taper(css: string): { width: number; length: number }[] {
  return [...css.matchAll(/\.rs-jr-t\d+\{stroke-width:([\d.]+);--rs-jr-o:([\d.]+)px\}/g)].map(
    (m) => ({ width: Number(m[1]), length: Number(m[2]) }),
  );
}

/** The sum of the numbers in a `stroke-dasharray` (the period of the dash pattern). */
function period(css: string, name: string): number {
  const list = new RegExp(`\\.rs-jr-${name}\\{stroke-dasharray:([\\d. ]+);`).exec(css)?.[1] ?? "";
  return list.split(" ").reduce((sum, n) => sum + Number(n), 0);
}

/** The tokens that color the snake itself (the trunk has its own). */
const SNAKE_TOKENS = ["--rs-body", "--rs-stripe", "--rs-eye", "--rs-tongue"] as const;
const TREE_TOKENS = ["--rs-bark", "--rs-rim"] as const;

describe("Japanese rat snake", () => {
  it("the species id is japanese-rat-snake and the spec is 018", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("japanese-rat-snake");
    expect(JAPANESE_RAT_SNAKE_INFO.id).toBe("japanese-rat-snake");
    expect(JAPANESE_RAT_SNAKE_INFO.spec).toBe("018-japanese-rat-snake");
  });

  it("follows the conventions shared by all species (every behavior has a 4-second cycle)", () => {
    expectSpinnerConventions(setup().css, "jr", JAPANESE_RAT_SNAKE_INFO);
    expect(JAPANESE_RAT_SNAKE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4]);
  });

  it("every behavior and morph has a Japanese and an English name", () => {
    for (const behavior of JAPANESE_RAT_SNAKE_INFO.behaviors) {
      expect(behavior.nameJa).not.toBe("");
      expect(behavior.nameEn).toMatch(/^[\x20-\x7e]+$/);
      expect(behavior.descriptionJa).not.toBe("");
      expect(behavior.descriptionEn).toMatch(/^[\x20-\x7e]+$/);
    }
    for (const morph of JAPANESE_RAT_SNAKE_INFO.morphs) {
      expect(morph.nameJa).not.toBe("");
      expect(morph.nameEn).toMatch(/^[\x20-\x7e]+$/);
    }
  });

  it('the default behavior is "Climb a tree trunk" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("climb");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-jr-b-climb")).toBe(true);
    expect(svg?.classList.contains("rs-jr-m-normal")).toBe(true);
  });

  it.each(JAPANESE_RAT_SNAKE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: JapaneseRatSnakeBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-jr-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("climb");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Shape", () => {
    it("FR-005: the body, the pattern and the head share one track", () => {
      const { frame, css } = setup();
      const onTrack = [...frame.querySelectorAll(".rs-jr-ln")];
      expect(onTrack.length).toBeGreaterThanOrEqual(10);
      const track = onTrack[0]?.getAttribute("d") ?? "";
      // An open path (the snake is not a ring)
      expect(track.endsWith("Z")).toBe(false);
      for (const line of onTrack) {
        expect(line.getAttribute("d")).toBe(track);
        // Four bend pairs, each 100 long
        expect(line.getAttribute("pathLength")).toBe("400");
      }
      // The head rides on the same track
      expect(css).toContain(`.rs-jr-head{offset-path:path("${track}");offset-rotate:auto;`);
      expect(frame.querySelectorAll(".rs-jr-head").length).toBe(1);
      // Everything that travels is inside the one group that scrolls
      expect(frame.querySelectorAll(".rs-jr-run .rs-jr-ln").length).toBe(onTrack.length);
      expect(frame.querySelector(".rs-jr-run .rs-jr-head")).not.toBeNull();
    });

    it("FR-005: the track is made of equal bend pairs, each 40 high", () => {
      const track = setup().frame.querySelector(".rs-jr-ln")?.getAttribute("d") ?? "";
      // The points where the path crosses the center line (x = 50), from the start upward
      const crossings = [...track.matchAll(/ 50 (-?[\d.]+)(?=[CS]|$)/g)].map((m) => Number(m[1]));
      expect(track.startsWith("M50 104C")).toBe(true);
      expect(crossings).toEqual([84, 64, 44, 24, 4, -16, -36, -56]);
      // The bends alternate right (62) and left (38) by the same amount
      const bends = [...track.matchAll(/[CS](?:[\d.]+ -?[\d.]+ )?([\d.]+) -?[\d.]+ 50 /g)].map(
        (m) => Number(m[1]),
      );
      expect(bends).toEqual([62, 38, 62, 38, 62, 38, 62, 38]);
    });

    it("FR-002: the body keeps an even width and then thins toward the tail tip in small steps", () => {
      const lines = taper(setup().css);
      expect(lines.length).toBeGreaterThanOrEqual(10);
      // In the order written in the CSS (from the tail tip), the lines get thicker and shorter
      lines.forEach((line, i) => {
        const next = lines[i + 1];
        if (!next) return;
        expect(next.width).toBeGreaterThan(line.width);
        expect(next.length).toBeLessThan(line.length);
        // One step is less than 1 (with large steps the tail looks segmented)
        expect(next.width - line.width).toBeLessThan(1);
      });
      expect(lines[0]?.width).toBeLessThanOrEqual(1.5);
      // The full width runs for more than two thirds of the body
      const full = lines.at(-1);
      expect(full?.width).toBe(8);
      expect((full?.length ?? 0) / (lines[0]?.length ?? 1)).toBeGreaterThan(2 / 3);
    });

    it("FR-002: the head is wider than the neck and has one round eye on each side", () => {
      const { frame } = setup();
      const head = frame.querySelector(".rs-jr-head path.rs-jr-body")?.getAttribute("d") ?? "";
      const halfWidth = Math.max(
        ...[...head.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map((m) => Math.abs(Number(m[1]))),
      );
      // The body is 8 wide
      expect(halfWidth * 2).toBeGreaterThan(8);
      const eyes = [...frame.querySelectorAll(".rs-jr-head .rs-jr-eye")];
      expect(eyes.length).toBe(2);
      for (const eye of eyes) expect(eye.tagName.toLowerCase()).toBe("circle");
      // Symmetric left and right across the center line of the head (y = 0)
      const [left, right] = eyes.map((eye) => Number(eye.getAttribute("cy")));
      expect(left).toBe(-(right ?? Number.NaN));
      expect(eyes[0]?.getAttribute("cx")).toBe(eyes[1]?.getAttribute("cx"));
      // A dark streak behind each eye (one path with two strokes)
      const streak = frame.querySelectorAll(".rs-jr-head .rs-jr-streak");
      expect(streak.length).toBe(1);
      expect(streak[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
    });

    it("FR-006: there are no eyelids and no blinking", () => {
      const { frame, css } = setup();
      expect(frame.querySelector("[class*=lid],[class*=blink]")).toBeNull();
      const names = [...css.matchAll(/@keyframes rs-jr-([\w-]+)/g)].map((m) => m[1]);
      expect(names.sort()).toEqual(["bark", "flick", "go", "lead", "scroll"]);
      // No rule moves the eyes
      expect(css).not.toMatch(/\.rs-jr-eye\{[^}]*(animation|transform)/);
    });

    it("FR-007: the tail ends in a thin plain tip, with no rattle and no vibration", () => {
      const { frame, css } = setup();
      // The only circles are the two eyes (no round segments on the tail), and there are no ellipses
      expect(frame.querySelectorAll("svg circle").length).toBe(2);
      expect(frame.querySelectorAll("svg ellipse").length).toBe(0);
      expect(frame.querySelector("[class*=rattle],[class*=bead],[class*=button]")).toBeNull();
      // Nothing rotates or shakes: the only transforms that move are the scroll and the tongue
      expect(css).not.toMatch(/rotate\((?!90deg\))/);
      expect(css).not.toMatch(/@keyframes rs-jr-(rattle|vibrate|shake|strike)/);
    });

    it("FR-008: no fangs, open mouth or hood are drawn", () => {
      expect(
        setup().frame.querySelector("[class*=fang],[class*=mouth],[class*=hood],[class*=jaw]"),
      ).toBeNull();
    });
  });

  describe("Behavior: Climb a tree trunk", () => {
    it("FR-001: an upright trunk is drawn behind the snake, inside the frame", () => {
      const { frame } = setup();
      const tree = frame.querySelector(".rs-jr-tree");
      expect(tree).not.toBeNull();
      const face = tree?.querySelector("rect.rs-jr-bark");
      const [x, y, width, height] = ["x", "y", "width", "height"].map((name) =>
        Number(face?.getAttribute(name)),
      ) as [number, number, number, number];
      expect(height).toBeGreaterThan(width);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y + height).toBeLessThanOrEqual(100);
      // Centered on the snake's track (x = 50)
      expect(x + width / 2).toBe(50);
      // Two edges, one on each side
      expect(tree?.querySelectorAll("rect.rs-jr-rim").length).toBe(2);
    });

    it("FR-004: the snake lies on the face of the trunk and is not coiled around it", () => {
      const { frame } = setup();
      // The trunk is drawn first and the whole snake after it: nothing passes behind the trunk
      const all = frame.querySelector(".rs-jr-all");
      expect([...(all?.children ?? [])].map((el) => el.getAttribute("class"))).toEqual([
        "rs-jr-tree",
        "rs-jr-run",
      ]);
      expect(frame.querySelector(".rs-jr-tree .rs-jr-ln, .rs-jr-tree .rs-jr-head")).toBeNull();
      // The bends (38 to 62, plus half the body width) stay between the edges of the trunk
      const face = frame.querySelector("rect.rs-jr-bark");
      const left = Number(face?.getAttribute("x"));
      const right = left + Number(face?.getAttribute("width"));
      expect(left).toBeLessThan(38 - 4);
      expect(right).toBeGreaterThan(62 + 4);
      // Nothing is clipped or masked to fake a body that goes behind the trunk
      expect(frame.querySelector("clipPath, mask")).toBeNull();
    });

    it("FR-003: the body advances one bend pair per cycle while the track scrolls back by its height", () => {
      const { css } = setup();
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-ln{animation:rs-jr-go calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-run{animation:rs-jr-scroll calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-head{animation:rs-jr-lead calc(4s / var(--rs-speed)) linear infinite}",
      );
      // Every line (body and pattern) moves by 100 = one bend pair of a track 400 long
      expect(keyframes(css, "rs-jr-go")).toBe(
        "0%{stroke-dashoffset:calc(var(--rs-jr-o) - 210px)}100%{stroke-dashoffset:calc(var(--rs-jr-o) - 310px)}",
      );
      // The head moves by the same quarter of the track, starting where the lines start (210 of
      // the 400-long track = 52.5 %)
      expect(css).toMatch(/\.rs-jr-head\{[^}]*offset-distance:52\.5%\}/);
      expect(keyframes(css, "rs-jr-lead")).toBe(
        "0%{offset-distance:52.5%}100%{offset-distance:77.5%}",
      );
      // The track moves down by 40, the height of one bend pair
      expect(keyframes(css, "rs-jr-scroll")).toBe(
        "0%{transform:translateY(0px)}100%{transform:translateY(40px)}",
      );
    });

    it("FR-003: the bark marks move down by the same 40 per cycle, and their patterns repeat within it", () => {
      const { frame, css } = setup();
      const marks = [...frame.querySelectorAll(".rs-jr-tree .rs-jr-mk")];
      expect(marks.length).toBe(4);
      // Upright lines drawn from the top down, inside the trunk
      for (const mark of marks) expect(mark.getAttribute("d")).toMatch(/^M[\d.]+ 7V93$/);
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-mk{animation:rs-jr-bark calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-jr-bark")).toBe(
        "0%{stroke-dashoffset:var(--rs-jr-k)}100%{stroke-dashoffset:calc(var(--rs-jr-k) - 40px)}",
      );
      for (const name of ["k1", "k2", "k3", "k4"]) {
        expect(40 % period(css, name), name).toBe(0);
      }
    });

    it("FR-013: does not stick out the tongue", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-jr-b-climb [^{]*\.rs-jr-tongue/);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-jr-tongue\{[^}]*transform:scaleX\(0\)\}/);
    });
  });

  describe("Behavior: Slither", () => {
    it("FR-012: there is no tree and the snake heads right", () => {
      const { css } = setup({ behavior: "slither" });
      expect(css).toContain(".rs-jr-b-slither .rs-jr-tree{opacity:0}");
      // The upward track is turned a quarter turn clockwise about the center of the frame
      expect(css).toContain(".rs-jr-b-slither .rs-jr-all{transform:rotate(90deg)}");
      expect(css).toContain(".rs-jr-all{transform-origin:50px 50px}");
      // The bark does not move
      expect(css).not.toMatch(/\.rs-jr-b-slither [^{]*\.rs-jr-mk/);
    });

    it("FR-012: the bends travel back along the body with the same motion as the climb, twice as fast", () => {
      const { css } = setup({ behavior: "slither" });
      for (const [part, name] of [
        ["ln", "go"],
        ["run", "scroll"],
        ["head", "lead"],
      ]) {
        expect(css).toContain(
          `.rs-jr-b-slither .rs-jr-${part}{animation:rs-jr-${name} calc(2s / var(--rs-speed)) linear infinite}`,
        );
      }
    });

    it("FR-013: the tongue is forked, comes out just twice per cycle, and is never left out", () => {
      const { frame, css } = setup({ behavior: "slither" });
      const tongues = frame.querySelectorAll(".rs-jr-head .rs-jr-tongue");
      expect(tongues.length).toBe(1);
      // One stalk splits into two tips (two M commands = two branches)
      expect(tongues[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(css).toContain(
        ".rs-jr-b-slither .rs-jr-tongue{animation:rs-jr-flick calc(4s / var(--rs-speed)) linear infinite}",
      );
      const flick = keyframes(css, "rs-jr-flick");
      const hidden = /^([\d%,]+)\{transform:scaleX\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "22%", "34%", "72%", "84%", "100%"]);
      // Fully out only for two short moments
      expect(flick).toContain("25%,31%,75%,81%{transform:scaleX(1)}");
    });
  });

  describe("Colors and morphs", () => {
    it("FR-009: Normal is an olive green body with four dark stripes along it", () => {
      const { frame, css } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#98a550");
      expect(frame.style.getPropertyValue("--rs-stripe")).toBe("#4f5c2a");
      const [red, green, blue] = channels(frame.style.getPropertyValue("--rs-body"));
      // Green leads, red follows closely, blue is low: olive
      expect(green).toBeGreaterThan(red);
      expect(red).toBeGreaterThan(blue + 0x30);
      // Two dark lines, each split by a body-colored line: four stripes
      const layers = [...frame.querySelectorAll(".rs-jr-st")].map(
        (el) => /rs-jr-s\d/.exec(el.getAttribute("class") ?? "")?.[0],
      );
      expect(layers).toEqual(["rs-jr-s1", "rs-jr-s2", "rs-jr-s3", "rs-jr-s4"]);
      const widths = ["s1", "s2", "s3", "s4"].map((name) =>
        Number(new RegExp(`\\.rs-jr-${name}\\{[^}]*stroke-width:([\\d.]+)`).exec(css)?.[1]),
      );
      expect(widths).toEqual([...widths].sort((a, b) => b - a));
      expect(widths[0]).toBeLessThan(8);
      expect(css).toMatch(/\.rs-jr-s1\{stroke:var\(--rs-stripe\)/);
      expect(css).toMatch(/\.rs-jr-s3\{stroke:var\(--rs-stripe\)/);
      expect(css).not.toMatch(/\.rs-jr-s[24]\{stroke:/);
      // The adult does not show the juvenile's crossbars
      expect(css).toMatch(/\.rs-jr-bar\{[^}]*opacity:0\}/);
    });

    it("the trunk is brown, with darker edges and bark marks", () => {
      const { frame } = setup();
      const bark = channels(frame.style.getPropertyValue("--rs-bark"));
      const rim = channels(frame.style.getPropertyValue("--rs-rim"));
      expect(bark[0]).toBeGreaterThan(bark[1]);
      expect(bark[1]).toBeGreaterThan(bark[2]);
      bark.forEach((value, i) => expect(rim[i]).toBeLessThan(value));
    });

    it("FR-010: in mono, the snake is ink with the pattern and the eyes cut out; the trunk is its edges and marks", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      // The face of the trunk is paper so that the ink snake stays distinct from it
      expect(frame.style.getPropertyValue("--rs-bark")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-rim")).toBe("var(--rs-ink)");
    });

    it.each(JAPANESE_RAT_SNAKE_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: JapaneseRatSnakeMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-jr-m-${morph}`)).toBe(true);
        for (const token of [...SNAKE_TOKENS, ...TREE_TOKENS]) {
          expect(resolved(frame.style, token), token).toMatch(/^#[0-9a-f]{6}$/);
        }
      },
    );

    it("each morph has a different body color, and the trunk is the same in all", () => {
      const read = (token: string) =>
        JAPANESE_RAT_SNAKE_INFO.morphs.map((m) => {
          const { frame } = setup({ morph: m.id });
          const color = frame.style.getPropertyValue(token);
          document.body.innerHTML = "";
          return color;
        });
      expect(new Set(read("--rs-body")).size).toBe(JAPANESE_RAT_SNAKE_INFO.morphs.length);
      for (const token of TREE_TOKENS) expect(new Set(read(token)).size, token).toBe(1);
    });

    it("FR-014: Albino uses no dark pigment on the snake, has no pattern, and has red eyes", () => {
      const { frame } = setup({ morph: "albino" });
      for (const token of SNAKE_TOKENS) {
        const hex = resolved(frame.style, token);
        expect(Math.max(...channels(hex)), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      // White, but not pure white (the outline must remain on a white page)
      const body = channels(frame.style.getPropertyValue("--rs-body"));
      expect(Math.min(...body)).toBeGreaterThan(0xb0);
      expect(Math.min(...body)).toBeLessThan(0xf0);
      // The stripes point at the body token: they disappear, whatever the body's color is
      expect(frame.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-body)");
      const [red, green, blue] = channels(frame.style.getPropertyValue("--rs-eye"));
      expect(red).toBeGreaterThan(green + 0x40);
      expect(red).toBeGreaterThan(blue + 0x40);
      // In mono too, no stripes are cut out
      document.body.innerHTML = "";
      const mono = setup({ morph: "albino", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-015: Juvenile is gray with brown crossbars in place of the stripes", () => {
      const { frame, css } = setup({ morph: "juvenile" });
      const body = channels(frame.style.getPropertyValue("--rs-body"));
      // Low saturation: gray
      expect(Math.max(...body) - Math.min(...body)).toBeLessThanOrEqual(0x18);
      const [red, green, blue] = channels(frame.style.getPropertyValue("--rs-stripe"));
      // Brown
      expect(red).toBeGreaterThan(green);
      expect(green).toBeGreaterThan(blue);
      // The crossbars are dashes on the same track; they replace the stripes
      expect(frame.querySelectorAll(".rs-jr-ln.rs-jr-bar").length).toBe(3);
      expect(css).toContain(".rs-jr-m-juvenile .rs-jr-st{opacity:0}");
      expect(css).toContain(".rs-jr-m-juvenile .rs-jr-bar{opacity:1}");
      // Many short bars (a ladder), each shorter than the gap that follows it
      const dashes = (/\.rs-jr-b1\{[^}]*stroke-dasharray:([\d. ]+);/.exec(css)?.[1] ?? "")
        .split(" ")
        .map(Number);
      expect(dashes.length / 2).toBeGreaterThanOrEqual(12);
      expect(dashes[0]).toBeLessThan(dashes[1] ?? 0);
      // In mono the crossbars are cut out
      document.body.innerHTML = "";
      const mono = setup({ morph: "juvenile", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-stripe")).toBe("var(--rs-paper)");
    });

    it("FR-016: morphs change only the colors and the pattern (no per-morph rules for shape or motion)", () => {
      const { css } = setup({ morph: "juvenile" });
      const rules = [...css.matchAll(/\.rs-jr-m-[a-z-]+ [^{]+\{([^}]*)\}/g)].map((m) => m[1]);
      expect(rules.length).toBe(2);
      for (const body of rules) expect(body).toMatch(/^opacity:[01]$/);
      // Only the juvenile has rules of its own
      expect(css).not.toMatch(/\.rs-jr-m-(normal|albino)/);
    });

    it("the color prop replaces the body color in every morph, and nothing keeps the morph's own body color", () => {
      for (const morph of JAPANESE_RAT_SNAKE_INFO.morphs) {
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
      // FR-014: Albino still has no stripes. secondaryColor replaces them (the consumer asked for
      // that color)
      document.body.innerHTML = "";
      const albino = setup({ morph: "albino", color: "#123456" }).frame.style;
      expect(albino.getPropertyValue("--rs-stripe")).toBe("var(--rs-body)");
      document.body.innerHTML = "";
      const asked = setup({ morph: "albino", color: "#123456", secondaryColor: "#654321" }).frame
        .style;
      expect(asked.getPropertyValue("--rs-stripe")).toBe("#654321");
    });
  });
});
