import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  CHINESE_SOFTSHELL_TURTLE_INFO,
  ChineseSoftshellTurtleSpinner,
} from "../../src/spinners/ChineseSoftshellTurtle";
import type {
  ChineseSoftshellTurtleBehavior,
  ChineseSoftshellTurtleMorph,
} from "../../src/spinners/ChineseSoftshellTurtle";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/020-chinese-softshell-turtle/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof ChineseSoftshellTurtleSpinner>[0] = {}) {
  render(<ChineseSoftshellTurtleSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/**
 * The list of % stops in a keyframes body that carry the declaration (`0%,6%{…}` → [0, 6]),
 * across every block that carries it.
 */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...body.matchAll(new RegExp(`([\\d.%,]+)\\{${escaped}\\}`, "g"))].flatMap((m) =>
    (m[1] ?? "")
      .split(",")
      .filter(Boolean)
      .map((v) => Number.parseFloat(v)),
  );
}

/** How far behind the first limb a limb starts (seconds). 0 without a (negative) delay. */
function lag(css: string, behavior: string, limb: string, cycle: number): number {
  const delay = new RegExp(
    `\\.rs-st-b-${behavior} \\.rs-st-${limb},[^{]*\\{animation-delay:calc\\(-([\\d.]+)s`,
  ).exec(css)?.[1];
  return delay === undefined ? 0 : Math.round((cycle - Number(delay)) * 100) / 100;
}

