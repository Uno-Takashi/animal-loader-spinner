import { describe, expect, it } from "vitest";
import { SEA_OTTER_INFO, SeaOtterSpinner } from "../../src/mammals/sea-otter";
import { describeSpinnerContract } from "../contract";
import { lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  apply,
  distance,
  expectSeamless,
  moments,
  poseOf,
  turnOf,
} from "../pose";

// The requirements in specs/043-sea-otter/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(SeaOtterSpinner);
const CYCLE = { "crack-shell": 4.4, roll: 5, "back-paddle": 3.2 } as const;
type Behavior = keyof typeof CYCLE;
const BEHAVIORS = Object.keys(CYCLE) as Behavior[];
const MORPHS = ["normal", "white-headed", "dark"] as const;
/** The height of the surface of the water. */
const WATER = 66;

function scene(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  /** The parts without the edges that are drawn under them. */
  const drawn = (selector: string) => pose.all(selector).filter((e) => !e.closest(".rs-so-hem"));
  /** The matrix of a part in the group around it. */
  const own = (part: Element | string, t: Time) => {
    const [element] = typeof part === "string" ? pose.all(part) : [part];
    return pose.own(element as Element, t);
  };
  /** How far a part has moved from the pivot it turns or is scaled about. */
  const shift =
    (part: string, [x, y]: Point) =>
    (t: Time) => {
      const [u, v] = apply(own(part, t), [x, y]);
      return [u - x, v - y] as Point;
    };
  const [shell] = drawn(".rs-so-shell");
  const [stone] = drawn(".rs-so-stone");
  const [far, near] = drawn(".rs-so-paw");
  const at = (part: Element | undefined, point: Point) => (t: Time) =>
    pose.point(part as Element, point, t);
  return {
    pose,
    drawn,
    own,
    shift,
    times: moments(CYCLE[behavior], 0.02),
    near: at(near, [66, 58]),
    far: at(far, [71, 57.5]),
    shell: at(shell, [71.5, 55.5]),
    /** The underside of the shell, which hits the stone. */
    bottom: at(shell, [71.5, 60.3]),
    tilt: (t: Time) => turnOf(pose.matrix(shell as Element, t)),
    stoneTop: (t: Time) => pose.box(stone as Element, t).top,
  };
}

/** Groups times that follow each other. */
const runs = (times: number[]): number[][] =>
  times.reduce<number[][]>((found, t) => {
    const last = found.at(-1);
    if (last && t - (last.at(-1) ?? 0) < 0.03) last.push(t);
    else found.push([t]);
    return found;
  }, []);

/** The tips of the toes of a foot as it is drawn, from the inner to the outer one. */
const toes = (foot: Element): Point[] =>
  [...(foot.getAttribute("d") ?? "").matchAll(/(-?[\d.]+) (-?[\d.]+)(?=Q|C7)/g)].map(
    ([, x, y]): Point => [Number(x), Number(y)],
  );

