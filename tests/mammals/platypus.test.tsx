import { describe, expect, it } from "vitest";
import { PLATYPUS_INFO, type PlatypusMorph, PlatypusSpinner } from "../../src/mammals/platypus";
import { describeSpinnerContract } from "../contract";
import { MONO, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  apply,
  boxOf,
  distance,
  isInside,
  isOver,
  moments,
  painter,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const setup = spinnerSetup(PlatypusSpinner);
const swim = () => poseOf(setup({ behavior: "swim" }).frame);
const chew = () => poseOf(setup({ behavior: "chew" }).frame);
/** The colors, awake: then nothing of the animal is hidden but the closed eyelids. */
const paint = (morph: PlatypusMorph, mono = false) =>
  painter(setup({ behavior: "chew", morph, ...(mono && MONO) }).frame);

type Part = Element | string;
/** From the frame back to the drawing with the head up, in which the coordinates below are given. */
const up = ([x, y]: Point): Point =>
  apply([Math.SQRT1_2, -Math.SQRT1_2, Math.SQRT1_2, Math.SQRT1_2, 0, 0], [x - 50, y - 50]);
const outline = (p: Pose, part: Part, t: Time = "rest") => p.strokes(part, t).flat().map(up);
const box = (p: Pose, part: Part, t: Time = "rest") => boxOf(outline(p, part, t));
const first = (p: Pose, part: string) => p.all(part)[0] as Element;
/** The part of the left side, then that of the right side. */
const pair = (p: Pose, selector: string) => {
  const found = p.all(selector);
  expect(found, selector).toHaveLength(2);
  return found as [Element, Element];
};
/** The points of one path, as it is drawn. */
const points = (p: Pose, part: Part) =>
  strokesOf(typeof part === "string" ? first(p, part) : part).flat();
const drawn = (p: Pose, part: Part) => boxOf(points(p, part));
const nearest = (q: Point, line: Point[]) => Math.min(...line.map((e) => distance(q, e)));
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
const covers = (p: Pose, over: string, under: string) =>
  expect(isOver(first(p, over), first(p, under)), `${over} over ${under}`).toBe(true);
/** How far each tip along an outline sticks out beyond the notch after it, as seen from a joint. */
const tips = (line: Point[], joint: Point) => {
  const far = line.map((q) => distance(q, joint));
  const ways = runs([...far.keys()].slice(1), (i) => (far[i] as number) < (far[i - 1] as number));
  return ways.flatMap(({ is, from, to }) => (is ? (far[from - 1] ?? 0) - (far[to] ?? 0) : []));
};

const [PAW, WEB, HIND] = [".rs-py-paw", ".rs-py-paw .rs-py-web", ".rs-py-hind .rs-py-web"];
const CHEST = ".rs-py-fur > path:not(.rs-py-arm)";
const RUMP = ".rs-py-fur > .rs-py-rear > path:not(.rs-py-tail)";
const SKULL = ".rs-py-fur > .rs-py-head > path";
const [HEAD, CHEEK] = [".rs-py-all > .rs-py-head:last-child", ".rs-py-fur .rs-py-cheek"];
const [TAIL, TIP, TICKS] = [".rs-py-fur .rs-py-tail", ".rs-py-tip", ".rs-py-tail > .rs-py-hair"];
const [BILL, HEM, JAW] = [".rs-py-bill path", ".rs-py-gap path", ".rs-py-jaw"];
const [SHIELD, SEAM, BLAZE] = [".rs-py-shield", ".rs-py-seam", ".rs-py-blaze"];
const [SPOT, EYE, EAR, NOSE] = [".rs-py-patch", ".rs-py-iris", ".rs-py-ear", ".rs-py-nose"];
const [LID, WATER, RING] = [".rs-py-lid", ".rs-py-water", ".rs-py-ring"];
const TRUNK = [".rs-py-fur > path", RUMP, SKULL];
const WRIST: Point = [-11, -20];

describe("Platypus", () => {
  describeSpinnerContract(PlatypusSpinner, PLATYPUS_INFO, {
    spec: "097-platypus",
    scientificName: "Ornithorhynchus anatinus",
    behaviors: { swim: 2.4, chew: 4 },
    morphs: ["normal", "leucistic"],
    primary: "body",
    secondary: "bill",
    paper: ["hair", "shield", "seam", "eye", "toe"],
    paperOf: {
      leucistic: ["body", "tail", "coat", "blaze", "seam", "patch", "toe", "glint"],
    },
  });

  it("FR-001: from above, to the upper right, with bill, four feet and tail in sight", () => {
    for (const p of [swim(), chew()]) {
      for (const t of ["rest" as const, ...moments(4, 0.2)]) {
        const [bill, tail] = [box(p, BILL, t), box(p, TAIL, t)];
        expect(tail.bottom - bill.top).toBeGreaterThan(95);
        expect(Math.abs(bill.x - tail.x), "heading").toBeLessThan(25);
        for (const web of [...pair(p, WEB), ...pair(p, HIND)]) {
          const clear = outline(p, web, t).filter((q) => !isInside(q, outline(p, CHEST, t)));
          expect(clear.length / points(p, web).length, `web at ${t}`).toBeGreaterThan(0.4);
        }
      }
    }
  });

  it("FR-002: a blue-gray bill, rounded and widest in front, with a shield and two nostrils", () => {
    const [p, color] = [swim(), paint("normal")];
    const { top, bottom, height, width } = drawn(p, BILL);
    const wide = (from: number, to: number) =>
      boxOf(points(p, BILL).filter(([, y]) => y >= from && y <= to)).width;
    expect(width).toBeLessThan((drawn(p, CHEST).width * 2) / 3);
    expect(wide(top, top + height / 2)).toBeCloseTo(width, 1);
    expect(wide(bottom - height / 4, bottom)).toBeLessThan(width * 0.9);
    expect(wide(top, top + 1), "no point in front").toBeGreaterThan(5);
    const [red, green, blue] = channels(color(BILL));
    expect(red < green && green < blue, "blue-gray").toBe(true);
    const shield = drawn(p, SHIELD);
    expect(Math.min(bottom - shield.top, shield.bottom - bottom - 4)).toBeGreaterThan(0);
    expect(luminance(color(SHIELD))).toBeLessThan(luminance(color(BILL)) * 0.7);
    covers(p, SHIELD, SKULL);
    covers(p, NOSE, BILL);
    const [left, right] = pair(p, NOSE).map((nostril) => box(p, nostril)) as [Box, Box];
    expect(right.left).toBeGreaterThan(left.right);
    expect(right.x - left.x).toBeLessThan(box(p, BILL).width / 4);
    expect(Math.max(left.y, right.y), "nearer to the tip").toBeLessThan(box(p, BILL).y - 2);
  });

  it("FR-003: on each side of the head a pale spot, the eye and the ear, one behind the other", () => {
    const [p, color] = [chew(), paint("normal")];
    for (const side of [0, 1]) {
      const parts = [SPOT, EYE, EAR].map((part) => box(p, pair(p, part)[side] as Element));
      const [spot, eye, ear] = parts as [Box, Box, Box];
      expect(spot.y).toBeLessThan(eye.top);
      expect(eye.bottom).toBeLessThan(ear.y);
      for (const { x, y } of parts)
        expect((side ? x > 0 : x < 0) && isInside([x, y], outline(p, SKULL))).toBe(true);
    }
    expect(luminance(color(SPOT))).toBeGreaterThan(0.6);
    expect(contrast(color(EYE, EAR), color(...TRUNK))).toBeGreaterThan(3);
  });

  it("FR-004: brown fur; a broad, round, furred tail, its end darker, with a ragged edge", () => {
    const [p, color] = [chew(), paint("normal")];
    const [red, green, blue] = channels(color(...TRUNK, TAIL));
    expect(Math.min(red - green - 10, green - blue), "brown").toBeGreaterThan(20);
    const { width, bottom, height } = drawn(p, TAIL);
    expect(width).toBeGreaterThan(drawn(p, CHEST).width / 2);
    const end = points(p, TAIL).filter(([, y]) => y > bottom - 1);
    expect(boxOf(end).width, "a round end").toBeGreaterThan(5);
    expect(luminance(color(TIP))).toBeLessThan(luminance(color(TAIL)) * 0.75);
    const middle = points(p, TIP).filter(([x]) => Math.abs(x) < 3);
    expect(boxOf(middle).top, "over a quarter of the tail").toBeLessThan(bottom - height / 4);
    expect(drawn(p, TIP).width).toBeGreaterThan(width * 0.95);
    const teeth = tips(points(p, TIP), [0, 100]).filter((depth) => depth > 2);
    expect(teeth.length).toBeGreaterThan(2);
    expect(strokesOf(first(p, TICKS)).length).toBeGreaterThan(3);
    expect(contrast(color(TICKS), color(TAIL))).toBeGreaterThan(1.3);
  });

  it("FR-005: the web reaches beyond the toes of the forefoot, the claws beyond the web of the smaller hind foot", () => {
    const p = swim();
    const [web, hind] = [points(p, WEB), points(p, HIND)];
    const toes = strokesOf(first(p, ".rs-py-paw .rs-py-toe"));
    expect(toes).toHaveLength(5);
    const reach = (line: Point[]) => Math.max(...line.map((q) => distance(q, WRIST)));
    for (const toe of toes) expect(reach(toe)).toBeLessThan(reach(web) - 3);
    expect(tips(hind, [-10, 28]).filter((depth) => depth > 2).length).toBeGreaterThan(3);
    const area = (line: Point[]) => boxOf(line).width * boxOf(line).height;
    expect(area(hind)).toBeLessThan(area(web) * 0.75);
  });

  it("FR-006: under water the forefeet row in turn, the web spread on the way back and folded on the way forward", () => {
    const p = swim();
    const paws = pair(p, PAW);
    const y = (paw: Element, t: number) => up(p.point(paw, WRIST, t))[1];
    const back = (paw: Element, t: number) => y(paw, t + 0.02) - y(paw, t);
    const web = (paw: Element, t: number) => Math.hypot(...p.own(paw, t).slice(0, 2));
    for (const paw of paws) {
      const [times, other] = [moments(1.2, 0.02), paws.find((e) => e !== paw) as Element];
      expect(spread(times.map((t) => y(paw, t))), "length of a stroke").toBeGreaterThan(13);
      const rows = times.filter((t) => back(paw, t) > 0.55);
      const returns = times.filter((t) => back(paw, t) < -0.4);
      expect(Math.min(rows.length, returns.length)).toBeGreaterThan(12);
      for (const t of rows) {
        expect(web(paw, t), `web at ${t}`).toBeGreaterThan(0.75);
        expect(back(other, t), `other foot at ${t}`).toBeLessThan(0.3);
      }
      for (const t of returns) expect(web(paw, t), `web at ${t}`).toBeLessThan(0.65);
    }
  });

  it("FR-007: under water the hind feet stay spread beside the tail and turn only a little, as the tail does", () => {
    const p = swim();
    for (const joint of [first(p, TAIL), ...pair(p, ".rs-py-hind")]) {
      const turned = spread(moments(2.4).map((t) => turnOf(p.own(joint, t))));
      expect(turned).toBeGreaterThan(4);
      expect(turned).toBeLessThan(15);
    }
    const { right, top } = drawn(p, TAIL);
    for (const t of moments(2.4, 0.2))
      for (const { x, y } of pair(p, HIND).map((web) => box(p, web, t)))
        expect(Math.min(Math.abs(x) - right, y - top), `beside the tail at ${t}`).toBeGreaterThan(
          0,
        );
  });

  it("FR-008: under water the bill sweeps from side to side once a stroke, and the trunk bends with it", () => {
    const p = swim();
    const turn = (t: number) => turnOf(p.own(HEAD, t));
    expect(Math.max(...moments(1.2).map(turn))).toBeGreaterThan(10);
    expect(Math.min(...moments(1.2).map(turn))).toBeLessThan(-10);
    expect(runs(moments(1.2), (t) => turn(t + 0.05) > turn(t))).toHaveLength(2);
    for (const t of [0, 0.1, 0.5, 0.6, 0.7]) {
      const [bill, rump] = [up(p.point(BILL, [0, -58], t)), up(p.point(RUMP, [0, 34], t))];
      expect(bill[0] * rump[0], "to the same side").toBeGreaterThan(1);
    }
  });

  it("FR-009, FR-011: under water the furrow of eye and ear is one closed line; at the surface the eyes blink once", () => {
    const [p, awake] = [swim(), chew()];
    for (const t of moments(2.4, 0.3)) {
      for (const eye of p.all(".rs-py-eye > circle")) expect(p.seen(eye, "fill", t)).toBe(false);
      for (const lid of pair(p, LID)) expect(p.seen(lid, "stroke", t)).toBe(true);
    }
    const furrow = strokesOf(first(p, LID), 200)[0] as Point[];
    expect(boxOf(furrow).top, "from in front of the eye").toBeLessThan(-27);
    for (const q of points(p, EAR)) expect(nearest(q, furrow), "over the ear").toBeLessThan(0.3);
    for (const [i, eye] of pair(awake, EYE).entries()) {
      const blinks = runs(moments(4, 0.02), (t) => awake.seen(eye, "fill", t));
      expect(blinks.map(({ is }) => is)).toEqual([true, false, true]);
      expect((blinks[1]?.to ?? 9) - (blinks[1]?.from ?? 0)).toBeLessThan(0.4);
      const lid = pair(awake, LID)[i] as Element;
      for (const t of moments(4, 0.1))
        expect(awake.seen(lid, "stroke", t)).toBe(!awake.seen(eye, "fill", t));
    }
  });

  it("FR-010: under water dashes pass on both sides from front to back, clear of the animal", () => {
    const p = swim();
    const feet = [...pair(p, WEB), ...pair(p, HIND)];
    const reach = moments(2.4).flatMap((t) => feet.flatMap((web) => outline(p, web, t)));
    const widest = Math.max(...reach.map(([x]) => Math.abs(x)));
    expect(p.all(WATER).map((line) => Math.sign(box(p, line).x))).toEqual([-1, 1, -1, 1]);
    for (const line of p.all(WATER)) {
      expect(Math.abs(box(p, line).x)).toBeGreaterThan(widest + 1);
      const [front, back] = points(p, line) as [Point, Point];
      expect(back[1] - front[1], "from front to back").toBeGreaterThan(20);
      const offset = (t: number) => parseFloat(p.value(line, "stroke-dashoffset", t) as string);
      expect(offset(1.1) - offset(0.1), "the dashes move along the line").toBeLessThan(-20);
      expect(p.seen(line, "stroke", "rest")).toBe(true);
      expect(Number(p.value(line, "stroke-width", "rest"))).toBeGreaterThan(1);
    }
  });

  it("FR-011: at the surface the forefeet are spread to the sides and move slowly, in turn", () => {
    const p = chew();
    const [left, right] = pair(p, PAW);
    const turn = (paw: Element, t: number) => turnOf(p.own(paw.parentElement as Element, t));
    const turned = spread(moments(2).map((t) => turn(left, t)));
    expect(turned).toBeGreaterThan(15);
    expect(turned).toBeLessThan(40);
    for (const t of moments(2)) {
      expect(turn(left, t) + turn(right, t), "in turn").toBeCloseTo(-160, 0);
      for (const paw of [left, right]) {
        expect(p.own(paw, t), "the web is open").toEqual([1, 0, 0, 1, 0, 0]);
        expect(Math.abs(box(p, paw, t).x)).toBeGreaterThan(box(p, CHEST, t).width / 2 + 5);
      }
    }
  });

  it("FR-012: at the surface the lower jaw comes out beside the bill on one side, then on the other, by full cheeks", () => {
    const p = chew();
    for (const t of [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]) {
      const side = t % 1 ? 1 : -1;
      const front = (part: string) => outline(p, part, t).filter(([, y]) => y < box(p, BILL, t).y);
      const reach = (part: string, to: number) => Math.max(...front(part).map(([x]) => x * to));
      expect(reach(JAW, side) - reach(HEM, side), `jaw at ${t}`).toBeGreaterThan(4);
      expect(reach(HEM, side) - reach(BILL, side), `hem at ${t}`).toBeGreaterThan(1.3);
      expect(Math.max(reach(JAW, -side), reach(HEM, -side))).toBeLessThan(reach(BILL, -side));
      expect(Math.sign(turnOf(p.own(HEAD, t))), "the bill goes the other way").toBe(-side);
    }
    covers(p, BILL, HEM);
    covers(p, HEM, JAW);
    const bulge = (pose: Pose) => box(pose, SKULL).left - box(pose, pair(pose, CHEEK)[0]).left;
    expect(bulge(p)).toBeGreaterThan(1.5);
    expect(bulge(swim())).toBeLessThan(0);
    for (const color of [paint("normal"), paint("leucistic")]) {
      expect(contrast(color(JAW), color(BILL))).toBeGreaterThan(1.8);
      expect(contrast(color(JAW), color(HEM))).toBeGreaterThan(3);
    }
  });

  it("FR-013: at the surface rings spread from the bill, behind the animal, and fade; under water there are none", () => {
    const [p, under] = [chew(), swim()];
    const times = moments(4, 0.1);
    const rings = pair(p, RING);
    for (const ring of rings) {
      expect(isOver(first(p, ".rs-py-all"), ring)).toBe(true);
      const [center, bill] = [box(p, ring), box(p, BILL)];
      expect(distance([center.x, center.y], [bill.x, bill.y])).toBeLessThan(4);
      const width = (t: number) => p.box(ring, t).width;
      expect(Math.max(...times.map(width)) / Math.min(...times.map(width))).toBeGreaterThan(1.4);
      for (const t of times.filter((time) => p.opacity(ring, time) > 0.35))
        expect(width(t + 0.1), `grows at ${t}`).toBeGreaterThan(width(t));
    }
    for (const t of times)
      expect(Math.max(...rings.map((ring) => p.opacity(ring, t)))).toBeGreaterThan(0.4);
    for (const ring of under.all(RING)) expect(under.seen(ring, "stroke", 1)).toBe(false);
    for (const line of p.all(WATER)) expect(p.seen(line, "stroke", 1)).toBe(false);
  });

  it("with reduced motion it rests in a pose of its cycle: in the middle of a stroke, and with the jaw out", () => {
    const parts = [BILL, JAW, HEM, RUMP, TAIL, CHEEK, WEB, HIND, `${RING}.rs-py-late`];
    for (const [p, t] of [[swim(), 0.3] as const, [chew(), 0] as const])
      for (const part of parts.flatMap((selector) => p.all(selector))) {
        const [still, moving] = [outline(p, part), outline(p, part, t)];
        const off = still.map((q, i) => distance(q, moving[i] as Point));
        expect(Math.max(...off), part.outerHTML).toBeLessThan(0.7);
      }
  });

  it("FR-014: in mono an animal of ink; paper sets off the bill, the lower jaw and the tail", () => {
    const [p, color] = [chew(), paint("normal", true)];
    expect(color(...TRUNK, ".rs-py-coat", TAIL, TIP, BILL, JAW, ".rs-py-web")).toBe(MONO.color);
    const marks = [".rs-py-toe", EAR, EYE, NOSE];
    expect(color(SHIELD, SEAM, HEM, TICKS, ...marks)).toBe(MONO.secondaryColor);
    for (const edge of [BILL, SHIELD, RUMP]) {
      const [line, width] = edge === RUMP ? [TICKS, 1.3] : [SEAM, 2.5];
      const across = strokesOf(first(p, line))[0] as Point[];
      const off = Math.max(...across.map((q) => nearest(q, points(p, edge))));
      expect(off, `${line} along ${edge}`).toBeLessThan(1.6);
      expect(boxOf(across).width).toBeGreaterThan(14);
      expect(Number(p.value(line, "stroke-width", "rest"))).toBeGreaterThan(width);
      covers(p, line, edge);
    }
    expect(drawn(p, SHIELD).height, "a paper shield").toBeGreaterThan(6);
  });

  it("FR-015: leucistic is white with a gray, dark-ended tail, dark bill and shield, a white patch and dark feet", () => {
    const [p, color, plain] = [swim(), paint("leucistic"), paint("normal")];
    const white = color(...TRUNK);
    for (const part of [white, color(SPOT), color(BLAZE)])
      expect(Math.min(...channels(part))).toBeGreaterThan(225);
    for (const dark of [BILL, SHIELD, TIP])
      expect(contrast(color(dark), white), dark).toBeGreaterThan(4.5);
    for (const gray of [BILL, SHIELD, TAIL, TIP])
      expect(chroma(color(gray)), gray).toBeLessThan(30);
    expect(contrast(color(TAIL), white), "a gray tail").toBeGreaterThan(1.8);
    expect(contrast(color(TAIL), color(TIP)), "a darker end").toBeGreaterThan(2);
    expect(contrast(color(BILL), color(NOSE)), "nostrils").toBeGreaterThan(2);
    expect(contrast(color(BILL), "#0d1117"), "on a dark page").toBeGreaterThan(2.5);
    expect(contrast(color(".rs-py-rim path"), "#ffffff"), "on a white page").toBeGreaterThan(2.5);
    expect(color(".rs-py-web")).toBe(plain(".rs-py-web"));
    expect(plain(BLAZE)).toBe(plain(BILL));
    for (const nostril of pair(p, NOSE))
      expect(box(p, BLAZE).top).toBeGreaterThan(box(p, nostril).bottom);
    expect(box(p, BLAZE).bottom).toBeLessThan(box(p, SHIELD).top + 1.5);
    const mono = paint("leucistic", true);
    expect(mono(...TRUNK, TAIL, BLAZE)).toBe(MONO.secondaryColor);
    expect(mono(".rs-py-rim path", BILL, SHIELD, ".rs-py-web", TIP)).toBe(MONO.color);
  });
});
