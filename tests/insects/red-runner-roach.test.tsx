import { describe, expect, it } from "vitest";
import { RED_RUNNER_ROACH_INFO, RedRunnerRoachSpinner } from "../../src/insects/red-runner-roach";
import type { RedRunnerRoachBehavior } from "../../src/insects/red-runner-roach";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  apply,
  boxOf,
  distance,
  expectSeamless,
  isInside,
  moments,
  poseOf,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/052-red-runner-roach/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RedRunnerRoachSpinner);
const posed = (behavior: RedRunnerRoachBehavior) => poseOf(setup({ behavior }).frame);
const BEHAVIORS = RED_RUNNER_ROACH_INFO.behaviors;

const SIDES = ["l", "r"] as const;
const LEGS = [1, 2, 3].flatMap((n) => SIDES.map((side) => ({ side, n })));
/** The whole animal, which goes round the frame. */
const GO = ".rs-rr-go";
const TRUNK = ".rs-rr-trunk";
/** One step of a leg, in seconds. */
const STEP = 0.4;

/** Points along a part as it is drawn, all its lines together. */
const outline = (element: Element | undefined): Point[] => strokesOf(element).flat();
const outlineOf = (pose: Pose, selector: string) => outline(pose.all(selector)[0]);
const mirrored = ([x, y]: Point): Point => [100 - x, y];

/** The distance between two lines, each given as points close to each other. */
const gap = (a: Point[], b: Point[]) => Math.min(...a.flatMap((p) => b.map((q) => distance(p, q))));

/** Points along the lines from one point to the next. */
const along = (line: Point[]): Point[] =>
  line.slice(1).flatMap((b, i) => {
    const a = line[i] as Point;
    return [0, 0.2, 0.4, 0.6, 0.8, 1].map((k): Point => [
      a[0] + (b[0] - a[0]) * k,
      a[1] + (b[1] - a[1]) * k,
    ]);
  });

/** The parts of a leg, and its joints as they are drawn. */
function legOf(pose: Pose, side: string, n: number) {
  const [leg] = pose.all(`.rs-rr-${side} .rs-rr-n${n}`) as [Element];
  const [foot, shin, thigh] = [".rs-rr-tar", ".rs-rr-tib", ".rs-rr-fem"].map((part) =>
    leg.querySelector(part),
  ) as [Element, Element, Element];
  const [ankle, knee] = outline(shin.querySelector("path") as Element) as [Point, Point];
  // The thigh is drawn a little further in than its joint with the body, out of sight
  const end = outline(thigh).at(-1) as Point;
  const inner = 4.4 / distance(end, knee);
  const hip: Point = [end[0] + (knee[0] - end[0]) * inner, end[1] + (knee[1] - end[1]) * inner];
  const toes = strokesOf(foot)[0] as Point[];
  return { leg, foot, shin, thigh, ankle, knee, hip, toes };
}

/** The width of a line, which a shin has from the group around it. */
const strokeWidth = (pose: Pose, line: Element) =>
  Number(
    pose.value(line, "stroke-width", "rest") ??
      pose.value(line.parentElement as Element, "stroke-width", "rest") ??
      0,
  );

