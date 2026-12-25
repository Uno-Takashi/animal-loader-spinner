import { describe, expect, it } from "vitest";
import { GENJI_FIREFLY_INFO, GenjiFireflySpinner } from "../../src/insects/genji-firefly";
import type { GenjiFireflyBehavior } from "../../src/insects/genji-firefly";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Pose,
  type Time,
  boxOf,
  distance,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/051-genji-firefly/spec.md that can be verified from the structure and from
// where the parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GenjiFireflySpinner);
const posed = (behavior: GenjiFireflyBehavior) => poseOf(setup({ behavior }).frame);
const BEHAVIORS = GENJI_FIREFLY_INFO.behaviors;

/** The main animal, without the other males of "sync". */
const MAIN = ".rs-gf-air .rs-gf-bug";

/** What is displayed of the parts a selector finds. */
const seen = (pose: Pose, selector: string) =>
  pose.all(selector).filter((part) => pose.opacity(part, "rest") > 0);
/** The same for the main animal, without the second copies in the rim behind it. */
const own = (pose: Pose, selector: string) =>
  seen(pose, selector).filter((part) => part.matches(`${MAIN} *`) && !part.closest(".rs-gf-edge"));

/** Counterclockwise from "right", as in the measured photographs. */
const heading = (from: Point, to: Point) =>
  (Math.atan2(from[1] - to[1], to[0] - from[0]) * 180) / Math.PI;

/** The direction, the length and the width of a part that hangs on a hinge. */
function reach(points: Point[], hinge: Point) {
  const tip = points.reduce((a, b) => (distance(b, hinge) > distance(a, hinge) ? b : a));
  const length = distance(tip, hinge);
  const across = points.map(
    ([x, y]) =>
      ((x - hinge[0]) * (tip[1] - hinge[1]) - (y - hinge[1]) * (tip[0] - hinge[0])) / length,
  );
  return {
    angle: heading(hinge, tip),
    length,
    width: Math.max(...across) - Math.min(...across),
  };
}

/** The middle of the lantern of an animal. */
function lanternOf(pose: Pose, bug: Element) {
  const lamps = seen(pose, ".rs-gf-lamp").filter((lamp) => bug.contains(lamp));
  return (t: Time): Point => {
    const { x, y } = boxOf(lamps.flatMap((lamp) => pose.strokes(lamp, t).flat()));
    return [x, y];
  };
}

