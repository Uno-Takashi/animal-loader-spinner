import { describe, expect, it } from "vitest";
import { AFRICAN_ELEPHANT_INFO, AfricanElephantSpinner } from "../../src/mammals/african-elephant";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  boxOf,
  distance,
  expectPlanted,
  expectSeamless,
  moments,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/057-african-elephant/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(AfricanElephantSpinner);

const CYCLES = { "dust-bath": 4, "ear-flap": 3.2, walk: 3.2 };
type Behavior = keyof typeof CYCLES;
const BEHAVIORS = Object.keys(CYCLES) as Behavior[];

/** The joints of a leg, in the coordinates it is drawn in. */
const ANKLE: Point = [51, 88];
const KNEE: Point = [51, 76];

const x = (p: Point) => p[0];
const y = (p: Point) => p[1];

function body(behavior: Behavior, morph?: "tsavo-red" | "etosha-white") {
  const pose = poseOf(setup({ behavior, morph }).frame);
  const links = pose.all(".rs-ae-t0,.rs-ae-ta,.rs-ae-tb,.rs-ae-tc");
  const trunk = pose.all(".rs-ae-k")[0]?.lastElementChild as Element;
  const legs = ["far hind", "far fore", "near hind", "near fore"].map((name, i) => {
    const at = (part: string, point: Point) => (t: number) =>
      pose.point(pose.all(part)[i] as Element, point, t);
    return {
      name,
      toe: at(".rs-ae-r", [54, 94]),
      ankle: [at(".rs-ae-r", ANKLE), at(".rs-ae-s", ANKLE)] as const,
      knee: [at(".rs-ae-s", KNEE), at(".rs-ae-h", KNEE)] as const,
      hip: at(".rs-ae-h", [51, 57]),
    };
  });
  return {
    pose,
    links,
    legs,
    trunk,
    tip: (t: number) => pose.point(links.at(-1) as Element, [0, 13], t),
    root: (t: number) => pose.point(links[0] as Element, [0, 0], t),
    crown: (t: number) => pose.point(".rs-ae-n", [62, 28.5], t),
    /** The height of the back at a distance from the left. */
    back: (at: number, t: Time) => {
      const near = pose.strokes(trunk, t).flat();
      return boxOf(near.filter((p) => Math.abs(x(p) - at) < 2)).top;
    },
  };
}

