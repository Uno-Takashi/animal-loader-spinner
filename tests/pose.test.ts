import { describe, expect, it } from "vitest";
import { BASE_CSS } from "../src/core/baseCss";
import {
  type Point,
  apply,
  boxOf,
  colorAt,
  crossings,
  dashesOf,
  dense,
  distance,
  distanceTo,
  eased,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  expectSeen,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jointOf,
  jolt,
  lengthOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  overhang,
  paintOf,
  painter,
  pathStrokes,
  poseOf,
  range,
  runs,
  scaleOf,
  slopeOf,
  spread,
  strokeWidth,
  strokesOf,
  times,
  turnBetween,
  turnOf,
  unseenColors,
} from "./pose";

/** A frame as `SpinnerFrame` renders it, around the artwork and the CSS given. */
function framed(css: string, art: string, style = "") {
  const frame = document.createElement("span");
  frame.innerHTML = `<svg viewBox="0 0 100 100" class="rs-svg rs-x-b-go"><style>${BASE_CSS}${css}</style>${art}</svg>`;
  frame.setAttribute("style", style);
  return frame;
}
const posed = (...args: Parameters<typeof framed>) => poseOf(framed(...args));
const RUN = (name: string, seconds = 4, easing = "linear") =>
  `animation:${name} calc(${seconds}s / var(--rs-speed)) ${easing} infinite`;
const DOT = `<circle class="a" r="1"/>`;
/** Where the origin of `.a` is at a time. */
const at = (css: string, time: number | "rest", art = DOT) =>
  posed(css, art).point(".a", [0, 0], time);

function expectPoint(actual: Point | undefined, [x, y]: Point) {
  expect(actual?.[0]).toBeCloseTo(x, 6);
  expect(actual?.[1]).toBeCloseTo(y, 6);
}

describe("matrix", () => {
  it("goes through every group, inside out, with the origin of each", () => {
    const css = ".a{transform-origin:10px 0px;transform:rotate(90deg)}.b{transform:scale(2,3)}";
    const art = `<g transform="translate(5 7)"><g class="b">${DOT}</g></g>`;
    // (12, 0) turns around (10, 0) to (10, 2), is scaled to (20, 6) and moved to (25, 13)
    expectPoint(posed(css, art).point(".a", [12, 0], "rest"), [25, 13]);
    const inside = posed(css, art).matrix(".a", "rest", ".b");
    expectPoint(apply(inside, [12, 0]), [10, 2]);
    expect(turnOf(inside)).toBeCloseTo(90);
    // Its own transform alone, with its origin
    expectPoint(apply(posed(css, art).own(".a", "rest"), [12, 0]), [10, 2]);
    expect(() => posed(css, art).own(".a", Number.NaN)).toThrow();
  });

  it("reads the functions of the CSS and of the attribute", () => {
    for (const [transform, point] of [
      ["translate(3px)", [4, 1]],
      ["translate(3px,-.5px)", [4, 0.5]],
      ["translateX(3px) translateY(2px)", [4, 3]],
      ["scale(2)", [2, 2]],
      ["scaleX(-1) scaleY(3)", [-1, 3]],
      ["skewX(45deg)", [2, 1]],
      ["skewY(45deg)", [1, 2]],
      ["matrix(0,1,-1,0,5,6)", [4, 7]],
      ["translateX(calc(2 * (1px + 3px) - 1px))", [8, 1]],
      ["none", [1, 1]],
    ] as [string, Point][])
      expectPoint(posed(`.a{transform:${transform}}`, DOT).point(".a", [1, 1], "rest"), point);
    for (const [transform, point] of [
      ["translate(3 4)", [4, 5]],
      ["rotate(90 5 0)", [4, -4]],
      ["matrix(-1 0 0 1 100 0)", [99, 1]],
      ["translate(1,2)scale(2)", [3, 4]],
    ] as [string, Point][])
      expectPoint(
        posed("", `<circle class="a" transform="${transform}"/>`).point(".a", [1, 1], "rest"),
        point,
      );
  });

  it("lets the CSS replace the attribute, and an animation replace both", () => {
    const art = `<circle class="a" transform="translate(9 0)"/>`;
    expectPoint(at("", "rest", art), [9, 0]);
    expectPoint(at(".a{transform:translateX(1px)}", "rest", art), [1, 0]);
    const css = `.a{transform:translateX(1px);${RUN("k")}}@keyframes k{0%,100%{transform:translateY(2px)}}`;
    expectPoint(at(css, 0, art), [0, 2]);
    expectPoint(at(css, "rest", art), [1, 0]);
  });

  it("puts an inner svg where its place and its viewBox say", () => {
    const inner = (attributes: string) => posed("", `<svg ${attributes}>${DOT}</svg>`);
    expectPoint(inner(`x="3" y="4" width="10" height="10"`).point(".a", [1, 1], 0), [4, 5]);
    const box = inner(`y="17" width="100" height="40" viewBox="0 10 50 20"`);
    expectPoint(box.point(".a", [1, 11], 0), [2, 19]);
  });

  it.each([
    ["a unit that is missing", ".a{transform:rotate(4)}"],
    ["another unit", ".a{transform:rotate(1turn)}"],
    ["a percentage", ".a{transform:translateX(50%)}"],
    ["a missing comma", ".a{transform:translate(1px 2px)}"],
    ["a function in three dimensions", ".a{transform:rotateX(4deg)}"],
    ["a sum without spaces", ".a{transform:translateX(calc(1px -2px))}"],
    ["a sum of units", ".a{transform:translateX(calc(1px + 2deg))}"],
    ["an unknown custom property", ".a{transform:translateX(var(--none))}"],
    ["an origin in words", ".a{transform-origin:center;transform:scale(2)}"],
    ["an offset path", ".a{offset-path:path(0)}"],
    ["a single transform property", ".a{rotate:4deg}"],
    ["a selector it cannot weigh", ".b > .a{transform:scale(2)}"],
    ["a media query", "@media print{.a{transform:scale(2)}}"],
  ])("throws on %s", (_, css) => {
    expect(() => at(css, "rest")).toThrow();
  });

  it("throws on px and CSS functions in the attribute, and on an origin that only it would have", () => {
    for (const transform of ["translate(1px 2px)", "translateX(1)", "rotate(4deg)", "scale(2"])
      expect(() => at("", 0, `<g class="a" transform="${transform}"/>`), transform).toThrow();
    const css = ".a{transform-origin:1px 1px}";
    expect(() => at(css, 0, `<g class="a" transform="scale(2)"/>`)).toThrow(/transform-origin/);
  });

  it("throws on a time that is none, on a missing or ambiguous part and on what is not around", () => {
    const pose = posed("", `<g class="b"/>${DOT}${DOT}`);
    expect(() => pose.matrix(".b", NaN)).toThrow("not a time");
    expect(() => pose.value(".b", "opacity", NaN)).toThrow("not a time");
    expect(() => pose.matrix(".a", 0)).toThrow("2 elements are .a");
    expect(() => pose.matrix(".c", 0)).toThrow("nothing is .c");
    expect(() => pose.matrix(pose.all(".a")[0] as Element, 0, ".b")).toThrow("not a group around");
    expect(() => pose.matrix(document.body, 0)).toThrow("another frame");
  });
});

