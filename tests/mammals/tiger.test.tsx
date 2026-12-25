import { describe, expect, it } from "vitest";
import { TIGER_INFO, type TigerMorph, TigerSpinner } from "../../src/mammals/tiger";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  boxOf,
  dashesOf,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isInside,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/067-tiger/spec.md that can be verified from the structure and from where the parts are at
// a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(TigerSpinner);
const stalk = poseOf(setup({ behavior: "stalk" }).frame);
const swim = poseOf(setup({ behavior: "swim" }).frame);
const TIMES = moments(4);

const LEGS = ["near b", "near f", "far b", "far f"].map((leg) => {
  const [side, end] = leg.split(" ") as [string, "b" | "f"];
  /** The front of the paw, or the joint at the lower end of a part of the leg: the point it turns on. */
  const at = (part: string) => {
    const element = stalk.all(`.rs-ti-${side} .rs-ti-${end}${part}`)[0] as Element;
    const pivot = stalk.value(element, "transform-origin", "rest")?.split(" ").map(parseFloat);
    return (t: number) => stalk.point(element, pivot as Point, t);
  };
  const toe = at("r");
  const stands = Math.max(...TIMES.map((t) => toe(t)[1]));
  return { side, end, toe, stands, at, swings: (t: number) => toe(t)[1] < stands - 0.3 };
});

const ground = dashesOf(stalk, ".rs-ti-gr");
const line = stalk.painted(".rs-ti-gr", "rest")?.top as number;
const trunk = stalk.all(".rs-ti-k path.rs-ti-f")[0] as Element;
const face = stalk.box(".rs-ti-hd path.rs-ti-f", "rest");
const boxes = (selector: string) =>
  stalk.all(selector).flatMap((e) => stalk.strokes(e, "rest").map((stroke) => boxOf(stroke)));
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);

