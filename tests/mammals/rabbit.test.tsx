import { describe, expect, it } from "vitest";
import { RABBIT_INFO, RabbitSpinner } from "../../src/mammals/rabbit";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/039-rabbit/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RabbitSpinner);
const MORPHS = ["chestnut", "orange", "black", "blue", "himalayan", "ruby-eyed-white"] as const;

type Point = [number, number];
/** An affine transform, in the order of CSS `matrix()`. */
type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];

const STILL: Matrix = [1, 0, 0, 1, 0, 0];

/** The transform that does `n` first and `m` after it. */
function times(m: Matrix, n: Matrix): Matrix {
  return [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5],
  ];
}

const moved = (x: number, y: number): Matrix => [1, 0, 0, 1, x, y];

/** One function of a transform, with its numbers. */
type Step = [name: string, args: number[]];

const parse = (transform: string): Step[] =>
  [...transform.matchAll(/(\w+)\(([^)]*)\)/g)].map(([, name = "", args = ""]) => [
    name,
    args.split(/[ ,]+/).map(Number.parseFloat),
  ]);

function matrix(steps: Step[]): Matrix {
  return steps.reduce<Matrix>((all, [name, [x = 0, y, z = 0]]) => {
    const turn = (x * Math.PI) / 180;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    if (name === "translate") return times(all, moved(x, y ?? 0));
    if (name === "translateX") return times(all, moved(x, 0));
    if (name === "scale") return times(all, [x, 0, 0, y ?? x, 0, 0]);
    if (name === "scaleX") return times(all, [x, 0, 0, 1, 0, 0]);
    if (name === "rotate") {
      const about = times(moved(y ?? 0, z), [cos, sin, -sin, cos, 0, 0]);
      return times(all, times(about, moved(-(y ?? 0), -z)));
    }
    throw new Error(`${name} is not known here`);
  }, STILL);
}

/** The last value of a property outside keyframes on an element (no two rules of this species compete). */
function declared(element: Element, css: string, property: string): string | undefined {
  const rules = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g, "");
  return [...rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selectors = ""]) => element.matches(selectors.trim()))
    .flatMap(([, , body = ""]) => new RegExp(`(?:^|;)${property}:([^;]+)`).exec(body)?.[1] ?? [])
    .at(-1);
}

/** `ease-in-out`: how far a motion has come after a part `t` of the time. */
function easeInOut(t: number): number {
  let [low, high] = [0, 1];
  for (let i = 0; i < 24; i++) {
    const s = (low + high) / 2;
    if (3 * (1 - s) ** 2 * s * 0.42 + 3 * (1 - s) * s * s * 0.58 + s ** 3 < t) low = s;
    else high = s;
  }
  return 3 * (1 - low) * low * low + low ** 3;
}

/**
 * The own transform of an element at a time in seconds: that of the motion the cascade leaves on it, whatever
 * its name and period, or the one it has without motion. Both ends of a cycle are read as they are written.
 */
function transformAt(element: Element, css: string): (seconds: number) => Matrix {
  const placed = matrix(parse(element.getAttribute("transform") ?? ""));
  const [x = 0, y = 0] = (declared(element, css, "transform-origin") ?? "")
    .split(" ")
    .map((length) => Number.parseFloat(length) || 0);
  const about = (steps: Step[]) => times(times(moved(x, y), matrix(steps)), moved(-x, -y));
  const motion = appliedMotion(element, css);
  if (!motion) {
    const still = times(placed, about(parse(declared(element, css, "transform") ?? "")));
    return () => still;
  }
  const eased = new RegExp(`:${motion.name} calc[^;}]*ease-in-out`).test(css);
  const steps = [...keyframes(css, motion.name).matchAll(/([\d.%,]+)\{transform:([^}]*)\}/g)]
    .flatMap(([, stops = "", value = ""]) =>
      stops.split(",").map((stop) => ({ at: Number.parseFloat(stop) / 100, is: parse(value) })),
    )
    .sort((a, b) => a.at - b.at);
  return (seconds) => {
    const cycles = (seconds - motion.delay) / motion.seconds;
    const time = cycles > 1 ? cycles % 1 || 1 : cycles;
    const next = steps.findIndex((step) => step.at >= time);
    const [a, b] = [steps[Math.max(next - 1, 0)], steps[next]];
    if (!a || !b) throw new Error(`${motion.name} has no keyframe at ${time}`);
    const line = a.at === b.at ? 1 : (time - a.at) / (b.at - a.at);
    const part = eased ? easeInOut(line) : line;
    return about(
      a.is.map(([name, args], i) => {
        const [other, to] = b.is[i] ?? [];
        if (other !== name) throw new Error(`${motion.name} changes its functions at ${time}`);
        return [name, args.map((arg, j) => arg + ((to?.[j] ?? Number.NaN) - arg) * part)];
      }),
    );
  };
}