describe("motion", () => {
  const MOVE = "@keyframes k{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}";
  const x = (css: string, time: number) => at(css, time)[0];

  it("follows period and delay, and begins again at the end of the period", () => {
    const css = `.a{${RUN("k")};animation-delay:calc(-1s / var(--rs-speed))}${MOVE}`;
    expect([0, 1, 2, 3, 4, 7].map((time) => x(css, time))).toEqual([4, 8, 4, 0, 4, 0]);
    const jump = `.a{${RUN("k", 1.1)}}@keyframes k{0%{transform:translateX(0)}100%{transform:translateX(9px)}}`;
    expect(x(jump, 3.3)).toBe(0);
    expect(x(jump, 1.1 - 1e-7)).toBeCloseTo(9, 5);
  });

  it("takes the value of the later keyframe at its own time", () => {
    const css = `.a{${RUN("k", 6)}}@keyframes k{0%,30%{opacity:0}30.01%,100%{opacity:1}}`;
    const opacity = (time: number) => posed(css, DOT).opacity(".a", time);
    expect(opacity(1.8)).toBe(0);
    expect(opacity(6 * 0.3001)).toBe(1);
  });

  it("applies the motion of the most specific rule, then of the last", () => {
    const css = `.rs-x-b-go .a{${RUN("k", 8)}}.a{${RUN("k")}}g .a{${RUN("k", 2)}}${MOVE}`;
    expect(posed(css, `<g>${DOT}</g>`).motion(".a")?.seconds).toBe(8);
    expect(posed(css.slice(css.indexOf("}") + 1), `<g>${DOT}</g>`).motion(".a")?.seconds).toBe(2);
  });

  it("eases by the shorthand, or by the keyframe a stretch begins with", () => {
    expect(x(`.a{${RUN("k", 4, "ease-in-out")}}${MOVE}`, 0.5)).toBeCloseTo(8 * 0.12916, 3);
    const own = MOVE.replace("(0)}", "(0);animation-timing-function:steps(1)}");
    expect(x(`.a{${RUN("k")}}${own}`, 1.9)).toBe(0);
    expect(x(`.a{${RUN("k")}}${own}`, 3)).toBe(4);
  });

  it("knows the easings of CSS", () => {
    expect(eased("linear", 0.3)).toBe(0.3);
    expect(eased("ease", 0.5)).toBeCloseTo(0.8024, 4);
    expect(eased("ease-in", 0.5)).toBeCloseTo(0.3154, 4);
    expect(eased("ease-out", 0.5)).toBeCloseTo(0.6846, 4);
    expect(eased("ease-in-out", 0.5)).toBeCloseTo(0.5, 6);
    expect(eased("cubic-bezier(.33,.67,.67,1)", 0.5)).toBeCloseTo(0.75125, 6);
    expect([0.1, 0.5, 0.9].map((t) => eased("steps(2)", t))).toEqual([0, 0.5, 0.5]);
    expect(eased("steps(2, start)", 0.1)).toBe(0.5);
    for (const easing of ["bounce", "steps(0)", "cubic-bezier(1,2,3)", "cubic-bezier(2,0,0,1)", ""])
      expect(() => eased(easing, 0.5), easing).toThrow();
  });

  it("mixes transforms function by function, also of different length", () => {
    const from = (a: string, b: string) =>
      posed(`.a{${RUN("k", 2)}}@keyframes k{0%{transform:${a}}100%{transform:${b}}}`, DOT);
    // Turned by 180 degrees on the way to a whole turn: a mix of the matrices would not turn
    expect(Math.abs(turnOf(from("rotate(0)", "rotate(360deg)").matrix(".a", 1)))).toBeCloseTo(180);
    expectPoint(from("translateX(2px)", "translateY(4px)").point(".a", [0, 0], 1), [1, 2]);
    expectPoint(from("none", "translateX(4px) scale(3)").point(".a", [1, 0], 1), [4, 0]);
    // Of different kinds: by move, turn and scale
    const mixed = from("rotate(-20deg)", "translate(0,4px) rotate(40deg) scale(3)").matrix(".a", 1);
    expect(turnOf(mixed)).toBeCloseTo(10);
    expect(Math.hypot(mixed[0], mixed[1])).toBeCloseTo(2);
    expect(mixed[5]).toBeCloseTo(2);
    // Without an area it cannot be taken apart, and the browser changes over halfway
    const flat = from("scale(0)", "translateX(4px)");
    expect([0.9, 1.1].map((time) => flat.point(".a", [0, 0], time)[0])).toEqual([0, 4]);
    expect(() => from("skewX(4deg)", "scale(2)").matrix(".a", 1)).toThrow(/slanted/);
  });

  it("begins and ends with the value without motion where 0 % and 100 % do not set the property", () => {
    const css = `.a{opacity:.2;transform:translateX(6px);${RUN("k")}}@keyframes k{50%{opacity:1;transform:translateX(0)}}`;
    const pose = posed(css, DOT);
    expect(pose.opacity(".a", 1)).toBeCloseTo(0.6);
    expect(pose.point(".a", [0, 0], 1)[0]).toBeCloseTo(3);
  });

  it("leaves a property alone that the keyframes do not set", () => {
    const css = `.a{transform:translateX(6px);${RUN("k")}}@keyframes k{0%,100%{opacity:1}}`;
    expect(x(css, 1)).toBe(6);
  });

  it("throws on keyframes that are missing or that it cannot read", () => {
    expect(() => at(`.a{${RUN("none")}}${MOVE}`, 0)).toThrow("@keyframes none");
    expect(() => at(`.a{${RUN("k")} alternate}${MOVE}`, 0)).toThrow("cannot be read");
    expect(() => at(`.a{${RUN("k")}}@keyframes k{0{transform:none}}`, 0)).toThrow(
      "a keyframe of k",
    );
  });
});

