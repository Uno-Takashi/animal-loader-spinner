import { describe, expect, it } from "vitest";
import {
  GIANT_PANDA_INFO,
  type GiantPandaBehavior,
  GiantPandaSpinner,
} from "../../src/mammals/giant-panda";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  distance,
  expectPlanted,
  expectSeamless,
  moments,
  poseOf,
  turnOf,
} from "../pose";

// The requirements in specs/045-giant-panda/spec.md that can be verified from the structure and from where the
// parts are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(GiantPandaSpinner);

const TRUNK = ".rs-gp-edge > path";
const SKULL = ".rs-gp-edge .rs-gp-head > path";
const BAND = ".rs-gp-band";
/** The radius of a limb, which is a thick line with round ends. */
const LIMB = 13.5 / 2;
/** The shoulder and the elbow of each side. */
const ARMS = [
  ["a1", "a2", "l1"],
  ["f1", "f2", "l2"],
] as const;

const lowest = (points: Point[]) => Math.max(...points.map(([, y]) => y));
const heightOf = (points: Point[]) => lowest(points) - Math.min(...points.map(([, y]) => y));

function scene(behavior: GiantPandaBehavior) {
  const pose = poseOf(setup({ behavior }).frame);
  const outline = (selector: string, t: Time) => pose.strokes(selector, t).flat();
  /** Around the two ends of the parts of a limb. */
  const limb = (selector: string, t: Time) =>
    outline(selector, t).flatMap(([x, y]) =>
      Array.from({ length: 24 }, (_, i): Point => {
        const angle = (i * Math.PI) / 12;
        return [x + LIMB * Math.cos(angle), y + LIMB * Math.sin(angle)];
      }),
    );
  /** The middle of a forepaw. */
  const paw = (elbow: string, t: Time) =>
    outline(`.rs-gp-edge .rs-gp-${elbow} .rs-gp-limb:not(.rs-gp-hem)`, t).at(-1) as Point;
  return {
    pose,
    outline,
    paw,
    /** The parts of the rolling body, each with the points of its outline. */
    parts: (t: Time) => ({
      trunk: outline(TRUNK, t),
      skull: outline(SKULL, t),
      ears: ["ea", "eb"].flatMap((ear) => outline(`.rs-gp-edge .rs-gp-${ear}`, t)),
      "hind legs": ["l1", "l2"].flatMap((leg) => [
        ...limb(`.rs-gp-edge .rs-gp-${leg} .rs-gp-limb`, t),
        ...outline(`.rs-gp-edge .rs-gp-${leg} > ellipse.rs-gp-k`, t),
      ]),
      paws: ARMS.flatMap(([, elbow]) =>
        limb(`.rs-gp-edge .rs-gp-${elbow} .rs-gp-limb:not(.rs-gp-hem)`, t),
      ),
    }),
    /** How far the ground has moved to the right. */
    ground: (t: number) =>
      -Number.parseFloat(pose.value(".rs-gp-ground", "stroke-dashoffset", t) ?? ""),
  };
}

/** The turn of the body in the somersault every `STEP` seconds, added up beyond a whole turn. */
const STEP = 0.04;
function turns(pose: ReturnType<typeof poseOf>): number[] {
  let turn = 0;
  return [...moments(4, STEP), 4 - 1e-6].map((t) => {
    const now = turnOf(pose.matrix(".rs-gp-all", t));
    turn += ((((now - turn) % 360) + 540) % 360) - 180;
    return turn;
  });
}

