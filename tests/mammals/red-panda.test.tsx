import { describe, expect, it } from "vitest";
import { RED_PANDA_INFO, RedPandaSpinner } from "../../src/mammals/red-panda";
import type { RedPandaBehavior } from "../../src/mammals/red-panda";
import { describeSpinnerContract } from "../contract";
import { lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  distance,
  expectPlanted,
  expectSeamless,
  moments,
  poseOf,
  range,
  strokesOf,
} from "../pose";

// The requirements in specs/044-red-panda/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RedPandaSpinner);

/** The middle of the sole and the tip of the toes, in the drawing of a paw. */
const SOLE: Point = [4, 3];
const TOES: Point = [0.8, 8.6];

/** The points of a path in its own coordinates. */
const outline = (path: Element) => strokesOf(path).flat();

type Track = (t: Time) => Point;

function animal(behavior: RedPandaBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const { all } = pose;
  const at = (part: Element | undefined, point: Point): Track => {
    if (!part) throw new Error("the part is missing");
    return (t) => pose.point(part, point, t);
  };
  /** The near and the far foot; the far side is drawn first. */
  const both = (selector: string, point: Point) => {
    const [far, near] = all(selector);
    return [at(far, point), at(near, point)] as [far: Track, near: Track];
  };
  const [back] = all(".rs-rp-back > .rs-rp-f");
  const tip = all(".rs-rp-ring").at(-1);
  return {
    pose,
    all,
    at,
    hind: both(".rs-rp-q", SOLE),
    fore: both(".rs-rp-w", SOLE),
    hands: both(".rs-rp-w", TOES),
    eyes: at(all(".rs-rp-eye")[0], [-7.4, 0]),
    ear: at(all(".rs-rp-head .rs-rp-f")[0], [-16.6, -20.4]),
    chin: at(all(".rs-rp-face")[0], [0, 13]),
    neck: at(back, [24, 69]),
    rump: at(back, [66, 68]),
    tailRoot: at(all(".rs-rp-pale")[0], [0, 0]),
    tail: at(tip, [5.4, 0]),
    tailBelow: at(tip, [-1.2, 5]),
    /** The matrix of a part in the group around it. */
    own: pose.own,
  };
}

const GROUND = 92;
/** The seconds of one stride in the walk. */
const STRIDE = 1.4;
/** The time at which a foot touches the ground: it was in the air before and is not after. */
const landing = (foot: Track) =>
  range(0, STRIDE - 0.01, 0.01).find(
    (t) => foot(t)[1] < GROUND - 1.1 && foot(t + 0.03)[1] >= GROUND - 1.1,
  ) ?? Number.NaN;

