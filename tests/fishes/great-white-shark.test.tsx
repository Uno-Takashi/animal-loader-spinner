import { describe, expect, it } from "vitest";
import {
  GREAT_WHITE_SHARK_INFO,
  type GreatWhiteSharkBehavior,
  GreatWhiteSharkSpinner,
} from "../../src/fishes/great-white-shark";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Box,
  type Pose,
  type Time,
  apply,
  boxOf,
  dashesOf,
  expectInFrame,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  range,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/070-great-white-shark/spec.md that can be verified from the structure and from where
// the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GreatWhiteSharkSpinner);
const CYCLES = { "swim-glide": 6, "spy-hop": 5 } as const;
const BEHAVIORS = Object.keys(CYCLES) as GreatWhiteSharkBehavior[];
const pose = (behavior: GreatWhiteSharkBehavior, variant?: "mono"): Pose =>
  poseOf(setup({ behavior, variant }).frame);

/** The whole animal, and the group of it that tilts. */
const SHARK = ".rs-ws-r";
const TRUNK = ".rs-ws-p";
const TAIL = ".rs-ws-caudal";
const PECTORAL = ".rs-ws-pectoral";
const DORSAL = ".rs-ws-dorsal";
const HEAD = ".rs-ws-head";
const EYE = ".rs-ws-eye";
const SURFACE = ".rs-ws-front .rs-ws-top";
const only = (p: Pose, part: string): Element => p.all(part)[0] as Element;
/** The contrast between the colors painted on two parts. */
const between = (p: Pose, a: string, b: string, property = "fill"): number =>
  contrast(p.value(a, property, 0) ?? "", p.value(only(p, b), "fill", 0) ?? "");
/** The box of a part in the coordinates of the body, whatever the body does. */
const local = (p: Pose, part: string, t: Time) => {
  const matrix = p.matrix(part, t, TRUNK);
  return boxOf(
    strokesOf(only(p, part))
      .flat()
      .map((point) => apply(matrix, point)),
  );
};
/** How deep the head is at a distance from the trunk. */
const headDepth = (p: Pose, x: number): number =>
  boxOf(
    strokesOf(only(p, HEAD))
      .flat()
      .filter(([u]) => Math.abs(u - x) < 1.2),
  ).height;
/** How far the nose points up, in degrees. */
const noseUp = (p: Pose, t: Time): number => -turnOf(p.matrix(TRUNK, t));

