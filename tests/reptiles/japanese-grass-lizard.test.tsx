import { describe, expect, it } from "vitest";
import {
  JAPANESE_GRASS_LIZARD_INFO,
  JapaneseGrassLizardSpinner,
} from "../../src/reptiles/japanese-grass-lizard";
import { describeSpinnerContract } from "../contract";
import { channels, keyframes, spinnerSetup, stops } from "../helpers";
import { distance, isInside, maxBy, moments, painter, poseOf, spread } from "../pose";

// The requirements in specs/016-japanese-grass-lizard/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

const setup = spinnerSetup(JapaneseGrassLizardSpinner);

type Point = [number, number];

/** Every coordinate pair of a path (end points and control points; all commands are absolute). */
function points(element: Element | null): Point[] {
  const values = [...(element?.getAttribute("d") ?? "").matchAll(/-?\d*\.?\d+/g)].map((m) =>
    Number(m[0]),
  );
  const found: Point[] = [];
  for (let i = 1; i < values.length; i += 2) {
    found.push([values[i - 1] ?? Number.NaN, values[i] ?? Number.NaN]);
  }
  return found;
}

/** The distance from the center of the circle the lizard lies along, (50, 50). */
function radius([x, y]: Point): number {
  return Math.hypot(x - 50, y - 50);
}

/** The angle between two points as seen from the center of the circle, in degrees (0–180). */
function arc([ax, ay]: Point, [bx, by]: Point): number {
  const a = Math.atan2(ay - 50, ax - 50);
  const b = Math.atan2(by - 50, bx - 50);
  const turn = Math.abs(a - b) % (2 * Math.PI);
  return (Math.min(turn, 2 * Math.PI - turn) * 180) / Math.PI;
}