describe("African elephant", () => {
  describeSpinnerContract(AfricanElephantSpinner, AFRICAN_ELEPHANT_INFO, {
    spec: "057-african-elephant",
    scientificName: "Loxodonta africana",
    behaviors: CYCLES,
    morphs: ["gray", "tsavo-red", "etosha-white"],
    primary: "body",
    secondary: "ear",
  });

  it("FR-001: the back is lower in the middle than at the rump and the withers", () => {
    const { back } = body("walk");
    const middle = Math.max(...range(24, 42, 2).map((at) => back(at, "rest")));
    expect(middle).toBeGreaterThan(back(18, "rest") + 2);
    expect(middle).toBeGreaterThan(back(49, "rest") + 2);
  });

  it("FR-002: the ear covers the shoulder, rises above the neck, and ends in a point", () => {
    const { pose, back } = body("walk");
    const ear = pose.box(".rs-ae-e", "rest");
    const leg = pose.box(pose.all(".rs-ae-r")[3] as Element, "rest");
    expect(ear.left).toBeLessThan(leg.left - 5);
    expect(ear.right).toBeGreaterThan(leg.right - 5);
    expect(ear.top).toBeLessThan(back(49, "rest"));
    const outline = pose.strokes(".rs-ae-e", "rest").flat();
    const width = (share: number) =>
      boxOf(outline.filter((p) => Math.abs(y(p) - ear.top - share * ear.height) < 2)).width;
    expect(width(0.92)).toBeLessThan(width(0.5) / 2);
  });

  it("FR-003: the trunk tapers, reaches the ground, and ends in two fingers", () => {
    const { pose, links, tip } = body("walk");
    for (const link of links.slice(1)) expect(pose.own(link, "rest")[0]).toBeLessThan(1);
    expect(y(tip(0))).toBeGreaterThan(pose.box(".rs-ae-gr", "rest").top - 12);
    // Two rounded ends beside the notch in the middle
    const end = strokesOf(links.at(-1)?.lastElementChild as Element).flat();
    const notch = boxOf(end.filter((p) => Math.abs(x(p)) < 0.3)).bottom;
    for (const side of [-1, 1])
      expect(boxOf(end.filter((p) => x(p) * side > 0.3)).bottom).toBeGreaterThan(notch + 1);
  });

  it("FR-003: no piece of the trunk comes off, and none bends by more than 30 degrees", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, links } = body(behavior);
      for (const t of moments(CYCLES[behavior]))
        for (const [i, link] of links.slice(1).entries()) {
          const before = links[i] as Element;
          const [end, start] = [pose.point(before, [0, 4.85], t), pose.point(link, [0, 0], t)];
          expect(distance(end, start)).toBeLessThan(0.05);
          expect(Math.abs(turnOf(pose.matrix(link, t, before)))).toBeLessThan(30);
        }
    }
  });

  it("FR-004: one tusk is curved forward and up", () => {
    const { pose, root } = body("walk");
    const outline = pose.strokes(".rs-ae-tk", "rest").flat();
    const { right, bottom, width } = boxOf(outline);
    expect(width).toBeGreaterThan(20);
    expect(right).toBeGreaterThan(x(root(0)) + 10);
    expect(y(outline.find((p) => x(p) === right) as Point)).toBeLessThan(bottom - 5);
  });

  it("FR-005: the trunk dips, swings up rolled in front of the face, and is held over the head", () => {
    const { pose, links, tip, root, crown } = body("dust-bath");
    const heap = pose.box(".rs-ae-hp", "rest");
    const path = runs(moments(4), (t) => {
      const [p, r] = [tip(t), root(t)];
      if (y(p) > heap.top - 1) return "soil";
      if (x(p) > x(r) - 5) return "in front";
      return y(p) < y(crown(t)) ? "over the head" : "under the head";
    });
    const over = path.findIndex(({ is }) => is === "over the head");
    expect(path.map(({ is }) => is).join()).toMatch(
      /^soil,.*in front,over the head,in front,.*soil$/,
    );
    const [up, held] = path.slice(over - 1).map(({ from, to }) => ({ from, to, long: to - from }));
    expect(held?.long).toBeGreaterThan(0.5);
    const [first, last] = [links[3] as Element, links.at(-1) as Element];
    const middle = (up?.from ?? 0) + (up?.long ?? 0) / 2;
    expect(turnOf(pose.matrix(last, middle, first))).toBeLessThan(-100);
  });

  it("FR-006: the dust leaves the raised trunk, flies back, and becomes a coat that slides off", () => {
    const { pose, tip, crown, back } = body("dust-bath");
    const seen = (part: Element) => {
      const times = moments(4, 0.02).filter((t) => pose.box(part, t).width > 0.2);
      return [times[0] ?? 0, times.at(-1) ?? 0] as const;
    };
    const place = (part: Element, t: number) => pose.point(part, [0, 0], t);
    const landings = pose.all(".rs-ae-p").map((puff) => {
      const [first, last] = seen(puff);
      expect(y(tip(first))).toBeLessThan(y(crown(first)));
      expect(distance(place(puff, first), tip(first))).toBeLessThan(5);
      const [at, height] = place(puff, last);
      expect(at).toBeLessThan(x(tip(first)) - 10);
      expect(Math.abs(height - back(at, last))).toBeLessThan(4);
      return { at, last };
    });
    for (const patch of pose.all(".rs-ae-q")) {
      const [first, last] = seen(patch);
      const at = x(place(patch, first));
      expect(landings.some((l) => Math.abs(l.at - at) < 5 && l.last < first + 0.03)).toBe(true);
      expect(y(place(patch, last))).toBeGreaterThan(y(place(patch, 3.3)) + 8);
      expect(pose.box(patch, last).width).toBeLessThan(pose.box(patch, 3.3).width / 3);
    }
  });

  it("FR-006, FR-007: no dust in the other behaviors, and no step while it stands", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = body(behavior);
      if (behavior !== "dust-bath") {
        expect(pose.opacity(".rs-ae-hp", 0)).toBe(0);
        for (const part of pose.all(".rs-ae-p,.rs-ae-hl,.rs-ae-q"))
          for (const t of [0, 1, 2.5]) expect(pose.own(part, t)[0]).toBe(0);
      }
      if (behavior !== "walk")
        for (const part of pose.all(".rs-ae-l,.rs-ae-gr,.rs-ae-k"))
          expect(pose.motion(part)).toBeUndefined();
    }
  });

  it("FR-007: the ear turns out twice around its front edge and shows its back edge", () => {
    const { pose } = body("ear-flap");
    const ear = (t: number) => pose.box(".rs-ae-e", t);
    const rim = (t: number) => pose.box(".rs-ae-ri", t);
    const open = (t: number) => ear(t).width < ear(0).width * 0.75;
    const flaps = runs(moments(3.2), open).filter(({ is }) => is);
    expect(flaps).toHaveLength(2);
    for (const { from, to } of flaps) {
      const t = (from + to) / 2;
      expect(rim(t).left).toBeLessThan(ear(t).left - 2);
      expect(ear(t).top).toBeLessThan(ear(0).top - 1);
    }
    expect(rim(0).left).toBeGreaterThan(ear(0).left);
    const hinge = (part: string, t: number) => pose.point(part, [58, 44], t);
    for (const t of moments(3.2))
      expect(distance(hinge(".rs-ae-v", t), hinge(".rs-ae-n", t))).toBeLessThan(0.1);
  });

  it("FR-008: each foot stands on the passing ground for more than half of the stride", () => {
    const { legs, pose } = body("walk");
    const scale = pose.matrix(".rs-ae-gr", 0)[0];
    const ground = (t: number) =>
      -scale * Number.parseFloat(pose.value(".rs-ae-gr", "stroke-dashoffset", t) ?? "");
    const lands = legs.map(({ name, toe }) => {
      const low = Math.max(...moments(3.2, 0.02).map((t) => y(toe(t))));
      const down = (t: number) => y(toe(((t % 3.2) + 3.2) % 3.2)) > low - 0.05;
      const start = moments(3.2, 0.02).find((t) => down(t) && !down(t - 0.02)) as number;
      const length = range(0, 3.2, 0.02).findIndex((d) => !down(start + d)) * 0.02;
      expect(Math.abs(length / 3.2 - 0.7), name).toBeLessThan(0.1);
      const to = start + length - 0.04;
      expectPlanted(toe, ground, { from: start, to, slack: 0.35, repeat: 26.1 * scale });
      return start;
    });
    // Hind foot, then the forefoot of the same side, then the other side half a stride later
    const [farHind = 0, farFore = 0, nearHind = 0, nearFore = 0] = lands;
    const after = (a: number, b: number) => ((((b - a) / 3.2) % 1) + 1) % 1;
    expect(Math.abs(after(nearHind, nearFore) - 0.2)).toBeLessThan(0.1);
    expect(after(farHind, farFore)).toBeCloseTo(after(nearHind, nearFore), 1);
    expect(after(nearHind, farHind)).toBeCloseTo(0.5, 1);
  });

  it("FR-008: no leg comes apart, the hip stays inside the body, and no knee bends backwards", () => {
    const { legs, pose, trunk } = body("walk");
    for (const { name, ankle, knee, hip } of legs)
      for (const t of moments(3.2)) {
        for (const [end, start] of [ankle, knee])
          expect(distance(end(t), start(t)), `${name} at ${t}`).toBeLessThan(0.05);
        const [a, k, h] = [ankle[0](t), knee[0](t), hip(t)];
        // The knee lies on the line from the ankle to the hip or in front of it
        const side = (x(h) - x(a)) * (y(k) - y(a)) - (y(h) - y(a)) * (x(k) - x(a));
        expect(side, `${name} knee at ${t}`).toBeGreaterThan(-3);
        expect(y(h), `${name} hip at ${t}`).toBeLessThan(pose.box(trunk, t).bottom - 8);
      }
  });

  it("SC-002: nothing jumps, and every part stays inside the frame", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, tip, legs } = body(behavior);
      expectSeamless(pose);
      for (const t of moments(CYCLES[behavior], 0.04)) {
        for (const point of [tip, ...legs.map(({ toe }) => toe)])
          expect(distance(point(t), point(t + 0.02)), `${behavior} at ${t}`).toBeLessThan(5);
        for (const part of pose.all(".rs-ae-t0,.rs-ae-tk,.rs-ae-t,.rs-ae-d,.rs-ae-l,.rs-ae-w")) {
          const { left, right, top, bottom } = pose.box(part, t);
          const where = `${behavior}: ${part.getAttribute("class")} at ${t}`;
          expect(Math.min(left, top), where).toBeGreaterThanOrEqual(0);
          expect(Math.max(right, bottom), where).toBeLessThanOrEqual(100);
        }
      }
    }
  });

  it("FR-009: skin, dust and ground take the color of the soil: red in Tsavo, pale in Etosha", () => {
    const colors = (morph?: "tsavo-red" | "etosha-white") => {
      const { frame } = setup({ morph });
      const [skin = "", dust = "", coat = ""] = ["body", "dust", "coat"].map((name) =>
        frame.style.getPropertyValue(`--rs-${name}`),
      );
      const ground = poseOf(frame).value(".rs-ae-gr", "stroke", 0) ?? "";
      return [skin, dust, coat, ground];
    };
    const [gray, tsavo, etosha] = [colors(), colors("tsavo-red"), colors("etosha-white")];
    const warmth = (color = "") => channels(color)[0] - channels(color)[2];
    for (const color of tsavo) {
      const [red, green, blue] = channels(color);
      expect(red - blue).toBeGreaterThan(80);
      expect(green - blue).toBeLessThan(45);
    }
    expect(lightness(etosha[0] ?? "")).toBeGreaterThan(lightness(gray[0] ?? "") + 10);
    for (const i of [1, 2, 3]) expect(warmth(etosha[i])).toBeLessThan(warmth(gray[i]) / 2);
  });

  it("FR-010: mono cuts out lines, the edges of ear and tusk, nails and eye", () => {
    const { style } = setup({ variant: "mono" }).frame;
    const paper = [...style].filter((name) => style.getPropertyValue(name) === "var(--rs-paper)");
    expect(paper.sort()).toEqual(["--rs-edge", "--rs-eye", "--rs-line", "--rs-nail", "--rs-rim"]);
  });
});
