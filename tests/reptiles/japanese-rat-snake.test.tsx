import { describe, expect, it } from "vitest";
import {
  JAPANESE_RAT_SNAKE_INFO,
  JapaneseRatSnakeSpinner,
} from "../../src/reptiles/japanese-rat-snake";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, keyframes, spinnerSetup } from "../helpers";
import { type Point, distance, moments, painter, poseOf, quantity, strokesOf } from "../pose";

// The requirements in specs/018-japanese-rat-snake/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the videos and
// stills attached to the PR.

const setup = spinnerSetup(JapaneseRatSnakeSpinner);

/**
 * For the body lines on the track, the width and the length from the head backward
 * (`--rs-jr-o`). In the order written in the CSS (from the tail tip).
 */
function taper(css: string): { width: number; length: number }[] {
  return [...css.matchAll(/\.rs-jr-t\d+\{stroke-width:([\d.]+);--rs-jr-o:([\d.]+)px\}/g)].map(
    (m) => ({ width: Number(m[1]), length: Number(m[2]) }),
  );
}

/** The sum of the numbers in a `stroke-dasharray` (the period of the dash pattern). */
function period(css: string, name: string): number {
  const list = new RegExp(`\\.rs-jr-${name}\\{stroke-dasharray:([\\d. ]+);`).exec(css)?.[1] ?? "";
  return list.split(" ").reduce((sum, n) => sum + Number(n), 0);
}

const PARTS = {
  body: [".rs-jr-body", ".rs-jr-ln:not(.rs-jr-pt)"],
  stripes: [".rs-jr-s1", ".rs-jr-s3", ".rs-jr-streak"], // and the streak behind the eye
  split: [".rs-jr-s2", ".rs-jr-s4"], // what lies along the middle of each dark line
  eye: [".rs-jr-eye"],
  tongue: [".rs-jr-tongue"],
};
/** How opaque each part a selector finds is. */
function opacities(frame: HTMLElement, selector: string): number[] {
  const pose = poseOf(frame);
  return pose.all(selector).map((part) => pose.opacity(part, "rest"));
}
/** The trunk has colors of its own. */
const TREE = { bark: [".rs-jr-bark"], edges: [".rs-jr-rim", ".rs-jr-mk"] };