describe("value and opacity", () => {
  it("fills in custom properties where they are used, inherited and from the spinner", () => {
    const css = ".a{fill:var(--c);stroke-width:calc(1px + var(--w,0px))}.b{--c:var(--d);--w:2px}";
    const pose = posed(
      css,
      `${DOT}<g class="b"><path class="a c" d="M0 0"/></g>`,
      "--c:#111111;--d:#222222",
    );
    const [first, second] = pose.all(".a") as [Element, Element];
    expect([first, second].map((e) => pose.value(e, "fill", 0))).toEqual(["#111111", "#222222"]);
    expect(pose.value(second, "stroke-width", 0)).toBe("calc(1px + 2px)");
    expect(pose.value(first, "stroke", 0)).toBeUndefined();
    expect(pose.value(second, "d", 0)).toBe("M0 0");
  });

  it("mixes numbers and colors, and nothing else", () => {
    const pose = (a: string, b: string) =>
      posed(`.a{${RUN("k", 2)}}@keyframes k{0%{fill:${a}}100%{fill:${b}}}`, DOT, "--c:#ff0080");
    expect(pose("#000000", "var(--c)").value(".a", "fill", 1)).toBe("#800040");
    expect(pose("#000000", "none").value(".a", "fill", 0)).toBe("#000000");
    expect(() => pose("#000000", "none").value(".a", "fill", 1)).toThrow();
    expect(() => pose("1px", "2%").value(".a", "fill", 1)).toThrow();
    const dash = `.a{${RUN("k")}}@keyframes k{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-8px}}`;
    expect(posed(dash, DOT).value(".a", "stroke-dashoffset", 1)).toBe("-2px");
  });

  it("multiplies the opacity of the groups, and is 0 in a group that is not displayed", () => {
    const art = `<g class="b" opacity=".5">${DOT}</g>`;
    expect(posed(".a{opacity:.5}", art).opacity(".a", 0)).toBe(0.25);
    expect(posed(".b{display:none}", art).opacity(".a", 0)).toBe(0);
  });
});

it("paintOf: the one color of all parts found; fails if one differs, has none or is not seen, or there is no part", () => {
  const pair = `${DOT}<circle class="a b" r="1"/>`;
  const css = `.a{fill:var(--rs-body);${RUN("k")}}@keyframes k{0%{stroke:#000000}100%{stroke:#ffffff}}`;
  const pose = posed(css, pair, "--rs-body:#ff0000");
  expect(paintOf(pose, ".a")).toBe("#ff0000");
  expect(paintOf(pose, ".a", "stroke", 2)).toBe("#808080");
  for (const bad of [".a{fill:#ff0000}.b{fill:#fe0000}", ".b{fill:#ff0000}"])
    expect(() => paintOf(posed(bad, pair), ".a"), bad).toThrow("the one color of .a at rest");
  expect(() => paintOf(pose, ".c")).toThrow("nothing is .c");
  // One part that is seen is enough, but for each selector of a list
  const red = ".a{fill:#ff0000}.b{opacity:0}";
  expect(paintOf(posed(red, pair), ".a")).toBe("#ff0000");
  expect(() => paintOf(posed(red, pair), ".a,.b")).toThrow(".b is seen at rest");
});

it("painter: the one color of shapes and lines, also inherited; fails if one differs, has none or is not seen", () => {
  const art = `<g class="g">${DOT}</g><path class="b" d="M0 0H1" />`;
  const css = `.g{fill:var(--rs-body)}.b{fill:none;stroke:#ff0000;${RUN("k")}}@keyframes k{50%{stroke:#0000ff}}`;
  const frame = framed(css, art, "--rs-body:#ff0000");
  expect(painter(frame)(".a", ".b")).toBe("#ff0000");
  expect(painter(frame, 2)(".b")).toBe("#0000ff");
  expect(() => painter(frame, 2)(".a", ".b")).toThrow(".a, .b at 2");
  expect(() => painter(framed(".b{fill:none}", art))(".b")).toThrow(".b is seen at rest");
  expect(() => painter(framed("", art))(".a")).toThrow(".a at rest");
  const hidden = framed(`${css}.g{opacity:0}`, art, "--rs-body:#ff0000");
  expect(() => painter(hidden)(".b", ".a")).toThrow(".a is seen at rest");
  expect(() => painter(frame)(".c")).toThrow("nothing is .c");
});

