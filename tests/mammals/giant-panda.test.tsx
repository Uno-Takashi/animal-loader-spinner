import { describe, expect, it } from "vitest";
import { GIANT_PANDA_INFO, GiantPandaSpinner } from "../../src/mammals/giant-panda";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/045-giant-panda/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GiantPandaSpinner);

type Point = [x: number, y: number];
interface Pose {
  x: number;
  y: number;
  turn: number;
}

const between = (a: number, b: number, share: number) => a + (b - a) * share;

/** The keyframes as a list of times (0 to 1) and declarations, in order of time. */
function timeline(css: string, name: string): { at: number; value: string }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value })),
    )
    .sort((a, b) => a.at - b.at);
}

function parsePose(value: string): Pose {
  const [, x = "0", y = "0"] = /translate\((-?[\d.]+)(?:px)?,(-?[\d.]+)(?:px)?\)/.exec(value) ?? [];
  return { x: Number(x), y: Number(y), turn: Number(/rotate\((-?[\d.]+)/.exec(value)?.[1] ?? 0) };
}

/** The pose of keyframes at a time, as linear motion passes through it. */
function poseAt(css: string, name: string, at: number): Pose {
  const steps = timeline(css, name);
  const next = steps.findIndex((step) => step.at >= at - 1e-9);
  const [a, b] = [steps[Math.max(next - 1, 0)], steps[next]];
  if (!a || !b) throw new Error(`${name} has no pose at ${at}`);
  const [from, to] = [parsePose(a.value), parsePose(b.value)];
  const share = b.at === a.at ? 1 : (at - a.at) / (b.at - a.at);
  return {
    x: between(from.x, to.x, share),
    y: between(from.y, to.y, share),
    turn: between(from.turn, to.turn, share),
  };
}

function origin(css: string, name: string): Point {
  const found = new RegExp(`\\.rs-gp-${name}\\{transform-origin:([\\d.]+)px ([\\d.]+)px`).exec(css);
  if (!found) throw new Error(`no transform-origin for ${name}`);
  return [Number(found[1]), Number(found[2])];
}

function move([x, y]: Point, [cx, cy]: Point, pose: Pose): Point {
  const angle = (pose.turn * Math.PI) / 180;
  const [dx, dy] = [x - cx, y - cy];
  return [
    cx + dx * Math.cos(angle) - dy * Math.sin(angle) + pose.x,
    cy + dx * Math.sin(angle) + dy * Math.cos(angle) + pose.y,
  ];
}

const numbers = (text: string | null | undefined) => (text?.match(/-?[\d.]+/g) ?? []).map(Number);

/** Points along a path made of `M` and `C` with absolute coordinates. */
function curvePoints(d: string): Point[] {
  const n = numbers(d);
  const points: Point[] = [];
  for (let i = 0; i + 7 < n.length; i += 6) {
    const [x0 = 0, y0 = 0, x1 = 0, y1 = 0, x2 = 0, y2 = 0, x3 = 0, y3 = 0] = n.slice(i, i + 8);
    for (let t = 0; t < 1; t += 0.05) {
      const u = 1 - t;
      const [a, b, c, e] = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3];
      points.push([a * x0 + b * x1 + c * x2 + e * x3, a * y0 + b * y1 + c * y2 + e * y3]);
    }
  }
  return points;
}

function roundPoints(shape: Element): Point[] {
  const get = (name: string) => Number(shape.getAttribute(name));
  const [rx, ry] = shape.hasAttribute("r") ? [get("r"), get("r")] : [get("rx"), get("ry")];
  return Array.from({ length: 36 }, (_, i) => {
    const angle = (i * Math.PI) / 18;
    return [get("cx") + rx * Math.cos(angle), get("cy") + ry * Math.sin(angle)];
  });
}

type Part = "trunk" | "skull" | "ears" | "hind legs" | "paws";

