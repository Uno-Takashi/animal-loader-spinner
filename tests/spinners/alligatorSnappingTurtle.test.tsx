import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  ALLIGATOR_SNAPPING_TURTLE_INFO,
  AlligatorSnappingTurtleSpinner,
} from "../../src/spinners/AlligatorSnappingTurtle";
import type { AlligatorSnappingTurtleBehavior } from "../../src/spinners/AlligatorSnappingTurtle";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/029-alligator-snapping-turtle/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

function setup(props: Parameters<typeof AlligatorSnappingTurtleSpinner>[0] = {}) {
  render(<AlligatorSnappingTurtleSpinner {...props} />);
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

/** All coordinate pairs that follow an M or an L in a path. */
function points(d: string): [number, number][] {
  return [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}

/** The selectors of the rules (outside keyframes) whose body matches. */
function selectors(css: string, body: RegExp): string[] {
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  return [...rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter((m) => body.test(m[2] ?? ""))
    .flatMap((m) => (m[1] ?? "").split(","))
    .map((s) => s.trim());
}

/** Relative luminance of a `#rrggbb` color (0 = black, 1 = white). */
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = (/^#(..)(..)(..)$/.exec(hex)?.slice(1) ?? []).map((v) => {
    const c = Number.parseInt(v, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// The jaw joint: the head, the lower jaw and the inside of the mouth all turn about it.
const JOINT = { x: 31, y: 56 };
// The inside of the mouth at rest: a wedge between the lower jaw (drawn level, then dropped) and
// the skull, with its corner at the jaw joint.
const WEDGE: [number, number][] = [
  [32, 56],
  [12.5, 56],
  [17.3, 42.8],
];
/** Whether a point is inside the wedge of the open mouth (lower-jaw coordinates). */
function inMouth(x: number, y: number): boolean {
  const side = (a: [number, number], b: [number, number]) =>
    (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
  const [a, b, c] = WEDGE as [[number, number], [number, number], [number, number]];
  const signs = [side(a, b), side(b, c), side(c, a)];
  return signs.every((s) => s <= 0) || signs.every((s) => s >= 0);
}

const LIMBS = ["nf", "ff", "nh", "fh"] as const;

describe("Alligator snapping turtle", () => {
  it("the species id is alligator-snapping-turtle and the spec is 029", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("alligator-snapping-turtle");
    expect(ALLIGATOR_SNAPPING_TURTLE_INFO.id).toBe("alligator-snapping-turtle");
    expect(ALLIGATOR_SNAPPING_TURTLE_INFO.spec).toBe("029-alligator-snapping-turtle");
  });

  it("FR-017: follows the conventions shared by all species (cycles: Lure 2 seconds, Snap 4 seconds, Walk 3 seconds)", () => {
    expectSpinnerConventions(setup().css, "as", ALLIGATOR_SNAPPING_TURTLE_INFO);
    expect(ALLIGATOR_SNAPPING_TURTLE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([2, 4, 3]);
  });

  it('the default behavior is "Lure" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("lure");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-as-b-lure")).toBe(true);
    expect(svg?.classList.contains("rs-as-m-normal")).toBe(true);
  });

  it.each(ALLIGATOR_SNAPPING_TURTLE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: AlligatorSnappingTurtleBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-as-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "swim" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("lure");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Lure", () => {
    it("FR-008: the two free ends of the lure keep wriggling, half a period apart, and each tip trails its end", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-as-worm .rs-as-horn").length).toBe(2);
      expect(frame.querySelectorAll(".rs-as-worm .rs-as-horn .rs-as-tip").length).toBe(2);
      const wriggling = selectors(css, /animation:rs-as-wriggle calc\(1s \/ /);
      expect(wriggling).toContain(".rs-as-b-lure .rs-as-horn");
      expect(wriggling).toContain(".rs-as-b-lure .rs-as-tip");
      expect(selectors(css, /animation:rs-as-sway calc\(2s \/ /)).toContain(
        ".rs-as-b-lure .rs-as-worm",
      );

      // Each end bends between a low and a high angle; the two ends turn in opposite senses
      // (both rise toward the roof of the mouth)
      const wriggle = keyframes(css, "rs-as-wriggle");
      expect(stops(wriggle, "transform:rotate(var(--rs-as-lo))")).toEqual([0, 100]);
      expect(stops(wriggle, "transform:rotate(var(--rs-as-hi))")).toEqual([50]);
      const angle = (horn: string, name: string) =>
        Number.parseFloat(
          new RegExp(`\\.rs-as-${horn}\\{[^}]*--rs-as-${name}:(-?[\\d.]+)deg`).exec(css)?.[1] ??
            "NaN",
        );
      expect(angle("ha", "hi")).toBeGreaterThan(0);
      expect(angle("hp", "hi")).toBe(-angle("ha", "hi"));
      expect(angle("hp", "lo")).toBe(-angle("ha", "lo"));
      expect(Math.abs(angle("ha", "hi") - angle("ha", "lo"))).toBeGreaterThanOrEqual(30);

      // Front end: no delay. Back end: half a period (0.5 s) later. Each tip: a quarter of a
      // period (0.25 s) after its end
      expect(css).toContain(
        ".rs-as-worm .rs-as-horn.rs-as-hp{animation-delay:calc(-.5s / var(--rs-speed))}",
      );
      expect(css).toContain(
        ".rs-as-worm .rs-as-ha .rs-as-tip{animation-delay:calc(-.75s / var(--rs-speed))}",
      );
      expect(css).toContain(
        ".rs-as-worm .rs-as-hp .rs-as-tip{animation-delay:calc(-.25s / var(--rs-speed))}",
      );
    });

    it("FR-008: nothing but the lure moves (the head, the jaws, the limbs, the tail and the shell are still)", () => {
      const { css } = setup();
      const moving = selectors(css, /animation:|[;{]?transform:/).filter((s) =>
        s.includes(".rs-as-b-lure"),
      );
      expect(moving.sort()).toEqual([
        ".rs-as-b-lure .rs-as-horn",
        ".rs-as-b-lure .rs-as-tip",
        ".rs-as-b-lure .rs-as-worm",
      ]);
      // No rule without a behavior class moves anything either
      expect(selectors(css, /animation:/).filter((s) => !s.includes("-b-"))).toEqual([]);
    });

    it("FR-007: the lure is a body with two free ends, one toward the front and one toward the back, inside the open mouth", () => {
      const { frame } = setup();
      const jaw = frame.querySelector(".rs-as-jaw");
      const bait = jaw?.querySelector(".rs-as-bait");
      expect(bait).not.toBeNull();
      // Drawn on the lower jaw, after the inside of the mouth
      const gape = jaw?.querySelector(".rs-as-gape") as Element;
      expect(gape.compareDocumentPosition(bait as Element)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
      // The lure is nowhere else (it is not a tongue put out of the mouth)
      expect(frame.querySelectorAll(".rs-as-bait").length).toBe(1);
      expect(frame.querySelectorAll(".rs-as-lure,.rs-as-wisp").length).toBe(
        bait?.querySelectorAll(".rs-as-lure,.rs-as-wisp").length,
      );

      const body = bait?.querySelector("ellipse.rs-as-lure");
      const cx = Number(body?.getAttribute("cx"));
      expect(inMouth(cx, Number(body?.getAttribute("cy")))).toBe(true);
      const ends = [...(bait?.querySelectorAll(".rs-as-horn") ?? [])].map((horn) =>
        [...horn.querySelectorAll("path")].flatMap((p) => points(p.getAttribute("d") ?? "")),
      );
      expect(ends.length).toBe(2);
      for (const end of ends) {
        // Each end starts at the body, and every point of it is inside the mouth
        expect(end[0]?.[0]).toBe(cx);
        for (const [x, y] of end) expect(inMouth(x, y), `${x},${y}`).toBe(true);
      }
      // Not forked: the two ends leave the body in opposite directions (front and back)
      const tipX = ends.map((end) => end[end.length - 1]?.[0] ?? Number.NaN);
      expect(Math.min(...tipX)).toBeLessThan(cx - 4);
      expect(Math.max(...tipX)).toBeGreaterThan(cx + 4);
    });
  });

  describe("Behavior: Snap", () => {
    it("FR-009: agape with the lure wriggling, then the jaws shut, stay shut and open again; shutting is at least five times faster than opening", () => {
      const { css } = setup({ behavior: "snap" });
      expect(css).toContain(".rs-as-b-snap .rs-as-jaw{animation:rs-as-bite calc(4s / ");
      expect(css).toContain(".rs-as-b-snap .rs-as-head{animation:rs-as-nod calc(4s / ");
      expect(css).toContain(".rs-as-b-snap .rs-as-gape{animation:rs-as-shut calc(4s / ");
      expect(selectors(css, /animation:rs-as-wriggle /)).toContain(".rs-as-b-snap .rs-as-horn");

      const bite = keyframes(css, "rs-as-bite");
      const open = stops(bite, "transform:rotate(0deg)");
      const shut = stops(bite, "transform:rotate(41deg)");
      expect(open).toEqual([0, 46, 92, 100]);
      expect(shut).toEqual([50, 62]);
      const [, shutFrom = 0, openTo = 0] = open;
      const [shutTo = 0, openFrom = 0] = shut;
      expect((shutTo - shutFrom) * 5).toBeLessThanOrEqual(openTo - openFrom);
      // Shut for less than a quarter of the cycle; agape (waiting) for the longest part
      expect(openFrom - shutTo).toBeLessThan(25);
      expect(shutFrom + (100 - openTo)).toBeGreaterThan(openFrom - shutTo);

      // The skull comes down and the inside of the mouth closes at the same moments
      const nod = keyframes(css, "rs-as-nod");
      expect(stops(nod, "transform:rotate(0deg)")).toEqual(open);
      expect(stops(nod, "transform:rotate(-18deg)")).toEqual(shut);
      const gape = keyframes(css, "rs-as-shut");
      expect(stops(gape, "transform:scaleY(1)")).toEqual(open);
      expect(stops(gape, "transform:scaleY(.08)")).toEqual(shut);
    });

    it("FR-010: the lure is gone for as long as the jaws are shut", () => {
      const { css } = setup({ behavior: "snap" });
      expect(css).toContain(".rs-as-b-snap .rs-as-bait{animation:rs-as-hide calc(4s / ");
      const hide = keyframes(css, "rs-as-hide");
      const [goneFrom = 100, goneTo = 0] = stops(hide, "transform:scale(0)");
      const [shutFrom = 0, shutTo = 0] = stops(
        keyframes(css, "rs-as-bite"),
        "transform:rotate(41deg)",
      );
      expect(goneFrom).toBeLessThanOrEqual(shutFrom);
      expect(goneTo).toBeGreaterThanOrEqual(shutTo);
      // It is there while the jaws are agape
      const shown = stops(hide, "transform:scale(1)");
      expect(shown[0]).toBe(0);
      expect(shown[1]).toBeGreaterThanOrEqual(46);
    });

    it("the limbs, the body and the tail do not move (no walking motion is mixed in)", () => {
      const { css } = setup({ behavior: "snap" });
      expect(css).not.toMatch(/\.rs-as-b-snap [^{]*\.rs-as-(limb|body|tail)[,{]/);
    });
  });

  describe("Behavior: Walk", () => {
    it("FR-011, FR-019: the closed mouth and the forward head are a pose, not a motion", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).toContain(".rs-as-b-walk .rs-as-head{transform:rotate(-24deg)}");
      expect(css).toContain(".rs-as-b-walk .rs-as-jaw{transform:rotate(41deg)}");
      expect(css).toContain(".rs-as-b-walk .rs-as-gape{transform:scaleY(.08)}");
      // The lower jaw is shut by the same angle as in "snap"
      expect(stops(keyframes(css, "rs-as-bite"), "transform:rotate(41deg)").length).toBe(2);
    });

    it("FR-010, FR-011: the lure is hidden and does not wriggle, and the jaws do not open or snap", () => {
      const { css } = setup({ behavior: "walk" });
      expect(css).toContain(".rs-as-b-walk .rs-as-bait{transform:scale(0)}");
      const walking = selectors(css, /animation:/).filter((s) => s.includes(".rs-as-b-walk"));
      expect(walking.sort()).toEqual([
        ".rs-as-b-walk .rs-as-body",
        ".rs-as-b-walk .rs-as-limb",
        ".rs-as-b-walk .rs-as-tail",
      ]);
      expect(css).not.toMatch(
        /\.rs-as-b-walk [^{]*\{animation:rs-as-(wriggle|sway|bite|nod|shut|hide) /,
      );
    });

    it("FR-011: the limbs swing about their bases under the shell; the two diagonal limbs move together and the two pairs are half a cycle apart", () => {
      const { frame, css } = setup({ behavior: "walk" });
      expect(frame.querySelectorAll(".rs-as-limb").length).toBe(4);
      expect(css).toContain(".rs-as-b-walk .rs-as-limb{animation:rs-as-step calc(3s / ");
      // Near fore and far hind: no delay. Far fore and near hind: 1.5 s (half of 3 s) later
      expect(css).toContain(
        ".rs-as-b-walk .rs-as-ff,.rs-as-b-walk .rs-as-nh{animation-delay:calc(-1.5s / var(--rs-speed))}",
      );
      expect(css).not.toMatch(/\.rs-as-b-walk \.rs-as-(nf|fh)[,{]/);
      // Each limb pivots at its base, which the shell covers (the shell spans x 33.5–74, and its
      // lower edge is at y 65.5)
      for (const limb of LIMBS) {
        const [, x = "", y = ""] =
          new RegExp(`\\.rs-as-${limb}\\{transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(css) ?? [];
        expect(Number(x), limb).toBeGreaterThan(37);
        expect(Number(x), limb).toBeLessThan(70);
        expect(Number(y), limb).toBeGreaterThan(50);
        expect(Number(y), limb).toBeLessThan(65.5);
        const leg = points(
          frame.querySelector(`.rs-as-${limb} .rs-as-leg`)?.getAttribute("d") ?? "",
        );
        expect(leg[0]).toEqual([Number(x), Number(y)]);
      }
    });

    it("FR-011, FR-012: a limb goes back slowly (on the bottom) and comes forward quickly (lifted); it swings like a leg, not like an oar", () => {
      const step = keyframes(setup({ behavior: "walk" }).css, "rs-as-step");
      expect(stops(step, "transform:translateY(0) rotate(16deg)")).toEqual([0, 100]);
      expect(stops(step, "transform:translateY(0) rotate(-16deg)")).toEqual([65]);
      expect(stops(step, "transform:translateY(-1.5px) rotate(0deg)")).toEqual([82]);
      // Small swings only, and nothing is scaled or turned over
      const angles = [...step.matchAll(/rotate\((-?[\d.]+)deg\)/g)].map((m) =>
        Math.abs(Number(m[1])),
      );
      expect(Math.max(...angles)).toBeLessThanOrEqual(25);
      expect(step).not.toMatch(/scale|translateX|translate\(/);
    });
  });

  describe("Morphology", () => {
    it("FR-002: three rows of keels: five peaks in the upper outline, four knobs on the face of the shell, and four smaller peaks behind the outline", () => {
      const { frame } = setup();
      const shell = frame.querySelector(".rs-as-shell");
      const d = shell?.getAttribute("d") ?? "";
      // The upper outline: straight segments that go up to a peak and down to a valley in turn
      const outline = points(d.slice(0, d.indexOf("Q")));
      expect(outline.length).toBe(11);
      const peaks = outline.filter((_, i) => i % 2 === 1);
      const valleys = outline.filter((_, i) => i % 2 === 0);
      expect(peaks.length).toBe(5);
      outline.forEach(([, y], i) => {
        const neighbors = [outline[i - 1]?.[1], outline[i + 1]?.[1]].filter(
          (v): v is number => v !== undefined,
        );
        for (const other of neighbors) {
          if (i % 2 === 1) expect(y).toBeLessThan(other);
          else expect(y).toBeGreaterThan(other);
        }
      });

      // Far row: four triangles drawn before the shell (behind it). Each apex stands in a valley
      // of the outline, above the valley and below the tallest peak beside it
      const far = frame.querySelector(".rs-as-shade");
      expect(far?.compareDocumentPosition(shell as Element)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
      const farKeels = (far?.getAttribute("d") ?? "").split("Z").filter(Boolean).map(points);
      expect(farKeels.length).toBe(4);
      farKeels.forEach((keel, i) => {
        expect(keel.length).toBe(3);
        const apex = keel.reduce((top, p) => (p[1] < top[1] ? p : top));
        const valley = valleys[i + 1] ?? [Number.NaN, Number.NaN];
        expect(Math.abs(apex[0] - valley[0])).toBeLessThan(2);
        expect(apex[1]).toBeLessThan(valley[1] - 2);
        expect(apex[1]).toBeGreaterThan(Math.min(peaks[i]?.[1] ?? 0, peaks[i + 1]?.[1] ?? 0));
      });

      // Near row: four triangles drawn after the shell (on its face), inside its outline
      const near = frame.querySelector("path.rs-as-keel");
      expect(shell?.compareDocumentPosition(near as Element)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
      const nearKeels = (near?.getAttribute("d") ?? "").split("Z").filter(Boolean).map(points);
      expect(nearKeels.length).toBe(4);
      for (const keel of nearKeels) {
        expect(keel.length).toBe(3);
        for (const [x, y] of keel) {
          expect(x).toBeGreaterThan(38);
          expect(x).toBeLessThan(70);
          expect(y).toBeGreaterThan(46);
          expect(y).toBeLessThan(64);
        }
      }
      expect(frame.querySelectorAll(".rs-as-shell,.rs-as-shade,path.rs-as-keel").length).toBe(3);
    });

    it("FR-003: the head is at least half as long as the shell, the upper beak hooks downward, the tip of the lower jaw points upward, and there are no teeth", () => {
      const { frame } = setup();
      const head = frame.querySelector(".rs-as-head");
      const skull = head?.lastElementChild?.querySelector("path.rs-as-skin");
      const [, beakX = "", beakY = ""] =
        /^M31 56H[\d.]+Q[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)Q/.exec(skull?.getAttribute("d") ?? "") ??
        [];
      // The shell spans x 33.5–74 (40.5 long); the head runs from the jaw joint to the beak
      expect(JOINT.x - Number(beakX)).toBeGreaterThanOrEqual(40.5 / 2);
      // The tip of the upper beak is below the line of the jaws
      expect(Number(beakY)).toBeGreaterThan(JOINT.y + 3);
      const jaw = head?.querySelector(".rs-as-jaw path.rs-as-skin");
      const [, tipX = "", tipY = ""] =
        /^M31 56H[\d.]+L([\d.]+) ([\d.]+)Q/.exec(jaw?.getAttribute("d") ?? "") ?? [];
      // The tip of the lower jaw is above that line, and behind the hook of the upper beak
      expect(Number(tipY)).toBeLessThan(JOINT.y - 1);
      expect(Number(tipX)).toBeGreaterThan(Number(beakX));

      // The head holds nothing but the lower jaw (the inside of the mouth, the lure, the jaw) and
      // the skull (its shape and one eye)
      const classes = [...(head?.querySelectorAll("path,circle,ellipse") ?? [])].map((el) =>
        el.getAttribute("class"),
      );
      expect(classes).toEqual([
        "rs-as-mouth rs-as-gape",
        "rs-as-wisp",
        "rs-as-wisp rs-as-tip",
        "rs-as-wisp",
        "rs-as-wisp rs-as-tip",
        "rs-as-lure",
        "rs-as-skin",
        "rs-as-skin",
        "rs-as-dark",
      ]);
    });

    it("FR-004: one eye, on the side of the head", () => {
      const { frame } = setup();
      const eyes = frame.querySelectorAll("circle.rs-as-dark");
      expect(eyes.length).toBe(1);
      expect(eyes[0]?.closest(".rs-as-head")).not.toBeNull();
      expect(eyes[0]?.closest(".rs-as-jaw")).toBeNull();
    });

    it("FR-005: the tail is thick at the base, at least half as long as the shell, and carries a row of bumps on its upper side", () => {
      const tail = setup().frame.querySelector(".rs-as-tail")?.getAttribute("d") ?? "";
      const [, baseX, top, tipX, , bottom] =
        /^M([\d.]+) ([\d.]+)Q[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)Q[\d.]+ [\d.]+ [\d.]+ ([\d.]+)Z/
          .exec(tail)
          ?.map(Number) ?? [];
      expect((tipX ?? 0) - (baseX ?? 0)).toBeGreaterThanOrEqual(40.5 / 2);
      expect((bottom ?? 0) - (top ?? 0)).toBeGreaterThanOrEqual(8);
      // Bumps: half discs that get smaller toward the tip
      const bumps = [...tail.matchAll(/a([\d.]+) [\d.]+ 0 0 1 /g)].map((m) => Number(m[1]));
      expect(bumps.length).toBeGreaterThanOrEqual(3);
      expect([...bumps].sort((a, b) => b - a)).toEqual(bumps);
    });

    it("FR-006: each limb is a short, stout line that ends in claws (no flipper, no paddle)", () => {
      const { frame, css } = setup();
      expect(css).toMatch(/\.rs-as-leg\{fill:none;[^}]*stroke-width:6\.5;/);
      expect(css).toMatch(/\.rs-as-claw\{fill:none;[^}]*stroke-width:1\.3;/);
      for (const limb of LIMBS) {
        const group = frame.querySelector(`.rs-as-limb.rs-as-${limb}`);
        expect([...(group?.children ?? [])].map((c) => c.getAttribute("class"))).toEqual([
          "rs-as-leg",
          "rs-as-claw",
        ]);
        const [from = [0, 0], to = [0, 0]] = points(
          group?.querySelector(".rs-as-leg")?.getAttribute("d") ?? "",
        );
        // Shorter than it is thick
        expect(Math.hypot(to[0] - from[0], to[1] - from[1])).toBeLessThan(6.5);
        expect(
          group?.querySelector(".rs-as-claw")?.getAttribute("d")?.match(/M/g)?.length,
        ).toBeGreaterThanOrEqual(2);
      }
    });

    it("FR-013: nothing but the turtle is drawn (no prey, no water, no bottom, no algae)", () => {
      const { frame } = setup();
      const known = new Set([
        "rs-as-limb",
        "rs-as-nf",
        "rs-as-ff",
        "rs-as-nh",
        "rs-as-fh",
        "rs-as-leg",
        "rs-as-claw",
        "rs-as-body",
        "rs-as-tail",
        "rs-as-skin",
        "rs-as-head",
        "rs-as-jaw",
        "rs-as-gape",
        "rs-as-mouth",
        "rs-as-dark",
        "rs-as-bait",
        "rs-as-worm",
        "rs-as-horn",
        "rs-as-ha",
        "rs-as-hp",
        "rs-as-wisp",
        "rs-as-tip",
        "rs-as-lure",
        "rs-as-shade",
        "rs-as-shell",
        "rs-as-rim",
        "rs-as-keel",
      ]);
      for (const el of frame.querySelectorAll("svg g, svg path, svg circle, svg ellipse")) {
        for (const name of el.classList) expect(known.has(name), name).toBe(true);
      }
      expect(frame.querySelectorAll("svg rect, svg line, svg polygon, svg text").length).toBe(0);
    });

    it("FR-014: the shell is drawn on top of the neck, limbs and tail, is not see-through, and never stretches or shrinks", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-as-shell");
      expect(shell).not.toBeNull();
      for (const under of frame.querySelectorAll(".rs-as-head,.rs-as-limb,.rs-as-tail,circle")) {
        expect(under.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(css).not.toMatch(/opacity/);
      // No rule moves the shell or its keels on their own
      expect(css).not.toMatch(/\.rs-as-(shell|shade|keel|rim)\{[^}]*(animation|transform)/);
      expect(css).not.toMatch(/\.rs-as-b-[a-z]+ \.rs-as-(shell|shade|keel|rim)[,{]/);
      // Scaling exists only for the inside of the mouth and the lure
      const scaled = [...css.matchAll(/@keyframes ([\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("scale"))
        .map((m) => m[1]);
      expect(scaled).toEqual(["rs-as-shut", "rs-as-hide"]);
      expect(selectors(css, /scale|animation:rs-as-(shut|hide) /).sort()).toEqual([
        ".rs-as-b-snap .rs-as-bait",
        ".rs-as-b-snap .rs-as-gape",
        ".rs-as-b-walk .rs-as-bait",
        ".rs-as-b-walk .rs-as-gape",
      ]);
      expect(shell?.closest(".rs-as-head")).toBeNull();
    });

    it("FR-019: the artwork without animation has the jaws agape and the lure standing in the mouth (the pose it stops in under reduced motion)", () => {
      const { frame, css } = setup();
      // Rules without a behavior class have no transform (only transform-origin) and no animation
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-as-") && !line.startsWith(".rs-as-b-"));
      expect(base.length).toBeGreaterThan(0);
      for (const rule of base) {
        expect(rule).not.toMatch(/[;{]transform:/);
        expect(rule).not.toMatch(/animation:/);
      }
      // The lower jaw is drawn dropped and the skull raised: 44 degrees apart
      const turn = (el: Element | null | undefined) =>
        Number(/^rotate\((-?[\d.]+) 31 56\)$/.exec(el?.getAttribute("transform") ?? "")?.[1]);
      const jaw = turn(frame.querySelector(".rs-as-jaw")?.firstElementChild);
      const skull = turn(frame.querySelector(".rs-as-head")?.lastElementChild);
      expect(jaw).toBeLessThan(0);
      expect(skull).toBeGreaterThan(0);
      expect(skull - jaw).toBe(44);
      // Shut (41 degrees), a thin line of the mouth is left between the jaws
      expect(skull - jaw - 41).toBeGreaterThan(0);
      expect(skull - jaw - 41).toBeLessThanOrEqual(4);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-015: a dark brown shell with lighter keels on its face, yellowish-brown skin, a gray mouth, a dark eye and a pink lure", () => {
      const { frame } = setup();
      const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
      expect(token("shell")).toBe("#6f5a45");
      expect(token("shade")).toBe("#57452f");
      expect(token("keel")).toBe("#b39c74");
      expect(token("skin")).toBe("#9b8560");
      expect(token("mouth")).toBe("#6c6663");
      expect(token("dark")).toBe("#3d302c");
      expect(token("lure")).toBe("#ea6f8b");
      expect(luminance(token("keel"))).toBeGreaterThan(luminance(token("shell")));
      expect(luminance(token("skin"))).toBeGreaterThan(luminance(token("shell")));
      expect(luminance(token("shade"))).toBeLessThan(luminance(token("shell")));
      expect(luminance(token("dark"))).toBeLessThan(luminance(token("shade")));
      // Pink: red is the largest channel, and blue is above green
      const [r = 0, g = 0, b = 0] = (/^#(..)(..)(..)$/.exec(token("lure"))?.slice(1) ?? []).map(
        (v) => Number.parseInt(v, 16),
      );
      expect(r).toBeGreaterThan(b);
      expect(b).toBeGreaterThan(g);
      // The eye is the dark token, the darkest of all; the tail is skin
      expect(frame.querySelector("circle.rs-as-dark")).not.toBeNull();
      expect(frame.querySelector(".rs-as-tail")?.classList.contains("rs-as-skin")).toBe(true);
    });

    it("FR-020: the inside of the mouth is a mid gray of its own, not the black of the eye and not pink", () => {
      const { frame, css } = setup();
      const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
      // The wedge has its own token; the eye is the only thing drawn in the dark token
      const gape = frame.querySelector(".rs-as-gape");
      expect(gape?.classList.contains("rs-as-mouth")).toBe(true);
      expect(gape?.classList.contains("rs-as-dark")).toBe(false);
      expect(frame.querySelectorAll(".rs-as-mouth").length).toBe(1);
      expect(frame.querySelectorAll(".rs-as-dark").length).toBe(1);
      expect(css).toContain(".rs-as-mouth{fill:var(--rs-mouth)}");
      expect(token("mouth")).not.toBe(token("dark"));
      // Darker than the skin and than the lure, so it reads as the inside and the lure stands out
      expect(luminance(token("mouth"))).toBeLessThan(luminance(token("skin")));
      expect(luminance(token("mouth"))).toBeLessThan(luminance(token("lure")));
      // Not black: no darker than the shell, and well clear of the eye and of a dark page
      expect(luminance(token("mouth"))).toBeGreaterThanOrEqual(luminance(token("shell")));
      expect(luminance(token("mouth"))).toBeGreaterThan(3 * luminance(token("dark")));
      const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      expect(contrast(luminance(token("mouth")), luminance("#0d1117"))).toBeGreaterThanOrEqual(3);
      expect(contrast(luminance(token("mouth")), luminance("#ffffff"))).toBeGreaterThanOrEqual(3);
      // Gray: the three channels are within 16 of each other (the skin's are 59 apart)
      const [r = 0, g = 0, b = 0] = (/^#(..)(..)(..)$/.exec(token("mouth"))?.slice(1) ?? []).map(
        (v) => Number.parseInt(v, 16),
      );
      expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThanOrEqual(16);
    });

    it("FR-016: in mono, the shell, the far keels, the skin and the lure are ink, and the near keels, the mouth and the eye are paper", () => {
      const { frame, css } = setup({ variant: "mono" });
      const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
      expect(token("shell")).toBe("var(--rs-ink)");
      expect(token("shade")).toBe("var(--rs-ink)");
      expect(token("skin")).toBe("var(--rs-ink)");
      expect(token("lure")).toBe("var(--rs-ink)");
      expect(token("keel")).toBe("var(--rs-paper)");
      expect(token("mouth")).toBe("var(--rs-paper)");
      expect(token("dark")).toBe("var(--rs-paper)");
      // The rim that separates the shell from the neck and the limbs is drawn with the keel token
      expect(css).toMatch(/\.rs-as-rim\{[^}]*stroke:var\(--rs-keel\)/);
    });

    it("FR-018: there is only one morph, the wild type", () => {
      expect(ALLIGATOR_SNAPPING_TURTLE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toMatch(/\.rs-as-m-/);
    });

    it("the color prop replaces the shell color, and the secondaryColor prop replaces the skin color", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#654321");
    });
  });
});