describe("outlines", () => {
  const ends = (d: string) => pathStrokes(d).map((stroke) => stroke.at(-1));

  it("follows absolute and relative commands", () => {
    expect(pathStrokes("M1 2L3 4H5V6ZM7 8l1 1h1v1z")).toEqual([
      [
        [1, 2],
        [3, 4],
        [5, 4],
        [5, 6],
        [1, 2],
      ],
      [
        [7, 8],
        [8, 9],
        [9, 9],
        [9, 10],
        [7, 8],
      ],
    ]);
    expect(pathStrokes("m1 1 2 0m3-.5.5.5")).toEqual([
      [
        [1, 1],
        [3, 1],
      ],
      [
        [6, 0.5],
        [6.5, 1],
      ],
    ]);
    // After Z a new stroke begins where the last one did
    expect(pathStrokes("M1 1h2v2zl-1 0")[1]).toEqual([
      [1, 1],
      [0, 1],
    ]);
    expect(ends("M0 0c1 1 2 1 3 0s2-1 3 0q1 1 2 0t2 0")).toEqual([[10, 0]]);
  });

  it("takes points on the curve, not its control points", () => {
    expectPoint(pathStrokes("M0 0Q5 10 10 0")[0]?.[8], [5, 5]);
    expectPoint(pathStrokes("M0 0C0 8 8 8 8 0")[0]?.[8], [4, 6]);
    // S and T mirror the last control point, but only after a curve of their own kind
    expectPoint(pathStrokes("M0 0C0 8 8 8 8 0S16-8 16 0")[0]?.[24], [12, -6]);
    expectPoint(pathStrokes("M0 0Q5 10 10 0T20 0")[0]?.[24], [15, -5]);
    expectPoint(pathStrokes("M0 0L10 0T20 0")[0]?.at(-9), [12.5, 0]);
  });

  it("follows arcs by their flags, with radii that are too small and a tilt", () => {
    expectPoint(pathStrokes("M-5 0A5 5 0 0 1 5 0")[0]?.[8], [0, -5]);
    expectPoint(pathStrokes("M-5 0A5 5 0 0 0 5 0")[0]?.[8], [0, 5]);
    expectPoint(pathStrokes("M-5 0A1 1 0 015 0")[0]?.[8], [0, -5]);
    // A quarter of the circle around (0, 0), the rest of it, and that of the one around (5, 5)
    const s = Math.SQRT1_2 * 5;
    expectPoint(pathStrokes("M5 0A5 5 0 0 1 0 5")[0]?.[8], [s, s]);
    expectPoint(pathStrokes("M5 0A5 5 0 1 0 0 5")[0]?.[8], [-s, -s]);
    expectPoint(pathStrokes("M5 0A5 5 0 1 1 0 5")[0]?.[8], [5 + s, 5 + s]);
    expectPoint(pathStrokes("M0-4a2 4 90 0 1 0 4")[0]?.[8], [4, -2]);
  });

  it.each(["", "L1 1", "M1", "M1 1X2 2", "M0 0C1 1 2 2", "M0 0A1 1 0 2 1 3 3", "M0 0Z4"])(
    'throws on the path "%s"',
    (d) => {
      const pose = posed("", `<path class="a" d="${d}"/>`);
      expect(() => pose.box(".a", 0)).toThrow();
    },
  );

  it("knows the shapes", () => {
    const box = (shape: string) => {
      const { left, top, right, bottom } = posed("", shape.replace(" ", ` class="a" `)).box(
        ".a",
        0,
      );
      return [left, top, right, bottom].map((n) => Math.round(n * 1e6) / 1e6);
    };
    expect(box(`<circle cx="5" cy="6" r="2"/>`)).toEqual([3, 4, 7, 8]);
    expect(box(`<ellipse cx="5" cy="6" rx="2" ry="1"/>`)).toEqual([3, 5, 7, 7]);
    expect(box(`<rect x="1" y="2" width="3" height="4"/>`)).toEqual([1, 2, 4, 6]);
    expect(box(`<line x1="1" y1="2" x2="3" y2="0"/>`)).toEqual([1, 0, 3, 2]);
    expect(box(`<polygon points="1,2 3,4 5,0"/>`)).toEqual([1, 0, 5, 4]);
    expect(() => box(`<circle r="50%"/>`)).toThrow();
    expect(() => box(`<text x="1"/>`)).toThrow("<text>");
    const rounded = posed("", `<rect class="a" width="10" height="10" rx="2"/>`);
    expect(rounded.box(".a", 0)).toMatchObject({ width: 10, height: 10, x: 5, y: 5 });
    expect(
      rounded
        .strokes(".a", 0)
        .flat()
        .some(([x, y]) => x + y < 1),
    ).toBe(false);
  });

  it("puts the outline of a group together from what is displayed in it", () => {
    const css = ".b{transform:translateX(10px)}.c{display:none}";
    const art = `<g class="g"><g class="b">${DOT}</g><path class="c" d="M99 99H98"/><path d="M0 0H2"/></g>`;
    expect(posed(css, art).box(".g", 0)).toMatchObject({ left: 0, right: 11, top: -1, bottom: 1 });
    expect(posed(css, art).box(".c", 0).right).toBe(99);
    expect(() => posed(css, `<g class="g"><path class="c" d="M0 0"/></g>`).box(".g", 0)).toThrow();
  });

  it("follows a use to what it repeats, with the transforms of both", () => {
    const css = ".b{transform:scale(2)}";
    const art = `<defs><g id="d" class="b">${DOT}</g></defs><use class="u" href="#d" x="5" y="1" transform="translate(10)"/>`;
    expect(posed(css, art).box(".u", 0)).toMatchObject({ x: 15, y: 1, width: 4 });
    expect(() => posed(css, `<use class="u" href="#e"/>`).box(".u", 0)).toThrow("#e");
  });

  it("strokesOf: a path without its transform; isOver: what is painted later", () => {
    const pose = posed(".b{transform:scale(2)}", `${DOT}<path class="b" d="M3 0H0V4M1 1H2"/>`);
    const [dot, path] = [pose.all(".a")[0], pose.all(".b")[0]] as [Element, Element];
    const [line, ...more] = strokesOf(path);
    expect(line).toEqual([
      [3, 0],
      [0, 0],
      [0, 4],
    ]);
    expect(more).toHaveLength(1);
    expect(distance(line?.[0] as Point, line?.[2] as Point)).toBe(5);
    expect(strokesOf(undefined)).toEqual([]);
    expect([isOver(path, dot), isOver(dot, path)]).toEqual([true, false]);
  });

  it("outline: the first line of a part, moved as it is in the frame", () => {
    const pose = posed(
      ".a{transform:translate(10px,20px)}",
      `<path class="a" d="M0 0L5 0M1 1L2 2"/>`,
    );
    expect(outline(pose, ".a", 0).map(([x, y]) => [x, y])).toEqual([
      [10, 20],
      [15, 20],
    ]);
    expect(() => outline(posed("", `<g class="a"/>`), ".a", 0)).toThrow("nothing");
  });

  it("strokeWidth: of a line that is seen at that time", () => {
    const line = `<path class="a" d="M0 0L5 0"/>`;
    const css = `.a{stroke:#123456;stroke-width:2px;${RUN("k")}}@keyframes k{0%,100%{opacity:0}50%{opacity:1}}`;
    expect(strokeWidth(posed(css, line), ".a", 2)).toBe(2);
    expect(() => strokeWidth(posed(css, line), ".a", 0)).toThrow("seen at 0");
    expect(() => strokeWidth(posed(".a{stroke-width:2px}", line), ".a", 0)).toThrow("seen at 0");
  });

  it("jointOf: the origin of a part in the frame, moved with the part but not turned by it", () => {
    const joint = (css: string, time: number | "rest" = "rest") =>
      jointOf(posed(css, `<g class="b">${DOT}</g>`), ".a", time);
    const css = ".b{transform:translate(5px,7px)}.a{transform-origin:10px 2px;";
    expectPoint(joint(`${css}transform:rotate(90deg)}`), [15, 9]);
    expectPoint(joint(`${css}transform:translateY(4px) rotate(90deg)}`), [15, 13]);
    const move = `@keyframes k{0%{transform:none}100%{transform:translateX(8px)}}`;
    expectPoint(joint(`${css}${RUN("k")}}${move}`, 1), [17, 9]);
    // Without an origin a part turns where its coordinates begin
    expectPoint(joint(".b{transform:translate(5px,7px)}.a{transform:rotate(90deg)}"), [5, 7]);
    for (const origin of ["50% 50%", "10px"])
      expect(() => joint(`.a{transform-origin:${origin}}`), origin).toThrow();
  });

  it("middleOf: of a box, of the box around points, and between two points", () => {
    const line: Point[] = [
      [0, 0],
      [1, 8],
      [6, 2],
    ];
    // Not the mean of the points
    for (const of of [line, boxOf(line)]) expect(middleOf(of)).toEqual([3, 4]);
    expect(middleOf([line[1], line[2]] as Point[])).toEqual([3.5, 5]);
    expect(() => middleOf([])).toThrow("nothing");
  });

  it("crossings: where an outline crosses an upright or a level line, in order, the way back to its first point included", () => {
    const outline: Point[] = [
      [0, 0],
      [10, 0],
      [10, 8],
      [0, 4],
    ];
    expect(crossings(outline, "x", 5)).toEqual([0, 6]);
    expect(crossings([...outline].reverse(), "x", 5)).toEqual([0, 6]);
    expect(crossings(outline, "y", 2)).toEqual([0, 10]);
    expect(crossings(outline, "y", 6)).toEqual([5, 10]);
    expect(crossings(outline, "y", 9)).toEqual([]);
  });

  it("finds no box around nothing", () => {
    expect(() => boxOf([])).toThrow();
  });

  it("tells whether a point is inside an outline, whichever way round it is drawn", () => {
    const square: Point[] = [
      [0, 0],
      [10, 0],
      [10, 10],
      [0, 10],
    ];
    for (const outline of [square, [...square].reverse()]) {
      expect(isInside([5, 4], outline)).toBe(true);
      expect(isInside([5, 4], outline, 7)).toBe(false);
      for (const point of [
        [-1, 4],
        [11, 4],
        [5, -1],
        [5, 11],
      ] as Point[]) {
        expect(isInside(point, outline)).toBe(false);
      }
    }
  });
});

