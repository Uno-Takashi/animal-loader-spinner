import { describe, expect, it } from "vitest";
import { CAT_INFO, CatSpinner } from "../../src/mammals/cat";
import { describeSpinnerContract } from "../contract";
import { lightness, spinnerSetup } from "../helpers";
import {
  type Matrix,
  type Point,
  type Pose,
  boxOf,
  distance,
  expectSeamless,
  isInside,
  isOver,
  moments,
  poseOf,
  runs,
  strokesOf,
  turnOf,
} from "../pose";

// The requirements in specs/033-cat/spec.md that can be verified from the structure and from where the parts are
// at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(CatSpinner);
const MORPHS = ["brown-tabby", "red-tabby", "calico", "tuxedo", "black", "white"] as const;
const SECONDS = { "tail-up": 4, "slow-blink": 5, knead: 2 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];

/** Without the rim and the edges that are drawn under the artwork. */
const drawn = (pose: Pose, selector: string) =>
  pose.all(selector).filter((part) => !part.closest(".rs-ct-edge,.rs-ct-hem"));
const first = (pose: Pose, selector: string) => drawn(pose, selector)[0] as Element;

/** The spinner in motion: its pose, the times of one cycle and what is asked of the pose most often. */
function cat(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const tail = drawn(pose, ".rs-ct-tail");
  return {
    pose,
    /** A hundred times of one cycle. */
    all: moments(SECONDS[behavior], SECONDS[behavior] / 100),
    tail,
    /** The directions of the pieces of the tail in degrees (0: backward, -90: up), from the root on. */
    directions: (time: number) => tail.map((piece) => turnOf(pose.matrix(piece, time))),
    /** How far a part has moved down in the group around it. */
    sunk: (part: Element) => (time: number) => pose.own(part, time)[5],
  };
}

/** Fails if a part moves at any time against its pose without motion, in the frame or in a group around it. */
function expectStill(behavior: Behavior, parts: (pose: Pose) => Element[], within?: string) {
  const { pose, all } = cat(behavior);
  for (const part of parts(pose)) {
    const around = within ? (part.closest(within) as Element) : undefined;
    const rest = pose.matrix(part, "rest", around);
    for (const time of all)
      expect(pose.matrix(part, time, around), `${behavior} at ${time}`).toEqual(rest);
  }
}

