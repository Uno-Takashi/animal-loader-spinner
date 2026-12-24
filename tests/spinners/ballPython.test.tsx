import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BALL_PYTHON_INFO, BallPythonSpinner } from "../../src/spinners/BallPython";
import type { BallPythonBehavior, BallPythonMorph } from "../../src/spinners/BallPython";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/009-ball-python/spec.md that can be verified from the structure. The
// look (outline, colors, impression of the motion) is verified with the videos and stills attached
// to the PR.

function setup(props: Parameters<typeof BallPythonSpinner>[0] = {}) {
  render(<BallPythonSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The red, green and blue channels of a `#rrggbb` color. */
function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
}

/** The sum of the channels: larger is lighter. */
function lightness(hex: string): number {
  return channels(hex).reduce((sum, channel) => sum + channel, 0);
}

/** The percentages at which a keyframes rule holds the given declaration. */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const list = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return list.split(",").map((stop) => Number.parseFloat(stop));
}

/** The colors of the tokens of a morph, in the color variant. */
function colorsOf(morph: BallPythonMorph): Record<string, string> {
  const { frame } = setup({ morph });
  const colors = Object.fromEntries(
    ["body", "back", "blotch", "eye", "tongue", "pied"].map((token) => [
      token,
      frame.style.getPropertyValue(`--rs-${token}`),
    ]),
  );
  document.body.innerHTML = "";
  return colors;
}

/** The numbers of a `C` (cubic Bézier) path, as end points of its segments. */
function endPoints(d: string): [number, number][] {
  return [...d.matchAll(/C[\d. -]+? ([\d.-]+) ([\d.-]+)(?=[CLZ]|$)/g)].map((m) => [
    Number(m[1]),
    Number(m[2]),
  ]);
}

const CENTER: [number, number] = [45, 52];

function distance([x, y]: [number, number]): number {
  return Math.hypot(x - CENTER[0], y - CENTER[1]);
}

