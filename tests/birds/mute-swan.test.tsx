import { describe, expect, it } from "vitest";
import { MUTE_SWAN_INFO, MuteSwanSpinner } from "../../src/birds/mute-swan";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, chroma, luminance, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  dashesOf,
  dense,
  distance,
  farthest,
  gapBetween,
  isInside,
  isOver,
  jolt,
  maxBy,
  minBy,
  moments,
  outline,
  paintOf,
  poseOf,
  range,
  runs,
  slopeOf,
  spread,
  strokeWidth,
  strokesOf,
} from "../pose";

const setup = spinnerSetup(MuteSwanSpinner);
const PAIR = poseOf(setup({}).frame);
const SOLO = poseOf(setup({ behavior: "carry-cygnets" }).frame);

/** The swans: the left and the right one of the pair, and the single one. */
const LEAD = ".rs-sn-pair > .rs-sn-s";
const MATE = ".rs-sn-pair > .rs-sn-mate > .rs-sn-s";
const ONE = ".rs-sn-o";
const COUPLE = [LEAD, MATE] as const;
const SWANS = [
  [PAIR, LEAD, 6],
  [PAIR, MATE, 6],
  [SOLO, ONE, 5],
] as const;

const CYCLE = moments(6);
const ALWAYS: Time[] = ["rest", ...CYCLE];
const GLIDE: Time[] = ["rest", ...moments(5)];

/** Selects a part of a swan: not its wider copy, which makes the rim, and not its mirror image. */
const part = (swan: string, name: string) =>
  `${swan} ${name}:not(.rs-sn-hem *):not(.rs-sn-re, .rs-sn-re *)`;
const trunk = (swan: string) => part(swan, ".rs-sn-trunk");
const near = (swan: string) => part(swan, ".rs-sn-near .rs-sn-bo");
const far = (swan: string) => part(swan, ".rs-sn-far .rs-sn-bo");
const bill = (swan: string) => part(swan, ".rs-sn-bi");
const knob = (swan: string) => part(swan, ".rs-sn-kn");
const eye = (swan: string) => part(swan, ".rs-sn-kn + circle");
const root = (swan: string) => part(swan, ".rs-sn-r");

/** The joints of a neck from the breast to the nape, by its root. */
const joints = (p: Pose, neck: string) =>
  p.all(`${neck}, ${neck} :is(.rs-sn-a, .rs-sn-b, .rs-sn-c, .rs-sn-h)`);
const spine = (p: Pose, neck: string, t: Time) => joints(p, neck).map((e) => p.point(e, [0, 0], t));
const nape = (p: Pose, neck: string, t: Time) => spine(p, neck, t).at(-1)!;
const tip = (p: Pose, swan: string, t: Time) =>
  farthest(outline(p, bill(swan), t), nape(p, root(swan), t));
/** The waterline: where the trunk of a swan ends. */
const water = (p: Pose, swan: string) => p.box(trunk(swan), "rest").bottom;
/** When a bird of the pair has its bill lowest. */
const bow = (swan: string) => maxBy(CYCLE, (t) => tip(PAIR, swan, t)[1]);

/** Reads what is painted on top at a place: the color of a line, of an outline or of an area. */
function colorsAt(p: Pose, t: Time) {
  const layers = p
    .all("path, circle")
    .filter((e) => p.opacity(e, t) === 1)
    .map((e) => ({
      line: dense(outline(p, e, t)),
      stroke: p.inherited(e, "stroke", t),
      reach: p.seen(e, "stroke", t) ? strokeWidth(p, e, t) / 2 : 0,
      fill: p.seen(e, "fill", t) ? p.inherited(e, "fill", t) : undefined,
    }))
    .reverse();
  return (place: Point) => {
    for (const { line, stroke, reach, fill } of layers) {
      if (reach && line.some((q) => distance(q, place) < reach)) return stroke;
      if (fill && isInside(place, line)) return fill;
    }
    return "nothing";
  };
}