/** The `transform-origin` of a class, as written in the CSS. */
function origin(css: string, name: string): Point {
  const found = new RegExp(`\\.${name}\\{transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(css);
  return [Number(found?.[1]), Number(found?.[2])];
}

/** The value of a custom property of a class, as a number. */
function variable(css: string, name: string, property: string): number {
  const rule = new RegExp(`\\.${name}\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Number.parseFloat(new RegExp(`${property}:(-?[\\d.]+)`).exec(rule)?.[1] ?? "");
}

/** The rules of the CSS without the keyframes. */
function rulesOf(css: string): string {
  return css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
}

const TAIL = ["rs-gl-t1", "rs-gl-t2", "rs-gl-t3", "rs-gl-t4", "rs-gl-t5"];
const FLAT = (scale: string) => `transform:rotate(137.7deg) scaleX(${scale}) rotate(-137.7deg)`;

describe("Japanese grass lizard", () => {
  // FR-013: the cycles
  describeSpinnerContract(JapaneseGrassLizardSpinner, JAPANESE_GRASS_LIZARD_INFO, {
    spec: "016-japanese-grass-lizard",
    scientificName: "Takydromus tachydromoides",
    behaviors: { dash: 4, bask: 6, "tongue-flick": 4 },
    morphs: ["normal"],
    primary: "body",
    secondary: "band",
    paper: ["keel", "eye"],
  });

  describe("Shape", () => {
    it("FR-001: the head, the torso and the tail all lie along one circle round the center", () => {
      const { frame } = setup();
      const parts = [
        ".rs-gl-head > .rs-gl-body",
        ".rs-gl-flat > .rs-gl-body",
        ...TAIL.map((name) => `.${name} > .rs-gl-body`),
      ];
      for (const selector of parts) {
        const part = frame.querySelector(selector);
        expect(part, selector).not.toBeNull();
        for (const point of points(part)) {
          expect(radius(point), selector).toBeGreaterThan(24);
          expect(radius(point), selector).toBeLessThan(40);
        }
      }
    });

    it("FR-002: the tail is five nested segments and takes up two thirds or more of the total length", () => {
      const { frame, css } = setup();
      expect(frame.querySelector(TAIL.map((name) => `.${name}`).join(" "))).not.toBeNull();
      expect(frame.querySelectorAll(".rs-gl-seg").length).toBe(5);

      const snout = points(frame.querySelector(".rs-gl-head > .rs-gl-body"))[0] ?? [0, 0];
      const joints = TAIL.map((name) => origin(css, name));
      const base = joints[0] ?? [0, 0];
      const last = joints[4] ?? [0, 0];
      // The tip: the point of the last segment that is farthest round the circle from its joint
      const tip = maxBy(points(frame.querySelector(".rs-gl-t5 > .rs-gl-body")), (p) =>
        arc(last, p),
      );
      const body = arc(snout, base);
      let tail = arc(last, tip);
      for (let i = 1; i < joints.length; i += 1) {
        tail += arc(joints[i - 1] ?? [0, 0], joints[i] ?? [0, 0]);
      }
      expect(tail / (tail + body)).toBeGreaterThanOrEqual(2 / 3);
      // The lizard does not close the circle (the tail tip does not reach the head)
      expect(tail + body).toBeLessThan(330);
    });

    it("FR-002: the tail is narrower than the torso at its base and tapers to a fine tip", () => {
      const { frame } = setup();
      const width = (selector: string) => {
        const radii = points(frame.querySelector(selector)).map(radius);
        return spread(radii);
      };
      const widths = TAIL.map((name) => width(`.${name} > .rs-gl-body`));
      for (let i = 1; i < widths.length; i += 1) {
        expect(widths[i]).toBeLessThan(widths[i - 1] ?? 0);
      }
      expect(widths[0]).toBeLessThan(width(".rs-gl-flat > .rs-gl-body") * 0.75);
      expect(widths[4]).toBeLessThan((widths[0] ?? 0) * 0.6);
    });

    it("FR-003: two eyes, one on each side of the head", () => {
      const { frame } = setup();
      const eyes = frame.querySelectorAll(".rs-gl-head circle.rs-gl-eye");
      expect(eyes.length).toBe(2);
      const radii = [...eyes].map((eye) =>
        radius([Number(eye.getAttribute("cx")), Number(eye.getAttribute("cy"))]),
      );
      // One outside and one inside the circle the lizard lies along (radius 32)
      expect(Math.max(...radii)).toBeGreaterThan(33);
      expect(Math.min(...radii)).toBeLessThan(31);
    });

    it("FR-004, FR-005: keel rows and a dark band on each side, on the torso; a band on each side of the head", () => {
      const { frame, css } = setup();
      const keel = frame.querySelectorAll(".rs-gl-flat .rs-gl-keel");
      expect(keel.length).toBe(1);
      // Two rows, drawn as dashes (a row of separate keels), in the keel color
      expect(keel[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(css).toMatch(/\.rs-gl-keel\{fill:none;stroke:var\(--rs-keel\);[^}]*stroke-dasharray:/);
      expect(css).toMatch(/\.rs-gl-band\{fill:none;stroke:var\(--rs-band\);/);
      for (const selector of [".rs-gl-flat .rs-gl-band", ".rs-gl-head .rs-gl-band"]) {
        const band = frame.querySelectorAll(selector);
        expect(band.length, selector).toBe(1);
        expect(band[0]?.getAttribute("d")?.match(/M/g)?.length, selector).toBe(2);
      }
      // The flanks are drawn before the torso, so they do not cover its keels and bands
      expect(frame.querySelector(".rs-gl-rib ~ .rs-gl-flat")).not.toBeNull();
    });

    it("FR-006: four slender limbs, each with five toes drawn as thin lines (no toe pads)", () => {
      const { frame, css } = setup();
      for (const name of ["fo", "fi", "ho", "hi"]) {
        const limb = frame.querySelectorAll(`.rs-gl-limb.rs-gl-${name}`);
        expect(limb.length, name).toBe(1);
        expect(limb[0]?.querySelectorAll(".rs-gl-leg").length, name).toBe(1);
        const toes = limb[0]?.querySelectorAll(".rs-gl-toe");
        expect(toes?.length, name).toBe(1);
        expect(toes?.[0]?.getAttribute("d")?.match(/M/g)?.length, name).toBe(5);
      }
      // Lines only: not filled, and thinner than the limb
      const toe = /\.rs-gl-toe\{fill:none;stroke:var\(--rs-body\);stroke-width:([\d.]+)/.exec(css);
      const leg = /\.rs-gl-leg\{fill:none;stroke:var\(--rs-body\);stroke-width:([\d.]+)/.exec(css);
      expect(Number(toe?.[1])).toBeLessThan(1.2);
      expect(Number(leg?.[1])).toBeGreaterThan(Number(toe?.[1]) * 2);
      // The only round shapes in the artwork are the two eyes
      expect(frame.querySelectorAll("svg circle, svg ellipse").length).toBe(2);
    });

    it("FR-010: nothing but the lizard is drawn (no gloss, toe pads, crest, frill, dewlap, prey, grass or ground)", () => {
      const { frame, css } = setup();
      const used = new Set<string>();
      frame.querySelectorAll("svg [class]").forEach((el) => {
        el.classList.forEach((name) => {
          if (!/^rs-gl-[bm]-/.test(name)) used.add(name);
        });
      });
      expect([...used].filter((name) => name.startsWith("rs-gl-")).sort()).toEqual(
        [
          "rs-gl-band",
          "rs-gl-body",
          "rs-gl-eye",
          "rs-gl-fi",
          "rs-gl-flat",
          "rs-gl-fo",
          "rs-gl-head",
          "rs-gl-hi",
          "rs-gl-ho",
          "rs-gl-keel",
          "rs-gl-leg",
          "rs-gl-limb",
          "rs-gl-orbit",
          "rs-gl-rib",
          "rs-gl-seg",
          "rs-gl-stage",
          "rs-gl-t1",
          "rs-gl-t2",
          "rs-gl-t3",
          "rs-gl-t4",
          "rs-gl-t5",
          "rs-gl-toe",
          "rs-gl-tongue",
        ].sort(),
      );
      // The body is eight filled shapes: the head, the torso, the flanks and the five tail segments
      expect(frame.querySelectorAll(".rs-gl-body").length).toBe(8);
      // No gradients, filters or opacity tricks that could read as gloss
      expect(
        frame.querySelectorAll("svg linearGradient, svg radialGradient, svg filter").length,
      ).toBe(0);
      expect(css).not.toMatch(/opacity|gradient|filter/);
    });

    it("the tongue is kept in when motion is stopped, and is a single line", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-gl-head .rs-gl-tongue").length).toBe(1);
      expect(frame.querySelectorAll(".rs-gl-tongue").length).toBe(1);
      expect(css).toMatch(
        /\.rs-gl-tongue\{fill:none;stroke:var\(--rs-tongue\);[^}]*transform:scale\(0\)\}/,
      );
    });
  });

  describe("Behavior: Dash", () => {
    it("FR-008: is the default, and rests on the circle, not flattened, with the limbs in place and the tongue in", () => {
      const pose = poseOf(setup().frame);
      expect(pose.motion(".rs-gl-orbit")?.keyframes.length).toBeGreaterThan(0);
      for (const part of ["stage", "orbit", "head", "fo", "fi", "ho", "hi", "t1", "t5"]) {
        expect(pose.own(`.rs-gl-${part}`, "rest"), part).toEqual([1, 0, 0, 1, 0, 0]);
      }
      expect(pose.seen(".rs-gl-tongue", "stroke", "rest")).toBe(false);
      // The flanks are hidden under the torso
      const [torso] = pose.strokes(".rs-gl-flat > .rs-gl-body", "rest") as [Point[]];
      for (const point of pose.strokes(".rs-gl-rib", "rest").flat())
        expect(isInside(point, torso), String(point)).toBe(true);
    });

    it("FR-008: goes once round the circle per cycle, head first, in two dashes with a pause after each", () => {
      const { frame, css } = setup({ behavior: "dash" });
      // Everything is inside the group that goes round the center
      expect(css).toContain(".rs-gl-orbit{transform-origin:50px 50px}");
      expect(frame.querySelectorAll(".rs-gl-orbit .rs-gl-body").length).toBe(8);
      expect(css).toContain(
        ".rs-gl-b-dash .rs-gl-orbit{animation:rs-gl-lap calc(4s / var(--rs-speed)) ",
      );
      expect(keyframes(css, "rs-gl-lap")).toBe(
        "0%{transform:rotate(0deg)}30%,50%{transform:rotate(180deg)}80%,100%{transform:rotate(360deg)}",
      );
      // Head first: the snout is ahead of the tail base in the direction of a positive rotation
      // (clockwise on screen: on the left side of the circle, that is upward)
      const snout = points(frame.querySelector(".rs-gl-head > .rs-gl-body"))[0] ?? [0, 0];
      const [baseX, baseY] = origin(css, "rs-gl-t1");
      expect(snout[0]).toBeLessThan(50);
      expect(baseX).toBeLessThan(50);
      expect(snout[1]).toBeLessThan(baseY);
    });

    it("FR-008: the limbs step only while it runs, in diagonal pairs", () => {
      const { css } = setup({ behavior: "dash" });
      expect(css).toContain(
        ".rs-gl-b-dash .rs-gl-limb,.rs-gl-b-dash .rs-gl-head,.rs-gl-b-dash .rs-gl-seg{animation:rs-gl-step calc(2s / var(--rs-speed)) ",
      );
      // One step period (2 s) is one dash (the first 60 %) and one pause (the last 40 %): the dash
      // of the lap takes 30 % of 4 s = 60 % of 2 s
      const step = keyframes(css, "rs-gl-step");
      expect(stops(step, "transform:rotate(0deg)")).toEqual([0, 60, 100]);
      expect(stops(step, "transform:rotate(var(--rs-gl-a))")).toEqual([10, 30, 50]);
      expect(stops(step, "transform:rotate(calc(var(--rs-gl-a) * -1))")).toEqual([20, 40]);
      // The same rotation moves the foot of the outer limb forward and the foot of the inner limb
      // backward. Both forelimbs turn one way and both hind limbs the other way, so the outer
      // forelimb reaches forward together with the inner hind limb (a diagonal pair)
      const turn = (name: string) => variable(css, name, "--rs-gl-a");
      expect(turn("rs-gl-fo")).toBeGreaterThan(0);
      expect(turn("rs-gl-fi")).toBe(turn("rs-gl-fo"));
      expect(turn("rs-gl-ho")).toBe(-turn("rs-gl-fo"));
      expect(turn("rs-gl-hi")).toBe(turn("rs-gl-ho"));
    });

    it("FR-008: the tail swings behind it, later toward the tip", () => {
      const { css } = setup({ behavior: "dash" });
      const delays = TAIL.slice(1).map((name) =>
        Number(
          new RegExp(
            `\\.rs-gl-b-dash \\.${name}\\{animation-delay:calc\\(-([\\d.]+)s / var\\(--rs-speed\\)\\)\\}`,
          ).exec(css)?.[1],
        ),
      );
      expect(delays).toEqual([1.95, 1.9, 1.85, 1.8]);
      // The swing grows toward the tip
      const swings = TAIL.map((name) => Math.abs(variable(css, name, "--rs-gl-a")));
      for (let i = 1; i < swings.length; i += 1) {
        expect(swings[i]).toBeGreaterThan(swings[i - 1] ?? 0);
      }
    });

    it("FR-008: the torso does not flatten and the tongue does not come out", () => {
      const { css } = setup({ behavior: "dash" });
      expect(rulesOf(css)).not.toMatch(/\.rs-gl-b-dash [^{]*\.rs-gl-(flat|tongue|stage)[{,]/);
    });
  });

  describe("Behavior: Bask", () => {
    const CYCLE = moments(6);
    const LIMBS = ["fo", "fi", "ho", "hi"];
    const bask = () => {
      const pose = poseOf(setup({ behavior: "bask" }).frame);
      /** How wide the body is across its middle (at 137.7° round the circle, whose center is moved to (55, 44)). */
      const width = (time: number) =>
        spread(
          pose
            .all(".rs-gl-body")
            .flatMap((part) => pose.strokes(part, time).flat())
            .filter(([x, y]) => Math.abs(Math.atan2(y - 44, x - 55) * (180 / Math.PI) - 137.7) < 4)
            .map(([x, y]) => Math.hypot(x - 55, y - 44)),
        );
      /** The shoulder or hip, the elbow or knee, and the foot of a limb. */
      const limb = (name: string, time: number) =>
        pose.all(`.rs-gl-${name} .rs-gl-leg`).flatMap((leg) => pose.strokes(leg, time).flat());
      const foot = (name: string, time: number) => limb(name, time).at(-1) as Point;
      return { pose, width, limb, foot };
    };

    it("FR-007: at its widest the body is at least 1.5 times as wide as at rest; it breathes twice while flat", () => {
      const { width } = bask();
      const widths = CYCLE.map(width);
      expect(Math.max(...widths) / width(0)).toBeGreaterThanOrEqual(1.5);
      expect(Math.min(...widths)).toBeCloseTo(width(0), 5);
      // Flattened, and full again after each of the two breaths; in between it stays a quarter wider
      const wide = (i: number) => widths.at(i % widths.length) as number;
      const peaks = CYCLE.filter((_, i) => wide(i) > wide(i - 1) && wide(i) >= wide(i + 1));
      expect(peaks.length).toBe(3);
      const held = CYCLE.filter((t) => t > (peaks[0] as number) && t < (peaks[2] as number));
      expect(Math.min(...held.map(width)) / width(0)).toBeGreaterThanOrEqual(1.25);
    });

    it("FR-007: every foot moves by at least 4 % of the frame, the forefeet first; the forefeet and the knees move apart", () => {
      const { limb, foot } = bask();
      const reach = (name: string, time: number) => distance(foot(name, time), foot(name, 0));
      for (const name of LIMBS) {
        expect(Math.max(...CYCLE.map((t) => reach(name, t))), name).toBeGreaterThanOrEqual(4);
      }
      const start = (name: string) => CYCLE.find((t) => reach(name, t) > 1) ?? Number.NaN;
      expect(start("fo")).toBe(start("fi"));
      expect(start("ho")).toBe(start("hi"));
      expect(start("fo")).toBeLessThan(start("ho"));
      // At the front the feet move apart, at the back the knees do
      const gap = (a: string, b: string, joint: number, t: number) =>
        distance(limb(a, t).at(joint) as Point, limb(b, t).at(joint) as Point);
      expect(gap("fo", "fi", -1, 3)).toBeGreaterThan(gap("fo", "fi", -1, 0));
      expect(gap("ho", "hi", 1, 3)).toBeGreaterThan(gap("ho", "hi", 1, 0));
    });

    it("FR-007: it never looks still: in every second something moves by at least 1 % of the frame", () => {
      const { width, foot } = bask();
      // The width counts half: each side of the body moves by half of it
      const tracks = [
        CYCLE.map((t) => width(t) / 2),
        ...LIMBS.flatMap((name) =>
          [0, 1].map((axis) => CYCLE.map((t) => foot(name, t)[axis] as number)),
        ),
      ];
      CYCLE.forEach((from, i) => {
        const moved = tracks.map((track) => spread([...track, ...track].slice(i, i + 21)));
        expect(Math.max(...moved), `from ${from.toFixed(2)} s`).toBeGreaterThanOrEqual(1);
      });
    });

    it("FR-007: the limbs stay on the body, and the head, the tail and the tongue do not move", () => {
      const { pose, limb } = bask();
      const still = (part: string, time: number) =>
        expect(pose.matrix(part, time), `${part} ${time}`).toEqual(pose.matrix(part, "rest"));
      for (const time of CYCLE) {
        for (const part of [".rs-gl-head", ".rs-gl-tongue", ...TAIL.map((name) => `.${name}`)])
          still(part, time);
        for (const name of LIMBS) {
          const [root] = limb(name, time) as [Point];
          expect(
            pose
              .all(".rs-gl-flat > .rs-gl-body, .rs-gl-rib")
              .some((part) => isInside(root, pose.strokes(part, time).flat())),
            `${name} ${time}`,
          ).toBe(true);
        }
      }
    });
  });

  describe("Behavior: Tongue flick", () => {
    it("FR-009: the head turns to one side, then to the other, once each per cycle", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(
        ".rs-gl-b-tongue-flick .rs-gl-head{animation:rs-gl-look calc(4s / var(--rs-speed)) ",
      );
      const look = keyframes(css, "rs-gl-look");
      expect(stops(look, "transform:rotate(0deg)")).toEqual([0, 4, 46, 54, 96, 100]);
      expect(stops(look, "transform:rotate(10deg)")).toEqual([12, 38]);
      expect(stops(look, "transform:rotate(-10deg)")).toEqual([62, 88]);
    });

    it("FR-009: the tongue comes out and goes back in twice on each side, and never stays out", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(
        ".rs-gl-b-tongue-flick .rs-gl-tongue{animation:rs-gl-flick calc(2s / var(--rs-speed)) ",
      );
      const flick = keyframes(css, "rs-gl-flick");
      const hidden = stops(flick, "transform:scale(0)");
      const out = stops(flick, "transform:scale(1)");
      expect(hidden).toEqual([0, 28, 42, 52, 66, 100]);
      expect(out).toEqual([32, 38, 56, 62]);
      // The tongue is out for less than a third of the time
      const visible = (hidden[2] ?? 0) - (hidden[1] ?? 0) + (hidden[4] ?? 0) - (hidden[3] ?? 0);
      expect(visible).toBeLessThan(100 / 3);
      // Both flicks of a 2-second period fall while the head is turned (12–38 % and 62–88 % of
      // the 4-second cycle = 24–76 % of each 2-second half)
      expect(hidden[1]).toBeGreaterThanOrEqual(24);
      expect(hidden[4]).toBeLessThanOrEqual(76);
    });

    it("FR-009: does not go round the circle, step or flatten (it only breathes)", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      const rules = rulesOf(css);
      expect(rules).not.toMatch(/\.rs-gl-b-tongue-flick [^{]*\.rs-gl-(orbit|limb|seg|t\d)[{,]/);
      expect(css).toContain(
        ".rs-gl-b-tongue-flick .rs-gl-flat{animation:rs-gl-breathe calc(2s / var(--rs-speed)) ",
      );
      const breathe = keyframes(css, "rs-gl-breathe");
      expect(stops(breathe, FLAT(".88"))).toEqual([0, 100]);
      expect(stops(breathe, FLAT(".93"))).toEqual([50]);
    });

    it("the tongue moves only in this behavior", () => {
      const rules = rulesOf(setup().css);
      expect(rules.match(/animation:rs-gl-flick /g)?.length).toBe(1);
      expect(rules.match(/\.rs-gl-tongue\{/g)?.length).toBe(2);
    });
  });

  it("the behaviors that stay in place are placed nearer the center; the placement is not a motion", () => {
    const { css } = setup();
    expect(css).toContain(
      ".rs-gl-b-bask .rs-gl-stage,.rs-gl-b-tongue-flick .rs-gl-stage{transform:translate(5px,-6px)}",
    );
    expect(rulesOf(css)).not.toMatch(/\.rs-gl-stage\{[^}]*animation/);
  });

  describe("Colors and morphs", () => {
    it("FR-011: Normal is brown with dark brown bands, slightly darker keels and dark eyes; no green", () => {
      const paint = painter(setup().frame);
      const body = paint(".rs-gl-body", ".rs-gl-leg", ".rs-gl-toe");
      const [band, keel] = [paint(".rs-gl-band"), paint(".rs-gl-keel")];
      expect(body).toBe("#9c7b52");
      expect(band).toBe("#5b4330");
      expect(keel).toBe("#7d6040");
      expect(paint(".rs-gl-eye")).toBe("#211810");
      const flick = painter(setup({ behavior: "tongue-flick" }).frame, 0.7);
      expect(flick(".rs-gl-tongue")).toBe("#d98a94");
      for (const color of [body, band, keel]) {
        const [r, g, b] = channels(color);
        // Brown: red above green above blue
        expect(r, color).toBeGreaterThan(g);
        expect(g, color).toBeGreaterThan(b);
      }
    });

    it("FR-014: the wild type is the only morph, and there are no morph-specific rules", () => {
      expect(JAPANESE_GRASS_LIZARD_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      const { css } = setup();
      expect(css).not.toContain(".rs-gl-m-");
    });
  });
});
