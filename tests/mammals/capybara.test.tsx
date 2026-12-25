import { describe, expect, it } from "vitest";
import { CAPYBARA_INFO, CapybaraSpinner } from "../../src/mammals/capybara";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, spinnerSetup } from "../helpers";

// The requirements in specs/048-capybara/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(CapybaraSpinner);

/** One number of the keyframes over the cycle: the first group of the pattern at each stop, in order of time. */
function track(css: string, name: string, pattern: RegExp): { at: number; value: number }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", body = ""]) =>
      times.split(",").map((time) => ({
        at: Number.parseFloat(time) / 100,
        value: Number(pattern.exec(body)?.[1]),
      })),
    )
    .sort((a, b) => a.at - b.at);
}

const DOWN = /translateY\((-?[\d.]+)(?:px)?\)/;
const TURN = /rotate\((-?[\d.]+)deg\)/;
/** The height of the eye: the second number of the scale, or the only one. */
const OPEN = /scale\((?:[\d.]+,)?([\d.]+)\)/;

/** The times from the first to the last stop at which the value is the largest (or the smallest). */
function hold(steps: { at: number; value: number }[], pick: "max" | "min"): [number, number] {
  const extreme = Math[pick](...steps.map((step) => step.value));
  const times = steps.filter((step) => step.value === extreme).map((step) => step.at);
  return [Math.min(...times), Math.max(...times)];
}

/** The x (1) or y (2) coordinates of a path that is written in absolute commands. */
function coordinates(path: Element | null | undefined, axis: 1 | 2): number[] {
  const d = path?.getAttribute("d") ?? "";
  const found = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => Number(m[axis]));
  expect(found.length).toBeGreaterThan(0);
  return found;
}
const ys = (path: Element | null | undefined) => coordinates(path, 2);

const number = (element: Element | null | undefined, name: string) =>
  Number(element?.getAttribute(name));

/** The height of the surface: where the line on the water lies, moved by the rule of the behavior. */
function surface(frame: HTMLElement, css: string, behavior: string): number {
  const line = ys(frame.querySelector(".rs-cb-top"))[0] ?? Number.NaN;
  const moved = new RegExp(
    `\\.rs-cb-b-${behavior} \\.rs-cb-top\\{transform:${DOWN.source}\\}`,
  ).exec(css);
  return line + Number(moved?.[1] ?? 0);
}