describe("Giant panda", () => {
  describeSpinnerContract(GiantPandaSpinner, GIANT_PANDA_INFO, {
    spec: "045-giant-panda",
    scientificName: "Ailuropoda melanoleuca",
    behaviors: { "eat-bamboo": 4.4, somersault: 4 },
    morphs: ["normal", "brown", "white"],
    primary: "body",
    secondary: "mark",
  });

  it("FR-001: it sits, two round ears on the corners of a large round head, two legs on each side", () => {
    const { pose } = scene("eat-bamboo");
    const ears = pose.all(".rs-gp-edge .rs-gp-head circle").map((ear) => pose.box(ear, 0));
    const [head, trunk] = [pose.box(SKULL, 0), pose.box(TRUNK, 0)];
    expect(ears).toHaveLength(2);
    expect(head.width).toBeGreaterThan(0.8 * trunk.width);
    expect(ears[0]?.x).toBeLessThan(head.left + 0.2 * head.width);
    expect(ears[1]?.x).toBeGreaterThan(head.right - 0.2 * head.width);
    for (const ear of ears) expect(ear.y).toBeLessThan(head.top + 0.2 * head.height);
    // The hind legs are stretched forward from the rump
    for (const leg of ["l1", "l2"]) {
      const { left, y } = pose.box(`.rs-gp-edge .rs-gp-${leg}`, 0);
      expect(left).toBeLessThan(trunk.left - 5);
      expect(y).toBeGreaterThan(trunk.y);
    }
  });

  it("FR-002: ears, legs and the band over the shoulders are dark; head, trunk and rump are light", () => {
    const { pose, outline } = scene("eat-bamboo");
    const token = (name: string) => setup().frame.style.getPropertyValue(`--rs-${name}`);
    const drawn = (selector: string) => pose.all(`:not(.rs-gp-edge) > ${selector}`);
    for (const part of drawn(".rs-gp-w"))
      if (!part.closest(".rs-gp-edge")) expect(pose.value(part, "fill", 0)).toBe(token("body"));
    for (const part of pose.all(".rs-gp-k, .rs-gp-limb")) {
      if (part.closest(".rs-gp-edge") || part.closest(".rs-gp-hem") || part.matches(".rs-gp-hem"))
        continue;
      const paint = pose.value(part, part.matches(".rs-gp-k") ? "fill" : "stroke", 0);
      expect(paint).toBe(token(part.closest(".rs-gp-far") ? "far" : "mark"));
    }
    // The band reaches the back, crosses it above the rump and is one with the near foreleg.
    const [band, trunk] = [outline(BAND, 0), outline(TRUNK, 0)];
    const back = band.reduce((a, b) => (b[0] > a[0] ? b : a));
    expect(Math.min(...trunk.map((point) => distance(point, back)))).toBeLessThan(2);
    expect(lowest(band)).toBeLessThan(lowest(trunk) - 15);
    // The nape above it is light: the trunk goes on over the band, clear of the head.
    const onBack = band.filter((point) =>
      trunk.some((other) => other[0] > 68 && distance(point, other) < 1),
    );
    const top = Math.min(...onBack.map(([, y]) => y));
    const head = outline(SKULL, 0);
    const nape = trunk.filter(
      ([x, y]) => x > 63 && y < top && !head.some(([hx, hy]) => hx > x && hy > y),
    );
    expect(heightOf(nape)).toBeGreaterThan(6);
    // It narrows from the shoulder to the back.
    expect(heightOf(onBack)).toBeGreaterThan(5);
    expect(heightOf(onBack)).toBeLessThan(0.7 * heightOf(band.filter(([x]) => x > 51 && x < 63)));
  });

  it("FR-003: the eye patches are taller than wide, slant down and outward, and hold the eyes", () => {
    const { pose } = scene("eat-bamboo");
    const patches = pose.all(".rs-gp-patch");
    const eyes = pose.all(".rs-gp-eye").map((eye) => pose.box(eye, 0));
    expect(patches).toHaveLength(2);
    expect(eyes).toHaveLength(2);
    patches.forEach((patch, i) => {
      expect(Number(patch.getAttribute("ry"))).toBeGreaterThan(Number(patch.getAttribute("rx")));
      const outward = i === 0 ? 1 : -1; // a clockwise turn moves the lower end to the left
      expect(turnOf(pose.matrix(patch, 0)) * outward).toBeGreaterThan(20);
      const [around, eye] = [pose.box(patch, 0), eyes[i] as (typeof eyes)[0]];
      expect(distance([eye.x, eye.y], [around.x, around.y])).toBeLessThan(2.5);
      expect((eye.x - around.x) * outward).toBeGreaterThan(0); // toward the nose
      expect(eye.y).toBeLessThan(around.y);
      expect(eye.width).toBeLessThan(around.width / 2);
    });
  });

  it("FR-004: the jaw and the mouth open together, three times and slowly, and the mouth hides at rest", () => {
    const { pose } = scene("eat-bamboo");
    const inHead = (selector: string, t: Time) => {
      const part = pose.all(selector)[0] as Element;
      return pose.own(part, t);
    };
    const open = (t: Time) => inHead(".rs-gp-mouth", t)[3];
    expect(open("rest")).toBe(0);
    const times = moments(4.4, 0.02);
    for (const t of times)
      expect(inHead(".rs-gp-jaw", t)[5], `jaw at ${t}`).toBeCloseTo(2.6 * open(t));
    const chews = times.filter((t) => open(t) > 0.5 && open(t - 0.02) <= 0.5);
    expect(chews.filter((t) => t < 2.2)).toHaveLength(3);
    expect(chews.filter((t) => t > 4)).toHaveLength(1);
    for (const [i, t] of chews.slice(1).entries())
      expect(t - (chews[i] as number)).toBeGreaterThan(0.5);
  });

  it("FR-005, SC-001: the stem comes out of the side of the mouth, is jerked twice and then pulled out", () => {
    const { pose, outline } = scene("eat-bamboo");
    const cane = (t: Time) => outline(".rs-gp-cane:not(.rs-gp-node)", t) as [Point, Point];
    const [mouth, end] = cane("rest");
    const muzzle = pose.box(".rs-gp-jaw", "rest");
    expect(mouth[0]).toBeLessThan(muzzle.x - 2);
    expect(mouth[0]).toBeGreaterThan(muzzle.left);
    expect(end[0]).toBeLessThan(mouth[0] - 15);
    expect(end[1]).toBeGreaterThan(mouth[1] + 15);
    const times = moments(4.4, 0.02);
    const out = (t: number) => distance(cane(t)[0], mouth);
    const down = (t: number) => cane(t)[0][1] - mouth[1] > 2;
    const pulls = times.filter((t) => down(t) && !down(t - 0.02));
    expect(pulls).toHaveLength(3);
    const furthest = times.reduce((a, t) => (out(t) > out(a) ? t : a));
    expect(furthest).toBeGreaterThan(pulls[2] as number);
    expect(out(furthest)).toBeGreaterThan(6);
    // The mouth is shut while the stem is jerked, until it lets go of it
    for (const t of times.filter((t) => t > (pulls[0] as number) - 0.1 && t < (pulls[2] as number)))
      expect(pose.matrix(".rs-gp-mouth", t)[3], `mouth at ${t}`).toBeCloseTo(0);
  });

  it("FR-006: both paws stay on the stem while it moves", () => {
    const { pose, paw } = scene("eat-bamboo");
    const stem = pose.all(".rs-gp-bamboo")[0] as Element;
    for (const [, elbow] of ARMS) {
      const place = paw(elbow, "rest");
      for (const t of moments(4.4)) {
        const [, , , , x, y] = pose.matrix(stem, t);
        const [, , , , x0, y0] = pose.matrix(stem, "rest");
        const grip: Point = [place[0] + x - x0, place[1] + y - y0];
        expect(distance(paw(elbow, t), grip), `${elbow} at ${t}`).toBeLessThan(0.6);
      }
    }
  });

  it("FR-007: it rocks back, turns once forward without stopping or turning back, and settles", () => {
    const all = turns(scene("somersault").pose);
    expect(all[0]).toBe(0);
    expect(all.at(-1)).toBeCloseTo(-360); // facing left, forward is counter-clockwise
    const back = all.indexOf(Math.max(...all));
    expect(all[back]).toBeGreaterThan(8);
    const front = all.indexOf(Math.min(...all));
    expect(all[front]).toBeLessThan(-363);
    for (let i = back + 1; i <= front; i += 1) {
      const step = (all[i - 1] ?? 0) - (all[i] ?? 0);
      expect(step, `at ${i * STEP}`).toBeGreaterThan(0);
      expect(step, `at ${i * STEP}`).toBeLessThan(15);
    }
  });

  it("FR-008: head and hind legs draw in before the head touches the ground, and unfold after the back", () => {
    const { pose, parts } = scene("somersault");
    const ground = lowest(parts(0).trunk);
    const chin = (t: number) => turnOf(pose.matrix(".rs-gp-edge .rs-gp-head", t, ".rs-gp-edge"));
    const legs = (t: number) => turnOf(pose.matrix(".rs-gp-edge .rs-gp-l1", t, ".rs-gp-edge"));
    const onHead = moments(4, STEP).filter((t) => lowest(parts(t).skull) > ground - 0.7);
    const [lands = 0, leaves = 0] = [onHead[0], onHead.at(-1)];
    expect(leaves - lands).toBeGreaterThan(0.3);
    for (const t of moments(4, STEP).filter((t) => t >= lands && t <= leaves + STEP)) {
      expect(chin(t), `chin at ${t}`).toBeLessThan(-35);
      expect(legs(t), `legs at ${t}`).toBeGreaterThan(8);
    }
    for (const t of [0, 3.2]) expect(Math.abs(legs(t)), `legs at ${t}`).toBeLessThan(0.5);
    expect(chin(0)).toBe(0);
  });

  it("FR-009: the body rolls on the ground: it neither sinks in nor floats, and the ground passes at its pace", () => {
    const { pose, parts, ground } = scene("somersault");
    const level = lowest(parts(0).trunk);
    const all = turns(pose);
    const middle = (t: number) => pose.point(".rs-gp-all", [52, 62], t);
    moments(4, STEP).forEach((t, i) => {
      const { trunk, skull, "hind legs": legs, ears, paws } = parts(t);
      // Trunk, skull and hind legs carry it. An ear or a paw never props it up.
      expect(Math.abs(lowest([...trunk, ...skull, ...legs]) - level), `at ${t}`).toBeLessThan(1.1);
      expect(lowest([...ears, ...paws]), `ears and paws at ${t}`).toBeLessThan(level + 1.6);
      if (i === 0) return;
      const [[x0, y0], [x1, y1]] = [middle(t - STEP), middle(t)];
      const angle = (((all[i - 1] as number) - (all[i] as number)) * Math.PI) / 180;
      const way = (level + 1 - (y0 + y1) / 2) * angle + (x1 - x0);
      expect(Math.abs(ground(t) - ground(t - STEP) - way), `ground at ${t}`).toBeLessThan(0.7);
    });
  });

  it("FR-009: it rolls over the crown, then the nape and the back, then the rump", () => {
    const { pose, parts } = scene("somersault");
    const start = parts(0);
    const ground = lowest(start.trunk);
    // The part of the trunk that touches, as its height in the sitting pose.
    const touching = (t: number) => {
      const { trunk, skull } = parts(t);
      if (lowest(skull) > ground - 0.7) return "skull";
      expect(lowest(trunk), `at ${t}`).toBeGreaterThan(ground - 0.7);
      return start.trunk[trunk.findIndex(([, y]) => y === lowest(trunk))]?.[1] ?? 0;
    };
    for (const t of [1.65, 1.83, 2.01, 2.1]) expect(touching(t), `${t} s`).toBe("skull");
    const back = [2.37, 2.46, 2.64, 2.82].map(touching);
    expect(back.every((height) => typeof height === "number")).toBe(true);
    expect([...back].sort((a, b) => Number(a) - Number(b))).toEqual(back);
    expect(back[0]).toBeLessThan(65);
    expect(back[3]).toBeGreaterThan(75);
    // The ears lie down only while the head is on the ground.
    for (const ear of ["ea", "eb"]) {
      const tall = (t: number) => {
        const [a, b, c, d] = pose.matrix(`.rs-gp-edge .rs-gp-${ear}`, t);
        return a * d - b * c;
      };
      expect(Math.min(...moments(4).map(tall)), ear).toBeLessThan(0.4);
      for (const t of moments(4))
        if (t < 1.3 || t > 2.5) expect(tall(t), `${ear} at ${t}`).toBeCloseTo(1);
    }
  });

  it("FR-016: the paws reach for the ground, stay on their place there, and hold the shins", () => {
    const { pose, parts, paw, outline, ground } = scene("somersault");
    const level = lowest(parts(0).trunk);
    const [start] = parts(0).trunk;
    const [from, to] = [1.38, 1.56];
    // They are down before the crown takes the weight
    expect(lowest(parts(from).skull)).toBeLessThan(level - 5);
    for (const [, elbow, leg] of ARMS) {
      expect(Math.abs(paw(elbow, from)[1] + LIMB - level), elbow).toBeLessThan(0.7);
      expectPlanted((t) => paw(elbow, t), ground, { from, to, slack: 1.2 });
      const toShin = (t: Time) => {
        const [knee, foot] = outline(`.rs-gp-edge .rs-gp-${leg} .rs-gp-limb`, t) as [Point, Point];
        const along = Array.from({ length: 21 }, (_, i): Point => [
          knee[0] + ((foot[0] - knee[0]) * i) / 20,
          knee[1] + ((foot[1] - knee[1]) * i) / 20,
        ]);
        const shape = [...along, ...outline(`.rs-gp-edge .rs-gp-${leg} > ellipse.rs-gp-k`, t)];
        return Math.min(...shape.map((point) => distance(point, paw(elbow, t))));
      };
      // They lie on the legs before and after, and are stretched out for the ground
      const reach = (t: number) => {
        const [body] = parts(t).trunk;
        return distance(paw(elbow, t), body as Point) - distance(paw(elbow, 0), start as Point);
      };
      expect(Math.abs(reach(from)), elbow).toBeGreaterThan(3);
      for (const t of [0, 2, 2.2, 2.4, "rest"] as const)
        expect(toShin(t), `${elbow} at ${t}`).toBeLessThan(2 * LIMB);
    }
    // The forearm in front of the chin is for eating; here the one below the head is seen alone.
    expect(pose.opacity(".rs-gp-front", 0)).toBe(0);
    const drawn = [...(pose.all(".rs-gp-all")[0]?.children ?? [])];
    const face = drawn.findIndex((part) => part.matches(".rs-gp-head"));
    expect(drawn.slice(0, face).filter((part) => part.matches(".rs-gp-a1"))).toHaveLength(2);
    expect(drawn.slice(face).filter((part) => part.matches(".rs-gp-a1"))).toHaveLength(0);
  });

  it("FR-010: nothing leaves the frame", () => {
    for (const [behavior, seconds] of [
      ["eat-bamboo", 4.4],
      ["somersault", 4],
    ] as const) {
      const { parts } = scene(behavior);
      for (const t of moments(seconds))
        for (const [x, y] of Object.values(parts(t)).flat()) {
          expect(Math.min(x, y), `${behavior} at ${t}`).toBeGreaterThan(1);
          expect(Math.max(x, y), `${behavior} at ${t}`).toBeLessThan(99);
        }
    }
  });

  it("FR-011: bamboo belongs to eating and the ground to the somersault, and at rest it sits as at the start", () => {
    for (const behavior of ["eat-bamboo", "somersault"] as const) {
      const { pose, parts } = scene(behavior);
      expect(pose.opacity(".rs-gp-bamboo", "rest")).toBe(behavior === "eat-bamboo" ? 1 : 0);
      expect(pose.opacity(".rs-gp-ground", "rest")).toBe(behavior === "somersault" ? 1 : 0);
      const [rest, start] = [parts("rest"), parts(0)].map((all) => Object.values(all).flat());
      rest?.forEach((point, i) => expect(distance(point, start?.[i] as Point)).toBeLessThan(0.01));
    }
  });

  it("SC-002: nothing jumps at the seam", () => {
    for (const behavior of ["eat-bamboo", "somersault"] as const)
      expectSeamless(scene(behavior).pose);
  });

  it("FR-012: no tail, no claws and nothing beyond the parts of the plan", () => {
    const { frame } = setup();
    const names = new Set(
      [...frame.querySelectorAll("svg [class]")].flatMap((element) =>
        (element.getAttribute("class") ?? "").split(" "),
      ),
    );
    expect([...names].sort()).toEqual(
      [
        ..."a1 a2 all bamboo band blink cane ea eb edge eye f1 f2 far front glint ground head hem jaw k l1 l2".split(
          " ",
        ),
        ..."leaf limb ln mouth muzzle node nose pad patch w".split(" "),
      ].map((name) => `rs-gp-${name}`),
    );
  });

  it("FR-013: in mono the light parts are cut out inside an ink rim and the dark parts are ink", () => {
    const token = (name: string, morph?: "normal" | "brown" | "white") =>
      setup({ variant: "mono", morph }).frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token("mark"), token("body")];
    expect(ink).not.toBe(paper);
    for (const name of ["far", "edge", "patch", "nose", "stem", "leaf", "ground"]) {
      expect(token(name), name).toBe(ink);
    }
    for (const name of ["muzzle", "eye", "hem", "mouth"]) expect(token(name), name).toBe(paper);
    expect(token("patch", "white")).toBe(paper);
    expect(token("eye", "white")).toBe(ink);
    expect(token("patch", "brown")).toBe(ink);
  });

  it("FR-014: the brown one is brown with a dark nose, the white one has no patches and a pink nose", () => {
    const color = (morph: "normal" | "brown" | "white", name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    expect(color("normal", "patch")).toBe("var(--rs-mark)");
    expect(color("brown", "patch")).toBe("var(--rs-mark)");
    expect(color("white", "patch")).toBe("transparent");
    expect(lightness(color("normal", "mark"))).toBeLessThan(200);
    const red = (hex: string) => channels(hex)[0];
    const blue = (hex: string) => channels(hex)[2];
    expect(red(color("brown", "mark")) - blue(color("brown", "mark"))).toBeGreaterThan(50);
    expect(color("brown", "nose")).toBe(color("normal", "nose"));
    expect(color("brown", "eye")).toBe(color("normal", "eye"));
    expect(red(color("white", "nose"))).toBeGreaterThan(200);
    expect(red(color("white", "eye"))).toBeGreaterThan(150);
    expect(lightness(color("white", "mark"))).toBeGreaterThan(lightness(color("brown", "mark")));
  });
});
