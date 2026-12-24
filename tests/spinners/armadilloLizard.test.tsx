import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ARMADILLO_LIZARD_INFO, ArmadilloLizardSpinner } from "../../src/spinners/ArmadilloLizard";
import type { ArmadilloLizardBehavior } from "../../src/spinners/ArmadilloLizard";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/015-armadillo-lizard/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof ArmadilloLizardSpinner>[0] = {}) {
  render(<ArmadilloLizardSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The list of % stops in a keyframes body that carry the declaration (`0%,6%{…}` → [0, 6]). */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const found = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return found
    .split(",")
    .filter(Boolean)
    .map((v) => Number.parseFloat(v));
}

/** The number of subpaths in a path (`M…Z M…Z`). */
function subpaths(element: Element): number {
  return [...(element.getAttribute("d") ?? "").matchAll(/M/g)].length;
}

/** The segments of the chain on one side (`h` = toward the head, `t` = toward the tail tip). */
function chain(frame: HTMLElement, side: "h" | "t"): Element[] {
  return [...frame.querySelectorAll(`.rs-al-${side}`)];
}

describe("Armadillo girdled lizard", () => {
  it("the species id is armadillo-lizard and the spec is 015", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("armadillo-lizard");
    expect(ARMADILLO_LIZARD_INFO.id).toBe("armadillo-lizard");
    expect(ARMADILLO_LIZARD_INFO.spec).toBe("015-armadillo-lizard");
  });

  it("FR-015: follows the conventions shared by all species (the cycle is 4 seconds)", () => {
    expectSpinnerConventions(setup().css, "al", ARMADILLO_LIZARD_INFO);
    expect(ARMADILLO_LIZARD_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4]);
  });

  it('the default behavior is "Tail-biting ring" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tail-bite");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-al-b-tail-bite")).toBe(true);
    expect(svg?.classList.contains("rs-al-m-normal")).toBe(true);
  });

  it.each(ARMADILLO_LIZARD_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: ArmadilloLizardBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-al-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "roll" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("tail-bite");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Artwork", () => {
    it("FR-001: it is seen side-on (one eye, one forelimb and one hind limb)", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-al-eye").length).toBe(1);
      expect(frame.querySelectorAll(".rs-al-limb").length).toBe(2);
      expect(frame.querySelectorAll(".rs-al-toe").length).toBe(2);
    });

    it("the body is one chain of nested segments rooted at the hips (4 toward the head, 6 toward the tail tip)", () => {
      const { frame } = setup();
      const root = frame.querySelector(".rs-al-ring");
      expect(root).not.toBeNull();
      for (const [side, count] of [
        ["h", 4],
        ["t", 6],
      ] as const) {
        const segments = chain(frame, side);
        expect(segments.length).toBe(count);
        expect(root?.contains(segments[0] ?? null)).toBe(true);
        segments.forEach((segment, i) => {
          expect(segment.classList.contains(`rs-al-${side}${i + 1}`)).toBe(true);
          if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
        });
      }
    });

    it("FR-003: every part of the back carries spines (the head, each trunk segment and each tail segment)", () => {
      const { frame } = setup();
      const backs = [...frame.querySelectorAll("path.rs-al-body")];
      // The hips + 3 trunk segments + the head + 6 tail segments
      expect(backs.length).toBe(11);
      // The outline of the part itself, plus at least one spine
      for (const back of backs) expect(subpaths(back)).toBeGreaterThanOrEqual(2);
      // The trunk and the tail (except the tip) carry two spines per segment
      const tailSpines = chain(frame, "t").map(
        (segment) => subpaths(segment.querySelector(":scope > path.rs-al-body") ?? segment) - 1,
      );
      expect(tailSpines).toEqual([2, 2, 2, 2, 2, 1]);
    });

    it("FR-004: the belly is smooth (no spines) and has a color of its own", () => {
      const { frame } = setup();
      const bellies = [...frame.querySelectorAll("path.rs-al-belly")];
      // 10 segments + the throat + the lower jaw
      expect(bellies.length).toBe(12);
      for (const belly of bellies) expect(subpaths(belly)).toBe(1);
      expect(frame.style.getPropertyValue("--rs-belly")).not.toBe(
        frame.style.getPropertyValue("--rs-body"),
      );
    });

    it("FR-005: seams run across the back on the trunk and along the whole tail", () => {
      const { frame } = setup();
      const root = frame.querySelector(".rs-al-ring");
      expect(root?.querySelector(":scope > path.rs-al-seam")).not.toBeNull();
      for (const segment of [...chain(frame, "h").slice(0, 3), ...chain(frame, "t")]) {
        expect(segment.querySelector(":scope > path.rs-al-seam")).not.toBeNull();
      }
    });

    it("FR-006: the tail starts about halfway round the ring (it is about as long as the head and trunk together)", () => {
      const { css } = setup();
      // The ring is centered on 48 50. The snout and the tail tip meet near the top, so the angle of
      // the joint at the base of the tail, measured from there, is the tail's share of the ring.
      const [, x = "", y = ""] =
        /\.rs-al-t1\{transform-origin:([\d.]+)px ([\d.]+)px\}/.exec(css) ?? [];
      const clockwiseFromTop = (Math.atan2(Number(x) - 48, 50 - Number(y)) * 180) / Math.PI;
      // The mouth holds the tail tip at about −15° (345°), so the tail covers 345° − this angle.
      const tail = 345 - clockwiseFromTop;
      const headAndTrunk = 360 - tail;
      expect(tail / headAndTrunk).toBeGreaterThan(0.9);
      expect(tail / headAndTrunk).toBeLessThanOrEqual(1.1);
    });

    it("FR-006: measured from the hind limb, the tail is not longer than 1.1 times the head and trunk", () => {
      const { frame } = setup();
      // The hind limb belongs to the hips (the root of the chain). Its first point is where it joins
      // the body; what lies beyond it, up to the mouth at 345°, reads as the tail.
      const hindLimb = [...(frame.querySelector(".rs-al-ring")?.children ?? [])].find((el) =>
        el.classList.contains("rs-al-limb"),
      );
      const [, x = "", y = ""] =
        /^M([\d.]+) ([\d.]+)/.exec(hindLimb?.getAttribute("d") ?? "") ?? [];
      const clockwiseFromTop = (Math.atan2(Number(x) - 48, 50 - Number(y)) * 180) / Math.PI;
      const tail = 345 - clockwiseFromTop;
      const headAndTrunk = 360 - tail;
      expect(tail / headAndTrunk).toBeGreaterThan(0.9);
      expect(tail / headAndTrunk).toBeLessThanOrEqual(1.1);
    });

    it("FR-008: the lower jaw belongs to the head, and the tail is drawn under the head (it shows through the gap of the mouth)", () => {
      const { frame } = setup();
      const head = frame.querySelector(".rs-al-h4");
      const jaw = frame.querySelector(".rs-al-jaw");
      const tip = frame.querySelector(".rs-al-t6");
      expect(head?.contains(jaw)).toBe(true);
      expect(head?.querySelector(".rs-al-eye")).not.toBeNull();
      // The tail tip comes before the head in document order, so the head is painted over it
      expect(
        (tip?.compareDocumentPosition(head as Node) ?? 0) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("FR-016: the artwork without animation is the closed ring (no part is posed by a static transform)", () => {
      const { css } = setup();
      const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
      expect(rules).not.toMatch(/[;{]transform:/);
      expect(rules).not.toMatch(/opacity/);
    });
  });

  describe("Behavior: Tail-biting ring", () => {
    it("FR-007: loosely curled → closes → held → loosens, with both sides of the chain moving together", () => {
      const { css } = setup();
      expect(css).toContain(".rs-al-b-tail-bite .rs-al-h{animation:rs-al-loose-h ");
      expect(css).toContain(".rs-al-b-tail-bite .rs-al-t{animation:rs-al-loose-t ");
      const head = keyframes(css, "rs-al-loose-h");
      const tail = keyframes(css, "rs-al-loose-t");
      // The head side uncurls one way and the tail side the other, by the same angle
      expect(stops(head, "transform:rotate(6.5deg)")).toEqual([0, 4, 92, 100]);
      expect(stops(tail, "transform:rotate(-6.5deg)")).toEqual([0, 4, 92, 100]);
      expect(stops(head, "transform:rotate(0deg)")).toEqual([22, 56]);
      expect(stops(tail, "transform:rotate(0deg)")).toEqual([22, 56]);
    });

    it("FR-007, FR-008: the mouth opens before the bite and before the release, and is shut while the ring is closed", () => {
      const { css } = setup();
      expect(css).toContain(".rs-al-b-tail-bite .rs-al-jaw{animation:rs-al-gape ");
      const gape = keyframes(css, "rs-al-gape");
      const shut = stops(gape, "transform:rotate(0deg)");
      const open = stops(gape, "transform:rotate(-22deg)");
      expect(shut).toEqual([0, 4, 22, 50, 74, 100]);
      expect(open).toEqual([13, 57]);
      // Open while the ring is closing (4–22 %), shut the moment it is closed
      expect(open[0]).toBeGreaterThan(4);
      expect(open[0]).toBeLessThan(22);
      // Open again just as the ring starts to loosen (56 %)
      expect(open[1]).toBeGreaterThanOrEqual(56);
    });

    it("FR-009: the closed ring is held still for at least a quarter of the cycle", () => {
      const { css } = setup();
      const [closedFrom = Number.NaN, closedTo = Number.NaN] = stops(
        keyframes(css, "rs-al-loose-h"),
        "transform:rotate(0deg)",
      );
      const shut = stops(keyframes(css, "rs-al-gape"), "transform:rotate(0deg)");
      // The jaw is shut from 22 % and starts to open at 50 %; the ring stays closed until 56 %
      const stillFrom = Math.max(closedFrom, 22);
      const stillTo = Math.min(closedTo, 50);
      expect(shut).toContain(stillFrom);
      expect(shut).toContain(stillTo);
      expect(stillTo - stillFrom).toBeGreaterThanOrEqual(25);
      // Every motion is at rest over that span: there are only these four animated rules
      expect([...css.matchAll(/animation:/g)].length).toBe(4);
      expect(stops(keyframes(css, "rs-al-shift"), "transform:translate(0px,0px)")).toEqual([
        22, 56,
      ]);
    });

    it("FR-010: the ring never spins, rolls or travels (the root only shifts by a few units; no part turns far)", () => {
      const { css } = setup();
      expect(css).toContain(".rs-al-b-tail-bite .rs-al-ring{animation:rs-al-shift ");
      const shift = keyframes(css, "rs-al-shift");
      expect(shift).not.toMatch(/rotate|scale/);
      for (const [, x = "", y = ""] of shift.matchAll(/translate\((-?[\d.]+)px,(-?[\d.]+)px\)/g)) {
        expect(Math.abs(Number(x))).toBeLessThanOrEqual(5);
        expect(Math.abs(Number(y))).toBeLessThanOrEqual(5);
      }
      // No joint turns by more than the jaw's 22°, and nothing follows a path
      for (const [, angle = ""] of css.matchAll(/rotate\((-?[\d.]+)deg\)/g)) {
        expect(Math.abs(Number(angle))).toBeLessThanOrEqual(22);
      }
      expect(css).not.toMatch(/\dturn|offset-path|offset-distance/);
    });

    it("FR-011: the tail is never shed or hidden (it stays part of the chain, and nothing fades or shrinks)", () => {
      const { frame, css } = setup();
      expect(frame.querySelector(".rs-al-ring")?.contains(frame.querySelector(".rs-al-t6"))).toBe(
        true,
      );
      expect(css).not.toMatch(/opacity|scale\(/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-013: a straw-brown back, darker seams, a yellow belly and a dark eye", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#b9894b");
      expect(frame.style.getPropertyValue("--rs-scale")).toBe("#7a5730");
      expect(frame.style.getPropertyValue("--rs-belly")).toBe("#e6c86e");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#2b1d12");
    });

    it("FR-014: in mono, the body and the belly are ink, and the seams and the eye are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-belly")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-scale")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-017: there is only one morph, the wild type", () => {
      expect(ARMADILLO_LIZARD_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      const { frame, svg } = setup({ morph: "normal" });
      expect(frame.getAttribute("data-morph")).toBe("normal");
      expect(svg?.classList.contains("rs-al-m-normal")).toBe(true);
    });

    it("the color prop replaces the body color, and secondaryColor the seams", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-scale")).toBe("#654321");
    });
  });
});
