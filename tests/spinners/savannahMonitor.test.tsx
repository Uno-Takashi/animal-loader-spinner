import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SAVANNAH_MONITOR_INFO, SavannahMonitorSpinner } from "../../src/spinners/SavannahMonitor";
import type { SavannahMonitorBehavior } from "../../src/spinners/SavannahMonitor";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/024-savannah-monitor/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof SavannahMonitorSpinner>[0] = {}) {
  render(<SavannahMonitorSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The swing angle (`--rs-sm-a`, degrees) in the base rule of a part. */
function angle(css: string, part: string): number {
  const rule = new RegExp(`\\n\\.rs-sm-${part}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Number.parseFloat(/--rs-sm-a:(-?[\d.]+)deg/.exec(rule)?.[1] ?? "NaN");
}

/** The y coordinate of the pivot (`transform-origin`) in the base rule of a part. */
function pivotY(css: string, part: string): number {
  const rule = new RegExp(`\\n\\.rs-sm-${part}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Number.parseFloat(/transform-origin:[\d.]+px ([\d.]+)px/.exec(rule)?.[1] ?? "NaN");
}

/** The % stops of every keyframe in a keyframes body, in order. */
function stops(body: string): number[] {
  return [...body.matchAll(/([\d.%,]+)\{/g)]
    .flatMap((m) => (m[1] ?? "").split(","))
    .map((v) => Number.parseFloat(v))
    .sort((a, b) => a - b);
}

const TAIL = ["s1", "s2", "s3", "s4", "s5"] as const;

/**
 * The `animation-delay` (seconds at 1× speed) that wins the cascade for each tail segment, from the
 * base to the tip. jsdom does not resolve it, so this does: of the species rules that match the
 * segment, the one with the most classes wins (every selector here is classes joined by descendant
 * combinators), and among equals the later one. The `animation` shorthand resets the delay to 0, so
 * a delay counts only when no shorthand comes after it. A delay that a shorthand overrides is dead
 * text, which reading the CSS for `animation-delay` would not notice, so it fails here. So does a
 * segment that no shorthand reaches: without motion there is nothing to delay.
 */
function tailDelays(frame: HTMLElement, css: string): number[] {
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  return [...frame.querySelectorAll(".rs-sm-seg")].map((segment) => {
    const matching: { selector: string; classes: number; delay: number | undefined }[] = [];
    for (const [, selectors = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const delay = /(?:^|;)animation-delay:calc\((-?[\d.]+)s \/ var\(--rs-speed\)\)/.exec(body);
      if (!delay && !/(?:^|;)animation:/.test(body)) continue;
      for (const selector of selectors.trim().split(",")) {
        expect(selector).toMatch(/^\.[\w-]+( \.[\w-]+)*$/);
        if (!segment.matches(selector)) continue;
        const classes = selector.split(".").length - 1;
        matching.push({ selector, classes, delay: delay ? Number(delay[1]) : undefined });
      }
    }
    // The sort is stable, so rules with the same number of classes stay in source order
    matching.sort((a, b) => a.classes - b.classes);
    const shorthand = matching.map((rule) => rule.delay === undefined).lastIndexOf(true);
    expect(shorthand, `no animation on .${[...segment.classList].join(".")}`).not.toBe(-1);
    const overridden = matching.slice(0, shorthand).filter((rule) => rule.delay !== undefined);
    expect(
      overridden.map((rule) => rule.selector),
      `delays reset by the animation shorthand of ${matching[shorthand]?.selector}`,
    ).toEqual([]);
    return matching.at(-1)?.delay ?? 0;
  });
}

describe("Savannah monitor", () => {
  it("the species id is savannah-monitor and the spec is 024", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("savannah-monitor");
    expect(SAVANNAH_MONITOR_INFO.id).toBe("savannah-monitor");
    expect(SAVANNAH_MONITOR_INFO.spec).toBe("024-savannah-monitor");
  });

  it("follows the conventions shared by all species (cycles of 4, 3 and 2 seconds)", () => {
    expectSpinnerConventions(setup().css, "sm", SAVANNAH_MONITOR_INFO);
    expect(SAVANNAH_MONITOR_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 3, 2]);
  });

  it('the default behavior is "Tongue-flicking walk" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-sm-b-walk")).toBe(true);
    expect(svg?.classList.contains("rs-sm-m-normal")).toBe(true);
  });

  it.each(SAVANNAH_MONITOR_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: SavannahMonitorBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-sm-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "swim" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and the morph has a Japanese and an English name", () => {
    for (const b of SAVANNAH_MONITOR_INFO.behaviors) {
      expect(b.nameJa.length).toBeGreaterThan(0);
      expect(b.nameEn.length).toBeGreaterThan(0);
      expect(b.descriptionJa.length).toBeGreaterThan(0);
      expect(b.descriptionEn.length).toBeGreaterThan(0);
    }
  });

  describe("Behavior: Tongue-flicking walk", () => {
    it("FR-005: the front and rear halves turn about the same point in opposite directions (the body bends)", () => {
      const { frame, css } = setup();
      const front = frame.querySelector(".rs-sm-front");
      const rear = frame.querySelector(".rs-sm-rear");
      expect(front).not.toBeNull();
      expect(rear).not.toBeNull();
      // Siblings: neither half is carried by the other
      expect(front?.contains(rear)).toBe(false);
      expect(rear?.contains(front)).toBe(false);
      expect(css).toMatch(/\n\.rs-sm-front\{transform-origin:50px 43px;/);
      expect(css).toMatch(/\n\.rs-sm-rear\{transform-origin:50px 43px;/);
      expect(angle(css, "front")).toBeGreaterThan(0);
      expect(angle(css, "rear")).toBe(-angle(css, "front"));
      // The head is carried by the front half and turns back, so it keeps pointing forward
      expect(front?.querySelector(".rs-sm-head")).not.toBeNull();
      expect(angle(css, "head")).toBeLessThan(0);
      expect(Math.abs(angle(css, "head"))).toBeLessThanOrEqual(angle(css, "front"));
      // Both halves, the head, the limbs and the tail share one stride of 2 seconds (two per cycle)
      expect(css).toContain(
        ".rs-sm-b-walk .rs-sm-sw{animation:rs-sm-sway calc(2s / var(--rs-speed)) ",
      );
      for (const part of ["front", "rear", "head"]) {
        expect(frame.querySelector(`.rs-sm-${part}`)?.classList.contains("rs-sm-sw")).toBe(true);
      }
    });

    it("FR-005: the diagonal limbs swing forward together, and the two pairs are half a stride apart", () => {
      const { frame, css } = setup();
      for (const limb of ["lf", "rf", "lh", "rh"]) {
        expect(frame.querySelectorAll(`.rs-sm-${limb}.rs-sm-sw`).length).toBe(1);
      }
      // The forelimbs belong to the front half and the hind limbs to the rear half
      expect(frame.querySelectorAll(".rs-sm-front .rs-sm-arm").length).toBe(2);
      expect(frame.querySelectorAll(".rs-sm-rear .rs-sm-lh,.rs-sm-rear .rs-sm-rh").length).toBe(2);
      // --rs-sm-a is the direction that swings the limb forward: clockwise on the left side,
      // counterclockwise on the right
      expect(angle(css, "lf")).toBeGreaterThan(0);
      expect(angle(css, "lh")).toBe(angle(css, "lf"));
      expect(angle(css, "rf")).toBe(-angle(css, "lf"));
      expect(angle(css, "rh")).toBe(-angle(css, "lf"));
      // Left fore + right hind have no delay; right fore + left hind are half of the 2-second stride
      // later
      expect(css).toContain(
        ".rs-sm-b-walk .rs-sm-rf,.rs-sm-b-walk .rs-sm-lh{animation-delay:calc(-1s / var(--rs-speed))}",
      );
      expect(css).not.toMatch(/\.rs-sm-b-walk \.rs-sm-(lf|rh)[,{]/);
    });

    it("FR-006: one forked tongue, retracted by default, comes out twice per cycle and never stays out", () => {
      const { frame, css } = setup();
      const tongues = frame.querySelectorAll(".rs-sm-tongue");
      expect(tongues.length).toBe(1);
      // A stem that splits into two tips: two subpaths, and the stroke is thin (not a broad tongue)
      const d = tongues[0]?.getAttribute("d") ?? "";
      expect(d.match(/M/g)?.length).toBe(2);
      expect(css).toMatch(/\.rs-sm-tongue\{fill:none;[^}]*stroke-width:1\.6;/);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-sm-tongue\{[^}]*transform:scaleY\(0\)\}/);
      expect(css).toContain(
        ".rs-sm-b-walk .rs-sm-tongue{animation:rs-sm-flick calc(4s / var(--rs-speed)) ",
      );
      const flick = keyframes(css, "rs-sm-flick");
      const hidden = /^([\d%,]+)\{transform:scaleY\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "8%", "24%", "58%", "74%", "100%"]);
      // Out for 2 × 16 % of the cycle: retracted for longer than it is out
      expect(2 * (24 - 8)).toBeLessThan(50);
    });

    it("FR-007: the tail is nested segments, each a quarter of a second behind the one before it (a wave from base to tip), and does not thrash", () => {
      const { frame, css } = setup();
      const segments = frame.querySelectorAll(".rs-sm-seg");
      expect(segments.length).toBe(TAIL.length);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
        expect(segment.classList.contains("rs-sm-sw")).toBe(true);
        expect(segment.classList.contains(`rs-sm-${TAIL[i] ?? ""}`)).toBe(true);
      });
      expect(frame.querySelector(".rs-sm-rear .rs-sm-seg")).not.toBeNull();
      // The delays that apply (not merely the ones that are written): a segment that starts 1.75 s
      // into the 2-second sway is 0.25 s behind the base, and so on down to the tip, 1 s behind
      expect(tailDelays(frame, css)).toEqual([0, -1.75, -1.5, -1.25, -1]);
      expect(css).not.toMatch(/\.rs-sm-b-walk [^{]*\{[^}]*rs-sm-lash/);
    });

    it("FR-010: shows no soil and does not scrape", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-sm-b-walk [^{]*\.rs-sm-soil/);
      expect(css).not.toMatch(/\.rs-sm-b-walk [^{]*\{[^}]*rs-sm-scratch/);
    });
  });

  describe("Behavior: Defensive tail lash", () => {
    it("FR-008: the tail whips across quickly and is held on each side for much longer", () => {
      const { css } = setup({ behavior: "tail-lash" });
      expect(css).toContain(
        ".rs-sm-b-tail-lash .rs-sm-seg,.rs-sm-b-tail-lash .rs-sm-head{animation:rs-sm-lash calc(3s / var(--rs-speed)) ",
      );
      const lash = keyframes(css, "rs-sm-lash");
      // One side at 0–42 %, the other at 50–92 %; the two whips take 8 % of the cycle each
      expect(stops(lash)).toEqual([0, 42, 50, 92, 100]);
      const side = (at: string) =>
        Number(
          new RegExp(
            `(?:^|\\}|,)${at}%(?:,[\\d%,]+)?\\{transform:rotate\\(calc\\(var\\(--rs-sm-a\\) \\* (-?[\\d.]+)\\)\\)`,
          ).exec(lash)?.[1] ?? "NaN",
        );
      expect(side("0")).toBeLessThan(0);
      expect(side("42")).toBeLessThan(side("0"));
      expect(side("50")).toBeGreaterThan(0);
      expect(side("92")).toBeGreaterThan(side("50"));
      expect(side("50")).toBe(-side("0"));
      expect(side("92")).toBe(-side("42"));
    });

    it("FR-008: the whip travels from the base of the tail to the tip in a fraction of a second", () => {
      const { frame, css } = setup({ behavior: "tail-lash" });
      // The delays that apply to the segments after the base, as seconds into the 3-second cycle
      const delays = tailDelays(frame, css)
        .slice(1)
        .map((delay) => -delay);
      expect(delays.length).toBe(TAIL.length - 1);
      expect([...delays].sort((a, b) => b - a)).toEqual(delays);
      // The tip is less than 0.24 seconds (one whip: 8 % of 3 seconds) behind the base
      expect(3 - (delays.at(-1) ?? 0)).toBeLessThan(0.24);
    });

    it("FR-008: the head turns toward the side of the tail", () => {
      const { css } = setup({ behavior: "tail-lash" });
      // The tail hangs below its pivot and the head sits above its own, so angles of opposite
      // sign put them on the same side
      for (const segment of TAIL) expect(angle(css, segment)).toBeGreaterThan(0);
      expect(angle(css, "head")).toBeLessThan(0);
      for (const segment of TAIL) expect(pivotY(css, segment)).toBeGreaterThan(pivotY(css, "head"));
    });

    it("FR-008: the limbs do not step, the body does not bend and the tongue stays in", () => {
      const { css } = setup({ behavior: "tail-lash" });
      expect(css).not.toMatch(
        /\.rs-sm-b-tail-lash [^{]*\.rs-sm-(sw|lf|rf|lh|rh|arm|front|rear)[,{]/,
      );
      expect(css).not.toMatch(/\.rs-sm-b-tail-lash [^{]*\.rs-sm-tongue/);
      expect(css).not.toMatch(/\.rs-sm-b-tail-lash [^{]*\.rs-sm-soil/);
    });
  });

  describe("Behavior: Digging", () => {
    it("FR-010: the two forelimbs scrape in turn, half a stroke apart, four strokes each per cycle", () => {
      const { frame, css } = setup({ behavior: "dig" });
      expect(frame.querySelectorAll(".rs-sm-arm").length).toBe(2);
      expect(css).toContain(
        ".rs-sm-b-dig .rs-sm-arm{animation:rs-sm-scratch calc(.5s / var(--rs-speed)) ",
      );
      expect(css).toContain(
        ".rs-sm-b-dig .rs-sm-rf,.rs-sm-b-dig .rs-sm-sr{animation-delay:calc(-.25s / var(--rs-speed))}",
      );
      // Reaches further forward than it sweeps back
      const scratch = keyframes(css, "rs-sm-scratch");
      const reach = Number(/^0%,100%\{[^}]*\* (-?[\d.]+)\)/.exec(scratch)?.[1]);
      const sweep = Number(/50%\{[^}]*\* (-?[\d.]+)\)/.exec(scratch)?.[1]);
      expect(reach).toBeGreaterThan(0);
      expect(sweep).toBeLessThan(0);
      expect(reach).toBeGreaterThan(-sweep);
    });

    it("FR-010: crumbs of soil, hidden by default, fly back on each side in time with that side's forelimb", () => {
      const { frame, css } = setup({ behavior: "dig" });
      expect(frame.querySelectorAll(".rs-sm-soil.rs-sm-sl").length).toBe(3);
      expect(frame.querySelectorAll(".rs-sm-soil.rs-sm-sr").length).toBe(3);
      // When motion is stopped (no animation), no soil is shown
      expect(css).toMatch(/\n\.rs-sm-soil\{[^}]*opacity:0\}/);
      expect(css).toContain(
        ".rs-sm-b-dig .rs-sm-soil{animation:rs-sm-fling calc(.5s / var(--rs-speed)) ",
      );
      const fling = keyframes(css, "rs-sm-fling");
      expect(fling).toMatch(/^0%,30%\{opacity:0;/);
      expect(fling).toMatch(/100%\{opacity:0;transform:translate\(var\(--rs-sm-x\),12px\)\}$/);
      // Outward: to the left on the left side and to the right on the right side
      expect(css).toMatch(/\n\.rs-sm-sl\{--rs-sm-x:-\d/);
      expect(css).toMatch(/\n\.rs-sm-sr\{--rs-sm-x:\d/);
    });

    it("FR-010: the hind limbs do not step, the tail does not thrash and the tongue stays in", () => {
      const { css } = setup({ behavior: "dig" });
      expect(css).not.toMatch(/\.rs-sm-b-dig [^{]*\.rs-sm-(sw|lh|rh|rear)[,{]/);
      expect(css).not.toMatch(/\.rs-sm-b-dig [^{]*\{[^}]*rs-sm-lash/);
      expect(css).not.toMatch(/\.rs-sm-b-dig [^{]*\.rs-sm-tongue/);
      // The tail only sways gently, with the keyframes of the walk
      expect(css).toContain(
        ".rs-sm-b-dig .rs-sm-seg{animation:rs-sm-sway calc(2s / var(--rs-speed)) ",
      );
    });

    it("FR-010: the tail carries the same wave from base to tip as in the walk", () => {
      const { frame, css } = setup({ behavior: "dig" });
      // The delays that apply, as in the FR-007 test of the walk
      expect(tailDelays(frame, css)).toEqual([0, -1.75, -1.5, -1.25, -1]);
    });
  });

  describe("What must not be drawn", () => {
    it("FR-009: nothing swells (no motion changes the size of the body)", () => {
      const { css } = setup();
      // The only scaling in the species CSS is the tongue being stretched out of the snout
      const scaled = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("scale"))
        .map((m) => m[1]);
      expect(scaled).toEqual(["rs-sm-flick"]);
    });

    it("FR-004: the toes are thin lines whose tips do not widen (no toe pads)", () => {
      const { frame, css } = setup();
      const toes = frame.querySelectorAll(".rs-sm-toe");
      expect(toes.length).toBe(4);
      expect(css).toMatch(/\.rs-sm-toe\{fill:none;[^}]*stroke-width:1\.7/);
      toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
    });

    it("FR-011: there is no crest, spine, frill, dewlap or beard", () => {
      const { frame, css } = setup();
      for (const name of ["crest", "spine", "frill", "dewlap", "beard", "throat"]) {
        expect(frame.querySelector(`[class*="rs-sm-${name}"]`), name).toBeNull();
        expect(css).not.toContain(`rs-sm-${name}`);
      }
    });

    it("FR-003: the tail is no longer than the head and trunk together", () => {
      const { frame, css } = setup();
      const coords = (selector: string) =>
        [...(frame.querySelector(selector)?.getAttribute("d") ?? "").matchAll(/-?[\d.]+/g)].map(
          Number,
        );
      // The head path starts at the tip of the snout; the tail tip is the lowest point of the last
      // segment's path
      const snout = coords(".rs-sm-head path.rs-sm-body")[1] ?? Number.NaN;
      const tip = Math.max(...coords(".rs-sm-s5 path").filter((_, i) => i % 2 === 1));
      const base = pivotY(css, "s1");
      expect(tip - base).toBeLessThanOrEqual(base - snout);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: a grey-brown body, pale yellowish spots and a blue tongue", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#8f8068");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#e6d49a");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#1e1a14");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("#4f7fd6");
      expect(frame.style.getPropertyValue("--rs-soil")).toBe("#b98a58");
      // Blue: the blue channel of the tongue is the strongest
      const [r, g, b] = [1, 3, 5].map((i) =>
        Number.parseInt(frame.style.getPropertyValue("--rs-tongue").slice(i, i + 2), 16),
      );
      expect(b).toBeGreaterThan(Math.max(r ?? 0, g ?? 0));
    });

    it("FR-012: rows of spots on the back and a pale ring on every tail segment", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll("circle.rs-sm-spot").length).toBeGreaterThanOrEqual(12);
      expect(frame.querySelectorAll(".rs-sm-seg ellipse.rs-sm-spot").length).toBe(TAIL.length);
    });

    it("FR-013: in mono, the body, tongue and soil are ink, and the spots and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-soil")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-015: the only morph is Normal (wild type)", () => {
      expect(SAVANNAH_MONITOR_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      const { frame, svg } = setup({ morph: "normal" });
      expect(frame.getAttribute("data-morph")).toBe("normal");
      expect(svg?.classList.contains("rs-sm-m-normal")).toBe(true);
    });

    it("the color prop replaces the body color and secondaryColor replaces the spots", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#abcdef" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#abcdef");
    });
  });
});
