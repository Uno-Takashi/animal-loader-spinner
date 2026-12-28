import { describe, expect, it } from "vitest";
import {
  PANTHER_CHAMELEON_INFO,
  PantherChameleonSpinner,
} from "../../src/reptiles/panther-chameleon";
import type { PantherChameleonMorph } from "../../src/reptiles/panther-chameleon";
import { describeSpinnerContract } from "../contract";
import { channels, keyframes, luminance, spinnerSetup } from "../helpers";
import { moments, painter, poseOf, range, runs } from "../pose";

// The requirements in specs/014-panther-chameleon/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

const setup = spinnerSetup(PantherChameleonSpinner);

/** The times (%) in a keyframes rule at which a given transform or value applies. */
function stops(css: string, name: string, value: string): number[] {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(keyframes(css, name));
  return (match?.[1] ?? "").split(",").map((v) => Number.parseFloat(v));
}

/** The body and the eyelid, and the limbs with the feet. */
const BODY = [".rs-pc-body", ".rs-pc-limb", ".rs-pc-foot"];
/** When the tongue is out in "tongue-strike", in seconds. */
const STRIKE = 2.7;
/** When the colors of "excited-colour" are at their brightest, in seconds. */
const EXCITED = 2;
const excited = (morph: PantherChameleonMorph, time: number) =>
  painter(setup({ morph, behavior: "excited-colour" }).frame, time);
/** What the parts of a locale are painted with, calm and excited (`glow` the body, `shine` the bars). */
function colorsOf(morph: PantherChameleonMorph) {
  const paint = painter(setup({ morph }).frame, STRIKE);
  const bright = excited(morph, EXCITED);
  return {
    body: paint(...BODY),
    bar: paint(".rs-pc-bar"), // and the rim of the eye
    stripe: paint(".rs-pc-stripe"),
    glow: bright(...BODY),
    shine: bright(".rs-pc-bar"),
    eye: paint(".rs-pc-pupil"),
    branch: paint(".rs-pc-branch"),
    flesh: paint(".rs-pc-tongue", ".rs-pc-tip"),
  };
}

/** The y coordinates of the points written in a path. */
function ys(d: string): number[] {
  return [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => Number(m[2]));
}

const MORPH_IDS = PANTHER_CHAMELEON_INFO.morphs.map((m) => m.id);