describe("Ball python", () => {
  it("the species id is ball-python and the spec is 009", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("ball-python");
    expect(BALL_PYTHON_INFO.id).toBe("ball-python");
    expect(BALL_PYTHON_INFO.spec).toBe("009-ball-python");
  });

  it("follows the conventions shared by all species (the cycles are 5 and 4 seconds)", () => {
    expectSpinnerConventions(setup().css, "bp", BALL_PYTHON_INFO);
    expect(BALL_PYTHON_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([5, 4]);
  });

  it('the default behavior is "Curl into a ball" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("ball");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-bp-b-ball")).toBe(true);
    expect(svg?.classList.contains("rs-bp-m-normal")).toBe(true);
  });

  it.each(BALL_PYTHON_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: BallPythonBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-bp-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "strike" as never, morph: "rainbow" as never });
    expect(frame.getAttribute("data-behavior")).toBe("ball");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and every morph has a Japanese and an English name", () => {
    for (const behavior of BALL_PYTHON_INFO.behaviors) {
      expect(behavior.nameJa.length).toBeGreaterThan(0);
      expect(behavior.nameEn).toMatch(/^[\x20-\x7e]+$/);
      expect(behavior.descriptionJa.length).toBeGreaterThan(0);
      expect(behavior.descriptionEn).toMatch(/^[\x20-\x7e]+$/);
    }
    for (const morph of BALL_PYTHON_INFO.morphs) {
      expect(morph.nameJa.length).toBeGreaterThan(0);
      expect(morph.nameEn).toMatch(/^[\x20-\x7e]+$/);
    }
  });

  describe("Shape", () => {
    it("FR-001: the body is one continuous spiral that winds outward from the center of the coil", () => {
      const { frame } = setup();
      const body = frame.querySelector(".rs-bp-coil .rs-bp-bd");
      const d = body?.getAttribute("d") ?? "";
      // One line, without a break
      expect(d.match(/M/g)?.length).toBe(1);
      // It starts next to the center and every segment ends farther out than the one before
      const radii = endPoints(d).map(distance);
      expect(radii.length).toBeGreaterThanOrEqual(8);
      expect(radii[0]).toBeLessThan(8);
      radii.slice(1).forEach((radius, i) => expect(radius).toBeGreaterThan(radii[i] ?? 0));
      // More than one full turn: the last point is at least one body width farther out than the
      // point one turn before it would be
      expect(radii.at(-1)).toBeGreaterThan(30);
    });

    it("FR-002: the body is thick (at least a sixth of the coil) and the tail is short and ends in a point", () => {
      const { frame, css } = setup();
      const width = Number(
        /\.rs-bp-bd\{stroke:var\(--rs-body\);stroke-width:([\d.]+)\}/.exec(css)?.[1],
      );
      const body = frame.querySelector(".rs-bp-coil .rs-bp-bd")?.getAttribute("d") ?? "";
      const across = 2 * (Math.max(...endPoints(body).map(distance)) + width / 2);
      expect(width).toBe(15);
      expect(width / across).toBeGreaterThan(1 / 6);
      // The tail is one closed shape whose two edges meet in a single point (no rattle)
      const tail = frame.querySelector(".rs-bp-coil path.rs-bp-body")?.getAttribute("d") ?? "";
      expect(tail).toMatch(/^M[\d. ]+(C[\d. ]+){6}Z$/);
      const points = endPoints(tail);
      const tip = points[2];
      expect(tip).toEqual([18.7, 62.8]);
      // It is short: its tip is closer to its base than the coil is wide
      const base = /^M([\d.]+) ([\d.]+)/.exec(tail);
      const length = Math.hypot(
        (tip?.[0] ?? 0) - Number(base?.[1]),
        (tip?.[1] ?? 0) - Number(base?.[2]),
      );
      expect(length).toBeLessThan(across / 2);
      expect(frame.querySelectorAll(".rs-bp-coil circle, .rs-bp-coil ellipse").length).toBe(0);
    });

    it("FR-003: the head is wider than the neck and narrower than the body, with a round eye on each side", () => {
      const { frame, css } = setup();
      const head = frame.querySelector(".rs-bp-hd");
      const outline = head?.querySelector("path.rs-bp-body")?.getAttribute("d") ?? "";
      // Symmetric about its axis (y = 0); the widest control points are 7.6 either side
      const ys = [...outline.matchAll(/[\d.]+ (-?[\d.]+)/g)].map((m) => Number(m[1]));
      expect(Math.max(...ys)).toBe(-Math.min(...ys));
      const headWidth = 2 * Math.max(...ys);
      const neck = Number(
        /\.rs-bp-nk\{stroke:var\(--rs-body\);stroke-width:([\d.]+)\}/.exec(css)?.[1],
      );
      expect(neck).toBeLessThan(headWidth * 0.75);
      // The curve stays inside its control points, so the head is narrower than this
      expect(headWidth * 0.9).toBeLessThan(15);
      const eyes = head?.querySelectorAll("circle.rs-bp-eye") ?? [];
      expect(eyes.length).toBe(2);
      const [left, right] = [...eyes].map((eye) => Number(eye.getAttribute("cy")));
      expect((left ?? Number.NaN) + (right ?? Number.NaN)).toBe(0);
      expect(left).not.toBe(0);
    });

    it("FR-004: pale blotches lie on either side of a dark stripe along the back", () => {
      const { frame, css } = setup();
      const lines = [...frame.querySelectorAll(".rs-bp-coil path.rs-bp-ln")];
      // Edge, dark ground, pale blotches, dark stripe: all on the same center line, in this order
      expect(lines.slice(0, 4).map((line) => line.classList[1])).toEqual([
        "rs-bp-bd",
        "rs-bp-bk",
        "rs-bp-bl",
        "rs-bp-st",
      ]);
      const track = lines[0]?.getAttribute("d");
      lines.slice(1, 4).forEach((line) => expect(line.getAttribute("d")).toBe(track));
      // The blotches are round dots (zero-length dashes with round caps) on the dark ground
      expect(css).toContain(".rs-bp-ln{fill:none;stroke-linecap:round}");
      expect(css).toMatch(
        /\.rs-bp-bl\{stroke:var\(--rs-blotch\);stroke-width:12;stroke-dasharray:0 14 0 18;/,
      );
      expect(css).toContain(".rs-bp-bk{stroke:var(--rs-back);stroke-width:12}");
      // The dark stripe is drawn over the blotches and is narrower than they are: it leaves pale
      // on both sides and none on the middle of the back
      const stripe = Number(
        /\.rs-bp-st\{stroke:var\(--rs-back\);stroke-width:([\d.]+)\}/.exec(css)?.[1],
      );
      expect(stripe).toBeGreaterThan(3);
      expect(stripe).toBeLessThan(12 / 2);
    });

    it("FR-010: the eyes are plain round circles that nothing covers or animates (no eyelids, no blink)", () => {
      const { frame, css } = setup();
      const eyes = frame.querySelectorAll(".rs-bp-eye");
      expect(eyes.length).toBe(2);
      eyes.forEach((eye) => {
        expect(eye.tagName.toLowerCase()).toBe("circle");
        expect(eye.nextElementSibling?.classList.contains("rs-bp-body") ?? false).toBe(false);
      });
      expect(css).not.toMatch(/\.rs-bp-eye\{[^}]*(animation|transform|opacity)/);
      expect(css).not.toMatch(/blink|lid/);
    });

    it("FR-010: no limbs, rattle, hood, fangs, open mouth or prey", () => {
      const { frame, css } = setup();
      expect(css).not.toMatch(/rattle|hood|fang|mouth|prey|leg|limb/);
      // The only circles are the two eyes
      expect(frame.querySelectorAll("circle, ellipse").length).toBe(2);
      // The head holds its neck (2 lines), the tongue, its outline, the dark top and the eyes
      expect(frame.querySelector(".rs-bp-hd")?.children.length).toBe(7);
      // The coil holds the tail, the 4 pattern lines, the dark top of the tail, the Piebald line
      // and the line between the turns
      expect(frame.querySelector(".rs-bp-coil")?.children.length).toBe(8);
      // Nothing is drawn outside the head and the coil
      const groups = [...(frame.querySelector("svg")?.children ?? [])].filter(
        (child) => child.tagName.toLowerCase() !== "style",
      );
      expect(groups.length).toBe(2);
    });

    it("FR-010: the only colors are the edge, the dark ground, the blotches, the eyes, the tongue and the milk-white of Piebald", () => {
      const tokens = new Set([...setup().css.matchAll(/var\(--rs-([a-z]+)\)/g)].map((m) => m[1]));
      tokens.delete("speed");
      expect([...tokens].sort()).toEqual(["back", "blotch", "body", "eye", "pied", "tongue"]);
    });
  });

  describe("Behavior: Curl into a ball", () => {
    it("FR-005: the head is out, is drawn in toward the center, stays hidden, and comes out again", () => {
      const { frame, css } = setup();
      expect(css).toContain(".rs-bp-b-ball .rs-bp-hd{animation:rs-bp-tuck calc(5s ");
      const tuck = keyframes(css, "rs-bp-tuck");
      expect(stops(tuck, "transform:translateX(0)")).toEqual([0, 6, 94, 100]);
      expect(stops(tuck, "transform:translateX(-36px)")).toEqual([28, 66]);
      // The head and neck are drawn before the coil, so the coil covers them
      const groups = [...(frame.querySelector("svg")?.children ?? [])].filter(
        (child) => child.tagName.toLowerCase() !== "style",
      );
      expect(groups[0]?.querySelector(".rs-bp-hd")).not.toBeNull();
      expect(groups[1]?.classList.contains("rs-bp-coil")).toBe(true);
      // They move along a line through the center of the coil (the origin of their coordinates)
      expect(groups[0]?.getAttribute("transform")).toBe("translate(45 52) rotate(-45)");
      expect(frame.querySelector(".rs-bp-nk")?.getAttribute("d")).toBe("M15 0H39");
    });

    it("FR-006: while it is a ball the whole head is under the coil, at its center", () => {
      const { frame, css } = setup();
      const outline = frame.querySelector(".rs-bp-hd path.rs-bp-body")?.getAttribute("d") ?? "";
      const xs = [...outline.matchAll(/(?:^M|[C ])(-?[\d.]+) -?[\d.]+/g)].map((m) => Number(m[1]));
      const shift = Number(/translateX\(-(\d+)px\)/.exec(keyframes(css, "rs-bp-tuck"))?.[1]);
      // Drawn in, the snout is inside the narrowest part of the coil's outline (radius 28) even
      // when the coil has shrunk to 0.89, and the middle of the head is within one body width of
      // the center
      expect(Math.min(...xs)).toBe(37);
      expect(Math.max(...xs) - shift).toBeLessThan(28 * 0.89);
      expect((Math.min(...xs) + Math.max(...xs)) / 2 - shift).toBeLessThan(15);
      expect(Math.min(...xs) - shift).toBeGreaterThan(0);
      // The neck does not come out on the far side
      expect(15 - shift).toBeGreaterThan(-28 * 0.89);
    });

    it("FR-007: the coil tightens as the head is drawn in, and stays a ball for at least a third of the cycle", () => {
      const { css } = setup();
      expect(css).toContain(".rs-bp-b-ball .rs-bp-coil{animation:rs-bp-ball calc(5s ");
      expect(css).toContain(".rs-bp-coil{transform-origin:45px 52px}");
      const ball = keyframes(css, "rs-bp-ball");
      expect(stops(ball, "transform:rotate(0deg) scale(1)")).toEqual([0, 12, 94, 100]);
      expect(stops(ball, "transform:rotate(-16deg) scale(.92)")).toEqual([32, 66]);
      // A further small squeeze in the middle of the hold
      expect(stops(ball, "transform:rotate(-21deg) scale(.89)")).toEqual([48]);
      // The head is fully in from 28 % to 66 %
      const [inAt = 0, outAt = 0] = stops(
        keyframes(css, "rs-bp-tuck"),
        "transform:translateX(-36px)",
      );
      expect(outAt - inAt).toBeGreaterThanOrEqual(100 / 3);
      // It comes out more slowly (66 → 94 %) than it goes in (6 → 28 %)
      expect(94 - outAt).toBeGreaterThan(inAt - 6);
    });

    it("FR-008: the tongue does not come out and the head does not move forward", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-bp-b-ball [^{]*\.rs-bp-tg\{/);
      // The tongue is squashed away when nothing animates it
      expect(css).toMatch(/\.rs-bp-tg\{[^}]*transform:scaleX\(0\)\}/);
      // The head only ever moves inward
      expect(keyframes(css, "rs-bp-tuck")).not.toMatch(/translateX\([1-9.]/);
      expect(keyframes(css, "rs-bp-tuck")).not.toContain("rotate");
    });
  });

  describe("Behavior: Tongue flick", () => {
    it("FR-009: the forked tongue comes out briefly twice per cycle and does not stay out", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      const tongue = frame.querySelectorAll(".rs-bp-tg");
      expect(tongue.length).toBe(1);
      // Forked: one line that splits in two at its tip
      expect(tongue[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      // It starts at the tip of the snout, inside the outline of the head, which is drawn over it
      expect(tongue[0]?.getAttribute("d")).toMatch(/^M56 0h/);
      expect(tongue[0]?.nextElementSibling?.classList.contains("rs-bp-body")).toBe(true);
      expect(css).toContain(".rs-bp-b-tongue-flick .rs-bp-tg{animation:rs-bp-flick calc(4s ");
      const flick = keyframes(css, "rs-bp-flick");
      const hidden = stops(flick, "transform:scaleX(0)");
      expect(hidden).toEqual([0, 15, 33, 55, 73, 100]);
      expect(stops(flick, "transform:scaleX(1)")).toEqual([19, 27, 59, 67]);
      // Out for 2 × 18 % of the cycle
      expect(33 - 15 + (73 - 55)).toBeLessThan(40);
    });

    it("FR-009: the head stays outside the coil and the body does not tighten", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(".rs-bp-b-tongue-flick .rs-bp-hd{animation:rs-bp-scan calc(4s ");
      const scan = keyframes(css, "rs-bp-scan");
      // The head turns a little to either side of the point where the neck leaves the coil; it
      // never moves inward
      expect(scan).toBe(
        "0%,100%{transform:translateX(0) rotate(0deg)}25%{transform:translateX(1px) rotate(-6deg)}65%{transform:translateX(1px) rotate(6deg)}",
      );
      expect(css).toContain(".rs-bp-hd{transform-origin:33px 0px}");
      // Breathing only swells the coil; it never shrinks or turns it
      expect(css).toContain(".rs-bp-b-tongue-flick .rs-bp-coil{animation:rs-bp-breathe calc(2s ");
      expect(keyframes(css, "rs-bp-breathe")).toBe(
        "0%,100%{transform:scale(1)}50%{transform:scale(1.02)}",
      );
      expect(css).not.toMatch(/\.rs-bp-b-tongue-flick [^{]*\{animation:rs-bp-(tuck|ball) /);
    });

    it("the two behaviors share no motion", () => {
      const { css } = setup();
      const used = (behavior: string) =>
        [
          ...css.matchAll(
            new RegExp(`\\.rs-bp-b-${behavior} [^{]*\\{animation:(rs-bp-[a-z]+) `, "g"),
          ),
        ].map((m) => m[1]);
      expect(used("ball").sort()).toEqual(["rs-bp-ball", "rs-bp-tuck"]);
      expect(used("tongue-flick").sort()).toEqual(["rs-bp-breathe", "rs-bp-flick", "rs-bp-scan"]);
      // Every motion belongs to a behavior (there is no blink shared by all)
      expect(css.match(/animation:/g)?.length).toBe(5);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-011: Normal has a light brown edge and blotches and a dark brown ground", () => {
      const normal = colorsOf("normal");
      expect(normal.body).toBe("#c69453");
      expect(normal.blotch).toBe(normal.body);
      expect(normal.back).toBe("#3b281b");
      // The edge is neither near white nor near black
      expect(lightness(normal.body ?? "")).toBeGreaterThan(0x60 * 3);
      expect(lightness(normal.body ?? "")).toBeLessThan(0xd0 * 3);
    });

    it("FR-012: in mono, the edge, the dark ground and the tongue are ink, and the blotches and the eyes are paper", () => {
      const { frame, css } = setup({ variant: "mono" });
      for (const token of ["--rs-body", "--rs-back", "--rs-tongue", "--rs-pied"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-ink)");
      }
      for (const token of ["--rs-blotch", "--rs-eye"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
      // The line between neighboring turns is cut out too (it is painted with the blotch token)
      expect(css).toContain(".rs-bp-sm{stroke:var(--rs-blotch);stroke-width:1.2}");
      expect(frame.querySelectorAll(".rs-bp-coil .rs-bp-sm").length).toBe(1);
    });

    it.each(BALL_PYTHON_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: BallPythonMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-bp-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each color morph has a different edge color (Piebald keeps the colors of Normal)", () => {
      const body = new Map(BALL_PYTHON_INFO.morphs.map((m) => [m.id, colorsOf(m.id).body]));
      expect(body.get("piebald")).toBe(body.get("normal"));
      body.delete("piebald");
      expect(new Set(body.values()).size).toBe(body.size);
    });

    it("FR-014: Albino uses no black pigment, has near-white blotches on a yellow-gold ground and reddish eyes", () => {
      const albino = colorsOf("albino");
      for (const token of ["body", "back", "blotch", "eye", "tongue"]) {
        const hex = albino[token] ?? "";
        expect(Math.max(...channels(hex)), `${token} ${hex}`).toBeGreaterThan(0x90);
      }
      expect(Math.min(...channels(albino.blotch ?? ""))).toBeGreaterThan(0xe0);
      const [backRed = 0, backGreen = 0, backBlue = 0] = channels(albino.back ?? "");
      expect(backRed).toBeGreaterThan(backGreen);
      expect(backGreen).toBeGreaterThan(backBlue + 0x40);
      const [red = 0, green = 0, blue = 0] = channels(albino.eye ?? "");
      expect(red).toBeGreaterThan(green + 0x40);
      expect(red).toBeGreaterThan(blue + 0x40);
    });

    it("FR-015: only Piebald shows the milk-white stretches, over the pattern and under the line between the turns", () => {
      const colors = colorsOf("piebald");
      const { frame, css } = setup({ morph: "piebald" });
      // Hidden unless the morph is Piebald
      expect(css).toMatch(/\.rs-bp-pd\{stroke:var\(--rs-pied\);stroke-width:15;[^}]*opacity:0\}/);
      expect(css).toContain(".rs-bp-m-piebald .rs-bp-pd{opacity:1}");
      expect([...css.matchAll(/\.rs-bp-m-([a-z-]+)/g)].every((m) => m[1] === "piebald")).toBe(true);
      // As wide as the body, on the same center line, in two stretches
      const pied = frame.querySelector(".rs-bp-coil .rs-bp-pd");
      expect(pied?.getAttribute("d")).toBe(frame.querySelector(".rs-bp-bd")?.getAttribute("d"));
      expect(
        /stroke-dasharray:([\d. ]+);/.exec(/\.rs-bp-pd\{[^}]*\}/.exec(css)?.[0] ?? "")?.[1],
      ).toBe("17 79 33 300");
      expect(pied?.previousElementSibling?.classList.contains("rs-bp-back")).toBe(true);
      expect(pied?.nextElementSibling?.classList.contains("rs-bp-sm")).toBe(true);
      // The head is not inside the coil group, so it keeps its normal color and pattern
      expect(frame.querySelector(".rs-bp-hd .rs-bp-pd")).toBeNull();
      // Milk-white: light, slightly warm, not pure white. The other colors are those of Normal
      const [red = 0, green = 0, blue = 0] = channels(colors.pied ?? "");
      expect(Math.min(red, green, blue)).toBeGreaterThan(0xc0);
      expect(red).toBeGreaterThan(blue);
      expect(colors.pied).not.toBe("#ffffff");
      expect(colors.back).toBe("#3b281b");
    });

    it("FR-016: Banana has a lighter, lavender-toned ground and yellow-orange blotches", () => {
      const normal = colorsOf("normal");
      const banana = colorsOf("banana");
      expect(lightness(banana.back ?? "")).toBeGreaterThan(lightness(normal.back ?? "") + 0x100);
      const [backRed = 0, backGreen = 0, backBlue = 0] = channels(banana.back ?? "");
      // Lavender: green is the weakest channel
      expect(backGreen).toBeLessThan(backRed);
      expect(backGreen).toBeLessThan(backBlue);
      const [red = 0, green = 0, blue = 0] = channels(banana.blotch ?? "");
      expect(red).toBeGreaterThan(green);
      expect(green).toBeGreaterThan(blue + 0x40);
    });

    it("FR-016: Pastel has brighter, yellower blotches than Normal on a ground that stays dark, and paler eyes", () => {
      const normal = colorsOf("normal");
      const pastel = colorsOf("pastel");
      expect(lightness(pastel.blotch ?? "")).toBeGreaterThan(lightness(normal.blotch ?? ""));
      const [red = 0, green = 0, blue = 0] = channels(pastel.blotch ?? "");
      const [normalRed = 0, normalGreen = 0] = channels(normal.blotch ?? "");
      // Yellower: green is closer to red than in Normal
      expect(red - green).toBeLessThan(normalRed - normalGreen);
      expect(green).toBeGreaterThan(blue + 0x60);
      expect(Math.max(...channels(pastel.back ?? ""))).toBeLessThan(0x50);
      expect(lightness(pastel.eye ?? "")).toBeGreaterThan(lightness(normal.eye ?? "") + 0x100);
    });

    it("FR-017: Mojave has a ground at least as dark as Normal, yellowish-brown blotches and a cream edge", () => {
      const normal = colorsOf("normal");
      const mojave = colorsOf("mojave");
      expect(lightness(mojave.back ?? "")).toBeLessThanOrEqual(lightness(normal.back ?? ""));
      expect(lightness(mojave.body ?? "")).toBeGreaterThan(lightness(mojave.blotch ?? ""));
      const [red = 0, green = 0, blue = 0] = channels(mojave.blotch ?? "");
      expect(red).toBeGreaterThan(green);
      expect(green).toBeGreaterThan(blue + 0x40);
    });

    it("FR-018: a morph changes only colors (and the Piebald stretches): the artwork and the motion are the same", () => {
      const shape = (morph: BallPythonMorph) => {
        const { frame, css } = setup({ morph });
        const art = [...(frame.querySelector("svg")?.children ?? [])]
          .filter((child) => child.tagName.toLowerCase() !== "style")
          .map((child) => child.outerHTML)
          .join("");
        document.body.innerHTML = "";
        return art + css;
      };
      const normal = shape("normal");
      for (const morph of BALL_PYTHON_INFO.morphs) expect(shape(morph.id)).toBe(normal);
    });

    it("the color prop replaces the edge color in every morph", () => {
      for (const morph of BALL_PYTHON_INFO.morphs) {
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
      }
    });
  });
});
