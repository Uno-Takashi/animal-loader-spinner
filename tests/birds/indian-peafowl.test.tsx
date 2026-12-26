import { describe, expect, it } from "vitest";
import {
  INDIAN_PEAFOWL_INFO,
  type IndianPeafowlBehavior,
  IndianPeafowlSpinner,
} from "../../src/birds/indian-peafowl";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Box,
  type Point,
  type Pose,
  type Time,
  distance,
  expectInFrame,
  expectSeamless,
  isOver,
  poseOf,
  range,
  runs,
  turnOf,
} from "../pose";

// The requirements in specs/073-indian-peafowl/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(IndianPeafowlSpinner);
const CYCLES: Record<IndianPeafowlBehavior, number> = { display: 5, turn: 6 };

/** The tip of a feather and the sole of a foot, in the coordinates they are drawn in. */
const TIP: Point = [0, -56.4];
const SOLE: Point = [0, 0];

const FRONT = ".rs-pf-train";
const BACK = ".rs-pf-off .rs-pf-back";
const UNDER = ".rs-pf-under";
const NECK = ".rs-pf-on .rs-pf-body";
const scene = (behavior: IndianPeafowlBehavior) => poseOf(setup({ behavior }).frame);
const pick = (pose: Pose, selector: string, i = 0) => pose.all(selector).at(i) as Element;
const color = (morph?: "white" | "pied" | "black-shouldered") => {
  const { frame } = setup({ morph });
  return (token: string) => frame.style.getPropertyValue(`--rs-${token}`);
};
/** The feathers of a fan by their angle from upright. */
const angles = (pose: Pose, time: Time, fan = FRONT) =>
  pose
    .all(`${fan} .rs-pf-vane`)
    .map((vane) => {
      const [[x, y], [u, v]] = [pose.point(vane, SOLE, time), pose.point(vane, TIP, time)];
      return (Math.atan2(u - x, y - v) * 180) / Math.PI;
    })
    .sort((a, b) => a - b);

