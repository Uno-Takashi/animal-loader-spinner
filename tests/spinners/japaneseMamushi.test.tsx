import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { JAPANESE_MAMUSHI_INFO, JapaneseMamushiSpinner } from "../../src/spinners/JapaneseMamushi";
import type {
  JapaneseMamushiBehavior,
  JapaneseMamushiMorph,
} from "../../src/spinners/JapaneseMamushi";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/028-japanese-mamushi/spec.md that can be verified from the structure.
// The look (outline, colors, impression of the motion) is verified with the videos and stills
// attached to the PR.

function setup(props: Parameters<typeof JapaneseMamushiSpinner>[0] = {}) {
  render(<JapaneseMamushiSpinner {...props} />);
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

const TOKENS = ["body", "blotch", "core", "eye", "tongue", "leaf"] as const;

/** The colors of the tokens of a morph, in the color variant. */
function colorsOf(morph: JapaneseMamushiMorph): Record<string, string> {
  const { frame } = setup({ morph });
  const colors = Object.fromEntries(
    TOKENS.map((token) => [token, frame.style.getPropertyValue(`--rs-${token}`)]),
  );
  document.body.innerHTML = "";
  return colors;
}

/** Every coordinate pair written in a path (absolute commands only). */
function points(d: string): [number, number][] {
  return [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}

/** The top-level groups and shapes of the artwork, without the style element. */
function layers(frame: HTMLElement): Element[] {
  return [...(frame.querySelector("svg")?.children ?? [])].filter(
    (child) => child.tagName.toLowerCase() !== "style",
  );
}

describe("Japanese mamushi", () => {
  it("the species id is japanese-mamushi and the spec is 028", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("japanese-mamushi");
    expect(JAPANESE_MAMUSHI_INFO.id).toBe("japanese-mamushi");
    expect(JAPANESE_MAMUSHI_INFO.scientificName).toBe("Gloydius blomhoffii");
    expect(JAPANESE_MAMUSHI_INFO.spec).toBe("028-japanese-mamushi");
  });

  it("follows the conventions shared by all species (the cycles are 4, 4 and 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "jm", JAPANESE_MAMUSHI_INFO);
    expect(JAPANESE_MAMUSHI_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 4, 6]);
  });

  it('the default behavior is "Vibrate the tail" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("tail-vibrate");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-jm-b-tail-vibrate")).toBe(true);
    expect(svg?.classList.contains("rs-jm-m-normal")).toBe(true);
  });

  it.each(JAPANESE_MAMUSHI_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: JapaneseMamushiBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-jm-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "strike" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("tail-vibrate");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  it("every behavior and every morph has a Japanese and an English name", () => {
    for (const behavior of JAPANESE_MAMUSHI_INFO.behaviors) {
      expect(behavior.nameJa.length).toBeGreaterThan(0);
      expect(behavior.nameEn).toMatch(/^[\x20-\x7e]+$/);
      expect(behavior.descriptionJa.length).toBeGreaterThan(0);
      expect(behavior.descriptionEn).toMatch(/^[\x20-\x7e]+$/);
    }
    for (const morph of JAPANESE_MAMUSHI_INFO.morphs) {
      expect(morph.nameJa.length).toBeGreaterThan(0);
      expect(morph.nameEn).toMatch(/^[\x20-\x7e]+$/);
    }
  });

  describe("Shape", () => {
    it("FR-001: the body is one line that runs along the ground, folds back and returns on top of itself; the neck is under the coil and the head is over it", () => {
      const { frame } = setup();
      const coil = frame.querySelector(".rs-jm-coil .rs-jm-bd")?.getAttribute("d") ?? "";
      // One continuous line: to the right at y = 82, a half turn of radius 9, back to the left at
      // y = 64 (one body thickness higher)
      expect(coil).toBe("M32 82H72A9 9 0 0 0 72 64H42");
      // Tail, tail tip, neck, coil, head, lying leaves, two falling leaves: in this order
      const order = layers(frame).map((layer) => layer.classList[0]);
      expect(order).toEqual([
        "rs-jm-body",
        "rs-jm-tt",
        "rs-jm-up",
        "rs-jm-coil",
        "rs-jm-up",
        "rs-jm-lf",
        "rs-jm-fl",
        "rs-jm-fl",
      ]);
      const [neck, head] = [...frame.querySelectorAll(".rs-jm-up")];
      expect(neck?.querySelector(".rs-jm-hd")).toBeNull();
      expect(head?.querySelector(".rs-jm-hd")).not.toBeNull();
      // The head faces right: the snout is the rightmost point of the head, and the neck rises
      // from the left end of the upper row
      const outline = frame.querySelector(".rs-jm-hd path.rs-jm-body")?.getAttribute("d") ?? "";
      expect(Math.max(...points(outline).map(([x]) => x))).toBe(91);
      expect(neck?.querySelector("path.rs-jm-body")?.getAttribute("d")).toMatch(/^M33 64C/);
    });

    it("FR-002: the body is stout, and the tail is short, thinner than the body and ends in one point", () => {
      const { frame, css } = setup();
      const thickness = Number(
        /\.rs-jm-bd\{stroke:var\(--rs-body\);stroke-width:([\d.]+)\}/.exec(css)?.[1],
      );
      expect(thickness).toBe(18);
      // The lower row runs from x = 32 - 9 to the outside of the fold at x = 72 + 9 + 9
      const length = 72 + 18 - (32 - 9);
      expect(thickness / length).toBeGreaterThan(1 / 4);
      // The free part of the tail: one closed shape, no circle (no rattle, no thickened tip)
      const tip = frame.querySelector(".rs-jm-tt");
      expect(tip?.children.length).toBe(1);
      const d = tip?.querySelector("path")?.getAttribute("d") ?? "";
      expect(d).toMatch(/^M22 75\.4C.*Z$/);
      expect(d.match(/M/g)?.length).toBe(1);
      const all = points(d);
      // Where it leaves the coil it is thinner than the body, and it narrows to a single point
      // at its far end (the leftmost anchor is where the upper and the lower edge meet)
      const baseThickness = 90.6 - 75.4;
      expect(baseThickness).toBeLessThan(thickness);
      expect(d).toContain("C6 77 5 75.5 4.2 73.5C3.6 78 5 83.5 8.5 86.5");
      // Short: shorter than a third of the coil
      const reach = 22 - Math.min(...all.map(([x]) => x));
      expect(reach).toBeLessThan(length / 3);
      expect(frame.querySelectorAll(".rs-jm-tt circle, .rs-jm-tt ellipse").length).toBe(0);
    });

    it("FR-003: the head is a wedge: deep at the back of the jaw, shallow at the snout, and deeper than the neck", () => {
      const { frame } = setup();
      const outline = frame.querySelector(".rs-jm-hd path.rs-jm-body")?.getAttribute("d") ?? "";
      expect(outline).toBe(
        "M60 23.5C63 18 71 16.5 78 19.5L88 24.5C91 26 91 29.5 88.5 30.8L75 36.5C69 39 62 38 59.5 33.5Z",
      );
      // Depth at the jaw (the anchors above and below the eye), at the snout, and of the neck
      // where it meets the head (the back edge of the head)
      const jaw = 36.5 - 19.5;
      const snout = 30.8 - 24.5;
      const neck = Math.hypot(60 - 59.5, 33.5 - 23.5);
      expect(jaw / neck).toBeGreaterThanOrEqual(1.5);
      expect(snout).toBeLessThan(jaw / 2);
      // One closed shape: the mouth is closed
      expect(outline.match(/M/g)?.length).toBe(1);
    });

    it("FR-004: the pupil is a vertical slit in a round eye that nothing covers or animates", () => {
      const { frame, css } = setup();
      const eye = frame.querySelector("circle.rs-jm-eye");
      const pupil = frame.querySelector("ellipse.rs-jm-pu");
      expect(frame.querySelectorAll(".rs-jm-eye").length).toBe(1);
      expect(pupil?.getAttribute("cx")).toBe(eye?.getAttribute("cx"));
      expect(pupil?.getAttribute("cy")).toBe(eye?.getAttribute("cy"));
      const rx = Number(pupil?.getAttribute("rx"));
      const ry = Number(pupil?.getAttribute("ry"));
      expect(ry).toBeGreaterThan(rx * 2.5);
      expect(ry).toBeLessThan(Number(eye?.getAttribute("r")));
      // The pupil is drawn directly over the eye; no shape in the body color follows it
      expect(eye?.nextElementSibling).toBe(pupil);
      expect(pupil?.nextElementSibling?.classList.contains("rs-jm-body") ?? false).toBe(false);
      expect(css).not.toMatch(/\.rs-jm-(eye|pu)\{[^}]*(animation|transform|opacity)/);
      expect(css).not.toMatch(/blink|lid/);
    });

    it("FR-005: there is one pit between the eye and the tip of the snout, lower than the eye, and a dark stripe runs back from the eye", () => {
      const { frame, css } = setup();
      const eye = frame.querySelector("circle.rs-jm-eye");
      const pits = frame.querySelectorAll("circle.rs-jm-dk");
      expect(pits.length).toBe(1);
      const pitX = Number(pits[0]?.getAttribute("cx"));
      expect(pitX).toBeGreaterThan(
        Number(eye?.getAttribute("cx")) + Number(eye?.getAttribute("r")),
      );
      expect(pitX).toBeLessThan(91);
      expect(Number(pits[0]?.getAttribute("cy"))).toBeGreaterThan(Number(eye?.getAttribute("cy")));
      expect(Number(pits[0]?.getAttribute("r"))).toBeLessThan(Number(eye?.getAttribute("r")));
      // The stripe starts just behind the eye and runs back and down toward the corner of the jaw
      const stripe = frame.querySelector(".rs-jm-hd .rs-jm-st")?.getAttribute("d") ?? "";
      expect(stripe).toBe("M74.6 27.2L63.5 32.3");
      expect(css).toContain(".rs-jm-st{stroke:var(--rs-blotch);stroke-width:3}");
    });

    it("FR-006: a row of round blotches runs along the body, each with a dark rim, a lighter middle and a dark center spot", () => {
      const { frame, css } = setup();
      const lines = [...frame.querySelectorAll(".rs-jm-coil path.rs-jm-ln")];
      expect(lines.map((line) => line.classList[1])).toEqual([
        "rs-jm-bd",
        "rs-jm-c1",
        "rs-jm-c2",
        "rs-jm-c3",
        "rs-jm-sm",
      ]);
      // The three dotted lines lie on the center line of the body (a little shorter than it)
      const coins = lines[1]?.getAttribute("d");
      expect(coins).toBe("M32 82H72A9 9 0 0 0 72 64H47");
      expect(lines[2]?.getAttribute("d")).toBe(coins);
      expect(lines[3]?.getAttribute("d")).toBe(coins);
      // Round dots (zero-length dashes with round caps), one every 15.3: rim, middle, center
      expect(css).toContain(".rs-jm-ln{fill:none;stroke-linecap:round;stroke-linejoin:round}");
      expect(css).toContain(
        ".rs-jm-c1{stroke:var(--rs-blotch);stroke-width:13;stroke-dasharray:0 15.3}",
      );
      expect(css).toContain(
        ".rs-jm-c2{stroke:var(--rs-core);stroke-width:8.6;stroke-dasharray:0 15.3}",
      );
      expect(css).toContain(
        ".rs-jm-c3{stroke:var(--rs-blotch);stroke-width:2.8;stroke-dasharray:0 15.3}",
      );
      // The line is 40 + 9π + 25 ≈ 93.3 long, so at one dot every 15.3 it carries 7 dots. The
      // widest dot (the rim, 13) is narrower than the spacing, so the dots do not touch each
      // other, and narrower than the body, so they fit inside it
      const body = Number(/\.rs-jm-bd\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]);
      expect(body).toBeGreaterThan(13);
      // The neck carries smaller blotches of the same kind
      const nape = [...frame.querySelectorAll(".rs-jm-up path.rs-jm-ln")].slice(0, 2);
      expect(nape.map((line) => line.classList[1])).toEqual(["rs-jm-n1", "rs-jm-n2"]);
      expect(nape[0]?.getAttribute("d")).toBe(nape[1]?.getAttribute("d"));
    });

    it("FR-011: no rattle, hood, fangs, open mouth, eyelids, limbs or prey", () => {
      const { frame, css } = setup();
      expect(css).not.toMatch(/rattle|hood|fang|mouth|venom|strike|prey|leg|limb|lure/);
      // The only circle shapes are the eye, its pupil and the pit
      expect(frame.querySelectorAll("circle").length).toBe(2);
      expect(frame.querySelectorAll("ellipse").length).toBe(1);
      // The head holds the tongue, its outline, the line under the jaw, the stripe, the eye, the
      // pupil and the pit: nothing else
      expect(frame.querySelector(".rs-jm-hd")?.children.length).toBe(7);
      // The neck holds its outline and the two lines of its blotches (no hood)
      expect(frame.querySelectorAll(".rs-jm-up")[0]?.children.length).toBe(3);
      expect(frame.querySelector(".rs-jm-coil")?.children.length).toBe(5);
      expect(layers(frame).length).toBe(8);
    });

    it("FR-011: the tongue is dark brown, not pink or red, and the tail tip has no color of its own", () => {
      const [red = 0, green = 0, blue = 0] = channels(colorsOf("normal").tongue ?? "");
      const { frame } = setup();
      expect(red).toBeLessThan(0x80);
      expect(red - green).toBeLessThan(0x40);
      expect(red - blue).toBeLessThan(0x40);
      // The tail is painted with the body color only
      const tail = frame.querySelector(".rs-jm-tt path");
      expect([...(tail?.classList ?? [])]).toEqual(["rs-jm-body"]);
    });

    it("FR-011: the only colors are the body, the blotches, their middles, the eye, the tongue and the leaves", () => {
      const tokens = new Set([...setup().css.matchAll(/var\(--rs-([a-z]+)\)/g)].map((m) => m[1]));
      tokens.delete("speed");
      expect([...tokens].sort()).toEqual([...TOKENS].sort());
    });
  });

  describe("Behavior: Vibrate the tail", () => {
    it("FR-007: the tail tip shakes rapidly in two bursts per cycle and is still between them", () => {
      const { css } = setup();
      // The burst lasts 2 seconds including its rest, so it happens twice in the 4-second cycle
      expect(css).toContain(".rs-jm-b-tail-vibrate .rs-jm-tt{animation:rs-jm-buzz calc(2s ");
      expect(css).toContain(".rs-jm-tt{transform-origin:20px 84.5px}");
      const buzz = keyframes(css, "rs-jm-buzz");
      expect(stops(buzz, "transform:rotate(0deg)")).toEqual([0, 12, 64, 100]);
      const up = stops(buzz, "transform:rotate(12deg)");
      const down = stops(buzz, "transform:rotate(-8deg)");
      expect(up.length).toBe(13);
      expect(down.length).toBe(12);
      // Up and down alternate every 2 % of 2 seconds (25 strokes in about a second)
      const strokes = [...up, ...down].sort((a, b) => a - b);
      expect(strokes[0]).toBe(14);
      expect(strokes.at(-1)).toBe(62);
      strokes.slice(1).forEach((stop, i) => expect(stop - (strokes[i] ?? 0)).toBe(2));
      up.forEach((stop) => expect(down).not.toContain(stop));
      // Still for almost half of each 2 seconds
      expect(12 + (100 - 64)).toBeGreaterThanOrEqual(45);
    });

    it("FR-007: the head and the neck rise and draw back together while the tail shakes, and settle again", () => {
      const { frame, css } = setup();
      expect(css).toContain(".rs-jm-b-tail-vibrate .rs-jm-up{animation:rs-jm-rear calc(4s ");
      expect(frame.querySelectorAll(".rs-jm-up").length).toBe(2);
      // They turn about the base of the neck, which is under the coil
      expect(css).toContain(".rs-jm-up{transform-origin:40px 60px}");
      const rear = keyframes(css, "rs-jm-rear");
      expect(rear).toBe(
        "0%,94%,100%{transform:rotate(0deg)}9%,32%{transform:rotate(-5deg)}46%{transform:rotate(-3deg)}62%,82%{transform:rotate(-8deg)}",
      );
      // Raised for the whole of both bursts (the tail shakes from 6 % to 32 % and from 56 % to
      // 82 % of the cycle), further in the second; between them it eases a little but stays up
      expect(stops(rear, "transform:rotate(-5deg)")).toEqual([9, 32]);
      expect(stops(rear, "transform:rotate(-8deg)")).toEqual([62, 82]);
      expect(stops(rear, "transform:rotate(-3deg)")).toEqual([46]);
      // Only ever backward (counterclockwise for a head that faces right): no lunge, no strike
      expect(rear).not.toMatch(/rotate\([1-9]/);
      expect(rear).not.toContain("translate");
    });

    it("FR-008: the tongue stays in and no leaves are shown", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-jm-b-tail-vibrate [^{]*\.rs-jm-(tg|lf|fl|leaf)/);
      expect(css).toMatch(/\.rs-jm-tg\{[^}]*transform:scaleX\(0\)\}/);
      expect(css).toContain(".rs-jm-ch,.rs-jm-lf,.rs-jm-fl{opacity:0}");
    });
  });

  describe("Behavior: Tongue flick", () => {
    it("FR-009: the forked tongue comes out briefly twice per cycle and does not stay out", () => {
      const { frame, css } = setup({ behavior: "tongue-flick" });
      const tongue = frame.querySelectorAll(".rs-jm-tg");
      expect(tongue.length).toBe(1);
      // Forked: one line that splits in two at its tip
      expect(tongue[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      // It starts inside the snout; the outline of the head is drawn over its base
      expect(tongue[0]?.getAttribute("d")).toMatch(/^M89 27\.7h/);
      expect(tongue[0]?.nextElementSibling?.classList.contains("rs-jm-body")).toBe(true);
      expect(css).toContain(".rs-jm-b-tongue-flick .rs-jm-tg{animation:rs-jm-flick calc(4s ");
      const flick = keyframes(css, "rs-jm-flick");
      expect(stops(flick, "transform:rotate(0deg) scaleX(0)")).toEqual([0, 15, 33, 55, 73, 100]);
      expect(stops(flick, "transform:rotate(-14deg) scaleX(1)")).toEqual([19, 59]);
      expect(stops(flick, "transform:rotate(-8deg) scaleX(1)")).toEqual([27, 67]);
      // Out for 2 x 18 % of the cycle
      expect(33 - 15 + (73 - 55)).toBeLessThan(40);
    });

    it("FR-009: the head tilts slowly and the tail does not move", () => {
      const { css } = setup({ behavior: "tongue-flick" });
      expect(css).toContain(".rs-jm-b-tongue-flick .rs-jm-hd{animation:rs-jm-nod calc(4s ");
      expect(keyframes(css, "rs-jm-nod")).toBe(
        "0%,100%{transform:rotate(0deg)}25%{transform:rotate(-4deg)}65%{transform:rotate(3deg)}",
      );
      expect(css).not.toMatch(/\.rs-jm-b-tongue-flick [^{]*\.rs-jm-(tt|up|lf|fl|coil)/);
    });
  });

  describe("Behavior: Ambush among fallen leaves", () => {
    it("FR-010: the head lies low on the coil for the whole cycle (a static rule, not a motion)", () => {
      const { css } = setup({ behavior: "ambush" });
      expect(css).toContain(".rs-jm-b-ambush .rs-jm-up{transform:translate(3px,22px)}");
      expect(css).toContain(".rs-jm-b-ambush .rs-jm-hd{transform:rotate(7deg)}");
      // Lowered by 22, the underside of the jaw (y = 36.5 to 39) is below the top of the upper
      // row (y = 55): the head rests on the coil, and a line sets it off from the coil
      expect(36.5 + 22).toBeGreaterThan(64 - 9);
      expect(css).toContain(".rs-jm-b-ambush .rs-jm-ch,.rs-jm-b-ambush .rs-jm-lf{opacity:1}");
      // Neither the head nor the neck moves in this behavior
      expect(css).not.toMatch(/\.rs-jm-b-ambush \.rs-jm-(up|hd)\{animation/);
    });

    it("FR-010: three leaves lie on and around the snake, and two more drift down and settle", () => {
      const { frame, css } = setup({ behavior: "ambush" });
      expect(frame.querySelectorAll(".rs-jm-lf path.rs-jm-leaf").length).toBe(3);
      const falling = frame.querySelectorAll(".rs-jm-fl");
      expect(falling.length).toBe(2);
      falling.forEach((leaf) => expect(leaf.querySelectorAll("path.rs-jm-leaf").length).toBe(1));
      expect(css).toContain(".rs-jm-b-ambush .rs-jm-fl{animation:rs-jm-fall calc(6s ");
      // The second leaf is half a cycle behind the first
      expect(css).toContain(".rs-jm-b-ambush .rs-jm-f2{animation-delay:calc(-3s ");
      const fall = keyframes(css, "rs-jm-fall");
      // It appears above its resting place, comes down, lies there, and fades out in place
      expect(fall).toMatch(/^0%\{opacity:0;transform:translate\(-6px,-64px\) rotate\(-50deg\)\}/);
      expect(stops(fall, "opacity:1;transform:translate(0,0) rotate(0deg)")).toEqual([75, 92]);
      expect(fall).toMatch(/100%\{opacity:0;transform:translate\(0,0\) rotate\(0deg\)\}$/);
      // Only ever downward: every height on the way is above the resting place
      const heights = [...fall.matchAll(/translate\(-?[\d.]+(?:px)?,(-?[\d.]+)(?:px)?\)/g)].map(
        (m) => Number(m[1]),
      );
      expect(heights).toEqual([-64, -40, -16, 0, 0]);
      // Each leaf turns about its own resting place
      const places = [...falling].map((leaf) =>
        /translate\(([\d.]+) ([\d.]+)\)/.exec(
          leaf.querySelector("path")?.getAttribute("transform") ?? "",
        ),
      );
      expect(css).toContain(`.rs-jm-f1{transform-origin:${places[0]?.[1]}px ${places[0]?.[2]}px}`);
      expect(css).toContain(`.rs-jm-f2{transform-origin:${places[1]?.[1]}px ${places[1]?.[2]}px}`);
    });

    it("FR-010: only the sides move with each breath; the tail does not vibrate and the tongue stays in", () => {
      const { css } = setup({ behavior: "ambush" });
      expect(css).toContain(".rs-jm-b-ambush .rs-jm-coil{animation:rs-jm-breathe calc(3s ");
      expect(keyframes(css, "rs-jm-breathe")).toBe(
        "0%,100%{transform:scale(1)}50%{transform:scale(1.02,1.035)}",
      );
      // It swells from the ground up
      expect(css).toContain(".rs-jm-coil{transform-origin:57px 91px}");
      expect(css).not.toMatch(/\.rs-jm-b-ambush [^{]*\.rs-jm-(tt|tg)/);
    });

    it("the three behaviors share no motion", () => {
      const { css } = setup();
      const used = (behavior: string) =>
        [
          ...css.matchAll(
            new RegExp(`\\.rs-jm-b-${behavior} [^{]*\\{animation:(rs-jm-[a-z]+) `, "g"),
          ),
        ].map((m) => m[1]);
      expect(used("tail-vibrate").sort()).toEqual(["rs-jm-buzz", "rs-jm-rear"]);
      expect(used("tongue-flick").sort()).toEqual(["rs-jm-flick", "rs-jm-nod"]);
      expect(used("ambush").sort()).toEqual(["rs-jm-breathe", "rs-jm-fall"]);
      // Every motion belongs to a behavior (there is no blink shared by all)
      expect(css.match(/animation:/g)?.length).toBe(6);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: Normal has a yellowish-brown body, dark-rimmed blotches with brown middles, a pale eye and russet leaves", () => {
      const normal = colorsOf("normal");
      expect(normal.body).toBe("#b9915e");
      expect(normal.blotch).toBe("#3d2b1f");
      expect(normal.core).toBe("#8a6542");
      // The middle of a blotch is darker than the body and lighter than its rim
      expect(lightness(normal.core ?? "")).toBeLessThan(lightness(normal.body ?? ""));
      expect(lightness(normal.core ?? "")).toBeGreaterThan(lightness(normal.blotch ?? ""));
      // The body is neither near white nor near black
      expect(lightness(normal.body ?? "")).toBeGreaterThan(0x60 * 3);
      expect(lightness(normal.body ?? "")).toBeLessThan(0xd0 * 3);
      // The eye is lighter than the body, and the pupil (the tongue color) is darker
      expect(lightness(normal.eye ?? "")).toBeGreaterThan(lightness(normal.body ?? ""));
      expect(lightness(normal.tongue ?? "")).toBeLessThan(lightness(normal.body ?? ""));
      expect(normal.leaf).not.toBe(normal.body);
    });

    it("FR-013: in mono, the body, the middles of the blotches, the pupil, the tongue and the leaves are ink; the rims, the stripe, the pit and the eye are paper", () => {
      const { frame, css } = setup({ variant: "mono" });
      for (const token of ["--rs-body", "--rs-core", "--rs-tongue", "--rs-leaf"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-ink)");
      }
      for (const token of ["--rs-blotch", "--rs-eye"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-paper)");
      }
      // The lines that set overlapping parts apart are painted with the eye token, which stays
      // paper in every morph: between the two rows of the coil, under the jaw, and around each leaf
      expect(css).toContain(".rs-jm-sm{stroke:var(--rs-eye);stroke-width:1.3}");
      expect(frame.querySelectorAll(".rs-jm-sm").length).toBe(2);
      expect(css).toMatch(/\.rs-jm-leaf\{fill:var\(--rs-leaf\);stroke:var\(--rs-eye\);/);
      expect(css).toContain(".rs-jm-pu{fill:var(--rs-tongue)}");
    });

    it.each(JAPANESE_MAMUSHI_INFO.morphs.map((m) => [m.id] as const))(
      "morph %s can be selected",
      (morph: JapaneseMamushiMorph) => {
        const { frame, svg } = setup({ morph });
        expect(frame.getAttribute("data-morph")).toBe(morph);
        expect(svg?.classList.contains(`rs-jm-m-${morph}`)).toBe(true);
        expect(frame.style.getPropertyValue("--rs-body")).toMatch(/^#[0-9a-f]{6}$/);
      },
    );

    it("each morph has a different body color", () => {
      const body = JAPANESE_MAMUSHI_INFO.morphs.map((m) => colorsOf(m.id).body);
      expect(new Set(body).size).toBe(body.length);
    });

    it("FR-014: Red is clearly redder than Normal and keeps the pattern", () => {
      const normal = colorsOf("normal");
      const red = colorsOf("red");
      const [normalRed = 0, normalGreen = 0] = channels(normal.body ?? "");
      const [r = 0, g = 0, b = 0] = channels(red.body ?? "");
      expect(r - g).toBeGreaterThan(normalRed - normalGreen + 0x20);
      expect(g).toBeGreaterThan(b);
      // Rim, middle and body are still three different shades
      expect(lightness(red.blotch ?? "")).toBeLessThan(lightness(red.core ?? ""));
      expect(lightness(red.core ?? "")).toBeLessThan(lightness(red.body ?? ""));
      // The tongue and the leaves are those of Normal
      expect(red.tongue).toBe(normal.tongue);
      expect(red.leaf).toBe(normal.leaf);
    });

    it("FR-015: Melanistic is dark all over without pure black, its blotches are nearly the body color, and in mono they are not cut out", () => {
      const melanistic = colorsOf("melanistic");
      const body = channels(melanistic.body ?? "");
      expect(Math.max(...body)).toBeLessThan(0x50);
      expect(Math.min(...body)).toBeGreaterThan(0x30);
      // The middles are the body color (they point at the body token); the rims are a shade darker
      // (less than 0x20 per channel)
      expect(melanistic.core).toBe("var(--rs-body)");
      const rim = channels(melanistic.blotch ?? "");
      body.forEach((channel, i) => {
        expect(channel - (rim[i] ?? 0)).toBeGreaterThan(0);
        expect(channel - (rim[i] ?? 0)).toBeLessThan(0x20);
      });
      expect(Math.min(...rim)).toBeGreaterThan(0x20);
      // In color the eye is duller than in Normal, but still lighter than the body
      expect(lightness(melanistic.eye ?? "")).toBeLessThan(lightness(colorsOf("normal").eye ?? ""));
      expect(lightness(melanistic.eye ?? "")).toBeGreaterThan(lightness(melanistic.body ?? ""));
      const { frame } = setup({ morph: "melanistic", variant: "mono" });
      for (const token of ["--rs-body", "--rs-blotch", "--rs-core"]) {
        expect(frame.style.getPropertyValue(token), token).toBe("var(--rs-ink)");
      }
      // The eye is still cut out, and so are the thin lines between overlapping parts
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
    });

    it("FR-016: a morph changes only colors: the artwork and the motion are the same", () => {
      const shape = (morph: JapaneseMamushiMorph) => {
        const { frame, css } = setup({ morph });
        const art = layers(frame)
          .map((layer) => layer.outerHTML)
          .join("");
        document.body.innerHTML = "";
        return art + css;
      };
      const normal = shape("normal");
      for (const morph of JAPANESE_MAMUSHI_INFO.morphs) expect(shape(morph.id)).toBe(normal);
      // No rule depends on the morph
      expect(setup().css).not.toContain(".rs-jm-m-");
    });

    it("the color prop replaces the body color in every morph, and nothing keeps the morph's own body color", () => {
      for (const morph of JAPANESE_MAMUSHI_INFO.morphs) {
        document.body.innerHTML = "";
        const own = setup({ morph: morph.id }).frame.style.getPropertyValue("--rs-body");
        document.body.innerHTML = "";
        const { frame } = setup({ morph: morph.id, color: "#123456" });
        expect(frame.style.getPropertyValue("--rs-body"), morph.id).toBe("#123456");
        // A token that is the body's color points at the body token: none repeats its hex
        const tokens = (frame.getAttribute("style") ?? "").match(/--rs-[a-z]+(?=:)/g) ?? [];
        expect(tokens.length, morph.id).toBeGreaterThan(3);
        for (const token of tokens) {
          expect(frame.style.getPropertyValue(token), `${morph.id} ${token}`).not.toBe(own);
        }
      }
      // FR-015: the middles of the Melanistic blotches are still the body's color
      document.body.innerHTML = "";
      const melanistic = setup({ morph: "melanistic", color: "#123456" }).frame.style;
      expect(melanistic.getPropertyValue("--rs-core")).toBe("var(--rs-body)");
    });
  });
});