/** The value of a custom property (a number with a unit) in the base rule of a limb. */
function limbVar(css: string, limb: string, name: string): number {
  const rule = new RegExp(`\\.rs-st-${limb}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Number.parseFloat(new RegExp(`--rs-st-${name}:(-?[\\d.]+)`).exec(rule)?.[1] ?? "NaN");
}

/** The selectors of the rules that animate under a behavior class. */
function animated(css: string, behavior: string): string[] {
  return [...css.matchAll(/([^{}\n]+)\{animation:rs-st-[\w-]+ /g)]
    .map((m) => (m[1] ?? "").trim())
    .filter((selector) => selector.startsWith(`.rs-st-b-${behavior} `));
}

/** The CSS without its keyframes. */
function rulesOnly(css: string): string {
  return css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
}

/** Greater than 1 outside the oval of the shell, less than 1 inside it. */
function outside(shell: Element | null, x: number, y: number): number {
  const n = (name: string) => Number(shell?.getAttribute(name));
  return ((x - n("cx")) / n("rx")) ** 2 + ((y - n("cy")) / n("ry")) ** 2;
}

/** The y of the front edge of the shell on the center line. */
function shellFront(shell: Element | null): number {
  return Number(shell?.getAttribute("cy")) - Number(shell?.getAttribute("ry"));
}

const LIMBS = ["fl", "fr", "hl", "hr"] as const;
const TOKENS = ["shell", "blotch", "skin", "eye", "water"] as const;
// How far the neck is drawn back at most (the anticipation of the strike), in viewBox units.
const DRAWN_BACK = 21;

describe("Chinese softshell turtle", () => {
  it("the species id is chinese-softshell-turtle and the spec is 020", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("chinese-softshell-turtle");
    expect(CHINESE_SOFTSHELL_TURTLE_INFO.id).toBe("chinese-softshell-turtle");
    expect(CHINESE_SOFTSHELL_TURTLE_INFO.spec).toBe("020-chinese-softshell-turtle");
  });

  it("FR-018: follows the conventions shared by all species (cycles: Snorkel 6 seconds, Swim 2 seconds, Strike 3 seconds)", () => {
    expectSpinnerConventions(setup().css, "st", CHINESE_SOFTSHELL_TURTLE_INFO);
    expect(CHINESE_SOFTSHELL_TURTLE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([6, 2, 3]);
  });

  it('the default behavior is "Snorkel" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("snorkel");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-st-b-snorkel")).toBe(true);
    expect(svg?.classList.contains("rs-st-m-normal")).toBe(true);
  });

  it.each(CHINESE_SOFTSHELL_TURTLE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: ChineseSoftshellTurtleBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-st-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "bask" as never, morph: "golden" as never });
    expect(frame.getAttribute("data-behavior")).toBe("snorkel");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and morph has a Japanese and an English name, and every behavior a description in both", () => {
    for (const behavior of CHINESE_SOFTSHELL_TURTLE_INFO.behaviors) {
      expect(behavior.nameJa).not.toBe("");
      expect(behavior.nameEn).toMatch(/^[A-Z][A-Za-z ]+$/);
      expect(behavior.descriptionJa).not.toBe("");
      expect(behavior.descriptionEn).toMatch(/^[A-Z].*\.$/);
    }
    for (const morph of CHINESE_SOFTSHELL_TURTLE_INFO.morphs) {
      expect(morph.nameJa).not.toBe("");
      expect(morph.nameEn).toMatch(/^[A-Z]/);
    }
  });

  describe("Behavior: Snorkel", () => {
    it("FR-007: the neck stretches slowly, holds at the surface, and draws back about as slowly", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-st-neck").length).toBe(1);
      expect(css).toContain(".rs-st-b-snorkel .rs-st-neck{animation:rs-st-rise calc(6s / ");
      const rise = keyframes(css, "rs-st-rise");
      const back = stops(rise, "transform:translateY(19px)");
      const out = stops(rise, "transform:translateY(0)");
      expect(back).toEqual([0, 6, 94, 100]);
      expect(out).toEqual([30, 74]);
      const [, outFrom = 0, inTo = 0] = back;
      const [outTo = 0, inFrom = 0] = out;
      // Slow: stretching takes at least a second of the 6-second cycle, and drawing back takes at
      // least two thirds as long as stretching
      expect(((outTo - outFrom) / 100) * 6).toBeGreaterThanOrEqual(1);
      expect((inTo - inFrom) * 1.5).toBeGreaterThanOrEqual(outTo - outFrom);
      // Held at the surface for longer than it takes to get there
      expect(inFrom - outTo).toBeGreaterThan(outTo - outFrom);
      // Drawn back and still for a small part of the cycle
      expect(100 - inTo + outFrom).toBeLessThanOrEqual(15);
    });

    it("FR-008: two ripples spread from the snout tip, one after the other, only while the neck is fully stretched, and fade", () => {
      const { frame, css } = setup();
      const rings = frame.querySelectorAll(".rs-st-ring");
      expect(rings.length).toBe(2);
      // Centered on the tip of the snout (the top of the head shape)
      const tip = Number(
        /^M[\d.]+ ([\d.]+)A([\d.]+) /
          .exec(frame.querySelector(".rs-st-head")?.getAttribute("d") ?? "")
          ?.slice(1)
          .map(Number)
          .reduce((y, r) => y - r),
      );
      expect(tip).toBeCloseTo(9.5, 5);
      for (const ring of rings) {
        expect(ring.tagName.toLowerCase()).toBe("circle");
        expect(Number(ring.getAttribute("cx"))).toBe(50);
        expect(Math.abs(Number(ring.getAttribute("cy")) - tip)).toBeLessThanOrEqual(1);
        // Small: it stays around the snout and inside the frame, and never reaches the shell
        const r = Number(ring.getAttribute("r"));
        expect(Number(ring.getAttribute("cy")) - r - 0.7).toBeGreaterThan(0);
        expect(Number(ring.getAttribute("cy")) + r).toBeLessThan(
          shellFront(frame.querySelector(".rs-st-shell")) - 20,
        );
        // Not part of the animal: it does not move with the neck or the body
        expect(ring.closest(".rs-st-all")).toBeNull();
      }
      expect(css).toMatch(/\.rs-st-ring\{[^}]*transform-origin:50px 10px/);
      expect(css).toContain(".rs-st-b-snorkel .rs-st-ring{animation:rs-st-ripple calc(6s / ");

      const ripple = keyframes(css, "rs-st-ripple");
      // Invisible → visible → spread out and invisible again (a fade, not a flash)
      expect(stops(ripple, "transform:scale(.3);opacity:0")).toEqual([0, 32]);
      expect(stops(ripple, "opacity:.9")).toEqual([35]);
      expect(stops(ripple, "opacity:.6")).toEqual([48]);
      expect(stops(ripple, "transform:scale(1);opacity:0")).toEqual([56, 100]);
      // The second ring starts 0.6 s (10 % of the cycle) after the first
      expect(css).toContain(".rs-st-b-snorkel .rs-st-late{animation-delay:calc(-5.4s / ");
      expect(frame.querySelectorAll(".rs-st-ring.rs-st-late").length).toBe(1);
      // Both are visible only inside the time the neck is fully stretched (30–74 %)
      const [outTo = 0, inFrom = 0] = stops(
        keyframes(css, "rs-st-rise"),
        "transform:translateY(0)",
      );
      expect(32).toBeGreaterThanOrEqual(outTo);
      expect(56 + 10).toBeLessThanOrEqual(inFrom);
    });

    it("FR-010: only the neck and the ripples move (the limbs, the tail and the body lie still)", () => {
      const { css } = setup();
      expect(animated(css, "snorkel")).toEqual([
        ".rs-st-b-snorkel .rs-st-neck",
        ".rs-st-b-snorkel .rs-st-ring",
      ]);
    });
  });

  describe("Behavior: Swim", () => {
    it("FR-012: the limbs swing about their bases; the two diagonal limbs move together and the two pairs are half a cycle apart", () => {
      const { frame, css } = setup({ behavior: "swim" });
      expect(frame.querySelectorAll(".rs-st-limb").length).toBe(4);
      expect(css).toContain(".rs-st-b-swim .rs-st-limb{animation:rs-st-row calc(2s / ");
      const row = keyframes(css, "rs-st-row");
      expect(stops(row, "transform:rotate(var(--rs-st-f))")).toEqual([0, 100]);
      expect(stops(row, "transform:rotate(var(--rs-st-r))")).toEqual([50]);
      expect(row).not.toMatch(/translate|scale/);
      const phase = Object.fromEntries(LIMBS.map((limb) => [limb, lag(css, "swim", limb, 2)]));
      // Left fore and right hind together; right fore and left hind together, 1 s (half of the
      // 2-second cycle) later. The left and right forelimbs never stroke at the same time
      expect(phase).toEqual({ fl: 0, hr: 0, fr: 1, hl: 1 });
      // Each limb pivots at its base, under the shell
      const shell = frame.querySelector(".rs-st-shell");
      for (const limb of LIMBS) {
        const [, x = "", y = ""] =
          new RegExp(`\\.rs-st-${limb}\\{transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(css) ?? [];
        expect(outside(shell, Number(x), Number(y)), limb).toBeLessThan(1);
      }
      // Forward and backward are opposite turns, mirrored between left and right
      for (const [left, right] of [
        ["fl", "fr"],
        ["hl", "hr"],
      ] as const) {
        expect(limbVar(css, left, "f")).toBeGreaterThan(0);
        expect(limbVar(css, left, "r")).toBeLessThan(0);
        expect(limbVar(css, right, "f")).toBe(-limbVar(css, left, "f"));
        expect(limbVar(css, right, "r")).toBe(-limbVar(css, left, "r"));
      }
    });

    it("FR-013: the webbing is spread on the backward stroke and folded on the forward return", () => {
      const { css } = setup({ behavior: "swim" });
      expect(css).toContain(".rs-st-b-swim .rs-st-web{animation:rs-st-feather calc(2s / ");
      const feather = keyframes(css, "rs-st-feather");
      // The backward stroke is 0–50 % of the limb's cycle, and the return is 50–100 %
      expect(stops(feather, "transform:scaleX(1)")).toEqual([0, 42, 100]);
      const folded = stops(feather, "transform:scaleX(.45)");
      expect(folded).toEqual([54, 90]);
      for (const at of folded) {
        expect(at).toBeGreaterThan(50);
        expect(at).toBeLessThan(100);
      }
      // A foot shares the delay of its limb, so the two stay in step
      for (const limb of ["fr", "hl"]) {
        expect(css).toMatch(
          new RegExp(
            `\\.rs-st-b-swim \\.rs-st-${limb},\\.rs-st-b-swim \\.rs-st-${limb} \\.rs-st-web\\{`,
          ),
        );
      }
    });

    it("FR-013: the neck stays forward (it is never drawn back to the shell), and there are no ripples", () => {
      const { css } = setup({ behavior: "swim" });
      expect(css).toContain(".rs-st-b-swim .rs-st-neck{animation:rs-st-reach calc(1s / ");
      const reach = keyframes(css, "rs-st-reach");
      const offsets = [...reach.matchAll(/translateY\(([\d.]+)px\)/g)].map((m) => Number(m[1]));
      expect(offsets.length).toBeGreaterThan(0);
      // Less than half of the snorkel's drawn-back distance (19)
      for (const offset of offsets) expect(offset).toBeLessThan(9.5);
      expect(reach).not.toMatch(/translateX|translate\(|rotate|skew|scale/);
      expect(animated(css, "swim").some((selector) => selector.includes("ring"))).toBe(false);
      expect(animated(css, "swim")).toEqual([
        ".rs-st-b-swim .rs-st-limb",
        ".rs-st-b-swim .rs-st-web",
        ".rs-st-b-swim .rs-st-all",
        ".rs-st-b-swim .rs-st-neck",
      ]);
    });
  });

  describe("Behavior: Strike", () => {
    it("FR-011: the neck waits drawn back, shoots out in a tenth of the cycle or less, and draws back at least three times as slowly", () => {
      const { css } = setup({ behavior: "strike" });
      expect(css).toContain(".rs-st-b-strike .rs-st-neck{animation:rs-st-snap calc(3s / ");
      const snap = keyframes(css, "rs-st-snap");
      const back = stops(snap, "transform:translateY(19px)");
      const wound = stops(snap, `transform:translateY(${DRAWN_BACK}px)`);
      const out = stops(snap, "transform:translateY(0)");
      expect(back).toEqual([0, 40, 86, 100]);
      expect(wound).toEqual([47]);
      expect(out).toEqual([53, 60]);
      const [, waitTo = 0, inTo = 0] = back;
      const [shootFrom = 0] = wound;
      const [outTo = 0, inFrom = 0] = out;
      // Lying in wait: drawn back and still for at least a third of the cycle
      expect(100 - inTo + waitTo).toBeGreaterThanOrEqual(100 / 3);
      // The shot
      expect(outTo - shootFrom).toBeLessThanOrEqual(10);
      // The return
      expect(inTo - inFrom).toBeGreaterThanOrEqual((outTo - shootFrom) * 3);
      // Far faster than the snorkel's stretch, in seconds
      const rise = keyframes(css, "rs-st-rise");
      const [, riseFrom = 0] = stops(rise, "transform:translateY(19px)");
      const [riseTo = 0] = stops(rise, "transform:translateY(0)");
      expect(((outTo - shootFrom) / 100) * 3 * 5).toBeLessThan(((riseTo - riseFrom) / 100) * 6);
    });

    it("FR-010, FR-011: only the neck and the body move (the limbs do not paddle), and there are no ripples", () => {
      const { css } = setup({ behavior: "strike" });
      expect(animated(css, "strike")).toEqual([
        ".rs-st-b-strike .rs-st-neck",
        ".rs-st-b-strike .rs-st-all",
      ]);
      // The body only shifts forward a little, and is back in place when the cycle ends
      const lunge = keyframes(css, "rs-st-lunge");
      expect(stops(lunge, "transform:translateY(0)")).toEqual([0, 47, 70, 100]);
      expect(stops(lunge, "transform:translateY(-2.5px)")).toEqual([53]);
      expect(lunge).not.toMatch(/rotate|scale/);
    });
  });

  describe("Morphology", () => {
    it("FR-002: the shell is one smooth oval with no seams, rim ring, keel or teeth; its only marking is a few blotches", () => {
      const { frame, css } = setup();
      const shells = frame.querySelectorAll(".rs-st-shell");
      expect(shells.length).toBe(1);
      const [shell] = shells;
      expect(shell?.tagName.toLowerCase()).toBe("ellipse");
      // Rounded: a little longer than wide
      const ratio = Number(shell?.getAttribute("ry")) / Number(shell?.getAttribute("rx"));
      expect(ratio).toBeGreaterThan(1);
      expect(ratio).toBeLessThan(1.25);
      // Nothing of the scute-covered turtles (019, 006)
      expect(css).not.toMatch(/rs-st-(seam|rim|keel|scute)/);
      expect(css).not.toMatch(/stroke-dasharray/);
      expect(frame.querySelectorAll("[class*=seam],[class*=rim],[class*=keel]").length).toBe(0);
      // Only three kinds of line are drawn with a stroke: the limbs, the claws and the ripples
      const stroked = [...css.matchAll(/\.rs-st-([\w-]+)\{[^}]*stroke:/g)].map((m) => m[1]);
      expect(stroked).toEqual(["leg", "claw", "ring"]);
      // The blotches: a few filled circles, all well inside the shell
      const blotches = frame.querySelectorAll(".rs-st-blotch circle");
      expect(blotches.length).toBeGreaterThanOrEqual(4);
      expect(blotches.length).toBeLessThanOrEqual(9);
      for (const blotch of blotches) {
        const x = Number(blotch.getAttribute("cx"));
        const y = Number(blotch.getAttribute("cy"));
        expect(outside(shell ?? null, x, y)).toBeLessThan(0.75);
        expect(Number(blotch.getAttribute("r"))).toBeLessThan(3);
      }
      // What follows the shell in the drawing order is only the blotches
      expect(shell?.nextElementSibling?.getAttribute("class")).toBe("rs-st-blotch");
      expect(shell?.nextElementSibling?.nextElementSibling).toBeNull();
    });

    it("FR-003: the head narrows into a thin tubular snout, on a neck that shows for more than half the length of the shell", () => {
      const { frame } = setup();
      const d = frame.querySelector(".rs-st-head")?.getAttribute("d") ?? "";
      // The tube: a round tip of radius 1.6 (width 3.2), then straight sides down to y 13.2
      const tube = /^M([\d.]+) ([\d.]+)A([\d.]+) [\d.]+ 0 0 1 ([\d.]+) [\d.]+V([\d.]+)C/.exec(d);
      expect(tube).not.toBeNull();
      const [, left = "", top = "", radius = "", right = "", end = ""] = tube ?? [];
      const tubeWidth = Number(right) - Number(left);
      const tip = Number(top) - Number(radius);
      const tubeLength = Number(end) - tip;
      expect(tubeWidth).toBeCloseTo(Number(radius) * 2, 5);
      expect(tubeLength).toBeGreaterThan(tubeWidth * 1.5);
      // The head is far wider than the tube, and the neck is narrower than the head
      const xs = [...d.matchAll(/C[\d.]+ [\d.]+ [\d.]+ [\d.]+ ([\d.]+) [\d.]+/g)].map((m) =>
        Number(m[1]),
      );
      const headWidth = Math.max(...xs) - Math.min(...xs);
      expect(headWidth).toBeGreaterThan(tubeWidth * 3);
      const neck = /V([\d.]+)H([\d.]+)V/.exec(d);
      const neckWidth = (50 - Number(neck?.[2])) * 2;
      expect(neckWidth).toBeLessThan(headWidth);
      expect(neckWidth).toBeGreaterThan(tubeWidth * 2);
      // Fully stretched: from the snout tip to the front edge of the shell is more than half the
      // length of the shell, and the neck reaches under the shell (no gap)
      const shell = frame.querySelector(".rs-st-shell");
      const front = shellFront(shell);
      const shellLength = Number(shell?.getAttribute("ry")) * 2;
      expect(front - tip).toBeGreaterThan(shellLength / 2);
      expect(Number(neck?.[1])).toBeGreaterThan(front + 5);
      // Two eyes, on the head
      expect(frame.querySelectorAll(".rs-st-neck .rs-st-eye").length).toBe(2);
    });

    it("FR-004: each limb ends in a broad webbed paddle with exactly three claws", () => {
      const { frame } = setup();
      for (const limb of LIMBS) {
        const group = frame.querySelector(`.rs-st-limb.rs-st-${limb}`);
        expect(group, limb).not.toBeNull();
        expect(group?.querySelectorAll(".rs-st-leg").length).toBe(1);
        const web = group?.querySelector(".rs-st-web");
        // Inside the foot there are only the webbing (a filled shape) and the claws
        expect([...(web?.children ?? [])].map((c) => c.getAttribute("class"))).toEqual([
          "rs-st-skin",
          "rs-st-claw",
        ]);
        // A paddle: one closed shape, more than twice as wide at the toes as at the ankle
        const paddle = web?.querySelector(".rs-st-skin")?.getAttribute("d") ?? "";
        expect(paddle).toMatch(/^M[^M]+Z$/);
        const xs = [...paddle.matchAll(/[MLQ ](-?[\d.]+) -?[\d.]+/g)].map((m) => Number(m[1]));
        const ankle = Math.abs(Number(/^M(-?[\d.]+)/.exec(paddle)?.[1])) * 2;
        expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(ankle * 2);
        // Three claws, each short
        const claws = web?.querySelector(".rs-st-claw")?.getAttribute("d") ?? "";
        const segments = [
          ...claws.matchAll(/M(-?[\d.]+) (-?[\d.]+)(?:L(-?[\d.]+) (-?[\d.]+)|V(-?[\d.]+))/g),
        ];
        expect(segments.length, limb).toBe(3);
        expect(claws.match(/M/g)?.length).toBe(3);
        for (const [, x1, y1, x2, y2, v] of segments) {
          const length =
            v === undefined
              ? Math.hypot(Number(x2) - Number(x1), Number(y2) - Number(y1))
              : Math.abs(Number(v) - Number(y1));
          expect(length).toBeLessThan(3);
        }
      }
      // Right feet mirror left feet (the claws are on the leading side of every foot)
      const flip = (limb: string) =>
        /scale\(-/.test(
          frame
            .querySelector(`.rs-st-${limb} .rs-st-web`)
            ?.parentElement?.getAttribute("transform") ?? "",
        );
      expect(LIMBS.map(flip)).toEqual([false, true, false, true]);
    });

    it("FR-005: the tail is short, showing only a little beyond the rear edge of the shell", () => {
      const { frame } = setup();
      const tail = [
        ...(frame.querySelector(".rs-st-tail")?.getAttribute("d") ?? "").matchAll(
          /[ML]([\d.]+) ([\d.]+)/g,
        ),
      ].map((m) => [Number(m[1]), Number(m[2])] as const);
      expect(tail.length).toBe(3);
      const [, tip = [0, 0]] = tail;
      const shell = frame.querySelector(".rs-st-shell");
      const rear = Number(shell?.getAttribute("cy")) + Number(shell?.getAttribute("ry"));
      expect(tip[0]).toBe(50);
      expect(tip[1] - rear).toBeGreaterThan(2);
      // The Japanese pond turtle's (019) tail shows for 11
      expect(tip[1] - rear).toBeLessThanOrEqual(5);
    });

    it("FR-006: the shell is drawn on top of the neck, limbs and tail, is not see-through, and never stretches or shrinks", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-st-shell");
      expect(shell).not.toBeNull();
      for (const under of frame.querySelectorAll(".rs-st-neck,.rs-st-limb,.rs-st-tail")) {
        // In document order the shell comes later (= it is drawn on top)
        expect(under.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      // Opacity is used by the ripples only
      const rules = rulesOnly(css);
      expect([...rules.matchAll(/\.rs-st-([\w-]+)\{[^}]*opacity/g)].map((m) => m[1])).toEqual([
        "ring",
      ]);
      const fading = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("opacity"))
        .map((m) => m[1]);
      expect(fading).toEqual(["rs-st-ripple"]);
      // No rule moves the shell or the blotches on their own
      expect(css).not.toMatch(/\.rs-st-(shell|blotch)\{[^}]*(animation|transform)/);
      // Scaling exists only for the ripples and the webbing
      const scaled = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("scale"))
        .map((m) => m[1]);
      expect(scaled).toEqual(["rs-st-ripple", "rs-st-feather"]);
      expect(rules).not.toMatch(/scale/);
      expect(shell?.closest(".rs-st-web")).toBeNull();
    });

    it("FR-009: the neck moves front to back only, and the head is never hidden completely under the shell", () => {
      const { frame, css } = setup();
      for (const name of ["rs-st-rise", "rs-st-reach", "rs-st-snap"]) {
        const body = keyframes(css, name);
        expect(body, name).not.toBe("");
        expect(body, name).not.toMatch(/translateX|translate\(|rotate|skew|scale/);
        for (const [, offset] of body.matchAll(/translateY\(([\d.]+)px\)/g)) {
          expect(Number(offset)).toBeLessThanOrEqual(DRAWN_BACK);
        }
      }
      // Drawn back as far as it goes, the whole snout and the eyes are still in front of the shell
      const d = frame.querySelector(".rs-st-head")?.getAttribute("d") ?? "";
      const snoutEnd = Number(/V([\d.]+)C/.exec(d)?.[1]);
      const front = shellFront(frame.querySelector(".rs-st-shell"));
      expect(snoutEnd + DRAWN_BACK).toBeLessThan(front);
      for (const eye of frame.querySelectorAll(".rs-st-eye")) {
        expect(Number(eye.getAttribute("cy")) + DRAWN_BACK).toBeLessThan(front);
      }
    });

    it("FR-019: the artwork without animation has the neck stretched, the limbs out and the webbing spread, and no ripples", () => {
      const { css } = setup();
      // Rules without a behavior class have no transform (only transform-origin) and no motion
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-st-") && !line.startsWith(".rs-st-b-"));
      expect(base.length).toBeGreaterThan(0);
      for (const rule of base) {
        expect(rule).not.toMatch(/[;{]transform:/);
        expect(rule).not.toMatch(/animation/);
      }
      // The ripples are invisible unless a behavior shows them
      expect(css).toMatch(/\.rs-st-ring\{[^}]*opacity:0[;}]/);
    });

    it("FR-020: there is no basking behavior, and nothing but the animal and the ripples is drawn", () => {
      const { frame } = setup();
      expect(CHINESE_SOFTSHELL_TURTLE_INFO.behaviors.map((b) => b.id)).toEqual([
        "snorkel",
        "swim",
        "strike",
      ]);
      const svg = frame.querySelector("svg");
      expect([...(svg?.children ?? [])].map((c) => c.getAttribute("class"))).toEqual([
        null,
        "rs-st-ring",
        "rs-st-ring rs-st-late",
        "rs-st-all",
      ]);
      expect(frame.querySelectorAll("line,rect,polygon,polyline,text,image").length).toBe(0);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-014: Normal is an olive shell with darker blotches and lighter olive skin", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#76853a");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("#465123");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#9c9e58");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#22260f");
      expect(frame.style.getPropertyValue("--rs-water")).toBe("#4a9cc2");
      // Olive: green is the largest channel and blue the smallest, in the shell, blotches and skin
      for (const token of ["shell", "blotch", "skin"]) {
        const [r = 0, g = 0, b = 0] = (
          /^#(..)(..)(..)$/.exec(frame.style.getPropertyValue(`--rs-${token}`))?.slice(1) ?? []
        ).map((v) => Number.parseInt(v, 16));
        expect(g, token).toBeGreaterThanOrEqual(r);
        expect(b, token).toBeLessThan(r);
      }
      // The tail, the head and neck, and the feet are painted with the skin token
      expect(frame.querySelector(".rs-st-tail")?.classList.contains("rs-st-skin")).toBe(true);
      expect(frame.querySelector(".rs-st-head")?.classList.contains("rs-st-skin")).toBe(true);
      expect(frame.querySelectorAll(".rs-st-web .rs-st-skin").length).toBe(4);
    });

    it("FR-015: in mono, the shell, the skin and the ripples are ink, and the blotches and eyes are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-water")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-blotch")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(CHINESE_SOFTSHELL_TURTLE_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: ChineseSoftshellTurtleMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-st-m-${morph}`)).toBe(true);
        for (const token of TOKENS) {
          // A color, or a reference to the shell token (the blotches of Albino)
          expect(frame.style.getPropertyValue(`--rs-${token}`), token).toMatch(
            /^(#[0-9a-f]{6}|var\(--rs-shell\))$/,
          );
        }
      },
    );

    it("FR-016: Albino is a golden-yellow shell without blotches (not cut out in mono either), paler skin and reddish eyes, with no near-black color", () => {
      const { frame } = setup({ morph: "albino" });
      const value = (token: string) => frame.style.getPropertyValue(`--rs-${token}`);
      const channels = (token: string) =>
        (/^#(..)(..)(..)$/.exec(value(token))?.slice(1) ?? []).map((v) => Number.parseInt(v, 16));
      expect(value("shell")).toBe("#d99a2b");
      expect(value("skin")).toBe("#e6b45c");
      expect(value("eye")).toBe("#c2413a");
      // No blotches: they point at the shell token, so they are the shell's color whatever it is
      expect(value("blotch")).toBe("var(--rs-shell)");
      // Golden yellow: red above green above blue, in the shell and the skin; the skin is paler
      for (const token of ["shell", "skin"]) {
        const [r = 0, g = 0, b = 0] = channels(token);
        expect(r, token).toBeGreaterThan(g);
        expect(g, token).toBeGreaterThan(b);
      }
      const sum = (token: string) => channels(token).reduce((a, c) => a + c, 0);
      expect(sum("skin")).toBeGreaterThan(sum("shell"));
      // Reddish eyes
      const [r = 0, g = 0, b = 0] = channels("eye");
      expect(r).toBeGreaterThan(g * 2);
      expect(r).toBeGreaterThan(b * 2);
      // Nothing near black, and nothing near white either (the outline must survive on white)
      for (const token of ["shell", "skin", "eye"]) {
        expect(Math.max(...channels(token)), token).toBeGreaterThan(0x90);
        expect(Math.min(...channels(token)), token).toBeLessThan(0xa0);
      }
      document.body.innerHTML = "";
      const mono = setup({ morph: "albino", variant: "mono" }).frame;
      expect(mono.style.getPropertyValue("--rs-blotch")).toBe("var(--rs-ink)");
      expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-017: there are exactly two morphs, and a morph changes colors only (no morph rule in the CSS, the same artwork)", () => {
      expect(CHINESE_SOFTSHELL_TURTLE_INFO.morphs.map((m) => m.id)).toEqual(["normal", "albino"]);
      const normal = setup();
      expect(normal.css).not.toMatch(/\.rs-st-m-/);
      const art = normal.frame.querySelector(".rs-st-all")?.innerHTML;
      document.body.innerHTML = "";
      const albino = setup({ morph: "albino" });
      expect(albino.frame.querySelector(".rs-st-all")?.innerHTML).toBe(art);
      expect(albino.css).toBe(normal.css);
    });

    it("the color prop replaces the shell color and the secondaryColor prop the skin color in every morph, and nothing keeps the morph's own shell color", () => {
      for (const morph of CHINESE_SOFTSHELL_TURTLE_INFO.morphs) {
        document.body.innerHTML = "";
        const own = setup({ morph: morph.id }).frame.style.getPropertyValue("--rs-shell");
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456", secondaryColor: "#654321" });
        expect(frame.style.getPropertyValue("--rs-shell"), morph.id).toBe("#123456");
        expect(frame.style.getPropertyValue("--rs-skin"), morph.id).toBe("#654321");
        // A token that is the shell's color points at the shell token: none repeats its hex
        const tokens = (frame.getAttribute("style") ?? "").match(/--rs-[a-z]+(?=:)/g) ?? [];
        expect(tokens.length, morph.id).toBeGreaterThan(3);
        for (const token of tokens) {
          expect(frame.style.getPropertyValue(token), `${morph.id} ${token}`).not.toBe(own);
        }
      }
      // FR-016: Albino still has no blotches
      document.body.innerHTML = "";
      const albino = setup({ morph: "albino", color: "#123456", secondaryColor: "#654321" }).frame
        .style;
      expect(albino.getPropertyValue("--rs-blotch")).toBe("var(--rs-shell)");
    });
  });
});
