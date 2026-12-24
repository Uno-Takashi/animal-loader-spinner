import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  LOGGERHEAD_SEA_TURTLE_INFO,
  LoggerheadSeaTurtleSpinner,
} from "../../src/spinners/LoggerheadSeaTurtle";
import type { LoggerheadSeaTurtleBehavior } from "../../src/spinners/LoggerheadSeaTurtle";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/021-loggerhead-sea-turtle/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof LoggerheadSeaTurtleSpinner>[0] = {}) {
  render(<LoggerheadSeaTurtleSpinner {...props} />);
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

/** The value of a custom property (degrees) in the base rule of a flipper. */
function flipperVar(css: string, flipper: string, name: string): number {
  const rule = new RegExp(`\\.rs-ls-${flipper}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Number.parseFloat(new RegExp(`--rs-ls-${name}:(-?[\\d.]+)deg`).exec(rule)?.[1] ?? "NaN");
}

/** The selectors of the rules that run the keyframes. */
function users(css: string, name: string): string[] {
  return [...css.matchAll(new RegExp(`([^{}]+)\\{animation:${name} `, "g"))].map((m) =>
    (m[1] ?? "").trim(),
  );
}

/**
 * Points along a path made of absolute M, L, H, V, C and Z commands (curves are sampled), with
 * the distance travelled so far.
 */
function trace(d: string): { x: number; y: number; s: number }[] {
  const out: { x: number; y: number; s: number }[] = [];
  let x = 0;
  let y = 0;
  let s = 0;
  let start = { x: 0, y: 0 };
  const to = (nx: number, ny: number) => {
    s += Math.hypot(nx - x, ny - y);
    x = nx;
    y = ny;
    out.push({ x, y, s });
  };
  for (const [, command = "", rest = ""] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "M") {
      x = n[0] ?? 0;
      y = n[1] ?? 0;
      start = { x, y };
      out.push({ x, y, s });
    } else if (command === "L") to(n[0] ?? 0, n[1] ?? 0);
    else if (command === "H") to(n[0] ?? 0, y);
    else if (command === "V") to(x, n[0] ?? 0);
    else if (command === "Z") to(start.x, start.y);
    else {
      for (let i = 0; i + 5 < n.length; i += 6) {
        const [x0, y0] = [x, y];
        const [x1 = 0, y1 = 0, x2 = 0, y2 = 0, x3 = 0, y3 = 0] = n.slice(i, i + 6);
        for (let k = 1; k <= 100; k++) {
          const t = k / 100;
          const u = 1 - t;
          to(
            u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3,
            u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3,
          );
        }
      }
    }
  }
  return out;
}

/** The bounding box of a path. */
function box(d: string) {
  const points = trace(d);
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const [left, right, top, bottom] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  return { left, right, top, bottom, width: right - left, height: bottom - top };
}

/** The width of a closed outline at height y. */
function widthAt(d: string, y: number): number {
  const xs = trace(d)
    .filter((p) => Math.abs(p.y - y) < 0.4)
    .map((p) => p.x);
  return Math.max(...xs) - Math.min(...xs);
}

const d = (frame: HTMLElement, selector: string) =>
  frame.querySelector(selector)?.getAttribute("d") ?? "";

const FLIPPERS = ["fl", "fr", "hl", "hr"] as const;

describe("Loggerhead sea turtle", () => {
  it("the species id is loggerhead-sea-turtle and the spec is 021", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("loggerhead-sea-turtle");
    expect(LOGGERHEAD_SEA_TURTLE_INFO.id).toBe("loggerhead-sea-turtle");
    expect(LOGGERHEAD_SEA_TURTLE_INFO.spec).toBe("021-loggerhead-sea-turtle");
  });

  it("FR-017: follows the conventions shared by all species (cycles: Swim 2 seconds, Surface to breathe 6 seconds, Crawl 4 seconds)", () => {
    expectSpinnerConventions(setup().css, "ls", LOGGERHEAD_SEA_TURTLE_INFO);
    expect(LOGGERHEAD_SEA_TURTLE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([2, 6, 4]);
  });

  it('the default behavior is "Swim" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("swim");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-ls-b-swim")).toBe(true);
    expect(svg?.classList.contains("rs-ls-m-normal")).toBe(true);
  });

  it.each(LOGGERHEAD_SEA_TURTLE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: LoggerheadSeaTurtleBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-ls-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "retract" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("swim");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Swim", () => {
    it("FR-009: the two fore flippers beat at the same time, as mirror images of each other", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-ls-fore").length).toBe(2);
      expect(users(css, "rs-ls-flap")).toEqual([".rs-ls-b-swim .rs-ls-fore"]);
      expect(css).toContain(".rs-ls-b-swim .rs-ls-fore{animation:rs-ls-flap calc(2s / ");
      // One rule drives both flippers and nothing under the swim class delays either of them
      expect(css).not.toMatch(/\.rs-ls-b-swim [^{]*\{animation-delay/);
      // Mirror images: the same angles with opposite signs; forward and backward are opposite
      expect(flipperVar(css, "fl", "f")).toBeGreaterThan(0);
      expect(flipperVar(css, "fl", "r")).toBeLessThan(0);
      expect(flipperVar(css, "fr", "f")).toBe(-flipperVar(css, "fl", "f"));
      expect(flipperVar(css, "fr", "r")).toBe(-flipperVar(css, "fl", "r"));
      // Each flipper pivots at its shoulder, mirrored about the center line
      const origin = (flipper: string) =>
        (
          new RegExp(`\\.rs-ls-${flipper}\\{transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(css) ??
          []
        )
          .slice(1)
          .map(Number);
      const [lx = 0, ly = 0] = origin("fl");
      const [rx = 0, ry = 0] = origin("fr");
      expect(lx + rx).toBe(100);
      expect(ly).toBe(ry);
    });

    it("FR-010: a flipper sweeps back and forward once per beat and looks shorter at both ends; the hind flippers only sway", () => {
      const { frame, css } = setup();
      const flap = keyframes(css, "rs-ls-flap");
      expect(stops(flap, "transform:rotate(var(--rs-ls-f))")).toEqual([0, 100]);
      expect(stops(flap, "transform:rotate(var(--rs-ls-r))")).toEqual([50]);
      // The blade (inside each fore flipper) is scaled along its length only
      expect(frame.querySelectorAll(".rs-ls-fore .rs-ls-blade").length).toBe(2);
      expect(users(css, "rs-ls-bank")).toEqual([".rs-ls-b-swim .rs-ls-blade"]);
      const bank = keyframes(css, "rs-ls-bank");
      expect(stops(bank, "transform:scaleX(1)")).toEqual([25, 75]);
      const short = [...bank.matchAll(/([\d.%,]+)\{transform:scaleX\((\.\d+)\)\}/g)];
      // Shorter at 0 %, 50 % and 100 % (the ends of the beat), never longer than at rest
      expect(
        short.flatMap((m) => (m[1] ?? "").split(",").map((v) => Number.parseFloat(v))),
      ).toEqual([0, 100, 50]);
      for (const m of short) {
        expect(Number(m[2])).toBeGreaterThanOrEqual(0.75);
        expect(Number(m[2])).toBeLessThan(1);
      }
      expect(bank).not.toMatch(/scaleY|scale\(/);
      // Hind flippers: a small sway about the hip (not a stroke)
      expect(users(css, "rs-ls-trail")).toEqual([".rs-ls-b-swim .rs-ls-hind"]);
      expect(Math.abs(flipperVar(css, "hl", "s"))).toBeLessThanOrEqual(12);
      expect(flipperVar(css, "hr", "s")).toBe(-flipperVar(css, "hl", "s"));
      expect(Math.abs(flipperVar(css, "hl", "s")) * 4).toBeLessThan(
        flipperVar(css, "fl", "f") - flipperVar(css, "fl", "r"),
      );
    });

    it("FR-014: no ripples, no lifted head and no steps are mixed in", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-ls-b-swim [^{]*\.rs-ls-(ripple|late|head)\{/);
      expect(css).not.toMatch(
        /\.rs-ls-b-swim [^{]*\{animation:rs-ls-(rise|scull|lift|ring|step|waddle) /,
      );
    });
  });

  describe("Behavior: Surface to breathe", () => {
    it("FR-011: rises with a stroke, lifts the head, holds the fore flippers still while the ripples spread, lowers the head and dives with a stroke", () => {
      const { css } = setup({ behavior: "breathe" });
      expect(css).toContain(".rs-ls-b-breathe .rs-ls-all{animation:rs-ls-rise calc(6s / ");
      expect(css).toContain(".rs-ls-b-breathe .rs-ls-fore{animation:rs-ls-scull calc(6s / ");
      expect(css).toContain(".rs-ls-b-breathe .rs-ls-head{animation:rs-ls-lift calc(6s / ");
      expect(css).toContain(".rs-ls-b-breathe .rs-ls-ripple{animation:rs-ls-ring calc(6s / ");

      const rise = keyframes(css, "rs-ls-rise");
      const scull = keyframes(css, "rs-ls-scull");
      const lift = keyframes(css, "rs-ls-lift");
      const ring = keyframes(css, "rs-ls-ring");
      // Below the surface at the seam of the cycle, at the surface in between
      expect(stops(rise, "transform:scale(.9)")).toEqual([0, 94, 100]);
      const [surfaced = 0, sinking = 0] = stops(rise, "transform:scale(1)");
      // Strokes: forward → back (rising), held at rest, forward → back (diving)
      expect(stops(scull, "transform:rotate(var(--rs-ls-f))")).toEqual([0, 80, 100]);
      const [strokeUp = 0, strokeDown = 0] = stops(scull, "transform:rotate(var(--rs-ls-r))");
      const [heldFrom = 0, heldTo = 0] = stops(scull, "transform:rotate(0)");
      // Head: at rest → lifted → at rest
      const [, liftFrom = 0, loweredAt = 0] = stops(lift, "transform:translateY(0) scale(1)");
      const [liftedFrom = 0, liftedTo = 0] = stops(lift, "transform:translateY(-1.5px) scale(1.1)");
      // Ripples: hidden, appear, fade out. The second one runs 0.96 s (16 %) later
      const [, ringFrom = 0] = stops(ring, "opacity:0;transform:scale(.5)");
      const [ringTo = 0] = stops(ring, "opacity:0;transform:scale(1)");
      const late = 16;
      expect(css).toContain(
        ".rs-ls-b-breathe .rs-ls-late{animation-delay:calc(-5.04s / var(--rs-speed))}",
      );
      expect(((6 - 5.04) / 6) * 100).toBeCloseTo(late, 5);

      // The order of the stages
      expect(strokeUp).toBeLessThanOrEqual(surfaced);
      expect(surfaced).toBeLessThanOrEqual(liftFrom);
      expect(liftFrom).toBeLessThan(liftedFrom);
      expect(liftedFrom).toBeLessThan(liftedTo);
      expect(liftedTo).toBeLessThan(loweredAt);
      expect(loweredAt).toBeLessThanOrEqual(80);
      expect(80).toBeLessThanOrEqual(sinking);
      expect(sinking).toBeLessThan(strokeDown);
      // The fore flippers are held still for the whole time the head is fully lifted
      expect(heldFrom).toBeLessThanOrEqual(liftedFrom);
      expect(heldTo).toBeGreaterThanOrEqual(liftedTo);
      // Both ripples are visible only between the start of the lift and the return of the head
      expect(ringFrom).toBeGreaterThanOrEqual(liftFrom);
      expect(ringTo + late).toBeLessThanOrEqual(loweredAt);
    });

    it("FR-012: the ripples are hidden unless this behavior shows them, they start out under the head, and there are no bubbles", () => {
      const { frame, css } = setup({ behavior: "breathe" });
      const ripples = [...frame.querySelectorAll(".rs-ls-ripple")];
      expect(ripples.length).toBe(2);
      expect(css).toMatch(/\.rs-ls-ripple\{[^}]*opacity:0[;}]/);
      expect(css).toMatch(/\.rs-ls-ripple\{fill:none;stroke:var\(--rs-water\)/);
      expect(users(css, "rs-ls-ring")).toEqual([".rs-ls-b-breathe .rs-ls-ripple"]);
      // The only circles are the two ripples and the two eyes
      expect(frame.querySelectorAll("circle").length).toBe(4);
      expect(frame.querySelectorAll("circle.rs-ls-eye").length).toBe(2);
      // Drawn first (under the animal) and outside the group that is scaled with the animal
      const all = frame.querySelector(".rs-ls-all");
      for (const ripple of ripples) {
        expect(ripple.closest(".rs-ls-all")).toBeNull();
        expect(ripple.compareDocumentPosition(all as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
        // At half size it is no wider than the head
        expect(Number(ripple.getAttribute("r")) * 0.5 * 2).toBeLessThanOrEqual(
          box(d(frame, ".rs-ls-head path")).width + 1,
        );
      }
      // No flashing: the opacity changes in steps of at least 4 % of the cycle
      expect(keyframes(css, "rs-ls-ring")).toMatch(
        /24%\{opacity:0;[^}]*\}28%\{opacity:1\}46%\{opacity:\.7\}56%,100%\{opacity:0;/,
      );
    });

    it("FR-006: the head only moves forward from its rest position, and the flippers are not scaled", () => {
      const { css } = setup({ behavior: "breathe" });
      const lift = keyframes(css, "rs-ls-lift");
      const moves = [...lift.matchAll(/translateY\((-?[\d.]+)(?:px)?\) scale\(([\d.]+)\)/g)];
      expect(moves.length).toBe(2);
      for (const [, y, scale] of moves) {
        expect(Number(y)).toBeLessThanOrEqual(0);
        expect(Number(scale)).toBeGreaterThanOrEqual(1);
      }
      expect(lift).not.toMatch(/translateX|translate\(|rotate/);
      expect(keyframes(css, "rs-ls-scull")).not.toMatch(/scale|translate/);
      expect(css).not.toMatch(/\.rs-ls-b-breathe [^{]*\.rs-ls-(blade|hind)\{/);
    });

    it("FR-014: no beat-shortening, no steps and no body swing are mixed in", () => {
      const { css } = setup({ behavior: "breathe" });
      expect(css).not.toMatch(
        /\.rs-ls-b-breathe [^{]*\{animation:rs-ls-(flap|bank|trail|surge|step|waddle) /,
      );
    });
  });

  describe("Behavior: Crawl up the beach", () => {
    it("FR-013: the fore flippers take turns, half a cycle apart, and each hind flipper moves with the opposite fore flipper", () => {
      const { css } = setup({ behavior: "crawl" });
      expect(css).toContain(
        ".rs-ls-b-crawl .rs-ls-fore,.rs-ls-b-crawl .rs-ls-hind{animation:rs-ls-step calc(4s / ",
      );
      // The right fore and the left hind flipper are 2 s (half of the 4-second cycle) behind; the
      // left fore and the right hind flipper have no delay
      const delayed = [...css.matchAll(/([^{}]+)\{animation-delay:calc\(-([\d.]+)s/g)].filter((m) =>
        (m[1] ?? "").includes(".rs-ls-b-crawl"),
      );
      expect(delayed.length).toBe(1);
      expect((delayed[0]?.[1] ?? "").trim()).toBe(
        ".rs-ls-b-crawl .rs-ls-fr,.rs-ls-b-crawl .rs-ls-hl",
      );
      expect(Number(delayed[0]?.[2])).toBe(2);

      const step = keyframes(css, "rs-ls-step");
      // Forward → back (the push) → a short rest → forward (the reach) → a short rest
      expect(stops(step, "transform:rotate(var(--rs-ls-cf))")).toEqual([0, 85, 100]);
      expect(stops(step, "transform:rotate(var(--rs-ls-cr))")).toEqual([35, 50]);
      // Rotation only: a flipper on the sand does not shorten
      expect(step).not.toMatch(/scale|translate/);
      expect(css).not.toMatch(/\.rs-ls-b-crawl [^{]*\.rs-ls-blade\{/);
      // Forward and back are opposite turns, mirrored between left and right
      for (const [left, right] of [
        ["fl", "fr"],
        ["hl", "hr"],
      ] as const) {
        expect(flipperVar(css, left, "cf")).toBeGreaterThan(0);
        expect(flipperVar(css, left, "cr")).toBeLessThan(0);
        expect(flipperVar(css, right, "cf")).toBe(-flipperVar(css, left, "cf"));
        expect(flipperVar(css, right, "cr")).toBe(-flipperVar(css, left, "cr"));
      }
    });

    it("the body swings from side to side in time with the steps, and the rests are short", () => {
      const { css } = setup({ behavior: "crawl" });
      expect(css).toContain(".rs-ls-b-crawl .rs-ls-all{animation:rs-ls-waddle calc(4s / ");
      const waddle = keyframes(css, "rs-ls-waddle");
      expect(stops(waddle, "transform:rotate(-3deg)")).toEqual([0, 85, 100]);
      expect(stops(waddle, "transform:rotate(3deg)")).toEqual([35, 50]);
      // Two rests of 15 % each: 30 % of the cycle at most
      expect(50 - 35 + (100 - 85)).toBeLessThanOrEqual(30);
    });

    it("FR-014: no beat, no ripples and no lifted head are mixed in", () => {
      const { css } = setup({ behavior: "crawl" });
      expect(css).not.toMatch(/\.rs-ls-b-crawl [^{]*\.rs-ls-(ripple|late|head)\{/);
      expect(css).not.toMatch(
        /\.rs-ls-b-crawl [^{]*\{animation:rs-ls-(flap|bank|trail|surge|rise|scull|lift|ring) /,
      );
    });
  });

  describe("Morphology", () => {
    it("FR-002: the head is large (at least 30 % as wide as the shell) and widest toward the back", () => {
      const { frame } = setup();
      const head = d(frame, ".rs-ls-head path");
      const shell = box(d(frame, ".rs-ls-shell"));
      expect(box(head).width / shell.width).toBeGreaterThanOrEqual(0.3);
      // The visible head runs from the snout to the front edge of the shell
      const snout = box(head).top;
      const middle = (snout + shell.top) / 2;
      const widest = trace(head).reduce((a, b) => (b.x > a.x ? b : a));
      expect(widest.y).toBeGreaterThan(middle);
      expect(widest.y).toBeLessThan(shell.top);
    });

    it("FR-003: the carapace is longer than wide, widest in its front half, and tapers to the rear", () => {
      const shell = d(setup().frame, ".rs-ls-shell");
      const { top, bottom, width, height, left } = box(shell);
      expect(height).toBeGreaterThan(width);
      const widest = trace(shell).reduce((a, b) => (b.x < a.x ? b : a));
      expect(widest.x).toBe(left);
      expect(widest.y).toBeLessThan((top + bottom) / 2);
      // Tapering: narrower and narrower toward the rear tip
      const at = (fraction: number) => widthAt(shell, top + height * fraction);
      expect(at(0.3)).toBeGreaterThan(at(0.6));
      expect(at(0.6)).toBeGreaterThan(at(0.8) * 1.2);
      expect(at(0.8)).toBeGreaterThan(at(0.95) * 1.5);
      // Left and right mirror each other
      expect(box(shell).left + box(shell).right).toBeCloseTo(100, 5);
    });

    it("FR-004: 5 vertebral scutes and 5 costal scutes on each side (not 4), with 25 scutes around the rim", () => {
      const { frame, css } = setup();
      const scutes = frame.querySelectorAll(".rs-ls-scutes");
      expect(scutes.length).toBe(1);
      const paths = (scutes[0]?.getAttribute("d") ?? "").split("M").filter(Boolean);
      // 4 cross seams divide the central column into 5 vertebrals
      const cross = paths.filter((p) => /^[\d.]+ [\d.]+H[\d.]+$/.test(p));
      expect(cross.length).toBe(4);
      // 4 seams on each side divide the costals into 5
      const costal = paths
        .map((p) => /^([\d.]+) [\d.]+L([\d.]+) [\d.]+$/.exec(p))
        .filter((m) => m !== null);
      expect(costal.filter((m) => Number(m[2]) < Number(m[1])).length).toBe(4);
      expect(costal.filter((m) => Number(m[2]) > Number(m[1])).length).toBe(4);
      // The two boundaries of the central column, and nothing else
      expect(paths.length).toBe(2 + 4 + 8);

      // Seams of the rim: a dashed line divides the path into 25 equal parts
      const rim = trace(d(frame, ".rs-ls-rim"));
      const perimeter = rim[rim.length - 1]?.s ?? 0;
      const [tick = 0, gap = 0, offset = 0] =
        /\.rs-ls-rim\{[^}]*stroke-dasharray:([\d.]+) ([\d.]+);stroke-dashoffset:([\d.]+)\}/
          .exec(css)
          ?.slice(1)
          .map(Number) ?? [];
      const pitch = tick + gap;
      expect(perimeter / pitch).toBeCloseTo(25, 1);
      // The path starts directly behind the head: there it is the middle of a scute (the nuchal).
      // Halfway round (the rear tip) is the center of a seam
      const at = (distance: number) => (distance + offset) % pitch;
      expect(at(0)).toBeCloseTo((tick + pitch) / 2, 1);
      expect(at(perimeter / 2)).toBeCloseTo(tick / 2, 1);
      // The ticks stay inside the shell (the outline of the shell is smooth)
      const width = Number(/\.rs-ls-rim\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]);
      expect(box(d(frame, ".rs-ls-rim")).left - width / 2).toBeGreaterThan(
        box(d(frame, ".rs-ls-shell")).left,
      );
    });

    it("FR-005: all four limbs are flippers (filled blades, no feet, toes, webbing or claws); the fore flippers are long and the hind flippers short", () => {
      const { frame, css } = setup();
      for (const flipper of FLIPPERS) {
        const group = frame.querySelector(`.rs-ls-${flipper}`);
        expect(group, flipper).not.toBeNull();
        // Inside a flipper there are only two filled outlines: the blade and its darker top
        const shapes = [...(group?.querySelectorAll("path,line,polyline,circle,ellipse") ?? [])];
        expect(shapes.map((s) => s.getAttribute("class"))).toEqual(["rs-ls-skin", "rs-ls-scale"]);
        expect(shapes[0]?.getAttribute("d")).toBe(shapes[1]?.getAttribute("d"));
        expect(shapes[0]?.getAttribute("d")).toMatch(/^M[^M]+Z$/);
      }
      // Nothing is drawn with a stroke except the seams of the shell and the ripples
      const stroked = [...css.matchAll(/\.rs-ls-([a-z]+)\{[^}]*stroke:/g)].map((m) => m[1]);
      expect(stroked).toEqual(["seam", "rim", "ripple"]);
      expect(css).not.toMatch(/claw|toe|web|foot|leg/);

      const fore = box(d(frame, ".rs-ls-fl path"));
      const hind = box(d(frame, ".rs-ls-hl path"));
      // A long wing-like blade: more than twice as long as it is wide, and much longer than a
      // hind flipper
      expect(fore.width).toBeGreaterThan(fore.height * 2);
      expect(fore.width).toBeGreaterThan(hind.width * 1.7);
      // Half the length of the shell or more
      expect(fore.width).toBeGreaterThan(box(d(frame, ".rs-ls-shell")).height / 2);
      // Left and right use the same outline
      expect(d(frame, ".rs-ls-fr path")).toBe(d(frame, ".rs-ls-fl path"));
      expect(d(frame, ".rs-ls-hr path")).toBe(d(frame, ".rs-ls-hl path"));
    });

    it("FR-006: nothing is ever drawn in under the shell (no translation toward the shell, no shrinking of the head)", () => {
      const { frame, css } = setup();
      // The head sticks out well in front of the shell
      const shellTop = box(d(frame, ".rs-ls-shell")).top;
      expect(shellTop - box(d(frame, ".rs-ls-head path")).top).toBeGreaterThanOrEqual(18);
      // The flippers only rotate about their bases (and the blade shortens a little while
      // swimming); the only translations are the forward lift of the head and the surge of the
      // whole body
      const translated = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("translate"))
        .map((m) => m[1]);
      expect(translated).toEqual(["rs-ls-surge", "rs-ls-lift"]);
      expect(users(css, "rs-ls-surge")).toEqual([".rs-ls-b-swim .rs-ls-all"]);
      expect(users(css, "rs-ls-lift")).toEqual([".rs-ls-b-breathe .rs-ls-head"]);
      for (const name of ["rs-ls-flap", "rs-ls-trail", "rs-ls-scull", "rs-ls-step"]) {
        expect(keyframes(css, name)).toMatch(
          /^(?:[\d.%,]+\{transform:rotate\((?:var\([\w-]+\)|0)\)\})+$/,
        );
      }
    });

    it("FR-007: the shell is drawn on top of the head, flippers and tail, is not see-through, and never changes shape on its own", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-ls-shell");
      expect(shell).not.toBeNull();
      for (const under of frame.querySelectorAll(
        ".rs-ls-head,.rs-ls-fore,.rs-ls-hind,.rs-ls-tail",
      )) {
        expect(under.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(frame.querySelectorAll(".rs-ls-tail").length).toBe(1);
      // No rule moves or fades the shell on its own (fill, seams, rim)
      expect(css).not.toMatch(
        /\.rs-ls-(shell|seam|rim|scutes)\{[^}]*(animation|transform|opacity)/,
      );
      // Scaling: the blades (along their length), the head (lifted), the ripples, and one
      // uniform scaling of the whole figure in "breathe"
      const scaled = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("scale"))
        .map((m) => m[1]);
      expect(scaled).toEqual(["rs-ls-bank", "rs-ls-rise", "rs-ls-lift", "rs-ls-ring"]);
      expect(users(css, "rs-ls-rise")).toEqual([".rs-ls-b-breathe .rs-ls-all"]);
      expect(keyframes(css, "rs-ls-rise")).toMatch(
        /^(?:[\d.%,]+\{transform:scale\((?:1|\.9)\)\})+$/,
      );
      // The shell is not inside a blade or the head
      expect(shell?.closest(".rs-ls-blade,.rs-ls-head")).toBeNull();
    });

    it("FR-008: the tail is short, reaching only a little beyond the rear tip of the shell", () => {
      const { frame } = setup();
      const tail = box(d(frame, ".rs-ls-tail"));
      const shell = box(d(frame, ".rs-ls-shell"));
      expect(tail.bottom).toBeGreaterThan(shell.bottom);
      expect(tail.bottom - shell.bottom).toBeLessThanOrEqual(shell.height * 0.12);
    });

    it("FR-019: the artwork without animation has the head out, the flippers spread and no ripples (the pose it stops in under reduced motion)", () => {
      const { css } = setup();
      // Rules without a behavior class have no transform (only transform-origin) and no motion
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-ls-") && !line.startsWith(".rs-ls-b-"));
      expect(base.length).toBeGreaterThan(0);
      for (const rule of base) {
        expect(rule).not.toMatch(/[;{]transform:/);
        expect(rule).not.toMatch(/animation/);
      }
      // Opacity 0 is set on the ripples only
      expect(base.filter((rule) => rule.includes("opacity"))).toEqual([
        expect.stringMatching(/^\.rs-ls-ripple\{/),
      ]);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-015: a reddish-brown shell with darker seams, and an orange-brown head and flippers with pale yellowish margins; no green", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#a34a2a");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("#5e2413");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#cc9448");
      expect(frame.style.getPropertyValue("--rs-scale")).toBe("#bf6f3a");
      expect(frame.style.getPropertyValue("--rs-water")).toBe("#4d9fd6");
      const rgb = (token: string) =>
        (/^#(..)(..)(..)$/.exec(frame.style.getPropertyValue(`--rs-${token}`))?.slice(1) ?? []).map(
          (v) => Number.parseInt(v, 16),
        );
      // The animal: red is the strongest channel and blue the weakest everywhere
      for (const token of ["shell", "seam", "skin", "scale", "eye"]) {
        const [r = 0, g = 0, b = 0] = rgb(token);
        expect(r, token).toBeGreaterThan(g);
        expect(g, token).toBeGreaterThan(b);
      }
      // The shell is the reddest part: red is more than twice its green
      const [r = 0, g = 0] = rgb("shell");
      expect(r).toBeGreaterThan(g * 2);
      // The margins (skin) are paler than the tops (scale), and the seams darker than the shell
      const light = (token: string) => rgb(token).reduce((a, b) => a + b, 0);
      expect(light("skin")).toBeGreaterThan(light("scale"));
      expect(light("seam")).toBeLessThan(light("shell"));
      // The tail and the margins of the head and the flippers use the skin token
      expect(frame.querySelector(".rs-ls-tail")?.classList.contains("rs-ls-skin")).toBe(true);
      expect(frame.querySelectorAll(".rs-ls-head .rs-ls-scale").length).toBe(1);
    });

    it("FR-016: in mono, the shell, head, flippers and tail are ink, the seams and eyes are paper, and the ripples are ink", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-scale")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-water")).toBe("var(--rs-ink)");
    });

    it("FR-018: there is only one morph, the wild type", () => {
      expect(LOGGERHEAD_SEA_TURTLE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toMatch(/\.rs-ls-m-/);
    });

    it("the color prop replaces the shell color, and the secondaryColor prop replaces the skin color", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#654321");
    });
  });
});