describe("Sea otter", () => {
  describeSpinnerContract(SeaOtterSpinner, SEA_OTTER_INFO, {
    spec: "043-sea-otter",
    scientificName: "Enhydra lutris",
    behaviors: CYCLE,
    morphs: [...MORPHS],
    primary: "body",
    secondary: "head",
  });

  it("FR-001 to FR-005, FR-013: the artwork has the parts of the plan and nothing else", () => {
    const { drawn } = scene("crack-shell");
    const count: Record<string, number> = {};
    for (const shape of drawn("path,ellipse,circle,line,polygon,rect,use")) {
      const name = shape.getAttribute("class") ?? "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-so-sea": 3, // behind the animal, in front of it, and what hides the depth in mono
      "rs-so-top": 1,
      "rs-so-rip": 1,
      "rs-so-body": 2, // tail, trunk
      "rs-so-belly rs-so-bel": 1,
      "rs-so-foot": 2,
      "rs-so-toe": 2,
      "rs-so-head": 4, // throat, two ears, head
      "rs-so-ln": 2, // ears, mouth
      "rs-so-jaw": 1,
      "rs-so-ear": 1,
      "rs-so-wh": 1,
      "rs-so-dark": 3, // two eyes, nose
      "rs-so-light": 2, // muzzle
      "rs-so-arm": 2,
      "rs-so-arm rs-so-au": 2,
      "rs-so-paw": 2,
      "rs-so-stone": 1,
      "rs-so-shell": 1,
      "rs-so-rim": 1,
    });
  });

  it("FR-003: small ears low on the head: not above the level of the eyes", () => {
    const { pose } = scene("crack-shell");
    const ears = pose.all(".rs-so-ears circle").map((ear) => pose.box(ear, 0));
    expect(ears).toHaveLength(2);
    for (const ear of ears) {
      expect(ear.y).toBeGreaterThanOrEqual(pose.box(".rs-so-eye", 0).y);
      expect(ear.width).toBeLessThan(10);
    }
  });

  it("FR-004: five toes on each hind foot, the outer one the longest, and the two feet mirrored", () => {
    const { pose, drawn } = scene("crack-shell");
    const feet = drawn(".rs-so-foot");
    expect(feet).toHaveLength(2);
    // The outer side of the near foot is to the right, that of the far foot, drawn first, to the left
    feet.forEach((foot, side) => {
      const tips = toes(foot);
      expect(tips).toHaveLength(5);
      tips.slice(1).forEach((tip, i) => {
        expect(Math.hypot(...tip)).toBeGreaterThan(Math.hypot(...(tips[i] as Point)));
        const [x, before] = [tip, tips[i] as Point].map((p) => pose.point(foot, p, 0)[0]);
        expect(((x as number) - (before as number)) * (side ? 1 : -1)).toBeGreaterThan(0);
      });
      for (const tip of tips) expect(pose.point(foot, tip, 0)[1]).toBeLessThan(WATER - 10);
    });
  });

  it("FR-005: a short tail of even width with a blunt end", () => {
    const { pose, drawn } = scene("crack-shell");
    const [tail, trunk] = drawn(".rs-so-body").map((shape) => pose.strokes(shape, 0).flat());
    const face = pose.strokes(".rs-so-face > path.rs-so-head", 0).flat();
    const xs = (points: Point[] = []) => points.map(([x]) => x);
    const [root, tip] = [Math.min(...xs(tail)), Math.max(...xs(tail))];
    const width = (x: number) => {
      const ys = (tail ?? []).flatMap(([ax, ay], i, all) => {
        const [bx, by] = all[(i + 1) % all.length] ?? [ax, ay];
        const crosses = (ax <= x && bx > x) || (bx <= x && ax > x);
        return crosses ? [ay + ((by - ay) * (x - ax)) / (bx - ax)] : [];
      });
      return Math.max(...ys) - Math.min(...ys);
    };
    const near = width(root + (tip - root) * 0.05);
    expect(near).toBeGreaterThan(5);
    expect(width(root + (tip - root) * 0.5)).toBeGreaterThan(near * 0.75);
    expect(width(root + (tip - root) * 0.9)).toBeGreaterThan(near * 0.5);
    // Less than a third of the head and the trunk, and only what is behind the trunk shows.
    expect(tip - root).toBeLessThan((Math.max(...xs(trunk)) - Math.min(...xs(face))) / 3);
    expect(tip).toBeGreaterThan(Math.max(...xs(trunk)) + 10);
  });

  it("FR-006, SC-001: the shell is struck on the stone four times, level, down faster than up", () => {
    const { times, shell, bottom, tilt, stoneTop } = scene("crack-shell");
    const eating = times.find((t) => shell(t)[0] < 40) as number;
    const pounding = times.filter((t) => t < eating);
    const height = (t: number) => stoneTop(t) - bottom(t)[1];
    const top = Math.max(...pounding.map(height));
    expect(top).toBeGreaterThan(8);
    const lifts = runs(pounding.filter((t) => height(t) > top - 0.3));
    const down = pounding.filter((t) => height(t) < 1.5);
    expect(lifts).toHaveLength(4);
    const hits = lifts.map((lift) => {
      const [first, last] = [lift[0], lift.at(-1)] as [number, number];
      const hit = down.find((t) => t > last) as number;
      const left = down.filter((t) => t < first).at(-1) as number;
      expect(hit - last).toBeLessThan(first - left);
      expect(Math.abs(height(hit + 0.04)), `the shell on the stone at ${hit}`).toBeLessThan(1.5);
      for (const t of times.filter((t) => t >= first && t <= hit)) {
        expect(Math.abs(shell(t)[0] - shell(first)[0]), `straight down at ${t}`).toBeLessThan(3);
        expect(shell(t)[0]).toBeGreaterThan(47);
        expect(shell(t)[0]).toBeLessThan(63);
      }
      for (const t of [first, last, hit + 0.04]) expect(Math.abs(tilt(t))).toBeLessThan(2.5);
      return hit;
    });
    // Calmer than the two blows a second of the animal
    for (const [i, hit] of hits.slice(1).entries()) {
      expect(hit - (hits[i] ?? 0)).toBeGreaterThan(0.5);
      expect(hit - (hits[i] ?? 0)).toBeLessThan(0.9);
    }
  });

  it("FR-006: both paws hold the shell all the time, and no arm comes apart", () => {
    const { times, near, far, shell, drawn, pose } = scene("crack-shell");
    const [e2, e1] = [".rs-so-e2", ".rs-so-e1"].map((name) => drawn(name).at(-1) as Element);
    for (const t of times) {
      expect(distance(near(t), shell(t)), `near paw at ${t}`).toBeLessThan(7);
      expect(distance(far(t), shell(t)), `far paw at ${t}`).toBeLessThan(10);
      for (const [forearm, elbow] of [
        [e1, [50.5, 58]],
        [e2, [55.5, 57.5]],
      ] as [Element, Point][]) {
        const upper = forearm.parentElement as Element;
        const gap = distance(pose.point(forearm, elbow, t), pose.point(upper, elbow, t));
        expect(gap, `elbow at ${t}`).toBeLessThan(0.1);
      }
    }
  });

  it("FR-007: then the shell goes to the mouth, the head bends to it and tugs twice, and it returns", () => {
    const { pose, times, shell, own } = scene("crack-shell");
    const mouth = (t: number) => pose.box(".rs-so-muz .rs-so-ln", t);
    const eating = times.filter((t) => distance(shell(t), [mouth(t).x, mouth(t).y]) < 6);
    expect(runs(eating)).toHaveLength(1);
    expect((eating.at(-1) ?? 0) - (eating[0] ?? 0)).toBeGreaterThan(0.5);
    const bend = (t: number) => turnOf(own(".rs-so-face", t));
    const most = Math.max(...times.map(bend));
    expect(most).toBeGreaterThan(8);
    const bites = runs(times.filter((t) => bend(t) > most - 2));
    expect(bites).toHaveLength(3); // bent, and again after each tug
    for (const bite of bites) expect(eating).toContain(bite[Math.floor(bite.length / 2)]);
    expect(distance(shell(4.4 - 1e-6), shell(0))).toBeLessThan(0.01);
  });

  it("FR-006, FR-013: stone and shell only while a shell is cracked, and the stone stays on the chest", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = scene(behavior);
      for (const tool of pose.all(".rs-so-stone,.rs-so-shell"))
        expect(pose.opacity(tool, 0), behavior).toBe(behavior === "crack-shell" ? 1 : 0);
    }
    const { pose, times, drawn } = scene("crack-shell");
    const [stone] = drawn(".rs-so-stone");
    for (const t of times)
      expect(pose.matrix(stone as Element, t, ".rs-so-otter")).toEqual([1, 0, 0, 1, 0, 0]);
    const chest = pose.box(drawn(".rs-so-body")[1] as Element, 0);
    expect(pose.box(stone as Element, 0).bottom).toBeGreaterThan(chest.top + 1);
  });

  it("FR-008: the roll goes once around in one direction, and does not come back the way it went", () => {
    const { times, own, shift } = scene("roll");
    // What is on the head travels one way, and begins again on the other side while it is not seen
    for (const [part, crossings] of [
      ["muz", 1],
      ["mask", 1],
      ["ear", 2],
    ] as const) {
      const x = (t: number) => shift(`.rs-so-${part}`, [22, 46])(t)[0];
      const open = (t: number) => own(`.rs-so-${part}`, t)[0];
      const back = runs(times.filter((t) => x(t + 0.02) > x(t) + 1e-6));
      expect(back, part).toHaveLength(crossings);
      for (const t of back.flat())
        expect(open(t) + open(t + 0.02), `${part} at ${t}`).toBeLessThan(0.1);
      const seen = times.filter((t) => open(t) > 0.05).map(x);
      expect(Math.min(...seen), part).toBeLessThan(-4);
      expect(Math.max(...seen), part).toBeGreaterThan(4);
    }
    const hidden = times.filter((t) => own(".rs-so-muz", t)[0] <= 0.05);
    expect(runs(hidden)).toHaveLength(1);
    expect(hidden.length * 0.02).toBeGreaterThan(0.3);
  });

  it("FR-009: the head goes down first, the paws follow and the hind feet last; they come up so too", () => {
    const { times, own, shift } = scene("roll");
    const paws = (t: number) => shift(".rs-so-arms", [46, 50.4])(t)[1];
    const first = (reached: (t: number) => boolean) => times.find(reached) as number;
    const [headDown, pawsDown, feetDown] = [
      first((t) => turnOf(own(".rs-so-face", t)) < -20),
      first((t) => paws(t) > 3),
      first((t) => own(".rs-so-feet", t)[3] < 0.6),
    ];
    expect(pawsDown).toBeGreaterThan(headDown);
    expect(feetDown).toBeGreaterThan(pawsDown);
    const last = (gone: (t: number) => boolean) => times.filter(gone).at(-1) as number;
    const face = last((t) => own(".rs-so-muz", t)[0] <= 0.05);
    expect(last((t) => own(".rs-so-arms", t)[0] <= 0.05)).toBeGreaterThan(face);
    expect(last((t) => own(".rs-so-feet", t)[3] <= 0.05)).toBeGreaterThan(face);
  });

  it("FR-009: with the back up neither belly nor paws are on the side of the viewer, and the feet point down", () => {
    const { pose, times, own } = scene("roll");
    for (const t of times.filter((t) => t >= 2.6 && t <= 3.2)) {
      expect(own(".rs-so-arms", t)[0], `paws at ${t}`).toBeLessThanOrEqual(0.05);
      expect(own(".rs-so-feet", t)[3], `feet at ${t}`).toBeLessThan(-0.2);
      expect(pose.box(".rs-so-bel", t).top, `belly at ${t}`).toBeGreaterThan(WATER);
    }
    // For almost half of the cycle it lies on its back, the paws on the chest
    const still = times.filter((t) =>
      own(".rs-so-arms", t).every((n, i) => n === [1, 0, 0, 1, 0, 0][i]),
    );
    expect(still.length / times.length).toBeGreaterThan(0.42);
  });

  it("FR-010: each hind foot pushes toward the tail in the water, the outer toe deepest, and returns folded in the air", () => {
    const { pose, drawn, own } = scene("back-paddle");
    const [far, near] = drawn(".rs-so-foot") as [Element, Element];
    // The far foot half a stroke after the near one
    for (const [name, foot, after] of [
      ["near", near, 0],
      ["far", far, 0.8],
    ] as const) {
      const ankle = foot.closest(".rs-so-h1,.rs-so-h2") as Element;
      const poses = Array.from({ length: 101 }, (_, i) => {
        const t = after + 1.6 * (i / 100);
        const m = pose.matrix(foot, t, ".rs-so-otter");
        const [a, b] = own(ankle, t);
        const tips = toes(foot).map((tip) => apply(m, tip));
        return { at: i / 100, wide: Math.hypot(a, b), tips, outer: tips[4] as Point };
      });
      const wet = poses.filter(({ outer }) => outer[1] > WATER);
      // In the water for a good part of the stroke, without a break, spread but for the way out
      expect(wet.length, name).toBeGreaterThan(35);
      expect(Math.round(((wet.at(-1)?.at ?? 0) - (wet[0]?.at ?? 0)) * 100)).toBe(wet.length - 1);
      expect(Math.max(...wet.map(({ tips }) => tips.filter(([, y]) => y > WATER).length))).toBe(4);
      for (const { tips, outer } of wet) expect(outer[1]).toBe(Math.max(...tips.map(([, y]) => y)));
      const deepest = wet.reduce((a, b) => (b.outer[1] > a.outer[1] ? b : a));
      expect(deepest.outer[1]).toBeGreaterThan(WATER + 6);
      const push = wet.filter(({ at, wide }) => at >= deepest.at && wide > 0.999);
      expect(push.length).toBeGreaterThan(25);
      for (const [i, { outer }] of push.slice(1).entries())
        expect(outer[0]).toBeGreaterThan(push[i]?.outer[0] ?? 0);
      expect((push.at(-1)?.outer[0] ?? 0) - deepest.outer[0]).toBeGreaterThan(6);
      // Back again above the water, narrowed, toward the head
      const back = poses.filter(({ at }) => at >= 0.67 && at <= 0.9);
      for (const [i, { tips, wide, outer }] of back.entries()) {
        expect(wide).toBeLessThan(0.75);
        for (const [, y] of tips) expect(y).toBeLessThan(WATER);
        if (i > 0) expect(outer[0]).toBeLessThan(back[i - 1]?.outer[0] ?? 0);
      }
    }
  });

  it("FR-010: the forepaws rest, and the ripples drift toward the feet", () => {
    const { pose, near, far, times } = scene("back-paddle");
    for (const still of pose.all(".rs-so-arms, .rs-so-arms *"))
      expect(pose.motion(still)).toBeUndefined();
    for (const paw of [near, far]) expect(paw(0)[1]).toBeLessThan(WATER - 10);
    // It swims head first, to the left, so the ripples go to the right, against the offset
    const offset = (t: number) =>
      Number.parseFloat(pose.value(".rs-so-rip", "stroke-dashoffset", t) ?? "");
    for (const t of times.slice(1)) expect(offset(t)).toBeLessThan(offset(t - 0.02));
  });

  it("the edge drawn under a part moves with it", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, drawn, times } = scene(behavior);
      for (const edge of pose.all(
        ".rs-so-hem :is(.rs-so-paw,.rs-so-foot,.rs-so-shell,.rs-so-stone)",
      )) {
        const name = edge.classList.item(0) as string;
        // The near one of a pair is the last that is drawn, the far one the first
        const found = drawn(`.${name}`);
        const part = found[edge.closest(".rs-so-u2") ? 0 : found.length - 1] as Element;
        for (const t of times)
          expect(pose.matrix(edge, t), `${behavior}: ${name} at ${t}`).toEqual(
            pose.matrix(part, t),
          );
      }
    }
  });

  it("the eyes close once per cycle in every behavior", () => {
    for (const behavior of BEHAVIORS) {
      const { times, own } = scene(behavior);
      const lids = runs(times.filter((t) => own(".rs-so-eye", t)[3] < 0.5));
      expect(lids, behavior).toHaveLength(1);
      expect(own(".rs-so-eye", 0)[3]).toBe(1);
    }
  });

  it("SC-002: nothing jumps at the seam", () => {
    for (const behavior of BEHAVIORS) expectSeamless(scene(behavior).pose);
  });

  it("Edge Cases: at rest the shell is raised over the stone, or both paws lie on the chest", () => {
    const { shell, bottom, stoneTop, near, far } = scene("crack-shell");
    expect(bottom("rest")[1]).toBeLessThan(stoneTop("rest") - 8);
    for (const point of [shell, near, far])
      expect(distance(point("rest"), point(0.07 * 4.4))).toBeLessThan(0.8);
    for (const behavior of ["roll", "back-paddle"] as const) {
      const { pose, drawn, ...paws } = scene(behavior);
      const chest = pose.box(drawn(".rs-so-body")[1] as Element, "rest").top;
      for (const paw of [paws.near("rest"), paws.far("rest")]) {
        expect(paw[0], behavior).toBeGreaterThan(40);
        expect(paw[0], behavior).toBeLessThan(56);
        expect(Math.abs(paw[1] - chest), behavior).toBeLessThan(3);
      }
      expect(distance(paws.near("rest"), paws.far("rest")), behavior).toBeLessThan(8);
    }
  });

  it("every part that turns or is scaled has a pivot of its own", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = scene(behavior);
      for (const part of pose.all("*")) {
        const turns = pose
          .motion(part)
          ?.keyframes.some(({ set }) => /rotate|scale/.test(set.transform ?? ""));
        if (turns)
          expect(
            pose.value(part, "transform-origin", "rest"),
            `${behavior}: ${part.getAttribute("class")}`,
          ).toBeDefined();
      }
    }
  });

  it("FR-011: mono is one silhouette with the face cut out, and hides what is under water", () => {
    const { frame } = setup({ variant: "mono" });
    const token = (name: string) => frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("body"), token("dark")];
    expect(ink).not.toBe(paper);
    for (const name of ["head", "far", "foot", "stone", "shell", "water", "deep", "light"]) {
      expect(token(name), name).toBe(ink);
    }
    for (const name of ["line", "edge", "foam", "rim"]) expect(token(name), name).toBe(paper);
  });

  it("FR-012: the head is paler than the body in every morph, palest in the white-headed one", () => {
    const token = (morph: (typeof MORPHS)[number], name: string) =>
      lightness(setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`));
    for (const morph of MORPHS) {
      expect(token(morph, "head")).toBeGreaterThan(token(morph, "body"));
      expect(token(morph, "foot")).toBeLessThan(token(morph, "body"));
    }
    expect(token("white-headed", "head")).toBeGreaterThan(token("normal", "head"));
    expect(token("dark", "head")).toBeLessThan(token("normal", "head"));
    expect(token("dark", "body")).toBeLessThan(token("normal", "body"));
  });
});
