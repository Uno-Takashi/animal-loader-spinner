import { describe, expect, it } from "vitest";
import { HEDGEHOG_INFO, HedgehogSpinner } from "../../src/mammals/hedgehog";
import { describeSpinnerContract } from "../contract";
import { channels, lightness, spinnerSetup } from "../helpers";
import {
  type Point,
  type Time,
  apply,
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

// The requirements in specs/041-hedgehog/spec.md that can be verified from the structure and from where the parts
// are at a given time. The look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(HedgehogSpinner);
const MORPHS = ["salt-and-pepper", "cinnamon", "albino", "pinto"] as const;
const SECONDS = { curl: 4.8, anoint: 4, forage: 2.4 };
type Behavior = keyof typeof SECONDS;
const BEHAVIORS = Object.keys(SECONDS) as Behavior[];
const GROUND = 82;

function hedgehog(behavior: Behavior) {
  const pose = poseOf(setup({ behavior }).frame);
  /** What a part itself does, without the groups around it. */
  const { own } = pose;
  /** The two halves of the mantle: the back and the hem. */
  const [back, hem] = [".rs-hh-dome > .rs-hh-m", ".rs-hh-skirt .rs-hh-m"].map(
    (half) => pose.all(half)[0],
  ) as [Element, Element];
  return {
    pose,
    /** Two hundred times of one cycle. */
    all: moments(SECONDS[behavior], SECONDS[behavior] / 200),
    own,
    back,
    hem,
    /** A part of the head that is shown in this behavior. */
    face: (selector: string) => {
      const found = pose.all(selector).filter((part) => pose.opacity(part, 0) > 0);
      if (found.length !== 1) throw new Error(`${found.length} shown parts are ${selector}`);
      return found[0] as Element;
    },
    /** How wide a part is against how it is drawn: 0 if it cannot be seen. */
    width: (part: Element, time: Time) => own(part, time)[0],
  };
}

/** The times of `anoint` at which the head is turned to the back. */
const isTurned = (time: number) => time >= 1.52 - 1e-9 && time <= 2.96 + 1e-9;

describe("Four-toed hedgehog", () => {
  describeSpinnerContract(HedgehogSpinner, HEDGEHOG_INFO, {
    spec: "041-hedgehog",
    scientificName: "Atelerix albiventris",
    behaviors: SECONDS,
    morphs: [...MORPHS],
    primary: "spine",
    secondary: "fur",
    sameColorAs: { pinto: "salt-and-pepper" },
  });

  it("FR-001, FR-002: one animal: four feet, one tail, a face with one eye and one ear to the viewer", () => {
    const { pose } = hedgehog("curl");
    // Every shape but the spines and the second head, which is a copy of the first (see below)
    const count: Record<string, number> = {};
    for (const shape of pose.all("path,ellipse,circle,line,polygon,rect,use")) {
      if (shape.closest(".rs-hh-s,.rs-hh-out")) continue;
      const name = (shape.getAttribute("class") ?? "").replaceAll("rs-hh-", "");
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      l: 3, // tail, near forefoot, near hind foot
      "fl leg": 1,
      "fl leg g2": 1,
      ln: 3, // toes of the two near feet, mouth
      w: 2, // trunk, head
      "w v cone": 1, // snout
      c: 1, // the head once more, over the root of the snout
      jaw: 1,
      "z mz": 1,
      z: 1, // muzzle on the snout
      n: 1,
      e: 2, // near eye, far eye
      h: 2,
      ear: 2, // near ear, far ear
      i: 2,
      tg: 1,
      m: 3, // back, hem, crown
      pb: 1, // skin of the patch of a pinto
      "foam f1": 1,
      "foam f2": 1,
      "foam f3": 1,
    });
    for (const [part, ...shapes] of [
      ["ye", "e", "h"],
      ["yf", "e", "h"],
      ["ae", "ear", "i"],
      ["af", "ear", "i"],
    ]) {
      for (const shape of shapes) {
        expect(pose.all(`.rs-hh-in .rs-hh-${part} .rs-hh-${shape}`), part).toHaveLength(1);
      }
    }
    expect(pose.all(".rs-hh-leg")).toHaveLength(4);
    // The same head twice, under the hem of the mantle and over it
    const heads = pose.all(".rs-hh-n").map((nose) => nose.parentElement as Element);
    expect(heads).toHaveLength(2);
    expect(heads[1]?.innerHTML.startsWith(heads[0]?.innerHTML ?? "-")).toBe(true);
  });

  it("without motion it stands facing left, with one eye and one ear, in every behavior", () => {
    const places = BEHAVIORS.map((behavior) => {
      const { pose, face, width } = hedgehog(behavior);
      for (const [part, shown] of [
        [".rs-hh-ye", 1],
        [".rs-hh-ae", 1],
        [".rs-hh-yf", 0],
        [".rs-hh-af", 0],
        [".rs-hh-tg", 0],
      ] as const)
        expect(width(face(part), "rest"), part).toBe(shown);
      for (const bubble of pose.all(".rs-hh-foam")) expect(width(bubble, "rest")).toBe(0);
      const [nose, tail] = [
        pose.box(face(".rs-hh-n"), "rest"),
        pose.box(".rs-hh-under > .rs-hh-l", "rest"),
      ];
      const trunk = pose.box(".rs-hh-under > .rs-hh-w", "rest");
      expect(trunk.width).toBeGreaterThan(2 * trunk.height); // low and oval
      expect(nose.left).toBeLessThan(trunk.left - 15);
      expect(tail.right).toBeGreaterThan(trunk.right);
      expect(tail.width).toBeLessThan(8);
      for (const leg of pose.all(".rs-hh-leg"))
        expect(pose.box(leg, "rest").bottom).toBeCloseTo(GROUND, 5);
      return [nose, tail, trunk];
    });
    for (const place of places) expect(place).toEqual(places[0]);
  });

  it("FR-003: five toes on the forefoot and four on the hind foot", () => {
    const toes = hedgehog("curl")
      .pose.all(".rs-hh-leg .rs-hh-ln")
      .map((line) => (line.getAttribute("d")?.match(/M/g)?.length ?? 0) + 1);
    expect(toes).toEqual([5, 4]);
  });

  it("FR-002, FR-004: spines only on the back and the crown, short ones that lie backward at rest", () => {
    const { pose, own } = hedgehog("curl");
    const spines = pose.all(".rs-hh-s");
    expect(spines.length).toBeGreaterThan(80);
    for (const spine of spines) {
      expect(spine.closest(".rs-hh-dome,.rs-hh-skirt,.rs-hh-cap"), "on the mantle").toBeTruthy();
      // A pale end above a dark band
      const [end, band] = [...spine.children].map((part) => boxOf(strokesOf(part).flat()));
      expect(end?.top).toBeGreaterThan(-10);
      expect(end?.top).toBeLessThan((band?.top ?? 0) - 3);
      expect(turnOf(own(spine, "rest"))).toBeGreaterThan(45);
      expect(turnOf(own(spine, "rest"))).toBeLessThan(75);
    }
  });

  /** The times at which the mantle is closed to a ball. */
  const closed = ({ all, own, back }: ReturnType<typeof hedgehog>) => {
    const dome = back.parentElement as Element;
    const [ball, ...more] = runs(all, (time) => {
      const [a, b, c, d] = own(dome, time);
      return Math.hypot(a - 1, b, c, d - 1) < 1e-6;
    }).filter(({ is }) => is);
    if (!ball || more.length > 0) throw new Error(`${more.length + 1} balls`);
    return ball;
  };
  /** A few times while it is a ball and the nose has not come out yet. */
  const held = (animal: ReturnType<typeof hedgehog>) => {
    const { from, to } = closed(animal);
    return [0.05, 0.3, 0.5, 0.7].map((share) => from + (to - from) * share);
  };
  const center = ({ pose, back }: ReturnType<typeof hedgehog>, time: Time) =>
    pose.point(back, [0, 0], time);

  it("FR-005, FR-006, SC-001: the spines rise and it crouches before the mantle closes; they lie down last", () => {
    const animal = hedgehog("curl");
    const { pose, all, own, back } = animal;
    const spines = pose.all(".rs-hh-s");
    const lie = (time: number) => turnOf(own(spines[0] as Element, time));
    for (const spine of spines)
      for (const time of [0.8, 1.1, 4]) expect(turnOf(own(spine, time))).toBeCloseTo(lie(time), 6);
    const ball = closed(animal);
    expect(ball.to - ball.from).toBeGreaterThan(1.5);
    const upright = all.filter((time) => Math.abs(lie(time)) < 0.01);
    expect(upright[0]).toBeLessThan(ball.from - 0.24);
    expect(upright.at(-1)).toBeGreaterThan(ball.to);
    // It sinks first, while it is still long
    const crouched = 1.056;
    expect(center(animal, crouched)[1]).toBeGreaterThan(center(animal, 0)[1] + 1);
    expect(own(back.parentElement as Element, crouched)[0]).toBeGreaterThan(1.2);
    // At the end the mantle is flat before the spines are
    const flat =
      all.filter((time) => time > ball.to && Math.abs(lie(time) - lie(0)) < 0.01)[0] ?? 0;
    expect(distance(center(animal, flat - 0.1), center(animal, 0))).toBeLessThan(0.01);
  });

  it("FR-005: back and hem become the two halves of one disc of raised spines that stands on the ground", () => {
    const animal = hedgehog("curl");
    const { pose, back, hem } = animal;
    for (const time of held(animal)) {
      const middle = center(animal, time);
      expect(distance(pose.point(hem, [0, 0], time), middle)).toBeLessThan(1e-6);
      for (const half of [back, hem])
        for (const point of pose.strokes(half, time).flat())
          expect(distance(point, middle)).toBeLessThan(26.5);
      const tips = pose
        .all(".rs-hh-dome .rs-hh-t,.rs-hh-skirt .rs-hh-t")
        .map((tip) => pose.point(tip, [0, -8.8], time));
      for (const tip of tips) expect(Math.abs(distance(tip, middle) - 32)).toBeLessThan(1);
      expect(Math.abs(Math.max(...tips.map(([, y]) => y)) - GROUND)).toBeLessThan(1.5);
    }
  });

  it("FR-005: no head, foot or tail shows while it is a ball", () => {
    const animal = hedgehog("curl");
    const { pose, hem } = animal;
    for (const time of held(animal)) {
      const [outline] = pose.strokes(hem, time) as [Point[]];
      // The head is behind the hem, everything else behind the whole mantle
      for (const point of pose.strokes(".rs-hh-head", time).flat())
        expect(isInside(point, outline), `head at ${time}: ${point.join(" ")}`).toBe(true);
      for (const point of pose.strokes(".rs-hh-under", time).flat())
        expect(distance(point, center(animal, time)), `feet at ${time}`).toBeLessThan(25);
    }
  });

  it("FR-006: the nose comes out first, low at the front, and waits; then the head, then the feet", () => {
    const animal = hedgehog("curl");
    const { pose, all, face } = animal;
    const { to } = closed(animal);
    /** When a point comes out of the ball for good. */
    const out = (part: Element, point: Point) => {
      const inside = (time: number) =>
        distance(pose.point(part, point, time), center(animal, time)) < 27;
      return Math.max(...all.filter((time) => time < 4.7 && inside(time)));
    };
    const [nose, eye] = [face(".rs-hh-n"), face(".rs-hh-ye")];
    const appears = out(nose, [2.6, 64.4]);
    const looks = out(eye, [0, 0]);
    const feet = pose.all(".rs-hh-leg").map((leg) => {
      const { x, bottom } = boxOf(strokesOf(leg.matches("path") ? leg : leg.children[0]).flat());
      return out(leg, [x, bottom]);
    });
    expect(appears).toBeLessThan(to - 0.2);
    expect(looks).toBeGreaterThan(appears + 0.4);
    for (const foot of feet) expect(foot).toBeGreaterThan(looks - 0.1);
    // It waits
    const place = pose.point(nose, [2.6, 64.4], to);
    expect(distance(pose.point(nose, [2.6, 64.4], to - 0.2), place)).toBeLessThan(0.01);
    expect(place[0]).toBeLessThan(center(animal, to)[0] - 15);
    expect(place[1]).toBeGreaterThan(70);
    expect(place[1]).toBeLessThan(GROUND + 1);
  });

  it("FR-007: it does not roll away: nothing turns the body, and the ball stays where it is", () => {
    const animal = hedgehog("curl");
    const { pose, all, back } = animal;
    for (const time of all) expect(turnOf(pose.matrix(".rs-hh-all", time))).toBeCloseTo(0, 6);
    const { from, to } = closed(animal);
    const [x, y] = center(animal, from);
    for (const time of all.filter((t) => t >= from && t <= to)) {
      expect(turnOf(pose.matrix(back, time))).toBeCloseTo(0, 6);
      expect(turnOf(pose.matrix(".rs-hh-skirt", time))).toBeCloseTo(0, 6);
      // It breathes, no more
      expect(center(animal, time)[0]).toBeCloseTo(x, 5);
      expect(Math.abs(center(animal, time)[1] - y)).toBeLessThan(1);
    }
  });

  it("SC-002: every motion begins and ends in the same pose, that without motion except while it walks", () => {
    for (const behavior of BEHAVIORS) {
      const { pose, own } = hedgehog(behavior);
      expectSeamless(pose);
      if (behavior === "forage") continue;
      // The mantle lies still before the animal turns or curls up, and after it
      for (const share of [0.14, 0.94])
        for (const part of [".rs-hh-dome", ".rs-hh-cap"].map(
          (name) => pose.all(name)[0] as Element,
        ))
          own(part, share * SECONDS[behavior]).forEach((n, i) =>
            expect(n, `${part.getAttribute("class")} at ${share}`).toBeCloseTo(
              own(part, "rest")[i] ?? Number.NaN,
              6,
            ),
          );
      for (const part of pose.all("*").filter((e) => pose.motion(e))) {
        // A part without any width is hidden, wherever it is
        const [rest, start] = [own(part, "rest"), own(part, 0)];
        if (rest[0] === 0 && start[0] === 0) continue;
        for (const [i, n] of rest.entries())
          expect(n, `${part.getAttribute("class")} of ${behavior}`).toBeCloseTo(start[i] ?? 0, 6);
      }
    }
  });

  it("FR-008: the head turns past the viewer: the snout shortens and lengthens on the other side", () => {
    const { pose, all, own, face, width } = hedgehog("anoint");
    const [snout, ...more] = pose.all(".rs-hh-turn .rs-hh-cone") as [Element, ...Element[]];
    const nose = face(".rs-hh-n");
    for (const time of all) {
      for (const part of more) expect(own(part, time)).toEqual(own(snout, time));
      // The nose stays at the tip of the snout, all the way round
      const tip = pose.point(snout, [5.8, 64.4], time);
      expect(distance(pose.point(nose, [5.8, 64.4], time), tip), `nose at ${time}`).toBeLessThan(
        1.2,
      );
      if (isTurned(time)) expect(width(snout, time)).toBeLessThan(-0.8);
      // It is not turned over
      expect(Math.abs(turnOf(pose.matrix(".rs-hh-turn", time)))).toBeLessThan(15);
    }
    const parts = [".rs-hh-ye", ".rs-hh-yf", ".rs-hh-ae", ".rs-hh-af"].map(face);
    // Seen from the front, on the way there and back, it has two eyes, two ears and no profile
    for (const time of [1.16, 3.32]) {
      expect(width(snout, time)).toBeCloseTo(0, 5);
      for (const part of parts) expect(width(part, time)).toBeGreaterThan(0.5);
      const [near, far] = parts.map((part) => pose.matrix(part, time, ".rs-hh-turn")[4]);
      expect(((near ?? 0) + (far ?? 0)) / 2).toBeCloseTo(29, 0); // the middle of the head
    }
    // At the end one eye and one ear are left: those of the other side
    expect(parts.map((part) => width(part, 2) > 0.8)).toEqual([false, true, false, true]);
    expect([width(parts[0] as Element, 2), width(parts[2] as Element, 2)]).toEqual([0, 0]);
  });

  it("FR-009: the tongue comes out three times, to the back, and only while the head is turned", () => {
    const { pose, all, own, face, width, back } = hedgehog("anoint");
    const tongue = face(".rs-hh-tg");
    const licks = runs(all, (time) => width(tongue, time) > 0).filter(({ is }) => is);
    expect(licks).toHaveLength(3);
    const bubbles = pose.all(".rs-hh-foam");
    expect(bubbles).toHaveLength(3);
    const line = strokesOf(tongue)[0] as Point[];
    const [root, tip] = [line[0], line.at(-1)] as [Point, Point];
    // It grows out of the mouth, without leaving it
    for (const time of all)
      expect(distance(apply(own(tongue, time), root), root)).toBeLessThan(1e-6);
    for (const [i, { from, to }] of licks.entries()) {
      expect(isTurned(from) && isTurned(to)).toBe(true);
      // Each stroke ends on the spines of the back and leaves its foam there
      const stroke = all.reduce(
        (a, b) => (b >= from && b <= to && width(tongue, b) > width(tongue, a) ? b : a),
        from,
      );
      expect(width(tongue, stroke)).toBeCloseTo(1, 2);
      const reached = pose.point(tongue, tip, stroke);
      expect(isInside(reached, pose.strokes(back, stroke)[0] as Point[])).toBe(true);
      const bubble = bubbles[i] as Element;
      expect(distance(reached, pose.point(bubble, [0, 0], "rest")), `stroke ${i + 1}`).toBeLessThan(
        6,
      );
      expect(width(bubble, stroke - 0.12)).toBe(0);
      expect(width(bubble, stroke + 0.2)).toBe(1);
      expect(width(bubble, 3.84)).toBe(0);
      // Small, and not at the mouth
      expect(Number(bubble.getAttribute("r"))).toBeLessThan(3);
      expect(bubble.closest(".rs-hh-turn")).toBeNull();
    }
    for (const morph of MORPHS) {
      const shown = poseOf(setup({ morph }).frame);
      const [r, g, b] = channels(
        shown.value(shown.all(".rs-hh-tg")[0] as Element, "stroke", 0) ?? "",
      );
      expect(r - Math.max(g, b), morph).toBeGreaterThan(60);
      expect(Math.min(g, b), morph).toBeGreaterThan(100);
    }
  });

  it("FR-009: the feet stay where they are, and no paw is used", () => {
    const { pose, all } = hedgehog("anoint");
    for (const part of pose.all(".rs-hh-under *"))
      for (const time of all) expect(pose.matrix(part, time)).toEqual(pose.matrix(part, "rest"));
  });

  it("FR-010: at least two feet carry it, and move back at one speed; a lifted one swings forward", () => {
    const { pose, own } = hedgehog("forage");
    const legs = pose.all(".rs-hh-leg");
    const step = 0.01;
    const isDown = (leg: Element, time: number) => own(leg, time)[5] === 0;
    const speed = (own(legs[1] as Element, step)[4] - own(legs[1] as Element, 0)[4]) / step;
    expect(speed).toBeGreaterThan(5); // it faces left, so back is to the right
    for (const time of moments(0.8, step)) {
      expect(legs.filter((leg) => isDown(leg, time)).length).toBeGreaterThanOrEqual(2);
      for (const leg of legs) {
        const way = own(leg, time + step - 1e-6)[4] - own(leg, time)[4];
        expect(own(leg, time)[5]).toBeLessThanOrEqual(0);
        if (isDown(leg, time) && isDown(leg, time + step - 1e-6))
          expect(way / step, `on the ground at ${time}`).toBeCloseTo(speed, 1);
        else if (!isDown(leg, time)) expect(way, `lifted at ${time}`).toBeLessThan(0);
      }
    }
    for (const leg of legs)
      expect(Math.min(...moments(0.8, step).map((time) => own(leg, time)[5]))).toBeLessThan(-2);
    // Nothing lifts the feet that carry it
    for (const time of moments(2.4))
      expect(pose.matrix(".rs-hh-under", time)).toEqual([1, 0, 0, 1, 0, 0]);
  });

  it("FR-010: diagonal feet step together, half a step apart from the other two", () => {
    const { pose, own } = hedgehog("forage");
    const [foreFar, hindFar, fore, hind] = pose.all(".rs-hh-leg") as [
      Element,
      Element,
      Element,
      Element,
    ];
    expect([foreFar, hindFar, fore, hind].map((leg) => leg.matches(".rs-hh-fl"))).toEqual([
      true,
      true,
      false,
      false,
    ]);
    const xs = [foreFar, hindFar, fore, hind].map((leg) => pose.box(leg, "rest").x);
    expect(xs.map((x) => x < 60)).toEqual([true, false, true, false]);
    for (const time of moments(0.8)) {
      expect(own(foreFar, time)).toEqual(own(hind, time));
      expect(own(hindFar, time)).toEqual(own(fore, time));
      expect(own(foreFar, time + 0.4)[4]).toBeCloseTo(own(fore, time)[4], 6);
    }
  });

  it("FR-010: the nose stays close to the ground without touching it", () => {
    const { pose, all, face } = hedgehog("forage");
    const nose = face(".rs-hh-n");
    const lows = all.map((time) => pose.box(nose, time).bottom);
    expect(Math.max(...lows)).toBeLessThan(GROUND - 1);
    expect(Math.min(...lows)).toBeGreaterThan(GROUND - 14);
    expect(Math.max(...lows) - Math.min(...lows)).toBeGreaterThan(3);
    // The head and the spines on its crown go together
    const [head, crown] = pose.all(".rs-hh-in") as [Element, Element];
    for (const time of all) expect(pose.matrix(crown, time)).toEqual(pose.matrix(head, time));
  });

  it("SC-002: everything stays inside the frame", () => {
    for (const behavior of BEHAVIORS) {
      const { pose } = hedgehog(behavior);
      for (const time of moments(SECONDS[behavior], 0.1)) {
        const { left, right, top, bottom } = pose.box(".rs-hh-all", time);
        expect(Math.min(left, top), `${behavior} at ${time}`).toBeGreaterThan(0.6); // half the rim
        expect(Math.max(right, bottom), `${behavior} at ${time}`).toBeLessThan(100);
      }
    }
  });

  it("FR-012: mono keeps the silhouette in ink, and its paper lines end inside it", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of MORPHS) {
      const mono = { morph, variant: "mono" } as const;
      for (const name of ["spine", "tip", "mantle", "fur", "rim", "skin", "far", "nose", "patch"]) {
        expect(token(mono, name), name).toBe("var(--rs-ink)");
      }
      for (const name of ["fleck", "eye", "ear", "hem", "line", "foam"]) {
        expect(token(mono, name), name).toBe("var(--rs-paper)");
      }
    }
    // The line behind the cheek starts below the crown: the head is not cut off
    const { pose, face } = hedgehog("curl");
    expect(pose.box(face(".rs-hh-jaw"), "rest").top).toBeGreaterThan(58);
    // Spines on the outline have ink ends, those over the mantle paper ones
    for (const [ends, over] of [
      [".rs-hh-t", false],
      [".rs-hh-q", true],
    ] as const)
      for (const end of pose.all(ends)) {
        const mantle = end
          .closest(".rs-hh-dome,.rs-hh-skirt,.rs-hh-cap")
          ?.querySelector(".rs-hh-m") as Element;
        expect(isOver(end, mantle)).toBe(over);
      }
  });

  it("FR-011: the morphs: dark, light brown, white with red eyes, and a white patch", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    const [normal, cinnamon, albino] = MORPHS.map((morph) => lightness(color(morph, "spine")));
    expect(cinnamon).toBeGreaterThan((normal ?? 0) + 100);
    expect(albino).toBeGreaterThan((cinnamon ?? 0) + 100);
    // Red eyes in the albino only; pink noses in the pale ones
    const redness = (hex: string) => channels(hex)[0] - channels(hex)[1];
    for (const morph of MORPHS) {
      // The spines are pale at the tip, with a dark band below it (FR-004)
      expect(lightness(color(morph, "tip"))).toBeGreaterThan(lightness(color(morph, "spine")));
      expect(redness(color(morph, "eye")) > 80, morph).toBe(morph === "albino");
      expect(redness(color(morph, "nose")) > 40, morph).toBe(
        morph === "albino" || morph === "cinnamon",
      );
      expect(color(morph, "patch") === "var(--rs-spine)", morph).toBe(morph !== "pinto");
      expect(color(morph, "patchb") === "var(--rs-mantle)", morph).toBe(morph !== "pinto");
    }
    // The patch is on the back, not on the crown or the hem
    const pose = poseOf(setup({ morph: "pinto" }).frame);
    const patched = pose.all(".rs-hh-p");
    expect(patched.length).toBeGreaterThan(8);
    for (const part of [...patched, ...pose.all(".rs-hh-pb")]) {
      expect(part.closest(".rs-hh-dome")).toBeTruthy();
    }
  });
});
