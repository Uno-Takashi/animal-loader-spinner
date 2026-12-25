import { describe, expect, it } from "vitest";
import { RED_KANGAROO_INFO, RedKangarooSpinner } from "../../src/mammals/red-kangaroo";
import { describeSpinnerContract } from "../contract";
import { lightness, spinnerSetup } from "../helpers";
import { type Point, apply, expectPlanted, expectSeamless, poseOf } from "../pose";

// The requirements in specs/047-red-kangaroo/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RedKangarooSpinner);

/** Points of the artwork, in the coordinates they are drawn in. */
const BALL: Point = [56, 91];
const TOE: Point = [70, 91];
const HEEL: Point = [42.4, 91];
const ANKLE: Point = [42.5, 86.4];
const KNEE: Point = [54.5, 71.7];
const HIP: Point = [43, 62];
const PALM: Point = [66.7, 67.8];
const MUZZLE: Point = [82, 29];

/** The behaviors with the seconds of one hop, one stride and one lick of the forearm. */
const SECONDS = { hop: 1.1, "tail-walk": 2, "forearm-lick": 5 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];

/** Where points of the near side of the body are, by the share of one hop, one stride or one lick. */
function body(behavior: Behavior) {
  const seconds = SECONDS[behavior];
  const pose = poseOf(setup({ behavior }).frame);
  const at = (selector: string, point: Point) => {
    const near = pose.all(selector).filter((e) => !e.closest(".rs-rk-far"));
    if (near.length !== 1) throw new Error(`${near.length} near parts are ${selector}`);
    return (share: number) => pose.point(near[0] as Element, point, share * seconds);
  };
  const links = pose.all(".rs-rk-t0,.rs-rk-ta,.rs-rk-tb,.rs-rk-tc");
  return {
    pose,
    at,
    ball: at(".rs-rk-r", BALL),
    toe: at(".rs-rk-r", TOE),
    heel: at(".rs-rk-m", HEEL),
    ankle: at(".rs-rk-m", ANKLE),
    knee: at(".rs-rk-s", KNEE),
    thigh: at(".rs-rk-h", HIP),
    hip: at(".rs-rk-k", HIP),
    palm: at(".rs-rk-w", PALM),
    muzzle: at(".rs-rk-d", MUZZLE),
    /** The underside of the tail at the beginning of each of its eight pieces, then the tip. */
    tail: (share: number) => {
      const places = links.map((link) => pose.matrix(link, share * seconds));
      return [
        ...places.map((m) => ({ center: apply(m, [0, 0]), radius: 7 * Math.hypot(m[0], m[1]) })),
        { center: apply(places.at(-1) as (typeof places)[0], [8.5, 0]), radius: 0 },
      ];
    },
    /** How far the ground has moved to the right. A larger offset moves the dashes back along the line. */
    ground: (share: number) =>
      -Number.parseFloat(pose.value(".rs-rk-gr", "stroke-dashoffset", share * seconds) ?? "") *
      SCALE,
  };
}

const SHARES = Array.from({ length: 100 }, (_, i) => i / 100);
const between = (from: number, to: number) => SHARES.filter((t) => t >= from && t <= to);
/** The size of the figure in the frame. */
const SCALE = 0.89;
/** The ground under the feet, in the frame. */
const GROUND = 91 * SCALE + 9.5;
/** The length after which the pattern of the ground repeats. */
const REPEAT = 38 * SCALE;
const x = (p: Point) => p[0];
const y = (p: Point) => p[1];

