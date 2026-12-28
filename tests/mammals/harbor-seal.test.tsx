import { describe, expect, it } from "vitest";
import { HARBOR_SEAL_INFO, HarborSealSpinner } from "../../src/mammals/harbor-seal";
import { describeSpinnerContract } from "../contract";
import { MONO, chroma, contrast, luminance } from "../helpers";
import { expectStrictlyDecreasing, spinnerSetup } from "../helpers";
import { type Point, type Pose, type Time, boxOf, dashesOf, distance, farthest } from "../pose";
import { isInside, isOver, maxBy, middleOf, minBy, moments, outline, paintOf } from "../pose";
import { painter, poseOf, range, runs, spread, strokeWidth, strokesOf, turnOf } from "../pose";

const setup = spinnerSetup(HarborSealSpinner);
const CYCLES = { "banana-pose": 6, bottling: 6, crawl: 2 } as const;
type Behavior = keyof typeof CYCLES;
const ALL = ["banana-pose", "bottling", "crawl"] as const;
const COATS = ["light", "dark"] as const;
const pose = (behavior: Behavior) => poseOf(setup({ behavior }).frame);
/** The pose without motion and the moments of one cycle. */
const always = (b: Behavior, step: number): Time[] => ["rest", ...moments(CYCLES[b], step)];

/** The pieces of the body from the neck to the ankles, and the pale belly on each. */
const CHAIN = ["f1", "f0", "w", "r0", "r1"].map((name) => `.rs-hs-${name} > .rs-hs-bo`);
const BELLY = CHAIN.map((piece) => piece.replace("-bo", "-be"));
const TRUNK = ".rs-hs-w > .rs-hs-bo";
const [HEAD, EYES, GLINTS] = [".rs-hs-h .rs-hs-bo", ".rs-hs-ey", ".rs-hs-sh"] as const;
/** One eye, which stands for both where they do the same. */
const EYE = ".rs-hs-ope > :first-child";
const [PADS, NOSE, LIDS] = [".rs-hs-mu", ".rs-hs-no", ".rs-hs-lid"] as const;
const [MOUTH, WHISKERS] = [".rs-hs-h .rs-hs-ln:not(.rs-hs-lid)", ".rs-hs-wh"] as const;
const [FORE, CLAWS] = [".rs-hs-ff", ".rs-hs-ff + .rs-hs-ln"] as const;
const [HIND, FAR_HIND] = [".rs-hs-t .rs-hs-bo", ".rs-hs-tf > *"] as const;
const [TOES, MARKS] = [".rs-hs-t .rs-hs-ln", ".rs-hs-sp"] as const;
const [ROCK, SURFACE, CREST, DROPS] = [".rs-hs-rk", ".rs-hs-top", ".rs-hs-cr", ".rs-hs-dr"];
const [GROUND, GRAINS] = [".rs-hs-gr:not(.rs-hs-gn)", ".rs-hs-gn"] as const;

const byY = ([, y]: Point) => y;
const pieces = (p: Pose, t: Time) => CHAIN.map((piece) => outline(p, piece, t));
const within = (at: Point, outlines: Point[][]) => outlines.some((one) => isInside(at, one));
/** The nostrils in the frame, the left one first. */
const nostrils = (p: Pose, t: Time) => p.all(NOSE).map((one) => outline(p, one, t));
/** How much lighter the first color is than the second: their contrast, 0 the other way round. */
const lighter = (a: string, b: string) => (luminance(a) > luminance(b) ? contrast(a, b) : 0);
/** Where the body touches what it lies on. */
const contact = (p: Pose, t: Time) => maxBy(pieces(p, t).flat(), byY);
/** How far the spot of the trunk that lies lowest goes in 0.04 s. */
const slip = (p: Pose, t: number) => {
  const now = outline(p, TRUNK, t);
  const lowest = maxBy(now, byY);
  return distance(lowest, outline(p, TRUNK, t + 0.04)[now.indexOf(lowest)]!);
};
/** How high the line of the rock ends on both sides: each half begins at the top and is one dash long. */
const shore = (p: Pose, t: Time) =>
  p.strokes(ROCK!, t).map((line) => {
    const read = (name: string) => Number.parseFloat(p.value(ROCK!, name, t) ?? "");
    let left = read("stroke-dasharray") - read("stroke-dashoffset");
    const i = line.findIndex((at, k) => (left -= distance(at, line[k + 1] ?? at)) <= 0);
    const [a, b] = [line[i]!, line[i + 1]!];
    return b[1] - ((b[1] - a[1]) * -left) / distance(a, b);
  });
