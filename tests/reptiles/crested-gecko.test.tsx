import { describe, expect, it } from "vitest";
import { CRESTED_GECKO_INFO, CrestedGeckoSpinner } from "../../src/reptiles/crested-gecko";
import type { CrestedGeckoMorph } from "../../src/reptiles/crested-gecko";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, spinnerSetup } from "../helpers";

// The requirements in specs/008-crested-gecko/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

const setup = spinnerSetup(CrestedGeckoSpinner);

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

/** The x of a point given in the lying coordinates of the artwork, on the screen (at rest). */
const upright = (y: number) => y - 5;

/** The keyframes as [percentage, translateX, scaleX or undefined], in the order of time. */
function track(body: string): { at: number; x: number; width?: number }[] {
  return [...body.matchAll(/([\d.%,]+)\{transform:translate(?:X)?\((-?[\d.]+)px[^}]*\}/g)]
    .flatMap(([rule, at = "", x]) => {
      const width = /scale\((-?[\d.]+),/.exec(rule)?.[1];
      return at.split(",").map((stop) => ({
        at: Number.parseFloat(stop),
        x: Number(x),
        ...(width && { width: Number(width) }),
      }));
    })
    .sort((a, b) => a.at - b.at);
}

describe("Crested gecko", () => {
  // FR-020: a morph changes neither the artwork nor the motion
  describeSpinnerContract(CrestedGeckoSpinner, CRESTED_GECKO_INFO, {
    spec: "008-crested-gecko",
    scientificName: "Correlophus ciliatus",
    behaviors: { "eye-lick": 4, leap: 4 },
    morphs: ["normal", "tiger", "flame", "harlequin", "pinstripe", "dalmatian"],
    primary: "body",
    secondary: "spot",
  });

  describe("Morphology", () => {
    it("FR-001: clings upright to a trunk: the head up, the belly and the feet toward the trunk", () => {
      const { frame } = setup();
      // The artwork lies head to the right; this one turn stands it up, so (x, y) goes to (y - 5, 100 - x)
      expect(frame.querySelector(".rs-cg-geck > g")?.getAttribute("transform")).toBe(
        "rotate(-90 47.5 52.5)",
      );
      const trunk = frame.querySelector(".rs-cg-tr-a");
      const [x, width, height] = ["x", "width", "height"].map((name) =>
        Number(trunk?.getAttribute(name)),
      );
      expect(height).toBeGreaterThan((width ?? 0) * 10);
      // Both feet are on the trunk or at its near edge
      for (const toe of frame.querySelectorAll(".rs-cg-toe")) {
        const foot = upright(Number(/^M[\d.]+ ([\d.]+)/.exec(toe.getAttribute("d") ?? "")?.[1]));
        expect(Math.abs(foot - (x ?? 0))).toBeLessThan(2);
      }
    });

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
      // In the rest pose the tip ends beyond the far edge of the trunk (hooked around it)
      const trunk = frame.querySelector(".rs-cg-tr-a");
      const far = Number(trunk?.getAttribute("x")) + Number(trunk?.getAttribute("width"));
      const [, , bend, end] = (
        frame
          .querySelector(".rs-cg-t3 .rs-cg-tail")
          ?.getAttribute("d")
          ?.match(/[\d.]+ [\d.]+/g) ?? []
      ).map((point) => point.split(" ").map(Number));
      expect(upright(end?.[1] ?? 0)).toBeGreaterThan(far);
      // It bends back there: the end is higher up the trunk than the tip's base, and nearer than the bend
      expect(end?.[0]).toBeGreaterThan(bend?.[0] ?? Infinity);
      expect(end?.[1]).toBeLessThan(bend?.[1] ?? 0);
    });

    it("FR-011: draws no prey, no fruit and no gliding membrane", () => {
      const { frame } = setup();
      expect(frame.querySelector("[class*='prey'],[class*='fruit'],[class*='web']")).toBeNull();
      // Everything apart from the two trunks belongs to the body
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

    it("FR-007: does not leap (the body, the limbs, the tail and the trunks have no motion), and one trunk is in sight", () => {
      const { frame, css } = setup();
      const still = frame.querySelectorAll(".rs-cg-geck,.rs-cg-leg,.rs-cg-t,.rs-cg-trunk");
      expect(still.length).toBe(8);
      for (const element of still) {
        expect(appliedMotion(element, css), element.getAttribute("class") ?? "").toBeUndefined();
      }
      const second = frame.querySelector(".rs-cg-tr-b");
      const shift = Number(/\.rs-cg-tr-b\{transform:translateX\((-?\d+)px\)\}/.exec(css)?.[1]);
      const right = Number(second?.getAttribute("x")) + Number(second?.getAttribute("width"));
      expect(right + shift).toBeLessThanOrEqual(0);
    });
  });

  describe("Behavior: Leap", () => {
    it("FR-008: lets go with the tail, leaps to the next trunk and back, and hooks the tail again", () => {
      const { css } = setup({ behavior: "leap" });
      expect(css).toContain(".rs-cg-b-leap .rs-cg-geck{animation:rs-cg-jump calc(4s ");
      // Twice as fast as the body, so that they happen once per leap
      expect(css).toContain(".rs-cg-b-leap .rs-cg-leg{animation:rs-cg-kick calc(2s ");
      expect(css).toContain(".rs-cg-b-leap .rs-cg-t{animation:rs-cg-free calc(2s ");
      const jump = keyframes(css, "rs-cg-jump");
      // At rest on the one trunk, then, mirrored, on the other
      const right = stops(jump, "transform:translate(0px,0px) rotate(0deg) scale(1,1)");
      const left = stops(jump, "transform:translate(0px,0px) rotate(0deg) scale(-1,1)");
      expect(right).toEqual([0, 13, 89, 100]);
      expect(left).toEqual([39, 63]);
      const lengths = [right.slice(0, 2), left, right.slice(2)].map(([a = 0, b = 0]) => b - a);
      expect(lengths.reduce((sum, length) => sum + length, 0)).toBeGreaterThan(100 / 3);
      // In percent of one leap (half of the cycle): the tail is free before the feet leave the trunk (the
      // crouch), and hooks again after the landing
      const free = keyframes(css, "rs-cg-free");
      expect(stops(free, "transform:rotate(0deg)")).toEqual([0, 20, 82, 100]);
      const off = stops(free, "transform:rotate(var(--rs-cg-a))");
      expect(off).toEqual([34, 64]);
      const crouch = track(jump).find(({ at }) => at > (right[1] ?? 0));
      expect((off[0] ?? 100) / 2).toBeLessThanOrEqual(crouch?.at ?? 0);
      // The limbs are stretched out in the air and back under the body on landing
      const kick = keyframes(css, "rs-cg-kick");
      expect(stops(kick, "transform:rotate(0deg)")).toEqual([0, 36, 72, 100]);
      expect(stops(kick, "transform:rotate(var(--rs-cg-a))")).toEqual([46, 62]);
    });

    it("FR-008: the tail swings clear of the trunk when it lets go", () => {
      const { frame, css } = setup({ behavior: "leap" });
      // Turns every point of the three nested segments by their own angles, the innermost first
      const joints = ["t1", "t2", "t3"].map((name) => {
        const rule = new RegExp(
          `\\.rs-cg-${name}\\{transform-origin:([\\d.]+)px ([\\d.]+)px;--rs-cg-a:(-?\\d+)deg\\}`,
        ).exec(css);
        const [x = NaN, y = NaN, degrees = NaN] = (rule ?? []).slice(1).map(Number);
        return { x, y, angle: (degrees * Math.PI) / 180 };
      });
      const near = Number(frame.querySelector(".rs-cg-tr-a")?.getAttribute("x"));
      [...frame.querySelectorAll(".rs-cg-tail")].forEach((segment, i) => {
        const half = Number(segment.getAttribute("stroke-width")) / 2;
        for (const point of segment.getAttribute("d")?.match(/[\d.]+ [\d.]+/g) ?? []) {
          let [x = NaN, y = NaN] = point.split(" ").map(Number);
          for (const joint of joints.slice(0, i + 1).reverse()) {
            const [dx, dy] = [x - joint.x, y - joint.y];
            x = joint.x + dx * Math.cos(joint.angle) - dy * Math.sin(joint.angle);
            y = joint.y + dx * Math.sin(joint.angle) + dy * Math.cos(joint.angle);
          }
          expect(upright(y) + half, `${point} of segment ${i + 1}`).toBeLessThanOrEqual(near + 1);
        }
      });
    });

    it("FR-008: the forelimb stretches forward and the hind limb backward", () => {
      const { frame, css } = setup({ behavior: "leap" });
      expect(frame.querySelectorAll(".rs-cg-leg").length).toBe(2);
      // The head is to the right: a negative angle swings a foot forward, a positive one back
      expect(Number(/\.rs-cg-fl\{[^}]*--rs-cg-a:(-?\d+)deg/.exec(css)?.[1])).toBeLessThan(0);
      expect(Number(/\.rs-cg-hl\{[^}]*--rs-cg-a:(-?\d+)deg/.exec(css)?.[1])).toBeGreaterThan(0);
    });

    it("FR-009: the trunk it leaves goes away behind it and the next one comes in from the front", () => {
      const { frame, css } = setup({ behavior: "leap" });
      expect(frame.querySelectorAll(".rs-cg-trunk").length).toBe(2);
      expect(css).toContain(".rs-cg-b-leap .rs-cg-tr-a{animation:rs-cg-go ");
      expect(css).toContain(".rs-cg-b-leap .rs-cg-tr-b{animation:rs-cg-come ");
      const [first, second] = [".rs-cg-tr-a", ".rs-cg-tr-b"].map((trunk) => {
        const rect = frame.querySelector(trunk);
        return Number(rect?.getAttribute("x")) + Number(rect?.getAttribute("width")) / 2;
      });
      // The second trunk is where the mirrored body lands: as far from the middle as the first
      expect((first ?? 0) + (second ?? 0)).toBe(100);
      const go = track(keyframes(css, "rs-cg-go"));
      const come = track(keyframes(css, "rs-cg-come"));
      const at = (xs: typeof go, from: number, to: number) =>
        xs.filter((stop) => stop.at >= from && stop.at <= to).map(({ x }) => x);
      // It leaps to the left first, so both trunks slide only to the right; on the way back, only to the left
      for (const trunk of [go, come]) {
        const [there, back] = [at(trunk, 0, 50), at(trunk, 51, 100)];
        expect(there).toEqual([...there].sort((a, b) => a - b));
        expect(back).toEqual([...back].sort((a, b) => b - a));
      }
      // While it is at rest on a trunk, that trunk is in its place and the other outside the frame
      expect([at(go, 0, 13), at(go, 89, 100)].flat()).toEqual([0, 0]);
      expect(at(come, 35, 69)).toEqual([0, 0]);
      expect(at(go, 31, 74).map((x) => (first ?? 0) - 3 + x >= 100)).toEqual([true, true]);
      expect(at(come, 0, 24).map((x) => (second ?? 0) + 3 + x <= 0)).toEqual([true, true]);
    });

    it("FR-009: turns as it pushes off, never through a line, and holds its orientation in the air", () => {
      const jump = keyframes(setup({ behavior: "leap" }).css, "rs-cg-jump");
      const poses = [
        ...jump.matchAll(/([\d.%,]+)\{transform:\S+ rotate\((-?\d+)deg\) scale\((-?[\d.]+),/g),
      ].flatMap(([, at = "", turn, width]) =>
        at.split(",").map((stop) => ({
          at: Number.parseFloat(stop),
          turn: Number(turn),
          width: Number(width),
        })),
      );
      poses.sort((a, b) => a.at - b.at);
      poses.forEach(({ at, width }, i) => {
        expect(Math.abs(width)).toBeGreaterThanOrEqual(0.4);
        const before = poses[i - 1];
        // The side it faces changes in one step, not over time (which would pass through 0)
        if (before && Math.sign(before.width) !== Math.sign(width)) {
          expect(at - before.at).toBeCloseTo(0.01);
        }
      });
      const during = (from: number, to: number) =>
        poses.filter(({ at }) => at >= from && at <= to).map(({ turn, width }) => [turn, width]);
      // Leaning toward the trunk ahead: the snout about 35 degrees above the horizontal
      expect(during(24, 31)).toEqual(Array(3).fill([-55, -1]));
      expect(during(74, 81)).toEqual(Array(3).fill([55, 1]));
    });

    it("FR-010: does not stick out the tongue", () => {
      expect(setup({ behavior: "leap" }).css).not.toMatch(/\.rs-cg-b-leap [^{]*\.rs-cg-tongue/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: Normal is a tan body with a dark eye, a pink tongue and a darker brown trunk", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-body")).toBe("#cf9552");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("#3b2516");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("#e58a9b");
      expect(frame.style.getPropertyValue("--rs-trunk")).toBe("#7d5a3c");
      expect(brightness(frame.style.getPropertyValue("--rs-trunk"))).toBeLessThan(
        brightness(frame.style.getPropertyValue("--rs-body")),
      );
    });

    it("FR-013: in mono, the body, the trunk and the tongue are ink, and the eye is paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-trunk")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-tongue")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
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
  });
});