describe("Cat", () => {
  describeSpinnerContract(CatSpinner, CAT_INFO, {
    spec: "033-cat",
    scientificName: "Felis catus",
    behaviors: SECONDS,
    morphs: [...MORPHS],
    primary: "body",
    secondary: "mark",
  });

  it("SC-002: nothing jumps at the seam of the cycle", () => {
    for (const behavior of BEHAVIORS) expectSeamless(cat(behavior).pose);
  });

  it("FR-001, FR-002, FR-003: two ears, two eyes, four paws and one tail, and nothing unknown", () => {
    const { pose } = cat("tail-up");
    const count: Record<string, number> = {};
    for (const shape of drawn(pose, "path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? shape.parentElement?.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-ct-tail": 17,
      "rs-ct-st": 5, // the rings of the tail
      "rs-ct-leg rs-ct-fl": 1, // the upper parts of the forelegs, then the lower ones
      "rs-ct-leg rs-ct-fa rs-ct-fl": 1,
      "rs-ct-far rs-ct-p1": 1,
      "rs-ct-far": 1, // the far hind leg
      "rs-ct-leg": 1,
      "rs-ct-leg rs-ct-fa": 1,
      "rs-ct-sock": 1,
      "rs-ct-f": 2, // trunk with the near hind leg, head
      "rs-ct-pa": 3, // left ear, patches on the back and the face
      "rs-ct-pb": 3, // right ear, patches on the rump and the face
      "rs-ct-blz": 2,
      "rs-ct-bar": 1,
      "rs-ct-ln": 5, // toes of two paws, jaw, eye rims, mouth
      "rs-ct-iris": 2,
      "rs-ct-pupil": 2,
      "rs-ct-lid rs-ct-pa": 1,
      "rs-ct-lid rs-ct-pb": 1,
      "rs-ct-pink": 3, // inside of the ears, nose
      "rs-ct-lt": 1,
      "rs-ct-st rs-ct-m": 2, // the bars of the foreleg, the marks of the face
      "rs-ct-hr": 1,
      "rs-ct-q1": 1, // the cushion
      "rs-ct-q2": 1,
      "rs-ct-mat": 1,
    });
  });

  it("FR-003: the toes are three lines, for four toes, on each of the near paws", () => {
    const { pose } = cat("tail-up");
    const toes = drawn(pose, ".rs-ct-ln").filter((line) =>
      /^(M[\d.]+ 90V[\d.]+)+$/.test(line.getAttribute("d") ?? ""),
    );
    expect(toes.map((line) => line.getAttribute("d")?.match(/M/g)?.length)).toEqual([3, 3]);
  });

  it("without motion it stands with its tail hanging, its paws down and its eyes open, or shut to knead", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = cat(behavior);
      for (const part of drawn(pose, "path,ellipse")) {
        // The far foreleg is half a cycle on, so that it is lifted at 0
        const start = part.closest(".rs-ct-l1,.rs-ct-q1") ? 1 : 0;
        if (behavior === "knead" && part.closest(".rs-ct-head,.rs-ct-mat")) continue;
        for (const [i, n] of pose.matrix(part, "rest").entries())
          expect(n, behavior).toBeCloseTo(pose.matrix(part, start)[i] ?? Number.NaN, 6);
      }
    }
    const { pose } = cat("knead");
    const lid = first(pose, ".rs-ct-lid");
    expect(pose.own(lid, "rest")[5]).toBe(0);
  });

  it("FR-002: the ears stand up from the head, wide apart", () => {
    const { pose } = cat("tail-up");
    const [left, right] = [".rs-ct-pa", ".rs-ct-pb"].map((ear) =>
      pose.box(first(pose, `.rs-ct-head ${ear}`), 0),
    ) as [ReturnType<Pose["box"]>, ReturnType<Pose["box"]>];
    const skull = pose.box(first(pose, ".rs-ct-head .rs-ct-f"), 0);
    for (const ear of [left, right]) expect(ear.top).toBeLessThan(skull.top - 8);
    expect(right.x - left.x).toBeGreaterThan(skull.width / 2);
  });

  it("FR-004: the pupils are upright ellipses, wider than a slit", () => {
    const { pose } = cat("tail-up");
    for (const pupil of drawn(pose, ".rs-ct-pupil")) {
      const { width, height } = pose.box(pupil, "rest");
      expect(height).toBeGreaterThan(width);
      expect(width).toBeGreaterThan(height / 2);
    }
  });

  it("FR-005: the tail hangs at rest, rises root first to a pole, is held, and only then bends its tip", () => {
    const { all, directions, tail } = cat("tail-up");
    const tip = (time: number) => directions(time).at(-1) ?? Number.NaN;
    const rest = directions(0);
    expect(rest[0]).toBeGreaterThan(30);
    expect(Math.max(...rest)).toBeLessThan(90);
    // The root and the middle, held in one go
    const root = tail.findIndex((piece) => piece.parentElement?.matches(".rs-ct-u"));
    expect(root).toBeGreaterThan(5);
    const held = runs(all, (time) =>
      directions(time)
        .slice(0, root)
        .every((direction) => Math.abs(direction + 90) <= 10),
    ).filter(({ is }) => is);
    expect(held).toHaveLength(1);
    const [{ from = 0, to = 0 } = {}] = held;
    expect(to - from).toBeGreaterThan(1);
    // The tip bends over forward, while the tail is up
    const bent = all.filter((time) => tip(time) < -130);
    expect(Math.min(...bent)).toBeGreaterThan(from);
    expect(Math.max(...bent)).toBeLessThan(to);
    // The root leads: halfway up, the tip still hangs behind it
    const half = all.find((time) => (directions(time)[0] ?? 0) < -45) ?? Number.NaN;
    expect(tip(half)).toBeGreaterThan(45);
  });

  it("SC-001, FR-006: the root goes up once and down once, no faster than a relaxed tail", () => {
    const { all, directions } = cat("tail-up");
    const root = [...all, 4].map((time) => directions(time)[0] ?? Number.NaN);
    const steps = root.slice(1).map((is, i) => is - (root[i] ?? Number.NaN));
    // Apart from settling by a few degrees while it is up
    const ways = runs([...steps.keys()], (i) => Math.sign(steps[i] ?? 0))
      .map(({ from, to }) => (root[to + 1] ?? Number.NaN) - (root[from] ?? Number.NaN))
      .filter((way) => Math.abs(way) > 4);
    expect(ways.map(Math.sign)).toEqual([-1, 1]);
    for (const step of steps) expect(Math.abs(step) / (4 / 100)).toBeLessThan(450);
  });

  it("FR-005: the tail stays inside the frame all the way, and is in one piece", () => {
    const { pose, all, tail } = cat("tail-up");
    const [a, b] = pose.matrix(tail[0] as Element, 0);
    const width = pose.value(pose.all(".rs-ct-edge .rs-ct-tail")[0] as Element, "stroke-width", 0);
    const half = (Number(width) / 2) * Math.hypot(a, b);
    for (const time of all) {
      const pieces = tail.map((piece) => pose.strokes(piece, time)[0] as Point[]);
      const { left, right, top, bottom } = boxOf(pieces.flat());
      expect(left - half, `left at ${time}`).toBeGreaterThanOrEqual(0);
      expect(right + half, `right at ${time}`).toBeLessThanOrEqual(100);
      expect(top - half, `top at ${time}`).toBeGreaterThanOrEqual(0);
      expect(bottom + half, `bottom at ${time}`).toBeLessThanOrEqual(96);
      for (const [i, [start]] of pieces.slice(1).entries()) {
        expect(distance(start as Point, pieces[i]?.at(-1) as Point)).toBeLessThan(1e-6);
      }
    }
  });

  it("FR-002: the tail bends in a curve: no joint turns so far that it shows a corner", () => {
    for (const behavior of BEHAVIORS) {
      const { all, directions } = cat(behavior);
      for (const time of all) {
        const is = directions(time);
        for (const [i, direction] of is.slice(1).entries())
          expect(Math.abs(direction - (is[i] ?? Number.NaN))).toBeLessThan(20.01);
      }
    }
  });

  it("FR-006, FR-008: the feet and the trunk stay in place, and the hind feet while kneading too", () => {
    const body = (pose: Pose) =>
      drawn(pose, ".rs-ct-leg,.rs-ct-far,.rs-ct-sock,.rs-ct-f").filter(
        (part) => !part.closest(".rs-ct-head"),
      );
    expectStill("tail-up", body);
    expectStill("slow-blink", body);
    expectStill("knead", (pose) =>
      body(pose).filter((part) => !part.closest(".rs-ct-l1,.rs-ct-l2")),
    );
  });

  it("FR-007: two half-blinks, then both eyes close, stay closed and open slowly", () => {
    const { pose, all, sunk } = cat("slow-blink");
    const [left, right] = drawn(pose, ".rs-ct-lid").map(sunk) as [
      ReturnType<typeof sunk>,
      ReturnType<typeof sunk>,
    ];
    for (const time of all) expect(left(time)).toBe(right(time));
    const open = left(0);
    const found = runs(all, (time) => {
      if (left(time) === open) return "open";
      return left(time) === 0 ? "closed" : "between";
    });
    expect(found.map(({ is }) => is).join(" ")).toBe(
      "open between open between open between closed between open",
    );
    const [closing, closed, opening] = found.slice(5);
    for (const { from, to } of [found[1], found[3]] as typeof found) {
      const narrowest = Math.max(...all.filter((t) => t >= from && t <= to).map(left));
      expect(narrowest / open).toBeGreaterThan(0.35);
      expect(narrowest / open).toBeLessThan(0.65);
      expect(to - from).toBeGreaterThan(0.4); // no flicker
    }
    const long = (run?: (typeof found)[number]) => (run?.to ?? Number.NaN) - (run?.from ?? 0);
    expect(long(closed)).toBeGreaterThanOrEqual(0.6);
    expect(long(closing)).toBeGreaterThanOrEqual(0.6);
    expect(long(opening)).toBeGreaterThan(long(closing));
  });

  it("FR-007: the head sinks and the tip of the tail curls up and uncurls once while the eyes are closed", () => {
    const { pose, all, sunk, directions } = cat("slow-blink");
    const lid = sunk(first(pose, ".rs-ct-lid"));
    const head = sunk(first(pose, ".rs-ct-head"));
    const closed = all.filter((time) => lid(time) === 0);
    const deepest = Math.max(...all.map(head));
    // Deep enough to be seen in an icon
    expect(deepest).toBeGreaterThanOrEqual(3);
    expect(head(closed[Math.floor(closed.length / 2)] ?? Number.NaN)).toBe(deepest);
    const tip = [...all, 5].map((time) => directions(time).at(-1) ?? Number.NaN);
    const [start = 0, curled] = [tip[0], Math.min(...tip)];
    expect(start - curled).toBeGreaterThan(60);
    expect(directions(closed[Math.floor(closed.length / 2)] ?? Number.NaN).at(-1)).toBe(curled);
    const steps = tip.slice(1).map((is, i) => is - (tip[i] ?? Number.NaN));
    const ways = runs([...steps.keys()], (i) => Math.sign(Math.round((steps[i] ?? 0) * 1e6)));
    expect(ways.map(({ is }) => is).filter(Boolean)).toEqual([-1, 1]);
    // It never lashes
    for (const step of steps) expect(Math.abs(step) / (5 / 100)).toBeLessThan(150);
    // The root and the middle lie still
    expectStill("slow-blink", (own) =>
      drawn(own, ".rs-ct-tail").filter((part) => !part.closest(".rs-ct-u")),
    );
  });

  it("FR-007: a lid covers its eye when it is closed and leaves it free when it is open", () => {
    const { pose, all, sunk } = cat("slow-blink");
    const eyes = drawn(pose, ".rs-ct-iris");
    const lids = drawn(pose, ".rs-ct-lid");
    const closed = all.find((time) => sunk(lids[0] as Element)(time) === 0) ?? Number.NaN;
    expect(lids).toHaveLength(eyes.length);
    lids.forEach((lid, i) => {
      const eye = eyes[i] as Element;
      expect(isOver(lid, eye)).toBe(true);
      const covered = (time: number) => {
        const [outline] = pose.strokes(lid, time) as [Point[]];
        const rim = pose.strokes(eye, time).flat();
        return rim.filter((point) => isInside(point, outline)).length / rim.length;
      };
      expect(covered(closed)).toBe(1);
      expect(covered(0)).toBe(0);
    });
  });

  /** Where the joints and the paw of a foreleg are while kneading. Side 1 is the far one. */
  const foreleg = (pose: Pose, side: 1 | 2) => {
    const x = side === 1 ? 32.5 : 43.4;
    const [arm, elbow, paw] = ["l", "e", "p"].map((part) =>
      first(pose, `.rs-ct-${part}${side}`),
    ) as [Element, Element, Element];
    return {
      shoulder: (time: number) => pose.point(arm, [x, 61], time),
      elbow: (time: number) => pose.point(arm, [x, 69.5], time),
      wrist: (time: number) => pose.point(elbow, [x, 84.4], time),
      /** The end of each part and the beginning of the one that hangs on it. */
      joints: (time: number) =>
        [
          [pose.point(arm, [x, 69.5], time), pose.point(elbow, [x, 69.5], time)],
          [pose.point(elbow, [x, 84.4], time), pose.point(paw, [x, 84.4], time)],
        ] as const,
      bend: (time: number) =>
        turnOf(pose.matrix(elbow, time, arm)) - turnOf(pose.matrix(arm, time)),
      tilt: (time: number) => turnOf(pose.matrix(paw, time)),
    };
  };

  it("FR-008: the forepaws press in turn, half a cycle apart, and one of them always carries weight", () => {
    const { pose, all } = cat("knead");
    const [far, near] = [foreleg(pose, 1), foreleg(pose, 2)];
    const down = near.wrist(0);
    const presses =
      ({ wrist }: typeof near) =>
      (time: number) =>
        wrist(time)[1] > down[1] - 0.01;
    const apart = far.wrist(1)[0] - near.wrist(0)[0];
    for (const time of all) {
      expect(presses(near)(time) || presses(far)(time), `a paw is down at ${time}`).toBe(true);
      const [x, y] = near.wrist(time);
      expect(far.wrist(time + 1)[0]).toBeCloseTo(x + apart, 5);
      expect(far.wrist(time + 1)[1]).toBeCloseTo(y, 5);
      expect(y).toBeLessThan(down[1] + 0.01);
      if (!presses(near)(time)) continue;
      // The paw that presses does not slide, and lies flat
      expect(x).toBeCloseTo(down[0], 5);
      expect(near.tilt(time)).toBeCloseTo(0, 5);
    }
    expect(down[1] - Math.min(...all.map((time) => near.wrist(time)[1]))).toBeGreaterThanOrEqual(6);
  });

  it("FR-008: the lifted foreleg folds: the shoulder stays, the elbow bends, the paw hangs", () => {
    const { pose, all } = cat("knead");
    const near = foreleg(pose, 2);
    for (const time of all) {
      expect(distance(near.shoulder(time), near.shoulder(0)), `shoulder at ${time}`).toBeLessThan(
        1e-6,
      );
      for (const [end, start] of near.joints(time)) expect(distance(end, start)).toBeLessThan(1e-6);
    }
    const lifted = all.reduce((a, b) => (near.wrist(b)[1] < near.wrist(a)[1] ? b : a));
    expect(near.bend(lifted) - near.bend(0)).toBeGreaterThan(45);
    expect(near.elbow(lifted)[0]).toBeGreaterThan(near.elbow(0)[0]); // backward
    expect(near.wrist(lifted)[0]).toBeLessThan(near.elbow(lifted)[0]); // the forearm points forward
    // The wrist stays below the belly, so that the forearm shows
    const legs = pose.box(first(pose, ".rs-ct-l2"), "rest");
    const belly = pose
      .strokes(first(pose, ".rs-ct-f"), lifted)
      .flat()
      .filter(([x]) => x > legs.left && x < legs.right);
    expect(near.wrist(lifted)[1]).toBeGreaterThan(boxOf(belly).bottom);
    expect(near.tilt(lifted)).toBeLessThan(-15); // the toes point down
    // The bars go with the forearm
    for (const bars of drawn(pose, ".rs-ct-l2 .rs-ct-st"))
      expect(bars.parentElement?.matches(".rs-ct-e2")).toBe(true);
  });

  it("FR-008: the cushion is there only while kneading, and gives way under the paw that presses", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = cat(behavior);
      for (const mat of pose.all(".rs-ct-mat"))
        expect(pose.opacity(mat, 0), behavior).toBe(behavior === "knead" ? 1 : 0);
    }
    const { pose, all } = cat("knead");
    for (const side of [1, 2] as const) {
      const { wrist } = foreleg(pose, side);
      const half = first(pose, `.rs-ct-q${side}`);
      const height = (time: number) => pose.box(half, time).height;
      const heights = all.map(height);
      const { left, right } = pose.box(half, 0);
      const [x, down] = wrist(side === 1 ? 1 : 0);
      expect(x).toBeGreaterThan(left);
      expect(x).toBeLessThan(right);
      for (const time of all)
        if (wrist(time)[1] > down - 0.01) expect(height(time)).toBeCloseTo(Math.min(...heights), 5);
      // Highest when the paw above it is highest
      const top = all.reduce((a, b) => (wrist(b)[1] < wrist(a)[1] ? b : a));
      expect(height(top)).toBeCloseTo(Math.max(...heights), 5);
      expect(height(top)).toBeGreaterThan(1.5 * Math.min(...heights));
    }
  });

  it("FR-009: neither the ears nor the mouth move in the head", () => {
    for (const behavior of BEHAVIORS)
      expectStill(
        behavior,
        (pose) => drawn(pose, ".rs-ct-head *").filter((part) => !part.matches(".rs-ct-lid")),
        ".rs-ct-head",
      );
  });

  it("FR-010: mono keeps the silhouette in ink and cuts out the face and the stripes", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of MORPHS) {
      const mono = { morph, variant: "mono" } as const;
      for (const name of ["body", "far", "edge", "patcha", "patchb", "light", "pupil", "cushion"]) {
        expect(token(mono, name), name).toBe("var(--rs-ink)");
      }
      for (const name of ["iris", "line", "pink", "hem"]) {
        expect(token(mono, name), name).toBe("var(--rs-paper)");
      }
      const tabby = morph.endsWith("tabby");
      expect(token(mono, "mark")).toBe(tabby ? "var(--rs-paper)" : "var(--rs-ink)");
      expect(token({ morph }, "mark") === "transparent").toBe(!tabby);
    }
  });

  it("FR-010: the rings of the tail end inside it, so that they do not cut it in mono", () => {
    const { pose, tail } = cat("tail-up");
    const width = (part: Element) => Number(pose.value(part, "stroke-width", "rest"));
    const rings = drawn(pose, ".rs-ct-t0 .rs-ct-st");
    expect(rings.length).toBeGreaterThanOrEqual(4);
    for (const ring of rings) {
      const { top, bottom } = boxOf(strokesOf(ring).flat());
      expect(Math.max(-top, bottom) + width(ring) / 2).toBeLessThanOrEqual(
        width(tail[0] as Element) / 2,
      );
      // No piece of the tail is drawn over it
      for (let next = ring.nextElementSibling; next; next = next.nextElementSibling) {
        expect(next.matches(".rs-ct-tail") || next.querySelector(".rs-ct-tail")).toBeFalsy();
      }
    }
  });

  it("FR-010: the whiskers do not show on the stripes and lines that are cut out in mono", () => {
    const { pose } = cat("tail-up");
    const whiskers = first(pose, ".rs-ct-hr");
    const half = Number(pose.value(whiskers, "stroke-width", 0)) / 2;
    // They end before the first stripe of the flank, and the jaw is drawn over them
    expect(pose.box(whiskers, 0).right + half).toBeLessThan(
      pose.box(first(pose, ".rs-ct-bar"), 0).left,
    );
    const jaw = drawn(pose, ".rs-ct-head .rs-ct-ln").at(-1) as Element;
    expect(pose.box(jaw, 0).right).toBeGreaterThan(40);
    expect(isOver(jaw, whiskers)).toBe(true);
  });

  it("FR-010: in mono an edge parts the near foreleg from the far one while kneading", () => {
    const { pose, all } = cat("knead");
    const edge = pose.all(".rs-ct-hem .rs-ct-l2")[0] as Element;
    // Over the far leg, under the trunk, and it moves with the leg
    expect(isOver(first(pose, ".rs-ct-f"), edge)).toBe(true);
    expect(isOver(edge, first(pose, ".rs-ct-l1"))).toBe(true);
    const parts = (leg: Element, time: number): Matrix[] =>
      [leg, ...leg.querySelectorAll("*")].map((part) => pose.matrix(part, time));
    for (const time of all)
      expect(parts(edge, time)).toEqual(parts(first(pose, ".rs-ct-l2"), time));
  });

  it("FR-011: the coats: stripes darker than the body, three colors, white parts, one color", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of ["brown-tabby", "red-tabby"] as const) {
      expect(lightness(color(morph, "mark"))).toBeLessThan(lightness(color(morph, "body")) - 100);
      expect(lightness(color(morph, "light"))).toBeGreaterThan(lightness(color(morph, "body")));
    }
    for (const morph of MORPHS) {
      // The far legs are set apart (FR-003)
      expect(lightness(color(morph, "far"))).toBeLessThan(lightness(color(morph, "body")));
      const patched = morph === "calico";
      expect(color(morph, "patcha") === "var(--rs-body)").toBe(!patched);
      expect(color(morph, "patchb") === "var(--rs-body)").toBe(!patched);
      // Coats close to black or white have a rim
      expect(color(morph, "edge") === "transparent").toBe(morph.endsWith("tabby"));
    }
    expect(lightness(color("tuxedo", "light"))).toBeGreaterThan(
      lightness(color("tuxedo", "body")) + 300,
    );
    expect(color("black", "light")).toBe("var(--rs-body)");
    expect(color("white", "light")).toBe("var(--rs-body)");
  });

  it("FR-011: the calico has a patch of each color on its rump, back and tail; the tuxedo a white chest", () => {
    const calico = poseOf(setup({ morph: "calico" }).frame);
    const [red, black] = ["pa", "pb"].map((part) =>
      drawn(calico, `.rs-ct-${part}`).filter((patch) => !patch.closest(".rs-ct-head")),
    ) as [Element[], Element[]];
    expect([red.length, black.length]).toEqual([1, 1]);
    const [back, rump] = [red[0], black[0]] as [Element, Element];
    expect(calico.box(back, 0).right).toBeLessThan(calico.box(rump, 0).left);
    expect(calico.value(first(calico, ".rs-ct-tail"), "stroke", 0)).toBe(
      calico.value(rump, "fill", 0),
    );
    expect(calico.value(rump, "fill", 0)).not.toBe(calico.value(back, "fill", 0));
    for (const morph of MORPHS) {
      const pose = poseOf(setup({ morph }).frame);
      const body = pose.value(first(pose, ".rs-ct-f"), "fill", 0);
      for (const part of drawn(pose, ".rs-ct-blz,.rs-ct-sock"))
        expect(pose.value(part, "fill", 0) !== body, morph).toBe(morph === "tuxedo");
    }
  });
});