/** How high the back is where it hangs lowest between the raised ends. */
const back = (p: Pose, t: Time) => p.box(TRUNK, t).top;
/** How far a group is turned against the one around it. */
const turn = (p: Pose, part: string, t: Time) => turnOf(p.own(part, t));
/** Where an outline crosses a level (axis 1) or upright (axis 0) line, sorted: in and out in turn. */
const crossings = (line: Point[], axis: 0 | 1, at: number) => {
  const other = (1 - axis) as 0 | 1;
  const found = line.flatMap((a, i) => {
    const b = line[(i + 1) % line.length]!;
    const share = (at - a[axis]) / (b[axis] - a[axis]);
    return a[axis] > at === b[axis] > at ? [] : [a[other] + share * (b[other] - a[other])];
  });
  return found.sort((a, b) => a - b);
};
/** The colors a cut through the body meets, from the back on: "body", then "belly", and "gap" where it is open. */
const layers = (p: Pose, axis: 0 | 1, at: number, t: Time) => {
  const cut = p.all([...CHAIN, ...BELLY].join()).map((part) => ({
    is: BELLY.some((belly) => part.matches(belly)) ? "belly" : "body",
    edges: crossings(outline(p, part, t), axis, at),
  }));
  const edges = cut.flatMap((one) => one.edges);
  const [from, to] = [Math.min(...edges), Math.max(...edges)];
  // Less than the width of a hair at the rim does not count
  const steps = range(from + 0.3, to - 0.3, (to - from - 0.6) / 120);
  const top = (y: number) =>
    cut.filter((one) => one.edges.filter((edge) => edge < y).length % 2).at(-1)?.is ?? "gap";
  return { from, deep: to - from, colors: runs(steps, top).map(({ is }) => is) };
};
/** Whether a line never goes in between two of its points that lie four steps apart. */
const isSmooth = (line: number[]) =>
  line.slice(2, -2).every((x, i) => x - (line[i]! + line[i + 4]!) / 2 < 0.6);

