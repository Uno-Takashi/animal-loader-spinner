import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  SALTWATER_CROCODILE_INFO,
  SaltwaterCrocodileSpinner,
} from "../../src/spinners/SaltwaterCrocodile";
import type { SaltwaterCrocodileBehavior } from "../../src/spinners/SaltwaterCrocodile";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/026-saltwater-crocodile/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof SaltwaterCrocodileSpinner>[0] = {}) {
  render(<SaltwaterCrocodileSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The stops of a keyframes rule as [percent, declaration] pairs, in order of time. */
function stops(css: string, name: string): [number, string][] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, at = "", body = ""]) =>
      at.split(",").map((p): [number, string] => [Number.parseFloat(p), body]),
    )
    .sort((a, b) => a[0] - b[0]);
}

/** The percents of the stops of a keyframes rule whose declaration contains the text. */
function at(css: string, name: string, text: string): number[] {
  return stops(css, name)
    .filter(([, d]) => d.includes(text))
    .map(([p]) => p);
}

/** The number in `<fn>(<number>…` of a declaration (NaN if absent). */
function value(declaration: string, fn: string): number {
  return Number.parseFloat(new RegExp(`${fn}\\((-?[\\d.]+)`).exec(declaration)?.[1] ?? "x");
}

/**
 * The largest rise between two consecutive points of the zig-zag of a path (its first run of `L`
 * commands): the height of its tallest tooth.
 */
function tallestTooth(path: Element | null): number {
  const zigzag = /(?:L-?[\d.]+ -?[\d.]+){2,}/.exec(path?.getAttribute("d") ?? "")?.[0] ?? "";
  const ys = [...zigzag.matchAll(/L-?[\d.]+ (-?[\d.]+)/g)].map((m) => Number(m[1]));
  let tallest = 0;
  for (let i = 1; i < ys.length; i += 1) {
    tallest = Math.max(tallest, Math.abs((ys[i] ?? 0) - (ys[i - 1] ?? 0)));
  }
  return tallest;
}

/** The heights of the closed sub-paths (teeth) of a path. */
function toothHeights(path: Element | null): number[] {
  return (path?.getAttribute("d") ?? "")
    .split("Z")
    .filter(Boolean)
    .map((tooth) => {
      const ys = [...tooth.matchAll(/[ML]-?[\d.]+ (-?[\d.]+)/g)].map((m) => Number(m[1]));
      return Math.max(...ys) - Math.min(...ys);
    });
}

/** The selectors of the rules under a behavior class. */
function behaviorRules(css: string, behavior: string): string[] {
  return [...css.matchAll(new RegExp(`\\.rs-sc-b-${behavior} ([^{]+)\\{`, "g"))].map(
    (m) => m[1] ?? "",
  );
}