describe("seen", () => {
  const LINE = `<path class="a" d="M10 20H30"/>`;
  const SHOWN = "fill:#ff0000;stroke:#0000ff;";
  /** Whether the fill and the stroke of `.a` in the group `.b` are seen. */
  const seen = (css: string, shape = DOT, time: number | "rest" = 0) => {
    const pose = posed(css, `<g class="b">${shape}</g>`);
    return (["fill", "stroke"] as const).map((paint) => pose.seen(".a", paint, time));
  };

  it("is each paint a shape has, its own or inherited; without any a shape is filled", () => {
    expect(seen(`.b{${SHOWN}}`)).toEqual([true, true]);
    expect(seen("")).toEqual([true, false]);
    expect(seen(`.a{${SHOWN}fill:none}`)).toEqual([false, true]);
    // In mono the token has a color
    expect(seen(".a{fill:transparent}")).toEqual([true, false]);
  });

  it("is not a stroke of width 0, a paint of opacity 0 or the fill of a line", () => {
    expect(seen(`.a{${SHOWN}stroke-width:0}`)).toEqual([true, false]);
    expect(seen(`.a{${SHOWN}}.b{stroke-width:0px}`)).toEqual([true, false]);
    expect(seen(`.a{${SHOWN}fill-opacity:0}`)).toEqual([false, true]);
    expect(seen(`.a{${SHOWN}}.b{stroke-opacity:0}`)).toEqual([true, false]);
    expect(seen(`.a{${SHOWN}}`, LINE)).toEqual([false, true]);
  });

  it("is nothing of a shape that is hidden, flat or without a size", () => {
    for (const css of [
      ".a{opacity:0}",
      ".b{opacity:0}",
      ".b{display:none}",
      ".b{transform:scale(0)}",
      ".a{transform:scaleX(0)}",
    ])
      expect(seen(`.a{${SHOWN}}${css}`), css).toEqual([false, false]);
    for (const none of [`<circle class="a" r="0"/>`, `<rect class="a" width="4" height="0"/>`])
      expect(seen(`.a{${SHOWN}}`, none), none).toEqual([false, false]);
    for (const around of ["defs", "clipPath", "mask"])
      expect(seen(`.a{${SHOWN}}`, `<${around}>${DOT}</${around}>`), around).toEqual([false, false]);
    const fades = `.a{${SHOWN}${RUN("k")}}@keyframes k{0%{opacity:0}50%,100%{opacity:1}}`;
    expect([0, 2].map((time) => seen(fades, DOT, time)[0])).toEqual([false, true]);
  });

  it("is that of a group if a shape in it takes the paint from the group", () => {
    const group = (css: string) =>
      posed(`.g{fill:#ff0000}${css}`, `<g class="g"><title>a</title><g>${DOT}</g></g>`);
    expect(group("").seen(".g", "fill", 0)).toBe(true);
    for (const css of [".a{fill:#0000ff}", ".a{opacity:0}", ".g{opacity:0}"])
      expect(group(css).seen(".g", "fill", 0), css).toBe(false);
    expect(() => posed("", `<title class="a">a</title>`).seen(".a", "fill", 0)).toThrow("not one");
  });

  it("can be told of a part whose place cannot be read", () => {
    const track = `.b{offset-path:path("M0 0H9")}`;
    expect(seen(track)[0]).toBe(true);
    expect(seen(`${track}.a{transform:scale(0)}`)[0]).toBe(false);
  });

  it("colorAt: of the line or the area on top at a place, inherited and in motion; of nothing where none is", () => {
    const css = `.a{fill:#111111}.b{fill:none;stroke:#222222;stroke-width:4;transform:scale(2)}.c{fill:#333333;${RUN("k")}}
      .d{fill:transparent}.e{fill:#444444;opacity:.5}@keyframes k{0%{transform:none}100%{transform:translateX(80px)}}`;
    const pose = posed(
      css,
      `<g class="a"><rect width="60" height="60"/></g><path class="b" d="M5 5H25"/><circle class="c" cx="10" cy="40" r="5"/>
      <rect class="d" width="60" height="60"/><rect class="e" width="60" height="60"/>`,
    );
    expect(colorAt(pose, [30, 30], 0)).toBe("#111111");
    expect(colorAt(pose, [30, 13], 0), "on the line, which is scaled").toBe("#222222");
    expect(colorAt(pose, [30, 15], 0), "beside the line").toBe("#111111");
    expect(colorAt(pose, [10, 40], 0)).toBe("#333333");
    expect(colorAt(pose, [10, 40], 2), "the circle has moved on").toBe("#111111");
    expect(colorAt(pose, [50, 40], 2)).toBe("#333333");
    expect(colorAt(pose, [80, 80], 0)).toBeUndefined();
  });

  it("colorAt: not of what a clip cuts off there", () => {
    const pose = posed(
      ".a{fill:#111111}.b{fill:#222222}",
      `<rect class="a" width="60" height="60"/><svg x="0" y="0" width="20" height="20"><rect class="b" width="60" height="60"/></svg>`,
    );
    expect(colorAt(pose, [10, 10], 0)).toBe("#222222");
    expect(colorAt(pose, [30, 10], 0)).toBe("#111111");
  });

  it("unseenColors: those that no shape shows at one of the times", () => {
    const css = `.a{${SHOWN}${RUN("k")}}@keyframes k{0%,50%{opacity:0}75%{opacity:1}}`;
    const colors = ["#ff0000", "#00ff00", "#0000ff"];
    expect(unseenColors(posed(css, DOT), colors, [0, 1])).toEqual(colors);
    expect(unseenColors(posed(css, DOT), colors, [0, 3])).toEqual(["#00ff00"]);
  });
});