describe("Panther chameleon", () => {
  // FR-016: the cycles
  describeSpinnerContract(PantherChameleonSpinner, PANTHER_CHAMELEON_INFO, {
    spec: "014-panther-chameleon",
    scientificName: "Furcifer pardalis",
    behaviors: { "tongue-strike": 4, "excited-colour": 4, "sway-scan": 4 },
    morphs: ["ambilobe", "nosy-be", "ambanja", "sambava", "tamatave"],
    primary: "body",
    secondary: "bar",
    paper: ["bar", "shine", "stripe", "eye"],
  });

  describe("Shape", () => {
    it("FR-002: the crest is low (it barely rises above the back, far below a veiled chameleon's casque) and the snout ridge juts out beyond the lower jaw", () => {
      const { frame } = setup();
      const [torso, head] = [...frame.querySelectorAll("path.rs-pc-body")].map(
        (p) => p.getAttribute("d") ?? "",
      );
      const back = Math.min(...ys(torso ?? ""));
      const crest = Math.min(...ys(head ?? ""));
      // Above the back, but by no more than 6 % of the frame
      expect(crest).toBeLessThan(back);
      expect(back - crest).toBeLessThanOrEqual(6);
      // The head path starts at the tip of the snout ridge, the point furthest to the right
      const xs = [...(head ?? "").matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => Number(m[1]));
      expect(head).toMatch(/^M85 /);
      expect(Math.max(...xs)).toBe(85);
      // The mouth (the front of the lower jaw) ends well behind it
      const mouth = frame.querySelector(".rs-pc-mouth")?.getAttribute("d") ?? "";
      expect(Number(/^M([\d.]+)/.exec(mouth)?.[1])).toBeLessThan(85 - 4);
    });

    it("FR-003: the torso has vertical bars and one whitish stripe along the lower side, from behind the lip toward the hips", () => {
      const { frame } = setup();
      const torso = frame.querySelector(".rs-pc-torso");
      const bars = torso?.querySelector("path.rs-pc-bar")?.getAttribute("d") ?? "";
      // 3 bars above the stripe and 2 short pieces below it
      expect(bars.match(/M/g)?.length).toBe(5);
      const stripes = frame.querySelectorAll(".rs-pc-stripe");
      expect(stripes.length).toBe(1);
      const d = stripes[0]?.getAttribute("d") ?? "";
      const [x0 = 0, y0 = 0] = (/^M([\d.]+) ([\d.]+)/.exec(d) ?? []).slice(1).map(Number);
      const [x1 = 0, y1 = 0] = (/([\d.]+) ([\d.]+)$/.exec(d) ?? []).slice(1).map(Number);
      // Wider than it is tall (it runs along the body), in the lower half of the torso
      expect(x1 - x0).toBeGreaterThan(30);
      expect(Math.abs(y1 - y0)).toBeLessThan(8);
      expect(Math.min(y0, y1)).toBeGreaterThan(51);
    });

    it("FR-004: each foot splits into two bundles that straddle the branch (the toes are not spread out one by one). They do not move when the body rocks", () => {
      const { frame, css } = setup();
      const feet = frame.querySelectorAll(".rs-pc-foot");
      expect(feet.length).toBe(1);
      // 2 feet × 2 bundles = 4 lines
      expect(feet[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(4);
      const rock = frame.querySelector(".rs-pc-rock");
      expect(rock?.contains(feet[0] ?? null)).toBe(false);
      expect(rock?.contains(frame.querySelector(".rs-pc-branch"))).toBe(false);
      // No behavior moves the feet or the branch (only the color of the feet changes)
      expect(css).not.toMatch(/\.rs-pc-(foot|branch)\{[^}]*transform/);
      expect(keyframes(css, "rs-pc-line")).not.toContain("transform");
    });

    it("FR-005: the tail is one connected spiral that gets thinner toward the tip", () => {
      const { frame } = setup();
      const tail = [...frame.querySelectorAll(".rs-pc-rock path.rs-pc-limb")].slice(0, 4);
      const widths = tail.map((p) => Number(p.getAttribute("stroke-width")));
      expect([...widths].sort((a, b) => b - a)).toEqual(widths);
      expect(new Set(widths).size).toBe(4);
      const paths = tail.map((p) => p.getAttribute("d") ?? "");
      paths.forEach((d, i) => {
        const next = paths[i + 1];
        if (next === undefined) return;
        const end = /([\d.]+) ([\d.]+)$/.exec(d);
        expect(next.startsWith(`M${end?.[1]} ${end?.[2]}`), `${d} → ${next}`).toBe(true);
      });
    });

    it("FR-006: the eye is a rim, an eyelid in the body color and one small pupil. Only the pupil has motion", () => {
      const { frame, css } = setup();
      const pupils = frame.querySelectorAll(".rs-pc-pupil");
      expect(pupils.length).toBe(1);
      const lid = Number(frame.querySelector("circle.rs-pc-body")?.getAttribute("r"));
      expect(Number(pupils[0]?.getAttribute("r"))).toBeLessThan(lid / 2);
      expect(frame.querySelectorAll("circle.rs-pc-bar").length).toBe(1);
      // The pupil rests pointing forward (to the right of the center of the eye)
      expect(Number(pupils[0]?.getAttribute("cx"))).toBeGreaterThan(67.5);
      expect(css).toContain(".rs-pc-pupil{fill:var(--rs-eye);transform-origin:67.5px 46.5px}");
    });
  });

  describe("Behavior: Tongue strike", () => {
    it("FR-007: the pupil looks away twice and comes back, then stays pointing forward from before the lean until the tongue is back", () => {
      const { css } = setup();
      expect(css).toContain(".rs-pc-b-tongue-strike .rs-pc-pupil{animation:rs-pc-seek ");
      const forward = stops(css, "rs-pc-seek", "transform:rotate(0deg)");
      expect(forward).toEqual([0, 6, 44, 100]);
      // Two other directions, each held for a while
      const seek = keyframes(css, "rs-pc-seek");
      expect(
        [...seek.matchAll(/[\d.]+%,[\d.]+%\{transform:rotate\(-?[1-9]\d*deg\)\}/g)].length,
      ).toBe(2);
      // The lean starts after the pupil is forward, and the tongue is back before the cycle ends
      const upright = stops(css, "rs-pc-lean", "transform:skewX(0deg)");
      expect(upright.at(-3)).toBeGreaterThanOrEqual(forward[2] ?? 100);
    });

    it("FR-007: the body sways while the eye searches, and something larger than the eye always moves within 1.5 s", () => {
      const pose = poseOf(setup().frame);
      /** How far the body is moved toward the head (more than 0) or away from it, in units. */
      const lean = (t: number) => pose.box(".rs-pc-stripe", t).x - pose.box(".rs-pc-stripe", 0).x;
      const search = range(0, 1.76, 0.04).map(lean);
      expect(Math.min(...search)).toBeLessThan(-0.8);
      expect(Math.max(...search)).toBeLessThan(0.01);
      expect(lean(2.6)).toBeGreaterThan(-Math.min(...search));
      const tongue = (t: number) => pose.box(".rs-pc-tip", t).x;
      const still = runs(
        range(0, 8, 0.04),
        (t) => Math.abs(lean(t + 0.04) - lean(t)) + Math.abs(tongue(t + 0.04) - tongue(t)) < 0.02,
      ).filter(({ is }) => is);
      for (const { from, to } of still) expect(to - from).toBeLessThan(1.5);
    });

    it("FR-008: leans toward the head before the shot and holds the lean until the tongue is back", () => {
      const { css } = setup();
      expect(css).toContain(".rs-pc-b-tongue-strike .rs-pc-rock{animation:rs-pc-lean ");
      expect(css).toContain(".rs-pc-rock{transform-origin:50px 80px}");
      // The head is on the right, so leaning in is a negative skew
      const leaned = /([\d.]+)%,([\d.]+)%\{transform:skewX\(-[\d.]+deg\)\}/.exec(
        keyframes(css, "rs-pc-lean"),
      );
      const hidden = stops(css, "rs-pc-shoot", "transform:scaleX(0)");
      expect(Number(leaned?.[1])).toBeLessThan(hidden[1] ?? 0);
      expect(Number(leaned?.[2])).toBeGreaterThanOrEqual(hidden[2] ?? 100);
    });

    it("FR-008: the tongue fires once per cycle. Firing takes an instant and pulling back is slower. It is never left out", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-pc-tongue").length).toBe(1);
      // The tongue tip is a lump thicker than the stalk (the line width)
      const tip = Number(frame.querySelector("circle.rs-pc-tip")?.getAttribute("r"));
      expect(tip * 2).toBeGreaterThan(
        Number(/\.rs-pc-tongue\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]),
      );
      expect(css).toContain(".rs-pc-b-tongue-strike .rs-pc-tongue{animation:rs-pc-shoot ");
      const hidden = stops(css, "rs-pc-shoot", "transform:scaleX(0)");
      const out = stops(css, "rs-pc-shoot", "transform:scaleX(1)");
      expect(hidden).toEqual([0, 62, 82, 100]);
      expect(out).toEqual([64.5, 69]);
      const shoot = (out[0] ?? 0) - (hidden[1] ?? 0);
      const retract = (hidden[2] ?? 0) - (out[1] ?? 0);
      expect(shoot).toBeLessThanOrEqual(3);
      expect(retract).toBeGreaterThanOrEqual(shoot * 3);
      // The tongue is out for less than a quarter of the cycle
      expect((hidden[2] ?? 0) - (hidden[1] ?? 0)).toBeLessThan(25);
      // The tip lump goes out and in at the same times as the stalk (shifted while staying round)
      expect(css).toContain(".rs-pc-b-tongue-strike .rs-pc-tip{animation:rs-pc-tip ");
      expect(stops(css, "rs-pc-tip", "transform:translateX(-19px)")).toEqual(hidden);
      expect(stops(css, "rs-pc-tip", "transform:translateX(0px)")).toEqual(out);
      // When motion is stopped (no animation), the tongue is inside the mouth
      expect(css).toMatch(/\.rs-pc-tongue\{[^}]*transform:scaleX\(0\)\}/);
      expect(css).toMatch(/\.rs-pc-tip\{[^}]*transform:translateX\(-19px\)\}/);
    });

    it("the extended tongue stays inside the frame even while the body leans", () => {
      const { frame, css } = setup();
      const tip = frame.querySelector("circle.rs-pc-tip");
      const reach = Number(tip?.getAttribute("cx")) + Number(tip?.getAttribute("r"));
      const angle = Number(/skewX\(-([\d.]+)deg\)/.exec(keyframes(css, "rs-pc-lean"))?.[1]);
      const shift = Math.tan((angle * Math.PI) / 180) * (80 - Number(tip?.getAttribute("cy")));
      expect(reach + shift).toBeLessThan(99);
    });

    it("FR-009: does not change colors or inflate the body", () => {
      const { css } = setup();
      expect(css).not.toMatch(
        /\.rs-pc-b-tongue-strike [^{]*\.rs-pc-(body|limb|foot|bar|torso)[ ,{]/,
      );
    });
  });

  describe("Behavior: Excited colours", () => {
    it("FR-010: the body color goes smoothly to the excited color and back, and the bars go to their excited color and back", () => {
      const { css } = setup({ behavior: "excited-colour" });
      expect(css).toContain(".rs-pc-b-excited-colour .rs-pc-body{animation:rs-pc-fill ");
      expect(css).toContain(
        ".rs-pc-b-excited-colour .rs-pc-limb,.rs-pc-b-excited-colour .rs-pc-foot{animation:rs-pc-line ",
      );
      expect(css).toContain(".rs-pc-b-excited-colour .rs-pc-bar{animation:rs-pc-pale ");
      expect(keyframes(css, "rs-pc-fill")).toBe(
        "0%,100%{fill:var(--rs-body)}35%,70%{fill:var(--rs-glow)}",
      );
      expect(keyframes(css, "rs-pc-line")).toBe(
        "0%,100%{stroke:var(--rs-body)}35%,70%{stroke:var(--rs-glow)}",
      );
      expect(keyframes(css, "rs-pc-pale")).toBe(
        "0%,100%{stroke:var(--rs-bar)}35%,70%{stroke:var(--rs-shine)}",
      );
      // One slow change per cycle (4 seconds), eased: nothing flashes
      for (const name of ["fill", "line", "pale"]) {
        expect(css).toMatch(
          new RegExp(`animation:rs-pc-${name} calc\\(4s / var\\(--rs-speed\\)\\) ease-in-out`),
        );
      }
    });

    it.each(MORPH_IDS.map((m) => [m] as const))(
      "FR-010, FR-014: in %s the excited color is lighter than the resting body color, and the excited bars are lighter than the resting bars (nothing ever darkens)",
      (morph) => {
        const t = colorsOf(morph);
        expect(luminance(t.glow)).toBeGreaterThan(luminance(t.body) * 1.2);
        expect(luminance(t.shine)).toBeGreaterThan(luminance(t.bar) * 1.2);
        for (const time of moments(4, 0.2)) {
          const paint = excited(morph, time);
          expect(luminance(paint(...BODY)), `body at ${time}`).toBeGreaterThanOrEqual(
            luminance(t.body),
          );
          expect(luminance(paint(".rs-pc-bar")), `bars at ${time}`).toBeGreaterThanOrEqual(
            luminance(t.bar),
          );
        }
      },
    );

    it("FR-010: blue and purple bars turn as whitish as the side stripe; red bars stay red and only brighten", () => {
      for (const morph of ["ambilobe", "nosy-be", "ambanja"] as const) {
        const t = colorsOf(morph);
        // The resting bars are bluish (more blue than red)
        expect(channels(t.bar)[2], morph).toBeGreaterThan(channels(t.bar)[0]);
        expect(t.shine, morph).toBe(t.stripe);
      }
      for (const morph of ["sambava", "tamatave"] as const) {
        const t = colorsOf(morph);
        // Red dominates the bars at rest and when excited: red pigment does not whiten
        expect(channels(t.bar)[0], morph).toBeGreaterThan(channels(t.bar)[2] * 2);
        expect(channels(t.shine)[0], morph).toBeGreaterThan(channels(t.shine)[2] * 2);
        expect(channels(t.shine)[0], morph).toBeGreaterThan(channels(t.shine)[1] * 2);
        expect(t.shine, morph).not.toBe(t.stripe);
        // The excited bars stay distinct from the excited body
        expect(t.shine, morph).not.toBe(t.glow);
      }
    });

    it("FR-010: no other color is used in the color change (no darkening, no third color)", () => {
      const { css } = setup({ behavior: "excited-colour" });
      const colors = [...css.matchAll(/@keyframes [\w-]+\{[^@]*/g)]
        .flatMap((m) => [...m[0].matchAll(/(?:fill|stroke):([^;}]+)/g)])
        .map((m) => m[1]);
      expect(new Set(colors)).toEqual(
        new Set(["var(--rs-body)", "var(--rs-glow)", "var(--rs-bar)", "var(--rs-shine)"]),
      );
    });

    it("FR-011: the torso inflates (grows taller) and returns, in step with the colors", () => {
      const { frame, css } = setup({ behavior: "excited-colour" });
      expect(css).toContain(".rs-pc-b-excited-colour .rs-pc-torso{animation:rs-pc-puff ");
      const puff = /35%,70%\{transform:scale\((1\.\d+),(1\.\d+)\)\}/.exec(
        keyframes(css, "rs-pc-puff"),
      );
      expect(Number(puff?.[2])).toBeGreaterThan(Number(puff?.[1]));
      expect(Number(puff?.[2])).toBeGreaterThanOrEqual(1.1);
      // The bars are part of the torso and grow with it
      expect(frame.querySelector(".rs-pc-torso path.rs-pc-bar")).not.toBeNull();
    });

    it("FR-011: does not stick out the tongue, move the eye or rock the body", () => {
      const { css } = setup({ behavior: "excited-colour" });
      expect(css).not.toMatch(/\.rs-pc-b-excited-colour [^{]*\.rs-pc-(tongue|tip|pupil|rock)/);
    });
  });

  describe("Behavior: Sway and scan", () => {
    it("FR-012: the body rocks back and forth about the height of the branch (two round trips per cycle)", () => {
      const { css } = setup({ behavior: "sway-scan" });
      expect(css).toMatch(
        /\.rs-pc-b-sway-scan \.rs-pc-rock\{animation:rs-pc-rock calc\(2s \/ var\(--rs-speed\)\)/,
      );
      expect(keyframes(css, "rs-pc-rock")).toMatch(/skewX\([\d.]+deg\).*skewX\(-[\d.]+deg\)/);
    });

    it("FR-012: the pupil jumps between at least 3 directions, pausing at each", () => {
      const { css } = setup({ behavior: "sway-scan" });
      expect(css).toContain(".rs-pc-b-sway-scan .rs-pc-pupil{animation:rs-pc-scan ");
      const scan = keyframes(css, "rs-pc-scan");
      const held = [
        ...scan.matchAll(/([\d.]+)%,([\d.]+)%(?:,[\d.%,]+)?\{transform:rotate\((-?\d+)deg\)\}/g),
      ];
      expect(new Set(held.map((m) => m[3])).size).toBeGreaterThanOrEqual(4);
      // It starts and ends pointing forward
      expect(stops(css, "rs-pc-scan", "transform:rotate(0deg)")).toEqual([0, 12, 90, 100]);
    });

    it("FR-012: does not stick out the tongue, change colors or inflate the body", () => {
      const { css } = setup({ behavior: "sway-scan" });
      expect(css).not.toMatch(
        /\.rs-pc-b-sway-scan [^{]*\.rs-pc-(tongue|tip|body|limb|foot|bar|torso)[ ,{]/,
      );
    });
  });

  describe("Colors and morphs", () => {
    it("FR-014: the default (Ambilobe) is a red body with blue bars and a whitish side stripe", () => {
      const t = colorsOf("ambilobe");
      expect(t.body).toBe("#cf4630");
      expect(t.bar).toBe("#2f7ec6");
      expect(t.stripe).toBe("#eef0e4");
      expect(t.glow).toBe("#f5713f");
      // Red dominates the body and blue dominates the bars
      expect(channels(t.body)[0]).toBeGreaterThan(channels(t.body)[2] * 2);
      expect(channels(t.bar)[2]).toBeGreaterThan(channels(t.bar)[0] * 2);
    });

    it("FR-017: the morphs are the 5 locales, with Ambilobe first (no female, juvenile or mixed-locale option)", () => {
      expect(MORPH_IDS).toEqual(["ambilobe", "nosy-be", "ambanja", "sambava", "tamatave"]);
    });

    it("FR-017: every locale has its own body, bar and excited colors; the stripe, the pupil, the branch and the tongue are shared", () => {
      const all = MORPH_IDS.map((m) => colorsOf(m));
      for (const token of ["body", "bar", "glow"] as const) {
        expect(new Set(all.map((t) => t[token])).size, token).toBe(MORPH_IDS.length);
      }
      for (const token of ["stripe", "eye", "branch", "flesh"] as const) {
        expect(new Set(all.map((t) => t[token])).size, token).toBe(1);
      }
      // No part that forms the outline is close to white or to black
      for (const t of all) {
        for (const token of ["body", "glow"] as const) {
          expect(luminance(t[token]), token).toBeGreaterThan(0.08);
          expect(luminance(t[token]), token).toBeLessThan(0.7);
        }
      }
    });

    it("FR-017: morphs do not change the shape or the motion (no rules under a morph class)", () => {
      const { css } = setup({ morph: "nosy-be" });
      expect(css).not.toContain(".rs-pc-m-");
    });

    it("with the color prop, the excited color stays the locale's", () => {
      const props = { morph: "sambava", behavior: "excited-colour", color: "#123456" } as const;
      expect(painter(setup(props).frame, EXCITED)(...BODY)).toBe("#e6c530");
    });
  });

  it("FR-002, FR-004, FR-005, FR-013: nothing that must not be drawn is there (a tall casque, horns, splayed toes, a severed tail, a color that matches the background)", () => {
    const { frame, css } = setup();
    // Neither the head nor the torso reaches the upper quarter of the frame (a veiled chameleon's
    // casque would)
    for (const path of frame.querySelectorAll("path.rs-pc-body")) {
      expect(
        Math.min(...ys(path.getAttribute("d") ?? "")),
        path.getAttribute("class") ?? "",
      ).toBeGreaterThan(25);
    }
    // No element for horns or for toes drawn one by one
    expect(frame.querySelector("[class*=horn],[class*=toe],[class*=casque]")).toBeNull();
    // The background color (the cut-out color, Canvas) is not used for the body
    expect(css).not.toMatch(/Canvas|--rs-paper|currentColor/);
  });
});
