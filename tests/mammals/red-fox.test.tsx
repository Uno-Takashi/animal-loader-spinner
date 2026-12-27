import { describe, expect, it } from "vitest";
import {
  RED_FOX_INFO,
  type RedFoxBehavior,
  type RedFoxMorph,
  RedFoxSpinner,
} from "../../src/mammals/red-fox";
import { describeSpinnerContract } from "../contract";
import { MONO, channelSum, channels, contrast, spinnerSetup } from "../helpers";
import {
  type Paint,
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  isOver,
  moments,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

const MORPHS = ["red", "cross", "silver"] as const;
const setup = spinnerSetup(RedFoxSpinner);
const pose = (behavior: RedFoxBehavior, morph: RedFoxMorph = "red", mono?: boolean): Pose =>
  poseOf(setup({ behavior, morph, ...(mono && MONO) }).frame);

/** Parts as they are drawn, without the copies for the rim. */
const parts = (p: Pose, selector: string): Element[] =>
  p.all(selector).filter((e) => !e.closest(".rs-fx-edge"));
/** The one part of the near side, unless the selector asks for the far one. */
const one = (p: Pose, selector: string): Element => {
  const found = parts(p, selector).filter(
    (e) => /far|fe/.test(selector) || !e.closest(".rs-fx-far"),
  );
  expect(found, selector).toHaveLength(1);
  return found[0] as Element;
};
/** The color of a part; fails if nobody sees it. */
const colorOf = (p: Pose, part: string | Element, paint: Paint = "fill", t: Time = "rest") => {
  const e = typeof part === "string" ? one(p, part) : part;
  expect(p.seen(e, paint, t), `${e.getAttribute("class")} is seen`).toBe(true);
  expect(p.painted(e, t), `${e.getAttribute("class")} is in sight`).toBeDefined();
  return p.value(e, paint, t) as string;
};
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
/** Orange or yellow: more red than green, and more green than blue, by these steps at least. */
const expectWarm = (color: string, steps: [number, number]) => {
  const [red, green, blue] = channels(color);
  expect(red, color).toBeGreaterThan(green + steps[0]);
  expect(green, color).toBeGreaterThan(blue + steps[1]);
};

/** The box around a shape as it is drawn, before any turn. */
const drawn = (e: Element) => boxOf(strokesOf(e).flat());

const SKULL = ".rs-fx-h > .rs-fx-fc";
const CHEEK = ".rs-fx-h > .rs-fx-wh";
const THROAT = ".rs-fx-n > .rs-fx-wh";
const RUMP = ".rs-fx-a > .rs-fx-f";
const TIP = ".rs-fx-w > .rs-fx-tp";
const NEAR_EAR = ".rs-fx-h g.rs-fx-e";
const FAR_EAR = ".rs-fx-fe";
const FOREPAW = ".rs-fx-f2 > path:first-child";
const HINDPAW = ".rs-fx-k2 > path:first-child";
const FAR_HINDPAW = ".rs-fx-far .rs-fx-g2 > path:first-child";
const FAR_FOREPAW = `.rs-fx-far ${FOREPAW}`;
/** The dark band along the back, piece by piece, and the one across the shoulders and down the foreleg. */
const BACK = [".rs-fx-a > .rs-fx-sd", ".rs-fx-b > .rs-fx-sd"];
const SHOULDER = [".rs-fx-c > .rs-fx-fc", ".rs-fx-f1 > .rs-fx-fc"];
const NOSE: Point = [91, 59];
const END: Point = [4, 57];
/** The surface of the snow. */
const surface = (p: Pose) => p.box(one(p, ".rs-fx-cr:not(.rs-fx-fl)"), "rest").top;
const nose = (p: Pose, t: Time) => p.point(one(p, SKULL), NOSE, t);
const end = (p: Pose, t: Time) => p.point(one(p, TIP), END, t);
const hip = (p: Pose, t: Time) => p.point(one(p, RUMP), [40, 60], t);
const paw = (p: Pose, selector: string, t: Time) => p.box(one(p, selector), t);
/** The highest point of the trunk. */
const back = (p: Pose, t: Time) =>
  Math.min(...[RUMP, ".rs-fx-b > .rs-fx-f"].map((part) => p.box(one(p, part), t).top));

describe("Red fox", () => {
  describeSpinnerContract(RedFoxSpinner, RED_FOX_INFO, {
    spec: "096-red-fox",
    scientificName: "Vulpes vulpes",
    behaviors: { mousing: 6, sleep: 6 },
    morphs: ["red", "cross", "silver"],
    primary: "body",
    secondary: "white",
    paper: ["white", "tip", "line", "eye", "snow"],
  });

  it("FR-001: from the side, facing right, over most of the width, on the snow", () => {
    const p = pose("mousing");
    for (const t of ["rest" as const, 0, 1, 5.8]) {
      expect(nose(p, t)[0] - end(p, t)[0]).toBeGreaterThan(65);
      for (const foot of [FOREPAW, HINDPAW, FAR_FOREPAW, FAR_HINDPAW]) {
        expect(paw(p, foot, t).bottom).toBeGreaterThan(surface(p));
        expect(paw(p, foot, t).top).toBeLessThan(surface(p) + 1);
      }
    }
  });

  it("FR-002: a muzzle that narrows, tall pointed ears, four slim legs and a long thick brush", () => {
    const p = pose("mousing");
    const head = p.strokes(one(p, SKULL), "rest").flat();
    const depth = (from: number, to: number) =>
      spread(head.filter(([x]) => x > from && x < to).map((q) => q[1]));
    const { right, width } = p.box(one(p, SKULL), "rest");
    expect(depth(right - 5, right)).toBeLessThan(depth(right - width, right - width / 2) / 2);
    for (const ear of [NEAR_EAR, FAR_EAR]) {
      const { top, height } = p.box(one(p, ear), "rest");
      expect(top).toBeLessThan(back(p, "rest") - 5);
      expect(height).toBeGreaterThan(12);
    }
    const shins = [".rs-fx-f2", ".rs-fx-k2", ".rs-fx-g2"].flatMap((leg) =>
      parts(p, `${leg} > path:last-child`),
    );
    expect(shins).toHaveLength(4);
    const trunk = drawn(one(p, RUMP)).height;
    for (const shin of shins) {
      expect(drawn(shin).width).toBeLessThan(trunk * 0.4);
      expect(p.painted(shin, "rest")?.height, "is seen above the snow").toBeGreaterThan(5);
    }
    const at = shins.map((shin) => p.box(shin, "rest").x).sort((a, b) => a - b);
    at.slice(1).forEach((x, i) => expect(x - (at[i] as number)).toBeGreaterThan(4));
    const root = p.point(one(p, ".rs-fx-t > .rs-fx-br"), [36, 57], "rest");
    const body = nose(p, "rest")[0] - p.box(one(p, RUMP), "rest").left;
    expect(distance(root, end(p, "rest"))).toBeGreaterThan(body / 2);
    expect(drawn(one(p, ".rs-fx-u > .rs-fx-br")).height).toBeGreaterThan(trunk * 0.75);
  });

  it("FR-003: orange coat; white cheek, throat and tip; dark stockings, nose and backs of the ears", () => {
    const p = pose("mousing");
    expectWarm(colorOf(p, RUMP), [90, 40]);
    for (const white of [CHEEK, THROAT, TIP])
      expect(Math.min(...channels(colorOf(p, white, "fill", 2.6))), white).toBeGreaterThan(225);
    const dark = parts(p, ".rs-fx-f2 > path,.rs-fx-k2 > .rs-fx-dk,.rs-fx-g2 > .rs-fx-dk");
    dark.push(...parts(p, ".rs-fx-h .rs-fx-dk"));
    expect(dark).toHaveLength(8 + 3);
    for (const part of dark) expect(channelSum(colorOf(p, part, "fill", 2.6))).toBeLessThan(180);
  });

  it("FR-003: an amber eye with an upright dark pupil in it, in every morph", () => {
    for (const morph of MORPHS) {
      const p = pose("mousing", morph);
      expectWarm(colorOf(p, ".rs-fx-ey"), [40, 80]);
      const [eye, pupil] = [one(p, ".rs-fx-ey"), one(p, ".rs-fx-h > .rs-fx-pu")];
      expect(contrast(colorOf(p, pupil, "stroke"), "#f3b13a")).toBeGreaterThan(5);
      expect(isOver(pupil, eye)).toBe(true);
      const [inner, outer] = [drawn(pupil), drawn(eye)];
      expect(inner.height).toBeGreaterThan(inner.width);
      expect(inner.left - 1).toBeGreaterThan(outer.left);
      expect(inner.right + 1).toBeLessThan(outer.right);
      expect(inner.top).toBeGreaterThan(outer.top);
      expect(inner.bottom).toBeLessThan(outer.bottom);
    }
  });

  it("FR-004: it listens on still feet: the head goes down, one ear turns, then the other, then head and ears are still", () => {
    const p = pose("mousing");
    const listening = range(0, 1.7, 0.05);
    for (const t of listening) {
      expect(distance(hip(p, t), hip(p, 0))).toBeLessThan(0.5);
      for (const foot of [FOREPAW, HINDPAW])
        expect(Math.abs(paw(p, foot, t).x - paw(p, foot, 0).x)).toBeLessThan(1);
    }
    expect(nose(p, 0.5)[1]).toBeGreaterThan(nose(p, 0)[1] + 8);
    expect(nose(p, 1.2)[1]).toBeLessThan(nose(p, 0.5)[1] - 4);
    for (const t of range(0.3, 1.7, 0.1)) expect(nose(p, t)[1]).toBeGreaterThan(back(p, t) + 9);
    const turned = (ear: string) =>
      listening.filter((t) => Math.abs(turnOf(p.own(one(p, ear), t))) > 25);
    expect(turned(NEAR_EAR).length).toBeGreaterThan(2);
    expect(turned(FAR_EAR).length).toBeGreaterThan(2);
    expect(turned(FAR_EAR)[0]).toBeGreaterThan(turned(NEAR_EAR).at(-1) as number);
    for (const part of [SKULL, NEAR_EAR, FAR_EAR]) {
      const y = range(1.4, 1.7, 0.05).map((t) => p.box(one(p, part), t).y);
      expect(spread(y), `${part} before the crouch`).toBeLessThan(0.5);
    }
  });

  it("FR-005: it crouches, then the forefeet leave the snow, then the hind feet", () => {
    const p = pose("mousing");
    expect(back(p, 2.1)).toBeGreaterThan(back(p, 1.7) + 6);
    const lifts = (foot: string) =>
      range(1.7, 3, 0.02).find((t) => paw(p, foot, t).bottom < surface(p) - 1) as number;
    expect(lifts(FOREPAW)).toBeGreaterThan(2.1);
    for (const foot of [HINDPAW, FAR_HINDPAW])
      expect(lifts(foot)).toBeGreaterThan(lifts(FOREPAW) + 0.1);
    expect(nose(p, lifts(HINDPAW))[1]).toBeLessThan(nose(p, 1.7)[1] - 15);
  });

  it("FR-006: a high arc in under a second; it lands forefeet and nose first", () => {
    const p = pose("mousing");
    const air = range(2, 4, 0.02).filter((t) => p.box(".rs-fx-fox", t).bottom < surface(p));
    const [from, to] = [air[0] as number, air.at(-1) as number];
    expect(air).toHaveLength(Math.round((to - from) / 0.02) + 1);
    expect(to - from).toBeGreaterThan(0.4);
    expect(to - from).toBeLessThan(1);
    const room = range(from, to, 0.06).map((t) => surface(p) - p.box(".rs-fx-fox", t).bottom);
    const top = room.indexOf(Math.max(...room));
    expect(top).toBeGreaterThan(1);
    expect(top).toBeLessThan(room.length - 2);
    expect(Math.max(...room), "under the feet").toBeGreaterThan(18);
    const entry = to + 0.1;
    expect(nose(p, entry)[1]).toBeGreaterThan(surface(p) - 2);
    expect(paw(p, FOREPAW, entry).bottom).toBeGreaterThan(surface(p) - 2);
    expect(paw(p, HINDPAW, entry).bottom).toBeLessThan(surface(p) - 5);
    expect(p.matrix(one(p, ".rs-fx-h"), entry)[1], "sine of the muzzle").toBeGreaterThan(0.85);
  });

  it("FR-007: with the head in the snow it stands on both hind feet, apart, and the brush sweeps", () => {
    const p = pose("mousing");
    const deep = range(3.6, 4.4, 0.05);
    for (const t of deep) {
      for (const part of [".rs-fx-ey", ".rs-fx-h > .rs-fx-dk", FAR_EAR, FOREPAW, FAR_FOREPAW])
        expect(p.painted(one(p, part), t), `${part} at ${t}`).toBeUndefined();
      expect(hip(p, t)[1]).toBeLessThan(surface(p) - 15);
      const [near, far] = [paw(p, HINDPAW, t), paw(p, FAR_HINDPAW, t)];
      for (const foot of [near, far]) expect(foot.bottom, `at ${t}`).toBeGreaterThan(surface(p));
      expect(far.x - near.x).toBeGreaterThan(8);
    }
    for (const foot of [HINDPAW, FAR_HINDPAW])
      expect(spread(deep.map((t) => paw(p, foot, t).x)), foot).toBeLessThan(1);
    const turn = (t: Time) => turnOf(p.own(one(p, ".rs-fx-t"), t));
    const up = runs(deep, (t) => turn(t) > turn(t - 0.05));
    expect(up.length, "ways of the brush").toBeGreaterThan(3);
    expect(spread(deep.map(turn))).toBeGreaterThan(30);
  });

  it("FR-008: it backs out: the hind feet step back one after the other, and the head comes out", () => {
    const p = pose("mousing");
    const times = range(4.4, 5.3, 0.02);
    const lifted = (foot: string) => times.filter((t) => paw(p, foot, t).bottom < surface(p));
    const [near, far] = [lifted(HINDPAW), lifted(FAR_HINDPAW)];
    expect(near.length).toBeGreaterThan(3);
    expect(far.length).toBeGreaterThan(3);
    expect(far[0]).toBeGreaterThan(near.at(-1) as number);
    expect(spread(near.map((t) => paw(p, FAR_HINDPAW, t).x)), "the far one stands").toBeLessThan(1);
    expect(spread(far.map((t) => paw(p, HINDPAW, t).x)), "the near one stands").toBeLessThan(1);
    for (const foot of [HINDPAW, FAR_HINDPAW])
      expect(paw(p, foot, 5.3).x).toBeLessThan(paw(p, foot, 4.4).x - 5);
    const out = times.find((t) => nose(p, t)[1] < surface(p)) as number;
    expect(out).toBeGreaterThan(near[0] as number);
    for (const t of range(out, 5.9, 0.1))
      expect(hip(p, t + 0.1)[0]).toBeLessThan(hip(p, t)[0] + 0.3);
  });

  it("FR-009: the snow cuts the fox off, and flecks fly as it dives in and as it comes out", () => {
    const p = pose("mousing");
    for (const t of [0, 2.1, 3.6, 4, 4.9]) {
      const seen = p.all(".rs-fx-fox path").flatMap((e) => p.painted(e, t) ?? []);
      const lowest = Math.max(...seen.map(({ bottom }) => bottom));
      const crust = p.painted(one(p, ".rs-fx-cr:not(.rs-fx-fl)"), t);
      expect(lowest).toBeGreaterThan(crust?.top ?? 100);
      expect(lowest).toBeLessThan(crust?.bottom ?? 0);
    }
    const flying = moments(6).filter((t) => p.seen(".rs-fx-fl", "stroke", t));
    for (const t of [3.5, 5]) expect(flying).toContain(t);
    for (const t of flying) expect(t > 3.2 && t < 5.6, `flecks at ${t}`).toBe(true);
    expect(flying).not.toContain(4.5);
  });

  it("FR-010: asleep, both eyes are lines and the white tip of the brush lies over the nose", () => {
    const p = pose("sleep");
    expect(() => colorOf(p, ".rs-fx-ey")).toThrow();
    const lids = p.all(".rs-fx-hd .rs-fx-pu");
    expect(lids).toHaveLength(2);
    const face = p.box(".rs-fx-hd > .rs-fx-fc", "rest");
    const tip = one(p, ".rs-fx-nap > .rs-fx-tp");
    for (const lid of lids) {
      expect(contrast(colorOf(p, lid, "stroke"), "#fff5e8")).toBeGreaterThan(7);
      expect(p.box(lid, "rest").bottom).toBeLessThan(p.box(tip, "rest").top + 1);
    }
    expect(isOver(tip, p.all(".rs-fx-hd")[0] as Element)).toBe(true);
    expect(p.box(tip, "rest").left).toBeLessThan(face.x + 4);
    expect(p.box(tip, "rest").right).toBeGreaterThan(face.right);
    expect(p.box(tip, "rest").bottom).toBeGreaterThan(face.bottom);
  });

  it("FR-011: the body breathes every 3 s, and each ear twitches once a cycle, never both", () => {
    const p = pose("sleep");
    const top = (t: Time) => p.box(".rs-fx-br1 > .rs-fx-f", t).top;
    const breath = moments(3, 0.1).map(top);
    expect(Math.max(...breath) - Math.min(...breath)).toBeGreaterThan(1.5);
    for (const t of moments(3, 0.3)) expect(top(t + 3)).toBeCloseTo(top(t), 3);
    const [a, b] = p.all(".rs-fx-hd .rs-fx-e");
    const turned = (ear: Element | undefined) =>
      moments(6).filter((t) => Math.abs(p.own(ear as Element, t)[1]) > 0.05);
    for (const ear of [a, b]) {
      expect(turned(ear).length).toBeGreaterThan(3);
      const [first, last] = [turned(ear)[0], turned(ear).at(-1)] as [number, number];
      expect(last - first).toBeLessThan(0.7);
    }
    expect(turned(a).filter((t) => turned(b).includes(t))).toEqual([]);
  });

  it("FR-012: a rim around every part of the fox that holds on a white and on a dark page", () => {
    for (const morph of MORPHS) {
      const [p, nap] = [pose("mousing", morph), pose("sleep", morph)];
      const rim = p.all(".rs-fx-edge path");
      expect(rim).toHaveLength(p.all(".rs-fx-fox path").length / 2);
      const outline = nap.all(".rs-fx-nap .rs-fx-ol,.rs-fx-nap > .rs-fx-tp");
      expect(outline, "body, face, two ears, brush and its tip").toHaveLength(6);
      const holds = (q: Pose, part: Element) => {
        expect(Number(q.inherited(part, "stroke-width", 0))).toBeGreaterThan(1.1);
        const color = q.inherited(part, "stroke", 0) as string;
        for (const page of ["#ffffff", "#0d1117"])
          expect(contrast(color, page), morph).toBeGreaterThan(2.5);
      };
      for (const part of rim) holds(p, part);
      for (const part of outline) holds(nap, part);
    }
  });

  it("FR-013: in mono the snow is a line of ink, cheeks and tip are paper, and paper parts the brush from the body", () => {
    for (const behavior of ["mousing", "sleep"] as const) {
      const p = pose(behavior, "red", true);
      expect(p.value(".rs-fx-sn", "fill", 0)).toBe("none");
      expect(colorOf(p, ".rs-fx-cr:not(.rs-fx-fl)", "stroke")).toBe(MONO.color);
    }
    const p = pose("mousing", "red", true);
    for (const part of [CHEEK, TIP]) expect(colorOf(p, part)).toBe(MONO.secondaryColor);
    for (const part of p.all(".rs-fx-edge path")) {
      expect(p.value(part, "stroke", 0)).toBe(MONO.color);
      expect(Number(p.value(part, "stroke-width", 0))).toBeGreaterThan(1.2);
    }
    const nap = pose("sleep", "red", true);
    expect(colorOf(nap, ".rs-fx-nap > .rs-fx-tp")).toBe(MONO.secondaryColor);
    expect(colorOf(nap, ".rs-fx-nap > .rs-fx-tp", "stroke")).toBe(MONO.color);
    expect(colorOf(nap, ".rs-fx-nap > .rs-fx-br", "stroke")).toBe(MONO.secondaryColor);
    expect(Number(nap.value(".rs-fx-nap > .rs-fx-br", "stroke-width", 0))).toBeGreaterThan(1);
  });

  it("FR-014: cross has a dark back, shoulders and face over tawny flanks", () => {
    const [p, nap] = [pose("mousing", "cross"), pose("sleep", "cross")];
    const coat = colorOf(p, RUMP);
    expectWarm(coat, [40, 40]);
    for (const dark of [...BACK, ...SHOULDER, SKULL])
      expect(contrast(colorOf(p, dark), coat), dark).toBeGreaterThan(3);
    for (const dark of [".rs-fx-br1 > .rs-fx-sd", ".rs-fx-hd > .rs-fx-fc"])
      expect(contrast(colorOf(nap, dark), coat), dark).toBeGreaterThan(3);
    // The two bands meet: the one across the shoulders begins at the back, under the end of the other
    const [along, across] = [BACK[1], SHOULDER[0]].map((part) => p.box(one(p, part as string), 0));
    expect(across?.left).toBeLessThan((along?.right as number) - 4);
    expect(across?.top).toBeLessThan((along?.top as number) + 2);
    expect(across?.bottom).toBeGreaterThan((along?.bottom as number) + 4);
    for (const brush of [".rs-fx-t > .rs-fx-br", ".rs-fx-u > .rs-fx-br", ".rs-fx-w > .rs-fx-br"])
      expect(spread(channels(colorOf(p, brush))), "grayish").toBeLessThan(
        spread(channels(coat)) / 2,
      );
  });

  it("FR-014: silver is near black with a paler back; both keep the dark legs and the white tip", () => {
    const p = pose("mousing", "silver");
    const coat = channelSum(colorOf(p, RUMP));
    for (const part of [RUMP, SKULL, ...SHOULDER, ".rs-fx-t > .rs-fx-br"])
      expect(channelSum(colorOf(p, part)), part).toBeLessThan(240);
    const backs = BACK.map((part) => colorOf(p, part));
    backs.push(colorOf(pose("sleep", "silver"), ".rs-fx-br1 > .rs-fx-sd"));
    for (const pale of backs) expect(channelSum(pale)).toBeGreaterThan(coat + 90);
    for (const q of [p, pose("mousing", "cross")]) {
      expect(Math.min(...channels(colorOf(q, TIP)))).toBeGreaterThan(225);
      for (const foot of [FOREPAW, HINDPAW])
        expect(channelSum(colorOf(q, foot, "fill", 2.6))).toBeLessThan(180);
    }
    const plain = pose("mousing");
    for (const part of [...BACK, ...SHOULDER])
      expect(colorOf(plain, part)).toBe(colorOf(plain, RUMP));
  });
});