describe("painted", () => {
  const LINE = `<path class="a" d="M10 20H30"/>`;
  const sides = (css: string, art = LINE, time: number | "rest" = 0) => {
    const box = posed(css, art).painted(".a", time);
    return box && [box.left, box.top, box.right, box.bottom].map((n) => Math.round(n * 1e6) / 1e6);
  };

  it("counts half of the stroke, inherited, scaled and in motion", () => {
    expect(sides(".a{fill:none;stroke:#000000}")).toEqual([9.5, 19.5, 30.5, 20.5]);
    const group = `<g class="b">${LINE}</g>`;
    expect(sides(".b{stroke:#000000;stroke-width:4px}", group)).toEqual([8, 18, 32, 22]);
    const flat = ".b{stroke:#000000;stroke-width:4;transform:scale(1,.5)}";
    expect(sides(flat, group)).toEqual([8, 9, 32, 11]);
    const swell = `.a{stroke:#000000;${RUN("k")}}@keyframes k{0%{stroke-width:2}100%{stroke-width:6}}`;
    expect(sides(swell, LINE, 2)).toEqual([8, 18, 32, 22]);
    // In mono the token has a color
    expect(sides(".a{fill:none;stroke:transparent;stroke-width:4}")).toEqual([8, 18, 32, 22]);
    expect(sides(".a{fill:#000000;stroke:none;stroke-width:4}", DOT)).toEqual([-1, -1, 1, 1]);
    expect(() => sides(".a{stroke:#000000;stroke-width:4%}")).toThrow("wide");
  });

  it("is nothing where nothing is seen", () => {
    for (const css of [
      ".a{fill:none}",
      ".a{stroke:#000000;fill:none;stroke-width:0}",
      ".a{stroke:#000000;opacity:0}",
      ".a{stroke:#000000;stroke-opacity:0}",
    ])
      expect(sides(css), css).toBeUndefined();
    expect(() => sides("", `<g class="a"/>`)).toThrow("not one shape");
  });

  it("ends at the clips around it, which move with the element they are on", () => {
    const cut = (clip: string, css = "", d = "M10 20H30V40Z") =>
      sides(
        `.b{clip-path:${clip}}${css}`,
        `<clipPath id="c"><rect x="0" y="25" width="20" height="50"/></clipPath><g class="b"><path class="a" d="${d}"/></g>`,
      );
    expect(cut("none")).toEqual([10, 20, 30, 40]);
    expect(cut("url(#c)")).toEqual([10, 25, 20, 40]);
    expect(cut("url(#c)", ".b{transform:translateX(5px)}")).toEqual([15, 25, 25, 40]);
    expect(cut("url(#c)", ".a{transform:translateX(5px)}")).toEqual([15, 25, 20, 40]);
    expect(cut("url(#c)", "", "M50 30H60V40Z")).toBeUndefined();
    for (const clip of ["url(#d)", "circle(4px)"]) expect(() => cut(clip)).toThrow("clip-path");
    const inner = `<svg class="b" y="15" width="25" height="15" viewBox="0 15 25 15"><path class="a" d="M10 20H30V40Z"/></svg>`;
    expect(sides("", inner)).toEqual([10, 20, 25, 30]);
    expect(sides(".rs-svg .b{overflow:visible}", inner)).toEqual([10, 20, 30, 40]);
  });
});

describe("dashesOf", () => {
  const dashes = (css: string, d: string, dash = "3 5") =>
    dashesOf(
      posed(
        `.a{stroke-dasharray:${dash};${RUN("k")}}@keyframes k{${css}}`,
        `<g transform="scale(2)"><path class="a" d="${d}"/></g>`,
      ),
      ".a",
    );
  const OFFSET = "0%{stroke-dashoffset:0}100%{stroke-dashoffset:8}";

  it("moves against the offset, whichever way the line is drawn, in the scale of the frame", () => {
    expect([0, 1, 2].map(dashes(OFFSET, "M10 9H40").at)).toEqual([20, 16, 12]);
    expect([0, 1, 2].map(dashes(OFFSET, "M40 9H10").at)).toEqual([80, 84, 88]);
  });

  it("follows the transform of the line as well", () => {
    const both =
      "0%{stroke-dashoffset:0;transform:none}100%{stroke-dashoffset:8;transform:translateX(4px)}";
    expect([0, 1, 2].map(dashes(both, "M10 9H40").at)).toEqual([20, 18, 16]);
  });

  it("reads the length of the pattern, which is twice the sum of an odd number of dashes", () => {
    expect(dashes(OFFSET, "M10 9H40").repeat).toBe(16);
    expect(dashes(OFFSET, "M10 9H40", "3, 5,2").repeat).toBe(40);
  });

  it("throws on a line without dashes and on one that is not level", () => {
    expect(() => dashes(OFFSET, "M10 9H40", "none")).toThrow("cannot be read");
    expect(() => dashes(OFFSET, "M10 9L40 10")).toThrow("not level");
  });
});