describe("Capybara", () => {
  describeSpinnerContract(CapybaraSpinner, CAPYBARA_INFO, {
    spec: "048-capybara",
    scientificName: "Hydrochoerus hydrochaeris",
    behaviors: { soak: 6, swim: 2.4, peek: 5 },
    morphs: ["normal"],
    primary: "body",
    secondary: "mark",
  });

  it("FR-002, FR-010: the parts of the plan and nothing else, so no tail, no towel and no teeth", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      if (shape.closest(".rs-cb-leg")) continue;
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-cb-water": 1,
      "rs-cb-water rs-cb-veil": 1,
      "rs-cb-foam rs-cb-flow": 1,
      "rs-cb-foam rs-cb-top": 1,
      "rs-cb-foam rs-cb-wave rs-cb-w1": 1,
      "rs-cb-foam rs-cb-wave rs-cb-w2": 1,
      "rs-cb-foam rs-cb-ring": 1,
      "rs-cb-steam": 1,
      "rs-cb-steam rs-cb-s2": 1,
      "rs-cb-yuzu": 2,
      "rs-cb-yuzu rs-cb-leaf": 2,
      "rs-cb-rim": 3, // head, far ear, trunk
      "rs-cb-rim rs-cb-ear": 1,
      "rs-cb-f": 3, // trunk, head, ear
      "rs-cb-far": 1, // the ear of the far side
      "rs-cb-ln rs-cb-fur": 1,
      "rs-cb-mk": 2, // muzzle, inside of the ear
      "rs-cb-ln": 1, // mouth
      "rs-cb-eye": 2, // nostril, eye
      "rs-cb-dot": 1,
      "rs-cb-f rs-cb-lid": 1,
    });
  });

  it("FR-003: nostril, eye and ear lie high on the head, the eye behind its middle", () => {
    const { frame } = setup();
    const head = frame.querySelectorAll(".rs-cb-head")[1];
    const box = ys(head?.querySelector(".rs-cb-f"));
    const middle = (Math.min(...box) + Math.max(...box)) / 2;
    const eye = head?.querySelector("circle.rs-cb-eye");
    const nostril = head?.querySelector("ellipse.rs-cb-eye");
    expect(number(eye, "cy")).toBeLessThan(middle);
    expect(number(nostril, "cy")).toBeLessThan(middle);
    expect(Math.abs(number(eye, "cy") - number(nostril, "cy"))).toBeLessThan(2);
    const length = coordinates(head?.querySelector(".rs-cb-f"), 1);
    expect(number(eye, "cx")).toBeLessThan((Math.min(...length) + Math.max(...length)) / 2);
  });

  it("FR-004: four legs, with four toes on each forefoot and three on each hind foot", () => {
    const { frame } = setup();
    for (const side of [".rs-cb-near.rs-cb-leg", ".rs-cb-far.rs-cb-leg"]) {
      const legs = [...frame.querySelectorAll(side)];
      expect(legs).toHaveLength(2); // the edge, and the legs on it
      for (const leg of legs) {
        const toes = (limb: string) =>
          leg.querySelector(`${limb} .rs-cb-toe`)?.getAttribute("d")?.match(/M/g)?.length;
        expect(toes(".rs-cb-fore")).toBe(4);
        expect(toes(".rs-cb-hind")).toBe(3);
      }
    }
  });

  it("FR-005: in the bath the eyes close, the ears turn back and the chin comes down to the water together", () => {
    const { frame, css } = setup({ behavior: "soak" });
    const lid = track(css, "rs-cb-lid", DOWN);
    const wink = track(css, "rs-cb-wink", OPEN);
    const ear = track(css, "rs-cb-ear", TURN);
    const sink = track(css, "rs-cb-sink", DOWN);

    const [closed, opens] = hold(lid, "max");
    expect((opens - closed) * 6).toBeGreaterThanOrEqual(2);
    expect(hold(wink, "min")).toEqual([closed, opens]);
    const starts = Math.max(...wink.filter((s) => s.value === 1 && s.at < closed).map((s) => s.at));
    expect((closed - starts) * 6).toBeGreaterThan(1);
    const [back, forward] = hold(ear, "min");
    expect(Math.min(...ear.map((step) => step.value))).toBeGreaterThanOrEqual(-40); // not pressed flat
    expect(Math.min(...ear.map((step) => step.value))).toBeLessThanOrEqual(-25);
    const [low, rises] = hold(sink, "max");
    for (const [from, to] of [
      [back, forward],
      [low, rises],
    ] as const) {
      expect(Math.abs(from - closed)).toBeLessThan(0.05);
      expect(Math.abs(to - opens)).toBeLessThan(0.05);
    }

    const chin = Math.max(...ys(frame.querySelectorAll(".rs-cb-head .rs-cb-f")[0]));
    const water = surface(frame, css, "soak");
    const heights = sink.map((step) => chin + step.value);
    expect(Math.min(...heights)).toBeLessThan(water - 1.5);
    expect(Math.max(...heights)).toBeGreaterThan(water);
    // The mouth and the nostrils stay above it
    const mouth = Math.max(...ys(frame.querySelectorAll(".rs-cb-ln")[1]));
    expect(mouth + Math.max(...sink.map((step) => step.value))).toBeLessThan(water);
    // The ring on the water starts when the chin has reached it
    const ring = track(css, "rs-cb-ring", /scaleX\(([\d.]+)\)/);
    const still = Math.max(...ring.filter((s) => s.value === 0 && s.at < 0.9).map((s) => s.at));
    expect(still).toBeGreaterThan(0.3);
    expect(still).toBeLessThanOrEqual(low);
  });

  it("FR-005: the eye narrows to a slit before the lid covers it, and the slit it leaves is the closed eye", () => {
    const { frame, css } = setup({ behavior: "soak" });
    const lid = track(css, "rs-cb-lid", DOWN);
    const wink = track(css, "rs-cb-wink", OPEN);
    const eye = frame.querySelector(".rs-cb-wink .rs-cb-eye");
    const [cy, r] = [number(eye, "cy"), number(eye, "r")];
    const floor = Number(/\.rs-cb-wink\{transform-origin:[\d.]+px ([\d.]+)px\}/.exec(css)?.[1]);
    expect(floor).toBeCloseTo(cy + r); // it narrows toward its lower rim
    // The lower edge of the lid: from one side over a control point to the other
    const curve = /V([\d.]+)Q[\d.]+ ([\d.]+)/.exec(
      frame.querySelector(".rs-cb-lid")?.getAttribute("d") ?? "",
    );
    const [side, control] = [Number(curve?.[1]), Number(curve?.[2])];
    const edge = (side + control) / 2; // the lowest point of the lid when it is down
    expect(edge).toBeGreaterThan(side + 1); // a rounded edge, not a straight cut
    const away = Math.min(...lid.map((step) => step.value));
    expect(edge + away).toBeLessThan(cy - r); // clear of the open eye
    const [closed] = hold(lid, "max");
    const lidStarts = Math.max(
      ...lid.filter((s) => s.value === away && s.at < closed).map((s) => s.at),
    );
    const slit = wink.find((step) => step.at > lidStarts);
    expect(slit?.at).toBeLessThan(closed);
    expect(slit?.value).toBeLessThanOrEqual(0.5);
    // What is left: a line, thinner than half of the narrowed eye is wide, and not nothing
    const least = Math.min(...wink.map((step) => step.value));
    expect(floor - edge).toBeGreaterThan(1);
    expect(floor - edge).toBeLessThan(2 * r * least);
    // The glint is gone before the lid comes and does not come back before it has left
    const glint = track(css, "rs-cb-glint", OPEN);
    const [gone, back] = hold(glint, "min");
    expect(gone).toBeLessThanOrEqual(lidStarts);
    const lidGone = lid.find((s) => s.value === away && s.at > closed)?.at;
    expect(back).toBeGreaterThanOrEqual(lidGone ?? 1);
  });

  it("FR-006: the yuzu float at the surface, only in the bath, and bob out of step", () => {
    const { frame, css } = setup({ behavior: "soak" });
    const water = surface(frame, css, "soak");
    const fruit = [...frame.querySelectorAll("circle.rs-cb-yuzu")];
    // The one at the muzzle keeps clear of it and inside the water, wherever it drifts
    const muzzle = Math.max(...coordinates(frame.querySelectorAll(".rs-cb-head .rs-cb-f")[0], 1));
    const slab = Math.max(...coordinates(frame.querySelector(".rs-cb-water"), 1));
    const right = fruit[1];
    expect(number(right, "cx")).toBeGreaterThan(muzzle);
    for (const { value } of track(css, "rs-cb-drift", /translate\((-?[\d.]+)(?:px)?,/))
      expect(number(right, "cx") + number(right, "r") + value).toBeLessThanOrEqual(slab);
    for (const yuzu of fruit) {
      expect(Math.abs(number(yuzu, "cy") - water)).toBeLessThan(number(yuzu, "r"));
      expect(yuzu.closest(".rs-cb-head")).toBeNull();
      expect(yuzu.closest(".rs-cb-bath")).not.toBeNull();
    }
    const names = fruit.map((yuzu) => appliedMotion(yuzu.parentElement as Element, css)?.name);
    expect(new Set(names).size).toBe(2);
    expect(css).toMatch(/\n\.rs-cb-bath,[^{]*\{display:none\}/);
    expect(css).toMatch(/\n\.rs-cb-b-soak \.rs-cb-bath,[^{]*\{display:inline\}/);
    expect(css).not.toMatch(/rs-cb-b-(swim|peek) \.rs-cb-bath/);
  });

  it("FR-007: all four legs paddle, the near and the far leg of a pair half a stroke apart", () => {
    const { frame, css } = setup({ behavior: "swim" });
    expect(css).toMatch(/\.rs-cb-b-swim \.rs-cb-far\.rs-cb-leg\{display:inline\}/);
    for (const part of ["fore", "arm", "paw", "hind", "shin", "heel"]) {
      const [near, far] = ["near", "far"].map((side) => {
        const motions = [...frame.querySelectorAll(`.rs-cb-${side}.rs-cb-leg .rs-cb-${part}`)].map(
          (element) => appliedMotion(element, css),
        );
        expect(motions).toHaveLength(2);
        expect(motions[0]).toEqual(motions[1]); // the edge moves with the leg
        return motions[0];
      });
      expect(near?.name).toBe(far?.name);
      expect(Math.abs((near?.delay ?? 0) - (far?.delay ?? 0))).toBeCloseTo(
        (near?.seconds ?? 0) / 2,
      );
    }
    // The joints of one leg are in step, and the diagonal legs move together
    const delay = (part: string, side: string) =>
      appliedMotion(frame.querySelector(`.rs-cb-${side} .rs-cb-${part}`) as Element, css)?.delay;
    expect(delay("arm", "near")).toBe(delay("fore", "near"));
    expect(delay("paw", "near")).toBe(delay("fore", "near"));
    expect(delay("shin", "far")).toBe(delay("hind", "far"));
    expect(delay("heel", "far")).toBe(delay("hind", "far"));
    expect(delay("hind", "far")).toBe(delay("fore", "near"));

    // The elbow folds forward and the knee backward, most while the leg is brought forward
    const back = hold(track(css, "rs-cb-row", TURN), "max")[0];
    const elbow = track(css, "rs-cb-elbow", TURN);
    const knee = track(css, "rs-cb-knee", TURN);
    for (const step of elbow) expect(step.value).toBeLessThan(0);
    for (const step of knee) expect(step.value).toBeGreaterThan(0);
    expect(hold(elbow, "min")[0]).toBeGreaterThan(back);
    expect(hold(knee, "max")[0]).toBeGreaterThan(back);
  });

  it("FR-007: it swims with the nostril, the eye and the ears above the water and the chin below", () => {
    const { frame, css } = setup({ behavior: "swim" });
    const water = surface(frame, css, "swim");
    const head = frame.querySelectorAll(".rs-cb-head")[1];
    for (const { value } of track(css, "rs-cb-bob", DOWN)) {
      const eye = head?.querySelector("circle.rs-cb-eye");
      // The head turns up by a few degrees more than the body, which lifts the nostril further
      expect(number(eye, "cy") + number(eye, "r") + value).toBeLessThan(water);
      expect(number(head?.querySelector("ellipse.rs-cb-eye"), "cy") + value).toBeLessThan(water);
      expect(Math.max(...ys(head?.querySelector(".rs-cb-f"))) + value).toBeGreaterThan(water + 5);
    }
  });

  it("FR-008: ears, eye and nostril come out together, and the mouth stays under", () => {
    const { frame, css } = setup({ behavior: "peek" });
    const water = surface(frame, css, "peek");
    const rise = track(css, "rs-cb-rise", DOWN);
    const top = Math.min(...rise.map((step) => step.value));
    const deep = Math.max(...rise.map((step) => step.value));
    const head = frame.querySelectorAll(".rs-cb-head")[1];
    const eye = head?.querySelector("circle.rs-cb-eye");
    const nostril = head?.querySelector("ellipse.rs-cb-eye");
    expect(number(eye, "cy") + number(eye, "r") + top).toBeLessThan(water);
    expect(number(nostril, "cy") + number(nostril, "ry") + top).toBeLessThan(water);
    expect(Math.min(...ys(head?.querySelector(".rs-cb-ln"))) + top).toBeGreaterThan(water);
    const ears = Math.min(
      ...ys(head?.querySelector(".rs-cb-ear .rs-cb-f")),
      ...ys(head?.querySelector(".rs-cb-far")),
    );
    // The ears never go under, although the eye and the nostril do
    expect(ears + deep).toBeLessThan(water - 4);
    expect(number(eye, "cy") - number(eye, "r") + deep).toBeGreaterThan(water);
    expect(number(nostril, "cy") - number(nostril, "ry") + deep).toBeGreaterThan(water);
    // It watches for longer than it hides, and turns an ear only while it is out
    const [out, away] = hold(rise, "min");
    expect((away - out) * 5).toBeGreaterThanOrEqual(2);
    for (const { at, value } of track(css, "rs-cb-listen", TURN)) {
      if (value === 0) continue;
      expect(at).toBeGreaterThan(out);
      expect(at).toBeLessThan(away);
    }
  });

  it("FR-009: no wave crosses the face", () => {
    const { frame, css } = setup();
    const head = coordinates(frame.querySelectorAll(".rs-cb-head .rs-cb-f")[0], 1);
    const eye = number(frame.querySelector("circle.rs-cb-eye"), "cx");
    const half = Math.max(...coordinates(frame.querySelector(".rs-cb-wave"), 1));
    for (const name of ["rs-cb-wake", "rs-cb-left", "rs-cb-right"]) {
      const at = track(css, name, /translate\(([\d.]+)px/);
      const size = track(css, name, /scale\(([\d.]+)/);
      at.forEach(({ value }, i) => {
        const reach = half * (size[i]?.value ?? Number.NaN);
        if (name === "rs-cb-right") expect(value - reach).toBeGreaterThan(Math.max(...head));
        else expect(value + reach).toBeLessThan(eye - 5);
      });
    }
  });

  it("FR-009: the water covers the animal and dims it, with the same slab behind and in front", () => {
    const { frame, css } = setup();
    const [behind, veil] = [...frame.querySelectorAll(".rs-cb-water")] as [Element, Element];
    const animal = frame.querySelector(".rs-cb-all") as Element;
    expect(veil.getAttribute("d")).toBe(behind.getAttribute("d"));
    expect(behind.compareDocumentPosition(animal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(animal.compareDocumentPosition(veil) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const opacity = Number(
      /\[data-variant=color\] \.rs-cb-veil\{opacity:([\d.]+)\}/.exec(css)?.[1],
    );
    expect(opacity).toBeGreaterThan(0.3);
    expect(opacity).toBeLessThan(0.8);
    // Mono has no second tone, so nothing is laid over the outline there
    expect(css).toMatch(/\n\.rs-cb-veil\{opacity:0\}/);
    // The slab ends where the line of the surface lies, in the bath too (0.1 is less than a hair)
    const squash = Number(
      /\.rs-cb-b-soak \.rs-cb-water\{transform:scaleY\(([\d.]+)\)\}/.exec(css)?.[1],
    );
    const base = Number(/\.rs-cb-water\{[^}]*transform-origin:50px ([\d.]+)px/.exec(css)?.[1]);
    const height = base - Math.min(...ys(behind));
    expect(Math.abs(base - height * squash - surface(frame, css, "soak"))).toBeLessThan(0.1);
  });

  it("FR-011: mono draws the animal and the water in ink and cuts out the face, the edges and the surface", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("body"), token("eye")];
    expect(ink).not.toBe(paper);
    for (const name of ["far", "mark", "water", "rind", "glint", "steam"])
      expect(token(name)).toBe(ink);
    for (const name of ["edge", "line", "foam", "yuzu", "leaf"]) expect(token(name)).toBe(paper);
  });

  it("FR-012: at rest it is awake in the bath, and swims and peeks with its face out of the water", () => {
    const { css } = setup();
    const lid = Number(new RegExp(`\\.rs-cb-lid\\{[^}]*transform:${DOWN.source}`).exec(css)?.[1]);
    expect(lid).toBe(Math.min(...track(css, "rs-cb-lid", DOWN).map((step) => step.value)));
    const rest = (behavior: string) =>
      Number(
        new RegExp(`\\.rs-cb-b-${behavior} \\.rs-cb-all\\{transform:${DOWN.source}`).exec(css)?.[1],
      );
    const bob = track(css, "rs-cb-bob", DOWN).map((step) => step.value);
    expect(rest("swim")).toBeGreaterThanOrEqual(Math.min(...bob));
    expect(rest("swim")).toBeLessThanOrEqual(Math.max(...bob));
    expect(rest("peek")).toBe(Math.min(...track(css, "rs-cb-rise", DOWN).map((s) => s.value)));
    expect(css).toMatch(/\.rs-cb-wave\{[^}]*transform:scale\(0\)\}/);
  });
});
