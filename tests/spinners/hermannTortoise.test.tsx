import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HERMANN_TORTOISE_INFO, HermannTortoiseSpinner } from "../../src/spinners/HermannTortoise";
import type { HermannTortoiseBehavior } from "../../src/spinners/HermannTortoise";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/006-hermann-tortoise/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof HermannTortoiseSpinner>[0] = {}) {
  render(<HermannTortoiseSpinner {...props} />);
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

/** When a limb lands while walking (a phase, with one cycle as 1). 0 without a (negative) delay. */
function footfall(css: string, limb: string, cycle: number): number {
  const delay = new RegExp(
    `\\.rs-ht-b-walk \\.rs-ht-${limb}\\{animation-delay:calc\\(-([\\d.]+)s`,
  ).exec(css)?.[1];
  return delay === undefined ? 0 : Math.round((1 - Number(delay) / cycle) * 100) / 100;
}

describe("Hermann's tortoise", () => {
  it("the species id is hermann-tortoise and the spec is 006", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("hermann-tortoise");
    expect(HERMANN_TORTOISE_INFO.id).toBe("hermann-tortoise");
    expect(HERMANN_TORTOISE_INFO.spec).toBe("006-hermann-tortoise");
  });

  it("follows the conventions shared by all species (cycles: Retreat into the shell 6 seconds, Walk 3 seconds)", () => {
    expectSpinnerConventions(setup().css, "ht", HERMANN_TORTOISE_INFO);
    expect(HERMANN_TORTOISE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([6, 3]);
  });

  it('the default behavior is "Retreat into the shell" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("retreat");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-ht-b-retreat")).toBe(true);
    expect(svg?.classList.contains("rs-ht-m-normal")).toBe(true);
  });

  it.each(HERMANN_TORTOISE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: HermannTortoiseBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-ht-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "swim" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("retreat");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Retreat into the shell", () => {
    it("FR-003, FR-004: the head comes out first, pausing once on the way, and then the limbs and tail come out", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-ht-neck").length).toBe(1);
      // 4 limbs and the tail
      expect(frame.querySelectorAll(".rs-ht-part").length).toBe(5);
      expect(frame.querySelectorAll(".rs-ht-part.rs-ht-limb").length).toBe(4);
      expect(frame.querySelectorAll(".rs-ht-part.rs-ht-tail").length).toBe(1);
      expect(css).toContain(".rs-ht-b-retreat .rs-ht-neck{animation:rs-ht-peek ");
      expect(css).toContain(".rs-ht-b-retreat .rs-ht-part{animation:rs-ht-tuck ");

      const peek = keyframes(css, "rs-ht-peek");
      const tuck = keyframes(css, "rs-ht-tuck");
      // Head: hidden → halfway out and paused → fully out
      expect(stops(peek, "transform:translateY(17px)")).toEqual([0, 6, 96, 100]);
      expect(stops(peek, "transform:translateY(7px)")).toEqual([16, 26]);
      expect(stops(peek, "transform:translateY(0)")).toEqual([38, 92]);
      // Limbs and tail: they start coming out (40 %) after the head is fully out (38 %)
      expect(stops(tuck, "transform:translate(var(--rs-ht-x),var(--rs-ht-y))")).toEqual([
        0, 40, 96, 100,
      ]);
      expect(stops(tuck, "transform:translate(0,0)")).toEqual([54, 92]);
    });

    it("FR-005: the head, limbs and tail retract at the same time, in a quarter or less of the time it takes to come out", () => {
      const { css } = setup();
      const peek = keyframes(css, "rs-ht-peek");
      const tuck = keyframes(css, "rs-ht-tuck");
      const [, startOut = Number.NaN, endIn = Number.NaN] = stops(
        peek,
        "transform:translateY(17px)",
      );
      const [, startIn = Number.NaN] = stops(peek, "transform:translateY(0)");
      const [allOut = Number.NaN, partsStartIn = Number.NaN] = stops(
        tuck,
        "transform:translate(0,0)",
      );
      const partsEndIn = stops(tuck, "transform:translate(var(--rs-ht-x),var(--rs-ht-y))")[2];
      // At the same time: the retraction of the head and that of the limbs and tail start at the
      // same time and end at the same time
      expect(partsStartIn).toBe(startIn);
      expect(partsEndIn).toBe(endIn);
      expect((endIn - startIn) * 4).toBeLessThanOrEqual(allOut - startOut);
    });

    it("FR-006: the neck goes straight in and out (no sideways shift; the head turns only while it is fully out)", () => {
      const { css } = setup();
      const peek = keyframes(css, "rs-ht-peek");
      expect(peek).not.toMatch(/translateX|translate\(|rotate|skew/);
      const look = keyframes(css, "rs-ht-look");
      const still = stops(look, "transform:rotate(0deg)");
      expect(still).toEqual([0, 56, 86, 100]);
      const [outFrom = Number.NaN, outTo = Number.NaN] = stops(peek, "transform:translateY(0)");
      expect(still[1]).toBeGreaterThanOrEqual(outFrom);
      expect(still[2]).toBeLessThanOrEqual(outTo);
    });

    it("the time fully hidden is a tiny part of the cycle (15 % or less)", () => {
      const [a = 0, b = 0, c = 0, d = 0] = stops(
        keyframes(setup().css, "rs-ht-peek"),
        "transform:translateY(17px)",
      );
      expect(b - a + (d - c)).toBeLessThanOrEqual(15);
    });

    it("FR-014: no walking motion (limbs swinging back and forth, the shell swaying) is mixed in", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-ht-b-retreat [^{]*\.rs-ht-(limb|all)\{/);
    });
  });

  describe("Behavior: Walk", () => {
    it("FR-012: the limbs land in the order left hind → left fore → right hind → right fore, and the two of each diagonal pair land almost together", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).toContain(".rs-ht-b-walk .rs-ht-limb{animation:rs-ht-step calc(3s / ");
      const phase = {
        fl: footfall(css, "fl", 3),
        fr: footfall(css, "fr", 3),
        hl: footfall(css, "hl", 3),
        hr: footfall(css, "hr", 3),
      };
      expect(phase).toEqual({ fl: 0, hr: 0.1, fr: 0.5, hl: 0.6 });
      // Lateral sequence (after a hind limb, the fore limb on the same side lands): left hind 0.6 →
      // left fore 1.0 (= 0) → right hind 0.1 → right fore 0.5
      const order = (["hl", "fl", "hr", "fr"] as const).map((k) => (phase[k] + 0.4) % 1);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
      // The two limbs of each diagonal pair (left fore and right hind, right fore and left hind)
      // differ by less than a quarter of the cycle
      expect(phase.hr - phase.fl).toBeLessThan(0.25);
      expect(phase.hl - phase.fr).toBeLessThan(0.25);
      // Left and right are half a cycle apart
      expect(phase.fr - phase.fl).toBe(0.5);
    });

    it("FR-012: a limb is on the ground (pushing back) for longer than it is in the air (swinging forward)", () => {
      const step = keyframes(setup({ behavior: "walk" }).css, "rs-ht-step");
      expect(stops(step, "transform:rotate(var(--rs-ht-f))")).toEqual([0, 100]);
      const [back = 0] = stops(step, "transform:rotate(var(--rs-ht-r))");
      expect(back).toBeGreaterThan(50);
      expect(back).toBeLessThan(100);
    });

    it("FR-013: the head, limbs and tail are not retracted", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).not.toMatch(/\.rs-ht-b-walk [^{]*\.rs-ht-(neck|part)\{/);
      expect(css).not.toMatch(/\.rs-ht-b-walk [^{]*\{animation:rs-ht-(peek|tuck|look) /);
    });
  });

  describe("Morphology", () => {
    it("FR-002: 5 vertebral scutes and 4 pairs of costal scutes carry markings, and the rim has 25 scutes (1 nuchal + 12 pairs of marginals), split right above the tail", () => {
      const { frame, css } = setup();
      const marks = [...frame.querySelectorAll(".rs-ht-mark")];
      expect(marks.length).toBe(13);
      expect(marks.filter((m) => m.getAttribute("cx") === "50").length).toBe(5);
      expect(marks.filter((m) => Number(m.getAttribute("cx")) < 50).length).toBe(4);
      expect(marks.filter((m) => Number(m.getAttribute("cx")) > 50).length).toBe(4);

      // Seams of the rim: a dashed line divides the circumference of the ellipse into 25 equal
      // parts
      const rim = frame.querySelector(".rs-ht-rim");
      const a = Number(rim?.getAttribute("ry"));
      const b = Number(rim?.getAttribute("rx"));
      const h = ((a - b) / (a + b)) ** 2;
      const perimeter = Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
      const dash =
        /\.rs-ht-rim\{[^}]*stroke-dasharray:([\d.]+) ([\d.]+);stroke-dashoffset:([\d.]+)\}/
          .exec(css)
          ?.slice(1)
          .map(Number) ?? [0, 0, 0];
      const [tick = 0, gap = 0, offset = 0] = dash;
      const pitch = tick + gap;
      expect(perimeter / pitch).toBeCloseTo(25, 2);
      // The ellipse's stroke starts at the middle of the right side and goes down (tail) → left →
      // up (head). Position within the dash pattern (0 to tick is a seam)
      const at = (turn: number) => (perimeter * turn + offset) % pitch;
      // Right above the tail (a quarter turn) is the center of a seam = the supracaudal is split in
      // two
      expect(at(0.25)).toBeCloseTo(tick / 2, 1);
      // Right above the head (three quarters of a turn) is the middle of a scute = the nuchal
      expect(at(0.75)).toBeCloseTo((tick + pitch) / 2, 1);
    });

    it("FR-007: each limb is just one thick line and short claws (5 on a forelimb). No webbing and no thigh spurs are drawn", () => {
      const { frame, css } = setup();
      const claws = (limb: string) =>
        (frame.querySelector(`.rs-ht-${limb} .rs-ht-claw`)?.getAttribute("d")?.match(/M/g) ?? [])
          .length;
      expect([claws("fl"), claws("fr")]).toEqual([5, 5]);
      // The number of hind claws could not be confirmed from the sources ("Sources" in the spec).
      // Only checks that left and right match and that there are no more than on a forelimb
      expect(claws("hl")).toBe(claws("hr"));
      expect(claws("hl")).toBeGreaterThan(0);
      expect(claws("hl")).toBeLessThanOrEqual(5);
      // The claws are thin lines with no fill (nothing painted between the toes = no webbing),
      // shorter than half the thickness of the limb
      expect(css).toMatch(/\.rs-ht-claw\{fill:none;[^}]*stroke-width:2;/);
      for (const claw of frame.querySelectorAll(".rs-ht-claw")) {
        const d = claw.getAttribute("d") ?? "";
        for (const [, x1, y1, x2, y2] of d.matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)) {
          expect(Math.hypot(Number(x2) - Number(x1), Number(y2) - Number(y1))).toBeLessThan(3);
        }
      }
      // Inside a limb there are only two things, the limb line and the claws (no thigh spurs or the
      // like are added)
      for (const limb of frame.querySelectorAll(".rs-ht-limb")) {
        expect([...limb.children].map((c) => c.getAttribute("class"))).toEqual([
          "rs-ht-leg",
          "rs-ht-claw",
        ]);
      }
    });

    it("FR-008: the shell is drawn on top of the head, limbs and tail, and is not see-through. Its shape does not change", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-ht-shell");
      expect(shell).not.toBeNull();
      for (const under of frame.querySelectorAll(".rs-ht-neck,.rs-ht-part")) {
        // In document order the shell comes later (= it is drawn on top)
        expect(under.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(css).not.toMatch(/opacity/);
      // No rule moves the shell (fill, markings, seams), and there is no stretching (scale)
      // anywhere
      expect(css).not.toMatch(/\.rs-ht-(shell|mark|seam|rim)\{[^}]*animation/);
      expect(css).not.toMatch(/scale/);
    });

    it("FR-016: the artwork without animation has the head, limbs and tail all out (the pose it stops in under reduced motion)", () => {
      const { css } = setup();
      // Rules without a behavior class have no transform (only transform-origin)
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-ht-") && !line.startsWith(".rs-ht-b-"));
      for (const rule of base) expect(rule).not.toMatch(/[;{]transform:/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-009: a yellow shell with black markings, and a grayish yellow-brown head and limbs", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#e2b23a");
      expect(frame.style.getPropertyValue("--rs-mark")).toBe("#33271b");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#a8975c");
    });

    it("FR-010: in mono, the shell, head and limbs are ink, and the seams and eye are paper (the markings blend into the shell)", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-mark")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-015: there is only one morph, the wild type", () => {
      expect(HERMANN_TORTOISE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toMatch(/\.rs-ht-m-/);
    });

    it("the color prop replaces the shell color, and the secondaryColor prop replaces the marking color", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-mark")).toBe("#654321");
    });
  });
});
