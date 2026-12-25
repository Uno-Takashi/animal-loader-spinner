import { describe, expect, it } from "vitest";
import { SHIBA_INU_INFO, ShibaInuSpinner } from "../../src/mammals/shiba-inu";
import { describeSpinnerContract } from "../contract";
import { expectStrictlyDecreasing, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  distance,
  expectPlanted,
  expectSeamless,
  moments,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/038-shiba-inu/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(ShibaInuSpinner);
const MORPHS = ["red", "black-tan", "sesame", "white"] as const;
const SECONDS = { "play-bow": 3, "shake-off": 3.6, "sniff-trail": 2.6 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];

const GROUND = 92;
/** Points in the coordinates they are drawn in. */
const HIP: Point = [26, 60];
const NOSE: Point = [91, 38];

/** Without the rim and the hem that are drawn under the artwork. */
const drawn = (pose: Pose, selector: string) =>
  pose.all(selector).filter((part) => !part.closest(".rs-si-edge,.rs-si-hem"));

/** A leg: its paw, its middle joint, and the end that stays under the trunk. */
function leg(pose: Pose, part: Element) {
  const fore = part.matches(".rs-si-fo");
  const only = (selector: string) => {
    const [found, ...more] = part.querySelectorAll(selector);
    if (!found || more.length > 0) throw new Error(`a leg with ${more.length + 1} ${selector}`);
    return found;
  };
  const [lower, upper] = [
    only(fore ? ".rs-si-fl" : ".rs-si-hl"),
    only(fore ? ".rs-si-fu" : ".rs-si-hu"),
  ];
  return {
    part,
    fore,
    name: `${part.closest(".rs-si-far") ? "far" : "near"} ${fore ? "fore" : "hind"}`,
    ankle: (time: Time) => pose.point(part, [0, 0], time),
    /** The elbow or the knee. */
    middle: (time: Time) => pose.point(lower, [0, fore ? -12 : -17.6], time),
    joint: (time: Time) => pose.point(upper, [0, fore ? -10.6 : -11.6], time),
  };
}

function dog(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const one = (selector: string) => {
    const [part, ...more] = drawn(pose, selector);
    if (more.length > 0) throw new Error(`${more.length + 1} parts are ${selector}`);
    return part as Element;
  };
  const [trunk, head, tail] = [".rs-si-trunk", ".rs-si-head", ".rs-si-tail"].map(one) as [
    Element,
    Element,
    Element,
  ];
  return {
    pose,
    /** A hundred times of one cycle. */
    all: moments(SECONDS[behavior], SECONDS[behavior] / 100),
    one,
    legs: drawn(pose, ".rs-si-fo,.rs-si-ho").map((part) => leg(pose, part)),
    trunk,
    head,
    tail,
    /** How far a part is turned, or moved down, in the group around it. */
    turn: (part: Element, time: Time) => turnOf(pose.own(part, time)),
    down: (part: Element, time: Time) => pose.own(part, time)[5],
  };
}

/** Fails if a part moves at any time. */
function expectStill({ pose, all }: ReturnType<typeof dog>, parts: Element[]) {
  for (const part of parts)
    for (const time of all) expect(pose.matrix(part, time)).toEqual(pose.matrix(part, "rest"));
}

describe("Shiba Inu", () => {
  describeSpinnerContract(ShibaInuSpinner, SHIBA_INU_INFO, {
    spec: "038-shiba-inu",
    scientificName: "Canis familiaris",
    behaviors: SECONDS,
    morphs: [...MORPHS],
    primary: "body",
    secondary: "light",
  });

  it("SC-002: nothing jumps at the seam of the cycle", () => {
    for (const behavior of BEHAVIORS) expectSeamless(dog(behavior).pose);
  });

  it("FR-003: each paw has four toes and stands on the ground, without motion in every behavior", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, legs } = dog(behavior);
      expect(legs.map(({ name }) => name).sort()).toEqual([
        "far fore",
        "far hind",
        "near fore",
        "near hind",
      ]);
      for (const { part } of legs) {
        const [sole, toes] = [...part.children].slice(-2) as [Element, Element];
        expect(toes.getAttribute("d")?.match(/M/g)).toHaveLength(3); // three lines, for four toes
        const { bottom } = pose.box(sole, "rest");
        expect(bottom).toBeGreaterThanOrEqual(GROUND - 1);
        expect(bottom).toBeLessThanOrEqual(GROUND);
      }
    }
  });

  it("FR-001, FR-008: every part of the body is there, and nothing else: no tongue, no teeth", () => {
    const { pose } = dog("play-bow");
    const count: Record<string, number> = {};
    for (const shape of drawn(pose, "path,ellipse,circle,line,polygon,polyline,rect,use")) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-si-f": 3, // neck, skull, near ear
      "rs-si-f rs-si-coat": 1,
      "rs-si-f rs-si-ear rs-si-e2": 1, // the far ear
      "rs-si-f rs-si-lg": 8, // the four paws and lower legs
      "rs-si-f rs-si-fu": 2,
      "rs-si-f rs-si-th": 2,
      "rs-si-tl": 1,
      "rs-si-lt": 2, // underside of the trunk, inside of the curl
      "rs-si-lt rs-si-ck": 2, // chest, cheek
      "rs-si-tn": 1, // the spot above the eye
      "rs-si-er": 1, // the inside of the near ear
      "rs-si-ey": 1,
      "rs-si-no": 1,
      "rs-si-ln rs-si-mo": 1,
      "rs-si-ln": 6, // the toes, the contour of the thighs
      "rs-si-tip": 5, // tail, neck, head, thighs
      "rs-si-tip rs-si-coat": 1,
      "rs-si-gr": 1,
      "rs-si-gr rs-si-g2": 1,
      "rs-si-dr": 8,
    });
  });

  it("FR-009: the rim and the hem of the near legs are drawn from the same parts and move with them", () => {
    for (const behavior of BEHAVIORS) {
      const moving = dog(behavior);
      const copies = moving.pose.all(".rs-si-edge,.rs-si-hem");
      expect(copies).toHaveLength(3);
      for (const copy of copies) {
        const own = [...(copy.parentElement as Element).children].slice(-copy.children.length);
        const inner = (elements: Element[]) =>
          elements.flatMap((e) => [e, ...e.querySelectorAll("*")]);
        const [under, over] = [inner([...copy.children]), inner(own)];
        expect(under.map((e) => e.outerHTML)).toEqual(over.map((e) => e.outerHTML));
        for (const time of moving.all.filter((_, i) => i % 9 === 0))
          for (const [i, part] of under.entries()) {
            // The hem of the thigh is smaller, so that it stays inside the trunk
            if (copy.matches(".rs-si-hem") && part.closest(".rs-si-th")) continue;
            expect(moving.pose.matrix(part, time)).toEqual(
              moving.pose.matrix(over[i] as Element, time),
            );
          }
      }
    }
  });

  it("FR-001: without motion the legs reach the shoulder and the hip", () => {
    const { legs } = dog("shake-off");
    const bow = dog("play-bow");
    const near = legs.find(({ name }) => name === "near hind");
    for (const [i, { fore, name, joint, ankle }] of legs.entries()) {
      // The far hind leg hangs as far from the near one as its paw stands from it
      const [x, y] = ankle("rest");
      const [nx, ny] = near?.ankle("rest") ?? [];
      const place: Point = fore
        ? (bow.legs[i]?.joint(0) as Point)
        : [HIP[0] + x - (nx ?? Number.NaN), HIP[1] + y - (ny ?? Number.NaN)];
      expect(distance(joint("rest"), place), name).toBeLessThan(0.5);
    }
  });

  it("FR-002, FR-008: the ears stand up and the tail stays curled over the back, in every behavior", () => {
    const { pose, one, tail } = dog("play-bow");
    const skull = pose.box(
      drawn(pose, ".rs-si-head > .rs-si-f:not(.rs-si-ear)")[0] as Element,
      "rest",
    );
    const ears = drawn(pose, ".rs-si-ear");
    expect(ears).toHaveLength(2);
    for (const ear of ears) expect(pose.box(ear, "rest").top).toBeLessThan(skull.top - 5);
    const [curl] = strokesOf(one(".rs-si-tl")) as [Point[]];
    const [root, tip] = [curl[0], curl.at(-1)] as [Point, Point];
    const [xs, ys] = [curl.map(([x]) => x), curl.map(([, y]) => y)];
    // Up from the root, forward, and back in: the tip lies inside the curl
    expect(Math.max(...xs)).toBeGreaterThan(root[0] + 12);
    expect(tip[0]).toBeLessThan(Math.max(...xs) - 5);
    expect(tip[0]).toBeGreaterThan(Math.min(...xs) + 5);
    expect(tip[1]).toBeGreaterThan(Math.min(...ys) + 5);
    expect(tip[1]).toBeLessThan(root[1] - 5);
    expect(tail.contains(one(".rs-si-tl"))).toBe(true);
    for (const behavior of BEHAVIORS) {
      const moving = dog(behavior);
      for (const time of moving.all) {
        expect(Math.abs(moving.turn(moving.tail, time))).toBeLessThan(16);
        for (const ear of drawn(moving.pose, ".rs-si-ear"))
          expect(Math.abs(moving.turn(ear, time))).toBeLessThan(30);
      }
    }
  });

  it("FR-004, SC-001: in the bow the front goes down once while the hindquarters stay, and it is held", () => {
    const bow = dog("play-bow");
    const { pose, all, trunk, head } = bow;
    expect(turnOf(pose.matrix(trunk, 0))).toBe(0);
    const low = runs(all, (time) => turnOf(pose.matrix(trunk, time)) >= 28).filter(({ is }) => is);
    expect(low).toHaveLength(1);
    expect((low[0]?.to ?? 0) - (low[0]?.from ?? 0)).toBeGreaterThan(1);
    // It turns about the hips, high above the paws, and the hind legs do not move at all
    for (const time of all) expect(distance(pose.point(trunk, HIP, time), HIP)).toBeLessThan(1e-6);
    expect(HIP[1]).toBeLessThan(GROUND - 25);
    expectStill(bow, drawn(pose, ".rs-si-ho,.rs-si-ho *"));
    // The head stays up: the neck gives back most of the slope
    for (const time of all)
      expect(Math.abs(turnOf(pose.matrix(head, time))), `at ${time}`).toBeLessThan(15);
  });

  it("FR-004: the elbows come down to the ground, and the upper arm stays in the shoulder", () => {
    const { pose, all, legs, trunk } = dog("play-bow");
    for (const { name, middle, joint } of legs.filter(({ fore }) => fore)) {
      /** The underside of the elbow, half the width of the leg below the joint. */
      const elbow = (time: number) => middle(time)[1] + 3.2;
      expect(elbow(0)).toBeLessThan(GROUND - 12);
      for (const time of all.filter((t) => t >= 0.93 && t <= 1.86)) {
        expect(elbow(time), `${name} at ${time}`).toBeGreaterThan(GROUND - 2);
        expect(elbow(time), `${name} at ${time}`).toBeLessThan(GROUND + 0.5);
      }
      // The shoulder goes with the trunk, which is level at 0. The end of the arm is 5 wide and has no edge
      const shoulder = joint(0);
      for (const time of all)
        expect(
          distance(joint(time), pose.point(trunk, shoulder, time)),
          `${name} at ${time}`,
        ).toBeLessThan(4);
    }
  });

  it("FR-005: the forepaws hop ahead and back, and never slide along the ground", () => {
    const { pose, all, legs, trunk } = dog("play-bow");
    for (const { ankle } of legs.filter(({ fore }) => fore)) {
      const [x, y] = ankle(0);
      let hops = 0;
      for (const [i, time] of all.slice(1).entries()) {
        const [before, now] = [ankle(all[i] ?? 0), ankle(time)];
        expect(now[1]).toBeLessThan(y + 0.01);
        if (Math.abs(now[0] - before[0]) < 0.01) continue;
        hops++;
        expect(Math.min(now[1], before[1]), `at ${time}`).toBeLessThan(y - 0.3);
      }
      expect(hops).toBeGreaterThan(5);
      // The trunk is still going down when they land, and they are off again only after it has come up
      const farthest = Math.max(...all.map((time) => ankle(time)[0]));
      expect(farthest).toBeGreaterThan(x + 5);
      const ahead = all.filter((time) => ankle(time)[0] > farthest - 0.01);
      expect(turnOf(pose.matrix(trunk, ahead[0] ?? Number.NaN))).toBeLessThan(28);
      expect(turnOf(pose.matrix(trunk, ahead.at(-1) ?? Number.NaN))).toBeLessThan(5);
    }
  });

  /** When a part of the shaking dog is away from its place, and to which sides. */
  const swings = (value: (time: number) => number) => {
    const away = moments(3.6, 0.02).filter((time) => Math.abs(value(time)) > 0.01);
    return {
      from: away[0] ?? Number.NaN,
      to: away.at(-1) ?? Number.NaN,
      sides: runs(away, (time) => Math.sign(value(time))),
    };
  };

  it("FR-006: the shake starts at the head, runs to the tail, and ends in the same order", () => {
    const shaking = dog("shake-off");
    const { pose, all, one, legs, turn, down, head, tail, trunk } = shaking;
    const order = [
      swings((time) => turn(head, time)),
      ...drawn(pose, ".rs-si-ear")
        .map((ear) => swings((time) => turn(ear, time)))
        .slice(0, 1),
      ...drawn(pose, ".rs-si-coat")
        .map((coat) => swings((time) => down(coat, time)))
        .slice(0, 1),
      swings((time) => turn(tail, time)),
    ];
    for (const [i, { from, to, sides }] of order.entries()) {
      // From side to side, slowly enough not to flicker
      expect(sides.length).toBeGreaterThanOrEqual(6);
      for (const [j, side] of sides.slice(1).entries())
        expect(side.from - (sides[j]?.from ?? 0)).toBeGreaterThan(0.19);
      expect(from).toBeGreaterThan(order[i - 1]?.from ?? 0);
      expect(to).toBeGreaterThan(order[i - 1]?.to ?? 0);
      expect(to).toBeLessThan(3.3); // a rest follows
    }
    // Both ears together, and the ticking with the coat
    for (const selector of [".rs-si-ear", ".rs-si-coat"]) {
      const [a, b] = drawn(pose, selector).map((part) => pose.motion(part));
      expect(b).toEqual(a);
    }
    // The face shifts with the head, and the eye stays narrow until the head is still again
    const face = swings((time) => down(one(".rs-si-face"), time));
    expect([face.from, face.to]).toEqual([order[0]?.from, order[0]?.to]);
    const eye = one(".rs-si-ey");
    const narrow = all.filter((time) => pose.own(eye, time)[3] < 0.5);
    expect(narrow[0]).toBeLessThan(face.from + 0.3);
    expect(narrow.at(-1)).toBeGreaterThan(face.to - 0.3);
    expectStill(shaking, [
      trunk,
      ...legs.flatMap(({ part }) => [part, ...part.querySelectorAll("*")]),
    ]);
  });

  it("FR-006: the drops leave in arcs, fade inside the frame, and are there only in the shake", () => {
    const { pose, all } = dog("shake-off");
    const drops = drawn(pose, ".rs-si-dr");
    expect(drops.length).toBeGreaterThanOrEqual(6);
    for (const drop of drops) {
      const start = pose.box(drop, "rest");
      expect(pose.opacity(drop, "rest")).toBe(0);
      const seen = all.filter((time) => pose.opacity(drop, time) > 0);
      const way = seen.map((time) => pose.box(drop, time));
      for (const { left, right, top, bottom } of way) {
        expect(Math.min(left, top)).toBeGreaterThan(0);
        expect(Math.max(right, bottom)).toBeLessThan(100);
      }
      // Up and down again, and away: it comes back to its place only while it cannot be seen
      const highest = Math.min(...way.map(({ y }) => y));
      expect(highest).toBeLessThan(start.y - 8);
      expect(way.at(-1)?.y).toBeGreaterThan(highest + 3);
      const away = way.map(({ x }) => Math.abs(x - start.x));
      expect(away).toEqual([...away].sort((a, b) => a - b));
      expect(pose.opacity(drop, seen.at(-1) ?? 0)).toBeLessThan(0.5);
    }
    for (const behavior of ["play-bow", "sniff-trail"] as const) {
      const other = dog(behavior);
      for (const drop of drawn(other.pose, ".rs-si-dr"))
        for (const time of other.all) expect(other.pose.opacity(drop, time)).toBe(0);
    }
  });

  it("FR-006: the drops leave the head first, then the neck, the chest, the back and the rump", () => {
    const { pose, turn, head, tail } = dog("shake-off");
    const bursts = new Map<number, number[]>();
    for (const drop of drawn(pose, ".rs-si-dr")) {
      const seen = moments(3.6).find((time) => pose.opacity(drop, time) > 0) ?? Number.NaN;
      bursts.set(seen, [...(bursts.get(seen) ?? []), pose.box(drop, "rest").x]);
    }
    // Later is further back
    const order = [...bursts].sort(([a], [b]) => a - b);
    expect(order).toHaveLength(5);
    expectStrictlyDecreasing(order.map(([, xs]) => xs.reduce((sum, x) => sum + x, 0) / xs.length));
    // The first leave when the head has begun to shake, the last before the tail has ended
    expect(order[0]?.[0]).toBeGreaterThan(swings((time) => turn(head, time)).from);
    expect(order.at(-1)?.[0]).toBeLessThan(swings((time) => turn(tail, time)).to);
  });

  /** The seconds of one stride; every leg makes two of them in a cycle. */
  const STRIDE = 1.3;
  /** The stance of each leg: when its paw lands, and for how long it is down. */
  const stances = ({ legs }: ReturnType<typeof dog>) => {
    const step = STRIDE / 104;
    return legs.map((walking) => {
      const ground = walking.ankle("rest")[1];
      const down = (time: number) => Math.abs(walking.ankle(time)[1] - ground) < 0.01;
      const times = moments(STRIDE, step);
      const landings = times.filter((time) => down(time) && !down(time - step));
      expect(landings, walking.name).toHaveLength(1);
      return {
        ...walking,
        ground,
        lands: landings[0] ?? Number.NaN,
        lasts: times.filter(down).length * step,
      };
    });
  };

  it("FR-007: in the walk a paw on the ground moves exactly with the footprints", () => {
    const walk = dog("sniff-trail");
    const { pose } = walk;
    const rows = drawn(pose, ".rs-si-gr");
    expect(rows).toHaveLength(2);
    const offset = (row: Element, time: number) =>
      Number(pose.value(row, "stroke-dashoffset", time));
    const repeat = (pose.value(rows[0] as Element, "stroke-dasharray", 0) ?? "")
      .split(" ")
      .reduce((sum, dash) => sum + Number(dash), 0);
    for (const row of rows) {
      // Drawn from left to right: a growing offset moves the dashes to the left
      const [line] = pose.strokes(row, 0) as [Point[]];
      expect(line[0]?.[0]).toBeLessThan(line.at(-1)?.[0] ?? 0);
      for (const { name, ankle, ground, lands, lasts } of stances(walk)) {
        expect(lasts / STRIDE, name).toBeGreaterThan(0.6);
        expect(ankle(lands + lasts - 0.02)[0]).toBeLessThan(ankle(lands)[0] - 10); // the dog goes to the right
        expectPlanted(ankle, (time) => -offset(row, time), {
          from: lands,
          to: lands + lasts - 0.02,
          slack: 0.1,
          repeat,
        });
        expect(ankle(lands + (lasts + STRIDE) / 2)[1], `${name} lifted`).toBeLessThan(ground - 3);
      }
    }
    // The two rows of prints alternate
    const [first, second] = rows.map((row) => offset(row, 0)) as [number, number];
    expect(Math.abs(second - first)).toBeCloseTo(repeat / 2, 5);
  });

  it("FR-007: the paws land a quarter of a stride apart: hind, then fore, on one side, then the other", () => {
    const order = stances(dog("sniff-trail")).sort((a, b) => a.lands - b.lands);
    expect(order.map(({ name }) => name)).toEqual([
      "near hind",
      "near fore",
      "far hind",
      "far fore",
    ]);
    for (const [i, { lands }] of order.entries()) expect(lands).toBeCloseTo((i * STRIDE) / 4, 5);
  });

  it("FR-007: the legs stay in the shoulder and the hip while they walk", () => {
    const { pose, all, legs, trunk } = dog("sniff-trail");
    // Where the legs hang from the level trunk of the standing dog
    const standing = dog("play-bow").legs.map(({ joint }) => joint("rest"));
    for (const [i, { name, fore, ankle, middle, joint }] of legs.entries()) {
      const hangs = all.map(joint);
      const mean = [0, 1].map(
        (axis) => hangs.reduce((sum, at) => sum + (at[axis] ?? 0), 0) / hangs.length,
      ) as Point;
      for (const at of hangs) expect(distance(at, mean), name).toBeLessThan(2.5);
      expect(distance(mean, pose.point(trunk, standing[i] as Point, 0)), name).toBeLessThan(3);
      // The elbow bends backward, the knee forward
      for (const time of all) {
        const straight = (ankle(time)[0] + joint(time)[0]) / 2;
        const bend = middle(time)[0] - straight;
        expect(fore ? -bend : bend, `${name} at ${time}`).toBeGreaterThan(-1);
      }
    }
  });

  it("FR-007: the nose is just above the ground, and bobs only a little", () => {
    const { pose, all, head } = dog("sniff-trail");
    const heights = [
      pose.point(head, NOSE, "rest"),
      ...all.map((time) => pose.point(head, NOSE, time)),
    ].map(([, y]) => y);
    expect(Math.min(...heights)).toBeGreaterThan(GROUND - 8);
    expect(Math.max(...heights)).toBeLessThan(GROUND - 1);
    const bob = Math.max(...heights) - Math.min(...heights);
    expect(bob).toBeGreaterThan(0.5);
    expect(bob).toBeLessThan(2.5);
  });

  it("FR-008: the mouth is one closed line, and there are footprints in the walk only", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, one } = dog(behavior);
      for (const row of drawn(pose, ".rs-si-gr"))
        expect(pose.opacity(row, 0), behavior).toBe(behavior === "sniff-trail" ? 1 : 0);
      expect(one(".rs-si-mo").getAttribute("d")).not.toMatch(/z/i);
    }
  });

  it("FR-009: mono keeps the outline in ink and cuts out the eye, the cheek and the chest", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "leg", "far", "edge", "tan", "nose", "tips", "water", "trail"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["light", "ear", "eye", "line", "hem"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
    // The pale parts at the outline have a rim of ink under them, wider than they are
    const pose = poseOf(frame);
    const rims = pose.all(".rs-si-edge .rs-si-lt").filter((rim) => !rim.closest(".rs-si-tail"));
    expect(rims).toHaveLength(3); // belly, chest, cheek
    for (const rim of rims) {
      expect(pose.opacity(rim, 0)).toBe(1);
      expect(pose.value(rim, "stroke", 0)).toBe(token("ink"));
      expect(Number(pose.value(rim, "stroke-width", 0))).toBeGreaterThan(2);
    }
  });

  it("FR-010: the coats", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of MORPHS) {
      // Pale below in every coat, and dark eyes
      expect(lightness(color(morph, "light"))).toBeGreaterThan(lightness(color(morph, "body")));
      expect(lightness(color(morph, "eye"))).toBeLessThan(150);
      // Black tips in the sesame only; tan legs in the black and tan only
      expect(color(morph, "tips") !== "transparent").toBe(morph === "sesame");
      expect(color(morph, "leg") !== "var(--rs-body)").toBe(morph === "black-tan");
      expect(color(morph, "edge") !== "transparent").toBe(["black-tan", "white"].includes(morph));
    }
    expect(color("black-tan", "tan")).toBe(color("black-tan", "leg"));
    const mono = setup({ morph: "sesame", variant: "mono" }).frame.style;
    expect(mono.getPropertyValue("--rs-tips")).toBe("var(--rs-paper)");
  });
});