describe("Harbor seal", () => {
  describeSpinnerContract(HarborSealSpinner, HARBOR_SEAL_INFO, {
    spec: "117-harbor-seal",
    scientificName: "Phoca vitulina",
    behaviors: CYCLES,
    morphs: ["light", "dark"],
    primary: "body",
    secondary: "belly",
    paper: ["spot", "line", "eye"],
    paperOf: { dark: ["ring", "line", "eye"] },
    // The wave is flat when it has broken, and the next one comes from outside; the surface moves on by one wave
    jumps: ".rs-hs-cr, .rs-hs-top",
  });

  it("FR-001: a plump spindle with a round head on a thick neck, and nothing on it that sticks out like an ear", () => {
    const p = pose("banana-pose");
    const head = p.box(HEAD, 0);
    expect(Math.abs(head.width / head.height - 1.05)).toBeLessThan(0.15);
    const deep = (x: number) => layers(p, 0, x, 0).deep;
    const { left, right } = boxOf(pieces(p, 0).flat());
    const thickest = maxBy(range(left + 2, head.left, 1), deep);
    const plump = deep(thickest) / (head.right - p.box(HIND, 0).left);
    expect(Math.abs(plump - 0.26)).toBeLessThan(0.04);
    expect(thickest).toBeGreaterThan(left + 0.3 * (right - left));
    expect(thickest).toBeLessThan(p.box(FORE, 0).x);
    expect(deep(left + 3)).toBeLessThan(0.5 * deep(thickest));
    expect(deep(head.left)).toBeGreaterThan(0.8 * head.height);
    const face = p.all(".rs-hs-h *:not(g)").filter((one) => !one.matches(`${WHISKERS}, ${HEAD}`));
    for (const at of face.flatMap((part) => p.strokes(part, 0).flat()))
      expect(isInside(at, outline(p, HEAD, 0), 0.1), `${at} is on the face`).toBe(true);
  });

  it("FR-001: two large dark eyes with a glint, a pale muzzle, nostrils in a V, a mouth and whiskers", () => {
    for (const morph of COATS) {
      const { frame } = setup({ morph });
      const [p, paint] = [poseOf(frame), painter(frame, 2.5)];
      const boxes = (part: string) => p.all(part).map((one) => p.box(one, 2.5));
      const [eyes, glints] = [boxes(EYES), boxes(GLINTS)];
      expect([eyes.length, glints.length]).toEqual([2, 2]);
      for (const [i, eye] of eyes.entries()) {
        expect(eye.width / p.box(HEAD, 2.5).width).toBeGreaterThan(0.18);
        expect(distance(middleOf(eye), middleOf(glints[i]!))).toBeLessThan(eye.width / 2);
      }
      expect(luminance(paint(EYES))).toBeLessThan(0.03);
      expect(lighter(paint(GLINTS), paint(EYES))).toBeGreaterThan(10);
      expect(lighter(paint(PADS), paint(HEAD)), "pale").toBeGreaterThan(1.5);
      expect(contrast(paint(WHISKERS), paint(HEAD))).toBeGreaterThan(1.5);
    }
    const p = pose("banana-pose");
    const nose = nostrils(p, "rest");
    const lean = nose.map((one) => minBy(one, byY)[0] - maxBy(one, byY)[0]);
    expect(lean[0]).toBeLessThan(-1);
    expect(lean[1]).toBeGreaterThan(1);
    for (const one of nose) expect(boxOf(one).width, "bold").toBeGreaterThan(1.5);
    expect(boxOf(nose.flat()).top).toBeGreaterThan(p.box(EYE, "rest").y);
    expect(p.box(MOUTH, "rest").bottom).toBeGreaterThan(boxOf(nose.flat()).bottom + 2);
    const pads = p.all(PADS).map((pad) => outline(p, pad, "rest"));
    for (const at of p.strokes(MOUTH, "rest").flat())
      expect(within(at, pads), "the muzzle lies around the mouth").toBe(true);
    for (const line of [MOUTH, WHISKERS]) expect(strokeWidth(p, line, 2.5)).toBeGreaterThan(0.7);
    expect(p.strokes(WHISKERS, 2.5)).toHaveLength(4);
    expect(p.box(WHISKERS, 2.5).right).toBeGreaterThan(p.box(HEAD, 2.5).right + 1);
  });

  it("FR-002: a short foreflipper with five claws on the flank, two hind flippers of five toes behind the body", () => {
    const q = pose("crawl");
    const fan = strokesOf(q.all(HIND)[0])[0] as Point[];
    // The tips of the toes: where the edge at the far end turns back
    const tips = fan.filter(([, y], i) => y > 14 && y >= fan[i - 1]![1] && y > fan[i + 1]![1]);
    expect(tips).toHaveLength(5);
    const long = tips.map((tip) => Math.hypot(...tip));
    expect(Math.min(long[0]!, long[4]!)).toBeGreaterThan(Math.max(...long.slice(1, 4)));
    const [claws, toes] = [q.strokes(CLAWS, 0), q.strokes(TOES, 0)];
    expect([claws.length, toes.length], "five claws, and lines between five toes").toEqual([5, 4]);
    const fore = outline(q, FORE, 0);
    const reach = (at: Point) => distance(at, fore[0]!);
    for (const claw of claws) {
      expect([claw[0]!, claw.at(-1)!].map((at) => isInside(at, fore))).toEqual([true, false]);
      expect(reach(claw.at(-1)!), "far end").toBeGreaterThan(0.75 * Math.max(...fore.map(reach)));
    }
    for (const at of toes.flat()) expect(within(at, [outline(q, HIND, 0)])).toBe(true);
    for (const behavior of ALL) {
      const p = pose(behavior);
      for (const part of [HIND, FAR_HIND]) {
        const at = (t: number) => p.point(part, fan[0]!, t);
        const ankle = moments(CYCLES[behavior]).map((t) => distance(at(t), pieces(p, t)[4]![0]!));
        expect(within(at(0), [pieces(p, 0)[4]!]), "joined to the body").toBe(true);
        expect(spread(ankle), "turns in its root").toBeLessThan(1.2);
      }
      for (const t of always(behavior, 0.1)) {
        const [fore, flank] = [outline(p, FORE, t), pieces(p, t)];
        const onBody = fore.filter((at) => within(at, flank)).length / fore.length;
        expect(onBody).toBeGreaterThan(behavior === "bottling" ? 0.25 : 0.9);
        expect(distance(fore[0]!, farthest(fore, fore[0]!))).toBeLessThan(p.box(HEAD, t).width);
        // Behind the body: on the line that goes on from the loin through the rump
        const [loin, rump] = [boxOf(flank[3]!), boxOf(flank[4]!)];
        const [x, y] = [rump.x - loin.x, rump.y - loin.y];
        const tips = [HIND, FAR_HIND].map((part) => farthest(outline(p, part, t), fore[0]!));
        for (const tip of tips) {
          const beyond = ((tip[0] - rump.x) * x + (tip[1] - rump.y) * y) / Math.hypot(x, y);
          expect(beyond, `goes on from the body at ${t}`).toBeGreaterThan(10);
          expect(within(tip, flank)).toBe(false);
        }
        const apart = distance(...(tips as [Point, Point]));
        expect(Math.abs(apart - 5), "side by side, and both seen").toBeLessThan(4.2);
      }
    }
  });

  it("FR-003: the body bends all along, without a gap or a notch at a joint, and the belly stays in one piece", () => {
    for (const behavior of ALL) {
      const p = pose(behavior);
      const axis = behavior === "bottling" ? 1 : 0;
      for (const t of always(behavior, 0.08)) {
        const { left, right, top, bottom } = boxOf(pieces(p, t).slice(1, 4).flat());
        const cuts = axis ? range(top + 5, bottom - 5) : range(left + 5, right - 5);
        const edge = cuts.map((at) => {
          const { from, colors } = layers(p, axis, at, t);
          expect(colors, `${behavior} at ${at}, ${t}`).toEqual(["body", "belly"]);
          return from;
        });
        expect(isSmooth(edge), `no notch, ${behavior} at ${t}`).toBe(true);
        if (behavior !== "bottling") continue;
        // The nape too, because the head is bent forward most here
        const skin = [HEAD, ...CHAIN.slice(0, 2)].map((part) => outline(p, part, t));
        const nape = range(p.box(HEAD, t).y, p.box(HEAD, t).bottom + 8).map((y) =>
          Math.min(...skin.flatMap((one) => crossings(one, 1, y))),
        );
        expect(isSmooth(nape), `no notch in the nape at ${t}`).toBe(true);
      }
    }
    const p = pose("banana-pose");
    for (const part of ["f0", "f1", "h", "r0", "r1", "t"])
      expect(spread(moments(6).map((t) => turn(p, `.rs-hs-${part}`, t))), part).toBeGreaterThan(15);
  });

  it("FR-004: eyes shut and stretched out at first; the wave breaks at the rock; eyes, head and hind flippers in that order", () => {
    const p = pose("banana-pose");
    const eyes = runs(moments(6, 0.02), (t) => p.seen(EYE, "fill", t));
    expect(eyes.map(({ is }) => is)).toEqual([false, true, false]);
    expect(p.seen(LIDS, "stroke", 0)).toBe(true);
    for (const part of [HEAD, HIND]) expect(p.box(part, 0).bottom).toBeGreaterThan(back(p, 0) + 10);
    // The wave comes from the front, its steep side with the lip ahead, and is flat when it has broken
    const crest = moments(6, 0.05).filter((t) => (p.painted(CREST!, t)?.height ?? 0) > 3);
    expectStrictlyDecreasing(crest.filter((t) => t > 0.2).map((t) => p.box(CREST!, t).x));
    const wave = outline(p, CREST!, 0.8);
    const [front, behind] = crossings(wave, 1, boxOf(wave).y) as [number, number];
    const [tip] = minBy(wave, byY);
    expect(tip - front).toBeLessThan(0.7 * (behind - tip));
    const broken = crest.at(-1)!;
    expect(p.box(CREST!, broken).left).toBeLessThan(p.box(ROCK!, broken).right);
    // The drops fly up in front of the rock and fall back
    const drops = moments(6, 0.05).filter((t) => (p.painted(DROPS!, t)?.height ?? 0) > 1);
    expect(Math.abs(drops[0]! - broken)).toBeLessThan(0.3);
    expect(p.strokes(DROPS!, 1.4).length).toBeGreaterThan(3);
    expect(p.box(DROPS!, 1.4).left).toBeGreaterThan(p.box(ROCK!, 1.4).x + 10);
    const low = drops.map((t) => p.box(DROPS!, t).bottom - p.box(SURFACE!, t).y);
    expect(low.at(-1)).toBeGreaterThan(Math.min(...low) + 8);
    /** When a part has gone a share of its way up. */
    const way = (part: string, share: number) => {
      const [low, high] = [p.box(part, 0).top, p.box(part, 1.9).top];
      const there = (t: number) => t > 0.5 && p.box(part, t).top < low + share * (high - low);
      return moments(6, 0.02).find(there)!;
    };
    expectStrictlyDecreasing([way(HIND, 0.5), way(HEAD, 0.5), eyes[1]!.from]);
    expect(way(HEAD, 0.95) - way(HEAD, 0.05)).toBeLessThan(0.8);
    expect(way(HIND, 0.95) - way(HEAD, 0.05)).toBeLessThan(1);
    expect(p.box(SURFACE!, 1.2).y, "while the water rises").toBeLessThan(p.box(SURFACE!, 0).y - 3);
  });

  it("FR-005: both ends are held high over the water for more than two seconds while the seal rocks, then sink slowly", () => {
    const p = pose("banana-pose");
    for (const t of ["rest" as const, ...range(1.9, 3.7, 0.1)])
      for (const part of [HEAD, HIND, FAR_HIND]) {
        expect(p.box(part, t).top, `${part} at ${t}`).toBeLessThan(back(p, t) - 5);
        expect(p.box(part, t).bottom).toBeLessThan(p.box(SURFACE!, t).top - 15);
      }
    for (const part of [HEAD, HIND]) {
      const tops = moments(6, 0.02).map((t) => p.box(part, t).top);
      const up = tops[0]! - 0.85 * (tops[0]! - Math.min(...tops));
      expect(0.02 * tops.filter((y) => y < up).length, `${part} is held`).toBeGreaterThan(2);
      const speed = range(1, 299).map((i) => Math.abs(tops[i]! - tops[i - 1]!));
      const [rise, fall] = [speed.slice(0, 150), speed.slice(150)].map((all) => Math.max(...all));
      expect(fall, "slower down than up").toBeLessThan(0.7 * rise!);
    }
    const tilt = runs(moments(6, 0.02), (t) => Math.sign(Math.round(turn(p, ".rs-hs-w", t) / 2)));
    expect(tilt.filter(({ is }) => is).length, "to and fro").toBeGreaterThan(3);
    const turns = (part: string) => spread(moments(6).map((t) => turn(p, `.rs-hs-${part}`, t)));
    expect(turns("w")).toBeLessThan(10);
    for (const part of ["p", "tf"]) expect(Math.abs(turns(part) - 15), "flippers").toBeLessThan(5);
    expect(p.box(SURFACE!, 4.2).y, "first the water").toBeGreaterThan(p.box(SURFACE!, 3).y + 0.5);
    expect(p.box(HEAD, 4.2).top - p.box(HEAD, 3.9).top).toBeLessThan(1);
    const shut = maxBy(moments(6, 0.02), (t) => (p.seen(EYE, "fill", t) ? t : 0));
    expect(p.box(HEAD, 0).top - p.box(HEAD, shut).top, "shut as it lies again").toBeLessThan(0.6);
    expect(shut, "and not later").toBeLessThan(5.6);
  });

  it("FR-006: only the belly touches the rock, at every moment, and it rolls there without sliding", () => {
    const p = pose("banana-pose");
    const { top } = p.box(ROCK!, 0);
    // The flat top, where both halves of the line begin
    const flat = boxOf(p.strokes(ROCK!, 0).flatMap((half) => half.slice(0, 2)));
    for (const t of always("banana-pose", 0.04)) {
      const [x, y] = contact(p, t);
      expect(Math.abs(y - top), `on the rock at ${t}`).toBeLessThan(0.25);
      expect(Math.abs(x - flat.x)).toBeLessThan(flat.width / 2 - 2);
      for (const part of [HEAD, HIND, FAR_HIND, FORE]) {
        const { right, bottom } = p.box(part, t);
        const clear = bottom < top - 2 || right < flat.left - 15;
        expect(clear, `${part} is over the rock or beyond it at ${t}`).toBe(true);
      }
      if (t !== "rest") expect(slip(p, t), `slides at ${t}`).toBeLessThan(0.12);
    }
    expect(spread(moments(6).map((t) => contact(p, t)[0])), "it does roll").toBeGreaterThan(2);
  });

  it("FR-007: upright, eyes shut, only the head out; at its highest it lifts its face and the nostrils open; it paddles", () => {
    const p = pose("bottling");
    for (const t of always("bottling", 0.1)) {
      const [top, head, fore, hind] = [SURFACE!, HEAD, FORE, HIND].map((part) => p.box(part, t));
      expect(Math.abs(top!.y - head!.bottom - 3), `only the head is out, ${t}`).toBeLessThan(3);
      expect(fore!.top).toBeGreaterThan(top!.bottom);
      expect(hind!.top).toBeGreaterThan(fore!.bottom);
      expect(Math.abs(hind!.x - head!.x), "upright").toBeLessThan(0.3 * (hind!.y - head!.y));
      expect(p.seen(LIDS, "stroke", t)).toBe(true);
      const flipper = outline(p, FORE, t);
      expect(within(farthest(flipper, flipper[0]!), pieces(p, t)), "stands out").toBe(false);
    }
    const times = moments(6, 0.05);
    const tops = times.map((t) => p.box(HEAD, t).top);
    expect(spread(tops)).toBeGreaterThan(4);
    const highest = times.filter((_, i) => tops[i]! < Math.min(...tops) + 0.3);
    const slit = (t: Time) => p.own(p.all(NOSE)[0]!, t)[0];
    expect(slit("rest"), "a slit without motion").toBe(slit(0));
    const open = times.filter((t) => slit(t) > 2 * slit(0));
    expect(open.length).toBeGreaterThan(10);
    expect(highest, "at a breath").toEqual(expect.arrayContaining(open));
    // How far the nostrils lie above the middle of the head, below it in the other behaviors
    const snout = (q: Pose, t: number) => q.box(HEAD, t).y - boxOf(nostrils(q, t).flat()).y;
    expect(snout(pose("banana-pose"), 2.5)).toBeLessThan(0);
    expect(Math.min(...times.map((t) => snout(p, t)))).toBeGreaterThan(1);
    expect(spread(times.map((t) => snout(p, t))), "lifts it further").toBeGreaterThan(1);
    expect(highest).toContain(maxBy(times, (t) => snout(p, t)));
    expect(spread(times.map((t) => turn(p, ".rs-hs-p", t))), "paddles").toBeGreaterThan(20);
    // The hind end sways, each joint behind the one before it
    const peaks = [".rs-hs-t", ".rs-hs-r1", ".rs-hs-r0"].map((part) => {
      expect(spread(moments(3).map((t) => turn(p, part, t)))).toBeGreaterThan(5);
      return maxBy(moments(3), (t) => turn(p, part, t));
    });
    expectStrictlyDecreasing(peaks);
  });

  it("FR-008: a hump runs from the loin to the neck; the ground passes while the front rises, and the trunk does not slide", () => {
    const p = pose("crawl");
    const line = dashesOf(p, GRAINS);
    const height = (t: Time) => p.box(HEAD, t).y;
    for (const t of moments(2, 0.04)) {
      // The pattern starts again after a whole length
      const passed = (line.at(t) - line.at(t + 0.04) + line.repeat + 1e-6) % line.repeat;
      const rises = height(t + 0.04) - height(t);
      expect(passed, "never forward").toBeLessThan(3);
      if (passed > 0.02) expect(rises, `rises at ${t}`).toBeLessThan(0.01);
      else if (rises > 0.05) expect(slip(p, t), `slides at ${t}`).toBeLessThan(0.3);
      const [, y] = contact(p, t);
      expect(Math.abs(y - (p.box(GROUND, t).y - 1)), `on the ground at ${t}`).toBeLessThan(0.8);
      for (const part of [HIND, FAR_HIND, FORE])
        expect(y - p.box(part, t).bottom, `${part} in the air`).toBeGreaterThan(2);
    }
    expect(line.at(0.1) - line.at(1.1), "a stretch with each bounce").toBeGreaterThan(8);
    expect(spread(moments(1).map(height))).toBeGreaterThan(12);
    expect(Math.abs(2 * height("rest") - height(0) - height(0.5)), "in between").toBeLessThan(8);
    expect(p.motion(".rs-hs-p"), "the foreflipper does not push").toBeUndefined();
    // The loin is bent most before the chest is, and then the back stands above the head
    const [loin, chest] = [".rs-hs-r0", ".rs-hs-f0"].map((part) => {
      expect(spread(moments(1).map((t) => turn(p, part, t)))).toBeGreaterThan(20);
      return maxBy(moments(1, 0.02), (t) => Math.abs(turn(p, part, t)));
    }) as [number, number];
    expect(Math.abs(((chest - loin + 1) % 1) - 0.2)).toBeLessThan(0.1);
    expect(p.box(HEAD, chest).top - back(p, chest), "a hump").toBeGreaterThan(2);
    for (const part of [GROUND, GRAINS]) expect(strokeWidth(p, part, 0)).toBeGreaterThan(1.5);
  });

  it("FR-009: the marks lie on back and head, none on the belly and none covered by another part", () => {
    for (const behavior of ALL) {
      const p = pose(behavior);
      const parts = p.all(".rs-hs-s .rs-hs-bo, .rs-hs-s .rs-hs-be, .rs-hs-s .rs-hs-fa");
      for (const t of always(behavior, 0.2)) {
        const seen = p.all(MARKS).filter((mark) => p.seen(mark, "stroke", t));
        const all = seen.flatMap((mark) => p.strokes(mark, t).map((ring) => ({ mark, ring })));
        // The crown is turned away when the face is held up
        expect(all).toHaveLength(behavior === "bottling" ? 8 : 11);
        const skin = parts.map((part) => ({ part, line: outline(p, part, t) }));
        for (const { mark, ring } of all) {
          expect(boxOf(ring).width, "large enough to see").toBeGreaterThan(2.5);
          for (const at of ring) {
            const top = skin.filter(({ line }) => isInside(at, line)).at(-1)?.part;
            const free = top?.matches(".rs-hs-bo") && !isOver(top, mark);
            expect(free, `on the back and not covered at ${t}`).toBe(true);
          }
        }
      }
    }
  });

  it("FR-009: dark spots in a pale ring on the light coat, pale rings with the coat inside on the dark one", () => {
    const [light, dark] = COATS.map((morph) => {
      const { frame } = setup({ morph });
      const [p, paint] = [poseOf(frame), painter(frame)];
      const [body, belly] = [paint(HEAD), paint(...BELLY)];
      expect(chroma(body), "gray to gray-brown").toBeLessThan(20);
      expect(lighter(belly, body)).toBeGreaterThan(1.3);
      return { body, spot: paintOf(p, MARKS), ring: paintOf(p, MARKS, "stroke") };
    }) as [Record<"body" | "spot" | "ring", string>, Record<"body" | "spot" | "ring", string>];
    expect(lighter(light.body, light.spot)).toBeGreaterThan(2);
    expect(lighter(light.ring, light.body)).toBeGreaterThan(1.15);
    expect(dark.spot).toBe(dark.body);
    expect(lighter(dark.ring, dark.body)).toBeGreaterThan(3);
    expect(lighter(light.body, dark.body)).toBeGreaterThan(2);
  });

  it("FR-010: in mono the water is left out and lines stand for its surface and the rock; paper draws the face and the marks", () => {
    const [ink, paper] = [MONO.color, MONO.secondaryColor];
    for (const morph of COATS) {
      const { frame } = setup({ ...MONO, morph });
      const [p, paint] = [poseOf(frame), painter(frame, 2.5)];
      for (const pool of p.all(".rs-hs-pool *")) expect(p.seen(pool, "fill", 2.5)).toBe(false);
      expect(paint(...CHAIN, ...BELLY, HEAD, HIND, FORE, SURFACE!, ROCK!, GLINTS)).toBe(ink);
      expect(painter(frame, 0.8)(CREST!)).toBe(ink);
      for (const one of [SURFACE!, ROCK!, FORE])
        expect(strokeWidth(p, one, 2.5)).toBeGreaterThan(1);
      for (const line of [ROCK!, CREST!]) expect(p.seen(line, "fill", 0.8)).toBe(false);
      expect(paint(EYES, NOSE, MOUTH, TOES, CLAWS)).toBe(paper);
      expect(painter(frame, 0)(LIDS)).toBe(paper);
      expect(p.inherited(FORE, "stroke", 2.5)).toBe(paper);
      for (const mark of p.all(MARKS)) {
        const [fill, ring] = [p.inherited(mark, "fill", 2.5), p.inherited(mark, "stroke", 2.5)];
        expect([fill, ring]).toEqual(morph === "light" ? [paper, ink] : [ink, paper]);
        const width = Number.parseFloat(p.inherited(mark, "stroke-width", 2.5) ?? "1");
        expect(width, "a ring that is seen").toBeGreaterThan(0.7);
      }
    }
  });

  it("the scene of each behavior, also without motion (FR-004, FR-007, FR-008); the line of the rock ends at the water (FR-010)", () => {
    const scene = { "banana-pose": [ROCK, SURFACE], bottling: [SURFACE], crawl: [GROUND, GRAINS] };
    for (const behavior of ALL) {
      const [p, inked] = [pose(behavior), poseOf(setup({ ...MONO, behavior }).frame)];
      const scenery = [ROCK!, SURFACE!, CREST!, DROPS!, GROUND, GRAINS];
      expect(scenery.filter((part) => p.painted(part, "rest"))).toEqual(scene[behavior]);
      expect(p.seen(EYE, "fill", "rest"), "the eyes are open").toBe(behavior !== "bottling");
      for (const t of behavior === "crawl" ? [] : always(behavior, 0.1)) {
        const { y } = p.box(SURFACE!, t);
        const slab = p.painted(".rs-hs-veil .rs-hs-up", t)!;
        expect(Math.abs(slab.top - y), `the water at ${t}`).toBeLessThan(1);
        if (behavior === "bottling") continue;
        expect(p.box(ROCK!, t).top, "dry").toBeLessThan(y - 3);
        for (const end of shore(inked, t)) expect(Math.abs(end - y), `${t}`).toBeLessThan(2);
      }
    }
  });
});
