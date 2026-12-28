import { describe, expect, it } from "vitest";
import {
  CHAMBERED_NAUTILUS_INFO,
  ChamberedNautilusSpinner,
} from "../../src/mollusks/chambered-nautilus";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  farthest,
  isInside,
  isOver,
  maxBy,
  minBy,
  moments,
  outline,
  paintOf,
  poseOf,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(ChamberedNautilusSpinner);
const JET = poseOf(setup({ behavior: "jet" }).frame);
const HIDE = poseOf(setup({ behavior: "hide" }).frame);
const PUSH = moments(2.4);
const CYCLE = moments(6);

const [SHELL, FAN, FLAME] = [".rs-nt-shell", ".rs-nt-fan", ".rs-nt-flame:not(.rs-nt-fan)"];
const RIM = ".rs-nt-shell ~ .rs-nt-rim";
const [ROCK, BODY, LOOK] = [".rs-nt-rock", ".rs-nt-body", ".rs-nt-look"];
const [HOOD, SEAM, WART, SKIN] = [".rs-nt-hood", ".rs-nt-hem", ".rs-nt-wart", ".rs-nt-skin"];
const [EYE, PUPIL, GROOVE] = [".rs-nt-eye", ".rs-nt-pupil", ".rs-nt-slit"];
const [ARM, SHEATH, FUNNEL] = [".rs-nt-draw:has(.rs-nt-tip)", ".rs-nt-sheath", ".rs-nt-funnel"];
const [WATER, SPECK] = [".rs-nt-jet", ".rs-nt-speck"];

const originOf = (p: Pose, part: string) =>
  p.value(part, "transform-origin", 0)!.split(" ").map(Number.parseFloat) as Point;
const nearest = (line: Point[], to: Point) => Math.min(...line.map((p) => distance(p, to)));
/** The middle of the coil, on which the body turns. */
const middle = (p: Pose, t: Time) => p.point(BODY, originOf(p, BODY), t);
/** How far the hood is turned down, and how far the tentacles are drawn in. */
const shut = (t: Time) => turnOf(HIDE.own(BODY, t));
const drawn = (t: Time) => -HIDE.own(HIDE.all(ARM)[0]!, t)[4];

/** The root and the tip of every tentacle. */
const arms = (p: Pose, t: Time) =>
  p.all(ARM).map((arm) => {
    const root = p.point(arm, [0, 0], t);
    return { root, tip: farthest(p.strokes(arm.querySelector(".rs-nt-tip")!, t).flat(), root) };
  });
/** The end of the funnel, from which the water comes. */
const mouth = (p: Pose, t: Time) => farthest(outline(p, FUNNEL, t), middle(p, t));
/** The two ends of the dash of water on each line of the jet, of those lines where it is seen. */
function water(p: Pose, t: Time) {
  if (!p.seen(WATER, "stroke", t)) return [];
  const [dash, offset] = ["stroke-dasharray", "stroke-dashoffset"].map((property) =>
    Number.parseFloat(p.value(WATER, property, t)!),
  ) as Point;
  return p.strokes(WATER, t).flatMap((line, id) => {
    const [first, last] = [line[0]!, line.at(-1)!];
    const length = distance(first, last);
    const [from, to] = [Math.max(-offset, 0), Math.min(dash - offset, length)];
    if (to <= from) return [];
    const at = (part: number) =>
      [0, 1].map((i) => first[i]! + (part / length) * (last[i]! - first[i]!)) as Point;
    return [{ id, start: at(from), end: at(to) }];
  });
}
const hasWater = (t: Time) => water(JET, t).length > 0;
/** Where the animal is without its rocking, and the direction behind it while the jet drives it. */
const place = (t: Time) => JET.point(ROCK, originOf(JET, ROCK), t);
const driven = minBy(PUSH, (t) => place(t)[0]);
const behind = slopeOf(place(driven), place(0));
/** Whether a place is behind the shell or the hood. */
const covered = (p: Pose, place: Point, t: Time) =>
  [SHELL, HOOD].some((part) => isInside(place, outline(p, part, t)));
