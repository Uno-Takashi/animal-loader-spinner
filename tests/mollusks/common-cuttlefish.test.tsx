import { describe, expect, it } from "vitest";
import {
  COMMON_CUTTLEFISH_INFO,
  type CommonCuttlefishMorph,
  CommonCuttlefishSpinner,
} from "../../src/mollusks/common-cuttlefish";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, contrast, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  farthest,
  isInside,
  isOver,
  minBy,
  outline,
  painter,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  turnOf,
} from "../pose";

const setup = spinnerSetup(CommonCuttlefishSpinner);
const MORPHS = ["zebra", "mottled", "disruptive"] as const;
const BEHAVIORS = ["hover", "passing-cloud"] as const;
type Behavior = (typeof BEHAVIORS)[number];
const CYCLE = range(0, 4.7, 0.1);
const pose = (behavior: Behavior, morph?: CommonCuttlefishMorph): Pose =>
  poseOf(setup({ behavior, morph }).frame);
/** Checks both behaviors, at rest and all through the cycle. */
function always(check: (p: Pose, t: Time, behavior: Behavior) => void): void {
  for (const behavior of BEHAVIORS) {
    const p = pose(behavior);
    for (const t of ["rest" as const, ...CYCLE]) check(p, t, behavior);
  }
}

const MANTLE = ".rs-cu-body";
const HEAD = ".rs-cu-head > .rs-cu-crown";
const BUNDLE = ".rs-cu-head > .rs-cu-skin.rs-cu-arms";
const RAISED = [".rs-cu-head > .rs-cu-up", ".rs-cu-head > g > .rs-cu-up"] as const; // near, far
const [EYE, PUPIL, NECK] = [".rs-cu-eye", ".rs-cu-pupil", ".rs-cu-neck"] as const;
const TROUGH = ".rs-cu-fin > .rs-cu-near .rs-cu-trough";
const FAR = ".rs-cu-fin > .rs-cu-beyond .rs-cu-trough";
const RIM = ".rs-cu-fin > .rs-cu-rim"; // once under the mantle and once over its edge
const CREST = ".rs-cu-fold";
const HEM = ".rs-cu-hem path";
const PATTERN = { zebra: ".rs-cu-zebra", mottled: ".rs-cu-mottle", disruptive: ".rs-cu-square" };
/** Every shape of head and arms. */
const SKIN = `.rs-cu-head > .rs-cu-skin,${RAISED[0]} path,${RAISED[1]} path`;
/** The dark copies of the back and of head and arms that show through the slits. */
const [CLOUD, DUSK] = [".rs-cu-cloud", ".rs-cu-dusk path"] as const;

/** Turns points back by the tilt of a part: of the mantle, so that the body lies level. */
const level = (p: Pose, points: Point[], t: Time, part = MANTLE): Point[] => {
  const tilt = (-turnOf(p.matrix(part, t)) * Math.PI) / 180;
  return points.map(([x, y]) => [
    x * Math.cos(tilt) - y * Math.sin(tilt),
    x * Math.sin(tilt) + y * Math.cos(tilt),
  ]);
};
/** The box around some points, along the body and across it. */
const lying = (p: Pose, points: Point[], t: Time): Box => boxOf(level(p, points, t));
const mantleOf = (p: Pose, t: Time): Box => lying(p, outline(p, MANTLE, t), t);
/** The center of the arc that the edge of the mantle follows, below it or, for the far fin, above it. */
const center = (p: Pose, t: Time, fin = "near"): Point =>
  p.point(`.rs-cu-fin > .rs-cu-${fin}`, [0, 0], t);
/** Where a trough hangs out farthest. */
const trough = (p: Pose, lobe: Element, t: Time, fin?: string): Point =>
  farthest(outline(p, lobe, t), center(p, t, fin));
/** Where a point of the edge lies around the center: 90 is right below it, less is nearer to the head. */
const angle = (p: Pose, point: Point, t: Time, fin?: string): number =>
  Math.abs(slopeOf(center(p, t, fin), point) - turnOf(p.matrix(MANTLE, t)));
type Passage = Record<"from" | "to", number>;
/** The corners of the slit that a dark copy shows through: two above, two below. */
const slit = (p: Pose, copy: Element, t: Time): Point[] => {
  const svg = copy.closest("svg") as Element;
  const [x = 0, y = 0, w = 0, h = 0] = (svg.getAttribute("viewBox") ?? "").split(" ").map(Number);
  return [0, 1, 2, 3].map((i) => p.point(svg, [x + (i % 3 ? w : 0), y + (i > 1 ? h : 0)], t));
};
/** Whether a slit shows anything of a dark copy. */
const shows = (p: Pose, copy: Element, t: Time): boolean =>
  outline(p, copy, t).some((point) => isInside(point, slit(p, copy, t)));