describe("Japanese rat snake", () => {
  describeSpinnerContract(JapaneseRatSnakeSpinner, JAPANESE_RAT_SNAKE_INFO, {
    spec: "018-japanese-rat-snake",
    scientificName: "Elaphe climacophora",
    behaviors: { climb: 4, slither: 4 },
    morphs: ["normal", "albino", "juvenile"],
    primary: "body",
    secondary: "stripe",
    paper: ["stripe", "eye", "bark"],
    paperOf: { albino: ["eye", "bark"] },
    unread: ".rs-jr-head", // on an offset-path
    // The body is dashes of a line that is longer than the frame, see FR-017, and all that is left in slither.
    // At the seam it has moved up the line by one pair of bends, and the line down by as much, see FR-003
    leavesFrame: ".rs-jr-ln,.rs-jr-b-slither",
    jumps: ".rs-jr-run,.rs-jr-ln",
  });

  describe("Shape", () => {
    it("FR-005: the body, the pattern and the head share one track", () => {
      const { frame, css } = setup();
      const onTrack = [...frame.querySelectorAll(".rs-jr-ln")];
      expect(onTrack.length).toBeGreaterThanOrEqual(10);
      const track = onTrack[0]?.getAttribute("d") ?? "";
      // An open path (the snake is not a ring)
      expect(track.endsWith("Z")).toBe(false);
      for (const line of onTrack) {
        expect(line.getAttribute("d")).toBe(track);
        // Four bend pairs, each 100 long
        expect(line.getAttribute("pathLength")).toBe("400");
      }
      // The head rides on the same track
      expect(css).toContain(`.rs-jr-head{offset-path:path("${track}");offset-rotate:auto;`);
      expect(frame.querySelectorAll(".rs-jr-head").length).toBe(1);
      // Everything that travels is inside the one group that scrolls
      expect(frame.querySelectorAll(".rs-jr-run .rs-jr-ln").length).toBe(onTrack.length);
      expect(frame.querySelector(".rs-jr-run .rs-jr-head")).not.toBeNull();
    });

    it("FR-005: the track is made of equal bend pairs, each 40 high", () => {
      const track = setup().frame.querySelector(".rs-jr-ln")?.getAttribute("d") ?? "";
      // The points where the path crosses the center line (x = 50), from the start upward
      const crossings = [...track.matchAll(/ 50 (-?[\d.]+)(?=[CS]|$)/g)].map((m) => Number(m[1]));
      expect(track.startsWith("M50 104C")).toBe(true);
      expect(crossings).toEqual([84, 64, 44, 24, 4, -16, -36, -56]);
      // The bends alternate right (62) and left (38) by the same amount
      const bends = [...track.matchAll(/[CS](?:[\d.]+ -?[\d.]+ )?([\d.]+) -?[\d.]+ 50 /g)].map(
        (m) => Number(m[1]),
      );
      expect(bends).toEqual([62, 38, 62, 38, 62, 38, 62, 38]);
    });

    it("FR-002: the body keeps an even width and then thins toward the tail tip in small steps", () => {
      const lines = taper(setup().css);
      expect(lines.length).toBeGreaterThanOrEqual(10);
      // In the order written in the CSS (from the tail tip), the lines get thicker and shorter
      lines.forEach((line, i) => {
        const next = lines[i + 1];
        if (!next) return;
        expect(next.width).toBeGreaterThan(line.width);
        expect(next.length).toBeLessThan(line.length);
        // One step is less than 1 (with large steps the tail looks segmented)
        expect(next.width - line.width).toBeLessThan(1);
      });
      expect(lines[0]?.width).toBeLessThanOrEqual(1.5);
      // The full width runs for more than two thirds of the body
      const full = lines.at(-1);
      expect(full?.width).toBe(8);
      expect((full?.length ?? 0) / (lines[0]?.length ?? 1)).toBeGreaterThan(2 / 3);
    });

    it("FR-002: the head is wider than the neck and has one round eye on each side", () => {
      const { frame } = setup();
      const head = frame.querySelector(".rs-jr-head path.rs-jr-body")?.getAttribute("d") ?? "";
      const halfWidth = Math.max(
        ...[...head.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map((m) => Math.abs(Number(m[1]))),
      );
      // The body is 8 wide
      expect(halfWidth * 2).toBeGreaterThan(8);
      const eyes = [...frame.querySelectorAll(".rs-jr-head .rs-jr-eye")];
      expect(eyes.length).toBe(2);
      for (const eye of eyes) expect(eye.tagName.toLowerCase()).toBe("circle");
      // Symmetric left and right across the center line of the head (y = 0)
      const [left, right] = eyes.map((eye) => Number(eye.getAttribute("cy")));
      expect(left).toBe(-(right ?? Number.NaN));
      expect(eyes[0]?.getAttribute("cx")).toBe(eyes[1]?.getAttribute("cx"));
      // A dark streak behind each eye (one path with two strokes)
      const streak = frame.querySelectorAll(".rs-jr-head .rs-jr-streak");
      expect(streak.length).toBe(1);
      expect(streak[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
    });

    it("FR-006: there are no eyelids and no blinking", () => {
      const { frame, css } = setup();
      expect(frame.querySelector("[class*=lid],[class*=blink]")).toBeNull();
      const names = [...css.matchAll(/@keyframes rs-jr-([\w-]+)/g)].map((m) => m[1]);
      expect(names.sort()).toEqual(["bark", "flick", "go", "lead", "scroll"]);
      // No rule moves the eyes
      expect(css).not.toMatch(/\.rs-jr-eye\{[^}]*(animation|transform)/);
    });

    it("FR-007: the tail ends in a thin plain tip, with no rattle and no vibration", () => {
      const { frame, css } = setup();
      // The only circles are the two eyes (no round segments on the tail), and there are no ellipses
      expect(frame.querySelectorAll("svg circle").length).toBe(2);
      expect(frame.querySelectorAll("svg ellipse").length).toBe(0);
      expect(frame.querySelector("[class*=rattle],[class*=bead],[class*=button]")).toBeNull();
      // Nothing rotates or shakes: the only transforms that move are the scroll and the tongue
      expect(css).not.toMatch(/rotate\((?!90deg\))/);
      expect(css).not.toMatch(/@keyframes rs-jr-(rattle|vibrate|shake|strike)/);
    });

    it("FR-008: no fangs, open mouth or hood are drawn", () => {
      expect(
        setup().frame.querySelector("[class*=fang],[class*=mouth],[class*=hood],[class*=jaw]"),
      ).toBeNull();
    });
  });

  describe("Behavior: Climb a tree trunk", () => {
    it("FR-001: an upright trunk is drawn behind the snake, inside the frame", () => {
      const { frame } = setup();
      const tree = frame.querySelector(".rs-jr-tree");
      expect(tree).not.toBeNull();
      const face = tree?.querySelector("rect.rs-jr-bark");
      const [x, y, width, height] = ["x", "y", "width", "height"].map((name) =>
        Number(face?.getAttribute(name)),
      ) as [number, number, number, number];
      expect(height).toBeGreaterThan(width);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y + height).toBeLessThanOrEqual(100);
      // Centered on the snake's track (x = 50)
      expect(x + width / 2).toBe(50);
      // Two edges, one on each side
      expect(tree?.querySelectorAll("rect.rs-jr-rim").length).toBe(2);
    });

    it("FR-004: the snake lies on the face of the trunk and is not coiled around it", () => {
      const { frame } = setup();
      // The trunk is drawn first and the whole snake after it: nothing passes behind the trunk
      const all = frame.querySelector(".rs-jr-all");
      expect([...(all?.children ?? [])].map((el) => el.getAttribute("class"))).toEqual([
        "rs-jr-tree",
        "rs-jr-run",
      ]);
      expect(frame.querySelector(".rs-jr-tree .rs-jr-ln, .rs-jr-tree .rs-jr-head")).toBeNull();
      // The bends (38 to 62, plus half the body width) stay between the edges of the trunk
      const face = frame.querySelector("rect.rs-jr-bark");
      const left = Number(face?.getAttribute("x"));
      const right = left + Number(face?.getAttribute("width"));
      expect(left).toBeLessThan(38 - 4);
      expect(right).toBeGreaterThan(62 + 4);
      // Nothing is clipped or masked to fake a body that goes behind the trunk
      expect(frame.querySelector("clipPath, mask")).toBeNull();
    });

    it("FR-003: the body advances one bend pair per cycle while the track scrolls back by its height", () => {
      const { css } = setup();
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-ln{animation:rs-jr-go calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-run{animation:rs-jr-scroll calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-head{animation:rs-jr-lead calc(4s / var(--rs-speed)) linear infinite}",
      );
      // Every line (body and pattern) moves by 100 = one bend pair of a track 400 long
      expect(keyframes(css, "rs-jr-go")).toBe(
        "0%{stroke-dashoffset:calc(var(--rs-jr-o) - 210px)}100%{stroke-dashoffset:calc(var(--rs-jr-o) - 310px)}",
      );
      // The head moves by the same quarter of the track, starting where the lines start (210 of
      // the 400-long track = 52.5 %)
      expect(css).toMatch(/\.rs-jr-head\{[^}]*offset-distance:52\.5%\}/);
      expect(keyframes(css, "rs-jr-lead")).toBe(
        "0%{offset-distance:52.5%}100%{offset-distance:77.5%}",
      );
      // The track moves down by 40, the height of one bend pair
      expect(keyframes(css, "rs-jr-scroll")).toBe(
        "0%{transform:translateY(0px)}100%{transform:translateY(40px)}",
      );
    });

    it("FR-003: the bark marks move down by the same 40 per cycle, and their patterns repeat within it", () => {
      const { frame, css } = setup();
      const marks = [...frame.querySelectorAll(".rs-jr-tree .rs-jr-mk")];
      expect(marks.length).toBe(4);
      // Upright lines drawn from the top down, inside the trunk
      for (const mark of marks) expect(mark.getAttribute("d")).toMatch(/^M[\d.]+ 7V93$/);
      expect(css).toContain(
        ".rs-jr-b-climb .rs-jr-mk{animation:rs-jr-bark calc(4s / var(--rs-speed)) linear infinite}",
      );
      expect(keyframes(css, "rs-jr-bark")).toBe(
        "0%{stroke-dashoffset:var(--rs-jr-k)}100%{stroke-dashoffset:calc(var(--rs-jr-k) - 40px)}",
      );
      for (const name of ["k1", "k2", "k3", "k4"]) {
        expect(40 % period(css, name), name).toBe(0);
      }
    });

    it("FR-013: does not stick out the tongue", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-jr-b-climb [^{]*\.rs-jr-tongue/);
      // When motion is stopped (no animation), the tongue is retracted
      expect(css).toMatch(/\.rs-jr-tongue\{[^}]*transform:scaleX\(0\)\}/);
    });
  });

  describe("Behavior: Slither", () => {
    it("FR-012: there is no tree and the snake heads right", () => {
      const { css } = setup({ behavior: "slither" });
      expect(css).toContain(".rs-jr-b-slither .rs-jr-tree{opacity:0}");
      // The upward track is turned a quarter turn clockwise about the center of the frame
      expect(css).toContain(".rs-jr-b-slither .rs-jr-all{transform:rotate(90deg)}");
      expect(css).toContain(".rs-jr-all{transform-origin:50px 50px}");
      // The bark does not move
      expect(css).not.toMatch(/\.rs-jr-b-slither [^{]*\.rs-jr-mk/);
    });

    it("FR-012: the bends travel back along the body with the same motion as the climb, twice as fast", () => {
      const { css } = setup({ behavior: "slither" });
      for (const [part, name] of [
        ["ln", "go"],
        ["run", "scroll"],
        ["head", "lead"],
      ]) {
        expect(css).toContain(
          `.rs-jr-b-slither .rs-jr-${part}{animation:rs-jr-${name} calc(2s / var(--rs-speed)) linear infinite}`,
        );
      }
    });

    it("FR-013: the tongue is forked, comes out just twice per cycle, and is never left out", () => {
      const { frame, css } = setup({ behavior: "slither" });
      const tongues = frame.querySelectorAll(".rs-jr-head .rs-jr-tongue");
      expect(tongues.length).toBe(1);
      // One stalk splits into two tips (two M commands = two branches)
      expect(tongues[0]?.getAttribute("d")?.match(/M/g)?.length).toBe(2);
      expect(css).toContain(
        ".rs-jr-b-slither .rs-jr-tongue{animation:rs-jr-flick calc(4s / var(--rs-speed)) linear infinite}",
      );
      const flick = keyframes(css, "rs-jr-flick");
      const hidden = /^([\d%,]+)\{transform:scaleX\(0\)\}/.exec(flick)?.[1]?.split(",") ?? [];
      expect(hidden).toEqual(["0%", "22%", "34%", "72%", "84%", "100%"]);
      // Fully out only for two short moments
      expect(flick).toContain("25%,31%,75%,81%{transform:scaleX(1)}");
    });
  });

  it("FR-017: the visible stretch of the body, and the head at the end of it, stay inside the frame", () => {
    for (const { id, cycleSeconds } of JAPANESE_RAT_SNAKE_INFO.behaviors) {
      const { frame } = setup({ behavior: id });
      const pose = poseOf(frame);
      const lines = pose.all(".rs-jr-ln");
      const number = (part: Element | string, property: string, time: number | "rest") =>
        quantity(pose.value(part, property, time) ?? "").n;
      // How far the head reaches from its place on the track. In climb the tongue stays in
      const parts = pose.all(`.rs-jr-head path:not(${id === "climb" ? ".rs-jr-tongue" : "g"})`);
      const reach = Math.max(
        ...parts.flatMap((part) => strokesOf(part).flat()).map((p) => distance(p, [0, 0])),
      );
      /** Fails if a circle around a point of the track leaves the frame. */
      const expectInside = (point: Point | undefined, radius: number, what: string) => {
        for (const n of point ?? [Number.NaN]) {
          expect(n - radius, what).toBeGreaterThanOrEqual(0);
          expect(n + radius, what).toBeLessThanOrEqual(100);
        }
      };
      for (const time of ["rest" as const, ...moments(cycleSeconds)]) {
        const [track = []] = pose.strokes(lines[0] as Element, time);
        // The bends are all alike, so a share of the length is the same share of the points
        const at = (share: number) => track[Math.round(share * (track.length - 1))];
        for (const line of lines) {
          const start = -number(line, "stroke-dashoffset", time);
          const dashes = (pose.value(line, "stroke-dasharray", time) ?? "").split(" ");
          const length = dashes.slice(0, -1).reduce((sum, dash) => sum + quantity(dash).n, 0);
          for (let i = 0; i <= 20; i++)
            expectInside(
              at((start + (length * i) / 20) / 400),
              number(line, "stroke-width", time) / 2,
              `${line.getAttribute("class")} at ${time}`,
            );
        }
        const head = at(number(".rs-jr-head", "offset-distance", time) / 100);
        expectInside(head, reach, `head at ${time}`);
      }
    }
  });

  describe("Colors and morphs", () => {
    it("FR-009: Normal is an olive green body with four dark stripes along it", () => {
      const { frame, css } = setup();
      const paint = painter(frame);
      const body = paint(...PARTS.body);
      expect(body).toBe("#98a550");
      expect(paint(...PARTS.stripes)).toBe("#4f5c2a");
      const [red, green, blue] = channels(body);
      // Green leads, red follows closely, blue is low: olive
      expect(green).toBeGreaterThan(red);
      expect(red).toBeGreaterThan(blue + 0x30);
      // Two dark lines, each split by a body-colored line: four stripes
      const layers = [...frame.querySelectorAll(".rs-jr-st")].map(
        (el) => /rs-jr-s\d/.exec(el.getAttribute("class") ?? "")?.[0],
      );
      expect(layers).toEqual(["rs-jr-s1", "rs-jr-s2", "rs-jr-s3", "rs-jr-s4"]);
      const widths = ["s1", "s2", "s3", "s4"].map((name) =>
        Number(new RegExp(`\\.rs-jr-${name}\\{[^}]*stroke-width:([\\d.]+)`).exec(css)?.[1]),
      );
      expect(widths).toEqual([...widths].sort((a, b) => b - a));
      expect(widths[0]).toBeLessThan(8);
      expect(paint(...PARTS.split)).toBe(body);
      // The adult does not show the juvenile's crossbars
      expect(opacities(frame, ".rs-jr-bar")).toEqual([0, 0, 0]);
    });

    it("the trunk is brown, with darker edges and bark marks", () => {
      const paint = painter(setup().frame);
      const bark = channels(paint(...TREE.bark));
      const edges = channels(paint(...TREE.edges));
      expect(bark[0]).toBeGreaterThan(bark[1]);
      expect(bark[1]).toBeGreaterThan(bark[2]);
      bark.forEach((value, i) => expect(edges[i]).toBeLessThan(value));
    });

    it("the trunk is the same in every morph", () => {
      for (const [name, parts] of Object.entries(TREE)) {
        const colors = JAPANESE_RAT_SNAKE_INFO.morphs.map((m) =>
          painter(setup({ morph: m.id }).frame)(...parts),
        );
        expect(new Set(colors).size, name).toBe(1);
      }
    });

    it("FR-014: Albino uses no dark pigment on the snake, has no pattern, and has red eyes", () => {
      const { frame } = setup({ morph: "albino", behavior: "slither" });
      const paint = painter(frame, 1.2); // the tongue is out
      for (const [name, parts] of Object.entries(PARTS)) {
        const hex = paint(...parts);
        expect(Math.max(...channels(hex)), `${name} ${hex}`).toBeGreaterThan(0x90);
      }
      // White, but not pure white (the outline must remain on a white page)
      const body = paint(...PARTS.body);
      expect(Math.min(...channels(body))).toBeGreaterThan(0xb0);
      expect(Math.min(...channels(body))).toBeLessThan(0xf0);
      // The stripes are the body's color, and the crossbars are hidden
      expect(paint(...PARTS.stripes, ...PARTS.split)).toBe(body);
      expect(opacities(frame, ".rs-jr-bar")).toEqual([0, 0, 0]);
      const [red, green, blue] = channels(paint(...PARTS.eye));
      expect(red).toBeGreaterThan(green + 0x40);
      expect(red).toBeGreaterThan(blue + 0x40);
    });

    it("FR-015: Juvenile is gray with brown crossbars in place of the stripes", () => {
      const { frame, css } = setup({ morph: "juvenile" });
      // Low saturation: gray
      const paint = painter(frame);
      expect(chroma(paint(...PARTS.body))).toBeLessThanOrEqual(0x18);
      const crossbars = paint(".rs-jr-bar");
      const [red, green, blue] = channels(crossbars);
      // Brown, not the gray of the body
      expect(chroma(crossbars)).toBeGreaterThan(0x18);
      expect(red).toBeGreaterThan(green);
      expect(green).toBeGreaterThan(blue);
      // The crossbars are dashes on the same track; they replace the stripes
      expect(opacities(frame, ".rs-jr-ln.rs-jr-bar")).toEqual([1, 1, 1]);
      expect(opacities(frame, ".rs-jr-st")).toEqual([0, 0, 0, 0]);
      // Many short bars (a ladder), each shorter than the gap that follows it
      const dashes = (/\.rs-jr-b1\{[^}]*stroke-dasharray:([\d. ]+);/.exec(css)?.[1] ?? "")
        .split(" ")
        .map(Number);
      expect(dashes.length / 2).toBeGreaterThanOrEqual(12);
      expect(dashes[0]).toBeLessThan(dashes[1] ?? 0);
    });

    it("FR-016: morphs change only the colors and the pattern (no per-morph rules for shape or motion)", () => {
      const { css } = setup({ morph: "juvenile" });
      const rules = [...css.matchAll(/\.rs-jr-m-[a-z-]+ [^{]+\{([^}]*)\}/g)].map((m) => m[1]);
      expect(rules.length).toBe(2);
      for (const body of rules) expect(body).toMatch(/^opacity:[01]$/);
      // Only the juvenile has rules of its own
      expect(css).not.toMatch(/\.rs-jr-m-(normal|albino)/);
    });

    it("FR-014: with the color prop, Albino still has no stripes, unless secondaryColor asks for them", () => {
      // secondaryColor replaces them (the consumer asked for that color)
      const albino = painter(setup({ morph: "albino", color: "#123456" }).frame);
      expect(albino(...PARTS.stripes, ...PARTS.body)).toBe("#123456");
      const props = { morph: "albino", color: "#123456", secondaryColor: "#654321" } as const;
      expect(painter(setup(props).frame)(...PARTS.stripes)).toBe("#654321");
    });
  });
});
