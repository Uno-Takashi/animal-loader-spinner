import { describe, expect, it } from "vitest";
import { RABBIT_INFO, RabbitSpinner } from "../../src/mammals/rabbit";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  apply,
  expectSeamless,
  moments,
  poseOf,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/039-rabbit/spec.md that can be verified from the structure and from where the parts
// are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RabbitSpinner);
const MORPHS = ["chestnut", "orange", "black", "blue", "himalayan", "ruby-eyed-white"] as const;
const CYCLE = { binky: 3, "stand-up": 3.6 };
type Behavior = keyof typeof CYCLE;
const BEHAVIORS = Object.keys(CYCLE) as Behavior[];

/** The artwork without the rim that is drawn under it. */
const drawn = (pose: Pose, selector: string) =>
  pose.all(selector).filter((part) => !part.closest(".rs-rt-edge"));

/**
 * The rabbit in motion. Points are given in the drawing of the part and come back in the coordinates of the
 * figure, whose ground is at y 93. The times are those of the cycle, 0 to 1.
 */
function animal(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const figure = pose.all("svg > g")[0] as Element;
  const only = (selector: string) => {
    const [part, ...more] = drawn(pose, selector);
    if (!part || more.length > 0) throw new Error(`${selector} is not one part`);
    return part;
  };
  const at = (part: Element, time: number, within = figure) =>
    pose.matrix(part, time * CYCLE[behavior], within);
  const point = (selector: string, place: Point) => {
    const part = only(selector);
    return (time: number) => apply(at(part, time), place);
  };
  /** The turn of a part in the frame, against the one it is drawn with. */
  const angle = (selector: string) => {
    const part = only(selector);
    return (time: number) => turnOf(at(part, time)) - turnOf(at(part, 0));
  };
  /** How far a part of the face has moved across the head. */
  const across = (selector: string) => {
    const part = only(selector);
    const head = part.closest(".rs-rt-h") as Element;
    return (time: number) => at(part, time, head)[4] - at(part, 0, head)[4];
  };
  const farEye = only(".rs-rt-o");
  return {
    pose,
    toes: point(".rs-rt-c .rs-rt-pt", [52, 93]),
    heel: point(".rs-rt-c .rs-rt-pt", [75, 93]),
    farToes: point(".rs-rt-c .rs-rt-ff", [52, 93]),
    farHeel: point(".rs-rt-c .rs-rt-ff", [75, 93]),
    paw: point(".rs-rt-l2 .rs-rt-pt", [40, 93]),
    farPaw: point(".rs-rt-l2 .rs-rt-ff", [40, 93]),
    /** The tip of the far ear. */
    farEar: point(".rs-rt-e2 .rs-rt-pt", [35.4, 22]),
    earTurns: [angle(".rs-rt-e1 .rs-rt-pt"), angle(".rs-rt-e2 .rs-rt-pt")] as const,
    /** The hip, around which the trunk turns. */
    body: point(".rs-rt-t > .rs-rt-f", [66, 71.5]),
    trunk: angle(".rs-rt-t > .rs-rt-f"),
    head: angle(".rs-rt-h > g > .rs-rt-f"),
    crown: point(".rs-rt-h > g > .rs-rt-f", [32, 43]),
    tail: angle(".rs-rt-r > .rs-rt-lt"),
    eye: across(".rs-rt-y > .rs-rt-eye"),
    nose: across(".rs-rt-n > .rs-rt-in"),
    /** How far the far eye is open; less than 0 if it is mirrored. */
    farEye: (time: number) => at(farEye, time, farEye.parentElement as Element)[0],
  };
}

/** Three hundred times of the cycle. */
const MOVES = moments(1, 1 / 300);
/** The ground of the artwork. */
const GROUND = 93;