describe("Indian peafowl", () => {
  describeSpinnerContract(IndianPeafowlSpinner, INDIAN_PEAFOWL_INFO, {
    spec: "073-indian-peafowl",
    scientificName: "Pavo cristatus",
    behaviors: { display: 5, turn: 6 },
    morphs: ["normal", "white", "pied", "black-shouldered"],
    primary: "body",
    secondary: "train",
    sameColorAs: { pied: "normal", "black-shouldered": "normal" },
    paper: ["copper", "ring", "seam", "halo", "face", "bar"],
    paperOf: { pied: ["copper", "ring", "seam", "halo", "face", "bar", "bib"] },
  });

  it("FR-001: it stands on two legs, and the bird is in front of its fan", () => {
    const pose = scene("display");
    expect(pose.all(".rs-pf-leg")).toHaveLength(2);
    const [breast, fan, feet] = [
      pose.box(pick(pose, NECK), "rest"),
      pose.box(FRONT, "rest"),
      pose.box(".rs-pf-l", "rest"),
    ];
    expect(feet.bottom).toBeGreaterThan(Math.max(breast.bottom, fan.bottom) + 5);
    expect(breast.top).toBeGreaterThan(fan.top + 15);
    expect(fan.width).toBeGreaterThan(85);
    expect(isOver(pick(pose, NECK), pick(pose, `${FRONT} .rs-pf-vane`))).toBe(true);
  });

  it("FR-002: fifteen feathers form a fan of more than a half circle, with eyespots in rows", () => {
    const pose = scene("display");
    const open = angles(pose, "rest");
    expect(open).toHaveLength(15);
    expect(open[0]).toBeLessThan(-95);
    expect(open.at(-1)).toBeGreaterThan(95);
    for (const [i, angle] of open.slice(1).entries())
      expect(angle - (open[i] as number)).toBeCloseTo(14.4, 1);
    // Every feather has two eyespots: dark in the middle, blue-green around it, then copper
    for (const part of ["copper", "ring", "heart"])
      for (const spots of pose.all(`${FRONT} .rs-pf-${part}`))
        expect(pose.strokes(spots, "rest")).toHaveLength(2);
    const width = (part: string) =>
      Number(pose.value(pick(pose, `${FRONT} .rs-pf-${part}`), "stroke-width", 0));
    expect(width("copper")).toBeGreaterThan(width("ring") + 1);
    expect(width("ring")).toBeGreaterThan(width("heart") + 1);
    const c = color();
    const [red, green, blue] = channels(c("copper"));
    expect(red).toBeGreaterThan(green);
    expect(green).toBeGreaterThan(blue);
    const ring = channels(c("ring"));
    expect(Math.min(ring[1], ring[2])).toBeGreaterThan(ring[0] + 80);
    expect(lightness(c("heart"))).toBeLessThan(lightness(c("ring")) - 60);
  });

  it("FR-003: a blue neck, a crest of five shafts with tips, a white stripe above and below the dark eye", () => {
    const pose = scene("display");
    const c = color();
    const [r, g, b] = channels(c("body"));
    expect(b).toBeGreaterThan(Math.max(r, g) + 80);
    const crest = pick(pose, ".rs-pf-on .rs-pf-crest", -1);
    const tips = pick(pose, ".rs-pf-on .rs-pf-tips");
    expect(pose.strokes(crest, "rest")).toHaveLength(5);
    expect(pose.strokes(tips, "rest")).toHaveLength(5);
    expect(pose.box(tips, "rest").bottom).toBeLessThan(pose.box(crest, "rest").bottom - 4);
    const eye = pose.box(pick(pose, ".rs-pf-on .rs-pf-eye"), "rest");
    const [above, below] = pose.strokes(pick(pose, ".rs-pf-on .rs-pf-face", 0), "rest");
    expect(Math.max(...(above ?? []).map((p) => p[1]))).toBeLessThan(eye.y);
    expect(Math.max(...(below ?? []).map((p) => p[1]))).toBeGreaterThan(eye.bottom);
    expect(contrast(c("face"), c("eye"))).toBeGreaterThan(10);
    expect(contrast(c("face"), c("body"))).toBeGreaterThan(4);
  });

  it("FR-004: the train folds, sinks behind the legs, rises again as a narrow bundle and only then opens", () => {
    const pose = scene("display");
    const spread = (t: number) => Math.max(...angles(pose, t).map(Math.abs));
    for (const t of range(0, 1.7, 0.1)) expect(spread(t)).toBeGreaterThan(95);
    const breast = pose.box(pick(pose, NECK), 2.95);
    expect(pose.box(UNDER, 2.95).bottom).toBeGreaterThan(breast.bottom + 5);
    expect(isOver(pick(pose, ".rs-pf-leg"), pick(pose, `${UNDER} .rs-pf-vane`))).toBe(true);
    const open = pose.box(FRONT, 0);
    for (const t of [...range(2.3, 2.55, 0.05), ...range(3.45, 3.85, 0.05)])
      expect(pose.box(FRONT, t).width, `at ${t}`).toBeLessThan(0.4 * open.width);
    expect(spread(3.9)).toBeLessThan(20);
    expect(pose.box(FRONT, 3.9).top).toBeLessThan(open.top + 3);
    expect(spread(4.8)).toBeGreaterThan(95);
  });

  it("FR-004, FR-012: while the train hangs down its dull underside is seen, and no eyespot", () => {
    const pose = scene("display");
    const spots = pose.all(".rs-pf-dots path");
    for (const t of range(2.65, 3.35, 0.05))
      expect(
        spots.filter((spot) => pose.painted(spot, t)),
        `at ${t}`,
      ).toEqual([]);
    const fill = (fan: string) => pose.value(pick(pose, `${fan} .rs-pf-vane`), "fill", 2.95);
    expect(fill(UNDER)).toBe(fill(BACK));
  });

  it("FR-005: open, the feathers quiver at least four times a second and the eyespots stay in place", () => {
    const pose = scene("display");
    const vane = pick(pose, `${FRONT} .rs-pf-vane`, -1);
    const spots = pick(pose, `${FRONT} .rs-pf-copper`, -1);
    const tip = range(0.1, 1.4, 0.05).map((t) => pose.point(vane, TIP, t)[0]);
    const turns = tip.filter(
      (n, i) => i > 0 && i < tip.length - 1 && (n - tip[i - 1]!) * (tip[i + 1]! - n) < 0,
    );
    expect(turns.length).toBeGreaterThan(2 * 4 * 1.3 - 2);
    expect(Math.max(...tip) - Math.min(...tip)).toBeGreaterThan(2);
    for (const t of range(0, 1.6, 0.05)) expect(pose.box(spots, t).x).toBeCloseTo(50, 1);
  });

  it("FR-006: the wings hang down beside the body while the train is up", () => {
    const pose = scene("display");
    const reach = (t: number) => pose.box(pick(pose, ".rs-pf-near .rs-pf-quill"), t).left;
    expect(reach(1)).toBeLessThan(reach(2.95) - 3);
  });

  it("FR-007: turning, front, side, back and side follow each other, and only one face of the fan is seen", () => {
    const pose = scene("turn");
    const seen = (fan: string, t: number) => pose.opacity(pick(pose, `${fan} .rs-pf-vane`), t);
    for (const t of range(0, 5.96, 0.04)) {
      expect(seen(FRONT, t) + seen(BACK, t), `at ${t}`).toBe(1);
      const chests = pose.all(".rs-pf-chest").map((chest) => pose.opacity(chest, t));
      expect(chests.sort()).toEqual([0, 1]);
    }
    expect([0, 1, 2, 3, 4, 5].map((t) => seen(FRONT, t))).toEqual([1, 1, 0, 0, 0, 1]);
    // They change edge-on, where the fan covers nothing of the breast: right of it at first, then left
    const [fan, neck] = [FRONT, NECK].map((part) => (t: number) => pose.box(pick(pose, part), t));
    for (const t of [1.5, 4.5]) {
      expect(fan!(t).width).toBeLessThan(4);
      expect(pose.box(BACK, t).width).toBeLessThan(4);
    }
    expect(neck!(1.5).left).toBeGreaterThan(fan!(1.5).right - 0.5);
    expect(neck!(4.5).right).toBeLessThan(fan!(4.5).left + 0.5);
  });

  it("FR-007: the head looks ahead at both sides and comes round with its full width, past a view of both eyes", () => {
    const pose = scene("turn");
    const bill = pick(pose, ".rs-pf-on .rs-pf-bill");
    const points = (t: number) => {
      const [base, tip] = [pose.point(bill, SOLE, t), pose.point(bill, [5.4, 0], t)];
      return [tip[0] - base[0], tip[1] - base[1]] as const;
    };
    expect(points(1.45)[0]).toBeGreaterThan(4);
    expect(points(4.55)[0]).toBeLessThan(-4);
    expect(points(5.4)[1]).toBeGreaterThan(3); // towards the viewer
    expect(Math.abs(points(5.4)[0])).toBeLessThan(0.5);
    const skull = pick(pose, ".rs-pf-on .rs-pf-head circle.rs-pf-body");
    const eyes = pose.all(".rs-pf-on .rs-pf-eye");
    const open = (t: number) => eyes.map((eye) => pose.box(eye, t).width / 2.8);
    for (const t of range(4.55, 5.95, 0.05)) {
      expect(pose.box(skull, t).width, `at ${t}`).toBeCloseTo(9.6);
      expect(Math.max(...open(t)), `at ${t}`).toBeGreaterThan(0.45);
    }
    for (const width of open(5.4)) expect(width).toBeCloseTo(0.5, 1);
  });

  it("FR-007: there are two wings, one on each side of the body, and neither is ever a sliver", () => {
    const pose = scene("turn");
    const [front, back] = [".rs-pf-on", ".rs-pf-off"];
    const wing = (layer: string, side: string, t: number) =>
      pose.box(pick(pose, `${layer} .rs-pf-${side} .rs-pf-wing`), t);
    const widest = wing(front, "near", 1.5).width;
    for (const t of range(0, 5.95, 0.05))
      for (const part of pose.all(".rs-pf-wing"))
        expect(pose.box(part, t).width, `at ${t}`).toBeGreaterThan(0.28 * widest);
    expect(wing(front, "near", 0).right).toBeLessThan(50);
    expect(wing(front, "away", 0).left).toBeGreaterThan(50);
    expect(wing(back, "away", 3).right).toBeLessThan(50);
    expect(wing(back, "near", 3).left).toBeGreaterThan(50);
    // From the side one is spread behind the bird, the other out of sight: behind the breast, then behind the first
    const inside = (hidden: Box, cover: Box) =>
      hidden.left > cover.left &&
      hidden.right < cover.right &&
      hidden.top > cover.top &&
      hidden.bottom < cover.bottom;
    const breast = (t: number) => pose.box(pick(pose, NECK), t);
    expect(wing(front, "near", 1.5).x).toBeLessThan(45);
    expect(inside(wing(front, "away", 1.49), breast(1.49))).toBe(true);
    expect(inside(wing(back, "away", 1.51), wing(back, "near", 1.51))).toBe(true);
    expect(wing(front, "away", 4.5).x).toBeGreaterThan(55);
    expect(inside(wing(back, "near", 4.49), wing(back, "away", 4.49))).toBe(true);
    expect(inside(wing(front, "near", 4.51), breast(4.51))).toBe(true);
  });

  it("FR-008: from behind there are white shafts, no colored eyespots and red-brown wings that shake", () => {
    const pose = scene("turn");
    expect(pose.opacity(pick(pose, `${BACK} .rs-pf-ring`), 3)).toBe(0);
    expect(pose.opacity(pick(pose, `${BACK} .rs-pf-heart`), 3)).toBe(0);
    const c = color();
    // What shows through of them is dark
    const blotch = pose.value(pick(pose, `${BACK} .rs-pf-copper`), "stroke", 3) as string;
    expect(lightness(blotch)).toBeLessThan(lightness(c("back")) - 20);
    const shaft = pose.value(pick(pose, `${BACK} .rs-pf-shaft`), "stroke", 3) as string;
    expect(contrast(shaft, c("back"))).toBeGreaterThan(4);
    const [r, g, b] = channels(c("quill"));
    expect(r).toBeGreaterThan(g + 60);
    expect(g).toBeGreaterThan(b);
    const wing = pick(pose, ".rs-pf-off .rs-pf-near .rs-pf-shake");
    const turn = [3, 3.125].map((t) => turnOf(pose.own(wing, t)));
    expect(Math.abs((turn[1] as number) - (turn[0] as number))).toBeGreaterThan(4);
    // The head is behind the fan
    const fan = pick(pose, `${BACK} .rs-pf-vane`);
    expect(isOver(fan, pick(pose, ".rs-pf-off .rs-pf-eye"))).toBe(true);
  });

  it("FR-009: it turns by steps: a foot stands still until it is lifted, and one always stands", () => {
    const pose = scene("turn");
    const foot = (side: string, t: number) => pose.point(`.rs-pf-${side}`, SOLE, t);
    const still = (side: string, t: number) =>
      distance(foot(side, t - 0.005), foot(side, t + 0.005)) < 0.02;
    const times = range(0.01, 5.98, 0.01);
    for (const t of times) expect(still("l", t) || still("r", t), `at ${t}`).toBe(true);
    for (const side of ["l", "r"]) {
      const rests = runs(times, (t) => still(side, t)).filter((r) => r.is && r.to - r.from > 0.1);
      expect(rests).toHaveLength(5);
      for (const [i, { from: down }] of rests.slice(1).entries()) {
        const up = rests[i]!.to;
        const heights = range(up, down, (down - up) / 20).map((t) => foot(side, t)[1]);
        const ground = Math.min(foot(side, up)[1], foot(side, down)[1]);
        expect(Math.min(...heights), `lifted from ${up} to ${down}`).toBeLessThan(ground - 1.5);
      }
    }
    // The toes point ahead: towards the viewer, to the right, away, to the left
    const toes = (side: string, t: number) => {
      const part = pick(pose, `.rs-pf-${side} .rs-pf-toes`);
      const [heel, end] = [pose.point(part, SOLE, t), pose.point(part, [0, 6.4], t)];
      return [Math.round(end[0] - heel[0]), Math.sign(Math.round(end[1] - heel[1]))];
    };
    for (const [side, times] of Object.entries({ l: [0, 1.3, 3, 4.5], r: [0, 1.8, 3.3, 5] }))
      expect(times.map((t) => toes(side, t).join())).toEqual(["0,1", "6,0", "0,-1", "-6,0"]);
  });

  it("FR-010: white is pale all over with a dark eye, pied has scattered white feathers, black-shouldered a dark plain wing", () => {
    const white = color("white");
    for (const token of ["body", "train", "copper", "ring", "heart", "wing", "quill", "back"]) {
      const rgb = channels(white(token));
      expect(Math.max(...rgb) - Math.min(...rgb), token).toBeLessThan(15);
      expect(Math.min(...rgb), token).toBeGreaterThan(215);
    }
    // The eyespots are barely seen, the outline is
    for (const token of ["copper", "ring", "heart"])
      expect(contrast(white(token), white("train")), token).toBeLessThan(1.2);
    expect(contrast(white("seam"), "#ffffff")).toBeGreaterThan(1.6);
    expect(contrast(white("eye"), white("body"))).toBeGreaterThan(10);
    const pale = (morph: "normal" | "pied") => {
      const pose = poseOf(setup({ morph }).frame);
      return pose
        .all(`${FRONT} .rs-pf-vane`)
        .filter((vane) => Math.min(...channels(pose.value(vane, "fill", 0) as string)) > 200)
        .map((vane) => Math.sign(Math.round(pose.point(vane, TIP, 0)[0] - 50)));
    };
    expect(pale("normal")).toEqual([]);
    expect(pale("pied").sort()).toEqual([-1, -1, 1, 1, 1]);
    expect(Math.min(...channels(color("pied")("bib")))).toBeGreaterThan(200); // the belly
    const [normal, black] = [color(), color("black-shouldered")];
    expect(lightness(black("wing"))).toBeLessThan(lightness(normal("wing")) - 100);
    expect(black("bar")).toBe("var(--rs-wing)"); // no bars
    expect(contrast(normal("wing"), normal("bar"))).toBeGreaterThan(4);
  });

  it("FR-011: mono parts the breast from the fan and the feathers from each other", () => {
    const { frame } = setup({ variant: "mono" });
    const pose = poseOf(frame);
    const paper = pose.value(pick(pose, `${FRONT} .rs-pf-copper`), "stroke", 0);
    for (const part of [".rs-pf-on .rs-pf-halo", `${FRONT} .rs-pf-vane`]) {
      expect(Number(pose.value(pick(pose, part), "stroke-width", 0))).toBeGreaterThan(0.8);
      expect(pose.value(pick(pose, part), "stroke", 0)).toBe(paper);
      expect(pose.value(pick(pose, part), "fill", 0)).not.toBe(paper);
    }
  });

  it("SC-001: no motion jumps where it begins again, and nothing leaves the frame", () => {
    for (const behavior of ["display", "turn"] as const) {
      const pose = scene(behavior);
      expectSeamless(pose);
      expectInFrame(pose, CYCLES[behavior], { step: 0.1 });
    }
  });
});
