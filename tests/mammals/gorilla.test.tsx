import { describe, expect, it } from "vitest";
import { GORILLA_INFO, GorillaSpinner } from "../../src/mammals/gorilla";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup, stops } from "../helpers";

// The requirements in specs/046-gorilla/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GorillaSpinner);

type Point = [x: number, y: number];
type Pose = { turn: number; move: Point; squash: number };

const NUMBER = "(-?[\\d.]+)";

function pose(value: string): Pose {
  const read = (pattern: string) => new RegExp(pattern).exec(value)?.slice(1).map(Number) ?? [];
  const [turn = 0] = read(`rotate\\(${NUMBER}deg\\)`);
  const [x = 0, y = 0] = read(`translate\\(${NUMBER}px,${NUMBER}px\\)`);
  const [down = 0] = read(`translateY\\(${NUMBER}px\\)`);
  const [left = 0] = read(`translateX\\(${NUMBER}px\\)`);
  const [squash = 1] = read(`scaleY\\(${NUMBER}\\)`);
  return { turn, move: [x + left, y + down], squash };
}

/** The keyframes as poses in order of time (0 to 1). */
function timeline(css: string, name: string): ({ at: number } & Pose)[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, ...pose(value) })),
    )
    .sort((a, b) => a.at - b.at);
}

/** The pose at a time (0 to 1), in a straight line between two keyframes. */
function poseAt(css: string, name: string, time: number): Pose {
  const steps = timeline(css, name);
  const t = ((time % 1) + 1) % 1;
  const next = steps.findIndex((step) => step.at >= t);
  const b = steps[next];
  const a = steps[Math.max(0, next - 1)];
  if (!a || !b) throw new Error(`no pose of ${name} at ${time}`);
  const part = b.at === a.at ? 0 : (t - a.at) / (b.at - a.at);
  const mix = (from: number, to: number) => from + (to - from) * part;
  return {
    turn: mix(a.turn, b.turn),
    move: [mix(a.move[0], b.move[0]), mix(a.move[1], b.move[1])],
    squash: mix(a.squash, b.squash),
  };
}

function origin(css: string, part: string): Point {
  const [, x, y] =
    new RegExp(`\\.rs-gr-${part}\\{transform-origin:${NUMBER}px ${NUMBER}px`).exec(css) ?? [];
  expect(x, `transform-origin of ${part}`).toBeDefined();
  return [Number(x), Number(y)];
}

/** Moves a point with the parts that carry it, from the innermost to the outermost. */
function carry(css: string, point: Point, parts: [part: string, pose: Pose][]): Point {
  return parts.reduce<Point>(([x, y], [part, { turn, move }]) => {
    if (part === "r") return [x + move[0], y + move[1]];
    const [ox, oy] = origin(css, part);
    const angle = (turn * Math.PI) / 180;
    const [dx, dy] = [x - ox, y - oy];
    return [
      ox + move[0] + dx * Math.cos(angle) - dy * Math.sin(angle),
      oy + move[1] + dx * Math.sin(angle) + dy * Math.cos(angle),
    ];
  }, point);
}

// Where a hand and a foot touch the ground in the drawing: the knuckles and the ball of the foot.
const KNUCKLES: Point = [60.5, 91.5];
const SOLE: Point = [35, 92];
// The middle of the palm, and the tips of the middle fingers while they are open.
const PALM: Point = [60.5, 86];
const FINGERTIPS: Point = [60.5, 96];

/** How far the far arm is drawn in front of the near one. */
const FAR = 7;

/** A point of a hand, the knuckles unless told otherwise, at a time of the chest beating. */
function beatHand(css: string, side: "n" | "f", at: number, point = KNUCKLES): Point {
  const [x, y] = carry(css, point, [
    ["ha", poseAt(css, `rs-gr-${side}-ha`, at)],
    ["fo", poseAt(css, `rs-gr-${side}-fo`, at)],
    ["up", poseAt(css, `rs-gr-${side}-up`, at)],
  ]);
  return carry(
    css,
    [side === "f" ? x + FAR : x, y],
    [
      ["t", poseAt(css, "rs-gr-trunk", at)],
      ["r", poseAt(css, "rs-gr-root", at)],
    ],
  );
}

/** The points a path goes through, without the ones that only bend it. */
function anchors(d: string): Point[] {
  return [...d.matchAll(/[MC]([^A-Z]+)/g)].map(([, numbers = ""]) => {
    const [x = 0, y = 0] = (numbers.match(/-?[\d.]+/g) ?? []).slice(-2).map(Number);
    return [x, y];
  });
}

