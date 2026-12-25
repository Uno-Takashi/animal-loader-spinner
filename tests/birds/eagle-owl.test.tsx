import { describe, expect, it } from "vitest";
import {
  EAGLE_OWL_INFO,
  type EagleOwlBehavior,
  type EagleOwlMorph,
  EagleOwlSpinner,
} from "../../src/birds/eagle-owl";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Time,
  boxOf,
  expectSeamless,
  poseOf,
  range,
  turnOf,
} from "../pose";

// The requirements in specs/055-eagle-owl/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(EagleOwlSpinner);
const BEHAVIORS = ["hoot", "head-turn", "blink"] as const satisfies readonly EagleOwlBehavior[];

/** The spinner in one behavior. Times are percents of the cycle, or "rest". */
function scene(behavior: EagleOwlBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const cycle = EAGLE_OWL_INFO.behaviors.find((b) => b.id === behavior)?.cycleSeconds ?? Number.NaN;
  const time = (percent: Time) => (percent === "rest" ? percent : (percent / 100) * cycle);
  type Part = Element | string;
  const box = (part: Part, percent: Time) => pose.box(part, time(percent));
  return {
    pose,
    all: pose.all,
    box,
    matrix: (part: Part, percent: Time, within?: Part) => pose.matrix(part, time(percent), within),
    opacity: (part: Part, percent: Time) => pose.opacity(part, time(percent)),
    points: (part: Part, percent: Time) => pose.strokes(part, time(percent)).flat(),
    /** The first and the last point of every line of a part. */
    lines: (part: Part, percent: Time) =>
      pose
        .strokes(part, time(percent))
        .map((line): [Point, Point] => [line[0] as Point, line.at(-1) as Point]),
    /** The keyframes of a part, with what `read` finds at each of them (100 % is read as 0 %). */
    track: (part: Part, read: (percent: number) => number) =>
      (pose.motion(part)?.keyframes ?? []).map((k) => {
        const at = k.at * 100;
        return { at, is: Math.round(read(at) * 1e6) / 1e6 };
      }),
    /** The classes of everything that has a motion of its own. */
    moving: () => [
      ...new Set(
        pose
          .all("*")
          .filter((e) => pose.motion(e))
          .map((e) => e.getAttribute("class")),
      ),
    ],
  };
}

const CHEST_STREAKS = ".rs-eo-chest > .rs-eo-streak";
const TRUNK = ".rs-eo-chest > .rs-eo-body";
const TAIL = ".rs-eo-tail .rs-eo-body";
/** The group that carries the parts of the head. */
const HEAD = ".rs-eo-head > g";
const LID = ".rs-eo-el .rs-eo-lid";
const SKIN = `${LID} path:not(.rs-eo-rim)`;
const RIM = `${LID} .rs-eo-rim`;

/** How far the tail points above the level, in degrees, from its root to its end. */
function tailAngle(s: ReturnType<typeof scene>, percent: Time): number {
  const lines = s.lines(".rs-eo-tail .rs-eo-streak", percent);
  const middle = ([[a, b], [c, d]]: [Point, Point]): Point => [(a + c) / 2, (b + d) / 2];
  const [end, root] = [middle(lines[0] as [Point, Point]), middle(lines.at(-1) as [Point, Point])];
  return (Math.atan2(root[1] - end[1], root[0] - end[0]) * 180) / Math.PI;
}

