import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GREEN_TREE_PYTHON_INFO, GreenTreePythonSpinner } from "../../src/spinners/GreenTreePython";
import type {
  GreenTreePythonBehavior,
  GreenTreePythonMorph,
} from "../../src/spinners/GreenTreePython";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/025-green-tree-python/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof GreenTreePythonSpinner>[0] = {}) {
  render(<GreenTreePythonSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

const TOKENS = ["body", "seam", "spot", "branch", "eye", "tongue"] as const;

/** The values of the palette tokens for a morph and a variant. */
function tokensOf(
  morph: GreenTreePythonMorph,
  variant: "color" | "mono" = "color",
): Record<string, string> {
  const { frame } = setup({ morph, variant });
  const values = Object.fromEntries(
    TOKENS.map((token) => [token, frame.style.getPropertyValue(`--rs-${token}`)]),
  );
  document.body.innerHTML = "";
  return values;
}

/** The red, green and blue channels of a `#rrggbb` color. */
function channels(hex: string): [number, number, number] {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return [r, g, b];
}

/** The percentages at which a keyframes rule holds the given declaration. */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const list = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return list.split(",").map((stop) => Number.parseFloat(stop));
}

/** The largest angle (degrees) a keyframes rule rotates to. */
function swing(css: string, name: string): number {
  const angles = [...keyframes(css, name).matchAll(/rotate\((-?[\d.]+)deg\)/g)].map((m) =>
    Math.abs(Number(m[1])),
  );
  return Math.max(...angles);
}

/** The rules of a behavior: the selectors that start with its class and animate something. */
function animatedParts(css: string, behavior: GreenTreePythonBehavior): string[] {
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  const parts: string[] = [];
  for (const [, selector = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!body.includes("animation:")) continue;
    for (const one of selector.split(",")) {
      const match = new RegExp(`^\\s*\\.rs-gt-b-${behavior} \\.(rs-gt-[\\w-]+)$`).exec(one);
      if (match?.[1]) parts.push(match[1]);
    }
  }
  return parts.sort();
}

describe("Green tree python", () => {
  it("the species id is green-tree-python and the spec is 025", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("green-tree-python");
    expect(GREEN_TREE_PYTHON_INFO.id).toBe("green-tree-python");
    expect(GREEN_TREE_PYTHON_INFO.scientificName).toBe("Morelia viridis");
    expect(GREEN_TREE_PYTHON_INFO.spec).toBe("025-green-tree-python");
  });

  it("follows the conventions shared by all species (FR-013: every cycle is 4 seconds)", () => {
    expectSpinnerConventions(setup().css, "gt", GREEN_TREE_PYTHON_INFO);
    expect(GREEN_TREE_PYTHON_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 4]);
  });

  it('the default behavior is "Rest in a saddle coil" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("perch");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-gt-b-perch")).toBe(true);
    expect(svg?.classList.contains("rs-gt-m-normal")).toBe(true);
    expect(GREEN_TREE_PYTHON_INFO.behaviors.map((b) => b.id)).toEqual([
      "perch",
      "caudal-lure",
      "tongue-flick",
    ]);
    expect(GREEN_TREE_PYTHON_INFO.morphs.map((m) => m.id)).toEqual([
      "normal",
      "yellow-juvenile",
      "red-juvenile",
    ]);
  });

  it.each(GREEN_TREE_PYTHON_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: GreenTreePythonBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-gt-b-${behavior}`)).toBe(true);
    },
  );

  it.each(GREEN_TREE_PYTHON_INFO.morphs.map((m) => [m.id] as const))(
    "morph %s can be selected",
    (morph: GreenTreePythonMorph) => {
      const { frame, svg } = setup({ morph });
      expect(frame.getAttribute("data-morph")).toBe(morph);
      expect(svg?.classList.contains(`rs-gt-m-${morph}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "strike" as never, morph: "biak" as never });
    expect(frame.getAttribute("data-behavior")).toBe("perch");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and every morph has a Japanese and an English name", () => {
    for (const behavior of GREEN_TREE_PYTHON_INFO.behaviors) {
      expect(behavior.nameJa.length).toBeGreaterThan(0);
      expect(behavior.nameEn).toMatch(/^[\x20-\x7e]+$/);
      expect(behavior.descriptionJa.length).toBeGreaterThan(0);
      expect(behavior.descriptionEn).toMatch(/^[\x20-\x7e]+$/);
    }
    for (const morph of GREEN_TREE_PYTHON_INFO.morphs) {
      expect(morph.nameJa.length).toBeGreaterThan(0);
      expect(morph.nameEn).toMatch(/^[\x20-\x7e]+$/);
    }
  });

  describe("Shape", () => {
    it("FR-001: a horizontal branch crosses the frame, behind the snake", () => {
      const { svg } = setup();
      const branch = svg?.querySelector("rect.rs-gt-branch");
      expect(Number(branch?.getAttribute("width"))).toBeGreaterThan(90);
      expect(Number(branch?.getAttribute("height"))).toBeLessThan(10);
      // The branch (and its twig) come before everything that belongs to the snake
      const order = [...(svg?.children ?? [])]
        .filter((child) => child.tagName.toLowerCase() !== "style")
        .map((child) => child.classList[child.classList.length - 1]);
      expect(order).toEqual([
        "rs-gt-tw",
        "rs-gt-branch",
        "rs-gt-w0",
        "rs-gt-t0",
        "rs-gt-coil",
        "rs-gt-hd",
      ]);
    });

    it("FR-002: the body hangs from the branch in three nested loops (the saddle coil)", () => {
      const { frame, css } = setup();
      const loops = [...frame.querySelectorAll(".rs-gt-coil path.rs-gt-bd")].map(
        (loop) => loop.getAttribute("d") ?? "",
      );
      expect(loops.length).toBe(3);
      const width = Number(
        /\.rs-gt-bd\{stroke:var\(--rs-body\);stroke-width:([\d.]+)\}/.exec(css)?.[1],
      );
      const branch = frame.querySelector("rect.rs-gt-branch");
      const branchTop = Number(branch?.getAttribute("y"));
      const branchBottom = branchTop + Number(branch?.getAttribute("height"));
      const radii = loops.map((d) => {
        // Down from the branch, around a half circle, and back up to the branch
        const m =
          /^M([\d.]+) ([\d.]+)V([\d.]+)A([\d.]+) ([\d.]+) 0 0 0 ([\d.]+) ([\d.]+)V([\d.]+)$/.exec(
            d,
          );
        expect(m, d).not.toBeNull();
        const [x1, top, turn, rx, ry, x2, turn2, top2] = (m ?? []).slice(1).map(Number);
        // Both ends lie on the branch; the loop hangs below it
        expect(top).toBe(top2);
        expect(top).toBeGreaterThanOrEqual(branchTop);
        expect(top).toBeLessThanOrEqual(branchBottom);
        expect(turn).toBe(turn2);
        expect(turn).toBeGreaterThan(branchBottom + 20);
        // A half circle around the same center line (x = 56)
        expect(rx).toBe(ry);
        expect(((x1 ?? 0) + (x2 ?? 0)) / 2).toBe(56);
        expect(((x2 ?? 0) - (x1 ?? 0)) / 2).toBe(rx);
        return rx ?? 0;
      });
      // Outermost first; each loop is exactly one body width outside the next (no gap)
      expect(radii).toEqual([3 * width, 2 * width, width]);
      // The lines between neighboring loops: a seam-colored edge under the two inner loops
      expect(frame.querySelectorAll(".rs-gt-coil path.rs-gt-sm").length).toBe(2);
      expect(css).toMatch(/\.rs-gt-sm\{stroke:var\(--rs-seam\);stroke-width:11\.4\}/);
    });

    it("FR-003: the head lies in the middle of the loops, on top, wider than the neck, with an eye on each side", () => {
      const { frame, svg, css } = setup();
      // Drawn last: on top of the loops
      expect(svg?.lastElementChild?.classList.contains("rs-gt-hd")).toBe(true);
      const head = frame.querySelector(".rs-gt-hd path.rs-gt-head")?.getAttribute("d") ?? "";
      const points = [...head.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(
        (m) => [Number(m[1]), Number(m[2])] as const,
      );
      const xs = points.map(([x]) => x);
      const ys = points.map(([, y]) => y);
      // Symmetric about the center line of the loops
      expect((Math.max(...xs) + Math.min(...xs)) / 2).toBeCloseTo(56, 5);
      // Below the branch and above the bottom of the outer loop: inside the loops
      expect(Math.min(...ys)).toBeGreaterThan(28.5);
      expect(Math.max(...ys)).toBeLessThan(53 + 27);
      const headWidth = Math.max(...xs) - Math.min(...xs);
      const neck = Number(
        /\.rs-gt-nk\{stroke:var\(--rs-body\);stroke-width:([\d.]+)\}/.exec(css)?.[1],
      );
      expect(neck).toBeLessThan(headWidth * 0.5);
      // The head is widest at the back (near the neck) and narrows toward the snout
      const widest = points.find(([x]) => x === Math.max(...xs));
      expect(widest?.[1]).toBeLessThan((Math.min(...ys) + Math.max(...ys)) / 2);
      const eyes = [...frame.querySelectorAll(".rs-gt-hd circle.rs-gt-eye")];
      expect(eyes.length).toBe(2);
      const [left = 0, right = 0] = eyes.map((eye) => Number(eye.getAttribute("cx")));
      expect((left + right) / 2).toBeCloseTo(56, 5);
      expect(left).toBeLessThan(56);
    });

    it("FR-004: the tail is four nested segments that taper to a single point (no rattle)", () => {
      const { frame } = setup();
      const t0 = frame.querySelector(".rs-gt-t0");
      const t1 = t0?.querySelector(":scope > .rs-gt-t1");
      const t2 = t1?.querySelector(":scope > .rs-gt-t2");
      const t3 = t2?.querySelector(":scope > .rs-gt-t3");
      expect(t3).not.toBeNull();
      // Each segment is one closed shape; the last one ends in a single point
      const shapes = [t0, t1, t2, t3].map(
        (segment) => segment?.querySelector(":scope > path.rs-gt-body")?.getAttribute("d") ?? "",
      );
      shapes.forEach((d) => expect(d).toMatch(/Z$/));
      expect(shapes[3]).toMatch(/^M[\d. ]+A[\d. ]+L[\d. ]+Z$/);
      expect(t3?.children.length).toBe(1);
      // Each segment is narrower than the one before (the width where it starts)
      const widths = shapes.map((d) => {
        const m = /^M([\d.]+) [\d.]+(?:L|A[\d.]+ [\d.]+ 0 0 1 )([\d.]+) /.exec(d);
        return Number(m?.[2]) - Number(m?.[1]);
      });
      widths.slice(1).forEach((width, i) => expect(width).toBeLessThan(widths[i] ?? 0));
      // The tail hangs below the branch, to the left of the loops
      const tip = /L([\d.]+) ([\d.]+)Z$/.exec(shapes[3] ?? "");
      expect(Number(tip?.[1])).toBeLessThan(29 - 4.5);
      expect(Number(tip?.[2])).toBeGreaterThan(60);
    });

    it("FR-008: the eyes are plain round circles that nothing covers or animates (no eyelids, no blink)", () => {
      const { frame, css } = setup();
      const eyes = frame.querySelectorAll(".rs-gt-eye");
      expect(eyes.length).toBe(2);
      eyes.forEach((eye) => expect(eye.tagName.toLowerCase()).toBe("circle"));
      // Nothing is drawn after the eyes
      expect(
        frame.querySelector(".rs-gt-hd")?.lastElementChild?.classList.contains("rs-gt-eye"),
      ).toBe(true);
      expect(css).not.toMatch(/\.rs-gt-eye\{[^}]*(animation|transform|opacity)/);
      expect(css).not.toMatch(/blink|lid/);
    });

    it("FR-009: no fangs, open mouth, strike, prey, hood, limbs or rattle", () => {
      const { frame, css } = setup();
      expect(css).not.toMatch(/rattle|hood|fang|mouth|prey|leg|limb|strike/);
      // The only circles are the two eyes
      expect(frame.querySelectorAll("circle, ellipse").length).toBe(2);
      // The head holds its neck (2 lines), the tongue, its outline and the eyes
      expect(frame.querySelector(".rs-gt-hd")?.children.length).toBe(6);
      // The coil holds, per loop, the body, the edge of the blotches and the flecks, and the seam
      // of the two inner loops
      expect(frame.querySelector(".rs-gt-coil")?.children.length).toBe(11);
    });

    it("FR-010: the pale markings are separate round dots along the middle of the back, never crossbars", () => {
      const { frame, css } = setup();
      const loops = [...frame.querySelectorAll(".rs-gt-coil path.rs-gt-bd")];
      const flecks = [...frame.querySelectorAll(".rs-gt-coil path.rs-gt-sp")];
      expect(flecks.length).toBe(3);
      // On the center line of each loop
      flecks.forEach((fleck, i) =>
        expect(fleck.getAttribute("d")).toBe(loops[i]?.getAttribute("d")),
      );
      // Zero-length dashes with round caps: dots no wider than a third of the body
      expect(css).toContain(".rs-gt-ln{fill:none;stroke-linecap:round}");
      const adult =
        /\.rs-gt-sp\{stroke:var\(--rs-spot\);stroke-width:([\d.]+);stroke-dasharray:([\d. ]+)\}/.exec(
          css,
        );
      expect(Number(adult?.[1])).toBeLessThan(9 / 3);
      const dashes = (adult?.[2] ?? "").split(" ").map(Number);
      dashes.forEach((dash, i) => {
        if (i % 2 === 0) expect(dash).toBe(0);
        // Every gap is wider than a dot, so the dots never join into a band
        else expect(dash).toBeGreaterThan(Number(adult?.[1]));
      });
      // The gaps are uneven: scattered flecks, not a regular row
      expect(new Set(dashes.filter((_, i) => i % 2 === 1)).size).toBeGreaterThan(2);
      // Neighboring loops start their flecks at different places
      const offsets = flecks.map((fleck) => fleck.getAttribute("stroke-dashoffset"));
      expect(new Set(offsets).size).toBe(3);
    });

    it("the only colors are the body, the seam, the flecks, the branch, the eyes and the tongue", () => {
      const tokens = new Set([...setup().css.matchAll(/var\(--rs-([a-z]+)\)/g)].map((m) => m[1]));
      tokens.delete("speed");
      expect([...tokens].sort()).toEqual([...TOKENS].sort());
    });
  });

  describe("Behavior: Rest in a saddle coil", () => {
    it("FR-005: the loops rise and fall twice per cycle and the head shifts once and returns to the middle", () => {
      const { css } = setup();
      expect(animatedParts(css, "perch")).toEqual(["rs-gt-coil", "rs-gt-hd"]);
      expect(css).toMatch(/\.rs-gt-b-perch \.rs-gt-coil,[^{]*\{animation:rs-gt-breathe calc\(2s /);
      expect(css).toContain(".rs-gt-b-perch .rs-gt-hd{animation:rs-gt-look calc(4s ");
      // The loops and the head turn around the point where they come over the branch
      expect(css).toContain(".rs-gt-coil,.rs-gt-hd{transform-origin:56px 23px}");
      const breathe = keyframes(css, "rs-gt-breathe");
      expect(stops(breathe, "transform:scale(1)")).toEqual([0, 100]);
      const grow = Number(/50%\{transform:scale\(([\d.]+)\)\}/.exec(breathe)?.[1]);
      expect(grow).toBeGreaterThan(1.02);
      expect(grow).toBeLessThan(1.08);
      // The head rests in the middle for the first and last part of the cycle
      const look = keyframes(css, "rs-gt-look");
      expect(stops(look, "transform:rotate(0deg)")).toEqual([0, 18, 88, 100]);
      expect(swing(css, "rs-gt-look")).toBeLessThanOrEqual(8);
    });

    it("FR-005: the tail does not wriggle and the tongue does not come out", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-gt-b-perch \.rs-gt-t\d/);
      expect(css).not.toMatch(/\.rs-gt-b-perch \.rs-gt-tg/);
    });
  });

  describe("Behavior: Lure with the tail tip", () => {
    it("FR-006: only the tail moves; the loops, the head and the tongue stay still", () => {
      const { css } = setup({ behavior: "caudal-lure" });
      expect(animatedParts(css, "caudal-lure")).toEqual([
        "rs-gt-t0",
        "rs-gt-t1",
        "rs-gt-t2",
        "rs-gt-t3",
      ]);
      // No rule without a behavior class animates anything
      const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
      for (const [, selector = "", body = ""] of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        if (body.includes("animation:")) expect(selector).toMatch(/\.rs-gt-b-/);
      }
    });

    it("FR-006: the wave travels toward the tip (each segment lags the one before) and the tip swings the most", () => {
      const { css } = setup({ behavior: "caudal-lure" });
      // The whole tail drifts slowly once per cycle; the three outer segments wriggle every second
      expect(css).toContain(".rs-gt-b-caudal-lure .rs-gt-t0{animation:rs-gt-dangle calc(4s ");
      const wriggle = [1, 2, 3].map((n) => {
        const rule = new RegExp(
          `\\.rs-gt-b-caudal-lure \\.rs-gt-t${n}\\{animation:(rs-gt-\\w+) calc\\(1s / var\\(--rs-speed\\)\\) ease-in-out infinite(?:;animation-delay:calc\\(-([\\d.]+)s / var\\(--rs-speed\\)\\))?\\}`,
        ).exec(css);
        expect(rule, `segment ${n}`).not.toBeNull();
        // A negative delay of d seconds on a 1-second period is a lag of 1 - d seconds
        const lag = rule?.[2] ? 1 - Number(rule[2]) : 0;
        return { name: rule?.[1] ?? "", lag };
      });
      expect(wriggle.map((w) => w.lag)).toEqual([0, 0.25, 0.5]);
      const swings = ["rs-gt-dangle", ...wriggle.map((w) => w.name)].map((name) =>
        swing(css, name),
      );
      swings.slice(1).forEach((angle, i) => expect(angle).toBeGreaterThan(swings[i] ?? 0));
      // Each joint turns around the point where its segment starts
      const origins = [0, 1, 2, 3].map((n) =>
        new RegExp(`\\.rs-gt-t${n}\\{transform-origin:([\\d.]+)px ([\\d.]+)px\\}`).exec(css),
      );
      const ys = origins.map((origin) => Number(origin?.[2]));
      expect(ys).toEqual([31, 42, 52, 61]);
    });
  });

  describe("Behavior: Tongue flick", () => {
    it("FR-007: the tongue is hidden at rest and comes out and goes back in twice per cycle", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      expect(frame.querySelectorAll(".rs-gt-hd .rs-gt-tg").length).toBe(1);
      expect(css).toMatch(/\.rs-gt-tg\{[^}]*transform:scaleY\(0\)\}/);
      expect(css).toContain(".rs-gt-b-tongue-flick .rs-gt-tg{animation:rs-gt-flick calc(4s ");
      const flick = keyframes(css, "rs-gt-flick");
      expect(stops(flick, "transform:scaleY(0)")).toEqual([0, 15, 33, 55, 73, 100]);
      expect(stops(flick, "transform:scaleY(1)")).toEqual([19, 27, 59, 67]);
      // It is out for less than half of the cycle
      expect(33 - 15 + (73 - 55)).toBeLessThan(50);
    });

    it("FR-007: the tongue is one line that forks in two at its tip", () => {
      const d = setup().frame.querySelector(".rs-gt-tg")?.getAttribute("d") ?? "";
      expect(d).toMatch(/^M56 67v[\d.]+l-([\d.]+) ([\d.]+)M56 [\d.]+l\1 \2$/);
    });

    it("FR-007: the tail does not wriggle", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(animatedParts(css, "tongue-flick")).toEqual(["rs-gt-coil", "rs-gt-hd", "rs-gt-tg"]);
      expect(css).not.toMatch(/\.rs-gt-b-tongue-flick \.rs-gt-t\d/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-011: Normal is a bright green body with pale flecks on a brown branch", () => {
      const colors = tokensOf("normal");
      expect(colors).toEqual({
        body: "#3fa63a",
        seam: "#256b2b",
        spot: "#f4f1c6",
        branch: "#8b5e3c",
        eye: "#1c2616",
        tongue: "#ffc9d3",
      });
      const [r, g, b] = channels(colors.body ?? "");
      expect(g).toBeGreaterThan(r * 1.5);
      expect(g).toBeGreaterThan(b * 1.5);
      // The branch is brown: red over green over blue
      const [br, bg, bb] = channels(colors.branch ?? "");
      expect(br).toBeGreaterThan(bg);
      expect(bg).toBeGreaterThan(bb);
    });

    it("FR-012: in mono the branch and the body are ink; the seams, the flecks, the eyes and the tongue are paper", () => {
      for (const morph of GREEN_TREE_PYTHON_INFO.morphs) {
        expect(tokensOf(morph.id, "mono")).toEqual({
          body: "var(--rs-ink)",
          seam: "var(--rs-paper)",
          spot: "var(--rs-paper)",
          branch: "var(--rs-ink)",
          eye: "var(--rs-paper)",
          tongue: "var(--rs-paper)",
        });
      }
    });

    it("FR-014: the juveniles are yellow and brick red, with no green anywhere on the animal", () => {
      const yellow = tokensOf("yellow-juvenile");
      const red = tokensOf("red-juvenile");
      expect(yellow.body).toBe("#f0c52c");
      expect(red.body).toBe("#c8482e");
      for (const colors of [yellow, red]) {
        for (const token of ["body", "seam", "spot", "tongue"] as const) {
          const [r, g] = channels(colors[token] ?? "");
          expect(r, token).toBeGreaterThan(g);
        }
        // The branch does not change
        expect(colors.branch).toBe("#8b5e3c");
      }
      // Yellow: red and green both high, blue low. Red: red far above green
      const [yr, yg, yb] = channels(yellow.body ?? "");
      expect(yg).toBeGreaterThan(yr * 0.7);
      expect(yb).toBeLessThan(yg / 2);
      const [rr, rg] = channels(red.body ?? "");
      expect(rr).toBeGreaterThan(rg * 2);
    });

    it("FR-014: the juveniles have a row of white blotches edged in a dark color; the adult has no edge", () => {
      const { frame, css } = setup({ morph: "yellow-juvenile" });
      // The dark edge lies under each row of pale dots, on the same line, and is hidden by default
      const edges = [...frame.querySelectorAll(".rs-gt-coil path.rs-gt-rm")];
      expect(edges.length).toBe(3);
      edges.forEach((edge) => {
        const dots = edge.nextElementSibling;
        expect(dots?.classList.contains("rs-gt-sp")).toBe(true);
        expect(dots?.getAttribute("d")).toBe(edge.getAttribute("d"));
        expect(dots?.getAttribute("stroke-dashoffset")).toBe(
          edge.getAttribute("stroke-dashoffset"),
        );
      });
      const edge =
        /\.rs-gt-rm\{stroke:var\(--rs-seam\);stroke-width:([\d.]+);stroke-dasharray:([\d. ]+);opacity:0\}/.exec(
          css,
        );
      expect(edge).not.toBeNull();
      expect(css).toContain(
        ".rs-gt-m-yellow-juvenile .rs-gt-rm,.rs-gt-m-red-juvenile .rs-gt-rm{opacity:1}",
      );
      expect(css).not.toMatch(/\.rs-gt-m-normal/);
      // In the juveniles the pale dots use the same spacing as their edge and are smaller than it
      const dots =
        /\.rs-gt-m-yellow-juvenile \.rs-gt-sp,\.rs-gt-m-red-juvenile \.rs-gt-sp\{stroke-width:([\d.]+);stroke-dasharray:([\d. ]+)\}/.exec(
          css,
        );
      expect(dots?.[2]).toBe(edge?.[2]);
      expect(Number(dots?.[1])).toBeLessThan(Number(edge?.[1]));
      // Still separate dots, narrower than the body: not crossbars
      expect(Number(edge?.[1])).toBeLessThan(9);
      (edge?.[2] ?? "").split(" ").forEach((dash, i) => {
        if (i % 2 === 0) expect(Number(dash)).toBe(0);
        else expect(Number(dash)).toBeGreaterThan(Number(edge?.[1]));
      });
      // The edge is darker than the body, and the dots are near white
      document.body.innerHTML = "";
      for (const morph of ["yellow-juvenile", "red-juvenile"] as const) {
        const colors = tokensOf(morph);
        const sum = (hex: string) => channels(hex).reduce((total, channel) => total + channel, 0);
        expect(sum(colors.seam ?? "")).toBeLessThan(sum(colors.body ?? ""));
        expect(sum(colors.spot ?? "")).toBeGreaterThan(700);
      }
    });

    it("FR-015: a morph changes only colors and pattern (the same elements and the same motion)", () => {
      const shapes = GREEN_TREE_PYTHON_INFO.morphs.map((morph) => {
        const { frame, css } = setup({ morph: morph.id });
        const markup = [...frame.querySelectorAll("svg path, svg rect, svg circle")]
          .map((element) => element.outerHTML)
          .join("");
        document.body.innerHTML = "";
        return { markup, css };
      });
      expect(shapes[1]).toEqual(shapes[0]);
      expect(shapes[2]).toEqual(shapes[0]);
      // The only rules under a morph class change the opacity, width and spacing of the dots
      const css = shapes[0]?.css ?? "";
      const morphRules = [...css.matchAll(/([^{}]*\.rs-gt-m-[^{}]*)\{([^{}]*)\}/g)];
      expect(morphRules.length).toBe(2);
      morphRules.forEach(([, , body = ""]) =>
        expect(body).toMatch(/^(opacity:1|stroke-width:[\d.]+;stroke-dasharray:[\d. ]+)$/),
      );
    });

    it("the color and secondaryColor props replace the body and the flecks", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#abcdef" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-spot")).toBe("#abcdef");
    });
  });
});
