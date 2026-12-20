import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  JAPANESE_POND_TURTLE_INFO,
  JapanesePondTurtleSpinner,
} from "../../src/spinners/JapanesePondTurtle";
import type { JapanesePondTurtleBehavior } from "../../src/spinners/JapanesePondTurtle";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/019-japanese-pond-turtle/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof JapanesePondTurtleSpinner>[0] = {}) {
  render(<JapanesePondTurtleSpinner {...props} />);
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

/** How far behind the first limb a limb starts (seconds). 0 without a (negative) delay. */
function lag(css: string, behavior: string, limb: string, cycle: number): number {
  const delay = new RegExp(
    `\\.rs-jp-b-${behavior} \\.rs-jp-${limb},[^{]*\\{animation-delay:calc\\(-([\\d.]+)s`,
  ).exec(css)?.[1];
  return delay === undefined ? 0 : Math.round((cycle - Number(delay)) * 100) / 100;
}

/** The value of a custom property (a number with a unit) in the base rule of a limb. */
function limbVar(css: string, limb: string, name: string): number {
  const rule = new RegExp(`\\.rs-jp-${limb}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Number.parseFloat(new RegExp(`--rs-jp-${name}:(-?[\\d.]+)`).exec(rule)?.[1] ?? "NaN");
}

/** All coordinate pairs in a path made only of M and L commands. */
function points(d: string): [number, number][] {
  return [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}

// The oval of the shell (the arc in the shell path): center (50, 52), radii 24 × 29.
const SHELL = { cx: 50, cy: 52, rx: 24, ry: 29 };
/** Greater than 1 outside the oval of the shell, less than 1 inside it. */
function outside(x: number, y: number): number {
  return ((x - SHELL.cx) / SHELL.rx) ** 2 + ((y - SHELL.cy) / SHELL.ry) ** 2;
}

const LIMBS = ["fl", "fr", "hl", "hr"] as const;

describe("Japanese pond turtle", () => {
  it("the species id is japanese-pond-turtle and the spec is 019", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("japanese-pond-turtle");
    expect(JAPANESE_POND_TURTLE_INFO.id).toBe("japanese-pond-turtle");
    expect(JAPANESE_POND_TURTLE_INFO.spec).toBe("019-japanese-pond-turtle");
  });

  it("FR-016: follows the conventions shared by all species (cycles: Bask 6 seconds, Swim 2 seconds)", () => {
    expectSpinnerConventions(setup().css, "jp", JAPANESE_POND_TURTLE_INFO);
    expect(JAPANESE_POND_TURTLE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([6, 2]);
  });

  it('the default behavior is "Bask" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("bask");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-jp-b-bask")).toBe(true);
    expect(svg?.classList.contains("rs-jp-m-normal")).toBe(true);
  });

  it.each(JAPANESE_POND_TURTLE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: JapanesePondTurtleBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-jp-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "retreat" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("bask");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Bask", () => {
    it("FR-008: the neck stretches out first, then the limbs one at a time, then the webbing spreads, and the pose is held", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-jp-neck").length).toBe(1);
      expect(frame.querySelectorAll(".rs-jp-limb").length).toBe(4);
      expect(frame.querySelectorAll(".rs-jp-limb .rs-jp-web").length).toBe(4);
      expect(css).toContain(".rs-jp-b-bask .rs-jp-neck{animation:rs-jp-crane calc(6s / ");
      expect(css).toContain(".rs-jp-b-bask .rs-jp-limb{animation:rs-jp-reach calc(6s / ");
      expect(css).toContain(".rs-jp-b-bask .rs-jp-web{animation:rs-jp-fan calc(6s / ");

      const crane = keyframes(css, "rs-jp-crane");
      const reach = keyframes(css, "rs-jp-reach");
      const fan = keyframes(css, "rs-jp-fan");
      // Neck: drawn back → fully out
      expect(stops(crane, "transform:translateY(9px)")).toEqual([0, 2, 96, 100]);
      expect(stops(crane, "transform:translateY(0)")).toEqual([16, 84]);
      // Limb: starts to come out (6 %) after the neck has started (2 %), and is out by 20 %
      expect(stops(reach, "transform:translate(var(--rs-jp-x),var(--rs-jp-y))")).toEqual([
        0, 6, 80, 100,
      ]);
      expect(stops(reach, "transform:translate(0,0)")).toEqual([20, 70]);
      // Webbing: folded until the limb is out (20 %), then spread and held, and folded again by
      // the time the limb starts to draw back (70 %)
      expect(stops(fan, "transform:scaleX(.5)")).toEqual([0, 20, 70, 100]);
      expect(stops(fan, "transform:scaleX(1)")).toEqual([30, 62]);

      // One at a time: right fore → right hind → left hind → left fore, 0.36 s apart. A foot
      // shares the delay of its limb
      expect(LIMBS.map((limb) => lag(css, "bask", limb, 6))).toEqual([1.08, 0, 0.72, 0.36]);
      for (const limb of ["hr", "hl", "fl"]) {
        expect(css).toMatch(
          new RegExp(
            `\\.rs-jp-b-bask \\.rs-jp-${limb},\\.rs-jp-b-bask \\.rs-jp-${limb} \\.rs-jp-web\\{`,
          ),
        );
      }
      // Held: the last limb (left fore, 18 % behind) has spread its webbing (30 + 18 = 48 %)
      // before the first limb starts to fold it (62 %)
      expect(30 + (1.08 / 6) * 100).toBeLessThan(62);
    });

    it("FR-009: the head and the feet are never hidden completely, and drawing back takes at least half as long as stretching out", () => {
      const { frame, css } = setup();
      // Head: drawn back by 9, the tip of the snout is still in front of the shell
      const snout = Number(
        /^M50 ([\d.]+)C/.exec(frame.querySelector(".rs-jp-head")?.getAttribute("d") ?? "")?.[1],
      );
      expect(snout + 9).toBeLessThan(SHELL.cy - SHELL.ry - 4);
      // Feet: the ankle (the far end of the limb line) stays outside the oval of the shell
      for (const limb of LIMBS) {
        const leg = frame.querySelector(`.rs-jp-${limb} .rs-jp-leg`)?.getAttribute("d") ?? "";
        const [, ankle = [Number.NaN, Number.NaN]] = points(leg);
        const x = ankle[0] + limbVar(css, limb, "x");
        const y = ankle[1] + limbVar(css, limb, "y");
        expect(outside(x, y), limb).toBeGreaterThan(1.2);
      }

      const crane = keyframes(css, "rs-jp-crane");
      const reach = keyframes(css, "rs-jp-reach");
      const [, neckOutFrom = 0, neckInTo = 0] = stops(crane, "transform:translateY(9px)");
      const [neckOutTo = 0, neckInFrom = 0] = stops(crane, "transform:translateY(0)");
      expect((neckInTo - neckInFrom) * 2).toBeGreaterThanOrEqual(neckOutTo - neckOutFrom);
      const [, limbOutFrom = 0, limbInTo = 0] = stops(
        reach,
        "transform:translate(var(--rs-jp-x),var(--rs-jp-y))",
      );
      const [limbOutTo = 0, limbInFrom = 0] = stops(reach, "transform:translate(0,0)");
      expect((limbInTo - limbInFrom) * 2).toBeGreaterThanOrEqual(limbOutTo - limbOutFrom);
    });

    it("the time with the neck and every limb drawn back is a tiny part of the cycle (10 % or less)", () => {
      const { css } = setup();
      const [, neckOutFrom = 0, neckInTo = 0] = stops(
        keyframes(css, "rs-jp-crane"),
        "transform:translateY(9px)",
      );
      const [, limbOutFrom = 0, limbInTo = 0] = stops(
        keyframes(css, "rs-jp-reach"),
        "transform:translate(var(--rs-jp-x),var(--rs-jp-y))",
      );
      // The last limb is in at limbInTo + 18 %; the first to move again is the neck or the first
      // limb, in the next cycle
      const allIn = Math.max(neckInTo, limbInTo + 18);
      const firstOut = 100 + Math.min(neckOutFrom, limbOutFrom);
      expect(firstOut - allIn).toBeGreaterThanOrEqual(0);
      expect(firstOut - allIn).toBeLessThanOrEqual(10);
    });

    it("FR-010: the neck stretches out and draws back straight (front-to-back translation only)", () => {
      const crane = keyframes(setup().css, "rs-jp-crane");
      expect(crane).not.toMatch(/translateX|translate\(|rotate|skew|scale/);
    });

    it("FR-013: no swimming motion (limbs swinging back and forth, the body and the tail swaying) is mixed in", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-jp-b-bask [^{]*\.rs-jp-(all|tail)\{/);
      expect(css).not.toMatch(/\.rs-jp-b-bask [^{]*\{animation:rs-jp-(row|feather|yaw|sway) /);
      expect(keyframes(css, "rs-jp-reach")).not.toMatch(/rotate/);
    });
  });

  describe("Behavior: Swim", () => {
    it("FR-011: the limbs swing about their bases; the two diagonal limbs move together and the two pairs are half a cycle apart", () => {
      const { css } = setup({ behavior: "swim" });
      expect(css).toContain(".rs-jp-b-swim .rs-jp-limb{animation:rs-jp-row calc(2s / ");
      const row = keyframes(css, "rs-jp-row");
      expect(stops(row, "transform:rotate(var(--rs-jp-f))")).toEqual([0, 100]);
      expect(stops(row, "transform:rotate(var(--rs-jp-r))")).toEqual([50]);
      const phase = Object.fromEntries(LIMBS.map((limb) => [limb, lag(css, "swim", limb, 2)]));
      // Left fore and right hind together; right fore and left hind together, 1 s (half of the
      // 2-second cycle) later. The left and right forelimbs never stroke at the same time
      expect(phase).toEqual({ fl: 0, hr: 0, fr: 1, hl: 1 });
      // Each limb pivots at its base, under the shell
      for (const limb of LIMBS) {
        const [, x = "", y = ""] =
          new RegExp(`\\.rs-jp-${limb}\\{transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(css) ?? [];
        expect(outside(Number(x), Number(y)), limb).toBeLessThan(1);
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

    it("FR-012: the webbing is spread on the backward stroke and folded on the forward return", () => {
      const { css } = setup({ behavior: "swim" });
      expect(css).toContain(".rs-jp-b-swim .rs-jp-web{animation:rs-jp-feather calc(2s / ");
      const feather = keyframes(css, "rs-jp-feather");
      // The backward stroke is 0–50 % of the limb's cycle, and the return is 50–100 %
      const spread = stops(feather, "transform:scaleX(1)");
      const folded = stops(feather, "transform:scaleX(.45)");
      expect(spread).toEqual([0, 42, 100]);
      expect(folded).toEqual([54, 90]);
      for (const at of folded) {
        expect(at).toBeGreaterThan(50);
        expect(at).toBeLessThan(100);
      }
      // A foot shares the delay of its limb, so the two stay in step
      for (const limb of ["fr", "hl"]) {
        expect(css).toMatch(
          new RegExp(
            `\\.rs-jp-b-swim \\.rs-jp-${limb},\\.rs-jp-b-swim \\.rs-jp-${limb} \\.rs-jp-web\\{`,
          ),
        );
      }
    });

    it("FR-013: the neck and the limbs are not drawn back", () => {
      const { css } = setup({ behavior: "swim" });
      expect(css).not.toMatch(/\.rs-jp-b-swim [^{]*\.rs-jp-neck\{/);
      expect(css).not.toMatch(/\.rs-jp-b-swim [^{]*\{animation:rs-jp-(crane|reach|fan) /);
      expect(keyframes(css, "rs-jp-row")).not.toMatch(/translate/);
    });
  });

  describe("Morphology", () => {
    it("FR-002: the rear edge of the shell has five teeth on each side and a notch right above the tail; the front and the sides are one smooth arc", () => {
      const d = setup().frame.querySelector(".rs-jp-shell")?.getAttribute("d") ?? "";
      // One arc (the front and the sides), then straight segments only (the rear edge)
      expect(d).toMatch(/^M73 60\.2A24 29 0 1 0 27 60\.2(L[\d.]+ [\d.]+)+Z$/);
      const rear = points(d.slice(d.indexOf("27 60.2") + 7));
      // Everything pointed is in the rear half
      for (const [, y] of rear) expect(y).toBeGreaterThan(SHELL.cy + 8);
      // Teeth: the vertices that stick out of the oval, alternating with vertices that do not
      const teeth = rear.filter(([x, y]) => outside(x, y) > 1.05);
      expect(teeth.filter(([x]) => x < 50).length).toBe(5);
      expect(teeth.filter(([x]) => x > 50).length).toBe(5);
      rear.forEach(([x, y], i) => {
        expect(outside(x, y) > 1.05, `vertex ${i}`).toBe(i % 2 === 0);
      });
      // Notch: the middle vertex is on the center line, right above the tail, between two teeth
      const middle = rear[(rear.length - 1) / 2] ?? [Number.NaN, Number.NaN];
      const before = rear[(rear.length - 1) / 2 - 1] ?? [Number.NaN, Number.NaN];
      const after = rear[(rear.length - 1) / 2 + 1] ?? [Number.NaN, Number.NaN];
      expect(middle[0]).toBe(50);
      expect(middle[1]).toBeLessThan(before[1]);
      expect(middle[1]).toBeLessThan(after[1]);
      // Left and right mirror each other
      rear.forEach(([x, y], i) => {
        const [mx = Number.NaN, my = Number.NaN] = rear[rear.length - 1 - i] ?? [];
        expect(x + mx).toBeCloseTo(100, 5);
        expect(y).toBe(my);
      });
    });

    it("FR-003: 5 vertebral scutes, 4 pairs of costal scutes and 25 scutes around the rim, with exactly one keel along the middle of the back", () => {
      const { frame, css } = setup();
      // Seams of the rim: a dashed line divides the circumference of an ellipse into 25 equal
      // parts
      const rim = frame.querySelector(".rs-jp-rim");
      const a = Number(rim?.getAttribute("ry"));
      const b = Number(rim?.getAttribute("rx"));
      const h = ((a - b) / (a + b)) ** 2;
      const perimeter = Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));
      const dash =
        /\.rs-jp-rim\{[^}]*stroke-dasharray:([\d.]+) ([\d.]+);stroke-dashoffset:([\d.]+)\}/
          .exec(css)
          ?.slice(1)
          .map(Number) ?? [0, 0, 0];
      const [tick = 0, gap = 0, offset = 0] = dash;
      const pitch = tick + gap;
      expect(perimeter / pitch).toBeCloseTo(25, 1);
      // The ellipse's stroke starts at the middle of the right side and goes down (tail) → left →
      // up (head). Position within the dash pattern (0 to tick is a seam)
      const at = (turn: number) => (perimeter * turn + offset) % pitch;
      // Right above the tail (a quarter turn) is the center of a seam (it leads to the notch)
      expect(at(0.25)).toBeCloseTo(tick / 2, 1);
      // Right above the head (three quarters of a turn) is the middle of a scute = the nuchal
      expect(at(0.75)).toBeCloseTo((tick + pitch) / 2, 1);

      // Vertebral column: 4 cross seams divide it into 5; 3 seams on each side divide the costals
      // into 4
      const seams = [...frame.querySelectorAll("path.rs-jp-seam")].map(
        (el) => el.getAttribute("d") ?? "",
      );
      expect(seams.length).toBe(1);
      const [seam = ""] = seams;
      expect(seam.match(/M43\.5 [\d.]+H56\.5/g)?.length).toBe(4);
      const costal = [...seam.matchAll(/M(40|60) [\d.]+(?:L|H)([\d.]+)/g)];
      expect(costal.filter((m) => Number(m[2]) < 40).length).toBe(3);
      expect(costal.filter((m) => Number(m[2]) > 60).length).toBe(3);

      // Keel: one element, on the center line only (a ridge broken at each of the 5 vertebrals)
      const keels = frame.querySelectorAll(".rs-jp-keel");
      expect(keels.length).toBe(1);
      const keel = keels[0]?.getAttribute("d") ?? "";
      expect(keel).toMatch(/^(M50 [\d.]+V[\d.]+)+$/);
      expect(keel.match(/M/g)?.length).toBe(5);
    });

    it("FR-004: each limb is a slender line ending in a webbed foot; the webbing reaches every toe tip, and the claws stick out only a little", () => {
      const { frame, css } = setup();
      // More slender than the tortoise's club-shaped limb (width 10.5 in 006)
      expect(css).toMatch(/\.rs-jp-leg\{fill:none;[^}]*stroke-width:6\.5;/);
      expect(css).toMatch(/\.rs-jp-claw\{fill:none;[^}]*stroke-width:1\.3;/);
      for (const limb of LIMBS) {
        const group = frame.querySelector(`.rs-jp-limb.rs-jp-${limb}`);
        expect(group, limb).not.toBeNull();
        // Inside a limb there are only the limb line and the foot; inside the foot, only the
        // webbing (a filled shape) and the claws
        const web = group?.querySelector(".rs-jp-web");
        expect([...(web?.children ?? [])].map((c) => c.getAttribute("class"))).toEqual([
          "rs-jp-skin",
          "rs-jp-claw",
        ]);
        const webbing = points(web?.querySelector(".rs-jp-skin")?.getAttribute("d") ?? "");
        // A fan: wider at the toes than at the ankle (not a club, not a pointed flipper)
        const xs = webbing.map(([x]) => x);
        expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(10);
        expect(Math.abs(webbing[0]?.[0] ?? 0) * 2).toBeLessThan(6);
        // Every claw starts at a vertex of the webbing (= the webbing reaches the toe tip) and is
        // short
        const claws = web?.querySelector(".rs-jp-claw")?.getAttribute("d") ?? "";
        const segments = [
          ...claws.matchAll(/M(-?[\d.]+) (-?[\d.]+)(?:L(-?[\d.]+) (-?[\d.]+)|V(-?[\d.]+))/g),
        ];
        expect(segments.length).toBeGreaterThan(0);
        for (const [, x1, y1, x2, y2, v] of segments) {
          expect(
            webbing.some(([x, y]) => x === Number(x1) && y === Number(y1)),
            `${limb}: a claw starts at a toe tip`,
          ).toBe(true);
          const length =
            v === undefined
              ? Math.hypot(Number(x2) - Number(x1), Number(y2) - Number(y1))
              : Math.abs(Number(v) - Number(y1));
          expect(length).toBeLessThan(2.5);
        }
      }
      const claws = (limb: string) =>
        (frame.querySelector(`.rs-jp-${limb} .rs-jp-claw`)?.getAttribute("d")?.match(/M/g) ?? [])
          .length;
      expect([claws("fl"), claws("fr")]).toEqual([5, 5]);
      // The number of claws could not be confirmed from the sources ("Sources" in the spec). Only
      // checks that left and right match and that there are no more than on a forelimb
      expect(claws("hl")).toBe(claws("hr"));
      expect(claws("hl")).toBeGreaterThan(0);
      expect(claws("hl")).toBeLessThanOrEqual(5);
    });

    it("FR-005: the tail is thin and long, and reaches well beyond the rear edge of the shell", () => {
      const tail = points(setup().frame.querySelector(".rs-jp-tail")?.getAttribute("d") ?? "");
      expect(tail.length).toBe(3);
      const [left = [0, 0], tip = [0, 0], right = [0, 0]] = tail;
      const width = right[0] - left[0];
      expect(tip[0]).toBe(50);
      expect(tip[1] - left[1]).toBeGreaterThanOrEqual(width * 3);
      // The rearmost teeth of the shell are at y 84
      expect(tip[1] - 84).toBeGreaterThanOrEqual(10);
    });

    it("FR-006: the head carries nothing but the two eyes (no red patch, no yellow-green stripes)", () => {
      const { frame } = setup();
      const neck = frame.querySelector(".rs-jp-neck");
      expect([...(neck?.children ?? [])].map((c) => c.getAttribute("class"))).toEqual([
        "rs-jp-head",
        "rs-jp-eye",
        "rs-jp-eye",
      ]);
      // Five tokens only, and none of them is red or green (red or green is not the largest
      // channel by a wide margin anywhere; the palette is browns)
      const tokens = ["shell", "seam", "head", "skin", "eye"];
      for (const token of tokens) {
        const value = frame.style.getPropertyValue(`--rs-${token}`);
        const [r = 0, g = 0, b = 0] = (/^#(..)(..)(..)$/.exec(value)?.slice(1) ?? []).map((v) =>
          Number.parseInt(v, 16),
        );
        expect(g, token).toBeLessThan(r);
        expect(b, token).toBeLessThan(g);
        expect(r - g, token).toBeLessThan(80);
      }
    });

    it("FR-007: the shell is drawn on top of the head, limbs and tail, is not see-through, and never stretches or shrinks", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-jp-shell");
      expect(shell).not.toBeNull();
      for (const under of frame.querySelectorAll(".rs-jp-neck,.rs-jp-limb,.rs-jp-tail")) {
        // In document order the shell comes later (= it is drawn on top)
        expect(under.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(css).not.toMatch(/opacity/);
      // No rule moves the shell on its own (fill, seams, rim, keel)
      expect(css).not.toMatch(/\.rs-jp-(shell|seam|rim|keel)\{[^}]*(animation|transform)/);
      // Scaling exists only in the two keyframes of the webbing, and they are applied only to the
      // feet
      const scaled = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("scale"))
        .map((m) => m[1]);
      expect(scaled).toEqual(["rs-jp-fan", "rs-jp-feather"]);
      const users = [...css.matchAll(/([^{}]+)\{animation:rs-jp-(?:fan|feather) /g)].map((m) =>
        (m[1] ?? "").trim(),
      );
      expect(users).toEqual([".rs-jp-b-bask .rs-jp-web", ".rs-jp-b-swim .rs-jp-web"]);
      expect(css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "")).not.toMatch(/scale/);
      // The feet are not part of the shell
      expect(shell?.closest(".rs-jp-web")).toBeNull();
    });

    it("FR-018: the artwork without animation has the neck and the limbs stretched out and the webbing spread (the pose it stops in under reduced motion)", () => {
      const { css } = setup();
      // Rules without a behavior class have no transform (only transform-origin)
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-jp-") && !line.startsWith(".rs-jp-b-"));
      expect(base.length).toBeGreaterThan(0);
      for (const rule of base) {
        expect(rule).not.toMatch(/[;{]transform:/);
        expect(rule).not.toMatch(/animation/);
      }
    });
  });

  describe("Colors and morphs", () => {
    it("FR-014: a yellowish-brown shell and head, and darker brown limbs and tail", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#c8922e");
      expect(frame.style.getPropertyValue("--rs-head")).toBe("#b39b5c");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#7b6646");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("#74501a");
      // The tail and the feet are painted with the skin token, the head with the head token
      expect(frame.querySelector(".rs-jp-tail")?.classList.contains("rs-jp-skin")).toBe(true);
      expect(frame.querySelectorAll(".rs-jp-web .rs-jp-skin").length).toBe(4);
    });

    it("FR-015: in mono, the shell, head, limbs and tail are ink, and the seams, keel and eyes are paper", () => {
      const { frame, css } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-head")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      // The keel is drawn with the seam token
      expect(css).toMatch(/\.rs-jp-keel\{[^}]*stroke:var\(--rs-seam\)/);
    });

    it("FR-017: there is only one morph, the wild type", () => {
      expect(JAPANESE_POND_TURTLE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toMatch(/\.rs-jp-m-/);
    });

    it("the color prop replaces the shell color, and the secondaryColor prop replaces the skin color", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#654321");
    });
  });
});
