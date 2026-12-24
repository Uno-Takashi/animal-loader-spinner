import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GREEN_IGUANA_INFO, GreenIguanaSpinner } from "../../src/spinners/GreenIguana";
import type { GreenIguanaBehavior, GreenIguanaMorph } from "../../src/spinners/GreenIguana";
import {
  expectSpinnerConventions,
  expectStrictlyDecreasing,
  keyframes,
  speciesCss,
} from "./helpers";

// The requirements in specs/013-green-iguana/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof GreenIguanaSpinner>[0] = {}) {
  render(<GreenIguanaSpinner {...props} />);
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

/** The number in `<fn>(<number>…` of a declaration (NaN if absent). */
function value(declaration: string, fn: string): number {
  return Number.parseFloat(new RegExp(`${fn}\\((-?[\\d.]+)`).exec(declaration)?.[1] ?? "x");
}

/** The longest edge of a zig-zag path (the length of its longest spine). */
function longestEdge(path: Element | null): number {
  const n = (path?.getAttribute("d") ?? "").match(/-?[\d.]+/g)?.map(Number) ?? [];
  let longest = 0;
  for (let i = 2; i + 1 < n.length; i += 2) {
    longest = Math.max(
      longest,
      Math.hypot((n[i] ?? 0) - (n[i - 2] ?? 0), (n[i + 1] ?? 0) - (n[i - 1] ?? 0)),
    );
  }
  return longest;
}

/** The brightest channel of a `#rrggbb` color. */
function brightest(hex: string): number {
  return Math.max(...[1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)));
}