describe("Red panda", () => {
  describeSpinnerContract(RedPandaSpinner, RED_PANDA_INFO, {
    spec: "044-red-panda",
    scientificName: "Ailurus fulgens",
    behaviors: { "stand-up": 4.2, "branch-rest": 5, walk: 2.8 },
    morphs: ["styani", "fulgens"],
    primary: "body",
    secondary: "ring",
  });

  it("FR-001: it faces left, and the face stays level and turned to the viewer", () => {
    for (const { id, cycleSeconds } of RED_PANDA_INFO.behaviors) {
      const { all, at, eyes, rump } = animal(id);
      const otherEye = at(all(".rs-rp-eye")[1], [-7.4, 0]);
      expect(eyes(0)[0]).toBeLessThan(rump(0)[0] - 30);
      for (const time of range(0, cycleSeconds, 0.05)) {
        const [a, b] = [eyes(time), otherEye(time)];
        const tilt = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        expect(Math.abs(tilt), `${id} at ${time}`).toBeLessThan(7);
      }
    }
  });

  it("FR-001: standing, the front turns to the viewer: a wider belly, the shoulders apart", () => {
    const { all, at, own } = animal("stand-up");
    const belly = (t: number) => own(all(".rs-rp-belly")[0] as Element, t)[3];
    const shoulders = all(".rs-rp-p").map((shoulder) => at(shoulder, [0, 0]));
    expect(shoulders).toHaveLength(2);
    const between = (time: number) => {
      const [far = 0, near = 0] = shoulders.map((shoulder) => shoulder(time)[0]);
      return near - far;
    };
    for (const time of range(1.4, 2.9, 0.1)) {
      expect(belly(time), `belly at ${time}`).toBeGreaterThan(belly(0) * 1.5);
      expect(between(time), `shoulders at ${time}`).toBeGreaterThan(between(0) * 2.5);
    }
    // Both shoulders move, each to its side of the trunk
    const [far, near] = all(".rs-rp-p").map((shoulder) => own(shoulder, 2)[5]);
    expect(far).toBeGreaterThan(2);
    expect(near).toBeLessThan(-2);
  });

  it("FR-002: the tail has twelve rings, pale and dark in turn, and its tip is dark", () => {
    const { all } = animal("stand-up");
    const rings = all(".rs-rp-ring,.rs-rp-pale").map((ring) => ring.getAttribute("class"));
    expect(rings).toEqual(
      Array.from({ length: 12 }, (_, i) => (i % 2 ? "rs-rp-ring" : "rs-rp-pale")),
    );
  });

  it("FR-002: the tail is about two thirds as long as the head and the body, and thick", () => {
    const { all, at, tail, tailRoot, rump } = animal("walk");
    const long = distance(tail(0), tailRoot(0));
    const nose = at(all(".rs-rp-face")[0], [-17.4, 4])(0);
    const ratio = long / (rump(0)[0] - nose[0]);
    expect(ratio).toBeGreaterThan(0.5);
    expect(ratio).toBeLessThan(0.75);
    const across = outline(all(".rs-rp-pale")[2] as Element).map(([, y]) => y);
    expect(Math.max(...across) - Math.min(...across)).toBeGreaterThanOrEqual(12);
  });

  it("FR-003: four legs in the dark color, the belly in the same, the back in the body color", () => {
    const { pose, all } = animal("walk");
    expect(all(".rs-rp-th")).toHaveLength(2);
    expect(all(".rs-rp-up")).toHaveLength(2);
    expect(all(".rs-rp-q,.rs-rp-w")).toHaveLength(4);
    for (const leg of all(".rs-rp-h,.rs-rp-s")) {
      expect(leg.closest(".rs-rp-limb,.rs-rp-far")).toBeTruthy();
    }
    for (const belly of all(".rs-rp-back .rs-rp-solid")) {
      expect(belly.closest(".rs-rp-limb")).toBeTruthy();
    }
    const { frame } = setup();
    for (const limb of all(".rs-rp-limb"))
      for (const paint of ["fill", "stroke"])
        expect(pose.value(limb, paint, 0)).toBe(frame.style.getPropertyValue("--rs-limb"));
    expect(lightness(frame.style.getPropertyValue("--rs-limb"))).toBeLessThan(
      lightness(frame.style.getPropertyValue("--rs-body")) / 1.5,
    );
  });

  it("FR-004: two ears, two eyes, and on each side a brow, a cheek and a stripe below the eye", () => {
    const { all } = animal("stand-up");
    const head = all(".rs-rp-head")[0];
    const count = (selector: string) => head?.querySelectorAll(selector).length;
    expect(count(".rs-rp-f")).toBe(2); // the ears
    expect(count(".rs-rp-eye")).toBe(2);
    expect(count(".rs-rp-mk")).toBe(2);
    expect(count(".rs-rp-lt")).toBe(7); // inside of the ears, cheeks, brows, muzzle
    // The stripe begins at the eye and ends beside the mouth, below it
    const heights = outline(all(".rs-rp-mk")[0] as Element).map(([, y]) => y);
    const eye = Number(head?.querySelector(".rs-rp-eye")?.getAttribute("r"));
    expect(Math.min(...heights)).toBeLessThan(eye);
    expect(Math.max(...heights)).toBeGreaterThan(8);
  });

  it("FR-004, FR-009: the ears are pointed triangles that rise above the skull and stand apart", () => {
    const { all } = animal("stand-up");
    const skull = Math.min(...outline(all(".rs-rp-face")[0] as Element).map(([, y]) => y));
    for (const ear of [".rs-rp-f", ".rs-rp-lt"].map(
      (name) => all(`.rs-rp-head ${name}`)[0] as Element,
    )) {
      const points = outline(ear);
      const heights = points.map(([, y]) => y);
      const [top, bottom] = [Math.min(...heights), Math.max(...heights)];
      expect(top).toBeLessThan(skull - 5);
      expect(Math.max(...points.map(([x]) => x))).toBeLessThan(-2); // the other one is its mirror image
      /** The width of the ear down to a share of its height. A round ear is wide right below its top. */
      const width = (share: number) => {
        const above = points.filter(([, y]) => y <= top + (bottom - top) * share);
        return Math.max(...above.map(([x]) => x)) - Math.min(...above.map(([x]) => x));
      };
      expect(width(0.15) / width(1)).toBeLessThan(0.55);
    }
  });

  it("FR-009: nothing is in the head or on the legs but what the spec names", () => {
    const { pose, all } = animal("stand-up");
    const shapes = (root: Element | undefined) => {
      const counts: Record<string, number> = {};
      for (const shape of root?.querySelectorAll("path,ellipse,circle,rect,line,polygon") ?? []) {
        const name = shape.getAttribute("class") ?? "none";
        counts[name] = (counts[name] ?? 0) + 1;
      }
      return counts;
    };
    // No patch around the eyes, no mask over the nose
    expect(shapes(all(".rs-rp-head")[0])).toEqual({
      "rs-rp-f": 2,
      "rs-rp-face": 1,
      "rs-rp-lt": 7,
      "rs-rp-mk": 2,
      "rs-rp-eye": 2,
      "rs-rp-lash": 2,
      "rs-rp-nose": 1,
      "rs-rp-ln": 1,
    });
    for (const eye of all(".rs-rp-eye")) expect(Number(eye.getAttribute("r"))).toBeLessThan(3);
    // The mouth is a line, not an opening
    expect(pose.value(".rs-rp-ln", "fill", 0)).toBe("none");
    // Two bones and a round paw in each leg, without toes
    const leg = { "rs-rp-rest rs-rp-hem": 1, "rs-rp-fold": 1, "rs-rp-sh": 1 };
    for (const hind of all(".rs-rp-h")) {
      expect(shapes(hind)).toEqual({ ...leg, "rs-rp-th": 1, "rs-rp-solid rs-rp-q": 1 });
    }
    for (const fore of all(".rs-rp-s")) {
      expect(shapes(fore)).toEqual({ ...leg, "rs-rp-up": 1, "rs-rp-solid rs-rp-w": 1 });
    }
  });

  it("FR-005: standing up, the hind feet stay where they are, flat on the ground", () => {
    const { hind } = animal("stand-up");
    for (const foot of hind) {
      const [x, y] = foot(0);
      for (const time of range(0, 4.2, 0.05)) {
        expect(Math.abs(foot(time)[0] - x), `x at ${time}`).toBeLessThan(0.5);
        expect(Math.abs(foot(time)[1] - y), `y at ${time}`).toBeLessThan(0.5);
      }
    }
  });

  it("FR-005: on all fours at first and at the end, upright for more than a second in between", () => {
    const { neck, rump } = animal("stand-up");
    const lean = (time: number) => {
      const [a, b] = [neck(time), rump(time)];
      return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    };
    expect(Math.abs(lean(0))).toBeLessThan(5);
    const upright = range(0, 4.2, 0.05).filter((time) => lean(time) > 80);
    expect((upright.at(-1) ?? 0) - (upright[0] ?? 0)).toBeGreaterThan(1.2);
    expect(upright).toHaveLength(
      Math.round(((upright.at(-1) ?? 0) - (upright[0] ?? 0)) / 0.05) + 1, // once, without a break
    );
  });

  it("FR-005: the forepaws leave the ground together and come back to the same place", () => {
    const { fore } = animal("stand-up");
    for (const paw of fore) {
      const start = paw(0);
      for (const time of [...range(0, 0.6, 0.05), ...range(3.75, 4.2, 0.05)]) {
        expect(Math.abs(paw(time)[0] - start[0]), `x at ${time}`).toBeLessThan(0.7);
        expect(Math.abs(paw(time)[1] - start[1]), `y at ${time}`).toBeLessThan(0.7);
      }
      for (const time of range(0, 4.2, 0.05)) {
        expect(paw(time)[1], `below the ground at ${time}`).toBeLessThan(GROUND + 0.8);
      }
    }
    const [far, near] = fore.map((paw) => range(0, 2, 0.05).find((t) => paw(t)[1] < GROUND - 3));
    expect(Math.abs((far ?? 0) - (near ?? 9))).toBeLessThanOrEqual(0.1);
  });

  it("FR-005: the arms arrive at the ears after the trunk is up, and sink before it leans forward", () => {
    const { hands, eyes, ear, neck } = animal("stand-up");
    const raised = range(0, 4.2, 0.05).filter((t) =>
      hands.every((hand) => hand(t)[1] < eyes(t)[1] && hand(t)[1] > ear(t)[1]),
    );
    const [first = 0, last = 0] = [raised[0], raised.at(-1)];
    expect(last - first).toBeGreaterThan(1);
    const top = Math.min(...range(0, 4.2, 0.05).map((t) => neck(t)[1]));
    const up = range(0, 4.2, 0.05).filter((t) => neck(t)[1] < top + 1.5);
    expect(first).toBeGreaterThan((up[0] ?? 9) + 0.2);
    expect(last).toBeLessThan(up.at(-1) ?? 0);
    // One on each side of the head
    const [far, near] = hands.map((hand) => hand(2)[0]);
    expect(far).toBeLessThan(eyes(2)[0]);
    expect(near).toBeGreaterThan(eyes(2)[0] + 14);
  });

  it("FR-006: the tail is level on all fours and lies on the ground while the animal stands", () => {
    const { tail, tailBelow, tailRoot } = animal("stand-up");
    expect(Math.abs(tail(0)[1] - tailRoot(0)[1])).toBeLessThan(6);
    for (const time of range(1.4, 2.95, 0.05)) {
      expect(Math.abs(tailBelow(time)[1] - GROUND), `at ${time}`).toBeLessThan(2);
    }
    for (const time of range(0, 4.2, 0.05)) {
      expect(tailBelow(time)[1], `below the ground at ${time}`).toBeLessThan(GROUND + 1);
      expect(tail(time)[0], `right edge at ${time}`).toBeLessThan(100);
    }
  });

  it("FR-006, FR-009: the tail stays level while it walks, and is never held up", () => {
    const { tail, tailRoot } = animal("walk");
    for (const time of range(0, 2.8, 0.1)) {
      expect(Math.abs(tail(time)[1] - tailRoot(time)[1]), `at ${time}`).toBeLessThan(6);
    }
  });

  it("FR-007: resting, the four legs hang below the branch and the chin lies on it, eyes closed", () => {
    const { pose, all, at, hands, hind, chin, tail } = animal("branch-rest");
    const bough = all(".rs-rp-bough")[0];
    const [top, bottom] = [at(bough, [21, 76.4])(0)[1], at(bough, [50, 87])(0)[1]];
    for (const paw of [...hands, ...hind]) {
      for (const time of range(0, 5, 0.25)) expect(paw(time)[1]).toBeGreaterThan(bottom + 3);
    }
    expect(Math.abs(chin(0)[1] - top)).toBeLessThan(2);
    // The tail hangs off to the side
    expect(tail(0)[1]).toBeGreaterThan(bottom);
    // Far legs and tail behind the branch, near legs in front of it
    const order = (part: Element | undefined) =>
      (bough?.compareDocumentPosition(part as Element) ?? 0) & Node.DOCUMENT_POSITION_FOLLOWING;
    expect(all(".rs-rp-th,.rs-rp-up").map((leg) => Boolean(order(leg)))).toEqual([
      false,
      false,
      true,
      true,
    ]);
    expect(all(".rs-rp-pale").some(order)).toBe(false);
    for (const lash of all(".rs-rp-lash")) expect(pose.opacity(lash, 0)).toBe(1);
    for (const eye of all(".rs-rp-eye")) expect(pose.opacity(eye, 0)).toBe(0);
  });

  it("FR-007: the branch and the closed eyes belong to the rest, the ground to the walk", () => {
    const shown = (behavior: RedPandaBehavior) => {
      const { pose, all } = animal(behavior);
      return [".rs-rp-bough", ".rs-rp-lash", ".rs-rp-ground"].filter(
        (part) => pose.opacity(all(part)[0] as Element, 0) > 0,
      );
    };
    expect(shown("stand-up")).toEqual([]);
    expect(shown("branch-rest")).toEqual([".rs-rp-bough", ".rs-rp-lash"]);
    expect(shown("walk")).toEqual([".rs-rp-ground"]);
  });

  it("FR-008: a hind foot is followed soon by the forefoot of its side, then the other side", () => {
    const { hind, fore } = animal("walk");
    const start = landing(hind[1]);
    const order = [hind[1], fore[1], hind[0], fore[0]].map(
      (foot) => ((landing(foot) - start + STRIDE + 0.001) % STRIDE) / STRIDE,
    );
    expect(order[1]).toBeGreaterThan(0.08);
    expect(order[1]).toBeLessThan(0.25);
    expect(order[2]).toBeCloseTo(0.5, 1);
    expect((order[3] ?? 0) - (order[2] ?? 0)).toBeCloseTo(order[1] ?? 0, 1);
  });

  it("FR-008: a foot on the ground moves with the ground, and two or more carry the body", () => {
    const { pose, hind, fore } = animal("walk");
    // The dashes move against the offset, and the scene is scaled
    const unit = pose.matrix(".rs-rp-ground", 0)[0];
    const ground = (t: number) =>
      -Number.parseFloat(pose.value(".rs-rp-ground", "stroke-dashoffset", t) ?? "") * unit;
    expect(ground(0.1)).toBeGreaterThan(ground(0)); // to the right: it walks to the left
    const feet = [...hind, ...fore];
    for (const foot of feet) {
      const down = landing(foot);
      expectPlanted(foot, ground, {
        from: down + 0.05,
        to: down + STRIDE * 0.62,
        slack: 2.4,
        repeat: 22.42 * unit,
      });
    }
    const step = 0.05;
    const speed = (ground(step) - ground(0)) / step;
    for (const time of moments(STRIDE, step)) {
      const standing = feet.filter(
        (foot) => Math.min(foot(time)[1], foot(time + step)[1]) > GROUND - 0.35,
      );
      expect(standing.length, `feet on the ground at ${time}`).toBeGreaterThanOrEqual(2);
      for (const foot of standing) {
        const moved = (foot(time + step)[0] - foot(time)[0]) / step;
        expect(Math.abs(moved - speed), `a foot at ${time}`).toBeLessThan(speed * 0.25);
      }
    }
  });

  it("reduced motion: standing up stops upright, every part as in the hold with the arms up", () => {
    const { pose, all, own, hind, hands, eyes, tailBelow } = animal("stand-up");
    // Where the hold ends: for the arms at 67 %, for everything else at 70 % of the cycle
    const parts = all("*").filter((part) => pose.motion(part));
    expect(parts.length).toBeGreaterThan(20);
    for (const part of parts) {
      const hold = part.matches(".rs-rp-s,.rs-rp-e,.rs-rp-w") ? 0.67 : 0.7;
      const held = own(part, hold * 4.2);
      own(part, "rest").forEach((n, i) =>
        expect(n, `${i} of ${part.getAttribute("class")}`).toBeCloseTo(held[i] as number, 2),
      );
    }
    for (const foot of hind) expect(Math.abs(foot("rest")[1] - GROUND)).toBeLessThan(1);
    for (const hand of hands) expect(hand("rest")[1]).toBeLessThan(eyes("rest")[1]);
    expect(Math.abs(tailBelow("rest")[1] - GROUND)).toBeLessThan(2);
  });

  it("reduced motion: walking stops on all fours, in the pose from which it stands up", () => {
    const { hind, fore, hands, tail, tailRoot, eyes } = animal("walk");
    const start = animal("stand-up");
    for (const foot of [...hind, ...fore])
      expect(Math.abs(foot("rest")[1] - GROUND)).toBeLessThan(1);
    const standing = [...start.hind, ...start.fore, ...start.hands, start.tail, start.eyes];
    for (const [i, point] of [...hind, ...fore, ...hands, tail, eyes].entries())
      expect(distance(point("rest"), standing[i]?.(0) as Point), `point ${i}`).toBeLessThan(0.5);
    expect(Math.abs(tail("rest")[1] - tailRoot("rest")[1])).toBeLessThan(6);
  });

  it("reduced motion: resting stops with the legs and the tail hanging, the chin on the branch", () => {
    const { all, at, hands, hind, tail, chin } = animal("branch-rest");
    const bough = all(".rs-rp-bough")[0];
    const [top, bottom] = [at(bough, [21, 76.4])("rest")[1], at(bough, [50, 87])("rest")[1]];
    for (const [i, paw] of [...hands, ...hind].entries()) {
      expect(paw("rest")[1]).toBeGreaterThan(bottom + 3);
      // As they hang when the swing is at its start
      expect(Math.abs(paw("rest")[0] - paw(0)[0]), `paw ${i}`).toBeLessThan(4);
    }
    expect(tail("rest")[1]).toBeGreaterThan(bottom);
    expect(Math.abs(chin("rest")[1] - top)).toBeLessThan(2);
  });

  it("SC-002: nothing jumps at the seam", () => {
    for (const { id } of RED_PANDA_INFO.behaviors) expectSeamless(animal(id).pose);
  });

  it("FR-010: mono cuts the pale rings and the light parts of the face out of one ink shape", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "limb", "far", "ring", "face", "mark", "eye", "bough"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["pale", "light", "lash", "edge"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
  });

  it("FR-011: the Chinese form is darker, with a darker face and a stronger contrast in the tail", () => {
    const tokens = (morph: "styani" | "fulgens") => {
      const { frame } = setup({ morph });
      const light = (name: string) => lightness(frame.style.getPropertyValue(`--rs-${name}`));
      return { body: light("body"), face: light("face"), rings: light("pale") - light("ring") };
    };
    const [chinese, himalayan] = [tokens("styani"), tokens("fulgens")];
    expect(chinese.body).toBeLessThan(himalayan.body);
    expect(chinese.face).toBeLessThan(himalayan.face);
    expect(chinese.rings).toBeGreaterThan(himalayan.rings);
  });
});
