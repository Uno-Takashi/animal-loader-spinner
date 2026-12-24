import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  WESTERN_HOGNOSE_SNAKE_INFO,
  WesternHognoseSnakeSpinner,
} from "../../src/spinners/WesternHognoseSnake";
import type {
  WesternHognoseSnakeBehavior,
  WesternHognoseSnakeMorph,
} from "../../src/spinners/WesternHognoseSnake";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/010-western-hognose-snake/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof WesternHognoseSnakeSpinner>[0] = {}) {
  render(<WesternHognoseSnakeSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The red, green and blue channels of a `#rrggbb` color. */
function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
}

/** The sum of the channels: larger is lighter. */
function lightness(hex: string): number {
  return channels(hex).reduce((sum, channel) => sum + channel, 0);
}

/** The percentages at which a keyframes rule holds the given declaration. */
function stops(body: string, declaration: string): string[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1]?.split(",") ?? [];
}

describe("Western hognose snake", () => {
  it("the species id is western-hognose-snake and the spec is 010", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("western-hognose-snake");
    expect(WESTERN_HOGNOSE_SNAKE_INFO.id).toBe("western-hognose-snake");
    expect(WESTERN_HOGNOSE_SNAKE_INFO.spec).toBe("010-western-hognose-snake");
  });

  it("follows the conventions shared by all species (the cycles are 6, 4 and 2 seconds)", () => {
    expectSpinnerConventions(setup().css, "wh", WESTERN_HOGNOSE_SNAKE_INFO);
    expect(WESTERN_HOGNOSE_SNAKE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([6, 4, 2]);
  });

  it('the default behavior is "Play dead" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("play-dead");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-wh-b-play-dead")).toBe(true);
    expect(svg?.classList.contains("rs-wh-m-normal")).toBe(true);
  });

  it.each(WESTERN_HOGNOSE_SNAKE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: WesternHognoseSnakeBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-wh-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "rattle" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("play-dead");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and every morph has a Japanese and an English name", () => {
    for (const behavior of WESTERN_HOGNOSE_SNAKE_INFO.behaviors) {
      expect(behavior.nameJa.length).toBeGreaterThan(0);
      expect(behavior.nameEn).toMatch(/^[\x20-\x7e]+$/);
      expect(behavior.descriptionJa.length).toBeGreaterThan(0);
      expect(behavior.descriptionEn).toMatch(/^[\x20-\x7e]+$/);
    }
    for (const morph of WESTERN_HOGNOSE_SNAKE_INFO.morphs) {
      expect(morph.nameJa.length).toBeGreaterThan(0);
      expect(morph.nameEn).toMatch(/^[\x20-\x7e]+$/);
    }
  });

  describe("Shape", () => {
    it("FR-002: the body is one thick line bent into an S, and the tail tapers to a point", () => {
      const { frame, css } = setup();
      const body = frame.querySelector(".rs-wh-ln");
      // Two half circles turning in opposite directions = an S
      expect(body?.getAttribute("d")).toMatch(/A16 16 0 0 0 .*A16 16 0 0 1 /);
      expect(css).toMatch(/\.rs-wh-ln\{fill:none;stroke:var\(--rs-body\);stroke-width:18;/);
      // Under it lies a narrower core on the same line (what is left where the body is on its side)
      expect(frame.querySelector(".rs-wh-co")?.getAttribute("d")).toBe(body?.getAttribute("d"));
      expect(css).toMatch(/\.rs-wh-co\{fill:none;stroke:var\(--rs-body\);stroke-width:15\.5\}/);
      // The tail is a single closed shape whose two edges meet in one point
      const tail = frame.querySelector(".rs-wh-all path.rs-wh-body");
      expect(tail?.getAttribute("d")).toMatch(/^M46 73C[\d. ]+ 13 84\.5C[\d. ]+ 46 91Z$/);
    });

    it("FR-003: the head is short and barely wider than the neck, with a pointed snout at its tip and a round eye on each side", () => {
      const { frame } = setup();
      const head = frame.querySelector(".rs-wh-hd");
      const outline = head?.querySelector("path.rs-wh-body")?.getAttribute("d") ?? "";
      // The outline narrows to a single point on the axis of the head (y = 18)
      expect(outline).toContain(" 90 18C");
      // Its widest part (y 7.7–28.3) is wider than the neck (18), but by less than a fifth
      expect(outline).toContain("74.5 7.7C");
      expect(outline).toContain(" 74.5 28.3C");
      expect((28.3 - 7.7) / 18).toBeGreaterThan(1);
      expect((28.3 - 7.7) / 18).toBeLessThan(1.2);
      // One outline serves both the view from above and the view from below
      expect(frame.querySelectorAll(".rs-wh-sq > path.rs-wh-body").length).toBe(1);
      const eyes = head?.querySelectorAll(".rs-wh-eye") ?? [];
      expect(eyes.length).toBe(2);
      const [left, right] = [...eyes].map((eye) => Number(eye.getAttribute("cy")));
      // One on each side of the axis, at the same distance
      expect((left ?? Number.NaN) + (right ?? Number.NaN)).toBeCloseTo(36);
    });

    it("FR-004: a row of dorsal blotches from the neck to the tail, a band and eye stripes on the head and large blotches on the neck", () => {
      const { frame, css } = setup();
      // The blotches are dashes on the center line of the body
      const row = frame.querySelector(".rs-wh-bl");
      const body = frame.querySelector(".rs-wh-ln");
      expect(row?.getAttribute("d")?.replace(/^M[\d.]+ /, "")).toBe(
        body?.getAttribute("d")?.replace(/^M[\d.]+ /, ""),
      );
      expect(css).toMatch(
        /\.rs-wh-bl\{fill:none;stroke:var\(--rs-blotch\);stroke-width:10\.5;stroke-dasharray:6 6\.5\}/,
      );
      // Crossbars on the tail
      expect(frame.querySelector(".rs-wh-tb")?.getAttribute("d")?.match(/M/g)?.length).toBe(3);
      // Blotches on the neck: a long streak on each side of the axis (mirror images about y = 18,
      // each ending in a point toward the body) and a shorter blotch between them, on the axis
      const streaks = frame.querySelector(".rs-wh-hood path.rs-wh-blotch")?.getAttribute("d");
      expect(streaks).toMatch(/^M49 10\.5C[\dC. ]+ 49 10\.5ZM49 25\.5C[\dC. ]+ 49 25\.5Z$/);
      const middle = frame.querySelectorAll(".rs-wh-hood ellipse.rs-wh-blotch");
      expect(middle.length).toBe(1);
      expect(middle[0]?.getAttribute("cy")).toBe("18");
      // On the head: the band between the eyes, and the pair of stripes behind the eyes
      const marks = frame.querySelectorAll(".rs-wh-hd .rs-wh-d path.rs-wh-blotch");
      expect(marks.length).toBe(2);
      expect(marks[1]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
    });

    it("FR-007: the eyes are plain round circles that nothing covers or animates (no eyelids, no blink)", () => {
      const { frame, css } = setup();
      const eyes = frame.querySelectorAll(".rs-wh-eye");
      // One on each side of the head. They belong to neither the back nor the underside, so they
      // are seen from above and from below
      expect(eyes.length).toBe(2);
      expect(frame.querySelectorAll(".rs-wh-d .rs-wh-eye, .rs-wh-v .rs-wh-eye").length).toBe(0);
      eyes.forEach((eye) => {
        expect(eye.tagName.toLowerCase()).toBe("circle");
        // No shape in the body color (an eyelid) is drawn over an eye
        expect(eye.nextElementSibling?.classList.contains("rs-wh-body") ?? false).toBe(false);
      });
      expect(css).not.toMatch(/\.rs-wh-eye\{[^}]*(animation|transform|opacity)/);
      expect(css).not.toMatch(/blink|lid/);
      // The only motion of an eye is the roll of "play dead": each is fully open on its side of
      // the head while the snake lies still, on its belly (0–16 %) and on its back (24–66 %)
      expect(stops(keyframes(css, "rs-wh-eye1"), "transform:translateY(0) scaleY(1)")).toEqual([
        "0%",
        "16%",
      ]);
      expect(stops(keyframes(css, "rs-wh-eye1"), "transform:translateY(13px) scaleY(1)")).toEqual([
        "24%",
        "66%",
      ]);
      expect(stops(keyframes(css, "rs-wh-eye2"), "transform:translateY(-13px) scaleY(1)")).toEqual([
        "24%",
        "66%",
      ]);
      expect([...css.matchAll(/\.rs-wh-b-([a-z-]+) \.rs-wh-e[12]\{/g)].map((m) => m[1])).toEqual([
        "play-dead",
        "play-dead",
      ]);
    });

    it("FR-011: no rattle, no fangs, no slit pupils and no spectacle marking", () => {
      const { frame, css } = setup();
      expect(css).not.toMatch(/rattle|fang|pupil|spectacle/);
      // The tail holds only its outline, its crossbars and its belly: no circles or segments
      expect(frame.querySelectorAll(".rs-wh-tu circle, .rs-wh-tu ellipse").length).toBe(0);
      // The neck holds only its outline and the three blotches of the back (the pair of streaks
      // is one path): no rings or eye spots
      const hood = frame.querySelector(".rs-wh-hood");
      expect(hood?.children.length).toBe(3);
      expect(hood?.querySelectorAll("circle").length).toBe(0);
      // Every circle in the artwork is an eye or a grain of sand
      frame.querySelectorAll("circle").forEach((circle) => {
        expect(
          circle.classList.contains("rs-wh-eye") || circle.closest(".rs-wh-grain") !== null,
        ).toBe(true);
      });
    });

    it("FR-012: the only colors are the body, the blotches, the belly, the eyes, the mouth and the tongue (no blood, no musk)", () => {
      const tokens = new Set([...setup().css.matchAll(/var\(--rs-([a-z]+)\)/g)].map((m) => m[1]));
      tokens.delete("speed");
      expect([...tokens].sort()).toEqual(["belly", "blotch", "body", "eye", "mouth", "tongue"]);
    });
  });

  describe("Behavior: Play dead", () => {
    it("FR-005: writhes, then the head turns over, then the belly travels from head to tail, and it returns in the same order", () => {
      const { frame, css } = setup();
      for (const [target, name] of [
        ["all", "writhe"],
        ["d", "over"],
        ["v", "under"],
        ["vh", "chin"],
        ["sq", "side"],
        ["e1", "eye1"],
        ["e2", "eye2"],
        ["ln", "pinch"],
        ["roll", "roll"],
        ["tq", "thin"],
        ["tu", "tail"],
      ]) {
        expect(css).toContain(`.rs-wh-b-play-dead .rs-wh-${target}{animation:rs-wh-${name} `);
      }
      // Writhing ends (16 %) before the head turns over (16–24 %)
      expect(stops(keyframes(css, "rs-wh-writhe"), "transform:rotate(0deg)")).toEqual([
        "0%",
        "2%",
        "16%",
        "100%",
      ]);
      // The belly is revealed along the center line of the body, which starts at the neck: it
      // appears from head to tail (22–36 %), holds, and leaves from head to tail (70–84 %)
      const lines = frame.querySelectorAll(".rs-wh-roll");
      expect(lines.length).toBe(2);
      lines.forEach((line) => {
        expect(line.getAttribute("d")).toBe(frame.querySelector(".rs-wh-ln")?.getAttribute("d"));
        expect(line.getAttribute("pathLength")).toBe("100");
      });
      expect(keyframes(css, "rs-wh-roll")).toBe(
        "0%,22%{stroke-dashoffset:116px}36%{stroke-dashoffset:0px}70%{stroke-dashoffset:8px}84%,100%{stroke-dashoffset:-108px}",
      );
      // The tail turns over last and turns back last
      expect(stops(keyframes(css, "rs-wh-tail"), "opacity:1")).toEqual(["35.3%", "82.3%"]);
    });

    it("FR-005: the head turns about the long axis: what is on the back leaves by one edge while the underside enters from the other, and righting turns on the same way", () => {
      const { frame, css } = setup();
      // The back: in place, then squashed against the +y edge (24 %); it comes back from the -y
      // edge (66–74 %)
      expect(keyframes(css, "rs-wh-over")).toBe(
        "0%,16%{transform:translateY(0) scaleY(1)}24%{transform:translateY(9px) scaleY(0)}66%{transform:translateY(-9px) scaleY(0)}74%,100%{transform:translateY(0) scaleY(1)}",
      );
      // The underside: enters from the -y edge over the same time, and leaves by the +y edge
      expect(keyframes(css, "rs-wh-under")).toBe(
        "0%,16%{transform:translateY(-9px) scaleY(0);opacity:0}17%,73%{opacity:1}24%,66%{transform:translateY(0) scaleY(1)}74%,100%{transform:translateY(9px) scaleY(0);opacity:0}",
      );
      // Halfway through each turn the head is seen from its side: narrower, never squashed away
      const side = keyframes(css, "rs-wh-side");
      expect(stops(side, "transform:scaleY(.86)")).toEqual(["20%", "70%"]);
      expect(side).not.toContain("scaleY(0)");
      // On the head, which narrows to a point, the underside is sheared about the tip of the
      // snout over the same times, so that it stays inside the outline
      expect(keyframes(css, "rs-wh-chin")).toBe(
        "0%,16%{transform:skewY(26.6deg) scaleY(0);opacity:0}17%,73%{opacity:1}24%,66%{transform:skewY(0deg) scaleY(1)}74%,100%{transform:skewY(-26.6deg) scaleY(0);opacity:0}",
      );
      expect(css).toMatch(/\.rs-wh-vh\{transform-origin:90px 18px;/);
      // Both the back and the underside are drawn on the neck and on the head
      expect(frame.querySelectorAll(".rs-wh-d").length).toBe(2);
      expect(frame.querySelectorAll(".rs-wh-f > .rs-wh-v, .rs-wh-hd .rs-wh-vh").length).toBe(2);
      // One eye crosses the head with the turn (the other passes around the edge), in the same
      // direction as the markings (+y)
      expect(keyframes(css, "rs-wh-eye1")).toContain(
        "0%,16%{transform:translateY(0) scaleY(1)}24%,66%{transform:translateY(13px) scaleY(1)}",
      );
      expect(keyframes(css, "rs-wh-eye2")).toContain(
        "24%,66%{transform:translateY(-13px) scaleY(1)}74%,100%{transform:translateY(0) scaleY(1)}",
      );
    });

    it("FR-005: the stretch of the body that is turning is narrower, and it travels with the front between back and belly", () => {
      const { css } = setup();
      // A gap in the full-width line travels from head to tail twice per cycle, in step with the
      // front (22–36 % and 70–84 %)
      expect(keyframes(css, "rs-wh-pinch")).toBe(
        "0%,22%{stroke-dashoffset:116px}36%,70%{stroke-dashoffset:0px}84%,100%{stroke-dashoffset:-116px}",
      );
      // The tail narrows to the same proportion as the core (15.5 / 18) when the front reaches it
      expect(stops(keyframes(css, "rs-wh-thin"), "transform:scaleY(.86)")).toEqual([
        "34.8%",
        "82.8%",
      ]);
    });

    it("SC-002: the swap of back and belly does not jump at the seam (the start and the end are one dash period apart)", () => {
      const { css } = setup();
      const pattern = (rule: RegExp) => (rule.exec(css)?.[1] ?? "").split(" ").map(Number);
      // Back and belly: the offset goes 116 → -108 in a cycle, which is one dash period
      const [dash = Number.NaN, gap = Number.NaN] = pattern(
        /\.rs-wh-roll\{fill:none;stroke-dasharray:([\d. ]+);stroke-dashoffset:116px\}/,
      );
      expect(dash + gap).toBe(116 - -108);
      // The dash is longer than the line (100) by the 8 the offset drifts while it lies still, and
      // at rest it is clear of both ends of the line
      expect(dash).toBe(100 + 8);
      expect(116 - dash).toBeGreaterThan(0);
      // The narrow stretch: every stop of the offset (116, 0, -116) is a whole number of periods
      // apart, and at those stops the gap lies beyond the end of the line
      const [full = Number.NaN, narrow = Number.NaN] = pattern(
        /\.rs-wh-ln\{[^}]*stroke-dasharray:([\d. ]+);stroke-dashoffset:116px\}/,
      );
      expect(full).toBe(100);
      expect(full + narrow).toBe(116);
    });

    it("FR-006: while belly-up the mouth gapes and the tongue hangs out; at rest both are hidden", () => {
      const { frame, css } = setup();
      const under = frame.querySelector(".rs-wh-hd g.rs-wh-vh");
      expect(under?.querySelectorAll(".rs-wh-mouth").length).toBe(1);
      expect(under?.querySelectorAll(".rs-wh-tongue").length).toBe(1);
      // The lower jaw lies on the lining of the mouth, which shows around it
      expect(under?.querySelector(".rs-wh-mouth")?.nextElementSibling?.classList).toContain(
        "rs-wh-body",
      );
      // The open mouth and the tongue exist nowhere else
      expect(frame.querySelectorAll(".rs-wh-mouth, .rs-wh-tongue").length).toBe(2);
      // When motion is stopped (no animation), the ventral side is squashed away and transparent
      expect(css).toMatch(/\.rs-wh-v\{[^}]*transform:translateY\(-9px\) scaleY\(0\);opacity:0\}/);
      expect(css).toMatch(/\.rs-wh-vh\{[^}]*transform:skewY\(26\.6deg\) scaleY\(0\);opacity:0\}/);
      // The tongue is out only while the ventral side is shown (24–66 %), and stays out
      expect(css).toContain(".rs-wh-b-play-dead .rs-wh-tongue{animation:rs-wh-loll ");
      expect(stops(keyframes(css, "rs-wh-loll"), "transform:scale(1)")).toEqual(["32%", "62%"]);
      // The tongue is forked: one line that splits in two at its tip
      expect(under?.querySelector(".rs-wh-tongue")?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
    });

    it("FR-010: does not spread the neck, lunge or throw sand", () => {
      expect(setup().css).not.toMatch(/\.rs-wh-b-play-dead [^{]*\.rs-wh-(hood|hd|f|grain|g2)\{/);
    });
  });

  describe("Behavior: Hood bluff", () => {
    it("FR-008: the neck flattens out and ripples, and the head lunges twice with the mouth closed", () => {
      const { frame, css } = setup({ behavior: "hood-bluff" });
      expect(frame.querySelectorAll(".rs-wh-d .rs-wh-hood").length).toBe(1);
      expect(css).toContain(".rs-wh-b-hood-bluff .rs-wh-hood{animation:rs-wh-hood ");
      expect(css).toContain(".rs-wh-b-hood-bluff .rs-wh-f{animation:rs-wh-strike ");
      // When motion is stopped (no animation), the neck is squashed to the width of the body
      expect(css).toMatch(/\.rs-wh-hood\{[^}]*transform:scaleY\(\.58\)\}/);
      const hood = keyframes(css, "rs-wh-hood");
      expect(stops(hood, "transform:scaleY(.58)")).toEqual(["0%", "4%", "98%", "100%"]);
      // Spread for most of the cycle, with two small ripples
      expect(stops(hood, "transform:scaleY(1)")).toEqual(["14%", "26%", "38%", "88%"]);
      expect(stops(hood, "transform:scaleY(.86)")).toEqual(["20%", "32%"]);
      // Two lunges forward (+x), each after pulling back, all while the neck is spread
      const strike = keyframes(css, "rs-wh-strike");
      expect(stops(strike, "transform:translateX(6px)")).toEqual(["48%", "68%"]);
      expect(stops(strike, "transform:translateX(-2.5px)")).toEqual(["44%", "64%"]);
    });

    it("FR-008, FR-010: the mouth does not open, the tongue does not come out and it does not roll over", () => {
      const { css } = setup({ behavior: "hood-bluff" });
      expect(css).not.toMatch(
        /\.rs-wh-b-hood-bluff [^{]*\.rs-wh-(v|vh|d|sq|e1|e2|tongue|ln|roll|tq|tu|all|grain|g2)\{/,
      );
    });
  });

  describe("Behavior: Dig with the snout", () => {
    it("FR-009: the head sweeps from side to side while pushing forward, and sand flies to either side in turn", () => {
      const { frame, css } = setup({ behavior: "dig" });
      expect(css).toContain(".rs-wh-b-dig .rs-wh-f{animation:rs-wh-dig calc(2s ");
      expect(css).toContain(".rs-wh-b-dig .rs-wh-hd{animation:rs-wh-sweep calc(1s ");
      // The neck swings to one side and the other twice per cycle while it moves forward and back
      expect(keyframes(css, "rs-wh-dig")).toBe(
        "0%,100%{transform:translateX(0) rotate(-5deg)}25%,75%{transform:translateX(1.5px) rotate(5deg)}50%{transform:translateX(3px) rotate(-5deg)}",
      );
      // The head swings the same way as the neck, with the same period
      expect(keyframes(css, "rs-wh-sweep")).toBe(
        "0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}",
      );
      // Sand on either side of the snout, hidden when motion is stopped; the second side is thrown
      // half a sweep later
      const grains = frame.querySelectorAll(".rs-wh-grain");
      expect(grains.length).toBe(2);
      grains.forEach((grain) => expect(grain.querySelectorAll("circle").length).toBe(3));
      expect(css).toMatch(/\.rs-wh-grain\{[^}]*opacity:0\}/);
      expect(css).toContain(".rs-wh-b-dig .rs-wh-grain{animation:rs-wh-toss calc(1s ");
      expect(css).toContain(".rs-wh-b-dig .rs-wh-g2{animation-delay:calc(-.5s / var(--rs-speed))}");
      expect(frame.querySelectorAll(".rs-wh-g2").length).toBe(1);
    });

    it("FR-010: does not spread the neck, open the mouth or roll over", () => {
      const { css } = setup({ behavior: "dig" });
      expect(css).not.toMatch(
        /\.rs-wh-b-dig [^{]*\.rs-wh-(hood|v|vh|d|sq|e1|e2|tongue|ln|roll|tq|tu|all)\{/,
      );
    });
  });

  describe("Colors and morphs", () => {
    it("FR-013: Normal is a tan body with dark brown blotches and a near-black belly", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#c9a063");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("#5a4028");
      expect(frame.style.getPropertyValue("--rs-belly")).toBe("#2d2622");
      expect(Math.max(...channels(frame.style.getPropertyValue("--rs-belly")))).toBeLessThan(0x40);
    });

    it("FR-014: in mono, the body and the tongue are ink, and the blotches, belly, eyes and mouth are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      for (const token of ["--rs-blotch", "--rs-belly", "--rs-eye", "--rs-mouth"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
    });

    it.each(WESTERN_HOGNOSE_SNAKE_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: WesternHognoseSnakeMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-wh-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each color morph has a different body color (Anaconda keeps the colors of Normal)", () => {
      const colors = WESTERN_HOGNOSE_SNAKE_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return [m.id, color] as const;
      });
      const body = new Map(colors);
      expect(body.get("anaconda")).toBe(body.get("normal"));
      body.delete("anaconda");
      expect(new Set(body.values()).size).toBe(body.size);
    });

    it("FR-016: Albino uses no black pigment (blotches, belly and eyes are not close to black) and has reddish eyes", () => {
      const { frame } = setup({ morph: "albino" });
      for (const token of ["--rs-body", "--rs-blotch", "--rs-belly", "--rs-eye"]) {
        const hex = frame.style.getPropertyValue(token);
        expect(Math.max(...channels(hex)), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      const [red = 0, green = 0, blue = 0] = channels(frame.style.getPropertyValue("--rs-eye"));
      expect(red).toBeGreaterThan(green + 0x40);
      expect(red).toBeGreaterThan(blue + 0x40);
    });

    it("FR-017: Anaconda has smaller and sparser blotches, but they do not disappear; the head and neck markings remain", () => {
      const { frame, css } = setup({ morph: "anaconda" });
      const rule =
        /\.rs-wh-m-anaconda \.rs-wh-bl\{stroke-width:([\d.]+);stroke-dasharray:([\d.]+) ([\d.]+)/.exec(
          css,
        );
      const [width, dash, gap] = [rule?.[1], rule?.[2], rule?.[3]].map(Number);
      // Smaller than Normal (width 10.5, dash 6) but still there
      expect(width).toBeGreaterThan(0);
      expect(width).toBeLessThan(10.5);
      expect(dash).toBeGreaterThan(0);
      expect(dash).toBeLessThan(6);
      // Sparser than Normal (one blotch every 12.5)
      expect((dash ?? 0) + (gap ?? 0)).toBeGreaterThan(12.5);
      // The crossbars of the tail and the middle neck blotch are hidden; the pair of long neck
      // blotches and the markings of the head stay
      expect(css).toContain(".rs-wh-m-anaconda .rs-wh-tb,.rs-wh-m-anaconda .rs-wh-nx{opacity:0}");
      // The pair of long neck streaks is one path with two shapes
      const streaks = frame.querySelectorAll(".rs-wh-hood .rs-wh-blotch:not(.rs-wh-nx)");
      expect(streaks.length).toBe(1);
      expect(streaks[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(frame.querySelectorAll(".rs-wh-hd .rs-wh-blotch:not(.rs-wh-nx)").length).toBe(2);
      // The colors are those of Normal
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("#5a4028");
      // No other morph changes the pattern
      expect([...css.matchAll(/\.rs-wh-m-([a-z-]+)/g)].every((m) => m[1] === "anaconda")).toBe(
        true,
      );
    });

    it("FR-018: Axanthic uses no yellow or brown (body, blotches, belly and eyes are neutral grays)", () => {
      const { frame } = setup({ morph: "axanthic" });
      for (const token of ["--rs-body", "--rs-blotch", "--rs-belly", "--rs-eye"]) {
        const rgb = channels(frame.style.getPropertyValue(token));
        expect(Math.max(...rgb) - Math.min(...rgb), token).toBeLessThanOrEqual(8);
      }
    });

    it("FR-018: Arctic has a lighter ground and darker blotches than Normal", () => {
      const normal = setup().frame;
      const body = normal.style.getPropertyValue("--rs-body");
      const blotch = normal.style.getPropertyValue("--rs-blotch");
      document.body.innerHTML = "";
      const arctic = setup({ morph: "arctic" }).frame;
      expect(lightness(arctic.style.getPropertyValue("--rs-body"))).toBeGreaterThan(
        lightness(body),
      );
      expect(lightness(arctic.style.getPropertyValue("--rs-blotch"))).toBeLessThan(
        lightness(blotch),
      );
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of WESTERN_HOGNOSE_SNAKE_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