describe("Eurasian eagle-owl", () => {
  describeSpinnerContract(EagleOwlSpinner, EAGLE_OWL_INFO, {
    spec: "055-eagle-owl",
    scientificName: "Bubo bubo",
    behaviors: { hoot: 3.2, "head-turn": 5, blink: 4.8 },
    morphs: ["normal", "siberian"],
    primary: "body",
    secondary: "wing",
  });

  it("FR-001: it calls leaning forward with the tail raised, and else sits upright with the tail down", () => {
    const lean: Record<string, number> = {};
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      for (const t of ["rest" as const, ...range(0, 100, 5)]) {
        const angle = tailAngle(s, t);
        if (behavior === "hoot") {
          expect(angle).toBeGreaterThan(15);
          expect(angle).toBeLessThan(45);
        } else {
          expect(angle).toBeLessThan(-30);
          expect(angle).toBeGreaterThan(-80);
        }
      }
      // The tail joins the trunk, and the head sits on it.
      const [trunk, tail, skull] = [
        s.box(TRUNK, "rest"),
        s.box(TAIL, "rest"),
        s.box(".rs-eo-skull", "rest"),
      ];
      expect(tail.right).toBeGreaterThan(trunk.left + 8);
      expect(skull.bottom).toBeGreaterThan(trunk.top + 8);
      expect(skull.x).toBeGreaterThan(trunk.x);
      expect(skull.left).toBeLessThan(trunk.right);
      lean[behavior] = trunk.height / trunk.width;
    }
    expect(lean.hoot).toBeLessThan(1);
    expect(lean.blink).toBeGreaterThan(1.1);
    expect(lean["head-turn"]).toBe(lean.blink);
  });

  it("FR-002: a tuft on each corner of the head, in a V, that does not move by itself", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const skull = s.box(".rs-eo-skull", "rest");
      const tufts = [
        s.points(".rs-eo-tl .rs-eo-tip", "rest"),
        s.points(".rs-eo-tr .rs-eo-tip", "rest"),
      ];
      for (const [i, points] of tufts.entries()) {
        const side = i === 0 ? -1 : 1;
        const tip = points.reduce((a, b) => (b[1] < a[1] ? b : a));
        const foot = points.reduce((a, b) => (b[1] > a[1] ? b : a));
        // It leans outwards, stands clear of the head, and has its foot on the outer half of its side.
        expect((tip[0] - foot[0]) * side).toBeGreaterThan(3);
        expect(tip[1]).toBeLessThan(skull.top - 8);
        expect(foot[1]).toBeGreaterThan(skull.top);
        expect((foot[0] - skull.x) * side).toBeGreaterThan(skull.width / 4);
        expect((foot[0] - skull.x) * side).toBeLessThan(skull.width / 2);
      }
      if (behavior !== "head-turn") {
        expect(s.pose.motion(".rs-eo-tl")).toBeUndefined();
        expect(s.pose.motion(".rs-eo-tr")).toBeUndefined();
      }
    }
  });

  it("FR-003: two eyes in the face, to each side of the bill, with a round pupil that never rolls", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const [disc, bill] = [s.box(".rs-eo-disc", "rest"), s.box(".rs-eo-bill", "rest")];
      const eyes = s.all(".rs-eo-iris").map((e) => s.box(e, "rest"));
      expect(eyes).toHaveLength(2);
      const [left, right] = eyes as [Box, Box];
      expect(left.right).toBeLessThan(bill.x);
      expect(right.left).toBeGreaterThan(bill.x);
      expect(bill.x - left.x).toBeCloseTo(right.x - bill.x, 5);
      for (const eye of eyes) {
        expect(eye.left).toBeGreaterThan(disc.left);
        expect(eye.right).toBeLessThan(disc.right);
        expect(eye.top).toBeGreaterThan(disc.top);
        expect(eye.bottom).toBeLessThan(disc.bottom);
        expect(eye.width).toBeCloseTo(eye.height, 5);
      }
      for (const [i, e] of s.all(".rs-eo-pupil").entries()) {
        const [pupil, eye] = [s.box(e, "rest"), eyes[i] as Box];
        expect(pupil.x).toBeCloseTo(eye.x, 5);
        expect(pupil.y).toBeCloseTo(eye.y, 5);
        expect(pupil.width / eye.width).toBeGreaterThan(0.4);
        expect(pupil.width / eye.width).toBeLessThan(0.7);
      }
      for (const e of s.all(".rs-eo-iris,.rs-eo-pupil")) expect(s.pose.motion(e)).toBeUndefined();
    }
  });

  it("FR-004: streaks run down the chest, and bars cross the tail", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const streaks = s.lines(CHEST_STREAKS, "rest");
      expect(streaks.length).toBeGreaterThanOrEqual(5);
      for (const [[a, b], [c, d]] of streaks) expect(d - b).toBeGreaterThan(Math.abs(c - a));
      const bars = s.lines(".rs-eo-tail .rs-eo-streak", "rest");
      expect(bars.length).toBeGreaterThanOrEqual(3);
      const axis = (tailAngle(s, "rest") * Math.PI) / 180;
      for (const [[a, b], [c, d]] of bars) {
        const along = (c - a) * Math.cos(axis) + (d - b) * Math.sin(axis);
        const length = Math.hypot(c - a, d - b);
        expect(Math.abs(along) / length).toBeLessThan(0.35);
        expect(length).toBeGreaterThan(4);
      }
    }
  });

  it("FR-004, FR-006: the markings and the bill stand out dark in both birds", () => {
    for (const morph of ["normal", "siberian"] as const) {
      const color = (token: string) =>
        lightness(setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`));
      expect(color("body") - color("mark")).toBeGreaterThan(150);
      expect(color("wing") - color("mark")).toBeGreaterThan(100);
      expect(color("face") - color("bill")).toBeGreaterThan(250);
    }
  });

  it("FR-005: two feathered feet with three claws each stand on the rock, and stay there", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const rock = s.points(".rs-eo-rock", "rest");
      const ground = (x: number) => {
        for (const [i, [bx, by]] of rock.slice(1).entries()) {
          const [ax, ay] = rock[i] as Point;
          if (ax <= x && x <= bx) return ay + ((by - ay) * (x - ax)) / (bx - ax);
        }
        throw new Error(`no rock at ${x}`);
      };
      const legs = s.all(".rs-eo-leg").map((e) => {
        const [points, { top, bottom }] = [s.points(e, "rest"), s.box(e, "rest")];
        return { ...boxOf(points.filter(([, y]) => y > bottom - 3)), top };
      });
      expect(legs).toHaveLength(2);
      const claws = s.lines(".rs-eo-claw", "rest");
      expect(claws).toHaveLength(6);
      for (const leg of legs) {
        expect(leg.bottom).toBeGreaterThan(ground(leg.x));
        expect(leg.bottom).toBeLessThan(ground(leg.x) + 4);
        // It reaches into the trunk above.
        expect(leg.top).toBeLessThan(s.box(TRUNK, "rest").bottom - 4);
        expect(
          claws.filter(([[x, y]]) => x > leg.left && x < leg.right && y < leg.bottom + 0.5),
        ).toHaveLength(3);
      }
      for (const [, [x, y]] of claws) {
        expect(y).toBeGreaterThan(ground(x));
        expect(y).toBeLessThan(ground(x) + 4);
      }
      for (const part of s.all(".rs-eo-leg,.rs-eo-claw,.rs-eo-rock")) {
        for (const t of range(0, 100, 5)) expect(s.matrix(part, t)).toEqual(s.matrix(part, "rest"));
      }
    }
  });

  it("FR-006: the bill is small and points down, in the middle of the face", () => {
    const s = scene("hoot");
    const [bill, skull] = [s.box(".rs-eo-bill", "rest"), s.box(".rs-eo-skull", "rest")];
    expect(bill.width).toBeLessThan(skull.width / 5);
    expect(bill.height).toBeLessThan(skull.height / 2);
    expect(bill.height).toBeGreaterThan(1.5 * bill.width);
    expect(bill.x).toBeCloseTo(skull.x, 5);
    const below = s
      .points(".rs-eo-bill", "rest")
      .filter(([, y]) => y > bill.top + bill.height * 0.9);
    expect(boxOf(below).width).toBeLessThan(bill.width / 2);
  });

  it("FR-007: with each call the throat swells, stays full, and goes down; the tail follows", () => {
    const s = scene("hoot");
    const parts = ["rs-eo-chest", "rs-eo-tail", "rs-eo-head", "rs-eo-throat"];
    expect(s.moving()).toEqual(parts);
    const seconds = (percent: number) => (percent / 100) * 3.2;
    const throat = s.track(".rs-eo-throat", (t) => s.matrix(".rs-eo-throat", t, HEAD)[3]);
    const full = throat.filter((k) => k.is === 1).map((k) => k.at);
    const [first = Number.NaN, last = Number.NaN] = [full[0], full.at(-1)];
    const small = Math.min(...throat.map((k) => k.is));
    const start = throat.filter((k) => k.is === small && k.at < first).at(-1)?.at ?? Number.NaN;
    const down = throat.find((k) => k.is === small && k.at > last)?.at ?? Number.NaN;
    for (const time of [seconds(first - start), seconds(down - last)]) {
      expect(time).toBeGreaterThan(0.4);
      expect(time).toBeLessThan(0.65);
    }
    expect(seconds(last - first)).toBeGreaterThan(0.5);
    for (const k of throat.filter(({ at }) => at >= first && at <= last)) {
      expect(k.is).toBeGreaterThan(0.7);
    }

    const tail = s.track(".rs-eo-tail", (t) => turnOf(s.matrix(".rs-eo-tail", t, ".rs-eo-chest")));
    const most = Math.max(...tail.map((k) => k.is));
    expect(most).toBeGreaterThanOrEqual(8);
    expect(most).toBeLessThanOrEqual(15);
    expect(Math.min(...tail.map((k) => k.is))).toBe(0);
    const up = tail.filter((k) => k.is === most).map((k) => k.at);
    const rises = tail.filter((k) => k.is === 0 && k.at < (up[0] ?? 0)).at(-1)?.at ?? Number.NaN;
    const back = tail.find((k) => k.is === 0 && k.at > (up.at(-1) ?? 100))?.at ?? Number.NaN;
    // A little after the throat, on the way up and on the way down.
    for (const [after, before] of [
      [rises, start],
      [up[0] ?? Number.NaN, first],
      [up.at(-1) ?? Number.NaN, last],
      [back, down],
    ] as const) {
      expect(after).toBeGreaterThan(before);
      expect(seconds(after - before)).toBeLessThan(0.3);
    }
    // The rest: throat, tail, head and chest are all still for a quarter of the cycle.
    const still = range(50, 150).filter((t) =>
      parts.every((part) => {
        const element = s.all(`.${part}`)[0] as Element;
        const own = (at: number) => s.matrix(element, at, element.parentElement as Element);
        return own(t).every((n, i) => Math.abs(n - (own(0)[i] ?? Number.NaN)) < 1e-6);
      }),
    );
    expect(still.length).toBeGreaterThan(25);
    expect((still.at(-1) ?? 0) - (still[0] ?? 0)).toBe(still.length - 1);

    // The tail turns about its root: that end stays where it joins the trunk, the other one rises.
    const [silent, calling] = [s.points(TAIL, 0), s.points(TAIL, up[0] as number)];
    const shift = silent.map(([x, y], i) => {
      const [u, v] = calling[i] as Point;
      return { x, by: Math.hypot(u - x, v - y), rise: y - v };
    });
    const [end, root] = [
      shift.reduce((a, b) => (b.x < a.x ? b : a)),
      shift.reduce((a, b) => (b.by < a.by ? b : a)),
    ];
    expect(end.rise).toBeGreaterThan(3);
    expect(root.by).toBeLessThan(2);
    expect(root.x).toBeGreaterThan(s.box(TRUNK, 0).left);
  });

  it("FR-007: under reduced motion the calling pose is held, with the throat full and the tail lifted", () => {
    const s = scene("hoot");
    for (const part of [".rs-eo-throat", ".rs-eo-skull"]) {
      const lowest = Math.max(...range(0, 100).map((t) => s.box(part, t).bottom));
      expect(s.box(part, "rest").bottom).toBeCloseTo(lowest, 0);
    }
    expect(tailAngle(s, "rest")).toBeGreaterThan(tailAngle(s, 0) + 8);
  });

  it("FR-008: the bill stays closed, and the white throat shows only in hoot", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      const parts = s.all("*").map((e) => e.getAttribute("class"));
      expect(parts.filter((name) => /mouth|jaw|tongue/.test(name ?? ""))).toEqual([]);
      // The throat is painted over the wing and under the head.
      const order = s.all("path").map((p) => p.getAttribute("class") ?? "");
      expect(order.indexOf("rs-eo-wing")).toBeLessThan(order.indexOf("rs-eo-throat"));
      expect(order.indexOf("rs-eo-throat")).toBeLessThan(order.indexOf("rs-eo-skull"));
      const hidden = behavior === "hoot" ? [0, 3, 80, 100] : ["rest" as const, ...range(0, 100, 2)];
      for (const t of hidden) {
        const [throat, skull] = [s.box(".rs-eo-throat", t), s.box(".rs-eo-skull", t)];
        expect(throat.bottom).toBeLessThan(skull.bottom - 1);
        expect(throat.left).toBeGreaterThan(skull.left + 1);
        expect(throat.right).toBeLessThan(skull.right - 1);
      }
      if (behavior === "hoot") {
        expect(s.box(".rs-eo-throat", 25).bottom).toBeGreaterThan(
          s.box(".rs-eo-skull", 25).bottom + 8,
        );
      }
    }
  });

  it("FR-009: only the head turns, half a turn, and it returns through the same poses", () => {
    const { pose, all, moving } = scene("head-turn");
    const parts = ["skull", "streak rs-eo-nape", "disc", "el", "er", "bill", "tl", "tr"];
    expect(moving()).toEqual(parts.map((part) => `rs-eo-${part}`));
    const motions = all(".rs-eo-head *").flatMap((e) => pose.motion(e) ?? []);
    for (const { seconds, delay, easing, keyframes } of motions) {
      // All parts of the head share their stops and their easing, so none runs ahead of another.
      expect({ seconds, delay, easing }).toEqual({ seconds: 5, delay: 0, easing: "linear" });
      expect(keyframes.map((k) => k.at)).toEqual(motions[0]?.keyframes.map((k) => k.at));
      const turn = keyframes.filter((k) => k.at <= 0.5).map((k) => k.set);
      const back = keyframes.filter((k) => k.at > 0.5).map((k) => k.set);
      expect(back.reverse()).toEqual(turn);
      // It stays with the back of the head to the viewer.
      expect(keyframes.filter((k) => k.at < 0.5).at(-1)?.at).toBeLessThan(0.45);
    }
  });

  it("FR-009: the face goes round the edge of the head, and the nape comes from the other edge", () => {
    const s = scene("head-turn");
    const turn = range(0, 50, 0.5);
    const at = (part: string) =>
      turn.map((t) => {
        const [a, b, c, d, x] = s.matrix(`.rs-eo-${part}`, t, HEAD);
        return { x, wide: Math.hypot(a, b) * Math.sign(a * d - b * c) };
      });
    const [disc, nape, bill, el, er] = [at("disc"), at("nape"), at("bill"), at("el"), at("er")];
    const [tl, tr] = [at("tl"), at("tr")];
    const steps = (list: { x: number }[]) => list.slice(1).map((v, i) => v.x - (list[i]?.x ?? 0));
    for (const part of [disc, nape, bill, el, er]) {
      // To one side only, and never by a jump.
      expect(Math.min(...steps(part))).toBeGreaterThanOrEqual(-0.21);
      expect(Math.max(...steps(part))).toBeLessThan(2);
    }
    // The tufts change sides: the left one goes to the right, the right one to the left.
    for (const tuft of [tl, tr]) {
      expect(Math.max(...steps(tuft).map(Math.abs))).toBeLessThan(2);
      expect(tuft.at(-1)?.x).toBeCloseTo(-(tuft[0]?.x ?? 0), 1);
    }
    expect(tl.at(-1)?.x).toBeGreaterThan(8);
    for (const [i, t] of turn.entries()) {
      const [d, n] = [disc[i]?.wide ?? 0, nape[i]?.wide ?? 0];
      if (d > 0.35) expect(n, `nape at ${t} %`).toBe(0);
      // What is seen of the nape while the face is still there is at the far edge.
      if (d > 0.1 && n > 0) expect(nape[i]?.x).toBeLessThan(-8);
      // No eye and no bill without a face behind them.
      if (d === 0) for (const part of [bill, el, er]) expect(part[i]?.wide, `at ${t} %`).toBe(0);
    }
    const gone = (part: { wide: number }[]) => part.findIndex(({ wide }) => wide === 0);
    expect(gone(er)).toBeLessThan(gone(el));
    expect(gone(el)).toBeLessThanOrEqual(gone(disc));
    expect(nape.at(-1)).toEqual({ x: 0, wide: 1 });
    for (const part of [disc, bill, el, er]) expect(part.at(-1)?.wide).toBe(0);
    expect(nape[0]?.wide).toBe(0);
    // It has appeared while it is still at the edge, and stays.
    for (const t of range(32, 70)) expect(s.opacity(".rs-eo-nape", t)).toBe(1);
    // At rest, and in the other behaviors, nothing of the nape is seen.
    for (const behavior of BEHAVIORS) {
      expect(scene(behavior).box(".rs-eo-nape", "rest").width).toBe(0);
    }
  });

  it("FR-009: the outline takes part: in profile the face and the root of the bill lie on the skull", () => {
    const s = scene("head-turn");
    for (const t of range(0, 50, 0.5)) {
      const skull = s.box(".rs-eo-skull", t);
      const disc = s.box(".rs-eo-disc", t);
      expect(disc.right).toBeLessThan(skull.right);
      if (s.box(".rs-eo-bill", t).height < 1) continue;
      const root = s.points(".rs-eo-bill", t)[0] as Point;
      expect(root[0]).toBeLessThan(skull.right - 1);
      if (disc.width > 3) {
        expect(root[0]).toBeGreaterThan(disc.left);
        expect(root[0]).toBeLessThan(disc.right + 1);
      }
    }
    // Halfway the skull bulges to the side the face goes.
    expect(s.box(".rs-eo-skull", 27).right).toBeGreaterThan(s.box(".rs-eo-skull", 0).right + 1.5);
  });

  it("FR-010: the upper lid comes down slowly, halts halfway, closes and rises; a quick blink follows", () => {
    const s = scene("blink");
    expect(s.moving()).toEqual(["rs-eo-chest", "rs-eo-lid"]);
    const lid = s.track(LID, (t) => s.matrix(LID, t, ".rs-eo-el")[3]);
    const closed = lid.filter((k) => k.is === 1).map((k) => k.at);
    const open = lid.filter((k) => k.is === 0).map((k) => k.at);
    expect(open).toContain(0);
    expect(open).toContain(100);
    const [first = 0, held = 0, quick = 0] = closed;
    const before = (t: number) => open.filter((o) => o < t).at(-1) ?? Number.NaN;
    const after = (t: number) => open.find((o) => o > t) ?? Number.NaN;
    expect(first - before(first)).toBeGreaterThan(3 * (after(held) - held));
    expect(held - first).toBeGreaterThan(8);
    expect(after(quick) - before(quick)).toBeLessThan(10);
    const half = lid.filter((k) => k.at > before(first) && k.at < first);
    expect(half.length).toBeGreaterThanOrEqual(2);
    for (const k of half) {
      expect(k.is).toBeGreaterThan(0.3);
      expect(k.is).toBeLessThan(0.7);
    }

    const iris = s.box(".rs-eo-el .rs-eo-iris", "rest");
    const eye = { ...iris, r: iris.width / 2 };
    // Closed, the lid covers the eye and its line lies at the lower edge.
    for (const t of closed) {
      const [skin, rim] = [s.box(SKIN, t), s.box(RIM, t)];
      expect(skin.top).toBeLessThan(iris.top);
      expect(skin.left).toBeLessThan(iris.left);
      expect(skin.right).toBeGreaterThan(iris.right);
      expect(rim.top).toBeGreaterThan(eye.y + 0.5 * eye.r);
      expect(rim.bottom).toBeLessThan(eye.y + 1.1 * eye.r);
    }
    // It hangs from above, with its line on its lower edge, and no line is seen while the eye is open.
    for (const t of range(16, 50)) {
      const [skin, rim] = [s.box(SKIN, t), s.box(RIM, t)];
      expect(skin.top).toBeCloseTo(eye.y - 5, 1);
      expect(Math.abs(skin.bottom - rim.bottom)).toBeLessThan(0.5);
      expect(rim.width).toBeLessThanOrEqual(skin.width);
    }
    for (const t of ["rest" as const, ...open]) expect(s.box(RIM, t).height).toBe(0);
    // Both eyes have the same lids, and in the other behaviors they are open.
    expect(s.all(".rs-eo-lid")).toHaveLength(2);
    for (const e of s.all(".rs-eo-lid")) {
      expect(s.pose.motion(e)).toEqual(s.pose.motion(LID));
    }
    for (const behavior of ["hoot", "head-turn"] as const) {
      expect(scene(behavior).box(SKIN, "rest").height).toBe(0);
    }
  });

  it("FR-003, FR-011: orange eyes, and the Siberian bird is clearly the paler one", () => {
    const color = (morph: EagleOwlMorph, token: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`);
    for (const morph of ["normal", "siberian"] as const) {
      const [r, g, b] = channels(color(morph, "eye"));
      expect(r).toBeGreaterThan(220);
      expect(g).toBeGreaterThan(90);
      expect(g).toBeLessThan(morph === "normal" ? 145 : 180);
      expect(b).toBeLessThan(60);
    }
    for (const token of ["body", "wing", "face", "leg"]) {
      expect(
        lightness(color("siberian", token)) - lightness(color("normal", token)),
        token,
      ).toBeGreaterThan(80);
    }
    // Not white: it has to be seen on a white page.
    expect(lightness(color("siberian", "body"))).toBeLessThan(620);
    expect(color("siberian", "throat")).toBe(color("normal", "throat"));
  });

  it("FR-012: in mono the bird is ink, and the eyes, the bill, the throat and the markings are cut out", () => {
    const { frame } = setup({ variant: "mono" });
    const value = (token: string) => frame.style.getPropertyValue(`--rs-${token}`);
    for (const token of ["body", "wing", "face", "leg", "tuft", "pupil", "edge", "rock"]) {
      expect(value(token), token).toBe(value("body"));
    }
    for (const token of ["eye", "bill", "throat", "mark", "brow", "glint"]) {
      expect(value(token), token).toBe(value("throat"));
    }
    expect(value("body")).not.toBe(value("throat"));
  });

  it("FR-012: the full throat ends inside the body on both sides, so the head stays joined to it", () => {
    const s = scene("hoot");
    for (const t of ["rest" as const, ...range(0, 100)]) {
      const throat = s.points(".rs-eo-throat", t);
      const trunk = s.points(TRUNK, t);
      const { bottom } = s.box(".rs-eo-skull", t);
      for (const [x, y] of throat.filter((p) => p[1] > bottom - 3)) {
        const near = boxOf(trunk.filter((p) => Math.abs(p[1] - y) < 2.5));
        expect(x).toBeGreaterThan(near.left + 1);
        expect(x).toBeLessThan(near.right - 0.7);
      }
    }
  });

  it("FR-007 to FR-010, SC-002: nothing jumps at the seam, and nothing leaves the frame", () => {
    for (const behavior of BEHAVIORS) {
      const s = scene(behavior);
      expectSeamless(s.pose);
      for (const t of ["rest" as const, ...range(0, 100, 5)]) {
        const all = s.box("svg > g", t);
        expect(all.left).toBeGreaterThan(1);
        expect(all.top).toBeGreaterThan(1);
        expect(all.right).toBeLessThan(99);
        expect(all.bottom).toBeLessThan(99);
      }
    }
  });

  it("FR-007, FR-010: the body swells only slightly", () => {
    for (const behavior of ["hoot", "blink"] as const) {
      const s = scene(behavior);
      const rest = s.box(TRUNK, 0);
      for (const t of range(0, 100, 2)) {
        const now = s.box(TRUNK, t);
        expect(now.width / rest.width).toBeGreaterThan(0.99);
        expect(now.width / rest.width).toBeLessThan(1.04);
      }
    }
  });
});