describe("Rabbit", () => {
  describeSpinnerContract(RabbitSpinner, RABBIT_INFO, {
    spec: "039-rabbit",
    scientificName: "Oryctolagus cuniculus",
    behaviors: CYCLE,
    morphs: [...MORPHS],
    primary: "body",
    secondary: "light",
    sameColorAs: { "ruby-eyed-white": "himalayan" },
  });

  it("FR-001 to FR-004, FR-009: two ears, two forelegs, two hind legs, one tail, and nothing unknown", () => {
    const { pose } = animal("binky");
    const count: Record<string, number> = {};
    for (const shape of drawn(pose, "path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-rt-gr": 1, // the ground
      "rs-rt-pt": 5, // ears, cap of the tail, near hind foot, near forepaw
      "rs-rt-s rs-rt-l rs-rt-sf": 2, // the far foreleg
      "rs-rt-far rs-rt-ff": 2, // far forepaw, far hind foot
      "rs-rt-s rs-rt-sf": 1, // the far shank
      "rs-rt-lt": 5, // underside of the tail, belly, chin, rings of the eyes
      "rs-rt-f": 4, // trunk, thigh, head, muzzle
      "rs-rt-s": 1, // the near shank
      "rs-rt-s rs-rt-l": 2, // the near foreleg
      "rs-rt-ln": 5, // thigh, hind foot, forepaw, cheek, mouth
      "rs-rt-in": 2, // inside of the ear, nose
      "rs-rt-pt rs-rt-n": 1, // the nose mark of the Himalayan
      "rs-rt-eye": 2,
      "rs-rt-gl": 2,
    });
    expect(drawn(pose, ".rs-rt-e1,.rs-rt-e2")).toHaveLength(2);
  });

  it("FR-003: three lines, for four toes, on the near forepaw and the near hind foot", () => {
    const { pose } = animal("binky");
    const toes = drawn(pose, ".rs-rt-ln").map(
      (line) => line.getAttribute("d")?.match(/M[\d.]+ 92V[\d.]+/g)?.length ?? 0,
    );
    expect(toes.filter(Boolean)).toEqual([3, 3]);
  });

  it("FR-002, FR-004: the ears stand upright, and the tail is short and round", () => {
    const { pose } = animal("binky");
    const head = pose.box(drawn(pose, ".rs-rt-h > g > .rs-rt-f")[0] as Element, "rest");
    for (const ear of drawn(pose, ".rs-rt-e1 > .rs-rt-pt,.rs-rt-e2 > .rs-rt-pt")) {
      const { height, width, top } = pose.box(ear, "rest");
      expect(height).toBeGreaterThan(2 * width);
      expect(top).toBeLessThan(head.top - 15);
    }
    const tail = pose.box(drawn(pose, ".rs-rt-r")[0] as Element, "rest");
    expect(tail.width / tail.height).toBeGreaterThan(0.8);
    expect(tail.width / tail.height).toBeLessThan(1.25);
    expect(tail.width).toBeLessThan(head.width / 2);
  });

  it("FR-002, SC-002: every motion begins and ends in the pose without motion, once a cycle", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, farEye } = animal(behavior);
      expectSeamless(pose);
      for (const part of pose.all("path,ellipse,circle")) {
        const start = pose.matrix(part, 0);
        for (const [i, n] of pose.matrix(part, "rest").entries())
          expect(n, `${part.outerHTML} of ${behavior}`).toBeCloseTo(start[i] ?? Number.NaN, 6);
      }
      for (const motion of pose.all("*").flatMap((part) => pose.motion(part) ?? []))
        expect([motion.seconds, motion.delay], motion.name).toEqual([CYCLE[behavior], 0]);
      expect(farEye(0)).toBe(0); // shut, so that it cannot be seen
    }
  });

  it("the rim stays under the shapes it belongs to", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = animal(behavior);
      const places = (shapes: Element[]) =>
        shapes.map((shape) =>
          JSON.stringify([
            shape.getAttribute("d"),
            ...[0.3, 0.44, 0.6].map((time) => pose.matrix(shape, time * CYCLE[behavior])),
          ]),
        );
      const shapes = places(drawn(pose, "path,ellipse"));
      const rim = places(pose.all(".rs-rt-edge path,.rs-rt-edge ellipse"));
      expect(rim.length).toBeGreaterThan(15);
      for (const place of rim) expect(shapes).toContain(place);
    }
  });

  it("FR-005: the forefeet leave first, then both hind feet; the forefeet land first", () => {
    const { toes, farToes, paw, farPaw, trunk, body } = animal("binky");
    // One jump: no foot comes down in between
    const off = (foot: (time: number) => Point) => {
      const [first, ...more] = runs(MOVES, (time) => foot(time)[1] < GROUND - 1).filter(
        ({ is }) => is,
      );
      if (!first || more.length > 0) throw new Error(`${more.length + 1} jumps of a foot`);
      return first;
    };
    for (const [fore, hind] of [
      [off(paw), off(toes)],
      [off(farPaw), off(farToes)],
    ] as const) {
      expect(fore.from).toBeLessThan(hind.from - 0.02);
      expect(fore.to).toBeLessThan(hind.to);
    }
    // High enough to see the gap in an icon: at one time every foot is far above the ground
    const lowest = MOVES.map((time) =>
      Math.max(...[toes, farToes, paw, farPaw].map((foot) => foot(time)[1])),
    );
    expect(Math.min(...lowest)).toBeLessThan(GROUND - 20);
    // Up once and down once
    const { from, to } = off(toes);
    const air = MOVES.filter((time) => time >= from && time < to);
    const ways = runs(air, (time) => Math.sign(body(time + 1 / 300)[1] - body(time)[1]));
    expect(ways.map(({ is }) => is).filter(Boolean)).toEqual([-1, 1]);
    // The front goes up at the push-off and down for the landing
    expect(trunk(1.05 / 3)).toBeGreaterThan(15);
    expect(trunk(1.53 / 3)).toBeLessThan(-10);
  });

  it("FR-005: both hind legs push off and land together", () => {
    const { toes, farToes } = animal("binky");
    for (const time of MOVES) {
      const [near, far] = [toes(time), farToes(time)];
      if (near[1] > GROUND - 1) expect(Math.abs(far[0] - near[0])).toBeLessThan(0.6);
    }
  });

  it("FR-006: in the air the head turns to the viewer and the hind legs are flung back and apart", () => {
    const { toes, heel, farToes, eye, nose, farEye, farEar, earTurns, head, trunk, tail, crown } =
      animal("binky");
    const top = 1.31 / 3;
    // The face moves across the head, the nose further than the eye, and the far eye comes into view
    expect(eye(top)).toBeGreaterThan(4);
    expect(nose(top)).toBeGreaterThan(eye(top) + 4);
    expect(farEye(top)).toBeGreaterThan(0.5);
    // Not in one step: it is seen half turned, on the way there and on the way back
    for (const [from, to] of [
      [1.02, 1.2],
      [1.41, 1.59],
    ] as const) {
      const half = MOVES.filter((time) => time > from / 3 && time < to / 3).filter((time) => {
        const part = eye(time) / eye(top);
        return part > 0.1 && part < 0.9;
      });
      expect(half.length).toBeGreaterThanOrEqual(5);
    }
    // The ears part to both sides of the head
    expect(earTurns[0](top) - earTurns[1](top)).toBeGreaterThan(40);
    expect(farEar(top)[0]).toBeLessThan(crown(top)[0] - 15);
    // The head dips against the trunk, and the tail is thrown up with the hind legs
    expect(head(top)).toBeLessThan(trunk(top) - 10);
    expect(tail(top)).toBeLessThan(-40);
    // The feet are behind the tail, above the belly, one apart from the other
    expect(toes(top)[0]).toBeGreaterThan(heel(top)[0]);
    expect(toes(top)[0]).toBeGreaterThan(90);
    expect(farToes(top)[1] - toes(top)[1]).toBeGreaterThan(12);
    // None of it has begun at the push-off, and it is over before the hind feet are down
    for (const [time, most] of [
      [0.98 / 3, 0.02],
      [1.6 / 3, 0.3],
    ] as const) {
      expect(Math.abs(eye(time))).toBeLessThan(most);
      expect(farEye(time)).toBeLessThan(most);
      expect(
        Math.hypot(farToes(time)[0] - toes(time)[0], farToes(time)[1] - toes(time)[1]),
      ).toBeLessThan(most);
    }
  });

  it("FR-007: it never turns over: the trunk stays within 30 degrees of level, the head within 25", () => {
    const { trunk, head } = animal("binky");
    for (const time of MOVES) {
      expect(Math.abs(trunk(time))).toBeLessThan(30);
      expect(Math.abs(head(time))).toBeLessThan(25);
    }
  });

  it("FR-008: standing up, the trunk rises steeply, is held, and comes down, on both hind feet", () => {
    const { trunk, head, tail, paw, farPaw, earTurns, crown, eye, farEye } = animal("stand-up");
    const [once, ...more] = runs(MOVES, (time) => trunk(time) > 60).filter(({ is }) => is);
    expect(more).toEqual([]);
    const { from = Number.NaN, to = Number.NaN } = once ?? {};
    expect((to - from) * 3.6).toBeGreaterThan(1.2);
    const up = MOVES.filter((time) => time >= from && time <= to);
    for (const time of up) {
      expect(paw(time)[1]).toBeLessThan(GROUND - 20);
      expect(farPaw(time)[1]).toBeLessThan(GROUND - 20);
      // The head is carried up and stays level
      expect(crown(time)[1]).toBeLessThan(crown(0)[1] - 15);
    }
    for (const time of MOVES) expect(Math.abs(head(time)), `head at ${time}`).toBeLessThan(10);
    // One ear turns while the other stays; the near ear is the one
    const [near, far] = earTurns.map((ear) => (time: number) => ear(time) - head(time)) as [
      (time: number) => number,
      (time: number) => number,
    ];
    // Both lean back while it rises
    for (const ear of [near, far]) expect(ear(0.9 / 3.6)).toBeGreaterThan(8);
    const turn = MOVES.filter((time) => near(time) - far(time) > 15);
    expect(turn.length).toBeGreaterThan(30);
    for (const time of turn) {
      expect(up).toContain(time);
      expect(Math.abs(far(time))).toBeLessThan(5);
    }
    // The far eye stays out of sight, the face stays in profile, and the tail stays down
    for (const time of MOVES) {
      expect(farEye(time)).toBe(0);
      expect(eye(time)).toBeCloseTo(0, 3);
      expect(tail(time)).toBeCloseTo(0, 3);
    }
  });

  it("FR-010: a foot that carries weight does not slide, and none sinks into the ground", () => {
    for (const [behavior, down] of [
      ["binky", (time: number) => time * 3 < 1 || time * 3 > 1.68],
      ["stand-up", () => true],
    ] as const) {
      const { toes, heel, farToes, farHeel, paw, farPaw } = animal(behavior);
      for (const time of MOVES) {
        const name = `${behavior} at ${time}`;
        for (const foot of [toes, farToes]) {
          if (!down(time)) continue;
          expect(Math.abs(foot(time)[0] - 52), `toes, ${name}`).toBeLessThan(0.8);
          expect(Math.abs(foot(time)[1] - GROUND), `toes, ${name}`).toBeLessThan(0.8);
        }
        // Off the ground, the hind feet swing clear of it: none skims along it
        for (const foot of [toes, farToes]) {
          if (foot(time)[1] <= GROUND - 1) continue;
          expect(Math.abs(foot(time)[0] - 52), `toes on the ground, ${name}`).toBeLessThan(4);
        }
        // Standing up, the whole sole stays down
        if (behavior === "stand-up") {
          for (const foot of [heel, farHeel]) {
            expect(Math.abs(foot(time)[1] - GROUND), `heel, ${name}`).toBeLessThan(0.8);
          }
        }
        for (const foot of [paw, farPaw]) {
          if (foot(time)[1] <= GROUND - 0.5) continue;
          expect(Math.abs(foot(time)[0] - foot(0)[0]), `paw, ${name}`).toBeLessThan(1);
        }
        for (const foot of [toes, heel, farToes, farHeel, paw, farPaw]) {
          expect(foot(time)[1], name).toBeLessThan(GROUND + 0.8);
        }
      }
    }
  });

  it("SC-002: every part stays inside the frame all the way", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = animal(behavior);
      const scale = pose.matrix("svg > g", "rest")[0];
      const rim = pose
        .all(".rs-rt-edge path,.rs-rt-edge ellipse")
        .filter((part) => pose.opacity(part, "rest") > 0);
      for (const time of moments(CYCLE[behavior])) {
        for (const part of rim) {
          const { left, right, top, bottom } = pose.box(part, time);
          const half = (Number(pose.value(part, "stroke-width", time)) / 2) * scale;
          const name = `${part.getAttribute("class")}, ${behavior} at ${time}`;
          expect(Math.min(left, top) - half, name).toBeGreaterThan(0);
          expect(Math.max(right, bottom) + half, name).toBeLessThan(100);
        }
      }
    }
  });

  const token = (morph: (typeof MORPHS)[number], name: string, variant?: "mono") =>
    setup({ morph, variant }).frame.style.getPropertyValue(`--rs-${name}`);

  it("FR-011: only the Himalayan has dark points, and only it and the white have pink eyes", () => {
    for (const morph of MORPHS) {
      const point = token(morph, "point");
      if (morph === "himalayan") {
        expect(lightness(point)).toBeLessThan(lightness(token(morph, "body")) / 2);
      } else expect(point).toBe("var(--rs-body)");
      const [red, , blue] = channels(token(morph, "iris"));
      const pink = red > 200 && blue > 120;
      expect(pink, morph).toBe(morph === "himalayan" || morph === "ruby-eyed-white");
    }
    // On the ears, the nose, the tail and all four feet, the far ones included
    const pose = poseOf(setup({ morph: "himalayan" }).frame);
    const dark = drawn(pose, "path,ellipse").filter(
      (part) => pose.value(part, "fill", "rest") === token("himalayan", "point"),
    );
    const places = [".rs-rt-e1", ".rs-rt-e2", ".rs-rt-n", ".rs-rt-r", ".rs-rt-c", ".rs-rt-l2"];
    expect(places.map((place) => dark.filter((part) => part.closest(place)).length)).toEqual([
      1, 1, 1, 1, 2, 2,
    ]);
    expect(dark).toHaveLength(8);
  });

  it("FR-011: the belly is pale in the chestnut and the orange, and in the body color in the others", () => {
    for (const morph of MORPHS) {
      const light = token(morph, "light");
      if (morph === "chestnut" || morph === "orange") {
        expect(lightness(light)).toBeGreaterThan(lightness(token(morph, "body")) + 100);
      } else expect(light).toBe("var(--rs-body)");
    }
  });

  it("FR-012: in mono the body and the ground are ink, and the eye, the ear, the nose and the lines are paper", () => {
    for (const name of ["body", "far", "edge", "light", "point", "ground"]) {
      expect(token("chestnut", name, "mono"), name).toBe(token("chestnut", "body", "mono"));
    }
    for (const name of ["eye", "iris", "inner", "line", "shine"]) {
      expect(token("chestnut", name, "mono"), name).not.toBe(token("chestnut", "body", "mono"));
    }
  });
});
