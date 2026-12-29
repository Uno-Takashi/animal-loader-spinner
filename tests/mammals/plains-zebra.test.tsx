import { describe, expect, it } from "vitest";
import { PLAINS_ZEBRA_INFO, PlainsZebraSpinner } from "../../src/mammals/plains-zebra";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, contrast, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  distanceTo,
  farthest,
  isInside,
  isOver,
  jointOf,
  maxBy,
  middleOf,
  minBy,
  moments,
  outline,
  painter,
  poseOf,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  turnBetween,
  turnOf,
} from "../pose";

const setup = spinnerSetup(PlainsZebraSpinner);
const REST = poseOf(setup({}).frame);
const GROOM = poseOf(setup({ behavior: "groom" }).frame);
const POSES = [
  ["chin-rest", REST],
  ["groom", GROOM],
] as const;

const [NEAR, FAR] = [".rs-zb-nr", ".rs-zb-fr"];
/** Each animal with its partner, and the way it faces. */
const PAIR = [
  ["near", NEAR, FAR, 1],
  ["far", FAR, NEAR, -1],
] as const;
const body = (who: string) => `${who} .rs-zb-z > .rs-zb-f`;
const farLegs = (who: string) => `${who} .rs-zb-o > .rs-zb-f`;
const coatStripes = (who: string) => `${who} .rs-zb-z > .rs-zb-w`;
const farRings = (who: string) => `${who} .rs-zb-o > .rs-zb-w`;
/** The two pieces a body has, trunk with near legs and far legs, each with its marks. */
const skins = (who: string) =>
  [
    [body(who), coatStripes(who)],
    [farLegs(who), farRings(who)],
  ] as const;
const neck = (who: string) => `${who} .rs-zb-p`;
const mane = (who: string) => `${who} .rs-zb-n > .rs-zb-b`;
const blocks = (who: string) => `${who} .rs-zb-n > .rs-zb-c`;
const head = (who: string) => `${who} .rs-zb-d > g > .rs-zb-f`;
const face = (who: string) => `${who} .rs-zb-d > g > .rs-zb-w`;
const eye = (who: string) => `${who} .rs-zb-ey`;
const dock = (who: string) => `${who} .rs-zb-t > .rs-zb-b`;
const tuft = (who: string) => `${who} .rs-zb-u > .rs-zb-b`;
const throat = (who: string) => `${who} .rs-zb-r`;
const ears = (who: string) => `${who} .rs-zb-e > .rs-zb-f`;

const MORPHS = ["normal", "golden"] as const;
const CYCLE = moments(6);
const ALWAYS: Time[] = ["rest", ...CYCLE];

/** Where the dock (t), the tuft (end), the neck (n) or the head (d) of an animal turns. */
const joint = (p: Pose, who: string, part: string, t: Time) =>
  jointOf(p, `${who} .rs-zb-${part}`, t);
/** The lowest point of the head, and the back of the partner above or below it. */
const chin = (p: Pose, who: string, t: Time) => maxBy(outline(p, head(who), t), ([, y]) => y);
function backAt(p: Pose, who: string, x: number, t: Time) {
  const here = outline(p, body(who), t).filter((point) => Math.abs(point[0] - x) < 2);
  return minBy(here, ([, y]) => y)[1];
}
/** Whether the tuft stands higher than the rump. */
const isUp = (p: Pose, who: string, t: Time) =>
  p.box(tuft(who), t).top < p.box(body(who), t).top - 2;
/** How far a head is turned on the screen, downward from level. */
function bow(p: Pose, who: string, t: Time) {
  const from = joint(p, who, "d", t);
  const slope = slopeOf(from, farthest(outline(p, head(who), t), from));
  return who === NEAR ? slope : 180 - slope;
}
/** The times during which something is so. */
const spells = (times: number[], is: (t: number) => boolean) =>
  runs(times, is).filter((run) => run.is);
/** The length of a shape and its width across. */
function band(line: Point[]) {
  const long = Math.max(...line.map((a) => distance(a, farthest(line, a))));
  const area = line.reduce((sum, [x, y], i) => {
    const [px, py] = line.at(i - 1)!;
    return sum + (px * y - x * py) / 2;
  }, 0);
  return { long, wide: Math.abs(area) / long };
}
/** The direction of a stripe by its first long edge, one curve: 0 level, 90 upright. */
function slant(line: Point[]) {
  const slope = Math.abs(slopeOf(line[0]!, line[16]!));
  return Math.min(slope, 180 - slope);
}