describe("Red runner cockroach", () => {
  describeSpinnerContract(RedRunnerRoachSpinner, RED_RUNNER_ROACH_INFO, {
    spec: "052-red-runner-roach",
    scientificName: "Periplaneta lateralis",
    behaviors: { walk: 6, "antenna-search": 3.6 },
    morphs: ["male", "female", "nymph"],
    primary: "body",
    secondary: "shield",
  });

  it("FR-001: from above: a flat oval body, and the right side is the left one mirrored", () => {
    const pose = posed("walk");
    for (const part of ["long", "abd"]) {
      const body = boxOf(outlineOf(pose, `.rs-rr-${part} .rs-rr-body`));
      expect(body.height).toBeGreaterThan(body.width * 1.25);
      expect(body.x).toBeCloseTo(50, 0);
    }
    const [left, right] = SIDES.map((side) => pose.all(`.rs-rr-${side}`)) as [Element[], Element[]];
    expect(left).toHaveLength(2); // the legs and the antenna
    expect(right.map((e) => e.innerHTML)).toEqual(left.map((e) => e.innerHTML));
    for (const e of left) expect(e.hasAttribute("transform")).toBe(false);
    for (const e of right) expect(e.getAttribute("transform")).toBe("matrix(-1 0 0 1 100 0)");
  });

  it("FR-002: six legs, each of a thigh, a spiny shin and a foot, all from the thorax", () => {
    const pose = posed("walk");
    expect(pose.all(".rs-rr-foot")).toHaveLength(6);
    const lengths = LEGS.map(({ side, n }) => {
      const { leg, thigh, ankle, knee, hip, toes } = legOf(pose, side, n);
      expect(leg.querySelectorAll(".rs-rr-spine")).toHaveLength(1);
      expect(toes[0]).toEqual(ankle);
      expect(outline(thigh)[0]).toEqual(knee);
      // The thorax: the front half of the body, which reaches from y 36 to y 94
      expect(hip[1]).toBeGreaterThan(44);
      expect(hip[1]).toBeLessThan(65);
      return { n, length: distance(ankle, knee) + distance(knee, hip) };
    });
    // The hind legs are the longest
    const of = (hind: boolean) =>
      lengths.filter(({ n }) => (n === 3) === hind).map((l) => l.length);
    expect(Math.min(...of(true))).toBeGreaterThan(Math.max(...of(false)));
  });

  it("FR-003: two antennae from the head forward in a V, at least 0.6 of the body long", () => {
    const drawn = posed("walk");
    expect(drawn.all(".rs-rr-head .rs-rr-ant")).toHaveLength(2);
    const head = outlineOf(drawn, ".rs-rr-head .rs-rr-shield");
    const front = boxOf(head).top;
    const back = boxOf(outlineOf(drawn, ".rs-rr-long .rs-rr-body")).bottom;
    const inner = outlineOf(drawn, ".rs-rr-l .rs-rr-ant > path:first-child");
    const outer = outlineOf(drawn, ".rs-rr-l .rs-rr-tip");
    const [base, joint, tip] = [inner[0], inner.at(-1), outer.at(-1)] as [Point, Point, Point];
    expect(isInside(base, head)).toBe(true);
    // Forward and outward all the way
    const line = [...inner, ...outer.slice(1)];
    line.slice(1).forEach(([x, y], i) => {
      expect(y).toBeLessThan(line[i]?.[1] ?? NaN);
      expect(x).toBeLessThan(line[i]?.[0] ?? NaN);
    });
    expect(tip[1]).toBeLessThan(front - 20);
    expect(distance(base, tip)).toBeGreaterThan((back - front) * 0.6);
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      for (const side of SIDES) {
        const [ant, end] = [`.rs-rr-${side} .rs-rr-ant`, `.rs-rr-${side} .rs-rr-tip`];
        const onHead = side === "l" ? base : mirrored(base);
        for (const t of moments(cycleSeconds)) {
          // It moves with the head, and its two parts stay joined
          const root = distance(pose.point(ant, base, t), pose.point(".rs-rr-head", onHead, t));
          expect(root, `${id} ${side} at ${t}`).toBeLessThan(0.5);
          const joined = distance(pose.point(ant, joint, t), pose.point(end, joint, t));
          expect(joined, `${id} ${side} at ${t}`).toBeLessThan(0.01);
          // It stays ahead of the head, whatever it does
          const [at, nose, tail] = [
            pose.point(end, tip, t),
            pose.point(TRUNK, [50, front], t),
            pose.point(TRUNK, [50, back], t),
          ];
          expect(distance(at, tail)).toBeGreaterThan(distance(nose, tail) * 1.25);
        }
      }
    }
  });

  it("FR-004: a narrow head partly under the shield, an eye at each outer front corner", () => {
    const pose = posed("walk");
    const head = outlineOf(pose, ".rs-rr-head .rs-rr-shield");
    const [h, s] = [boxOf(head), boxOf(outlineOf(pose, ".rs-rr-top .rs-rr-shield"))];
    expect(h.width).toBeLessThan(s.width * 0.6);
    expect(s.top - h.top).toBeGreaterThan(3);
    expect(s.top - h.top).toBeLessThan(6);
    expect(h.bottom).toBeGreaterThan(s.top + 3); // no gap when the head turns
    const eyes = pose.all(".rs-rr-head .rs-rr-eye").map(outline);
    expect(eyes).toHaveLength(2);
    for (const eye of eyes) for (const p of eye) expect(isInside(p, head)).toBe(true);
    const [left, right] = eyes.map(boxOf) as [ReturnType<typeof boxOf>, ReturnType<typeof boxOf>];
    expect(left.left - h.left).toBeLessThan(1.5);
    expect(h.right - right.right).toBeLessThan(1.5);
    expect(right.left - left.right).toBeGreaterThan(4); // the forehead between them
    for (const eye of [left, right]) expect(eye.y).toBeLessThan(s.top);
  });

  it("FR-005: it goes once round the frame at an even pace, head first", () => {
    const pose = posed("walk");
    const place = (point: Point, t: Time) => pose.point(GO, point, t);
    const angle = (from: Point, to: Point) => Math.atan2(to[1] - from[1], to[0] - from[0]);
    const pace = 0.1;
    for (const t of moments(6, pace)) {
      const [a, b] = [place([50, 52], t), place([50, 52], t + pace)];
      const turn = angle([50, 50], b) - angle([50, 50], a);
      expect(((turn * 180) / Math.PI + 360) % 360).toBeCloseTo(6, 3); // clockwise, always as fast
      expect(distance(a, [50, 50])).toBeGreaterThan(12); // it does not spin on the spot
      // The way it goes is the way the head points
      expect(Math.cos(angle(a, place([50, 36], t)) - angle(a, b))).toBeGreaterThan(0.99);
    }
  });

  it("FR-005: no part leaves the frame at any moment of either behavior", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const [a, b] = pose.matrix(GO, 0);
      const scale = Math.hypot(a, b);
      // The parts of every morph, the hidden ones included. The spines are short of the claws.
      const parts = pose
        .all("path:not(.rs-rr-line,.rs-rr-seam,.rs-rr-stripe,.rs-rr-rim,.rs-rr-shine)")
        .map((part) => ({
          part,
          points: outline(part),
          half: (strokeWidth(pose, part) / 2) * scale,
        }));
      expect(parts.length).toBeGreaterThan(30);
      for (const t of moments(cycleSeconds, cycleSeconds / 180)) {
        for (const { part, points, half } of parts) {
          const m = pose.matrix(part, t);
          const reach = points.flatMap((p) => apply(m, p)).map((v) => Math.abs(v - 50));
          const where = `${id}: ${part.getAttribute("class")} at ${t}`;
          expect(Math.max(...reach) + half, where).toBeLessThanOrEqual(49.5);
        }
      }
    }
  });

  it("FR-006, FR-007: a foot stays on its spot of the ground for more than half of a step", () => {
    const pose = posed("walk");
    for (const { side, n } of LEGS) {
      const { leg, ankle, toes } = legOf(pose, side, n);
      const delay = pose.motion(leg)?.delay ?? NaN;
      for (const step of [1, 6]) {
        const at = (share: number) => (step + share) * STEP + delay;
        const slip = (share: number) =>
          Math.max(
            ...[ankle, ...toes].map((p) =>
              distance(pose.point(leg, p, at(share)), pose.point(leg, p, at(0))),
            ),
          );
        const stands = moments(1, 0.01).findIndex((share) => slip(share) > 0.1) / 100;
        expect(stands, `${side}${n}`).toBeGreaterThan(0.5);
        expect(stands, `${side}${n}`).toBeLessThan(0.75);
        // Then it goes to the next one, further along the way
        expect(slip(0.9999)).toBeGreaterThan(1);
        // In the air it swings further out
        const out = (share: number) => apply(pose.own(leg, at(share)), ankle)[0];
        expect(out(0.78)).toBeLessThan(Math.max(out(0), out(0.5)) - 1);
      }
    }
  });

  it("FR-006: every leg stays joined to the moving body, and its parts to each other", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      for (const { side, n } of LEGS) {
        const { foot, shin, thigh, ankle, knee, hip } = legOf(pose, side, n);
        const onBody = side === "l" ? hip : mirrored(hip);
        // The walk repeats itself with every step, somewhere else on its round
        for (const t of id === "walk" ? moments(STEP, 0.005) : moments(cycleSeconds, 0.02)) {
          const where = `${id} ${side}${n} at ${t}`;
          const apart = (a: Element, b: Element, p: Point) =>
            distance(pose.point(a, p, t), pose.point(b, p, t));
          expect(apart(foot, shin, ankle), where).toBeLessThan(1e-6);
          expect(apart(shin, thigh, knee), where).toBeLessThan(1e-6);
          // Less than half the width of a thigh, and out of sight under the body
          const off = distance(pose.point(thigh, hip, t), pose.point(TRUNK, onBody, t));
          expect(off, where).toBeLessThan(1.1);
        }
      }
    }
  });

  it("FR-006: the legs of one side never touch each other while it walks", () => {
    const pose = posed("walk");
    for (const side of SIDES) {
      const legs = [1, 2, 3].map((n) => {
        const { foot, shin, thigh, ankle, knee, hip, toes } = legOf(pose, side, n);
        // From the middle of the thigh, where the leg comes out from under the body
        const out: Point = [(hip[0] + knee[0]) / 2, (hip[1] + knee[1]) / 2];
        const joints = [
          [thigh, out],
          [shin, knee],
          [foot, ankle],
          [foot, toes[1] as Point],
        ] as const;
        return (t: number) => along(joints.map(([part, p]) => apply(pose.matrix(part, t, GO), p)));
      });
      const width = strokeWidth(pose, pose.all(".rs-rr-fem")[0] as Element);
      for (const t of moments(STEP, 0.01)) {
        const [front, middle, hind] = legs.map((leg) => leg(t)) as [Point[], Point[], Point[]];
        for (const space of [gap(front, middle), gap(middle, hind)]) {
          expect(space, `${side} at ${t}`).toBeGreaterThan(width * 1.2);
        }
      }
    }
  });

  it("SC-002: no motion jumps where it begins again", () => {
    for (const { id } of BEHAVIORS) expectSeamless(posed(id));
  });

  it("FR-007, SC-001: front and hind leg of one side step with the middle leg of the other", () => {
    const pose = posed("walk");
    const phases = LEGS.map(({ side, n }) => {
      const { leg, shin, thigh } = legOf(pose, side, n);
      const { seconds = NaN, delay = NaN, easing } = pose.motion(leg) ?? {};
      for (const part of [shin, thigh]) {
        expect(pose.motion(part)).toMatchObject({ seconds, delay, easing }); // it moves as one
      }
      expect(6 / seconds).toBeCloseTo(15);
      return { set: (side === "l") === (n !== 2), phase: -delay / seconds };
    });
    for (const { set, phase } of phases) expect(phase).toBeCloseTo(set ? 0 : 0.5, 5);
  });

  it("FR-008: while it searches, the feet stand and the antennae sweep one after the other", () => {
    const pose = posed("antenna-search");
    const seconds = moments(3.6, 0.02);
    for (const foot of [GO, ...pose.all(".rs-rr-foot")]) {
      const start = pose.matrix(foot, "rest");
      for (const t of seconds) expect(pose.matrix(foot, t)).toEqual(start);
    }
    /** How far a part is turned in the group around it: outward is negative on both sides. */
    const turn = (part: string) => {
      const [element] = pose.all(part) as [Element];
      return (t: Time) => turnOf(pose.own(element, t));
    };
    const furthest = (part: string) => {
      const angle = turn(part);
      return seconds.reduce((a, b) => (angle(b) < angle(a) - 1e-9 ? b : a));
    };
    /** How much later the second time comes, in a cycle that repeats. */
    const later = (a: number, b: number) => (b - a + 3.6) % 3.6;
    for (const side of SIDES) {
      const [ant, tip] = [`.rs-rr-${side} .rs-rr-ant`, `.rs-rr-${side} .rs-rr-tip`];
      const angle = turn(ant);
      const turns = seconds.map(angle);
      expect(Math.min(...turns)).toBeLessThan(-12); // outward
      expect(Math.max(...turns)).toBeGreaterThan(10); // inward
      // At least three sweeps outward in one cycle
      const outward = seconds.filter(
        (t) => angle(t) < -5 && angle(t) <= angle(t - 0.02) && angle(t) < angle(t + 0.02),
      );
      expect(outward.length).toBeGreaterThanOrEqual(3);
      // The outer part follows a little later
      expect(later(furthest(ant), furthest(tip))).toBeGreaterThan(0.03);
      expect(later(furthest(ant), furthest(tip))).toBeLessThan(0.3);
    }
    const [left, right] = SIDES.map((side) => furthest(`.rs-rr-${side} .rs-rr-ant`)) as Point;
    expect(later(left, right)).toBeGreaterThan(0.5);
    expect(later(right, left)).toBeGreaterThan(0.5);
    // The body leans forward over the feet, and only forward
    const lean = seconds.map((t) => apply(pose.matrix(TRUNK, t, GO), [0, 0]));
    expect(lean.every(([x, y]) => x === 0 && y <= 0)).toBe(true);
    expect(Math.min(...lean.map(([, y]) => y))).toBeLessThan(-1.5);
  });

  it("FR-009, FR-010: long wings on the male only, wing stubs on the female only, none on the nymph", () => {
    const parts = { male: [1, 0, 0, 0], female: [0, 1, 1, 0], nymph: [0, 0, 1, 1] } as const;
    for (const [morph, expected] of Object.entries(parts)) {
      const pose = poseOf(setup({ morph: morph as keyof typeof parts }).frame);
      const seen = ["long", "flap", "abd", "back"].map((part) =>
        pose.opacity(`.rs-rr-${part}`, "rest"),
      );
      expect(seen, morph).toEqual(expected);
    }
    // The cream stripe marks the wings: on the male's and on the female's, not on the abdomen
    const pose = posed("walk");
    expect(pose.all(".rs-rr-stripe")).toHaveLength(2);
    // How far each part reaches, from the front to the back
    const span = (selector: string) => {
      const { top, bottom } = boxOf(outlineOf(pose, selector));
      return { front: top, back: bottom };
    };
    const [wings, abdomen] = [span(".rs-rr-long .rs-rr-body"), span(".rs-rr-abd .rs-rr-body")];
    expect(wings.back).toBeGreaterThan(abdomen.back);
    expect(wings.front).toBeLessThan(abdomen.front);
    // Her wings end at the thorax, behind the last pair of hips and before the middle of the abdomen
    const flaps = span(".rs-rr-flap .rs-rr-shield");
    const hips = legOf(pose, "l", 3).hip[1];
    expect(flaps.back).toBeGreaterThan(hips);
    expect(flaps.back).toBeLessThan((abdomen.front + abdomen.back) / 2);
    // The stripes are near the base of the wings
    for (const [part, back] of [
      ["long", (wings.front + wings.back) / 2],
      ["flap", flaps.back],
    ] as const) {
      const stripe = span(`.rs-rr-${part} .rs-rr-stripe`);
      expect(stripe.front).toBeLessThan(span(".rs-rr-top .rs-rr-shield").back + 4);
      expect(stripe.back).toBeLessThan(back);
    }
  });

  it("FR-010, FR-013: only the male has a pale rim on the shield, and it is no closed ring", () => {
    for (const morph of ["male", "female", "nymph"] as const) {
      const { frame } = setup({ morph });
      const pose = poseOf(frame);
      expect(pose.opacity(".rs-rr-rim", "rest"), morph).toBe(morph === "male" ? 1 : 0);
      expect(pose.value(".rs-rr-rim", "stroke", "rest")).toBe(
        frame.style.getPropertyValue("--rs-stripe"),
      );
    }
    // Nothing of it in the middle, neither in front nor behind
    const rim = outlineOf(posed("walk"), ".rs-rr-rim");
    expect(Math.min(...rim.map(([x]) => Math.abs(x - 50)))).toBeGreaterThan(4);
  });

  it("FR-011: the male is orange-brown, the female dark, the nymph red in front and dark behind", () => {
    const color = (morph: "male" | "female" | "nymph", token: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${token}`);
    const [r, g, b] = channels(color("male", "body"));
    expect(r).toBeGreaterThan(g * 1.4);
    expect(g).toBeGreaterThan(b);
    expect(lightness(color("female", "body"))).toBeLessThan(lightness(color("male", "body")) / 2);
    expect(lightness(color("female", "stripe"))).toBeGreaterThan(
      lightness(color("female", "body")) * 3,
    );
    expect(channels(color("nymph", "shield"))[0]).toBeGreaterThan(
      channels(color("nymph", "body"))[0] * 1.8,
    );
  });

  it("FR-012: in mono the animal is ink, and the eyes, stripes and lines are cut out", () => {
    for (const morph of ["male", "female", "nymph"] as const) {
      const { style } = setup({ variant: "mono", morph }).frame;
      const value = (token: string) => style.getPropertyValue(`--rs-${token}`);
      const ink = value("body");
      const paper = value("eye");
      expect(paper).not.toBe(ink);
      for (const token of ["shield", "leg", "edge", "shine"]) expect(value(token)).toBe(ink);
      for (const token of ["line", "stripe"]) expect(value(token)).toBe(paper);
    }
  });

  it("FR-012: every line and stripe ends inside the part it is drawn on", () => {
    const pose = posed("walk");
    let lines = 0;
    for (const [part, on] of [
      ["top", "shield"],
      ["long", "body"],
      ["abd", "body"],
      ["flap", "shield"],
      ["back", "shield"],
    ]) {
      const shapes = pose.all(`.rs-rr-${part} .rs-rr-${on}`).map(outline);
      for (const path of pose.all(`.rs-rr-${part} path`)) {
        if (!path.matches(".rs-rr-line,.rs-rr-seam,.rs-rr-stripe,.rs-rr-rim,.rs-rr-shine"))
          continue;
        lines++;
        const half = strokeWidth(pose, path) / 2;
        for (const [x, y] of outline(path)) {
          for (const [dx, dy] of [
            [half, 0],
            [-half, 0],
            [0, half],
            [0, -half],
          ] as Point[]) {
            const inside = shapes.some((shape) => isInside([x + dx, y + dy], shape));
            expect(inside, `${path.getAttribute("class")} of ${part} at ${x}, ${y}`).toBe(true);
          }
        }
      }
    }
    expect(lines).toBe(9);
  });
});