/** How far an ear stands off the skull: `rotate(a) scaleY(s) rotate(-a)` about its root. */
function foldEar(points: Point[], css: string, name: string, at: number): Point[] {
  const steps = timeline(css, `rs-gp-${name}`);
  const next = Math.max(
    steps.findIndex((step) => step.at >= at - 1e-9),
    1,
  );
  const [a, b] = [steps[next - 1], steps[next]];
  if (!a || !b) throw new Error(`no keyframes for ${name}`);
  const scale = (value: string) => Number(/scaleY\(([\d.]+)\)/.exec(value)?.[1]);
  const tall = between(scale(a.value), scale(b.value), (at - a.at) / (b.at - a.at));
  const turn = Number(/rotate\((-?[\d.]+)deg\)/.exec(a.value)?.[1]);
  const root = origin(css, name);
  return points.map((point) => {
    const [x, y] = move(point, root, { x: 0, y: 0, turn: -turn });
    return move([x, root[1] + (y - root[1]) * tall], root, { x: 0, y: 0, turn });
  });
}

/** The parts of the rolling body at a time, each with the points of its outline. */
function partsAt(frame: HTMLElement, css: string, at: number): Record<Part, Point[]> {
  const edge = frame.querySelector(".rs-gp-edge") as Element;
  const chin = poseAt(css, "rs-gp-chin", at);
  const roll = poseAt(css, "rs-gp-roll", at);
  const onHead = (points: Point[]) => points.map((point) => move(point, origin(css, "head"), chin));
  const rolled = (points: Point[]) => points.map((point) => move(point, origin(css, "all"), roll));
  // Around the end of a limb, a stroke with round caps.
  const cap = ([x, y]: Point): Point[] => {
    const width = Number(/\.rs-gp-limb\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]);
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i * Math.PI) / 12;
      return [x + (width / 2) * Math.cos(angle), y + (width / 2) * Math.sin(angle)];
    });
  };
  const legs = ["l1", "l2"].flatMap((leg) => {
    const [x = 0, y = 0, x2 = 0, y2 = 0] = numbers(
      edge.querySelector(`.rs-gp-${leg} .rs-gp-limb`)?.getAttribute("d"),
    );
    const foot = roundPoints(edge.querySelector(`.rs-gp-${leg} > ellipse`) as Element);
    return [...cap([x, y]), ...cap([x2, y2]), ...foot].map((point) =>
      move(point, origin(css, leg), poseAt(css, "rs-gp-tuck", at)),
    );
  });
  return {
    trunk: rolled(curvePoints(edge.querySelector(":scope > path")?.getAttribute("d") ?? "")),
    skull: rolled(
      onHead(curvePoints(edge.querySelector(".rs-gp-head path")?.getAttribute("d") ?? "")),
    ),
    ears: ["ea", "eb"].flatMap((ear) =>
      rolled(
        onHead(foldEar(roundPoints(edge.querySelector(`.rs-gp-${ear}`) as Element), css, ear, at)),
      ),
    ),
    "hind legs": rolled(legs),
    paws: (["near", "far"] as const).flatMap((side) => cap(pawAt(frame, css, side, at))),
  };
}

/** The middle of a forepaw in the somersault, from the angles of the shoulder, the elbow and the roll. */
function pawAt(frame: HTMLElement, css: string, side: "near" | "far", at: number): Point {
  const [shoulder, elbow] = side === "near" ? ["a1", "a2"] : ["f1", "f2"];
  const d = frame.querySelector(`.rs-gp-${elbow} .rs-gp-limb`)?.getAttribute("d");
  const [, , x = 0, y = 0] = numbers(d);
  const bent = move([x, y], origin(css, elbow), poseAt(css, `rs-gp-r${elbow}`, at));
  const paw = move(bent, origin(css, shoulder), poseAt(css, `rs-gp-r${shoulder}`, at));
  return move(paw, origin(css, "all"), poseAt(css, "rs-gp-roll", at));
}

const lowest = (points: Point[]) => Math.max(...points.map((point) => point[1]));