/** Where a part is in the frame at a time, with every group around it. */
function follow(part: Element, css: string): (seconds: number) => Matrix {
  const chain: ((seconds: number) => Matrix)[] = [];
  for (let e: Element | null = part; e && e.tagName !== "svg"; e = e.parentElement) {
    chain.push(transformAt(e, css));
  }
  return (seconds) => chain.reduce<Matrix>((all, at) => times(at(seconds), all), STILL);
}

const CYCLE = { binky: 3, "stand-up": 3.6 } as const;
type Behavior = keyof typeof CYCLE;

/** The artwork without the rim that is drawn under it. */
const drawn = (frame: HTMLElement, selector: string) =>
  [...frame.querySelectorAll(selector)].filter((part) => !part.closest(".rs-rt-edge"));

/**
 * The rabbit in motion, as it is rendered. Points are given in the drawing of the part and come back in the
 * coordinates of the figure, whose ground is at y 93. The times are those of the cycle, 0 to 1.
 */
function animal(behavior: Behavior) {
  const { frame, css } = setup({ behavior });
  const [a = 1, , , , e = 0, f = 0] = matrix(
    parse(frame.querySelector("svg g")?.getAttribute("transform") ?? ""),
  );
  const figure: Matrix = [1 / a, 0, 0, 1 / a, -e / a, -f / a];
  const only = (selector: string) => {
    const [part, ...more] = drawn(frame, selector);
    if (!part || more.length > 0) throw new Error(`${selector} is not one part`);
    const at = follow(part, css);
    return (time: number) => times(figure, at(time * CYCLE[behavior]));
  };
  const point = (selector: string, [x, y]: Point) => {
    const at = only(selector);
    return (time: number): Point => {
      const m = at(time);
      return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
    };
  };
  /** The turn of a part in the frame, against the one it is drawn with. */
  const angle = (selector: string) => {
    const at = only(selector);
    const [ra, rb] = at(0);
    return (time: number) => {
      const [ma, mb] = at(time);
      return (Math.atan2(mb * ra - ma * rb, ma * ra + mb * rb) * 180) / Math.PI;
    };
  };
  return {
    frame,
    css,
    /** The figure in the frame */
    place: (value: number, axis: "x" | "y") => value * a + (axis === "x" ? e : f),
    toes: point(".rs-rt-c .rs-rt-pt", [52, 93]),
    heel: point(".rs-rt-c .rs-rt-pt", [75, 93]),
    farToes: point(".rs-rt-c .rs-rt-ff", [52, 93]),
    farHeel: point(".rs-rt-c .rs-rt-ff", [75, 93]),
    paw: point(".rs-rt-l2 .rs-rt-pt", [40, 93]),
    farPaw: point(".rs-rt-l2 .rs-rt-ff", [40, 93]),
    ears: [
      point(".rs-rt-e1 .rs-rt-pt", [35.4, 22]),
      point(".rs-rt-e2 .rs-rt-pt", [35.4, 22]),
    ] as const,
    earTurns: [angle(".rs-rt-e1 .rs-rt-pt"), angle(".rs-rt-e2 .rs-rt-pt")] as const,
    trunk: angle(".rs-rt-t > .rs-rt-f"),
    head: angle(".rs-rt-h > g > .rs-rt-f"),
    crown: point(".rs-rt-h > g > .rs-rt-f", [32, 43]),
    tail: angle(".rs-rt-r > .rs-rt-lt"),
    eye: point(".rs-rt-y > .rs-rt-eye", [28.6, 53]),
    nose: point(".rs-rt-n > .rs-rt-in", [16, 58.5]),
    /** How far the far eye is open; less than 0 if it is mirrored */
    farEye: (() => {
      const [left, right] = [
        point(".rs-rt-o > .rs-rt-eye", [21, 53]),
        point(".rs-rt-o > .rs-rt-eye", [22, 53]),
      ];
      return (time: number) => {
        const [l, r] = [left(time), right(time)];
        return (Math.sign(r[0] - l[0]) * Math.hypot(r[0] - l[0], r[1] - l[1])) / 1.15;
      };
    })(),
  };
}

const MOVES = Array.from({ length: 301 }, (_, i) => i / 300);
/** The ground of the artwork. */
const GROUND = 93;