describe("Saltwater crocodile", () => {
  it("the species id is saltwater-crocodile and the spec is 026", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("saltwater-crocodile");
    expect(SALTWATER_CROCODILE_INFO.id).toBe("saltwater-crocodile");
    expect(SALTWATER_CROCODILE_INFO.spec).toBe("026-saltwater-crocodile");
    expect(SALTWATER_CROCODILE_INFO.scientificName).toBe("Crocodylus porosus");
  });

  it("follows the conventions shared by all species (FR-018: the cycles are 4, 6 and 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "sc", SALTWATER_CROCODILE_INFO);
    expect(SALTWATER_CROCODILE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 6, 6]);
  });

  it('the default behavior is "Death roll" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("death-roll");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-sc-b-death-roll")).toBe(true);
    expect(svg?.classList.contains("rs-sc-m-normal")).toBe(true);
  });

  it.each(SALTWATER_CROCODILE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: SaltwaterCrocodileBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-sc-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "high-walk" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("death-roll");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Morphology", () => {
    it("FR-002: the eye sits on the top of the head, which carries a ridge running forward from it", () => {
      const { frame } = setup();
      const eye = frame.querySelector(".rs-sc-upper circle.rs-sc-eye");
      expect(frame.querySelectorAll("circle").length).toBe(1);
      expect(eye).not.toBeNull();
      const ridge = frame.querySelector(".rs-sc-upper .rs-sc-ridge");
      const [startX = Number.NaN] = (ridge?.getAttribute("d") ?? "").match(/-?[\d.]+/g) ?? [];
      // The ridge starts in front of the eye (the head points right)
      expect(Number(startX)).toBeGreaterThan(Number(eye?.getAttribute("cx")));
      expect(frame.querySelectorAll(".rs-sc-ridge").length).toBe(1);
    });

    it("FR-003: upper and lower teeth both show with the mouth shut, and one lower tooth is the largest", () => {
      const { frame } = setup();
      const teeth = [...frame.querySelectorAll(".rs-sc-tooth")];
      expect(teeth.length).toBe(2);
      const upper = frame.querySelector(".rs-sc-upper .rs-sc-tooth");
      const lower = teeth.find((t) => t !== upper) ?? null;
      expect(upper).not.toBeNull();
      expect(lower?.closest(".rs-sc-upper")).toBeNull();
      // The lower teeth are drawn after (on top of) the upper jaw, so they are not covered by it
      const upperJaw = frame.querySelector(".rs-sc-upper");
      expect(
        upperJaw && lower
          ? upperJaw.compareDocumentPosition(lower) & Node.DOCUMENT_POSITION_FOLLOWING
          : 0,
      ).toBeTruthy();
      expect(toothHeights(upper).length).toBeGreaterThanOrEqual(3);
      const lowerHeights = toothHeights(lower);
      expect(lowerHeights.length).toBeGreaterThanOrEqual(3);
      const [largest = 0, next = 0] = [...lowerHeights].sort((a, b) => b - a);
      expect(largest).toBeGreaterThan(next * 1.3);
      // The large tooth is the one nearest the tip of the snout
      expect(lowerHeights.indexOf(largest)).toBe(lowerHeights.length - 1);
    });

    it("FR-004: low scutes on the back, a taller saw-toothed crest on the tail, and none on the neck", () => {
      const { frame } = setup();
      const back = frame.querySelector(".rs-sc-torso .rs-sc-scutes");
      const crests = [...frame.querySelectorAll(".rs-sc-seg .rs-sc-crest")];
      expect(frame.querySelectorAll(".rs-sc-scutes").length).toBe(1);
      expect(crests.length).toBe(3);
      expect(tallestTooth(back)).toBeGreaterThan(0);
      expect(tallestTooth(crests[0] ?? null)).toBeGreaterThan(tallestTooth(back));
      // Not spines or a sail: no tooth is taller than 3 units of the 100-unit frame
      for (const crest of crests) expect(tallestTooth(crest)).toBeLessThan(3);
      expect(frame.querySelector(".rs-sc-head .rs-sc-scutes")).toBeNull();
      expect(frame.querySelector(".rs-sc-head .rs-sc-crest")).toBeNull();
    });

    it("FR-005: the tail is 3 nested segments, each with dark bands", () => {
      const { frame } = setup();
      const segments = [...frame.querySelectorAll(".rs-sc-seg")];
      expect(segments.length).toBe(3);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
        expect(segment.querySelector(":scope > .rs-sc-flip > .rs-sc-mark")).not.toBeNull();
      });
    });

    it("FR-006: four short limbs on the torso, the hind limbs heavier than the forelimbs", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-sc-torso .rs-sc-limb").length).toBe(4);
      expect(frame.querySelectorAll(".rs-sc-limb.rs-sc-hind").length).toBe(2);
      expect(frame.querySelectorAll(".rs-sc-limb.rs-sc-fore").length).toBe(2);
      const width = (selector: string) =>
        Number(frame.querySelector(`${selector} .rs-sc-leg`)?.getAttribute("stroke-width"));
      expect(width(".rs-sc-hind")).toBeGreaterThan(width(".rs-sc-fore"));
    });
  });

  describe("Behavior: Death roll", () => {
    it("FR-007: the limbs are tucked, the tail is lined up with the body and the head and tail are bent toward the viewer before the first turn, until the last turn has ended", () => {
      const { css } = setup();
      const turning = at(css, "rs-sc-roll", "scaleY(-1)");
      const upright = at(css, "rs-sc-roll", "scaleY(1)");
      const first = Math.max(...upright.filter((p) => p < Math.min(...turning)));
      const last = Math.min(...upright.filter((p) => p > Math.max(...turning)));

      expect(css).toContain(".rs-sc-b-death-roll .rs-sc-limb{animation:rs-sc-tuck calc(4s ");
      expect(css).toContain(".rs-sc-b-death-roll .rs-sc-head{animation:rs-sc-cant calc(4s ");
      expect(css).toContain(".rs-sc-b-death-roll .rs-sc-seg{animation:rs-sc-cant calc(4s ");
      for (const [name, held] of [
        ["rs-sc-tuck", "scale(."],
        ["rs-sc-cant", "scaleX(var(--rs-sc-n))"],
      ] as const) {
        const [from = Number.NaN, to = Number.NaN] = at(css, name, held);
        expect(from, name).toBeLessThanOrEqual(first);
        expect(to, name).toBeGreaterThanOrEqual(last);
        // At rest at the start and the end of the cycle
        expect(stops(css, name)[0]?.[1]).not.toContain(held);
      }
      // Tucked: the limbs shrink into the body
      const tucked = stops(css, "rs-sc-tuck").find(([, d]) => d.includes("scale(."))?.[1] ?? "";
      expect(Number(/scale\(([\d.]+)\)/.exec(tucked)?.[1])).toBeLessThan(0.3);
      // At rest each tail segment keeps its drooping angle and nothing is shortened
      expect(stops(css, "rs-sc-cant")[0]?.[1]).toBe(
        "transform:rotate(var(--rs-sc-r,0deg)) scaleX(1)",
      );
      // The bend toward the viewer is drawn as a slight shortening: the head, and the tail more
      // than the head (the first tail segment carries the two nested in it)
      const left = (selector: string) =>
        Number(new RegExp(`\\.rs-sc-${selector}\\{[^}]*--rs-sc-n:([\\d.]+)`).exec(css)?.[1]);
      expect(left("head")).toBeLessThan(1);
      expect(left("head")).toBeGreaterThanOrEqual(0.8);
      expect(left("t1")).toBeLessThan(left("head"));
      expect(left("t1")).toBeGreaterThanOrEqual(0.8);
      expect(left("t2")).toBe(1);
      expect(left("t3")).toBe(1);
    });

    it("FR-007: while it turns, the head and every tail segment lie on the axis of the torso (no bow up or down)", () => {
      const { css } = setup();
      // The only pose held through the turns: no rotation of the head or of a tail segment
      const held = stops(css, "rs-sc-cant").filter(([p]) => p > 5 && p < 92);
      expect(held.length).toBe(2);
      for (const [, d] of held) expect(d).toBe("transform:rotate(0deg) scaleX(var(--rs-sc-n))");
      // No angle is kept for a C in the plane of the picture, and the animal as a whole is not
      // moved or turned (it spins where it lies)
      expect(css).not.toContain("--rs-sc-c");
      const moving = behaviorRules(css, "death-roll");
      expect(moving).not.toContain(".rs-sc-all");
      // Apart from the limbs folding back, nothing rotates in the plane of the picture
      for (const name of ["roll", "solid", "show", "back", "cant"]) {
        for (const [, d] of stops(css, `rs-sc-${name}`)) {
          expect(d.replace("rotate(var(--rs-sc-r,0deg))", ""), name).not.toMatch(
            /rotate\((?!0deg)/,
          );
        }
      }
      // Every part shares the axis y = 50: the joints of the head and of the tail segments
      for (const part of ["head", "t1", "t2", "t3", "flip", "under", "over"]) {
        expect(css, part).toMatch(
          new RegExp(`\\.rs-sc-${part}\\{[^}]*transform-origin:[\\d.]+px 50px`),
        );
      }
    });

    it("FR-008: every part turns around its own axis, together, three times, always in the same direction", () => {
      const { frame, css } = setup();
      // One flip group in the head, the torso and each of the 3 tail segments
      expect(frame.querySelectorAll(".rs-sc-flip").length).toBe(5);
      expect(frame.querySelector(".rs-sc-head > .rs-sc-flip")).not.toBeNull();
      expect(frame.querySelectorAll(".rs-sc-seg > .rs-sc-flip").length).toBe(3);
      expect(css).toContain(".rs-sc-b-death-roll .rs-sc-flip{animation:rs-sc-roll calc(4s ");
      expect(css).toContain(".rs-sc-flip{transform-origin:50px 50px}");

      const belly = at(css, "rs-sc-roll", "scaleY(-1)");
      const back = at(css, "rs-sc-roll", "scaleY(1)");
      expect(belly.length).toBe(3);
      // The outline only flips about its long axis: it never rotates in the plane of the picture
      for (const [, d] of stops(css, "rs-sc-roll")) expect(d).toMatch(/^transform:scaleY\(-?1\)$/);

      // Belly toward the viewer halfway from "back up" to "belly up" …
      const facingBelly = at(css, "rs-sc-show", "scaleY(1)");
      expect(facingBelly).toEqual(belly.map((p) => p - 5));
      // … and back toward the viewer halfway from "belly up" to "back up", in every turn
      const facingBack = at(css, "rs-sc-back", "scaleY(1)");
      expect(facingBack).toEqual(belly.map((p) => p + 5));
      const between = back.filter((p) => p > Math.min(...belly) && p < Math.max(...belly));
      for (const p of [...belly, ...between]) {
        expect(at(css, "rs-sc-show", "scaleY(0)")).toContain(p);
        expect(at(css, "rs-sc-back", "scaleY(0)")).toContain(p);
      }
      // Each part has a belly side and a back side to show
      expect(frame.querySelectorAll(".rs-sc-under").length).toBe(5);
      expect(frame.querySelectorAll(".rs-sc-over").length).toBe(5);
      expect(frame.querySelectorAll(".rs-sc-core").length).toBe(5);
    });

    it("FR-009: the mouth stays shut and there is no water", () => {
      const rules = behaviorRules(setup().css, "death-roll").join(" ");
      expect(rules).not.toContain("rs-sc-upper");
      expect(rules).not.toContain("rs-sc-water");
    });
  });

  describe("Behavior: Low float", () => {
    it("FR-010: a water surface appears, the body hangs tail-down under it and the head stays level", () => {
      const { frame, css } = setup({ behavior: "float" });
      expect(frame.querySelectorAll(".rs-sc-water").length).toBe(1);
      // The surface is outside the animal's group: it does not move with it
      expect(frame.querySelector(".rs-sc-all .rs-sc-water")).toBeNull();
      expect(css).toMatch(/\n\.rs-sc-water\{[^}]*opacity:0\}/);
      expect(css).toContain(".rs-sc-b-float .rs-sc-water{animation:rs-sc-ripple calc(3s ");
      for (const [, d] of stops(css, "rs-sc-ripple")) expect(d).toContain("opacity:1");

      expect(css).toContain(".rs-sc-b-float .rs-sc-all{animation:rs-sc-sink calc(6s ");
      expect(css).toContain(".rs-sc-b-float .rs-sc-head{animation:rs-sc-level calc(6s ");
      const sink = stops(css, "rs-sc-sink");
      const level = stops(css, "rs-sc-level");
      expect(sink.map(([p]) => p)).toEqual(level.map(([p]) => p));
      sink.forEach(([, d], i) => {
        // Tail down (the pivot is at the neck, the tail is to the left) …
        expect(value(d, "rotate")).toBeLessThan(0);
        // … and the head turned back by the same angle
        expect(value(level[i]?.[1] ?? "", "rotate")).toBe(-value(d, "rotate"));
      });
    });

    it("FR-010: stays sunk to the eye and the nostril for at least half of the cycle", () => {
      const { css } = setup({ behavior: "float" });
      const sink = stops(css, "rs-sc-sink").map(([p, d]): [number, number] => [
        p,
        value(d, "rotate"),
      ]);
      const deepest = Math.min(...sink.map(([, angle]) => angle));
      const held = sink.filter(([, angle]) => angle === deepest).map(([p]) => p);
      expect(Math.max(...held) - Math.min(...held)).toBeGreaterThanOrEqual(50);
      // It starts and ends higher in the water
      expect(sink[0]?.[1]).toBeGreaterThan(deepest);
      expect(sink[sink.length - 1]?.[1]).toBe(sink[0]?.[1]);
    });

    it("FR-011: does not spin, open its mouth or paddle", () => {
      const rules = behaviorRules(setup({ behavior: "float" }).css, "float").join(" ");
      for (const name of ["flip", "under", "over", "upper", "limb"]) {
        expect(rules, name).not.toContain(`rs-sc-${name}`);
      }
    });
  });

  describe("Behavior: Mouth gaping", () => {
    it("FR-012: the upper jaw rises with the top of the head about the jaw joint; the lower jaw stays", () => {
      const { frame, css } = setup({ behavior: "gape" });
      expect(css).toContain(".rs-sc-b-gape .rs-sc-upper{animation:rs-sc-gape calc(6s ");
      expect(css).toContain(".rs-sc-upper{transform-origin:74px 50px}");
      // The eye, the ridge and the upper teeth move with the upper jaw
      const upper = frame.querySelector(".rs-sc-upper");
      expect(upper?.querySelector(".rs-sc-eye")).not.toBeNull();
      expect(upper?.querySelector(".rs-sc-tooth")).not.toBeNull();
      // Snout up: a negative angle about a pivot behind the snout
      const open = stops(css, "rs-sc-gape").map(([, d]) => value(d, "rotate"));
      expect(Math.min(...open)).toBeLessThanOrEqual(-20);
      expect(Math.max(...open)).toBe(0);
      // Nothing else in the head moves on its own: the only moving parts are the upper jaw, the
      // head as a whole (a slight lift) and the breathing torso
      expect(behaviorRules(css, "gape").sort()).toEqual([
        ".rs-sc-head",
        ".rs-sc-torso",
        ".rs-sc-upper",
      ]);
    });

    it("FR-013: opens and closes slowly, and is held open for longer than it takes to open", () => {
      const { css } = setup({ behavior: "gape" });
      const shut = at(css, "rs-sc-gape", "rotate(0deg)");
      const wide = stops(css, "rs-sc-gape")
        .filter(([, d]) => value(d, "rotate") < 0)
        .map(([p]) => p);
      const [from = Number.NaN, to = Number.NaN] = [Math.min(...wide), Math.max(...wide)];
      const startsOpening = Math.max(...shut.filter((p) => p < from));
      const isShutAgain = Math.min(...shut.filter((p) => p > to));
      const seconds = (percent: number) => (percent / 100) * 6;
      expect(seconds(from - startsOpening)).toBeGreaterThanOrEqual(1);
      expect(seconds(isShutAgain - to)).toBeGreaterThanOrEqual(1);
      expect(to - from).toBeGreaterThan(from - startsOpening);
      // One slow opening per cycle (no snapping)
      expect(wide.length).toBe(2);
    });

    it("FR-014: does not spin, and there is no water", () => {
      const rules = behaviorRules(setup({ behavior: "gape" }).css, "gape").join(" ");
      for (const name of ["flip", "under", "over", "water", "limb", "seg"]) {
        expect(rules, name).not.toContain(`rs-sc-${name}`);
      }
    });
  });

  describe("What must not be drawn (FR-015)", () => {
    it("no tongue, prey, blood, bubbles, tears, spines or sail", () => {
      const { frame, css } = setup();
      for (const name of ["tongue", "prey", "blood", "bubble", "tear", "spine", "sail", "bulb"]) {
        expect(frame.querySelector(`[class*="rs-sc-${name}"]`), name).toBeNull();
        expect(css).not.toContain(`.rs-sc-${name}`);
      }
      expect(frame.querySelectorAll("ellipse").length).toBe(0);
    });
  });

  describe("Rest pose (FR-020)", () => {
    it("without animation: no water, no belly or back showing through the middle, no core", () => {
      const { css } = setup();
      expect(css).toMatch(/\n\.rs-sc-water\{[^}]*opacity:0\}/);
      expect(css).toMatch(/\n\.rs-sc-under\{[^}]*transform:scaleY\(0\)\}/);
      expect(css).toMatch(/\n\.rs-sc-over\{[^}]*transform:scaleY\(0\)\}/);
      expect(css).toMatch(/\n\.rs-sc-core\{[^}]*opacity:0\}/);
    });

    it("every motion belongs to a behavior (nothing moves in the rules shared by all behaviors)", () => {
      const { css } = setup();
      const animated = [...css.matchAll(/\n([^{}@\n]+)\{[^}]*animation:/g)].map((m) => m[1] ?? "");
      expect(animated.length).toBeGreaterThan(0);
      for (const selector of animated) expect(selector).toMatch(/^\.rs-sc-b-/);
    });

    it("at rest the tail droops toward the ground (each segment turned tip-down)", () => {
      const rest = [...setup().css.matchAll(/--rs-sc-r:(-?[\d.]+)deg/g)].map((m) => Number(m[1]));
      expect(rest.length).toBe(3);
      for (const angle of rest) expect(angle).toBeLessThan(0);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-016: a dark greenish-drab body, darker markings, a pale yellow underside and teeth", () => {
      const { frame, css } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#6a7a43");
      expect(frame.style.getPropertyValue("--rs-belly")).toBe("#d9c77f");
      expect(frame.style.getPropertyValue("--rs-band")).toBe("#35401f");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#e6da55");
      expect(frame.style.getPropertyValue("--rs-water")).toBe("#3f9ccf");
      // The teeth take the color of the underside
      expect(frame.querySelectorAll(".rs-sc-tooth.rs-sc-belly").length).toBe(2);
      expect(css).toContain(".rs-sc-belly{fill:var(--rs-belly)}");
    });

    it("FR-017: in mono, the body, the underside and the water are ink, and the eye and the markings are paper", () => {
      const { frame } = setup({ variant: "mono" });
      for (const token of ["--rs-body", "--rs-belly", "--rs-water"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-ink)");
      }
      for (const token of ["--rs-eye", "--rs-band"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
      // The line of the mouth and the ridge of the snout are drawn with the markings token
      expect(frame.querySelector(".rs-sc-lip.rs-sc-mark")).not.toBeNull();
      expect(frame.querySelector(".rs-sc-ridge.rs-sc-mark")).not.toBeNull();
      expect(speciesCss(frame)).toContain(
        ".rs-sc-mark{fill:none;stroke:var(--rs-band);stroke-linecap:round}",
      );
    });

    it("FR-019: there is only one morph, the wild type, and no morph-specific CSS", () => {
      expect(SALTWATER_CROCODILE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toContain(".rs-sc-m-");
    });

    it("the color prop replaces the body color and secondaryColor the underside", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#abcdef" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-belly")).toBe("#abcdef");
    });
  });
});