describe("Giant panda", () => {
  describeSpinnerContract(GiantPandaSpinner, GIANT_PANDA_INFO, {
    spec: "045-giant-panda",
    scientificName: "Ailuropoda melanoleuca",
    behaviors: { "eat-bamboo": 4.4, somersault: 4 },
    morphs: ["normal", "brown", "white"],
    primary: "body",
    secondary: "mark",
  });

  it("FR-001: it sits, two round ears on the corners of a large round head, two legs on each side", () => {
    const { frame } = setup();
    const edge = frame.querySelector(".rs-gp-edge") as Element;
    const ears = [...edge.querySelectorAll(".rs-gp-head circle")];
    expect(ears).toHaveLength(2);
    const head = curvePoints(edge.querySelector(".rs-gp-head path")?.getAttribute("d") ?? "");
    const xs = head.map((point) => point[0]);
    const trunk = curvePoints(edge.querySelector(":scope > path")?.getAttribute("d") ?? "");
    const widest = Math.max(...xs) - Math.min(...xs);
    const trunkX = trunk.map((point) => point[0]);
    expect(widest).toBeGreaterThan(0.8 * (Math.max(...trunkX) - Math.min(...trunkX)));
    const [left, right] = ears.map((ear) => Number(ear.getAttribute("cx")));
    expect(left).toBeLessThan(Math.min(...xs) + 0.2 * widest);
    expect(right).toBeGreaterThan(Math.max(...xs) - 0.2 * widest);
    for (const limb of ["l1", "l2", "a1", "f1"]) {
      expect(edge.querySelectorAll(`.rs-gp-${limb}`).length, limb).toBeGreaterThan(0);
    }
  });

  it("FR-002: ears, legs and the band over the shoulders are dark; head, trunk and rump are light", () => {
    const { frame, css } = setup();
    expect(css).toMatch(/\.rs-gp-w\{fill:var\(--rs-body\)\}/);
    expect(css).toMatch(/\.rs-gp-k\{fill:var\(--rs-mark\)\}/);
    expect(css).toMatch(/\.rs-gp-limb\{stroke:var\(--rs-mark\)/);
    for (const ear of frame.querySelectorAll(".rs-gp-head circle.rs-gp-k")) {
      expect(ear.getAttribute("cy")).toMatch(/^1\d/);
    }
    // The band reaches the back, crosses it above the rump and is one with the near foreleg.
    const band = curvePoints(frame.querySelector(".rs-gp-band")?.getAttribute("d") ?? "");
    const trunk = curvePoints(frame.querySelector("path.rs-gp-w")?.getAttribute("d") ?? "");
    const back = band.reduce((a, b) => (b[0] > a[0] ? b : a));
    const near = Math.min(...trunk.map(([x, y]) => Math.hypot(x - back[0], y - back[1])));
    expect(near).toBeLessThan(2);
    expect(lowest(band)).toBeLessThan(lowest(trunk) - 15);
    // The nape above it is light: the trunk goes on over the band, clear of the head.
    const onBack = band.filter(([x, y]) =>
      trunk.some(([tx, ty]) => tx > 65 && Math.hypot(x - tx, y - ty) < 1),
    );
    const top = Math.min(...onBack.map((point) => point[1]));
    const head = curvePoints(frame.querySelector(".rs-gp-head path")?.getAttribute("d") ?? "");
    const nape = trunk.filter(
      ([x, y]) => x > 60 && y < top && !head.some(([hx, hy]) => hx > x && hy > y),
    );
    const reach = nape.map((point) => point[1]);
    expect(Math.max(...reach) - Math.min(...reach)).toBeGreaterThan(6);
    // It narrows from the shoulder to the back.
    const thickness = (low: number, high: number) => {
      const ys = band.filter(([x]) => x > low && x < high).map((point) => point[1]);
      return Math.max(...ys) - Math.min(...ys);
    };
    const across = Math.max(...onBack.map((point) => point[1])) - top;
    expect(across).toBeGreaterThan(5);
    expect(across).toBeLessThan(0.7 * thickness(48, 60));
  });

  it("FR-003: the eye patches are taller than wide, slant down and outward, and hold the eyes", () => {
    const { frame } = setup();
    const patches = [...frame.querySelectorAll(".rs-gp-patch")];
    expect(patches).toHaveLength(2);
    const turns = patches.map((patch) => {
      expect(Number(patch.getAttribute("ry"))).toBeGreaterThan(Number(patch.getAttribute("rx")));
      return numbers(patch.getAttribute("transform"))[0] ?? 0;
    });
    // A clockwise turn moves the lower end to the left.
    expect(turns[0]).toBeGreaterThan(20);
    expect(turns[1]).toBeLessThan(-20);
    const eyes = [...frame.querySelectorAll(".rs-gp-eye")];
    expect(eyes).toHaveLength(2);
    eyes.forEach((eye, i) => {
      const [dx, dy] = ["cx", "cy"].map(
        (name) => Number(eye.getAttribute(name)) - Number(patches[i]?.getAttribute(name)),
      );
      expect(Math.hypot(dx ?? 9, dy ?? 9)).toBeLessThan(2.5);
      expect(Math.sign(dx ?? 0)).toBe(i === 0 ? 1 : -1); // toward the nose
    });
  });

  it("FR-004: the jaw and the mouth open together, three times and slowly, and the mouth hides at rest", () => {
    const { css } = setup();
    const jaw = timeline(css, "rs-gp-jaw").map((step) => ({ ...step, y: numbers(step.value)[0] }));
    const mouth = timeline(css, "rs-gp-gape");
    expect(css).toMatch(/\.rs-gp-mouth\{[^}]*transform:scaleY\(0\)/);
    expect(jaw.map((step) => step.at)).toEqual(mouth.map((step) => step.at));
    const open = mouth.map((step) => step.value.includes("scaleY(1)"));
    expect(open).toEqual(jaw.map((step) => /translateY\([1-9]/.test(step.value)));
    const chews = mouth.filter((_, i) => open[i]).map((step) => step.at * 4.4);
    expect(chews.filter((t) => t < 2.2)).toHaveLength(3);
    for (let i = 1; i < chews.length; i += 1) {
      expect((chews[i] ?? 0) - (chews[i - 1] ?? 0)).toBeGreaterThanOrEqual(0.55);
    }
  });

  it("FR-005: the stem comes out of the side of the mouth, is jerked twice and then pulled out", () => {
    const { frame, css } = setup();
    const [x = 0, y = 0, low = 0, end = 0] = numbers(
      frame.querySelector(".rs-gp-cane")?.getAttribute("d"),
    );
    const muzzle = frame.querySelector(".rs-gp-jaw");
    const middle = Number(muzzle?.getAttribute("cx"));
    expect(x).toBeLessThan(middle - 2);
    expect(x).toBeGreaterThan(middle - Number(muzzle?.getAttribute("rx")));
    expect(low).toBeLessThan(x - 15);
    expect(end).toBeGreaterThan(y + 15);
    const stem = timeline(css, "rs-gp-stem").map((step) => ({
      at: step.at,
      ...parsePose(step.value),
    }));
    const down = stem.filter((step, i) => step.y > 1 && step.y > (stem[i - 1]?.y ?? 0));
    expect(down).toHaveLength(3);
    const far = Math.max(...stem.map((step) => Math.hypot(step.x, step.y)));
    const pulled = stem.filter((step) => Math.hypot(step.x, step.y) === far);
    expect(pulled[0]?.at).toBeGreaterThan(down[1]?.at ?? 1);
    // The mouth is shut while the stem is jerked.
    const open = timeline(css, "rs-gp-gape").filter((step) => step.value.includes("scaleY(1)"));
    for (const step of open) {
      expect(step.at < (down[0]?.at ?? 0) - 0.05 || step.at > (down[1]?.at ?? 1)).toBe(true);
    }
  });

  it("FR-006: both paws stay on the stem while it moves", () => {
    const { frame, css } = setup();
    const times = timeline(css, "rs-gp-stem").map((step) => step.at);
    for (const [shoulder, elbow, upper, fore] of [
      ["a1", "a2", "na", "nb"],
      ["f1", "f2", "fa", "fb"],
    ] as const) {
      const d = frame.querySelector(`.rs-gp-${elbow} .rs-gp-limb`)?.getAttribute("d");
      const [, , x = 0, y = 0] = numbers(d);
      expect(timeline(css, `rs-gp-${fore}`).map((step) => step.at)).toEqual(times);
      for (const at of times) {
        const bent = move([x, y], origin(css, elbow), poseAt(css, `rs-gp-${fore}`, at));
        const paw = move(bent, origin(css, shoulder), poseAt(css, `rs-gp-${upper}`, at));
        const stem = poseAt(css, "rs-gp-stem", at);
        expect(Math.hypot(paw[0] - x - stem.x, paw[1] - y - stem.y), `${elbow} ${at}`).toBeLessThan(
          0.4,
        );
      }
    }
  });

  it("FR-007: it rocks back, turns once forward without stopping or turning back, and settles", () => {
    const { css } = setup({ behavior: "somersault" });
    const turns = timeline(css, "rs-gp-roll").map((step) => parsePose(step.value).turn);
    expect(turns[0]).toBe(0);
    expect(turns.at(-1)).toBe(-360); // facing left, forward is counter-clockwise
    const back = turns.indexOf(Math.max(...turns));
    expect(turns[back]).toBeGreaterThan(8);
    const front = turns.indexOf(Math.min(...turns));
    expect(turns[front]).toBeLessThan(-363);
    for (let i = back + 1; i <= front; i += 1) {
      const step = (turns[i - 1] ?? 0) - (turns[i] ?? 0);
      expect(step, `keyframe ${i}`).toBeGreaterThan(0);
      expect(step, `keyframe ${i}`).toBeLessThan(40); // a turn that jumps has no in-between poses
    }
  });

  it("FR-008: head and hind legs draw in before the head touches the ground, and unfold after the back", () => {
    const { css } = setup({ behavior: "somersault" });
    const roll = timeline(css, "rs-gp-roll");
    const when = (turn: number) =>
      roll.find((step) => parsePose(step.value).turn <= -turn)?.at ?? 1;
    const deepest = Math.min(
      ...timeline(css, "rs-gp-chin").map((step) => parsePose(step.value).turn),
    );
    expect(deepest).toBeLessThan(-35);
    for (const turn of [90, 180, 240]) {
      expect(poseAt(css, "rs-gp-chin", when(turn)).turn, `chin at ${turn}`).toBeLessThan(
        0.9 * deepest,
      );
    }
    expect(poseAt(css, "rs-gp-tuck", when(60)).turn).toBeGreaterThan(8);
    expect(Math.abs(poseAt(css, "rs-gp-tuck", 0.8).turn)).toBeLessThan(0.5);
    expect(Math.abs(poseAt(css, "rs-gp-chin", 1).turn)).toBe(0);
  });

  it("FR-009: the body rolls on the ground: it neither sinks in nor floats, and the ground passes at its pace", () => {
    const { frame, css } = setup({ behavior: "somersault" });
    const carriers = (at: number) => {
      const { trunk, skull, "hind legs": legs } = partsAt(frame, css, at);
      return [...trunk, ...skull, ...legs];
    };
    const ground = lowest(carriers(0));
    const roll = timeline(css, "rs-gp-roll");
    const pass = timeline(css, "rs-gp-pass").map((step) => numbers(step.value)[0] ?? 0);
    expect(pass).toHaveLength(roll.length);
    const [, y = 0] = origin(css, "all");
    let rolled = 0;
    roll.forEach((step, i) => {
      // Trunk, skull and hind legs carry it. An ear or a paw never props it up.
      expect(Math.abs(lowest(carriers(step.at)) - ground), `at ${step.at}`).toBeLessThan(0.6);
      const before = roll[i - 1];
      if (!before) return;
      const [a, b] = [parsePose(before.value), parsePose(step.value)];
      const height = ground + 1 - (y + (a.y + b.y) / 2);
      const way = (height * (a.turn - b.turn) * Math.PI) / 180 + (b.x - a.x);
      const passed = -((pass[i] ?? 0) - (pass[i - 1] ?? 0));
      expect(Math.abs(passed - way), `ground at ${step.at}`).toBeLessThan(1.5);
      rolled += passed;
    });
    for (let at = 0; at <= 1; at += 0.01) {
      for (const [part, points] of Object.entries(partsAt(frame, css, at))) {
        expect(lowest(points), `${part} at ${at}`).toBeLessThan(ground + 1.6);
      }
    }
    // The dashes are where they were when the loop starts again.
    const dashes = numbers(/stroke-dasharray:([\d. ]+)/.exec(css)?.[1]);
    const period = dashes.reduce((sum, dash) => sum + dash, 0);
    expect(dashes.length % 2).toBe(0);
    expect(Math.abs(rolled / period - Math.round(rolled / period))).toBeLessThan(0.01);
    expect(Math.round(rolled / period)).toBeGreaterThan(0);
  });

  it("FR-009: it rolls over the crown, then the nape and the back, then the rump", () => {
    const { frame, css } = setup({ behavior: "somersault" });
    const start = partsAt(frame, css, 0);
    const ground = lowest(start.trunk);
    // The part of the trunk that touches, as its height in the sitting pose.
    const touching = (at: number) => {
      const { trunk, skull } = partsAt(frame, css, at);
      if (lowest(skull) > ground - 0.7) return "skull";
      const low = trunk.findIndex((point) => point[1] === lowest(trunk));
      expect(lowest(trunk), `at ${at}`).toBeGreaterThan(ground - 0.7);
      return start.trunk[low]?.[1] ?? 0;
    };
    for (const t of [1.65, 1.83, 2.01, 2.1]) expect(touching(t / 4), `${t} s`).toBe("skull");
    const back = [2.37, 2.46, 2.64, 2.82].map((t) => touching(t / 4));
    expect(back.every((height) => typeof height === "number")).toBe(true);
    expect([...back].sort((a, b) => Number(a) - Number(b))).toEqual(back);
    expect(back[0]).toBeLessThan(65);
    expect(back[3]).toBeGreaterThan(75);
    // Both ears stand up at the start and lie down only while the head is on the ground.
    for (const ear of ["ea", "eb"]) {
      const folds = timeline(css, `rs-gp-${ear}`).map((step) => ({
        t: step.at * 4,
        tall: Number(/scaleY\(([\d.]+)\)/.exec(step.value)?.[1]),
      }));
      expect(Math.min(...folds.map((fold) => fold.tall))).toBeLessThan(0.4);
      for (const { t, tall } of folds) {
        if (t < 1.3 || t > 2.5) expect(tall, `${ear} at ${t}`).toBe(1);
      }
    }
  });

  it("FR-016: the paws reach for the ground, stay on their place there, and hold the shins", () => {
    const { frame, css } = setup({ behavior: "somersault" });
    const ground = lowest(partsAt(frame, css, 0).trunk);
    const roll = timeline(css, "rs-gp-roll").map((step) => step.at);
    const passed = (at: number) => {
      const step = timeline(css, "rs-gp-pass").find((one) => Math.abs(one.at - at) < 1e-9);
      return -(numbers(step?.value)[0] ?? 0);
    };
    const planted = roll.filter((at) => at * 4 > 1.35 && at * 4 < 1.57);
    expect(planted.length).toBeGreaterThanOrEqual(3);
    const head = (at: number) => partsAt(frame, css, at).skull;
    for (const side of ["near", "far"] as const) {
      const paws = planted.map((at) => pawAt(frame, css, side, at));
      paws.forEach((paw, i) => {
        expect(Math.abs(paw[1] + 6.75 - ground), `${side} ${planted[i]}`).toBeLessThan(0.7);
        const way = passed(planted[i] ?? 0) - passed(planted[0] ?? 0);
        expect(Math.abs(paw[0] - (paws[0]?.[0] ?? 0) - way), `${side} ${i}`).toBeLessThan(0.7);
      });
      // They are down before the crown takes the weight, and had to come a long way from the legs.
      expect(lowest(head(planted[0] ?? 0))).toBeLessThan(ground - 5);
      const shoulder = side === "near" ? "a1" : "f1";
      const swing = timeline(css, `rs-gp-r${side === "near" ? "a2" : "f2"}`).map(
        (step) => parsePose(step.value).turn,
      );
      expect(Math.max(...swing) - Math.min(...swing), shoulder).toBeGreaterThan(25);
    }
    // The forearm in front of the chin is for eating; here the one below the head is seen alone.
    expect(css).toMatch(/\.rs-gp-b-somersault \.rs-gp-front\{display:none\}/);
    const drawn = [...frame.querySelectorAll(".rs-gp-all > *")];
    const front = drawn.findIndex((part) => part.matches(".rs-gp-front"));
    const face = drawn.findIndex((part) => part.matches(".rs-gp-head"));
    const below = drawn.slice(0, face).filter((part) => part.matches(".rs-gp-a1"));
    expect(front).toBeGreaterThan(face);
    expect(below).toHaveLength(2);
  });

  it("FR-010: nothing leaves the frame during the somersault", () => {
    const { frame, css } = setup({ behavior: "somersault" });
    const [shift = 0] = numbers(
      frame.querySelector(".rs-gp-all")?.parentElement?.getAttribute("transform"),
    );
    for (let at = 0; at <= 1; at += 0.01) {
      for (const [x, y] of Object.values(partsAt(frame, css, at)).flat()) {
        expect(x + shift).toBeGreaterThan(1);
        expect(x + shift).toBeLessThan(99);
        expect(y).toBeGreaterThan(1);
        expect(y).toBeLessThan(99);
      }
    }
  });

  it("FR-011: bamboo belongs to eating and the ground to the somersault, also when nothing moves", () => {
    const { frame, css } = setup({ behavior: "somersault" });
    expect(css).toMatch(
      /\.rs-gp-b-somersault \.rs-gp-bamboo,\.rs-gp-b-somersault \.rs-gp-front\{display:none\}/,
    );
    expect(css).toMatch(/\.rs-gp-ground\{[^}]*display:none\}/);
    expect(css).toMatch(/\.rs-gp-b-somersault \.rs-gp-ground\{display:inline/);
    // The paws rest on the legs by a static rule too, the pose in which the motion begins and ends.
    for (const part of ["a1", "a2", "f1", "f2"]) {
      const still = new RegExp(
        `\\.rs-gp-b-somersault \\.rs-gp-${part}\\{transform:(rotate\\([^)]+\\))`,
      ).exec(css)?.[1];
      expect(still, part).toBeDefined();
      const steps = timeline(css, `rs-gp-r${part}`);
      for (const end of [steps[0], steps.at(-1)]) expect(end?.value).toBe(`transform:${still}`);
      const motion = appliedMotion(frame.querySelector(`.rs-gp-${part}`) as Element, css);
      expect(JSON.stringify(motion)).toContain(`rs-gp-r${part}`);
    }
  });

  it("FR-012: no tail, no claws and nothing beyond the parts of the plan", () => {
    const { frame } = setup();
    const names = new Set(
      [...frame.querySelectorAll("svg [class]")].flatMap((element) =>
        (element.getAttribute("class") ?? "").split(" "),
      ),
    );
    expect([...names].sort()).toEqual(
      [
        ..."a1 a2 all bamboo band blink cane ea eb edge eye f1 f2 far front glint ground head hem jaw k l1 l2".split(
          " ",
        ),
        ..."leaf limb ln mouth muzzle node nose pad patch w".split(" "),
      ].map((name) => `rs-gp-${name}`),
    );
  });

  it("FR-013: in mono the light parts are cut out inside an ink rim and the dark parts are ink", () => {
    const token = (name: string, morph?: "normal" | "brown" | "white") =>
      setup({ variant: "mono", morph }).frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("mark"), token("body")];
    expect(ink).not.toBe(paper);
    for (const name of ["far", "edge", "patch", "nose", "stem", "leaf", "ground"]) {
      expect(token(name), name).toBe(ink);
    }
    for (const name of ["muzzle", "eye", "hem", "mouth"]) expect(token(name), name).toBe(paper);
    expect(token("patch", "white")).toBe(paper);
    expect(token("eye", "white")).toBe(ink);
    expect(token("patch", "brown")).toBe(ink);
  });

  it("FR-014: the brown one is brown with a dark nose, the white one has no patches and a pink nose", () => {
    const color = (morph: "normal" | "brown" | "white", name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    expect(color("normal", "patch")).toBe("var(--rs-mark)");
    expect(color("brown", "patch")).toBe("var(--rs-mark)");
    expect(color("white", "patch")).toBe("transparent");
    expect(lightness(color("normal", "mark"))).toBeLessThan(200);
    const red = (hex: string) => Number.parseInt(hex.slice(1, 3), 16);
    const blue = (hex: string) => Number.parseInt(hex.slice(5, 7), 16);
    expect(red(color("brown", "mark")) - blue(color("brown", "mark"))).toBeGreaterThan(50);
    expect(color("brown", "nose")).toBe(color("normal", "nose"));
    expect(color("brown", "eye")).toBe(color("normal", "eye"));
    expect(red(color("white", "nose"))).toBeGreaterThan(200);
    expect(red(color("white", "eye"))).toBeGreaterThan(150);
    expect(lightness(color("white", "mark"))).toBeGreaterThan(lightness(color("brown", "mark")));
  });
});