describe("Great white shark", () => {
  describeSpinnerContract(GreatWhiteSharkSpinner, GREAT_WHITE_SHARK_INFO, {
    spec: "070-great-white-shark",
    scientificName: "Carcharodon carcharias",
    behaviors: { "swim-glide": 6, "spy-hop": 5 },
    morphs: ["normal"],
    primary: "body",
    secondary: "belly",
    paper: ["line", "mouth", "eye", "edge"],
  });

  it("FR-001: from the side, facing right, over more than three quarters of the frame", () => {
    const p = pose("swim-glide");
    expect(p.box(SHARK, "rest").width).toBeGreaterThan(75);
    expect(local(p, HEAD, "rest").x).toBeGreaterThan(local(p, TAIL, "rest").x + 50);
    expect(isOver(only(p, PECTORAL), only(p, ".rs-ws-body"))).toBe(true);
    expect(noseUp(p, "rest")).toBeCloseTo(0);
  });

  it("FR-002: the snout is a cone, with the eye in front of the mouth's corner and a mouth with teeth", () => {
    const p = pose("swim-glide");
    const depths = [18, 28, 35, 40].map((x) => headDepth(p, x));
    depths.slice(1).forEach((d, i) => expect(d).toBeLessThan((depths[i] as number) * 0.9));
    const [eye, mouth, teeth] = [EYE, ".rs-ws-mouth", ".rs-ws-teeth"].map((part) =>
      p.box(part, "rest"),
    ) as [Box, Box, Box];
    expect(eye.x).toBeGreaterThan(mouth.left);
    expect(mouth.top).toBeGreaterThan(eye.bottom);
    expect(teeth.left).toBeGreaterThan(mouth.left);
    expect(teeth.right).toBeLessThan(mouth.right);
    expect(between(p, ".rs-ws-teeth", ".rs-ws-mouth")).toBeGreaterThan(4);
  });

  it("FR-003: five long gill slits, all in front of the pectoral fin while both move", () => {
    const p = pose("swim-glide");
    const slits = strokesOf(only(p, ".rs-ws-slits"));
    expect(slits).toHaveLength(5);
    for (const slit of slits.map(boxOf)) {
      expect(slit.height).toBeGreaterThan(headDepth(p, slit.x) / 3);
      expect(slit.x).toBeGreaterThan(local(p, PECTORAL, "rest").right);
    }
    for (const t of moments(6, 0.1)) {
      const [fin, points] = [PECTORAL, ".rs-ws-slits"].map((part) => p.strokes(part, t).flat());
      expect(points?.filter((point) => isInside(point, fin ?? []))).toEqual([]);
    }
  });

  it("FR-004: a tall dorsal fin that begins behind the base of the long pectoral fin, and a minute second dorsal and anal fin", () => {
    const p = pose("swim-glide");
    const [dorsal, pectoral] = [local(p, DORSAL, "rest"), local(p, PECTORAL, "rest")];
    // The base is the top of the fin, where it is on the body
    const fin = p.strokes(PECTORAL, "rest").flat();
    const base = fin.filter(([, y]) => y < boxOf(fin).top + pectoral.height / 8);
    expect(p.box(DORSAL, "rest").right).toBeLessThan(boxOf(base).left);
    expect(dorsal.height).toBeGreaterThan(15);
    expect(dorsal.right).toBeGreaterThan(pectoral.left);
    expect(pectoral.height).toBeGreaterThan(18);
    for (const small of [".rs-ws-dorsal2", ".rs-ws-anal"])
      expect(local(p, small, "rest").height).toBeLessThan(dorsal.height / 3);
    expect(local(p, ".rs-ws-pelvic", "rest").x).toBeGreaterThan(local(p, ".rs-ws-anal", "rest").x);
  });

  it("FR-005: the tail is an upright crescent with lobes of nearly the same length, and a keel at its base", () => {
    const p = pose("swim-glide");
    const tail = strokesOf(only(p, TAIL)).flat();
    const { top, bottom } = boxOf(tail);
    expect(-top / bottom).toBeGreaterThan(1);
    expect(-top / bottom).toBeLessThan(1.4);
    // The fork: the hind edge at the height of the axis lies far in front of both tips
    const hind = (from: number, to: number) =>
      Math.min(...tail.filter(([, y]) => y >= from && y <= to).map(([x]) => x));
    for (const tip of [hind(top, top + 3), hind(bottom - 3, bottom)])
      expect(hind(-2, 2)).toBeGreaterThan(tip + 3);
    const keel = local(p, ".rs-ws-keel", "rest");
    expect(keel.right).toBeGreaterThan(local(p, TAIL, "rest").right);
    expect(between(p, ".rs-ws-keel", TAIL, "stroke")).toBeGreaterThan(1.5);
  });

  it("FR-006: gray above and nearly white below, with a border that goes up and down", () => {
    const p = pose("swim-glide");
    const body = p.value(HEAD, "fill", 0) ?? "";
    const belly = p.value(only(p, ".rs-ws-belly"), "fill", 0) ?? "";
    expect(Math.max(...channels(body)) - Math.min(...channels(body))).toBeLessThan(40);
    expect(lightness(belly)).toBeGreaterThan(650);
    expect(contrast(body, belly)).toBeGreaterThan(3);
    for (const page of ["#ffffff", "#0d1117"]) expect(contrast(body, page)).toBeGreaterThan(3);
    // The border on the head, from the back to the snout
    const border = strokesOf(p.all(".rs-ws-belly").at(-1)).flat();
    const top = border.slice(0, 1 + border.findIndex(([x]) => x > 35)).map(([, y]) => y);
    const steps = top.slice(1).map((y, i) => Math.sign(y - (top[i] as number)));
    expect(runs(range(0, steps.length - 1), (i) => steps[i]).length).toBeGreaterThan(3);
    // Every piece of the body has its white part, and it stays inside the gray outline
    expect(p.all(".rs-ws-belly")).toHaveLength(5);
    for (const white of p.all(".rs-ws-belly")) {
      const gray = white.previousElementSibling as Element;
      const [inner, outer] = [boxOf(strokesOf(white).flat()), boxOf(strokesOf(gray).flat())];
      expect(inner.bottom).toBeLessThan(outer.bottom);
      expect(inner.top).toBeGreaterThan(outer.top + 2);
    }
  });

  it("FR-007: it rises with its nose up while the tail beats, and sinks with its nose down while the tail is still", () => {
    const p = pose("swim-glide");
    const times = moments(6, 0.04);
    const width = (t: Time) => local(p, TAIL, t).width;
    const [still = { from: 0, to: 0 }] = runs(
      times,
      (t) => Math.abs(width(t + 0.04) - width(t)) < 0.01,
    )
      .filter(({ is }) => is)
      .sort((a, b) => b.to - b.from - (a.to - a.from));
    expect(still.to - still.from).toBeGreaterThan(1.8);
    // The last piece carries what every piece in front of it does
    for (const part of [".rs-ws-j4", HEAD]) {
      const level = p.matrix(part, still.from + 0.1, TRUNK);
      for (const t of range(still.from + 0.1, still.to, 0.1))
        p.matrix(part, t, TRUNK).forEach((n, i) => expect(n).toBeCloseTo(level[i] as number, 2));
    }
    const height = (t: number) => p.point(TRUNK, [0, 0], t)[1];
    expect(height(0.6) - height(3.2)).toBeGreaterThan(10);
    for (const t of range(still.from + 0.2, still.to - 0.1, 0.2)) {
      expect(height(t + 0.1)).toBeGreaterThan(height(t));
      expect(noseUp(p, t)).toBeLessThan(0);
    }
    for (const t of times.filter((t) => t > 0.6 && t < 3.2)) {
      expect(height(t + 0.04)).toBeLessThan(height(t));
      expect(noseUp(p, t)).toBeGreaterThan(0);
    }
    const narrow = runs(times, (t) => width(t) < width("rest") * 0.6).filter(({ is }) => is);
    expect(narrow).toHaveLength(3);
    // The specks pass to the left, and sink while the shark rises
    const specks = dashesOf(p, ".rs-ws-specks");
    for (const t of range(0, 5.5, 0.5)) expect(specks.at(t + 0.4)).toBeLessThan(specks.at(t));
    const speck = (t: number) => p.matrix(".rs-ws-specks", t)[5];
    expect(speck(3)).toBeGreaterThan(speck(1) + 5);
  });

  it("FR-008: the tail beats from side to side: narrow and wide, upright all the time, later towards its end", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of moments(CYCLES[behavior], 0.1)) {
        // What is vertical in the drawing stays vertical, and as long as it is
        const [, , c, d] = p.matrix(TAIL, t, TRUNK);
        expect(Math.abs(c)).toBeLessThan(1e-6);
        expect(d).toBeCloseTo(1, 6);
      }
      const widths = moments(CYCLES[behavior], 0.1).map((t) => local(p, TAIL, t).width);
      expect(Math.min(...widths)).toBeLessThan(Math.max(...widths) * 0.6);
      const delays = [".rs-ws-j1", ".rs-ws-j2", ".rs-ws-j3", ".rs-ws-j4"].map((joint) => {
        const motion = p.motion(joint);
        if (!motion) throw new Error(`${joint} does not move`);
        return (motion.delay + motion.seconds) % motion.seconds;
      });
      delays.slice(1).forEach((delay, i) => expect(delay).toBeGreaterThan(delays[i] as number));
    }
  });

  it("FR-009: in a spy hop the body stands steep, eye and mouth come out and the head looks around while the fins stay under", () => {
    const p = pose("spy-hop");
    const surface = (t: Time) => p.box(SURFACE, t);
    const out = (part: string, t: Time) => p.box(part, t).bottom < surface(t).top;
    const seen = runs(moments(5), (t) => out(EYE, t) && out(".rs-ws-mouth", t)).filter((r) => r.is);
    expect(seen).toHaveLength(1);
    const { from, to } = seen[0] as (typeof seen)[number];
    expect(to - from).toBeGreaterThan(1.5);
    for (const t of ["rest" as const, ...range(1.5, 3, 0.25)]) {
      expect(out(EYE, t)).toBe(true);
      expect(noseUp(p, t)).toBeGreaterThan(60);
      expect(noseUp(p, t)).toBeLessThan(80);
      for (const fin of [PECTORAL, DORSAL, TAIL])
        expect(p.box(fin, t).top).toBeGreaterThan(surface(t).y);
    }
    // It looks to one side and to the other while it is out
    const look = range(from, to, 0.1).map((t) => turnOf(p.matrix(HEAD, t, TRUNK)));
    expect(Math.max(...look)).toBeGreaterThan(3);
    expect(Math.min(...look)).toBeLessThan(-3);
    expect(p.box(SHARK, 0).top).toBeGreaterThan(surface(0).bottom);
    expect(noseUp(p, 0)).toBeLessThan(45);
  });

  it("FR-010: the eye never closes, and the surface belongs to the spy hop alone", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior);
      for (const t of moments(CYCLES[behavior], 0.1)) {
        expect(p.opacity(EYE, t)).toBe(1);
        expect(p.matrix(EYE, t, TRUNK)[3]).toBeCloseTo(1, 6);
      }
    }
    expect(pose("swim-glide").opacity(SURFACE, 0)).toBe(0);
    expect(pose("spy-hop").opacity(SURFACE, 0)).toBe(1);
  });

  it("FR-011: in mono a paper line parts the pectoral fin from the body, and there are no specks", () => {
    for (const behavior of BEHAVIORS) {
      const p = pose(behavior, "mono");
      const edge = only(p, ".rs-ws-edge");
      expect(p.value(edge, "stroke", 0)).not.toBe(p.value(PECTORAL, "fill", 0));
      expect(Number.parseFloat(p.value(edge, "stroke-width", 0) ?? "")).toBeGreaterThan(2);
      expect(edge.getAttribute("d")).toBe(only(p, PECTORAL).getAttribute("d"));
      expect(edge.nextElementSibling).toBe(only(p, PECTORAL));
      expect(p.opacity(".rs-ws-specks", 0)).toBe(0);
      expect(p.opacity(".rs-ws-sea", 0)).toBe(0);
    }
    expect(pose("swim-glide").opacity(".rs-ws-specks", 0)).toBe(1);
  });

  it("FR-011: in mono the surface passes behind the shark, with a gap in paper that goes with the body", () => {
    const p = pose("spy-hop", "mono");
    const [line, gap] = [only(p, ".rs-ws-behind .rs-ws-top"), only(p, ".rs-ws-rim")];
    expect([line, gap, SURFACE].map((part) => p.opacity(part, 0))).toEqual([1, 1, 0]);
    expect(pose("spy-hop").opacity(".rs-ws-behind", 0)).toBe(0);
    expect(p.value(gap, "stroke", 0)).toBe(p.value(".rs-ws-edge", "stroke", 0));
    const drawn = p.all("path").filter((path) => [line, gap, only(p, HEAD)].includes(path));
    expect(drawn).toEqual([line, gap, only(p, HEAD)]);
    for (const t of ["rest" as const, ...moments(5, 0.25)])
      p.matrix(gap, t).forEach((n, i) => expect(n).toBeCloseTo(p.matrix(TRUNK, t)[i] as number, 6));
  });

  it("FR-012: nothing jumps at the seam and nothing leaves the frame", () => {
    for (const behavior of BEHAVIORS) {
      expectSeamless(pose(behavior));
      expectInFrame(pose(behavior), CYCLES[behavior]);
    }
  });
});
