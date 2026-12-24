import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GREEN_BASILISK_INFO, GreenBasiliskSpinner } from "../../src/spinners/GreenBasilisk";
import type { GreenBasiliskBehavior, GreenBasiliskMorph } from "../../src/spinners/GreenBasilisk";
import {
  expectSpinnerConventions,
  expectStrictlyDecreasing,
  keyframes,
  speciesCss,
} from "./helpers";

// The requirements in specs/022-green-basilisk/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof GreenBasiliskSpinner>[0] = {}) {
  render(<GreenBasiliskSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The angles of a keyframes rule whose steps are all `transform:rotate(<n>deg)`, by percentage. */
function rotations(css: string, name: string): Map<number, number> {
  const steps = new Map<number, number>();
  for (const [, stops = "", angle = ""] of keyframes(css, name).matchAll(
    /([\d%,]+)\{transform:rotate\((-?[\d.]+)deg\)\}/g,
  )) {
    for (const stop of stops.split(",")) steps.set(Number.parseFloat(stop), Number(angle));
  }
  return steps;
}

describe("Plumed basilisk", () => {
  it("the species id is green-basilisk and the spec is 022", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("green-basilisk");
    expect(GREEN_BASILISK_INFO.id).toBe("green-basilisk");
    expect(GREEN_BASILISK_INFO.spec).toBe("022-green-basilisk");
    expect(GREEN_BASILISK_INFO.scientificName).toBe("Basiliscus plumifrons");
  });

  it("follows the conventions shared by all species (the run cycles in 2 seconds, perching in 6)", () => {
    expectSpinnerConventions(setup().css, "gb", GREEN_BASILISK_INFO);
    expect(GREEN_BASILISK_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([2, 6]);
  });

  it("every behavior and morph has a Japanese and an English name", () => {
    for (const behavior of GREEN_BASILISK_INFO.behaviors) {
      expect(behavior.nameJa.length).toBeGreaterThan(0);
      expect(behavior.nameEn.length).toBeGreaterThan(0);
      expect(behavior.descriptionJa.length).toBeGreaterThan(0);
      expect(behavior.descriptionEn.length).toBeGreaterThan(0);
    }
    for (const morph of GREEN_BASILISK_INFO.morphs) {
      expect(morph.nameJa.length).toBeGreaterThan(0);
      expect(morph.nameEn.length).toBeGreaterThan(0);
    }
  });

  it('the default behavior is "Water run" and the default morph is "Normal" (the adult male)', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("water-run");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-gb-b-water-run")).toBe(true);
    expect(svg?.classList.contains("rs-gb-m-normal")).toBe(true);
  });

  it.each(GREEN_BASILISK_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: GreenBasiliskBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-gb-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "head-bob" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("water-run");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Morphology", () => {
    it("FR-002: three separate crests (head, back, tail), each drawn as one continuous fin", () => {
      const { frame } = setup();
      const fins = frame.querySelectorAll(".rs-gb-fin");
      expect(fins.length).toBe(3);
      // One closed outline per crest, with no jagged row of spines: only curves and one base line
      fins.forEach((fin) => {
        const d = fin.getAttribute("d") ?? "";
        expect(d).toMatch(/^M[^M]*Z$/);
        expect(d.match(/L/g) ?? []).toHaveLength(0);
      });
      // The head crest moves with the head, the back sail with the torso, the tail sail with the
      // first tail segment
      expect(frame.querySelector(".rs-gb-head .rs-gb-plume .rs-gb-fin")).not.toBeNull();
      expect(frame.querySelectorAll(".rs-gb-front .rs-gb-sail .rs-gb-fin").length).toBe(1);
      expect(frame.querySelectorAll(".rs-gb-t1 .rs-gb-sail .rs-gb-fin").length).toBe(1);
      expect(frame.querySelector(".rs-gb-head .rs-gb-sail")).toBeNull();
    });

    it("FR-003: each hind leg is three nested joints ending in long thin toes", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-gb-thigh").length).toBe(2);
      expect(frame.querySelectorAll(".rs-gb-thigh .rs-gb-shank .rs-gb-foot").length).toBe(2);
      const toes = frame.querySelectorAll(".rs-gb-foot .rs-gb-toe");
      expect(toes.length).toBe(2);
      toes.forEach((toe) => {
        expect(toe.tagName.toLowerCase()).toBe("path");
        expect(Number(toe.getAttribute("stroke-width"))).toBeLessThan(2);
        // Three toes fanning out from the sole
        expect((toe.getAttribute("d") ?? "").match(/M/g)).toHaveLength(3);
      });
    });

    it("FR-003: the tail is 5 nested segments that taper toward the tip", () => {
      const { frame } = setup();
      const segments = [...frame.querySelectorAll(".rs-gb-seg")];
      expect(segments.length).toBe(5);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      // Each segment starts with a round joint; the joints get smaller toward the tip
      const radii = segments.map((segment) =>
        Number(segment.querySelector(":scope > circle.rs-gb-knot")?.getAttribute("r")),
      );
      expect([...radii].sort((a, b) => b - a)).toEqual(radii);
      expect(new Set(radii).size).toBe(5);
    });
  });

  describe("Behavior: Water run", () => {
    it("FR-004: the front of the body is held raised around the hips and the head is turned back level", () => {
      const { css } = setup();
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-front{animation:rs-gb-rear ");
      for (const angle of rotations(css, "rs-gb-rear").values()) expect(angle).toBeLessThan(-25);
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-head{animation:rs-gb-level ");
      for (const angle of rotations(css, "rs-gb-level").values()) expect(angle).toBeGreaterThan(15);
      // The whole lizard is lowered toward the water for the whole cycle
      expect(keyframes(css, "rs-gb-dash")).toMatch(/^0%,100%\{transform:translate\(\d+px,14px\)\}/);
    });

    it("FR-004: the forelegs are not part of the stride (they hang, turning with the front of the body)", () => {
      const { frame, css } = setup();
      expect(frame.querySelector(".rs-gb-front .rs-gb-arms")).not.toBeNull();
      expect(frame.querySelector(".rs-gb-arms .rs-gb-joint")).toBeNull();
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-arms{animation:rs-gb-tuck ");
    });

    it("FR-005: each stride goes recovery → slap → stroke, and the leg reaches farther back than forward", () => {
      const { css } = setup();
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-thigh{animation:rs-gb-hip calc(0.5s ");
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-shank{animation:rs-gb-knee calc(0.5s ");
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-foot{animation:rs-gb-ankle calc(0.5s ");
      const hip = rotations(css, "rs-gb-hip");
      const knee = rotations(css, "rs-gb-knee");
      // The same moments in every joint: recovery (0 %), slap (30 %), end of the stroke (60 %),
      // foot lifted behind (80 %)
      expect([...hip.keys()].sort((a, b) => a - b)).toEqual([0, 30, 60, 80, 100]);
      expect([...knee.keys()].sort((a, b) => a - b)).toEqual([0, 30, 60, 80, 100]);
      // Where the ankle is relative to the hip (x forward, y down), from the artwork's joints:
      // hip (45, 55), knee (53, 52), ankle (46, 60)
      const ankle = (at: number) => {
        const thigh = Math.atan2(52 - 55, 53 - 45) + ((hip.get(at) ?? Number.NaN) * Math.PI) / 180;
        const shank =
          Math.atan2(60 - 52, 46 - 53) +
          (((hip.get(at) ?? Number.NaN) + (knee.get(at) ?? Number.NaN)) * Math.PI) / 180;
        const [upper, lower] = [Math.hypot(8, 3), Math.hypot(7, 8)];
        return {
          x: upper * Math.cos(thigh) + lower * Math.cos(shank),
          y: upper * Math.sin(thigh) + lower * Math.sin(shank),
        };
      };
      // Slap: the foot is down and in front of the hip. End of the stroke: still down, behind the
      // hip, and farther from it than at the slap
      expect(ankle(30).x).toBeGreaterThan(0);
      expect(ankle(60).x).toBeLessThan(0);
      expect(-ankle(60).x).toBeGreaterThan(2 * ankle(30).x);
      expect(ankle(30).y).toBeGreaterThan(15);
      expect(ankle(60).y).toBeGreaterThan(12);
      // Recovery: the foot is lifted well clear of the water (which is 21 below the hip) while it
      // swings forward
      expect(ankle(80).y).toBeLessThan(10);
      expect(ankle(0).y).toBeLessThan(10);
      expect(ankle(0).x).toBeGreaterThan(ankle(80).x);
    });

    it("FR-006: the far leg is half a stride behind the near leg", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-gb-far .rs-gb-joint").length).toBe(3);
      expect(frame.querySelectorAll(".rs-gb-joint").length).toBe(6);
      expect(css).toContain(
        ".rs-gb-b-water-run .rs-gb-far .rs-gb-joint{animation-delay:calc(-0.25s / var(--rs-speed))}",
      );
    });

    it("FR-007: a splash at each footfall, hidden at rest; the water streams and the branch is gone", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-gb-splash").length).toBe(2);
      expect(frame.querySelectorAll(".rs-gb-splash.rs-gb-late").length).toBe(1);
      // Hidden when motion is stopped
      expect(css).toMatch(/\.rs-gb-splash\{[^}]*transform:scale\(0\)\}/);
      // Hidden until the slap (30 %), then it drifts back and fades
      expect(keyframes(css, "rs-gb-splash")).toMatch(/^0%,28%\{transform:[^}]*scale\(0\)/);
      expect(keyframes(css, "rs-gb-splash")).toMatch(/translate\(-\d+px,\d+px\)[^}]*opacity:0\}$/);
      expect(css).toContain(
        ".rs-gb-b-water-run .rs-gb-late{animation-delay:calc(-0.25s / var(--rs-speed))}",
      );
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-water{animation:rs-gb-flow calc(0.5s ");
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-branch{animation:rs-gb-gone ");
      expect(keyframes(css, "rs-gb-gone")).toBe("0%,100%{opacity:0}");
    });

    it("the tail is held out behind, each segment with its own angle and a wave that travels to the tip", () => {
      const { css } = setup();
      expect(css).toContain(".rs-gb-b-water-run .rs-gb-seg{animation:rs-gb-trail ");
      const delays = [
        ...css.matchAll(/\.rs-gb-b-water-run \.rs-gb-t\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(4);
      expectStrictlyDecreasing(delays);
      expect([...css.matchAll(/\.rs-gb-t\d\{[^}]*--rs-gb-a:\d+deg\}/g)].length).toBe(5);
    });

    it("does not blink or breathe slowly (those belong to perching)", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-gb-b-water-run [^{]*\.rs-gb-(lid|torso)/);
    });
  });

  describe("Behavior: Perching", () => {
    it("FR-008: no stride, no rearing up, no splash, and the branch stays", () => {
      const { frame, css } = setup({ behavior: "perch" });
      expect(frame.querySelectorAll(".rs-gb-branch").length).toBe(1);
      expect(css).not.toMatch(
        /\.rs-gb-b-perch [^{]*\.rs-gb-(joint|thigh|shank|foot|front|arms|all|splash|branch)/,
      );
    });

    it("FR-009: only the torso, the eyelid, the tail tip and the water move", () => {
      const { frame, css } = setup({ behavior: "perch" });
      const moving = [...css.matchAll(/\.rs-gb-b-perch \.rs-gb-([a-z0-9]+)\{animation:/g)].map(
        (m) => m[1],
      );
      expect(moving.sort()).toEqual(["lid", "tip", "torso", "water"]);
      expect(css).toContain(".rs-gb-b-perch .rs-gb-torso{animation:rs-gb-breathe calc(3s ");
      expect(css).toContain(".rs-gb-b-perch .rs-gb-water{animation:rs-gb-flow calc(6s ");
      // The tail tip is the last three segments
      expect(frame.querySelectorAll(".rs-gb-tip").length).toBe(3);
    });

    it("FR-009: one blink per cycle, closed for only a small part of it, eyes open at rest", () => {
      const { frame, css } = setup({ behavior: "perch" });
      expect(frame.querySelectorAll(".rs-gb-lid").length).toBe(1);
      expect(css).toContain(".rs-gb-b-perch .rs-gb-lid{animation:rs-gb-blink calc(6s ");
      const closed = /([\d%,]+)\{transform:scaleY\(1\)/.exec(keyframes(css, "rs-gb-blink"))?.[1];
      const [from = Number.NaN, to = Number.NaN] = (closed ?? "")
        .split(",")
        .map((v) => Number.parseFloat(v));
      expect(to - from).toBeGreaterThan(0);
      expect(to - from).toBeLessThanOrEqual(5);
      expect(css).toMatch(/\.rs-gb-lid\{[^}]*transform:scaleY\(0\)\}/);
    });
  });

  describe("What must not be drawn", () => {
    it("FR-010: the head does not bob (it has no motion while perching, and no up-and-down keyframes)", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-gb-b-perch [^{]*\.rs-gb-head/);
      // In the run the head is only held level: one slow pitch per cycle that never changes sign
      const level = [...rotations(css, "rs-gb-level").values()];
      expect(level.every((angle) => angle > 0)).toBe(true);
      expect(Math.max(...level) - Math.min(...level)).toBeLessThanOrEqual(4);
      expect(css).not.toMatch(/bob/);
    });

    it("FR-011: the legs stride in every moment of the run (it never stands or walks on the water)", () => {
      const { css } = setup();
      // No two neighboring steps of the stride hold the same angle
      const hip = rotations(css, "rs-gb-hip");
      expect(new Set([hip.get(0), hip.get(30), hip.get(60), hip.get(80)]).size).toBe(4);
      expect(css).toMatch(/\.rs-gb-thigh\{animation:rs-gb-hip calc\(0\.5s [^}]*linear infinite\}/);
    });

    it("FR-012: no dewlap and no row of separate spines", () => {
      const { frame, css } = setup();
      expect(css).not.toMatch(/dewlap|spine|crest-row/);
      expect(frame.querySelector("[class*=dewlap]")).toBeNull();
      // Nothing hangs under the head: the head group holds the crest, the head, the mouth line,
      // the eye, the pupil and the eyelid only
      expect(frame.querySelectorAll(".rs-gb-head > *").length).toBe(6);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-013: a bright green body, pale bluish spots and a yellow eye with a dark pupil", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#35b053");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#bfe9ef");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#f6c531");
      expect(frame.style.getPropertyValue("--rs-line")).toBe("#1d5a34");
      expect(frame.querySelectorAll(".rs-gb-eye").length).toBe(1);
      expect(frame.querySelectorAll(".rs-gb-pupil").length).toBe(1);
      expect(frame.querySelectorAll(".rs-gb-spot").length).toBeGreaterThanOrEqual(3);
    });

    it("FR-014: in mono, the body, branch and water are ink, and the lines, spots and eye are paper", () => {
      const { frame } = setup({ variant: "mono" });
      for (const token of ["--rs-body", "--rs-branch", "--rs-water"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-ink)");
      }
      for (const token of ["--rs-line", "--rs-spot", "--rs-eye"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
    });

    it.each(GREEN_BASILISK_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: GreenBasiliskMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-gb-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("FR-016: the female hides both sails and shrinks the head crest, with the same colors and motion", () => {
      const { frame: female, css } = setup({ morph: "female" });
      expect(css).toContain(".rs-gb-m-female .rs-gb-sail{display:none}");
      expect(css).toMatch(/\.rs-gb-m-female \.rs-gb-plume\{transform:scale\(\.\d+\)\}/);
      // Nothing else depends on the morph, and no motion does
      expect([...css.matchAll(/\.rs-gb-m-/g)].length).toBe(2);
      expect(css).not.toMatch(/\.rs-gb-m-[a-z]+ [^{]*\{[^}]*animation/);
      const colors = ["--rs-body", "--rs-line", "--rs-spot", "--rs-eye"].map((token) =>
        female.style.getPropertyValue(token),
      );
      document.body.innerHTML = "";
      const male = setup().frame;
      expect(
        ["--rs-body", "--rs-line", "--rs-spot", "--rs-eye"].map((token) =>
          male.style.getPropertyValue(token),
        ),
      ).toEqual(colors);
    });

    it("FR-017: the only options are the two sexes of the wild type (no color morph)", () => {
      expect(GREEN_BASILISK_INFO.morphs.map((m) => m.id)).toEqual(["normal", "female"]);
    });

    it("the color prop replaces the body color", () => {
      const { frame } = setup({ color: "#123456" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
    });
  });
});
