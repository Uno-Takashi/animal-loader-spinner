import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CRESTED_GECKO_INFO, CrestedGeckoSpinner } from "../../src/spinners/CrestedGecko";
import type { CrestedGeckoBehavior, CrestedGeckoMorph } from "../../src/spinners/CrestedGecko";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/008-crested-gecko/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof CrestedGeckoSpinner>[0] = {}) {
  render(<CrestedGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The percentages of the first keyframe selector whose declaration is `declaration`. */
function stops(body: string, declaration: string): number[] {
  for (const [, selector = "", content = ""] of body.matchAll(/([\d.%,]+)\{([^}]*)\}/g)) {
    if (content === declaration) return selector.split(",").map((v) => Number.parseFloat(v));
  }
  return [];
}

/** Perceived brightness of a `#rrggbb` color (0–255). */
function brightness(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

describe("Crested gecko", () => {
  it("the species id is crested-gecko and the spec is 008", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("crested-gecko");
    expect(CRESTED_GECKO_INFO.id).toBe("crested-gecko");
    expect(CRESTED_GECKO_INFO.spec).toBe("008-crested-gecko");
  });

  it("follows the conventions shared by all species (every behavior has a 4-second cycle)", () => {
    expectSpinnerConventions(setup().css, "cg", CRESTED_GECKO_INFO);
    expect(CRESTED_GECKO_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4]);
  });

  it('the default behavior is "Eye lick" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("eye-lick");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-cg-b-eye-lick")).toBe(true);
    expect(svg?.classList.contains("rs-cg-m-normal")).toBe(true);
  });

  it.each(CRESTED_GECKO_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: CrestedGeckoBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-cg-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "glide" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("eye-lick");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Morphology", () => {
    it("FR-002: the outlines of the head and the torso carry the crest, and the tail has none", () => {
      const { frame } = setup();
      // The crest is a second subpath of the outline (same fill, so it cannot leave a hole)
      const head = frame.querySelector(".rs-cg-head path.rs-cg-body")?.getAttribute("d") ?? "";
      const torso = frame.querySelector(".rs-cg-torso path.rs-cg-body")?.getAttribute("d") ?? "";
      for (const d of [head, torso]) {
        const [, crest = ""] = d.split("Z");
        // A zigzag of straight lines: at least four points standing up from the outline
        expect((crest.match(/L/g) ?? []).length).toBeGreaterThanOrEqual(8);
      }
      // The crest of the head rises higher than the crest of the back (smaller y is higher)
      const top = (d: string) =>
        Math.min(...[...d.matchAll(/L[\d.]+ ([\d.]+)/g)].map((m) => Number(m[1])));
      expect(top(head)).toBeLessThan(top(torso));
      // The tail is only plain tapering lines
      expect(frame.querySelectorAll(".rs-cg-t1 .rs-cg-body").length).toBe(0);
    });

    it("FR-003: there are no eyelids and nothing blinks", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-cg-eye").length).toBe(1);
      expect(frame.querySelector("[class*='lid']")).toBeNull();
      expect(css).not.toMatch(/lid|blink/);
      // The eye itself never moves or fades on its own
      expect(css).not.toMatch(/\.rs-cg-eye\{[^}]*(animation|opacity)/);
    });

    it("FR-004: the toes are wide lines that spread out (adhesive toe pads)", () => {
      const { frame, css } = setup();
      const toes = frame.querySelectorAll(".rs-cg-toe");
      expect(toes.length).toBe(2);
      // Four toes fan out from each foot
      toes.forEach((toe) => expect((toe.getAttribute("d")?.match(/M/g) ?? []).length).toBe(4));
      const width = Number(/\.rs-cg-toe\{stroke-width:([\d.]+)\}/.exec(css)?.[1]);
      expect(width).toBeGreaterThanOrEqual(2);
    });

    it("FR-005: the tail is one chain of nested segments that tapers to the tip (no regrown stub, no fork)", () => {
      const { frame } = setup();
      const segments = frame.querySelectorAll(".rs-cg-t");
      expect(segments.length).toBe(3);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      const widths = [...frame.querySelectorAll(".rs-cg-tail")].map((p) =>
        Number(p.getAttribute("stroke-width")),
      );
      expect(widths.length).toBe(3);
      expect([...widths].sort((a, b) => b - a)).toEqual(widths);
      // The tip ends below the top of the branch (hooked under it) in the rest pose
      const branchTop = Number(frame.querySelector(".rs-cg-branch")?.getAttribute("y"));
      const tip = /([\d.]+)$/.exec(
        frame.querySelector(".rs-cg-t3 .rs-cg-tail")?.getAttribute("d") ?? "",
      );
      expect(Number(tip?.[1])).toBeGreaterThan(branchTop);
    });

    it("FR-011: draws no prey, no fruit and no gliding membrane", () => {
      const { frame } = setup();
      expect(frame.querySelector("[class*='prey'],[class*='fruit'],[class*='web']")).toBeNull();
      // Everything apart from the two branches belongs to the body
      expect(frame.querySelectorAll("svg > rect, svg > g").length).toBe(3);
    });
  });

  describe("Behavior: Eye lick", () => {
    it("FR-006: the tongue comes out to the eye and goes back twice per cycle, and never stays out", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-cg-tongue").length).toBe(1);
      // The tongue belongs to the head, so it follows the head when the head lifts
      expect(frame.querySelector(".rs-cg-head .rs-cg-tongue")).not.toBeNull();
      expect(css).toContain(".rs-cg-b-eye-lick .rs-cg-tongue{animation:rs-cg-lick ");
      const lick = keyframes(css, "rs-cg-lick");
      const hidden = stops(lick, "transform:scale(0) rotate(0deg)");
      expect(hidden).toEqual([0, 12, 34, 58, 80, 100]);
      // Out for less than half of the cycle
      const out = (hidden[2] ?? 0) - (hidden[1] ?? 0) + (hidden[4] ?? 0) - (hidden[3] ?? 0);
      expect(out).toBeLessThan(50);
      // While it is out, the tip sweeps across the eye (two different angles)
      expect(stops(lick, "transform:scale(1) rotate(8deg)")).toEqual([17, 29, 63, 75]);
      expect(stops(lick, "transform:scale(1) rotate(-8deg)")).toEqual([23, 69]);
      // Every frame writes the same two functions, so each step is interpolated function by function
      const lists = [...lick.matchAll(/transform:([^;}]+)/g)].map((match) => match[1] ?? "");
      expect(lists.length).toBe(3);
      for (const list of lists) expect(list).toMatch(/^scale\([^)]+\) rotate\([^)]+\)$/);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-cg-tongue\{[^}]*transform:scale\(0\)\}/);
    });

    it("FR-006: the tongue reaches the eye", () => {
      const { frame } = setup();
      const eye = frame.querySelector(".rs-cg-eye");
      const [cx, cy, r] = ["cx", "cy", "r"].map((name) => Number(eye?.getAttribute(name)));
      const end = /([\d.]+) ([\d.]+)$/.exec(
        frame.querySelector(".rs-cg-tongue")?.getAttribute("d") ?? "",
      );
      const distance = Math.hypot(Number(end?.[1]) - (cx ?? 0), Number(end?.[2]) - (cy ?? 0));
      expect(distance).toBeLessThanOrEqual(r ?? 0);
    });

    it("FR-007: does not leap (the body, the limbs, the tail and the branches stay put)", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-cg-b-eye-lick [^{]*\.rs-cg-(geck|leg|t|br-[ab])\{/);
    });
  });

  describe("Behavior: Leap", () => {
    it("FR-008: crouches, lets go with the tail, leaps once and hooks the tail again", () => {
      const { css } = setup({ behavior: "leap" });
      expect(css).toContain(".rs-cg-b-leap .rs-cg-geck{animation:rs-cg-jump ");
      expect(css).toContain(".rs-cg-b-leap .rs-cg-leg{animation:rs-cg-kick ");
      expect(css).toContain(".rs-cg-b-leap .rs-cg-t{animation:rs-cg-free ");
      const jump = keyframes(css, "rs-cg-jump");
      // At rest on the branch for at least a third of the cycle
      const rest = stops(jump, "transform:translate(0px,0px) rotate(0deg) scale(1,1)");
      expect(rest).toEqual([0, 26, 72, 100]);
      expect((rest[1] ?? 0) - (rest[0] ?? 0) + (rest[3] ?? 0) - (rest[2] ?? 0)).toBeGreaterThan(
        100 / 3,
      );
      // Crouch (flattened, still on the branch) → in the air → landing (flattened again)
      const crouch = stops(jump, "transform:translate(0px,0px) rotate(2deg) scale(1.05,.9)");
      const airborne = [...jump.matchAll(/([\d.]+)%\{transform:translate\(\dpx,-\d+px\)/g)].map(
        (m) => Number(m[1]),
      );
      const landing = stops(jump, "transform:translate(0px,0px) rotate(2deg) scale(1.04,.92)");
      expect(crouch).toEqual([33, 38]);
      expect(airborne).toEqual([43, 50, 57]);
      expect(landing).toEqual([62]);
      // The tail tip is free before the body leaves the branch and hooks again after it lands
      const free = keyframes(css, "rs-cg-free");
      expect(stops(free, "transform:rotate(0deg)")).toEqual([0, 26, 76, 100]);
      expect(stops(free, "transform:rotate(var(--rs-cg-a))")).toEqual([38, 62]);
      // The limbs stretch out only while it is in the air
      const kick = keyframes(css, "rs-cg-kick");
      expect(stops(kick, "transform:rotate(0deg)")).toEqual([0, 38, 63, 100]);
      expect(stops(kick, "transform:rotate(var(--rs-cg-a))")).toEqual([44, 56]);
    });

    it("FR-008: the forelimb stretches forward and the hind limb backward", () => {
      const { frame, css } = setup({ behavior: "leap" });
      expect(frame.querySelectorAll(".rs-cg-leg").length).toBe(2);
      // The head is to the right: a negative angle swings a foot forward, a positive one back
      expect(Number(/\.rs-cg-fl\{[^}]*--rs-cg-a:(-?\d+)deg/.exec(css)?.[1])).toBeLessThan(0);
      expect(Number(/\.rs-cg-hl\{[^}]*--rs-cg-a:(-?\d+)deg/.exec(css)?.[1])).toBeGreaterThan(0);
    });

    it("FR-009: the branch it leaves goes away and the next one comes in while it is in the air", () => {
      const { frame, css } = setup({ behavior: "leap" });
      expect(frame.querySelectorAll(".rs-cg-branch").length).toBe(2);
      expect(css).toContain(".rs-cg-b-leap .rs-cg-br-a{animation:rs-cg-go ");
      expect(css).toContain(".rs-cg-b-leap .rs-cg-br-b{animation:rs-cg-come ");
      // The old branch shrinks to the rear (left) edge; the new one grows from the front (right)
      expect(css).toMatch(/\.rs-cg-br-a\{transform-origin:4px /);
      expect(css).toMatch(/\.rs-cg-br-b\{transform-origin:96px [\d.]+px;transform:scaleX\(0\)\}/);
      expect(keyframes(css, "rs-cg-go")).toMatch(/^0%,40%\{transform:scaleX\(1\)\}58%,99\.9%/);
      expect(keyframes(css, "rs-cg-come")).toMatch(/^0%,46%\{transform:scaleX\(0\)\}64%,99\.9%/);
      // The body never moves backward
      const xs = [...keyframes(css, "rs-cg-jump").matchAll(/translate\((-?[\d.]+)px/g)].map((m) =>
        Number(m[1]),
      );
      expect(Math.min(...xs)).toBeGreaterThanOrEqual(0);
    });

    it("FR-010: does not stick out the tongue", () => {
      expect(setup({ behavior: "leap" }).css).not.toMatch(/\.rs-cg-b-leap [^{]*\.rs-cg-tongue/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: Normal is a tan body with a dark eye, a pink tongue and a darker brown branch", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#cf9552");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#3b2516");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("#e58a9b");
      expect(frame.style.getPropertyValue("--rs-branch")).toBe("#7d5a3c");
      expect(brightness(frame.style.getPropertyValue("--rs-branch"))).toBeLessThan(
        brightness(frame.style.getPropertyValue("--rs-body")),
      );
    });

    it("FR-013: in mono, the body, the branch and the tongue are ink, and the eye is paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-branch")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it.each(CRESTED_GECKO_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: CrestedGeckoMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-cg-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const colors = CRESTED_GECKO_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("every pattern element is hidden by default and shown only under a morph's class", () => {
      const { css } = setup();
      expect(css).toContain(".rs-cg-dor{fill:var(--rs-spot);opacity:0}");
      expect(css).toMatch(
        /\.rs-cg-pin,\.rs-cg-har,\.rs-cg-dot,\.rs-cg-tig\{[^}]*stroke:var\(--rs-spot\);[^}]*opacity:0\}/,
      );
      // The one rule that shows patterns lists exactly these morph and pattern pairs
      const shown = /\n([^{}\n]+)\{opacity:1\}/.exec(css)?.[1]?.split(",") ?? [];
      expect(shown).toEqual([
        ".rs-cg-m-tiger .rs-cg-tig",
        ".rs-cg-m-flame .rs-cg-dor",
        ".rs-cg-m-harlequin .rs-cg-dor",
        ".rs-cg-m-harlequin .rs-cg-har",
        ".rs-cg-m-pinstripe .rs-cg-pin",
        ".rs-cg-m-dalmatian .rs-cg-dot",
      ]);
    });

    it("FR-015: Normal has no pattern (nothing is cut out in mono either)", () => {
      const { frame, css } = setup({ variant: "mono" });
      expect(css).not.toContain(".rs-cg-m-normal");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-ink)");
    });

    it.each(CRESTED_GECKO_INFO.morphs.filter((m) => m.id !== "normal").map((m) => [m.id] as const))(
      "FR-013: morph %s cuts its pattern out in mono",
      (morph: CrestedGeckoMorph) => {
        const { frame } = setup({ morph, variant: "mono" });
        expect(frame.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
        expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      },
    );

    it("FR-016: Tiger has stripes, darker than the ground, running down from the back", () => {
      const { frame } = setup({ morph: "tiger" });
      expect(brightness(frame.style.getPropertyValue("--rs-spot"))).toBeLessThan(
        brightness(frame.style.getPropertyValue("--rs-body")),
      );
      const stripes = frame.querySelector(".rs-cg-torso .rs-cg-tig")?.getAttribute("d") ?? "";
      const lines = [...stripes.matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)];
      expect(lines.length).toBeGreaterThanOrEqual(4);
      // Each stripe is much taller than it is wide (it runs down the flank)
      for (const [, x1, y1, x2, y2] of lines) {
        expect(Number(y2) - Number(y1)).toBeGreaterThan(Math.abs(Number(x2) - Number(x1)) * 3);
      }
    });

    it("FR-017: Flame is pale only on the head and the back; Harlequin also on the flanks and the limbs", () => {
      const { frame, css } = setup({ morph: "harlequin" });
      expect(frame.querySelector(".rs-cg-head .rs-cg-dor")).not.toBeNull();
      expect(frame.querySelector(".rs-cg-torso .rs-cg-dor")).not.toBeNull();
      expect(frame.querySelector(".rs-cg-torso .rs-cg-har")).not.toBeNull();
      expect(frame.querySelectorAll(".rs-cg-leg .rs-cg-har").length).toBe(2);
      // No limb carries the pale band of the back
      expect(frame.querySelector(".rs-cg-leg .rs-cg-dor")).toBeNull();
      expect(css).not.toContain(".rs-cg-m-flame .rs-cg-har");
      expect(brightness(frame.style.getPropertyValue("--rs-spot"))).toBeGreaterThan(
        brightness(frame.style.getPropertyValue("--rs-body")),
      );
    });

    it("FR-018: Pinstripe is a thin pale line from the head along the back, not a band", () => {
      const { frame, css } = setup({ morph: "pinstripe" });
      expect(css).toContain(".rs-cg-pin{stroke-width:1.5}");
      expect(frame.querySelector(".rs-cg-head .rs-cg-pin")).not.toBeNull();
      expect(frame.querySelector(".rs-cg-torso .rs-cg-pin")).not.toBeNull();
      expect(css).not.toContain(".rs-cg-m-pinstripe .rs-cg-dor");
      expect(brightness(frame.style.getPropertyValue("--rs-spot"))).toBeGreaterThan(
        brightness(frame.style.getPropertyValue("--rs-body")),
      );
    });

    it("FR-019: Dalmatian has dark spots on the head, the torso and the tail", () => {
      const { frame } = setup({ morph: "dalmatian" });
      for (const part of [".rs-cg-head", ".rs-cg-torso", ".rs-cg-t1"]) {
        expect(frame.querySelector(`${part} .rs-cg-dot`), part).not.toBeNull();
      }
      expect(brightness(frame.style.getPropertyValue("--rs-spot"))).toBeLessThan(
        brightness(frame.style.getPropertyValue("--rs-body")),
      );
    });

    it("FR-020: a morph changes no shape and no motion (only the palette and which patterns show)", () => {
      const normal = setup().svg?.innerHTML ?? "";
      document.body.innerHTML = "";
      const dalmatian = setup({ morph: "dalmatian" }).svg?.innerHTML ?? "";
      expect(dalmatian).toBe(normal);
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of CRESTED_GECKO_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
