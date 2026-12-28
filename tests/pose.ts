import { expect } from "vitest";
import {
  type AppliedMotion,
  type StyleRule,
  declarations,
  easedMotion,
  keyframes,
  specificity,
  speciesCss,
  styleRules,
} from "./helpers";

// Where the artwork of a rendered spinner is at a time: transforms, animations and outlines worked out as a
// browser does. Whatever is not understood throws. Not taken into account: whatever a part is hidden behind and,
// outside `painted`, clipping. Stroke widths count in `painted` and `seen` only.

export type Point = [x: number, y: number];
/** x' = a x + c y + e, y' = b x + d y + f, in the order of CSS `matrix()`. */
export type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];
/** Seconds at speed 1, or "rest": without any animation, as under reduced motion. */
export type Time = number | "rest";
/** An element, or a selector that finds exactly one. */
export type Target = Element | string;
/** What a shape is painted with. */
export type Paint = "fill" | "stroke";

const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];

/** The matrix that does `n` first and `m` after it. */
export const times = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

/** Where a matrix takes a point. */
export const apply = (m: Matrix, [x, y]: Point): Point => [
  m[0] * x + m[2] * y + m[4],
  m[1] * x + m[3] * y + m[5],
];

/** How far a matrix turns the x axis, in degrees from -180 to 180, clockwise on the screen. */
export const turnOf = (m: Matrix): number => (Math.atan2(m[1], m[0]) * 180) / Math.PI;

/** How much a matrix stretches the x axis: 1 for a part as large as it is drawn, 0 for one without a width. */
export const scaleOf = (m: Matrix): number => Math.hypot(m[0], m[1]);