describe("Red kangaroo", () => {
  describeSpinnerContract(RedKangarooSpinner, RED_KANGAROO_INFO, {
    spec: "047-red-kangaroo",
    scientificName: "Osphranter rufus",
    behaviors: { hop: 2.2, "tail-walk": 2, "forearm-lick": 5 },
    morphs: ["red", "blue-grey"],
    primary: "body",
    secondary: "belly",
  });

  it("FR-002, FR-010: two hind legs, two arms, two ears, one tail of eight pieces, and nothing unknown", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of frame.querySelectorAll("path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? shape.parentElement?.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-rk-gr": 1,
      // trunk, neck, head, two ears; two parts of two arms
      "rs-rk-f": 5 + 2 * 2,
      "rs-rk-lg": 2 * 3, // the ball of the foot, the foot and the shank
      "rs-rk-f rs-rk-th": 2,
      "rs-rk-ln": 2, // the edge of the thigh
      "rs-rk-ln rs-rk-ed": 2, // the line under the foot
      "rs-rk-dk": 3, // nose, toes
      "rs-rk-dk rs-rk-w": 2, // forepaws
      "rs-rk-be": 2,
      "rs-rk-t0": 1,
      "rs-rk-ta": 3,
      "rs-rk-tb": 2,
      "rs-rk-tc": 2,
      "rs-rk-ea": 1,
      "rs-rk-to": 1,
      "rs-rk-st": 1,
      "rs-rk-ln rs-rk-mo": 1,
      "rs-rk-ey": 1,
    });
  });

  it("FR-003: the tail is about three quarters of head and body, and tapers", () => {
    const { tail, at, muzzle } = body("forearm-lick");
    const points = tail(0);
    const length = points
      .slice(1)
      .reduce(
        (sum, { center }, i) =>
          sum +
          Math.hypot(
            x(center) - x((points[i] as (typeof points)[0]).center),
            y(center) - y((points[i] as (typeof points)[0]).center),
          ),
        0,
      );
    const shoulder = at(".rs-rk-k", [57, 38])(0);
    const nape = at(".rs-rk-n", [63, 26])(0);
    const rump = at(".rs-rk-k", [39, 69])(0);
    const spine = [rump, shoulder, nape, muzzle(0)];
    const headAndBody = spine
      .slice(1)
      .reduce(
        (sum, p, i) => sum + Math.hypot(x(p) - x(spine[i] as Point), y(p) - y(spine[i] as Point)),
        0,
      );
    expect(length / headAndBody).toBeGreaterThan(0.6);
    expect(length / headAndBody).toBeLessThan(0.8);
    for (const [i, { radius }] of points.slice(1, 8).entries())
      expect(radius).toBeLessThan((points[i] as (typeof points)[0]).radius);
  });

  it("FR-004: both hind legs, and in the gaits both arms, always move together", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = body(behavior);
      const pairs = ["r", "m", "s", "h", ...(behavior === "forearm-lick" ? [] : ["u", "e", "w"])];
      for (const part of pairs) {
        const [far, near] = pose.all(`.rs-rk-${part}`) as [Element, Element];
        expect(far.closest(".rs-rk-far")).toBeTruthy();
        expect(near.closest(".rs-rk-far")).toBeNull();
        expect(pose.motion(far)).toEqual(pose.motion(near));
      }
      if (behavior !== "forearm-lick")
        expect(pose.motion(pose.all(".rs-rk-r")[0] as Element)).toBeDefined();
    }
  });

  it("FR-005: in the hop the feet stand still on the passing ground, then leave it, the toes last", () => {
    const { ball, toe, heel, ground } = body("hop");
    expectPlanted(ball, ground, { from: 0, to: 0.2, slack: 0.7, repeat: REPEAT });
    expect(y(ball(0.1))).toBeCloseTo(GROUND, 0);
    // The toes push off after the heel and the ball have risen
    expect(y(heel(0.26))).toBeLessThan(GROUND - 5);
    expect(y(toe(0.28))).toBeGreaterThan(GROUND - 1);
    expect(y(ball(0.29))).toBeLessThan(GROUND - 1.5);
    // No part of the foot is under the ground, and in the air none is on it
    for (const t of SHARES) {
      const lowest = Math.max(y(toe(t)), y(ball(t)), y(heel(t)));
      expect(lowest, `foot at ${t}`).toBeLessThan(GROUND + 1.6);
      if (t > 0.45 && t < 0.9) expect(lowest, `foot at ${t}`).toBeLessThan(GROUND - 3);
    }
  });

  it("FR-005: the heel stays off the ground in the hop: only the forefoot lands", () => {
    const { heel } = body("hop");
    for (const t of SHARES) expect(y(heel(t)), `heel at ${t}`).toBeLessThan(GROUND - 3);
  });

  it("FR-005: the body is lowest in the middle of the contact and highest in the flight", () => {
    const { hip } = body("hop");
    const heights = SHARES.map((t) => y(hip(t)));
    expect(SHARES[heights.indexOf(Math.max(...heights))]).toBeCloseTo(0.15, 1);
    expect(SHARES[heights.indexOf(Math.min(...heights))]).toBeCloseTo(0.65, 1);
    const travel = Math.max(...heights) - Math.min(...heights);
    expect(travel).toBeGreaterThan(12);
    expect(travel).toBeLessThan(20);
  });

  it("FR-005: the legs trail behind first and then swing forward under the body", () => {
    const { ball, hip } = body("hop");
    const ahead = (t: number) => x(ball(t)) - x(hip(t));
    expect(ahead(0.4)).toBeLessThan(-12);
    expect(ahead(0.48)).toBeLessThan(-22);
    expect(ahead(0.9)).toBeGreaterThan(8);
    const swing = between(0.5, 0.9).map(ahead);
    for (const [i, value] of swing.slice(1).entries())
      expect(value).toBeGreaterThan((swing[i] ?? 0) - 0.05);
  });

  it("FR-005: while the legs trail, shank and foot stay two parts with a bend at the ankle", () => {
    const { knee, ankle, ball, hip } = body("hop");
    const direction = (p: Point, q: Point) =>
      (Math.atan2(y(q) - y(p), x(q) - x(p)) * 180) / Math.PI;
    for (const t of between(0.44, 0.58)) {
      const bend = direction(knee(t), ankle(t)) - direction(ankle(t), ball(t));
      const turned = ((bend % 360) + 360) % 360;
      expect(turned, `ankle at ${t}`).toBeGreaterThan(20);
      expect(turned, `ankle at ${t}`).toBeLessThan(75);
      // Stretched out behind, not hanging under the hip
      expect(x(ankle(t)), `ankle at ${t}`).toBeLessThan(x(hip(t)) - 12);
    }
    // The foot turns over in more than a blink: at no moment faster than 12 degrees in a hundredth of the hop
    for (const t of between(0.26, 0.6)) {
      const [a, b] = [direction(ankle(t), ball(t)), direction(ankle(t + 0.01), ball(t + 0.01))];
      expect(Math.abs(a - b), `foot at ${t}`).toBeLessThan(12);
    }
  });

  it("FR-006: the tail is held out behind: low on landing, high in the flight, never on the ground", () => {
    const { tail } = body("hop");
    const tip = (t: number) => tail(t).at(-1)?.center as Point;
    const root = (t: number) => tail(t)[0]?.center as Point;
    for (const t of SHARES) {
      expect(x(root(t)) - x(tip(t)), `reach at ${t}`).toBeGreaterThan(30);
      for (const { center, radius } of tail(t))
        expect(y(center) + radius * SCALE).toBeLessThan(GROUND - 3);
    }
    expect(y(tip(0.12))).toBeGreaterThan(y(root(0.12)) + 8);
    expect(y(tip(0.6))).toBeLessThan(y(root(0.6)) + 1);
  });

  it("FR-006: the trunk leans forward, 20 to 35 degrees from the level", () => {
    const { at } = body("hop");
    const [back, front] = [at(".rs-rk-k", HIP), at(".rs-rk-k", [57.8, 38.3])];
    for (const t of SHARES) {
      const [a, b] = [back(t), front(t)];
      const lean = (Math.atan2(y(a) - y(b), x(b) - x(a)) * 180) / Math.PI;
      expect(lean, `lean at ${t}`).toBeGreaterThan(18);
      expect(lean, `lean at ${t}`).toBeLessThan(35);
    }
  });

  it("FR-004: no joint comes apart, and knee and ankle bend the right way", () => {
    for (const behavior of BEHAVIORS) {
      const { at, thigh, hip, knee, ankle, ball } = body(behavior);
      // A part turns around the point where it meets the part before it
      for (const [part, before, point] of [
        ["s", "m", ANKLE],
        ["h", "s", KNEE],
        ["e", "u", [57.5, 52]],
        ["w", "e", [65, 60]],
        ["n", "k", [57, 38]],
        ["d", "n", [63, 26]],
      ] as [string, string, Point][]) {
        const [a, b] = [at(`.rs-rk-${part}`, point), at(`.rs-rk-${before}`, point)];
        for (const t of SHARES)
          expect(Math.hypot(x(a(t)) - x(b(t)), y(a(t)) - y(b(t))), `${part} at ${t}`).toBeLessThan(
            0.3,
          );
      }
      for (const t of SHARES) {
        const [h, k, a, b] = [hip(t), knee(t), ankle(t), ball(t)];
        const gap = Math.hypot(x(thigh(t)) - x(h), y(thigh(t)) - y(h));
        expect(gap, `${behavior}: hip at ${t}`).toBeLessThan(3);
        // The knee lies in front of the line from the ankle to the hip, the ankle behind the one from
        // the ball of the foot to the knee
        const side = (p: Point, q: Point, r: Point) =>
          (x(q) - x(p)) * (y(r) - y(p)) - (y(q) - y(p)) * (x(r) - x(p));
        expect(side(a, h, k), `${behavior}: knee at ${t}`).toBeGreaterThan(0);
        expect(side(b, k, a), `${behavior}: ankle at ${t}`).toBeLessThan(0);
      }
    }
  });

  it("FR-007: hands, tail and hind feet take the ground in that order and hold it", () => {
    const { ball, palm, tail, ground } = body("tail-walk");
    const joint = (t: number) => tail(t)[5]?.center as Point;
    expectPlanted(palm, ground, { from: 0.02, to: 0.6, slack: 1.6, repeat: REPEAT });
    expectPlanted(joint, ground, { from: 0.27, to: 0.7, slack: 1, repeat: REPEAT });
    expectPlanted(ball, ground, { from: 0.55, to: 1.18, slack: 0.7, repeat: REPEAT });
    // The underside of the tail is on the ground while it is planted, and off it before and after
    const under = (t: number) =>
      Math.max(...tail(t).map(({ center, radius }) => y(center) + radius));
    for (const t of between(0.28, 0.69)) expect(under(t)).toBeGreaterThan(GROUND - 1);
    expect(under(0.85)).toBeLessThan(GROUND - 3);
    // When the hands land the tail is not down; it comes after them
    expect(y(joint(0))).toBeLessThan(y(joint(0.3)) - 2);
    // The hands leave before the tail does, and swing forward while it is in the air
    expect(y(palm(0.69))).toBeLessThan(y(palm(0.6)) - 0.7);
    expect(y(palm(0.73))).toBeLessThan(y(palm(0.6)) - 3);
    expect(x(palm(0.98))).toBeGreaterThan(x(palm(0.62)) + 15);
  });

  it("FR-007: both hind legs swing forward while hands and tail carry the body", () => {
    const { ball, toe, heel, hip } = body("tail-walk");
    expect(x(ball(0.27)) - x(hip(0.27))).toBeLessThan(-3);
    expect(x(ball(0.55)) - x(hip(0.55))).toBeGreaterThan(14);
    for (const t of between(0.33, 0.48))
      expect(Math.max(y(ball(t)), y(heel(t))), `foot at ${t}`).toBeLessThan(GROUND - 1.5);
    for (const t of SHARES) expect(y(toe(t))).toBeLessThan(GROUND + 1.6);
    // The whole foot lies on the ground once it is set down
    for (const t of between(0.58, 0.82)) expect(y(heel(t))).toBeGreaterThan(GROUND - 1);
  });

  it("FR-007: the head is held low, with the muzzle under the back", () => {
    const { muzzle, hip } = body("tail-walk");
    for (const t of SHARES) expect(y(muzzle(t))).toBeGreaterThan(y(hip(t)));
  });

  it("FR-008: only the near forearm is lifted and licked, and the kangaroo stands on feet and tail", () => {
    const { pose, tail, heel, toe, at } = body("forearm-lick");
    for (const part of pose.all(
      ".rs-rk-r,.rs-rk-m,.rs-rk-s,.rs-rk-h,.rs-rk-b,.rs-rk-k,.rs-rk-t0,.rs-rk-ta,.rs-rk-tb,.rs-rk-tc,.rs-rk-far .rs-rk-u,.rs-rk-gr",
    ))
      expect(pose.motion(part), part.getAttribute("class") ?? "").toBeUndefined();
    expect(y(heel(0))).toBeCloseTo(GROUND, 0);
    expect(y(toe(0))).toBeCloseTo(GROUND, 0);
    const down = tail(0).filter(({ center, radius }) => y(center) + radius > GROUND - 1.2);
    expect(down.length).toBeGreaterThanOrEqual(3);
    // Level before the chest
    const [elbow, wrist] = [at(".rs-rk-e", [57.5, 52])(0.5), at(".rs-rk-e", [65, 60])(0.5)];
    const slope = (Math.atan2(y(wrist) - y(elbow), x(wrist) - x(elbow)) * 180) / Math.PI;
    expect(Math.abs(slope)).toBeLessThan(20);
  });

  it("FR-008: the muzzle goes along the forearm three times, close to it, and the tongue shows only then", () => {
    const { muzzle, at } = body("forearm-lick");
    const [elbow, wrist] = [at(".rs-rk-e", [57.5, 52]), at(".rs-rk-e", [65, 60])];
    const licks = between(0.31, 0.71);
    for (const t of licks) {
      const [e, w, m] = [elbow(t), wrist(t), muzzle(t)];
      expect(x(m), `muzzle at ${t}`).toBeGreaterThan(x(e) - 1);
      expect(x(m), `muzzle at ${t}`).toBeLessThan(x(w) + 2);
      const along = (x(m) - x(e)) / (x(w) - x(e));
      expect(Math.abs(y(m) - (y(e) + (y(w) - y(e)) * along)), `gap at ${t}`).toBeLessThan(6);
    }
    const moves = licks.slice(1).map((t, i) => Math.sign(x(muzzle(t)) - x(muzzle(licks[i] ?? 0))));
    const turns = moves.filter((move, i) => i > 0 && move !== moves[i - 1]);
    expect(turns).toHaveLength(5); // there and back, three times
    /** How far the tongue is out at a share of the cycle. */
    const tongue = (behavior: Behavior) => {
      const { pose } = body(behavior);
      return (t: number) => pose.matrix(".rs-rk-to", t * SECONDS[behavior], ".rs-rk-d")[3];
    };
    const shown = tongue("forearm-lick");
    for (const t of between(0.34, 0.69)) expect(shown(t)).toBe(1);
    for (const t of [...between(0, 0.27), ...between(0.75, 0.99)]) expect(shown(t)).toBe(0);
    for (const behavior of ["hop", "tail-walk"] as const) {
      const hidden = tongue(behavior);
      for (const t of SHARES) expect(hidden(t)).toBe(0);
    }
  });

  it("SC-002: nothing jumps on the way", () => {
    for (const behavior of BEHAVIORS) {
      const { ball, palm, muzzle, knee, tail } = body(behavior);
      const tip = (t: number) => tail(t).at(-1)?.center as Point;
      for (const [name, point] of Object.entries({ ball, palm, muzzle, knee, tip }))
        for (const t of SHARES) {
          const [a, b] = [point(t), point((t + 0.01) % 1)];
          const step = Math.hypot(x(a) - x(b), y(a) - y(b));
          expect(step, `${behavior}: ${name} at ${t}`).toBeLessThan(3.2);
        }
    }
  });

  it("SC-002: no motion jumps where it begins again, and the ground moves by whole patterns", () => {
    for (const behavior of BEHAVIORS) expectSeamless(body(behavior).pose);
  });

  it("SC-002: nose, ears, tail and feet stay inside the frame", () => {
    for (const behavior of BEHAVIORS) {
      const { muzzle, at, tail, toe, palm } = body(behavior);
      const ears = [at(".rs-rk-d", [65, 3.6]), at(".rs-rk-q", [54, 4.5])];
      for (const t of SHARES) {
        const { center, radius } = tail(t).at(-2) as { center: Point; radius: number };
        const tip = tail(t).at(-1)?.center as Point;
        expect(x(tip) - radius * 0.86, `${behavior}: tail at ${t}`).toBeGreaterThan(0);
        expect(y(center)).toBeLessThan(96);
        for (const point of [muzzle, toe, palm, ...ears]) {
          expect(x(point(t)) + 2, `${behavior} at ${t}`).toBeLessThan(100);
          expect(y(point(t)) - 1, `${behavior} at ${t}`).toBeGreaterThan(0);
          expect(y(point(t)), `${behavior} at ${t}`).toBeLessThan(97);
        }
      }
    }
  });

  it("FR-009: white stripe and black nose on the face, light underside, dark paws", () => {
    const { frame } = setup();
    const value = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    expect(lightness(value("stripe"))).toBeGreaterThan(lightness(value("belly")));
    expect(lightness(value("belly"))).toBeGreaterThan(lightness(value("body")));
    expect(lightness(value("dark"))).toBeLessThan(lightness(value("far")));
    // Whitish shank and foot under a thigh in the body color, the far ones darker
    expect(lightness(value("leg"))).toBeGreaterThan(lightness(value("body")) + 15);
    expect(lightness(value("leg"))).toBeLessThan(lightness(value("belly")));
    expect(lightness(value("shin"))).toBeLessThan(lightness(value("leg")));
    expect(lightness(value("shin"))).toBeGreaterThan(lightness(value("far")));
    // Behind the corner of the mouth, toward the ear
    const head = frame.querySelector(".rs-rk-d") as Element;
    for (const part of [".rs-rk-st", ".rs-rk-ey", ".rs-rk-dk"])
      expect(head.querySelectorAll(part)).toHaveLength(1);
  });

  it("FR-011: mono cuts out the stripe, the eye, the inside of the ear, the edge of the thigh and the line under the foot only", () => {
    const { frame } = setup({ variant: "mono" });
    const paper = [...frame.style]
      .filter((name) => name.startsWith("--rs-") && name !== "--rs-paper")
      .filter((name) => /paper|canvas$/i.test(frame.style.getPropertyValue(name)))
      .map((name) => name.slice("--rs-".length));
    expect(paper.sort()).toEqual(["ear", "edge", "eye", "line", "stripe"]);
    // The line under the foot is for mono alone
    expect(setup().frame.style.getPropertyValue("--rs-edge")).toBe("transparent");
  });

  it("FR-011: ink stays between the eye and the stripe", () => {
    const { frame } = setup({ variant: "mono" });
    const eye = frame.querySelector(".rs-rk-ey") as Element;
    const [cx, cy, radius] = ["cx", "cy", "r"].map((name) => Number(eye.getAttribute(name)));
    // The upper edge of the stripe is the first line of its path
    const [ax = 0, ay = 0, bx = 0, by = 0] = (
      frame
        .querySelector(".rs-rk-st")
        ?.getAttribute("d")
        ?.match(/[\d.]+/g) ?? []
    ).map(Number);
    const distance =
      Math.abs((bx - ax) * ((cy ?? 0) - ay) - (by - ay) * ((cx ?? 0) - ax)) /
      Math.hypot(bx - ax, by - ay);
    expect(distance - (radius ?? 0)).toBeGreaterThan(1.5);
  });

  it("FR-011: the line under the foot is shorter than the foot, so that it cannot cut off the tail", () => {
    const { frame } = setup({ variant: "mono" });
    const [from = 0, , to = 0] = (
      frame
        .querySelector(".rs-rk-ed")
        ?.getAttribute("d")
        ?.match(/[\d.]+/g) ?? []
    ).map(Number);
    expect(from).toBeGreaterThan(HEEL[0] + 1);
    expect(to).toBeLessThan(BALL[0] - 4);
    expect(to - from).toBeGreaterThan(4);
  });
});