const isOrange = ([red, green, blue]: number[]) => red! > green! + 60 && green! > blue! + 60;
const isWhite = (color: string) => Math.min(...channels(color)) > 240;
const isBlack = (color: string) => luminance(color) < 0.03;

describe("Mute swan", () => {
  describeSpinnerContract(MuteSwanSpinner, MUTE_SWAN_INFO, {
    spec: "124-mute-swan",
    scientificName: "Cygnus olor",
    behaviors: { courtship: 6, "carry-cygnets": 5 },
    morphs: ["normal"],
    primary: "body",
    secondary: "bill",
    paper: ["rim", "glint", "water"],
  });

  it("FR-001: two swans breast to breast on one waterline, or one alone", () => {
    expect(water(PAIR, LEAD)).toBeCloseTo(water(PAIR, MATE), 0);
    for (const t of ALWAYS) {
      const [left, right] = COUPLE.map((swan) => PAIR.box(trunk(swan), t));
      expect(right!.left).toBeGreaterThan(left!.right - 2);
      expect(right!.left).toBeLessThan(left!.right + 16);
      // Each lies on the water and looks at the other
      for (const { bottom } of [left!, right!])
        expect(Math.abs(bottom - water(PAIR, LEAD))).toBeLessThan(0.6);
      expect(tip(PAIR, LEAD, t)[0]).toBeGreaterThan(left!.x);
      expect(tip(PAIR, MATE, t)[0]).toBeLessThan(right!.x);
    }
    expect(PAIR.opacity(".rs-sn-solo", 0)).toBe(0);
    expect(SOLO.opacity(".rs-sn-pair", 0)).toBe(0);
  });

  it("FR-002: white, with an orange bill, and black at its tip, on the face up to the eye and on the knob", () => {
    for (const [p, swan] of SWANS) {
      const t = minBy(p === PAIR ? CYCLE : [0], (time) => nape(p, root(swan), time)[1]);
      const face = part(swan, ".rs-sn-h .rs-sn-bo + .rs-sn-ma");
      const end = part(swan, ".rs-sn-bi + path");
      expect(isWhite(paintOf(p, part(swan, ".rs-sn-bo")))).toBe(true);
      expect(isOrange(channels(paintOf(p, bill(swan))))).toBe(true);
      for (const black of [face, knob(swan), end, eye(swan)])
        expect(isBlack(paintOf(p, black))).toBe(true);
      const looks = p.box(eye(swan), t);
      expect(isInside([looks.x, looks.y], outline(p, face, t))).toBe(true);
      // The knob stands on the base of the bill, on its upper side
      const [lump, beak] = [p.box(knob(swan), t), p.box(bill(swan), t)];
      expect(lump.top).toBeLessThan(beak.top);
      expect(lump.y).toBeLessThan(beak.y - 2);
      expect(Math.abs(lump.x - p.box(face, t).x)).toBeLessThan(p.box(face, t).width);
      const black = farthest(outline(p, end, t), nape(p, root(swan), t));
      expect(distance(black, tip(p, swan, t))).toBeLessThan(1);
    }
  });

  it("FR-003: each bird goes from the heart to an upright neck with a level bill, bows to the water, and comes back", () => {
    for (const swan of COUPLE) {
      const heart = tip(PAIR, swan, "rest");
      const label = (t: number) => {
        const [x, y] = tip(PAIR, swan, t);
        if (distance([x, y], heart) < 1) return "heart";
        if (y > water(PAIR, swan) - 0.7) return "bow";
        return y < heart[1] - 12 ? "upright" : "";
      };
      const order = runs(CYCLE, label).map(({ is }) => is);
      expect(order.filter(Boolean).join()).toBe("heart,upright,bow,heart");
      expect(tip(PAIR, swan, bow(swan))[1]).toBeLessThan(water(PAIR, swan) + 1);
      // On the way up, after the lowest moment, the bill hangs
      const hangs = (t: number) => slopeOf(nape(PAIR, root(swan), t), tip(PAIR, swan, t));
      for (const t of range(bow(swan), bow(swan) + 2, 0.1))
        expect(Math.abs(hangs(t % 6) - 90)).toBeLessThan(35);
      const top = minBy(CYCLE, (t) => nape(PAIR, root(swan), t)[1]);
      expect(Math.abs(Math.sin((hangs(top) * Math.PI) / 180))).toBeLessThan(0.55);
    }
  });

  it("FR-004: in the heart the bills meet between the birds, below the tops of the necks, and it opens again", () => {
    const apart = (t: Time) => distance(tip(PAIR, LEAD, t), tip(PAIR, MATE, t));
    for (const t of ["rest", 0] as const) {
      const [left, right] = COUPLE.map((swan) => spine(PAIR, root(swan), t));
      const tips = COUPLE.map((swan) => tip(PAIR, swan, t));
      expect(apart(t)).toBeLessThan(3.5);
      expect(Math.abs(boxOf(tips).x - 50)).toBeLessThan(1.5);
      // The space between the necks is widest in its upper half and closes toward the breasts
      const wide = left!.map(([x], i) => right![i]![0] - x);
      const at = wide.indexOf(Math.max(...wide));
      const { height, y } = boxOf(left!);
      expect(left![at]![1]).toBeLessThan(y);
      expect(wide[at]!).toBeGreaterThan(2.5 * wide[0]!);
      expect(height).toBeGreaterThan(30);
      for (const [i, neck] of [left!, right!].entries())
        expect(tips[i]![1]).toBeGreaterThan(boxOf(neck).top + 8);
    }
    const still = (t: Time) =>
      COUPLE.every((swan) => distance(tip(PAIR, swan, t), tip(PAIR, swan, "rest")) < 0.5);
    const held = CYCLE.filter(still).length * 0.05;
    expect(held).toBeGreaterThan(0.8);
    expect(held).toBeLessThan(1.4);
    expect(Math.max(...CYCLE.map(apart))).toBeGreaterThan(25);
  });

  it("FR-005: the left bird is larger, with a larger knob, and leads, so that one stands while the other bows", () => {
    const [left, right] = COUPLE.map((swan) => PAIR.box(trunk(swan), 0).width);
    expect(left! / right!).toBeGreaterThan(1.03);
    const [large, small] = COUPLE.map((swan) => PAIR.box(knob(swan), 0).width);
    expect(large! / small!).toBeGreaterThan(1.3);
    for (const height of [minBy, maxBy] as const) {
      const [first, second] = COUPLE.map((swan) =>
        height(CYCLE, (t) => nape(PAIR, root(swan), t)[1]),
      );
      expect(second! - first!).toBeGreaterThan(0.8);
      expect(second! - first!).toBeLessThan(1.5);
    }
    for (const [low, high] of [COUPLE, [MATE, LEAD]] as const) {
      const [bowed, upright] = [low, high].map((swan) => nape(PAIR, root(swan), bow(low))[1]);
      expect(bowed! - upright!).toBeGreaterThan(20);
    }
    // The heads pass each other without crossing over, and touch at no time
    for (const t of ALWAYS) {
      expect(tip(PAIR, LEAD, t)[0]).toBeLessThan(tip(PAIR, MATE, t)[0]);
      const [one, other] = COUPLE.map((swan) =>
        [bill(swan), part(swan, ".rs-sn-h .rs-sn-bo")].map((e) => outline(PAIR, e, t)),
      );
      for (const a of one!) for (const b of other!) expect(gapBetween(a, b)).toBeGreaterThan(0.8);
    }
  });

  it("FR-006: a neck keeps its length, bends along all of it and stays joined, without a jolt", () => {
    for (const [p, swan, period] of SWANS) {
      const times = p === PAIR ? ALWAYS : GLIDE;
      const parts = joints(p, root(swan)).map((e) => e.querySelector(":scope > path")!);
      expect(parts.length).toBeGreaterThan(14);
      // A link begins with half a circle, for the bend
      for (const link of parts.slice(0, -1)) {
        const { bottom, right } = boxOf(strokesOf(link).flat());
        expect(bottom).toBeGreaterThan(0.95 * right);
      }
      const lines = times.map((t) => spine(p, root(swan), t));
      for (const [i] of parts.slice(1).entries())
        expect(spread(lines.map((line) => distance(line[i]!, line[i + 1]!)))).toBeLessThan(0.01);
      for (const [k, t] of times.entries()) {
        const line = lines[k]!;
        const turns = line.slice(1).map((to, i) => slopeOf(line[i]!, to));
        for (const [i, turn] of turns.slice(1).entries())
          expect(Math.abs(((turn - turns[i]! + 540) % 360) - 180)).toBeLessThan(27);
        // The end of each link lies in the round of the next
        for (const [i, link] of parts.slice(0, -2).entries()) {
          const ends = strokesOf(link)
            .flat()
            .filter(([, y]) => y < -4)
            .map((q) => p.point(link, q, t));
          const round = distance(outline(p, parts[i + 1]!, t)[0]!, line[i + 1]!);
          expect(ends.length).toBeGreaterThan(1);
          for (const end of ends) expect(distance(end, line[i + 1]!)).toBeLessThan(round + 0.1);
        }
      }
      const moves = (t: number) => tip(p, swan, (t + period) % period);
      for (const t of moments(period)) expect(jolt(moves, t)).toBeLessThan(p === PAIR ? 7 : 1);
    }
  });

  it("FR-007: a ring spreads from where each bill touches the water, once it is there", () => {
    for (const [ring, swan] of [
      [".rs-sn-pair > .rs-sn-p", LEAD],
      [".rs-sn-pair > .rs-sn-mate > .rs-sn-p", MATE],
    ] as const) {
      const seen = moments(6, 0.02).filter((t) => PAIR.opacity(ring, t) > 0.02);
      const [first, last] = [minBy(seen, (t) => t), maxBy(seen, (t) => t)];
      const start = PAIR.box(ring, first);
      expect(PAIR.box(bill(swan), first).bottom).toBeGreaterThan(water(PAIR, swan) - 0.3);
      expect(Math.abs(start.y - water(PAIR, swan))).toBeLessThan(0.7);
      for (const t of [first, last])
        expect(Math.abs(PAIR.box(ring, t).x - tip(PAIR, swan, first)[0])).toBeLessThan(1);
      expect(PAIR.box(ring, last).width).toBeGreaterThan(3 * start.width);
      expect(PAIR.opacity(ring, first + 0.2)).toBeGreaterThan(0.5);
      expect(PAIR.seen(ring, "stroke", first + 0.2)).toBe(true);
      expect(PAIR.opacity(ring, "rest")).toBe(0);
    }
  });

  it("FR-008: wings raised a little over the back, moving a little in courtship, and the neck above them", () => {
    for (const [p, swan] of SWANS) {
      const tops = (p === PAIR ? ALWAYS : GLIDE).map((t) => {
        const { top } = p.box(near(swan), t);
        const back = p.box(trunk(swan), t);
        expect(back.top - top).toBeGreaterThan(2);
        expect(back.top - top).toBeLessThan(0.7 * back.height);
        expect(p.box(far(swan), t).top).toBeLessThan(top);
        expect(boxOf(spine(p, root(swan), t)).top).toBeLessThan(p.box(far(swan), t).top - 2);
        return top - back.top;
      });
      if (p === PAIR) expect(spread(tops)).toBeGreaterThan(1);
      expect(spread(tops)).toBeLessThan(6);
    }
  });

  it("FR-009: the single swan carries its neck in an S, and the water passes backward", () => {
    for (const t of GLIDE) {
      const line = spine(SOLO, root(ONE), t);
      const lean = line.slice(1).map((to, i) => slopeOf(line[i]!, to) + 90);
      expect(lean[0]!).toBeGreaterThan(0);
      expect(Math.min(...lean.slice(1, 10))).toBeLessThan(-20);
      expect(lean.at(-1)!).toBeGreaterThan(40);
      expect(tip(SOLO, ONE, t)[0]).toBeGreaterThan(boxOf(line).right);
    }
    for (const line of SOLO.all(".rs-sn-v")) {
      const dashes = dashesOf(SOLO, line);
      expect(dashes.at(0.5)).toBeLessThan(dashes.at(0.2));
    }
  });

  it("FR-010: two gray cygnets with dark bills look forward between the wings; they duck in turn", () => {
    const wing = SOLO.all(near(ONE))[0]!;
    const down = SOLO.all(part(ONE, ".rs-sn-cy"));
    const eyes = SOLO.all(part(ONE, ".rs-sn-cy + circle"));
    const bills = SOLO.all(part(ONE, ".rs-sn-k path:first-child"));
    expect([down.length, eyes.length, bills.length]).toEqual([2, 2, 2]);
    const gray = paintOf(SOLO, part(ONE, ".rs-sn-cy"));
    expect(chroma(gray)).toBeLessThan(20);
    expect(channelSum(gray)).toBeLessThan(channelSum(paintOf(SOLO, trunk(ONE))) - 120);
    for (const [i, chick] of down.entries()) {
      expect(isBlack(SOLO.value(bills[i]!, "fill", 0)!)).toBe(true);
      expect(isOver(chick, SOLO.all(far(ONE))[0]!) && isOver(wing, chick)).toBe(true);
    }
    const looks = (t: Time) =>
      eyes.map((one, i) => {
        const [{ x, y }, cover] = [SOLO.box(one, t), SOLO.box(wing, t)];
        expect(x > cover.left && x < cover.right && y < cover.bottom).toBe(true);
        expect(SOLO.box(bills[i]!, t).x).toBeGreaterThan(x + 2);
        return !isInside([x, y], outline(SOLO, wing, t));
      });
    expect(looks("rest")).toEqual([true, true]);
    // The front one sits higher
    const [rear, front] = eyes.map((one) => SOLO.box(one, "rest"));
    expect(front!.x).toBeGreaterThan(rear!.x + 8);
    expect(front!.y).toBeLessThan(rear!.y - 1);
    const seen = moments(5).map(looks);
    expect(seen.every(([a, b]) => a || b)).toBe(true);
    for (const which of [0, 1]) {
      const hidden = seen.filter((one) => !one[which]).length * 0.05;
      expect(hidden).toBeGreaterThan(0.3);
      expect(hidden).toBeLessThan(2.5);
    }
  });

  it("FR-011: in color a lake lies behind the birds and mirrors them; in mono only thin lines of ink are left", () => {
    const [red, green, blue] = channels(paintOf(PAIR, "rect"));
    expect(blue > green && green > red).toBe(true);
    const image = (group: string) => `${group} .rs-sn-r`;
    for (const [p, swan, mirror, behavior] of [
      [PAIR, LEAD, ".rs-sn-pair > .rs-sn-re > g:not(.rs-sn-mate)", "courtship"],
      [PAIR, MATE, ".rs-sn-pair > .rs-sn-re > .rs-sn-mate", "courtship"],
      [SOLO, ONE, ".rs-sn-o > .rs-sn-re", "carry-cygnets"],
    ] as const) {
      const lake = p.box("rect", 0);
      for (const shape of p.all(`${swan} :is(path, circle)`))
        expect(isOver(shape, p.all("rect")[0]!)).toBe(true);
      for (const t of p === PAIR ? ALWAYS : GLIDE) {
        const { left, right, top } = p.box(swan, t);
        expect(Math.min(left - lake.left, lake.right - right, top - lake.top)).toBeGreaterThan(2);
        // As the bird above it, upside down, and dim
        const [here, there] = [nape(p, root(swan), t), nape(p, image(mirror), t)];
        expect(Math.abs(there[0] - here[0])).toBeLessThan(1.5);
        expect(there[1]).toBeGreaterThan(water(p, swan) + 3);
        expect(p.box(mirror, t).top).toBeGreaterThan(water(p, swan) - 1);
      }
      expect(p.opacity(mirror, 0)).toBeGreaterThan(0.2);
      expect(p.opacity(mirror, 0)).toBeLessThan(0.6);
      expect(p.seen(`${mirror} .rs-sn-trunk`, "fill", 0)).toBe(true);
      const mono = poseOf(setup({ ...MONO, behavior }).frame);
      expect(mono.opacity(mirror, 0) + mono.opacity("rect", 0)).toBe(0);
      for (const line of mono.all(".rs-sn-v")) {
        expect(paintOf(mono, ".rs-sn-v", "stroke")).toBe(MONO.color);
        expect(strokeWidth(mono, line, 0)).toBeLessThan(2);
      }
    }
  });

  it("FR-012: in mono a paper line parts what lies on another part", () => {
    const pair = poseOf(setup({ ...MONO }).frame);
    const solo = poseOf(setup({ ...MONO, behavior: "carry-cygnets" }).frame);
    const [rear, front] = solo.all(part(ONE, ".rs-sn-cy"));
    const breast = (swan: string) => part(swan, ".rs-sn-breast");
    const neck = (swan: string) => part(swan, ".rs-sn-r .rs-sn-bo");
    // What lies on top, whose edge is looked at; what lies below; what else is painted over the line
    type Case = [Pose, string | Element, string | Element, string[], Time];
    const cases: Case[] = COUPLE.flatMap((swan): Case[] => [
      [pair, neck(swan), near(swan), [breast(swan)], "rest"],
      [pair, neck(swan), near(swan), [breast(swan)], bow(swan)],
      [pair, bill(swan), trunk(swan), [part(swan, ".rs-sn-h :is(path, circle)")], bow(swan)],
      [pair, near(swan), trunk(swan), [breast(swan), neck(swan)], 1],
    ]);
    cases.push([pair, trunk(MATE), trunk(LEAD), [neck(MATE)], "rest"]);
    for (const t of ["rest", 1, 2.5] as const)
      cases.push(
        [solo, neck(ONE), near(ONE), [breast(ONE)], t],
        [solo, near(ONE), trunk(ONE), [breast(ONE), neck(ONE)], t],
      );
    for (const chick of [rear!, front!])
      for (const t of ["rest", 1] as const)
        cases.push(
          [solo, near(ONE), chick, [], t],
          [solo, chick, far(ONE), [near(ONE), part(ONE, ".rs-sn-k *")], t],
        );
    for (const [p, top, below, others, t] of cases) {
      const lines = (parts: string | Element) =>
        (typeof parts === "string" ? p.all(parts) : [parts]).map((e) => outline(p, e, t));
      const [under] = lines(below);
      const over = [...lines(top), ...others.flatMap(lines)];
      const beside = lines(top)
        .flatMap(dense)
        .flatMap(([x, y]) =>
          [-0.5, 0, 0.5].flatMap((dx) => [-0.5, 0, 0.5].map((dy): Point => [x + dx, y + dy])),
        )
        .filter((q) => isInside(q, under!, 0.6) && !over.some((line) => isInside(q, line)));
      expect(beside.length).toBeGreaterThan(15);
      const color = colorsAt(p, t);
      const paper = beside.filter((q) => color(q) === MONO.secondaryColor);
      expect(paper.length / beside.length).toBeGreaterThan(0.9);
    }
    // The bill of the rear cygnet ends before the front one
    const color = colorsAt(solo, "rest");
    const { left, y } = solo.box(front!, "rest");
    expect(color([left - 0.6, y - 2])).toBe(MONO.secondaryColor);
  });

  it("FR-013: nothing but the bills is orange, and no feet are seen under the birds", () => {
    for (const [p, swan] of SWANS) {
      const seen = p.all(`${swan} :is(path, circle)`).filter((e) => p.seen(e, "fill", 0));
      const orange = seen.filter((e) => isOrange(channels(p.inherited(e, "fill", 0)!)));
      expect(orange.length).toBeGreaterThan(0);
      expect(orange.every((e) => e.closest(".rs-sn-h"))).toBe(true);
      const birds = seen.filter((e) => !e.closest(".rs-sn-re"));
      expect(Math.max(...birds.map((e) => p.box(e, 0).bottom))).toBeLessThan(water(p, swan) + 1);
    }
  });
});