describe("Plains zebra", () => {
  describeSpinnerContract(PlainsZebraSpinner, PLAINS_ZEBRA_INFO, {
    spec: "123-plains-zebra",
    scientificName: "Equus quagga",
    behaviors: { "chin-rest": 6, groom: 6 },
    morphs: ["normal", "golden"],
    primary: "stripe",
    secondary: "coat",
    paper: ["coat", "shade", "hem", "glint"],
  });

  it.each(POSES)("FR-001: %s: two face opposite ways, necks crossed, tails outside", (_, p) => {
    for (const t of ALWAYS) {
      for (const [who, animal, , way] of PAIR) {
        const [root, from, to] = ["t", "n", "d"].map((part) => joint(p, animal, part, t)[0] * way);
        expect(root! < from! - 20 && from! < to! - 10, `${who} at ${t}`).toBe(true);
      }
      // The necks start on one side of each other and end on the other
      const [low, high] = ["n", "d"].map(
        (part) => joint(p, NEAR, part, t)[0] - joint(p, FAR, part, t)[0],
      );
      expect(low! < -3 && high! > 15, `crossed at ${t}`).toBe(true);
      // Tails at the outer ends of the pair, bodies beside each other
      const [left, right] = [p.box(body(NEAR), t), p.box(body(FAR), t)];
      expect(joint(p, NEAR, "t", t)[0]).toBeLessThan(right.left - 20);
      expect(joint(p, FAR, "t", t)[0]).toBeGreaterThan(left.right + 20);
      expect(p.box(head(NEAR), t).left - p.box(head(FAR), t).right, "a gap").toBeGreaterThan(8);
    }
  });

  it.each(POSES)("FR-001, FR-004: %s: eight legs on hooves that stay in place", (_, p) => {
    const row = [NEAR, FAR].flatMap((who) =>
      skins(who).flatMap(([legs, rings]) => {
        for (const part of [legs, rings])
          for (const t of ALWAYS) expect(p.matrix(part, t)).toEqual(p.matrix(part, 0));
        const shape = p.strokes(legs, 0).flat();
        const isLow = ([, y]: Point) => boxOf(shape).bottom - y < 0.01;
        const hooves = p.strokes(rings, 0).filter((hoof) => hoof.some(isLow));
        // The corners of a sole are corners of a leg
        for (const corner of hooves.flat().filter(isLow))
          expect(distanceTo(shape, corner)).toBeLessThan(0.1);
        return hooves.map(boxOf);
      }),
    );
    expect(row).toHaveLength(8);
    row.sort((a, b) => a.left - b.left);
    for (const [i, hoof] of row.slice(1).entries())
      expect(hoof.left - row[i]!.right, `between ${i} and ${i + 1}`).toBeGreaterThan(1);
  });

  it.each(MORPHS)("FR-002: %s: the far one lies behind, darker and a little higher", (morph) => {
    const paint = painter(setup({ morph }).frame);
    const last = REST.all(`${FAR} path,${FAR} circle`).at(-1)!;
    for (const part of REST.all(`${NEAR} path,${NEAR} circle`))
      expect(isOver(part, last)).toBe(true);
    const light = paint(body(NEAR), neck(NEAR), head(NEAR));
    const shade = paint(body(FAR), neck(FAR), head(FAR), farLegs(NEAR), farLegs(FAR));
    const step = contrast(light, shade);
    expect(channelSum(shade)).toBeLessThan(channelSum(light));
    expect(step > 1.15 && step < 1.6, `${step}`).toBe(true);
    const higher = REST.box(body(NEAR), 0).bottom - REST.box(body(FAR), 0).bottom;
    expect(higher > 1 && higher < 3, `${higher} higher`).toBe(true);
  });

  it.each(PAIR)("FR-003: the %s head has its chin on the partner's back", (...on) => {
    const [, who, partner, way] = on;
    const { height } = REST.box(body(who), 0);
    for (const t of ALWAYS) {
      const [x, y] = chin(REST, who, t);
      const { left, right, width } = REST.box(body(partner), t);
      expect(x > left + width / 5 && x < right - width / 5, `chin at ${x} at ${t}`).toBe(true);
      expect(x * way).toBeGreaterThan(REST.box(body(who), t).x * way + width / 2);
      expect(Math.abs(y - backAt(REST, partner, x, t)), `chin at ${t}`).toBeLessThan(height / 6);
    }
  });

  it("FR-005: few broad stripes, upright on the trunk, bending toward level on the rump, rings on the legs", () => {
    for (const who of [NEAR, FAR]) {
      const trunk = REST.box(body(who), "rest");
      const belly = trunk.top + trunk.height * 0.52;
      const all = REST.strokes(coatStripes(who), "rest").map((line) => ({
        ...boxOf(line),
        ...band(line),
        slope: line.length > 30 ? slant(line) : 0, // a ring has no curve
        // 0 at the tail, 1 at the chest
        along: Math.abs(boxOf(line).x - (who === NEAR ? trunk.left : trunk.right)) / trunk.width,
      }));
      const upper = all.filter(({ y }) => y < belly).sort((a, b) => a.y - b.y);
      const upright = upper.filter(({ slope }) => slope > 65);
      const bent = upper.filter(({ slope }) => slope <= 65);
      expect([upright.length, bent.length]).toEqual([2, 1]);
      // The lower on the rump, the nearer to level; rings below
      const [thigh, ...rings] = all.filter(({ y }) => y >= belly).sort((a, b) => a.top - b.top);
      for (const { along } of [...bent, thigh!]) expect(along).toBeLessThan(0.15);
      expect(thigh!.slope).toBeLessThan(Math.min(45, bent[0]!.slope - 10));
      expect(rings).toHaveLength(5);
      for (const { width, height } of rings) expect(width).toBeGreaterThan(height);
      expect(REST.strokes(farRings(who), "rest")).toHaveLength(4);
      // Broad, and from the back down to the belly
      for (const { along, wide, x, top, height } of upright) {
        expect(along).toBeGreaterThan(0.15);
        expect(wide).toBeGreaterThan(trunk.height * 0.1);
        expect(Math.abs(top - backAt(REST, who, x, "rest"))).toBeLessThan(2.5);
        expect(height).toBeGreaterThan(trunk.height * 0.42);
      }
      const axis = slopeOf(joint(REST, who, "n", 0), joint(REST, who, "d", 0));
      const collars = REST.strokes(`${who} .rs-zb-n > .rs-zb-w`, 0);
      expect(collars).toHaveLength(3);
      for (const line of collars) {
        expect(isInside(middleOf(line), outline(REST, neck(who), 0))).toBe(true);
        const across = Math.min(Math.abs(axis), 180 - Math.abs(axis)) + slant(line);
        expect(Math.abs(across - 90), `${across} to the neck`).toBeLessThan(25);
        expect(band(line).wide).toBeGreaterThan(trunk.height * 0.1);
      }
    }
  });

  it("FR-005, FR-010: no stripe moves against the skin, no paper line against the tuft", () => {
    for (const [, p] of POSES)
      for (const who of [NEAR, FAR])
        for (const [skin, marks] of [
          ...skins(who),
          [neck(who), `${who} .rs-zb-n > .rs-zb-w`],
          [mane(who), blocks(who)],
          [head(who), face(who)],
          [tuft(who), `${who} .rs-zb-ha`],
        ] as const)
          for (const t of ALWAYS) expect(p.matrix(marks, t)).toEqual(p.matrix(skin, t));
  });

  it.each(PAIR)("FR-006: the %s one has a dark muzzle and a mane that stands up", (...on) => {
    const [, who, , way] = on;
    const paint = painter(setup({}).frame);
    const dark = paint(face(who), coatStripes(who), farRings(who), mane(who), dock(who), tuft(who));
    const coat = paint(body(who));
    expect(luminance(dark) < 0.05 && chroma(dark) < 20, "black").toBe(true);
    expect(luminance(coat) > 0.65 && chroma(coat) < 25, "white").toBe(true);
    for (const t of ALWAYS) {
      // The mouth end of the head, all of it
      const from = joint(REST, who, "d", t);
      const muzzle = REST.strokes(face(who), t)[0]!;
      const nose = farthest(outline(REST, head(who), t), from);
      expect(distanceTo(muzzle, nose)).toBeLessThan(1);
      const share = boxOf(muzzle).height / REST.box(head(who), t).height;
      expect(share > 0.3 && share < 0.65, `${share} of the head`).toBe(true);
      // The mane lies along the upper edge of the neck and nowhere else
      const [root, top] = [joint(REST, who, "n", t), from];
      const above = ([x, y]: Point) =>
        ((x - root[0]) * (top[1] - root[1]) - (y - root[1]) * (top[0] - root[0])) * way;
      const hair = outline(REST, mane(who), t);
      for (const point of hair) expect(above(point), `mane at ${t}`).toBeGreaterThan(0);
      expect(minBy(hair, ([, y]) => y)[1]).toBeLessThan(REST.box(neck(who), t).top - 4);
      expect(boxOf(hair).bottom, "from the withers").toBeGreaterThan(root[1] - 9);
    }
    // Pale blocks cut the dark mane
    expect(paint(blocks(who))).toBe(coat);
    expect(isOver(REST.all(blocks(who))[0]!, REST.all(mane(who))[0]!)).toBe(true);
    const cuts = REST.strokes(blocks(who), 0);
    expect(cuts).toHaveLength(2);
    for (const cut of cuts) expect(isInside(middleOf(cut), outline(REST, mane(who), 0))).toBe(true);
  });

  it("FR-006: the tail is a thin dock with a tuft at its end; tail, neck and head never come loose", () => {
    for (const [, p] of POSES)
      for (const [, who] of PAIR) {
        const [bone, hair] = [dock(who), tuft(who)].map((part) => band(outline(p, part, "rest")));
        expect(bone!.wide).toBeLessThan(hair!.wide * 0.8);
        expect(hair!.long).toBeGreaterThan(bone!.long);
        for (const t of ALWAYS) {
          const [end, root] = [joint(p, who, "end", t), joint(p, who, "t", t)];
          expect(isInside(end, outline(p, dock(who), t)), `dock at ${t}`).toBe(true);
          expect(isInside(end, outline(p, tuft(who), t)), `tuft at ${t}`).toBe(true);
          expect(distanceTo(outline(p, body(who), t), root)).toBeLessThan(2.5);
          for (const [part, shape] of [
            ["n", body],
            ["n", neck],
            ["d", neck],
            ["d", head],
          ] as const)
            expect(isInside(joint(p, who, part, t), outline(p, shape(who), t), 1)).toBe(true);
        }
      }
  });

  it("FR-007: each tail swings up twice, in turn with the other", () => {
    const up = (who: string) => spells(moments(6, 0.02), (t) => isUp(REST, who, t));
    const [near, far] = [up(NEAR), up(FAR)];
    expect([near.length, far.length]).toEqual([2, 2]);
    expect(near[1]!.to).toBeLessThan(far[0]!.from - 0.5);
    expect(far[1]!.to).toBeLessThan(5.8);
    for (const [name, who, , way] of PAIR) {
      /** The direction of a part of the tail: 0 outward, away from the pair, 90 down, 180 to the partner, -90 up. */
      const pointing = ([x0, y0]: Point, [x1, y1]: Point) =>
        slopeOf([-x0 * way, y0], [-x1 * way, y1]);
      const end = (t: number) => joint(REST, who, "end", t);
      const lift = (t: number) => pointing(joint(REST, who, "t", t), end(t));
      const hair = (t: number) => pointing(end(t), farthest(outline(REST, tuft(who), t), end(t)));
      const highest = Math.min(...CYCLE.map(lift));
      expect(highest > -5 && highest < 15, `${name} dock lifted to ${highest}`).toBe(true);
      for (const { from } of up(who)) {
        expect(lift(from)).toBeLessThan(20);
        const stroke = moments(1.2, 0.02).map((t) => from - 0.4 + t);
        for (const t of [stroke[0]!, stroke.at(-1)!])
          expect(Math.abs(hair(t) - 90), `hangs at ${t}`).toBeLessThan(25);
        // A full circle, one way: over the flank, up, and down on the outer side
        let turned = 0;
        for (const [i, t] of stroke.slice(1).entries()) {
          const step = turnBetween(hair(stroke[i]!), hair(t));
          expect(step, `one way at ${t}`).toBeGreaterThan(-5);
          turned += step;
        }
        expect(turned, `${name} from ${from}`).toBeGreaterThan(300);
      }
    }
  });

  it("FR-008: each lifts its head once, one after the other, and dozes in between", () => {
    const down = (who: string) => chin(REST, who, "rest")[1];
    const up = (who: string, t: number) => down(who) - chin(REST, who, t)[1];
    const [near, far] = [NEAR, FAR].map((who) =>
      spells(moments(12), (t) => up(who, t % 6) > 2).filter(({ from }) => from > 0 && from < 6),
    );
    expect([near!.length, far!.length]).toEqual([1, 1]);
    expect(Math.abs(near![0]!.from - far![0]!.from)).toBeCloseTo(3, 1);
    for (const [, who, partner] of PAIR) {
      // At the top no part of the head is below the back
      const above = CYCLE.map((t) =>
        Math.min(...outline(REST, head(who), t).map(([x, y]) => backAt(REST, partner, x, t) - y)),
      );
      expect(Math.max(...above), `${who} off the back`).toBeGreaterThan(1);
      const isShut = (t: number) => REST.opacity(eye(who), t) < 0.5;
      const nap = maxBy(spells(CYCLE, isShut), ({ from, to }) => to - from);
      for (const t of CYCLE.filter((s) => s >= nap.from && s <= nap.to))
        expect(up(who, t), `chin down at ${t}`).toBeLessThan(2);
      // The lid is under the open eye; it is seen when the eye is not
      const shut = CYCLE.filter(isShut);
      expect(shut.length / CYCLE.length > 0.25 && shut.length / CYCLE.length < 0.5).toBe(true);
      for (const t of shut) expect(REST.seen(`${who} .rs-zb-l`, "stroke", t)).toBe(true);
      const [pupil, lid] = [REST.box(eye(who), 0), REST.box(`${who} .rs-zb-l`, 0)];
      expect(distance(middleOf(pupil), middleOf(lid))).toBeLessThan(pupil.width / 2);
      expect(isOver(REST.all(eye(who))[0]!, REST.all(`${who} .rs-zb-l`)[0]!)).toBe(true);
      const turn = (t: number) => Math.abs(turnOf(REST.own(`${who} .rs-zb-e`, t)));
      const flicks = spells(CYCLE, (t) => turn(t) > 10);
      expect(flicks.length).toBeGreaterThan(1);
      for (const { from, to } of flicks) expect(to - from).toBeLessThan(1);
    }
  });

  it("FR-009: grooming, both heads are turned further down and nod twice a second, the tails sway", () => {
    for (const [, who, partner] of PAIR) {
      const own = (t: number) => Math.abs(turnOf(GROOM.own(`${who} .rs-zb-d`, t)));
      const nods = spells(moments(6, 0.02), (t) => own(t) > 14).length;
      expect(nods >= 12 && nods <= 13, `${nods} nods`).toBe(true);
      expect(spread(CYCLE.map(own))).toBeGreaterThan(10);
      const lean = CYCLE.map((t) => turnOf(GROOM.own(`${who} .rs-zb-n`, t)));
      expect(spread(lean) > 3 && spread(lean) < 10, "shifts along").toBe(true);
      expect(bow(GROOM, who, "rest")).toBeGreaterThan(bow(REST, who, "rest") + 3);
      for (const t of ALWAYS) {
        const [x, y] = chin(GROOM, who, t);
        const deep = y - backAt(GROOM, partner, x, t);
        expect(deep > -1.5 && deep < 12, `muzzle ${deep} at ${t}`).toBe(true);
        expect(isUp(GROOM, who, t)).toBe(false);
        expect(GROOM.opacity(eye(who), t)).toBe(1);
      }
      for (const part of [".rs-zb-t", ".rs-zb-end"]) {
        const swing = spread(CYCLE.map((t) => turnOf(GROOM.own(`${who} ${part}`, t))));
        expect(swing > 5 && swing < 20, `${swing} degrees`).toBe(true);
      }
    }
    for (const t of ALWAYS) {
      const muzzle = GROOM.strokes(face(FAR), t)[0]!;
      const seen = muzzle.filter((point) => !isInside(point, outline(GROOM, body(NEAR), t)));
      expect(seen.length / muzzle.length, `not behind the near back at ${t}`).toBeGreaterThan(0.7);
    }
    const nod = (who: string) =>
      maxBy(moments(0.5, 0.01), (t) => Math.abs(turnOf(GROOM.own(`${who} .rs-zb-d`, t))));
    expect(Math.abs(nod(NEAR) - nod(FAR)), "not in step").toBeGreaterThan(0.1);
  });

  it("Edge case, reduced motion: the eyes are open and the tails hang", () => {
    for (const who of [NEAR, FAR]) {
      expect(REST.opacity(eye(who), "rest")).toBe(1);
      expect(REST.box(tuft(who), "rest").top).toBeGreaterThan(REST.box(body(who), "rest").top + 5);
    }
  });

  it("FR-010: in mono paper lines part the near animal and the tufts from the stripes behind", () => {
    const p = poseOf(setup(MONO).frame);
    const hems = [
      [`${NEAR} .rs-zb-z > .rs-zb-he`, body(NEAR)],
      [`${NEAR} .rs-zb-n > .rs-zb-he`, throat(NEAR)],
      [`${NEAR} .rs-zb-d > g > .rs-zb-he`, head(NEAR)],
      [`${NEAR} .rs-zb-ha`, tuft(NEAR), dock(NEAR)],
      [`${FAR} .rs-zb-ha`, tuft(FAR), dock(FAR)],
    ] as const;
    for (const [line, own, ...more] of hems) {
      expect(p.value(line, "stroke", 0)).toBe(MONO.secondaryColor);
      const wider = strokeWidth(p, line, 0) - strokeWidth(p, own, 0);
      expect(wider > 1.6 && wider < 4, `${wider} wider than the outline`).toBe(true);
      for (const part of [own, ...more])
        expect(isOver(p.all(part)[0]!, p.all(line)[0]!), `${part} over its line`).toBe(true);
      expect(isOver(p.all(line)[0]!, p.all(coatStripes(FAR))[0]!)).toBe(true);
      for (const piece of p.strokes(line, 0))
        expect(boxOf(piece).width / p.box(own, 0).width, line).toBeGreaterThan(0.3);
      expect(REST.value(line, "stroke", 0), "in color").toBe("transparent");
    }
    expect(p.strokes(hems[1][0], 0), "along the mane and along the throat").toHaveLength(2);
    expect(p.box(hems[2][0], 0), "all the way round the head").toEqual(p.box(head(NEAR), 0));
  });

  it.each(MORPHS)("FR-011: %s: an outline that is seen on white and on dark pages", (morph) => {
    const p = poseOf(setup({ morph }).frame);
    for (const [, who] of PAIR)
      for (const part of [body, farLegs, head, ears, throat, mane, dock, tuft]) {
        const rim = p.value(part(who), "stroke", 0)!;
        expect(strokeWidth(p, part(who), 0)).toBeGreaterThan(1);
        for (const page of ["#ffffff", "#0d1117"])
          expect(contrast(rim, page), `${rim} on ${page}`).toBeGreaterThan(3);
      }
  });

  it("FR-012: the golden form is light brown on cream, its eyes dark", () => {
    const paint = painter(setup({ morph: "golden" }).frame);
    for (const [, who] of PAIR) {
      const brown = paint(coatStripes(who), face(who), mane(who), farRings(who), tuft(who));
      const cream = paint(body(who));
      const [r, g, b] = channels(brown);
      expect(r > g + 30 && g > b + 20, brown).toBe(true);
      expect(luminance(brown)).toBeGreaterThan(0.2);
      expect(contrast(brown, cream)).toBeGreaterThan(2.5);
      const [red, green, blue] = channels(cream);
      expect(red > green && green > blue + 8 && blue > 180, cream).toBe(true);
      expect(luminance(paint(`${eye(who)} > circle:first-child`))).toBeLessThan(0.02);
    }
  });

  it("FR-013: no dewlap: the throat runs almost straight from the jaw to the chest", () => {
    for (const who of [NEAR, FAR]) {
      const line = outline(REST, throat(who), 0);
      const [[x0, y0], [x1, y1]] = [line[0]!, line.at(-1)!];
      const off = line.map(([x, y]) => Math.abs((x1 - x0) * (y - y0) - (y1 - y0) * (x - x0)));
      expect(Math.max(...off) / distance(line[0]!, line.at(-1)!)).toBeLessThan(2.5);
    }
  });
});
