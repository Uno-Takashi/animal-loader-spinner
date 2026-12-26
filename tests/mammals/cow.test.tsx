import { describe, expect, it } from "vitest";
import { COW_INFO, type CowBehavior, type CowMorph, CowSpinner } from "../../src/mammals/cow";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Target,
  type Time,
  apply,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  paintOf,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(CowSpinner);
const pose = (behavior: CowBehavior, morph?: CowMorph) => poseOf(setup({ behavior, morph }).frame);

const DRAWN = ":not(.rs-cw-rim) > ";
const TRUNK = `${DRAWN}.rs-cw-trunk > .rs-cw-white`;
const PATCHES = ".rs-cw-trunk > .rs-cw-body";
const FORELEGS = ".rs-cw-trunk ~ .rs-cw-white.rs-cw-edge";
const HOOF = ".rs-cw-hoof";
const TAIL = `${DRAWN}.rs-cw-swish`;
const [LINKS, SWITCH] = [`${TAIL} .rs-cw-tail`, `${TAIL} .rs-cw-tuft`] as const;
const RIM = ".rs-cw-rim > :not(.rs-cw-swish) path";
const TAIL_RIM = ".rs-cw-rim > .rs-cw-swish";
const HEAD = `${DRAWN}.rs-cw-head`;
const [SKULL, EAR] = [`${HEAD} > path.rs-cw-white`, `${HEAD} .rs-cw-ear`] as const;
const [FORELOCK, HEM, CHIN] = [".rs-cw-nose + .rs-cw-body", ".rs-cw-hem", ".rs-cw-chin"] as const;
const IRIS = ".rs-cw-iris";
const [LID, LASH] = [".rs-cw-lid > .rs-cw-body", ".rs-cw-lid > .rs-cw-lash"] as const;
const [MUZZLE, NOSTRILS] = [".rs-cw-nose > .rs-cw-pink", ".rs-cw-nose > .rs-cw-dark"] as const;
const [TONGUE, GROOVE, LIP] = [".rs-cw-tongue", ".rs-cw-groove", ".rs-cw-lip"] as const;

const outline = (p: Pose, part: Target, t: Time = 0) => p.strokes(part, t)[0] as Point[];
const boxes = <T extends string[]>(p: Pose, t: Time, ...parts: T) =>
  parts.map((part) => p.box(part, t)) as { [K in keyof T]: Box };
const width = (p: Pose, part: Target) => Number.parseFloat(p.value(part, "stroke-width", 0) ?? "0");
const light = (p: Pose, part: string) => luminance(paintOf(p, part));
const nearest = (line: Point[], point: Point) => Math.min(...line.map((at) => distance(at, point)));
/** Whether every shape of `parts` is painted after every one of `others`. */
const allOver = (p: Pose, parts: string, others: string) =>
  p.all(parts).every((part) => p.all(others).every((other) => isOver(part, other)));
/** A part that is drawn twice: the one on the right of the screen, then the one on the left. */
const pair = (p: Pose, part: string) => {
  const parts = p.all(part);
  expect(parts, part).toHaveLength(2);
  expect(p.box(parts[0] as Element, 1).x).toBeGreaterThan(p.box(parts[1] as Element, 1).x + 10);
  return parts as [Element, Element];
};
/** Where the jaw is from its place under the skull: to the right, and down. */
const jaw = (p: Pose, t: Time): Point => {
  const [chin, closed] = [p.point(CHIN, [40, 60], t), p.point(SKULL, [40, 60], t)];
  return [chin[0] - closed[0], chin[1] - closed[1]];
};
type Piece = { at: Point; broad: number };
/** The line of the tongue as far as it is out, from root to tip, and how broad it is there; empty while it is in. */
const tongue = (p: Pose, t: Time, part: string = TONGUE): Piece[] => {
  const [dash = 0] = (p.value(part, "stroke-dasharray", t) ?? "").split(" ").map(Number);
  let left = dash - Number.parseFloat(p.value(part, "stroke-dashoffset", t) ?? "");
  const m = p.matrix(part, t);
  const [line = []] = strokesOf(p.all(part)[0]);
  return line.flatMap((point, i) => {
    const before = line[i - 1] ?? (line[1] as Point);
    const [step, at] = [distance(point, before), apply(m, point)];
    left -= i ? step : 0;
    // The group flattens the pen: a piece of the band changes its length and its width, its area by the determinant
    const area = width(p, part) * step * Math.abs(m[0] * m[3] - m[1] * m[2]);
    return left > 0 ? [{ at, broad: area / distance(at, apply(m, before)) }] : [];
  });
};
/** How much of the eyes the lids cover, 0 to 1. */
const shut = (p: Pose, t: Time) => {
  const [lid, eye] = [LID, IRIS].map((part) => pair(p, part)[0]) as [Element, Element];
  return Math.min(1, (p.box(lid, t).height * p.opacity(lid, t)) / p.box(eye, 0).height);
};