/** Whether a point lies inside the polygon (its corners in the order of the clock). */
const inside = ([x, y]: Point, corners: Point[]) =>
  corners.every(([ax, ay], i) => {
    const [bx, by] = corners[(i + 1) % corners.length] ?? [ax, ay];
    return (bx - ax) * (y - ay) - (by - ay) * (x - ax) > 0;
  });

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("Western lowland gorilla", () => {
  describeSpinnerContract(GorillaSpinner, GORILLA_INFO, {
    spec: "046-gorilla",
    scientificName: "Gorilla gorilla",
    behaviors: { "chest-beat": 5, "knuckle-walk": 2 },
    morphs: ["silverback", "female", "albino"],
    primary: "body",
    secondary: "silver",
  });

  it("FR-001, FR-002, FR-010: two arms, two legs, one face with two eyes, and nothing else", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of frame.querySelectorAll("path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-gr-g": 1,
      "rs-gr-f": 2 * 2 + 2 * 2 + 3, // the parts of the limbs, the trunk, its front, the head
      "rs-gr-f rs-gr-cv": 1, // the side of the trunk that hides the far shoulder on the ground
      "rs-gr-p": 1, // the chest
      "rs-gr-f rs-gr-x": 1, // the crest
      "rs-gr-s": 1, // the saddle
      "rs-gr-s rs-gr-fl": 2, // and its hair on the thighs
      "rs-gr-c": 1, // the crown
      "rs-gr-k": 2 + 2, // the feet, the face and the ear
      "rs-gr-k rs-gr-hh": 2, // the palms
      "rs-gr-k rs-gr-bt": 2,
      "rs-gr-fg": 2,
      "rs-gr-fg rs-gr-tb": 2, // the thumbs
      "rs-gr-fg rs-gr-hf": 2, // the edge of the hands in mono
      "rs-gr-ln": 2 + 2 + 1 + 1, // between the fingers and the toes, the nose and the mouth, the chest
      "rs-gr-ln rs-gr-al": 4,
      "rs-gr-br": 1,
      "rs-gr-hm": 1,
      "rs-gr-hm rs-gr-x": 1,
      "rs-gr-e": 2,
    });
  });

  it("FR-003: the arm is longer than the leg, and the shoulder higher than the hip", () => {
    const { css } = setup();
    const long = (...parts: string[]) =>
      parts.slice(1).reduce((sum, part, i) => {
        return sum + distance(origin(css, parts[i] ?? ""), origin(css, part));
      }, 0);
    expect(long("up", "fo", "ha")).toBeGreaterThan(long("th", "sk", "ft") * 1.1);
    expect(origin(css, "t")[1] - origin(css, "up")[1]).toBeGreaterThan(10);
  });

  it("FR-004: the fingers are curled on the ground and open at the chest; four of them and four toes show", () => {
    const { frame, css } = setup();
    for (const fingers of frame.querySelectorAll(".rs-gr-fg:not(.rs-gr-tb)")) {
      expect(fingers.getAttribute("d")?.match(/M/g)).toHaveLength(4);
    }
    // The thumb comes out with them
    expect(css).toMatch(/\.rs-gr-tb\{[^}]*transform:scaleX\(0\)\}/);
    expect(css).toMatch(/\.rs-gr-tb\{animation:rs-gr-open /);
    const thumb = keyframes(css, "rs-gr-open");
    expect(stops(thumb, "transform:scaleX(0)")).toEqual([0, 19, 86, 100]);
    expect(stops(thumb, "transform:scaleX(1)")).toEqual([29, 77]);
    const [, rest] = /\.rs-gr-fg\{[^}]*transform:scaleY\(([\d.]+)\)/.exec(css) ?? [];
    expect(Number(rest)).toBeLessThan(0.5);
    const steps = timeline(css, "rs-gr-fing");
    for (const { at, squash } of steps) {
      // Down until the hands have left the ground, and again when they come back
      if (at <= 0.18 || at >= 0.88) expect(squash).toBe(Number(rest));
      if (at >= 0.3 && at <= 0.76) expect(squash).toBe(1);
    }
    expect(poseAt(css, "rs-gr-fing", 0.5).squash).toBe(1);
    expect(css).not.toMatch(/knuckle-walk[^{]*rs-gr-fg/);
  });

  it("FR-005: it stands up from the hands, and the feet do not move while it does", () => {
    const { frame, css } = setup();
    const trunk = timeline(css, "rs-gr-trunk");
    const up = Math.min(...trunk.map((step) => step.turn));
    expect(up).toBeLessThan(-35);
    expect(up).toBeGreaterThan(-60);
    for (let at = 0; at <= 1; at += 0.01) {
      const foot = carry(css, SOLE, [
        ["ft", poseAt(css, "rs-gr-b-ft", at)],
        ["sk", poseAt(css, "rs-gr-b-sk", at)],
        ["th", poseAt(css, "rs-gr-b-th", at)],
        ["r", poseAt(css, "rs-gr-root", at)],
      ]);
      expect(distance(foot, SOLE), `the foot at ${at}`).toBeLessThan(0.15);
    }
    // Both feet share these keyframes, without a delay
    for (const part of ["th", "sk", "ft"]) {
      const legs = [...frame.querySelectorAll(`.rs-gr-${part}`)];
      expect(legs.map((leg) => appliedMotion(leg, css))).toEqual(
        legs.map(() => ({ name: `rs-gr-b-${part}`, seconds: 5, delay: 0 })),
      );
    }
  });

  it("FR-006: eight beats in turn, one hand at the chest while the other is away from it", () => {
    const { frame, css } = setup();
    /** The outline of the chest and the height of the chin while the animal stands. */
    const front = (at: number) => {
      const body: [string, Pose][] = [
        ["t", poseAt(css, "rs-gr-trunk", at)],
        ["r", poseAt(css, "rs-gr-root", at)],
      ];
      const path = frame.querySelector(".rs-gr-p");
      const placed = path?.closest("[transform]")?.getAttribute("transform") ?? "";
      const [turn = 0, x = 0, y = 0, dx = 0, dy = 0] = (placed.match(/-?[\d.]+/g) ?? []).map(
        Number,
      );
      // It is drawn as it is seen upright, and turned back into the trunk about the hip
      expect([x, y]).toEqual(origin(css, "t"));
      const corners = anchors(path?.getAttribute("d") ?? "").map(([px, py]) =>
        carry(css, [px + dx, py + dy], [["t", { turn, move: [0, 0], squash: 1 }], ...body]),
      );
      const face = [...frame.querySelectorAll(".rs-gr-h .rs-gr-k")][0]?.getAttribute("d") ?? "";
      const head: [string, Pose][] = [["h", poseAt(css, "rs-gr-head", at)], ...body];
      return {
        chest: corners.slice(0, -1),
        chin: Math.max(...anchors(face).map((point) => carry(css, point, head)[1])),
      };
    };
    const upright = timeline(css, "rs-gr-n-fo").filter((step) => step.at >= 0.3 && step.at < 0.7);
    expect(upright).toHaveLength(8);
    const { chest, chin } = front(0.5);
    /** The hand lies flat on the chest: its palm and its fingertips are inside the outline. */
    const lands = (side: "n" | "f", at: number) => {
      for (const point of [PALM, FINGERTIPS]) {
        const hand = beatHand(css, side, at, point);
        expect(inside(hand, chest), `${side} at ${at}: ${hand}`).toBe(true);
        // Half a hand and a gap below the chin
        expect(hand[1], `${side} at ${at}`).toBeGreaterThan(chin + 7);
      }
    };
    const [left, right] = [Math.min(...chest.map(([x]) => x)), Math.max(...chest.map(([x]) => x))];
    upright.forEach(({ at }, i) => {
      const [on, away] = i % 2 === 0 ? (["n", "f"] as const) : (["f", "n"] as const);
      lands(on, at);
      // The other one is thrown up and out to its own side, clear of the chest
      const hand = beatHand(css, away, at);
      if (away === "n") expect(hand[0], `beat ${i + 1}`).toBeLessThan(left - 20);
      else expect(hand[0], `beat ${i + 1}`).toBeGreaterThan(right + 20);
      expect(hand[1], `beat ${i + 1}`).toBeLessThan(beatHand(css, on, at)[1] - 10);
    });
    // About four beats in a second, far slower than the animal
    const seconds = ((upright[1]?.at ?? 0) - (upright[0]?.at ?? 0)) * 5;
    expect(seconds).toBeGreaterThanOrEqual(0.2);
    expect(seconds).toBeLessThanOrEqual(0.3);
    // Afterwards both rest at the chest
    for (const side of ["n", "f"] as const) {
      expect(distance(beatHand(css, side, 0.7), beatHand(css, side, 0.76))).toBeLessThan(0.01);
      lands(side, 0.7);
      lands(side, 0.76);
    }
  });

  it("FR-005, FR-007: the knuckles carry weight until it rises, and come down on the same place", () => {
    const { css } = setup();
    for (const side of ["n", "f"] as const) {
      const place: Point = [KNUCKLES[0] + (side === "f" ? FAR : 0), KNUCKLES[1]];
      for (const at of [0, 0.11, 0.18, 0.88, 0.92, 0.99, 1]) {
        expect(distance(beatHand(css, side, at), place), `${side} at ${at}`).toBeLessThan(0.3);
      }
      for (const at of [0.24, 0.3, 0.5, 0.76, 0.82]) {
        expect(beatHand(css, side, at)[1], `${side} at ${at}`).toBeLessThan(KNUCKLES[1] - 10);
      }
    }
  });

  it("FR-005, FR-006: the chest turns to the viewer while it stands, and the far arm comes before it", () => {
    const { frame, css } = setup();
    expect(css).toMatch(/\.rs-gr-ch\{[^}]*transform:scaleX\(0\)\}/);
    expect(css).toMatch(/\.rs-gr-ch\{animation:rs-gr-open /);
    const chest = keyframes(css, "rs-gr-open");
    expect(stops(chest, "transform:scaleX(0)")).toEqual([0, 19, 86, 100]);
    expect(stops(chest, "transform:scaleX(1)")).toEqual([29, 77]);
    const cover = keyframes(css, "rs-gr-cover");
    expect(stops(cover, "transform:scale(1)")).toEqual([0, 19, 86, 100]);
    expect(stops(cover, "transform:scale(0)")).toEqual([29, 77]);
    // The order of drawing: the chest, the far hand, the side of the trunk, the near hand
    const [far, near] = [...frame.querySelectorAll(".rs-gr-ha")];
    const order = [
      frame.querySelector(".rs-gr-p"),
      far,
      frame.querySelector(".rs-gr-cv"),
      near,
    ] as Element[];
    const all = [...frame.querySelectorAll("*")];
    const places = order.map((element) => all.indexOf(element));
    expect(places).toEqual([...places].sort((a, b) => a - b));
    expect(places[0]).toBeGreaterThan(0);
    // The far arm is placed as far forward as these tests reckon
    expect(far?.closest(".rs-gr-far")?.getAttribute("transform")).toBe(`translate(${FAR} 0)`);
  });

  it("FR-008: in the walk a hand or foot that is down stays on the ground marks, two thirds of the stride", () => {
    const { frame, css } = setup({ behavior: "knuckle-walk" });
    const speed = -(timeline(css, "rs-gr-w-g").at(-1)?.move[0] ?? 0);
    expect(speed).toBeGreaterThan(20);
    // The marks repeat after the way they make in one cycle
    const marks = frame.querySelector(".rs-gr-g")?.getAttribute("d") ?? "";
    const period = [...marks.slice(marks.indexOf("h")).matchAll(/(?:h|m)([\d.]+)/g)]
      .slice(0, 6)
      .reduce((sum, [, x]) => sum + Number(x), 0);
    expect(period).toBeCloseTo(speed, 1);

    /** The bob and the rock of the body: between two poses and back, as a cosine, twice in a stride. */
    const sway = (part: string, name: string, t: number): Pose => {
      const motion = appliedMotion(frame.querySelector(part) as Element, css);
      expect(motion).toMatchObject({ name, seconds: 1 });
      const time = 2 * t - (motion?.delay ?? 0);
      return poseAt(css, name, (1 - Math.cos(2 * Math.PI * time)) / 4);
    };

    const [near, far] = [0, 1].map((side) => {
      // The far limbs are drawn first
      const limb = (part: string) => {
        const element = [...frame.querySelectorAll(`.rs-gr-${part}`)][1 - side] as Element;
        const motion = appliedMotion(element, css);
        expect(motion?.seconds).toBe(2);
        return { name: motion?.name ?? "", ahead: -(motion?.delay ?? 0) / 2 };
      };
      const root = (t: number): [string, Pose][] => [["r", sway(".rs-gr-r", "rs-gr-w-root", t)]];
      const at = (part: string, t: number): [string, Pose] => {
        const { name, ahead } = limb(part);
        return [part, poseAt(css, name, t + ahead)];
      };
      const trunk = (t: number): [string, Pose] => ["t", sway(".rs-gr-t", "rs-gr-w-tr", t)];
      return {
        hand: (t: number) =>
          carry(css, KNUCKLES, [at("ha", t), at("fo", t), at("up", t), trunk(t), ...root(t)]),
        foot: (t: number) => carry(css, SOLE, [at("ft", t), at("sk", t), at("th", t), ...root(t)]),
      };
    });
    if (!near || !far) throw new Error("two sides");

    const N = 100;
    /** For each hundredth of the stride, whether the limb stands. */
    const standing = (limb: (t: number) => Point, ground: number) => {
      const way = (i: number) => (limb(i / N)[0] - limb((i + 1) / N)[0]) * N;
      const down = Array.from({ length: N }, (_, i) => limb(i / N)[1] > ground - 0.8 && way(i) > 0);
      down.forEach((_, i) => {
        // Between coming down and lifting off
        if (![-2, -1, 0, 1, 2].every((j) => down.at((i + j) % N))) return;
        expect(way(i), `the speed over the ground at ${i} %`).toBeGreaterThan(speed * 0.85);
        expect(way(i), `the speed over the ground at ${i} %`).toBeLessThan(speed * 1.15);
      });
      return down;
    };
    const steps = {
      nearHand: standing(near.hand, KNUCKLES[1]),
      farHand: standing(far.hand, KNUCKLES[1]),
      nearFoot: standing(near.foot, SOLE[1]),
      farFoot: standing(far.foot, SOLE[1]),
    };
    for (const [name, down] of Object.entries(steps)) {
      const share = down.filter(Boolean).length / N;
      expect(share, name).toBeGreaterThan(0.57);
      expect(share, name).toBeLessThan(0.72);
    }
    /** When the limb comes down, as a part of the stride. */
    const landing = (down: boolean[]) => down.findIndex((d, i) => d && !down.at(i - 1)) / N;
    const apart = (a: number, b: number) => {
      const gap = Math.abs(a - b) % 1;
      return Math.min(gap, 1 - gap);
    };
    // Diagonal pairs come down together, half a stride apart
    expect(apart(landing(steps.nearHand), landing(steps.farFoot))).toBeLessThanOrEqual(0.06);
    expect(apart(landing(steps.farHand), landing(steps.nearFoot))).toBeLessThanOrEqual(0.06);
    expect(apart(landing(steps.nearHand), landing(steps.farHand))).toBeGreaterThan(0.44);
    // There is always a hand and a foot on the ground
    for (let i = 0; i < N; i++) {
      expect(steps.nearHand[i] || steps.farHand[i], `a hand at ${i} %`).toBe(true);
      expect(steps.nearFoot[i] || steps.farFoot[i], `a foot at ${i} %`).toBe(true);
    }
  });

  it("FR-009: the marks on the ground are there in the walk only", () => {
    const { css } = setup();
    expect(css).toMatch(/\.rs-gr-g\{[^}]*display:none\}/);
    expect(css).toMatch(/\.rs-gr-b-knuckle-walk \.rs-gr-g\{display:inline\}/);
  });

  it("FR-011: only the crest, the height of the crown, the saddle's edge and the size differ in the female", () => {
    const { css } = setup();
    const rules = [...css.matchAll(/\.rs-gr-m-(\w+) ([^{]+)\{([^}]*)\}/g)].map((m) => m.slice(1));
    expect(rules).toEqual([
      ["female", ".rs-gr-x", "display:none"],
      ["female", ".rs-gr-c", expect.stringMatching(/^transform:scale\(\.\d+,\.\d+\)$/)],
      ["female", ".rs-gr-a", expect.stringMatching(/scale\(\.\d+\)$/)],
    ]);
  });

  it("FR-011, FR-012: the colors of the three, and what mono cuts out", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const silverback = { morph: "silverback" } as const;
    expect(lightness(token(silverback, "silver"))).toBeGreaterThan(
      2 * lightness(token(silverback, "body")),
    );
    expect(token({ morph: "female" }, "silver")).toBe("var(--rs-body)");
    // White hair, pink skin, blue eyes
    const albino = { morph: "albino" } as const;
    expect(Math.min(...channels(token(albino, "body")))).toBeGreaterThan(0xb0);
    const [red, green, blue] = channels(token(albino, "skin"));
    expect(red).toBeGreaterThan(Math.max(green, blue) + 40);
    const [r, , b] = channels(token(albino, "eye"));
    expect(b).toBeGreaterThan(r + 40);
    const mono = { variant: "mono" } as const;
    const [ink, paper] = [token(mono, "body"), token(mono, "eye")];
    expect(ink).not.toBe(paper);
    for (const name of ["far", "crown", "silver", "chest", "skin", "farskin", "ground"]) {
      expect(token(mono, name)).toBe(ink);
    }
    for (const name of ["line", "hem"]) expect(token(mono, name)).toBe(paper);
  });
});
