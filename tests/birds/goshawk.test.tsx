import { describe, expect, it } from "vitest";
import { GOSHAWK_INFO, type GoshawkBehavior, GoshawkSpinner } from "../../src/birds/goshawk";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import { type Point, type Time, expectSeamless, moments, poseOf, turnOf } from "../pose";

// The requirements in specs/054-goshawk/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GoshawkSpinner);

const CYCLE = { "flap-glide": 3, soar: 6, "sky-dance": 4 } as const satisfies Record<
  GoshawkBehavior,
  number
>;
const BEHAVIORS = Object.keys(CYCLE) as GoshawkBehavior[];
const MORPHS = ["normal", "juvenile", "white"] as const;
const STEP = 0.02;

function scene(behavior: GoshawkBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const { own } = pose;
  const turn = (part: Element) => (t: Time) => turnOf(own(part, t));
  const span = (part: Element) => (t: Time) => {
    const [a, b] = own(part, t);
    return Math.hypot(a, b);
  };
  /** How the joints of one wing are turned, and how long the wing is drawn. The left one comes first. */
  const wing = (side: 0 | 1) => {
    const [arm, hand] = [".rs-gk-lift", ".rs-gk-hand"].map((name) => pose.all(name)[side]) as [
      Element,
      Element,
    ];
    return {
      arm: turn(arm),
      span: span(arm),
      hand: turn(hand),
      /** Between one feather of the hand and the next. */
      fan: turn(hand.querySelector(".rs-gk-f") as Element),
    };
  };
  const [tail, puff] = [".rs-gk-tail", ".rs-gk-puff"].map((name) => pose.all(name)[0]) as [
    Element,
    Element,
  ];
  return {
    pose,
    own,
    times: moments(CYCLE[behavior], STEP),
    left: wing(0),
    right: wing(1),
    tail: { turn: turn(tail), width: span(tail) },
    puff: span(puff),
  };
}

/** The time of the largest value in each stretch of time in which a value is above a limit. */
function peaks(times: number[], value: (t: number) => number, limit: number): number[] {
  const found: number[] = [];
  let up = false;
  for (const t of times) {
    const above = value(t) > limit;
    if (above && !up) found.push(t);
    else if (above && value(t) > value(found.at(-1) as number)) found[found.length - 1] = t;
    up = above;
  }
  return found;
}

const range = (values: number[]) => Math.max(...values) - Math.min(...values);