/** Whether the eye looks out of the shell. */
const looks = (t: Time) => {
  const { x, y } = HIDE.box(PUPIL, t);
  return !covered(HIDE, [x, y], t);
};

describe("Chambered nautilus", () => {
  describeSpinnerContract(ChamberedNautilusSpinner, CHAMBERED_NAUTILUS_INFO, {
    spec: "115-chambered-nautilus",
    scientificName: "Nautilus pompilius",
    behaviors: { jet: 2.4, hide: 6 },
    morphs: ["normal"],
    primary: "shell",
    secondary: "flame",
    paper: ["shell", "wart", "crease", "eye"],
  });

  it("FR-001: the head to the right, a round shell of over two thirds of the length", () => {
    const [shell, hood] = [JET.box(SHELL, 0), JET.box(HOOD, 0)];
    const front = Math.max(...arms(JET, 0).map(({ tip }) => tip[0]));
    expect(shell.width / shell.height > 0.9 && shell.width / shell.height < 1.15).toBe(true);
    expect(shell.width / (front - shell.left)).toBeGreaterThan(2 / 3);
    expect(hood.right).toBeGreaterThan(shell.right);
    expect(front).toBeGreaterThan(hood.right);
  });

  it("FR-001, FR-014: a smooth spiral without ribs, and no line of a whorl or a chamber on it", () => {
    // From the edge of the opening along the bottom, the back and the top to where the hood begins
    const shell = outline(JET, SHELL, 0);
    const top = shell.indexOf(minBy(shell, (p) => distance(p, outline(JET, HOOD, 0)[0]!)));
    const radii = shell.slice(8, top).map((p) => distance(p, middle(JET, 0)));
    expect(radii.length).toBeGreaterThan(80);
    for (const [i, radius] of radii.slice(1).entries()) expect(radius).toBeLessThan(radii[i]!);
    const over = JET.all("path,circle").filter((part) => isOver(part, JET.all(SHELL)[0]!));
    expect(over).toEqual([FAN, FLAME, RIM].map((part) => JET.all(part)[0]));
    // The points of the two lines lie up to 1 apart
    for (const p of outline(JET, RIM, 0)) expect(nearest(shell, p)).toBeLessThan(1);
  });

  it("FR-002: cream, with red flames that taper from the outer edge, not below the opening", () => {
    const [cream, red] = [channels(paintOf(JET, SHELL)), channels(paintOf(JET, FLAME))];
    expect(luminance(paintOf(JET, SHELL)) > 0.8 && cream[0] > cream[2] + 25, "cream").toBe(true);
    expect(red[0] > red[1] + 80 && red[1] > red[2], "rust-red").toBe(true);
    const [shell, [x, y]] = [outline(JET, SHELL, 0), middle(JET, 0)];
    const flames = JET.strokes(FLAME, 0);
    expect(flames.length).toBeGreaterThan(5);
    for (const flame of flames) {
      const [from, to] = [flame[0]!, flame.at(-1)!];
      for (const edge of [from, to]) expect(nearest(shell, edge)).toBeLessThan(1.5);
      const tip = minBy(flame, (p) => distance(p, [x, y]));
      expect(distance(tip, [x, y])).toBeLessThan(0.75 * distance(from, [x, y]));
      expect(distance(from, to)).toBeGreaterThan(4);
      expect(flame.some((p) => p[0] > x && p[1] > y)).toBe(false);
    }
  });

  it("FR-002: a red-brown fan runs down from the middle of the coil, beside the head", () => {
    expect(paintOf(JET, FAN)).toBe(paintOf(JET, FLAME));
    const [shell, head, center] = [outline(JET, SHELL, 0), outline(JET, SKIN, 0), middle(JET, 0)];
    const rays = JET.strokes(FAN, 0);
    expect(rays.length).toBeGreaterThan(2);
    for (const ray of rays) {
      const tip = farthest(ray, center);
      expect(nearest(ray, center), "from the middle").toBeLessThan(4);
      expect(tip[1] > center[1] + 2 && ray.every((p) => isInside(p, shell)), "down").toBe(true);
      expect(nearest(outline(JET, RIM, 0).slice(-60), tip), "not to the edge").toBeGreaterThan(8);
      expect(nearest(head, tip), "beside the head").toBeLessThan(14);
    }
  });

  it("FR-003: a brown hood with light warts, from the coil over the eye to the tentacles", () => {
    const [brown, wart] = [paintOf(JET, HOOD), paintOf(JET, WART, "stroke")];
    const [r, g, b] = channels(brown);
    expect(r > g + 40 && g > b + 20, "brown").toBe(true);
    expect(luminance(brown)).toBeLessThan(luminance(paintOf(JET, SKIN)) / 2);
    expect(luminance(wart) > luminance(brown) && contrast(wart, brown) > 3).toBe(true);
    const hood = outline(JET, HOOD, 0);
    expect(JET.strokes(WART, 0).length).toBeGreaterThan(4);
    expect(JET.strokes(WART, 0).every(([p]) => isInside(p!, hood, 1))).toBe(true);
    const [eye, box] = [JET.box(EYE, 0), boxOf(hood)];
    expect(nearest(hood, middle(JET, 0))).toBeLessThan(3);
    expect(box.left < eye.left && box.right > eye.right && box.top < eye.top - 10).toBe(true);
    expect(isInside([eye.x, eye.y], hood)).toBe(false);
    for (const { root } of arms(JET, 0)) expect(root[0]).toBeLessThan(box.right);
  });

  it("FR-004: a large light eye with a small hole and a groove down to the edge, no highlight", () => {
    const [eye, hole, groove] = [JET.box(EYE, 0), JET.box(PUPIL, 0), outline(JET, GROOVE, 0)];
    expect(eye.height).toBeGreaterThan(JET.box(HOOD, 0).height / 2);
    expect(luminance(paintOf(JET, EYE))).toBeGreaterThan(0.85);
    expect(hole.width).toBeLessThan(eye.width / 3);
    for (const dark of [paintOf(JET, PUPIL), paintOf(JET, GROOVE, "stroke")])
      expect(luminance(dark)).toBeLessThan(0.05);
    expect(isInside(groove[0]!, outline(JET, PUPIL, 0))).toBe(true);
    expect(eye.bottom - groove.at(-1)![1]).toBeLessThan(1.5);
    // On the disc of the eye there is nothing but these two and the edge of the hood
    const disc = outline(JET, EYE, 0);
    const over = JET.all("path,circle").filter(
      (part) =>
        isOver(part, JET.all(EYE)[0]!) &&
        JET.strokes(part, 0)
          .flat()
          .some((p) => isInside(p, disc)),
    );
    expect(over).toEqual([PUPIL, GROOVE, HOOD, SEAM].map((part) => JET.all(part)[0]));
  });

  it("FR-005: nine short thin tentacles out of sheaths, and below them the funnel", () => {
    const all = arms(JET, 0);
    expect(all).toHaveLength(9);
    for (const { root, tip } of all)
      expect(distance(root, tip)).toBeLessThan(JET.box(SHELL, 0).width / 3);
    expect(JET.all(SHEATH)).toHaveLength(9);
    for (const [i, arm] of JET.all(ARM).entries()) {
      const [parts, sheath] = [[...arm.querySelectorAll("path,circle")], JET.all(SHEATH)[i]!];
      const thick = boxOf(strokesOf(parts[0]!)[0]!).height;
      expect(isOver(sheath, parts[0]!)).toBe(true);
      expect(distance(outline(JET, sheath, 0).at(-1)!, all[i]!.root)).toBeLessThan(0.1);
      expect(thick).toBeLessThan(distance(all[i]!.root, all[i]!.tip) / 3);
      expect(strokeWidth(JET, sheath, 0)).toBeGreaterThan(thick);
      // FR-014: of one color, so without suckers
      const paints = parts.map((part) => JET.inherited(part, "fill", 0));
      expect(new Set(paints).size === 1 && paints[0] !== "none").toBe(true);
    }
    const [funnel] = JET.strokes(FUNNEL, 0);
    const slope = slopeOf(funnel![0]!, mouth(JET, 0));
    expect(slope > 20 && slope < 70, `the funnel points to ${slope}`).toBe(true);
    for (const { root } of all) expect(mouth(JET, 0)[1]).toBeGreaterThan(root[1]);
    expect(strokeWidth(JET, FUNNEL, 0)).toBeGreaterThan(3);
  });

  it("FR-006: water leaves the funnel to the lower right and drives it to the upper left", () => {
    const spells = runs(PUSH, hasWater).filter(({ is }) => is);
    expect(spells).toHaveLength(1);
    const { from, to } = spells[0]!;
    expect(from < 0.4 && to > 0.9 && driven > from + 0.6, "one long push").toBe(true);
    expect(distance(place(0), place(driven))).toBeGreaterThan(10);
    expect(behind > 5 && behind < 45, `behind it is ${behind}`).toBe(true);
    for (const [line] of JET.strokes(WATER, 0).entries()) {
      const at = (t: number) => water(JET, t).find(({ id }) => id === line);
      const first = PUSH.find((t) => at(t))!;
      // Out of the funnel, also when that has turned with the body
      for (const t of [first, 0.4])
        expect(distance(at(t)!.start, mouth(JET, t)), `from the funnel at ${t}`).toBeLessThan(6);
      const { start, end } = at(0.6)!;
      expect(Math.abs(slopeOf(start, end) - behind), "against the way").toBeLessThan(40);
    }
    expect([...CYCLE, "rest" as const].some((t) => water(HIDE, t).length > 0)).toBe(false);
  });

  it("FR-006: one push, which gets faster once and then slower, without a stop on the way", () => {
    const pace = PUSH.filter((t) => t > 0.2 && t < driven).map((t) =>
      distance(place(t), place(t + 0.05)),
    );
    const top = pace.indexOf(Math.max(...pace));
    expect(top > 2 && top < pace.length - 5).toBe(true);
    for (const [i, now] of pace.slice(1).entries()) {
      if (i < top) expect(now, `faster in step ${i}`).toBeGreaterThan(pace[i]!);
      else expect(now, `slower in step ${i}`).toBeLessThan(pace[i]!);
    }
  });

  it("FR-006: the water stays clear of the tentacles", () => {
    const times = [...PUSH.filter(hasWater), "rest" as const];
    expect(times.length).toBeGreaterThan(10);
    for (const t of times) {
      const tentacles = JET.all(`${ARM} path`).flatMap((part) => JET.strokes(part, t).flat());
      for (const { start, end } of water(JET, t))
        for (const share of [0, 0.25, 0.5, 0.75, 1]) {
          const p = [0, 1].map((i) => start[i]! + share * (end[i]! - start[i]!)) as Point;
          const gap = nearest(tentacles, p) - strokeWidth(JET, WATER, t) / 2;
          expect(gap, `at ${t}`).toBeGreaterThan(1);
        }
    }
  });

  it("FR-007: the push tips the shell; it swings past its rest and settles by a smaller swing", () => {
    const tilt = (t: Time) => turnOf(JET.own(ROCK, t));
    const turns = PUSH.filter((t, i) => {
      const [before, now, after] = [tilt(PUSH.at(i - 1)!), tilt(t), tilt(PUSH[i + 1] ?? 0)];
      return (now > before && now >= after) || (now < before && now <= after);
    });
    const swings = turns.map(tilt).filter((angle) => Math.abs(angle) > 0.5);
    expect(swings).toHaveLength(3);
    expect(swings[0]! > 5 && swings[1]! < -4 && swings[2]! > 1).toBe(true);
    expect(-swings[1]! < swings[0]! && swings[2]! < -swings[1]!).toBe(true);
    expect(hasWater(turns.find((t) => tilt(t) > 5)!)).toBe(true);
    expect(tilt(0)).toBe(0);
  });

  it("FR-008: the tentacles are straight in line with the head in the push, and sink after it", () => {
    /** The mean direction of the tentacles, seen from the head. */
    const droop = (t: Time) => {
      const all = arms(JET, t).map(({ root, tip }) => slopeOf(root, tip));
      return all.reduce((sum, one) => sum + one, 0) / all.length - turnOf(JET.matrix(BODY, t));
    };
    for (const t of [
      ...PUSH.filter((t) => t >= PUSH.find(hasWater)! && t <= driven),
      "rest",
    ] as const)
      expect(Math.abs(droop(t)), `in line at ${t}`).toBeLessThan(15);
    for (const t of [0, 1.7, 1.9]) expect(droop(t), `sunk at ${t}`).toBeGreaterThan(20);
    expect(hasWater("rest")).toBe(true);
  });

  it("FR-009: the eye stays level while the shell rocks", () => {
    for (const t of ["rest", ...PUSH] as const)
      expect(Math.abs(turnOf(JET.matrix(LOOK, t))), `at ${t}`).toBeLessThan(4);
  });

  it("FR-010: specks pass to the lower right, above and below, behind and beside the animal", () => {
    const shell = JET.box(SHELL, 0);
    const heights = JET.all(SPECK).map((speck) => {
      expect(isOver(JET.all(SKIN)[0]!, speck)).toBe(true);
      const seen = PUSH.filter((t) => JET.seen(speck, "stroke", t) && JET.opacity(speck, t) > 0.1);
      for (const t of seen) {
        const at = outline(JET, speck, t);
        expect(at.some((p) => covered(JET, p, t))).toBe(false);
        const next = outline(JET, speck, t + 0.05);
        if (JET.opacity(speck, t + 0.05) > 0.1)
          expect(next[0]![0] > at[0]![0] && next[0]![1] > at[0]![1]).toBe(true);
      }
      const half = seen[Math.floor(seen.length / 2)]!;
      return JET.box(speck, half).y < shell.y ? "above" : "below";
    });
    expect(new Set(heights)).toEqual(new Set(["above", "below"]));
    // Seen against the water the animal never goes the other way
    const speck = JET.all(SPECK)[0]!;
    const pace = distance(JET.point(speck, [0, 0], 0.5), JET.point(speck, [0, 0], 0.55));
    for (const t of PUSH) {
      const [from, to] = [place(t), place((t + 0.05) % 2.4)];
      if (to[0] > from[0]) expect(distance(from, to), `falls back at ${t}`).toBeLessThan(pace);
    }
    for (const speck of HIDE.all(SPECK))
      expect(CYCLE.some((t) => HIDE.opacity(speck, t))).toBe(false);
  });

  it("FR-011: tentacles and funnel go in, then the hood turns down behind the edge of the shell", () => {
    const start = (of: (t: Time) => number) => CYCLE.find((t) => of(t) > 1)!;
    expect(start(drawn)).toBeLessThan(start(shut) - 0.2);
    expect(drawn(CYCLE.find((t) => shut(t) > 8)!)).toBeGreaterThan(0.8 * drawn(2));
    for (const sheath of HIDE.all(SHEATH))
      expect(HIDE.matrix(sheath, 2.4, BODY), "the sheaths stay").toEqual(
        HIDE.matrix(sheath, 0, BODY),
      );
    const down = runs(CYCLE, (t) => shut(t) > 0.99 * shut(2.4)).filter(({ is }) => is);
    expect(down).toHaveLength(1);
    const { from, to } = down[0]!;
    expect(to - from).toBeGreaterThan(1);
    for (const t of [from, 2.4, to]) {
      const [hood, shell] = [outline(HIDE, HOOD, t), outline(HIDE, SHELL, t)];
      expect(
        isInside(
          maxBy(hood, (p) => p[1]),
          shell,
        ),
        "behind the edge",
      ).toBe(true);
      expect(nearest(hood, middle(HIDE, t))).toBeLessThan(3);
      const inside = [EYE, FUNNEL, ...HIDE.all(`${ARM} path`), ...HIDE.all(SHEATH)].flatMap(
        (part) => HIDE.strokes(part, t).flat(),
      );
      expect(inside.filter((p) => !covered(HIDE, p, t))).toEqual([]);
    }
  });

  it("FR-012: it opens a little, slower than it closed, and looks out with the tips showing", () => {
    expect(looks(2.4)).toBe(false);
    for (const t of [4.2, "rest"] as const) {
      expect(looks(t), `looks out at ${t}`).toBe(true);
      expect(shut(t) > 8 && shut(t) < 25, `half open at ${t}`).toBe(true);
      expect(drawn(t) > 3 && drawn(t) < drawn(2.4) - 3, `half drawn in at ${t}`).toBe(true);
      const head = [SKIN, SHELL, HOOD].map((part) => outline(HIDE, part, t));
      const out = arms(HIDE, t).filter(({ tip }) => !head.some((part) => isInside(tip, part)));
      expect(out.length, `tips out at ${t}`).toBeGreaterThan(5);
    }
    const pace = CYCLE.map((t) => shut(t + 0.05) - shut(t));
    expect(-Math.min(...pace)).toBeLessThan(0.8 * Math.max(...pace));
  });

  it("FR-012: the tentacles come out all the way when it is open, and feel about", () => {
    const out = CYCLE.filter((t) => t > 4.2 && drawn(t) < 0.5 * drawn(4.2));
    expect(out.length).toBeGreaterThan(5);
    for (const t of out) expect(shut(t)).toBeLessThan(3);
    expect(drawn(0)).toBeCloseTo(0);
    for (const tip of HIDE.all(".rs-nt-tip")) {
      const bends = CYCLE.filter((t) => t > 5 || t < 0.5).map((t) => turnOf(HIDE.own(tip, t)));
      expect(spread(bends), "feels about").toBeGreaterThan(10);
    }
  });

  it("FR-013: in mono a paper line parts the hood from the shell and from the head", () => {
    for (const [behavior, times] of [
      ["jet", PUSH],
      ["hide", CYCLE],
    ] as const) {
      const p = poseOf(setup({ behavior, ...MONO }).frame);
      expect(isOver(p.all(SEAM)[0]!, p.all(HOOD)[0]!)).toBe(true);
      for (const t of times) {
        const seam = outline(p, SEAM, t);
        const hood = outline(p, HOOD, t);
        const bare = seam.filter((q) => !isInside(q, outline(p, SHELL, t)));
        const head = outline(p, SKIN, t);
        expect(strokeWidth(p, SEAM, t)).toBeGreaterThan(1.2);
        for (const q of seam) expect(nearest(hood, q)).toBeLessThan(1);
        for (const q of hood) if (isInside(q, head)) expect(nearest(seam, q)).toBeLessThan(1);
        // Along the coil the line is not hidden behind the shell
        expect(bare.filter((q) => q[1] < p.box(HOOD, t).y).length).toBeGreaterThan(5);
      }
    }
  });

  it("FR-014: it floats: nothing but water and specks is around it or reaches below the shell", () => {
    for (const p of [JET, HIDE]) {
      const around = p.all("path,circle").filter((part) => !part.closest(".rs-nt-surge"));
      expect(around).toEqual(p.all(SPECK));
      const animal = p.all(".rs-nt-surge path,.rs-nt-surge circle");
      const lowest = p.painted(RIM, 0)!.bottom;
      for (const part of animal.filter((one) => !one.matches(WATER)))
        expect(p.painted(part, 0)?.bottom ?? 0, part.outerHTML).toBeLessThan(lowest + 0.1);
    }
  });

  it("FR-015: the outline of the shell holds on a white and on a dark page", () => {
    const rim = paintOf(JET, RIM, "stroke");
    for (const page of ["#ffffff", "#0d1117"]) expect(contrast(rim, page)).toBeGreaterThan(2.5);
    expect(strokeWidth(JET, RIM, 0)).toBeGreaterThan(1);
  });
});