describe("checks over a cycle", () => {
  it("expectInFrame: fails when a part that is seen crosses an edge, and says how far and when", () => {
    const PASS = "@keyframes k{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}";
    const check =
      (art: string, options?: Parameters<typeof expectInFrame>[2], css = "") =>
      () =>
        expectInFrame(posed(`.m{${RUN("k")}}${PASS}${css}`, art), 4, options);
    const dot = (x: number, y: number, name = "a") =>
      `<g class="${name}"><circle class="d" cx="${x}" cy="${y}" r="1"/></g>`;
    expect(check(dot(1, 1) + dot(99, 99))).not.toThrow();
    for (const [x, y] of [
      [0.9, 50],
      [50, 0.9],
      [99.1, 50],
      [50, 99.1],
    ] as Point[])
      expect(check(dot(x, y)), `${x} ${y}`).toThrow("over the edge");
    expect(check(dot(91, 50, "m"))).not.toThrow();
    expect(check(dot(92, 50, "m"))).toThrow("d: 1.00 at 2");
    // At rest alone
    expect(check(dot(91, 50, "m"), {}, ".m{transform:translateX(9px)}")).toThrow("d: 1.00 at rest");
    expect(check(dot(98, 50), {}, ".d{stroke:#000000;stroke-width:3}")).toThrow("d: 0.50");
    expect(
      check(dot(98, 50), { overshoot: 0.5 }, ".d{stroke:#000000;stroke-width:3}"),
    ).not.toThrow();
    expect(check(dot(98, 50), { overshoot: -1 })).not.toThrow();
    expect(check(dot(98, 50), { overshoot: -1.1 })).toThrow("d: -1.00 at rest");
    // Groups or shapes, and nothing at all
    const two = dot(50, 50) + dot(120, 50, "b");
    expect(check(two)).toThrow("d: 21.00");
    for (const options of [{ parts: ".a" }, { except: ".b" }, { except: ".b .d" }])
      expect(check(two, options)).not.toThrow();
    expect(check(two, { parts: ".b" })).toThrow("d: 21.00");
    expect(check(two, { parts: ".c" })).toThrow("shapes that are seen");
  });

  it("moments: from 0 to before the end", () => {
    expect(moments(1, 0.25)).toEqual([0, 0.25, 0.5, 0.75]);
    expect(moments(6)).toHaveLength(120);
    expect(() => moments(0)).toThrow();
  });

  it("times does the right matrix first", () => {
    expectPoint(apply(times([1, 0, 0, 1, 5, 0], [2, 0, 0, 2, 0, 0]), [1, 1]), [7, 2]);
  });

  it("scaleOf: along the x axis, wherever that has turned", () => {
    expect(scaleOf([0, 2, -3, 0, 5, 5])).toBe(2);
    expect(scaleOf([-1, 0, 0, 1, 0, 0])).toBe(1);
    expect(scaleOf([0, 0, 0, 1, 0, 0])).toBe(0);
  });

  it("turnBetween: the short way round, clockwise above 0, also after whole turns", () => {
    expect(turnBetween(10, 40)).toBe(30);
    expect(turnBetween(40, 10)).toBe(-30);
    expect(turnBetween(170, -170)).toBe(20);
    expect(turnBetween(-170, 170)).toBe(-20);
    expect(turnBetween(0, 725)).toBe(5);
    expect(turnBetween(725, 0)).toBe(-5);
  });

  it("range: both ends included", () => {
    expect(range(2, 4)).toEqual([2, 3, 4]);
    expect(range(0, 0.6, 0.2)).toHaveLength(4);
  });

  it("slopeOf: from one point to another, turned as turnOf", () => {
    const at: Point = [3, 4];
    const around: [Point, number][] = [
      [[5, 4], 0],
      [[3, 9], 90],
      [[3, 1], -90],
      [[1, 6], 135],
      [[2, 3], -135],
    ];
    for (const [to, angle] of around) expect(slopeOf(at, to)).toBeCloseTo(angle, 10);
    expect(turnOf([0, 1, -1, 0, 0, 0])).toBe(slopeOf([0, 0], [0, 1]));
  });

  it("maxBy, minBy, farthest: the first of the best, and never of nothing", () => {
    const line: Point[] = [
      [0, 5],
      [4, 1],
      [9, 1],
      [9, 8],
    ];
    expect(maxBy(line, ([x]) => x)).toBe(line[2]);
    expect(minBy(line, ([, y]) => y)).toBe(line[1]);
    expect(farthest(line, [9, 6])).toBe(line[0]);
    expect(maxBy([0.5], () => Number.NEGATIVE_INFINITY)).toBe(0.5);
    for (const of of [maxBy, minBy]) expect(() => of([], () => 0)).toThrow("nothing");
  });

  it("lengthOf: along all the points, and never of nothing", () => {
    expect(
      lengthOf([
        [0, 0],
        [3, 4],
        [3, 0],
      ]),
    ).toBe(9);
    expect(lengthOf([[3, 4]])).toBe(0);
    expect(() => lengthOf([])).toThrow("nothing");
  });

  it("dense, distanceTo: points along a straight part count too, the way back to the start does not", () => {
    const line: Point[] = [
      [0, 0],
      [0, 7.5],
      [9, 7.5],
    ];
    const points = dense(line);
    for (const corner of line) expect(points).toContainEqual(corner);
    expect(points).toHaveLength(1 + 8 + 9);
    expect(Math.max(...points.slice(1).map((p, i) => distance(p, points[i] as Point)))).toBe(1);
    expect(lengthOf(points)).toBeCloseTo(16.5, 10);
    expect(dense([[3, 4]])).toEqual([[3, 4]]);
    expect(distanceTo(line, [4, 9.5])).toBeCloseTo(Math.hypot(4, 2), 10);
    expect(distanceTo(points, [4, 9.5])).toBe(2);
    expect(() => dense([])).toThrow("nothing");
    expect(() => distanceTo([], [0, 0])).toThrow("nothing");
  });

  it("gapBetween, overhang: of shapes, by their sides as well as their corners", () => {
    /** Without the side from the last corner to the first, the right one. */
    const bar = (left: number, top: number, right: number, bottom: number): Point[] => [
      [right, top],
      [left, top],
      [left, bottom],
      [right, bottom],
    ];
    const upright = bar(0, 0, 2, 20);
    // The corners of the other one are beside the open side, far from its corners
    for (const [a, b] of [
      [upright, bar(5, 9, 7, 11)],
      [bar(5, 9, 7, 11), upright],
    ] as const)
      expect(gapBetween(a, b)).toBeCloseTo(3, 10);
    // They cross without a corner in the other one, or one lies within the other
    expect(gapBetween(upright, bar(-9, 9, 9, 11))).toBe(0);
    const frame = bar(-9, -9, 30, 30);
    expect([gapBetween(upright, frame), gapBetween(frame, upright)]).toEqual([0, 0]);

    expect(overhang(bar(1, 5, 6, 7), upright)).toBeCloseTo(4, 10);
    expect(overhang(upright, frame)).toBe(0);
    expect(overhang(frame, upright)).toBeGreaterThan(20);
    // All corners are inside, but not what is between them, over the notch
    const notched: Point[] = [
      [0, 0],
      [10, 0],
      [10, 10],
      [5, 0],
      [0, 10],
    ];
    expect(overhang(bar(0.5, 7, 9.5, 8), notched)).toBeGreaterThan(2);
    for (const of of [gapBetween, overhang]) {
      expect(() => of([], upright)).toThrow("nothing");
      expect(() => of(upright, [])).toThrow("nothing");
    }
  });

  it("jolt: how much the velocity changes, in speed or in direction", () => {
    const pass = (t: number): Point => [10 * t, 0];
    const back = (t: number): Point => [-10 * Math.abs(t - 1), 0];
    const corner = (t: number): Point => [10 * Math.min(t, 1), 10 * Math.max(t - 1, 0)];
    expect(jolt(pass, 1)).toBeCloseTo(0, 6);
    expect(jolt(back, 1)).toBeCloseTo(20, 6);
    expect(jolt(back, 0.5)).toBeCloseTo(0, 6);
    expect(jolt(corner, 1)).toBeCloseTo(Math.hypot(10, 10), 6);
  });

  it("spread: from the smallest to the largest, and never of nothing", () => {
    expect(spread([3, -1, 2])).toBe(4);
    expect(spread([7])).toBe(0);
    expect(() => spread([])).toThrow("nothing");
  });

  it("runs: the stretches of times with the same label", () => {
    expect(runs([0, 1, 2, 3, 4], (t) => t > 1 && t < 4)).toEqual([
      { is: false, from: 0, to: 1 },
      { is: true, from: 2, to: 3 },
      { is: false, from: 4, to: 4 },
    ]);
  });

  it("expectPlanted: a foot goes with the ground and keeps its height", () => {
    const ground = (t: number) => -10 * t;
    const planted = { from: 0.5, to: 1.5, slack: 0.1 };
    expectPlanted((t) => [40 - 10 * t, 90], ground, planted);
    expect(() => expectPlanted((t) => [40 - 9 * t, 90], ground, planted)).toThrow(/slides/);
    expect(() => expectPlanted((t) => [40 - 10 * t, 90 - t], ground, planted)).toThrow(/height/);
    // The pattern of the ground starts again at 1 s
    const pattern = (t: number) => -10 * (t % 1);
    expect(() => expectPlanted((t) => [40 - 10 * t, 90], pattern, planted)).toThrow(/slides/);
    expectPlanted((t) => [40 - 10 * t, 90], pattern, { ...planted, repeat: 5 });
    // A pattern as short as the slack would excuse any speed
    const short = { ...planted, repeat: 0.2 };
    expect(() => expectPlanted((t) => [40 - 9 * t, 90], ground, short)).toThrow("greater than");
  });

  it("expectSeen: fails unless enough of the main color is in the frame at 0 s and at rest", () => {
    const check =
      (css: string, art = `<g class="a"><rect width="20" height="20"/></g>`, except?: string) =>
      () =>
        expectSeen(posed(css, art), "#123456", except);
    const [main, other] = [".a{fill:#123456}", ".a{fill:#654321}"];
    const start = (from: string, rest = "") =>
      `${main}.a{${rest}${RUN("k")}}@keyframes k{0%,100%{${from}}50%{transform:none}}`;
    expect(check(main)).not.toThrow();
    expect(check(".a{fill:none;stroke:#123456}")).not.toThrow();
    expect(check(other)).toThrow("at rest");
    expect(check(main, `<circle class="a" cx="50" cy="50" r="6"/>`)).toThrow("at rest");
    expect(check(start("transform:none"))).not.toThrow();
    for (const gone of [
      "opacity:0",
      "opacity:0.4",
      "transform:scale(0)",
      "transform:translateX(90px)",
    ]) {
      expect(check(start(gone)), gone).toThrow("at 0:");
      expect(check(start("opacity:1;transform:none", `${gone};`)), gone).toThrow("at rest");
    }
    // The body by its color at rest: it may have another at the start
    expect(check(start("fill:#654321"))).not.toThrow();
    expect(check(main, undefined, ".a")).toThrow("at rest");
  });

  it("expectSeamless: fails for what jumps, unless it is hidden or a pattern repeats", () => {
    const pose = (from: string, to: string, more = "") =>
      posed(`.a{${more}${RUN("k")}}@keyframes k{0%{${from}}100%{${to}}}`, DOT);
    expectSeamless(pose("transform:rotate(0)", "transform:rotate(360deg)"));
    expectSeamless(pose("transform:none;opacity:0", "transform:scale(2);opacity:0"));
    const dash = "stroke-dasharray:3 1;";
    expectSeamless(pose("stroke-dashoffset:0", "stroke-dashoffset:-8", dash));
    expect(() =>
      expectSeamless(pose("stroke-dashoffset:0", "stroke-dashoffset:6", dash)),
    ).toThrow();
    // Three dashes and gaps: it repeats after twice their length
    const odd = "stroke-dasharray:3 1 1;";
    expect(() => expectSeamless(pose("stroke-dashoffset:0", "stroke-dashoffset:5", odd))).toThrow();
    expectSeamless(pose("stroke-dashoffset:0", "stroke-dashoffset:10", odd));
    const jump = pose("transform:none", "transform:translateX(1px)");
    expect(() => expectSeamless(jump)).toThrow("the seam of k");
    expect(() => expectSeamless(pose("opacity:0", "opacity:1"))).toThrow(/opacity/);
    // Nothing left to check is not a pass
    expect(() => expectSeamless(jump, ".a")).toThrow();
    // A dash may be a sum
    const sum = "stroke-dasharray:3px calc(4px - 3px);";
    expectSeamless(pose("stroke-dashoffset:0px", "stroke-dashoffset:-8px", sum));
    expect(() =>
      expectSeamless(pose("stroke-dashoffset:0px", "stroke-dashoffset:-6px", sum)),
    ).toThrow();
    // With a delay the seam is at another time, and the value around it is the same
    const late = "animation-delay:calc(-1s / var(--rs-speed))";
    const css = `.a{${RUN("k")};${late}}@keyframes k{0%,100%{transform:none}50%{transform:scale(2)}}`;
    expectSeamless(posed(css, DOT));
  });
});