describe("Goshawk", () => {
  describeSpinnerContract(GoshawkSpinner, GOSHAWK_INFO, {
    spec: "054-goshawk",
    scientificName: "Astur gentilis",
    behaviors: CYCLE,
    morphs: [...MORPHS],
    primary: "body",
    secondary: "mark",
  });

  it("FR-002, FR-011: the artwork has the parts of the plan and nothing else", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-gk-cov rs-gk-puff": 1,
      "rs-gk-q": 21, // nine feathers in each hand, the feathers of each arm, and the tail
      "rs-gk-b": 12, // bars on the six fingers of each hand
      "rs-gk-line": 1,
      "rs-gk-bars": 1,
      "rs-gk-bend": 2,
      "rs-gk-body": 7, // body, and the lining of each arm, wrist and hand
      "rs-gk-m": 4,
      "rs-gk-cov": 1,
      "rs-gk-foot": 2, // the two feet are one path, the cere the other
      "rs-gk-hem": 1,
      "rs-gk-m rs-gk-cross": 1,
      "rs-gk-m rs-gk-streak": 1,
      "rs-gk-bill": 2, // bill and pupil
      "rs-gk-throat": 1,
      "rs-gk-cap": 1,
      "rs-gk-iris": 1,
      "rs-gk-l": 1,
    });
  });

  it("FR-002: the tail reaches far behind the wings and has four bars, all of them behind the feet", () => {
    const { pose } = scene("flap-glide");
    const end = pose.box(".rs-gk-tail > .rs-gk-q", "rest").bottom;
    const wing = pose.box(pose.all(".rs-gk-lift")[1] as Element, "rest").bottom;
    const front = pose.box(".rs-gk-throat", "rest").top;
    expect((end - wing) / (end - front)).toBeGreaterThan(0.35);
    const feet = pose.box(pose.all(".rs-gk-foot")[0] as Element, "rest").bottom;
    const bars = pose.strokes(".rs-gk-bars", "rest");
    expect(bars).toHaveLength(4);
    for (const bar of bars) {
      const [x, y] = bar.at(-1) as Point;
      expect(y).toBeGreaterThanOrEqual(feet + 1);
      // It ends inside the tail, so that in mono it does not cut it into pieces
      const side = 53.4 + ((58.4 - 53.4) * (y - 52)) / (74.6 - 52);
      expect(x).toBeLessThan(side - 1);
      expect(bar[0]?.[0]).toBeCloseTo(100 - x);
    }
  });

  it("FR-003: the wings are mirror images and move alike in the beats", () => {
    for (const behavior of ["flap-glide", "sky-dance"] as const) {
      const { pose, own } = scene(behavior);
      const [left, right] = pose.all(".rs-gk-lift") as [Element, Element];
      expect(left.outerHTML).toBe(right.outerHTML);
      expect(left.parentElement?.getAttribute("transform")).toBe("matrix(-1 0 0 1 100 0)");
      const inner = [...right.querySelectorAll("g")];
      for (const t of moments(CYCLE[behavior])) {
        expect(own(left, t)).toEqual(own(right, t));
        [...left.querySelectorAll("g")].forEach((part, i) =>
          expect(own(part, t)).toEqual(own(inner[i] as Element, t)),
        );
      }
    }
  });

  it("FR-004, SC-001: three beats, then a glide with still wings for more than a third of the cycle", () => {
    const { times, right } = scene("flap-glide");
    const [first = 0, second = 0, third = 0, ...more] = peaks(times, right.span, 1.01);
    expect(third).toBeGreaterThan(second);
    expect(more).toEqual([]);
    expect(second - first).toBeCloseTo(third - second, 1);
    for (const [part, value] of Object.entries(right)) {
      const moving = times.filter((t) => Math.abs(value(t) - value(0)) > 1e-6);
      expect(3 - (moving.at(-1) ?? 3), part).toBeGreaterThanOrEqual(1.1);
    }
  });

  it("FR-005: in every beat the wing folds at its joints on the way up and opens on the way down", () => {
    for (const [behavior, beats] of [
      ["flap-glide", 3],
      ["sky-dance", 2],
    ] as const) {
      const { times, right } = scene(behavior);
      const { arm, span, hand, fan } = right;
      const folds = peaks(times, (t) => -arm(t), 18);
      const opens = peaks(times, span, 1.01);
      expect(folds, behavior).toHaveLength(beats);
      expect(opens, behavior).toHaveLength(beats);
      folds.forEach((up, i) => {
        // Folded: the arm turned forward, the hand swept back against it, its feathers closed
        expect(arm(up)).toBeLessThan(-20);
        expect(hand(up)).toBeGreaterThan(hand(0) + 20);
        expect(Math.abs(fan(up))).toBeLessThan(Math.abs(fan(0)) / 2);
        // Then open, wider than in the glide
        const open = opens[i] as number;
        expect(open).toBeGreaterThan(up);
        expect(open).toBeLessThan(folds[i + 1] ?? CYCLE[behavior]);
        expect(hand(open)).toBeLessThan(hand(0));
        expect(fan(open)).toBeLessThan(fan(0));
        // And forward at the bottom of the stroke, still spread
        const forward = times.find((t) => t > open && arm(t) < arm(open) - 8) as number;
        expect(forward).toBeLessThan(folds[i + 1] ?? CYCLE[behavior]);
        expect(hand(forward)).toBeLessThan(hand(0) + 10);
        expect(fan(forward)).toBeLessThan(fan(0) * 0.8);
      });
      // The joints do it: the wing is never squeezed to look short
      expect(Math.min(...times.map(span))).toBeGreaterThanOrEqual(0.85);
    }
  });

  it("FR-006: soaring is one full circle, flown forwards and evenly", () => {
    const { pose, own } = scene("soar");
    const bird = pose.all(".rs-gk-bird")[0] as Element;
    const place = (t: number) => pose.point(bird, [50, 50], t);
    for (const t of moments(6, 0.25)) {
      const turned = turnOf(own(bird, t));
      expect((((turned - t * 60) % 360) + 360 + 1) % 360, `heading at ${t}`).toBeCloseTo(1);
      // The way it goes is the way its head points
      const [[x, y], [u, v]] = [place(t), place(t + 0.01)];
      const heading = (turned * Math.PI) / 180;
      const along = (u - x) * Math.sin(heading) - (v - y) * Math.cos(heading);
      expect(along / Math.hypot(u - x, v - y), `course at ${t}`).toBeGreaterThan(0.9);
      expect(Math.hypot(x - 50, y - 50)).toBeGreaterThanOrEqual(10);
      // It stays in the frame all the way round, and is not much smaller than in the other behaviors
      const { left, top, right, bottom } = pose.box(bird, t);
      expect(Math.min(left, top), `frame at ${t}`).toBeGreaterThan(0.3);
      expect(Math.max(right, bottom), `frame at ${t}`).toBeLessThan(99.7);
      expect(Math.hypot(...own(bird, t).slice(0, 2))).toBeGreaterThan(0.79);
    }
  });

  it("FR-006: in the circle the inner wing is drawn in, the outer one spread, and neither beats", () => {
    const { times, left, right, tail } = scene("soar");
    // The center is on the bird's right
    for (const t of times) {
      expect(right.span(t), `wings at ${t}`).toBeLessThan(left.span(t) - 0.1);
      expect(right.hand(t), `wrists at ${t}`).toBeGreaterThan(left.hand(t));
    }
    for (const turn of [left.arm, right.arm, left.hand, right.hand])
      expect(range(times.map(turn))).toBeLessThan(10);
    // The fingers of the outer wing bend up under the load, each a little more than the one before
    expect(8 * range(times.map(left.fan))).toBeGreaterThan(10);
    // The tail twists to both sides, and is fanned wider than in the other behaviors
    const twist = times.map(tail.turn);
    expect(Math.min(...twist)).toBeLessThan(-5);
    expect(Math.max(...twist)).toBeGreaterThan(5);
    const widths = (behavior: GoshawkBehavior) => {
      const other = scene(behavior);
      return other.times.map(other.tail.width);
    };
    expect(Math.min(...widths("soar"))).toBeGreaterThan(
      Math.max(...widths("flap-glide"), ...widths("sky-dance")),
    );
  });

  it("FR-007: the coverts are out and the tail is closed before the first beat and until after the last", () => {
    const { pose, times, right, tail, puff } = scene("sky-dance");
    const beating = times.filter((t) => Math.abs(right.arm(t) - right.arm(0)) > 1);
    const [first, last] = [beating[0], beating.at(-1)] as [number, number];
    expect(last - first).toBeGreaterThan(2);
    for (const t of times.filter((t) => t >= first + 0.12 && t <= last + 0.12)) {
      expect(puff(t), `coverts at ${t}`).toBeGreaterThan(1);
      expect(tail.width(t), `tail at ${t}`).toBeLessThan(0.52);
      // On both sides of it
      const [coverts, feathers] = [".rs-gk-puff", ".rs-gk-tail"].map((name) => pose.box(name, t));
      expect(coverts?.left).toBeLessThan((feathers?.left ?? 0) - 3);
      expect(coverts?.right).toBeGreaterThan((feathers?.right ?? 99) + 3);
    }
  });

  it("FR-007, FR-012: its beats are slower and deeper than those of the ordinary flight", () => {
    const beat = (behavior: GoshawkBehavior) => {
      const { times, right } = scene(behavior);
      const [first = 0, second = 0] = peaks(times, right.span, 1.01);
      return {
        period: second - first,
        depth: range(times.map(right.arm)),
        fold: Math.max(...times.map(right.hand)),
      };
    };
    const [flight, dance] = [beat("flap-glide"), beat("sky-dance")];
    expect(dance.period).toBeGreaterThanOrEqual(flight.period * 1.5);
    expect(dance.depth).toBeGreaterThan(flight.depth * 1.2);
    expect(dance.fold).toBeGreaterThan(flight.fold);
    expect(1 / flight.period).toBeLessThan(2.5); // calm: slower than in life
  });

  it("FR-007, FR-011: the coverts stay folded in the other behaviors", () => {
    for (const behavior of ["flap-glide", "soar"] as const) {
      const { pose, puff } = scene(behavior);
      expect(pose.motion(".rs-gk-puff")).toBeUndefined();
      expect(puff(0)).toBeLessThan(0.3);
    }
  });

  it("SC-002: nothing jumps at the seam", () => {
    for (const behavior of BEHAVIORS) expectSeamless(scene(behavior).pose);
  });

  it("reduced motion: it glides in every behavior, with spread wings and folded coverts", () => {
    const glide = scene("flap-glide");
    for (const behavior of BEHAVIORS) {
      const { left, right, tail, puff } = scene(behavior);
      for (const wing of [left, right])
        for (const joint of ["arm", "span", "hand", "fan"] as const)
          expect(wing[joint]("rest"), `${behavior}: ${joint}`).toBeCloseTo(glide.right[joint](2.4));
      expect(tail.width("rest")).toBeCloseTo(1);
      expect(puff("rest")).toBeLessThan(0.3);
    }
  });

  it("FR-008: the juvenile is streaked lengthwise, the others are barred across", () => {
    for (const morph of MORPHS) {
      const pose = poseOf(setup({ morph }).frame);
      expect(pose.opacity(".rs-gk-streak", 0), morph).toBe(morph === "juvenile" ? 1 : 0);
      expect(pose.opacity(".rs-gk-cross", 0), morph).toBe(morph === "juvenile" ? 0 : 1);
      for (const [from, to] of pose.strokes(".rs-gk-streak", "rest") as [Point, Point][]) {
        expect(to[0]).toBe(from[0]);
        expect(to[1] - from[1]).toBeGreaterThan(2);
      }
      // Every bar runs from one side to the other at one height
      for (const bar of pose.strokes(".rs-gk-cross", "rest")) {
        const [from, to] = [bar[0], bar.at(-1)] as [Point, Point];
        expect(to[1]).toBe(from[1]);
        expect(from[0] + to[0]).toBeCloseTo(100, 5);
      }
    }
  });

  it("FR-009, FR-011: gray bars without rust in the adult, white coverts, yellow feet and eyes", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["mark", "bar", "tail", "wing"]) {
      const [red, , blue] = channels(color("normal", name));
      expect(Math.abs(red - blue), name).toBeLessThan(0x18);
    }
    for (const morph of MORPHS) {
      expect(lightness(color(morph, "covert"))).toBeGreaterThan(lightness(color(morph, "wing")));
      for (const name of ["iris", "gold"]) {
        const [red, green, blue] = channels(color(morph, name));
        expect(Math.min(red, green)).toBeGreaterThan(blue + 0x40);
      }
    }
    expect(lightness(color("white", "cap"))).toBeGreaterThan(lightness(color("normal", "body")));
    expect(lightness(color("normal", "cap"))).toBeLessThan(lightness(color("juvenile", "cap")));
  });

  it("the white form keeps a dark, wider edge and dark flight feathers for a white page", () => {
    const { frame } = setup({ morph: "white" });
    const light = (name: string) => lightness(frame.style.getPropertyValue(`--rs-${name}`));
    expect(light("edge")).toBeLessThan(light("body") - 300);
    expect(light("wing")).toBeLessThan(light("body") - 150);
    const width = (morph: (typeof MORPHS)[number]) => {
      const pose = poseOf(setup({ morph }).frame);
      return Number(pose.value(pose.all(".rs-gk-q")[0] as Element, "stroke-width", 0));
    };
    expect(width("white")).toBeCloseTo(2 * width("normal"));
  });

  it("FR-010: mono closes the outline in ink and cuts out the pattern", () => {
    for (const morph of MORPHS) {
      const { style } = setup({ morph, variant: "mono" }).frame;
      const ink = ["body", "wing", "edge", "bar", "cap", "throat", "gold", "bill"];
      for (const name of ink) {
        expect(style.getPropertyValue(`--rs-${name}`), name).toBe("var(--rs-ink)");
      }
      for (const name of ["mark", "brow", "tail", "covert", "hem", "iris"]) {
        expect(style.getPropertyValue(`--rs-${name}`), name).toBe("var(--rs-paper)");
      }
    }
    const { frame } = setup();
    const pose = poseOf(frame);
    // The paper edge of the body is open at the end, so that the tail stays joined to it.
    const ends = pose.strokes(".rs-gk-hem", "rest").map((side) => side.at(-1) as Point);
    expect(ends).toHaveLength(2);
    expect((ends[1]?.[0] ?? 0) - (ends[0]?.[0] ?? 0)).toBeGreaterThan(2);
    // The white coverts have a rim of ink, so that they join the body and the tail.
    for (const covert of pose.all(".rs-gk-cov"))
      expect(pose.value(covert, "stroke", 0)).toBe(frame.style.getPropertyValue("--rs-edge"));
  });
});
