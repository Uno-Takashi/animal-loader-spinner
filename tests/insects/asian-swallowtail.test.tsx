import { describe, expect, it } from "vitest";
import {
  ASIAN_SWALLOWTAIL_INFO,
  AsianSwallowtailSpinner,
} from "../../src/insects/asian-swallowtail";
import type { AsianSwallowtailBehavior } from "../../src/insects/asian-swallowtail";
import { describeSpinnerContract } from "../contract";
import { channels, contrast, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  expectSeamless,
  isOver,
  moments,
  poseOf,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/050-asian-swallowtail/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(AsianSwallowtailSpinner);
const posed = (behavior: AsianSwallowtailBehavior) => poseOf(setup({ behavior }).frame);
const BEHAVIORS = ASIAN_SWALLOWTAIL_INFO.behaviors;

/** The part of the trunk that carries the near wings and the head, and the one with the abdomen. */
const TRUNK = ".rs-aw-trunk:has(> .rs-aw-near)";
const REAR = ".rs-aw-trunk:has(.rs-aw-curl)";
const HINGE: Point = [67, 66];
const LEGS = ".rs-aw-stand path";
const FORELEGS = [".rs-aw-fore1", ".rs-aw-fore2"];
const ANTENNAE = ".rs-aw-trunk > .rs-aw-limb:not(.rs-aw-tuck,.rs-aw-club)";
const CLUBS = ".rs-aw-trunk > .rs-aw-club";

const topOf = (line: Point[]) => line.reduce((a, b) => (b[1] < a[1] ? b : a));

/** The forewing and the hindwing of a side: the forewing reaches higher. */
const wingsOf = (pose: Pose, side: "near" | "far") =>
  pose
    .all(`.rs-aw-${side} > .rs-aw-dark`)
    .map((wing) => ({ wing, shape: strokesOf(wing)[0] as Point[] }))
    .sort((a, b) => topOf(a.shape)[1] - topOf(b.shape)[1]);

/** Where the tip of the forewing of a side is. */
function wingTip(pose: Pose, side: "near" | "far") {
  const [fore] = wingsOf(pose, side);
  const tip = topOf(fore?.shape ?? []);
  return (t: Time) => pose.point(fore?.wing as Element, tip, t);
}

/** How far a pair of wings is open to the viewer: 1 as it is drawn, negative when seen from the other side. */
function openness(pose: Pose, side: "near" | "far") {
  const wing = pose.all(`.rs-aw-${side}`)[0] as Element;
  return (t: Time) => {
    const [a, b, c, d] = pose.own(wing, t);
    return a * d - b * c;
  };
}

/** How far a foreleg has lifted its foot. */
function lift(pose: Pose, leg: string) {
  const foot = strokesOf(pose.all(leg)[0])[0]?.at(-1) as Point;
  return (t: Time) => pose.point(leg, foot, "rest")[1] - pose.point(leg, foot, t)[1];
}

describe("Asian swallowtail", () => {
  describeSpinnerContract(AsianSwallowtailSpinner, ASIAN_SWALLOWTAIL_INFO, {
    spec: "050-asian-swallowtail",
    scientificName: "Papilio xuthus",
    behaviors: { "egg-laying": 5, sip: 5, flutter: 2.4 },
    morphs: ["summer", "spring"],
    sameColorAs: { spring: "summer" },
    primary: "ground",
    secondary: "dark",
  });

  it("FR-001: the head is on the right and higher than the end of the abdomen", () => {
    const pose = posed("egg-laying");
    const [head, tip] = [pose.box("circle.rs-aw-body", "rest"), pose.box(".rs-aw-tip", "rest")];
    expect(head.x - tip.x).toBeGreaterThan(20);
    expect(tip.y).toBeGreaterThan(head.bottom);
  });

  it("FR-002: four wings, one tail on each hindwing, none on the forewings", () => {
    const pose = posed("egg-laying");
    for (const side of ["near", "far"] as const) {
      const [fore, hind, ...more] = wingsOf(pose, side);
      expect(more).toEqual([]);
      expect(boxOf(fore?.shape ?? []).left).toBeGreaterThan(30);
      // The tail is the only part of the outline that comes near the left edge of the frame
      const tail = (hind?.shape ?? []).map(([x]) => x < 20);
      expect(tail.filter((t, i) => t && !tail[i - 1])).toHaveLength(1);
    }
  });

  it("FR-002: the far pair shows behind the near one, at rest and at any time", () => {
    const { frame } = setup();
    const still = poseOf(frame);
    const order = still.all(".rs-aw-far,.rs-aw-near").map((w) => w.classList.contains("rs-aw-far"));
    expect(order).toEqual([true, true, false, false]);
    for (const [side, token] of [
      ["near", "ground"],
      ["far", "shade"],
    ] as const) {
      for (const panel of still.all(`.rs-aw-${side} .rs-aw-pale`)) {
        const color = frame.style.getPropertyValue(`--rs-${token}`);
        expect(still.value(panel, "fill", "rest")).toBe(color);
      }
    }
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const [near, far] = [wingTip(pose, "near"), wingTip(pose, "far")];
      for (const t of ["rest" as const, ...moments(cycleSeconds, 0.02)]) {
        expect(distance(near(t), far(t)), `${id} at ${t}`).toBeGreaterThan(2.5);
        // All four turn about one hinge on the back
        for (const wing of pose.all(".rs-aw-near,.rs-aw-far")) {
          const gap = distance(pose.point(wing, HINGE, t), pose.point(TRUNK, HINGE, t));
          expect(gap, `${id} hinge at ${t}`).toBeLessThan(0.01);
        }
      }
    }
  });

  it("FR-003: the base of the forewing has pale lines lengthwise, not a solid patch", () => {
    const { frame } = setup();
    const pose = poseOf(frame);
    const streak = pose.all(".rs-aw-near .rs-aw-streak")[0] as Element;
    expect(pose.value(streak, "stroke", "rest")).toBe(frame.style.getPropertyValue("--rs-ground"));
    expect(pose.value(streak, "fill", "rest")).toBe("none");
    const lines = strokesOf(streak);
    expect(lines.length).toBeGreaterThanOrEqual(3);
    for (const [from, to] of lines as [Point, Point][]) {
      expect(Math.abs(to[1] - from[1])).toBeGreaterThan(3 * Math.abs(to[0] - from[0]));
      expect(distance(to, [68, 64])).toBeLessThan(7); // near the hinge of the wing
    }
  });

  it("FR-004: six legs that stand and two antennae with clubs, in a color that shows on both pages", () => {
    const { frame } = setup();
    const pose = poseOf(frame);
    const legs = pose.all(LEGS).flatMap((leg) => strokesOf(leg));
    expect(legs).toHaveLength(6);
    for (const leg of legs) expect(leg.at(-1)?.[1]).toBe(89);
    const clubs = strokesOf(pose.all(CLUBS)[0]);
    const lines = strokesOf(pose.all(ANTENNAE)[0]);
    expect(clubs).toHaveLength(2);
    expect(lines).toHaveLength(2);
    lines.forEach((line, i) => {
      const [from, to] = [line[0] as Point, line.at(-1) as Point];
      expect(distance(from, [77, 64.5])).toBeLessThan(5); // on the head
      expect(distance(from, to)).toBeGreaterThan(12);
      expect(Math.min(...(clubs[i] ?? []).map((p) => distance(to, p)))).toBeLessThan(1.5);
    });
    const width = (part: string) => Number(pose.value(part, "stroke-width", "rest"));
    expect(width(CLUBS)).toBeGreaterThan(1.4 * width(ANTENNAE));
    // Neither dark nor light: at least 3:1 on white and on the dark page
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const thin = [LEGS, CLUBS, ANTENNAE, ".rs-aw-lip"].flatMap((part) => pose.all(part));
    for (const part of thin) expect(pose.value(part, "stroke", "rest")).toBe(token("limb"));
    expect(contrast(token("limb"), "#ffffff")).toBeGreaterThan(3);
    expect(contrast(token("limb"), "#0d1117")).toBeGreaterThan(3);
    // The veins and the borders of the wings stay dark
    for (const wing of pose.all(".rs-aw-near > .rs-aw-dark")) {
      expect(pose.value(wing, "fill", "rest")).toBe(token("dark"));
    }
  });

  it("FR-006: all six feet are on what she stands on, the leaf or the flower", () => {
    const pose = posed("sip");
    const feet = pose
      .all(LEGS)
      .flatMap((leg) => strokesOf(leg))
      .map((leg) => leg.at(-1) as Point);
    const leaf = strokesOf(pose.all(".rs-aw-twig .rs-aw-leaf")[0], 60)[0] as Point[];
    for (const [x, y] of feet) {
      const edge = Math.min(...leaf.filter((p) => Math.abs(p[0] - x) < 1).map((p) => p[1]));
      expect(y - edge, `leaf at ${x}`).toBeGreaterThan(-0.3);
      expect(y - edge, `leaf at ${x}`).toBeLessThan(2);
    }
    // The florets are the round dots of a dashed line
    const top = pose.all(".rs-aw-top")[0] as Element;
    const radius = Number(pose.value(top, "stroke-width", "rest")) / 2;
    const gap = Number(pose.value(top, "stroke-dasharray", "rest")?.split(" ")[1]);
    const line = strokesOf(top, 200)[0] as Point[];
    const florets: Point[] = [];
    let run = 0;
    line.forEach((p, i) => {
      run += i ? distance(p, line[i - 1] as Point) : 0;
      if (run >= florets.length * gap) florets.push(p);
    });
    for (const foot of feet) {
      const nearest = Math.min(...florets.map((p) => distance(p, foot)));
      expect(nearest, `floret at ${foot[0]}`).toBeLessThan(radius + 0.2); // it touches one
      expect(nearest, `floret at ${foot[0]}`).toBeGreaterThan(radius - 2); // on its upper edge
    }
  });

  it("FR-005, SC-001: only the forelegs drum, six taps in turn, and come back to the same place", () => {
    const pose = posed("egg-laying");
    const [near, far] = FORELEGS.map((leg) => lift(pose, leg)) as [
      (t: Time) => number,
      (t: Time) => number,
    ];
    const seconds = moments(5, 0.01);
    const taps: { leg: string; high: number }[] = [];
    let up = "";
    for (const t of seconds) {
      const raised = [near(t) > 0.5 ? "near" : "", far(t) > 0.5 ? "far" : ""].filter(Boolean);
      expect(raised.length, `forefeet in the air at ${t}`).toBeLessThanOrEqual(1);
      const [leg = ""] = raised;
      if (leg && leg !== up) taps.push({ leg, high: 0 });
      up = leg;
      const tap = taps.at(-1);
      if (leg && tap) tap.high = Math.max(tap.high, near(t), far(t));
    }
    expect(taps.map(({ leg }) => leg)).toEqual(["near", "far", "near", "far", "near", "far"]);
    for (const { high } of taps) expect(high).toBeGreaterThan(2);
    for (const foot of [near, far]) {
      expect(seconds.filter((t) => foot(t) === 0).length).toBeGreaterThan(seconds.length / 2);
    }
    // They are the pair in front
    const front = pose
      .all(LEGS)
      .flatMap((leg) => strokesOf(leg).map((line) => ({ leg, x: line.at(-1)?.[0] ?? NaN })))
      .sort((a, b) => b.x - a.x);
    const forelegs = FORELEGS.map((leg) => pose.all(leg)[0] as Element);
    expect(new Set(front.slice(0, 2).map(({ leg }) => leg))).toEqual(new Set(forelegs));
    // Neither the antennae nor the proboscis taps
    const head = [ANTENNAE, CLUBS, ".rs-aw-lip"].flatMap((part) => pose.all(part));
    for (const part of head) {
      const start = pose.matrix(part, 0, TRUNK);
      for (const t of moments(5, 0.1)) expect(pose.matrix(part, t, TRUNK)).toEqual(start);
    }
  });

  it("FR-006: a foot that carries weight stays, and the legs stay joined to the trunk", () => {
    for (const behavior of ["egg-laying", "sip"] as const) {
      const pose = posed(behavior);
      for (const leg of pose.all(LEGS)) {
        const drums = behavior === "egg-laying" && leg.matches(".rs-aw-fore");
        for (const line of strokesOf(leg)) {
          const [hip, foot] = [line[0] as Point, line.at(-1) as Point];
          for (const t of moments(5)) {
            const gap = distance(pose.point(leg, hip, t), pose.point(TRUNK, hip, t));
            expect(gap, `${behavior} hip at ${t}`).toBeLessThan(0.3);
            if (drums) continue;
            const slip = distance(pose.point(leg, foot, t), pose.point(leg, foot, "rest"));
            expect(slip, `${behavior} foot at ${t}`).toBeLessThan(0.01);
          }
        }
      }
    }
  });

  it("FR-007, SC-001: drumming ends, the abdomen curls to the leaf, one egg is left, it straightens", () => {
    const pose = posed("egg-laying");
    const seconds = moments(5, 0.01);
    const tip = ".rs-aw-tip";
    const [base, end] = strokesOf(pose.all(tip)[0])[0] as [Point, Point];
    const curl = (t: Time) => turnOf(pose.matrix(".rs-aw-trunk > g > .rs-aw-curl", t, REAR)) + 30;
    /** 0 inside the abdomen, 3 all the way out. */
    const out = (t: Time) => 3 - pose.own(tip, t)[4];
    const bent = Math.min(...seconds.map(curl));
    expect(bent).toBeLessThan(-20); // each of its four joints
    const onLeaf = seconds.filter((t) => curl(t) < bent + 1e-6);
    const starts = seconds.filter((t) => t < (onLeaf[0] ?? NaN) && curl(t) > -1e-6).at(-1) ?? NaN;
    const straight = seconds.find((t) => t > (onLeaf.at(-1) ?? NaN) && curl(t) > -1e-6) ?? NaN;
    for (const t of seconds.filter((s) => s >= starts)) {
      for (const leg of FORELEGS) expect(lift(pose, leg)(t), `a tap at ${t}`).toBe(0);
    }
    // The ovipositor comes out only on the leaf, pointing down and forward, in front of where it was
    expect(out("rest")).toBe(0);
    for (const t of seconds) if (out(t) > 0.1) expect(curl(t), `at ${t}`).toBeLessThan(bent + 0.5);
    const pushed = seconds.filter((t) => out(t) > 3 - 1e-6);
    expect(pushed.length * 0.01).toBeGreaterThan(0.2);
    const egg = pose.box(".rs-aw-egg", 4);
    for (const t of pushed) {
      const [from, to] = [pose.point(tip, base, t), pose.point(tip, end, t)];
      expect(to[0]).toBeGreaterThan(from[0] + 1);
      expect(to[1]).toBeGreaterThan(from[1] + 1);
      expect(distance(to, [egg.x, egg.y])).toBeLessThan(3.5);
      expect(to[0] - pose.point(tip, end, 0)[0]).toBeGreaterThan(12);
    }
    expect(pose.point(tip, end, 0)[1]).toBeLessThan(86);
    // One egg: it grows at the tip, stays behind when the abdomen leaves, and is gone at the seam
    expect(pose.all(".rs-aw-twig *").map((e) => e.getAttribute("class"))).toEqual([
      "rs-aw-l rs-aw-stem",
      "rs-aw-leaf",
      "rs-aw-l rs-aw-vein",
    ]); // nothing else on the leaf
    const seen = (t: Time) =>
      pose.opacity(".rs-aw-egg", t) * (pose.box(".rs-aw-egg", t).width / egg.width);
    expect(egg.width).toBeGreaterThan(3);
    expect(seen("rest")).toBe(0);
    for (const t of seconds) if (t <= (onLeaf[0] ?? NaN)) expect(seen(t)).toBeLessThan(0.05);
    expect(seen(pushed.at(-1) ?? NaN)).toBeGreaterThan(0.9);
    for (const t of seconds.filter((s) => s >= 3.2 && s <= straight))
      expect(seen(t)).toBeCloseTo(1);
    expect(seen(5 - 1e-6)).toBeCloseTo(0);
  });

  it("FR-008: the proboscis is a coil under the head and unrolls into the flower only when it sips", () => {
    const pose = posed("sip");
    const pieces = pose.all(".rs-aw-lip");
    const tongue = (of: Pose) => {
      const [first, last] = [of.all(".rs-aw-lip")[0], of.all(".rs-aw-lip").at(-1)];
      const end = strokesOf(last)[0]?.at(-1) as Point;
      return {
        mouth: (t: Time) => of.point(first as Element, [0, 0], t),
        tip: (t: Time) => of.point(last as Element, end, t),
      };
    };
    const { mouth, tip } = tongue(pose);
    // Coiled: about two turns, small, rounder than a square, and with no hole wider than the line
    const joints = pieces.map((piece) => pose.point(piece, [0, 0], 0));
    for (const a of joints) for (const b of joints) expect(distance(a, b)).toBeLessThan(6);
    const inner = joints.slice(-5);
    for (const a of inner) for (const b of inner) expect(distance(a, b)).toBeLessThan(2.5);
    const bends = pieces.slice(1).map((piece, i) => {
      return turnOf(pose.matrix(piece, 0, pieces[i]?.parentElement as Element));
    });
    for (const bend of bends) expect(bend).toBeLessThanOrEqual(75);
    expect(bends.reduce((a, b) => a + b, 0)).toBeGreaterThan(540);
    // Unrolled it is long, and bends at one joint only, like a knee
    expect(distance(tip(2.5), mouth(2.5))).toBeGreaterThan(20);
    const knees = pieces.slice(1).map((piece, i) => {
      return turnOf(pose.matrix(piece, 2.5, pieces[i]?.parentElement as Element));
    });
    expect(knees.filter((bend) => bend > 40)).toHaveLength(1);
    expect(knees.filter((bend) => bend < 10)).toHaveLength(knees.length - 1);
    // Every piece starts where the one before ends
    pieces.slice(1).forEach((piece, i) => {
      const joint = strokesOf(pieces[i])[0]?.at(-1) as Point;
      for (const t of moments(5, 0.25)) {
        const gap = distance(
          pose.point(piece, [0, 0], t),
          pose.point(pieces[i] as Element, joint, t),
        );
        expect(gap).toBeLessThan(0.01);
      }
    });
    // It stays in the flower as long as it is unrolled, although the head dips
    const top = pose.all(".rs-aw-top")[0] as Element;
    const florets = pose.strokes(top, 0).flat();
    const radius = (Number(pose.value(top, "stroke-width", 0)) / 2) * 0.9; // the scale of the scene
    const sipping = moments(5).filter((t) => t >= 1.3 && t <= 3.5);
    for (const t of sipping) {
      const nearest = Math.min(...florets.map((p) => distance(tip(t), p)));
      expect(nearest, `tip at ${t}`).toBeLessThan(radius);
    }
    const dips = sipping.map((t) => mouth(t)[1]);
    expect(Math.max(...dips) - Math.min(...dips)).toBeGreaterThan(1);

    for (const { id, cycleSeconds } of BEHAVIORS) {
      const other = posed(id);
      const coil = tongue(other);
      const times = id === "sip" ? [0] : moments(cycleSeconds, 0.1);
      const span = (t: Time) => coil.tip(t).map((n, i) => n - (coil.mouth(t)[i] ?? NaN)) as Point;
      expect(distance(span("rest"), span(0))).toBeLessThan(0.01);
      for (const t of ["rest" as const, ...times]) {
        expect(distance(coil.tip(t), coil.mouth(t)), `${id} at ${t}`).toBeLessThan(5);
      }
    }
  });

  it("FR-009: in flight the wings sweep from above the back to below the body, and the body rises", () => {
    const pose = posed("flutter");
    const back = (t: Time) => pose.point(TRUNK, HINGE, t)[1];
    const height = (side: "near" | "far") => {
      const tip = wingTip(pose, side);
      return (t: Time) => back(t) - tip(t)[1];
    };
    const [near, far] = [height("near"), height("far")];
    for (const beat of [0, 1.2]) {
      const seconds = moments(1.2, 0.01).map((t) => beat + t);
      const lowest = (side: typeof near) => seconds.reduce((a, b) => (side(b) < side(a) ? b : a));
      const down = lowest(near);
      expect(near(beat)).toBeGreaterThan(40);
      expect(far(beat)).toBeGreaterThan(40);
      expect(near(down)).toBeLessThan(-20);
      // The far pair is as low, but seen from a little above: spread behind the back, not on the face
      expect(far(down)).toBeLessThan(0.5 * far(beat));
      expect(far(down)).toBeGreaterThan(10);
      expect(back(beat) - back(down)).toBeGreaterThan(5);
      // The down stroke is the shorter one, and both pairs keep the same time
      expect(down - beat).toBeLessThan(0.6);
      expect(Math.abs(lowest(far) - down)).toBeLessThan(0.05);
    }
    const face = pose.all(".rs-aw-glint")[0] as Element;
    for (const wing of pose.all(".rs-aw-near,.rs-aw-far")) {
      expect(isOver(face, wing)).toBe(true);
    }
  });

  it("FR-015: in flight the wings are never seen as a line, and one pair is always open", () => {
    const pose = posed("flutter");
    const [near, far] = [openness(pose, "near"), openness(pose, "far")];
    const prints = pose.all(".rs-aw-near .rs-aw-print");
    const seconds = moments(1.2, 0.001);
    for (const t of seconds) {
      expect(Math.abs(near(t)), `near at ${t}`).toBeGreaterThanOrEqual(0.1);
      expect(far(t), `far at ${t}`).toBeGreaterThan(0.3);
      if (Math.abs(near(t)) < 0.15) expect(far(t), `far at ${t}`).toBeGreaterThan(0.75);
      // The pattern, too fine for a narrow wing, is hidden on it
      for (const print of prints) {
        if (Math.abs(near(t)) < 0.13) expect(pose.opacity(print, t), `${t}`).toBeLessThan(0.5);
        if (Math.abs(near(t)) > 0.4) expect(pose.opacity(print, t), `${t}`).toBe(1);
      }
    }
    // From one side to the other at once: down and up again
    expect(seconds.filter((t, i) => i && near(t) * near(seconds[i - 1] ?? NaN) < 0)).toHaveLength(
      2,
    );
    for (const print of pose.all(".rs-aw-far .rs-aw-print")) {
      for (const t of moments(1.2)) expect(pose.opacity(print, t)).toBe(1);
    }
  });

  it("FR-009: no leaf, no flower and no standing legs in flight; the flower only when it sips", () => {
    const parts = [".rs-aw-twig", ".rs-aw-flower", ".rs-aw-stand", ".rs-aw-tuck"];
    const seen = { "egg-laying": [1, 0, 1, 0], sip: [0, 1, 1, 0], flutter: [0, 0, 0, 1] };
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      for (const t of ["rest" as const, ...moments(cycleSeconds, 0.2)]) {
        const shown = parts.map((part) => pose.all(part).map((e) => pose.opacity(e, t)));
        expect(
          shown.map((group) => Math.max(...group)),
          id,
        ).toEqual(seen[id]);
        expect(
          shown.map((group) => Math.min(...group)),
          id,
        ).toEqual(seen[id]);
      }
    }
  });

  it("FR-010: standing, the wings open and close but never sink below the back", () => {
    for (const behavior of ["egg-laying", "sip"] as const) {
      const pose = posed(behavior);
      for (const side of ["near", "far"] as const) {
        const open = moments(5).map(openness(pose, side));
        expect(Math.min(...open)).toBeGreaterThan(0.5);
        expect(Math.max(...open)).toBeLessThan(1.06);
        expect(Math.max(...open) - Math.min(...open)).toBeGreaterThan(0.09);
      }
    }
  });

  it("SC-002: everything is inside the frame at any time, and no motion jumps at the seam", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      expectSeamless(pose);
      const shapes = pose.all("path,ellipse,circle");
      for (const t of ["rest" as const, ...moments(cycleSeconds, 0.1)]) {
        for (const shape of shapes) {
          if (pose.opacity(shape, t) === 0) continue;
          const { left, right, top, bottom } = pose.box(shape, t);
          const where = `${id} at ${t}: ${shape.getAttribute("class")}`;
          expect(Math.min(left, top), where).toBeGreaterThan(0);
          expect(Math.max(right, bottom), where).toBeLessThan(100);
        }
      }
    }
  });

  it("FR-011: mono draws the outline in ink and cuts out the panels, the fringe and the orange", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["dark", "limb", "body", "leaf", "flower", "bloom", "egg", "blue"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["ground", "shade", "rim", "orange", "vein"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
  });

  it("FR-012: spring has wider pale panels, a wider and lighter blue band and the same ground", () => {
    const look = (morph: "summer" | "spring") => {
      const { frame } = setup({ morph });
      const pose = poseOf(frame);
      const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
      const width = (part: string) =>
        Number(pose.value(pose.all(part)[0] as Element, "stroke-width", "rest"));
      return {
        ground: token("ground"),
        blue: token("blue"),
        band: width(".rs-aw-blue"),
        panels: width(".rs-aw-pale"),
      };
    };
    const [summer, spring] = [look("summer"), look("spring")];
    expect(spring.panels).toBeGreaterThan(2 * summer.panels);
    expect(spring.band).toBeGreaterThan(summer.band);
    expect(lightness(spring.blue)).toBeGreaterThan(lightness(summer.blue));
    expect(spring.ground).toBe(summer.ground);
    // Pale, not the egg-yolk yellow of Papilio machaon.
    expect(channels(spring.ground)[2]).toBeGreaterThan(150);
  });
});