describe("Cow", () => {
  describeSpinnerContract(CowSpinner, COW_INFO, {
    spec: "092-cow",
    scientificName: "Bos taurus",
    behaviors: { "chew-cud": 6, "lick-nose": 4, "shoo-flies": 3 },
    morphs: ["black-and-white", "red-and-white"],
    primary: "body",
    secondary: "white",
    paper: ["white", "hem", "nose", "iris"],
  });

  it("FR-001: lies on its chest, face to the viewer, body to the right, forelegs folded, tail hanging", () => {
    const p = pose("chew-cud");
    const [trunk, skull, hoof, end] = boxes(p, 0, TRUNK, SKULL, HOOF, SWITCH);
    expect(trunk.x).toBeGreaterThan(skull.x + 10);
    expect(trunk.width).toBeGreaterThan(1.4 * trunk.height);
    const [a, b] = pair(p, IRIS).map((eye) => p.box(eye, 0).x) as Point;
    expect(a + b).toBeCloseTo(2 * skull.x, 1);
    const [left, right] = p.strokes(FORELEGS, 0).map(boxOf) as [Box, Box];
    expect(left.right).toBeLessThan(right.left - 5);
    expect(Math.abs(hoof.x - right.right)).toBeLessThan(3);
    for (const { bottom } of [left, right, hoof])
      expect(Math.abs(bottom - trunk.bottom)).toBeLessThan(1);
    expect(light(p, HOOF)).toBeLessThan(0.1);
    const root = p.strokes(TAIL, 0)[0]?.[0] as Point;
    expect(isInside(root, p.strokes(PATCHES, 0)[1] as Point[], 2)).toBe(true);
    expect(end.top).toBeGreaterThan(root[1] + 12);
    expect(end.x).toBeGreaterThan(trunk.right);
    expect(paintOf(p, LINKS, "stroke")).toBe(paintOf(p, PATCHES));
    for (const link of p.all(LINKS)) expect(width(p, link)).toBeGreaterThan(2);
  });

  it("FR-002: a long head, a white blaze between dark patches with the eyes, a forelock, a pink muzzle, ears out", () => {
    const p = pose("chew-cud");
    const [skull, forelock, muzzle] = boxes(p, 0, SKULL, FORELOCK, MUZZLE);
    const ink = paintOf(p, `${PATCHES}, ${FORELOCK}`);
    expect(skull.height).toBeGreaterThan(1.6 * skull.width);
    for (const eye of pair(p, IRIS)) {
      const patch = eye.previousElementSibling as Element;
      const { x, y, top } = p.box(eye, 0);
      expect(p.value(patch, "fill", 0)).toBe(ink);
      expect(isInside([x, y], outline(p, patch), 3)).toBe(true);
      expect(isInside([skull.x, y], outline(p, patch))).toBe(false);
      expect(forelock.bottom).toBeLessThan(top);
    }
    expect(allOver(p, IRIS, SKULL)).toBe(true);
    expect(contrast(paintOf(p, IRIS), ink)).toBeGreaterThan(1.5);
    expect(forelock.top).toBeLessThan(skull.top - 3);
    expect(muzzle.width).toBeGreaterThan(0.7 * skull.width);
    expect(muzzle.height).toBeGreaterThan(0.45 * muzzle.width);
    expect(muzzle.y).toBeGreaterThan(skull.top + 0.7 * skull.height);
    for (const pink of [MUZZLE, `${EAR} > .rs-cw-pink`]) {
      const [r, g, b] = channels(paintOf(p, pink));
      expect(r, pink).toBeGreaterThan(Math.max(g, b) + 50);
    }
    for (const dark of [NOSTRILS, ".rs-cw-iris + .rs-cw-dark"])
      expect(light(p, dark)).toBeLessThan(0.03);

    const nostrils = p.strokes(NOSTRILS, 0).map(boxOf);
    expect(nostrils.map(({ x }) => x < skull.x)).toEqual([true, false]);
    for (const { x, y } of nostrils) expect(isInside([x, y], outline(p, MUZZLE))).toBe(true);
    for (const [i, ear] of pair(p, EAR).entries()) {
      const [outer, inner] = p.strokes(ear, 0).map(boxOf) as [Box, Box];
      expect(i ? skull.left - outer.left : outer.right - skull.right).toBeGreaterThan(15);
      expect(outer.width).toBeGreaterThan(1.2 * outer.height);
      expect(outer.top).toBeGreaterThan(forelock.top + 5);
      expect(inner.width).toBeGreaterThan(0.6 * outer.width);
      expect(inner.height).toBeGreaterThan(0.4 * outer.height);
    }
  });

  it("FR-003: white with patches on shoulders and rump, a cream switch, in a rim that shows on any page", () => {
    const p = pose("chew-cud");
    for (const white of [TRUNK, SKULL, FORELEGS, CHIN])
      expect(light(p, white), white).toBeGreaterThan(0.85);
    expect(light(p, PATCHES)).toBeLessThan(0.1);
    const [r, , b] = channels(paintOf(p, SWITCH));
    expect(r).toBeGreaterThan(b + 15);
    expect(light(p, SWITCH)).toBeGreaterThan(0.5);
    expect(contrast(paintOf(p, SWITCH), paintOf(p, TRUNK))).toBeGreaterThan(1.4);
    const [trunk, hoof] = boxes(p, 0, TRUNK, HOOF);
    const [shoulder, rump] = p.strokes(PATCHES, 0).map(boxOf) as [Box, Box];
    expect([shoulder.left, shoulder.bottom, rump.right].map(Math.round)).toEqual(
      [trunk.left, trunk.bottom, trunk.right].map(Math.round),
    );
    // White between them and below the second
    expect(shoulder.right).toBeLessThan(rump.left - 3);
    expect(rump.bottom).toBeLessThan(trunk.bottom - 15);
    for (const look of [p, pose("chew-cud", "red-and-white")])
      for (const line of [RIM, `${TAIL_RIM} path`, FORELEGS, ".rs-cw-line.rs-cw-edge"])
        for (const page of ["#ffffff", "#0d1117"])
          expect(contrast(paintOf(look, line, "stroke"), page), line).toBeGreaterThan(2);
    const rims = p.all(".rs-cw-rim path");
    for (const part of [TRUNK, SKULL, FORELOCK, `${EAR} > .rs-cw-body`, LINKS, SWITCH])
      for (const shape of p.all(part)) {
        const rim = rims.find((other) => other.getAttribute("d") === shape.getAttribute("d"));
        expect(isOver(shape, rim as Element)).toBe(true);
        const own = part === LINKS ? width(p, shape) : 0;
        expect(width(p, rim as Element) - own).toBeGreaterThan(2);
      }
    // Neither the root of the tail nor the hoof covers the rim
    for (const at of outline(p, ".rs-cw-swish ~ circle"))
      expect(isInside(at, outline(p, TRUNK))).toBe(true);
    expect(hoof.bottom).toBeLessThan(trunk.bottom + 0.1);
  });

  it("FR-004: red and white turns the patches red-brown and leaves the rest", () => {
    const [black, red] = (["black-and-white", "red-and-white"] as const).map((morph) =>
      [PATCHES, TRUNK, MUZZLE, HOOF].map((part) => paintOf(pose("chew-cud", morph), part)),
    ) as [string[], string[]];
    expect(chroma(black[0] ?? "")).toBeLessThan(20);
    const [r, g, b] = channels(red[0] ?? "");
    expect(r).toBeGreaterThan(1.8 * g);
    expect(g).toBeGreaterThan(b);
    expect(red.slice(1)).toEqual(black.slice(1));
  });

  it("FR-005: five rounds of the jaw: down and right, across to the left while closing, back closed", () => {
    const p = pose("chew-cud");
    for (const chew of range(0, 4)) {
      const round = range(0, 0.84, 0.02).map((t) => jaw(p, chew * 0.84 + t));
      const [x, y] = [round.map((at) => at[0]), round.map((at) => at[1])];
      const [right, low, left] = [Math.max(...x), Math.max(...y), Math.min(...x)];
      const [out, down, across] = [x.indexOf(right), y.indexOf(low), x.indexOf(left)] as const;
      expect(out < down && down < across).toBe(true);
      expect(right).toBeGreaterThan(1.5);
      expect(low).toBeGreaterThan(4);
      expect(left).toBeLessThan(-4);
      // Open as it crosses, closing on the way out, shut on the way back
      expect(y.find((_, i) => i > out && (x[i] ?? 9) <= 0)).toBeGreaterThan(3);
      expect(y[across]).toBeLessThan(2.5);
      expect(y.find((_, i) => i > across && (x[i] ?? -9) > -2.5)).toBeLessThan(0.5);
    }
    for (const t of moments(4)) {
      for (const eye of pair(p, IRIS)) expect(p.matrix(eye, t)).toEqual(p.matrix(eye, 0));
      expect(distance(p.point(MUZZLE, [0, 0], t), [0, 0])).toBeLessThan(1.1);
      expect(shut(p, t)).toBe(0);
    }
    // The jaw is behind the skull, and at rest it is out to one side with the mouth open
    expect(allOver(p, SKULL, CHIN)).toBe(true);
    expect(jaw(p, "rest")[0]).toBeLessThan(-3);
    expect(p.box(".rs-cw-mouth", "rest").bottom).toBeGreaterThan(p.box(LIP, "rest").bottom + 1);
  });

  it("FR-006: a swallow with lifted head, a pause with eyes and ears, then the next cud", () => {
    const p = pose("chew-cud");
    const pause = runs(range(4.5, 5.96, 0.02), (t) => Math.hypot(...jaw(p, t)) > 0.3);
    expect(pause.map((run) => run.is)).toEqual([false, true, false]);
    const [cud, end] = [pause[1]?.from ?? 0, pause[1]?.to ?? 0];
    expect(cud).toBeGreaterThan(5.4);
    const height = (t: number) => p.point(SKULL, [40, 60], t)[1] - 60;
    expect(height(4.6)).toBeLessThan(-1.5);
    expect(height((cud + end) / 2)).toBeGreaterThan(0.8);
    const blink = runs(range(4, 5.96, 0.02), (t) => shut(p, t) > 0.97);
    expect(blink.map((run) => run.is)).toEqual([false, true, false]);
    const [closed, patch] = [blink[1]?.from ?? 0, paintOf(p, PATCHES)];
    expect(paintOf(p, LID, "fill", closed)).toBe(patch);
    expect(contrast(paintOf(p, LASH, "stroke", closed), patch)).toBeGreaterThan(1.8);
    for (const lash of p.all(LASH)) expect(width(p, lash)).toBeGreaterThan(1);
    for (const ear of pair(p, EAR)) {
      const turns = range(4, 5.96, 0.02).map((t) => turnOf(p.own(ear, t)));
      expect(Math.min(...turns)).toBeLessThan(-10);
      expect(Math.max(...turns)).toBeGreaterThan(8);
      const start = 4 + 0.02 * turns.findIndex((turn) => Math.abs(turn) > 1);
      expect(start).toBeGreaterThan(blink[2]?.from ?? 9);
      expect(turnOf(p.own(ear, cud))).toBeCloseTo(0, 0);
    }
  });

  it("FR-007: the tongue goes from under the lip up the muzzle into one nostril, then into the other", () => {
    const p = pose("lick-nose");
    const times = moments(4, 0.02);
    const out = runs(times, (t) => tongue(p, t).length > 0);
    expect(out.map((run) => run.is)).toEqual([false, true, false, true, false]);
    // The first lick, the second and the pose at rest
    for (const [i, run] of [out[1], out[3], undefined].entries()) {
      const side = i === 1 ? -1 : 1;
      const licks = run ? times.filter((t) => t >= run.from && t <= run.to) : ["rest" as const];
      for (const t of licks) {
        expect(Math.sign(p.matrix(TONGUE, t)[0]), `side at ${t}`).toBe(side);
        expect(jaw(p, t)[1], `jaw at ${t}`).toBeGreaterThan(3);
      }
      const reach = licks.map((t) => tongue(p, t).length);
      const full = licks.filter((_, k) => reach[k] === Math.max(...reach));
      if (run) {
        // Out and back take their time
        expect(Number(full[0]) - run.from).toBeGreaterThan(0.2);
        expect(run.to - Number(full.at(-1))).toBeGreaterThan(0.2);
      }
      const t = full[Math.floor(full.length / 2)] as Time;
      const [muzzle, line] = [p.box(MUZZLE, t), tongue(p, t)];
      const nostril = p.strokes(NOSTRILS, t).map(boxOf)[side === 1 ? 1 : 0] as Box;
      const [root, tip] = [line[0], line.at(-1)] as [Piece, Piece];
      expect(distance(tip.at, [nostril.x, nostril.y])).toBeLessThan(2.5);
      expect(distance(root.at, p.point(LIP, [40, 69.3], t))).toBeLessThan(4);
      // Beside the muzzle without a gap, and broader there than at the tip
      const beyond = line.map(({ at }) => side * (at[0] - muzzle.x) - muzzle.width / 2);
      const far = Math.max(...beyond);
      const broad = line[beyond.indexOf(far)]?.broad ?? 0;
      expect(far).toBeGreaterThan(1.5);
      expect(far).toBeLessThan(broad / 2);
      expect(broad).toBeGreaterThan(7);
      expect(tip.broad).toBeLessThan(0.75 * broad);
    }
    expect(allOver(p, TONGUE, `${NOSTRILS}, ${MUZZLE}, ${CHIN}`)).toBe(true);
    expect(allOver(p, LIP, TONGUE)).toBe(true);
    const [r, g] = channels(paintOf(p, TONGUE, "stroke"));
    expect(r).toBeGreaterThan(g + 80);
  });

  it("FR-008: head to both sides with the eyes shut, ears beating, the tail over the flank and back", () => {
    const p = pose("shoo-flies");
    const times = moments(3, 0.02);
    const swings = (part: Target, limit: number) =>
      runs(times, (t) => Math.sign(Math.trunc(turnOf(p.own(part, t)) / limit)))
        .map((run) => run.is)
        .filter((is) => is !== 0);
    // First the chin goes toward the flank, and further than to the other side
    const shakes = times.map((t) => turnOf(p.own(HEAD, t)));
    expect(swings(HEAD, 5)).toEqual([-1, 1, -1, 1]);
    expect(-Math.min(...shakes)).toBeGreaterThan(Math.max(...shakes) + 1);
    for (const ear of pair(p, EAR)) expect(swings(ear, 15)).toEqual([-1, 1, -1, 1]);
    for (const [i, t] of times.entries())
      if (Math.abs(shakes[i] ?? 0) > 1.5) expect(shut(p, t)).toBeGreaterThan(0.9);
    const turn = (t: Time) => turnOf(p.own(TAIL, t));
    const lag = (t: Time) => turnOf(p.matrix(SWITCH, t, TAIL));
    const peak = times.reduce((a, b) => (turn(b) > turn(a) ? b : a));
    expect(turn(peak)).toBeGreaterThan(60);
    expect(lag(peak - 0.25)).toBeLessThan(-20);
    expect(lag(peak + 0.2)).toBeGreaterThan(20);
    expect(turn(2.8)).toBeCloseTo(0, 0);
    for (const t of [peak, peak + 0.2, "rest" as const]) {
      const { x, y } = p.box(SWITCH, t);
      expect(isInside([x, y], outline(p, TRUNK, t), 2), `switch at ${t}`).toBe(true);
      expect(y).toBeLessThan(p.box(TRUNK, t).bottom - 10);
    }
    const body = [TRUNK, PATCHES, FORELEGS, ".rs-cw-line.rs-cw-edge", HOOF].join();
    expect(allOver(p, `${TAIL} path`, body)).toBe(true);
    // Tail and ears stay on the cow, and the links of the tail together
    for (const t of times) {
      const links = p.all(LINKS).map((link) => outline(p, link, t));
      const [root, a, b, c, d, end] = links.flatMap((at) => [at[0], at.at(-1)]) as [
        Point,
        Point,
        Point,
        Point,
        Point,
        Point,
      ];
      expect(root).toEqual(outline(p, TAIL)[0]);
      expect(distance(a, b) + distance(c, d)).toBeLessThan(0.01);
      expect(isInside(end, outline(p, SWITCH, t))).toBe(true);
      for (const ear of pair(p, EAR))
        expect(isInside(p.point(ear, [55, 26], t), outline(p, SKULL, t))).toBe(true);
    }
    expect(turnOf(p.own(HEAD, "rest"))).toBeLessThan(-4);
    expect([shut(p, 0), shut(p, "rest")]).toEqual([0, 0]);
  });

  it("FR-009: no teeth and no grass in the mouth, and no horns", () => {
    const p = pose("chew-cud");
    const inside = [...(p.all(".rs-cw-slide")[0]?.children ?? [])];
    expect(inside.map((part) => part.getAttribute("class"))).toEqual(["rs-cw-chin", "rs-cw-mouth"]);
    const top = p.box(SKULL, 0).top - 0.1;
    const head = p.all(`${HEAD} :is(path, ellipse, circle)`);
    expect(head.filter((part) => p.box(part, 0).top < top)).toEqual(p.all(FORELOCK));
  });

  it("FR-010: in mono, paper lines part the head from the shoulder, and tongue and tail from what they cover", () => {
    const [lick, flick] = (["lick-nose", "shoo-flies"] as const).map((behavior) =>
      poseOf(setup({ behavior, ...MONO }).frame),
    ) as [Pose, Pose];
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    expect(paintOf(lick, [PATCHES, HOOF, NOSTRILS, SWITCH].join())).toBe(ink);
    expect(paintOf(lick, [TONGUE, LINKS].join(), "stroke")).toBe(ink);
    expect(paintOf(lick, [TRUNK, SKULL, FORELEGS, MUZZLE].join())).toBe(paper);
    expect(paintOf(lick, [HEM, GROOVE, CHIN, `${TAIL_RIM} path`].join(), "stroke")).toBe(paper);
    // Wherever a cheek comes near the shoulder, the line runs between them; the skull covers its inner half
    expect(allOver(lick, SKULL, HEM) && allOver(lick, HEM, PATCHES)).toBe(true);
    for (const t of [...moments(3, 0.1), "rest" as const]) {
      const [hem, skull] = [outline(flick, HEM, t), outline(flick, SKULL, t)];
      const shoulder = outline(flick, PATCHES, t);
      for (const eye of pair(flick, IRIS)) {
        const close = outline(flick, eye.previousElementSibling as Element, t).filter(
          (at) => nearest(skull, at) < 0.5 && (isInside(at, shoulder) || nearest(shoulder, at) < 2),
        );
        expect(close.length, `points of a cheek at ${t}`).toBeGreaterThan(0);
        for (const at of close)
          expect(nearest(hem, at), `at ${t}`).toBeLessThan(width(flick, HEM) / 2 - 0.2);
      }
    }

    expect(width(lick, GROOVE) - width(lick, TONGUE)).toBeGreaterThanOrEqual(2);
    expect(allOver(lick, TONGUE, GROOVE)).toBe(true);
    const way = (t: number, part: string) => tongue(lick, t, part).map(({ at }) => at);
    for (const t of moments(4)) expect(way(t, GROOVE)).toEqual(way(t, TONGUE));
    // Under the tail, over all else, and moving with it; FR-003 has its width
    expect(allOver(flick, TAIL_RIM, [TRUNK, PATCHES, HOOF].join())).toBe(true);
    for (const t of moments(3)) expect(flick.strokes(TAIL_RIM, t)).toEqual(flick.strokes(TAIL, t));
  });

  it("FR-011: the breath leaves the ground line where it is", () => {
    for (const p of [pose("chew-cud"), pose("lick-nose")]) {
      const { top, bottom } = p.box(TRUNK, 0);
      const boxes = moments(6, 0.1).map((t) => p.box(TRUNK, t));
      for (const box of boxes) expect(box.bottom).toBeCloseTo(bottom, 1);
      expect(top - Math.min(...boxes.map((box) => box.top))).toBeGreaterThan(0.7);
    }
  });
});