describe("Rabbit", () => {
  describeSpinnerContract(RabbitSpinner, RABBIT_INFO, {
    spec: "039-rabbit",
    scientificName: "Oryctolagus cuniculus",
    behaviors: { binky: 3, "stand-up": 3.6 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "light",
    sameColorAs: { "ruby-eyed-white": "himalayan" },
  });

  it("FR-001 to FR-004, FR-009: two ears, two forelegs, two hind legs, one tail, and nothing unknown", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of drawn(frame, "path,ellipse,circle,line,polygon,rect,use")) {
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
    expect(drawn(frame, ".rs-rt-e1,.rs-rt-e2")).toHaveLength(2);
  });

  it("FR-003: three lines, for four toes, on the near forepaw and the near hind foot", () => {
    const { frame } = setup();
    const toes = drawn(frame, ".rs-rt-ln").map(
      (line) => line.getAttribute("d")?.match(/M[\d.]+ 92V[\d.]+/g)?.length ?? 0,
    );
    expect(toes.filter(Boolean)).toEqual([3, 3]);
  });

  it("FR-002: both ends of both motions are the pose every part has without motion", () => {
    for (const behavior of ["binky", "stand-up"] as const) {
      const { frame, css } = setup({ behavior });
      const still = css.replace(/animation:[^;}]*/g, "");
      for (const shape of frame.querySelectorAll("svg path,svg ellipse,svg circle")) {
        const rest = follow(shape, still)(0);
        const at = follow(shape, css);
        for (const time of [0, CYCLE[behavior]]) {
          at(time).forEach((value, i) => {
            const name = `${shape.parentElement?.getAttribute("class")} of ${behavior} at ${time}`;
            expect(Math.abs(value - (rest[i] ?? Number.NaN)), name).toBeLessThan(0.02);
          });
        }
      }
      // The far eye is shut in it
      expect(animal(behavior).farEye(0)).toBe(0);
    }
  });

  /** Which keyframes move which part. The key is the class of the part, the value ends the keyframes name. */
  const JOINTS = {
    binky: {
      j: "bj", // the whole rabbit
      t: "bt", // trunk
      h: "bh", // head
      l1: "bf", // foreleg
      l2: "bw", // forepaw
      a: "ba", // hip
      k: "bb", // knee
      c: "bc", // heel
      e1: "be", // near ear
      e2: "bg", // far ear
      r: "bs", // tail
      y: "by", // face
      n: "by", // nose
      q: "bq", // far hind leg
      o: "bo", // far eye
    },
    "stand-up": {
      j: "uj",
      t: "ut",
      h: "uh",
      l1: "uf",
      l2: "uw",
      a: "ua",
      k: "ub",
      c: "uc",
      e1: "ue",
      e2: "ug",
    },
  } as const;

  it("FR-005, FR-008, FR-013: every joint has its own motion, once per cycle, and nothing else moves", () => {
    for (const behavior of ["binky", "stand-up"] as const) {
      const { frame, css } = setup({ behavior });
      const joints: Record<string, string> = JOINTS[behavior];
      const seen = new Set<string>();
      for (const element of frame.querySelectorAll("svg, svg *")) {
        const part = [...element.classList]
          .map((name) => name.replace("rs-rt-", ""))
          .find((name) => name in joints);
        if (part) seen.add(part);
        expect(appliedMotion(element, css), `${element.getAttribute("class")}`).toEqual(
          part && { name: `rs-rt-${joints[part]}`, seconds: CYCLE[behavior], delay: 0 },
        );
      }
      expect([...seen].sort()).toEqual(Object.keys(joints).sort());
    }
  });

  it("the rim stays under the shapes it belongs to", () => {
    for (const behavior of ["binky", "stand-up"] as const) {
      const { frame, css } = setup({ behavior });
      const places = (shapes: Element[]) =>
        shapes.map((shape) => {
          const at = follow(shape, css);
          return JSON.stringify([
            shape.getAttribute("d"),
            ...[0.3, 0.44, 0.6].map((time) => at(time * CYCLE[behavior])),
          ]);
        });
      const shapes = places(drawn(frame, "path,ellipse"));
      const rim = places([...frame.querySelectorAll(".rs-rt-edge path,.rs-rt-edge ellipse")]);
      expect(rim.length).toBeGreaterThan(15);
      for (const place of rim) expect(shapes).toContain(place);
    }
  });

  it("FR-005: the forefeet leave first, then both hind feet; the forefeet land first", () => {
    const { toes, farToes, paw, farPaw, trunk } = animal("binky");
    const off = (foot: (time: number) => Point) =>
      MOVES.filter((time) => foot(time)[1] < GROUND - 1);
    const [fore, farFore, hind, farHind] = [off(paw), off(farPaw), off(toes), off(farToes)];
    for (const [front, back] of [
      [fore, hind],
      [farFore, farHind],
    ] as const) {
      expect(front[0]).toBeLessThan((back[0] ?? 0) - 0.02);
      expect(front.at(-1)).toBeLessThan(back.at(-1) ?? 0);
    }
    // One jump: no foot comes down in between
    for (const at of [fore, farFore, hind, farHind]) {
      expect(at).toHaveLength(Math.round(((at.at(-1) ?? 0) - (at[0] ?? 0)) * 300) + 1);
    }
    // High enough to see the gap in an icon: at one time every foot is far above the ground
    const lowest = MOVES.map((time) =>
      Math.max(...[toes, farToes, paw, farPaw].map((foot) => foot(time)[1])),
    );
    expect(Math.min(...lowest)).toBeLessThan(GROUND - 20);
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
    const { toes, heel, farToes, eye, nose, farEye, ears, earTurns, head, trunk, tail, crown } =
      animal("binky");
    const top = 1.31 / 3;
    // The face moves across the head, the nose further than the eye, and the far eye comes into view
    const across = (part: (time: number) => Point, time: number) => {
      const [x, y] = part(time);
      const [cx, cy] = crown(time);
      const turn = (-head(time) * Math.PI) / 180;
      return (x - cx) * Math.cos(turn) - (y - cy) * Math.sin(turn) - (part(0)[0] - crown(0)[0]);
    };
    expect(across(eye, top)).toBeGreaterThan(4);
    expect(across(nose, top)).toBeGreaterThan(across(eye, top) + 4);
    expect(farEye(top)).toBeGreaterThan(0.5);
    // Not in one step: it is seen half turned, on the way there and on the way back
    for (const [from, to] of [
      [1.02, 1.2],
      [1.41, 1.59],
    ] as const) {
      const half = MOVES.filter((time) => time > from / 3 && time < to / 3).filter((time) => {
        const part = across(eye, time) / across(eye, top);
        return part > 0.1 && part < 0.9;
      });
      expect(half.length).toBeGreaterThanOrEqual(5);
    }
    // The ears part to both sides of the head
    expect(earTurns[0](top) - earTurns[1](top)).toBeGreaterThan(40);
    expect(ears[1](top)[0]).toBeLessThan(crown(top)[0] - 15);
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
      expect(Math.abs(across(eye, time))).toBeLessThan(most);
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
    const up = MOVES.filter((time) => trunk(time) > 60);
    const held = ((up.at(-1) ?? 0) - (up[0] ?? 0)) * 3.6;
    expect(held).toBeGreaterThan(1.2);
    expect(up).toHaveLength(Math.round(((up.at(-1) ?? 0) - (up[0] ?? 0)) * 300) + 1);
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
    const face = (time: number) =>
      Math.hypot(eye(time)[0] - crown(time)[0], eye(time)[1] - crown(time)[1]);
    for (const time of MOVES) {
      expect(farEye(time)).toBe(0);
      expect(face(time)).toBeCloseTo(face(0), 3);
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

  it("SC-002: feet and ears stay inside the frame all the way", () => {
    for (const behavior of ["binky", "stand-up"] as const) {
      const { ears, toes, farToes, heel, farHeel, place } = animal(behavior);
      for (const time of MOVES) {
        for (const part of [...ears, toes, farToes, heel, farHeel]) {
          const [x, y] = part(time);
          // 1.2: half of the rim
          expect(place(x + 1.2, "x"), `right, ${behavior} at ${time}`).toBeLessThan(100);
          expect(place(x - 1.2, "x"), `left, ${behavior} at ${time}`).toBeGreaterThan(0);
          expect(place(y - 1.2, "y"), `top, ${behavior} at ${time}`).toBeGreaterThan(0);
        }
      }
    }
  });

  const token = (morph: (typeof MORPHS)[number], name: string, variant?: "mono") =>
    setup({ morph, variant }).frame.style.getPropertyValue(`--rs-${name}`);

  it("FR-011: only the Himalayan has dark points, and only it and the white have pink eyes", () => {
    expect(setup().css).toContain(".rs-rt-m-himalayan .rs-rt-ff{fill:var(--rs-point)}");
    for (const morph of MORPHS) {
      const point = token(morph, "point");
      if (morph === "himalayan") {
        expect(lightness(point)).toBeLessThan(lightness(token(morph, "body")) / 2);
      } else expect(point).toBe("var(--rs-body)");
      const [red, , blue] = [1, 3, 5].map((i) =>
        Number.parseInt(token(morph, "iris").slice(i, i + 2), 16),
      ) as [number, number, number];
      const pink = red > 200 && blue > 120;
      expect(pink, morph).toBe(morph === "himalayan" || morph === "ruby-eyed-white");
    }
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