export const distance = (a: Point, b: Point): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** The direction from one point to another in degrees, as `turnOf`: 0 to the right, 90 down, -90 up. */
export const slopeOf = (from: Point, to: Point): number =>
  (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;

/** How far to turn from one direction to another, in degrees from -180 to 180, clockwise on the screen. */
export const turnBetween = (from: number, to: number): number =>
  ((((to - from + 180) % 360) + 360) % 360) - 180;

const move = (x: number, y: number): Matrix => [1, 0, 0, 1, x, y];

const NUMBER = String.raw`[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?`;
const QUANTITY = new RegExp(`^(${NUMBER})(px|deg|%)?$`);
const HEX = /^#[0-9a-f]{6}$/;

interface Quantity {
  n: number;
  unit: string;
}

/** A number with its unit; `calc()` is worked out. */
export function quantity(text: string): Quantity {
  const plain = QUANTITY.exec(text.trim());
  if (plain) return { n: Number(plain[1]), unit: plain[2] ?? "" };
  const fail = () => new Error(`a value that cannot be read: ${text}`);
  if (!/^\s*calc\(/.test(text)) throw fail();
  // In a sum CSS wants a space on both sides of the sign: "1px -2px" is not a subtraction
  const tokens =
    text.match(new RegExp(`calc\\(|[()*/]|\\s[-+](?=\\s)|${NUMBER}(?:px|deg|%)?|\\S`, "g")) ?? [];
  let next = 0;
  const factor = (): Quantity => {
    const token = tokens[next++] ?? "";
    if (token !== "(" && token !== "calc(") {
      const value = QUANTITY.exec(token);
      if (!value) throw fail();
      return { n: Number(value[1]), unit: value[2] ?? "" };
    }
    const inner = sum();
    if (tokens[next++] !== ")") throw fail();
    return inner;
  };
  const product = (): Quantity => {
    let left = factor();
    while (tokens[next] === "*" || tokens[next] === "/") {
      const divide = tokens[next++] === "/";
      const right = factor();
      if (right.unit !== "" && (divide || left.unit !== "")) throw fail();
      left = { n: divide ? left.n / right.n : left.n * right.n, unit: left.unit || right.unit };
    }
    return left;
  };
  const sum = (): Quantity => {
    let left = product();
    while (/^\s[-+]$/.test(tokens[next] ?? "")) {
      const sign = tokens[next++]?.trim() === "-" ? -1 : 1;
      const right = product();
      if (right.unit !== left.unit) throw fail();
      left = { n: left.n + sign * right.n, unit: left.unit };
    }
    return left;
  };
  const result = sum();
  if (next !== tokens.length || !Number.isFinite(result.n)) throw fail();
  return result;
}

/** A quantity in the unit a property wants; only 0 may go without. */
function amount(text: string, unit: "" | "px" | "deg"): number {
  const value = quantity(text);
  if (value.unit !== unit && !(value.n === 0 && value.unit === ""))
    throw new Error(`"${text}" is not a ${unit || "plain"} number`);
  return value.n;
}

/** The point a `transform-origin` names: where the coordinates begin if none is set. */
function originOf(text = "0px 0px"): Point {
  const lengths = text.split(/\s+(?![^(]*\))/);
  if (lengths.length !== 2) throw new Error(`a transform-origin of ${text}`);
  return lengths.map((length) => amount(length, "px")) as Point;
}

type FnName = "translate" | "scale" | "rotate" | "skewX" | "skewY" | "matrix";
interface Fn {
  name: FnName;
  args: number[];
}

/** The arguments of a function that change nothing. */
const NEUTRAL: Record<FnName, number[]> = {
  translate: [0, 0],
  scale: [1, 1],
  rotate: [0],
  skewX: [0],
  skewY: [0],
  matrix: IDENTITY,
};

/** Splits "name(arguments) name(arguments)"; the arguments may hold brackets of their own. */
function calls(text: string): [name: string, args: string][] {
  const found: [string, string][] = [];
  let rest = text.trim();
  while (rest !== "") {
    const name = /^([a-zA-Z]+)\(/.exec(rest)?.[1];
    if (!name) throw new Error(`a transform that cannot be read: ${text}`);
    let [end, depth] = [name.length + 1, 1];
    for (; depth > 0 && end < rest.length; end++) {
      if (rest[end] === "(") depth++;
      if (rest[end] === ")") depth--;
    }
    if (depth > 0) throw new Error(`a transform that cannot be read: ${text}`);
    found.push([name, rest.slice(name.length + 1, end - 1)]);
    rest = rest.slice(end).replace(/^[\s,]+/, "");
  }
  return found;
}

/** The functions of a CSS `transform`, or of the attribute (no units, `rotate` around a point). */
function parseTransform(text: string, attribute = false): Fn[] {
  if (text === "none") return [];
  return calls(text).flatMap(([name, list]): Fn[] => {
    const args = list.trim().split(attribute ? /\s*,\s*|\s+/ : /\s*,\s*/);
    const read = (unit: "px" | "deg" | "", ...counts: number[]) => {
      if (!counts.includes(args.length)) throw new Error(`${name}(${list}) cannot be read`);
      return args.map((arg) => amount(arg, attribute ? "" : unit));
    };
    if (name === "translate") {
      const [x = 0, y = 0] = read("px", 1, 2);
      return [{ name, args: [x, y] }];
    }
    if (name === "scale") {
      const [x = 1, y = x] = read("", 1, 2);
      return [{ name, args: [x, y] }];
    }
    if (name === "rotate" && attribute && args.length === 3) {
      const [turn = 0, x = 0, y = 0] = read("", 3);
      return [
        { name: "translate", args: [x, y] },
        { name, args: [turn] },
        { name: "translate", args: [-x, -y] },
      ];
    }
    if (name === "rotate" || name === "skewX" || name === "skewY")
      return [{ name, args: read("deg", 1) }];
    if (name === "matrix") return [{ name, args: read("", 6) }];
    if (!attribute) {
      if (name === "translateX") return [{ name: "translate", args: [...read("px", 1), 0] }];
      if (name === "translateY") return [{ name: "translate", args: [0, ...read("px", 1)] }];
      if (name === "scaleX") return [{ name: "scale", args: [...read("", 1), 1] }];
      if (name === "scaleY") return [{ name: "scale", args: [1, ...read("", 1)] }];
    }
    throw new Error(`a transform that cannot be read: ${name}(${list})`);
  });
}

function toMatrix(fns: Fn[]): Matrix {
  return fns.reduce<Matrix>((all, { name, args }) => {
    const [a = 0, b = 0] = args;
    const angle = (a * Math.PI) / 180;
    const [cos, sin, tan] = [Math.cos(angle), Math.sin(angle), Math.tan(angle)];
    const own: Record<FnName, Matrix> = {
      translate: move(a, b),
      scale: [a, 0, 0, b, 0, 0],
      rotate: [cos, sin, -sin, cos, 0, 0],
      skewX: [1, 0, tan, 1, 0, 0],
      skewY: [1, tan, 0, 1, 0, 0],
      matrix: args as Matrix,
    };
    return times(all, own[name]);
  }, IDENTITY);
}

/** The move, turn and scale that make up a matrix; undefined if it flattens what it is given. */
function parts(
  m: Matrix,
): { x: number; y: number; turn: number; sx: number; sy: number } | undefined {
  const [a, b, c, d, x, y] = m;
  const area = a * d - b * c;
  if (Math.abs(area) < 1e-12) return undefined;
  if (area < 0 || Math.abs(a * c + b * d) > 1e-6)
    throw new Error(`a mirrored or slanted transform cannot be mixed with another kind: ${m}`);
  return { x, y, turn: turnOf(m), sx: Math.hypot(a, b), sy: Math.hypot(c, d) };
}

/**
 * The transform between two keyframes: function by function as far as they are of the same kind, the rest as
 * a whole by its move, turn and scale. A rest without an area cannot be split: it changes halfway at once.
 */
function mixTransforms(from: Fn[], to: Fn[], share: number): Matrix {
  const mix = (a: number, b: number) => a + (b - a) * share;
  const mixed: Fn[] = [];
  for (let i = 0; i < Math.max(from.length, to.length); i++) {
    const name = (from[i] ?? to[i])?.name as FnName;
    const [a, b] = [
      from[i] ?? { name, args: NEUTRAL[name] },
      to[i] ?? { name, args: NEUTRAL[name] },
    ];
    if (a.name === b.name && name !== "matrix") {
      mixed.push({ name, args: a.args.map((n, k) => mix(n, b.args[k] as number)) });
      continue;
    }
    const [before, after] = [toMatrix(from.slice(i)), toMatrix(to.slice(i))];
    const [p, q] = [parts(before), parts(after)];
    if (!p || !q) return times(toMatrix(mixed), share < 0.5 ? before : after);
    // The short way round
    const turn = q.turn - p.turn - 360 * Math.round((q.turn - p.turn) / 360);
    mixed.push(
      { name: "translate", args: [mix(p.x, q.x), mix(p.y, q.y)] },
      { name: "rotate", args: [p.turn + turn * share] },
      { name: "scale", args: [mix(p.sx, q.sx), mix(p.sy, q.sy)] },
    );
    break;
  }
  return toMatrix(mixed);
}

/** A value between two others: numbers with the same unit, or two `#rrggbb` colors. */
function mixValues(from: string, to: string, share: number): string {
  if (share === 0 || from === to) return from;
  if (HEX.test(from) && HEX.test(to)) {
    const channel = (i: number) => {
      const [a, b] = [from, to].map((hex) => Number.parseInt(hex.slice(i, i + 2), 16)) as Point;
      return Math.round(a + (b - a) * share)
        .toString(16)
        .padStart(2, "0");
    };
    return `#${channel(1)}${channel(3)}${channel(5)}`;
  }
  const [a, b] = [quantity(from), quantity(to)];
  if (a.unit !== b.unit && a.n !== 0 && b.n !== 0) throw new Error(`no way from ${from} to ${to}`);
  return `${a.n + (b.n - a.n) * share}${a.unit || b.unit}`;
}

const CURVES: Record<string, [number, number, number, number]> = {
  ease: [0.25, 0.1, 0.25, 1],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
};

/** How far a motion has come (0 to 1) after a share of the time. */
export function eased(easing: string, share: number): number {
  if (easing === "linear") return share;
  const [, count, position = "end"] =
    /^steps\((\d+)(?:,\s*(?:jump-)?(start|end))?\)$/.exec(easing) ?? [];
  if (Number(count) > 0)
    return (Math.floor(share * Number(count)) + (position === "start" ? 1 : 0)) / Number(count);
  const given = /^cubic-bezier\(([^()]*)\)$/.exec(easing)?.[1];
  const curve = given?.split(",").map((n) => amount(n, "")) ?? CURVES[easing] ?? [];
  const [x1 = -1, y1 = 0, x2 = -1, y2 = 0] = curve;
  if (curve.length !== 4 || Math.min(x1, x2) < 0 || Math.max(x1, x2) > 1)
    throw new Error(`an easing that cannot be read: ${easing}`);
  if (share <= 0 || share >= 1) return share;
  const at = (a: number, b: number, s: number) =>
    3 * a * s * (1 - s) ** 2 + 3 * b * s ** 2 * (1 - s) + s ** 3;
  let [low, high] = [0, 1];
  for (let i = 0; i < 40; i++) {
    const s = (low + high) / 2;
    if (at(x1, x2, s) < share) low = s;
    else high = s;
  }
  return at(y1, y2, low);
}

/** Without the last digits of a sum, so that a time that is that of a keyframe is equal to it. */
const rounded = (time: number) => Math.round(time * 1e9) / 1e9;

/** One keyframe: its time (0 to 1), what it sets, and its own easing if it has one. */
export interface Keyframe {
  at: number;
  set: Record<string, string>;
  easing?: string;
}

function readKeyframes(css: string, name: string): Keyframe[] {
  const byTime = new Map<number, Keyframe>();
  for (const [, times = "", body = ""] of keyframes(css, name).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    for (const time of times.split(",").map((t) => t.trim())) {
      const percent = { from: "0%", to: "100%" }[time] ?? time;
      if (!/^[\d.]+%$/.test(percent)) throw new Error(`a keyframe of ${name} at ${time}`);
      const at = rounded(Number.parseFloat(percent) / 100);
      const frame = byTime.get(at) ?? { at, set: {} };
      for (const [property, value] of declarations(body)) {
        if (property === "animation-timing-function") frame.easing = value;
        else frame.set[property] = value;
      }
      byTime.set(at, frame);
    }
  }
  return [...byTime.values()].sort((a, b) => a.at - b.at);
}

/** The numbers of an SVG path command: how many it takes, `f` for the flags of an arc. */
const COMMANDS: Record<string, string> = {
  M: "nn",
  L: "nn",
  H: "n",
  V: "n",
  C: "nnnnnn",
  S: "nnnn",
  Q: "nnnn",
  T: "nn",
  A: "nnnffnn",
  Z: "",
};

function parsePath(d: string): [command: string, args: number[]][] {
  const found: [string, number[]][] = [];
  let at = 0;
  const take = (pattern: string): string | undefined => {
    const token = new RegExp(`[\\s,]*(${pattern})`, "y");
    token.lastIndex = at;
    const match = token.exec(d);
    if (match) at = token.lastIndex;
    return match?.[1];
  };
  while (d.slice(at).trim() !== "") {
    let command = take("[a-zA-Z]") ?? "";
    const kinds = COMMANDS[command.toUpperCase()];
    if (kinds === undefined || (found.length === 0 && command.toUpperCase() !== "M"))
      throw new Error(`a path that cannot be read at ${at}: ${d}`);
    do {
      const args = [...kinds].map((kind) => Number(take(kind === "f" ? "[01]" : NUMBER)));
      if (args.some(Number.isNaN)) throw new Error(`a path that cannot be read at ${at}: ${d}`);
      found.push([command, args]);
      // More points after a move are lines
      command = { M: "L", m: "l" }[command] ?? command;
    } while (kinds !== "" && new RegExp(`^[\\s,]*${NUMBER}`).test(d.slice(at)));
  }
  return found;
}

/** The point of a Bézier curve of any degree. */
function along(curve: Point[], t: number): Point {
  let points = curve;
  while (points.length > 1) {
    points = points.slice(1).map(([x, y], i): Point => {
      const [u, v] = points[i] as Point;
      return [u + (x - u) * t, v + (y - v) * t];
    });
  }
  return points[0] as Point;
}

/** A point of an elliptical arc by its share, as in the implementation notes of SVG. */
function arc(from: Point, args: number[]): (t: number) => Point {
  const [r1 = 0, r2 = 0, tilt = 0, large, sweep, x = 0, y = 0] = args;
  if (r1 === 0 || r2 === 0) return (t) => along([from, [x, y]], t);
  const phi = (tilt * Math.PI) / 180;
  const [cos, sin] = [Math.cos(phi), Math.sin(phi)];
  const [hx, hy] = [(from[0] - x) / 2, (from[1] - y) / 2];
  const [px, py] = [cos * hx + sin * hy, cos * hy - sin * hx];
  // Radii that are too small to reach are enlarged
  const reach = Math.max(1, Math.hypot(px / r1, py / r2));
  const [rx, ry] = [Math.abs(r1) * reach, Math.abs(r2) * reach];
  const k = (px / rx) ** 2 + (py / ry) ** 2;
  if (k === 0) return () => from;
  const root = Math.sqrt(Math.max(0, 1 / k - 1)) * (large === sweep ? -1 : 1);
  const [cx, cy] = [(root * rx * py) / ry, (-root * ry * px) / rx];
  const start = Math.atan2((py - cy) / ry, (px - cx) / rx);
  let turn = Math.atan2((-py - cy) / ry, (-px - cx) / rx) - start;
  if (sweep === 1 && turn < 0) turn += 2 * Math.PI;
  if (sweep === 0 && turn > 0) turn -= 2 * Math.PI;
  return (t) => {
    const [u, v] = [cx + rx * Math.cos(start + turn * t), cy + ry * Math.sin(start + turn * t)];
    return [cos * u - sin * v + (from[0] + x) / 2, sin * u + cos * v + (from[1] + y) / 2];
  };
}

/** Points on the line of a path, one list for each of its strokes; a curve is taken in `steps` steps. */
export function pathStrokes(d: string, steps = 16): Point[][] {
  const strokes: Point[][] = [];
  let at: Point = [0, 0];
  let start: Point = at;
  /** The last control point and its kind of curve, for S and T. */
  let control: { of: string; point: Point } | undefined;
  for (const [command, args] of parsePath(d)) {
    const kind = command.toUpperCase();
    const from = at;
    const [ox, oy] = command === kind ? [0, 0] : from;
    if (kind === "M") {
      at = start = [ox + (args[0] as number), oy + (args[1] as number)];
      strokes.push([at]);
      control = undefined;
      continue;
    }
    // After a Z the next stroke begins where the one before did
    if (strokes.at(-1)?.length === 0) strokes.at(-1)?.push(from);
    const stroke = strokes.at(-1) as Point[];
    if (kind === "Z") {
      if (from[0] !== start[0] || from[1] !== start[1]) stroke.push(start);
      at = start;
      control = undefined;
      strokes.push([]);
      continue;
    }
    let curve: (t: number) => Point;
    let straight = false;
    const before = control;
    control = undefined;
    if (kind === "A") {
      const end: Point = [ox + (args[5] as number), oy + (args[6] as number)];
      curve = arc(from, [...args.slice(0, 5), ...end]);
      at = end;
    } else {
      if (kind === "H") args.push(command === "H" ? from[1] : 0);
      if (kind === "V") args.unshift(command === "V" ? from[0] : 0);
      const points = args.flatMap((x, i): Point[] =>
        i % 2 ? [] : [[ox + x, oy + (args[i + 1] as number)]],
      );
      const family = { C: "C", S: "C", Q: "Q", T: "Q" }[kind];
      if (kind === "S" || kind === "T") {
        const [cx, cy] = before && before.of === family ? before.point : from;
        points.unshift([2 * from[0] - cx, 2 * from[1] - cy]);
      }
      const all = [from, ...points];
      curve = (t) => along(all, t);
      straight = family === undefined;
      at = all.at(-1) as Point;
      if (family) control = { of: family, point: all.at(-2) as Point };
    }
    const count = straight ? 1 : steps;
    for (let i = 1; i < count; i++) stroke.push(curve(i / count));
    stroke.push(at);
  }
  return strokes.filter((stroke) => stroke.length > 0);
}

/** The strokes of a path as it is drawn, before any transform. */
export const strokesOf = (path: Element | undefined, steps?: number): Point[][] =>
  pathStrokes(path?.getAttribute("d") ?? "", steps);

/** Whether a part is painted after another, and so over it. */
export const isOver = (part: Element, other: Element): boolean =>
  Boolean(other.compareDocumentPosition(part) & Node.DOCUMENT_POSITION_FOLLOWING);

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
  /** The middle. */
  x: number;
  y: number;
}

/** The box around points. Throws when there are none. */
export function boxOf(points: Point[]): Box {
  if (points.length === 0) throw new Error("a box around nothing");
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  return {
    left,
    right,
    top,
    bottom,
    width: right - left,
    height: bottom - top,
    x: (left + right) / 2,
    y: (top + bottom) / 2,
  };
}

/** The middle of a box, of the box around points, or between two points. */
export function middleOf(of: Box | Point[]): Point {
  const { x, y } = Array.isArray(of) ? boxOf(of) : of;
  return [x, y];
}

/** Whether a point lies inside a closed outline, at least `room` away from the points it is made of. */
export function isInside([x, y]: Point, outline: Point[], room = 0): boolean {
  let hit = false;
  outline.forEach(([bx, by], i) => {
    const [ax, ay] = outline.at(i - 1) as Point;
    if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) hit = !hit;
  });
  return hit && outline.every(([px, py]) => Math.hypot(px - x, py - y) >= room);
}

/** Where a closed outline crosses the upright line `x` = `at`, from the top down, or the level line `y` = `at`, from the left. */
export function crossings(outline: Point[], axis: "x" | "y", at: number): number[] {
  const [held, free] = axis === "x" ? ([0, 1] as const) : ([1, 0] as const);
  const found = outline.flatMap((b, i) => {
    const a = outline.at(i - 1) as Point;
    if (a[held] > at === b[held] > at) return [];
    const share = (at - a[held]) / (b[held] - a[held]);
    return [a[free] + share * (b[free] - a[free])];
  });
  return found.sort((a, b) => a - b);
}

const SHAPES = ["path", "circle", "ellipse", "rect", "line", "polygon", "polyline"];
const GROUPS = ["g", "svg", "use"];
/** Elements that draw nothing where they are written. */
const UNDRAWN = [
  "style",
  "defs",
  "clipPath",
  "mask",
  "title",
  "desc",
  "symbol",
  "linearGradient",
  "radialGradient",
  "pattern",
  "marker",
];
/** Properties that would move an element in ways that are not worked out here. */
const UNKNOWN = [
  "transform-box",
  "translate",
  "rotate",
  "scale",
  "offset-path",
  "zoom",
  "visibility",
  "d",
  "x",
  "y",
  "width",
  "height",
  "r",
  "rx",
  "ry",
  "cx",
  "cy",
];
/** What a property is when nothing sets it. */
const INITIAL: Record<string, string> = {
  transform: "none",
  opacity: "1",
  "stroke-dashoffset": "0",
};

/** A length of an attribute; `initial` if it is not there. */
function attributeOf(element: Element, name: string, initial = 0): number {
  const text = element.getAttribute(name);
  return text === null ? initial : amount(text, "");
}

/** The strokes of one shape in its own coordinates. */
function shapeStrokes(shape: Element): Point[][] {
  const n = (name: string) => attributeOf(shape, name);
  const oval = (rx: number, ry: number): Point[][] => [
    Array.from({ length: 33 }, (_, i): Point => {
      const angle = ((i % 32) * Math.PI) / 16;
      return [n("cx") + rx * Math.cos(angle), n("cy") + ry * Math.sin(angle)];
    }),
  ];
  const { tagName } = shape;
  if (tagName === "path") return pathStrokes(shape.getAttribute("d") ?? "");
  if (tagName === "circle") return oval(n("r"), n("r"));
  if (tagName === "ellipse") return oval(n("rx"), n("ry"));
  if (tagName === "line")
    return [
      [
        [n("x1"), n("y1")],
        [n("x2"), n("y2")],
      ],
    ];
  if (tagName === "rect") {
    const [x, y, w, h] = [n("x"), n("y"), n("width"), n("height")];
    const rx = Math.min(attributeOf(shape, "rx", n("ry")), w / 2);
    const ry = Math.min(attributeOf(shape, "ry", n("rx")), h / 2);
    if (rx === 0 || ry === 0) return pathStrokes(`M${x} ${y}h${w}v${h}h${-w}Z`);
    const corner = (dx: number, dy: number) => `a${rx} ${ry} 0 0 1 ${dx} ${dy}`;
    return pathStrokes(
      `M${x + rx} ${y}h${w - 2 * rx}${corner(rx, ry)}v${h - 2 * ry}${corner(-rx, ry)}` +
        `h${2 * rx - w}${corner(-rx, -ry)}v${2 * ry - h}${corner(rx, -ry)}Z`,
    );
  }
  const points = shape.getAttribute("points") ?? "";
  return pathStrokes(`M${points}${tagName === "polygon" ? "Z" : ""}`);
}

/** The motion of an element, with its easing and its keyframes in order of time. */
export type Motion = AppliedMotion & { easing: string; keyframes: Keyframe[] };

/** The pose of a rendered spinner; see `poseOf`. */
export interface Pose {
  /** Every element a selector finds; throws if there is none. */
  all(selector: string): Element[];
  /** From the coordinates an element is drawn in to those of the frame, or of `within`, a group around it. */
  matrix(target: Target, time: Time, within?: Target): Matrix;
  /** What an element's own transform does: its matrix within the element around it. */
  own(target: Target, time: Time): Matrix;
  /** Where a point of an element is in the frame. */
  point(target: Target, point: Point, time: Time): Point;
  /** Points on the outline in the frame, one list for each stroke. Of a group: everything displayed in it. */
  strokes(target: Target, time: Time): Point[][];
  /** The box around the outline in the frame. */
  box(target: Target, time: Time): Box;
  /**
   * Whether the fill or the stroke of a shape is seen: neither hidden nor scaled to nothing, a stroke with a width, a
   * fill with an area. Of a group: whether a shape that takes the paint from it is. `transparent` counts as paint: a
   * token that is transparent in color has a color in mono. What clips or covers the shape does not count.
   */
  seen(target: Target, paint: Paint, time: Time): boolean;
  /**
   * The box around what is painted of one shape, its stroke and its clips counted; undefined if nothing is.
   * The stroke is that of a round pen: a sharp corner without `stroke-linejoin:round` reaches further.
   */
  painted(target: Target, time: Time): Box | undefined;
  /** A property of the element itself, with `var()` filled in. Not inherited; `transform` is for `matrix`. */
  value(target: Target, property: string, time: Time): string | undefined;
  /** `value`, or what the element inherits from the groups around it. */
  inherited(target: Target, property: string, time: Time): string | undefined;
  /** How opaque an element is with every group around it; 0 if one of them is not displayed. */
  opacity(target: Target, time: Time): number;
  /** The motion the cascade leaves on an element, if any. */
  motion(target: Target): Motion | undefined;
}

/** Reads the pose of what a species' `setup` rendered: `poseOf(setup({ behavior: "hop" }).frame)`. */
export function poseOf(frame: HTMLElement): Pose {
  const css = speciesCss(frame);
  if (/@(?!keyframes )|\/\*|!important/.test(css))
    throw new Error("an at-rule, a comment or !important in the species CSS cannot be read");
  const root = frame.querySelector("svg") as SVGSVGElement;
  const rules = styleRules(css);

  const all = (selector: string) => {
    const found = [...root.querySelectorAll(selector)];
    if (found.length === 0) throw new Error(`nothing is ${selector}`);
    return found;
  };
  const named = new Map<string, Element>();
  const one = (target: Target): Element => {
    if (typeof target !== "string") {
      if (!root.contains(target)) throw new Error("an element of another frame");
      return target;
    }
    const known = named.get(target);
    if (known) return known;
    const [element, ...more] = all(target);
    if (more.length > 0) throw new Error(`${more.length + 1} elements are ${target}`);
    named.set(target, element as Element);
    return element as Element;
  };

  const matching = new Map<Element, { rule: StyleRule; weight: number }[]>();
  /** What inline style and the cascade leave of a property on an element, as it is written. */
  const declared = (element: Element, property: string): string | undefined => {
    const inline = (element as SVGElement).style.getPropertyValue(property);
    if (inline) return inline;
    let found = matching.get(element);
    if (!found) {
      found = rules
        .map((rule) => ({ rule, weight: specificity(element, rule) }))
        .filter(({ weight }) => weight > 0)
        .sort((a, b) => a.weight - b.weight);
      matching.set(element, found);
    }
    return found
      .flatMap(({ rule }) => rule.declarations)
      .filter(([name]) => name === property)
      .at(-1)?.[1];
  };

  /** Fills in `var()` with the custom properties of the element, which are inherited. */
  const fill = (element: Element, text: string): string => {
    const filled = text.replace(
      /var\(\s*(--[\w-]+)\s*(?:,([^()]*))?\)/g,
      (_, name: string, fallback?: string) => {
        for (let e: Element | null = element; e; e = e === frame ? null : e.parentElement) {
          const value = declared(e, name);
          if (value !== undefined) return fill(e, value);
        }
        if (fallback === undefined) throw new Error(`${name} is not set`);
        return fallback.trim();
      },
    );
    if (filled === text && text.includes("var(")) throw new Error(`cannot fill in ${text}`);
    return filled.includes("var(") ? fill(element, filled) : filled;
  };

  const motions = new Map<Element, Motion | undefined>();
  const motionOf = (element: Element): Motion | undefined => {
    if (!motions.has(element)) {
      const motion = easedMotion(element, css);
      motions.set(element, motion && { ...motion, keyframes: readKeyframes(css, motion.name) });
    }
    return motions.get(element);
  };

  const stills = new Map<Element, Map<string, string | undefined>>();
  /** The value without motion; an attribute counts where no rule sets the property. */
  const still = (element: Element, property: string): string | undefined => {
    const known = stills.get(element) ?? new Map<string, string | undefined>();
    stills.set(element, known);
    if (!known.has(property)) {
      const value = declared(element, property) ?? element.getAttribute(property) ?? undefined;
      known.set(property, value === undefined ? undefined : fill(element, value));
    }
    return known.get(property);
  };

  interface Step {
    at: number;
    value: string;
    easing: string;
    /** The value read, for a transform. */
    fns: Fn[];
  }
  interface Track {
    motion: Motion;
    steps: Step[];
  }
  const tracks = new Map<Element, Map<string, Track | undefined>>();
  /** The keyframes that set a property. Where 0 % or 100 % does not, the value without motion counts. */
  const track = (element: Element, property: string): Track | undefined => {
    const known = tracks.get(element) ?? new Map<string, Track | undefined>();
    tracks.set(element, known);
    if (known.has(property)) return known.get(property);
    const motion = motionOf(element);
    const step = (at: number, value: string, easing: string): Step => ({
      at,
      value,
      easing,
      fns: property === "transform" ? parseTransform(value) : [],
    });
    const steps = (motion?.keyframes ?? [])
      .filter(({ set }) => property in set)
      .map(({ at, set, easing }) =>
        step(at, fill(element, set[property] as string), easing ?? motion?.easing ?? ""),
      );
    let result: Track | undefined;
    if (motion && steps.length > 0) {
      for (const at of [0, 1]) {
        if (steps.some((known) => known.at === at)) continue;
        const value =
          (property === "transform" ? cssTransform(element) : still(element, property)) ??
          INITIAL[property];
        if (value === undefined)
          throw new Error(`${motion.name} does not begin with a ${property}`);
        const easing = motion.keyframes.find((k) => k.at === at)?.easing ?? motion.easing;
        steps.push(step(at, value, easing));
      }
      result = { motion, steps: steps.sort((a, b) => a.at - b.at) };
    }
    known.set(property, result);
    return result;
  };

  const check = (time: Time) => {
    if (time !== "rest" && !Number.isFinite(time)) throw new Error(`${time} is not a time`);
  };

  /** The keyframes before and after a time, and how far the value is from the one to the other. */
  const between = ({ motion, steps }: Track, seconds: number) => {
    const cycles = rounded((seconds - motion.delay) / motion.seconds);
    const phase = rounded(cycles - Math.floor(cycles));
    const next = steps.findIndex(({ at }) => at > phase);
    const [from, to] = [steps[next - 1], steps[next]];
    if (!from || !to) throw new Error(`${motion.name} has nothing around ${phase}`);
    const share = eased(from.easing, (phase - from.at) / (to.at - from.at));
    return { from, to, share };
  };

  const value = (target: Target, property: string, time: Time): string | undefined => {
    if (property === "transform") throw new Error("use matrix() for a transform");
    check(time);
    const element = one(target);
    const moving = time === "rest" ? undefined : track(element, property);
    if (!moving) return still(element, property);
    const { from, to, share } = between(moving, time as number);
    return mixValues(from.value, to.value, share);
  };

  /** The transform the CSS sets without motion, which replaces the attribute. */
  const cssTransform = (element: Element): string | undefined => {
    const found = declared(element, "transform");
    if (found === undefined && element.hasAttribute("transform") && motionOf(element))
      throw new Error("keyframes without 0 % or 100 % on an element with a transform attribute");
    return found === undefined ? undefined : fill(element, found);
  };

  /** What does not change over time in how an element is placed in the one around it. */
  const placing = new Map<
    Element,
    { unknown?: string; origin: Point; attribute: Matrix; ruled?: Matrix; port: Matrix }
  >();
  const place = (element: Element) => {
    let found = placing.get(element);
    if (found) return found;
    const origin = originOf(still(element, "transform-origin"));
    const text = declared(element, "transform");
    const attribute = element.getAttribute("transform");
    found = {
      unknown: UNKNOWN.find((property) => declared(element, property) !== undefined),
      origin,
      attribute: toMatrix(parseTransform(attribute ?? "none", true)),
      ruled: text === undefined ? undefined : toMatrix(parseTransform(fill(element, text))),
      port: element.tagName === "svg" && element !== root ? viewport(element) : IDENTITY,
    };
    placing.set(element, found);
    return found;
  };

  /** From an element's own coordinates to those of the element around it. */
  const placed = (element: Element, time: Time): Matrix => {
    const { unknown, origin, attribute, ruled, port } = place(element);
    if (unknown) throw new Error(`${unknown} on ${element.getAttribute("class")} cannot be read`);
    const moving = time === "rest" ? undefined : track(element, "transform");
    let moved = ruled;
    if (moving) {
      const { from, to, share } = between(moving, time as number);
      moved = mixTransforms(from.fns, to.fns, share);
    }
    if (!moved) {
      // Browsers do not agree on whether the origin counts for the attribute
      if (attribute !== IDENTITY && (origin[0] !== 0 || origin[1] !== 0))
        throw new Error("a transform-origin on an element with a transform attribute");
      return times(attribute, port);
    }
    return times(times(times(move(...origin), moved), move(-origin[0], -origin[1])), port);
  };

  const latest = new Map<Element, { time: Time; m: Matrix }>();
  /** `placed`, kept for as long as the same time is asked for: many shapes share their groups. */
  const own = (element: Element, time: Time): Matrix => {
    let found = latest.get(element);
    if (found?.time !== time) latest.set(element, (found = { time, m: placed(element, time) }));
    return found.m;
  };

  const matrixTo = (element: Element, time: Time, end: Element | null): Matrix => {
    check(time);
    let m = IDENTITY;
    for (let e: Element | null = element; e !== end; e = e.parentElement) {
      if (!e || e === frame) throw new Error("not a group around the element");
      m = times(own(e, time), m);
    }
    return m;
  };
  const matrix = (target: Target, time: Time, within?: Target) =>
    matrixTo(one(target), time, within === undefined ? root.parentElement : one(within));

  const outlines = new Map<Element, Point[][]>();
  const outline = (shape: Element): Point[][] => {
    const found = outlines.get(shape) ?? shapeStrokes(shape);
    outlines.set(shape, found);
    return found;
  };

  /** The strokes of everything an element draws; `m` takes them from its own coordinates to the frame. */
  const draw = (element: Element, m: Matrix, time: Time, depth = 0): Point[][] => {
    if (SHAPES.includes(element.tagName))
      return outline(element).map((stroke) => stroke.map((p) => apply(m, p)));
    if (!GROUPS.includes(element.tagName) || depth > 50)
      throw new Error(`an outline of <${element.tagName}>`);
    let [children, inner] = [[...element.children], m];
    if (element.tagName === "use") {
      const id = element.getAttribute("href") ?? element.getAttribute("xlink:href") ?? "";
      const used = [...root.querySelectorAll("[id]")].filter((e) => `#${e.id}` === id);
      if (used.length !== 1 || used[0]?.tagName === "symbol")
        throw new Error(`a use of ${id} cannot be read`);
      [children, inner] = [
        used,
        times(m, move(attributeOf(element, "x"), attributeOf(element, "y"))),
      ];
    }
    return children
      .filter((e) => !UNDRAWN.includes(e.tagName) && still(e, "display") !== "none")
      .flatMap((e) => draw(e, times(inner, own(e, time)), time, depth + 1));
  };
  const strokes = (target: Target, time: Time) => {
    const element = one(target);
    const found = draw(element, matrix(element, time), time);
    if (found.length === 0) throw new Error("an outline of nothing");
    return found;
  };

  const opacity = (target: Target, time: Time): number => {
    let product = 1;
    for (let e: Element | null = one(target); e && e !== frame; e = e.parentElement) {
      if (still(e, "display") === "none") return 0;
      product *= amount(value(e, "opacity", time) ?? "1", "");
    }
    return product;
  };

  const inherited = (target: Target, property: string, time: Time): string | undefined => {
    for (let e: Element | null = one(target); e && e !== frame; e = e.parentElement) {
      const found = value(e, property, time);
      if (found !== undefined && found !== "inherit") return found;
    }
    return undefined;
  };

  /** What an element lets through of itself and of everything in it, if it clips. */
  const clipOf = (element: Element, time: Time): Box | undefined => {
    if (element.tagName === "svg" && element !== root) {
      if (still(element, "overflow") === "visible") return undefined;
      const [x, y, w, h] = ["x", "y", "width", "height"].map((n) => attributeOf(element, n));
      const m = matrixTo(element.parentElement as Element, time, root.parentElement);
      return boxOf(
        pathStrokes(`M${x} ${y}h${w}v${h}h-${w}Z`).flatMap((s) => s.map((p) => apply(m, p))),
      );
    }
    const clip = still(element, "clip-path") ?? "none";
    if (clip === "none") return undefined;
    const id = /^url\(["']?#([^"')]+)["']?\)$/.exec(clip)?.[1];
    const found = [...root.querySelectorAll("[id]")].filter((e) => e.id === id);
    if (found.length !== 1 || found[0]?.getAttribute("clipPathUnits") === "objectBoundingBox")
      throw new Error(`a clip-path of ${clip} cannot be read`);
    const m = times(matrix(element, time), own(found[0] as Element, time));
    return boxOf(
      [...(found[0]?.children ?? [])].flatMap((e) => draw(e, times(m, own(e, time)), time)).flat(),
    );
  };

  const strokeWidth = (shape: Element, time: Time): number => {
    const { n, unit } = quantity(inherited(shape, "stroke-width", time) ?? "1");
    if (unit !== "" && unit !== "px") throw new Error(`a stroke ${unit} wide`);
    return n;
  };

  const areas = new Map<Element, boolean>();
  /** Whether the outline of a shape is more than a point or a line that is level or upright. */
  const hasArea = (shape: Element): boolean => {
    if (!areas.has(shape)) {
      const { width, height } = boxOf(outline(shape).flat());
      areas.set(shape, width > 0 && height > 0);
    }
    return areas.get(shape) as boolean;
  };

  /** Whether a shape has a fill or a stroke that would be seen if the shape is. */
  const hasPaint = (shape: Element, paint: Paint, time: Time): boolean => {
    const color = inherited(shape, paint, time) ?? (paint === "fill" ? "#000000" : "none");
    if (color === "none" || amount(inherited(shape, `${paint}-opacity`, time) ?? "1", "") === 0)
      return false;
    if (paint === "stroke" && strokeWidth(shape, time) === 0) return false;
    // Without an area a line has no fill, and a circle or a rectangle is not drawn at all
    const isLine = !["circle", "ellipse", "rect"].includes(shape.tagName);
    return hasArea(shape) || (paint === "stroke" && isLine);
  };

  /** Whether nothing of a shape is seen, whatever its paint: it or a group around it is hidden or scaled to nothing. */
  const isHidden = (shape: Element, time: Time): boolean => {
    if (opacity(shape, time) === 0) return true;
    for (let e: Element | null = shape; e && e !== root; e = e.parentElement) {
      if (UNDRAWN.includes(e.tagName)) return true;
      // What cannot be placed is taken to keep its size
      const [a, b, c, d] = place(e).unknown ? IDENTITY : own(e, time);
      if (Math.abs(a * d - b * c) < 1e-9) return true;
    }
    return false;
  };

  const expectShape = (element: Element) => {
    if (!SHAPES.includes(element.tagName)) throw new Error(`<${element.tagName}> is not one shape`);
  };

  const seen = (target: Target, paint: Paint, time: Time): boolean => {
    const element = one(target);
    if (element.tagName === "g")
      return [...element.children].some(
        (child) =>
          !UNDRAWN.includes(child.tagName) &&
          value(child, paint, time) === undefined &&
          seen(child, paint, time),
      );
    expectShape(element);
    return hasPaint(element, paint, time) && !isHidden(element, time);
  };

  const painted = (target: Target, time: Time): Box | undefined => {
    const shape = one(target);
    expectShape(shape);
    if (isHidden(shape, time)) return undefined;
    const width = hasPaint(shape, "stroke", time) ? strokeWidth(shape, time) : 0;
    if (width === 0 && !hasPaint(shape, "fill", time)) return undefined;
    const m = matrix(shape, time);
    // How far a circle around a point reaches once the matrix has made an ellipse of it
    const [rx, ry] = [Math.hypot(m[0], m[2]), Math.hypot(m[1], m[3])].map(
      (scale) => (scale * width) / 2,
    ) as Point;
    const box = boxOf(draw(shape, m, time).flat());
    let [left, right, top, bottom] = [box.left - rx, box.right + rx, box.top - ry, box.bottom + ry];
    for (let e: Element | null = shape; e && e !== frame; e = e.parentElement) {
      const clip = clipOf(e, time);
      if (!clip) continue;
      [left, right] = [Math.max(left, clip.left), Math.min(right, clip.right)];
      [top, bottom] = [Math.max(top, clip.top), Math.min(bottom, clip.bottom)];
      if (left >= right || top >= bottom) return undefined;
    }
    return boxOf([
      [left, top],
      [right, bottom],
    ]);
  };

  return {
    all,
    matrix,
    seen,
    painted,
    opacity,
    inherited,
    own: (target, time) => {
      check(time);
      return own(one(target), time);
    },
    strokes,
    value,
    point: (target, point, time) => apply(matrix(target, time), point),
    box: (target, time) => boxOf(strokes(target, time).flat()),
    motion: (target) => motionOf(one(target)),
  };
}

/**
 * The one color of all that the selectors, or lists of them, find; `read` says which paint of a part counts, and
 * its color. Fails if two parts differ, if one has no color, and if nothing a selector finds is seen at that time.
 * One part that is seen is enough: many species have a hidden copy of a part, or parts that are never seen all at
 * once.
 */
function colorOf(
  pose: Pose,
  selectors: string[],
  time: Time,
  read: (part: Element) => [Paint, string | undefined],
): string {
  const each = selectors.flatMap((list) => list.split(/,(?![^(]*\))/));
  const colors = each.flatMap((selector) => {
    const parts = pose.all(selector).map((part) => [part, ...read(part)] as const);
    const seen = parts.some(([part, paint]) => pose.seen(part, paint, time));
    expect(seen, `${selector} is seen at ${time}`).toBe(true);
    return parts.map(([, , color]) => color);
  });
  expect([...new Set(colors)], `the one color of ${selectors.join(", ")} at ${time}`).toEqual([
    expect.stringMatching(HEX),
  ]);
  return colors[0] as string;
}

/**
 * The color of a part that is seen: what a selector finds is all painted in it, not by a group around it.
 * `property` is "stroke" for a line. Fails as `colorOf` does.
 */
export function paintOf(
  pose: Pose,
  selector: string,
  property: Paint = "fill",
  time: Time = "rest",
) {
  return colorOf(pose, [selector], time, (part) => [property, pose.value(part, property, time)]);
}

/**
 * Reads what the parts of a spinner are painted with: `painter(setup({ morph }).frame)(".rs-lg-body", ".rs-lg-limb")` is
 * the one color of all they find, the fill of a shape and the stroke of a line (`fill:none`), inherited or not.
 * Fails as `colorOf` does.
 */
export function painter(frame: HTMLElement, time: Time = "rest") {
  const pose = poseOf(frame);
  return (...selectors: string[]): string =>
    colorOf(pose, selectors, time, (part) => {
      const paint = pose.inherited(part, "fill", time) === "none" ? "stroke" : "fill";
      return [paint, pose.inherited(part, paint, time)];
    });
}

/** What an inner svg does to the coordinates in it. */
function viewport(svg: Element): Matrix {
  const n = (name: string) => attributeOf(svg, name);
  const box = svg.getAttribute("viewBox");
  if (box === null) return move(n("x"), n("y"));
  if (svg.hasAttribute("preserveAspectRatio")) throw new Error("preserveAspectRatio");
  const [left = 0, top = 0, width = 0, height = 0] = box
    .trim()
    .split(/[\s,]+/)
    .map((side) => amount(side, ""));
  const scale = Math.min(n("width") / width, n("height") / height);
  if (!(scale > 0)) throw new Error(`an inner svg with the viewBox ${box} and no size`);
  return [
    scale,
    0,
    0,
    scale,
    n("x") + (n("width") - width * scale) / 2 - left * scale,
    n("y") + (n("height") - height * scale) / 2 - top * scale,
  ];
}

/** The times of one cycle from 0, `step` seconds apart; the last is before the end of the cycle. */
export function moments(cycleSeconds: number, step = 0.05): number[] {
  const count = Math.round(cycleSeconds / step);
  if (!(count > 0)) throw new Error(`no moments every ${step} s in ${cycleSeconds} s`);
  return Array.from({ length: count }, (_, i) => (i * cycleSeconds) / count);
}

/** The numbers from `from` to `to`, both included, `step` apart. */
export const range = (from: number, to: number, step = 1): number[] =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

/** The point or the time that scores highest, the first of several. Throws when there is none. */
export function maxBy<T>(all: T[], score: (one: T) => number): T {
  if (all.length === 0) throw new Error("the first of nothing");
  return all.reduce((best, one) => (score(one) > score(best) ? one : best));
}

/** The point or the time that scores lowest: `minBy(line, ([, y]) => y)` is the top of a line. */
export const minBy = <T>(all: T[], score: (one: T) => number): T =>
  maxBy(all, (one) => -score(one));

/** The point of a line that is farthest from another point: the tip of a limb, seen from its root. */
export const farthest = (line: Point[], from: Point): Point =>
  maxBy(line, (p) => distance(p, from));

/** How long a line is, from its first point through all others to its last. Throws when there is none. */
export function lengthOf(line: Point[]): number {
  if (line.length === 0) throw new Error("the length of nothing");
  return line.reduce((sum, p, i) => sum + distance(p, line[i - 1] ?? p), 0);
}

/** A line with points at most 1 apart on its straight parts too, of which a path has only the ends. */
export function dense(line: Point[]): Point[] {
  if (line.length === 0) throw new Error("points on nothing");
  return line.flatMap((to, i) => {
    const from = line[i - 1] ?? to;
    const count = Math.max(1, Math.ceil(distance(from, to)));
    return range(1, count).map((k) => along([from, to], k / count));
  });
}

/** How near the nearest point of a line is to another point. A straight part counts only after `dense`. */
export const distanceTo = (line: Point[], point: Point): number =>
  distance(
    minBy(line, (p) => distance(p, point)),
    point,
  );

/** An outline, `dense` all the way round: a fill is closed even where its path is not. */
const closed = (shape: Point[]): Point[] => dense([...shape, ...shape.slice(0, 1)]);

/**
 * How near two shapes come to each other, each given as its one outline: 0 if one reaches into the other. Measured
 * between points at most 1 apart: up to about 0.5 too much, and not always 0 where parts thinner than 1 cross.
 */
export function gapBetween(one: Point[], other: Point[]): number {
  const [a, b] = [closed(one), closed(other)];
  if (a.some((p) => isInside(p, b)) || b.some((p) => isInside(p, a))) return 0;
  return Math.min(...a.map((p) => distanceTo(b, p)));
}

/**
 * How far one shape reaches out of another, each given as its one outline: 0 if it lies inside. Measured between points
 * at most 1 apart: up to about 0.5 off, also where the shapes share a side.
 */
export function overhang(one: Point[], other: Point[]): number {
  const [a, b] = [closed(one), closed(other)];
  return Math.max(...a.map((p) => (isInside(p, b) ? 0 : distanceTo(b, p))));
}

/** How far some values are apart, from the smallest to the largest. Throws when there are none. */
export function spread(values: number[]): number {
  if (values.length === 0) throw new Error("the spread of nothing");
  return Math.max(...values) - Math.min(...values);
}

/** The first line or outline of a part in the frame: the only one of a path that is drawn in one go. */
export function outline(pose: Pose, part: Target, time: Time): Point[] {
  const [first] = pose.strokes(part, time);
  if (first === undefined) throw new Error("the outline of nothing");
  return first;
}

/**
 * Where the `transform-origin` of a part is in the frame: the point it turns on, if its CSS transform has any
 * `translate` before the `rotate`. The center of a `rotate(90 10 2)` in a `transform` attribute is not found.
 */
export function jointOf(pose: Pose, part: Target, time: Time): Point {
  return pose.point(part, originOf(pose.value(part, "transform-origin", "rest")), time);
}

/** How much the velocity of a point changes at a time, in units per second: much where it turns round at full speed. */
export function jolt(at: (seconds: number) => Point, time: number): number {
  const [before, now, after] = [-0.02, 0, 0.02].map((off) => at(time + off)) as [
    Point,
    Point,
    Point,
  ];
  // Where it would be next if it went on as before
  return distance([2 * now[0] - before[0], 2 * now[1] - before[1]], after) / 0.02;
}

/** How wide a line is, in the coordinates it is drawn in. Fails if it is not seen. */
export function strokeWidth(pose: Pose, line: Target, time: Time): number {
  expect(pose.seen(line, "stroke", time), `a line is seen at ${time}`).toBe(true);
  return Number.parseFloat(pose.value(line, "stroke-width", time) ?? "");
}

/**
 * The color on top at a place in the frame, that of a line or of an area; undefined where nothing is painted. What is
 * not fully opaque or `transparent` does not count. A dashed line counts as a whole one, an area without its holes.
 */
export function colorAt(pose: Pose, place: Point, time: Time): string | undefined {
  for (const shape of pose.all(SHAPES.join()).reverse()) {
    const box = pose.painted(shape, time);
    if (!box || pose.opacity(shape, time) < 1) continue;
    if (Math.abs(place[0] - box.x) > box.width / 2 || Math.abs(place[1] - box.y) > box.height / 2)
      continue;
    const lines = pose.strokes(shape, time);
    const width = Number.parseFloat(pose.inherited(shape, "stroke-width", time) ?? "1");
    const reach = (width * scaleOf(pose.matrix(shape, time))) / 2;
    const covers = {
      stroke: () => lines.some((line) => distanceTo(dense(line), place) < reach),
      fill: () => lines.some((line) => isInside(place, line)),
    };
    for (const paint of ["stroke", "fill"] as const) {
      const color = pose.inherited(shape, paint, time);
      if (color !== "transparent" && pose.seen(shape, paint, time) && covers[paint]())
        return color ?? "black";
    }
  }
  return undefined;
}

/** The stretches of times with the same label, in order: "open" from 0 to 1.2, "closed" from 1.25 to 2. */
export function runs<T>(times: number[], label: (time: number) => T) {
  const found: { is: T; from: number; to: number }[] = [];
  for (const time of times) {
    const is = label(time);
    const last = found.at(-1);
    if (last?.is === is) last.to = time;
    else found.push({ is, from: time, to: time });
  }
  return found;
}

/** The length after which the dashes of a line repeat, in the coordinates it is drawn in. */
function dashLength(pose: Pose, line: Target, time: Time): number {
  const dashes = (pose.value(line, "stroke-dasharray", time) ?? "").split(/[\s,]+(?![^(]*\))/);
  // With an odd number of dashes, dashes and gaps change places from one repetition to the next
  return dashes.reduce((sum, dash) => sum + quantity(dash).n, 0) * (1 + (dashes.length % 2));
}

/**
 * A level line of dashes that passes by, by its `stroke-dashoffset`, by a transform or by both. `at` is where
 * its pattern begins, from left to right in the frame, and `repeat` the length of the pattern there: what
 * `expectPlanted` asks for.
 */
export function dashesOf(pose: Pose, line: Target): { at(time: Time): number; repeat: number } {
  const m = pose.matrix(line, 0);
  const [stroke] = shapeStrokes(typeof line === "string" ? (pose.all(line)[0] as Element) : line);
  const [begin, end] = [stroke?.[0], stroke?.at(-1)] as [Point, Point];
  const [[x0, y0], [x1, y1]] = [apply(m, begin), apply(m, end)];
  if (Math.abs(y1 - y0) > 1e-6 || x0 === x1) throw new Error("dashes on a line that is not level");
  const scale = scaleOf(m);
  return {
    at: (time) => {
      const start = pose.point(line, begin, time)[0];
      // A larger offset moves the dashes back to the beginning of the line
      const offset = quantity(pose.value(line, "stroke-dashoffset", time) ?? "0").n * scale;
      return start - Math.sign(x1 - x0) * offset;
    },
    repeat: dashLength(pose, line, 0) * scale,
  };
}

/**
 * Fails if anything that is painted leaves the frame at rest or at any time of the cycle, every `step`
 * seconds. What is hidden, scaled to nothing, or cut off by a clip inside the frame does not count.
 */
export function expectInFrame(
  pose: Pose,
  cycleSeconds: number,
  {
    parts = "*",
    except,
    step = 0.04,
    overshoot = 0,
  }: {
    /** Selects the shapes, or groups of them, to look at. */
    parts?: string;
    /** Selects what may leave the frame, with everything in it: a ground that passes by. */
    except?: string;
    step?: number;
    /** How far a part may reach over the edge. Less than 0: how far it has to stay away from it. */
    overshoot?: number;
  } = {},
): void {
  const shapes = pose
    .all(SHAPES.join())
    .filter((shape) => shape.closest(parts) && !(except && shape.closest(except)));
  const seen = new Set<Element>();
  const worst = new Map<string, { over: number; time: Time }>();
  for (const time of ["rest" as const, ...moments(cycleSeconds, step)]) {
    for (const shape of shapes) {
      const box = pose.painted(shape, time);
      if (!box) continue;
      seen.add(shape);
      const over = -Math.min(box.left, box.top, 100 - box.right, 100 - box.bottom);
      const name = shape.getAttribute("class") ?? shape.outerHTML;
      if (over > overshoot && over > (worst.get(name)?.over ?? -Infinity))
        worst.set(name, { over, time });
    }
  }
  expect(seen.size, "shapes that are seen").toBeGreaterThan(0);
  const found = [...worst].map(
    ([name, { over, time }]) => `${name}: ${over.toFixed(2)} at ${time}`,
  );
  expect(found, "over the edge of the frame, and when most").toEqual([]);
}

/**
 * Fails unless a foot keeps its height and moves exactly as the ground does while it carries weight.
 * `ground` is how far the ground has moved to the right, in the coordinates of the frame. If it is a pattern
 * that starts again, give its length as `repeat`.
 */
export function expectPlanted(
  foot: (seconds: number) => Point,
  ground: (seconds: number) => number,
  { from, to, slack, repeat }: { from: number; to: number; slack: number; repeat?: number },
): void {
  // A short pattern would hide a slide
  if (repeat !== undefined) expect(repeat).toBeGreaterThan(4 * slack);
  const [[x, y], start] = [foot(from), ground(from)];
  for (let i = 0; i <= 20; i++) {
    const time = from + ((to - from) * i) / 20;
    const [u, v] = foot(time);
    let slip = u - x - (ground(time) - start);
    if (repeat) slip -= Math.round(slip / repeat) * repeat;
    expect(Math.abs(slip), `slides at ${time}`).toBeLessThan(slack);
    expect(Math.abs(v - y), `height at ${time}`).toBeLessThan(slack);
  }
}

/** The colors that are not seen at any of the times: no shape shows a fill or a stroke of them. */
export function unseenColors(pose: Pose, colors: string[], times: Time[]): string[] {
  const shapes = pose.all(SHAPES.join());
  const unseen = new Set(colors);
  for (const time of times) {
    if (unseen.size === 0) break;
    for (const shape of shapes)
      for (const paint of ["fill", "stroke"] as const) {
        const color = pose.inherited(shape, paint, time) ?? "";
        if (unseen.has(color) && pose.seen(shape, paint, time)) unseen.delete(color);
      }
  }
  return [...unseen];
}

/**
 * Fails unless the animal is seen in the frame at 0 s (what a user sees first) and at rest (what a user sees under
 * reduced motion): what is painted in its main color at rest, at least half opaque, has to cover 2 percent of the
 * frame, each part taken as its box. `color` is what the `color` prop was set to.
 */
export function expectSeen(pose: Pose, color: string, except?: string): void {
  const body = pose
    .all(SHAPES.join())
    .filter((shape) =>
      ["fill", "stroke"].some((paint) => pose.inherited(shape, paint, "rest") === color),
    )
    .filter((shape) => !(except && shape.closest(except)));
  for (const time of ["rest", 0] as const) {
    let area = 0;
    for (const shape of body) {
      const box = pose.painted(shape, time);
      if (!box || pose.opacity(shape, time) < 0.5) continue;
      const width = Math.min(box.right, 100) - Math.max(box.left, 0);
      const height = Math.min(box.bottom, 100) - Math.max(box.top, 0);
      area += Math.max(width, 0) * Math.max(height, 0);
    }
    expect(area / 100, `percent of the frame in the main color at ${time}`).toBeGreaterThan(2);
  }
}

/**
 * Fails if the motion of any element jumps where its period starts again. A dash pattern may move by whole
 * lengths, and what cannot be seen at the seam may jump. `except` selects elements to leave out.
 */
export function expectSeamless(pose: Pose, except?: string): void {
  let checked = 0;
  for (const element of pose.all("*")) {
    const motion = pose.motion(element);
    if (!motion || (except && element.matches(except))) continue;
    checked++;
    const start = motion.delay + motion.seconds;
    const end = start - motion.seconds * 1e-7;
    if (pose.opacity(element, end) < 1e-3 && pose.opacity(element, start) < 1e-3) continue;
    const where = `the seam of ${motion.name}`;
    const around = element.parentElement as Element;
    const [before, after] = [end, start].map((time) => pose.matrix(element, time, around));
    after?.forEach((n, i) => expect(n, where).toBeCloseTo(before?.[i] ?? Number.NaN, 3));
    for (const property of new Set(motion.keyframes.flatMap(({ set }) => Object.keys(set)))) {
      if (property === "transform") continue;
      const [last = "", first = ""] = [end, start].map((time) =>
        pose.value(element, property, time),
      );
      if (last === first) continue;
      let step = quantity(first).n - quantity(last).n;
      if (property === "stroke-dashoffset") {
        const length = dashLength(pose, element, start);
        step -= Math.round(step / length) * length;
      }
      expect(step, `${property} at ${where}`).toBeCloseTo(0, 3);
    }
  }
  expect(checked, "elements that move").toBeGreaterThan(0);
}