describe("Genji firefly", () => {
  describeSpinnerContract(GenjiFireflySpinner, GENJI_FIREFLY_INFO, {
    spec: "051-genji-firefly",
    scientificName: "Nipponoluciola cruciata",
    behaviors: { glow: 4, sync: 4, perch: 6 },
    morphs: ["normal"],
    primary: "body",
    secondary: "glow",
  });

  it("FR-001, FR-002: heads right; hangs steeply in flight, sits nearly level on the leaf", () => {
    for (const { id } of BEHAVIORS) {
      const pose = posed(id);
      const [bug] = pose.all(MAIN) as [Element];
      const eye = pose.box(`${MAIN} .rs-gf-eye`, "rest");
      const [x, y] = lanternOf(pose, bug)("rest");
      expect(eye.x - x).toBeGreaterThan(15);
      if (id !== "perch") expect(y - eye.y).toBeGreaterThan(20);
      // A good part of the frame, not a speck
      expect(distance([eye.x, eye.y], [x, y])).toBeGreaterThan(id === "sync" ? 33 : 45);
      const body = turnOf(pose.matrix(bug, "rest"));
      if (id === "perch") {
        expect(Math.abs(body)).toBeLessThanOrEqual(15);
        continue;
      }
      // Measured in flight: 54.9 to 56.4 degrees from the horizontal
      expect(body).toBeLessThanOrEqual(-50);
      expect(body).toBeGreaterThanOrEqual(-60);
      // The segments of the lantern hang flatter than the body: 9 and 11 degrees were measured
      const [end] = own(pose, ".rs-gf-body.rs-gf-end") as [Element];
      const flatter = turnOf(pose.matrix(end, "rest", bug));
      expect(flatter).toBeGreaterThanOrEqual(8);
      expect(flatter).toBeLessThanOrEqual(16);
    }
  });

  it("FR-003: both wing cases are held up without beating; closed over the back on the leaf", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const cases = own(pose, ".rs-gf-e1 > .rs-gf-body,.rs-gf-e2 > .rs-gf-body");
      const angles = cases.map((part) => {
        const still = pose.matrix(part, "rest", MAIN);
        for (const t of moments(cycleSeconds)) expect(pose.matrix(part, t, MAIN)).toEqual(still);
        return reach(pose.strokes(part, "rest").flat(), pose.point(part, [61, 45], "rest")).angle;
      });
      if (id === "perch") {
        expect(angles).toHaveLength(1); // the near one covers the other
        expect(Math.abs(angles[0] ?? 0)).toBeGreaterThan(165);
        continue;
      }
      expect(angles).toHaveLength(2);
      for (const angle of angles) {
        expect(angle).toBeGreaterThan(105);
        expect(angle).toBeLessThan(145);
      }
      expect(Math.abs((angles[0] ?? NaN) - (angles[1] ?? NaN))).toBeGreaterThan(8);
    }
  });

  it("FR-003: the hindwings stand up behind the wing cases and sweep down below the breast", () => {
    for (const behavior of ["glow", "sync"] as const) {
      const pose = posed(behavior);
      const wings = seen(pose, ".rs-gf-wing");
      expect(wings).toHaveLength(behavior === "sync" ? 6 : 2); // the other males show one each
      for (const wing of wings) {
        const { seconds = NaN, delay = NaN } = pose.motion(wing.parentElement as Element) ?? {};
        expect(seconds).toBeGreaterThanOrEqual(0.8); // slowed, it must not flicker
        const hinge: Point = [57, 46];
        const bug = wing.closest(".rs-gf-bug") as Element;
        const pointed = (t: Time) => {
          const joint = pose.point(wing, hinge, t);
          expect(distance(joint, pose.point(bug, hinge, t))).toBeLessThan(0.01);
          return reach(pose.strokes(wing, t).flat(), joint);
        };
        const at = (share: number) => pointed(delay + share * seconds);
        const [up, half, down] = [at(0), at(0.25), at(0.5)];
        // Kawano 2019, fig. 4: up at 130 to 150 degrees, down at -25 to -45
        expect(up.angle).toBeGreaterThan(128);
        expect(up.angle).toBeLessThan(152);
        expect(down.angle).toBeLessThan(-20);
        expect(down.angle).toBeGreaterThan(-50);
        // Half way it is narrower, and still a wing
        expect(half.length).toBeGreaterThan(up.length * 0.6);
        expect(half.width).toBeLessThan(up.width * 0.65);
        expect(half.width).toBeGreaterThan(up.width * 0.3);
        // One sweep, past the abdomen, without turning back; and the same way up again
        const sweep = moments(0.5, 0.05).map((share) => (at(share).angle + 360) % 360);
        for (const [i, angle] of sweep.slice(1).entries()) {
          expect(angle).toBeGreaterThan(sweep[i] ?? NaN);
        }
        for (const share of [0.1, 0.25, 0.4]) {
          expect(at(1 - share).angle).toBeCloseTo(at(share).angle, 1);
        }
        expect(pointed("rest").angle).toBeCloseTo(up.angle, 1);
      }
    }
    expect(seen(posed("perch"), ".rs-gf-wing")).toHaveLength(0);
  });

  it("FR-004: the lantern is on the underside of the end of the abdomen: two segments, or one", () => {
    for (const { id } of BEHAVIORS) {
      const pose = posed(id);
      const lamps = own(pose, ".rs-gf-lamp");
      expect(lamps).toHaveLength(id === "perch" ? 1 : 2);
      const abdomen = own(pose, ".rs-gf-abd > .rs-gf-body");
      expect(abdomen).toHaveLength(2);
      const shapes = abdomen.map((part) => pose.strokes(part, "rest")[0] as Point[]);
      const [end] = own(pose, ".rs-gf-body.rs-gf-end") as [Element];
      const [light] = own(pose, ".rs-gf-light") as [Element];
      for (const lamp of lamps) {
        // It lies within the abdomen (a hair inside its own outline, as the two share an edge)
        const box = pose.box(lamp, "rest");
        for (const [x, y] of pose.strokes(lamp, "rest").flat()) {
          const near: Point = [x + (box.x - x) * 0.05, y + (box.y - y) * 0.05];
          expect(shapes.some((shape) => isInside(near, shape))).toBe(true);
        }
        // The back above it stays dark: both are drawn in the same coordinates
        const top = (part: Element) => boxOf(strokesOf(part).flat()).top;
        expect(top(lamp)).toBeGreaterThan(top(end) + 3);
        // The light shines behind the animal, not over it
        expect(isOver(lamp, light)).toBe(true);
        expect(isOver(end, light)).toBe(true);
      }
    }
  });

  it("FR-004, FR-011: the light grows from the lantern; on the leaf it falls between belly and leaf", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      const perch = id === "perch";
      for (const bug of seen(pose, ".rs-gf-bug")) {
        const lantern = lanternOf(pose, bug);
        const halos = seen(pose, "circle.rs-gf-halo").filter((halo) => bug.contains(halo));
        expect(halos).toHaveLength(3);
        for (const halo of halos) {
          for (const t of ["rest" as const, ...moments(cycleSeconds, 0.1)]) {
            const { x, y } = pose.box(halo, t);
            const [u, v] = lantern(t);
            expect(distance([x, y], [u, v]), `${id} at ${t}`).toBeLessThan(perch ? 9 : 4);
            // All around one place, which stays where it is as they grow
            const { x: atRest, y: height } = pose.box(halos[0] as Element, "rest");
            const [a, b] = lantern("rest");
            const drift = distance([x - u, y - v], [atRest - a, height - b]);
            expect(drift, `${id} at ${t}`).toBeLessThan(1.5);
            if (perch) expect(y).toBeGreaterThan(v + 2);
          }
        }
      }
    }
    // The leaf is lit under the lantern, more strongly than the air, and hardly anything is above the back
    const { frame } = setup({ behavior: "perch" });
    const pose = poseOf(frame);
    const [dark, lit] = [1, 2.6];
    const patch = `${MAIN} .rs-gf-lit`;
    const leaf = pose.strokes(".rs-gf-leaf", lit)[0] as Point[];
    for (const point of pose.strokes(patch, lit).flat()) expect(isInside(point, leaf)).toBe(true);
    expect(pose.box(patch, dark).width).toBeLessThan(pose.box(patch, lit).width / 2);
    expect(pose.value(patch, "fill", lit)).toBe(frame.style.getPropertyValue("--rs-lit"));
    const [halo] = own(pose, ".rs-gf-halo") as [Element];
    expect(pose.opacity(patch, lit)).toBeGreaterThan(2 * pose.opacity(halo, lit));
    const [back] = own(pose, ".rs-gf-e1 > .rs-gf-body") as [Element];
    expect(pose.box(halo, lit).top).toBeGreaterThan(pose.box(back, lit).top - 2);
  });

  it("FR-005, FR-006, SC-001: one smooth swell per cycle, that comes slowly and goes more slowly", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { frame } = setup({ behavior: id });
      const pose = poseOf(frame);
      const color = (name: string) => channels(frame.style.getPropertyValue(`--rs-${name}`));
      const [off, on] = [color("lantern"), color("lit")];
      const bugs = seen(pose, ".rs-gf-bug");
      expect(bugs).toHaveLength(id === "sync" ? 5 : 1);
      for (const bug of bugs) {
        const light = bug.querySelector(".rs-gf-light") as Element;
        const strength = (t: number) => pose.opacity(light, t);
        // From a dark moment on, so that the swell is in one piece
        const start = id === "perch" ? 0 : 3.7;
        const seconds = moments(cycleSeconds, 0.01).map((t) => t + start);
        const glow = seconds.filter((t) => strength(t) > 0);
        const [begins = NaN, ends = NaN] = [glow[0], glow.at(-1)];
        expect(glow).toHaveLength(Math.round((ends - begins) / 0.01) + 1); // one swell, not two
        const full = seconds.filter((t) => strength(t) > 1 - 1e-6);
        const [first = NaN, last = NaN] = [full[0], full.at(-1)];
        expect(first - begins).toBeGreaterThanOrEqual(0.7);
        expect(ends - last).toBeGreaterThan(1.2 * (first - begins));
        expect(last - first).toBeLessThan(ends - last);
        expect(cycleSeconds - (ends - begins)).toBeGreaterThan(1); // dark in between
        const halo = light.querySelector("circle") as Element;
        const wide = pose.box(halo, "rest").width;
        const lamps = seen(pose, ".rs-gf-lamp").filter((lamp) => bug.contains(lamp));
        for (const t of seconds) {
          const now = strength(t);
          const step = strength(t + 0.01) - now;
          expect(Math.abs(step), `a flash at ${t}`).toBeLessThan(0.03);
          expect(step * (t < first ? 1 : -1), `a flicker at ${t}`).toBeGreaterThan(-1e-6);
          // It grows as it gets brighter, and the lantern itself changes with it
          expect(pose.box(halo, t).width / wide).toBeCloseTo(0.3 + 0.7 * now, 2);
          for (const lamp of lamps) {
            channels(pose.value(lamp, "fill", t) ?? "").forEach((channel, i) => {
              const [a = NaN, b = NaN] = [off[i], on[i]];
              expect(Math.abs(channel - (a + (b - a) * now)), `lamp at ${t}`).toBeLessThan(1);
            });
          }
        }
      }
    }
  });

  it("FR-007: the other males light up together with the first, each beating its own wings", () => {
    const pose = posed("sync");
    const bugs = seen(pose, ".rs-gf-bug");
    expect(bugs.length).toBeGreaterThanOrEqual(4);
    const peaks = bugs.map((bug) => {
      const light = bug.querySelector(".rs-gf-light") as Element;
      return moments(4, 0.01).find((t) => pose.opacity(light, t) > 1 - 1e-6) ?? NaN;
    });
    expect(Math.max(...peaks) - Math.min(...peaks)).toBeLessThanOrEqual(0.15);
    // When each beat begins: no two within a tenth of a beat
    const beats = bugs
      .map((bug) => pose.motion(bug.querySelector(".rs-gf-w1") as Element))
      .map((beat) => (((beat?.delay ?? NaN) / (beat?.seconds ?? NaN)) % 1) + 1)
      .sort((a, b) => a - b);
    beats.forEach((beat, i) => {
      expect((beats[i + 1] ?? (beats[0] ?? NaN) + 1) - beat).toBeGreaterThanOrEqual(0.1 - 1e-9);
    });
    // Farther away, so smaller, but not dots
    for (const other of bugs.filter((bug) => !bug.matches(MAIN))) {
      const back = other.querySelector(".rs-gf-e1 > .rs-gf-body") as Element;
      const { length } = reach(
        pose.strokes(back, "rest").flat(),
        pose.point(back, [61, 45], "rest"),
      );
      expect(length).toBeGreaterThan(7);
      expect(length).toBeLessThan(20);
    }
  });

  it("FR-008: on the leaf nothing moves but the light and the antennae", () => {
    const pose = posed("perch");
    const still = seen(pose, "path,circle,ellipse").filter(
      (part) => !part.closest(".rs-gf-light,.rs-gf-ant"),
    );
    expect(still.length).toBeGreaterThan(15);
    for (const part of still) {
      const place = pose.matrix(part, "rest");
      for (const t of moments(6, 0.25)) {
        expect(pose.matrix(part, t), part.outerHTML).toEqual(place);
        expect(pose.opacity(part, t)).toBe(1);
      }
    }
  });

  it("FR-008: she turns one antenna, then the other, and only while it is dark", () => {
    const pose = posed("perch");
    const [light] = own(pose, ".rs-gf-light") as [Element];
    for (const rim of [true, false]) {
      const antennae = seen(pose, ".rs-gf-ant").filter(
        (antenna) => (antenna.closest(".rs-gf-edge") !== null) === rim,
      );
      expect(antennae).toHaveLength(2);
      const turns = antennae.map(
        (antenna) => (t: Time) => Math.abs(turnOf(pose.matrix(antenna, t, MAIN))),
      );
      for (const turn of turns) {
        const most = Math.max(...moments(6).map(turn));
        expect(most).toBeGreaterThanOrEqual(10);
        expect(most).toBeLessThanOrEqual(35);
      }
      for (const t of moments(6)) {
        const moving = turns.filter((turn) => turn(t) > 0.01).length;
        expect(moving, `antennae at ${t}`).toBeLessThanOrEqual(pose.opacity(light, t) > 0 ? 0 : 1);
      }
    }
  });

  it("FR-008, FR-009: six legs stand on the leaf; three bent ones hang in flight, and no leaf", () => {
    for (const { id } of BEHAVIORS) {
      const pose = posed(id);
      const perch = id === "perch";
      const [leg, ...otherLegs] = own(pose, ".rs-gf-leg");
      const [foot, ...otherFeet] = own(pose, ".rs-gf-foot");
      expect([...otherLegs, ...otherFeet]).toEqual([]);
      const legs = strokesOf(leg);
      const feet = strokesOf(foot);
      expect(legs).toHaveLength(perch ? 6 : 3); // in flight the near ones cover the far
      expect(feet.map((line) => line[0])).toEqual(legs.map((line) => line.at(-1)));
      const trunk = own(pose, ".rs-gf-body").map((part) => strokesOf(part)[0] as Point[]);
      for (const [hip, knee, end] of legs as [Point, Point, Point][]) {
        expect(trunk.some((shape) => isInside(hip, shape))).toBe(true);
        const bend = Math.abs(heading(hip, knee) - heading(knee, end));
        expect(Math.min(bend, 360 - bend)).toBeGreaterThan(20);
      }
      const leaves = own(pose, ".rs-gf-leaf");
      expect(leaves).toHaveLength(perch ? 1 : 0);
      if (!perch) continue;
      // Every foot is on the upper side of the leaf
      const leaf = strokesOf(leaves[0], 40)[0] as Point[];
      for (const [x, y] of feet.flat()) {
        const edge = Math.min(...leaf.filter((p) => Math.abs(p[0] - x) < 1.5).map((p) => p[1]));
        expect(y - edge).toBeGreaterThan(-1.5);
        expect(y - edge).toBeLessThan(5);
      }
    }
  });

  it("FR-009: two antennae, longer than the head", () => {
    for (const { id } of BEHAVIORS) {
      const pose = posed(id);
      const eye = pose.box(`${MAIN} .rs-gf-eye`, "rest");
      const head = own(pose, ".rs-gf-body")
        .map((part) => pose.strokes(part, "rest")[0] as Point[])
        .find((shape) => isInside([eye.x, eye.y], shape)) as Point[];
      const across = Math.max(...head.flatMap((a) => head.map((b) => distance(a, b))));
      const antennae = own(pose, ".rs-gf-ant");
      expect(antennae).toHaveLength(2);
      for (const antenna of antennae) {
        const [line = []] = pose.strokes(antenna, "rest");
        expect(isInside(line[0] as Point, head)).toBe(true);
        expect(distance(line[0] as Point, line.at(-1) as Point)).toBeGreaterThan(across);
      }
    }
  });

  it("FR-010: pink, black and yellow-green, an ivory lantern, and a rim lighter than the body", () => {
    const { frame } = setup();
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const [r, g, b] = channels(token("pink"));
    expect(r).toBeGreaterThan(Math.max(g, b) * 1.5);
    expect(b).toBeGreaterThan(g); // pink, not orange
    for (const name of ["glow", "lit"]) {
      const light = channels(token(name));
      expect(light[1]).toBeGreaterThan(light[0]); // greener than yellow
      expect(light[2]).toBeLessThan(100);
    }
    expect(Math.max(...channels(token("body")))).toBeLessThan(0x50);
    const ivory = channels(token("lantern"));
    expect(Math.min(...ivory)).toBeGreaterThan(150);
    expect(ivory[0]).toBeGreaterThan(ivory[2]);
    expect(lightness(token("edge"))).toBeGreaterThan(lightness(token("body")) * 1.7);
    const pose = poseOf(frame);
    for (const part of pose.all(".rs-gf-edge .rs-gf-body")) {
      expect(pose.value(part, "stroke", "rest")).toBe(token("edge"));
      expect(Number.parseFloat(pose.value(part, "stroke-width", "rest") ?? "")).toBeGreaterThan(1);
    }
  });

  it("FR-010: the dark line on the thorax widens into the arms of a cross and ends in the pink", () => {
    const { frame } = setup();
    for (const pink of frame.querySelectorAll(".rs-gf-pink")) {
      const shape = strokesOf(pink, 20)[0] as Point[];
      /** The dark gap in the pink at a height: 0 where the pink is not divided. */
      const gap = (y: number) => {
        const cuts = shape
          .flatMap((a, i) => {
            const b = shape.at(i - 1) as Point;
            if (a[1] > y === b[1] > y) return [];
            return [a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])];
          })
          .sort((m, n) => m - n);
        return cuts.length === 4 ? (cuts[2] ?? 0) - (cuts[1] ?? 0) : 0;
      };
      const { top } = boxOf(shape);
      const gaps = Array.from({ length: 24 }, (_, i) => gap(top + 0.8 + i * 0.5));
      const stem = gaps[0] ?? 0;
      expect(stem).toBeGreaterThan(1);
      expect(Math.max(...gaps)).toBeGreaterThan(stem * 1.3);
      expect(gaps.at(-1)).toBe(0);
    }
  });

  it("FR-011: in mono the shapes are ink and the lines, the thorax and the lantern paper", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    for (const name of ["body", "glow", "edge", "eye", "wing", "leaf"]) {
      expect(token(name), name).toBe("var(--rs-ink)");
    }
    for (const name of ["lit", "lantern", "pink", "shine", "rib"]) {
      expect(token(name), name).toBe("var(--rs-paper)");
    }
  });

  it("FR-012: without motion the light is on, strongest inside", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const { frame } = setup({ behavior: id });
      const pose = poseOf(frame);
      for (const light of seen(pose, ".rs-gf-light")) {
        expect(pose.opacity(light, "rest")).toBe(1);
        expect(turnOf(pose.own(light, "rest"))).toBe(0);
        const halos = [...light.querySelectorAll("circle")];
        const strength = halos.map((halo) => pose.opacity(halo, "rest"));
        expect(Math.min(...strength)).toBeGreaterThan(0.1);
        expect(strength.at(-1)).toBeGreaterThan(2 * (strength[0] ?? NaN));
        for (const halo of halos) {
          expect(pose.box(halo, "rest").width).toBeGreaterThan(4);
          expect(pose.box(halo, "rest").width).toBeCloseTo(
            pose.box(halo, 0.44 * cycleSeconds).width,
          );
        }
      }
      for (const lamp of seen(pose, ".rs-gf-lamp")) {
        expect(pose.value(lamp, "fill", "rest")).toBe(frame.style.getPropertyValue("--rs-lit"));
      }
    }
  });

  it("SC-002: no motion jumps where it begins again, and everything stays inside the frame", () => {
    for (const { id, cycleSeconds } of BEHAVIORS) {
      const pose = posed(id);
      expectSeamless(pose);
      const parts = seen(pose, "path,circle,ellipse");
      for (const t of ["rest" as const, ...moments(cycleSeconds, 0.07)]) {
        for (const part of parts) {
          const { left, right, top, bottom } = pose.box(part, t);
          const where = `${id} at ${t}: ${part.getAttribute("class")}`;
          expect(Math.min(left, top), where).toBeGreaterThan(0);
          // The wing tip of one of the small males goes 1 over the edge
          expect(Math.max(right, bottom), where).toBeLessThan(101.1);
        }
      }
    }
  });
});