/** Just before and just after a part starts its way again. */
const seam = (p: Pose, part: Element | null): number[] => {
  const { delay, seconds } = p.motion(part as Element) as { delay: number; seconds: number };
  return [seconds + delay - 1e-6, seconds + delay];
};
const gapTo = (line: Point[], point: Point): number =>
  Math.min(...line.map((other) => distance(other, point)));
/** How wide a limb is at a share of the way from its root to its tip. */
const widthAt = (share: number, limb: Point[], root: Point): number => {
  const way = share * distance(farthest(limb, root), root);
  const there = limb.filter((point) => Math.abs(distance(point, root) / way - 1) < 0.1);
  return spread(there.map((point) => (slopeOf(root, point) * Math.PI * way) / 180));
};
const first = (p: Pose, part: string): Element => p.all(part)[0] as Element;

describe("Common cuttlefish", () => {
  describeSpinnerContract(CommonCuttlefishSpinner, COMMON_CUTTLEFISH_INFO, {
    spec: "114-common-cuttlefish",
    scientificName: "Sepia officinalis",
    behaviors: { hover: 4.8, "passing-cloud": 4.8 },
    morphs: ["zebra", "mottled", "disruptive"],
    primary: "body",
    secondary: "mark",
    paper: ["mark", "line", "fin", "eye", "cloud"],
    jumps: ".rs-cu-turn,.rs-cu-slit,.rs-cu-still", // they start again out of sight, see FR-005 and FR-008
  });

  it("FR-001, FR-002: faces right, the head up, a long mantle with a fin and a hem below and above it", () => {
    always((p, t) => {
      expect(p.box(HEAD, t).x).toBeGreaterThan(p.box(MANTLE, t).x + 20);
      expect(Math.abs(turnOf(p.matrix(MANTLE, t)) + 14)).toBeLessThan(6);
      expect(mantleOf(p, t).width).toBeGreaterThan(1.5 * mantleOf(p, t).height);
      let inner = p.box(MANTLE, t);
      for (const part of [RIM, HEM]) {
        const outer = p.painted(first(p, part), t) as Box;
        expect(outer.top).toBeLessThan(inner.top - 2);
        expect(outer.bottom).toBeGreaterThan(inner.bottom + 2);
        inner = outer;
      }
    });
    for (const morph of MORPHS) {
      const color = painter(setup({ morph }).frame);
      const fin = color(TROUGH, FAR, RIM, CREST);
      expect(channelSum(fin), morph).toBeGreaterThan(channelSum(color(MANTLE)) + 140);
      expect(channelSum(color(HEM)), morph).toBeGreaterThan(channelSum(fin) + 60);
      expect(contrast(fin, "#ffffff"), morph).toBeGreaterThan(2.3);
    }
  });

  it("FR-002: the two fins end at the tail, with a gap between them that is open down to the mantle", () => {
    always((p, t) => {
      const scale = Math.hypot(...(p.matrix(MANTLE, t).slice(0, 2) as Point));
      const hem = Number.parseFloat(p.inherited(first(p, HEM), "stroke-width", t) ?? "") / 2;
      const tail = minBy(level(p, outline(p, MANTLE, t), t), ([x]) => x);
      const gap: Point = [tail[0] - 7.5 * scale, tail[1] - scale];
      const rim = level(p, outline(p, first(p, RIM), t), t);
      expect(gapTo(rim, tail)).toBeLessThan(2);
      for (const side of [-1, 1])
        expect(rim.some(([x, y]) => x < gap[0] && (y - tail[1]) * side > 0)).toBe(true);
      for (const fin of p.all(".rs-cu-fin path")) {
        const points = level(p, outline(p, fin, t), t);
        expect(isInside(gap, points)).toBe(false);
        expect(gapTo(points, gap)).toBeGreaterThan(hem * scale);
      }
    });
  });

  it("FR-003: one eye above the middle of the head, under a lid, with a filled, upright, W-shaped pupil", () => {
    always((p, t) => {
      expect(p.all(EYE)).toHaveLength(1);
      const pupil = outline(p, PUPIL, t);
      const { x, y } = p.box(EYE, t);
      const { width, height } = lying(p, outline(p, EYE, t), t);
      expect(width).toBeGreaterThan(1.1 * height); // the lid cuts it at the top
      expect(y).toBeLessThan(p.box(HEAD, t).y);
      expect(isInside([x, y], outline(p, HEAD, t))).toBe(true);
      for (const point of pupil) expect(isInside(point, outline(p, EYE, t))).toBe(true);
      /** The top of the pupil on one side of the middle of the eye. */
      const horn = (side: number): Point =>
        minBy(pupil, ([at, height]) => height + ((at - x) * side > 0 ? 0 : 100));
      const horns = [horn(-1), horn(1)] as const;
      expect(Math.abs(slopeOf(...horns))).toBeLessThan(6);
      /** The heights at which an edge turns from down to up or back. */
      const turns = (edge: number[]) =>
        edge.filter((at, i) => {
          const [before = at, after = at] = [edge[i - 1], edge[i + 1]];
          return (at - before) * (after - at) < 0;
        });
      const [from = 0, to = 0] = horns.map((tip) => pupil.indexOf(tip));
      const heights = pupil.map(([, height]) => height);
      const upper = turns(heights.slice(from, to + 1)); // down, up, down and up again
      expect(upper).toHaveLength(3);
      expect(upper[1]).toBeLessThan(Math.min(upper[0] as number, upper[2] as number) - 0.7);
      expect(turns(heights.slice(to))).toHaveLength(1); // one round lower edge
    });
    for (const morph of MORPHS) {
      const color = painter(setup({ morph }).frame);
      expect(channelSum(color(PUPIL))).toBeLessThan(channelSum(color(EYE)) - 400);
    }
  });

  it("FR-004: a short bundle of arms that tapers to three tips, forward and down from the head", () => {
    always((p, t) => {
      const [arms, head] = [outline(p, BUNDLE, t), p.box(HEAD, t)];
      const root: Point = [head.x, head.y];
      const far = arms.map((point) => distance(point, root));
      const length = Math.max(...far);
      const [x, y] = farthest(arms, root);
      expect(x).toBeGreaterThan(head.x + 8);
      expect(y).toBeGreaterThan(head.bottom + 12);
      expect(length).toBeLessThan(0.8 * mantleOf(p, t).width);
      expect(widthAt(0.93, arms, root)).toBeLessThan(0.75 * widthAt(0.45, arms, root));
      // Between the tips the outline goes back to where the arms part
      const ends = [...far.keys()].filter(
        (i) => (far[i] as number) >= (far[i - 1] ?? 99) && (far[i] as number) > (far[i + 1] ?? 99),
      );
      expect(ends).toHaveLength(3);
      for (const [i, end] of ends.slice(1).entries())
        expect(Math.min(...far.slice(ends[i], end))).toBeLessThan(0.65 * length);
    });
  });

  it("FR-005: a trough passes every 1.6 seconds at an even speed, to the head or, reversed, to the tail", () => {
    for (const behavior of BEHAVIORS) {
      const [p, way] = [pose(behavior), behavior === "hover" ? -1 : 1];
      const below = p.all(TROUGH).map((lobe) => {
        const path = CYCLE.map((t) => angle(p, trough(p, lobe, t), t));
        const turns = path.slice(1).map((now, i) => (now - (path[i] as number)) * way);
        // Once in a cycle it goes back to where it began; every other step is as long as the others
        const steps = turns.filter((turn) => turn >= 0);
        expect(steps).toHaveLength(turns.length - 1);
        expect(Math.min(...steps)).toBeGreaterThan(1.5);
        expect(spread(steps)).toBeLessThan(0.4);
        return CYCLE[path.indexOf(minBy(path, (at) => Math.abs(at - 90)))] as number;
      });
      const [one = 0, two = 0, three = 0] = below.sort((a, b) => a - b);
      expect(below).toHaveLength(3);
      expect(spread([1.6, two - one, three - two])).toBeLessThan(0.11);
      // Where it starts again it is out of sight, and so is a crest
      for (const lobe of [...p.all(TROUGH), ...p.all(FAR)])
        for (const t of seam(p, lobe.parentElement)) {
          const covers = [first(p, RIM), HEAD, BUNDLE].map((part) => outline(p, part, t));
          for (const point of outline(p, lobe, t))
            expect(covers.some((cover) => isInside(point, cover))).toBe(true);
        }
      for (const fold of p.all(CREST))
        for (const t of seam(p, fold.parentElement)) expect(p.seen(fold, "fill", t)).toBe(false);
    }
  });

  it("FR-005, FR-006: two troughs hang out at any time; between them near fin and far fin rise together", () => {
    always((p, t, behavior) => {
      const at = `${behavior} at ${t}`;
      const from = center(p, t);
      const [mantle, rim] = [outline(p, MANTLE, t), outline(p, first(p, RIM), t)];
      const edge = distance(from, farthest(mantle, from));
      const troughs = p.all(TROUGH).map((lobe) => trough(p, lobe, t));
      const out = troughs.filter((tip) => distance(tip, from) > edge + 5);
      expect(out.length, at).toBeGreaterThanOrEqual(2);
      const crests = p.all(CREST).map((fold) => outline(p, fold, t));
      const tops = crests.map((crest) => minBy(crest, (point) => distance(point, from)));
      const up = tops.filter((top) => distance(top, from) < edge - 4);
      expect(up.length, at).toBeGreaterThanOrEqual(1);
      const highest = Math.min(...p.all(FAR).map((lobe) => p.box(lobe, t).top));
      expect(highest, at).toBeLessThan(p.box(MANTLE, t).top - 3);
      const peaks = p.all(FAR).map((lobe) => angle(p, trough(p, lobe, t, "beyond"), t, "beyond"));
      for (const top of up) {
        expect(isInside(top, mantle), at).toBe(true);
        const crest = angle(p, top, t);
        const apart = Math.min(...troughs.map((tip) => Math.abs(angle(p, tip, t) - crest)));
        expect(Math.abs(apart - 15), at).toBeLessThan(2);
        expect(Math.min(...peaks.map((peak) => Math.abs(peak - crest))), at).toBeLessThan(3);
      }
      // A crest has no edge of its own and does not reach the hem, which runs on below it
      const low = Math.max(
        ...rim.filter((q) => Math.abs(angle(p, q, t) - 90) < 20).map((q) => distance(q, from)),
      );
      for (const crest of crests)
        for (const point of crest) expect(distance(point, from), at).toBeLessThan(low);
      for (const fold of p.all(CREST)) expect(p.seen(fold, "stroke", t)).toBe(false);
    });
  });

  it("FR-007: hovering, the body rises and sinks a little; in the passing cloud it moves forward and back", () => {
    for (const behavior of BEHAVIORS) {
      const [p, axis] = [pose(behavior), behavior === "hover" ? 1 : 0] as const;
      const way = CYCLE.map((t) => p.point(MANTLE, [0, 0], t)[axis]);
      expect(Math.abs(spread(way) - 5)).toBeLessThan(2);
      const steps = way.slice(1).map((at, i) => Math.abs(at - (way[i] as number)));
      expect(Math.max(...steps)).toBeLessThan(0.6);
      expect(spread(CYCLE.map((t) => turnOf(p.matrix(MANTLE, t))))).toBeLessThan(5);
    }
  });

  it("FR-008: three bands, a second apart, run over the back, then the head, then the arms, in two seconds", () => {
    const p = pose("passing-cloud");
    const times = range(0, 9.6, 0.05);
    const copies = [CLOUD, `${DUSK}.rs-cu-crown`, `${DUSK}.rs-cu-arms`].map((dark) => p.all(dark));
    expect(copies.map((all) => all.length)).toEqual([3, 3, 3]);
    let before = 0;
    for (const i of [0, 1, 2]) {
      /** The first time in full that the band passes over the back, the head and the arms. */
      const [back, head, arms] = copies.map((all) => {
        const copy = all[i] as Element;
        for (const t of seam(p, copy.closest(".rs-cu-slit"))) expect(shows(p, copy, t)).toBe(false);
        const stretches = runs(times, (t) => shows(p, copy, t));
        return stretches.find(({ is, from }) => is && from > 0) as Passage;
      }) as [Passage, Passage, Passage];
      if (i > 0) expect(back.from - before).toBeCloseTo(1, 1);
      before = back.from;
      expect(head.from).toBeGreaterThan(back.from + 0.7);
      expect(head.from).toBeLessThan(back.to + 0.1);
      expect(arms.to).toBeGreaterThan(head.to);
      expect(arms.to - back.from).toBeLessThan(2.2);
      const way = range(back.from, back.to, 0.05).map(
        (t) => lying(p, slit(p, copies[0]?.[i] as Element, t), t).x - mantleOf(p, t).left,
      );
      expect(way[0]).toBeLessThan(5);
      for (const [j, x] of way.slice(1).entries()) expect(x).toBeGreaterThan(way[j] as number);
    }
  });

  it("FR-008: a band is darker than what it crosses, and on head and arms still seen on a dark page", () => {
    for (const morph of MORPHS) {
      const color = painter(setup({ morph, behavior: "passing-cloud" }).frame);
      const cloud = channelSum(color(CLOUD));
      expect(cloud, morph).toBeLessThan(channelSum(color(MANTLE)) - 80);
      expect(cloud, morph).toBeLessThan(channelSum(color(PATTERN[morph])) - 50);
      expect(channelSum(color(DUSK)), morph).toBeLessThan(channelSum(color(HEAD, BUNDLE)) - 80);
      expect(contrast(color(DUSK), "#0d1117"), morph).toBeGreaterThan(2.5);
    }
  });

  it("FR-008: a band is broad, reaches from edge to edge and stays on what it darkens; at rest one is mid back", () => {
    const p = pose("passing-cloud");
    expect([SKIN, DUSK].map((part) => p.all(part).length)).toEqual([6, 3 * 6]);
    for (const t of ["rest" as const, ...CYCLE])
      for (const dark of [CLOUD, DUSK])
        for (const [i, copy] of p.all(dark).entries()) {
          const parts = p.all(dark === CLOUD ? MANTLE : SKIN);
          const under = parts[i % parts.length] as Element;
          expect(isOver(copy, under) && p.seen(copy, "fill", t)).toBe(true);
          const [there, here] = [outline(p, copy, t), outline(p, under, t)];
          for (const [j, point] of there.entries())
            expect(distance(point, here[j] as Point)).toBeLessThan(0.05);
          const [corners, all] = [level(p, slit(p, copy, t), t), lying(p, here, t)];
          const [a, b, c, d] = corners as [Point, Point, Point, Point];
          expect(b[0] - a[0]).toBeGreaterThan(mantleOf(p, t).width / 9);
          expect(p.painted(copy, t)?.width ?? 0).toBeLessThan(0.75 * mantleOf(p, t).width);
          expect(Math.max(a[1], b[1])).toBeLessThan(all.top);
          expect(Math.min(c[1], d[1])).toBeGreaterThan(all.bottom);
        }
    /** Everything that is painted over the last band on a part of the body. */
    const over = (part: string, dark: string): Element[] =>
      p.all(`${part} path`).filter((shape) => isOver(shape, p.all(dark).at(-1) as Element));
    expect(over(".rs-cu-trunk", CLOUD)).toEqual([p.all(RIM)[1], ...p.all(CREST)]);
    expect(over(".rs-cu-head", DUSK)).toEqual(p.all(`.rs-cu-line,${EYE},${PUPIL}`));
    const [one, ...more] = p.all(`${CLOUD},${DUSK}`).filter((copy) => shows(p, copy, "rest"));
    expect(more).toHaveLength(0);
    const { x, width } = mantleOf(p, "rest");
    const band = lying(p, slit(p, one as Element, "rest"), "rest");
    expect(Math.abs(band.x - x)).toBeLessThan(width / 8);
  });

  it("FR-009: in the passing cloud, not in hover, two arms are raised and sway, broad at the root, slim and hooked at the tip", () => {
    const [p, hover] = [pose("passing-cloud"), pose("hover")];
    for (const part of hover.all(`${CLOUD},${DUSK},.rs-cu-up path`))
      expect(hover.seen(part, "fill", 0)).toBe(false);
    for (const arm of RAISED) {
      const tip = `${arm} > .rs-cu-tip > path`;
      for (const t of CYCLE) {
        for (const path of p.all(`${arm} path`)) expect(p.seen(path, "fill", t)).toBe(true);
        const stem = outline(p, `${arm} > path`, t);
        expect(stem.some((point) => isInside(point, outline(p, HEAD, t)))).toBe(true);
        expect(p.box(arm, t).top).toBeLessThan(p.box(HEAD, t).top - 10);
        const root = p.point(arm, [44, -8], t);
        expect(widthAt(0.9, stem, root)).toBeLessThan(0.75 * widthAt(0.35, stem, root));
      }
      const hook = level(p, outline(p, tip, 0), 0, tip);
      const low = hook.filter(([, y]) => y > boxOf(hook).y).map(([x]) => x);
      expect(boxOf(hook).right).toBeGreaterThan(Math.max(...low) + 1);
      const way = CYCLE.map((t) => p.box(tip, t).right - p.point(HEAD, [44, -8], t)[0]);
      expect(spread(way)).toBeGreaterThan(2);
    }
    for (const t of CYCLE)
      expect(p.box(RAISED[1], t).top).toBeGreaterThan(p.box(RAISED[0], t).top + 1.5);
  });

  it("FR-010: three bands across the back, eight blotches or one square from its top; no crest touches them", () => {
    for (const morph of MORPHS) {
      const p = pose("hover", morph);
      for (const [other, part] of Object.entries(PATTERN))
        expect(p.seen(part, other === "zebra" ? "stroke" : "fill", 0)).toBe(other === morph);
      const color = painter(setup({ morph }).frame);
      const lighter = channelSum(color(PATTERN[morph])) - channelSum(color(MANTLE));
      expect(morph === "mottled" ? -lighter : lighter).toBeGreaterThan(100);
      const mantle = mantleOf(p, "rest");
      const marks = p.strokes(PATTERN[morph], "rest");
      expect(marks).toHaveLength({ zebra: 3, mottled: 8, disruptive: 1 }[morph]);
      const wide = morph === "zebra" ? strokeWidth(p, PATTERN.zebra, "rest") : 0;
      if (morph === "zebra") expect(wide).toBeGreaterThan(mantle.width / 16);
      for (const mark of marks) {
        const box = lying(p, mark, "rest");
        if (morph === "zebra") expect(box.height).toBeGreaterThan(2 * box.width);
        if (morph !== "disruptive") continue;
        expect(box.top).toBeLessThan(mantle.top);
        expect(Math.abs((box.bottom - mantle.top) / mantle.height - 0.52)).toBeLessThan(0.13);
      }
      for (const t of CYCLE)
        for (const crest of p.all(CREST).map((fold) => outline(p, fold, t)))
          for (const point of p.strokes(PATTERN[morph], t).flat()) {
            expect(isInside(point, crest)).toBe(false);
            expect(gapTo(crest, point)).toBeGreaterThan(wide / 2);
          }
    }
  });

  it("FR-011: in mono back, head and arms are ink, the fins paper with a hem of ink, and the bands paper", () => {
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    for (const morph of MORPHS) {
      const hover = painter(setup({ ...MONO, morph }).frame);
      expect(hover(PATTERN[morph])).toBe(paper);
      const mono = painter(setup({ ...MONO, morph, behavior: "passing-cloud" }).frame);
      for (const color of [hover, mono]) {
        expect(color(MANTLE, HEAD, BUNDLE, HEM, PUPIL)).toBe(ink);
        expect(color(RIM, TROUGH, FAR, CREST, EYE, ".rs-cu-line")).toBe(paper);
      }
      expect(mono(PATTERN[morph], DUSK, ...RAISED.map((arm) => `${arm} path`))).toBe(ink);
      expect(mono(CLOUD)).toBe(paper);
    }
    always((p, t) => {
      const neck = outline(p, NECK, t); // it runs where back and head meet
      expect(strokeWidth(p, NECK, t)).toBeGreaterThan(1.5);
      expect(lying(p, neck, t).height).toBeGreaterThan(0.6 * mantleOf(p, t).height);
      for (const part of [MANTLE, HEAD]) {
        expect(isOver(first(p, NECK), first(p, part))).toBe(true);
        for (const point of neck) expect(gapTo(outline(p, part, t), point)).toBeLessThan(2);
      }
      for (const [i, hem] of p.all(HEM).entries()) {
        const fin = p.all(".rs-cu-fin path")[i] as Element;
        expect(isOver(fin, hem)).toBe(true);
        expect(outline(p, hem, t)).toEqual(outline(p, fin, t));
      }
    });
  });

  it("FR-012: nothing reaches beyond the fins, the head and the arms: no tentacles and no ground", () => {
    always((p, t) => {
      const around = (parts: Element[]): Box[] =>
        parts.map((part) => p.painted(part, t)).filter((box) => box !== undefined);
      const known = around([HEM, HEAD, BUNDLE, `${RAISED[0]} path`].flatMap((part) => p.all(part)));
      for (const box of around(p.all("path,circle,ellipse,rect,line"))) {
        expect(box.left).toBeGreaterThan(Math.min(...known.map(({ left }) => left)) - 0.1);
        expect(box.right).toBeLessThan(Math.max(...known.map(({ right }) => right)) + 0.1);
        expect(box.bottom).toBeLessThan(Math.max(...known.map(({ bottom }) => bottom)) + 0.1);
      }
    });
  });
});