describe("Green iguana", () => {
  it("the species id is green-iguana and the spec is 013", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("green-iguana");
    expect(GREEN_IGUANA_INFO.id).toBe("green-iguana");
    expect(GREEN_IGUANA_INFO.spec).toBe("013-green-iguana");
  });

  it("follows the conventions shared by all species (FR-014: the cycles are 4, 4 and 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "gi", GREEN_IGUANA_INFO);
    expect(GREEN_IGUANA_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 6]);
  });

  it('the default behavior is "Head bob" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("head-bob");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-gi-b-head-bob")).toBe(true);
    expect(svg?.classList.contains("rs-gi-m-normal")).toBe(true);
  });

  it.each(GREEN_IGUANA_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: GreenIguanaBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-gi-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "fly" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("head-bob");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Morphology", () => {
    it("FR-002: the crest runs from the neck along the back to the base of the tail, and the spines on the neck are the longest", () => {
      const { frame } = setup();
      const neck = frame.querySelector(".rs-gi-head .rs-gi-crest");
      const back = frame.querySelector(".rs-gi-torso .rs-gi-crest");
      const tail = frame.querySelector(".rs-gi-t1 .rs-gi-crest");
      expect(frame.querySelectorAll(".rs-gi-crest").length).toBe(3);
      expect(longestEdge(neck)).toBeGreaterThan(longestEdge(back));
      expect(longestEdge(back)).toBeGreaterThan(longestEdge(tail));
      expect(longestEdge(tail)).toBeGreaterThan(0);
      // The crest stops at the base of the tail: none on the segments further out
      expect(frame.querySelector(".rs-gi-seg .rs-gi-crest")).toBeNull();
    });

    it("FR-003: one dewlap hangs under the throat and moves with the head; at rest it hangs without being fully spread", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-gi-dewlap").length).toBe(1);
      expect(frame.querySelector(".rs-gi-head .rs-gi-dewlap")?.tagName.toLowerCase()).toBe("path");
      // When motion is stopped (no animation), the dewlap is visible but smaller than when spread
      const rest = /\.rs-gi-dewlap\{[^}]*transform:scale\(([\d.]+)\)\}/.exec(css)?.[1];
      expect(Number(rest)).toBeGreaterThan(0.4);
      expect(Number(rest)).toBeLessThan(1);
    });

    it("FR-004: one large round scale on the cheek, on the head", () => {
      const { frame } = setup();
      expect(frame.querySelectorAll(".rs-gi-shield").length).toBe(1);
      expect(frame.querySelector(".rs-gi-head .rs-gi-shield")?.tagName.toLowerCase()).toBe(
        "circle",
      );
      // Larger than the eye
      const r = (selector: string) => Number(frame.querySelector(selector)?.getAttribute("r"));
      expect(r(".rs-gi-shield")).toBeGreaterThan(r(".rs-gi-eye"));
    });

    it("FR-005: the tail is 5 nested segments that taper toward the tip, each with dark bands", () => {
      const { frame } = setup();
      const segments = [
        frame.querySelector(".rs-gi-t1"),
        ...frame.querySelectorAll(".rs-gi-seg"),
      ] as Element[];
      expect(segments.length).toBe(5);
      segments.forEach((segment, i) => {
        if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
      });
      const widths = segments.map((segment) =>
        Number(segment.querySelector(":scope > .rs-gi-line")?.getAttribute("stroke-width")),
      );
      expect([...widths].sort((a, b) => b - a)).toEqual(widths);
      expect(new Set(widths).size).toBe(5);
      expect(frame.querySelectorAll(".rs-gi-ring").length).toBe(5);
    });
  });

  describe("Behavior: Head bob", () => {
    it("FR-006: the dewlap fans out, then the head bobs once widely and at least three times in small bobs, and both return", () => {
      const { css } = setup();
      expect(css).toContain(".rs-gi-b-head-bob .rs-gi-head{animation:rs-gi-bob calc(4s ");
      expect(css).toContain(".rs-gi-b-head-bob .rs-gi-dewlap{animation:rs-gi-fan calc(4s ");

      const fan = stops(css, "rs-gi-fan").map(([at, d]): [number, number] => [
        at,
        value(d, "scale"),
      ]);
      const spread = fan.filter(([, scale]) => scale === 1).map(([at]) => at);
      const bob = stops(css, "rs-gi-bob").map(([at, d]): [number, number] => [
        at,
        value(d, "rotate"),
      ]);
      // The head is level at the start and the end; the dewlap is at its hanging size there
      expect(bob[0]).toEqual([0, 0]);
      expect(bob[bob.length - 1]).toEqual([100, 0]);
      expect(fan[0]?.[1]).toBeLessThan(1);
      expect(fan[fan.length - 1]?.[1]).toBe(fan[0]?.[1]);

      // Raised (negative angle = snout up) and lowered positions alternate
      const raised = bob.filter(([, angle], i) => angle < 0 && (bob[i - 1]?.[1] ?? 0) > angle);
      const first = raised[0] ?? [Number.NaN, Number.NaN];
      const small = raised.slice(1);
      // The dewlap is fully spread before the head first goes up, and stays spread until the last bob
      expect(Math.min(...spread)).toBeLessThan(first[0]);
      expect(Math.max(...spread)).toBeGreaterThanOrEqual(
        raised[raised.length - 1]?.[0] ?? Number.NaN,
      );
      // One large bob first, then at least three smaller ones
      expect(small.length).toBeGreaterThanOrEqual(3);
      for (const [, angle] of small) expect(Math.abs(angle)).toBeLessThan(Math.abs(first[1]));
      const swing = Math.max(...bob.map(([, a]) => a)) - Math.min(...bob.map(([, a]) => a));
      const smallAngles = bob.filter(([at]) => at > 26 && at <= 76).map(([, a]) => a);
      expect(Math.max(...smallAngles) - Math.min(...smallAngles)).toBeLessThan(swing);
    });

    it("FR-007: does not lash the tail, and the torso is not raised", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-gi-b-head-bob [^{]*\.rs-gi-(t\d|seg)/);
      expect(css).not.toMatch(/\.rs-gi-b-head-bob [^{]*\.rs-gi-torso/);
    });
  });

  describe("Behavior: Tail whip", () => {
    it("FR-008: lifts and lashes the tail twice per cycle, and rests for longer than it lashes", () => {
      const { css } = setup({ behavior: "tail-whip" });
      expect(css).toContain(".rs-gi-b-tail-whip .rs-gi-t1{animation:rs-gi-lash calc(4s ");
      expect(css).toContain(".rs-gi-b-tail-whip .rs-gi-seg{animation:rs-gi-flick calc(4s ");
      const lash = stops(css, "rs-gi-lash");
      const atRest = lash.map(([, d]) => value(d, "rotate") === 0 && value(d, "scaleX") === 1);
      // Two separate lashes: the tail leaves its rest pose and comes back to it twice
      const departures = atRest.filter((rest, i) => !rest && atRest[i - 1] === true).length;
      expect(departures).toBe(2);
      // Time between two consecutive rest stops is time at rest
      let resting = 0;
      lash.forEach(([at], i) => {
        if (i > 0 && atRest[i] && atRest[i - 1]) resting += at - (lash[i - 1]?.[0] ?? 0);
      });
      expect(resting).toBeGreaterThan(50);
      // The segments further out straighten too, twice
      const flick = stops(css, "rs-gi-flick").filter(([, d]) => d.includes("var(--rs-gi-a)"));
      expect(flick.length).toBe(2);
    });

    it("FR-008: each segment further toward the tip moves later (the lash travels toward the tip)", () => {
      const { css } = setup({ behavior: "tail-whip" });
      const delays = [
        ...css.matchAll(/\.rs-gi-b-tail-whip \.rs-gi-t\d\{animation-delay:calc\(-([\d.]+)s/g),
      ].map((m) => Number(m[1]));
      expect(delays.length).toBe(3);
      expectStrictlyDecreasing(delays);
    });

    it("FR-009: keeps the dewlap extended and the torso raised, and does not bob the head", () => {
      const { css } = setup({ behavior: "tail-whip" });
      expect(css).toContain(".rs-gi-b-tail-whip .rs-gi-dewlap{animation:rs-gi-hold ");
      for (const [, d] of stops(css, "rs-gi-hold")) {
        expect(value(d, "scale")).toBeGreaterThanOrEqual(0.9);
      }
      expect(css).toContain(".rs-gi-b-tail-whip .rs-gi-torso{animation:rs-gi-tall ");
      for (const [, d] of stops(css, "rs-gi-tall")) {
        expect(Number(/scale\(1,([\d.]+)\)/.exec(d)?.[1])).toBeGreaterThanOrEqual(1.1);
      }
      expect(css).not.toMatch(/\.rs-gi-b-tail-whip [^{]*\.rs-gi-head/);
    });
  });

  describe("Behavior: Basking", () => {
    it("FR-010: the dewlap opens slowly, is held open and folds back slowly, once per 6-second cycle", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).toContain(".rs-gi-b-bask .rs-gi-dewlap{animation:rs-gi-warm calc(6s ");
      const sun = stops(css, "rs-gi-warm").map(([at, d]): [number, number] => [
        at,
        value(d, "scale"),
      ]);
      const open = sun.filter(([, scale]) => scale === 1).map(([at]) => at);
      const [from = Number.NaN, to = Number.NaN] = [Math.min(...open), Math.max(...open)];
      expect(sun[0]?.[1]).toBeLessThan(1);
      expect(sun[sun.length - 1]?.[1]).toBe(sun[0]?.[1]);
      // Opening and folding each take at least a quarter of the cycle (1.5 s), far slower than
      // the fan of the head-bob display
      expect(from).toBeGreaterThanOrEqual(25);
      expect(100 - to).toBeGreaterThanOrEqual(25);
      expect(to - from).toBeGreaterThanOrEqual(25);
      const fanAt = stops(css, "rs-gi-fan").find(([, d]) => value(d, "scale") === 1)?.[0] ?? 100;
      expect((from / 100) * 6).toBeGreaterThan((fanAt / 100) * 4 * 3);
    });

    it("FR-010: breathes more slowly and more deeply than in the other behaviors", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).toContain(".rs-gi-b-bask .rs-gi-torso{animation:rs-gi-deep calc(3s ");
      expect(css).toMatch(/\n\.rs-gi-torso\{[^}]*animation:rs-gi-breathe calc\(2s /);
      const depth = (name: string) =>
        Math.max(...stops(css, name).map(([, d]) => value(d, "scaleY")));
      expect(depth("rs-gi-deep")).toBeGreaterThan(depth("rs-gi-breathe"));
    });

    it("FR-010: stays still (no head bob and no tail motion)", () => {
      const { css } = setup({ behavior: "bask" });
      expect(css).not.toMatch(/\.rs-gi-b-bask [^{]*\.rs-gi-(head|t\d|seg)/);
    });
  });

  describe("What must not be drawn (FR-011)", () => {
    it("no horn, frill, beard, tongue, toe pads, sun or water", () => {
      const { frame, css } = setup();
      for (const name of ["horn", "frill", "beard", "tongue", "pad", "sun", "water"]) {
        expect(frame.querySelector(`[class*="rs-gi-${name}"]`), name).toBeNull();
        expect(css).not.toContain(`.rs-gi-${name}`);
      }
      // The only round shapes are the eye and the cheek scale (nothing round at the toe tips)
      expect(frame.querySelectorAll("circle").length).toBe(2);
      expect(frame.querySelectorAll("ellipse").length).toBe(0);
    });

    it("the toes are thin lines that end without widening", () => {
      const { frame } = setup();
      const toes = [...frame.querySelectorAll('.rs-gi-line[stroke-width="1.6"]')];
      expect(toes.length).toBe(2);
      toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
    });

    it("the body color never changes as a signal (motion animates transforms only)", () => {
      const { css } = setup();
      const bodies = [...css.matchAll(/@keyframes [\w-]+\{((?:[^{}]*\{[^{}]*\})*)\}/g)].map(
        (m) => m[1] ?? "",
      );
      expect(bodies.length).toBeGreaterThan(0);
      for (const body of bodies) {
        for (const [, declaration = ""] of body.matchAll(/\{([^}]*)\}/g)) {
          expect(declaration).toMatch(/^transform:[^;]+$/);
        }
      }
    });

    it("the tail is not coiled: at rest no tail segment is rotated", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\n\.rs-gi-t\d\{[^}]*transform:/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: Normal is a green body with a lighter yellow-green dewlap, dark bands and a pale rim on the cheek scale", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#4f9f45");
      expect(frame.style.getPropertyValue("--rs-dewlap")).toBe("#93c456");
      expect(frame.style.getPropertyValue("--rs-band")).toBe("#27472b");
      expect(frame.style.getPropertyValue("--rs-shield")).toBe("#d9e8bd");
      expect(frame.style.getPropertyValue("--rs-branch")).toBe("#8a623e");
    });

    it("FR-013: in mono, the body, dewlap and branch are ink, and the eye, the rim of the cheek scale and the tail bands are paper", () => {
      const { frame } = setup({ variant: "mono" });
      for (const token of ["--rs-body", "--rs-dewlap", "--rs-branch"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-ink)");
      }
      for (const token of ["--rs-eye", "--rs-shield", "--rs-band"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
      // The cheek scale is a ring, not a hole: its face takes the dewlap token (ink in mono) and
      // only its rim takes the shield token (paper), so the eye stays the only hole in the head
      expect(speciesCss(frame)).toMatch(
        /\.rs-gi-shield\{fill:var\(--rs-dewlap\);stroke:var\(--rs-shield\)/,
      );
      expect(speciesCss(frame)).toContain(".rs-gi-eye{fill:var(--rs-eye)}");
    });

    it.each(GREEN_IGUANA_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: GreenIguanaMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-gi-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const colors = GREEN_IGUANA_INFO.morphs.map((m) => {
        const { frame } = setup({ morph: m.id });
        const color = frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        return color;
      });
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("Red is red on the body, the dewlap and the tail bands", () => {
      const { frame } = setup({ morph: "red" });
      for (const token of ["--rs-body", "--rs-dewlap", "--rs-band"]) {
        const hex = frame.style.getPropertyValue(token);
        const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
        expect(r, `${token} ${hex}`).toBeGreaterThan(Math.max(g ?? 0, b ?? 0));
      }
    });

    it("FR-015: Blue uses no green or yellow on the body or the dewlap (blue is the strongest channel)", () => {
      const { frame } = setup({ morph: "blue" });
      for (const token of ["--rs-body", "--rs-dewlap"]) {
        const hex = frame.style.getPropertyValue(token);
        const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
        expect(b, `${token} ${hex}`).toBeGreaterThan(g ?? 0);
        expect(g, `${token} ${hex}`).toBeGreaterThan(r ?? 0);
      }
    });

    it("FR-016: Albino uses no black pigment (nothing on the animal is close to black) and has a reddish eye", () => {
      const { frame } = setup({ morph: "albino" });
      for (const token of ["--rs-body", "--rs-dewlap", "--rs-band", "--rs-shield", "--rs-eye"]) {
        const hex = frame.style.getPropertyValue(token);
        expect(brightest(hex), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      const eye = frame.style.getPropertyValue("--rs-eye");
      const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(eye.slice(i, i + 2), 16));
      expect(r).toBeGreaterThan(Math.max(g ?? 0, b ?? 0) + 0x40);
    });

    it("FR-017: a morph changes only the colors (no morph-specific CSS, so the shape and the motion are shared)", () => {
      expect(setup({ morph: "albino" }).css).not.toContain(".rs-gi-m-");
    });

    it("the color prop replaces the body color in every morph", () => {
      for (const morph of GREEN_IGUANA_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
