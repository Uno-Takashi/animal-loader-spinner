import { describe, expect, it } from "vitest";
import { GOLDEN_HAMSTER_INFO, GoldenHamsterSpinner } from "../../src/mammals/golden-hamster";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/040-golden-hamster/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GoldenHamsterSpinner);
const MORPHS = ["golden", "cream", "banded", "sable", "white"] as const;
const NUMBER = "(-?[\\d.]+)";

interface Pose {
  rotate: number;
  x: number;
  y: number;
  down: number;
}

/** What one `transform` does: the angle, the two scales and the way down. */
function pose(value: string): Pose {
  const rotate = new RegExp(`rotate\\(${NUMBER}deg\\)`).exec(value)?.[1] ?? 0;
  const down = new RegExp(`translateY\\(${NUMBER}(?:px)?\\)`).exec(value)?.[1] ?? 0;
  const scale = new RegExp(`scale\\(${NUMBER}(?:,${NUMBER})?\\)`).exec(value);
  const x = Number(scale?.[1] ?? 1);
  return { rotate: Number(rotate), x, y: Number(scale?.[2] ?? x), down: Number(down) };
}

/** The keyframes in order of time (0 to 1). */
function timeline(css: string, name: string): (Pose & { at: number })[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, ...pose(value) })),
    )
    .sort((a, b) => a.at - b.at);
}

/** The pose at a time, on a straight line between two keyframes. */
function poseAt(steps: (Pose & { at: number })[], time: number): Pose {
  const next = Math.max(
    steps.findIndex((step) => step.at >= time),
    1,
  );
  const [a, b] = [steps[next - 1], steps[next]];
  if (!a || !b) throw new Error(`no keyframe at ${time}`);
  const part = (time - a.at) / (b.at - a.at);
  const mix = (key: keyof Pose) => a[key] + (b[key] - a[key]) * part;
  return { rotate: mix("rotate"), x: mix("x"), y: mix("y"), down: mix("down") };
}

/** The transform-origin of a class. */
function origin(css: string, name: string): [number, number] {
  const rule = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(
    ([, selectors = "", body = ""]) =>
      selectors
        .split(",")
        .map((s) => s.trim())
        .includes(`.${name}`) && body.includes("transform-origin"),
  );
  const found = /transform-origin:([\d.]+)px ([\d.]+)px/.exec(rule?.[2] ?? "");
  expect(found, `transform-origin of ${name}`).not.toBeNull();
  return [Number(found?.[1]), Number(found?.[2])];
}

function moved(
  [x, y]: [number, number],
  [cx, cy]: [number, number],
  p: { rotate: number; x: number; y: number },
): [number, number] {
  const a = (p.rotate * Math.PI) / 180;
  const [dx, dy] = [(x - cx) * p.x, (y - cy) * p.y];
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
}

const pathNumbers = (element: Element | null) =>
  (element?.getAttribute("d")?.match(/-?[\d.]+/g) ?? []).map(Number);

/** The points of a path, control points included. All its coordinates are absolute. */
function points(element: Element | null | undefined): [number, number][] {
  const d = element?.getAttribute("d") ?? "";
  expect(d, "a path of M, L, H, V, C, Q and Z").toMatch(/^M[-\d. MLHVCQZ]+$/);
  const found: [number, number][] = [];
  for (const [, command = "", list = ""] of d.matchAll(/([A-Z])([^A-Z]*)/g)) {
    const numbers = (list.match(/-?[\d.]+/g) ?? []).map(Number);
    const [x, y] = found.at(-1) ?? [0, 0];
    if (command === "H") found.push([numbers[0] ?? x, y]);
    else if (command === "V") found.push([x, numbers[0] ?? y]);
    else for (let i = 0; i + 1 < numbers.length; i += 2) found.push([numbers[i]!, numbers[i + 1]!]);
  }
  return found;
}

/** A point of an element in the coordinates of the frame: through the `transform` of every group around it. */
function inFrame(element: Element, point: [number, number]): [number, number] {
  let [x, y] = point;
  for (let at: Element | null = element; at && at.tagName !== "svg"; at = at.parentElement) {
    const value = at.getAttribute("transform");
    if (value === null) continue;
    const [, name, list = ""] = /^(\w+)\(([^)]*)\)$/.exec(value) ?? [];
    const [a = 0, b = 0, c = 0, d = 0, e = 0, f = 0] = list.split(/[ ,]+/).map(Number);
    if (name === "rotate") [x, y] = moved([x, y], [b, c], { rotate: a, x: 1, y: 1 });
    else if (name === "translate") [x, y] = [x + a, y + b];
    else if (name === "matrix") [x, y] = [a * x + c * y + e, b * x + d * y + f];
    else throw new Error(`a transform the test cannot follow: ${value}`);
  }
  return [x, y];
}

