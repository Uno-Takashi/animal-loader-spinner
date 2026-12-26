import { describe, expect, it } from "vitest";
import {
  SULPHUR_CRESTED_COCKATOO_INFO,
  type SulphurCrestedCockatooBehavior,
  SulphurCrestedCockatooSpinner,
} from "../../src/birds/sulphur-crested-cockatoo";
import { describeSpinnerContract } from "../contract";
import { channels, chroma, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  distance,
  expectInFrame,
  expectPlanted,
  expectSeamless,
  isOver,
  moments,
  paintOf,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/078-sulphur-crested-cockatoo/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(SulphurCrestedCockatooSpinner);
const posed = (behavior: SulphurCrestedCockatooBehavior, variant: "color" | "mono" = "color") =>
  poseOf(setup({ behavior, variant }).frame);
const BEHAVIORS = SULPHUR_CRESTED_COCKATOO_INFO.behaviors;
const BEAT = 0.8;
const CREST = 4.8;

const HEAD = ".rs-ck-tilt .rs-ck-white";
const BODY = ".rs-ck-trunk > .rs-ck-white";
const NEAR = ".rs-ck-foot";
const FAR = ".rs-ck-claws:not(.rs-ck-foot)";
const BRANCH = ".rs-ck-branch";

const [lower, upper] = [0, 1].map((i) => (pose: Pose) => pose.all(".rs-ck-bill")[i] as Element);

/** The feathers of the crest from the front to the back, each with its highest point as it is drawn. */
function plumes(pose: Pose) {
  return pose
    .all(".rs-ck-plume")
    .map((feather) => {
      const points = strokesOf(feather)[0] as Point[];
      return { feather, tip: points.reduce((a, b) => (b[1] < a[1] ? b : a)) };
    })
    .reverse();
}

/** How far each feather of the crest is turned in the frame, from the front to the back. */
const turns = (pose: Pose, t: Time) =>
  plumes(pose).map(({ feather }) => turnOf(pose.matrix(feather, t)));

const spreadOf = (pose: Pose, t: Time) => {
  const all = turns(pose, t);
  return (all.at(-1) as number) - (all[0] as number);
};

describe("Sulphur-crested cockatoo", () => {
  describeSpinnerContract(SulphurCrestedCockatooSpinner, SULPHUR_CRESTED_COCKATOO_INFO, {
    spec: "078-sulphur-crested-cockatoo",
    scientificName: "Cacatua galerita",
    behaviors: { dance: 3.2, crest: 4.8 },
    morphs: ["normal"],
    primary: "body",
    secondary: "crest",
    paper: ["line", "ring", "glint"],
  });

  it("FR-001: the bill points left, the tail right, and both feet stand on the branch", () => {
    const pose = posed("crest");
    const [bill, head, body] = [upper?.(pose) as Element, HEAD, BODY].map((p) =>
      pose.box(p, "rest"),
    );
    expect(bill?.left).toBeLessThan(head?.left as number);
    expect(body?.right).toBeGreaterThan((head?.right as number) + 20);
    const branch = pose.painted(BRANCH, "rest")?.top as number;
    for (const foot of [NEAR, FAR])
      expect(Math.abs((pose.box(foot, "rest").bottom as number) - branch)).toBeLessThan(1);
  });

  it.each(BEHAVIORS)("FR-001, SC-001: $id stays in the frame and has no seam", (b) => {
    const pose = posed(b.id);
    expectInFrame(pose, b.cycleSeconds);
    expectSeamless(pose);
  });

  it("FR-002: a white bird in a gray rim that shows on a white page", () => {
    const pose = posed("dance");
    for (const part of [HEAD, BODY]) {
      expect(Math.min(...channels(paintOf(pose, part)))).toBeGreaterThan(235);
    }
    for (const rim of pose.all(".rs-ck-rim")) {
      const gray = pose.value(rim, "stroke", "rest") as string;
      expect(contrast(gray, "#ffffff")).toBeGreaterThan(2.5);
      expect(chroma(gray)).toBeLessThan(30);
      // Half of the stroke lies under the white shape
      expect(Number(pose.value(rim, "stroke-width", "rest"))).toBeGreaterThanOrEqual(1.5);
    }
    expect(pose.all(".rs-ck-rim")).toHaveLength(2);
  });

  it("FR-002, FR-009: the bill is dark and gray, hooked, and longer above than below", () => {
    const pose = posed("dance");
    const [low, high] = [lower?.(pose), upper?.(pose)] as [Element, Element];
    for (const part of [low, high]) {
      const color = pose.value(part, "fill", "rest") as string;
      expect(Math.max(...channels(color))).toBeLessThan(90);
      expect(chroma(color)).toBeLessThan(20);
    }
    expect(pose.box(high, "rest").bottom).toBeGreaterThan(pose.box(low, "rest").bottom);
    // The hook: the lowest point is thin and lies in front
    const outline = strokesOf(high)[0] as Point[];
    const tip = outline.reduce((a, b) => (b[1] > a[1] ? b : a));
    const near = outline.filter(([, y]) => y > tip[1] - 2).map(([x]) => x);
    expect(Math.max(...near) - Math.min(...near)).toBeLessThan(2.5);
  });

  it("FR-002, FR-009: a dark eye in a pale ring without a hue", () => {
    const pose = posed("dance");
    const ring = paintOf(pose, ".rs-ck-ring");
    expect(lightness(paintOf(pose, ".rs-ck-eye"))).toBeLessThan(120);
    expect(lightness(ring)).toBeGreaterThan(550);
    expect(chroma(ring)).toBeLessThan(20);
    const [eye, around] = [pose.box(".rs-ck-eye", "rest"), pose.box(".rs-ck-ring", "rest")];
    expect(eye.right - eye.left).toBeGreaterThan((around.right - around.left) / 2);
    expect(around.right - eye.right).toBeGreaterThan(0.5);
    expect(eye.left - around.left).toBeGreaterThan(0.5);
  });

  it("FR-003: yellow, narrow feathers that curl forward, and a white one along the front", () => {
    const pose = posed("dance");
    const feathers = plumes(pose);
    expect(feathers.length).toBeGreaterThanOrEqual(5);
    for (const { feather, tip } of feathers) {
      const [r, g, b] = channels(pose.value(feather, "fill", "rest") as string);
      expect(Math.min(r, g) - b).toBeGreaterThan(120);
      // As they are drawn they stand upright: the tip lies in front of the whole base
      const [points = []] = strokesOf(feather);
      const base = points.filter(([, y]) => y > 31).map(([x]) => x);
      expect(tip[0]).toBeLessThan(Math.min(...base));
      expect(Math.max(...base) - Math.min(...base)).toBeLessThan((32 - tip[1]) / 2);
    }
    const front = feathers[0]?.feather as Element;
    expect(pose.value(".rs-ck-brow", "fill", "rest")).toBe(pose.value(HEAD, "fill", "rest"));
    expect(isOver(pose.all(".rs-ck-brow")[0] as Element, front)).toBe(true);
    expect(pose.box(".rs-ck-brow", "rest").bottom).toBeGreaterThan(
      pose.box(HEAD, "rest").top as number,
    );
  });

  it("FR-004, FR-009: gray feet, two toes forward and two backward on each foot", () => {
    const pose = posed("crest");
    for (const [foot, shank] of [
      [NEAR, ".rs-ck-shank > .rs-ck-toes:not(.rs-ck-foot)"],
      [FAR, `${BRANCH} + .rs-ck-toes`],
    ] as const) {
      for (const part of [foot, shank])
        expect(chroma(pose.value(part, "stroke", "rest") as string)).toBeLessThan(20);
      const heel = pose.strokes(shank, "rest")[0]?.at(-1)?.[0] as number;
      const ends = pose.strokes(foot, "rest").flatMap((line) => [line[0], line.at(-1)] as Point[]);
      const claws = ends.filter(([, y]) => y > 88).map(([x]) => x);
      expect(claws.filter((x) => x < heel)).toHaveLength(2);
      expect(claws.filter((x) => x > heel)).toHaveLength(2);
    }
  });

  it("FR-005: it bows on both feet and rises with the near foot before its breast, once a beat", () => {
    const pose = posed("dance");
    const [up, down] = [0, BEAT / 2];
    const headAt = (t: number) => pose.box(HEAD, t).top as number;
    expect(headAt(down) - headAt(up)).toBeGreaterThan(15);
    for (const t of ["rest", up] as const) {
      const foot = pose.box(NEAR, t);
      expect(foot.right).toBeLessThan(pose.box(BODY, t).left + 1);
      // Beside the breast, above the middle of the wing, and upright: higher than wide
      const wing = pose.box(".rs-ck-wing", t);
      expect((foot.top + foot.bottom) / 2).toBeLessThan((wing.top + wing.bottom) / 2);
      expect(foot.bottom - foot.top).toBeGreaterThan(1.5 * (foot.right - foot.left));
    }
    // Both feet are down while the head is lowest
    const times = moments(BEAT);
    const lowest = times.filter((t) => headAt(t) > headAt(down) - 1);
    for (const t of lowest) expect(pose.box(NEAR, t).bottom).toBeGreaterThan(88);
    // Four bows in the four beats of a cycle
    const bows = runs(moments(3.2), (t) => headAt(t) > headAt(down) - 5).filter(({ is }) => is);
    expect(bows).toHaveLength(4);
  });

  it("FR-005: the crest stays open while it dances", () => {
    const pose = posed("dance");
    for (const t of ["rest", ...moments(3.2)] as Time[])
      expect(spreadOf(pose, t)).toBeGreaterThan(60);
  });

  it("FR-006: the far foot never moves, the near one is planted while the bird is lowest", () => {
    const pose = posed("dance");
    const still = () => 0;
    expectPlanted((t) => pose.point(FAR, [47.5, 85.6], t), still, {
      from: 0,
      to: 3.2,
      slack: 0.01,
    });
    const [from, to] = [0.38 * BEAT, 0.62 * BEAT];
    const toe: Point = [58.5, 88.4];
    expectPlanted((t) => pose.point(NEAR, toe, t), still, { from, to, slack: 0.05 });
    expect(pose.point(NEAR, toe, (from + to) / 2)).toEqual(toe.map((n) => expect.closeTo(n, 1)));
  });

  it("FR-006: the near foot passes above the far one and is set straight down on its place", () => {
    const pose = posed("dance");
    const far = pose.box(FAR, "rest");
    const place = pose.box(NEAR, BEAT / 2);
    expect(place.left).toBeGreaterThan(far.right + 1);
    for (const t of moments(BEAT, 0.01)) {
      const foot = pose.box(NEAR, t);
      if (foot.left < far.right) expect(foot.bottom).toBeLessThan(far.top);
      if (foot.bottom > far.top + 1) expect(Math.abs(foot.left - place.left)).toBeLessThan(1);
    }
  });

  it("FR-007: folded, the crest lies back over the crown with its tips turned up", () => {
    const pose = posed("crest");
    const head = pose.box(HEAD, 0);
    for (const { feather, tip } of plumes(pose)) {
      const [x, y] = pose.point(feather, tip, 0);
      expect(x).toBeGreaterThan(head.right - 1);
      // Higher than the middle of the same feather
      expect(y).toBeLessThan(pose.point(feather, [41, 20], 0)[1]);
    }
    expect(spreadOf(pose, 0)).toBeLessThan(20);
  });

  it("FR-007: it rises faster than it is laid back and spreads, while the feet stand still", () => {
    const pose = posed("crest");
    const front = (t: number) => turns(pose, t)[0] as number;
    const times = moments(CREST, 0.02);
    const steps = times.slice(1).map((t, i) => front(t) - front(times[i] as number));
    expect(-Math.min(...steps)).toBeGreaterThan(1.5 * Math.max(...steps));
    const open = times.reduce((a, b) => (front(b) < front(a) ? b : a));
    expect(spreadOf(pose, open)).toBeGreaterThan(spreadOf(pose, 0) + 50);
    expect(front(open)).toBeLessThan(-20);
    // It fans out on the way up, not while it still lies on the head
    const rising = times.filter((t) => t < open);
    const lying = rising.filter((t) => front(t) > front(0) - 15).at(-1) as number;
    const halfway = rising.find((t) => front(t) < (front(0) + front(open)) / 2) as number;
    expect(spreadOf(pose, lying)).toBeLessThan(30);
    expect(spreadOf(pose, halfway)).toBeGreaterThan(spreadOf(pose, 0) + 15);
    expect(spreadOf(pose, halfway)).toBeLessThan(spreadOf(pose, open) - 15);
    expect(spreadOf(pose, "rest")).toBeGreaterThan(60);
    for (const foot of [NEAR, FAR])
      for (const t of times) expect(pose.matrix(foot, t)).toEqual(pose.matrix(foot, "rest"));
  });

  it("FR-007: the bird ducks before the crest goes up and stretches with it", () => {
    const pose = posed("crest");
    const top = (t: number) => pose.box(HEAD, t).top;
    const [folded, ducked, open] = [top(0), top(0.2 * CREST), top(0.32 * CREST)];
    expect(ducked - folded).toBeGreaterThan(1);
    expect(folded - open).toBeGreaterThan(1);
  });

  it("FR-008: the line between bill and face runs along both parts of the bill", () => {
    const pose = posed("dance", "mono");
    const bills = pose.all(".rs-ck-bill");
    const edges = bills.flatMap((bill) => pose.strokes(bill, "rest").flat());
    const lines = pose.strokes(pose.all(".rs-ck-line")[0] as Element, "rest");
    for (const point of lines.flat())
      expect(Math.min(...edges.map((edge) => distance(edge, point)))).toBeLessThan(1);
    const high = pose.box(bills[1] as Element, "rest");
    const ys = lines.flat().map(([, y]) => y);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(0.75 * (high.bottom - high.top));
  });

  it("FR-008: in mono, paper lines part wing, bill and the lifted thigh from the body", () => {
    const pose = posed("dance", "mono");
    const paper = pose.value(".rs-ck-ring", "fill", 0);
    expect(paper).not.toBe(pose.value(BODY, "fill", 0));
    const thigh = ".rs-ck-feather";
    for (const part of [".rs-ck-wing", thigh, ...pose.all(".rs-ck-line")]) {
      expect(pose.value(part, "stroke", 0)).toBe(paper);
      expect(Number.parseFloat(pose.value(part, "stroke-width", 0) as string)).toBeGreaterThan(1);
    }
    // Planted, the thigh is part of the outline
    expect(pose.value(thigh, "stroke", BEAT / 2)).not.toBe(paper);
    expect(posed("crest", "mono").value(thigh, "stroke", "rest")).not.toBe(paper);
  });
});
