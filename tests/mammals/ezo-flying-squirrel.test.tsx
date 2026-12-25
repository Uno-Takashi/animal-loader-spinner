import { describe, expect, it } from "vitest";
import {
  EZO_FLYING_SQUIRREL_INFO,
  EzoFlyingSquirrelSpinner,
} from "../../src/mammals/ezo-flying-squirrel";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, channels, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/042-ezo-flying-squirrel/spec.md that can be verified from the structure. The look
// is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(EzoFlyingSquirrelSpinner);
const BEHAVIORS = ["glide", "nibble", "peek"] as const;
/** The picture each behavior shows. */
const PICTURE = { glide: "rs-ef-fly", nibble: "rs-ef-sit", peek: "rs-ef-den" } as const;

/** One number of every keyframe, in order of time (0 to 1): what the first group of the pattern finds. */
function track(css: string, name: string, pattern: RegExp): { at: number; is: number }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) => {
      const found = pattern.exec(value)?.[1];
      expect(found, `${name} at ${times}`).toBeDefined();
      return times.split(",").map((t) => ({ at: Number.parseFloat(t) / 100, is: Number(found) }));
    })
    .sort((a, b) => a.at - b.at);
}

const ROTATE = /rotate\((-?[\d.]+)deg\)/;
const SHIFT_X = /translateX\((-?[\d.]+)(?:px)?\)/;
const SHIFT_Y = /translateY\((-?[\d.]+)(?:px)?\)/;
const SCALE_X = /scale\(([\d.]+)/;
const SCALE_Y = /scaleY\(([\d.]+)\)/;

type Track = { at: number; is: number }[];

/** The value of a track at a time (0 to 1), on a straight line between two keyframes. */
function valueAt(steps: Track, time: number): number {
  const next = steps.findIndex((step) => step.at >= time);
  const [a, b] = [steps[Math.max(next - 1, 0)], steps[next]];
  if (!a || !b) throw new Error(`no keyframe at ${time}`);
  return a.at === b.at ? b.is : a.is + ((b.is - a.is) * (time - a.at)) / (b.at - a.at);
}

const values = (steps: Track) => steps.map((step) => step.is);
const at = (steps: Track, is: number) => steps.filter((s) => s.is === is).map((s) => s.at);
const one = (frame: Element, selector: string) => {
  const found = frame.querySelectorAll(selector);
  expect(found, selector).toHaveLength(1);
  return found[0] as Element;
};
/** Digits: the strokes of a path of toes, by the point they start from. */
function digits(path: Element): Record<string, number> {
  const count: Record<string, number> = {};
  for (const [, from = ""] of (path.getAttribute("d") ?? "").matchAll(/M([\d.]+ [\d.]+)L/g)) {
    count[from] = (count[from] ?? 0) + 1;
  }
  return count;
}

describe("Ezo flying squirrel", () => {
  describeSpinnerContract(EzoFlyingSquirrelSpinner, EZO_FLYING_SQUIRREL_INFO, {
    spec: "042-ezo-flying-squirrel",
    scientificName: "Pteromys volans",
    behaviors: { glide: 4, nibble: 3, peek: 5 },
    morphs: ["winter", "summer"],
    primary: "body",
    secondary: "belly",
  });

  it("FR-001: each behavior shows its own picture and no other, with the same head", () => {
    for (const behavior of BEHAVIORS) {
      const { frame, css } = setup({ behavior });
      // What the rules leave visible, without any motion: the picture has to hold under reduced motion
      const shown = Object.values(PICTURE).filter((name) => {
        const own = new RegExp(`\\.rs-ef-b-${behavior} \\.${name}[,{][^}]*display:(\\w+)`).exec(
          css.replace(/\}/g, "}\n"),
        )?.[1];
        const base = /^\.rs-ef-sit,\.rs-ef-den\{display:none\}$/m.test(css) && name !== "rs-ef-fly";
        return own === undefined ? !base : own !== "none";
      });
      expect(shown).toEqual([PICTURE[behavior]]);
      expect(
        one(frame, `.${PICTURE[behavior]} .rs-ef-face`).querySelectorAll(".rs-ef-eye"),
      ).toHaveLength(2);
    }
  });

  it("FR-002: four digits on each hand and five on each foot", () => {
    const { frame } = setup();
    const wing = [...frame.querySelectorAll(".rs-ef-fly .rs-ef-toe")].map(digits);
    expect(wing).toHaveLength(4); // hand and foot, left and right
    expect(wing.map((foot) => Object.values(foot))).toEqual([[4], [5], [4], [5]]);
    // The feet are larger than the hands
    const length = (path: Element) =>
      Math.max(
        ...[...(path.getAttribute("d") ?? "").matchAll(/M(\S+) (\S+)L(\S+?) ([\d.]+)/g)].map(
          (m) => {
            const [x = 0, y = 0, toX = 0, toY = 0] = m.slice(1).map(Number);
            return Math.hypot(toX - x, toY - y);
          },
        ),
      );
    const [hand = 0, foot = 0] = [...frame.querySelectorAll(".rs-ef-fly .rs-ef-toe")].map(length);
    expect(foot).toBeGreaterThan(hand);
    const sit = [...frame.querySelectorAll(".rs-ef-sit .rs-ef-toe")].map(digits);
    expect(sit.map((pair) => Object.values(pair))).toEqual([
      [5, 5],
      [4, 4],
    ]);
    const rim = [...frame.querySelectorAll(".rs-ef-over .rs-ef-toe")].map(digits);
    expect(rim.map((hand) => Object.values(hand))).toEqual([[4], [4]]);
  });

  it("FR-003: very large eyes, set to the sides of the head", () => {
    const { frame } = setup();
    const [left, right] = [...frame.querySelectorAll(".rs-ef-fly .rs-ef-eye")];
    const n = (eye: Element | undefined, name: string) => Number(eye?.getAttribute(name));
    const head = (one(frame, ".rs-ef-fly .rs-ef-face").querySelector("path.rs-ef-f") as Element)
      .getAttribute("d")
      ?.match(/[\d.]+/g)
      ?.map(Number)
      .filter((_, i) => i % 2 === 0) as number[];
    const width = Math.max(...head) - Math.min(...head);
    expect((2 * n(left, "ry")) / width).toBeGreaterThanOrEqual(0.25); // 7-9 mm in a head of 35 mm
    expect(n(right, "cx") - n(left, "cx")).toBeGreaterThanOrEqual(width / 2);
  });

  it("FR-004: the membrane joins the hand and the foot of a side, wider in front, and leaves the tail free", () => {
    const { frame } = setup();
    const web = one(frame, ".rs-ef-fly .rs-ef-r .rs-ef-web").getAttribute("d") ?? "";
    const points = [...web.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [
      Number(x),
      Number(y),
    ]);
    const reach = (from: number, to: number) =>
      50 - Math.min(...points.filter(([, y = 0]) => y >= from && y <= to).map(([x = 0]) => x));
    const [hands, feet] = [reach(20, 42), reach(60, 76)];
    expect(feet / hands).toBeGreaterThan(0.6);
    expect(feet / hands).toBeLessThan(0.85);
    const [hand, foot] = [...frame.querySelectorAll(".rs-ef-fly .rs-ef-r .rs-ef-toe")];
    // The corner of the membrane is farther out than the hand
    const tips = (path?: Element) =>
      [...(path?.getAttribute("d") ?? "").matchAll(/L([\d.]+) ([\d.]+)/g)].map((m) =>
        m.slice(1).map(Number),
      );
    expect(50 - Math.min(...tips(hand).map(([x = 0]) => x))).toBeLessThan(hands);
    expect(tips(foot)).toHaveLength(5);
    // The tail hangs on the body and goes on well below the lowest edge of the membrane
    const tail = one(frame, ".rs-ef-tail");
    expect(tail.closest(".rs-ef-half")).toBeNull();
    const end = Math.max(
      ...(
        tail
          .querySelector("path")
          ?.getAttribute("d")
          ?.match(/[\d.]+/g) ?? []
      ).map(Number),
    );
    expect(end - Math.max(...points.map(([, y = 0]) => y))).toBeGreaterThanOrEqual(20);
  });

  it("FR-005: it sways to both sides alike, without a beat, and starts level", () => {
    const { frame, css } = setup();
    const motion = appliedMotion(one(frame, ".rs-ef-sway"), css);
    expect(motion).toMatchObject({ name: "rs-ef-sway", seconds: 4 });
    const roll = track(css, "rs-ef-sway", ROTATE);
    expect(Math.max(...values(roll))).toBe(-Math.min(...values(roll)));
    expect(Math.max(...values(roll))).toBeGreaterThanOrEqual(6);
    expect(Math.max(...values(roll))).toBeLessThanOrEqual(12);
    expect(valueAt(roll, -(motion?.delay ?? 0) / 4)).toBeCloseTo(0);
    // It slips toward the side that is down
    const slip = track(css, "rs-ef-sway", SHIFT_X);
    roll.forEach((step, i) => expect(Math.sign(slip[i]?.is ?? 0)).toBe(Math.sign(step.is)));
    // The limbs trim, they do not beat
    for (const width of values(track(css, "rs-ef-trim", SCALE_X))) {
      expect(width).toBeGreaterThanOrEqual(0.9);
      expect(width).toBeLessThanOrEqual(1.05);
    }
    expect(keyframes(css, "rs-ef-trim")).not.toContain("rotate");
  });

  it("FR-005: the side that is down is the one drawn in, the head stays more level, the tail steers against the body", () => {
    const { frame, css } = setup();
    const roll = track(css, "rs-ef-sway", ROTATE);
    const phase = (selector: string, time: number) => {
      const motion = appliedMotion(frame.querySelector(selector) as Element, css);
      return ((time - (motion?.delay ?? 0)) / 4) % 1;
    };
    const trim = track(css, "rs-ef-trim", SCALE_X);
    const level = track(css, "rs-ef-level", ROTATE);
    const steer = track(css, "rs-ef-steer", ROTATE);
    let checked = 0;
    for (let time = 0; time < 4; time += 0.25) {
      const lean = valueAt(roll, phase(".rs-ef-sway", time));
      if (Math.abs(lean) < 5) continue;
      checked += 1;
      const left = valueAt(trim, phase(".rs-ef-fly .rs-ef-half", time));
      const right = valueAt(trim, phase(".rs-ef-r .rs-ef-half", time));
      // A positive turn is clockwise: the right side is down
      expect(Math.sign(left - right)).toBe(Math.sign(lean));
      const head = lean + valueAt(level, phase(".rs-ef-fly .rs-ef-face", time));
      expect(Math.abs(head)).toBeLessThan(Math.abs(lean) / 2);
      expect(Math.sign(valueAt(steer, phase(".rs-ef-tail", time)))).toBe(-Math.sign(lean));
    }
    expect(checked).toBeGreaterThanOrEqual(6);
    const delay = (selector: string) => appliedMotion(one(frame, selector), css)?.delay ?? 0;
    expect(delay(".rs-ef-tail") - delay(".rs-ef-sway")).toBeCloseTo(0.3); // and it comes later
  });

  it("FR-006: it eats in at least four bites and then pauses; the hands hold the catkin all the time", () => {
    const { frame, css } = setup({ behavior: "nibble" });
    const lift = track(css, "rs-ef-bite", SHIFT_Y);
    const top = Math.min(...values(lift));
    const bites = at(lift, top);
    expect(bites.length).toBeGreaterThanOrEqual(4);
    const low = at(lift, Math.max(...values(lift)));
    expect((Math.max(...low) - Math.min(...low)) * 3).toBeGreaterThanOrEqual(0.8);
    expect(Math.min(...low)).toBeGreaterThan(Math.max(...bites));
    // The hands, the arms and the food move as one, and the food does not get shorter
    const moving = one(frame, ".rs-ef-bite");
    for (const part of [".rs-ef-arm", ".rs-ef-toe", ".rs-ef-food"]) one(moving, part);
    expect(keyframes(css, "rs-ef-bite") + keyframes(css, "rs-ef-turn")).not.toContain("scale");
    const turn = values(track(css, "rs-ef-turn", ROTATE));
    expect(Math.max(...turn) - Math.min(...turn)).toBeGreaterThanOrEqual(10);
  });

  it("FR-006: the hind feet, the body and the branch stay in place while it eats", () => {
    const { frame, css } = setup({ behavior: "nibble" });
    const still = [...one(frame, ".rs-ef-sit").children].filter(
      (part) => !part.matches(".rs-ef-bite") && !part.querySelector(".rs-ef-face"),
    );
    expect(still.length).toBeGreaterThanOrEqual(7);
    for (const part of still) expect(appliedMotion(part, css)).toBeUndefined();
    expect(still.filter((part) => part.matches(".rs-ef-toe"))).toHaveLength(1);
  });

  it("FR-006: the mouth opens for every bite and closes in between, and the catkin stops below the nose", () => {
    const { frame, css } = setup({ behavior: "nibble" });
    expect(css).toMatch(/\.rs-ef-jaw\{[^}]*transform:scaleY\(0\)/); // closed at rest
    const jaw = one(frame, ".rs-ef-sit .rs-ef-jaw");
    expect(appliedMotion(jaw, css)).toMatchObject({ name: "rs-ef-chew", seconds: 3, delay: 0 });
    const open = track(css, "rs-ef-chew", SCALE_Y);
    const lift = track(css, "rs-ef-bite", SHIFT_Y);
    const bites = at(lift, Math.min(...values(lift)));
    for (const bite of bites) expect(valueAt(open, bite)).toBeGreaterThan(0.6);
    bites.slice(1).forEach((bite, i) => {
      const between = (bite + (bites[i] ?? 0)) / 2;
      expect(valueAt(open, between)).toBeLessThan(0.1);
      expect(valueAt(lift, between)).toBeGreaterThan(valueAt(lift, bite) + 1);
    });
    // In the pause it chews, with the mouth less open than for a bite
    const low = at(lift, Math.max(...values(lift)));
    const chews = open.filter(
      (s) => s.is > 0 && s.at > Math.min(...low) && s.at < Math.max(...low),
    );
    expect(chews.length).toBeGreaterThanOrEqual(2);
    for (const chew of chews) expect(chew.is).toBeLessThan(0.6);
    // The tip of the catkin at its highest, against the lower edge of the nose and of the open mouth
    const ys = (part: Element) =>
      [...(part.getAttribute("d") ?? "").matchAll(/[\d.]+ ([\d.]+)/g)].map((m) => Number(m[1]));
    const [, down = 0, size = 0] = (
      one(frame, ".rs-ef-sit .rs-ef-face")
        .parentElement?.getAttribute("transform")
        ?.match(/-?[\d.]+/g) ?? []
    ).map(Number);
    const tip =
      Math.min(...ys(one(frame, ".rs-ef-food").querySelector("path") as Element)) +
      Math.min(...values(lift));
    expect(tip).toBeGreaterThan(
      down + size * Math.max(...ys(one(frame, ".rs-ef-sit .rs-ef-look > .rs-ef-pk"))),
    );
    expect(tip).toBeLessThan(down + size * Math.max(...ys(jaw)));
  });

  it("FR-007: in the hole the face looks to both sides, ducks, and comes back; the hands let go first and return last", () => {
    const { frame, css } = setup({ behavior: "peek" });
    const face = track(css, "rs-ef-out", SHIFT_Y);
    const hands = track(css, "rs-ef-grip", /translate\(\S+?,(-?[\d.]+)(?:px)?\)/);
    const look = track(css, "rs-ef-look", SHIFT_X);
    // It rests out of the hole, so that the pose without motion shows the face
    expect(face[0]?.is).toBe(0);
    expect(hands[0]?.is).toBe(0);
    const leaves = (steps: Track) =>
      Math.max(
        ...at(steps, 0).filter((t) => t < (steps.find((s) => s.is !== 0) as { at: number }).at),
      );
    const returns = (steps: Track) => {
      const away = steps.filter((s) => s.is !== 0).map((s) => s.at);
      return Math.min(...at(steps, 0).filter((t) => t > Math.max(...away)));
    };
    expect(leaves(hands)).toBeLessThan(leaves(face));
    expect(returns(hands)).toBeGreaterThan(returns(face));
    // It looks left and right, both held, while the hands are on the rim
    const [left, right] = [Math.min(...values(look)), Math.max(...values(look))];
    expect(left).toBeLessThan(-1);
    expect(right).toBe(-left);
    for (const side of [left, right]) {
      const [from = 0, to = 0] = at(look, side);
      expect((to - from) * 5).toBeGreaterThanOrEqual(0.5);
      expect(to).toBeLessThan(leaves(hands));
    }
    // The hands and the animal lie behind the trunk; the hands lie over it once more
    const order = [".rs-ef-hole", ".rs-ef-tuck", ".rs-ef-paw", ".rs-ef-me", ".rs-ef-bark"].map(
      (name) => [...one(frame, ".rs-ef-den").children].findIndex((part) => part.matches(name)),
    );
    order.push([...one(frame, ".rs-ef-den").children].indexOf(one(frame, ".rs-ef-over")));
    expect(order).not.toContain(-1);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  // The hole: its middle and the inner edge of the ring around it.
  const hole = (frame: Element) => {
    const ring = one(frame, ".rs-ef-den circle.rs-ef-gr");
    const n = (name: string) => Number(ring.getAttribute(name));
    return { x: n("cx"), y: n("cy"), r: n("r") - 0.9 };
  };

  it("FR-007: it ducks without fading, and the ears and the crown stay over the rim", () => {
    const { frame, css } = setup({ behavior: "peek" });
    for (const name of ["rs-ef-out", "rs-ef-tuck", "rs-ef-grip"]) {
      expect(keyframes(css, name)).not.toContain("opacity");
    }
    const { y, r } = hole(frame);
    const rim = y + r;
    const sink = track(css, "rs-ef-out", SHIFT_Y);
    const small = track(css, "rs-ef-out", SCALE_X);
    const origin = Number(/\.rs-ef-me\{transform-origin:50px ([\d.]+)px\}/.exec(css)?.[1]);
    const [, down = 0, size = 0] = (
      one(frame, ".rs-ef-me .rs-ef-face")
        .parentElement?.getAttribute("transform")
        ?.match(/-?[\d.]+/g) ?? []
    ).map(Number);
    /** Where a height of the drawing of the head is at a time. */
    const height = (of: number, time: number) =>
      origin + valueAt(sink, time) + valueAt(small, time) * (down + size * of - origin);
    const eye = one(frame, ".rs-ef-me .rs-ef-lids").querySelector(".rs-ef-eye") as Element;
    const [cy, ry] = ["cy", "ry"].map((name) => Number(eye.getAttribute(name))) as [number, number];
    const crown = 12.6; // the top of the head in HEAD
    const depths = [...new Set(values(sink))].sort((a, b) => b - a);
    const [deepest = 0, over = 0] = depths;
    const [low = 0] = at(sink, deepest);
    expect(rim - height(crown, low)).toBeGreaterThan(8);
    expect(height(cy, low)).toBeGreaterThan(rim); // the eyes are down
    const [watch = 0, until = 0] = at(sink, over);
    expect(watch).toBeGreaterThan(low);
    expect(until).toBeGreaterThan(watch);
    expect(height(cy + ry, watch)).toBeLessThan(rim); // and then they look over the rim
    expect(height(43.4, low)).toBeLessThan(97); // the chin stays behind the trunk
  });

  it("FR-007: the hands go behind the rim only when they are wholly inside the hole", () => {
    const { frame, css } = setup({ behavior: "peek" });
    // Both pairs, the one behind the trunk and the one over it, are the same drawing with the same motion
    const paws = [...frame.querySelectorAll(".rs-ef-den .rs-ef-paw")];
    expect(paws).toHaveLength(4);
    expect(new Set(paws.map((paw) => paw.innerHTML)).size).toBe(1);
    for (const paw of paws) {
      expect(appliedMotion(paw, css)).toEqual({ name: "rs-ef-grip", seconds: 5, delay: 0 });
    }
    // The hands are never squashed flat
    const flat = track(css, "rs-ef-grip", SCALE_Y);
    expect(Math.min(...values(flat))).toBeGreaterThanOrEqual(0.5);
    const over = track(css, "rs-ef-over", /opacity:([\d.]+)/);
    const shown = at(over, 1);
    const hidden = at(over, 0);
    const swaps = [Math.min(...hidden), Math.max(...hidden)];
    expect(Math.min(...shown.map((t) => Math.abs(t - (swaps[0] ?? 0))))).toBeLessThan(0.001);
    expect(Math.min(...shown.map((t) => Math.abs(t - (swaps[1] ?? 0))))).toBeLessThan(0.001);
    const right = track(css, "rs-ef-grip", /translate\((-?[\d.]+)/);
    const down = track(css, "rs-ef-grip", /translate\(\S+?,(-?[\d.]+)/);
    const [, , py = 0] = (
      /\.rs-ef-paw\{transform-origin:([\d.]+)px ([\d.]+)px\}/.exec(css) ?? []
    ).map(Number);
    const { x, y, r } = hole(frame);
    const farthest = (time: number) =>
      Math.max(
        ...[
          ...(paws[0]?.querySelector(".rs-ef-toe")?.getAttribute("d") ?? "").matchAll(
            /[ML]([\d.]+) ([\d.]+)/g,
          ),
        ].map((m) =>
          Math.hypot(
            Number(m[1]) + valueAt(right, time) - x,
            py + valueAt(flat, time) * (Number(m[2]) - py) + valueAt(down, time) - y,
          ),
        ),
      );
    for (const swap of swaps) expect(farthest(swap)).toBeLessThan(r - 1); // half a finger inside the ring
    expect(farthest(0)).toBeGreaterThan(r + 5); // at rest the fingers lie on the trunk
    // Behind the rim they are out of sight, down to the wrist
    const deepest = at(down, Math.max(...values(down)));
    expect(deepest).toHaveLength(2);
    expect(py + Math.max(...values(down))).toBeGreaterThan(y + r);
  });

  it("FR-008: both eyes blink together, once a cycle and briefly, and the glint goes while they are closed", () => {
    for (const { id: behavior, cycleSeconds } of EZO_FLYING_SQUIRREL_INFO.behaviors) {
      const { frame, css } = setup({ behavior });
      const lids = one(frame, `.${PICTURE[behavior]} .rs-ef-lids`);
      expect(lids.querySelectorAll(".rs-ef-eye")).toHaveLength(2);
      expect(appliedMotion(lids, css)).toEqual({
        name: "rs-ef-blink",
        seconds: cycleSeconds,
        delay: 0,
      });
      const glint = appliedMotion(lids.querySelector(".rs-ef-gl") as Element, css);
      expect(glint).toEqual({ name: "rs-ef-glint", seconds: cycleSeconds, delay: 0 });
    }
    const { css } = setup();
    const open = track(css, "rs-ef-blink", SCALE_Y);
    const [closed = 0, ...more] = open.filter((step) => step.is < 0.5).map((step) => step.at);
    expect(more).toEqual([]);
    const awake = at(open, 1);
    const long =
      Math.min(...awake.filter((t) => t > closed)) - Math.max(...awake.filter((t) => t < closed));
    expect(long * 5).toBeLessThanOrEqual(0.4);
    expect(valueAt(track(css, "rs-ef-glint", /opacity:([\d.]+)/), closed)).toBe(0);
  });

  it("FR-009: no motion of one behavior is mixed into another", () => {
    const { css } = setup();
    const own = {
      glide: ["sway", "bob", "steer", "level", "trim"],
      nibble: ["bite", "turn", "nod", "chew"],
      peek: ["out", "tuck", "look", "tilt", "grip", "over"],
    };
    for (const behavior of BEHAVIORS) {
      const used = [
        ...css.matchAll(new RegExp(`\\.rs-ef-b-${behavior} [^{]*\\{animation:rs-ef-(\\w+)`, "g")),
      ];
      expect(new Set(used.map((m) => m[1]))).toEqual(new Set([...own[behavior], "blink", "glint"]));
    }
  });

  it("FR-010: the winter coat is grey, the summer coat brown, and both are white below with black eyes", () => {
    const warmth = { winter: 0, summer: 0 };
    for (const morph of ["winter", "summer"] as const) {
      const token = (name: string) => setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
      const [r, , b] = channels(token("body"));
      warmth[morph] = r - b;
      expect(lightness(token("belly"))).toBeGreaterThan(700);
      expect(lightness(token("web"))).toBeGreaterThan(lightness(token("body")) + 100);
      expect(lightness(token("web"))).toBeLessThan(lightness(token("belly")));
      expect(lightness(token("eye"))).toBeLessThan(100);
    }
    expect(warmth.winter).toBeLessThan(30);
    expect(warmth.summer).toBeGreaterThan(60);
  });

  it("FR-011: mono is one ink silhouette with the details cut out", () => {
    const token = (name: string) =>
      setup({ variant: "mono" }).frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("body"), token("eye")];
    expect(ink).not.toBe(paper);
    for (const name of ["belly", "web", "pink", "whisker", "bark", "food"])
      expect(token(name)).toBe(ink);
    for (const name of ["dark", "mouth", "line", "fold", "groove", "hole", "chest", "gap"]) {
      expect(token(name)).toBe(paper);
    }
    expect(setup().frame.style.getPropertyValue("--rs-gap")).toBe("transparent");
  });
});