describe("Tiger", () => {
  describeSpinnerContract(TigerSpinner, TIGER_INFO, {
    spec: "067-tiger",
    scientificName: "Panthera tigris",
    behaviors: { stalk: 4, swim: 3 },
    morphs: ["normal", "white", "golden"],
    primary: "body",
    secondary: "stripe",
    paper: ["iris", "line", "nose", "stripe"],
  });

  it("SC-001, FR-001: no seam, nothing outside the frame", () => {
    for (const pose of [stalk, swim]) {
      // The wave passes by whole crests, see FR-012
      expectSeamless(pose, ".rs-ti-w1");
      expectInFrame(pose, pose === stalk ? 4 : 3, { except: ".rs-ti-gr,.rs-ti-wa" });
    }
  });

  it("FR-001: it goes to the right, with the face turned halfway to the viewer", () => {
    expect(stalk.box(".rs-ti-t0", "rest").left).toBeLessThan(face.left - 40);
    const eyes = boxes(".rs-ti-ir");
    expect(eyes).toHaveLength(2);
    expect(boxOf(eyes.map(({ x, y }): Point => [x, y])).x).toBeGreaterThan(face.x + 1);
    // The ground passes to the left
    expect(ground.at(0.5)).toBeLessThan(ground.at(0));
  });

  it("FR-002: stripes from the back and the belly, level ones on the haunch, none on the shoulder", () => {
    const stripes = boxes(".rs-ti-k path.rs-ti-st");
    const { y } = stalk.box(trunk, "rest");
    expect(stripes.filter((s) => s.y < y).length).toBeGreaterThanOrEqual(4);
    expect(stripes.filter((s) => s.y > y).length).toBeGreaterThanOrEqual(3);
    for (const { width, height } of stripes) expect(height).toBeGreaterThan(width);
    for (const { width, height } of boxes(".rs-ti-near .rs-ti-bh > path.rs-ti-st"))
      expect(width).toBeGreaterThan(height);
    for (const shoulder of stalk.all(".rs-ti-bl,.rs-ti-fh"))
      expect(shoulder.querySelector(".rs-ti-st")).toBeNull();
  });

  it("FR-002: a ringed tail with a dark tip, and white belly, cheeks, muzzle and brows", () => {
    expect(boxes(".rs-ti-t0 .rs-ti-ri").length).toBeGreaterThanOrEqual(3);
    expect(lightness(stalk.value(".rs-ti-ti", "stroke", 0) as string)).toBeLessThan(200);
    const white = stalk.all(".rs-ti-k .rs-ti-li,.rs-ti-hd path.rs-ti-li,.rs-ti-hd ellipse");
    expect(white).toHaveLength(4);
    for (const element of white)
      expect(Math.min(...channels(stalk.value(element, "fill", 0) as string))).toBeGreaterThan(200);
  });

  it("FR-003: two ears, round pupils in the irises, stripes on forehead and cheeks", () => {
    const ears = boxes(".rs-ti-hd circle.rs-ti-f");
    expect(ears.map((ear) => ear.x < face.x)).toEqual([true, false]);
    for (const ear of ears) expect(ear.top).toBeLessThan(face.top);
    const [irises, pupils] = [boxes(".rs-ti-ir"), boxes(".rs-ti-ir + .rs-ti-dk")];
    expect(pupils).toHaveLength(2);
    irises.forEach((iris, i) => {
      const { width, height, x, y } = pupils[i] as typeof iris;
      expect(width / height).toBeCloseTo(1, 1);
      expect(distance([x, y], [iris.x, iris.y])).toBeLessThan(1);
    });
    const brow = irises[0]?.top as number;
    const stripes = boxes(".rs-ti-hd path.rs-ti-st");
    expect(stripes.filter(({ bottom }) => bottom < brow).length).toBeGreaterThanOrEqual(3);
    for (const side of [-1, 1]) {
      const cheek = stripes.filter(({ x, y }) => y > brow && (x - face.x) * side > 8);
      expect(cheek.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("FR-004: the belly is nearer to the ground than half the height of the back", () => {
    for (const t of TIMES) {
      const { top, bottom } = stalk.box(trunk, t);
      expect(line - bottom, `belly at ${t}`).toBeLessThan((line - top) / 2);
    }
  });

  it("FR-005: one paw at a time: near hind, near fore, far hind, far fore", () => {
    const order = runs(TIMES, (t) =>
      LEGS.flatMap(({ swings }, i) => (swings(t) ? [i] : [])).join(),
    );
    // The near hind paw lands at 0 s, so the cycle begins with the next
    expect(order.map(({ is }) => is).filter(Boolean)).toEqual(["1", "2", "3", "0"]);
  });

  it("FR-005: a paw stands on the ground and does not slide while it carries weight", () => {
    LEGS.forEach(({ side, toe, stands }, lands) => {
      expect(Math.abs(stands - line)).toBeLessThan(side === "near" ? 0.2 : 1.2);
      const { repeat } = ground;
      expectPlanted(toe, ground.at, { from: lands, to: lands + 2.98, slack: 0.1, repeat });
    });
  });

  it("FR-006: the ground passes slowly, and slowest whenever a paw is set down", () => {
    const speed = (t: number) => (ground.at(t) - ground.at(t + 0.02)) / 0.02;
    expect(speed(0.5)).toBeGreaterThan(3 * speed(0.01));
    expect(speed(0.5)).toBeLessThan(12);
    expect(speed(0.01)).toBeGreaterThan(0);
  });

  it("FR-004, FR-007: a blade is high over the leg that carries, low over the one that swings; the head is still", () => {
    for (const { side, swings } of LEGS.filter(({ end }) => end === "f")) {
      const blade = stalk.all(`.rs-ti-${side} .rs-ti-bl`)[0] as Element;
      const over = (t: number) => stalk.box(trunk, t).top - stalk.box(blade, t).top;
      const highest = TIMES.reduce((best, t) => (over(t) > over(best) ? t : best));
      expect(swings(highest)).toBe(false);
      expect(over(highest)).toBeGreaterThan(2);
      expect(stalk.box(blade, highest).top).toBeLessThan(face.top - 4);
      const swinging = TIMES.filter(swings);
      expect(over(swinging[Math.floor(swinging.length / 2)] as number)).toBeLessThan(0.5);
    }
    expect(stalk.motion(".rs-ti-hd")).toBeUndefined();
  });

  it("FR-008: the tail hangs behind, off the ground, and its tip twitches twice", () => {
    for (const t of TIMES) {
      const tip = stalk.painted(".rs-ti-t3 .rs-ti-ta:not(.rs-ti-ti)", t);
      expect(tip?.bottom, `tip at ${t}`).toBeLessThan(line);
      expect(tip?.top, `tip at ${t}`).toBeGreaterThan(stalk.box(trunk, t).y);
    }
    const twitches = runs(TIMES, (t) => turnOf(stalk.own(".rs-ti-t2", t)) > 15);
    expect(twitches.filter(({ is }) => is)).toHaveLength(2);
  });

  it("FR-009: elbows point back and knees forward, and the upper legs stay behind the trunk", () => {
    // Near and far side share one drawing and one set of keyframes
    for (const { end, at } of LEGS.slice(0, 2)) {
      const [low, joint] = [at("s"), at("h")];
      for (const t of TIMES) {
        const [a, b] = [low(t), joint(t)];
        const { x, y } = stalk.box(`.rs-ti-near .rs-ti-${end}h path.rs-ti-f`, t);
        const side = (x - a[0]) * (b[1] - a[1]) - (y - a[1]) * (b[0] - a[0]);
        expect(Math.sign(side), `${end} at ${t}`).toBe(end === "f" ? -1 : 1);
        expect(isInside([x, y], stalk.strokes(trunk, t)[0] as Point[]), `${end} at ${t}`).toBe(
          true,
        );
      }
    }
  });

  describe("swim", () => {
    const times = moments(1.5);
    const surface = swim.box(".rs-ti-w1", 0);
    const head = ".rs-ti-hd path.rs-ti-f";

    it("FR-010: head, shoulders and a low back stand on the water; legs and tail are not seen", () => {
      for (const hidden of swim.all(".rs-ti-land")) expect(swim.opacity(hidden, 0)).toBe(0);
      for (const t of times)
        for (const shape of swim.all(".rs-ti-s path.rs-ti-f"))
          // The wave is 2.2 thick and covers the lower edge
          expect(Math.abs(swim.box(shape, t).bottom - surface.y)).toBeLessThan(1);
      const [shoulder, back] = [".rs-ti-s3 ~ .rs-ti-s path.rs-ti-f", ".rs-ti-s3 .rs-ti-st"].map(
        (part) => surface.y - swim.box(part, "rest").top,
      ) as [number, number];
      expect(back).toBeGreaterThan(5);
      expect(back).toBeLessThan(0.6 * shoulder);
    });

    it("FR-010: the shoulders go up and forward in turn, and the head bobs with the chin at the water", () => {
      const shoulders = swim.all(".rs-ti-s:not(.rs-ti-s3) path.rs-ti-f");
      for (const axis of [0, 1] as const) {
        // How far the highest point is from the middle of its way
        const [far, near] = shoulders.map((shoulder) => {
          const way = times.map((t) => {
            const points = swim.strokes(shoulder, t).flat();
            return points.reduce((high, p) => (p[1] < high[1] ? p : high))[axis];
          });
          return way.map((at) => at - Math.min(...way) - spread(way) / 2);
        }) as [number[], number[]];
        expect(spread(near)).toBeGreaterThan(3);
        near.forEach((n, i) => expect(n * (far[i] as number)).toBeLessThan(0.5));
      }
      const chins = times.map((t) => swim.box(head, t).bottom);
      expect(spread(chins)).toBeGreaterThan(0.8);
      for (const chin of chins) expect(Math.abs(chin - surface.y)).toBeLessThan(1.5);
    });

    it("FR-010: ripples run from the chest to the rear", () => {
      for (const ripple of swim.all(".rs-ti-w3")) {
        const xs = times
          .filter((t) => swim.opacity(ripple, t) > 0.2)
          .map((t) => swim.box(ripple, t).x);
        expect(Math.max(...xs)).toBeGreaterThan(swim.box(head, 0).x);
        expect(spread(xs)).toBeGreaterThan(20);
        expect(swim.box(ripple, 0.2).x).toBeLessThan(swim.box(ripple, 0.1).x);
      }
    });

    it("FR-012: the water is made of lines, and the wave moves on by whole crests", () => {
      for (const wave of swim.all(".rs-ti-wa")) expect(swim.value(wave, "fill", 0)).toBe("none");
      const crests = swim.strokes(".rs-ti-w1", 0)[0]?.filter(([, y]) => y < surface.top + 0.001);
      const [a, b] = [crests?.[0]?.[0], crests?.[1]?.[0]] as [number, number];
      const moved = swim.own(".rs-ti-w1", 0)[4] - swim.own(".rs-ti-w1", 1.5 - 1e-9)[4];
      expect(moved).toBeCloseTo(b - a, 3);
    });
  });

  it("FR-011: orange, near-black stripes, yellow eyes; off-white, blue eyes; pale gold, red-brown stripes", () => {
    const paint = (morph: TigerMorph) => {
      const pose = poseOf(setup({ morph }).frame);
      const of = (selector: string, property = "fill") =>
        pose.value(pose.all(selector)[0] as Element, property, "rest") as string;
      const [body, stripe] = [of(".rs-ti-k path.rs-ti-f"), of(".rs-ti-k path.rs-ti-st")];
      expect(contrast(body, stripe)).toBeGreaterThan(2.5);
      expect(contrast(of(".rs-ti-ta", "stroke"), of(".rs-ti-ri", "stroke"))).toBeGreaterThan(2.5);
      return { body, stripe, iris: channels(of(".rs-ti-ir")) };
    };
    const [normal, white, golden] = [paint("normal"), paint("white"), paint("golden")];
    const [r, g, b] = channels(normal.body);
    expect(Math.min(r - g, g - b)).toBeGreaterThan(60);
    expect(lightness(normal.stripe)).toBeLessThan(150);
    expect(Math.min(normal.iris[0], normal.iris[1])).toBeGreaterThan(normal.iris[2] + 100);
    expect(Math.min(...channels(white.body))).toBeGreaterThan(205);
    expect(spread(channels(white.body))).toBeLessThan(30);
    expect(white.iris[2]).toBeGreaterThan(white.iris[0] + 50);
    expect(lightness(golden.body)).toBeGreaterThan(lightness(normal.body) + 80);
    const [red, green, blue] = channels(golden.stripe);
    expect(red).toBeGreaterThan(1.5 * green);
    expect(green).toBeGreaterThan(blue);
  });

  it("FR-012: no stripe or ring cuts trunk or tail in two, and the near shoulder has an edge", () => {
    for (const { height } of boxes(".rs-ti-k path.rs-ti-st"))
      expect(height).toBeLessThan(0.75 * stalk.box(trunk, "rest").height);
    const tail = parseFloat(stalk.value(".rs-ti-t0 > .rs-ti-ta", "stroke-width", 0) as string);
    for (const { width, height } of boxes(".rs-ti-ri"))
      expect(Math.hypot(width, height)).toBeLessThan(0.75 * tail);
    const edges = stalk.all(".rs-ti-bl .rs-ti-ln").map((edge) => stalk.opacity(edge, "rest"));
    // Of the near side only
    expect(edges.filter(Boolean)).toHaveLength(1);
  });
});