const middle = (list: [number, number][], axis: 0 | 1) =>
  (Math.min(...list.map((p) => p[axis])) + Math.max(...list.map((p) => p[axis]))) / 2;

/** Every element of a class has this motion. */
function expectMotion(
  frame: Element,
  css: string,
  [name, count]: [string, number],
  motion: { name: string; seconds: number; delay?: number },
) {
  const parts = frame.querySelectorAll(`.rs-gh-${name}`);
  expect(parts, name).toHaveLength(count);
  for (const part of parts) expect(appliedMotion(part, css), name).toMatchObject(motion);
}

describe("Golden hamster", () => {
  describeSpinnerContract(GoldenHamsterSpinner, GOLDEN_HAMSTER_INFO, {
    spec: "040-golden-hamster",
    scientificName: "Mesocricetus auratus",
    behaviors: { "wheel-run": 2, pouch: 6 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "mark",
    sameColorAs: { banded: "golden" },
  });

  it("FR-001: each behavior shows its own drawing and hides the other", () => {
    const { frame, css } = setup();
    expect(css).toMatch(
      /\.rs-gh-b-wheel-run \.rs-gh-sit,\.rs-gh-b-pouch \.rs-gh-run\{display:none\}/,
    );
    expect(frame.querySelectorAll(".rs-gh-run")).toHaveLength(1);
    expect(frame.querySelectorAll(".rs-gh-sit")).toHaveLength(1);
  });

  it("FR-002: the wheel is wide for the hamster, which stands inside it with its back below the hub", () => {
    const { frame } = setup();
    const wheel = frame.querySelector(".rs-gh-disc");
    const radius = Number(wheel?.getAttribute("r"));
    const trunk = pathNumbers(frame.querySelector(".rs-gh-run .rs-gh-body path"));
    const xs = trunk.filter((_, i) => i % 2 === 0);
    const ys = trunk.filter((_, i) => i % 2 === 1);
    const length = Math.max(...xs) - Math.min(...xs);
    expect((2 * radius) / length).toBeGreaterThan(1.7);
    expect(Math.min(...ys)).toBeGreaterThan(Number(wheel?.getAttribute("cy")) + 5);
    // Long and low, not arched up.
    expect(length / (Math.max(...ys) - Math.min(...ys))).toBeGreaterThan(1.6);
  });

  it("FR-002, FR-012: the hamster stands upright at the bottom of the wheel, on four feet", () => {
    const { frame, css } = setup();
    const hub = origin(css, "rs-gh-spin");
    const trunk = frame.querySelector(".rs-gh-run .rs-gh-body path") as Element;
    const outline = points(trunk).map((point) => inFrame(trunk, point));
    expect(middle(outline, 1)).toBeGreaterThan(hub[1] + 15);
    expect(Math.abs(middle(outline, 0) - hub[0])).toBeLessThan(8);
    // The eye is above the middle of the trunk, toward the nose on the right.
    const eye = frame.querySelector(".rs-gh-run .rs-gh-eye") as Element;
    const at = inFrame(eye, [Number(eye.getAttribute("cx")), Number(eye.getAttribute("cy"))]);
    expect(at[1]).toBeLessThan(middle(outline, 1));
    expect(at[0]).toBeGreaterThan(middle(outline, 0) + 10);

    const rim = Number(frame.querySelector(".rs-gh-disc")?.getAttribute("r")) - 2.2;
    for (const side of ["body", "shade"]) {
      const feet = [...frame.querySelectorAll(`.rs-gh-run .rs-gh-${side} .rs-gh-ff`)];
      expect(feet, side).toHaveLength(2);
      const places = feet.map((foot) => {
        const path = foot.querySelector("path.rs-gh-pink");
        const low = Math.max(...points(path).map(([, y]) => y));
        // The sole in the middle of the stance
        const turn = poseAt(timeline(css, "rs-gh-foot"), 0.2);
        return inFrame(foot, moved([hub[0], low], hub, turn));
      });
      for (const place of places) {
        expect(Math.abs(Math.hypot(place[0] - hub[0], place[1] - hub[1]) - rim)).toBeLessThan(0.6);
        expect(place[1]).toBeGreaterThan(hub[1] + 30);
      }
      // The forefoot is ahead of the hind foot.
      expect(Math.abs((places[0]?.[0] ?? 0) - (places[1]?.[0] ?? 0))).toBeGreaterThan(15);
    }
  });

  it("FR-003: the wheel turns under the feet, by a whole number of ribs in a cycle", () => {
    const { frame, css } = setup();
    const spin = frame.querySelector(".rs-gh-spin");
    const [start, end] = timeline(css, "rs-gh-turn");
    const turn = (end?.rotate ?? 0) - (start?.rotate ?? 0);
    // The nose is on the right, so the bottom of the wheel goes left: clockwise.
    expect(turn).toBeGreaterThan(0);
    const spokes = 2 * (spin?.firstElementChild?.getAttribute("d")?.match(/M/g)?.length ?? 0);
    expect(spokes).toBe(6);
    expect(turn % (360 / spokes)).toBe(0);
    expect(appliedMotion(spin as Element, css)?.seconds).toBe(2);
  });

  it("FR-004: a foot that stands turns with the wheel, on its rim", () => {
    const { frame, css } = setup();
    const wheel = timeline(css, "rs-gh-turn");
    const perSecond = ((wheel.at(-1)?.rotate ?? 0) - (wheel[0]?.rotate ?? 0)) / 2;
    const steps = timeline(css, "rs-gh-foot");
    const lift = steps.findIndex((step) => step.at > 0 && step.y !== 1);
    const [down, off] = [steps[0], steps[lift - 1]];
    const foot = frame.querySelector(".rs-gh-ff") as Element;
    const stride = appliedMotion(foot, css)?.seconds ?? 0;
    expect(stride).toBeGreaterThan(0);
    const seconds = ((off?.at ?? 0) - (down?.at ?? 0)) * stride;
    expect(seconds).toBeGreaterThan(0.1);
    expect(((off?.rotate ?? 0) - (down?.rotate ?? 0)) / seconds).toBeCloseTo(perSecond, 3);
    expect(origin(css, "rs-gh-ff")).toEqual(origin(css, "rs-gh-spin"));
    // In the air it is nearer to the hub, and goes the other way.
    for (const step of steps.slice(lift, -1)) expect(step.y).toBeLessThan(0.96);
    expect(steps.at(-1)?.rotate).toBeLessThan(off?.rotate ?? 0);
    const rim = Number(frame.querySelector(".rs-gh-disc")?.getAttribute("r")) - 2.2 + 47;
    for (const part of frame.querySelectorAll(".rs-gh-ff path")) {
      const ys = pathNumbers(part).filter((n) => n > 60);
      expect(Math.abs(Math.max(...ys) - rim)).toBeLessThan(0.6);
    }
  });

  it("FR-004: the legs reach their feet through the whole stride", () => {
    const { css } = setup();
    const hub = origin(css, "rs-gh-ff");
    const foot = timeline(css, "rs-gh-foot");
    const heel = timeline(css, "rs-gh-heel");
    const still = { rotate: 0, x: 1, y: 1 };
    const legs = [
      { leg: "fl", name: "fore", ankle: [49.4, 84.2] as [number, number], place: 0, heel: false },
      { leg: "hl", name: "hind", ankle: [47, 83] as [number, number], place: 34, heel: true },
    ];
    for (const { leg, name, ankle, place, heel: turns } of legs) {
      const joint = origin(css, `rs-gh-${leg}`);
      const steps = timeline(css, `rs-gh-${name}`);
      for (let time = 0; time <= 1; time += 0.05) {
        const pitched = turns
          ? moved(ankle, origin(css, "rs-gh-hh"), { ...still, rotate: poseAt(heel, time).rotate })
          : ankle;
        const on = poseAt(foot, time);
        const at = moved(moved(pitched, hub, on), hub, { ...still, rotate: place });
        const end = moved([joint[0], joint[1] + 10], joint, poseAt(steps, time));
        expect(
          Math.hypot(at[0] - end[0], at[1] - end[1]),
          `${name} at ${time.toFixed(2)}`,
        ).toBeLessThan(1.8);
      }
    }
  });

  it("FR-004: legs, feet and heels all move in the time of the stride, on both sides", () => {
    const { frame, css } = setup();
    const seconds = 0.5;
    expectMotion(frame, css, ["fl", 2], { name: "rs-gh-fore", seconds });
    expectMotion(frame, css, ["hl", 2], { name: "rs-gh-hind", seconds });
    expectMotion(frame, css, ["ff", 4], { name: "rs-gh-foot", seconds });
    expectMotion(frame, css, ["hh", 2], { name: "rs-gh-heel", seconds });
    expectMotion(frame, css, ["trunk", 3], { name: "rs-gh-bob", seconds: 0.25, delay: 0 });
    // The leg as drawn ends 10 below its joint: the end the next test follows.
    for (const name of ["fl", "hl"]) {
      const low = Math.max(...points(frame.querySelector(`path.rs-gh-${name}`)).map(([, y]) => y));
      expect(Math.abs(low - origin(css, `rs-gh-${name}`)[1] - 10)).toBeLessThan(1);
    }
  });

  it("SC-002: every motion but the turn of the wheel ends in the pose it starts with", () => {
    const { css } = setup();
    const names = [...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1] ?? "");
    expect(names.length).toBeGreaterThan(10);
    for (const name of names.filter((n) => n !== "rs-gh-turn")) {
      const at = (stop: string) =>
        [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
          .filter(([, times = ""]) => times.split(",").includes(stop))
          .map(([, , value]) => value);
      expect(at("0%"), name).toHaveLength(1);
      expect(at("100%"), name).toEqual(at("0%"));
    }
  });

  it("FR-006, FR-007: every part of the pouch sequence keeps the time of the cycle", () => {
    const { frame, css } = setup({ behavior: "pouch" });
    for (const [name, count, motion] of [
      ["head", 2, "bow"],
      ["face", 3, "bow"],
      ["p1", 3, "fill1"],
      ["p2", 3, "fill2"],
      ["arm", 2, "reach"],
      ["bite", 1, "push"],
      ["jaw", 1, "gape"],
    ] as const) {
      expectMotion(frame, css, [name, count], { name: `rs-gh-${motion}`, seconds: 6, delay: 0 });
    }
  });

  it("FR-005: a forefoot and the hind foot of the other side go together, half a stride apart", () => {
    const { frame, css } = setup();
    const delay = (selector: string) =>
      appliedMotion(frame.querySelector(selector) as Element, css)?.delay ?? Number.NaN;
    const near = ".rs-gh-run .rs-gh-body";
    const far = ".rs-gh-run .rs-gh-shade";
    expect(delay(`${near} .rs-gh-fl`)).toBe(delay(`${far} .rs-gh-hl`));
    expect(delay(`${near} .rs-gh-hl`)).toBe(delay(`${far} .rs-gh-fl`));
    expect(Math.abs(delay(`${near} .rs-gh-fl`) - delay(`${near} .rs-gh-hl`))).toBe(0.25);
    // Every part of a leg has the delay of the leg.
    for (const alt of frame.querySelectorAll(".rs-gh-alt .rs-gh-j")) {
      expect(appliedMotion(alt, css)?.delay).toBe(-0.25);
    }
  });

  it("FR-006: the pouches fill one after the other, stay full together and empty together", () => {
    const { css } = setup({ behavior: "pouch" });
    const [first, second] = [timeline(css, "rs-gh-fill1"), timeline(css, "rs-gh-fill2")];
    // Where the rest ends: the last keyframe before the pouch grows
    const from = (steps: typeof first) => steps[steps.findIndex((s) => s.x !== steps[0]?.x) - 1];
    const full = (steps: typeof first) => steps.filter((step) => step.x === 1).map((s) => s.at);
    expect(from(second)?.at).toBeGreaterThan(Math.min(...full(first)));
    expect(Math.max(...full(first))).toBe(Math.max(...full(second)));
    for (const steps of [first, second]) {
      expect(steps[0]?.x).toBeLessThan(0.75);
      const top = steps.findIndex((step) => step.x === 1);
      for (let i = 1; i <= top; i++) {
        expect(steps[i]?.x).toBeGreaterThanOrEqual(steps[i - 1]?.x ?? 0);
      }
    }
    // They empty only while the head is lowered to the dish.
    const bow = timeline(css, "rs-gh-bow");
    const empty = Math.max(...first.filter((s) => s.x !== 1 && s.at < 1).map((s) => s.at));
    expect(poseAt(bow, Math.max(...full(first))).down).toBeGreaterThan(2);
    expect(poseAt(bow, empty).down).toBeGreaterThan(5);
  });

  it("FR-006: a pouch is part of the head and reaches from the mouth to below the chin", () => {
    const { frame } = setup({ behavior: "pouch" });
    const pouch = pathNumbers(frame.querySelector(".rs-gh-body .rs-gh-p1 path"));
    const skull = pathNumbers(
      frame.querySelector(".rs-gh-head .rs-gh-body")?.lastElementChild ?? null,
    );
    const edge = (list: number[], axis: number) => list.filter((_, i) => i % 2 === axis);
    expect(Math.min(...edge(pouch, 0))).toBeLessThan(Math.min(...edge(skull, 0)) - 8);
    expect(Math.max(...edge(pouch, 1))).toBeGreaterThan(Math.max(...edge(skull, 1)) + 8);
    // One on each side: the second is the mirror image of the first, in the rim, the fur and the stripe.
    for (const [name, side] of [
      ["p1", -1],
      ["p2", 1],
    ] as const) {
      const parts = [...frame.querySelectorAll(`.rs-gh-head .rs-gh-${name} path:first-child`)];
      expect(parts, name).toHaveLength(3);
      for (const part of parts) {
        const outline = points(part).map((point) => inFrame(part, point));
        expect((middle(outline, 0) - 50) * side, name).toBeGreaterThan(15);
      }
    }
  });

  it("FR-007: the paws bring the food to the mouth, the jaw is open while it goes in, and then it is gone", () => {
    const { frame, css } = setup({ behavior: "pouch" });
    const food = timeline(css, "rs-gh-push");
    const jaw = timeline(css, "rs-gh-gape");
    const reach = timeline(css, "rs-gh-reach");
    const elbow = origin(css, "rs-gh-arm");
    const paw = (time: number) => moved([50, elbow[1]], elbow, poseAt(reach, time));
    for (const [start, end] of [
      [0.12, 0.26],
      [0.49, 0.63],
    ] as const) {
      expect(poseAt(food, start)).toMatchObject({ y: 1, down: 0 });
      expect(poseAt(food, end).y).toBe(0);
      // Open at the start of each push
      expect(jaw.filter((s) => s.at >= start && s.at < end && s.down === 4)).toHaveLength(3);
      expect(poseAt(jaw, end + 0.01).down).toBe(0);
      // The paws hold the food: close to its middle, on the way up and at the mouth
      for (const time of [start - 0.06, start - 0.02, start]) {
        const middle = 53 + 8.5 * poseAt(food, time).y + poseAt(food, time).down;
        expect(Math.abs(paw(time)[1] - middle), `paws at ${time}`).toBeLessThan(6);
      }
      expect(paw(end)[1]).toBeLessThan(paw(start)[1]);
    }
    // The food goes back to the dish unseen: it is flat while it moves down.
    const back = food.filter((step, i) => step.down > (food[i - 1]?.down ?? 26));
    expect(back.length).toBeGreaterThan(0);
    for (const step of back) expect(step.y).toBe(0);
    expect(css).toMatch(/\.rs-gh-bite\{[^}]*transform:scaleY\(0\)\}/);
    // And it is taken from behind the dish.
    const dish = frame.querySelector(".rs-gh-dish") as Element;
    for (const part of frame.querySelectorAll(".rs-gh-arm,.rs-gh-food")) {
      expect(part.compareDocumentPosition(dish) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(frame.querySelectorAll(".rs-gh-food")).toHaveLength(3);
  });

  it("FR-008: four toes on a forepaw, a tail that is a stub, and round eyes that never close", () => {
    const { frame, css } = setup();
    expect(
      frame.querySelector(".rs-gh-arm .rs-gh-toe")?.getAttribute("d")?.match(/M/g),
    ).toHaveLength(4);
    const tails = frame.querySelectorAll(".rs-gh-run .rs-gh-toe");
    expect(tails).toHaveLength(1);
    const tail = points(tails[0]);
    const [root = [0, 0]] = tail;
    const reach = Math.max(...tail.map(([x, y]) => Math.hypot(x - root[0], y - root[1])));
    expect(reach).toBeGreaterThan(3);
    expect(reach).toBeLessThan(8);
    // At the rear: it starts inside the trunk and ends outside.
    const rear = Math.min(
      ...points(frame.querySelector(".rs-gh-run .rs-gh-body path")).map(([x]) => x),
    );
    expect(root[0]).toBeGreaterThan(rear);
    expect(tail.at(-1)?.[0]).toBeLessThan(rear);
    expect(frame.querySelectorAll(".rs-gh-sit .rs-gh-eye")).toHaveLength(2);
    expect(frame.querySelectorAll(".rs-gh-run .rs-gh-eye")).toHaveLength(1);
    expect(css).not.toMatch(/rs-gh-eye[^{]*\{[^}]*(animation|transform)/);
  });

  it("FR-009: under reduced motion the feet stand on the wheel, and the pouches are full", () => {
    const { css } = setup();
    const rule = (name: string) =>
      new RegExp(`\\n\\.${name}\\{[^}]*?transform:([^};]+)`).exec(css)?.[1] ?? "";
    // The pose of 20 % of the stride: in the middle of the stance.
    expect(pose(rule("rs-gh-ff")).rotate).toBeCloseTo(
      poseAt(timeline(css, "rs-gh-foot"), 0.2).rotate,
    );
    for (const [leg, name] of [
      ["fl", "fore"],
      ["hl", "hind"],
    ] as const) {
      const still = pose(rule(`rs-gh-${leg}`));
      const at = poseAt(timeline(css, `rs-gh-${name}`), 0.2);
      expect(Math.abs(still.rotate - at.rotate)).toBeLessThan(1);
      expect(still.y).toBeCloseTo(at.y);
    }
    expect(css).not.toMatch(/\.rs-gh-p[12]\{[^}]*transform:/);
  });

  it("FR-010, FR-011: the colors of the morphs, and what mono cuts out", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token({ variant: "mono" }, "body"), token({ variant: "mono" }, "eye")];
    expect(ink).not.toBe(paper);
    for (const morph of MORPHS) {
      const agouti = morph === "golden" || morph === "banded";
      expect(token({ morph }, "mark") === "var(--rs-body)", morph).toBe(!agouti);
      expect(token({ morph }, "brow") === "var(--rs-body)", morph).toBe(!agouti);
      expect(token({ morph, variant: "mono" }, "mark")).toBe(agouti ? paper : ink);
      expect(token({ morph }, "band") === "transparent", morph).toBe(morph !== "banded");
      expect(token({ morph }, "ring") === "transparent", morph).toBe(morph !== "sable");
      // A band across the whole body would cut the silhouette in two.
      for (const name of ["band", "light", "shade", "pink", "ear", "wheel"]) {
        expect(token({ morph, variant: "mono" }, name), `${morph} ${name}`).toBe(ink);
      }
      const sable = morph === "sable";
      for (const [name, cut] of [
        ["eye", !sable],
        ["ring", sable],
        ["inner", true],
        ["line", true],
        ["edge", true],
        ["disc", true],
        ["food", false],
        ["brow", false],
      ] as const) {
        const value = token({ morph, variant: "mono" }, name);
        expect(value, `${morph} ${name}`).toBe(cut ? paper : ink);
      }
      const [red, green] = channels(token({ morph }, "eye"));
      expect(red - green > 80, morph).toBe(morph === "white");
    }
    expect(lightness(token({ morph: "sable" }, "body"))).toBeLessThan(260);
    // The belly of the sable is dark too: only the rings are pale.
    const pale = (name: string) => lightness(token({ morph: "sable" }, name));
    expect(pale("light") - pale("body")).toBeLessThan(60);
    expect(pale("ring") - pale("body")).toBeGreaterThan(300);
    expect(lightness(token({ morph: "white" }, "body"))).toBeGreaterThan(720);
    expect(token({ morph: "white" }, "edge")).toMatch(/^#/);
  });

  it("FR-012: no second hamster, no dorsal stripe, and nothing of the wheel in the other behavior", () => {
    const { frame, css } = setup({ behavior: "pouch" });
    expect(frame.querySelectorAll(".rs-gh-run .rs-gh-body > path")).toHaveLength(2); // trunk and near hind leg
    expect(frame.querySelectorAll(".rs-gh-run .rs-gh-mark")).toHaveLength(1);
    expect(frame.querySelectorAll(".rs-gh-sit .rs-gh-mark")).toHaveLength(2);
    expect(frame.querySelectorAll(".rs-gh-sit .rs-gh-rib,.rs-gh-sit .rs-gh-disc")).toHaveLength(0);
    for (const [, name = ""] of css.matchAll(/\.rs-gh-b-pouch \.rs-gh-([\w-]+)\{animation/g)) {
      expect(["head", "face", "p1", "p2", "arm", "bite", "jaw"]).toContain(name);
    }
  });
});
